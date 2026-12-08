(()=>{'use strict';
const $=s=>document.querySelector(s);
const cover=$('#profileCover'),avatar=$('#profileAvatar'),avatarImg=$('#profileAvatarImage'),avatarFallback=avatar?.querySelector('span');
const coverInput=$('#coverImageInput'),avatarInput=$('#avatarImageInput');
const COVER_KEY='1world_profile_cover_v1',AVATAR_KEY='1world_profile_avatar_v1';
function applyCover(src){if(!cover)return;cover.style.setProperty('background-image',src?'url("'+src+'")':'linear-gradient(180deg,#171d2b 0%,#11131b 58%,#101116 100%)','important');cover.classList.toggle('has-image',!!src)}
function applyAvatar(src){if(!avatarImg)return;avatarImg.src=src||'';avatarImg.hidden=!src;if(avatarFallback)avatarFallback.hidden=!!src}
try{applyCover(localStorage.getItem(COVER_KEY));applyAvatar(localStorage.getItem(AVATAR_KEY))}catch{}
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