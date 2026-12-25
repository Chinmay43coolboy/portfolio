{
 const gallery=document.querySelector('#shorts');
 const mobile=matchMedia('(hover:none) and (pointer:coarse)');
 let current=null,frame=0;
 function pauseCurrent(){
   if(current)current.pause();
   current=null;
 }
 function update(){
   frame=0;
   const bounds=gallery.getBoundingClientRect();
   const vpPlayer=document.getElementById('videoPlayer');
   if(!mobile.matches||document.hidden||document.querySelector('dialog[open]')||(vpPlayer&&!vpPlayer.hidden)||bounds.bottom<80||bounds.top>innerHeight-80||document.body.classList.contains('category-route')){
     pauseCurrent();return;
   }
   const centre=bounds.left+bounds.width/2;
   let closest=null,distance=Infinity;
   gallery.querySelectorAll('.short-cover video').forEach(video=>{
     const rect=video.getBoundingClientRect();
     if(rect.right<=bounds.left||rect.left>=bounds.right)return;
     const delta=Math.abs(rect.left+rect.width/2-centre);
     if(delta<distance){closest=video;distance=delta;}
   });
   if(current===closest)return;
   pauseCurrent();
   if(closest){
     current=closest; if(current.dataset.preview)loadPreview(current);
     current.muted=true;current.playsInline=true;
     current.play().catch(()=>{if(current===closest)current=null;});
   }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update);}
 gallery.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule);
 window.addEventListener('focus',schedule);
 window.addEventListener('blur',pauseCurrent);
 window.addEventListener('hashchange',schedule);
 document.addEventListener('visibilitychange',schedule);
 mobile.addEventListener('change',schedule);
 new IntersectionObserver(schedule,{threshold:[0,.25,.5,.75,1]}).observe(gallery);
 new MutationObserver(schedule).observe(document.querySelector('#modal'),{attributes:true,attributeFilter:['open']});
 const vpEl=document.getElementById('videoPlayer'); if(vpEl)new MutationObserver(schedule).observe(vpEl,{attributes:true,attributeFilter:['hidden']});
 gallery.addEventListener('pointerup',schedule);
 schedule();
}
