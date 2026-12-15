(()=>{'use strict';
const sb=window.ONEWORLD_SUPABASE,tg=window.Telegram?.WebApp;
if(!sb)return;
const initData=()=>tg?.initData||'';
let linked=false,loading=false;
const css=`
/* 1WORLD Creator Subscriptions — editorial charcoal / electric-blue layout */
#modal.creator-subscriptions-mode.modal-backdrop{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;padding:0!important;margin:0!important;display:flex!important;overflow:hidden!important;background:#080b10!important;z-index:9999!important}
#modal.creator-subscriptions-mode .modal-panel{position:absolute!important;inset:0!important;width:100%!important;max-width:none!important;height:100dvh!important;max-height:none!important;margin:0!important;padding:calc(env(safe-area-inset-top,0px) + 8px) 0 calc(env(safe-area-inset-bottom,0px) + 18px)!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:#090d13!important;color:#f5f7fb!important;overflow-x:hidden!important;overflow-y:auto!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important}
#modal.creator-subscriptions-mode .modal-close{position:sticky!important;top:8px!important;float:right!important;z-index:30!important;margin:0 16px -42px 0!important;background:#172231!important;color:#eaf2ff!important;border:1px solid #29394e!important}
#modal.creator-subscriptions-mode #modal-content{display:block!important;width:100%!important;min-height:100%!important;height:auto!important;overflow:visible!important;padding:0!important}
#oneworld-subscriptions{box-sizing:border-box!important;width:100%!important;max-width:980px!important;min-height:100dvh;margin:0 auto!important;padding:12px 18px calc(env(safe-area-inset-bottom,0px) + 30px)!important;background:transparent!important;color:#f4f6fa!important;font-family:'DM Sans',-apple-system,BlinkMacSystemFont,sans-serif!important;display:flex!important;flex-direction:column!important;gap:16px!important}
#oneworld-subscriptions *{box-sizing:border-box}
#oneworld-subscriptions .sub-topbar{height:42px;display:flex;align-items:center;justify-content:center;position:relative;margin:0 0 2px}
#oneworld-subscriptions .sub-brand{font:800 21px/1 Manrope,sans-serif;letter-spacing:-1px;color:#f5f7fb}
#oneworld-subscriptions .sub-brand span{color:#3187ff}
#oneworld-subscriptions .sub-hero{position:relative;isolation:isolate;overflow:hidden;min-height:320px;padding:26px 22px 24px;border:1px solid #233b5b;border-radius:26px;background:radial-gradient(ellipse at 78% 65%,rgba(36,112,244,.30),transparent 42%),linear-gradient(135deg,#101a29 0%,#0b111c 54%,#101d32 100%);display:flex;align-items:center;gap:8px}
#oneworld-subscriptions .sub-hero:before{content:'1WORLD';position:absolute;z-index:-1;left:16px;bottom:-25px;font:900 clamp(62px,15vw,150px)/.9 Manrope,sans-serif;letter-spacing:-8px;color:rgba(42,113,225,.10);white-space:nowrap}
#oneworld-subscriptions .sub-hero-copy{position:relative;z-index:2;flex:1;min-width:0;max-width:56%}
#oneworld-subscriptions .sub-kicker{font:700 10px/1.4 'DM Sans',sans-serif;letter-spacing:2px;text-transform:uppercase;color:#70aaff;margin-bottom:13px}
#oneworld-subscriptions .sub-hero h1{font:800 clamp(31px,7vw,54px)/.98 Manrope,sans-serif;letter-spacing:-2px;margin:0 0 13px;color:#f8fafc}
#oneworld-subscriptions .sub-hero h1 span{color:#4b98ff}
#oneworld-subscriptions .sub-hero-copy p{font-size:13px;line-height:1.6;color:#aebbd0;margin:0;max-width:290px}
#oneworld-subscriptions .sub-phone{position:relative;flex:0 0 42%;max-width:250px;min-width:125px;height:270px;margin:0 -3px 0 0;transform:rotate(-9deg) translateY(5px);border:2px solid #526b8e;border-radius:29px;padding:7px;background:linear-gradient(145deg,#314765,#080e18 35%,#263c5c);box-shadow:0 22px 40px rgba(0,0,0,.55),0 0 34px rgba(32,119,255,.22)}
#oneworld-subscriptions .sub-phone-screen{height:100%;overflow:hidden;border-radius:21px;padding:20px 10px 12px;background:linear-gradient(160deg,#122d55,#0a111d 55%,#101b2b);border:1px solid rgba(155,190,240,.15)}
#oneworld-subscriptions .sub-phone-top{font-size:8px;color:#aabbd5;text-align:center;margin-bottom:19px}
#oneworld-subscriptions .sub-phone-title{font:700 12px/1.25 Manrope,sans-serif;margin-bottom:5px}
#oneworld-subscriptions .sub-phone-muted{font-size:7px;line-height:1.5;color:#9aabc4;margin-bottom:12px}
#oneworld-subscriptions .sub-phone-tabs{display:flex;gap:3px;padding:4px;border-radius:20px;background:#1d2a3d;margin-bottom:12px}
#oneworld-subscriptions .sub-phone-tabs span{flex:1;text-align:center;padding:5px 1px;border-radius:15px;color:#aab8ca;font-size:7px}
#oneworld-subscriptions .sub-phone-tabs span:nth-child(2){background:#246be8;color:#fff}
#oneworld-subscriptions .sub-phone-plan{padding:10px 8px;border:1px solid rgba(112,163,239,.25);border-radius:12px;background:rgba(7,14,25,.72)}
#oneworld-subscriptions .sub-phone-plan b{display:block;font-size:9px;margin-bottom:7px}
#oneworld-subscriptions .sub-phone-price{font:800 17px Manrope,sans-serif}
#oneworld-subscriptions .sub-phone-cta{display:block;margin-top:9px;padding:7px;border-radius:20px;text-align:center;background:linear-gradient(90deg,#2575ee,#45c5e9);font-size:8px;font-weight:800;color:white}
#oneworld-subscriptions .sub-phone-list{margin-top:10px;display:grid;gap:7px}
#oneworld-subscriptions .sub-phone-list span{font-size:7px;color:#c0cde0}
#oneworld-subscriptions .sub-features{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
#oneworld-subscriptions .sub-feature{min-width:0;padding:14px 8px;border:1px solid #202d3d;border-radius:17px;background:#121922;text-align:center}
#oneworld-subscriptions .sub-feature-icon{font-size:19px;color:#72b7ff;margin-bottom:7px}
#oneworld-subscriptions .sub-feature b{display:block;font:700 11px/1.3 Manrope,sans-serif;color:#f1f5fa}
#oneworld-subscriptions .sub-feature small{display:block;margin-top:4px;font-size:9px;line-height:1.4;color:#96a4b8}
#oneworld-subscriptions .sub-status{padding:11px 14px;border:1px solid rgba(78,135,212,.25);border-radius:13px;background:#101a28;color:#a9c9f6;font-size:12px;line-height:1.5;overflow-wrap:anywhere}
#oneworld-subscriptions [data-sub-actions]{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch}
#oneworld-subscriptions .sub-plan{min-width:0;padding:20px;border:1px solid #27374b;border-radius:22px;background:linear-gradient(145deg,#151d27,#101720);box-shadow:0 12px 30px rgba(0,0,0,.14)}
#oneworld-subscriptions .sub-plan h3{font:750 19px/1.2 Manrope,sans-serif;letter-spacing:-.5px;color:#f5f7fb;margin:0 0 9px}
#oneworld-subscriptions .sub-plan p{font-size:12px;line-height:1.55;color:#a7b3c3;margin:6px 0 12px}
#oneworld-subscriptions .sub-plan .sub-plan-price{font:800 30px/1.1 Manrope,sans-serif;color:#f7f9fc;margin:18px 0 14px}
#oneworld-subscriptions .sub-plan .sub-plan-price small{font:500 12px 'DM Sans',sans-serif;color:#aab7c8}
#oneworld-subscriptions .sub-plan ul{padding:0;margin:16px 0 0;list-style:none;display:grid;gap:10px}
#oneworld-subscriptions .sub-plan li{font-size:12px;line-height:1.4;color:#d0d8e4;display:flex;gap:9px;align-items:flex-start}
#oneworld-subscriptions .sub-plan li:before{content:'✓';flex:0 0 17px;width:17px;height:17px;border-radius:50%;background:#273a52;color:#9dccff;display:grid;place-items:center;font-size:10px;font-weight:800}
#oneworld-subscriptions button{box-sizing:border-box!important;width:100%!important;min-height:48px!important;padding:13px 16px!important;margin:0!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:14px!important;background:linear-gradient(100deg,#2879ee,#2360d9)!important;color:#fff!important;font:700 14px/1.3 Manrope,sans-serif!important;letter-spacing:-.15px!important;box-shadow:0 7px 18px rgba(24,91,210,.19)!important;transition:transform .18s ease,filter .18s ease!important;-webkit-tap-highlight-color:transparent!important;touch-action:manipulation!important}
#oneworld-subscriptions button:active{transform:scale(.98)!important;filter:brightness(1.1)!important}
#oneworld-subscriptions button.secondary{background:#1a2738!important;color:#b9d5ff!important;border:1px solid #304967!important;box-shadow:none!important}
#oneworld-subscriptions button:disabled{opacity:.55!important;transform:none!important}
#oneworld-subscriptions input{box-sizing:border-box!important;width:100%!important;min-height:48px!important;padding:13px 14px!important;margin:6px 0!important;border:1px solid #304056!important;border-radius:13px!important;outline:none!important;background:#0b121c!important;color:#f4f7fb!important;font:500 14px/1.4 'DM Sans',sans-serif!important}
#oneworld-subscriptions input::placeholder{color:#7f8da1!important}
#oneworld-subscriptions input:focus{border-color:#438cf1!important;box-shadow:0 0 0 3px rgba(59,130,246,.13)!important}
#oneworld-subscriptions .sub-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid #273342}
#oneworld-subscriptions .sub-row:last-child{border-bottom:0}
#oneworld-subscriptions .sub-row p{margin:4px 0 0}
#oneworld-subscriptions .sub-row button{width:auto!important;min-height:38px!important;padding:8px 11px!important;font-size:11px!important}
#oneworld-subscriptions .sub-plan[data-plan-card]{grid-row:span 2}
#oneworld-subscriptions .sub-plan[data-plan-card] .sub-popular{float:right;border-radius:20px;background:#d9f2ff;color:#102034;padding:5px 9px;font-size:9px;font-weight:800}
#oneworld-subscriptions .sub-plan[data-plan-card] .sub-plan-price{margin-top:24px}
#oneworld-subscriptions .sub-plan[data-profile-card]{background:radial-gradient(ellipse at 70% 0%,rgba(39,111,220,.22),transparent 55%),#141d28}
#oneworld-subscriptions .sub-plan[data-profile-card] .sub-profile-head{display:flex;align-items:center;gap:12px}
#oneworld-subscriptions .sub-profile-avatar{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:#24364e;border:1px solid #3c75b6;color:#cde5ff;font-weight:800;font-size:18px}
#oneworld-subscriptions .sub-profile-name{font:700 15px Manrope,sans-serif;color:#f4f7fb}
#oneworld-subscriptions .sub-profile-handle{font-size:11px;color:#94a5bb;margin-top:4px}
#oneworld-subscriptions .sub-plan-switch{display:flex;gap:4px;padding:5px;border:1px solid #344255;border-radius:30px;background:#202a36;margin-top:17px}
#oneworld-subscriptions .sub-plan-switch span{flex:1;text-align:center;padding:10px 3px;border-radius:22px;font-size:11px;color:#aeb9c8}
#oneworld-subscriptions .sub-plan-switch span.active{background:#246de4;color:white;box-shadow:0 3px 12px rgba(25,99,221,.3)}
#oneworld-subscriptions [data-sub-actions]>p{grid-column:1/-1;margin:0!important}
#oneworld-subscriptions [data-sub-actions]>button{grid-column:1/-1}
#oneworld-subscriptions [data-sub-actions]>.sub-plan:has([data-found-plans]),#oneworld-subscriptions [data-sub-actions]>.sub-plan:has([data-own-plans]),#oneworld-subscriptions [data-sub-actions]>.sub-plan:has([data-my-subscriptions]),#oneworld-subscriptions [data-sub-actions]>.sub-plan:has([data-creator-stats]){grid-column:1/-1}
@media(max-width:620px){
 #oneworld-subscriptions{padding:10px 15px calc(env(safe-area-inset-bottom,0px) + 26px)!important;gap:13px!important}
 #oneworld-subscriptions .sub-hero{min-height:270px;padding:22px 15px;border-radius:21px}
 #oneworld-subscriptions .sub-hero-copy{max-width:57%}
 #oneworld-subscriptions .sub-hero h1{font-size:clamp(29px,8vw,39px);letter-spacing:-1.6px}
 #oneworld-subscriptions .sub-hero-copy p{font-size:11px}
 #oneworld-subscriptions .sub-phone{height:225px;flex-basis:41%;min-width:112px;border-radius:23px;padding:6px}
 #oneworld-subscriptions .sub-phone-screen{border-radius:17px;padding:17px 8px 9px}
 #oneworld-subscriptions .sub-features{gap:7px}
 #oneworld-subscriptions .sub-feature{padding:12px 5px;border-radius:14px}
 #oneworld-subscriptions .sub-feature b{font-size:10px}
 #oneworld-subscriptions .sub-feature small{font-size:8px}
 #oneworld-subscriptions [data-sub-actions]{grid-template-columns:1fr;gap:12px}
 #oneworld-subscriptions .sub-plan{padding:18px;border-radius:19px}
 #oneworld-subscriptions .sub-plan[data-plan-card]{grid-row:auto}
}
@media(min-width:700px){#oneworld-subscriptions{padding-top:18px!important}#oneworld-subscriptions .sub-hero{min-height:390px;padding:36px 44px}#oneworld-subscriptions .sub-phone{height:330px}}
@media(prefers-reduced-motion:no-preference){#oneworld-subscriptions{animation:oneSubEnter .38s ease both}#oneworld-subscriptions .sub-plan{animation:oneSubCard .35s ease both}@keyframes oneSubEnter{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes oneSubCard{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}}
@media(prefers-reduced-motion:reduce){#oneworld-subscriptions,#oneworld-subscriptions *{animation:none!important;transition:none!important}}
`;

const style=document.createElement('style');style.textContent=css+"\n#modal.creator-membership-mode .modal-panel{background:#090e16;color:#f4f7fb;border:1px solid #24344a;border-radius:24px;max-width:560px;width:min(94vw,560px);max-height:88dvh;overflow:auto;padding:26px 20px}\n#modal.creator-membership-mode #modal-content{padding:0}\n#oneworld-membership{color:#f4f7fb;font-family:'DM Sans',sans-serif}\n#oneworld-membership .membership-kicker{font-size:10px;letter-spacing:2px;color:#7eb5ff;font-weight:800}\n#oneworld-membership h2{font:800 28px/1.1 Manrope,sans-serif;letter-spacing:-1px;margin:10px 0 6px}\n#oneworld-membership .membership-sub{color:#aab8ca;font-size:13px;line-height:1.5;margin:0 0 18px}\n#oneworld-membership .membership-creator{display:flex;align-items:center;gap:12px;padding:13px;border:1px solid #26364b;background:#121c29;border-radius:16px;margin:14px 0 20px}\n#oneworld-membership .membership-avatar{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:#263c58;color:#dcecff;font-weight:800;font-size:18px;overflow:hidden}\n#oneworld-membership .membership-avatar img{width:100%;height:100%;object-fit:cover}\n#oneworld-membership .membership-creator b{display:block;font-size:14px}\n#oneworld-membership .membership-creator small{color:#91a3ba;font-size:11px}\n#oneworld-membership .membership-plan{padding:17px;border:1px solid #29394e;border-radius:17px;background:#121a25;margin:10px 0}\n#oneworld-membership .membership-plan.is-featured{border-color:#367de0;background:linear-gradient(145deg,#15253a,#111923)}\n#oneworld-membership .membership-plan h3{font:750 17px Manrope,sans-serif;margin:0 0 6px}\n#oneworld-membership .membership-plan p{font-size:12px;color:#aab8ca;line-height:1.5;margin:0 0 10px}\n#oneworld-membership .membership-price{font:800 27px Manrope,sans-serif;margin:12px 0}\n#oneworld-membership .membership-price small{font:500 11px 'DM Sans',sans-serif;color:#9baabe}\n#oneworld-membership .membership-plan button{width:100%;min-height:46px;border:0;border-radius:12px;background:linear-gradient(100deg,#2879ee,#2360d9);color:white;font:700 13px Manrope,sans-serif}\n#oneworld-membership .membership-plan button:disabled{opacity:.55}\n#oneworld-membership .membership-benefit{font-size:12px;color:#d1dbe8;padding:3px 0}\n#oneworld-membership .membership-empty{padding:18px;border:1px dashed #34465d;border-radius:15px;color:#aab8ca;font-size:13px;line-height:1.5}\n#oneworld-membership .membership-note{font-size:10px;color:#8292a7;text-align:center;margin-top:15px}\n";document.head.appendChild(style);
function root(){return document.querySelector('#modal-content #oneworld-subscriptions')}
function msg(s){const el=root();if(el){let n=el.querySelector('[data-sub-status]');if(!n){n=document.createElement('p');n.dataset.subStatus='1';el.appendChild(n)}n.textContent=s}}
async function invoke(action,extra={}){const {data,error}=await sb.functions.invoke('creator-subscription-api',{body:{action,initData:initData(),...extra}});if(error){let detail=error.message||'Request failed';try{const body=await error.context?.json?.();if(body?.error)detail=body.error}catch{}throw new Error(detail)}if(data?.error)throw new Error(data.error);return data}
async function syncTelegram(){if(linked||loading)return;const {data:{session}}=await sb.auth.getSession();if(!session)return;if(!initData()){msg('Open 1WORLD inside Telegram to activate secure Stars subscriptions.');return}loading=true;try{await invoke('link');linked=true;msg('Telegram account securely linked.')}catch(e){msg(e.message||'Telegram account linking failed.')}finally{loading=false}}
function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function render(){const el=root();if(!el)return;const {data:{session}}=await sb.auth.getSession();if(!session){el.innerHTML='<h3>Creator subscriptions</h3><p>Sign in to manage creator plans and subscriptions.</p>';return}
el.innerHTML='<div class="sub-topbar"><div class="sub-brand">1<span>WORLD</span></div></div><section class="sub-hero"><div class="sub-hero-copy"><div class="sub-kicker">CREATOR MEMBERSHIPS</div><h1>Creator <span>Subscriptions</span></h1><p>Build your community with exclusive content and monthly memberships powered by Telegram Stars.</p></div><div class="sub-phone" aria-hidden="true"><div class="sub-phone-screen"><div class="sub-phone-top">1WORLD&nbsp; · &nbsp;MEMBERSHIP</div><div class="sub-phone-title">Unlock premium access</div><div class="sub-phone-muted">Support creators and get closer to the content you love.</div><div class="sub-phone-tabs"><span>Basic</span><span>Standard</span><span>Premium</span></div><div class="sub-phone-plan"><b>Creator membership</b><div class="sub-phone-price">⭐ Stars</div><span class="sub-phone-cta">Explore plans</span></div><div class="sub-phone-list"><span>✓ Exclusive posts & reels</span><span>✓ Subscriber-only stories</span><span>✓ Priority creator updates</span></div></div></div></section><div class="sub-features"><div class="sub-feature"><div class="sub-feature-icon">◇</div><b>Creator income</b><small>Earn from your work</small></div><div class="sub-feature"><div class="sub-feature-icon">◎</div><b>Closer community</b><small>Build loyal support</small></div><div class="sub-feature"><div class="sub-feature-icon">✦</div><b>Exclusive access</b><small>Reward subscribers</small></div></div><div class="sub-status" data-sub-status>Checking Telegram account…</div><div data-sub-actions></div>';
await syncTelegram();
const {data:profile}=await sb.from('profiles').select('is_creator,username,display_name').eq('id',session.user.id).maybeSingle();
const actions=el.querySelector('[data-sub-actions]');
if(!profile?.is_creator){actions.innerHTML='<p>Start offering exclusive content to your community.</p><div class="sub-plan" data-plan-card><span class="sub-popular">CREATOR TOOLS</span><h3>Start your creator membership</h3><p>Set up a monthly plan, choose what members receive and get paid through Telegram Stars.</p><div class="sub-plan-price">Telegram <small>Stars payments</small></div><button data-enable-creator>Enable Creator mode&nbsp; →</button><ul><li>Publish subscriber-only content</li><li>Build a paid community</li><li>Manage memberships in one place</li></ul></div><div class="sub-plan" data-profile-card><div class="sub-profile-head"><div class="sub-profile-avatar">'+escapeHtml((profile?.display_name||profile?.username||'1').charAt(0).toUpperCase())+'</div><div><div class="sub-profile-name">'+escapeHtml(profile?.display_name||profile?.username||'Your creator profile')+'</div><div class="sub-profile-handle">'+(profile?.username?'@'+escapeHtml(profile.username):'Your 1WORLD profile')+'</div></div></div><p>Your creator identity will appear here to subscribers.</p><div class="sub-plan-switch"><span>Basic</span><span class="active">Standard</span><span>Premium</span></div></div>'}
else{actions.innerHTML='<div class="sub-plan"><h3>Create a monthly plan</h3><p>Choose a name, describe the benefits and set the price in Telegram Stars.</p><input id="sub-plan-name" maxlength="40" placeholder="Plan name"><input id="sub-plan-description" maxlength="240" placeholder="What subscribers get"><input id="sub-plan-price" type="number" min="1" max="10000" placeholder="Price in Stars"><button data-create-plan>Create plan&nbsp; →</button></div><div class="sub-plan"><h3>Your plans</h3><div data-own-plans>Loading…</div></div><div class="sub-plan" data-profile-card><div class="sub-profile-head"><div class="sub-profile-avatar">'+escapeHtml((profile?.display_name||profile?.username||'1').charAt(0).toUpperCase())+'</div><div><div class="sub-profile-name">'+escapeHtml(profile?.display_name||profile?.username||'Your creator profile')+'</div><div class="sub-profile-handle">'+(profile?.username?'@'+escapeHtml(profile.username):'Your 1WORLD profile')+'</div></div></div><div class="sub-plan-switch"><span>Basic</span><span class="active">Standard</span><span>Premium</span></div></div>'}
actions.insertAdjacentHTML('beforeend','<button class="secondary" data-setup-webhook>Configure Stars payment webhook · Admin</button><div class="sub-plan"><h3>Discover a creator plan</h3><p>Enter a creator username to view available memberships.</p><input id="sub-creator-handle" placeholder="Creator username (without @)"><button class="secondary" data-find-plans>Find plans&nbsp; →</button><div data-found-plans></div></div>');
if(profile?.is_creator){loadOwnPlans(actions);loadCreatorDashboard(actions);}
loadMySubscriptions(actions);
}
async function loadMySubscriptions(actions){
 const box=document.createElement('div');box.className='sub-plan';box.innerHTML='<h3>My subscriptions</h3><div data-my-subscriptions>Loading…</div>';actions.appendChild(box);
 const list=box.querySelector('[data-my-subscriptions]');const {data:{session}}=await sb.auth.getSession();
 const {data,error}=await sb.from('creator_subscriptions').select('id,status,current_period_end,cancel_at_period_end,creator:profiles!creator_subscriptions_creator_id_fkey(username,display_name)').eq('subscriber_id',session.user.id).order('created_at',{ascending:false});
 if(error){list.textContent=error.message;return}
 list.innerHTML=data?.length?data.map(x=>'<div class="sub-row"><div><b>'+escapeHtml(x.creator?.display_name||x.creator?.username||'Creator')+'</b><p>'+escapeHtml(x.status)+' · renews until '+(x.current_period_end?new Date(x.current_period_end).toLocaleDateString():'—')+(x.cancel_at_period_end?' · auto-renew off':'')+'</p></div>'+(x.status==='active'&&!x.cancel_at_period_end?'<button class="secondary" data-cancel-sub="'+x.id+'">Cancel renewal</button>':'')+'</div>').join(''):'<p>You have no subscriptions yet.</p>';
}
async function loadCreatorDashboard(actions){
 const box=document.createElement('div');box.className='sub-plan';box.innerHTML='<h3>Creator dashboard</h3><div data-creator-stats>Loading earnings and subscribers…</div>';actions.appendChild(box);
 const stats=box.querySelector('[data-creator-stats]');const {data:{session}}=await sb.auth.getSession();
 const [payments,subs]=await Promise.all([
  sb.from('creator_subscription_payments').select('amount_stars,creator_earning_stars,created_at,subscriber:profiles!creator_subscription_payments_subscriber_id_fkey(username,display_name)').eq('creator_id',session.user.id).order('created_at',{ascending:false}).limit(30),
  sb.from('creator_subscriptions').select('id,status,current_period_end,cancel_at_period_end,subscriber:profiles!creator_subscriptions_subscriber_id_fkey(username,display_name)').eq('creator_id',session.user.id).order('created_at',{ascending:false}).limit(50)
 ]);
 if(payments.error){stats.textContent=payments.error.message;return}
 if(subs.error){stats.textContent=subs.error.message;return}
 const rows=payments.data||[],members=subs.data||[],total=rows.reduce((n,p)=>n+Number(p.creator_earning_stars||0),0),active=members.filter(x=>x.status==='active'&&(!x.current_period_end||new Date(x.current_period_end)>new Date())).length;
 stats.innerHTML='<p><b>'+total.toLocaleString()+' ⭐</b> earnings in the latest 30 payments · '+active+' active subscribers</p><p>Recent payments</p>'+(rows.length?rows.map(p=>'<div class="sub-row"><span>'+escapeHtml(p.subscriber?.display_name||p.subscriber?.username||'Subscriber')+'</span><b>'+Number(p.creator_earning_stars||0)+' ⭐</b></div>').join(''):'<p>No payments received yet.</p>');
}
async function loadOwnPlans(actions){const box=actions.querySelector('[data-own-plans]');const {data:{session}}=await sb.auth.getSession();const {data,error}=await sb.from('creator_subscription_plans').select('id,name,description,price_stars,is_active').eq('creator_id',session.user.id).order('created_at',{ascending:false});if(error){box.textContent=error.message;return}box.innerHTML=data?.length?data.map(p=>'<div class="sub-row"><div><b>'+escapeHtml(p.name)+'</b><p>'+Number(p.price_stars)+' ⭐ / 30 days · '+(p.is_active?'Active':'Paused')+'</p></div></div>').join(''):'<p>No plans yet.</p>'}

async function openCreatorMembershipPlans(creatorId,username,displayName,avatarUrl){
 const modal=document.getElementById('modal'),content=document.getElementById('modal-content');
 if(!modal||!content)return;
 modal.classList.remove('creator-subscriptions-mode','public-profile-mode');
 modal.classList.add('creator-membership-mode');
 if(typeof window.openCreatorSubscriptionsModal==='function'){
   // Reuse the app's modal lifecycle without exposing creator controls.
   const panel=document.getElementById('modal-panel');
   if(panel){document.body.classList.add('modal-open');modal.classList.add('open');modal.setAttribute('aria-hidden','false');}
 }
 content.innerHTML='<section id="oneworld-membership"><div class="membership-kicker">1WORLD · CREATOR MEMBERSHIP</div><h2>Become a member</h2><p class="membership-sub">Get exclusive access and support this creator.</p><div class="membership-creator"><div class="membership-avatar">'+(avatarUrl?'<img src="'+escapeHtml(avatarUrl)+'" alt="">':escapeHtml((displayName||username||'1').charAt(0).toUpperCase()))+'</div><div><b>'+escapeHtml(displayName||username||'Creator')+'</b><small>@'+escapeHtml(username||'creator')+'</small></div></div><div data-membership-plans><div class="membership-empty">Loading available memberships…</div></div><p class="membership-note">Secure recurring payments are processed by Telegram Stars. Your membership activates after payment verification.</p></section>';
 const root=document.getElementById('oneworld-membership'),box=root.querySelector('[data-membership-plans]');
 try{
  const {data:{session}}=await sb.auth.getSession();
  if(!session){box.innerHTML='<div class="membership-empty">Sign in to 1WORLD to purchase a creator membership.</div>';return}
  if(!tg?.initData){box.innerHTML='<div class="membership-empty">Open 1WORLD inside Telegram to purchase with Stars.</div>';return}
  await syncTelegram();
  const {data:plans,error}=await sb.from('creator_subscription_plans').select('id,name,description,price_stars,benefits').eq('creator_id',creatorId).eq('is_active',true).order('price_stars',{ascending:true});
  if(error)throw error;
  if(!plans?.length){box.innerHTML='<div class="membership-empty">This creator has not published any membership plans yet.</div>';return}
  box.innerHTML=plans.map((p,i)=>'<article class="membership-plan '+(i===1?'is-featured':'')+'"><h3>'+escapeHtml(p.name)+'</h3><p>'+escapeHtml(p.description||'Exclusive creator content and community access.')+'</p><div class="membership-price">'+Number(p.price_stars).toLocaleString()+' ⭐ <small>/ 30 days</small></div>'+((p.benefits||[]).map(v=>'<div class="membership-benefit">✓ '+escapeHtml(v)+'</div>').join(''))+'<button type="button" data-membership-buy="'+p.id+'">Subscribe with Stars</button></article>').join('');
 }catch(error){box.innerHTML='<div class="membership-empty">'+escapeHtml(error.message||'Membership plans could not be loaded. Please try again.')+'</div>'}
}
window.openCreatorMembershipPlans=openCreatorMembershipPlans;

document.addEventListener('click',async e=>{
const target=e.target instanceof Element?e.target:e.target?.parentElement;
if(!target)return;
const membershipBuy=target.closest('[data-membership-buy]');
if(membershipBuy){membershipBuy.disabled=true;try{const data=await invoke('create_invoice',{planId:membershipBuy.dataset.membershipBuy});if(!tg?.openInvoice)throw new Error('Open 1WORLD inside Telegram to pay with Stars.');tg.openInvoice(data.invoiceUrl,status=>{if(status==='paid'){const box=document.querySelector('#oneworld-membership [data-membership-plans]');if(box)box.innerHTML='<div class="membership-empty">Payment received. Your membership will unlock after Telegram verifies the payment. Refresh your profile in a moment to see your access.</div>';}else if(status==='cancelled'){membershipBuy.disabled=false;msg('Payment cancelled. No membership was activated.')}else if(status==='failed'){membershipBuy.disabled=false;msg('Payment failed. Please try again.')}})}catch(err){msg(err.message);membershipBuy.disabled=false}return}
if(!target.closest('#oneworld-subscriptions'))return;
const cancel=target.closest('[data-cancel-sub]');if(cancel){cancel.disabled=true;try{await invoke('cancel_subscription',{subscriptionId:cancel.dataset.cancelSub});msg('Auto-renewal cancelled. Your access remains until the paid period ends.');await render()}catch(err){msg(err.message);cancel.disabled=false}return}
const setup=target.closest('[data-setup-webhook]');if(setup){setup.disabled=true;try{await invoke('setup_webhook');msg('Telegram payment webhook configured securely.')}catch(err){msg(err.message);setup.disabled=false}return}
const enable=target.closest('[data-enable-creator]');if(enable){enable.disabled=true;enable.textContent='Activating…';try{await invoke('enable_creator');msg('Creator mode enabled.');await render()}catch(err){msg(err.message||'Could not enable Creator mode. Please try again.');enable.disabled=false;enable.textContent='Enable Creator mode →'}return}
const create=target.closest('[data-create-plan]');if(create){create.disabled=true;try{const name=document.getElementById('sub-plan-name').value.trim(),description=document.getElementById('sub-plan-description').value.trim(),priceStars=Number(document.getElementById('sub-plan-price').value);await invoke('create_plan',{name,description,priceStars});msg('Creator plan created.');await render()}catch(err){msg(err.message);create.disabled=false}return}
const find=target.closest('[data-find-plans]');if(find){find.disabled=true;try{const handle=document.getElementById('sub-creator-handle').value.trim().replace(/^@/,'');if(!handle)throw new Error('Enter a creator username.');const {data:creator,error}=await sb.from('profiles').select('id,username,display_name,is_creator').ilike('username',handle).maybeSingle();if(error)throw error;if(!creator||!creator.is_creator)throw new Error('Creator not found. Check the username.');const {data:plans,error:planError}=await sb.from('creator_subscription_plans').select('id,name,description,price_stars').eq('creator_id',creator.id).eq('is_active',true).order('created_at',{ascending:false});if(planError)throw planError;const box=document.querySelector('[data-found-plans]');box.innerHTML=plans?.length?'<p>Plans by '+escapeHtml(creator.display_name||creator.username)+'</p>'+plans.map(p=>'<div class="sub-plan"><div class="sub-row"><div><b>'+escapeHtml(p.name)+'</b><p>'+escapeHtml(p.description||'')+'</p><p>'+Number(p.price_stars)+' ⭐ / month</p></div><button data-buy-plan="'+p.id+'">Subscribe</button></div></div>').join(''):'<p>This creator has no active plans.</p>'}catch(err){msg(err.message)}finally{find.disabled=false}return}
const buy=target.closest('[data-buy-plan]');if(buy){buy.disabled=true;try{const data=await invoke('create_invoice',{planId:buy.dataset.buyPlan});if(!tg?.openInvoice)throw new Error('Open 1WORLD inside Telegram to pay with Stars.');tg.openInvoice(data.invoiceUrl,async status=>{if(status==='paid'){msg('Payment received. Confirming your subscription…');setTimeout(()=>render(),1800)}else if(status==='cancelled')msg('Payment cancelled. No subscription was activated.');else if(status==='failed')msg('Payment failed. Please try again.')})}catch(err){msg(err.message);buy.disabled=false}return}
},true);
sb.auth.onAuthStateChange(()=>{linked=false;setTimeout(()=>render(),0)});
window.openCreatorSubscriptionsSettings=function(){if(typeof window.openCreatorSubscriptionsModal!=='function'){console.error('1WORLD: creator subscriptions modal bridge is unavailable');return}window.openCreatorSubscriptionsModal();render().catch(error=>{console.error('1WORLD creator subscriptions:',error);msg(error?.message||'Could not load creator subscriptions. Please try again.')})};
})();