window.addEventListener('message',function(e){
  if(!['https://www.youtube.com','https://www.youtube-nocookie.com'].includes(e.origin))return;
  try{const d=typeof e.data==='string'?JSON.parse(e.data):e.data;if(d.event==='onError')document.documentElement.dataset.youtubeError=JSON.stringify(d)}catch{}
});
(function(){
  const players=new Map();
  const visible=host=>{
    const r=host.getBoundingClientRect();
    return !document.hidden && r.width>0 && r.height>0 && r.bottom>0 && r.top<window.innerHeight && r.right>0 && r.left<window.innerWidth;
  };
  function sync(entry){
    if(!entry.ready)return;
    const inView=visible(entry.host);
    if(!inView && !entry.suspended){
      entry.suspended=true;
      const state=entry.player.getPlayerState();
      entry.resume=state===1||state===3||(!entry.release&&state===-1);
      if(!entry.release||entry.resume)entry.player.pauseVideo();
    }else if(inView && entry.suspended){
      entry.suspended=false;
      if(entry.resume)entry.player.playVideo();
    }
  }
  const observer=new IntersectionObserver(entries=>entries.forEach(({target})=>{const item=players.get(target);if(item)sync(item);}),{threshold:[0,.1]});
  window.inspectYouTube=function(){
    if(!window.YT?.Player)return;
    document.querySelectorAll('#showreelCanvas iframe[src],#tseries .release-player iframe[src]').forEach(frame=>{
      const host=frame.parentElement;
      if(players.has(host))return;
      const release=!!host.closest('#tseries');
      const entry={host,player:null,ready:false,suspended:false,resume:!release,release};
      players.set(host,entry);
      entry.player=new YT.Player(frame,{events:{
        onReady:e=>{
          entry.ready=true;
          entry.player=e.target;
          if(release){
            document.documentElement.dataset.ishareyReady='true';
            // Keep YouTube's own thumbnail and let the viewer start playback.
            entry.suspended=!visible(host);
          }else{
            e.target.mute();
            if(visible(host)) e.target.playVideo();
            else{entry.suspended=true;entry.resume=true;e.target.pauseVideo();}
          }
          observer.observe(host);
        },
        onError:e=>{if(release)document.documentElement.dataset.ishareyError=String(e.data)},
        onStateChange:e=>{
          if(release)document.documentElement.dataset.ishareyState=String(e.data);
          if(entry.ready&&!visible(host)&&(e.data===1||e.data===3)){
            entry.resume=true;entry.suspended=true;e.target.pauseVideo();
          }
        }
      }});
    });
  };
  window.onYouTubeIframeAPIReady=window.inspectYouTube;
  window.addEventListener('hashchange',()=>{if(window.YT?.Player)requestAnimationFrame(window.inspectYouTube);players.forEach(sync)});
  document.addEventListener('visibilitychange',()=>players.forEach(sync));
})();
