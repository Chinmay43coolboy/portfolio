document.addEventListener('click',event=>{
 const playButton=event.target.closest('.testimonial-play');
 if(!playButton)return;
 if(playButton.dataset.testimonialVideo){
   const source = playButton.dataset.testimonialVideo;
   openDialog('<video src="'+source+'" controls autoplay playsinline style="display:block;width:100%;max-height:80vh;background:#000"></video>');
   return;
 }
 openDialog('<h2>Video testimonial</h2><p>This is a design placeholder. Your client’s video will play here once added.</p>');
});
