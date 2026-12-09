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
.dk-t .del{background:none;border:0;color:#d33;font-size:1.2rem;cursor:pointer}`;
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
 api('/api/products').then(j=>{
  const pre=new URLSearchParams(location.search).get('product');
  box.innerHTML=`<h2>Set a price drop alert</h2>
  <p class="muted">Pick a product and your target price. Login with email OTP on the homepage first — alerts are saved to your account and we email you when our checked price drops to your target.</p>
  <form id="dkAlertForm"><select name="product" required>
   ${j.products.map(p=>`<option value="${p.id}" ${p.id===pre?'selected':''}>${esc(p.name)} — now ${money(p.lowest)}</option>`).join('')}</select>
  <input name="target" type="number" min="1" placeholder="Target price ₹" required>
  <button class="btn" type="submit">Set Price Drop Alert</button>
  <a class="btn ghost" href="/">Login on Homepage</a></form><p class="msg" id="dkAlertMsg"></p>`;
  box.querySelector('#dkAlertForm').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);
   const msg=box.querySelector('#dkAlertMsg');
   try{const r=await api('/api/alerts/'+f.get('product'),{method:'POST',
     body:JSON.stringify({target_price:parseInt(f.get('target'))})});
    msg.textContent=r.message||'Alert set!';}
   catch(err){msg.style.color='#d33';
    msg.innerHTML=err.status===401?'Please login first with email OTP on the <a href="/">homepage</a>, then come back and set the alert.':esc(err.message);}};
 }).catch(e=>box.innerHTML='<p>'+esc(e.message)+'</p>');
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
 const kind=box.dataset.kind||'products';
 const stores={
  flights:[['MakeMyTrip','https://www.makemytrip.com/flights/'],['Goibibo','https://www.goibibo.com/flights/'],['Cleartrip','https://www.cleartrip.com/flights'],['EaseMyTrip','https://www.easemytrip.com/flights.html']],
  hotels:[['MakeMyTrip Hotels','https://www.makemytrip.com/hotels/'],['Goibibo Hotels','https://www.goibibo.com/hotels/'],['Booking.com','https://www.booking.com/'],['Agoda','https://www.agoda.com/']],
  grocery:[['Blinkit','https://blinkit.com/'],['BigBasket','https://www.bigbasket.com/'],['Zepto','https://www.zeptonow.com/'],['Swiggy Instamart','https://www.swiggy.com/instamart']],
  food:[['Zomato','https://www.zomato.com/'],['Swiggy','https://www.swiggy.com/'],['magicpin','https://magicpin.in/']],
  cabs:[['Uber','https://www.uber.com/in/en/'],['Ola','https://www.olacabs.com/'],['Rapido','https://www.rapido.bike/']],
 }[kind]||[];
 const ph={flights:'From city → To city, e.g. Mumbai to Delhi',hotels:'City or hotel name, e.g. Goa',
  grocery:'Grocery item, e.g. atta 5kg',food:'Dish or restaurant, e.g. paneer burger',
  cabs:'From → To, e.g. Andheri to Bandra'}[kind]||'Search';
 box.innerHTML=`<h2>Compare ${esc(kind)}</h2>
 <p class="muted">Live ${esc(kind)} price comparison is coming soon on daamkitna. Until then, search below and open each app to compare the final price before you pay — we do not list unverified fares or prices. Any sample shown on the homepage is labelled sample.</p>
 <input id="dkCmpQ" placeholder="${ph}">
 <div id="dkCmpLinks">${stores.map(([n,u])=>`<div class="card"><a href="${u}" target="_blank" rel="nofollow sponsored noopener">Search on ${n} →</a></div>`).join('')}</div>`;
 const inp=box.querySelector('#dkCmpQ');
 inp.oninput=()=>{const q=encodeURIComponent(inp.value.trim());
  box.querySelector('#dkCmpLinks').innerHTML=stores.map(([n,u])=>
   `<div class="card"><a href="${u}${q&&kind!=='cabs'?(u.includes('?')?'&':'?')+'q='+q:''}" target="_blank" rel="nofollow sponsored noopener">Search ${inp.value.trim()?'"'+esc(inp.value.trim())+'" ':''}on ${n} →</a></div>`).join('');};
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
