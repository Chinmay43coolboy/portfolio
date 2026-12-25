function playPortfolioVideo(src,poster,title){
 document.querySelectorAll('video').forEach(v=>v.pause());
 openDialog('<div class="cinema"><video controls playsinline preload="auto"></video><aside hidden>Playback failed. <button type="button">Retry</button> <a target="_blank" rel="noopener">Open video directly</a></aside></div>');
 const v=body.querySelector('video'),box=v.parentElement,err=box.querySelector('aside');
 const url=window.portfolioCloud?.[src];
 let stream,timer,dead=false,stage=0;
 const active=()=>!dead&&modal.open&&v.isConnected;
 const destroy=()=>{clearTimeout(timer);const old=stream;stream=null;old?.destroy()};
 function closePlayer(){
  if(modal.open&&v.isConnected)return;
  dead=true;destroy();v.pause();v.removeAttribute('src');v.load();
  modal.removeEventListener('close',closePlayer);
 }
 modal.addEventListener('close',closePlayer);
 box.classList.toggle('portrait',!!document.querySelector('#shorts video[data-preview^="'+CSS.escape(src)+'"]')||src.includes('testimonial'));
 v.setAttribute('aria-label',title||'Video');
 v.poster=poster||'';
 err.querySelector('a').href=url||src;
 err.querySelector('button').onclick=()=>{stage=0;err.hidden=true;next()};
 v.onloadedmetadata=()=>box.classList.toggle('portrait',v.videoHeight>v.videoWidth);
 v.onplaying=()=>{clearTimeout(timer);err.hidden=true};
 const play=()=>v.play().catch(()=>{});
 function next(){
  if(!active())return;
  destroy();
  if(url&&stage===0){
   stage=1;
   const hls=url.replace('/video/upload/','/video/upload/sp_auto/').replace(/\.mp4$/i,'.m3u8');
   timer=setTimeout(next,9000);
   if(v.canPlayType('application/vnd.apple.mpegurl')){v.src=hls;play();return}
   if(window.Hls?.isSupported()){
    const h=stream=new Hls({maxBufferLength:12});
    h.on(Hls.Events.ERROR,(_,e)=>{if(e.fatal&&stream===h)next()});
    h.loadSource(hls);h.attachMedia(v);play();return
   }
   clearTimeout(timer);
  }
  if(url&&stage===1){stage=2;v.src=url;timer=setTimeout(next,10000)}
  else if(stage<3){stage=3;v.src=src;timer=setTimeout(()=>{if(active()&&v.readyState<2)err.hidden=false},15000)}
  else {err.hidden=false;return}
  play()
 }
 v.onerror=()=>{if(v.error)next()};
 next();
}
