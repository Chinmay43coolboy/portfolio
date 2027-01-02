/* Responsive locally encoded WebP assets. Original files remain available. */
const portfolioOptimizedImages={"artwork/image-b744a5cda274.png":[["optimized/artwork-image-b744a5cda274-480.webp",480],["optimized/artwork-image-b744a5cda274-590.webp",590]],"artwork/organic-reel-04.png":[["optimized/artwork-organic-reel-04-160.webp",160],["optimized/artwork-organic-reel-04-375.webp",375]],"artwork/the-idea-reel.png":[["optimized/artwork-the-idea-reel-160.webp",160],["optimized/artwork-the-idea-reel-480.webp",480],["optimized/artwork-the-idea-reel-627.webp",627]],"artwork/isharey-reel.png":[["optimized/artwork-isharey-reel-160.webp",160],["optimized/artwork-isharey-reel-480.webp",480],["optimized/artwork-isharey-reel-626.webp",626]],"artwork/organic-reel-03.png":[["optimized/artwork-organic-reel-03-160.webp",160],["optimized/artwork-organic-reel-03-379.webp",379]],"artwork/organic-reel-05.png":[["optimized/artwork-organic-reel-05-160.webp",160],["optimized/artwork-organic-reel-05-375.webp",375]],"artwork/image-ab99b94376ff.png":[["optimized/artwork-image-ab99b94376ff-359.webp",359]],"artwork/image-1cbcb4b038a1.png":[["optimized/artwork-image-1cbcb4b038a1-360.webp",360]],"artwork/image-4c1880576258.png":[["optimized/artwork-image-4c1880576258-360.webp",360]],"artwork/image-79af5a43c6a1.png":[["optimized/artwork-image-79af5a43c6a1-360.webp",360]],"artwork/image-5b780fd46c26.png":[["optimized/artwork-image-5b780fd46c26-248.webp",248]],"artwork/image-0ea1ef7a3924.png":[["optimized/artwork-image-0ea1ef7a3924-360.webp",360]],"artwork/image-782d6f7bd581.png":[["optimized/artwork-image-782d6f7bd581-360.webp",360]],"posters/sergio-testimonial.jpg":[["optimized/posters-sergio-testimonial-464.webp",464]],"posters/atharvamusic-testimonial-updated.jpg":[["optimized/posters-atharvamusic-testimonial-updated-480.webp",480],["optimized/posters-atharvamusic-testimonial-updated-576.webp",576]],"posters/tanmay-luthia-testimonial.jpg":[["optimized/posters-tanmay-luthia-testimonial-480.webp",480],["optimized/posters-tanmay-luthia-testimonial-1000.webp",1000]],"posters/ajit-mahato-testimonial-full.jpg":[["optimized/posters-ajit-mahato-testimonial-full-480.webp",480],["optimized/posters-ajit-mahato-testimonial-full-1000.webp",1000]],"posters/ido-reel.jpg":[["optimized/posters-ido-reel-480.webp",480],["optimized/posters-ido-reel-720.webp",720]],"posters/social-short-01.jpg":[["optimized/posters-social-short-01-480.webp",480],["optimized/posters-social-short-01-720.webp",720]],"posters/fraxxo-talk.jpg":[["optimized/posters-fraxxo-talk-480.webp",480],["optimized/posters-fraxxo-talk-720.webp",720]],"posters/auction-talk-1.jpg":[["optimized/posters-auction-talk-1-480.webp",480],["optimized/posters-auction-talk-1-720.webp",720]],"posters/peptavo-12-module.png":[["optimized/posters-peptavo-12-module-430.webp",430]],"artwork/image-0fd80baf5d32.png":[["optimized/artwork-image-0fd80baf5d32-320.webp",320],["optimized/artwork-image-0fd80baf5d32-640.webp",640]],"artwork/image-42e24308b747.png":[["optimized/artwork-image-42e24308b747-320.webp",320],["optimized/artwork-image-42e24308b747-633.webp",633]],"artwork/image-dc51fe8b9111.png":[["optimized/artwork-image-dc51fe8b9111-320.webp",320],["optimized/artwork-image-dc51fe8b9111-640.webp",640]],"artwork/image-e263281f3ba2.png":[["optimized/artwork-image-e263281f3ba2-320.webp",320],["optimized/artwork-image-e263281f3ba2-459.webp",459]],"artwork/image-a2081aec8c76.png":[["optimized/artwork-image-a2081aec8c76-320.webp",320],["optimized/artwork-image-a2081aec8c76-452.webp",452]],"posters/saas-v1.jpg":[["optimized/posters-saas-v1-480.webp",480],["optimized/posters-saas-v1-960.webp",960]],"posters/tu-hi-meri-shab-hai.jpg":[["optimized/posters-tu-hi-meri-shab-hai-480.webp",480],["optimized/posters-tu-hi-meri-shab-hai-1000.webp",1000]],"posters/music-hybrid.jpg":[["optimized/posters-music-hybrid-480.webp",480],["optimized/posters-music-hybrid-1000.webp",1000]],"posters/almost-human.jpg":[["optimized/posters-almost-human-480.webp",480],["optimized/posters-almost-human-1000.webp",1000]],"posters/ad-3b.jpg":[["optimized/posters-ad-3b-480.webp",480],["optimized/posters-ad-3b-720.webp",720]],"posters/milad-teaser.jpg":[["optimized/posters-milad-teaser-480.webp",480],["optimized/posters-milad-teaser-1000.webp",1000]],"posters/property-lodha.jpg":[["optimized/posters-property-lodha-480.webp",480],["optimized/posters-property-lodha-720.webp",720]],"posters/simpson-vsl.jpg":[["optimized/posters-simpson-vsl-480.webp",480],["optimized/posters-simpson-vsl-1000.webp",1000]],"posters/social-ad.jpg":[["optimized/posters-social-ad-480.webp",480],["optimized/posters-social-ad-720.webp",720]],"posters/soft-drink-motion.jpg":[["optimized/posters-soft-drink-motion-480.webp",480],["optimized/posters-soft-drink-motion-512.webp",512]]};
function optimizedImageUrl(key, small=false) { const variants=portfolioOptimizedImages[key];return variants?(small?variants[0][0]:variants[variants.length-1][0]):key; }
function optimizedImageAttrs(key,sizes) { const a=portfolioOptimizedImages[key];return 'src="'+optimizedImageUrl(key)+'"'+(a&&a.length>1?' srcset="'+a.map(v=>v[0]+' '+v[1]+'w').join(', ')+'" sizes="'+sizes+'"':''); }
function setOptimizedImage(img,key,sizes) { const a=portfolioOptimizedImages[key];img.loading='lazy';img.decoding='async';if(a&&a.length>1){img.sizes=sizes;img.srcset=a.map(v=>v[0]+' '+v[1]+'w').join(', ');}img.src=optimizedImageUrl(key); }
window.portfolioOptimizedImageUrl=optimizedImageUrl;
window.setPortfolioOptimizedImage=setOptimizedImage;
document.querySelector("#shortPrev").onclick=()=>document.querySelector("#shorts").scrollBy({left:-340,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});document.querySelector("#shortNext").onclick=()=>document.querySelector("#shorts").scrollBy({left:340,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});const groups=['All work','Brands & Marketing','Creators & Podcasts','Motion & SaaS','Music & Visualizers'];
const data=[
{id:'saas-v1',title:'OnPoint Saas',sub:'SaaS animation · Motion design',type:'saas',cat:[3],featured:true,localVideo:'assets/saas-animation-v1.mp4'},
{id:'saas-youtube-02',title:'Dr Jesse Morse Saas',sub:'SaaS animation · Motion design',type:'saas',cat:[3],hoverYoutube:'0VL_YG5kuhc'},
{id:'motion-youtube-vertical',title:'Peptavo Short',sub:'Motion graphics · Vertical',type:'saas',cat:[3],short:true,hoverYoutube:'ByjVlNVYPuY'},
{id:'milad-teaser',title:'Milad / Teaser',sub:'Teaser · Video editing',type:'podcast',cat:[2],featured:true,localVideo:'assets/milad-teaser.mp4'},
{id:'simpson-vsl',title:'Simpson / VSL',sub:'Sales video · Editing',type:'talk',cat:[1],featured:true,localVideo:'assets/simpson-vsl.mp4'},
{id:'music-hybrid',title:'Kaam 25 / Martin Madarazo',sub:'Music visualizer',type:'music',cat:[4],featured:true,localVideo:'assets/kaam-25-visualizer.mp4'},
{id:'social-short-01',localVideo:'assets/the-call.mp4',title:'The Call / Crystal Vlog',sub:'Part 1 · The Insensibles',type:'social',cat:[],short:true},
{id:'fraxxo-talk',title:'Fraxxo',sub:'Talking head · Vertical',type:'talk',cat:[2],short:true,localVideo:'assets/fraxxo-talking-head.mp4'},
{id:'auction-talk-1',title:'Auction Reel 1',sub:'Talking head · Vertical',type:'talk',cat:[],short:true,localVideo:'assets/auction-reel-1.mp4'},
{id:'property-lodha',title:'Lodha',sub:'Real estate · Vertical',type:'estate',cat:[],short:true,localVideo:'assets/lodha-captioned.mp4'},
{id:'ad-3b',title:'Ad 3 (B)',sub:'Social ad · Vertical',type:'social',cat:[],short:true,localVideo:'assets/ad-3b.mp4'},
{id:'social-ad',title:'Social Ad',sub:'Social ad · Vertical',type:'social',cat:[],short:true,localVideo:'assets/social-ad.mp4'},
{id:'soft-drink-motion',title:'Coco Cola Documentary',sub:'Motion graphics · Vertical',type:'saas',cat:[3],short:true,hoverYoutube:'QCy5ggNvnqA'},
{id:'almost-human',title:'Almost Human',sub:'Short-form edit · Vertical',type:'social',cat:[],short:true,localVideo:'assets/almost-human.mp4'},
{id:'tu-hi-meri-shab-hai',title:'Tu Hi Meri Shab Hai',sub:'Music edit · Vertical',type:'music',cat:[4],short:true,localVideo:'assets/tu-hi-meri-shab-hai.mp4'},
{id:'short-extra-4',title:'Social edit / 02',sub:'Instagram edit · Vertical',type:'music',cat:[2],short:true},
{id:'short-extra-5',title:'Maps / vertical',sub:'Map animation · Vertical',type:'motion',cat:[3],short:true},
{id:'short-extra-6',title:'Social edit / 03',sub:'Short-form video · Vertical',type:'estate',cat:[2],short:true},
{id:'marathon',title:'Marathon Realty / Nirvana Collection',sub:'Brand & real estate film · 13:22',type:'estate',cat:[1],video:'-0jir3dFFWI'},
{id:'brand-two',title:'Brand film / 02',sub:'Commercial storytelling',type:'estate',cat:[1]},
{id:'saas-two',title:'SaaS / animation 02',sub:'Product animation',type:'saas',cat:[3]},
{id:'map',title:'Maps / a sense of place',sub:'Map animation',type:'motion alt',cat:[3]},
{id:'vsl',title:'VSL / from interest to action',sub:'Sales video · Editing',type:'talk',cat:[1]},
{id:'event',title:'Events / the highlights',sub:'Event editing · Collection',type:'podcast',cat:[1]},
{id:'visualizer-one',title:'Kaam 25 / Martin Madarazo',sub:'Music visualizer',type:'music',cat:[4],localVideo:'assets/kaam-25-visualizer.mp4'},
{id:'visualizer-two',title:'Shootout at Lokhandwala Edit',sub:'Music visuals',type:'music',cat:[4],video:'HYcs6fAq4vg'},
{id:'visualizer-three',title:'Aashiqui 2 edit',sub:'Music visuals',type:'music',cat:[4],video:'72J933DI6EA',musicYoutube:true,square:true},
{id:'visualizer-four',title:'Rakhlo tum Chupake edit',sub:'Music visuals',type:'music',cat:[4],video:'DTmE92_zeAc',musicYoutube:true,square:true}];
function artwork(p){
 if(p.musicPreview)return '<button type="button" class="art music-card-preview'+(p.short?' vertical':'')+'" '+(p.musicYoutubeId?'data-music-youtube="'+p.musicYoutubeId+'"':'data-project="'+p.id+'"')+' aria-label="Play '+p.title+'"><img class="music-poster" src="'+p.poster+'" alt="" loading="lazy"><video muted loop playsinline preload="none" poster="'+p.poster+'" data-music-preview="'+p.musicPreview+'" data-preview="'+p.localVideo+'" aria-hidden="true"></video></button>';
 if(p.musicYoutube)return '<a class="art music-youtube-preview" data-music-youtube="'+p.video+'" href="https://www.youtube.com/watch?v='+p.video+'" target="_blank" rel="noopener" aria-label="Watch '+p.title+' on YouTube"><img class="music-poster" src="https://i.ytimg.com/vi/'+p.video+'/hqdefault.jpg" alt="" loading="lazy"></a>';
 if(p.categoryPreview)return '<button type="button" class="art" data-category-hover data-project="'+p.id+'" aria-label="Play '+p.title+'"><video muted loop playsinline preload="none" poster="'+p.poster+'" data-music-preview="'+p.categoryPreview+'" data-preview="'+p.localVideo+'" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" aria-hidden="true"></video></button>';
 if(p.id==='vertical-edit-4'&&p.localVideo){
  const source=window.portfolioR2?.[p.localVideo] || window.portfolioCloud[p.localVideo];
  const poster='posters/ido-reel.jpg';
  return '<button type="button" class="art vertical-local-preview" data-local-hover data-local-src="'+p.localVideo+'" aria-label="Play Ido Lederman"><video src="'+source+'" poster="'+poster+'" muted loop playsinline preload="none"></video></button>';
 }

 if (p.id?.startsWith('vertical-edit-') && p.hoverYoutube) {
  const poster={'vertical-edit-1':'posters/social-short-01.jpg','vertical-edit-2':'posters/fraxxo-talk.jpg','vertical-edit-3':'posters/auction-talk-1.jpg'}[p.id];
  const thumb=poster||'https://i.ytimg.com/vi/'+p.hoverYoutube+'/maxresdefault.jpg';
  return '<button type="button" class="art motion-hover estate-vertical" data-vertical-youtube="' + p.hoverYoutube + '" aria-label="Play ' + p.title + '"><img src="'+thumb+'" '+(poster?'':'data-yt-thumb="'+p.hoverYoutube+'" data-thumb-tier="0"')+' alt="" loading="lazy" decoding="async"></button>';
 }
 if(p.hoverYoutube)return '<a class="art '+(['saas','creator-hover'].includes(p.type)?'motion-hover':'estate-hover')+' '+(p.short?'estate-vertical':'')+'" href="https://www.youtube.com/watch?v='+p.hoverYoutube+'" target="_blank" rel="noopener" data-youtube-hover="'+p.hoverYoutube+'" aria-label="Watch '+p.title+' on YouTube"><img src="https://i.ytimg.com/vi/'+p.hoverYoutube+'/hqdefault.jpg" alt="'+p.title+'" loading="lazy"></a>';

 if(p.externalUrl)return '<a class="art" href="'+p.externalUrl+'" target="_blank" rel="noopener" aria-label="Watch ISHAREY on YouTube"><img src="https://i.ytimg.com/vi/5S7Wy1Gt-Jc/hqdefault.jpg" alt="ISHAREY — AtharvaMusic, T-Series" style="width:100%;height:100%;object-fit:cover"></a>';
 if(p.video)return '<div class="art remote-project" aria-label="'+p.title+'"><iframe style="position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none" src="https://www.youtube.com/embed/'+p.video+'?autoplay=1&mute=1&loop=1&playlist='+p.video+'&controls=0&playsinline=1&rel=0&enablejsapi=1&origin=' + encodeURIComponent(location.origin) + '" title="'+p.title+'" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="origin"></iframe><span class="asset-label">MUSIC VISUALIZER</span></div>';
 if(p.short && p.localVideo) return '<button class="art vertical short-cover" data-project="'+p.id+'" aria-label="Play '+p.title+'"><video muted playsinline loop preload="none" data-preview="'+p.localVideo+'#t=0.1"></video></button>';if(p.localVideo)return '<button class="art local-project" data-project="'+p.id+'" aria-label="Play '+p.title+'"><video data-preview="'+p.localVideo+'#t=1" muted loop playsinline preload="metadata" aria-hidden="true"></video><span class="asset-label">SELECTED WORK</span></button>';let inner='';if(p.type==='estate')inner='<div class="buildings"><i></i><i></i><i></i></div>';if(p.type==='saas')inner='<div class="ui"><b>A clearer workflow.</b><div class="bars"><i></i><i></i><i></i><i></i></div></div>';if(p.type==='podcast')inner='<div class="wave">'+Array.from({length:35},(_,i)=>'<i style="--h:'+((i*17%55)+8)+'px"></i>').join('')+'</div><div class="mic"></div>';if(p.type==='music')inner='<div class="orb"></div>';if(p.type==='talk')inner='<div class="portrait"></div><div class="caption">Make every word count.</div>';let title=p.type.startsWith('motion')?'MAKE<br>IT <b>MOVE.</b>':p.type==='estate'?'A different<br>perspective.':p.type==='saas'?'Complex → clear.':p.type==='podcast'?'Worth a listen.':'Sound. Into sight.';return '<button class="art '+p.type+(p.short?' vertical':'')+'" data-project="'+p.id+'" aria-label="Open '+p.title+'"><span class="asset-label">'+(p.video?'REAL PROJECT · WATCH FILM':'ILLUSTRATIVE VIDEO PLACEHOLDER')+'</span>'+inner+'<span class="art-title">'+title+'</span></button>'}
function card(p,n){return '<article class="card">'+artwork(p)+'<div class="meta"><div><h3>'+p.title+'</h3><p>'+p.sub+'</p></div><span>'+String(n+1).padStart(2,'0')+'</span></div></article>'}
document.querySelector('#featured').innerHTML=data.filter(p=>p.featured).map(p=>p.id==='saas-v1'?{...p,localVideo:'reel-previews/saas-featured-original.mp4'}:p.id==='milad-teaser'?{...p,localVideo:'reel-previews/featured-02-latest.mp4'}:p.id==='simpson-vsl'?{...p,title:'Bagul edit',sub:'Video editing',localVideo:'reel-previews/bagul-edit.mp4'}:p).map(card).join('');const shortFormReels = data.filter(p => p.short && p.id !== 'motion-youtube-vertical').slice(0, 9)
  .map(p => {
    if (p.id === 'property-lodha') return {...p, localVideo: 'reel-previews/villa-original.mp4'};
    if (p.id === 'auction-talk-1') return {...p, localVideo: 'reel-previews/auction-original.mp4'};
    if (p.id === 'ad-3b') return {...p, localVideo: 'reel-previews/peptavo-original.mp4'};
    if (p.id === 'fraxxo-talk') return {...p, localVideo: 'reel-previews/fraxxo-original.mp4'};
    if (p.id === 'social-ad') return {...p, localVideo: 'assets/social-ad.mp4'};
    if (p.id === 'social-short-01') return {...p, localVideo: 'reel-previews/sensibly-original.mp4'};
    const source = p.id === 'soft-drink-motion' ? 'assets/soft-drink-motion.mp4' : p.localVideo;
    const suffix = '-small.mp4';
    return {...p, hoverYoutube: undefined, localVideo: source.replace('assets/', 'reel-previews/').replace('.mp4', suffix)};
  });
shortFormReels.push({id:'ido-reel',title:'Ido Lederman',sub:'',short:true,localVideo:'reel-previews/ido-original.mp4'});
document.querySelector('#shorts').innerHTML = shortFormReels.map(card).join('');

const modal=document.querySelector('#modal'),body=document.querySelector('#modalContent');let returnFocus;
function openDialog(html){returnFocus=document.activeElement;body.innerHTML=html;modal.showModal()}
document.addEventListener('click',e=>{let b=e.target.closest('[data-project]');if(!b)return;const clip=b.querySelector('video[data-preview]');if(clip)return playPortfolioVideo(clip.dataset.preview.split('#')[0],clip.dataset.poster||clip.poster,b.getAttribute('aria-label'));let p=(b.closest("#shorts") ? shortFormReels : b.closest("#featured") ? data.map(p=>p.id==='saas-v1'?{...p,localVideo:'reel-previews/saas-featured-original.mp4'}:p.id==='milad-teaser'?{...p,localVideo:'reel-previews/featured-02-latest.mp4'}:p.id==='simpson-vsl'?{...p,title:'Bagul edit',sub:'Video editing',localVideo:'reel-previews/bagul-edit.mp4'}:p) : data).find(x=>x.id===b.dataset.project);openDialog('<h2>'+p.title+'</h2><p>'+p.sub+'</p>'+(p.localVideo?'<video controls autoplay playsinline preload="metadata" style="width:100%;max-height:70vh;background:#000" src="'+p.localVideo+'"></video>':p.video?'<iframe src="https://www.youtube.com/embed/'+p.video+'" class="'+(p.short?'short-player':'')+'" title="'+p.title+'" referrerpolicy="origin" allow="fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe><p><a class="pill" href="https://www.youtube.com/watch?v='+p.video+'" target="_blank" rel="noopener">Watch on YouTube ↗</a></p>':'<div class="demo-panel"><span class="number">VIDEO SLOT / PROTOTYPE</span><p>Your finished video will play here. The artwork on this prototype is an illustration, not a frame from your work.</p></div>'))});
document.querySelector('.close').onclick=()=>modal.close();modal.addEventListener('close',()=>{if(modal.open)return;body.innerHTML='';returnFocus?.focus()});modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});


// Keep a bounded set of tiny local hover clips warm; never fetch the full video on hover.
const warmClips=new Map();
function loadPreview(video){
 const source=video.dataset.preview.split('#')[0];
 if(!video.hasAttribute('src')){
  video.preload='auto';
  video.src='clips/'+source.split('/').pop();
  video.addEventListener('error',function fallback(){
   const alternate=window.portfolioR2?.[source]||window.portfolioCloud?.[source];
   if(alternate&&video.hasAttribute('src')&&!video.src.includes(alternate)){
    video.src=alternate;
    if(video.closest('.short-cover')===hoveredShort)video.play().catch(()=>{});
   }
  },{once:true});
 }
 warmClips.delete(video);warmClips.set(video,Date.now());
 while(warmClips.size>4){
  const victim=[...warmClips.keys()].find(v=>v!==video&&v.paused);
  if(!victim)break;
  warmClips.delete(victim);victim.removeAttribute('src');victim.load();
 }
}
for(const event of ['playing','pause','ended','error','emptied']){
 document.addEventListener(event,e=>{
  if(e.target instanceof HTMLVideoElement && e.target.dataset.preview)
   e.target.parentElement.classList.toggle('playing',event==='playing'&&!e.target.paused);
 },true);
}
const strip=document.querySelector('#shorts');


function previewCard(card){
 const clip=card.querySelector('video[data-preview]');
 if(!clip||modal.open)return;
 loadPreview(clip);
 clip.muted=true;
 clip.play().catch(()=>{});
}
const visibleObserver=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  const video=target.querySelector('video[data-preview]');
  if(!video)continue;
  if(!isIntersecting){video.pause();continue;}
  // Warm at most the first three currently visible cards, after layout settles.
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches||navigator.connection?.saveData)continue;
  setTimeout(()=>{
   if(document.hidden||hoveredShort)return;
   const r=target.getBoundingClientRect(), host=strip.getBoundingClientRect();
   if(r.right>Math.max(0,host.left)&&r.left<Math.min(innerWidth,host.right)&&r.bottom>0&&r.top<innerHeight&&warmClips.size<3)loadPreview(video);
  },150);
 }
},{threshold:.15});
for(const card of document.querySelectorAll('#shorts [data-project],#featured [data-project]')){
 const clip=card.querySelector('video');
 if(!clip)continue;
 const originalPoster=card.closest('#shorts') && card.dataset.project==='ad-3b' ? 'posters/peptavo-12-module.png' : 'posters/'+card.dataset.project+'.jpg';
 clip.dataset.poster=optimizedImageUrl(originalPoster);
 const still=new Image();
 still.className='still';still.alt='';
 setOptimizedImage(still,originalPoster,card.closest('#shorts')?'(max-width: 700px) 80vw, 360px':'(max-width: 700px) 92vw, 50vw');
 card.prepend(still);
 if(!card.closest('#featured'))visibleObserver.observe(card);
 /* Featured simultaneous previews are owned by video-player.js. */
}
/* Featured autoplay + the custom video player live in video-player.js. */
let hoveredShort;
let previewTimer;
function stopShortPreview() {
  clearTimeout(previewTimer);
  const video = hoveredShort?.querySelector('video'); if (video) video.pause();
  hoveredShort = null;
}
strip.addEventListener('pointerover', event => {
  const card = event.target.closest('.short-cover');
  if (event.pointerType !== 'mouse' || event.buttons || !card || card === hoveredShort) return;
  stopShortPreview();
  hoveredShort = card;
  previewCard(card);
});
strip.addEventListener('pointerout', event => {
  if (hoveredShort && !hoveredShort.contains(event.relatedTarget)) stopShortPreview();
});
strip.addEventListener('pointerdown', stopShortPreview);
strip.addEventListener('click', stopShortPreview);
window.addEventListener('blur', stopShortPreview);
strip.addEventListener('focusin', e=>{const card=e.target.closest('.short-cover');if(card){stopShortPreview();hoveredShort=card;previewCard(card)}});
strip.addEventListener('focusout',e=>{if(hoveredShort&&!hoveredShort.contains(e.relatedTarget))stopShortPreview()});

let scrollTarget=0, scrollFrame=0, scrollTime=0;
function smoothStripScroll(time) {
 const elapsed=Math.min(64,time-(scrollTime||time-16));
 scrollTime=time;
 const distance=scrollTarget-strip.scrollLeft;
 strip.scrollLeft+=distance*(1-Math.exp(-elapsed/90));
 if(Math.abs(distance)>.5) scrollFrame=requestAnimationFrame(smoothStripScroll);
 else {strip.scrollLeft=scrollTarget;scrollFrame=0;scrollTime=0;}
}
function stopStripScroll() {
 cancelAnimationFrame(scrollFrame);
 scrollFrame=0;
 scrollTime=0;
 scrollTarget=strip.scrollLeft;
}
strip.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.shiftKey)return;
 const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 const amount=delta*(e.deltaMode===1?18:e.deltaMode===2?strip.clientWidth:1);
 if(!amount)return;
 e.preventDefault();
 if(!scrollFrame)scrollTarget=strip.scrollLeft;
 scrollTarget+=amount;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){strip.scrollLeft=scrollTarget;return;}
 if(!scrollFrame)scrollFrame=requestAnimationFrame(smoothStripScroll);
},{passive:false});
let drag=null,suppressClick=false;
const originals=Array.from(strip.children);
const before=document.createDocumentFragment(),after=document.createDocumentFragment();
originals.forEach(card=>{before.append(card.cloneNode(true));after.append(card.cloneNode(true));});
strip.prepend(before);strip.append(after);
strip.querySelectorAll('.short-cover').forEach(c=>visibleObserver.observe(c));
let cycleWidth=0;
function measureLoop(){stopStripScroll();cycleWidth=strip.children[originals.length].offsetLeft-strip.children[0].offsetLeft;strip.scrollLeft=cycleWidth;}
function wrapLoop(){if(!cycleWidth)return;const current=strip.scrollLeft;let shift=0;if(current<cycleWidth*.5)shift=cycleWidth;else if(current>cycleWidth*1.5)shift=-cycleWidth;if(shift){scrollTarget+=shift;strip.scrollLeft=current+shift;if(drag)drag.left+=shift;}}
strip.addEventListener('scroll',wrapLoop,{passive:true});
requestAnimationFrame(measureLoop);
let resizeFrame;window.addEventListener('resize',()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(measureLoop);});

strip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;stopStripScroll();drag={x:e.clientX,left:strip.scrollLeft,id:e.pointerId,moved:false};suppressClick=false;});
strip.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>6&&!drag.moved){drag.moved=true;strip.setPointerCapture(e.pointerId);strip.classList.add('dragging');}if(drag.moved){e.preventDefault();strip.scrollLeft=drag.left-dx;}});
function endStripDrag(){if(!drag)return;suppressClick=drag.moved;drag=null;strip.classList.remove('dragging');if(suppressClick)setTimeout(()=>suppressClick=false,0);}
strip.addEventListener('pointerup',endStripDrag);strip.addEventListener('pointercancel',endStripDrag);window.addEventListener('pointerup',endStripDrag);
strip.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation();}},{capture:true});
strip.addEventListener('dragstart',e=>e.preventDefault());
strip.addEventListener('keydown',e=>{if(e.target!==strip)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();strip.scrollBy({left:e.key==='ArrowRight'?280:-280,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}});

const workCategories=[
{slug:'real-estate',name:'Real Estate',desc:'Property films, speed ramps, and spaces brought to life.',tint:'#b6c7aa',match:p=>p.id.includes('property')||p.id==='marathon'},
{slug:'motion-saas',name:'Motion & SaaS',desc:'Product stories, map animations, and ideas in motion.',tint:'#c2afd8',match:p=>p.cat.includes(3)},
{slug:'podcasts-creators',name:'Podcasts & Creators',desc:'Teasers, talking heads, and stories with a human voice.',tint:'#d5b7a3',match:p=>p.id.includes('talk')||p.id.includes('podcast')||p.id==='milad-teaser'||p.id==='short-extra-1'},
{slug:'brands-sales',name:'Vertical Edits',desc:'Brand films, VSLs, and content built around an offer.',tint:'#dbcd80',match:p=>p.id.includes('brand')||p.id.includes('vsl')},
{slug:'music-visualizers',name:'Music & Visualizers',desc:'Music videos and visual worlds shaped around sound.',tint:'#b9b3d5',match:p=>p.cat.includes(4)},
{slug:'social-events',name:'Social & Events',desc:'Short-form edits, highlights, and moments worth sharing.',tint:'#a9c4ca',match:p=>p.short||p.id==='event'}, {slug:'brand-films',name:'Brand Films',desc:'',tint:'#dbcd80',match:p=>['ad-3b','social-ad'].includes(p.id)}
];
const collectionMedia=[
{video:'assets/lodha-captioned.mp4',note:'Spaces. In motion.'},
{video:'assets/saas-animation-v1.mp4',note:'Ideas, made visible.'},
{video:'assets/milad-teaser.mp4',note:'People worth listening to.'},
{video:'assets/ad-3b.mp4',note:'Stories that sell.'},
{video:'assets/kaam-25-visualizer.mp4',note:'A different frequency.'},
{youtube:'QukK7zYmbb8',note:'Made to stop the scroll.'},{youtube:'-0jir3dFFWI',note:'Brand Films'}
];
document.querySelector('.bin-grid').innerHTML = workCategories.map((category, index) => {
 const media = collectionMedia[index];
 const binImages = {"podcasts-creators":"artwork/image-0fd80baf5d32.png","brand-films":"https://i.ytimg.com/vi/-0jir3dFFWI/hqdefault.jpg","brands-sales":"artwork/image-42e24308b747.png","motion-saas":"artwork/image-dc51fe8b9111.png"};
 const thumbnail = category.slug === 'brands-sales' ? "<span class=\"bin-portraits\"><img src=\"optimized/artwork-image-42e24308b747-633.webp\" alt=\"\" loading=\"lazy\" decoding=\"async\"><img src=\"optimized/artwork-image-e263281f3ba2-459.webp\" alt=\"\" loading=\"lazy\" decoding=\"async\"><img src=\"optimized/artwork-image-a2081aec8c76-452.webp\" alt=\"\" loading=\"lazy\" decoding=\"async\"></span>" : binImages[category.slug] ? '<img '+optimizedImageAttrs(binImages[category.slug],'180px')+' alt="" loading="lazy" decoding="async">' : media.video
   ? '<img loading="lazy" alt="" '+optimizedImageAttrs('posters/'+(['property-lodha','saas-v1','milad-teaser','ad-3b','music-hybrid'][index])+'.jpg','180px')+'>'
   : '<img src="' + (media.youtube ? 'https://i.ytimg.com/vi/' + media.youtube + '/hqdefault.jpg' : media.image) + '" alt="" loading="lazy">';
 return '<a class="bin-card" href="#work/' + category.slug + '"><span class="bin-thumb">' + thumbnail + '</span>' + category.name + '</a>';
}).join('');
document.querySelector('.bin-note').textContent = workCategories.length + ' project bins';
document.querySelector('#categoryGrid').innerHTML = workCategories.map(category =>
  `<a class="project-folder" href="#work/${category.slug}">
    <svg viewBox="0 0 120 104" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="folder-back-${category.slug}" x2="0" y2="1">
          <stop stop-color="#47b7e8"/><stop offset="1" stop-color="#0878b9"/>
        </linearGradient>
        <linearGradient id="folder-front-${category.slug}" x2="0" y2="1">
          <stop stop-color="#78daf5"/><stop offset=".84" stop-color="#54c4e8"/><stop offset="1" stop-color="#39a8d2"/>
        </linearGradient>
      </defs>
      <path d="M8 20a10 10 0 0 1 10-10h18c5 0 8 2 12 5l3 2c2 1 4 2 7 2h44a10 10 0 0 1 10 10v47H8Z" fill="url(#folder-back-${category.slug})"/>
      <rect x="8" y="26" width="104" height="72" rx="9" fill="url(#folder-front-${category.slug})"/>
    </svg>
    <span>${category.name}</span>
  </a>`
).join('');

// Project folders are static previews. Playback is only initiated by clicking.
function folderCard(p,n){
 const youtube=p.musicYoutubeId||p.hoverYoutube||p.video;
 if(!youtube&&!p.localVideo)return card(p,n);
 const vertical=!!p.short;
 const square=!!p.square;
 const existingPoster={'vertical-edit-1':'posters/social-short-01.jpg','vertical-edit-2':'posters/fraxxo-talk.jpg','vertical-edit-3':'posters/auction-talk-1.jpg','vertical-edit-4':'posters/ido-reel.jpg'}[p.id]||p.poster;
 const poster=existingPoster||(youtube?'https://i.ytimg.com/vi/'+youtube+'/maxresdefault.jpg':'posters/'+p.id+'.jpg');
 const layoutClass=youtube?(p.musicYoutube?'music-youtube-preview':(['saas','creator-hover'].includes(p.type)?'motion-hover':'estate-hover')+(vertical?' estate-vertical':'')):(p.id==='vertical-edit-4'?'vertical-local-preview':p.musicPreview?'music-card-preview'+(vertical?' vertical':''):vertical?'vertical':'');
 const attr=youtube?'data-folder-youtube="'+youtube+'"':'data-folder-local="'+p.localVideo+'"';
 const fallback=youtube&&!existingPoster?' data-yt-thumb="'+youtube+'" data-thumb-tier="0"':'';
 const label='Play '+p.title+(youtube?' on YouTube':'');
 const overlay=youtube?'<span class="folder-youtube-title">'+p.title+'</span><span class="folder-youtube-label">YouTube</span>':'';
 return '<article class="card"><button type="button" class="art folder-video '+layoutClass+(youtube?' folder-video-youtube':'')+(square?' folder-square':'')+'" '+attr+' data-folder-portrait="'+vertical+'" data-folder-square="'+square+'" aria-label="'+label+'"><img class="folder-thumbnail" '+optimizedImageAttrs(poster,vertical?'(max-width: 700px) 48vw, 33vw':'(max-width: 700px) 48vw, 50vw')+fallback+' alt="" loading="lazy" decoding="async">'+overlay+'<span class="folder-play-icon" aria-hidden="true"></span></button><div class="meta"><div><h3>'+p.title+'</h3><p>'+p.sub+'</p></div><span>'+String(n+1).padStart(2,'0')+'</span></div></article>';
}

function renderCategoryRoute(){
 const slug=location.hash.startsWith('#work/')?location.hash.slice(6):'';const c=slug==='filmmaking'?{slug:'filmmaking'}:workCategories.find(c=>c.slug===slug);const page=document.querySelector('#categoryPage');
 document.body.classList.toggle('category-route',!!c);page.classList.toggle('hidden',!c);
 if(!c){page.innerHTML='';document.title='Chinmay — Editing in every dimension';requestAnimationFrame(()=>{const target=document.getElementById(location.hash.slice(1));if(target)target.scrollIntoView({behavior:'instant'});});return;}
 if(c.slug==='filmmaking'){
 page.className='category-page filmmaker-page';
 const films = [
 {id:'2li1LOAjGXc',title:'Kaam 25'},
 {id:'Wy8sN-9isGA',title:'Wazan'},
 {id:'Oiluz8ptNNI',title:'EVM Charger Ad',vertical:true},
 {id:'pGUnDYfSV6Y',title:'Home Tour',vertical:true},
 {id:'rJ-fBbfdz-k',title:'Havanya Ad',vertical:true}
 ];
 page.innerHTML='<a class="category-back" href="#filmmaker">← Back to portfolio</a><h1>My filmmaking <em>work.</em></h1><p>Concepts brought to life through directing, shooting, and editing.</p><div class="film-selection">'+films.map(f=>'<article class="'+(f.vertical?'portrait-film':'')+'"><button type="button" class="art folder-video folder-video-youtube" data-folder-youtube="'+f.id+'" data-folder-portrait="'+!!f.vertical+'" aria-label="Play '+f.title+' on YouTube"><img class="folder-thumbnail" src="https://i.ytimg.com/vi/'+f.id+'/maxresdefault.jpg" data-yt-thumb="'+f.id+'" data-thumb-tier="0" alt="" loading="lazy" decoding="async"><span class="folder-youtube-title">'+f.title+'</span><span class="folder-youtube-label">YouTube</span><span class="folder-play-icon" aria-hidden="true"></span></button><span class="film-name">'+f.title+'</span></article>').join('')+'</div>';
 document.title='Filmmaking — Chinmay';window.scrollTo({top:0,behavior:'instant'});return;
 }
 const estateProjects=[{id:'estate-01',title:'Speedramp /01',sub:'Vertical film',short:true,hoverYoutube:'_1wsl1O5UiI'},{id:'estate-02',title:'Show flat edit',sub:'Property film',hoverYoutube:'rnzhy9eQ6-0'},{id:'estate-03',title:'3D VFX Tracking',sub:'Vertical film',short:true,hoverYoutube:'hlUYD6dz5v0'},{id:'estate-05',title:'Interior',sub:'Vertical film',short:true,hoverYoutube:'B0FPNMKNBVk'},{id:'estate-06',title:'Map animations',sub:'Property film',hoverYoutube:'kzFZL8x67LM'}];
 const socialEvents = ['QukK7zYmbb8', 'E26azrS-D44', 'uDQY2q9SXaw'].map((hoverYoutube, index) => ({
   id: 'social-event-' + (index + 1), title: ['DJ Promo', 'Visions CL Meet', 'Villa Party Invite'][index], sub: '', type: 'creator-hover', short: true, hoverYoutube
 }));
 page.classList.toggle('social-events-page', c.slug === 'social-events');
 const brandFilms = ['zWzZSyBCJdo', '-0jir3dFFWI'].map((hoverYoutube, index) => ({
   id: 'brand-film-' + (index + 1), title: ['Shoft FDD Film', 'Marathon Nexzone'][index], sub: '', type: 'creator-hover', hoverYoutube
 }));
 page.classList.toggle('brand-films-page', c.slug === 'brand-films');
 const list=(c.slug==='brand-films'?brandFilms:c.slug==='social-events'?socialEvents:c.slug==='real-estate'?estateProjects:c.slug==='brands-sales'?[{"id":"vertical-edit-1","title":"Vertical Edit / 01","sub":"","type":"creator-hover","cat":[1],"short":true,"hoverYoutube":"0LC2CM3dDVw"},{"id":"vertical-edit-2","title":"Vertical Edit / 02","sub":"","type":"creator-hover","cat":[1],"short":true,"hoverYoutube":"3nqwTIdbVqo"},{"id":"vertical-edit-3","title":"Vertical Edit / 03","sub":"","type":"creator-hover","cat":[1],"short":true,"hoverYoutube":"Jn0iJJYcuuI"},{"id":"vertical-edit-4","title":"Vertical Edit / 04","sub":"","type":"creator-hover","cat":[1],"short":true,"localVideo":"reel-previews/ido-original.mp4"},{"id":"vertical-edit-5","title":"Vertical Edit / 05","sub":"","type":"creator-hover","cat":[1],"short":true,"hoverYoutube":"A-lWc2pUlTc"}]:c.slug==='podcasts-creators'?[data.find(p=>p.id==='milad-teaser'),{id:'creator-milad-video',title:'story telling edit',video:'IPO7RXg8twY'},{id:'creator-horizontal-02',title:'VSL Edit',sub:'Creator video',type:'podcast',cat:[2],video:'zlJ1bJ3OI2w'},{id:'creator-horizontal-03',title:'Podcast Teaser 02',sub:'Creator video',type:'podcast',cat:[2],video:'fq-pdTcr8io'}]:c.slug==='motion-saas'?data.filter(p=>['saas-v1','saas-youtube-02','motion-youtube-vertical','soft-drink-motion'].includes(p.id)):data.filter(c.match)).map(p=>c.slug==='podcasts-creators'?{...p,title:p.id==='milad-teaser'?'Podcast Teaser 01':p.title,type:'creator-hover',localVideo:undefined,video:undefined,hoverYoutube:p.id==='milad-teaser'?'ZQ1RTVIicQ8':p.video}:p).map(p=>{
   if(c.slug==='motion-saas'&&p.id==='saas-v1')return {...p,localVideo:'reel-previews/saas-featured-original.mp4',categoryPreview:'featured-previews/saas-featured.mp4',poster:'posters/saas-v1.jpg'};
   if(c.slug!=='music-visualizers')return p;
   if(p.id==='music-hybrid')return {id:'isharey',title:'ISHAREY / AtharvaMusic',sub:'T-Series · Music visualizer',type:'music',cat:[4],video:'5S7Wy1Gt-Jc',musicYoutube:true};
   if(p.id==='tu-hi-meri-shab-hai')return {...p,musicPreview:'clips/tu-hi-meri-shab-hai-small.mp4',poster:'posters/tu-hi-meri-shab-hai.jpg'};
   if(p.id==='visualizer-one')return {...p,musicPreview:'featured-previews/kaam-25.mp4',poster:'posters/music-hybrid.jpg'};
   if(p.id==='visualizer-two')return {...p,musicYoutube:true};
   return p;
 });page.innerHTML='<a class="category-back" href="#library">← Back to collections</a><div class="number">THE WORK / '+c.name.toUpperCase()+'</div><h1>'+c.name+'</h1><p class="category-description">'+c.desc+'</p><div class="category-videos">'+list.map(folderCard).join('')+'</div>';
 if(c.slug==='brand-films'){page.querySelector(':scope > .number')?.remove();}
 if(c.slug==='social-events'){
   page.querySelector(':scope > .number').remove();
   page.querySelector('.category-description').remove();
   page.querySelector('h1').innerHTML='<span class="estate-title-real">Social</span> &amp; Events';
 }
 page.classList.toggle('music-visualizers-page',c.slug==='music-visualizers');
 page.classList.toggle('real-estate-page',c.slug==='real-estate');
 if(c.slug==='real-estate'){page.querySelector(':scope > .number')?.remove();page.querySelector('h1').innerHTML='<span class="estate-title-real">Real</span> Estate';}
 page.querySelectorAll('.category-videos .meta p').forEach(label=>label.remove());
page.classList.toggle('vertical-edits-page',c.slug==='brands-sales');if(c.slug==='brands-sales'){page.querySelector('.category-description')?.remove();page.querySelector(':scope > .number')?.remove();}
 page.classList.toggle('creator-two-videos',c.slug==='podcasts-creators');
 if(c.slug==='podcasts-creators'){page.querySelector('.category-description')?.remove();page.querySelector(':scope > .number')?.remove();page.querySelector('h1').innerHTML='<span class="creator-title-accent">Podcasts</span> &amp; Creators';}
 if(c.slug==='motion-saas'){page.classList.add('motion-saas-page');page.querySelector('.category-description')?.remove();const cards=[...page.querySelectorAll('.category-videos > .card')];let landscape=0,portrait=0;list.forEach((p,i)=>{cards[i].classList.add(p.short?'motion-portrait':'motion-landscape');if(p.short){portrait++;cards[i].style.setProperty('--slot',Math.ceil(portrait/2));cards[i].style.setProperty('--side',portrait%2?1:3)}else cards[i].style.setProperty('--slot',++landscape)});}else page.classList.remove('motion-saas-page');
 page.classList.remove('animate-enter');requestAnimationFrame(()=>page.classList.add('animate-enter'));document.title=c.name+' — Chinmay';window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',renderCategoryRoute);renderCategoryRoute();

// Fall back to the next available YouTube still if a high-resolution image is unavailable.
function nextVerticalThumbnail(image){
 if(!image.matches('img[data-yt-thumb]'))return;
 const tier=Number(image.dataset.thumbTier)+1;
 const sizes=['maxresdefault','sddefault','hqdefault'];
 if(tier>=sizes.length)return;
 image.dataset.thumbTier=String(tier);
 image.src='https://i.ytimg.com/vi/'+image.dataset.ytThumb+'/'+sizes[tier]+'.jpg';
}
document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement)nextVerticalThumbnail(e.target)},true);
document.addEventListener('load',e=>{if(e.target instanceof HTMLImageElement&&e.target.naturalWidth<300)nextVerticalThumbnail(e.target)},true);
document.querySelectorAll('img[data-yt-thumb]').forEach(img=>{if(img.complete&&img.naturalWidth<300)nextVerticalThumbnail(img);});

// Local and Cloudinary folder videos use the existing native portfolio player.
document.addEventListener('click',event=>{
 const card=event.target.closest('#categoryPage [data-folder-local]');
 if(!card)return;
 event.preventDefault();
 playPortfolioVideo(card.dataset.folderLocal,card.querySelector('img').currentSrc||card.querySelector('img').src,card.getAttribute('aria-label'));
});
// Use one tightly fitted YouTube dialog for landscape and portrait work.
let musicEmbedResize;
document.addEventListener('click',event=>{
  const trigger=event.target.closest('#categoryPage [data-folder-youtube]');
  if(!trigger)return;
  event.preventDefault();
  const portrait=trigger.dataset.folderPortrait==='true';
  const square=trigger.dataset.folderSquare==='true';
  const id=trigger.dataset.folderYoutube;
  if(!/^[A-Za-z0-9_-]{11}$/.test(id))return;
  const title=trigger.getAttribute('aria-label');
  const ratio=square?1:portrait?9/16:16/9;
  modal.classList.add('music-youtube-modal');
  modal.classList.toggle('youtube-portrait-modal',portrait);
  modal.classList.toggle('youtube-square-modal',square);
  openDialog('<div class="music-youtube-frame"><iframe title="'+title+'" width="640" height="360" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><a class="music-youtube-fallback" href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">Watch on YouTube ↗</a>');
  const host=body.querySelector('.music-youtube-frame'),frame=host.querySelector('iframe');
  const fit=()=>{
    if(!host.clientWidth)return;
    // Size YouTube's viewport to the actual film aspect ratio, then scale
    // the entire viewport down only when the device is small.
    const width=Math.max(portrait?480:640,host.clientWidth);
    const height=Math.round(width/ratio);
    frame.width=width;frame.height=height;
    host.style.setProperty('--music-frame-width',width+'px');
    host.style.setProperty('--music-frame-height',height+'px');
    host.style.setProperty('--music-frame-scale',host.clientWidth/width);
  };
  fit();
  frame.src='https://www.youtube.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0&controls=1';
  if(window.ResizeObserver){musicEmbedResize?.disconnect();musicEmbedResize=new ResizeObserver(fit);musicEmbedResize.observe(host);}
});
modal.addEventListener('close',()=>{musicEmbedResize?.disconnect();modal.classList.remove('music-youtube-modal','youtube-portrait-modal','youtube-square-modal')});

{
  const timeline = document.querySelector('.crafted-sequence');
  const clips = [];
  let drag;
  let selected;
  const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
  function position(event) {
    return new DOMPoint(event.clientX, event.clientY).matrixTransform(timeline.getScreenCTM().inverse());
  }
  for (const shape of timeline.querySelectorAll('rect[height="21"]')) {
    const detail = shape.nextElementSibling;
    const group = document.createElementNS(timeline.namespaceURI, 'g');
    shape.before(group);
    group.append(shape, detail);
    group.classList.add('editable-clip');
    const start = shape.x.baseVal.value;
    const row = shape.y.baseVal.value;
    const width = shape.width.baseVal.value;
    const handles = document.createElementNS(timeline.namespaceURI, 'g');
    handles.classList.add('clip-resize-tabs');
    const tabWidth = Math.min(9, width / 4);
    for (const x of [start, start + width - tabWidth]) {
      const tab = document.createElementNS(timeline.namespaceURI, 'rect');
      tab.setAttribute('x', x);
      tab.setAttribute('y', row);
      tab.setAttribute('width', tabWidth);
      tab.setAttribute('height', 21);
      tab.setAttribute('rx', 2);
      tab.classList.add('resize-tab');
      const grip = document.createElementNS(timeline.namespaceURI, 'path');
      grip.setAttribute('d', 'M'+(x+tabWidth/2)+' '+(row+6)+'V'+(row+15));
      grip.classList.add('resize-grip');
      handles.append(tab, grip);
    }
    const outline = document.createElementNS(timeline.namespaceURI, 'path');
    outline.classList.add('clip-horizontal-outline');
    outline.setAttribute('d','M'+start+' '+row+'H'+(start+width)+' M'+start+' '+(row+21)+'H'+(start+width));
    group.append(outline, handles);
    clips.push({group, start, end:start + width, row, origin:start, originalRow:row, width});
  }
    function render(item) {
      item.group.setAttribute('transform', 'translate('+item.start+' '+(item.row-item.originalRow)+') scale('+((item.end-item.start)/item.width)+' 1) translate('+(-item.origin)+' 0)');
      sizeHandles(item);
    }
  function sizeHandles(clip) {
    const scale = timeline.getScreenCTM().a * ((clip.end-clip.start)/clip.width);
    const tabWidth = Math.min(12 / scale, clip.width / 3);
    const tabs = clip.group.querySelectorAll('.resize-tab');
    const grips = clip.group.querySelectorAll('.resize-grip');
    [clip.origin, clip.origin + clip.width - tabWidth].forEach((x,index) => {
      tabs[index].setAttribute('x',x);
      tabs[index].setAttribute('width',tabWidth);
      grips[index].setAttribute('d','M'+(x+tabWidth/2)+' '+(clip.originalRow+6)+'V'+(clip.originalRow+15));
    });
  }
  function modeAt(clip, x, pointerType) {
    const edge = Math.min((pointerType === 'touch' ? 14 : 7) / timeline.getScreenCTM().a, (clip.end - clip.start) * (pointerType === 'touch' ? 0.4 : 1/3));
    if (x <= clip.start + edge) return 'left';
    if (x >= clip.end - edge) return 'right';
    return 'move';
  }
  function select(clip) {
    selected?.group.classList.remove('chosen');
    selected = clip;
    clip.group.classList.add('chosen');
    sizeHandles(clip);
    timeline.insertBefore(clip.group, timeline.querySelector('path[d="M586 10V194"]'));
  }
  timeline.addEventListener('pointerdown', event => {
    if (drag || event.button !== 0 || !event.isPrimary) return;
    const group = event.target.closest('.editable-clip');
    const hit = clips.find(clip => clip.group === group);
    if (!hit) {
      selected?.group.classList.remove('chosen');
      selected = null;
      return;
    }
    const point = position(event);
    const clip = hit;
    select(clip);
    event.preventDefault();
    drag = {clip, id:event.pointerId, point, start:clip.start, end:clip.end, row:clip.row, mode:modeAt(clip, point.x, event.pointerType)};
    drag.layout = clips.map(item => ({item, start:item.start, end:item.end, row:item.row}));
    timeline.setPointerCapture(event.pointerId);
  });
  timeline.addEventListener('pointermove', event => {
    const point = position(event);
    if (!drag) {
      const clip = clips.find(item => item.group === event.target.closest('.editable-clip'));
      if (clip) clip.group.style.cursor = modeAt(clip, point.x) === 'move' ? 'grab' : 'ew-resize';
      return;
    }
    if (drag.id !== event.pointerId) return;
    const {clip,start,end,row,mode} = drag;
    const delta = point.x - drag.point.x;
    const tolerance = 7 / timeline.getScreenCTM().a;
    const layout = drag.layout;
    const targetRow = mode === 'move' ? clamp(row + 24 * Math.round((point.y - drag.point.y) / 24), 24, 168) : row;
    const neighbors = layout.filter(entry => entry.item !== clip && entry.row === targetRow)
      .sort((a,b) => a.start - b.start);
    const length = end - start;
    if (mode !== 'move') {
      const left = neighbors.filter(entry => entry.end <= start).at(-1)?.end ?? 60;
      const right = neighbors.find(entry => entry.start >= end)?.start ?? 1098;
      if (mode === 'left') clip.start = clamp(start + delta <= left + tolerance ? left : start + delta, left, end - Math.min(10,length));
      else clip.end = clamp(end + delta >= right - tolerance ? right : end + delta, start + Math.min(10,length), right);
      render(clip);
      return;
    }
    const desired = start + delta;
    const edges = neighbors.flatMap(entry => [entry.end, entry.start - length]);
    const nearest = edges.sort((a,b) => Math.abs(a-desired) - Math.abs(b-desired))[0];
    clip.start = clamp(Math.abs(nearest-desired) <= tolerance ? nearest : desired, 60, 1098-length);
    clip.end = clip.start + length;
    clip.row = targetRow;
    render(clip);
  });
  timeline.addEventListener('pointerup', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const {clip,mode} = drag;
    drag = null;
    if (mode !== 'move') return;
    for (const item of clips.slice()) {
      if (item === clip || item.row !== clip.row || item.end <= clip.start || item.start >= clip.end) continue;
      const left = item.start < clip.start;
      const right = item.end > clip.end;
      if (left && right) {
        const tail = {...item, group:item.group.cloneNode(true), start:clip.end};
        item.group.after(tail.group);
        clips.push(tail);
        render(tail);
      }
      if (left) item.end = clip.start;
      else if (right) item.start = clip.end;
      else {
        item.group.remove();
        clips.splice(clips.indexOf(item),1);
        continue;
      }
      render(item);
    }
  });
  timeline.addEventListener('lostpointercapture', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const {clip,start,end,row} = drag;
    Object.assign(clip,{start,end,row});
    render(clip);
    drag = null;
  });
}

const organicResults = document.querySelector('.organic-results-grid');
const organicReels = [...organicResults.querySelectorAll('.organic-result')];
const reelControls = document.querySelector('.organic-reel-controls');
const reelPosition = reelControls.querySelector('.organic-reel-position');
let activeReel = organicReels.findIndex(reel => reel.classList.contains('organic-result-featured'));

const reelPicker = reelControls.querySelector('.organic-reel-picker');
const reelPreviews = organicReels.map((reel, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', reel.querySelector('h3').textContent.trim());
  button.setAttribute('aria-controls', organicResults.id);
  button.setAttribute('aria-pressed', String(index === activeReel));
  const image = document.createElement('img');
  const original = reel.querySelector('.organic-reel-media img');
  image.loading = 'lazy'; image.decoding = 'async';
  image.src = optimizedImageUrl(original.dataset.optOriginal || original.getAttribute('src'), true);
  image.alt = '';
  const number = document.createElement('span');
  number.textContent = String(index + 1).padStart(2, '0');
  number.setAttribute('aria-hidden', 'true');
  button.append(image, number);
  button.addEventListener('click', () => selectOrganicReel(index));
  reelPicker.append(button);
  return button;
});

function selectOrganicReel(index) {
  if (index === activeReel) return;
  organicReels[activeReel].classList.remove('organic-result-featured');
  reelPreviews[activeReel].setAttribute('aria-pressed', 'false');
  activeReel = index;
  organicReels[activeReel].classList.add('organic-result-featured');
  reelPreviews[activeReel].setAttribute('aria-pressed', 'true');
  reelPosition.textContent = [activeReel + 1, organicReels.length]
    .map(number => String(number).padStart(2, '0')).join(' / ');
}

reelControls.addEventListener('click', event => {
  const button = event.target.closest('[data-reel-step]');
  if (!button) return;
  selectOrganicReel((activeReel + Number(button.dataset.reelStep) + organicReels.length) % organicReels.length);
});

