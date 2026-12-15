(()=>{'use strict';
const sb=window.ONEWORLD_SUPABASE,tg=window.Telegram?.WebApp;
if(!sb)return;
const initData=()=>tg?.initData||'';
let linked=false,loading=false;
const css=`
#oneworld-subscriptions{margin:22px 16px 120px;padding:18px;border:1px solid rgba(100,130,170,.2);border-radius:22px;background:linear-gradient(145deg,rgba(255,255,255,.82),rgba(232,240,250,.62));box-shadow:0 12px 36px rgba(20,40,70,.08);color:var(--text,#172235)}
#oneworld-subscriptions h3{font-size:18px;margin:0 0 6px;font-weight:800}#oneworld-subscriptions p{font-size:13px;opacity:.72;margin:4px 0 12px}
#oneworld-subscriptions input{width:100%;box-sizing:border-box;padding:13px 14px;border:1px solid rgba(100,130,170,.25);border-radius:13px;background:rgba(255,255,255,.7);color:inherit;margin:6px 0}
#oneworld-subscriptions button{border:0;border-radius:13px;padding:12px 15px;background:#2563eb;color:white;font-weight:700;margin:5px 5px 5px 0}
#oneworld-subscriptions button.secondary{background:rgba(37,99,235,.1);color:#2563eb}
#oneworld-subscriptions button:disabled{opacity:.5}
#oneworld-subscriptions .sub-plan{padding:13px;margin:10px 0;border:1px solid rgba(100,130,170,.2);border-radius:15px;background:rgba(255,255,255,.45)}
#oneworld-subscriptions .sub-row{display:flex;justify-content:space-between;align-items:center;gap:10px}
html[data-theme="dark"] #oneworld-subscriptions{background:linear-gradient(145deg,rgba(25,35,52,.96),rgba(15,25,42,.92));color:#e8eef9;border-color:rgba(140,170,220,.18)}
html[data-theme="dark"] #oneworld-subscriptions input{background:rgba(8,15,28,.7);color:#fff}
`;
const style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
function root(){let el=document.getElementById('oneworld-subscriptions');if(el)return el;const page=document.getElementById('page-profile');if(!page)return null;el=document.createElement('section');el.id='oneworld-subscriptions';page.appendChild(el);return el}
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
window.openCreatorSubscriptionsSettings=function(){document.getElementById('oneworld-subscriptions')?.remove();openModal('<section id="oneworld-subscriptions"></section>');render()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render);else render();
window.addEventListener('pageshow',()=>{linked=false;render()});
})();