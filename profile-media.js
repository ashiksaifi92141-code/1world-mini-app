(()=>{'use strict';
const $=s=>document.querySelector(s);
const cover=$('#profileCover'),avatar=$('#profileAvatar'),avatarImg=$('#profileAvatarImage'),avatarFallback=avatar?.querySelector('span');
const coverInput=$('#coverImageInput'),avatarInput=$('#avatarImageInput');
const COVER_KEY='1world_profile_cover_v1',AVATAR_KEY='1world_profile_avatar_v1';
function applyCover(src){if(!cover)return;cover.style.setProperty('background-image',src?'url("'+src+'")':'linear-gradient(180deg,#171d2b 0%,#11131b 58%,#101116 100%)','important');cover.classList.toggle('has-image',!!src)}
function applyAvatar(src){if(!avatarImg)return;avatarImg.src=src||'';avatarImg.hidden=!src;if(avatarFallback)avatarFallback.hidden=!!src}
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
 // A dedicated transparent hit-area sits above the cover artwork and below
 // the identity/stats layers, so taps on uncovered parts are always received.
 let hit=profileHero.querySelector('#coverPreviewTap');
 if(!hit){
  hit=document.createElement('button');
  hit.id='coverPreviewTap';
  hit.type='button';
  hit.setAttribute('aria-label','View cover image');
  hit.style.cssText='position:absolute!important;inset:0!important;z-index:1!important;display:block!important;width:100%!important;height:100%!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;opacity:1!important;cursor:zoom-in!important;touch-action:manipulation!important;';
  profileHero.appendChild(hit);
 }
 hit.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();showCoverPreview()});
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
function resizeImage(file,max,quality){return new Promise((resolve,reject)=>{
 const reader=new FileReader();reader.onerror=reject;
 reader.onload=()=>{const img=new Image();img.onerror=reject;img.onload=()=>{
  const scale=Math.min(1,max/Math.max(img.width,img.height)),w=Math.round(img.width*scale),h=Math.round(img.height*scale);
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,w,h);
  resolve(canvas.toDataURL('image/jpeg',quality));
 };img.src=reader.result};reader.readAsDataURL(file)
})}
async function handle(input,key,max,quality,apply,label){
 const file=input.files?.[0];if(!file)return;
 if(!file.type.startsWith('image/')){alert('Please choose an image file.');input.value='';return}
 try{const data=await resizeImage(file,max,quality);try{localStorage.setItem(key,data)}catch{alert('Image is too large to save on this device. Try a smaller image.');return}apply(data)}
 catch{alert('Could not load this image. Please try another one.')}
 finally{input.value=''}
}
coverInput?.addEventListener('change',()=>handle(coverInput,COVER_KEY,2200,.9,applyCover,'cover'));
avatarInput?.addEventListener('change',()=>handle(avatarInput,AVATAR_KEY,700,.86,applyAvatar,'avatar'));
})();