// daamkitna extra sections — stats, features accordion, reviews, FAQ,
// search results, country/language sheets. Homepage look unchanged.
(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const style=document.createElement('style');style.textContent=`
.dk-sec{padding:44px 0 8px}.dk-hl{background:#fff3c4;padding:2px 10px;border-radius:6px}
.dk-stats{display:flex;justify-content:space-around;text-align:center;gap:8px;padding:26px 10px 6px;flex-wrap:wrap}
.dk-stats .st b{color:#0a8a5f;font-size:1.5rem;display:block}.dk-stats .st span{color:#0a8a5f;font-size:.9rem}
.dk-shield{width:34px;height:38px;margin:0 auto 4px;background:#0a8a5f;color:#fff;font-weight:800;display:grid;place-items:center;clip-path:polygon(50% 0,100% 12%,100% 55%,50% 100%,0 55%,0 12%);font-size:17px}
.dk-acc{border-top:1px solid #e6e8f2}.dk-acc button{width:100%;background:none;border:0;border-bottom:1px solid #e6e8f2;padding:18px 4px;font:inherit;font-size:1.08rem;text-align:left;cursor:pointer;display:flex;justify-content:space-between;color:#171238}
.dk-acc .body{display:none;padding:4px 4px 22px;color:#4a4f6e}.dk-acc.open .body{display:block}
.dk-acc.open>button{font-weight:800;border-left:4px solid #5146d8;padding-left:10px}
.dk-illus{font-size:64px;text-align:center;padding:18px;background:linear-gradient(180deg,#fff8e1,#fff);border-radius:18px;margin-top:12px;letter-spacing:8px}
.dk-card{border-radius:26px;padding:28px 24px;margin:18px 0}.dk-card h3{font-size:1.6rem;margin:0 0 10px;color:#171238}
.dk-card p{color:#4a4f6e;line-height:1.55}.dk-bigbtn{display:block;width:100%;background:#5146d8;color:#fff;border:0;border-radius:16px;padding:17px;font:inherit;font-size:1.05rem;cursor:pointer;margin-top:16px}
.dk-outlinebtn{display:block;width:100%;background:#fff;color:#5146d8;border:2px solid #5146d8;border-radius:16px;padding:15px;font:inherit;font-size:1.05rem;cursor:pointer;margin-top:16px}
.dk-revrow{display:flex;gap:14px;overflow-x:auto;padding:6px 2px 14px;scroll-snap-type:x mandatory}
.dk-rev{min-width:82%;scroll-snap-align:start;background:#f1f3f9;border-radius:24px;padding:24px}
.dk-rev .stars{color:#f5a623;font-size:1.3rem;letter-spacing:3px}.dk-rev p{color:#3c4266;line-height:1.6}
.dk-ava{width:52px;height:52px;border-radius:50%;background:#d9d4ff;color:#5146d8;font-weight:800;display:grid;place-items:center;font-size:1.3rem}
.dk-form input,.dk-form textarea{width:100%;border:1.5px solid #dfe3f2;border-radius:14px;padding:14px;font:inherit;margin:8px 0;box-sizing:border-box}
.dk-starbtns button{background:none;border:0;font-size:2rem;color:#d8dbe9;cursor:pointer;padding:2px}.dk-starbtns button.on{color:#f5a623}
.dk-faq{background:#f1f3f9;border-radius:20px;margin:12px 0}.dk-faq>button{width:100%;background:none;border:0;padding:20px;font:inherit;font-size:1.1rem;text-align:left;cursor:pointer;display:flex;justify-content:space-between;color:#171238}
.dk-faq .body{display:none;padding:0 20px 20px;color:#4a4f6e;line-height:1.65}.dk-faq.open{background:#eceafd}.dk-faq.open .body{display:block}
.dk-sheetwrap{position:fixed;inset:0;background:rgba(9,10,30,.5);z-index:120;display:none}.dk-sheetwrap.open{display:block}
.dk-sheet{position:absolute;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;background:#fff;border-radius:26px 26px 0 0;padding:22px}
.dk-sheet h2{margin:0 0 14px}.dk-country{display:flex;gap:14px;align-items:center;width:100%;background:none;border:0;border-bottom:1px solid #eef0f7;padding:14px 2px;font:inherit;text-align:left;cursor:pointer}
.dk-country small{display:block;color:#7a7f9c}.dk-flag{font-size:1.55rem;width:44px;height:44px;flex:none;border-radius:50%;overflow:hidden;display:grid;place-items:center;background:#f1f3f9;border:1px solid #e6e8f2;line-height:1}
.dk-searchpage{position:fixed;inset:0;background:#fff;z-index:110;overflow:auto;display:none;padding:18px 16px 110px}
.dk-searchpage.open{display:block}.dk-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.dk-pcard{border:1px solid #e6e8f2;border-radius:18px;padding:14px;position:relative}
.dk-pcard img{width:100%;height:170px;object-fit:contain;background:#fafaff;border-radius:12px}
.dk-pcard h4{margin:10px 0 6px;font-size:.98rem;color:#171238}.dk-pcard .pr{font-size:1.25rem;font-weight:800}
.dk-storebadge{position:absolute;top:150px;left:22px;background:#fff;border:1px solid #eee;border-radius:50%;width:38px;height:38px;display:grid;place-items:center;font-weight:800;box-shadow:0 4px 12px rgba(0,0,0,.12)}
.dk-buy{display:block;text-align:center;background:#eceafd;color:#5146d8;font-weight:800;border-radius:12px;padding:13px;margin-top:10px;text-decoration:none}
.dk-sortbar{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #e6e8f2;display:flex;z-index:5}
.dk-sortbar button{flex:1;background:none;border:0;padding:18px;font:inherit;font-weight:800;cursor:pointer}
.dk-hair{background:linear-gradient(120deg,#fff7d6,#e9f7ee);border-radius:28px;padding:34px 18px 22px;position:relative;margin-top:26px}
.dk-tab{position:absolute;top:0;left:22px;background:#0a8a5f;color:#fff;font-weight:800;padding:9px 18px;border-radius:0 0 14px 14px}
`;document.head.appendChild(style);
const wrap=c=>`<div class="wrap">${c}</div>`;
const shield='<div class="dk-shield">d</div>';

// ---- Stats strip (honest) after hero ----
const hero=$('.hero');
if(hero){const d=document.createElement('div');d.innerHTML=wrap(`<div class="dk-stats">
 <div class="st">${shield}<b id="dkStatProducts">17</b><span>Products Tracked</span></div>
 <div class="st">${shield}<b>10+</b><span>Stores Compared</span></div>
 <div class="st">${shield}<b>100%</b><span>Free Forever</span></div></div>`);
 hero.after(d);
 fetch('/api/products').then(r=>r.json()).then(j=>{const n=(j.products||j).length;
  const el=$('#dkStatProducts');if(el&&n)el.textContent=n;}).catch(()=>{});}

// ---- Hair Care category block after gift cards ----
const gc=$('#giftcards');
if(gc){const d=document.createElement('section');d.innerHTML=wrap(`<div class="dk-hair">
 <span class="dk-tab">Best Prices</span>
 <h2 style="text-align:center;margin:16px 0 6px">Hair Care &amp; Grooming Categories</h2>
 <p style="text-align:center;color:#0a8a5f;font-weight:700">🛡 Top Brands - - - 🛡 Latest Trends - - - 🛡 Best Prices</p>
 <div class="dk-grid" id="dkHairGrid"></div>
 <p style="text-align:center;color:#7a7f9c;font-size:.85rem">Prices checked on 9 Dec 2026 · Confirm the final price on the store's page.</p></div>`);
 gc.after(d);
 const cats=[['Shampoos','🧴'],['Conditioners','🧴'],['Lipsticks','💄'],['Foundation','✨']];
 $('#dkHairGrid').innerHTML=cats.map(([n,e])=>`<div class="dk-pcard" style="background:#fff">
  <div style="font-size:74px;text-align:center;padding:26px 0;background:#fafaff;border-radius:12px">${e}</div>
  <h4>${n}</h4><a class="dk-buy" href="https://www.myntra.com/${n.toLowerCase()}" rel="nofollow sponsored noopener">View Deals</a></div>`).join('');}

// ---- Save Everytime + feature accordion + cards + reviews + FAQ before footer ----
const foot=$('footer');
if(foot){const d=document.createElement('div');d.innerHTML=`
<section class="dk-sec">${wrap(`
 <h2 style="text-align:center;font-size:2rem"><span class="dk-hl">Save Everytime</span><br>Everywhere You Shop</h2>
 <p style="text-align:center;color:#4a4f6e">Works across shopping, food, grocery, flight and hotel apps.</p>
 <h2 style="text-align:center;font-size:1.9rem;margin-top:36px"><span class="dk-hl">See the Real Story</span> Behind Any Deal</h2>
 <p style="text-align:center;color:#4a4f6e">Built-in tools that tell you what a price really means &amp; when to buy.</p>
 <div id="dkFeatAcc"></div>
 <div class="dk-card" style="background:#e3f0fd"><h3>Never miss a price drop, wherever you are</h3>
  <p>Price alerts on everything you are watching — so the best price never slips past you. Install daamkitna on your home screen, free.</p>
  <button class="dk-bigbtn download-btn" type="button">Download App</button>
  <p style="text-align:center">▦ Install via QR Code on the homepage footer</p></div>
 <div class="dk-card" style="background:#eceafd"><h3>Smart shopping insights on every product page</h3>
  <p>Price history graphs, price comparison across stores and store offers — right where you shop, before you buy.</p>
  <button class="dk-outlinebtn" type="button" onclick="document.querySelector('#compare').scrollIntoView({behavior:'smooth'})">Try Price Comparison</button>
  <p>🌐 Works in your browser — no extra app needed.</p></div>
`)}
</section>
<section class="dk-sec" id="reviews">${wrap(`
 <h2 style="text-align:center;font-size:2rem"><span class="dk-hl">Real Shoppers,</span> Real Savings</h2>
 <div class="dk-revrow" id="dkRevRow"><div class="dk-rev"><p><b>Be the first to review daamkitna!</b></p>
  <p>Used daamkitna to compare a price? Tell other shoppers how it went. Your review will appear here.</p></div></div>
 <h3>Write a review</h3>
 <form class="dk-form" id="dkRevForm">
  <input name="name" placeholder="Your name" maxlength="60" required>
  <div class="dk-starbtns" id="dkStars">${[1,2,3,4,5].map(i=>`<button type="button" data-s="${i}">★</button>`).join('')}</div>
  <textarea name="text" placeholder="How did daamkitna help you save?" maxlength="600" required></textarea>
  <button class="dk-bigbtn" type="submit">Post Review</button>
  <p id="dkRevMsg" style="color:#0a8a5f;font-weight:700"></p></form>
`)}
</section>
<section class="dk-sec" id="faq">${wrap(`
 <h2 style="text-align:center;font-size:2rem">Still Have Questions?</h2>
 <p style="text-align:center;color:#4a4f6e">Everything you need to know about shopping smarter with daamkitna. Still stuck? <a href="/contact" style="color:#5146d8;font-weight:800">Contact Us</a></p>
 <div id="dkFaq"></div>
`)}
</section>`;
 foot.before(d);

 const feats=[
  ['Price graph','See how a product\'s price moved over time, with the lowest checked price clearly marked. Tracking started on 9 Dec 2026 and grows with every check.','📈🪙📱'],
  ['Price drop predictions','Based on the price history we track, we show whether waiting could help. It is a guide from past prices — never a guarantee.','🎯📉🪙'],
  ['Deal scanner','We scan checked prices across stores and surface the lowest one first, so a fake discount does not fool you.','🔍🏷️🪙'],
  ['Price comparison','Compare the same product across stores in one view and buy at the lowest price.','⚖️🛍️🪙'],
  ['Product lens insights','Ratings, reviews and everything about a product in one place before you buy — real reviews stay on the store page.','🔎⭐🏆'],
  ['Price alerts','Set a target price and we will notify you when it drops — on web or email.','🔔📧🪙']];
 $('#dkFeatAcc').innerHTML=feats.map(([t,b,e],i)=>`<div class="dk-acc${i===3?' open':''}">
  <button type="button">${t}<span>⌄</span></button><div class="body">${b}<div class="dk-illus">${e}</div></div></div>`).join('');
 const faqs=[
  ['How to Check Price History?','Search for a product on daamkitna, or paste a store link in the search bar. Open the product to see its tracked price history, the lowest checked price, and set a price-drop alert.'],
  ['What is Price History?','Price history is a record of how a product\'s price changed over time. It shows whether today\'s price is genuinely low or just a sale trick. Our tracking started on 9 Dec 2026.'],
  ['What is a Price Tracker?','A price tracker watches prices across stores for you and shows the changes in a simple graph, so you can decide the right time to buy.'],
  ['What is a Price Drop Alert?','Set the price you want to pay. When a tracked store drops to or below your target, you get an alert — no refreshing, no guessing.'],
  ['Benefits of Price Tracking','You save money, stick to your budget, and avoid buying at an inflated price just because a sale banner looked big.']];
 $('#dkFaq').innerHTML=faqs.map(([t,b],i)=>`<div class="dk-faq${i===0?' open':''}">
  <button type="button">${t}<span>⌄</span></button><div class="body">${b}</div></div>`).join('');
 $$('.dk-acc>button,.dk-faq>button').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));

 // reviews load + submit
 let stars=5;const paint=()=>$$('#dkStars button').forEach(b=>b.classList.toggle('on',+b.dataset.s<=stars));
 $$('#dkStars button').forEach(b=>b.onclick=()=>{stars=+b.dataset.s;paint();});paint();
 const loadRev=()=>fetch('/api/reviews').then(r=>r.json()).then(j=>{
   if(j.reviews&&j.reviews.length)$('#dkRevRow').innerHTML=j.reviews.map(r=>`<div class="dk-rev">
    <div class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(5-r.stars)}</div><p>“${esc(r.text)}”</p>
    <div style="display:flex;gap:12px;align-items:center"><div class="dk-ava">${esc(r.name[0].toUpperCase())}</div>
    <div><b>${esc(r.name)}</b><br><small style="color:#7a7f9c">daamkitna shopper</small></div></div></div>`).join('');
 }).catch(()=>{});
 loadRev();
 $('#dkRevForm').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);
  const r=await fetch('/api/reviews',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({name:f.get('name'),text:f.get('text'),stars})});
  const j=await r.json().catch(()=>({}));
  $('#dkRevMsg').textContent=r.ok?'Thank you! Your review is live above.':(j.error||'Could not post — try again.');
  if(r.ok){e.target.reset();loadRev();}};
}

// ---- Footer link fixes ----
$$('footer a').forEach(a=>{const t=a.textContent.trim();
 const map={'Contact Us':'/contact','About':'/about','What We Do':'/what-we-do','How We Earn':'/how-we-earn',
  'Supported Stores':'/supported-stores','Advertise With Us':'/advertise','Pricing Intelligence':'/pricing-intelligence',
  'Referrals':'/refer-and-win','Goodies':'/goodies','Gift Cards':'/gift-cards'};
 if(map[t])a.href=map[t];});
const fb=$('.mf-bottom');if(fb)fb.innerHTML='<span>daamkitna by Sahil Khan © 2026</span><span><a href="/legal-terms" style="color:inherit">Legal Terms</a> · <a href="/privacy" style="color:inherit">Privacy &amp; Policies</a></span>';

// ---- Country / language sheets + drawer user ----
const sheet=document.createElement('div');sheet.className='dk-sheetwrap';
sheet.innerHTML='<div class="dk-sheet" id="dkSheetBox"></div>';document.body.appendChild(sheet);
sheet.onclick=e=>{if(e.target===sheet)sheet.classList.remove('open');};
const countries=[["🇮🇳", "India", "INR ₹"],["🇦🇪", "UAE", "AED د.إ"],["🇸🇦", "Saudi Arabia", "SAR ر.س"],["🇶🇦", "Qatar", "QAR ر.ق"],["🇰🇼", "Kuwait", "KWD د.ك"],["🇴🇲", "Oman", "OMR ر.ع."],["🇧🇭", "Bahrain", "BHD ب.د"],["🇺🇸", "United States", "USD $"],["🇬🇧", "United Kingdom", "GBP £"],["🇨🇦", "Canada", "CAD CA$"],["🇦🇺", "Australia", "AUD A$"],["🇸🇬", "Singapore", "SGD S$"],["🇲🇾", "Malaysia", "MYR RM"],["🇮🇩", "Indonesia", "IDR Rp"],["🇹🇭", "Thailand", "THB ฿"],["🇵🇭", "Philippines", "PHP ₱"],["🇻🇳", "Vietnam", "VND ₫"],["🇯🇵", "Japan", "JPY ¥"],["🇰🇷", "South Korea", "KRW ₩"],["🇨🇳", "China", "CNY ¥"],["🇭🇰", "Hong Kong", "HKD HK$"],["🇹🇼", "Taiwan", "TWD NT$"],["🇳🇿", "New Zealand", "NZD NZ$"],["🇿🇦", "South Africa", "ZAR R"],["🇳🇬", "Nigeria", "NGN ₦"],["🇰🇪", "Kenya", "KES KSh"],["🇪🇬", "Egypt", "EGP ج.م"],["🇹🇷", "Turkey", "TRY ₺"],["🇧🇷", "Brazil", "BRL R$"],["🇲🇽", "Mexico", "MXN MX$"],["🇦🇷", "Argentina", "ARS $"],["🇨🇱", "Chile", "CLP $"],["🇨🇴", "Colombia", "COP $"],["🇵🇪", "Peru", "PEN S/"],["🇫🇷", "France", "EUR €"],["🇩🇪", "Germany", "EUR €"],["🇮🇹", "Italy", "EUR €"],["🇪🇸", "Spain", "EUR €"],["🇳🇱", "Netherlands", "EUR €"],["🇨🇭", "Switzerland", "CHF"],["🇸🇪", "Sweden", "SEK kr"],["🇳🇴", "Norway", "NOK kr"],["🇩🇰", "Denmark", "DKK kr"],["🇵🇱", "Poland", "PLN zł"],["🇷🇺", "Russia", "RUB ₽"],["🇧🇩", "Bangladesh", "BDT ৳"],["🇵🇰", "Pakistan", "PKR Rs"],["🇳🇵", "Nepal", "NPR Rs"],["🇱🇰", "Sri Lanka", "LKR Rs"]];
try{const r=localStorage.getItem('dkRegion');const l0=$('#regionLabel');if(r&&l0)l0.textContent=r;}catch(e){}
function openCountry(){$('#dkSheetBox').innerHTML=`<h2>Country / region</h2>`+countries.map(([f,n,c])=>
 `<button class="dk-country" data-c="${n} (${c})"><span class="dk-flag">${f}</span><span>${n}<small>${c}</small></span></button>`).join('')
 +`<p style="color:#7a7f9c">Prices on daamkitna are shown in ₹ (INR) for Indian stores. Other regions are coming soon.</p>`;
 sheet.classList.add('open');
 $$('#dkSheetBox .dk-country').forEach(b=>b.onclick=()=>{const l=$('#regionLabel');if(l)l.textContent=b.dataset.c;try{localStorage.setItem('dkRegion',b.dataset.c)}catch(e){}sheet.classList.remove('open');});}
function openLang(){$('#dkSheetBox').innerHTML=`<h2>Language</h2>
 <button class="dk-country"><span class="dk-flag">🌐</span><span>English<small>Current language</small></span></button>
 <p style="color:#7a7f9c">More languages are coming soon.</p>`;sheet.classList.add('open');}
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a');if(!t)return;
 if(/Country \/ region/.test(t.textContent)&&t.closest('.drawer')){e.preventDefault();e.stopPropagation();openCountry();}
 if(/^\s*Language/.test(t.textContent)&&t.closest('.drawer')){e.preventDefault();e.stopPropagation();openLang();}
},true);
fetch('/api/me').then(r=>r.ok?r.json():null).then(j=>{
 const u=j&&(j.user||j);if(!u||!u.email)return;
 const w=$('.drawer .welcome, .drawer-welcome');const lb=$('#loginBtn');
 if(lb){lb.textContent='Logout';lb.onclick=async()=>{await fetch('/api/auth/logout',{method:'POST'});location.reload();};}
 const wel=$$('.drawer *').find(el=>el.children.length===0&&/Welcome!/.test(el.textContent));
 if(wel)wel.textContent=u.email;
}).catch(()=>{});

// ---- Search results page ----
const sp=document.createElement('div');sp.className='dk-searchpage';document.body.appendChild(sp);
let results=[],sortMode='low',storeFilter='All';
function renderSearch(q){
 let list=results.filter(p=>storeFilter==='All'||p.stores.some(s=>s[0]===storeFilter));
 list=list.slice().sort((a,b)=>sortMode==='low'?a.lowest-b.lowest:b.lowest-a.lowest);
 sp.innerHTML=`<button id="dkBack" style="background:#edf1f6;border:0;width:46px;height:46px;border-radius:50%;font-size:1.2rem;cursor:pointer">‹</button>
 <h2>Search Results for "${esc(q)}"</h2>
 ${list.length?`<div class="dk-grid">${list.map(p=>{const best=p.stores.slice().sort((a,b)=>a[1]-b[1])[0];
  return `<div class="dk-pcard"><img loading="lazy" src="${p.img}" alt="${esc(p.name)}">
   <span class="dk-storebadge" title="${esc(best[0])}">${esc(best[0][0])}</span>
   <h4>${esc(p.name)}</h4><div class="pr">₹${p.lowest.toLocaleString('en-IN')}</div>
   <small style="color:#7a7f9c">Lowest at ${esc(best[0])} · checked 9 Dec 2026</small>
   <a class="dk-buy" href="/go/${p.id}/${encodeURIComponent(best[0])}" rel="nofollow sponsored noopener">Buy Now</a></div>`;}).join('')}</div>`
 :`<p>No checked prices for "${esc(q)}" yet. Try: Tshirt, realme, boAt, air fryer.</p>`}
 <div style="background:#eceafd;border-radius:18px;padding:20px;margin-top:22px;text-align:center">
  <b>Did you find what you were looking for?</b><br>
  <button class="dk-outlinebtn" style="width:auto;display:inline-block;padding:10px 26px" onclick="this.textContent='Thanks for telling us!'">Yes</button>
  <button class="dk-outlinebtn" style="width:auto;display:inline-block;padding:10px 26px" onclick="this.textContent='We will add more products soon!'">No</button></div>
 <div class="dk-sortbar"><button id="dkSort">⇅ Sort: ${sortMode==='low'?'Price Low → High':'Price High → Low'}</button>
 <button id="dkFilter">⛃ Filter: ${storeFilter}</button></div>`;
 sp.classList.add('open');
 $('#dkBack').onclick=()=>sp.classList.remove('open');
 $('#dkSort').onclick=()=>{sortMode=sortMode==='low'?'high':'low';renderSearch(q);};
 $('#dkFilter').onclick=()=>{const stores=['All','Amazon','Flipkart','Myntra'];
  storeFilter=stores[(stores.indexOf(storeFilter)+1)%stores.length];renderSearch(q);};}
async function doSearch(q){if(!q)return;
 const r=await fetch('/api/products?q='+encodeURIComponent(q));const j=await r.json();
 results=j.products||j;renderSearch(q);}
['topSearch','drawerSearch'].forEach(id=>{const f=document.getElementById(id);
 if(f)f.addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();
  const inp=f.querySelector('input');doSearch(inp.value.trim());},true);});
})();
