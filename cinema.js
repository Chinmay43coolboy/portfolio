function playPortfolioVideo(src,poster,title){
 document.querySelectorAll('video').forEach(v=>{
  v.pause();
  if(v.closest('#shorts')&&v.dataset.preview&&v.hasAttribute('src')){v.removeAttribute('src');v.load()}
 });
 openDialog('<div class="cinema"><video controls playsinline preload="auto"></video><aside hidden>Playback failed. <button type="button">Retry</button> <a target="_blank" rel="noopener">Open video directly</a></aside></div>');
 const v=body.querySelector('video'),box=v.parentElement,err=box.querySelector('aside');
 const url=window.portfolioCloud?.[src];
 const file=src.split("/").pop();
 const light=["ajit-mahato-testimonial-full.mp4","almost-human-small.mp4","atharvamusic-testimonial-updated.mp4","auction-original.mp4","featured-02-latest.mp4","fraxxo-original.mp4","ido-original.mp4","kaam-25-visualizer.mp4","peptavo-original.mp4","saas-featured-original.mp4","sensibly-original.mp4","social-ad.mp4","tanmay-luthia-testimonial.mp4","villa-original.mp4"].includes(file)?"light/"+file:null;
 let stream,timer,dead=false,stage=0,resume=0;
 function watch(){
  clearTimeout(timer);
  const time=v.currentTime;
  timer=setTimeout(()=>{
   if(!active()||v.ended||v.seeking||v.currentTime>time+0.15)return;
   if(stage===3){err.hidden=false;return}
   resume=Math.max(resume,v.currentTime);
   next();
  },stage===1?6500:15000);
 }
 v.onwaiting=()=>{if(!v.paused)watch()};
 v.onpause=()=>{if(v.readyState>=2)clearTimeout(timer)};
 v.onseeked=()=>{if(!v.paused&&v.readyState<3)watch()};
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
 err.querySelector('button').onclick=()=>{resume=0;stage=0;err.hidden=true;next()};
 v.onloadedmetadata=()=>{box.classList.toggle('portrait',v.videoHeight>v.videoWidth);if(resume&&v.duration>resume){v.currentTime=resume;resume=0}};
 v.onplaying=()=>{clearTimeout(timer);err.hidden=true};
 const play=()=>v.play().catch(e=>{
  if(e.name==='NotAllowedError'&&active()){clearTimeout(timer);v.controls=true;}
 });
 function next(){
  if(!active())return;
  resume=Math.max(resume,v.currentTime||0);
  destroy();
  if(url&&stage===0){
   stage=1;
   const hls=url.replace('/video/upload/','/video/upload/sp_auto/').replace(/\.mp4$/i,'.m3u8');
   watch();
   if(v.canPlayType('application/vnd.apple.mpegurl')&&!window.Hls?.isSupported()){v.src=hls;play();return}
   if(window.Hls?.isSupported()){
    const h=stream=new Hls({maxBufferLength:24,capLevelToPlayerSize:true,startLevel:0,abrEwmaDefaultEstimate:380000,backBufferLength:20});
    h.on(Hls.Events.ERROR,(_,e)=>{if(e.fatal&&stream===h)next()});
    h.on(Hls.Events.MANIFEST_PARSED,()=>{if(stream===h&&active())play()});
    h.attachMedia(v);h.loadSource(hls);play();return
   }
   clearTimeout(timer);
  }
  if(url&&stage===1){stage=2;v.src=light||src;watch()}
  else if(stage<3){stage=3;v.src=light?src:(url||src);watch()}
  else {err.hidden=false;return}
  play()
 }
 v.onerror=()=>{if(v.error&&active())next()};
 next();
}
