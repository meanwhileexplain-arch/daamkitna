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
.dk-illus{margin-top:14px;border-radius:20px;overflow:hidden;background:#f3f1ff}.dk-illus svg{display:block;width:100%;height:auto}.dk-acc .body{display:block;max-height:0;overflow:hidden;padding:0 4px;transition:max-height .45s ease,padding .45s ease}.dk-acc.open .body{max-height:640px;padding:4px 4px 22px}.dk-acc .chev{display:inline-block;transition:transform .35s ease;font-size:1.3rem;line-height:1}.dk-acc.open .chev{transform:rotate(180deg)}.dk-faq .chev{display:inline-block;transition:transform .35s ease}.dk-faq.open .chev{transform:rotate(180deg)}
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
.dk-pcard img{width:100%;height:170px;object-fit:cover;background:#fafaff;border-radius:12px}
.dk-pcard h4{margin:10px 0 6px;font-size:.98rem;color:#171238}.dk-pcard .pr{font-size:1.25rem;font-weight:800}
.dk-storebadge{position:absolute;top:150px;left:22px;background:#fff;border:1px solid #eee;border-radius:50%;width:38px;height:38px;display:grid;place-items:center;font-weight:800;box-shadow:0 4px 12px rgba(0,0,0,.12)}
.dk-buy{display:block;text-align:center;background:#eceafd;color:#5146d8;font-weight:800;border-radius:12px;padding:13px;margin-top:10px;text-decoration:none}
.dk-sortbar{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #e6e8f2;display:flex;z-index:5}
.dk-sortbar button{flex:1;background:none;border:0;padding:16px 8px;font:inherit;font-size:.92rem;font-weight:800;cursor:pointer;white-space:nowrap}
#dkHairGrid .dk-catimg{width:100%;height:110px;object-fit:cover;display:block;border-radius:12px}
.dk-hair{background:linear-gradient(120deg,#fff7d6,#e9f7ee);border-radius:28px;padding:34px 18px 22px;position:relative;margin-top:26px}
.dk-tab{position:absolute;top:0;left:22px;background:#0a8a5f;color:#fff;font-weight:800;padding:9px 18px;border-radius:0 0 14px 14px}

.dk-searchpage{padding:0 0 110px;background:#f7f8fc}
.dk-sr-strip{background:#5146d8;color:#fff;text-align:center;padding:11px 14px;font-weight:600;font-size:.92rem}
.dk-sr-head{display:flex;align-items:center;gap:12px;padding:14px 16px 4px;background:#f7f8fc}
.dk-sr-back{background:#fff;border:1px solid #e6e8f2;width:46px;height:46px;border-radius:50%;font-size:1.35rem;cursor:pointer;flex:none;box-shadow:0 2px 8px rgba(20,16,80,.07)}
.dk-sr-dl{margin-left:auto;background:#5146d8;color:#fff;border:0;border-radius:12px;padding:13px 20px;font:inherit;font-weight:800;cursor:pointer}
.dk-sr-burger{background:#fff;border:1px solid #e6e8f2;width:48px;height:48px;border-radius:12px;font-size:1.3rem;cursor:pointer;flex:none}
.dk-sr-search{margin:12px 16px 4px;background:#fff;border:1.5px solid #dfe3f2;border-radius:999px;display:flex;align-items:center;gap:10px;padding:6px 8px 6px 20px}
.dk-sr-search input{flex:1;border:0;outline:0;font:inherit;font-weight:700;min-width:0;background:none;color:#171238}
.dk-sr-search .mic{color:#7a7f9c;display:grid;place-items:center;width:40px;height:40px}
.dk-sr-body{padding:8px 16px}
.dk-sr-body h2{font-size:1.45rem;margin:14px 0}
.dk-sr-card{background:#fff;border-radius:20px;padding:14px;position:relative;box-shadow:0 2px 10px rgba(20,16,80,.05)}
.dk-sr-photo{position:relative}
.dk-sr-photo>img{width:100%;height:190px;object-fit:contain;background:#fafaff;border-radius:16px;display:block}
.dk-sr-badge{position:absolute;left:10px;bottom:-16px;width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:#fff;border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,.18);overflow:hidden}.dk-sr-badge img{width:100%;height:100%;object-fit:contain}
.dk-sr-name{margin:24px 0 6px;font-size:1rem;color:#171238;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.7em}
.dk-sr-price{font-size:1.35rem;font-weight:900;color:#171238}
.dk-sr-buy{display:block;text-align:center;background:#eceafd;color:#5146d8;font-weight:800;border-radius:14px;padding:15px;margin-top:12px;text-decoration:none;font-size:1.02rem}
.dk-sr-note{color:#7a7f9c;font-size:.8rem;margin-top:5px}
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
 <p style="text-align:center;color:#0a8a5f;font-weight:700;font-size:13px">Top Brands &nbsp;- - -&nbsp; Latest Trends &nbsp;- - -&nbsp; Best Prices</p>
 <div class="dk-grid" id="dkHairGrid"></div>
 <p style="text-align:center;color:#7a7f9c;font-size:.85rem">Prices checked on 9 Dec 2026 · Confirm the final price on the store's page.</p></div>`);
 gc.after(d);
 const cats=[['Shampoos','/img/cat-shampoo.jpg','Real shampoo bottles on a wooden bath tray'],
  ['Conditioners','/img/cat-conditioner.jpg','Real moisturising conditioner bottles'],
  ['Lipsticks','/img/cat-lipstick.jpg','Real red lipstick in a gold tube'],
  ['Foundation','/img/cat-foundation.jpg','Real liquid foundation tube']];
 $('#dkHairGrid').innerHTML=cats.map(([n,img,alt])=>`<a class="dk-pcard" href="/search?q=${encodeURIComponent(n)}" style="background:#fff;text-decoration:none;display:block;box-sizing:border-box;padding:10px">
  <img class="dk-catimg" src="${img}" alt="${alt}" loading="lazy" width="600" height="450">
  <h4 style="font-size:14px;margin:10px 0 2px">${n}</h4><small style="color:#5146d8;font-weight:800">View Deals →</small></a>`).join('');}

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
  <button class="dk-outlinebtn" type="button" onclick="location.href='/search?q=Tshirt'">Try Price Comparison</button>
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


 // ---- Professional coded SVG scenes (one per feature, no emoji) ----
 const coin=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23e" stroke="#f0b429" stroke-width="3"/><text x="${x}" y="${y+r*.38}" font-size="${r*1.05}" font-weight="800" fill="#8a6100" text-anchor="middle" font-family="Arial">₹</text>`;
 const tag=(x,y,t,c)=>`<g><rect x="${x}" y="${y}" width="104" height="34" rx="17" fill="${c}"/><circle cx="${x+16}" cy="${y+17}" r="5" fill="#fff"/><text x="${x+60}" y="${y+23}" font-size="16" font-weight="800" fill="#fff" text-anchor="middle" font-family="Arial">${t}</text></g>`;
 const card=(x,y,w,h)=>`<rect x="${x+5}" y="${y+7}" width="${w}" height="${h}" rx="22" fill="#ddd8ff"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#fff"/>`;
 const bg=`<rect width="560" height="300" fill="#f3f1ff"/><circle cx="505" cy="38" r="62" fill="#e4e0ff"/><circle cx="42" cy="268" r="52" fill="#fff3c4"/><circle cx="70" cy="52" r="7" fill="#ffd23e"/><circle cx="492" cy="252" r="7" fill="#5146d8"/>`;
 const grid=(x,y)=>[0,1,2,3].map(i=>`<line x1="${x}" y1="${y+i*38}" x2="${x+330}" y2="${y+i*38}" stroke="#e9e7f7" stroke-width="2"/>`).join('');
 const scenes={
 graph:`<svg viewBox="0 0 560 300" role="img" aria-label="Price history graph">${bg}${card(92,42,376,216)}${grid(128,86)}
  <polyline points="132,96 196,150 252,118 316,196 380,158 448,214" fill="none" stroke="#5146d8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  ${[[132,96],[196,150],[252,118],[316,196],[380,158]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#fff" stroke="#5146d8" stroke-width="4"/>`).join('')}
  <circle cx="448" cy="214" r="13" fill="#ffd23e" stroke="#0a8a5f" stroke-width="5"/>
  ${tag(352,150,'₹11,999','#0a8a5f')}${tag(112,52,'₹12,999','#8b90b8')}
  <text x="448" y="248" font-size="15" font-weight="800" fill="#0a8a5f" text-anchor="middle" font-family="Arial">LOWEST</text>
  ${coin(66,206,24)}${coin(500,120,19)}</svg>`,
 predict:`<svg viewBox="0 0 560 300" role="img" aria-label="Price drop prediction">${bg}${card(92,42,376,216)}${grid(128,86)}
  <polyline points="132,100 200,140 262,116 322,168" fill="none" stroke="#5146d8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <polyline points="322,168 384,196 444,222" fill="none" stroke="#0a8a5f" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round"/>
  <circle cx="322" cy="168" r="8" fill="#fff" stroke="#5146d8" stroke-width="4"/>
  <circle cx="444" cy="222" r="24" fill="none" stroke="#0a8a5f" stroke-width="5"/><circle cx="444" cy="222" r="12" fill="none" stroke="#ffd23e" stroke-width="5"/><circle cx="444" cy="222" r="4" fill="#0a8a5f"/>
  ${tag(96,52,'TODAY','#5146d8')}${tag(356,128,'WAIT?','#f0b429')}${coin(64,120,20)}</svg>`,
 scanner:`<svg viewBox="0 0 560 300" role="img" aria-label="Deal scanner">${bg}
  ${[70,215,360].map((x,i)=>`${card(x,78,130,150)}<rect x="${x+24}" y="104" width="82" height="62" rx="12" fill="${['#e4e0ff','#fff3c4','#dcf8e8'][i]}"/>
   <rect x="${x+22}" y="182" width="86" height="12" rx="6" fill="#dfe3f2"/><rect x="${x+38}" y="204" width="54" height="14" rx="7" fill="#5146d8"/>`).join('')}
  <circle cx="280" cy="150" r="66" fill="#ffffff" fill-opacity=".35" stroke="#5146d8" stroke-width="10"/>
  <line x1="330" y1="200" x2="392" y2="262" stroke="#171238" stroke-width="20" stroke-linecap="round"/>
  <circle cx="424" cy="74" r="34" fill="#0a8a5f"/><text x="424" y="86" font-size="26" font-weight="900" fill="#fff" text-anchor="middle" font-family="Arial">%</text>
  ${tag(196,244,'BEST DEAL','#0a8a5f')}</svg>`,
 compare:`<svg viewBox="0 0 560 300" role="img" aria-label="Price comparison">${bg}
  ${card(58,66,196,172)}<rect x="58" y="66" width="196" height="46" rx="22" fill="#0a8a5f"/>
  <text x="156" y="96" font-size="19" font-weight="900" fill="#fff" text-anchor="middle" font-family="Arial">BEST DEAL</text>
  <text x="156" y="152" font-size="21" font-weight="800" fill="#171238" text-anchor="middle" font-family="Arial">Amazon</text>
  <text x="156" y="198" font-size="34" font-weight="900" fill="#0a8a5f" text-anchor="middle" font-family="Arial">₹11,999</text>
  ${card(306,66,196,172)}<text x="404" y="96" font-size="17" font-weight="800" fill="#8b90b8" text-anchor="middle" font-family="Arial">SAME PRODUCT</text>
  <text x="404" y="152" font-size="21" font-weight="800" fill="#171238" text-anchor="middle" font-family="Arial">Flipkart</text>
  <text x="404" y="198" font-size="34" font-weight="900" fill="#8b90b8" text-anchor="middle" font-family="Arial">₹12,999</text>
  <circle cx="280" cy="152" r="27" fill="#ffd23e" stroke="#fff" stroke-width="5"/>
  <text x="280" y="161" font-size="19" font-weight="900" fill="#171238" text-anchor="middle" font-family="Arial">VS</text>
  ${tag(228,248,'SAVE ₹1,000','#5146d8')}</svg>`,
 lens:`<svg viewBox="0 0 560 300" role="img" aria-label="Product lens">${bg}
  <rect x="216" y="26" width="128" height="248" rx="26" fill="#171238"/><rect x="228" y="44" width="104" height="196" rx="16" fill="#fff"/>
  <rect x="248" y="74" width="64" height="64" rx="14" fill="#e4e0ff"/>
  <path d="M262 122l12-26 12 18 8-10 12 18z" fill="#5146d8"/><circle cx="300" cy="88" r="7" fill="#ffd23e"/>
  ${[[238,54],[322,54],[238,230],[322,230]].map(p=>`<path d="M${p[0]} ${p[1]+(p[1]<100?16:-16)}v${p[1]<100?-16:16}h${p[0]<280?16:-16}" fill="none" stroke="#0a8a5f" stroke-width="6" stroke-linecap="round"/>`).join('')}
  <line x1="238" y1="150" x2="322" y2="150" stroke="#0a8a5f" stroke-width="4" stroke-dasharray="8 7"/>
  ${[0,1,2,3,4].map(i=>`<text x="${248+i*17}" y="196" font-size="19" fill="#f5a623" font-family="Arial">★</text>`).join('')}
  <rect x="252" y="208" width="56" height="14" rx="7" fill="#5146d8"/>
  ${tag(66,96,'REVIEWS','#5146d8')}${tag(392,176,'RATING','#f0b429')}${coin(452,84,22)}</svg>`,
 alerts:`<svg viewBox="0 0 560 300" role="img" aria-label="Price alerts">${bg}${card(236,58,266,184)}
  <text x="369" y="104" font-size="19" font-weight="800" fill="#171238" text-anchor="middle" font-family="Arial">Price dropped!</text>
  <text x="318" y="160" font-size="25" font-weight="800" fill="#8b90b8" text-anchor="middle" font-family="Arial" text-decoration="line-through">₹12,999</text>
  <path d="M366 140h34m0 0l-12-11m12 11l-12 11" stroke="#0a8a5f" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="369" y="212" font-size="38" font-weight="900" fill="#0a8a5f" text-anchor="middle" font-family="Arial">₹11,999</text>
  <path d="M150 84a46 46 0 0 1 92 0c0 34 12 46 22 58H128c10-12 22-24 22-58z" fill="#ffd23e" stroke="#f0b429" stroke-width="4"/>
  <circle cx="196" cy="164" r="14" fill="#5146d8"/><circle cx="238" cy="66" r="17" fill="#e5484d" stroke="#fff" stroke-width="5"/>
  <text x="238" y="73" font-size="17" font-weight="900" fill="#fff" text-anchor="middle" font-family="Arial">1</text>
  ${tag(96,206,'ALERT ON','#5146d8')}</svg>`};

 const feats=[
  ['Price graph','See how a product\'s price moved over time, with the lowest checked price clearly marked. Tracking started on 9 Dec 2026 and grows with every check.','graph'],
  ['Price drop predictions','Based on the price history we track, we show whether waiting could help. It is a guide from past prices — never a guarantee.','predict'],
  ['Deal scanner','We scan checked prices across stores and surface the lowest one first, so a fake discount does not fool you.','scanner'],
  ['Price comparison','Compare the same product across stores in one view and buy at the lowest price.','compare'],
  ['Product lens insights','Ratings, reviews and everything about a product in one place before you buy — real reviews stay on the store page.','lens'],
  ['Price alerts','Set a target price and we will notify you when it drops — on web or email.','alerts']];
 $('#dkFeatAcc').innerHTML=feats.map(([t,b,e],i)=>`<div class="dk-acc${i===3?' open':''}">
  <button type="button" aria-expanded="${i===3}">${t}<span class="chev">⌄</span></button><div class="body">${b}<div class="dk-illus">${scenes[e]||''}</div></div></div>`).join('');
 const faqs=[
  ['How to Check Price History?','Search for a product on daamkitna, or paste a store link in the search bar. Open the product to see its tracked price history, the lowest checked price, and set a price-drop alert.'],
  ['What is Price History?','Price history is a record of how a product\'s price changed over time. It shows whether today\'s price is genuinely low or just a sale trick. Our tracking started on 9 Dec 2026.'],
  ['What is a Price Tracker?','A price tracker watches prices across stores for you and shows the changes in a simple graph, so you can decide the right time to buy.'],
  ['What is a Price Drop Alert?','Set the price you want to pay. When a tracked store drops to or below your target, you get an alert — no refreshing, no guessing.'],
  ['Benefits of Price Tracking','You save money, stick to your budget, and avoid buying at an inflated price just because a sale banner looked big.']];
 $('#dkFaq').innerHTML=faqs.map(([t,b],i)=>`<div class="dk-faq${i===0?' open':''}">
  <button type="button">${t}<span class="chev">⌄</span></button><div class="body">${b}</div></div>`).join('');
 $$('.dk-acc>button').forEach(b=>b.onclick=()=>{const item=b.parentElement,was=item.classList.contains('open');
  $$('.dk-acc').forEach(x=>{x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false');});
  if(!was){item.classList.add('open');b.setAttribute('aria-expanded','true');}});
 $$('.dk-faq>button').forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));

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
function openCountry(){if(window.dkOpenCountry)return window.dkOpenCountry();$('#dkSheetBox').innerHTML=`<h2>Country / region</h2>`+countries.map(([f,n,c])=>
 `<button class="dk-country" data-c="${f} ${n} (${c})"><span class="dk-flag">${f}</span><span>${n}<small>${c}</small></span></button>`).join('')
 +`<p style="color:#7a7f9c">Prices on daamkitna are shown in ₹ (INR) for Indian stores. Other regions are coming soon.</p>`;
 sheet.classList.add('open');
 $$('#dkSheetBox .dk-country').forEach(b=>b.onclick=()=>{const l=$('#regionLabel');if(l)l.textContent=b.dataset.c;try{localStorage.setItem('dkRegion',b.dataset.c)}catch(e){}sheet.classList.remove('open');});}
function openLang(){if(window.dkOpenLang)return window.dkOpenLang();$('#dkSheetBox').innerHTML=`<h2>Language</h2>
 <button class="dk-country"><span class="dk-flag">🇮🇳</span><span>English<small>Current language</small></span></button>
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
let results=[],sortMode='low',storeFilter='All',brandFilter='All',minRating=0;
const storeLogoSlug={Amazon:'amazon',Flipkart:'flipkart',Myntra:'myntra',Ajio:'ajio',Meesho:'meesho',Snapdeal:'snapdeal',Nykaa:'nykaa',Croma:'croma','Reliance Digital':'reliancedigital','Tata CLiQ':'tatacliq',Zomato:'zomato',Swiggy:'swiggy',"Domino's":'dominos',Blinkit:'blinkit','Pizza Hut':'pizzahut',MakeMyTrip:'makemytrip',Goibibo:'goibibo'};
const storeLogoImg=(st,sz)=>storeLogoSlug[st]?`<img src="/img/logos/${storeLogoSlug[st]}.png" alt="${esc(st)} logo" width="${sz}" height="${sz}" loading="lazy" onerror="this.outerHTML='<b>${esc(st[0])}</b>'">`:`<b>${esc(st[0])}</b>`;
const BRANDS=['realme','boAt','Noise','Samsung','Redmi','Xiaomi','Puma','Roadster','Philips','Pigeon','HRX','Mast & Harbour','adidas','Van Heusen','Pepe Jeans','Lee Cooper','Bewakoof','The Indian Garage Co','Poco','POCO','Vivo','vivo','Apple','OnePlus','Jack & Jones','Flying Machine','REND','STUDIO NEXX','SAND DUNES','Paradise','iQOO','Motorola','Nothing','Dyson','Sony','Nike'];
const brandOf=p=>{const n=p.name||'';const b=BRANDS.find(x=>n.toLowerCase().startsWith(x.toLowerCase()));return b||(n.split(' ')[0]||'Other');};
const ratingCount=p=>{if(!p.rating)return 0;const c=String(p.rating.count).replace(/,/g,'');const m=c.match(/([\d.]+)\s*([KkMm])?/);if(!m)return 0;return parseFloat(m[1])*({k:1e3,m:1e6}[(m[2]||'').toLowerCase()]||1);};
const SORTS={low:'Price Low → High',high:'Price High → Low',popular:'Popularity (checked ratings)',rating:'Rating: High → Low',off:'Biggest % off MRP'};
function sortedList(){
 let list=results.filter(p=>(storeFilter==='All'||p.stores.some(x=>(x.store||x[0])===storeFilter))
  &&(brandFilter==='All'||brandOf(p)===brandFilter)
  &&(!minRating||(p.rating&&p.rating.stars>=minRating)));
 const by={low:(a,b)=>a.lowest-b.lowest,high:(a,b)=>b.lowest-a.lowest,
  popular:(a,b)=>ratingCount(b)-ratingCount(a)||a.lowest-b.lowest,
  rating:(a,b)=>((b.rating?b.rating.stars:0)-(a.rating?a.rating.stars:0))||a.lowest-b.lowest,
  off:(a,b)=>((b.off_pct||0)-(a.off_pct||0))||a.lowest-b.lowest};
 return list.slice().sort(by[sortMode]||by.low);}
function openSortSheet(q){
 $('#dkSheetBox').innerHTML=`<h2>Sort by</h2>`+Object.entries(SORTS).map(([v,t])=>
  `<button class="dk-country" data-sort="${v}"><span>${sortMode===v?'●':'○'} ${t}</span></button>`).join('')
  +`<p style="color:#7a7f9c;font-size:.85rem">Popularity uses only checked rating counts shown on cards — products without a checked rating come last. We never invent ratings.</p>`;
 sheet.classList.add('open');
 $$('#dkSheetBox [data-sort]').forEach(b=>b.onclick=()=>{sortMode=b.dataset.sort;sheet.classList.remove('open');renderSearch(q);});}
function openFilterSheet(q){
 const stores=['All',...new Set(results.flatMap(p=>p.stores.map(x=>x.store||x[0])))];
 const brands=['All',...new Set(results.map(brandOf))].sort((a,b)=>a==='All'?-1:b==='All'?1:a.localeCompare(b));
 const chip=(attr,v,on)=>`<button type="button" data-${attr}="${esc(v)}" style="border:1.5px solid ${on?'#5146d8':'#dfe3f2'};background:${on?'#5146d8':'#fff'};color:${on?'#fff':'#171238'};border-radius:999px;padding:9px 16px;font:inherit;font-weight:700;cursor:pointer;margin:4px">${esc(v)}</button>`;
 $('#dkSheetBox').innerHTML=`<h2>Filters</h2>
  <h3>Platform</h3><div>${stores.map(v=>chip('fstore',v,storeFilter===v)).join('')}</div>
  <h3>Brand</h3><div>${brands.map(v=>chip('fbrand',v,brandFilter===v)).join('')}</div>
  <h3>Rating (checked only)</h3><div>${[[0,'Any rating'],[3.5,'3.5★ & above'],[4,'4★ & above'],[4.3,'4.3★ & above']].map(([v,t])=>chip('frating',String(v),minRating===v).replace('>'+v+'<','>'+t+'<')).join('')}</div>
  <p style="color:#7a7f9c;font-size:.85rem">Rating filter hides products whose rating we have not checked yet.</p>
  <button class="dk-bigbtn" id="dkFilterApply" type="button">Show results</button>
  <button class="dk-outlinebtn" id="dkFilterClear" type="button">Clear all filters</button>`;
 sheet.classList.add('open');
 const wire=(attr,set)=>$$('#dkSheetBox [data-'+attr+']').forEach(b=>b.onclick=()=>{set(b.dataset[attr]);openFilterSheet(q);});
 wire('fstore',v=>storeFilter=v);wire('fbrand',v=>brandFilter=v);wire('frating',v=>minRating=parseFloat(v));
 $('#dkFilterApply').onclick=()=>{sheet.classList.remove('open');renderSearch(q);};
 $('#dkFilterClear').onclick=()=>{storeFilter='All';brandFilter='All';minRating=0;sheet.classList.remove('open');renderSearch(q);};}
function renderSearch(q){
 const list=sortedList();
 const activeFilters=(storeFilter!=='All')+(brandFilter!=='All')+(minRating>0);
 let fb='';try{fb=localStorage.getItem('dkFound:'+q.toLowerCase())||'';}catch(e){}
 sp.innerHTML=`<div class="dk-sr-strip">Find best price by adding <b>"daamkitna.com/"</b> before any product link</div>
 <div class="dk-sr-head">
  <button class="dk-sr-back" id="dkBack" aria-label="Back">‹</button>
  <button class="dk-sr-dl" id="dkSrDl" type="button">Download App</button>
  <button class="dk-sr-burger" id="dkSrMenu" aria-label="Open menu">☰</button>
 </div>
 <form class="dk-sr-search" id="dkSrForm">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7a7f9c" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
  <input id="dkSrInput" value="${esc(q)}" aria-label="Search products">
  <button type="button" class="mic" id="dkSrMic" aria-label="Voice search" style="background:none;border:0;cursor:pointer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg></button>
 </form>
 <div class="dk-sr-body">
 <h2>Search Results for "${esc(q)}"</h2><p style="color:#5b5f7d;margin:4px 0 14px">${list.length} of ${results.length} products · ${SORTS[sortMode]}${activeFilters?` · ${activeFilters} filter${activeFilters>1?'s':''} on`:''} · tap a card for all-platform prices &amp; price graph</p>
 ${list.length?`<div class="dk-grid">${list.map(p=>{const best=p.stores.slice().sort((a,b)=>(a.price??a[1])-(b.price??b[1]))[0];const bestStore=best.store||best[0];
  return `<div class="dk-sr-card" onclick="location.href='/product/${p.id}'" style="cursor:pointer"><div class="dk-sr-photo"><img loading="lazy" src="${p.img}" alt="${esc(p.name)}">
   <span class="dk-sr-badge" title="${esc(bestStore)}">${storeLogoImg(bestStore,42)}</span></div>
   <h4 class="dk-sr-name">${esc(p.name)}</h4>
   ${p.rating?`<div style="color:#f59e0b;font-weight:800;font-size:.85rem">★ ${p.rating.stars} <span style="color:#7a7f9c;font-weight:700">(${esc(p.rating.count)} · ${esc(p.rating.source)})</span></div>`:''}
   <div class="dk-sr-price">₹${p.lowest.toLocaleString('en-IN')}</div>
   <div class="dk-sr-note">Lowest at ${esc(bestStore)} · checked ${p.checked_on||'2026-12-09'}${p.note?' · '+esc(p.note):''}</div>
   <a class="dk-sr-buy" href="/go/${p.id}/${encodeURIComponent(bestStore)}" rel="nofollow sponsored noopener">Buy Now</a></div>`;}).join('')}</div>`
 :results.length?`<p>No product matches these filters. <button type="button" id="dkClearFilters" style="background:none;border:0;color:#5146d8;font:inherit;font-weight:800;cursor:pointer;padding:0">Clear filters</button> to see all ${results.length} results.</p>`
 :`<p>No checked prices for "${esc(q)}" yet. Try: Jens, Biriyani, Phone, T shirt, realme, boAt.</p>`}
 <div style="background:#eceafd;border-radius:18px;padding:20px;margin-top:22px;text-align:center" id="dkFoundBox">
  <b>Did you find what you were looking for?</b><br>
  ${fb?`<p style="margin:10px 0 0;color:#4a4f6e">${fb==='yes'?'Thanks for telling us!':'Sorry about that — we add products after price checks. <a href="/contact" style="color:#5146d8;font-weight:800">Tell us what you wanted</a> and we will try to track it.'}</p>`
  :`<button class="dk-outlinebtn" data-found="yes" style="width:auto;display:inline-block;padding:10px 26px">Yes</button>
  <button class="dk-outlinebtn" data-found="no" style="width:auto;display:inline-block;padding:10px 26px">No</button>`}</div>
 </div>
 <div class="dk-sortbar">
  <button id="dkSort">⇅ Sort: ${SORTS[sortMode]}</button>
  <button id="dkFilter">⛃ Filter${activeFilters?' ('+activeFilters+')':''}</button></div>`;
 sp.classList.add('open');sp.scrollTop=0;
 $('#dkBack').onclick=()=>{if(location.pathname==='/search')history.back();else sp.classList.remove('open');};
 $('#dkSrMic').onclick=()=>window.dkVoice&&window.dkVoice('dkSrInput');
 $('#dkSrDl').onclick=()=>{const b=document.querySelector('.hero .download-btn, .download-btn');if(b)b.click();};
 $('#dkSrMenu').onclick=()=>{sp.classList.remove('open');const m=document.getElementById('menuBtn');if(m)m.click();};
 $('#dkSrForm').onsubmit=e=>{e.preventDefault();doSearch($('#dkSrInput').value.trim());};
 $('#dkSort').onclick=()=>openSortSheet(q);
 $('#dkFilter').onclick=()=>openFilterSheet(q);
 const cf=$('#dkClearFilters');if(cf)cf.onclick=()=>{storeFilter='All';brandFilter='All';minRating=0;renderSearch(q);};
 $$('#dkFoundBox [data-found]').forEach(b=>b.onclick=()=>{
  try{localStorage.setItem('dkFound:'+q.toLowerCase(),b.dataset.found);}catch(e){}
  renderSearch(q);});}
async function doSearch(q){if(!q)return;
 if(location.pathname!=='/search'||new URLSearchParams(location.search).get('q')!==q)
  history.pushState({},'', '/search?q='+encodeURIComponent(q));
 const r=await fetch('/api/products?q='+encodeURIComponent(q));const j=await r.json();
 results=j.products||j;storeFilter='All';brandFilter='All';minRating=0;renderSearch(q);}
['topSearch','drawerSearch'].forEach(id=>{const f=document.getElementById(id);
 if(f)f.addEventListener('submit',e=>{e.preventDefault();e.stopPropagation();
  const inp=f.querySelector('input');const q=inp.value.trim();
  if(q)location.href='/search?q='+encodeURIComponent(q);},true);});
if(location.pathname==='/search'){const sp0=document.getElementById('splash');if(sp0)sp0.style.display='none';const q=new URLSearchParams(location.search).get('q')||'';
 if(q)doSearch(q);else{results=[];renderSearch('');}}
window.addEventListener('popstate',()=>{if(location.pathname!=='/search')sp.classList.remove('open');});

// ---- Voice search bottom sheet (BuyHatke-style) ----
const vs=document.createElement('div');vs.className='dk-sheetwrap';vs.id='dkVoiceWrap';
vs.innerHTML=`<div class="dk-sheet" style="text-align:center;padding:30px 22px 36px">
 <button id="dkVoiceX" aria-label="Close voice search" style="position:absolute;right:16px;top:14px;background:#f3f3f6;border:0;border-radius:50%;width:36px;height:36px;cursor:pointer">✕</button>
 <div id="dkVoicePulse" style="width:92px;height:92px;margin:8px auto 16px;border-radius:50%;background:#5146d8;color:#fff;display:grid;place-items:center;box-shadow:0 0 0 0 rgba(81,70,216,.45)">
  <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg></div>
 <h2 id="dkVoiceTitle" style="margin:0 0 6px">Listening… Speak now</h2>
 <p id="dkVoiceMsg" style="color:#5b5f7d;margin:0 0 18px">Say a product name, like “Tshirt”</p>
 <div>${['Tshirt','iPhone','Paneer burger'].map(c=>`<button type="button" class="dk-voice-chip" data-q="${c}" style="border:1.5px solid #dfe3f2;background:#fff;border-radius:999px;padding:10px 18px;font:inherit;font-weight:700;cursor:pointer;margin:4px">${c}</button>`).join('')}</div>
</div>`;
document.body.appendChild(vs);
const pulseStyle=document.createElement('style');
pulseStyle.textContent='@keyframes dkPulse{0%{box-shadow:0 0 0 0 rgba(81,70,216,.45)}70%{box-shadow:0 0 0 26px rgba(81,70,216,0)}100%{box-shadow:0 0 0 0 rgba(81,70,216,0)}}#dkVoicePulse.listening{animation:dkPulse 1.4s ease-out infinite}';
document.head.appendChild(pulseStyle);
let voiceRec=null,voiceTarget='topInput';
function voiceClose(){vs.classList.remove('open');try{voiceRec&&voiceRec.stop();}catch(e){}
 const p=$('#dkVoicePulse');if(p)p.classList.remove('listening');}
vs.onclick=e=>{if(e.target===vs)voiceClose();};
$('#dkVoiceX').onclick=voiceClose;
$$('.dk-voice-chip').forEach(b=>b.onclick=()=>{voiceClose();location.href='/search?q='+encodeURIComponent(b.dataset.q);});
window.dkVoice=function(targetId){
 voiceTarget=targetId||'topInput';
 vs.classList.add('open');
 const title=$('#dkVoiceTitle'),msg=$('#dkVoiceMsg'),pulse=$('#dkVoicePulse');
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){title.textContent='Voice search not available';
  msg.textContent='This browser does not support voice search. Type your product name instead, or tap an example below.';
  pulse.classList.remove('listening');return;}
 title.textContent='Listening… Speak now';
 msg.textContent='Say a product name, like “Tshirt”';
 pulse.classList.add('listening');
 const start=lang=>{try{
   voiceRec=new SR();voiceRec.lang=lang;voiceRec.interimResults=true;
   voiceRec.onresult=ev=>{const t=[...ev.results].map(r=>r[0].transcript).join(' ').trim();
     if(t)msg.textContent='“'+t+'”';
     if(ev.results[ev.results.length-1].isFinal&&t){
       const inp=document.getElementById(voiceTarget);if(inp)inp.value=t;
       voiceClose();location.href='/search?q='+encodeURIComponent(t);}};
   voiceRec.onerror=ev=>{
     if(lang==='en-IN'&&ev.error!=='not-allowed'&&ev.error!=='service-not-allowed'){start('hi-IN');return;}
     pulse.classList.remove('listening');
     title.textContent=ev.error==='not-allowed'?'Microphone permission denied':'Could not hear that';
     msg.textContent=ev.error==='not-allowed'
       ?'Allow microphone access in your browser settings, or type your product name instead.'
       :'Please try again, type your product name, or tap an example below.';};
   voiceRec.onend=()=>pulse.classList.remove('listening');
   voiceRec.start();
 }catch(e){pulse.classList.remove('listening');
   title.textContent='Voice search not available';
   msg.textContent='Type your product name instead, or tap an example below.';}};
 start('en-IN');
};

// ---- Download App delegation (covers dynamically added buttons) ----
document.addEventListener('click',e=>{
 const b=e.target.closest('.download-btn');if(!b)return;
 if(b.closest('.hero,nav,.drawer'))return; // inline handler already wired
 e.preventDefault();
 const heroBtn=document.querySelector('.hero .download-btn,nav .download-btn');
 if(heroBtn)heroBtn.click();
});
})();
