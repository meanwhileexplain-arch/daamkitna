// daamkitna tool pages: spend lens, price history lens, alerts, onelist, compare search, deals filter
(function(){
const box=document.getElementById('dkTool');if(!box)return;
const tool=box.dataset.tool;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'₹'+Number(n).toLocaleString('en-IN');
const st=document.createElement('style');st.textContent=`
.dk-t input,.dk-t select{width:100%;box-sizing:border-box;border:1.5px solid #dfe3f2;border-radius:14px;padding:14px;font:inherit;margin:8px 0}
.dk-t .btn{display:inline-block;background:#5146d8;color:#fff;border:0;border-radius:999px;padding:13px 24px;font:inherit;font-weight:800;cursor:pointer;text-decoration:none;margin:6px 6px 6px 0}
.dk-t .btn.ghost{background:#fff;color:#5146d8;border:2px solid #5146d8}
.dk-t .row{display:flex;gap:10px;flex-wrap:wrap}.dk-t .row>*{flex:1;min-width:140px}
.dk-t .msg{font-weight:700;color:#0a8a5f}.dk-t .muted{color:#7a7f9c;font-size:.9rem}
.dk-t .bar{height:12px;background:#eceafd;border-radius:99px;overflow:hidden}.dk-t .bar i{display:block;height:100%;background:#5146d8}
.dk-t .chip{display:inline-block;border:2px solid #5146d8;color:#5146d8;background:#fff;border-radius:999px;padding:9px 18px;font-weight:800;cursor:pointer;margin:4px}
.dk-t .chip.on{background:#5146d8;color:#fff}
.dk-t .pcard{border:1px solid #e6e8f2;border-radius:18px;padding:16px;margin:12px 0;display:flex;gap:16px;align-items:center}
.dk-t .pcard img{width:84px;height:84px;object-fit:contain;background:#fafaff;border-radius:12px}
.dk-t .del{background:none;border:0;color:#d33;font-size:1.2rem;cursor:pointer}
.dk-al-card{border:1px solid #e7e4ff;background:#fbfaff;border-radius:20px;padding:18px;margin:14px 0}
.dk-al-prod{display:flex;gap:14px;align-items:center}
.dk-al-prod img{width:92px;height:92px;object-fit:contain;background:#fff;border:1px solid #eee;border-radius:16px}
.dk-al-now{font-size:1.55rem;font-weight:900;color:#171238}
.dk-al-store{display:inline-block;background:#efefff;color:#5146d8;font-weight:800;font-size:.78rem;border-radius:99px;padding:3px 10px}
.dk-al-slider{width:100%;accent-color:#5146d8;height:34px;margin:4px 0 0}
.dk-al-scale{display:flex;justify-content:space-between;color:#7a7f9c;font-size:.8rem;font-weight:700}
.dk-al-target{font-size:1.7rem;font-weight:900;color:#008357}
.dk-al-row{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:14px 0}
.dk-al-switch{position:relative;width:58px;height:32px;flex:none;border:0;border-radius:99px;background:#cfd3ea;cursor:pointer;transition:.2s}
.dk-al-switch i{position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:.2s;box-shadow:0 2px 6px rgba(0,0,0,.25)}
.dk-al-switch.on{background:#008357}.dk-al-switch.on i{left:29px}
.dk-al-set{width:100%;background:#5146d8;color:#fff;border:0;border-radius:14px;padding:16px;font:inherit;font-weight:900;font-size:1.02rem;cursor:pointer}
.dk-al-set:disabled{background:#b9bce0;cursor:default}
.dk-al-ok{display:none;background:#e7f7ef;border:1px solid #bfe8d2;color:#046c46;border-radius:16px;padding:16px;margin:14px 0;font-weight:800}
.dk-al-ok.show{display:block}
.dk-al-login{background:#fff8e1;border:1px solid #ffe3ae;border-radius:16px;padding:16px;margin:14px 0}
.dk-notif{background:#1c1c22;border-radius:22px;padding:12px;margin:14px 0}
.dk-notif-in{background:rgba(255,255,255,.94);border-radius:18px;padding:12px 14px;display:flex;gap:11px;align-items:flex-start}
.dk-notif-logo{width:38px;height:38px;flex:none;border-radius:10px;background:#5146d8;color:#fff;display:grid;place-items:center;font-weight:900;font-size:22px;position:relative}
.dk-notif-logo b{position:absolute;top:2px;right:5px;width:7px;height:7px;border-radius:50%;background:#ffd23e}
.dk-notif-in small{color:#6b7280;font-weight:700;letter-spacing:.04em}
.dk-notif-in p{margin:2px 0 0;color:#111827;font-size:.94rem;line-height:1.4}
.dk-al-mine{display:flex;gap:12px;align-items:center;border:1px solid #e6e8f2;border-radius:16px;padding:12px;margin:10px 0}
.dk-al-mine img{width:56px;height:56px;object-fit:contain;background:#fafaff;border-radius:10px}
.dk-al-del{margin-left:auto;background:#fff;border:1.5px solid #f0c4c4;color:#d33;border-radius:99px;padding:8px 14px;font-weight:800;cursor:pointer;flex:none}`;
document.head.appendChild(st);box.classList.add('dk-t');
const api=async(u,o={})=>{const r=await fetch(u,{headers:{'Content-Type':'application/json'},...o});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'Something went wrong'),{status:r.status});return j;};

if(tool==='spend-lens'){
 let items=[];try{items=JSON.parse(localStorage.getItem('dkSpend')||'[]')}catch(e){}
 const save=()=>localStorage.setItem('dkSpend',JSON.stringify(items));
 function render(){
  const total=items.reduce((a,i)=>a+i.amount,0);
  const cats={};items.forEach(i=>cats[i.cat]=(cats[i.cat]||0)+i.amount);
  box.innerHTML=`<h2>Your spending</h2><p class="muted">Saved only on this phone/browser. Add what you bought and see where the money goes.</p>
  <div class="card" style="text-align:center"><b style="font-size:2rem;color:#5146d8">${money(total)}</b><br>Total tracked (${items.length} purchases)</div>
  ${Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([c,v])=>`<p><b>${esc(c)}</b> — ${money(v)}</p><div class="bar"><i style="width:${total?Math.round(v/total*100):0}%"></i></div>`).join('')}
  <h3>Add a purchase</h3><form id="dkSpendForm"><input name="name" placeholder="What did you buy?" maxlength="80" required>
  <div class="row"><input name="amount" type="number" min="1" placeholder="Amount ₹" required>
  <select name="cat">${['Shopping','Food','Grocery','Travel','Bills','Other'].map(c=>`<option>${c}</option>`).join('')}</select></div>
  <button class="btn" type="submit">Add Purchase</button></form>
  ${items.length?'<h3>Recent purchases</h3>'+items.slice().reverse().map((i,ri)=>{const idx=items.length-1-ri;
   return `<div class="card"><b>${esc(i.name)}</b> · ${esc(i.cat)}<span style="float:right"><b>${money(i.amount)}</b>
   <button class="del" data-del="${idx}" aria-label="Delete">✕</button></span><br><small class="muted">${esc(i.date||'')}</small></div>`}).join('')
  :'<p class="muted">Nothing added yet. Your first purchase will appear here.</p>'}`;
  box.querySelector('#dkSpendForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
   items.push({name:f.get('name'),amount:Math.max(1,parseInt(f.get('amount'))||0),cat:f.get('cat'),
    date:new Date().toLocaleDateString('en-IN')});save();render();};
  box.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{items.splice(+b.dataset.del,1);save();render();});
 }
 render();
}

if(tool==='price-history-lens'){
 box.innerHTML=`<h2>Check price history</h2>
 <p class="muted">Search a product, or paste a store link — we match it to products we track. Tracking started 9 Dec 2026, so history grows with every check.</p>
 <form id="dkLensForm"><input name="q" placeholder="Product name or paste a store link" required>
 <button class="btn" type="submit">Check Price History</button></form><div id="dkLensOut"></div>`;
 box.querySelector('#dkLensForm').onsubmit=async e=>{e.preventDefault();
  let q=new FormData(e.target).get('q').trim();
  if(/^https?:\/\//i.test(q)){try{const u=new URL(q);
   q=decodeURIComponent((u.pathname+' '+u.search).replace(/[-_/+?=&]/g,' '))
     .replace(/\b(amazon|flipkart|myntra|meesho|in|com|dp|gp|product|p|itm\w*|ref\w*)\b/gi,' ')
     .replace(/\s+/g,' ').trim().split(' ').slice(0,5).join(' ');}catch(err){}}
  const out=box.querySelector('#dkLensOut');out.innerHTML='<p>Checking…</p>';
  try{const j=await api('/api/products?q='+encodeURIComponent(q));
   if(!j.products.length){out.innerHTML=`<p>No tracked product matches yet. Try: realme, boAt, Tshirt, air fryer.
    <br><a class="btn ghost" href="/set-price-alert">Set a price alert instead</a></p>`;return;}
   out.innerHTML='';
   for(const p of j.products.slice(0,5)){
    const d=await api('/api/products/'+p.id);
    const pts=d.history||[];
    const chart=pts.length?`<svg viewBox="0 0 300 90" style="width:100%;background:#f7f6ff;border-radius:12px">
      <polyline fill="none" stroke="#5146d8" stroke-width="3" points="${pts.map((x,i)=>
       `${20+i*(260/Math.max(1,pts.length-1||1))},${70-(x.price/Math.max(...pts.map(y=>y.price)))*50}`).join(' ')}"/>
      ${pts.map((x,i)=>`<circle cx="${20+i*(260/Math.max(1,pts.length-1||1))}" cy="${70-(x.price/Math.max(...pts.map(y=>y.price)))*50}" r="4" fill="#ffd23e" stroke="#5146d8"/>`).join('')}
      </svg><p class="muted">${pts.map(x=>`${x.date}: ${money(x.price)}`).join(' · ')}</p>`:'';
    out.innerHTML+=`<div class="pcard"><img src="${p.img}" alt=""><div><b>${esc(p.name)}</b><br>
     Lowest checked: <b>${money(p.lowest)}</b> <span class="muted">(checked 9 Dec 2026)</span>
     ${d.price_last_month?`<br>Last month: ${money(d.price_last_month)} → Now: ${money(d.price_now)}`
      :'<br><span class="muted">Last month vs now will show after a month of tracking.</span>'}
     ${chart}<a class="btn" href="/product/${p.id}">See store prices</a>
     <a class="btn ghost" href="/set-price-alert?product=${p.id}">Set Alert</a></div></div>`;}
  }catch(err){out.innerHTML='<p>'+esc(err.message)+'</p>';}};
}

if(tool==='set-price-alert'){
 box.innerHTML='<p>Loading products…</p>';
 (async()=>{
  const j=await api('/api/products');
  let me=null;try{me=await api('/api/me');}catch(e){}
  const pre=new URLSearchParams(location.search).get('product');
  let cur=j.products.find(p=>p.id===pre)||j.products[0];
  let bell=true;
  const round5=n=>Math.max(1,Math.round(n/5)*5);
  let target=round5(cur.lowest*0.95);
  const bellSvg='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="vertical-align:-4px"><path d="M18 8a6 6 0 10-12 0c0 7-3 8-3 8h18s-3-1-3-8M10.3 21a2 2 0 003.4 0"/></svg>';
  function mineHtml(){
   if(!me)return `<div class="dk-al-login"><b>Login to save your alerts</b>
    <p class="muted" style="margin:6px 0 10px">Alerts are saved to your account and we email you when our checked price drops to your target. Login is free with Google — one tap, no password, no card.</p>
    <a class="btn" href="/">Login on Homepage</a></div>`;
   const mine=(me.alerts||[]).map(a=>({a,p:j.products.find(x=>x.id===a.product_id)})).filter(x=>x.p);
   return `<h3>My alerts ${bellSvg}</h3>`+(mine.length?mine.map(({a,p})=>`
    <div class="dk-al-mine"><img src="${p.img}" alt=""><div><b>${esc(p.name)}</b><br>
    Now <b>${money(p.lowest)}</b> · Alert at <b style="color:#008357">${a.target_price?money(a.target_price):'any drop'}</b><br>
    <small class="muted">${a.target_price&&p.lowest<=a.target_price?'Target reached — check the store price now!':'Watching — we will email you at your target.'}</small></div>
    <button class="dk-al-del" data-del-alert="${p.id}">Delete</button></div>`).join('')
    :'<p class="muted">No alerts yet. Set your first one above — it takes 10 seconds.</p>');
  }
  function render(msg){
   const lo=round5(cur.lowest*0.5),hi=cur.lowest;
   if(target>hi)target=round5(hi*0.95);if(target<lo)target=lo;
   const store=(cur.stores&&cur.stores.length)?cur.stores.slice().sort((a,b)=>a.price-b.price)[0].store:'';
   box.innerHTML=`<p class="muted">${bellSvg} Set your target price — we watch the checked price and email you the moment it drops to your target. Free, no subscription.</p>
   <label><b>Choose a product</b></label>
   <select id="dkAlProduct">${j.products.map(p=>`<option value="${p.id}" ${p.id===cur.id?'selected':''}>${esc(p.name)} — now ${money(p.lowest)}</option>`).join('')}</select>
   <div class="dk-al-card">
    <div class="dk-al-prod"><img src="${cur.img}" alt="${esc(cur.name)}">
     <div><b>${esc(cur.name)}</b><br><span class="dk-al-now">${money(cur.lowest)}</span>
     ${store?`<span class="dk-al-store">Lowest at ${esc(store)}</span>`:''}<br>
     <small class="muted">Checked 9 Dec 2026 · confirm final price on the store page</small></div></div>
    <div class="dk-al-row" style="margin-bottom:2px"><b>Alert me at</b><span class="dk-al-target" id="dkAlTarget">${money(target)}</span></div>
    <input type="range" class="dk-al-slider" id="dkAlSlider" min="${lo}" max="${hi}" step="5" value="${target}" aria-label="Target price">
    <div class="dk-al-scale"><span>${money(lo)}</span><span id="dkAlSave">You save ${money(cur.lowest-target)} vs today</span><span>${money(hi)}</span></div>
    <div class="dk-al-row"><span><b>${bellSvg} Price-drop alert</b><br><small class="muted">${bell?'On — email when price hits your target':'Off — turn on to set an alert'}</small></span>
     <button type="button" class="dk-al-switch${bell?' on':''}" id="dkAlBell" role="switch" aria-checked="${bell}" aria-label="Price drop alert toggle"><i></i></button></div>
    <button class="dk-al-set" id="dkAlSet" ${bell?'':'disabled'}>${bellSvg} Set Alert at ${money(target)}</button>
    <div class="dk-al-ok${msg?' show':''}" id="dkAlOk">${msg?esc(msg):''}</div>
   </div>
   <h3>How your alert will look</h3>
   <div class="dk-notif"><div class="dk-notif-in">
    <span class="dk-notif-logo">d<b></b></span>
    <div><small>DAAMKITNA · now</small>
    <p><b>Price dropped!</b> ${esc(cur.name)} is now <b>${money(target)}</b> (was ${money(cur.lowest)}). Tap to buy at the lowest price.</p></div>
   </div></div>
   <p class="muted">Preview only — the real email comes when our checked price actually reaches your target. We never send fake drop alerts.</p>
   <div id="my-alerts">${mineHtml()}</div>`;
   box.querySelector('#dkAlProduct').onchange=e=>{cur=j.products.find(p=>p.id===e.target.value);
    target=round5(cur.lowest*0.95);render();};
   const slider=box.querySelector('#dkAlSlider');
   slider.oninput=()=>{target=+slider.value;
    box.querySelector('#dkAlTarget').textContent=money(target);
    box.querySelector('#dkAlSave').textContent='You save '+money(cur.lowest-target)+' vs today';
    box.querySelector('#dkAlSet').innerHTML=bellSvg+' Set Alert at '+money(target);};
   box.querySelector('#dkAlBell').onclick=()=>{bell=!bell;render();};
   box.querySelector('#dkAlSet').onclick=async()=>{
    const ok=box.querySelector('#dkAlOk');
    if(!me){ok.className='dk-al-ok show';ok.style.background='#fff8e1';ok.style.borderColor='#ffe3ae';ok.style.color='#7a5b00';
     ok.innerHTML='Almost there — <a href="/">login free with Google</a> first, then tap Set Alert again. Your target: <b>'+money(target)+'</b>.';
     ok.scrollIntoView({behavior:'smooth',block:'center'});return;}
    try{const r=await api('/api/alerts/'+cur.id,{method:'POST',body:JSON.stringify({target_price:target})});
     me.alerts=(me.alerts||[]).filter(a=>a.product_id!==cur.id);
     me.alerts.push({product_id:cur.id,target_price:target});
     render('✅ Alert set! We will email you when '+cur.name+' drops to '+money(target)+' (now '+money(cur.lowest)+').');
     box.querySelector('#dkAlOk').scrollIntoView({behavior:'smooth',block:'center'});
    }catch(err){ok.className='dk-al-ok show';ok.style.background='#fdecec';ok.style.borderColor='#f5c2c2';ok.style.color='#a11';
     ok.textContent=err.status===401?'Please login first with Google on the homepage, then set the alert.':err.message;}
   };
   box.querySelectorAll('[data-del-alert]').forEach(b=>b.onclick=async()=>{
    try{await api('/api/alerts/'+b.dataset.delAlert,{method:'DELETE'});
     me.alerts=me.alerts.filter(a=>a.product_id!==b.dataset.delAlert);render('Alert removed.');}
    catch(err){alert(err.message);}});
  }
  render();
  if(location.hash==='#my-alerts')setTimeout(()=>{const el=document.getElementById('my-alerts');if(el)el.scrollIntoView({behavior:'smooth'});},300);
 })().catch(e=>box.innerHTML='<p>'+esc(e.message)+'</p>');
}

if(tool==='onelist'){
 box.innerHTML='<p>Loading your Onelist…</p>';
 (async()=>{
  let saved=[],loggedIn=false;
  try{const me=await api('/api/me');saved=me.wishlist||[];loggedIn=true;}
  catch(e){try{saved=JSON.parse(localStorage.getItem('dkOnelist')||'[]')}catch(err){}}
  const j=await api('/api/products');
  function render(){
   const mine=j.products.filter(p=>saved.includes(p.id));
   box.innerHTML=`<h2>Your Onelist ♥</h2>
   <p class="muted">${loggedIn?'Saved to your account.':'Saved on this phone. Login on the homepage to sync across devices.'}</p>
   ${mine.length?mine.map(p=>`<div class="pcard"><img src="${p.img}" alt=""><div><b>${esc(p.name)}</b><br>
     Lowest checked: <b>${money(p.lowest)}</b> <span class="muted">(9 Dec 2026)</span><br>
     <a class="btn" href="/product/${p.id}">Compare Prices</a>
     <button class="btn ghost" data-remove="${p.id}">Remove</button></div></div>`).join('')
    :'<p>Your Onelist is empty. Add products below and watch their prices here.</p>'}
   <h3>Add products</h3>
   ${j.products.filter(p=>!saved.includes(p.id)).map(p=>`<div class="pcard"><img src="${p.img}" alt="">
     <div><b>${esc(p.name)}</b><br>${money(p.lowest)}<br>
     <button class="btn" data-add="${p.id}">♥ Add to Onelist</button></div></div>`).join('')}`;
   box.querySelectorAll('[data-add]').forEach(b=>b.onclick=async()=>{
     if(loggedIn)await api('/api/wishlist/'+b.dataset.add,{method:'POST',body:'{}'}).catch(()=>{});
     saved.push(b.dataset.add);if(!loggedIn)localStorage.setItem('dkOnelist',JSON.stringify(saved));render();});
   box.querySelectorAll('[data-remove]').forEach(b=>b.onclick=async()=>{
     if(loggedIn)await api('/api/wishlist/'+b.dataset.remove,{method:'DELETE'}).catch(()=>{});
     saved=saved.filter(x=>x!==b.dataset.remove);
     if(!loggedIn)localStorage.setItem('dkOnelist',JSON.stringify(saved));render();});
  }
  render();
 })().catch(e=>box.innerHTML='<p>'+esc(e.message)+'</p>');
}

if(tool==='compare-search'){
 const logoSlug={Amazon:'amazon',Flipkart:'flipkart',Myntra:'myntra',Ajio:'ajio',Meesho:'meesho',Zomato:'zomato',Swiggy:'swiggy',Blinkit:'blinkit',MakeMyTrip:'makemytrip',Goibibo:'goibibo'};
 const logoFor=n=>{const k=Object.keys(logoSlug).find(x=>n.startsWith(x));return k?`<img src="/img/logos/${logoSlug[k]}.png" alt="${k} logo" width="30" height="30" loading="lazy" style="width:30px;height:30px;object-fit:contain;border-radius:8px;background:#fff;vertical-align:middle;margin-right:8px" onerror="this.remove()">`:''};
 const kind=box.dataset.kind||'products';
 const stores={
  flights:[['MakeMyTrip','https://www.makemytrip.com/flights/'],['Goibibo','https://www.goibibo.com/flights/'],['Cleartrip','https://www.cleartrip.com/flights'],['EaseMyTrip','https://www.easemytrip.com/flights.html'],['Ixigo','https://www.ixigo.com/flights'],['Yatra','https://www.yatra.com/flights']],
  hotels:[['MakeMyTrip Hotels','https://www.makemytrip.com/hotels/'],['Goibibo Hotels','https://www.goibibo.com/hotels/'],['Booking.com','https://www.booking.com/'],['Agoda','https://www.agoda.com/'],['OYO','https://www.oyorooms.com/'],['Yatra Hotels','https://www.yatra.com/hotels']],
  grocery:[['Blinkit','https://blinkit.com/'],['BigBasket','https://www.bigbasket.com/'],['Zepto','https://www.zeptonow.com/'],['Swiggy Instamart','https://www.swiggy.com/instamart'],['JioMart','https://www.jiomart.com/'],['Amazon Fresh','https://www.amazon.in/alm/storefront']],
  food:[['Zomato','https://www.zomato.com/'],['Swiggy','https://www.swiggy.com/'],["Domino's",'https://www.dominos.co.in/menu'],['magicpin','https://magicpin.in/'],['Eatsure','https://www.eatsure.com/']],
  cabs:[['Uber','https://www.uber.com/in/en/'],['Ola','https://www.olacabs.com/'],['Rapido','https://www.rapido.bike/']],
 }[kind]||[];
 const ph={flights:'From city → To city, e.g. Mumbai to Delhi',hotels:'City or hotel name, e.g. Goa',
  grocery:'Grocery item, e.g. atta 5kg',food:'Dish or restaurant, e.g. paneer burger',
  cabs:'From → To, e.g. Andheri to Bandra'}[kind]||'Search';
 box.innerHTML=`<h2>Compare ${esc(kind.charAt(0).toUpperCase()+kind.slice(1))}</h2>
 <p class="muted">Platforms below open lowest-first once live prices connect. Until then, search and open each app to compare the final price before you pay — we do not list unverified fares or prices. Any sample shown on the homepage is labelled sample.</p>
 <input id="dkCmpQ" placeholder="${ph}">
 <div id="dkCmpLinks">${stores.map(([n,u])=>`<div class="card">${logoFor(n)}<a href="${u}" target="_blank" rel="nofollow sponsored noopener">Search on ${n} →</a></div>`).join('')}</div>`;
 const inp=box.querySelector('#dkCmpQ');
 inp.oninput=()=>{const q=encodeURIComponent(inp.value.trim());
  box.querySelector('#dkCmpLinks').innerHTML=stores.map(([n,u])=>
   `<div class="card">${logoFor(n)}<a href="${u}${q&&kind!=='cabs'?(u.includes('?')?'&':'?')+'q='+q:''}" target="_blank" rel="nofollow sponsored noopener">Search ${inp.value.trim()?'"'+esc(inp.value.trim())+'" ':''}on ${n} →</a></div>`).join('');};
}

if(tool==='deals-filter'){
 const chips=[0,40,50,60];
 box.innerHTML=`<h2>Filter deals</h2><div>${chips.map(c=>
  `<button class="chip${c===0?' on':''}" data-min="${c}">${c===0?'All deals':'Min '+c+'% off'}</button>`).join('')}</div>
  <p class="muted">Discount is against the MRP shown by the store when we checked on 9 Dec 2026. Confirm the final price on the store page.</p>`;
 box.querySelectorAll('.chip').forEach(ch=>ch.onclick=()=>{
  box.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===ch));
  const min=+ch.dataset.min;
  document.querySelectorAll('[data-off]').forEach(card=>{
   card.style.display=(+card.dataset.off>=min)?'':'none';});
  const any=[...document.querySelectorAll('[data-off]')].some(c=>c.style.display!=='none');
  let note=document.getElementById('dkDealNote');
  if(!note){note=document.createElement('p');note.id='dkDealNote';box.appendChild(note);}
  note.textContent=any?'':'No checked deal at this discount yet — try a lower filter.';});
}
})();
