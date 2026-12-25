document.addEventListener('click',event=>{
 const button=event.target.closest('.testimonial-photo')?.querySelector('[data-testimonial-video]');
 if(!button)return;
 const src=button.dataset.testimonialVideo;
 playPortfolioVideo(src,'posters/'+src.split('/').pop().replace('.mp4','.jpg'),button.getAttribute('aria-label'));
});