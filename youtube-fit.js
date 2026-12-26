/* Fit the two featured YouTube players before assigning their source. */
(function () {
  "use strict";
  var hosts = document.querySelectorAll("#showreelCanvas, #tseries .release-player");
  var near = new WeakSet();
  function fit(host) {
    var frame = host.querySelector("iframe");
    if (!frame) return;
    var w = host.clientWidth, h = host.clientHeight;
    // Collection routes hide the portfolio. Do not initialize at 0 x 0.
    if (!w || !h) return;
    // Keep the embedded viewport comfortably above YouTube's minimum size.
    // Scaling the whole iframe preserves the video and native controls.
    var width = Math.max(384, w);
    var height = Math.max(216, Math.round(width * h / w));
    host.style.setProperty("--yt-width", width + "px");
    host.style.setProperty("--yt-height", height + "px");
    host.style.setProperty("--yt-scale-x", String(w / width));
    host.style.setProperty("--yt-scale-y", String(h / height));
    if (frame.getAttribute("width") !== String(width)) frame.setAttribute("width", width);
    if (frame.getAttribute("height") !== String(height)) frame.setAttribute("height", height);
    if (frame.dataset.youtubeSrc && !frame.getAttribute("src") && near.has(host)) {
      frame.setAttribute("src", frame.dataset.youtubeSrc);
      if (window.YT && window.YT.Player && typeof window.inspectYouTube === "function") {
        window.inspectYouTube();
      }
    }
  }
  function fitAll() { hosts.forEach(fit); }
  if ("ResizeObserver" in window) {
    var observer = new ResizeObserver(function (entries) {
      entries.forEach(function (entry) { fit(entry.target); });
    });
    hosts.forEach(function (host) { observer.observe(host); });
  }
  window.addEventListener("resize", fitAll);
  window.addEventListener("hashchange", function () { requestAnimationFrame(fitAll); });
  window.addEventListener("pageshow", fitAll);
  if ("IntersectionObserver" in window) {
    var loadObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (!entry.isIntersecting) return;
        near.add(entry.target);
        fit(entry.target);
        loadObserver.unobserve(entry.target);
      });
    }, {rootMargin:"240px 0px",threshold:0});
    hosts.forEach(function(host){loadObserver.observe(host);});
  } else { hosts.forEach(function(host){near.add(host);}); }
  fitAll();
})();

