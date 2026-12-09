// daamkitna backend wiring — homepage look stays exactly the old static site.
// Adds: OTP login sheet, product detail, dashboard, Refer & Win Coins, support.
(function(){
const css=document.createElement('style');css.textContent=`
.dk-wrap{position:fixed;inset:0;background:#0009;display:none;z-index:9999;align-items:flex-end;justify-content:center}
.dk-wrap.open{display:flex}
.dk-sheet{background:#fff;width:min(520px,100vw);max-height:92vh;overflow:auto;border-radius:26px 26px 0 0;padding:26px 22px 34px;position:relative;text-align:center;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#171238}
.dk-x{position:absolute;top:14px;right:14px;background:#f3f3f6;border:0;border-radius:50%;width:36px;height:36px;font-size:16px;cursor:pointer}
.dk-avatar{width:74px;height:74px;border-radius:50%;background:#efeaff;display:grid;place-items:center;margin:0 auto 14px;font-size:34px}
.dk-btn{background:#5146d8;color:#fff;border:0;padding:15px 18px;border-radius:999px;font-weight:700;font-size:16px;cursor:pointer;width:100%}
.dk-ghost{background:#fff;color:#5146d8;border:2px solid #5146d8}
.dk-gbtn{width:100%;background:#fff;border:1.5px solid #ddd;border-radius:999px;padding:14px;font-size:16px;font-weight:700;cursor:pointer}
.dk-in{width:100%;padding:14px;border:1px solid #ccc;border-radius:999px;margin:8px 0;font-size:16px;text-align:center;box-sizing:border-box}
.dk-note{color:#666;font-size:14px;margin:10px 0}
.dk-store{display:flex;align-items:center;gap:10px;border:1px solid #eee;border-radius:14px;padding:12px;margin:10px 0;text-align:left}
.dk-best{background:#e7f7ef;border-color:#0a8a5f}
.dk-stat{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}
.dk-stat div{background:#f7f6ff;border-radius:14px;padding:16px}.dk-stat b{font-size:26px;display:block}
.dk-steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin:16px 0}
.dk-step{background:#f7f6ff;border-radius:16px;padding:16px}
.dk-num{display:grid;place-items:center;width:40px;height:40px;margin:0 auto 8px;border-radius:50%;background:#5146d8;color:#fff;font-weight:800}
.dk-coin{width:80px;height:80px;margin:0 auto 10px;border-radius:50%;background:#ffd23e;border:6px solid #f0b429;display:grid;place-items:center;font-size:36px;font-weight:900;color:#7a5200}
.dk-toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:#171238;color:#fff;padding:12px 18px;border-radius:12px;display:none;z-index:10000;font-family:system-ui;max-width:92vw;text-align:center}`;
document.head.appendChild(css);
const wrap=document.createElement('div');wrap.className='dk-wrap';wrap.id='dkWrap';
wrap.innerHTML='<div class="dk-sheet" id="dkSheet"></div>';document.body.appendChild(wrap);
const toastEl=document.createElement('div');toastEl.className='dk-toast';document.body.appendChild(toastEl);
const $=id=>document.getElementById(id);
const money=n=>'₹'+Number(n).toLocaleString('en-IN');
function toast(m){toastEl.textContent=m;toastEl.style.display='block';setTimeout(()=>toastEl.style.display='none',3500);}
function open(html){$('dkSheet').innerHTML='<button class="dk-x" onclick="dkClose()">✕</button>'+html;wrap.classList.add('open');}
window.dkClose=()=>wrap.classList.remove('open');
wrap.addEventListener('click',e=>{if(e.target===wrap)dkClose();});
async function api(u,o={}){const r=await fetch(u,{headers:{'Content-Type':'application/json'},...o});
 const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Something went wrong');return d;}

const G_LOGO='<svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';
let dkAuthCfg=null;
async function dkCfg(){if(dkAuthCfg)return dkAuthCfg;
 try{dkAuthCfg=await (await fetch('/api/auth/config')).json();}catch(e){dkAuthCfg={google:false};}
 return dkAuthCfg;}
window.dkLogin=async function(){const cfg=await dkCfg();
 open(`<div class="dk-avatar">👤</div><h2>Login to Continue</h2>
<p class="dk-note">Choose your Google account — one tap, no password, no OTP, no form. Sync rewards, price alerts, Onelist and history across devices.</p>
<button class="dk-gbtn" id="dkGoogleBtn" style="display:flex;align-items:center;justify-content:center;gap:12px;padding:16px;font-size:17px">${G_LOGO} Continue with Google</button>
<div id="dkGoogleNote">${cfg.google?'':'<p class="dk-note" style="background:#fff8e1;border:1px solid #ffe3ae;border-radius:12px;padding:10px 12px">Google login is being set up — it will switch on as soon as the Google client is connected. Till then, login with email OTP below (free, 1 minute).</p>'}</div>
<div style="display:flex;align-items:center;gap:12px;margin:18px 0 6px"><span style="flex:1;height:1px;background:#e3e3ee"></span><span class="dk-note" style="margin:0">or continue via OTP Verification</span><span style="flex:1;height:1px;background:#e3e3ee"></span></div>
<input class="dk-in" id="dkEmail" type="email" placeholder="Enter Email">
<button class="dk-btn" onclick="dkOtp()">Send OTP</button>
<div id="dkOtpBox" style="display:none"><input class="dk-in" id="dkCode" inputmode="numeric" placeholder="6-digit code">
<button class="dk-btn" onclick="dkVerify()">Verify &amp; Login</button></div>
<p class="dk-note">Free forever · No subscription · We never ask for your OTP, password or card.</p>`);
 const gb=$('dkGoogleBtn');if(gb)gb.onclick=dkGoogle;
 if(cfg.google&&cfg.client_id)dkInitGis(cfg.client_id);};
function dkInitGis(clientId){
 const start=()=>{try{
  google.accounts.id.initialize({client_id:clientId,callback:dkGoogleCredential,auto_select:false});
  google.accounts.id.prompt(); // One Tap account chooser
 }catch(e){}};
 if(window.google&&google.accounts&&google.accounts.id)return start();
 const sc=document.createElement('script');sc.src='https://accounts.google.com/gsi/client';
 sc.async=true;sc.onload=start;document.head.appendChild(sc);}
window.dkGoogleCredential=async(resp)=>{try{
  const ref=new URLSearchParams(location.search).get('ref');
  await api('/api/auth/google/onetap',{method:'POST',
   body:JSON.stringify({credential:resp.credential,ref})});
  toast('Welcome to daamkitna!');dkDashboard();
 }catch(e){toast(e.message||'Google login failed — use email OTP');}};
window.dkGoogle=async()=>{const cfg=await dkCfg();
 if(!cfg.google){const n=$('dkGoogleNote');
  if(n)n.innerHTML='<p class="dk-note" style="background:#fff8e1;border:1px solid #ffe3ae;border-radius:12px;padding:10px 12px">Google login setup is pending from our side — no fake login. Use email OTP below, it takes 1 minute.</p>';
  toast('Google login is being set up — use email OTP for now');return;}
 if(window.google&&google.accounts&&google.accounts.id){
  try{google.accounts.id.prompt();return;}catch(e){}}
 location.href='/api/auth/google';};
window.dkOtp=async()=>{try{const d=await api('/api/auth/request-otp',{method:'POST',
 body:JSON.stringify({email:$('dkEmail').value})});$('dkOtpBox').style.display='block';toast(d.message);}
 catch(e){toast(e.message);}};
window.dkVerify=async()=>{try{const ref=new URLSearchParams(location.search).get('ref');
 await api('/api/auth/verify-otp',{method:'POST',body:JSON.stringify(
 {email:$('dkEmail').value,code:$('dkCode').value,ref})});
 toast('Welcome to daamkitna!');dkDashboard();}catch(e){toast(e.message);}};

window.dkRefer=async()=>{let body='';
 const hero=`<div class="dk-coin">d</div><h2>Refer &amp; Win daamkitna Coins</h2>
 <p class="dk-note">Invite your friends. When they join and shop smart, you both earn Coins.</p>
 <div class="dk-steps">
 <div class="dk-step"><span class="dk-num">1</span><b>Share your link</b><p class="dk-note">Send it on WhatsApp or copy it anywhere.</p></div>
 <div class="dk-step"><span class="dk-num">2</span><b>Friend joins with OTP</b><p class="dk-note">Free signup. You get <b>100 Coins</b>.</p></div>
 <div class="dk-step"><span class="dk-num">3</span><b>Both earn more</b><p class="dk-note">Bonus Coins on your friend's first purchase confirmed by store commission.</p></div></div>`;
 try{const r=await api('/api/refer');const link=location.origin+r.join_path;
  const msg=encodeURIComponent('Join daamkitna free — compare prices and buy at the lowest: '+link);
  body=`<div class="dk-stat"><div><b>${r.friends_joined}</b>Friends joined</div>
  <div><b>${r.coins_confirmed}</b>Coins confirmed</div>
  <div><b>${r.pending_friends}</b>Pending first purchase</div>
  <div><b>${r.coins_pending}</b>Coins pending</div></div>
  <p><b>Your invite code: ${r.code}</b></p><input class="dk-in" readonly value="${link}">
  <button class="dk-btn" onclick="navigator.clipboard.writeText('${link}');dkToast('Invite link copied')">Copy Link</button>
  <p style="margin-top:10px"><a class="dk-btn" style="display:block;background:#25d366;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/?text=${msg}">Share on WhatsApp</a></p>
  ${r.rules.map(x=>'<p class="dk-note">• '+x+'</p>').join('')}
  <p class="dk-note">Example only: 10 friends join = 1,000 Coins. Example, not a guaranteed earning.</p>`;
 }catch(e){body=`<button class="dk-btn" onclick="dkLogin()">Login to get your invite link</button>
  <p class="dk-note">100 Coins when your friend joins. Bonus Coins on their first confirmed purchase. Coins redeem for gift vouchers once the programme launches and earnings allow — no cash value today.</p>`;}
 open(hero+body);};
window.dkToast=toast;

window.dkDashboard=async()=>{let me;try{me=await api('/api/me');}catch(e){dkLogin();return;}
 const link=location.origin+'/join/'+me.ref_code;
 open(`<h2>My Dashboard</h2><p class="dk-note">${me.email}</p>
 <div class="dk-stat"><div><b>${me.referred_count}</b>Friends joined</div>
 <div><b>${me.coins_confirmed}</b>daamkitna Coins</div>
 <div><b>${me.wishlist.length}</b>Onelist ♥</div><div><b>${me.alerts.length}</b>Price Alerts 🔔</div></div>
 <button class="dk-btn" onclick="dkRefer()">Refer &amp; Win</button>
 <p style="margin-top:10px"><a class="dk-btn dk-ghost" style="display:block;text-decoration:none;text-align:center" href="/set-price-alert#my-alerts">🔔 My Price Alerts</a></p>
 <p style="margin-top:10px"><button class="dk-btn dk-ghost" onclick="dkSupport()">Support</button></p>
 ${me.is_admin?'<p style="margin-top:10px"><button class="dk-btn dk-ghost" onclick="dkAdmin()">Owner Dashboard</button></p>':''}
 <p style="margin-top:10px"><button class="dk-btn dk-ghost" onclick="dkLogout()">Logout</button></p>`);};
window.dkLogout=async()=>{await api('/api/auth/logout',{method:'POST',body:'{}'});dkClose();toast('Logged out');};
window.dkAdmin=async()=>{try{const d=await api('/api/admin/stats');
 open(`<h2>Owner Dashboard</h2><div class="dk-stat">
 <div><b>${d.total_users}</b>Total users</div><div><b>${d.referred_users}</b>Referred users</div>
 <div><b>${d.signups_this_month}</b>Signups this month</div>
 <div><b>${d.signups_last_month}</b>Signups last month</div></div>
 <p class="dk-note">${d.commission_note}</p>
 ${d.google_setup?`<div style="text-align:left;background:#f7f6ff;border-radius:14px;padding:14px;margin-top:12px">
 <b>Google login: ${d.google_setup.configured?'ON ✅':'setup pending'}</b>
 ${d.google_setup.configured?'':'<ol style="margin:8px 0 0;padding-left:20px;line-height:1.7"><li>Google Cloud Console → APIs &amp; Services → Credentials → Create OAuth client ID → <b>Web application</b></li><li>Authorized JavaScript origin: <b>'+location.origin+'</b></li><li>Authorized redirect URI: <b>'+d.google_setup.redirect_uri+'</b></li><li>Render → daamkitna-app → Environment: set <b>GOOGLE_CLIENT_ID</b> and <b>GOOGLE_CLIENT_SECRET</b></li><li>Redeploy — Continue with Google switches on by itself (One Tap account chooser).</li></ol>'}
 </div>`:''}`);}catch(e){toast(e.message);}};
window.dkSupport=()=>{open(`<h2>Support</h2><p class="dk-note">Ask anything — we reply by email.</p>
<input class="dk-in" id="dkSupEmail" type="email" placeholder="Your email">
<textarea class="dk-in" id="dkSupMsg" rows="4" placeholder="Your message" style="border-radius:16px"></textarea>
<button class="dk-btn" onclick="dkSendSupport()">Send message</button>`);};
window.dkSendSupport=async()=>{try{const d=await api('/api/support',{method:'POST',
 body:JSON.stringify({email:$('dkSupEmail').value,message:$('dkSupMsg').value})});
 toast(d.message);dkClose();}catch(e){toast(e.message);}};

let catalogue=[];
fetch('/api/products').then(r=>r.json()).then(d=>catalogue=d.products).catch(()=>{});
window.dkProduct=async(id)=>{const p=await api('/api/products/'+id);
 const rows=p.all_stores||p.stores, priced=rows.filter(r=>r.price);
 const lo=Math.min(...priced.map(r=>r.price)), hi=Math.max(...priced.map(r=>r.price));
 const logoSlug={Amazon:'amazon',Flipkart:'flipkart',Myntra:'myntra',Ajio:'ajio',Meesho:'meesho',Snapdeal:'snapdeal',Nykaa:'nykaa',Croma:'croma','Reliance Digital':'reliancedigital','Tata CLiQ':'tatacliq',Zomato:'zomato',Swiggy:'swiggy',"Domino's":'dominos',Blinkit:'blinkit',MakeMyTrip:'makemytrip',Goibibo:'goibibo'};
 const logoImg=st=>logoSlug[st]?`<img src="/img/logos/${logoSlug[st]}.png" alt="${st} logo" width="44" height="44" loading="lazy" style="width:44px;height:44px;flex:0 0 44px;object-fit:contain;border-radius:12px;background:#fff" onerror="this.outerHTML='<b>${st[0]}</b>'">`:`<b>${st[0]}</b>`;
 const hist=(p.history||[]).map(h=>h.price);
 const tHi=hist.length?Math.max(...hist):lo, tLo=hist.length?Math.min(...hist):lo;
 const tAvg=hist.length?Math.round(hist.reduce((a,b)=>a+b,0)/hist.length):lo;
 const verdict=hist.length<3?'Too early to call — tracking just started':p.price_now<=tAvg*0.97?'Good time to buy':p.price_now<=tAvg*1.03?'Fair price — buy if you need it':'Wait if you can';
 const vc=verdict.startsWith('Good')?'#0a8a5f':verdict.startsWith('Wait')?'#e23744':'#b8860b';
 const needle=verdict.startsWith('Good')?85:verdict.startsWith('Wait')?15:50;
 const ang=Math.PI*(1-needle/100), nx=(110+78*Math.cos(ang)).toFixed(1), ny=(105-78*Math.sin(ang)).toFixed(1);
 open(`<img src="${p.img}" alt="${p.name}" style="width:100%;max-height:300px;object-fit:contain">
 <h2>${p.name}</h2><p class="dk-note">Prices checked ${p.checked_on} · tap a store to buy there</p>
 <h3>Compare ${priced.length} Available Prices</h3>
 ${rows.map(r=>`<a href="${r.go}" rel="nofollow sponsored noopener" style="display:flex;align-items:center;gap:12px;padding:13px 12px;margin:8px 0;background:#fff;border:1.5px solid ${r.price===lo?'#0a8a5f':'#e7e4ff'};border-radius:16px;text-decoration:none;color:#14112e">
  ${logoImg(r.store)}
  <span style="flex:1;min-width:0"><b style="font-size:17px">${r.store}</b>${r.price===lo?' <span style="background:#0a8a5f;color:#fff;border-radius:99px;padding:2px 7px;font-size:10px;font-weight:800;white-space:nowrap">BEST DEAL</span>':''}<br><small style="color:#5b5f7d">Check delivery on store</small></span>
  ${r.price?`<span style="text-align:right"><b style="font-size:20px">${money(r.price)}</b><br>${r.price===lo?(hi>lo?`<span style="color:#0a8a5f;font-weight:800;font-size:13px">${Math.round((hi-lo)/hi*100)}% Cheaper</span>`:'<span style="color:#0a8a5f;font-weight:800;font-size:13px">Lowest price</span>'):`<span style="color:#e23744;font-weight:800;font-size:13px">${Math.round((r.price-lo)/lo*100)}% Higher</span>`}</span>`:'<span style="text-align:right;color:#5146d8;font-weight:800">Check<br>price</span>'}
  <span style="color:#9aa0c7;font-size:22px;font-weight:800">›</span></a>`).join('')}
 <h3>Deal Scanner</h3>
 <div style="background:#fff;border:1.5px solid #e7e4ff;border-radius:20px;padding:16px;text-align:center">
  <div style="font-size:13px;letter-spacing:.1em;color:#5b5f7d;font-weight:800">SHOULD YOU BUY NOW?</div>
  <svg viewBox="0 0 220 120" style="width:240px;max-width:100%"><path d="M20 105 A90 90 0 0 1 65 27" fill="none" stroke="#e23744" stroke-width="16" stroke-linecap="round"/><path d="M72 23 A90 90 0 0 1 148 23" fill="none" stroke="#ffd23e" stroke-width="16" stroke-linecap="round"/><path d="M155 27 A90 90 0 0 1 200 105" fill="none" stroke="#0a8a5f" stroke-width="16" stroke-linecap="round"/><line x1="110" y1="105" x2="${nx}" y2="${ny}" stroke="#14112e" stroke-width="4" stroke-linecap="round"/><circle cx="110" cy="105" r="8" fill="#14112e"/><text x="28" y="120" font-size="11" font-weight="800" fill="#e23744">WAIT</text><text x="160" y="120" font-size="11" font-weight="800" fill="#0a8a5f">BUY</text></svg>
  <div style="font-size:18px;font-weight:900;color:${vc}">${verdict}</div>
  <div style="display:flex;gap:8px;margin-top:14px">${[['Highest',tHi,'#e23744'],['Average',tAvg,'#b8860b'],['Lowest',tLo,'#0a8a5f']].map(x=>`<div style="flex:1;background:#f7f6ff;border-radius:14px;padding:10px 4px"><div style="font-size:12px;color:#5b5f7d;font-weight:700">${x[0]}</div><b style="color:${x[2]}">${money(x[1])}</b></div>`).join('')}</div>
  <p class="dk-note">Price Stats from our own tracked prices since 9 Dec 2026 — no invented history.</p></div>
 <h3>Rating &amp; Reviews</h3><p class="dk-note">${p.reviews_note}</p>
 <h3>Price History</h3><p>Now: <b>${money(p.price_now)}</b> · Last month: <b>${p.price_last_month?money(p.price_last_month):'tracking started 9 Dec 2026'}</b></p>
 <p><a class="dk-btn" style="display:block;text-decoration:none;text-align:center" href="/product/${p.id}">Open full Price Chart</a></p>
 <p style="margin-top:10px"><button class="dk-btn" onclick="dkAlert('${p.id}')">🔔 Price Drop Alert</button></p>
 <p style="margin-top:10px"><button class="dk-btn dk-ghost" onclick="dkWish('${p.id}')">♥ Add to Onelist</button></p>`);};
window.dkAlert=id=>{location.href='/set-price-alert?product='+encodeURIComponent(id);};
window.dkWish=async id=>{try{await api('/api/me');await api('/api/wishlist/'+id,{method:'POST',body:'{}'});toast('Added to your Onelist ♥');}
 catch(e){dkLogin();}};

// Wire old homepage controls into backend, without changing its look.
document.addEventListener('click',e=>{
 const t=e.target.closest('a,button');if(!t)return;
 const txt=(t.textContent||'').trim();
 if(t.id==='loginBtn'||txt==='Login'){e.preventDefault();e.stopPropagation();dkLogin();return;}
 if(/refer/i.test(txt)&&!t.closest('.drawer')){e.preventDefault();e.stopPropagation();dkRefer();return;}
 if(/support|contact us/i.test(txt)&&!(t.tagName==='A'&&t.getAttribute('href')==='/contact')){e.preventDefault();e.stopPropagation();dkSupport();return;}
 if(/^(alerts|onelist|price drop alerts)/i.test(txt)&&!t.closest('.drawer')){e.preventDefault();e.stopPropagation();dkDashboard();return;}
 const card=e.target.closest('[class*="card"],[class*="deal"],article,li');
 if(card&&catalogue.length){const ct=card.textContent||'';
  const hit=catalogue.find(p=>ct.includes(p.name.split(' (')[0]));
  if(hit&&!e.target.closest('a[href^="http"]')){e.preventDefault();dkProduct(hit.id);}}
},true);

const qs=new URLSearchParams(location.search);
if(qs.get('join')==='1'){toast('Welcome! Login with OTP — your friend earns Coins when you join');
 setTimeout(dkLogin,600);}
if(qs.get('login')==='google')toast('Welcome to daamkitna!');
if(qs.get('login')==='failed')toast('Google login failed — use email OTP');
})();
