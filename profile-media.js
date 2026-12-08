(()=>{'use strict';
const $=s=>document.querySelector(s);
const cover=$('#profileCover'),avatar=$('#profileAvatar'),avatarImg=$('#profileAvatarImage'),avatarFallback=avatar?.querySelector('span');
const coverInput=$('#coverImageInput'),avatarInput=$('#avatarImageInput');
const COVER_KEY='1world_profile_cover_v1',AVATAR_KEY='1world_profile_avatar_v1';
function applyCover(src){if(!cover)return;cover.style.setProperty('background-image',src?'url("'+src+'")':'linear-gradient(180deg,#171d2b 0%,#11131b 58%,#101116 100%)','important');cover.classList.toggle('has-image',!!src)}
function applyAvatar(src){
 if(!avatarImg)return;
 avatarImg.hidden=!src;
 if(src){avatarImg.src=src;avatarImg.alt='Profile picture';avatarImg.style.setProperty('display','block','important');avatarImg.style.setProperty('object-fit','contain','important');avatarImg.style.setProperty('object-position','center','important')}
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
 const side=Math.min(max,700),canvas=document.createElement('canvas');
 if(!square){
  const scale=Math.min(1,max/Math.max(iw,ih)),w=iw*scale,h=ih*scale;
  canvas.width=Math.max(1,Math.round(w));canvas.height=Math.max(1,Math.round(h));
  const c=canvas.getContext('2d');c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  c.drawImage(img,0,0,canvas.width,canvas.height);
  if(img.close)img.close();
  return canvas.toDataURL('image/jpeg',quality);
 }
 let crop=null;
 // Detect a centered, bright circular logo on a dark portrait canvas.
 // Its bright outline gives a near-square bounding box; trim the large black
 // gallery margins around that outline, not the dark interior of the globe.
 if(ih>iw*1.15){
  try{
   const scan=document.createElement('canvas');scan.width=iw;scan.height=ih;
   const sc=scan.getContext('2d',{willReadFrequently:true});sc.drawImage(img,0,0,iw,ih);
   const data=sc.getImageData(0,0,iw,ih).data;
   let l=iw,t=ih,rr=-1,b=-1,count=0;
   const step=Math.max(1,Math.floor(Math.max(iw,ih)/1600));
   for(let y=0;y<ih;y+=step)for(let x=0;x<iw;x+=step){
    const k=(y*iw+x)*4,bright=Math.max(data[k],data[k+1],data[k+2]);
    if(data[k+3]>30&&bright>105){
     if(x<l)l=x;if(x>rr)rr=x;if(y<t)t=y;if(y>b)b=y;count++;
    }
   }
   const bw=rr-l+1,bh=b-t+1,ratio=bw/bh;
   const cx=(l+rr)/2,cy=(t+b)/2;
   if(rr>=l&&b>=t&&ratio>.88&&ratio<1.12&&bw>iw*.25&&bw<iw*.9&&bh<ih*.75&&Math.abs(cx-iw/2)<iw*.12){
    const sideCrop=Math.max(bw,bh)*1.08;
    const sx=Math.max(0,Math.min(iw-sideCrop,cx-sideCrop/2));
    const sy=Math.max(0,Math.min(ih-sideCrop,cy-sideCrop/2));
    crop={x:sx,y:sy,w:Math.min(sideCrop,iw-sx,ih-sy)};
   }
  }catch{}
 }
 canvas.width=side;canvas.height=side;
 const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas unavailable');
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 if(crop){
  ctx.fillStyle='#000';ctx.fillRect(0,0,side,side);
  // Put the detected logo circle at ~92% of avatar diameter, leaving a clean rim.
  const inset=side*.04;
  ctx.drawImage(img,crop.x,crop.y,crop.w,crop.w,inset,inset,side-2*inset,side-2*inset);
 }else{
  const bg=ctx.createLinearGradient(0,0,side,side);
  bg.addColorStop(0,'#28334c');bg.addColorStop(1,'#111722');
  ctx.fillStyle=bg;ctx.fillRect(0,0,side,side);
  const coverScale=Math.max(side/iw,side/ih),bw=iw*coverScale,bh=ih*coverScale;
  ctx.save();ctx.filter='blur(22px) brightness(.72)';
  ctx.drawImage(img,(side-bw)/2,(side-bh)/2,bw,bh);ctx.restore();
  const safe=side/Math.sqrt(2),fit=Math.min(safe/iw,safe/ih);
  const w=iw*fit,h=ih*fit;
  ctx.drawImage(img,(side-w)/2,(side-h)/2,w,h);
 }
 if(img.close)img.close();
 return canvas.toDataURL('image/png');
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