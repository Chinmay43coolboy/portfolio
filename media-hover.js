document.addEventListener('click',event=>{
 const button=event.target.closest('.bts-image');
 if(!button)return;
 const photo=button.querySelector('img');
 openDialog('<img class="bts-expanded" src="'+photo.src+'" alt="'+photo.alt+'" style="display:block;max-width:100%;max-height:80vh;object-fit:contain;margin:auto">');
});
