/*
 * video-player.js — unified video player + featured simultaneous previews.
 *
 * Replaces cinema.js. Design goals:
 *  - Plain fixed overlay (no <dialog>, no :has(), no top-layer quirks), so the
 *    video frame, poster and native controls always paint.
 *  - Poster is set before any network request: the player is visibly correct
 *    from the first frame, even while buffering or if autoplay is blocked.
 *  - High quality from the first frame without a long wait: playback
 *    is held until ~2.5s of the file is buffered (sharp poster +
 *    spinner cover the wait), and the video only fades in once
 *    actually playing. No low-quality startup ramp, no 5s freeze.
 *  - Intent pre-warming: hovering/finger-down on a card starts
 *    downloading that video's primary source before the click lands.
 *  - Strict fallback chain per video:
 *      Cloudinary (capped/q_auto:best) -> Cloudinary (original) -> light/<file> -> local file
 *    Advances on a real playback error or on a genuine stall (no progress
 *    for 10s while trying to play). Never swaps source while the user paused.
 *  - Only one audible video at a time; closing pauses + unloads immediately.
 *  - Featured previews: four muted loops that load near the viewport, play
 *    together when the section is on screen, pause when it leaves / the tab
 *    is hidden / the player opens, and resume automatically.
 */
(function () {
  "use strict";

  var overlay = document.getElementById("videoPlayer");
  if (!overlay) return;
  var stage = overlay.querySelector(".vp-stage");
  var video = overlay.querySelector(".vp-video");
  var errorBox = overlay.querySelector(".vp-error");
  var retryBtn = overlay.querySelector(".vp-retry");
  var openLink = overlay.querySelector(".vp-open");
  var closeBtn = overlay.querySelector(".vp-close");

  /* Files that also exist under light/ (optimised same-origin copies). */
  var LIGHT_FILES = new Set([
    "ajit-mahato-testimonial-full.mp4", "almost-human-small.mp4",
    "atharvamusic-testimonial-updated.mp4", "auction-original.mp4",
    "featured-02-latest.mp4", "fraxxo-original.mp4", "ido-original.mp4",
    "kaam-25-visualizer.mp4", "peptavo-original.mp4",
    "saas-featured-original.mp4", "sensibly-original.mp4", "social-ad.mp4",
    "tanmay-luthia-testimonial.mp4", "villa-original.mp4"
  ]);

  /* Portrait masters, used only to size the stage before metadata arrives. */
  var PORTRAIT_FILES = new Set([
    "sergio-testimonial.mp4", "atharvamusic-testimonial-updated.mp4",
    "tanmay-luthia-testimonial.mp4", "ajit-mahato-testimonial-full.mp4",
    "sensibly-original.mp4", "peptavo-original.mp4", "auction-original.mp4",
    "villa-original.mp4", "ido-original.mp4", "almost-human-small.mp4",
    "tu-hi-meri-shab-hai-small.mp4", "soft-drink-motion-small.mp4",
    "social-ad.mp4", "fraxxo-original.mp4", "fraxxo-talking-head.mp4",
    "auction-reel-1.mp4", "lodha-captioned.mp4", "ad-3b.mp4", "the-call.mp4",
    "almost-human.mp4", "tu-hi-meri-shab-hai.mp4", "Ido lederman.mp4"
  ]);

  function cleanSrc(src) {
    return decodeURI(String(src || "")).split("#")[0];
  }
  function fileOf(src) {
    var clean = cleanSrc(src).split("?")[0];
    var parts = clean.split("/");
    return parts[parts.length - 1];
  }
  function guessPortrait(src) {
    if (/testimonial/i.test(cleanSrc(src))) return true;
    return PORTRAIT_FILES.has(fileOf(src));
  }
  function cloudFor(src) {
    var map = window.portfolioCloud || {};
    return map[src] || map[cleanSrc(src)] || (cleanSrc(src)==="assets/tu-hi-meri-shab-hai.mp4" ? map["reel-previews/tu-hi-meri-shab-hai-small.mp4"] : null) || null;
  }
  function cloudTransformed(url, portrait) {
    return url.replace("/video/upload/", "/video/upload/" + (portrait ? "w_1080" : "w_1920") + ",q_auto/");
  }
  function cloudPoster(url) {
    return url.replace("/video/upload/", "/video/upload/so_0/").replace(/\.mp4$/i, ".jpg");
  }
  function setStagePortrait(portrait) {
    stage.classList.toggle("vp-portrait", portrait);
    stage.classList.toggle("vp-landscape", !portrait);
    stage.style.setProperty("--vp-ratio", portrait ? "0.5625" : String(16 / 9));
  }

  var token = 0;          // invalidates handlers from superseded loads
  var sources = [];
  var sourceIndex = -1;
  var resumeAt = 0;
  var wantPlay = true;    // false only when the user pauses deliberately
  var switching = false;  // true while we are changing src ourselves
  var watchdog = null;
  var lastTime = 0;
  var lastAdvanceAt = 0;
  var loadStartedAt = 0;
  var returnFocus = null;
  var gatePending = false;   // holding play() until enough buffer for full quality
  var gateTimers = [];
  var canplaySeen = false;
  var lastAhead = 0;         // seconds buffered ahead at last progress stamp

  function stopWatchdog() {
    if (watchdog !== null) { clearInterval(watchdog); watchdog = null; }
  }
  function stampProgress() {
    lastTime = video.currentTime || 0;
    lastAdvanceAt = Date.now();
    lastAhead = bufferedAhead();
  }
  function bufferedAhead() {
    try {
      var b = video.buffered, t = video.currentTime || 0;
      for (var i = 0; i < b.length; i++) {
        if (b.start(i) <= t && b.end(i) >= t) return b.end(i) - t;
      }
      if (b.length) return Math.max(0, b.end(b.length - 1) - t);
    } catch (e) {}
    return 0;
  }
  function clearGateTimers() {
    gateTimers.forEach(clearTimeout);
    gateTimers = [];
  }
  function tryPlay(myToken) {
    gatePending = false;
    clearGateTimers();
    var promise = null;
    try { promise = video.play(); } catch (e) {}
    if (promise && promise.catch) {
      promise.catch(function (err) {
        if (myToken !== token) return;
        /* NotAllowedError: autoplay with sound was blocked. The first
           frame + native controls appear, so the player is still fully
           visible; stop the watchdog from cycling sources while paused
           (pressing play re-arms it via the play event).
           AbortError just means a newer loadSource superseded this. */
        if (err && err.name === "NotAllowedError") {
          wantPlay = false;
          stopWatchdog();
          stage.classList.add("is-ready");
        }
      });
    }
  }
  /* Start playback only once enough is buffered to render at full
     quality from the first frame (or everything, or via timeouts). */
  function maybePlay(myToken) {
    if (myToken !== token || overlay.hidden || !wantPlay || !gatePending) return;
    if (video.readyState >= 4) { tryPlay(myToken); return; }
    if (video.readyState >= 3 && bufferedAhead() >= 2.5) tryPlay(myToken);
  }
  function startWatchdog(myToken) {
    stopWatchdog();
    watchdog = setInterval(function () {
      if (myToken !== token || overlay.hidden) { stopWatchdog(); return; }
      if (!wantPlay || video.ended || video.seeking) return;
      if ((video.currentTime || 0) > lastTime + 0.05) stampProgress();
      var aheadNow = bufferedAhead();
      if (aheadNow > lastAhead + 0.25) { lastAhead = aheadNow; lastAdvanceAt = Date.now(); }
      maybePlay(myToken);
      /* Before the first frame, measure from load start; afterwards,
         measure from the last point playback actually advanced. */
      var base = video.readyState >= 2 ? lastAdvanceAt : loadStartedAt;
      if (Date.now() - base > 10000) {
        resumeAt = video.currentTime || resumeAt;
        loadSource(sourceIndex + 1, myToken);
      }
    }, 1000);
  }

  function showError() {
    stopWatchdog();
    gatePending = false;
    clearGateTimers();
    stage.classList.add("is-settled"); // hide spinner; poster backdrop stays visible
    errorBox.hidden = false;
  }

  function loadSource(index, myToken) {
    if (myToken !== token) return;
    if (index >= sources.length) { showError(); return; }
    sourceIndex = index;
    var url = sources[index];
    openLink.href = url;
    errorBox.hidden = true;
    stage.classList.remove("is-ready");
    stage.classList.remove("is-settled");
    switching = true;
    try {
      video.removeAttribute("src");
      video.load();
      video.src = url;
    } catch (e) { /* next event handlers advance the chain */ }
    if (resumeAt > 0) {
      var resumeTo = resumeAt;
      var onMeta = function () {
        if (myToken !== token) return;
        if (video.duration && video.duration > resumeTo + 0.5) {
          try { video.currentTime = resumeTo; } catch (e) {}
        }
      };
      video.addEventListener("loadedmetadata", onMeta, { once: true });
    }
    stampProgress();
    loadStartedAt = Date.now();
    lastAhead = 0;
    canplaySeen = false;
    gatePending = true;
    clearGateTimers();
    /* Absolute gate timeout: if we have a first frame by 8s, play with
       whatever is buffered rather than waiting forever on slow links. */
    gateTimers.push(setTimeout(function () {
      if (myToken === token && gatePending && video.readyState >= 2) tryPlay(myToken);
    }, 6000));
    startWatchdog(myToken);
    maybePlay(myToken);
  }

  function buildSources(src) {
    var clean = cleanSrc(src);
    var file = fileOf(src);
    var portrait = guessPortrait(src);
    var out = [];
    var seen = new Set();
    function push(url) {
      if (url && !seen.has(url)) { seen.add(url); out.push(url); }
    }
    var cloud = cloudFor(src) || cloudFor(clean);
    if (file === "tu-hi-meri-shab-hai.mp4") {
      push(clean);
      push(cloud);
      return out;
    }
    if (file === "kaam-25-visualizer.mp4") {
      push(cloud);
      push("light/" + file);
      push(clean);
      return out;
    }
    if (cloud) {
      push(cloudTransformed(cloud, portrait));
      push(cloud);
    }
    if (LIGHT_FILES.has(file)) push("light/" + file);
    push(clean);
    return out;
  }

  video.addEventListener("playing", function () {
    if (overlay.hidden) return;
    switching = false;
    gatePending = false;
    clearGateTimers();
    stage.classList.add("is-ready");
    errorBox.hidden = true;
    resumeAt = 0;
    stampProgress();
  });
  video.addEventListener("canplay", function () {
    if (overlay.hidden) return;
    switching = false;
    if (!wantPlay) stage.classList.add("is-ready"); // autoplay blocked: reveal frame + controls
    if (gatePending && !canplaySeen) {
      canplaySeen = true;
      var myToken = token;
      gateTimers.push(setTimeout(function () {
        if (myToken === token && gatePending && video.readyState >= 2) tryPlay(myToken);
      }, 1200));
    }
    maybePlay(token);
  });
  video.addEventListener("progress", function () {
    if (overlay.hidden) return;
    var aheadNow = bufferedAhead();
    if (aheadNow > lastAhead + 0.25) { lastAhead = aheadNow; lastAdvanceAt = Date.now(); }
    maybePlay(token);
  });
  video.addEventListener("timeupdate", function () {
    if ((video.currentTime || 0) > lastTime + 0.05) stampProgress();
  });
  video.addEventListener("pause", function () {
    if (overlay.hidden || switching) return;
    wantPlay = false; // user pressed pause / seekbar pause: never swap source
    stopWatchdog();
  });
  video.addEventListener("play", function () {
    if (!overlay.hidden) {
      wantPlay = true;
      /* play() is only called after the quality gate (or by the user), so
         revealing here is safe and covers browsers that delay 'playing'. */
      stage.classList.add("is-ready");
      stampProgress();
      startWatchdog(token);
    }
  });
  function fitVideoFrame() {
    if (overlay.hidden || !video.videoWidth || !video.videoHeight) return;
    setStagePortrait(video.videoHeight > video.videoWidth);
    stage.style.setProperty("--vp-ratio", String(video.videoWidth / video.videoHeight));
  }
  video.addEventListener("loadedmetadata", function () {
    fitVideoFrame();
    if (!overlay.hidden) maybePlay(token);
  });
  video.addEventListener("resize", fitVideoFrame);
  video.addEventListener("error", function () {
    /* Errors must advance the chain even while "switching" (a 404 arrives
       before canplay). Our own src swaps abort with code 1 / no error. */
    if (overlay.hidden || sourceIndex < 0) return;
    var err = video.error;
    if (!err || err.code === 1) return; // 1 = aborted (our own src swaps)
    if (video.getAttribute("src") !== sources[sourceIndex]) return;
    resumeAt = video.currentTime || resumeAt;
    loadSource(sourceIndex + 1, token);
  }, true);

  function openPlayer(src, poster, title) {
    if (!src) return;
    token++;
    var myToken = token;
    stopWatchdog();
    /* One audible video at a time. */
    document.querySelectorAll("video").forEach(function (v) {
      if (v !== video) { try { v.pause(); } catch (e) {} }
    });
    suspendPreviews(true);

    sources = [];
    sourceIndex = -1;
    resumeAt = 0;
    wantPlay = true;
    switching = false;

    var portrait = guessPortrait(src);
    setStagePortrait(portrait);
    stage.classList.remove("is-ready");
    stage.classList.remove("is-settled");
    errorBox.hidden = true;
    stage.setAttribute("aria-label", title || "Video player");
    video.setAttribute("aria-label", title || "Video");

    var cloud = cloudFor(src) || cloudFor(cleanSrc(src));
    var posterUrl = poster || (cloud ? cloudPoster(cloud) : "");
    video.poster = posterUrl;
    /* Sharp poster backdrop behind the (still transparent) video, so the
       wait for a full-quality buffer never shows a soft first frame. */
    stage.style.backgroundImage = posterUrl ? 'url("' + posterUrl.replace(/"/g, "%22") + '")' : "";

    sources = buildSources(src);
    openLink.href = sources[0] || src;

    returnFocus = document.activeElement;
    overlay.hidden = false;
    document.documentElement.classList.add("vp-locked");
    try { closeBtn.focus({ preventScroll: true }); } catch (e) { closeBtn.focus(); }

    loadSource(0, myToken);
  }

  function closePlayer() {
    if (overlay.hidden) return;
    token++;
    stopWatchdog();
    gatePending = false;
    clearGateTimers();
    switching = true;
    try {
      video.pause();
      video.removeAttribute("src");
      video.load();
    } catch (e) {}
    sources = [];
    sourceIndex = -1;
    resumeAt = 0;
    wantPlay = true;
    switching = false;
    stage.classList.remove("is-ready");
    stage.classList.remove("is-settled");
    stage.style.backgroundImage = "";
    errorBox.hidden = true;
    overlay.hidden = true;
    document.documentElement.classList.remove("vp-locked");
    suspendPreviews(false);
    if (returnFocus && returnFocus.focus) {
      try { returnFocus.focus({ preventScroll: true }); } catch (e) { returnFocus.focus(); }
    }
  }

  closeBtn.addEventListener("click", closePlayer);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closePlayer(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !overlay.hidden) closePlayer();
  });
  retryBtn.addEventListener("click", function () {
    resumeAt = 0;
    wantPlay = true;
    loadSource(0, token);
  });

  /* ---------------------------------------------------------------
     Intent pre-warming: start fetching a video's primary source as
     soon as the user shows intent (hover dwell / finger down), so
     the click-to-play buffer is already partly filled. Single
     shared element: moving to another card replaces the download.
     --------------------------------------------------------------- */
  var prewarmVideo = null;
  var prewarmTimer = null;
  var prewarmedSrc = "";
  function ensurePrewarm() {
    if (!prewarmVideo) {
      prewarmVideo = document.createElement("video");
      prewarmVideo.className = "vp-prewarm";
      prewarmVideo.preload = "auto";
      prewarmVideo.muted = true;
      prewarmVideo.setAttribute("aria-hidden", "true");
      prewarmVideo.style.display = "none";
      document.body.appendChild(prewarmVideo);
    }
    return prewarmVideo;
  }
  function prewarm(src) {
    if (!src || document.hidden) return;
    var conn = navigator.connection;
    if (conn && (conn.saveData || /(^|\b)(slow-2g|2g)$/.test(conn.effectiveType || ""))) return;
    var url = buildSources(src)[0];
    if (!url || url === prewarmedSrc) return;
    if (!overlay.hidden && video.getAttribute("src") === url) return;
    prewarmedSrc = url;
    var pv = ensurePrewarm();
    pv.src = url;
    pv.load();
  }
  function srcFromCard(card) {
    if (!card || !card.querySelector) return "";
    var t = card.querySelector("[data-testimonial-video]");
    if (t) return t.dataset.testimonialVideo;
    var v = card.querySelector("video[data-preview]");
    return v ? v.dataset.preview.split("#")[0] : "";
  }
  document.addEventListener("pointerover", function (e) {
    var card = e.target.closest && e.target.closest("[data-project],.testimonial-photo");
    if (!card || (e.relatedTarget && card.contains(e.relatedTarget))) return;
    clearTimeout(prewarmTimer);
    var src = srcFromCard(card);
    prewarmTimer = setTimeout(function () { prewarm(src); }, 250);
  });
  document.addEventListener("pointerdown", function (e) {
    /* Touch/pen only: mouse users already get the hover-dwell prewarm,
       and a mouse press often means "start dragging the carousel". */
    if (e.pointerType === "mouse") return;
    var card = e.target.closest && e.target.closest("[data-project],.testimonial-photo");
    if (card) prewarm(srcFromCard(card));
  });

  /* Global used by portfolio.js / mobile-reels.js / timeline.js click handlers. */
  window.playPortfolioVideo = function (src, poster, title) {
    openPlayer(src, poster, title);
  };

  /* ---------------------------------------------------------------
     Featured previews ("Range, in four frames.")
     All four muted loops play together while the section is visible.
     --------------------------------------------------------------- */
  var FEATURED_PREVIEWS = {
    "saas-featured-original.mp4": "https://res.cloudinary.com/rolvqf5u/video/upload/v1798281406/chinmay-portfolio/onpoint-preview-hd.mp4",
    "featured-02-latest.mp4": "featured-previews/featured-02.mp4",
    "bagul-edit.mp4": "featured-previews/bagul.mp4",
    "kaam-25-visualizer.mp4": "featured-previews/kaam-25.mp4"
  };
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var previewsSuspended = false;
  var previewStates = [];

  function syncPreview(st) {
    var v = st.v;
    var shouldPlay = st.loaded && st.visible && !previewsSuspended &&
      overlay.hidden && !document.hidden && !reducedMotion.matches;
    if (shouldPlay) {
      v.muted = true;
      var p = null;
      try { p = v.play(); } catch (e) {}
      if (p && p.catch) p.catch(function () {});
    } else {
      try { v.pause(); } catch (e) {}
    }
  }
  function syncAllPreviews() { previewStates.forEach(syncPreview); }
  function suspendPreviews(suspended) {
    previewsSuspended = !!suspended;
    syncAllPreviews();
  }

  function initFeaturedPreviews() {
    var group = document.getElementById("featured");
    if (!group) return;
    var cards = group.querySelectorAll("[data-project]");
    if (!cards.length) return;

    cards.forEach(function (card) {
      var v = card.querySelector("video[data-preview]");
      if (!v) return;
      var previewSrc = FEATURED_PREVIEWS[fileOf(v.dataset.preview)];
      if (!previewSrc) return;
      v.removeAttribute("src");
      v.preload = "none";
      v.muted = true;
      v.setAttribute("playsinline", "");
      v.loop = true;
      var st = { v: v, src: previewSrc, loaded: false, visible: false };
      if (fileOf(v.dataset.preview) === "saas-featured-original.mp4") {
        v.addEventListener("error", function () {
          if (st.src === "featured-previews/saas-featured.mp4") return;
          st.src = "featured-previews/saas-featured.mp4";
          v.src = st.src;
          syncPreview(st);
        }, { once: true });
      }
      previewStates.push(st);
    });
    if (!previewStates.length) return;

    var nearObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || reducedMotion.matches) return;
        var st = previewStates.find(function (s) { return s.v === entry.target; });
        if (st && !st.loaded) {
          st.loaded = true;
          st.v.preload = "auto";
          st.v.src = st.src;
          syncPreview(st);
        }
      });
    }, { rootMargin: "400px 0px 400px 0px", threshold: 0 });
    var visibleObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var st = previewStates.find(function (s) { return s.v === entry.target; });
        if (!st) return;
        st.visible = entry.intersectionRatio >= 0.15;
        syncPreview(st);
      });
    }, { threshold: [0, 0.1, 0.15, 0.3] });

    previewStates.forEach(function (st) {
      nearObserver.observe(st.v);
      visibleObserver.observe(st.v);
    });
    document.addEventListener("visibilitychange", syncAllPreviews);
    if (reducedMotion.addEventListener) {
      reducedMotion.addEventListener("change", syncAllPreviews);
    }
  }

  /* ---------------------------------------------------------------
     Category-page cards: give local-project cards a poster still
     (they are rendered after the initial poster pass in portfolio.js).
     --------------------------------------------------------------- */
  function enhanceCategoryCards(scope) {
    if (!scope) return;
    scope.querySelectorAll(".local-project:not(.vp-enhanced)").forEach(function (card) {
      card.classList.add("vp-enhanced");
      var v = card.querySelector("video[data-preview]");
      var id = card.dataset && card.dataset.project;
      if (!v || !id) return;
      var poster = "posters/" + id + ".jpg";
      if (!v.poster) v.poster = poster;
      var img = new Image();
      img.className = "still";
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = function () { img.remove(); };
      img.src = poster;
      card.prepend(img);
    });
  }

  initFeaturedPreviews();
  var categoryPage = document.getElementById("categoryPage");
  if (categoryPage) {
    enhanceCategoryCards(categoryPage);
    new MutationObserver(function () { enhanceCategoryCards(categoryPage); })
      .observe(categoryPage, { childList: true, subtree: true });
  }
})();
