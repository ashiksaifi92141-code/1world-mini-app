(()=>{'use strict';
const sb=window.ONEWORLD_SUPABASE,tg=window.Telegram?.WebApp;
if(!sb)return;
const initData=()=>tg?.initData||'';
let linked=false,loading=false;
const css=`
/* Full-screen Creator Subscriptions experience */
#modal.creator-subscriptions-mode.modal-backdrop{
 position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;height:100dvh!important;
 min-height:100vh!important;min-height:100dvh!important;padding:0!important;margin:0!important;
 display:flex!important;align-items:stretch!important;justify-content:stretch!important;
 overflow:hidden!important;background:#071225!important;z-index:9999!important;
}
#modal.creator-subscriptions-mode .modal-panel{
 position:absolute!important;inset:0!important;width:100%!important;max-width:none!important;
 height:100vh!important;height:100dvh!important;min-height:100vh!important;min-height:100dvh!important;
 max-height:none!important;margin:0!important;padding:calc(env(safe-area-inset-top,0px) + 12px) 0 calc(env(safe-area-inset-bottom,0px) + 18px)!important;
 border:0!important;border-radius:0!important;box-shadow:none!important;
 background:radial-gradient(ellipse at 85% 0%,rgba(37,99,235,.22),transparent 42%),linear-gradient(155deg,#101d35 0%,#081326 60%,#071225 100%)!important;
 color:#f3f7ff!important;overflow-x:hidden!important;overflow-y:auto!important;
 overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch!important;
}
#modal.creator-subscriptions-mode .modal-close{position:sticky!important;top:4px!important;float:right!important;z-index:30!important;margin:0 16px -42px 0!important;background:rgba(148,163,184,.13)!important;color:#dce8ff!important;border:1px solid rgba(148,180,230,.18)!important}
#modal.creator-subscriptions-mode #modal-content{display:block!important;width:100%!important;min-height:100%!important;height:auto!important;overflow:visible!important;padding:0!important}
#oneworld-subscriptions{
 box-sizing:border-box!important;width:100%!important;max-width:760px!important;min-height:100vh;min-height:100dvh;
 margin:0 auto!important;padding:clamp(72px,10vh,112px) clamp(20px,5vw,34px) calc(env(safe-area-inset-bottom,0px) + 30px)!important;
 border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;
 color:#f3f7ff!important;font-family:Manrope,'DM Sans',-apple-system,BlinkMacSystemFont,sans-serif!important;
 display:flex!important;flex-direction:column!important;gap:16px!important;
}
#oneworld-subscriptions h3{font-family:Manrope,'DM Sans',sans-serif!important;font-size:clamp(19px,5vw,24px)!important;line-height:1.25!important;letter-spacing:-.55px!important;font-weight:800!important;color:#f4f7ff!important;margin:0 0 7px!important}
#oneworld-subscriptions>h3{font-size:clamp(27px,7vw,36px)!important;letter-spacing:-1.1px!important;margin:0!important}
#oneworld-subscriptions>p{font-size:15px!important;line-height:1.65!important;color:#9eacc8!important;margin:0 0 4px!important}
#oneworld-subscriptions p{font-size:14px!important;line-height:1.6!important;color:#aab8d2!important;margin:6px 0 12px!important}
#oneworld-subscriptions [data-sub-status]{padding:13px 15px!important;border:1px solid rgba(90,151,255,.22)!important;border-radius:15px!important;background:rgba(22,43,77,.68)!important;color:#a9c8ff!important;font-size:13px!important;line-height:1.5!important;overflow-wrap:anywhere!important}
#oneworld-subscriptions [data-sub-actions]{display:flex!important;flex-direction:column!important;gap:15px!important}
#oneworld-subscriptions button{
 box-sizing:border-box!important;width:100%!important;min-height:54px!important;padding:15px 18px!important;margin:0!important;
 border:1px solid rgba(255,255,255,.12)!important;border-radius:17px!important;
 background:linear-gradient(135deg,#347eff,#1552d7)!important;color:#fff!important;
 font:800 16px/1.3 Manrope,'DM Sans',sans-serif!important;letter-spacing:-.2px!important;
 box-shadow:0 9px 25px rgba(20,91,231,.24),inset 0 1px 0 rgba(255,255,255,.18)!important;
 transition:transform .22s cubic-bezier(.2,.8,.2,1),filter .22s ease,box-shadow .22s ease!important;
 -webkit-tap-highlight-color:transparent!important;touch-action:manipulation!important;
}
#oneworld-subscriptions button:active{transform:scale(.975)!important;filter:brightness(1.12)!important}
#oneworld-subscriptions button.secondary{background:rgba(28,54,96,.72)!important;color:#8db8ff!important;border:1px solid rgba(91,151,255,.25)!important;box-shadow:none!important}
#oneworld-subscriptions button:disabled{opacity:.55!important;transform:none!important}
#oneworld-subscriptions input{
 box-sizing:border-box!important;width:100%!important;min-height:54px!important;padding:15px 17px!important;margin:6px 0!important;
 border:1px solid rgba(112,151,211,.3)!important;border-radius:15px!important;outline:none!important;
 background:rgba(7,17,34,.8)!important;color:#f4f7ff!important;font:500 15px/1.4 'DM Sans',sans-serif!important;
 box-shadow:inset 0 1px 5px rgba(0,0,0,.16)!important;
}
#oneworld-subscriptions input::placeholder{color:#8292af!important;opacity:1!important}
#oneworld-subscriptions input:focus{border-color:#4d91ff!important;box-shadow:0 0 0 3px rgba(59,130,246,.16)!important}
#oneworld-subscriptions .sub-plan{
 box-sizing:border-box!important;width:100%!important;padding:20px!important;margin:0!important;
 border:1px solid rgba(111,157,224,.22)!important;border-radius:23px!important;
 background:linear-gradient(145deg,rgba(25,46,79,.88),rgba(13,27,49,.94))!important;
 box-shadow:0 15px 38px rgba(0,0,0,.16),inset 0 1px 0 rgba(255,255,255,.045)!important;
}
#oneworld-subscriptions .sub-plan h3{margin-bottom:8px!important}
#oneworld-subscriptions .sub-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid rgba(130,160,205,.12)}
#oneworld-subscriptions .sub-row:last-child{border-bottom:0}
#oneworld-subscriptions .sub-row button{width:auto!important;min-height:42px!important;padding:10px 14px!important;font-size:13px!important}
#oneworld-subscriptions [data-sub-actions]>p{margin:0!important}
@media(min-width:700px){#oneworld-subscriptions{padding-top:84px!important}}
@media(prefers-reduced-motion:no-preference){
 #oneworld-subscriptions{animation:oneSubEnter .48s cubic-bezier(.2,.75,.25,1) both}
 #oneworld-subscriptions .sub-plan,#oneworld-subscriptions [data-sub-status]{animation:oneSubCard .42s cubic-bezier(.2,.75,.25,1) both}
 #oneworld-subscriptions .sub-plan:nth-child(2){animation-delay:50ms}
 #oneworld-subscriptions .sub-plan:nth-child(3){animation-delay:90ms}
 @keyframes oneSubEnter{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
 @keyframes oneSubCard{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:translateY(0)}}
}
@media(prefers-reduced-motion:reduce){#oneworld-subscriptions,#oneworld-subscriptions *{animation:none!important;transition:none!important}}
`;

const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
function root(){return document.querySelector('#modal-content #oneworld-subscriptions')}
function msg(s){const el=root();if(el){let n=el.querySelector('[data-sub-status]');if(!n){n=document.createElement('p');n.dataset.subStatus='1';el.appendChild(n)}n.textContent=s}}
async function invoke(action,extra={}){const {data,error}=await sb.functions.invoke('creator-subscription-api',{body:{action,initData:initData(),...extra}});if(error)throw error;if(data?.error)throw new Error(data.error);return data}
async function syncTelegram(){if(linked||loading)return;const {data:{session}}=await sb.auth.getSession();if(!session)return;if(!initData()){msg('Open 1WORLD inside Telegram to activate secure Stars subscriptions.');return}loading=true;try{await invoke('link');linked=true;msg('Telegram account securely linked.')}catch(e){msg(e.message||'Telegram account linking failed.')}finally{loading=false}}
function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function render(){const el=root();if(!el)return;const {data:{session}}=await sb.auth.getSession();if(!session){el.innerHTML='<h3>Creator subscriptions</h3><p>Sign in to manage creator plans and subscriptions.</p>';return}
el.innerHTML='<h3>Creator subscriptions</h3><p>Monthly memberships powered by Telegram Stars.</p><div data-sub-status>Checking Telegram account…</div><div data-sub-actions></div>'; 
await syncTelegram();
const {data:profile}=await sb.from('profiles').select('is_creator,username').eq('id',session.user.id).maybeSingle();
const actions=el.querySelector('[data-sub-actions]');
if(!profile?.is_creator){actions.innerHTML='<p>Start offering exclusive content to your community.</p><button data-enable-creator>Enable Creator mode</button>'}
else{actions.innerHTML='<div class="sub-plan"><h3>Create a monthly plan</h3><input id="sub-plan-name" maxlength="40" placeholder="Plan name"><input id="sub-plan-description" maxlength="240" placeholder="What subscribers get"><input id="sub-plan-price" type="number" min="1" max="10000" placeholder="Price in Stars"><button data-create-plan>Create plan</button></div><div class="sub-plan"><h3>Your plans</h3><div data-own-plans>Loading…</div></div>'}
actions.insertAdjacentHTML('beforeend','<button class="secondary" data-setup-webhook>Configure Stars payment webhook (admin)</button><div class="sub-plan"><h3>Discover a creator plan</h3><p>Enter a creator username to view available memberships.</p><input id="sub-creator-handle" placeholder="Creator username (without @)"><button class="secondary" data-find-plans>Find plans</button><div data-found-plans></div></div>');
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
document.addEventListener('click',async e=>{
const cancel=e.target.closest('[data-cancel-sub]');if(cancel){cancel.disabled=true;try{await invoke('cancel_subscription',{subscriptionId:cancel.dataset.cancelSub});msg('Auto-renewal cancelled. Your access remains until the paid period ends.');await render()}catch(err){msg(err.message);cancel.disabled=false}return}
const setup=e.target.closest('[data-setup-webhook]');if(setup){setup.disabled=true;try{await invoke('setup_webhook');msg('Telegram payment webhook configured securely.')}catch(err){msg(err.message);setup.disabled=false}return}
const enable=e.target.closest('[data-enable-creator]');if(enable){enable.disabled=true;try{await invoke('enable_creator');msg('Creator mode enabled.');await render()}catch(err){msg(err.message)}return}
const create=e.target.closest('[data-create-plan]');if(create){create.disabled=true;try{const name=document.getElementById('sub-plan-name').value.trim(),description=document.getElementById('sub-plan-description').value.trim(),priceStars=Number(document.getElementById('sub-plan-price').value);await invoke('create_plan',{name,description,priceStars});msg('Creator plan created.');await render()}catch(err){msg(err.message);create.disabled=false}return}
const find=e.target.closest('[data-find-plans]');if(find){find.disabled=true;try{const handle=document.getElementById('sub-creator-handle').value.trim().replace(/^@/,'');if(!handle)throw new Error('Enter a creator username.');const {data:creator,error}=await sb.from('profiles').select('id,username,display_name,is_creator').ilike('username',handle).maybeSingle();if(error)throw error;if(!creator||!creator.is_creator)throw new Error('Creator not found. Check the username.');const {data:plans,error:planError}=await sb.from('creator_subscription_plans').select('id,name,description,price_stars').eq('creator_id',creator.id).eq('is_active',true).order('created_at',{ascending:false});if(planError)throw planError;const box=document.querySelector('[data-found-plans]');box.innerHTML=plans?.length?'<p>Plans by '+escapeHtml(creator.display_name||creator.username)+'</p>'+plans.map(p=>'<div class="sub-plan"><div class="sub-row"><div><b>'+escapeHtml(p.name)+'</b><p>'+escapeHtml(p.description||'')+'</p><p>'+Number(p.price_stars)+' ⭐ / month</p></div><button data-buy-plan="'+p.id+'">Subscribe</button></div></div>').join(''):'<p>This creator has no active plans.</p>'}catch(err){msg(err.message)}finally{find.disabled=false}return}
const buy=e.target.closest('[data-buy-plan]');if(buy){buy.disabled=true;try{const data=await invoke('create_invoice',{planId:buy.dataset.buyPlan});if(!tg?.openInvoice)throw new Error('Open 1WORLD inside Telegram to pay with Stars.');tg.openInvoice(data.invoiceUrl,async status=>{if(status==='paid'){msg('Payment received. Confirming your subscription…');setTimeout(()=>render(),1800)}else if(status==='cancelled')msg('Payment cancelled. No subscription was activated.');else if(status==='failed')msg('Payment failed. Please try again.')})}catch(err){msg(err.message);buy.disabled=false}return}
});
sb.auth.onAuthStateChange(()=>{linked=false;setTimeout(()=>render(),0)});
window.openCreatorSubscriptionsSettings=function(){if(typeof window.openCreatorSubscriptionsModal!=='function'){console.error('1WORLD: creator subscriptions modal bridge is unavailable');return}window.openCreatorSubscriptionsModal();render().catch(error=>{console.error('1WORLD creator subscriptions:',error);msg(error?.message||'Could not load creator subscriptions. Please try again.')})};
})();