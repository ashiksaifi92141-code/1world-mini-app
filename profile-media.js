(()=>{'use strict';
const $=s=>document.querySelector(s);
const cover=$('#profileCover'),avatar=$('#profileAvatar'),avatarImg=$('#profileAvatarImage'),avatarFallback=avatar?.querySelector('span');
const coverInput=$('#coverImageInput'),avatarInput=$('#avatarImageInput');
const COVER_KEY='1world_profile_cover_v1',AVATAR_KEY='1world_profile_avatar_v1';
function applyCover(src){if(!cover)return;cover.style.setProperty('background-image',src?'url("'+src+'")':'linear-gradient(180deg,#171d2b 0%,#11131b 58%,#101116 100%)','important');cover.classList.toggle('has-image',!!src)}
function applyAvatar(src){
 if(!avatarImg)return;
 avatarImg.hidden=!src;
 if(src){avatarImg.src=src;avatarImg.alt='Profile picture';avatarImg.style.setProperty('display','block','important');avatarImg.style.setProperty('object-fit','cover','important');avatarImg.style.setProperty('object-position','center','important')}
 else{avatarImg.removeAttribute('src')}
 if(avatarFallback)avatarFallback.hidden=!!src;
}
try{applyCover(localStorage.getItem(COVER_KEY));applyAvatar(localStorage.getItem(AVATAR_KEY))}catch{}
let coverPreview=null;
function closeCoverPreview(){if(!coverPreview)return;coverPreview.remove();coverPreview=null;document.removeEventListener('keydown',coverPreviewKey)}
function coverPreviewKey(e){if(e.key==='Escape')closeCoverPreview()}
function showCoverPreview(){
 let src='';try{src=localStorage.getItem(COVER_KEY)||''}catch{}
 if(!src && cover){const bg=getComputedStyle(cover).backgroundImage;const match=bg.match(/^url\(["']?(.*?)["']?\)$/);if(match)src=match[1]}
 if(!src || src==='none')return;
 closeCoverPreview();
 coverPreview=document.createElement('div');
 coverPreview.className='cover-image-viewer';
 coverPreview.innerHTML='<button type="button" class="cover-image-close" aria-label="Close image">×</button><img class="cover-image-full" alt="Cover image preview">';
 coverPreview.querySelector('img').src=src;
 Object.assign(coverPreview.style,{position:'fixed',inset:'0',zIndex:'99999',display:'flex',alignItems:'center',justifyContent:'center',padding:'24px',background:'rgba(0,0,0,.94)',backdropFilter:'blur(18px)',WebkitBackdropFilter:'blur(18px)'});
 const image=coverPreview.querySelector('img');
 Object.assign(image.style,{display:'block',maxWidth:'100%',maxHeight:'88dvh',width:'auto',height:'auto',objectFit:'contain',borderRadius:'12px',boxShadow:'0 18px 60px rgba(0,0,0,.5)'});
 const closeBtn=coverPreview.querySelector('button');
 Object.assign(closeBtn.style,{position:'absolute',top:'max(18px,env(safe-area-inset-top))',right:'18px',width:'42px',height:'42px',borderRadius:'50%',border:'1px solid rgba(255,255,255,.28)',background:'rgba(255,255,255,.12)',color:'#fff',fontSize:'30px',lineHeight:'1',cursor:'pointer'});
 closeBtn.addEventListener('click',closeCoverPreview);
 coverPreview.addEventListener('click',e=>{if(e.target===coverPreview)closeCoverPreview()});
 document.body.appendChild(coverPreview);
 document.addEventListener('keydown',coverPreviewKey);
}
const profileHero=$('#page-profile .profile-hero');
if(profileHero){
 // Remove the old invisible overlay: it sat underneath the identity layer.
 profileHero.querySelector('#coverPreviewTap')?.remove();
 profileHero.style.setProperty('cursor','zoom-in','important');
 profileHero.addEventListener('click',e=>{
  // Capture the tap before child layers handle it. Do not hijack real controls.
  if(e.target.closest('.profile-avatar,.stats,.profile-follow-button,button,input,a,label'))return;
  if(e.target.closest('#profileCover') || e.target===profileHero || e.target.closest('.profile-identity')){
   showCoverPreview();
  }
 },true);
}
if(cover){
 cover.setAttribute('role','img');
 cover.setAttribute('aria-label','Profile cover image');
}
function openPicker(input){if(!input)return;input.removeAttribute('hidden');input.style.cssText='position:fixed!important;left:-10000px!important;width:1px!important;height:1px!important;opacity:0!important;';try{input.click()}catch(e){console.error('Image picker could not open',e)}}
const coverBtnEl=$('#editCover'),avatarBtnEl=$('#editAvatar');
coverBtnEl?.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openPicker(coverInput)});
avatarBtnEl?.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openPicker(avatarInput)});
document.addEventListener('click',e=>{
 const coverBtn=e.target.closest('#editCover'),avatarBtn=e.target.closest('#editAvatar');
 if(!coverBtn&&!avatarBtn)return;
 e.preventDefault();e.stopImmediatePropagation();
 openPicker(coverBtn?coverInput:avatarInput);
},true);
function loadImage(file){return new Promise((resolve,reject)=>{
 const reader=new FileReader();reader.onerror=reject;
 reader.onload=()=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=reader.result};
 reader.readAsDataURL(file);
})}
async function resizeImage(file,max,quality,square=false){
 let img;
 try{if('createImageBitmap' in window)img=await createImageBitmap(file,{imageOrientation:'from-image'})}catch{}
 if(!img)img=await loadImage(file);
 const iw=img.width||img.naturalWidth,ih=img.height||img.naturalHeight;
 if(!iw||!ih)throw new Error('Invalid image dimensions');
 // Avatar: make a square image with the complete original photo inside the
 // circle-safe center area. A blurred fill avoids empty bars, while the full
 // photo remains visible instead of being cut off by the circular mask.
 const side=Math.min(max,700),canvas=document.createElement('canvas');
 canvas.width=side;canvas.height=side;
 const ctx=canvas.getContext('2d');
 if(!ctx)throw new Error('Canvas unavailable');
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 if(square){
  const scaleBg=Math.max(side/iw,side/ih),bw=iw*scaleBg,bh=ih*scaleBg;
  ctx.save();ctx.filter='blur(18px) brightness(.72)';
  ctx.drawImage(img,(side-bw)/2,(side-bh)/2,bw,bh);ctx.restore();
  // Fit the entire image inside the inscribed square of the avatar circle.
  const safe=side/Math.sqrt(2),scale=Math.min(safe/iw,safe/ih);
  const w=iw*scale,h=ih*scale;
  ctx.drawImage(img,(side-w)/2,(side-h)/2,w,h);
 }else{
  const scale=Math.min(1,max/Math.max(iw,ih)),w=iw*scale,h=ih*scale;
  canvas.width=Math.max(1,Math.round(w));canvas.height=Math.max(1,Math.round(h));
  const c=canvas.getContext('2d');c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  c.drawImage(img,0,0,canvas.width,canvas.height);
 }
 if(img.close)img.close();
 // Keep avatar PNG: JPEG turns transparent PNG pixels black.
 return square?canvas.toDataURL('image/png'):canvas.toDataURL('image/jpeg',quality);
}
async function handle(input,key,max,quality,apply,label){
 const file=input.files?.[0];if(!file)return;
 if(!file.type.startsWith('image/')){alert('Please choose an image file.');input.value='';return}
 try{const data=await resizeImage(file,max,quality,label==='avatar');try{localStorage.setItem(key,data)}catch{alert('Image is too large to save on this device. Try a smaller image.');return}apply(data)}
 catch{alert('Could not load this image. Please try another one.')}
 finally{input.value=''}
}
coverInput?.addEventListener('change',()=>handle(coverInput,COVER_KEY,2200,.9,applyCover,'cover'));
avatarInput?.addEventListener('change',()=>handle(avatarInput,AVATAR_KEY,700,.86,applyAvatar,'avatar'));
})();