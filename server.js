// daamkitna — full app server. Express + Postgres (Neon) when DATABASE_URL
// is set; in-memory fallback for local dev only (data resets on restart).
// OTP email: Resend if RESEND_API_KEY set (use otp@daamkitna.com after domain
// purchase), else Gmail API if GMAIL_* set (SMTP is blocked on Render free).
const express = require('express');
const crypto = require('crypto');
const path = require('path');

const PORT = process.env.PORT || 10000;
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'nextquest63@gmail.com').toLowerCase();
const AMAZON_TAG = 'worthitindia231-21';
const app = express();
app.use(express.json({ limit: '100kb' }));
// gzip text responses (speed) + long cache for images/icons
const zlib=require('zlib');
app.use((req,res,next)=>{ if(!/gzip/.test(req.headers['accept-encoding']||''))return next();
  const send=res.send.bind(res);
  res.send=(body)=>{ const type=res.get('Content-Type')||'';
    if(typeof body==='string'&&body.length>1024&&/html|javascript|css|json|xml|text/.test(type)){
      res.set('Content-Encoding','gzip'); res.removeHeader('Content-Length');
      return send(zlib.gzipSync(body)); }
    return send(body); };
  next(); });
const fs=require('fs');let homeGz=null,homeHtml=null;
app.get('/',(req,res)=>{ if(!homeHtml){homeHtml=fs.readFileSync(path.join(__dirname,'public','index.html'),'utf8');
  homeGz=zlib.gzipSync(homeHtml);}
  res.type('html');
  if(/gzip/.test(req.headers['accept-encoding']||'')){res.set('Content-Encoding','gzip');return res.send(homeGz);}
  res.send(homeHtml); });
app.use(express.static(path.join(__dirname, 'public'),{setHeaders:(res,p)=>{
  if(/\.(png|jpg|jpeg|webp|svg|ico)$/.test(p))res.set('Cache-Control','public,max-age=604800');
  else if(/\.(js|css)$/.test(p))res.set('Cache-Control','public,max-age=0,must-revalidate');
}}));

// ---------- Catalogue: only prices actually checked on 9 Dec 2026 ----------
const CHECKED = '2026-12-09';
const PRODUCTS = [
  { id:'realme-p4-lite', name:'realme P4 Lite (4GB + 64GB)', cat:'Smartphones', img:'/img/inline-16e3842f83.webp',
    stores:[['Amazon',11999],['Flipkart',12999]] },
  { id:'realme-p4-lite-5g', name:'realme P4 Lite 5G (4GB + 64GB)', cat:'Smartphones', img:'/img/prod-realme5g.jpg',
    stores:[['Amazon',15399],['Flipkart',15999],['Reliance Digital',16999]] },
  { id:'boat-airdopes-prime-512', name:'boAt Airdopes Prime 512', cat:'Headphones & Earbuds', img:'/img/prod-boat512.jpg',
    stores:[['Amazon',1299],['Flipkart',1599]] },
  { id:'boat-airdopes-plus-311', name:'boAt Airdopes Plus 311', cat:'Headphones & Earbuds', img:'/img/prod-boat311.jpg',
    stores:[['Amazon',799],['Flipkart',799],['Myntra',1099]] },
  { id:'boat-airdopes-219', name:'boAt Airdopes 219', cat:'Headphones & Earbuds', img:'/img/prod-boat219.jpg',
    stores:[['Amazon',899],['Flipkart',899],['Myntra',1099]] },
  { id:'noise-colorfit-pro-5', name:'Noise ColorFit Pro 5 Smartwatch', cat:'Smartwatches', img:'/img/prod-noise-watch.jpg', mrp:8999,
    stores:[['Flipkart',2999],['Amazon',2999],['Croma',3999]] },
  { id:'boat-airdopes-141', name:'boAt Airdopes 141 TWS Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat141.jpg',
    stores:[['Myntra',879],['Amazon',939],['Flipkart',959]] },
  { id:'boat-airdopes-141-gen2', name:'boAt Airdopes 141 Gen 2', cat:'Headphones & Earbuds', img:'/img/prod-boat141g2.jpg',
    stores:[['Flipkart',799],['Myntra',1099]] },
  { id:'samsung-galaxy-m35-5g', name:'Samsung Galaxy M35 5G (6GB + 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg',
    stores:[['Flipkart',14540],['Amazon',14999]] },
  { id:'redmi-note-14-pro', name:'Redmi Note 14 Pro (8GB + 256GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg',
    stores:[['Reliance Digital',25999],['Amazon',28990],['Flipkart',28999]] },
  { id:'puma-essentials-no1-tee', name:'Puma Essentials No. 1 Logo Men T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-01.jpg', mrp:1199, checked:'2026-12-10',
    stores:[['Amazon',427],['Flipkart',449],['Myntra',455],['Ajio',749]] },
  { id:'puma-house-of-graphics-tee', name:'Puma House of Graphics Men Cotton Tee', cat:'Fashion & T-Shirts', img:'/img/tee-plain-02.jpg', mrp:1999,
    stores:[['Flipkart',559],['Myntra',664],['Ajio',1061]] },
  { id:'roadster-men-printed-tee', name:'Roadster Men Printed T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-03.jpg', mrp:899, checked:'2026-12-10',
    stores:[['Flipkart',273],['Myntra',287]] },
  { id:'roadster-men-polo-tee', name:'Roadster Men Polo Collar T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-04.jpg', mrp:1999,
    stores:[['Myntra',404],['Flipkart',476]] },
  { id:'philips-air-fryer-na120', name:'Philips NA120/00 Air Fryer 4.2L', cat:'Home & Kitchen', img:'/img/prod-fryer120.jpg', mrp:5995,
    stores:[['Amazon',4439],['Flipkart',4529],['Croma',5199],['Reliance Digital',5399]] },
  { id:'philips-air-fryer-na231', name:'Philips NA231/00 Air Fryer 6.2L', cat:'Home & Kitchen', img:'/img/prod-fryer231.jpg', mrp:12995,
    stores:[['Flipkart',8775],['Amazon',9200],['Croma',9999],['Reliance Digital',10499]] },
  { id:'pigeon-cruise-induction', name:'Pigeon Cruise 1800W Induction Cooktop', cat:'Home & Kitchen', img:'/img/prod-induction.jpg',
    stores:[['Amazon',1529],['Flipkart',1657]] },
  // T-shirts checked via store/deal listings on 10 Dec 2026 (confirm final price on store page)
  { id:'hrx-printed-tee-flipkart', name:'HRX Men Printed Round Neck T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-05.jpg', mrp:599, checked:'2026-12-10', stores:[['Flipkart',330],['Myntra',334]] },
  { id:'mast-harbour-printed-tee', name:'Mast & Harbour Men Printed T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-06.jpg', mrp:799, checked:'2026-12-10', stores:[['Flipkart',313],['Myntra',336]] },
  { id:'roadster-typography-tee', name:'Roadster Men Typography T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-07.jpg', mrp:999, checked:'2026-12-10', stores:[['Myntra',251],['Flipkart',355]] },
  { id:'roadster-solid-green-tee', name:'Roadster Men Solid Round Neck T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-08.jpg', mrp:699, checked:'2026-12-10', stores:[['Myntra',218],['Flipkart',264]] },
  { id:'adidas-fitted-tee-amazon', name:'adidas Men Polyester Fitted T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-09.jpg', mrp:1199, checked:'2026-12-10', stores:[['Flipkart',629],['Myntra',647],['Amazon',678]] },
  { id:'van-heusen-polo-amazon', name:'Van Heusen Men Polo T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-10.jpg', mrp:1099, checked:'2026-12-10', stores:[['Amazon',422],['Myntra',428],['Flipkart',479]] },
  { id:'pepe-jeans-tee-amazon', name:'Pepe Jeans Men Cotton T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-11.jpg', mrp:1049, checked:'2026-12-10', stores:[['Amazon',346],['Flipkart',561],['Myntra',679]] },
  { id:'lee-cooper-tee-ajio', name:'Lee Cooper Men Crew-Neck T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-12.jpg', mrp:799, checked:'2026-12-10', stores:[['Ajio',407],['Flipkart',555]] },
  { id:'levis-typographic-tee-ajio', name:"Levi's Men Typographic Print T-Shirt", cat:'Fashion & T-Shirts', img:'/img/tee-plain-13.jpg', mrp:1099, checked:'2026-12-10', stores:[['Flipkart',479],['Ajio',560],['Tata CLiQ',674]] },
  { id:'bewakoof-boxy-tee-myntra', name:'Bewakoof Men Boxy T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-14.jpg', checked:'2026-12-10', stores:[['Myntra',409],['Ajio',839],['Flipkart',1249]] },
  { id:'indian-garage-boxy-tee', name:'The Indian Garage Co Boxy T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-15.jpg', checked:'2026-12-10', stores:[['Myntra',359],['Ajio',399],['Flipkart',422]] },
  { id:'meesho-collar-pocket-tee', name:'Men Cotton Collar T-Shirt with Pocket', cat:'Fashion & T-Shirts', img:'/img/tee-plain-16.jpg', checked:'2026-12-10', stores:[['Amazon',199],['Meesho',258],['Myntra',418]] },
  { id:'meesho-graphic-black-tee', name:'Men Graphic Print Cotton Black T-Shirt', cat:'Fashion & T-Shirts', img:'/img/tee-plain-17.jpg', checked:'2026-12-10', stores:[['Ajio',270],['Meesho',363],['Myntra',451]] },
  { id:'meesho-stylish-cotton-tee', name:"Stylish Men's Cotton T-Shirt", cat:'Fashion & T-Shirts', img:'/img/tee-plain-18.jpg', checked:'2026-12-10', stores:[['Meesho',252],['Myntra',295],['Ajio',494]] },
  { id:'meesho-premium-polo-tee', name:"Men's Premium Cotton Polo T-Shirt", cat:'Fashion & T-Shirts', img:'/img/tee-plain-19.jpg', checked:'2026-12-10', stores:[['Meesho',407],['Myntra',595],['Flipkart',674]] },
  // Phones checked via comparison listings, early Dec 2026 (confirm final price on store page)
  { id:'samsung-galaxy-f70', name:'Samsung Galaxy F70 5G', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',20499]] },
  { id:'poco-x8-5g', name:'Poco X8 5G', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Flipkart',27799]] },
  { id:'vivo-t5x-5g', name:'Vivo T5x 5G', cat:'Smartphones', img:'/img/prod-realme5g.jpg', checked:'2026-12-10', stores:[['Amazon',26845]] },
  { id:'samsung-galaxy-a36-5g', name:'Samsung Galaxy A36 5G', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',27180]] },
  { id:'realme-14x', name:'Realme 14x (8GB RAM + 128GB)', cat:'Smartphones', img:'/img/prod-realme5g.jpg', checked:'2026-12-10', stores:[['Amazon',15999]] },
  { id:'samsung-galaxy-s25-fe', name:'Samsung Galaxy S25 FE', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',46295]] },
  { id:'realme-p4x-5g', name:'Realme P4x 5G', cat:'Smartphones', img:'/img/prod-realme5g.jpg', checked:'2026-12-10', stores:[['Flipkart',23965]] },
  { id:'samsung-galaxy-a56-5g', name:'Samsung Galaxy A56 5G', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',34145]] },
  { id:'apple-iphone-16', name:'Apple iPhone 16', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',76990]] },
  { id:'oneplus-nord-4', name:'OnePlus Nord 4 5G (8GB RAM + 256GB)', cat:'Smartphones', img:'/img/prod-realme5g.jpg', checked:'2026-12-10', stores:[['Amazon',32999]] },
  { id:'redmi-13c', name:'Xiaomi Redmi 13C (8GB RAM + 256GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',15877]] },
  { id:'poco-m6-plus-5g', name:'Poco M6 Plus 5G (8GB RAM + 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Flipkart',18990]] },
  { id:'samsung-galaxy-a16-5g', name:'Samsung Galaxy A16 5G (6GB RAM + 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',23999]] },
  // Jeans checked Dec 2026 via store/deal listings (size/colour/seller may vary; confirm on store page)
  { id:'levis-505-straight-jeans', name:"Levi's Men 505 Straight Fit Mid-Rise Jeans", cat:'Fashion & Jeans', img:'/img/jeans-01.jpg', mrp:3499, checked:'2026-12-10', stores:[['Amazon',1085],['Myntra',1368]] },
  { id:'jack-jones-slim-jeans', name:'Jack & Jones Men Slim Fit Low-Rise Jeans', cat:'Fashion & Jeans', img:'/img/jeans-02.jpg', checked:'2026-12-10', stores:[['Amazon',1959]] },
  { id:'flying-machine-loose-beige-jeans', name:'Flying Machine Men Loose Fit Beige Jeans', cat:'Fashion & Jeans', img:'/img/jeans-03.jpg', mrp:2599, checked:'2026-12-10', stores:[['Flipkart',1569]] },
  { id:'flying-machine-bootleg-jeans', name:'Flying Machine Men Boot-Leg Blue Jeans', cat:'Fashion & Jeans', img:'/img/jeans-04.jpg', mrp:3499, checked:'2026-12-10', stores:[['Flipkart',3248]] },
  { id:'roadster-relaxed-green-jeans', name:'Roadster Men Relaxed Fit Green Jeans', cat:'Fashion & Jeans', img:'/img/jeans-05.jpg', checked:'2026-12-10', stores:[['Flipkart',855]] },
  { id:'levis-511-slim-jeans', name:"Levi's Men 511 Slim Fit Jeans", cat:'Fashion & Jeans', img:'/img/jeans-06.jpg', mrp:2999, checked:'2026-12-10', stores:[['Myntra',1319]] },
  { id:'roadster-blue-slim-jeans', name:'Roadster Men Blue Slim Fit Mid-Rise Jeans', cat:'Fashion & Jeans', img:'/img/jeans-07.jpg', mrp:1299, checked:'2026-12-10', stores:[['Myntra',532]] },
  { id:'rend-regular-blue-jeans', name:'REND Men Regular Fit Blue Jeans', cat:'Fashion & Jeans', img:'/img/jeans-08.jpg', mrp:1499, checked:'2026-12-10', stores:[['Ajio',699]] },
  { id:'studio-nexx-black-jeans', name:'STUDIO NEXX Men Washed Black Jeans', cat:'Fashion & Jeans', img:'/img/jeans-09.jpg', mrp:1499, checked:'2026-12-10', stores:[['Ajio',699]] },
  { id:'sand-dunes-grey-jeans', name:'SAND DUNES Men Mid-Washed Slim Fit Grey Jeans', cat:'Fashion & Jeans', img:'/img/jeans-10.jpg', mrp:3499, checked:'2026-12-10', stores:[['Ajio',699]] },
  { id:'meesho-light-blue-straight-jeans', name:'Men Light Blue Straight Fit Jeans', cat:'Fashion & Jeans', img:'/img/jeans-11.jpg', checked:'2026-12-10', stores:[['Meesho',696]] },
  { id:'levis-505-myntra-jeans', name:"Levi's Men 505 Straight Fit Jeans (Myntra listing)", cat:'Fashion & Jeans', img:'/img/jeans-12.jpg', mrp:3699, checked:'2026-12-10', stores:[['Myntra',1368]] },
  // Food checked Dec 2026 at named outlets/areas — prices vary by area, restaurant, size, offers; delivery/taxes extra
  { id:'mast-dum-chicken-biryani', name:'Mast Dum Chicken Biryani (Mast Biryani, Guwahati)', cat:'Food & Biryani', img:'/img/food-01.jpg', checked:'2026-12-10', note:'Food price varies by area & restaurant', stores:[['Zomato',409]] },
  { id:'mast-dum-veg-biryani', name:'Mast Dum Veg Biryani (Mast Biryani, Guwahati)', cat:'Food & Biryani', img:'/img/food-02.jpg', checked:'2026-12-10', note:'Food price varies by area & restaurant', stores:[['Zomato',319]] },
  { id:'mast-dum-egg-biryani', name:'Mast Dum Egg Biryani (Mast Biryani, Guwahati)', cat:'Food & Biryani', img:'/img/food-03.jpg', checked:'2026-12-10', note:'Food price varies by area & restaurant', stores:[['Zomato',319]] },
  { id:'swiggy-chicken-dum-biryani-500', name:'Chicken Dum Biryani 500ml (Bengaluru outlet)', cat:'Food & Biryani', img:'/img/food-04.jpg', checked:'2026-12-10', note:'Food price varies by area & restaurant', stores:[['Swiggy',229]] },
  { id:'swiggy-veg-biryani-500', name:'Veg Biryani 500ml (Bengaluru outlet)', cat:'Food & Biryani', img:'/img/food-05.jpg', checked:'2026-12-10', note:'Food price varies by area & restaurant', stores:[['Swiggy',219]] },
  { id:'swiggy-egg-biryani-500', name:'Egg Biryani 500ml (Bengaluru outlet)', cat:'Food & Biryani', img:'/img/food-06.jpg', checked:'2026-12-10', note:'Food price varies by area & restaurant', stores:[['Swiggy',219]] },
  { id:'paradise-nizami-chicken-biryani', name:'Paradise Biryani Nizami Chicken Dum Biryani (serves 2)', cat:'Food & Biryani', img:'/img/food-07.jpg', checked:'2026-12-10', note:'Food price varies by area & restaurant', stores:[['Swiggy',455]] },
  { id:'paradise-mini-chicken-biryani', name:'Paradise Biryani Mini Chicken Dum Biryani', cat:'Food & Biryani', img:'/img/food-08.jpg', checked:'2026-12-10', note:'Food price varies by area & restaurant', stores:[['Swiggy',209]] },
  { id:'dominos-margherita-regular', name:"Domino's Margherita Pizza — Regular (pickup price checked)", cat:'Food & Biryani', img:'/img/food-09.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet', stores:[["Domino's",109]] },
  { id:'dominos-peppy-paneer-regular', name:"Domino's Peppy Paneer Pizza — Regular (pickup price checked)", cat:'Food & Biryani', img:'/img/food-10.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet', stores:[["Domino's",259]] },
  // Earbuds/kitchen checked 10 Dec 2026 via comparison listings (confirm final price on store page)
  { id:'oneplus-nord-buds-3r', name:'OnePlus Nord Buds 3r TWS Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat512.jpg', mrp:1999, checked:'2026-12-10', stores:[['Amazon',1849],['Flipkart',1849],['Myntra',1849],['Croma',1849],['Reliance Digital',1849]] },
  { id:'boat-airdopes-141-anc', name:'boAt Airdopes 141 ANC TWS Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat141.jpg', checked:'2026-12-10', stores:[['Amazon',1699]] },
  { id:'boat-airdopes-161', name:'boAt Airdopes 161 TWS Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat219.jpg', checked:'2026-12-10', stores:[['Flipkart',1399]] },
  { id:'noise-buds-vs102', name:'Noise Buds VS102 TWS Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat311.jpg', checked:'2026-12-10', stores:[['Flipkart',1099]] },
  { id:'pigeon-healthifry-air-fryer', name:'Pigeon Healthifry Digital Air Fryer 4.2L', cat:'Home & Kitchen', img:'/img/prod-fryer120.jpg', mrp:5995, checked:'2026-12-10', stores:[['Amazon',2799]] },
  { id:'philips-air-fryer-na130', name:'Philips Air Fryer NA130 6.2L Extra Large', cat:'Home & Kitchen', img:'/img/prod-fryer231.jpg', mrp:8995, checked:'2026-12-10', stores:[['Amazon',6770]] },
  { id:'tower-air-fryer-45l', name:'Tower Air Fryer 4.5L Digital', cat:'Home & Kitchen', img:'/img/prod-fryer120.jpg', mrp:9999, checked:'2026-12-10', stores:[['Amazon',3999]] },
  { id:'samsung-galaxy-f70-5g-4gb-128gb', name:'Samsung Galaxy F70 5G (4GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', mrp:29999, checked:'2026-12-10', stores:[['Flipkart',22499]] },
  { id:'samsung-galaxy-a36-5g-8gb-128gb', name:'Samsung Galaxy A36 5G (8GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', mrp:39499, checked:'2026-12-10', stores:[['Amazon',26899],['Croma',33999]] },
  { id:'samsung-galaxy-s25-fe-8gb-128gb', name:'Samsung Galaxy S25 FE (8GB RAM, 128GB)', cat:'Smartphones', img:'/img/prod-realme5g.jpg', checked:'2026-12-10', stores:[['Amazon',46100],['Flipkart',54999]] },
  { id:'samsung-galaxy-a56-5g-8gb-128gb', name:'Samsung Galaxy A56 5G (8GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', mrp:49999, checked:'2026-12-10', stores:[['Flipkart',33700],['Amazon',34499]] },
  { id:'samsung-galaxy-a16-5g-6gb-128gb-v2', name:'Samsung Galaxy A16 5G (6GB RAM, 128GB) — Flipkart/Croma listing', cat:'Smartphones', img:'/img/phone-modern-1.jpg', mrp:19999, checked:'2026-12-10', stores:[['Flipkart',12795],['Croma',15999]] },
  { id:'poco-x8-5g-6gb-128gb', name:'POCO X8 5G (6GB RAM, 128GB)', cat:'Smartphones', img:'/img/prod-realme5g.jpg', checked:'2026-12-10', stores:[['Amazon',27699],['Flipkart',27999]] },
  { id:'poco-m6-plus-5g-6gb-128gb', name:'POCO M6 Plus 5G (6GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', mrp:15999, checked:'2026-12-10', stores:[['Flipkart',13499]] },
  { id:'vivo-t5x-5g-6gb-128gb', name:'vivo T5x 5G (6GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',26815],['Flipkart',27999]] },
  { id:'realme-14x-5g-6gb-128gb', name:'realme 14x 5G (6GB RAM, 128GB)', cat:'Smartphones', img:'/img/prod-realme5g.jpg', mrp:16999, checked:'2026-12-10', stores:[['Flipkart',14999]] },
  { id:'realme-p4x-5g-6gb-128gb', name:'realme P4x 5G (6GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',23965],['Flipkart',24999]] },
  { id:'apple-iphone-16-128gb', name:'Apple iPhone 16 (128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', mrp:89900, checked:'2026-12-10', stores:[['Flipkart',69900],['Reliance Digital',69900],['Amazon',76990]] },
  { id:'iqoo-z10-5g-8gb-128gb', name:'iQOO Z10 5G (8GB RAM, 128GB)', cat:'Smartphones', img:'/img/prod-realme5g.jpg', mrp:25999, checked:'2026-12-10', stores:[['Flipkart',24999]] },
  { id:'motorola-edge-60-fusion-5g', name:'Motorola Edge 60 Fusion 5G (12GB RAM, 256GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',25468]] },
  { id:'nothing-phone-3a-8gb-128gb', name:'Nothing Phone (3a) (8GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', mrp:27999, checked:'2026-12-10', stores:[['Flipkart',24999]] },
  { id:'oppo-k13-5g-8gb-128gb', name:'OPPO K13 5G (8GB RAM, 128GB)', cat:'Smartphones', img:'/img/prod-realme5g.jpg', mrp:22999, checked:'2026-12-10', stores:[['Amazon',21999],['Flipkart',21999]] },
  { id:'vivo-v50-5g-8gb-128gb', name:'vivo V50 5G (8GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', mrp:39999, checked:'2026-12-10', stores:[['Flipkart',32991]] },
  { id:'samsung-galaxy-a17-5g-6gb-128gb', name:'Samsung Galaxy A17 5G (6GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Flipkart',24670],['Amazon',24780],['Croma',26999]] },
  { id:'poco-x7-pro-5g-8gb-256gb', name:'POCO X7 Pro 5G (8GB RAM, 256GB)', cat:'Smartphones', img:'/img/prod-realme5g.jpg', mrp:31999, checked:'2026-12-10', stores:[['Flipkart',23999]] },
  { id:'samsung-galaxy-m17e', name:'Samsung Galaxy M17e', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',17999]] },
  { id:'samsung-galaxy-f70e', name:'Samsung Galaxy F70e 5G (4GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',15816]] },
  { id:'realme-c100x', name:'Realme C100x', cat:'Smartphones', img:'/img/prod-realme5g.jpg', checked:'2026-12-10', stores:[['Amazon',17999]] },
  { id:'moto-g86-power', name:'Motorola Moto G86 Power 5G (8GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',17835]] },
  { id:'vivo-t4x-5g', name:'vivo T4x 5G (6GB RAM)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Flipkart',16999],['Amazon',16849]] },
  { id:'poco-m8x-5g', name:'POCO M8x 5G (4GB RAM)', cat:'Smartphones', img:'/img/prod-realme5g.jpg', checked:'2026-12-10', stores:[['Amazon',18689],['Flipkart',19999]] },
  { id:'lava-virat-v1-5g', name:'Lava Virat V1 5G', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',12799]] },
  { id:'moto-g37-power-5g', name:'Moto G37 Power 5G', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Flipkart',14999]] },
  { id:'mivi-one-5g', name:'MIVI One 5G', cat:'Smartphones', img:'/img/prod-realme5g.jpg', checked:'2026-12-10', stores:[['Flipkart',15499]] },
  { id:'realme-p3-5g', name:'realme P3 5G', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Flipkart',15999]] },
  { id:'hmd-vibe-2-pro-5g', name:'HMD Vibe 2 Pro 5G', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Flipkart',16999]] },
  { id:'realme-p3x-5g', name:'realme P3x 5G (8GB RAM, 128GB)', cat:'Smartphones', img:'/img/prod-realme5g.jpg', mrp:17999, checked:'2026-12-10', stores:[['Flipkart',13999]] },
  { id:'samsung-galaxy-f16-5g', name:'Samsung Galaxy F16 5G (6GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', mrp:17499, checked:'2026-12-10', stores:[['Flipkart',13999]] },
  { id:'poco-c75-5g', name:'POCO C75 5G (4GB RAM, 64GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Flipkart',10999]] },
  { id:'poco-c85-5g', name:'POCO C85 5G (4GB RAM, 128GB)', cat:'Smartphones', img:'/img/prod-realme5g.jpg', checked:'2026-12-10', stores:[['Flipkart',16449]] },
  { id:'motorola-g45-5g', name:'Motorola G45 5G (4GB RAM, 128GB)', cat:'Smartphones', img:'/img/phone-modern-1.jpg', checked:'2026-12-10', stores:[['Amazon',12890]] },
  { id:'boat-airdopes-800', name:'boAt Airdopes 800 True Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat512.jpg', mrp:6490, checked:'2026-12-10', stores:[['Amazon',1092],['Flipkart',1599]] },
  { id:'boat-airdopes-800-hidef', name:'boAt Airdopes 800 HiDef True Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat311.jpg', mrp:7490, checked:'2026-12-10', stores:[['Flipkart',1499],['Myntra',2299]] },
  { id:'boat-airdopes-131-gen2', name:'boAt Airdopes 131 Gen 2 True Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat219.jpg', mrp:2990, checked:'2026-12-10', stores:[['Amazon',899],['Flipkart',999],['Myntra',1099]] },
  { id:'boat-nirvana-ion-anc', name:'boAt Nirvana Ion ANC True Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat141.jpg', mrp:9990, checked:'2026-12-10', stores:[['Flipkart',1999]] },
  { id:'noise-buds-vs104', name:'Noise Buds VS104 Truly Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat141g2.jpg', mrp:3499, checked:'2026-12-10', stores:[['Amazon',899]] },
  { id:'noise-buds-n1', name:'Noise Buds N1 Truly Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat512.jpg', mrp:3499, checked:'2026-12-10', stores:[['Amazon',999]] },
  { id:'noise-buds-n1-pro', name:'Noise Buds N1 Pro Truly Wireless Earbuds with ANC', cat:'Headphones & Earbuds', img:'/img/prod-boat311.jpg', checked:'2026-12-10', stores:[['Amazon',1499]] },
  { id:'noise-buds-vs102-neo', name:'Noise Buds VS102 Neo True Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat219.jpg', checked:'2026-12-10', stores:[['Flipkart',999]] },
  { id:'realme-buds-air-6', name:'realme Buds Air 6 with 50dB ANC True Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat141.jpg', mrp:5999, checked:'2026-12-10', stores:[['Amazon',3299],['Flipkart',3299]] },
  { id:'realme-buds-t310', name:'realme Buds T310 True Wireless Earbuds with 46dB ANC', cat:'Headphones & Earbuds', img:'/img/prod-boat141g2.jpg', mrp:3999, checked:'2026-12-10', stores:[['Amazon',2098],['Flipkart',2098]] },
  { id:'realme-buds-t110', name:'realme Buds T110 True Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat512.jpg', checked:'2026-12-10', stores:[['Flipkart',1099]] },
  { id:'oneplus-nord-buds-3', name:'OnePlus Nord Buds 3 Truly Wireless Earbuds with 32dB ANC', cat:'Headphones & Earbuds', img:'/img/prod-boat311.jpg', mrp:2799, checked:'2026-12-10', stores:[['Amazon',2499]] },
  { id:'oneplus-nord-buds-3-pro', name:'OnePlus Nord Buds 3 Pro Truly Wireless Earbuds with 49dB ANC', cat:'Headphones & Earbuds', img:'/img/prod-boat219.jpg', mrp:3699, checked:'2026-12-10', stores:[['Flipkart',2800],['Amazon',3298]] },
  { id:'mivi-duopods-maxx', name:'Mivi DuoPods Maxx True Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat141.jpg', checked:'2026-12-10', stores:[['Flipkart',599],['Amazon',699],['Myntra',999]] },
  { id:'mivi-duopods-wave', name:'Mivi DuoPods Wave True Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat141g2.jpg', checked:'2026-12-10', stores:[['Amazon',899]] },
  { id:'mivi-duopods-tune', name:'Mivi DuoPods Tune True Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat512.jpg', checked:'2026-12-10', stores:[['Flipkart',899]] },
  { id:'mivi-duopods-zig', name:'Mivi DuoPods Zig True Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat311.jpg', mrp:3999, checked:'2026-12-10', stores:[['Flipkart',599]] },
  { id:'goboult-z40', name:'GOBOULT Z40 True Wireless Earbuds with ENC', cat:'Headphones & Earbuds', img:'/img/prod-boat219.jpg', mrp:4999, checked:'2026-12-10', stores:[['Amazon',1099],['Flipkart',1099]] },
  { id:'goboult-z40-pro', name:'GOBOULT Z40 Pro True Wireless Earbuds', cat:'Headphones & Earbuds', img:'/img/prod-boat141.jpg', mrp:5499, checked:'2026-12-10', stores:[['Flipkart',1299]] },
  { id:'roadster-slim-low-distress-25816714', name:'The Roadster Lifestyle Co. Men Slim Fit Low Distress Light Fade Stretchable Jeans', cat:'Fashion & Jeans', img:'/img/jeans-01.jpg', mrp:2599, checked:'2026-12-10', stores:[['Myntra',779]] },
  { id:'roadster-slim-32591979', name:'The Roadster Life Co. Men Slim Fit Jeans', cat:'Fashion & Jeans', img:'/img/jeans-02.jpg', mrp:1699, checked:'2026-12-10', stores:[['Myntra',611]] },
  { id:'roadster-slim-26084712', name:'The Roadster Lifestyle Co. Men Slim Fit Jeans', cat:'Fashion & Jeans', img:'/img/jeans-03.jpg', mrp:1399, checked:'2026-12-10', stores:[['Myntra',685]] },
  { id:'roadster-slim-light-fade-26040166', name:'The Roadster Lifestyle Co. Men Slim Fit Light Fade Stretchable Jeans', cat:'Fashion & Jeans', img:'/img/jeans-04.jpg', mrp:1899, checked:'2026-12-10', stores:[['Myntra',664]] },
  { id:'roadster-blue-slim-mid-rise-16941148', name:'The Roadster Lifestyle Co. Men Blue Slim Fit Mid Rise Light Fade Stretchable Jeans', cat:'Fashion & Jeans', img:'/img/jeans-05.jpg', mrp:2199, checked:'2026-12-10', stores:[['Myntra',879]] },
  { id:'wrogn-grey-mid-washed-slim', name:'WROGN Men Mid Washed Slim Fit Jeans - Grey', cat:'Fashion & Jeans', img:'/img/jeans-06.jpg', mrp:2199, checked:'2026-12-10', stores:[['Ajio',1253]] },
  { id:'wrogn-black-mid-rise-fixed-waist', name:'WROGN Men Mid-Rise Fixed Waist Jeans - Black', cat:'Fashion & Jeans', img:'/img/jeans-07.jpg', mrp:2599, checked:'2026-12-10', stores:[['Ajio',910]] },
  { id:'wrogn-blue-lightly-washed-slim', name:'WROGN Men Lightly Washed Slim Jeans - Blue', cat:'Fashion & Jeans', img:'/img/jeans-08.jpg', mrp:1999, checked:'2026-12-10', stores:[['Ajio',840]] },
  { id:'wrogn-dark-blue-baggy', name:'WROGN Men Baggy Fit Jeans - Dark Blue', cat:'Fashion & Jeans', img:'/img/jeans-09.jpg', mrp:2899, checked:'2026-12-10', stores:[['Ajio',1507]] },
  { id:'wrogn-blue-mid-wash-straight', name:'WROGN Men Mid-Wash Straight Jeans - Blue', cat:'Fashion & Jeans', img:'/img/jeans-10.jpg', mrp:3299, checked:'2026-12-10', stores:[['Ajio',1814]] },
  { id:'highlander-men-straight-fit', name:'Highlander Men Straight Fit Jeans', cat:'Fashion & Jeans', img:'/img/jeans-11.jpg', checked:'2026-12-10', stores:[['Flipkart',626],['Amazon',659],['Myntra',809]] },
  { id:'highlander-men-washed-relaxed-fit', name:'Highlander Men Washed Relaxed Fit Jeans', cat:'Fashion & Jeans', img:'/img/jeans-12.jpg', checked:'2026-12-10', stores:[['Flipkart',581],['Amazon',649],['Myntra',675]] },
  { id:'highlander-blue-straight-heavy-fade', name:'HIGHLANDER Men Blue Straight Fit Heavy Fade Stretchable Jeans', cat:'Fashion & Jeans', img:'/img/jeans-01.jpg', mrp:1699, checked:'2026-12-10', stores:[['Myntra',475],['Amazon',578]] },
  { id:'highlander-regular-light-blue', name:'HIGHLANDER Regular Men Light Blue Jeans', cat:'Fashion & Jeans', img:'/img/jeans-02.jpg', mrp:2499, checked:'2026-12-10', stores:[['Flipkart',536]] },
  { id:'meesho-jeans-slim-fit-black', name:'Men\'s Slim Fit Black Jeans', cat:'Fashion & Jeans', img:'/img/jeans-03.jpg', checked:'2026-12-10', stores:[['Meesho',465]] },
  { id:'meesho-slim-distressed-light-blue', name:'Men\'s Stylish Slim Fit Distressed Denim Jeans - Light Blue', cat:'Fashion & Jeans', img:'/img/jeans-04.jpg', checked:'2026-12-10', stores:[['Meesho',284]] },
  { id:'meesho-dwiden-royal-indigo-slim', name:'DWIDEN Men Royal Indigo Slim Fit Jeans', cat:'Fashion & Jeans', img:'/img/jeans-05.jpg', checked:'2026-12-10', stores:[['Meesho',642]] },
  { id:'meesho-trendy-slim-black', name:'Trendy Slim Fit Black Jeans for Men', cat:'Fashion & Jeans', img:'/img/jeans-06.jpg', checked:'2026-12-10', stores:[['Meesho',298]] },
  { id:'meesho-stylish-slim-stretchable-blue', name:'Men Stylish Slim Fit Stretchable Blue Denim Jeans', cat:'Fashion & Jeans', img:'/img/jeans-07.jpg', checked:'2026-12-10', stores:[['Meesho',555]] },
  { id:'food-charcoal-chicken-biryani-bowl', name:'Charcoal Chicken Biryani Bowl (Boneless) 430g', cat:'Food & Biryani', img:'/img/food-01.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet (Charcoal Eats, Chandivali, Mumbai)', stores:[['Zomato',439]] },
  { id:'food-bbk-chicken-hyderabadi-dum-half-kg', name:'Chicken Hyderabadi Dum Biryani (1/2 kg, Serves 1-2)', cat:'Food & Biryani', img:'/img/food-02.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet (Biryani By Kilo, Lower Parel, Mumbai)', stores:[['Zomato',425]] },
  { id:'food-halal-classic-chicken-hyderabadi-biryani', name:'Classic Chicken Hyderabadi Dum Biryani', cat:'Food & Biryani', img:'/img/food-03.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet (Halal Biryani, Chandivali, Mumbai)', stores:[['Zomato',230]] },
  { id:'food-kebab-gunj-butter-chicken-roll', name:'Butter Chicken Roll', cat:'Food & Biryani', img:'/img/food-burger.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet (Kebab Gunj, Colaba, Mumbai)', stores:[['Zomato',295]] },
  { id:'food-kebab-gunj-paneer-tikka-roll', name:'Paneer Tikka Roll', cat:'Food & Biryani', img:'/img/food-05.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet (Kebab Gunj, Colaba, Mumbai)', stores:[['Zomato',300]] },
  { id:'food-swiggy-biryani-high-chicken-dum', name:'Chicken Dum Biryani (Biryani High, Andheri West)', cat:'Food & Biryani', img:'/img/food-06.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet', stores:[['Swiggy',259]] },
  { id:'food-swiggy-murga-swaad-chicken-dum-biryani', name:'Chicken Dum Biryani (Murga Swaad, Mumbai)', cat:'Food & Biryani', img:'/img/food-07.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet', stores:[['Swiggy',199]] },
  { id:'food-pizzahut-margherita-personal-pan', name:'Pizza Hut Margherita Personal Pan', cat:'Food & Biryani', img:'/img/food-08.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet (pickup price checked)', stores:[['Pizza Hut',109]] },
  { id:'food-pizzahut-chicken-tikka-personal-pan', name:'Pizza Hut Chicken Tikka Personal Pan', cat:'Food & Biryani', img:'/img/food-09.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet (pickup price checked)', stores:[['Pizza Hut',359]] },
  { id:'food-kfc-veg-zinger-burger', name:'KFC Veg Zinger Burger', cat:'Food & Biryani', img:'/img/food-burger.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet', stores:[['KFC',200]] },
  { id:'food-kfc-chicken-zinger-classic-cheese', name:'KFC Chicken Zinger Burger - Classic With Cheese', cat:'Food & Biryani', img:'/img/food-burger.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet', stores:[['KFC',235]] },
  { id:'food-kfc-chicken-popcorn-medium', name:'KFC Chicken Popcorn - Medium', cat:'Food & Biryani', img:'/img/food-burger.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet', stores:[['KFC',200]] },
  { id:'food-mcdonalds-mcchicken-burger', name:'McDonald\'s McChicken Burger', cat:'Food & Biryani', img:'/img/food-burger.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet', stores:[['McDonald\'s',159]] },
  { id:'food-mcdonalds-mcveggie-burger', name:'McDonald\'s McVeggie Burger', cat:'Food & Biryani', img:'/img/food-burger.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet', stores:[['McDonald\'s',159]] },
  { id:'food-mcdonalds-mcegg-burger', name:'McDonald\'s McEgg Burger', cat:'Food & Biryani', img:'/img/food-burger.jpg', checked:'2026-12-10', note:'Food price varies by area & outlet', stores:[['McDonald\'s',75]] },
  { id:'home-judge-prestige-instaair-4l', name:'Judge by Prestige InstaAir Digital Air Fryer 4L', cat:'Home & Kitchen', img:'/img/prod-fryer120.jpg', checked:'2026-12-10', stores:[['Amazon',3325]] },
  { id:'home-inalsa-tasty-fry-dw-42l', name:'Inalsa Tasty Fry DW Digital Air Fryer 4.2L', cat:'Home & Kitchen', img:'/img/prod-fryer231.jpg', mrp:10995, checked:'2026-12-10', stores:[['Amazon',3990]] },
  { id:'home-prestige-nutrifry-45l', name:'Prestige Nutrifry Digital Air Fryer 4.5L', cat:'Home & Kitchen', img:'/img/prod-induction.jpg', checked:'2026-12-10', stores:[['Flipkart',3428],['Croma',4549]] },
  { id:'home-agaro-galaxy-45l', name:'AGARO Galaxy Digital Air Fryer 4.5L', cat:'Home & Kitchen', img:'/img/prod-fryer120.jpg', mrp:7995, checked:'2026-12-10', stores:[['Croma',3399],['Amazon',3779]] },
  { id:'home-havells-prolife-brio-42l', name:'Havells Prolife Brio Air Fryer 4.2L', cat:'Home & Kitchen', img:'/img/prod-fryer231.jpg', mrp:7495, checked:'2026-12-10', stores:[['Amazon',4390]] },
  { id:'home-lifelong-llhfd442-air-fryer', name:'Lifelong Digital Air Fryer LLHFD442', cat:'Home & Kitchen', img:'/img/prod-induction.jpg', mrp:12499, checked:'2026-12-10', stores:[['Croma',2999]] },
  { id:'home-philips-daily-collection-mixer-500w', name:'Philips Daily Collection 500W Mixer Grinder', cat:'Home & Kitchen', img:'/img/prod-fryer120.jpg', mrp:3195, checked:'2026-12-10', stores:[['Flipkart',1999]] },
  { id:'home-bajaj-gx18-pro-mixer-500w', name:'Bajaj GX18 Pro 500W Mixer Grinder 3 Jars', cat:'Home & Kitchen', img:'/img/prod-fryer231.jpg', mrp:4590, checked:'2026-12-10', stores:[['Reliance Digital',2299]] },
  { id:'home-prestige-supreme-mixer-750w', name:'Prestige Supreme 750W Juicer Mixer Grinder', cat:'Home & Kitchen', img:'/img/prod-induction.jpg', mrp:5995, checked:'2026-12-10', stores:[['Flipkart',2499]] },
  { id:'home-prestige-svachh-hard-anodised-5l', name:'Prestige 5L Hard Anodised Svachh Pressure Cooker', cat:'Home & Kitchen', img:'/img/prod-fryer120.jpg', mrp:4015, checked:'2026-12-10', stores:[['Amazon',3199]] },
  { id:'home-prestige-svachh-aluminium-5l', name:'Prestige 5L Aluminium Svachh Pressure Cooker', cat:'Home & Kitchen', img:'/img/prod-fryer231.jpg', mrp:2890, checked:'2026-12-10', stores:[['Amazon',2455]] },
  { id:'home-philips-hd9314-kettle-17l', name:'Philips HD9314 1.7L Electric Kettle', cat:'Home & Kitchen', img:'/img/prod-induction.jpg', mrp:2795, checked:'2026-12-10', stores:[['Croma',2394]] },
  { id:'home-havells-altro-kettle-15l', name:'Havells Altro Electric Kettle 1.5L', cat:'Home & Kitchen', img:'/img/prod-fryer120.jpg', mrp:3395, checked:'2026-12-10', stores:[['Flipkart',1199]] },
  { id:'home-philips-hd4929-induction', name:'Philips HD4929 2100W Induction Cooktop', cat:'Home & Kitchen', img:'/img/prod-fryer231.jpg', mrp:4995, checked:'2026-12-10', stores:[['Reliance Digital',4199]] },
  { id:'home-prestige-pic31v3-induction', name:'Prestige PIC 3.1 V3 2000W Induction Cooktop', cat:'Home & Kitchen', img:'/img/prod-induction.jpg', mrp:6070, checked:'2026-12-10', stores:[['Reliance Digital',4699]] },
];
const ALL_STORES=['Amazon','Flipkart','Myntra','Ajio','Meesho','Snapdeal','Nykaa','Croma','Reliance Digital','Tata CLiQ','Zomato','Swiggy',"Domino's",'Blinkit','MakeMyTrip','Goibibo'];
function storeUrl(store, name){
  const q = encodeURIComponent(name);
  if (store==='Amazon') return `https://www.amazon.in/s?k=${q}&tag=${AMAZON_TAG}`;
  if (store==='Flipkart') return `https://www.flipkart.com/search?q=${q}`;
  if (store==='Myntra') return `https://www.myntra.com/${q.replace(/%20/g,'-')}`;
  if (store==='Meesho') return `https://www.meesho.com/search?q=${q}`;
  if (store==='Ajio') return `https://www.ajio.com/search/?text=${q}`;
  if (store==='Snapdeal') return `https://www.snapdeal.com/search?keyword=${q}`;
  if (store==='Nykaa') return `https://www.nykaa.com/search/result/?q=${q}`;
  if (store==='Croma') return `https://www.croma.com/searchB?q=${q}`;
  if (store==='Reliance Digital') return `https://www.reliancedigital.in/search?q=${q}`;
  if (store==='Tata CLiQ') return `https://www.tatacliq.com/search/?searchCategory=all&text=${q}`;
  if (store==='Zomato') return `https://www.zomato.com/search?q=${q}`;
  if (store==='Swiggy') return `https://www.swiggy.com/search?query=${q}`;
  if (store==="Domino's") return `https://www.dominos.co.in/menu`;
  if (store==='Pizza Hut') return `https://www.pizzahut.co.in/`;
  if (store==='KFC') return `https://online.kfc.co.in/`;
  if (store==="McDonald's") return `https://www.mcdonaldsindia.com/`;
  if (store==='Blinkit') return `https://blinkit.com/s/?q=${q}`;
  if (store==='MakeMyTrip') return `https://www.makemytrip.com/`;
  if (store==='Goibibo') return `https://www.goibibo.com/`;
  return '#';
}
const STORE_LOGO={Amazon:'amazon',Flipkart:'flipkart',Myntra:'myntra',Ajio:'ajio',Meesho:'meesho',Snapdeal:'snapdeal',Zomato:'zomato',Swiggy:'swiggy',"Domino's":'dominos',Nykaa:'nykaa',Croma:'croma','Tata CLiQ':'tatacliq','Reliance Digital':'reliancedigital',Blinkit:'blinkit','Pizza Hut':'pizzahut',MakeMyTrip:'makemytrip',Goibibo:'goibibo'};
const storeLogo=(store,size=34)=>STORE_LOGO[store]
  ?`<img src="/img/logos/${STORE_LOGO[store]}.png" alt="${store} logo" width="${size}" height="${size}" loading="lazy" style="width:${size}px;height:${size}px;object-fit:contain;border-radius:9px;background:#fff;flex:none" onerror="this.outerHTML='<span style=\\'display:inline-grid;place-items:center;width:${size}px;height:${size}px;border-radius:9px;background:#5146d8;color:#fff;font-weight:900\\'>${store[0]}</span>'">`
  :`<span style="display:inline-grid;place-items:center;width:${size}px;height:${size}px;border-radius:9px;background:#5146d8;color:#fff;font-weight:900;flex:none">${store[0]}</span>`;
// ---- Search: synonyms + fuzzy (Jens->jeans, Biriyani->biryani, Phone->phones only) ----
const SYN={jens:'jeans',jean:'jeans',jeans:'jeans',denim:'jeans',pant:'jeans',pants:'jeans',
 biriyani:'biryani',biryani:'biryani',briyani:'biryani',food:'food',khana:'food',pizza:'pizza',burger:'food',
 phone:'smartphone',phones:'smartphone',mobile:'smartphone',mobiles:'smartphone',smartphone:'smartphone',smartphones:'smartphone',
 earbud:'earbuds',earbuds:'earbuds',airpods:'earbuds',headphone:'earbuds',headphones:'earbuds',headset:'earbuds',neckband:'earbuds',
 tshirt:'t-shirt',tshirts:'t-shirt',tee:'t-shirt',tees:'t-shirt',watch:'smartwatch',fryer:'air fryer'};
function lev(a,b){const m=a.length,n=b.length;if(Math.abs(m-n)>2)return 9;let prev=[...Array(n+1).keys()];
 for(let i=1;i<=m;i++){let cur=[i];for(let j=1;j<=n;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur;}return prev[n];}
function searchProducts(qRaw){
 const q=String(qRaw||'').toLowerCase().trim(); if(!q)return PRODUCTS.slice();
 const norm=q.replace(/t[\s-]?shirt/g,'t-shirt').replace(/[^a-z0-9+\s-]/g,' ');
 let toks=norm.split(/[\s-]+/).filter(Boolean).map(t=>SYN[t]||t);
 // category intents: exclusive where Jeri asked (phone != earbuds)
 if(toks.includes('smartphone'))return PRODUCTS.filter(p=>p.cat==='Smartphones'&&toks.every(t=>t==='smartphone'||(p.name+' '+p.cat).toLowerCase().includes(t)));
 if(toks.includes('jeans'))return PRODUCTS.filter(p=>p.cat==='Fashion & Jeans');
 if(toks.includes('food'))return PRODUCTS.filter(p=>p.cat==='Food & Biryani');
 if(toks.includes('biryani')||toks.includes('pizza'))return PRODUCTS.filter(p=>p.cat==='Food & Biryani'&&(toks.includes('pizza')?/pizza/i.test(p.name):/biryani/i.test(p.name)));
 if(toks.includes('earbuds'))return PRODUCTS.filter(p=>p.cat==='Headphones & Earbuds');
 if(toks.includes('t-shirt'))return PRODUCTS.filter(p=>p.cat==='Fashion & T-Shirts');
 return PRODUCTS.filter(p=>{const hay=(p.name+' '+p.cat).toLowerCase();const words=hay.split(/[^a-z0-9+]+/);
   return toks.every(t=>hay.includes(t)||(t.length>=4&&words.some(w=>lev(t,w)<=2)));});
}
const lowest = p => Math.min(...p.stores.map(s=>s[1]));
// Product table: priced rows lowest-first + at most 2 relevant "Check price"
// rows. No dash rows for stores we have no checked price for.
function displayStores(p){
  const priced=p.stores.map(([store,price])=>({store,price,checked:true}))
    .sort((a,b)=>a.price-b.price);
  const fashion=/T-Shirt|Fashion/.test(p.cat); const food=/Food/.test(p.cat);
  const relevant=food?['Zomato','Swiggy',"Domino's"]:fashion?['Amazon','Flipkart','Myntra','Ajio','Meesho','Snapdeal']
    :['Amazon','Flipkart','Croma','Reliance Digital','Tata CLiQ','Meesho'];
  const check=relevant.filter(s=>!priced.some(r=>r.store===s)).slice(0,2)
    .map(store=>({store,price:null,checked:false,label:'Check price'}));
  return [...priced,...check];
}
const offPct = p => p.mrp ? Math.round((1-lowest(p)/p.mrp)*100) : null;
const BRANDS=['realme','boAt','Noise','Samsung','Redmi','Xiaomi','Puma','Roadster','Philips','Pigeon','HRX','Mast & Harbour','adidas','Van Heusen','Pepe Jeans','Lee Cooper','Bewakoof','The Indian Garage Co','Poco','POCO','Vivo','vivo','Apple','OnePlus','Jack & Jones','Flying Machine','REND','STUDIO NEXX','SAND DUNES','Paradise','iQOO','Motorola','Nothing','Dyson','Sony','Nike'];
const brandOf=p=>BRANDS.find(b=>p.name.toLowerCase().startsWith(b.toLowerCase()))||p.name.split(' ')[0]||'Other';
const ratingCount=p=>{const r=RATINGS[p.id];if(!r)return 0;const m=String(r.count).replace(/,/g,'').match(/([\d.]+)\s*([KkMm])?/);return m?parseFloat(m[1])*({k:1e3,m:1e6}[(m[2]||'').toLowerCase()]||1):0;};

const inr=n=>'₹'+n.toLocaleString('en-IN');
const STORE_BG={Amazon:'#131921',Flipkart:'#2874f0',Myntra:'#ff3f6c',Ajio:'#2c4152',Meesho:'#9f2089',Snapdeal:'#e40046',Nykaa:'#fc2779',Croma:'#00b9a3','Reliance Digital':'#e42529','Tata CLiQ':'#da1c5c',Zomato:'#e23744',Swiggy:'#fc8019',Blinkit:'#0c831f',MakeMyTrip:'#eb2026',Goibibo:'#ec5b24'};
// Deal Score: honest, only from checked data (MRP discount + store spread).
// Tracking is new, so score is capped and labelled early.
function dealScore(p){
  const lo=lowest(p), hi=Math.max(...p.stores.map(x=>x[1]));
  const mrpPart=p.mrp?Math.min(50,Math.round((1-lo/p.mrp)*70)):15;
  const spreadPart=hi>lo?Math.min(30,Math.round((hi-lo)/hi*100)):5;
  const storesPart=Math.min(20,p.stores.length*6);
  const score=Math.min(92,mrpPart+spreadPart+storesPart);
  return {score,mrpPart,spreadPart,storesPart,
    label:score>=75?'Great deal':score>=55?'Good deal':score>=40?'Fair deal':'Check first'};
}
function storePill(store){return `<span style="display:inline-flex;align-items:center;gap:7px;background:#fff;border:1.5px solid #e7e4ff;color:#171238;border-radius:99px;padding:3px 12px 3px 4px;font-size:12px;font-weight:800;box-shadow:0 2px 8px rgba(20,16,80,.10)">${storeLogo(store,24)}${store}</span>`;}
// Ratings: ONLY web-checked (source+date). No entry = no stars shown.
const RATINGS={
 'boat-airdopes-219':{stars:3.9,count:'9,244',source:'Amazon.in',date:'25 Nov 2026'},
 'oneplus-nord-buds-3r':{stars:4.3,count:'55,226',source:'Amazon.in via pricehistoryapp',date:'5 Dec 2026'},
 'philips-air-fryer-na120':{stars:4.3,count:'7,033',source:'Amazon.in via Geekman',date:'Dec 2026'},
 'samsung-galaxy-m35-5g':{stars:4.4,count:'39.2K',source:'MySmartPrice',date:'10 Dec 2026'},
 'redmi-note-14-pro':{stars:4.3,count:'8,265',source:'MySmartPrice',date:'10 Dec 2026'},
 'oneplus-nord-4':{stars:4.5,count:'5,685',source:'MySmartPrice',date:'Dec 2026'},
 'poco-m6-plus-5g':{stars:4.2,count:'75.4K',source:'MySmartPrice',date:'10 Dec 2026'},
 'samsung-galaxy-a16-5g':{stars:4.2,count:'5,577',source:'Smartprix',date:'Dec 2026'},
 'noise-buds-vs102':{stars:4.0,count:'700,466',source:'Smartprix',date:'Dec 2026'},
 'boat-airdopes-161':{stars:4.0,count:'1,617,060',source:'Smartprix',date:'Dec 2026'},
 'pigeon-healthifry-air-fryer':{stars:3.7,count:'12,618',source:'Amazon.in via CouponPe',date:'8 Dec 2026'},
 'philips-air-fryer-na130':{stars:4.2,count:'2,015',source:'Amazon.in via TheNextGadgets',date:'29 Nov 2026'},
 'levis-505-straight-jeans':{stars:3.7,count:'16',source:'Amazon.in',date:'2026'},
 'boat-airdopes-prime-512':{stars:4.1,count:'1,598',source:'Smartprix',date:'10 Dec 2026'},
 'boat-airdopes-141':{stars:3.8,count:'199,675',source:'Smartprix',date:'Dec 2026'},
 'boat-airdopes-141-gen2':{stars:3.9,count:'99,571',source:'Smartprix',date:'Dec 2026'},
 'boat-airdopes-141-anc':{stars:3.8,count:'194,789',source:'Smartprix',date:'Dec 2026'},
 'noise-colorfit-pro-5':{stars:4.3,count:'30,186',source:'Smartprix',date:'Nov 2026'},
 'philips-air-fryer-na231':{stars:4.1,count:'3,139',source:'Amazon.in via CouponPe',date:'8 Dec 2026'},
 'apple-iphone-16':{stars:4.5,count:'2,968',source:'Amazon.in via CouponPe',date:'19 Nov 2026'},
 'samsung-galaxy-a56-5g':{stars:4.4,count:'3,961',source:'MySmartPrice',date:'9 Dec 2026'},
 'boat-airdopes-plus-311':{stars:3.7,count:'13.6K',source:'Amazon.in',date:'10 Dec 2026'},
 'pigeon-cruise-induction':{stars:3.7,count:'77,526',source:'Amazon.in via TheNextGadgets',date:'1 Dec 2026'},
 'realme-p4-lite-5g':{stars:4.2,count:'21,133',source:'Flipkart',date:'10 Dec 2026'},
};
const COLOURS={'oneplus-nord-buds-3r':['Aura Blue','Deep Grey','Misty Grey','Ash Black','Jade Mist'],
 'boat-airdopes-219':['Carbon Black','Ivory Mist','Forest Sage'],
 'samsung-galaxy-m35-5g':['Moonlight Blue','Daybreak Blue','Thunder Grey']};
function starsHtml(p,small){const r=RATINGS[p.id];if(!r)return '';
 const full=Math.round(r.stars);const st='★★★★★'.slice(0,full)+'☆☆☆☆☆'.slice(0,5-full);
 return `<div style="margin:4px 0"><span style="color:#f59e0b;font-size:${small?14:17}px;letter-spacing:1px">${st}</span> <b>${r.stars}</b> <span style="color:#5b5f7d">(${r.count} ratings · ${r.source}, ${r.date})</span></div>`;}
// One card per platform listing (same product, separate card per store)
function listingCard(p,store,price){
  const lo=lowest(p), ds=dealScore(p);
  const usually=p.mrp&&p.mrp>price?`<div style="color:#5b5f7d;font-size:13px">Usually <s>${inr(p.mrp)}</s> · <b style="color:#0a8a5f">${Math.round((1-price/p.mrp)*100)}% less</b></div>`:'';
  return `<article class="dk-card" data-price="${price}" data-off="${p.mrp?Math.round((1-price/p.mrp)*100):0}" data-store="${store}" data-brand="${brandOf(p).replace(/"/g,'')}" data-rating="${RATINGS[p.id]?RATINGS[p.id].stars:0}" data-pop="${ratingCount(p)}" data-name="${p.name.replace(/"/g,'')}">
   <a href="/product/${p.id}" style="text-decoration:none;color:inherit">
   <div style="position:relative"><img src="${p.img}" alt="${p.name}" loading="lazy" style="width:100%;height:150px;object-fit:contain;display:block;border-radius:12px;background:#fafaff">
   <span style="position:absolute;left:8px;bottom:8px">${storePill(store)}</span>
   <span title="Deal Score from checked MRP discount and store spread" style="position:absolute;right:8px;top:8px;background:#171238;color:#ffd23e;border-radius:99px;padding:4px 9px;font-size:12px;font-weight:900">◐ ${ds.score} Deal Score</span></div>
   <h3 style="font-size:15px;margin:10px 0 4px;line-height:1.35">${p.name}</h3></a>${starsHtml(p,true)}
   <div style="font-size:20px;font-weight:900">${inr(price)} ${price===lo?'<span style="color:#0a8a5f;font-size:12px">LOWEST</span>':''}</div>
   ${usually}
   <div style="color:#5b5f7d;font-size:12px;margin:4px 0">Checked ${p.checked||CHECKED} · ${p.note?p.note+' · ':''}confirm final price on store</div>
   <a href="/go/${p.id}/${encodeURIComponent(store)}" rel="nofollow sponsored noopener" style="display:block;text-align:center;background:#f4f1ff;color:#5146d8;font-weight:900;border-radius:12px;padding:11px;text-decoration:none">Buy Now</a>
  </article>`;
}
const CARD_CSS=`<style>.dk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}.dk-card{border:1px solid #e7e4ff;border-radius:16px;padding:10px;background:#fff}.dk-tools{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.dk-tools select,.dk-tools input{border:1.5px solid #dfe3f2;border-radius:99px;padding:10px 14px;font:inherit;font-weight:700;background:#fff}details{border:1px solid #e7e4ff;border-radius:14px;padding:12px 16px;margin:8px 0}summary{font-weight:800;cursor:pointer}</style>`;
const SORT_JS=`<script>
var dkShown=12,dkPage=12;
function dkCards(){return [].slice.call(document.querySelectorAll('#dkGrid .dk-card'));}
function dkVisible(){var st=(document.getElementById('dkStore')||{}).value||'All';
 var br=(document.getElementById('dkBrand')||{}).value||'All';
 var rt=parseFloat((document.getElementById('dkRating')||{}).value||'0');
 var minOff=parseInt(new URLSearchParams(location.search).get('min')||'0',10)||0;
 var q=((document.getElementById('dkQ')||{value:''}).value||'').toLowerCase();
 return dkCards().filter(function(c){return (st==='All'||c.dataset.store===st)
  &&(br==='All'||c.dataset.brand===br)&&(+c.dataset.rating>=rt)&&(+c.dataset.off>=minOff)
  &&c.dataset.name.toLowerCase().includes(q);});}
function dkRender(){var vis=dkVisible(),all=dkCards();
 all.forEach(function(c){c.style.display='none';});
 vis.slice(0,dkShown).forEach(function(c){c.style.display='';});
 var btn=document.getElementById('dkLoadMore'),cnt=document.getElementById('dkCount');
 if(cnt)cnt.textContent='Showing '+Math.min(dkShown,vis.length)+' of '+vis.length+' listings';
 if(btn){btn.style.display=vis.length>dkShown?'block':'none';
  btn.textContent='Load more ('+(vis.length-dkShown)+' more)';}
 var end=document.getElementById('dkEndNote');
 if(end)end.style.display=(vis.length&&vis.length<=dkShown)?'block':'none';}
function dkSort(){var v=document.getElementById('dkSort').value,g=document.getElementById('dkGrid');
 var cards=dkCards();
 cards.sort(function(a,b){return v==='low'?a.dataset.price-b.dataset.price:v==='high'?b.dataset.price-a.dataset.price:v==='off'?b.dataset.off-a.dataset.off:v==='popular'?(b.dataset.pop-a.dataset.pop)||(a.dataset.price-b.dataset.price):v==='rating'?(b.dataset.rating-a.dataset.rating)||(a.dataset.price-b.dataset.price):a.dataset.name.localeCompare(b.dataset.name);});
 cards.forEach(function(c){g.appendChild(c);});dkShown=dkPage;dkRender();}
function dkFilter(){dkShown=dkPage;dkRender();}
(function(){var g=document.getElementById('dkGrid');if(!g)return;
 var wrap=document.createElement('div');wrap.style.cssText='text-align:center;margin:22px 0 6px';
 wrap.innerHTML='<div id="dkCount" style="color:#5b5f7d;font-weight:700;margin-bottom:12px"></div>'
 +'<button type="button" id="dkLoadMore" style="background:#5146d8;color:#fff;border:0;border-radius:999px;padding:15px 34px;font:inherit;font-weight:900;cursor:pointer">Load more</button>'
 +'<div id="dkEndNote" style="display:none;color:#5b5f7d;margin-top:14px">You saw every checked listing here. More products are added after price checks — explore <a href="/deals">all deals</a>, <a href="/smartphones">smartphones</a>, <a href="/t-shirts">T-shirts</a>, <a href="/jeans">jeans</a>, <a href="/food">food</a> or <a href="/earbuds">earbuds</a>.</div>';
 g.after(wrap);
 document.getElementById('dkLoadMore').onclick=function(){dkShown+=dkPage;dkRender();};
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
   if(e.isIntersecting&&dkVisible().length>dkShown){dkShown+=dkPage;dkRender();}});},{rootMargin:'600px'});
  io.observe(document.getElementById('dkLoadMore'));}
 dkRender();})();
</script>`;
function sortBar(listings){
 const stores=[...new Set(listings.map(x=>x.store))];
 const brands=[...new Set(listings.map(x=>brandOf(x.p)))].sort((a,b)=>a.localeCompare(b));
 return `<div class="dk-tools">
 <input id="dkQ" placeholder="Search…" oninput="dkFilter()" aria-label="Search">
 <select id="dkSort" onchange="dkSort()" aria-label="Sort by"><option value="low">Sort: Price low to high</option><option value="popular">Popularity (checked ratings)</option><option value="rating">Rating high to low</option><option value="high">Price high to low</option><option value="off">Biggest % less</option><option value="name">Name A–Z</option></select>
 <select id="dkStore" onchange="dkFilter()" aria-label="Filter by platform"><option value="All">All platforms</option>${stores.map(x=>`<option>${x}</option>`).join('')}</select>
 <select id="dkBrand" onchange="dkFilter()" aria-label="Filter by brand"><option value="All">All brands</option>${brands.map(x=>`<option>${x}</option>`).join('')}</select>
 <select id="dkRating" onchange="dkFilter()" aria-label="Filter by rating"><option value="0">Any rating</option><option value="3.5">3.5★ &amp; above</option><option value="4">4★ &amp; above</option><option value="4.3">4.3★ &amp; above</option></select></div>
 <p style="color:#5b5f7d;font-size:13px;margin:0 0 10px">Popularity and rating use only checked ratings shown on cards — unrated products come last, never invented.</p>`;}


// ---------- Storage ----------
let pool = null;
if (process.env.DATABASE_URL){
  const { Pool } = require('pg');
  let cs = process.env.DATABASE_URL;
  try { const u=new URL(cs); u.searchParams.delete('channel_binding'); cs=u.toString(); } catch(e){}
  pool = new Pool({ connectionString: cs, ssl:{ rejectUnauthorized:false } });
  pool.on('error', e=>console.error('[db]',e.message));
}
const mem = { users:[], otps:{}, sessions:{}, wishlist:[], alerts:[], clicks:[], support:[], history:[], reviews:[] };
async function q(sql, params=[]){ return pool ? (await pool.query(sql,params)).rows : null; }
async function initDb(){
  if (!pool){ console.log('[db] no DATABASE_URL — in-memory dev mode'); return; }
  await q(`CREATE EXTENSION IF NOT EXISTS citext;
    CREATE TABLE IF NOT EXISTS users(id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email CITEXT UNIQUE NOT NULL, ref_code TEXT UNIQUE NOT NULL, referred_by TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now());
    CREATE TABLE IF NOT EXISTS otps(email CITEXT PRIMARY KEY, code_hash TEXT NOT NULL,
      expires_at TIMESTAMPTZ NOT NULL, attempts INT NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TIMESTAMPTZ NOT NULL);
    CREATE TABLE IF NOT EXISTS wishlist(user_id UUID NOT NULL, product_id TEXT NOT NULL,
      PRIMARY KEY(user_id,product_id));
    CREATE TABLE IF NOT EXISTS alerts(user_id UUID NOT NULL, product_id TEXT NOT NULL,
      target_price INT, created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      PRIMARY KEY(user_id,product_id));
    CREATE TABLE IF NOT EXISTS clicks(id BIGSERIAL PRIMARY KEY, product_id TEXT, store TEXT,
      user_id UUID, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
    CREATE TABLE IF NOT EXISTS support_msgs(id BIGSERIAL PRIMARY KEY, email TEXT, message TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now());
    CREATE TABLE IF NOT EXISTS reviews(id BIGSERIAL PRIMARY KEY, name TEXT NOT NULL,
      stars INT NOT NULL, text TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
    CREATE TABLE IF NOT EXISTS price_history(product_id TEXT, store TEXT, price INT,
      checked_on DATE NOT NULL, PRIMARY KEY(product_id,store,checked_on));`);
  for (const p of PRODUCTS) for (const [store,price] of p.stores)
    await q(`INSERT INTO price_history VALUES($1,$2,$3,$4) ON CONFLICT DO NOTHING`,
      [p.id,store,price,p.checked||CHECKED]);
  console.log('[db] ready');
}
// seed in-memory history with the one checked point per store
for (const p of PRODUCTS) for (const [store,price] of p.stores)
  mem.history.push({product_id:p.id,store,price,checked_on:p.checked||CHECKED});

// ---------- Mail ----------
async function sendOtp(to, code){
  const subject='Your daamkitna login code';
  const body=`Hello,\n\nYour daamkitna login code is:\n\n  ${code}\n\nThis code expires in 10 minutes. If you did not request it, ignore this email.\n\n— daamkitna`;
  if (process.env.RESEND_API_KEY){
    const r=await fetch('https://api.resend.com/emails',{method:'POST',
      headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},
      body:JSON.stringify({from:process.env.OTP_FROM||'daamkitna <otp@daamkitna.com>',to,subject,text:body}),
      signal:AbortSignal.timeout(15000)});
    if(!r.ok) throw new Error('Resend HTTP '+r.status);
    return 'resend';
  }
  if (process.env.GMAIL_CLIENT_ID && process.env.GMAIL_REFRESH_TOKEN){
    const t=await fetch('https://oauth2.googleapis.com/token',{method:'POST',
      headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams({client_id:process.env.GMAIL_CLIENT_ID,
        client_secret:process.env.GMAIL_CLIENT_SECRET||'',
        refresh_token:process.env.GMAIL_REFRESH_TOKEN,grant_type:'refresh_token'}),
      signal:AbortSignal.timeout(10000)});
    const td=await t.json(); if(!td.access_token) throw new Error('Gmail token failed');
    const raw=Buffer.from(`From: daamkitna <${process.env.GMAIL_SENDER}>\r\nTo: ${to}\r\nSubject: ${subject}\r\nContent-Type: text/plain; charset="UTF-8"\r\n\r\n${body}`).toString('base64url');
    const r=await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send',{method:'POST',
      headers:{Authorization:`Bearer ${td.access_token}`,'Content-Type':'application/json'},
      body:JSON.stringify({raw}),signal:AbortSignal.timeout(15000)});
    if(!r.ok) throw new Error('Gmail send HTTP '+r.status);
    return 'gmail';
  }
  if (process.env.NODE_ENV!=='production'){ console.log('[dev] OTP for',to,'=',code); return 'dev'; }
  throw new Error('email_not_configured');
}

// ---------- Auth helpers ----------
const sha=s=>crypto.createHash('sha256').update(String(s)).digest('hex');
const validEmail=e=>typeof e==='string'&&/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.trim());
function cookies(req){const o={};(req.headers.cookie||'').split(';').forEach(c=>{const[i,...v]=c.trim().split('=');if(i)o[i]=v.join('=');});return o;}
async function currentUser(req){
  const tok=cookies(req).dk_session; if(!tok) return null;
  if(pool){const r=await q(`SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id
    WHERE s.token_hash=$1 AND s.expires_at>now()`,[sha(tok)]);return r[0]||null;}
  const s=mem.sessions[sha(tok)]; if(!s||s.expires<Date.now())return null;
  return mem.users.find(u=>u.id===s.user_id)||null;
}
const needAuth=async(req,res,next)=>{req.user=await currentUser(req);
  if(!req.user)return res.status(401).json({error:'Login required'});next();};

// ---------- API ----------
app.get('/api/health',async(req,res)=>res.json({ok:true,db:pool?'postgres':'memory',
  email:process.env.RESEND_API_KEY?'resend':(process.env.GMAIL_REFRESH_TOKEN?'gmail':'not_configured')}));

app.get('/api/products',(req,res)=>{
  const list=searchProducts(req.query.q||'')
    .sort((a,b)=>lowest(a)-lowest(b))
    .map(p=>({...p,lowest:lowest(p),off_pct:offPct(p),checked_on:p.checked||CHECKED,
      rating:RATINGS[p.id]||null,stores:p.stores.map(([store,price])=>({store,price})).sort((a,b)=>a.price-b.price)}));
  res.json({products:list,checked_on:CHECKED});
});

app.get('/api/products/:id',async(req,res)=>{
  const p=PRODUCTS.find(x=>x.id===req.params.id);
  if(!p)return res.status(404).json({error:'Product not found'});
  let history;
  if(pool)history=await q(`SELECT store,price,checked_on FROM price_history
    WHERE product_id=$1 ORDER BY checked_on`,[p.id]);
  else history=mem.history.filter(h=>h.product_id===p.id);
  // lowest price per date (our own tracked points only)
  const byDate={};
  for(const h of history){const d=String(h.checked_on).slice(0,10);
    byDate[d]=Math.min(byDate[d]??1e18,h.price);}
  const points=Object.entries(byDate).sort().map(([date,price])=>({date,price}));
  const now=lowest(p);
  const monthAgo=new Date(Date.now()-30*864e5).toISOString().slice(0,10);
  const past=[...points].reverse().find(x=>x.date<=monthAgo);
  const candles=points.map((pt,i)=>{const prev=i?points[i-1].price:pt.price;
    return {date:pt.date,open:prev,close:pt.price,high:Math.max(prev,pt.price),low:Math.min(prev,pt.price)};});
  const yday=new Date(Date.now()-864e5).toISOString().slice(0,10);
  res.json({...p,lowest:now,off_pct:offPct(p),checked_on:p.checked||CHECKED,
    all_stores:displayStores(p).map(r=>({...r,go:`/go/${p.id}/${encodeURIComponent(r.store)}`})),
    candles,price_yesterday:(points.find(x=>x.date===yday)||{}).price??null,
    stores:p.stores.map(([store,price])=>({store,price,
      go:`/go/${p.id}/${encodeURIComponent(store)}`})).sort((a,b)=>a.price-b.price),
    history:points,price_last_month:past?past.price:null,price_now:now,
    reviews_note:'Ratings and reviews are shown on the store page — tap Buy to read real reviews before you pay.'});
});

// outbound click tracking, then redirect to the store (affiliate link)
app.get('/go/:id/:store',async(req,res)=>{
  const p=PRODUCTS.find(x=>x.id===req.params.id);
  if(!p)return res.redirect('/');
  const user=await currentUser(req);
  if(pool)await q(`INSERT INTO clicks(product_id,store,user_id) VALUES($1,$2,$3)`,
    [p.id,req.params.store,user?user.id:null]).catch(()=>{});
  else mem.clicks.push({product_id:p.id,store:req.params.store,created_at:new Date()});
  res.redirect(storeUrl(req.params.store,p.name));
});

app.post('/api/auth/request-otp',async(req,res)=>{
  const email=(req.body.email||'').trim().toLowerCase();
  if(!validEmail(email))return res.status(400).json({error:'Enter a valid email'});
  const code=String(crypto.randomInt(100000,1000000));
  const exp=new Date(Date.now()+10*60*1000);
  if(pool)await q(`INSERT INTO otps VALUES($1,$2,$3,0)
    ON CONFLICT(email) DO UPDATE SET code_hash=$2,expires_at=$3,attempts=0`,[email,sha(code),exp]);
  else mem.otps[email]={hash:sha(code),expires:exp.getTime(),attempts:0};
  try{await sendOtp(email,code);}
  catch(e){console.error('[mail]',e.message);
    return res.status(502).json({error:'Could not send the code right now. Try again in a minute.'});}
  res.json({ok:true,message:'A 6-digit code was sent to your email.'});
});

app.post('/api/auth/verify-otp',async(req,res)=>{
  const email=(req.body.email||'').trim().toLowerCase();
  const code=String(req.body.code||'').trim();
  let ref=(req.body.ref||cookies(req).dk_ref||'').trim()||null;
  if(ref){ref=ref.toUpperCase();
    const exists=pool?(await q(`SELECT 1 FROM users WHERE upper(ref_code)=$1`,[ref])).length:mem.users.some(u=>u.ref_code.toUpperCase()===ref);
    const self=pool?(await q(`SELECT 1 FROM users WHERE email=$1 AND upper(ref_code)=$2`,[email,ref])).length:mem.users.some(u=>u.email===email&&u.ref_code.toUpperCase()===ref);
    if(!exists||self)ref=null;}
  let row;
  if(pool){const r=await q(`SELECT * FROM otps WHERE email=$1`,[email]);row=r[0];}
  else{const m=mem.otps[email];row=m&&{code_hash:m.hash,expires_at:new Date(m.expires),attempts:m.attempts};}
  if(!row||new Date(row.expires_at)<new Date())
    return res.status(400).json({error:'Code expired. Request a new code.'});
  if(row.attempts>=5)return res.status(429).json({error:'Too many tries. Request a new code.'});
  if(sha(code)!==row.code_hash){
    if(pool)await q(`UPDATE otps SET attempts=attempts+1 WHERE email=$1`,[email]);
    else mem.otps[email].attempts++;
    return res.status(400).json({error:'Wrong code. Check your email and try again.'});
  }
  let user;
  if(pool){
    await q(`DELETE FROM otps WHERE email=$1`,[email]);
    const r=await q(`SELECT * FROM users WHERE email=$1`,[email]);
    user=r[0];
    if(!user){const rc=crypto.randomBytes(3).toString('hex').toUpperCase();
      user=(await q(`INSERT INTO users(email,ref_code,referred_by) VALUES($1,$2,$3) RETURNING *`,
        [email,rc,ref]))[0];}
  }else{
    delete mem.otps[email];
    user=mem.users.find(u=>u.email===email);
    if(!user){user={id:crypto.randomUUID(),email,ref_code:crypto.randomBytes(3).toString('hex').toUpperCase(),
      referred_by:ref,created_at:new Date()};mem.users.push(user);}
  }
  const tok=crypto.randomBytes(32).toString('hex');
  const exp=new Date(Date.now()+30*864e5);
  if(pool)await q(`INSERT INTO sessions VALUES($1,$2,$3)`,[sha(tok),user.id,exp]);
  else mem.sessions[sha(tok)]={user_id:user.id,expires:exp.getTime()};
  res.setHeader('Set-Cookie',
    `dk_session=${tok}; HttpOnly; Path=/; Max-Age=${30*86400}; SameSite=Lax${process.env.NODE_ENV==='production'?'; Secure':''}`);
  res.json({ok:true,email:user.email,is_admin:user.email.toLowerCase()===ADMIN_EMAIL});
});

app.post('/api/auth/logout',async(req,res)=>{
  const tok=cookies(req).dk_session;
  if(tok){if(pool)await q(`DELETE FROM sessions WHERE token_hash=$1`,[sha(tok)]).catch(()=>{});
    else delete mem.sessions[sha(tok)];}
  res.setHeader('Set-Cookie','dk_session=; HttpOnly; Path=/; Max-Age=0');
  res.json({ok:true});
});

app.get('/api/me',needAuth,async(req,res)=>{
  const u=req.user;let wish,alerts,referred;
  if(pool){
    wish=(await q(`SELECT product_id FROM wishlist WHERE user_id=$1`,[u.id])).map(r=>r.product_id);
    alerts=await q(`SELECT product_id,target_price FROM alerts WHERE user_id=$1`,[u.id]);
    referred=(await q(`SELECT count(*)::int c FROM users WHERE referred_by=$1`,[u.ref_code]))[0].c;
  }else{
    wish=mem.wishlist.filter(w=>w.user_id===u.id).map(w=>w.product_id);
    alerts=mem.alerts.filter(a=>a.user_id===u.id);
    referred=mem.users.filter(x=>x.referred_by===u.ref_code).length;
  }
  res.json({email:u.email,is_admin:u.email.toLowerCase()===ADMIN_EMAIL,
    ref_code:u.ref_code,referred_count:referred,points:referred*100,coins_confirmed:referred*100,coins_pending:0,pending_friends:referred,
    wishlist:wish,alerts});
});

app.post('/api/wishlist/:id',needAuth,async(req,res)=>{
  if(pool)await q(`INSERT INTO wishlist VALUES($1,$2) ON CONFLICT DO NOTHING`,[req.user.id,req.params.id]);
  else if(!mem.wishlist.find(w=>w.user_id===req.user.id&&w.product_id===req.params.id))
    mem.wishlist.push({user_id:req.user.id,product_id:req.params.id});
  res.json({ok:true});
});
app.delete('/api/wishlist/:id',needAuth,async(req,res)=>{
  if(pool)await q(`DELETE FROM wishlist WHERE user_id=$1 AND product_id=$2`,[req.user.id,req.params.id]);
  else mem.wishlist=mem.wishlist.filter(w=>!(w.user_id===req.user.id&&w.product_id===req.params.id));
  res.json({ok:true});
});
app.post('/api/alerts/:id',needAuth,async(req,res)=>{
  const target=parseInt(req.body.target_price)||null;
  if(pool)await q(`INSERT INTO alerts(user_id,product_id,target_price) VALUES($1,$2,$3)
    ON CONFLICT(user_id,product_id) DO UPDATE SET target_price=$3`,[req.user.id,req.params.id,target]);
  else{mem.alerts=mem.alerts.filter(a=>!(a.user_id===req.user.id&&a.product_id===req.params.id));
    mem.alerts.push({user_id:req.user.id,product_id:req.params.id,target_price:target});}
  res.json({ok:true,message:'Price-drop alert set. We will email you when our checked price drops.'});
});
app.delete('/api/alerts/:id',needAuth,async(req,res)=>{
  if(pool)await q(`DELETE FROM alerts WHERE user_id=$1 AND product_id=$2`,[req.user.id,req.params.id]);
  else mem.alerts=mem.alerts.filter(a=>!(a.user_id===req.user.id&&a.product_id===req.params.id));
  res.json({ok:true,message:'Alert removed.'});
});
app.get('/api/reviews',async(req,res)=>{
  if(pool){const r=await q(`SELECT id,name,stars,text,created_at FROM reviews ORDER BY id DESC LIMIT 50`);
    return res.json({reviews:r});}
  res.json({reviews:mem.reviews.slice().reverse()});
});
app.post('/api/reviews',async(req,res)=>{
  const name=String(req.body.name||'').trim().slice(0,60);
  const text=String(req.body.text||'').trim().slice(0,600);
  const stars=Math.max(1,Math.min(5,parseInt(req.body.stars)||0));
  if(name.length<2||text.length<5||!stars)return res.status(400).json({error:'Name, stars and a short review are required'});
  if(pool){const r=await q(`INSERT INTO reviews(name,stars,text) VALUES($1,$2,$3)
    RETURNING id,name,stars,text,created_at`,[name,stars,text]);
    return res.json({ok:true,review:r[0]});}
  const review={id:mem.reviews.length+1,name,stars,text,created_at:new Date().toISOString()};
  mem.reviews.push(review); res.json({ok:true,review});
});
app.delete('/api/reviews/:id',needAuth,async(req,res)=>{
  if(req.user.email.toLowerCase()!==ADMIN_EMAIL)return res.status(403).json({error:'Admin only'});
  if(pool)await q(`DELETE FROM reviews WHERE id=$1`,[req.params.id]);
  else mem.reviews=mem.reviews.filter(r=>String(r.id)!==String(req.params.id));
  res.json({ok:true});
});
app.post('/api/support',async(req,res)=>{
  const email=(req.body.email||'').trim(),message=(req.body.message||'').trim().slice(0,2000);
  if(!validEmail(email)||!message)return res.status(400).json({error:'Enter your email and message'});
  if(pool)await q(`INSERT INTO support_msgs(email,message) VALUES($1,$2)`,[email,message]);
  else mem.support.push({email,message,created_at:new Date()});
  res.json({ok:true,message:'Message received. We reply by email.'});
});

app.get('/api/admin/stats',needAuth,async(req,res)=>{
  if(req.user.email.toLowerCase()!==ADMIN_EMAIL)
    return res.status(403).json({error:'Admin only'});
  const now=new Date(),mStart=new Date(now.getFullYear(),now.getMonth(),1),
        lStart=new Date(now.getFullYear(),now.getMonth()-1,1);
  let out;
  if(pool){
    const one=async(sql,p=[])=> (await q(sql,p))[0];
    out={
      total_users:(await one(`SELECT count(*)::int c FROM users`)).c,
      signups_this_month:(await one(`SELECT count(*)::int c FROM users WHERE created_at>=$1`,[mStart])).c,
      signups_last_month:(await one(`SELECT count(*)::int c FROM users WHERE created_at>=$1 AND created_at<$2`,[lStart,mStart])).c,
      clicks_this_month:await q(`SELECT store,product_id,count(*)::int c FROM clicks
        WHERE created_at>=$1 GROUP BY store,product_id ORDER BY c DESC`,[mStart]),
      clicks_last_month:await q(`SELECT store,product_id,count(*)::int c FROM clicks
        WHERE created_at>=$1 AND created_at<$2 GROUP BY store,product_id ORDER BY c DESC`,[lStart,mStart]),
      referred_users:(await one(`SELECT count(*)::int c FROM users WHERE referred_by IS NOT NULL`)).c,
      support_messages:await q(`SELECT email,message,created_at FROM support_msgs ORDER BY id DESC LIMIT 20`),
    };
  }else{
    const inM=(d,a,b)=>new Date(d)>=a&&(!b||new Date(d)<b);
    const grp=list=>{const m={};list.forEach(c=>{const k=c.store+'|'+c.product_id;
      m[k]=m[k]||{store:c.store,product_id:c.product_id,c:0};m[k].c++;});
      return Object.values(m).sort((a,b)=>b.c-a.c);};
    out={total_users:mem.users.length,
      signups_this_month:mem.users.filter(u=>inM(u.created_at,mStart)).length,
      signups_last_month:mem.users.filter(u=>inM(u.created_at,lStart,mStart)).length,
      clicks_this_month:grp(mem.clicks.filter(c=>inM(c.created_at,mStart))),
      clicks_last_month:grp(mem.clicks.filter(c=>inM(c.created_at,lStart,mStart))),
      referred_users:mem.users.filter(u=>u.referred_by).length,
      support_messages:mem.support.slice(-20).reverse()};
  }
  out.google_setup={configured:!!process.env.GOOGLE_CLIENT_ID,
    redirect_uri:(process.env.GOOGLE_REDIRECT_URI||((req.protocol)+'://'+req.get('host')+'/api/auth/google/callback'))};
  out.commission_note='Sales and commission are reported by Amazon Associates and Cuelinks in their own dashboards. daamkitna tracks clicks here; it does not invent sales numbers.';
  res.json(out);
});


app.get('/api/refer',needAuth,async(req,res)=>{
  const u=req.user;let joined;
  if(pool)joined=(await q(`SELECT count(*)::int c FROM users WHERE upper(referred_by)=upper($1)`,[u.ref_code]))[0].c;
  else joined=mem.users.filter(x=>(x.referred_by||'').toUpperCase()===u.ref_code.toUpperCase()).length;
  let daily=0,weekly=0,trend=[0,0,0,0,0,0,0];
  try{
    const rows=pool?await q(`SELECT created_at FROM users WHERE upper(referred_by)=upper($1)`,[u.ref_code])
      :mem.users.filter(x=>(x.referred_by||'').toUpperCase()===u.ref_code.toUpperCase());
    const now=Date.now();
    for(const r of rows){const t=new Date(r.created_at).getTime(),d=Math.floor((now-t)/864e5);
      if(d<1)daily++; if(d<7){weekly++;trend[6-d]++;}}
  }catch(e){}
  res.json({code:u.ref_code,join_path:'/join/'+u.ref_code,friends_joined:joined,
    coins_confirmed:joined*100,coins_pending:0,pending_friends:joined,
    coins_redeemable:0,coins_lifetime:joined*100,total_referrals:joined,
    total_purchases:0,daily_referrals:daily,weekly_referrals:weekly,weekly_trend:trend,
    rules:['100 daamkitna Coins when your friend joins with Google login.',
      'Bonus coins when your friend\'s first purchase through a daamkitna store link is confirmed by store commission.',
      'Coins will be redeemable for gift vouchers once the rewards programme launches and earnings allow. Coins have no cash value today.']});
});
app.get('/join/:code',(req,res)=>{
  const code=String(req.params.code||'').replace(/[^a-zA-Z0-9]/g,'').toUpperCase().slice(0,16);
  res.setHeader('Set-Cookie',`dk_ref=${code}; Path=/; Max-Age=${30*86400}; SameSite=Lax`);
  res.redirect('/?ref='+encodeURIComponent(code)+'&join=1');
});


// ---------- Google login config + One Tap (GIS ID token) ----------
async function findOrCreateUser(email){
  if(pool){const r=await q(`SELECT * FROM users WHERE email=$1`,[email]);let user=r[0];
    if(!user)user=(await q(`INSERT INTO users(email,ref_code) VALUES($1,$2) RETURNING *`,
      [email,crypto.randomBytes(3).toString('hex').toUpperCase()]))[0];
    return user;}
  let user=mem.users.find(u=>u.email===email);
  if(!user){user={id:crypto.randomUUID(),email,ref_code:crypto.randomBytes(3).toString('hex').toUpperCase(),created_at:new Date()};mem.users.push(user);}
  return user;
}
async function startSession(res,user){
  const tok=crypto.randomBytes(32).toString('hex');const exp=new Date(Date.now()+30*864e5);
  if(pool)await q(`INSERT INTO sessions VALUES($1,$2,$3)`,[sha(tok),user.id,exp]);
  else mem.sessions[sha(tok)]={user_id:user.id,expires:exp.getTime()};
  res.setHeader('Set-Cookie',`dk_session=${tok}; HttpOnly; Path=/; Max-Age=${30*86400}; SameSite=Lax${process.env.NODE_ENV==='production'?'; Secure':''}`);
}
app.get('/api/auth/config',(req,res)=>res.json({
  google:!!process.env.GOOGLE_CLIENT_ID,
  client_id:process.env.GOOGLE_CLIENT_ID||null}));
app.post('/api/auth/google/onetap',async(req,res)=>{
  try{
    if(!process.env.GOOGLE_CLIENT_ID)
      return res.status(501).json({error:'Google login setup is pending.'});
    const credential=String(req.body.credential||'');
    if(!credential)return res.status(400).json({error:'Missing Google credential'});
    const r=await fetch('https://oauth2.googleapis.com/tokeninfo?id_token='+encodeURIComponent(credential));
    const p=await r.json().catch(()=>({}));
    if(!r.ok||p.aud!==process.env.GOOGLE_CLIENT_ID)
      return res.status(401).json({error:'Google login could not be verified'});
    if(p.email_verified!=='true'&&p.email_verified!==true)
      return res.status(401).json({error:'Google email is not verified'});
    const email=(p.email||'').toLowerCase();
    if(!validEmail(email))return res.status(401).json({error:'No email from Google'});
    const user=await findOrCreateUser(email);
    await startSession(res,user);
    res.json({ok:true,email:user.email});
  }catch(e){console.error('[google-onetap]',e.message);
    res.status(500).json({error:'Google login failed'});}
});
// ---------- Google login (env-gated; needs OAuth web client) ----------
app.get('/api/auth/google',(req,res)=>{
  if(!process.env.GOOGLE_CLIENT_ID)
    return res.status(501).json({error:'Google login setup is pending.'});
  const redirect=process.env.GOOGLE_REDIRECT_URI||`${req.protocol}://${req.get('host')}/api/auth/google/callback`;
  const u=new URL('https://accounts.google.com/o/oauth2/v2/auth');
  u.searchParams.set('client_id',process.env.GOOGLE_CLIENT_ID);
  u.searchParams.set('redirect_uri',redirect);
  u.searchParams.set('response_type','code');
  u.searchParams.set('scope','openid email profile');
  u.searchParams.set('prompt','select_account');
  res.redirect(u.toString());
});
app.get('/api/auth/google/callback',async(req,res)=>{
  try{
    const redirect=process.env.GOOGLE_REDIRECT_URI||`${req.protocol}://${req.get('host')}/api/auth/google/callback`;
    const t=await fetch('https://oauth2.googleapis.com/token',{method:'POST',
      headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams({code:req.query.code,client_id:process.env.GOOGLE_CLIENT_ID,
        client_secret:process.env.GOOGLE_CLIENT_SECRET||'',redirect_uri:redirect,
        grant_type:'authorization_code'})});
    const td=await t.json(); if(!td.id_token) throw new Error('no id_token');
    const payload=JSON.parse(Buffer.from(td.id_token.split('.')[1],'base64url').toString());
    const email=(payload.email||'').toLowerCase(); if(!validEmail(email)) throw new Error('no email');
    let user;
    if(pool){const r=await q(`SELECT * FROM users WHERE email=$1`,[email]);user=r[0];
      if(!user)user=(await q(`INSERT INTO users(email,ref_code) VALUES($1,$2) RETURNING *`,
        [email,crypto.randomBytes(3).toString('hex').toUpperCase()]))[0];}
    else{user=mem.users.find(u=>u.email===email);
      if(!user){user={id:crypto.randomUUID(),email,ref_code:crypto.randomBytes(3).toString('hex').toUpperCase(),created_at:new Date()};mem.users.push(user);}}
    const tok=crypto.randomBytes(32).toString('hex');const exp=new Date(Date.now()+30*864e5);
    if(pool)await q(`INSERT INTO sessions VALUES($1,$2,$3)`,[sha(tok),user.id,exp]);
    else mem.sessions[sha(tok)]={user_id:user.id,expires:exp.getTime()};
    res.setHeader('Set-Cookie',`dk_session=${tok}; HttpOnly; Path=/; Max-Age=${30*86400}; SameSite=Lax${process.env.NODE_ENV==='production'?'; Secure':''}`);
    res.redirect('/?login=google');
  }catch(e){console.error('[google]',e.message);res.redirect('/?login=failed');}
});

// ---------- SEO: sitemap, robots, indexable pages ----------
const SEO_PAGES={
 'cheap-flights':['Cheap Flights — Compare Flight Prices','Compare flight fares across booking sites and find the lowest price before you book.'],
 'gift-cards':['Gift Cards — Top Brands in One Place','Buy gift cards for top Indian brands. Final offers are confirmed on the store page.'],
 'price-history':['Price History Tracker','Track price history for products on Amazon and Flipkart. See last month price vs now and set price-drop alerts.'],
 'verified-deals':['Verified Deals — Checked Prices','Hand-checked deals with prices verified on 9 Dec 2026. Lowest price first.'],
 'compare-hotels':['Compare Hotels — Find Best Hotel Prices','Compare hotel prices across booking sites before you book.'],
 'compare-grocery':['Compare Grocery Prices','Compare grocery prices across stores and buy at the lowest price.'],
 'compare-food':['Compare Food Delivery Prices','Check food delivery options and final prices on the store app before you order.'],
 'compare-cabs':['Compare Cab Fares','Compare cab fares across apps before you ride.'],
 'refer-and-win':['Refer & Win — daamkitna Coins','Invite friends to daamkitna. Earn 100 Coins when a friend joins, plus bonus coins on their first confirmed purchase.'],
 'contact':['Contact Us — Support','Have feedback? Contact the daamkitna team.'],
 'about':['About daamkitna','daamkitna helps you compare prices across stores and buy at the lowest price.'],
 'what-we-do':['What We Do','Price comparison, price history, alerts and deals across shopping, food, grocery, flights and hotels.'],
 'how-we-earn':['How We Earn','daamkitna is free for users. Stores may pay a commission on purchases made through store links, at no extra cost to you.'],
 'supported-stores':['Supported Stores','Stores compared on daamkitna include Amazon, Flipkart, Myntra, Meesho, Zomato, Swiggy and Blinkit.'],
 'advertise':['Advertise With Us','Partner with daamkitna to reach smart shoppers across India.'],
 'pricing-intelligence':['Pricing Intelligence','Price tracking and comparison tools for smart shopping decisions.'],
 'legal-terms':['Legal Terms','Terms of use for daamkitna.'],
 'privacy':['Privacy & Policies','How daamkitna handles your data.'],
 'amazon-quiz':['Amazon Quiz Answers','Daily quiz answers will be posted here once the programme starts.'],
 'goodies':['Goodies','Rewards and goodies for daamkitna users.'],
 'deals':['Deals — Checked Prices, Lowest First','Hand-checked deals with prices verified on 9 Dec 2026. Filter by discount and buy at the lowest price.'],
 'compare-products':['Compare Products — Lowest Price First','Compare product prices across Amazon, Flipkart and Myntra, lowest price first.'],
 'spend-lens':['Spend Lens — See Where Your Money Goes','Track your purchases category by category and spot overspending. Free, saved on your phone.'],
 'price-history-lens':['Price History Lens','Search a product or paste a store link to see its tracked price history before you buy.'],
 'set-price-alert':['Set a Price Drop Alert','Set your target price and get an email alert when our checked price drops.'],
 'onelist':['Onelist — Your Wishlist','Your saved products in one list, with the lowest checked price for each.'],
 'smartphones':['Smartphones — View All, Lowest Price First','Every checked smartphone listing, one card per store, lowest price first.'],
 'lens':['daamkitna Lens — Shop Top Brands','Open Amazon, Flipkart, Myntra, Ajio, Meesho and more top brands from one place.'],
 'smartphones-electronics':['Smartphones & Electronics — Best Prices','Compare smartphone and electronics prices across stores, lowest first.'],
 'jeans':['Jeans — View All, Lowest Price First','Every checked jeans listing across Amazon, Flipkart, Myntra, Ajio and Meesho, one card per store, lowest first.'],
 't-shirts':['T-Shirts — View All, Lowest Price First','Every checked T-shirt listing, one card per store, lowest price first.'],
 'food':['Food & Biryani — View All','Checked biryani and pizza prices on Zomato, Swiggy and Domino\'s. Food prices vary by area and restaurant.'],
 'earbuds':['Earbuds & Headphones — View All','Every checked earbuds listing, one card per store, lowest first.'],
 'home-kitchen':['Home & Kitchen — View All','Checked air fryer and kitchen listings, one card per store, lowest first.'],
};
app.get('/robots.txt',(req,res)=>{res.type('text/plain').send(
 `User-agent: *\nAllow: /\nSitemap: ${req.protocol}://${req.get('host')}/sitemap.xml\n`);});
app.get('/sitemap.xml',(req,res)=>{
  const base=`${req.protocol}://${req.get('host')}`;
  const urls=['/',...Object.keys(SEO_PAGES).map(k=>'/'+k),
    ...PRODUCTS.map(p=>'/product/'+p.id)];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u=>`<url><loc>${base}${u}</loc></url>`).join('\n')}
</urlset>`);});
function seoPage(req,res,title,desc,body){
  const url=`${req.protocol}://${req.get('host')}${req.path}`;
  res.type('html').send(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | daamkitna</title><meta name="description" content="${desc}">
<meta property="og:title" content="${title} | daamkitna">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website"><meta property="og:url" content="${url}">
<meta name="cuelinks-verification" content="VERIFY-CL-ELRD1M">
<meta name="cuelinks-verification" content="VERIFY-CL-ALOQNK">
<link rel="icon" href="/icon-192.png">
<style>body{font-family:system-ui;margin:0;background:#f7f6ff;color:#171238}
header{background:#fff;padding:14px 18px;display:flex;gap:10px;align-items:center}
.logo{width:40px;height:40px;background:#5146d8;border-radius:11px;color:#fff;font-weight:800;font-size:26px;display:grid;place-items:center}
main{max-width:860px;margin:20px auto;background:#fff;border-radius:20px;padding:24px}
a{color:#5146d8;font-weight:700}.card{border:1px solid #eee;border-radius:14px;padding:14px;margin:10px 0}
footer{background:#171238;color:#ddd;padding:24px;margin-top:30px;font-size:14px}</style></head>
<body><header><div class="logo">d</div><b style="font-size:22px">daamkitna</b>
<span style="flex:1"></span><a href="/">Home</a></header><main>${body}</main>
<footer><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:18px;max-width:860px;margin:0 auto">
<div><b style="color:#fff">Price History</b><br><a href="/price-history" style="color:#ddd">Amazon price history</a><br><a href="/price-history" style="color:#ddd">Flipkart price history</a><br><a href="/deals" style="color:#ddd">Biggest price drops</a></div>
<div><b style="color:#fff">Compare Prices</b><br><a href="/smartphones" style="color:#ddd">Smartphones</a><br><a href="/compare-products" style="color:#ddd">All products</a><br><a href="/cheap-flights" style="color:#ddd">Flights</a><br><a href="/food" style="color:#ddd">Food &amp; Biryani</a><br><a href="/jeans" style="color:#ddd">Jeans</a><br><a href="/t-shirts" style="color:#ddd">T-Shirts</a><br><a href="/earbuds" style="color:#ddd">Earbuds</a></div>
<div><b style="color:#fff">Deals &amp; Tools</b><br><a href="/deals" style="color:#ddd">Today's deals</a><br><a href="/lens" style="color:#ddd">Lens — top brands</a><br><a href="/set-price-alert" style="color:#ddd">Price alerts</a><br><a href="/gift-cards" style="color:#ddd">Gift Cards</a></div>
<div><b style="color:#fff">Company</b><br><a href="/about" style="color:#ddd">About</a><br><a href="/refer-and-win" style="color:#ddd">Refer &amp; Win</a><br><a href="/how-we-earn" style="color:#ddd">How We Earn</a><br><a href="/contact" style="color:#ddd">Contact Us</a></div>
</div><div style="max-width:860px;margin:18px auto 0;display:flex;gap:8px;flex-wrap:wrap">
<span class="mf-pill" style="border:1px solid #555;border-radius:99px;padding:6px 14px">🇮🇳 India (INR ₹)</span>
<span class="mf-pill" style="border:1px solid #555;border-radius:99px;padding:6px 14px">🇮🇳 English</span><a href="https://www.instagram.com/daamkitna" style="border:1px solid #555;border-radius:99px;padding:6px 14px;color:#ddd;text-decoration:none">Instagram</a><a href="https://youtube.com/@daamkitna" style="border:1px solid #555;border-radius:99px;padding:6px 14px;color:#ddd;text-decoration:none">YouTube</a><a href="https://wa.me/916913229920" style="border:1px solid #555;border-radius:99px;padding:6px 14px;color:#ddd;text-decoration:none">WhatsApp</a></div>
<div style="max-width:860px;margin:20px auto 0;display:flex;gap:16px;flex-wrap:wrap;align-items:center;background:#221a52;border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:16px">
<img src="/img/inline-72e1848198.png" alt="QR code to open daamkitna on your phone" width="104" height="104" loading="lazy" style="border-radius:10px;background:#fff">
<div><b style="color:#fff">Install the daamkitna app — free web app (PWA)</b>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
<a href="/" style="background:#5146d8;color:#fff;border-radius:12px;padding:10px 16px;text-decoration:none;line-height:1.25"><small style="display:block;font-weight:600;opacity:.85">Android · free web app</small>Install on Home Screen</a>
<a href="/" style="background:#5146d8;color:#fff;border-radius:12px;padding:10px 16px;text-decoration:none;line-height:1.25"><small style="display:block;font-weight:600;opacity:.85">iPhone · free web app</small>Add via Share Menu</a></div>
<small style="display:block;margin-top:9px">Honest note: there is no Play Store or App Store listing yet — install from the homepage, free.</small></div></div>
<p style="max-width:860px;margin:14px auto 0">daamkitna by Sahil Khan · Free for everyone · Prices checked on the date shown — confirm final price on the store page.</p></footer>
<script src="/i18n.js?v=20261210l" defer></script>
<script>var cId='341270';(function(d,t){var s=d.createElement(t);s.async=true;
s.src='https://cdn0.cuelinks.com/js/cuelinksv2.js';
d.getElementsByTagName(t)[0].parentNode.appendChild(s);}(document,'script'));</script>
</body></html>`);
}
for(const [slug,[title,desc]] of Object.entries(SEO_PAGES)){
  app.get('/'+slug,(req,res)=>{
    let extra='';
    if(slug==='cheap-flights')extra='<div id="dkTool" data-tool="compare-search" data-kind="flights"></div><script src="/tools.js?v=20261210l" defer></script>';
    else if(slug==='gift-cards'){
      const GC=[['Amazon','ecom'],['Flipkart','ecom'],['Croma','ecom'],['Myntra','fashion'],['Ajio','fashion'],['Zomato','food'],['Swiggy','food'],['Blinkit','groceries'],['MakeMyTrip','travel'],['Goibibo','travel'],['Nykaa','health'],['Snapdeal','shopping'],['Meesho','shopping'],['Tata CLiQ','shopping']];
      const cats=[['all','All top brands'],['food','Food & dining'],['fashion','Fashion'],['travel','Travel'],['ecom','E-Commerce & Tech'],['groceries','Groceries'],['health','Health & Wellness'],['shopping','Shopping']];
      extra='<div style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0">'+cats.map(([v,t])=>
        `<button type="button" class="dk-gcat" data-gcat="${v}" style="border:1.5px solid #dfe3f2;background:#fff;border-radius:999px;padding:9px 16px;font:inherit;font-weight:700;cursor:pointer">${t}</button>`).join('')+'</div>'
       +GC.map(([b,cat])=>`<div class="card dk-gcard" data-cat="${cat}">${storeLogo(b,34)} <b>${b} Gift Card</b> — <span style="color:#0a8a5f;font-weight:800">Check live offer</span> · <a href="${storeUrl(b,'gift card')}" rel="nofollow sponsored noopener">Check on ${b} →</a></div>`).join('')
       +'<p>We do not list a discount % or cashback we have not checked. Any live offer, denomination and terms are confirmed on the brand page before you buy.</p>'
       +`<script>(function(){function show(cat){document.querySelectorAll('.dk-gcard').forEach(function(c){c.style.display=(cat==='all'||c.dataset.cat===cat)?'':'none';});
         document.querySelectorAll('.dk-gcat').forEach(function(b){var on=b.dataset.gcat===cat;b.style.background=on?'#5146d8':'#fff';b.style.color=on?'#fff':'#171238';b.style.borderColor=on?'#5146d8':'#dfe3f2';});}
        document.querySelectorAll('.dk-gcat').forEach(function(b){b.onclick=function(){show(b.dataset.gcat);};});
        show(new URLSearchParams(location.search).get('cat')||'all');})();</script>`;}
    else if(['compare-hotels','compare-grocery','compare-food','compare-cabs'].includes(slug)){
      const kind=slug.replace('compare-','');
      extra='<div id="dkTool" data-tool="compare-search" data-kind="'+kind+'"></div><script src="/tools.js?v=20261210l" defer></script>';
      if(slug==='compare-food'){
        const items=PRODUCTS.filter(p=>p.cat==='Food & Biryani');
        const listings=items.flatMap(p=>p.stores.map(([store,price])=>({p,store,price}))).sort((a,b)=>a.price-b.price);
        extra+=CARD_CSS+`<h2>Checked food prices — lowest first</h2><p><b>${listings.length} food listings</b> from ${items.length} dishes. <b>Food prices vary by area, restaurant/outlet, size and offers; delivery and taxes may be extra.</b></p><div class="dk-grid">${listings.map(x=>listingCard(x.p,x.store,x.price)).join('')}</div>`;
      }
    }

    const pCard=p=>`<div class="card" data-off="${offPct(p)??0}"><img src="${p.img}" alt="${p.name}" style="width:84px;height:84px;object-fit:contain;vertical-align:middle">
      <a href="/product/${p.id}">${p.name}</a> — <b>₹${lowest(p).toLocaleString('en-IN')}</b>
      ${offPct(p)?`<span style="color:#0a8a5f;font-weight:800">${offPct(p)}% off MRP</span>`:''}
      <br><small>${storeLogo(p.stores.slice().sort((a,b)=>a[1]-b[1])[0][0],20)} Lowest at ${p.stores.slice().sort((a,b)=>a[1]-b[1])[0][0]} · checked 9 Dec 2026 · confirm final price on store page</small></div>`;
    if(slug==='deals'){
      const listings=PRODUCTS.flatMap(p=>p.stores.map(([store,price])=>({p,store,price})))
        .sort((a,b)=>dealScore(b.p).score-dealScore(a.p).score||a.price-b.price);
      extra=CARD_CSS+`<p>${listings.length} checked listings · one card per store · Deal Score from checked MRP discount + store spread (tracking is new, score gets sharper daily). No invented ratings — real ratings are on the store page.</p>`
      +sortBar(listings)
      +`<div class="dk-grid" id="dkGrid">${listings.map(x=>listingCard(x.p,x.store,x.price)).join('')}</div>`+SORT_JS;
    }
    else if(slug==='compare-products')extra=`<form action="/compare-products" method="get">
      <input name="q" placeholder="Search products, e.g. Tshirt" value="${(req.query.q||'').replace(/"/g,'&quot;')}"
       style="width:100%;box-sizing:border-box;border:1.5px solid #dfe3f2;border-radius:14px;padding:14px;font:inherit">
      <button style="background:#5146d8;color:#fff;border:0;border-radius:999px;padding:13px 24px;font-weight:800;margin-top:10px;cursor:pointer">Compare Prices</button></form>`
      +searchProducts(req.query.q||'')
        .sort((a,b)=>lowest(a)-lowest(b)).map(pCard).join('')
      +'<p>Prices checked 9 Dec 2026, lowest first. Confirm the final price on the store page.</p>';
    else if(slug==='smartphones'||slug==='smartphones-electronics'){
      const phones=PRODUCTS.filter(p=>p.cat==='Smartphones');
      const listings=phones.flatMap(p=>p.stores.map(([store,price])=>({p,store,price}))).sort((a,b)=>a.price-b.price);
      extra=CARD_CSS+`<p><b>${listings.length} phone listings</b> from ${phones.length} phones — same phone appears as a separate card for every store where we checked its price, lowest first.</p>`
      +sortBar(listings)
      +`<div class="dk-grid" id="dkGrid">${listings.map(x=>listingCard(x.p,x.store,x.price)).join('')}</div>`+SORT_JS;
    }
    else if(['jeans','t-shirts','food','earbuds','home-kitchen'].includes(slug)){
      const catMap={jeans:'Fashion & Jeans','t-shirts':'Fashion & T-Shirts',food:'Food & Biryani',earbuds:'Headphones & Earbuds','home-kitchen':'Home & Kitchen'};
      const items=PRODUCTS.filter(p=>p.cat===catMap[slug]);
      const listings=items.flatMap(p=>p.stores.map(([store,price])=>({p,store,price}))).sort((a,b)=>a.price-b.price);
      extra=CARD_CSS+`<p><b>${listings.length} listings</b> from ${items.length} products — one card per platform listing, lowest price first.${slug==='food'?' <b>Food prices vary by area, restaurant/outlet, size and offers; delivery and taxes may be extra.</b>':''}</p>`
      +sortBar(listings)
      +`<div class="dk-grid" id="dkGrid">${listings.map(x=>listingCard(x.p,x.store,x.price)).join('')}</div>`+SORT_JS;
    }
    else if(slug==='lens'){
      const brands=[['Amazon','amazon.in'],['Flipkart','flipkart.com'],['Myntra','myntra.com'],['Ajio','ajio.com'],['Meesho','meesho.com'],['Snapdeal','snapdeal.com'],['Nykaa','nykaa.com'],['Croma','croma.com'],['Reliance Digital','reliancedigital.in'],['Tata CLiQ','tatacliq.com'],['Zomato','zomato.com'],['Swiggy','swiggy.com'],['Blinkit','blinkit.com'],['MakeMyTrip','makemytrip.com'],['Goibibo','goibibo.com']];
      extra=CARD_CSS+`<p>Pick a brand — Lens opens the store. Buy through daamkitna links and the store may pay us a commission at no extra cost to you.</p>
      <div class="dk-grid">${brands.map(([b])=>`<a class="dk-card" href="${storeUrl(b,'')==='#'?'https://www.google.com/search?q='+encodeURIComponent(b):storeUrl(b,'best deals')}" target="_blank" rel="nofollow sponsored noopener" style="text-decoration:none;color:inherit;text-align:center;padding:22px 10px">
        ${storeLogo(b,56)}
        <div style="font-weight:900;margin-top:10px">${b}</div><small style="color:#5146d8;font-weight:800">Shop on ${b} →</small></a>`).join('')}</div>
      <p style="color:#5b5f7d">More brands join Lens as store approvals come in.</p>`;
    }
    else if(slug==='spend-lens')extra='<div id="dkTool" data-tool="spend-lens"></div><script src="/tools.js?v=20261210l" defer></script>';
    else if(slug==='price-history-lens')extra='<div id="dkTool" data-tool="price-history-lens"></div><script src="/tools.js?v=20261210l" defer></script>';
    else if(slug==='set-price-alert')extra='<div id="dkTool" data-tool="set-price-alert"></div><script src="/tools.js?v=20261210l" defer></script>';
    else if(slug==='onelist')extra='<div id="dkTool" data-tool="onelist"></div><script src="/tools.js?v=20261210l" defer></script>';
    else if(slug==='refer-and-win')extra=`
    <style>.rf-hero{background:linear-gradient(135deg,#5146d8,#7b5cff);color:#fff;border-radius:20px;padding:22px}
    .rf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin:14px 0}
    .rf-stat{border:1px solid #e7e4ff;border-radius:16px;padding:16px;background:#fbfaff}.rf-stat b{font-size:26px;display:block}
    .rf-btn{display:inline-block;background:#ffd23e;color:#171238;font-weight:900;border:0;border-radius:99px;padding:12px 22px;cursor:pointer;text-decoration:none}
    .rf-in{width:100%;box-sizing:border-box;border:1.5px solid #dfe3f2;border-radius:12px;padding:13px;font:inherit;margin:10px 0}
    details{border:1px solid #e7e4ff;border-radius:14px;padding:12px 16px;margin:8px 0}summary{font-weight:800;cursor:pointer}</style>
    <div class="rf-hero"><h2 style="margin:0 0 6px">Join the daamkitna Refer Club</h2>
    <p style="margin:0;opacity:.92">Share your link. Earn <b>100 Coins</b> when a friend joins, plus bonus Coins on their first confirmed purchase. Free forever — no subscription.</p>
    <div id="rfBox" style="margin-top:14px"><p>Loading your dashboard…</p></div></div>
    <h2>Your Coins</h2>
    <div class="rf-grid">
      <div class="rf-stat"><b id="rfRedeem">—</b>Redeemable Coins</div>
      <div class="rf-stat"><b id="rfPending">—</b>Pending Coins</div>
      <div class="rf-stat"><b id="rfLife">—</b>Lifetime Coins</div>
      <div class="rf-stat"><button class="rf-btn" id="rfClaim">Claim</button><div style="margin-top:8px;color:#5b5f7d;font-size:13px" id="rfClaimNote">Redemption opens when the rewards programme launches and earnings allow. Coins have no cash value today.</div></div>
    </div>
    <h2>Your Referral Stats</h2>
    <div class="rf-grid">
      <div class="rf-stat"><b id="rfTotal">—</b>Total Referrals</div>
      <div class="rf-stat"><b id="rfPurch">—</b>Total Purchases</div>
      <div class="rf-stat"><b id="rfDaily">—</b>Daily Referrals</div>
      <div class="rf-stat"><b id="rfWeekly">—</b>Weekly Referrals</div>
      <div class="rf-stat"><b id="rfLifeRef">—</b>Lifetime Referrals</div>
    </div>
    <h3>Weekly trend</h3><div id="rfTrend" style="display:flex;gap:8px;align-items:flex-end;height:90px"></div>
    <p style="color:#5b5f7d;font-size:13px">Friends who joined with your link, last 7 days. Real numbers from your account — nothing invented.</p>
    <h2>How it Works</h2>
    <div class="rf-grid">
      <div class="rf-stat"><b>1</b>Share your invite link on WhatsApp or anywhere.</div>
      <div class="rf-stat"><b>2</b>Your friend joins free with Google login — you get 100 Coins.</div>
      <div class="rf-stat"><b>3</b>Bonus Coins when their first purchase through a daamkitna store link is confirmed.</div>
    </div>
    <h2>Terms</h2>
    <ul>
      <li>Your referral link sets a <b>30-day cookie</b> — a friend who joins within 30 days counts as your referral.</li>
      <li>Purchase bonus Coins stay <b>pending for at least 7 days</b> and confirm only after the store confirms commission (returns/cancellations do not count).</li>
      <li><b>Self-referral is banned</b> — inviting your own second email, fake accounts or bots cancels all Coins.</li>
      <li>Coins are not cash. They redeem for gift vouchers once the rewards programme launches and earnings allow.</li>
      <li>daamkitna can change Coin values with notice on this page; already-confirmed Coins are honoured.</li>
    </ul>
    <h2>FAQ</h2>
    <details><summary>How many Coins do I get per friend?</summary><p>100 Coins when your friend joins with Google login, plus bonus Coins on their first confirmed purchase.</p></details>
    <details><summary>When can I redeem Coins?</summary><p>When the rewards programme launches and earnings allow. Until then Coins are tracked honestly in your dashboard and have no cash value.</p></details>
    <details><summary>Why are my Coins pending?</summary><p>Purchase Coins wait at least 7 days for the store to confirm the order and commission.</p></details>
    <details><summary>Can I refer myself?</summary><p>No. Self-referral and fake accounts are banned and cancel all Coins.</p></details>
    <script>
    (async function(){
      var box=document.getElementById('rfBox');
      try{
        var r=await fetch('/api/refer'); if(!r.ok)throw 0; var d=await r.json();
        var link=location.origin+d.join_path;
        var msg=encodeURIComponent('Join daamkitna free — compare prices across Amazon, Flipkart, Myntra and buy at the lowest: '+link);
        box.innerHTML='<b>Your invite code: '+d.code+'</b><input class="rf-in" readonly value="'+link+'">'
         +'<button class="rf-btn" onclick="navigator.clipboard.writeText(\\''+link+'\\');this.textContent=\\'Copied ✓\\'">Copy Link</button> '
         +'<a class="rf-btn" style="background:#25d366;color:#fff" target="_blank" rel="noopener" href="https://wa.me/?text='+msg+'">Share on WhatsApp</a> '
         +(navigator.share?'<button class="rf-btn" id="rfShare" type="button">Share…</button>':'');
        var sh=document.getElementById('rfShare');
        if(sh)sh.onclick=function(){navigator.share({title:'daamkitna — Before You Buy',text:'Join daamkitna free — compare prices and buy at the lowest',url:link}).catch(function(){});};
        var set=function(id,v){document.getElementById(id).textContent=v;};
        set('rfRedeem',d.coins_redeemable);set('rfPending',d.coins_pending);set('rfLife',d.coins_lifetime);
        set('rfTotal',d.total_referrals);set('rfPurch',d.total_purchases);set('rfDaily',d.daily_referrals);
        set('rfWeekly',d.weekly_referrals);set('rfLifeRef',d.total_referrals);
        var mx=Math.max.apply(null,d.weekly_trend.concat([1]));
        document.getElementById('rfTrend').innerHTML=d.weekly_trend.map(function(v,i){
          return '<div style="flex:1;text-align:center"><div style="background:#5146d8;border-radius:8px 8px 0 0;height:'+Math.max(6,v/mx*64)+'px"></div><small>'+v+'</small></div>';}).join('');
      }catch(e){
        box.innerHTML='<a class="rf-btn" href="/?join=1">Login to get your invite link</a><p style="opacity:.92">Your dashboard, Coins and stats appear here after login.</p>';
        ['rfRedeem','rfPending','rfLife','rfTotal','rfPurch','rfDaily','rfWeekly','rfLifeRef'].forEach(function(id){document.getElementById(id).textContent='0';});
        document.getElementById('rfTrend').innerHTML='<p style="color:#5b5f7d">Login to see your weekly trend.</p>';
      }
      document.getElementById('rfClaim').onclick=function(){
        document.getElementById('rfClaimNote').textContent='Nothing to claim yet — redemption opens when the rewards programme launches. Your Coins stay safe in your dashboard.';};
    })();
    </script>`;

    else if(slug==='contact')extra=`
      <style>
      .dk-sup-eyebrow{letter-spacing:.22em;font-weight:800;color:#5146d8;font-size:13px;margin:0}
      .dk-sup-h{font-size:clamp(28px,6vw,40px);margin:8px 0 6px;color:#171238}
      .dk-sup-sub{color:#5b5f7d;margin:0 0 22px}
      .dk-sup-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
      .dk-sup-card{border:1px solid #e7e4ff;background:#fbfaff;border-radius:18px;padding:20px}
      .dk-sup-ic{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;font-size:22px;margin-bottom:12px}
      .dk-sup-card h3{margin:0 0 6px;font-size:19px;color:#171238}
      .dk-sup-card p{color:#5b5f7d;font-size:14px;line-height:1.55;margin:0 0 14px}
      .dk-sup-btn{display:inline-block;padding:11px 18px;border-radius:999px;font-weight:800;text-decoration:none;font-size:14px}
      .dk-wa{background:#25d366;color:#fff!important}
      .dk-mail{background:#5146d8;color:#fff!important}
      .dk-live{background:#fff;color:#5146d8!important;border:2px solid #5146d8}
      .dk-sup-form{margin-top:26px;border:1px solid #e7e4ff;border-radius:18px;padding:20px;background:#fff}
      .dk-sup-form h3{margin:0 0 4px;color:#171238}
      .dk-sup-form label{display:block;font-weight:700;font-size:14px;margin:14px 0 6px;color:#171238}
      .dk-sup-form input,.dk-sup-form textarea{width:100%;box-sizing:border-box;border:1px solid #d9d5f5;border-radius:12px;padding:12px 14px;font:inherit;font-size:15px}
      .dk-sup-form button{margin-top:16px;background:#5146d8;color:#fff;border:0;border-radius:999px;padding:13px 26px;font-weight:800;font-size:15px;cursor:pointer}
      .dk-wa-float{position:fixed;right:18px;bottom:18px;width:58px;height:58px;border-radius:50%;background:#25d366;display:grid;place-items:center;box-shadow:0 8px 24px rgba(0,0,0,.28);z-index:50}
      .dk-wa-float svg{width:30px;height:30px;fill:#fff}
      </style>
      <p class="dk-sup-eyebrow">SUPPORT</p>
      <h1 class="dk-sup-h">Have feedback? Contact Us</h1>
      <p class="dk-sup-sub">Questions about prices, alerts, Refer &amp; Win or your account? Pick whichever way is easiest — we are happy to help.</p>
      <div class="dk-sup-grid">
        <div class="dk-sup-card">
          <div class="dk-sup-ic" style="background:#ece9ff">✉️</div>
          <h3>Mail Us</h3>
          <p><a href="mailto:support@daamkitna.com">support@daamkitna.com</a><br>
          Best for detailed issues, screenshots and order details. This mailbox activates with the daamkitna.com domain — until then, WhatsApp or the form below reaches us fastest.</p>
          <a class="dk-sup-btn dk-mail" href="mailto:support@daamkitna.com">Send Email</a>
        </div>
        <div class="dk-sup-card">
          <div class="dk-sup-ic" style="background:#dcf8e8">💬</div>
          <h3>WhatsApp Chat</h3>
          <p>Chat with us on WhatsApp at <b>+91 69132 29920</b>. Fastest way to reach the daamkitna team.</p>
          <a class="dk-sup-btn dk-wa" href="https://wa.me/916913229920?text=Hi%20daamkitna%2C%20I%20need%20help" target="_blank" rel="noopener">Chat on WhatsApp</a>
        </div>
        <div class="dk-sup-card">
          <div class="dk-sup-ic" style="background:#fff3d6">🎧</div>
          <h3>Live Chat</h3>
          <p>Our live chat runs on WhatsApp and the support form below — send a message and we will reply as soon as we can. No fake chat window, a real person reads every message.</p>
          <a class="dk-sup-btn dk-live" href="https://wa.me/916913229920?text=Hi%20daamkitna%2C%20I%20need%20help" target="_blank" rel="noopener">Start Chat</a>
        </div>
      </div>
      <form class="dk-sup-form" id="dkSupportForm">
        <h3>Send us a message</h3>
        <p style="color:#5b5f7d;margin:0">Tell us what happened and we will reply by email.</p>
        <label for="dkSupEmail">Your email</label>
        <input id="dkSupEmail" name="email" type="email" required placeholder="you@example.com" autocomplete="email">
        <label for="dkSupMsg">Message</label>
        <textarea id="dkSupMsg" name="message" rows="5" required maxlength="2000" placeholder="How can we help?"></textarea>
        <button type="submit">Send Message</button>
        <p id="dkSupStatus" role="status" style="font-weight:700;color:#5146d8"></p>
      </form>
      <a class="dk-wa-float" href="https://wa.me/916913229920?text=Hi%20daamkitna%2C%20I%20need%20help" target="_blank" rel="noopener" aria-label="Chat with daamkitna on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.4.7 4.7 2 6.7L4.6 28l6.6-1.7c1.5.8 3.1 1.2 4.8 1.2 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.7c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.2.8.9-3.1-.2-.3c-.9-1.4-1.4-3-1.4-4.7C7.5 11.1 11.3 7.3 16 7.3s8.5 3.8 8.5 8.5-3.8 8.9-8.5 8.9zm4.7-6.3c-.3-.1-1.5-.8-1.8-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-2.3-1.1-3.8-2.5-4.8-4.2-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.9 1.1 2.2 2.5 3.9 4.6 5.3 1.7 1.1 2.4 1.3 3.2 1.4.5.1 1.5.1 2.1-.5.5-.6.9-1.3.8-1.6-.1-.2-.3-.3-.6-.4z"/></svg>
      </a>
      <script>
      document.getElementById('dkSupportForm').addEventListener('submit',async function(e){
        e.preventDefault();
        var st=document.getElementById('dkSupStatus');st.textContent='Sending…';
        try{
          var r=await fetch('/api/support',{method:'POST',headers:{'Content-Type':'application/json'},
            body:JSON.stringify({email:document.getElementById('dkSupEmail').value,
              message:document.getElementById('dkSupMsg').value})});
          var j=await r.json().catch(function(){return{}});
          st.textContent=r.ok?'Message received. We reply by email. Thank you!':(j.error||'Could not send — please try WhatsApp.');
          if(r.ok)e.target.reset();
        }catch(err){st.textContent='Could not send — please try WhatsApp.';}
      });
      </script>`;
    else if(slug==='legal-terms')extra=`<p>daamkitna is a free price-comparison service. Prices shown are checked on the date mentioned and can change on the store's own page — always confirm the final price before you pay. Purchases happen on the store's website, under that store's terms. daamkitna Coins have no cash value until a rewards programme is announced.</p>`;
    else if(slug==='privacy')extra=`<p>We store your email for Google login, your alerts, wishlist, referrals and support messages. We never ask for your OTP, password, card or bank details. You can ask us to delete your data through Support.</p>`;
    else if(slug==='about'||slug==='what-we-do')extra=`<p>daamkitna compares prices across shopping, food, grocery, flight and hotel apps so you can buy at the lowest price. Price tracking started on 9 Dec 2026 and grows with every check.</p>`;
    else if(slug==='how-we-earn')extra=`<p>daamkitna is free for everyone — no subscription. When you buy through a store link on daamkitna, the store may pay us a commission. It never changes the price you pay.</p>`;
    else if(slug==='price-history')extra='<div id="dkTool" data-tool="price-history-lens"></div><script src="/tools.js?v=20261210l" defer></script><p>Tracking started 9 Dec 2026 — graphs grow with every daily check. We never invent old prices.</p>';
    else if(slug==='verified-deals'){
      const listings=PRODUCTS.flatMap(p=>p.stores.map(([store,price])=>({p,store,price}))).sort((a,b)=>dealScore(b.p).score-dealScore(a.p).score||a.price-b.price).slice(0,24);
      extra=CARD_CSS+`<p>Top checked listings by Deal Score. <a href="/deals">See all checked listings →</a></p><div class="dk-grid">${listings.map(x=>listingCard(x.p,x.store,x.price)).join('')}</div>`;
    }
    else if(slug==='supported-stores'){
      const stores=['Amazon','Flipkart','Myntra','Ajio','Meesho','Snapdeal','Nykaa','Croma','Reliance Digital','Tata CLiQ','Zomato','Swiggy',"Domino's",'Blinkit','Pizza Hut','MakeMyTrip','Goibibo'];
      extra=CARD_CSS+`<div class="dk-grid">${stores.map(b=>`<a class="dk-card" href="${storeUrl(b,'best deals')}" target="_blank" rel="nofollow sponsored noopener" style="text-decoration:none;color:inherit;text-align:center;padding:22px 10px">${storeLogo(b,56)}<div style="font-weight:900;margin-top:10px">${b}</div><small style="color:#5146d8;font-weight:800">Shop on ${b} →</small></a>`).join('')}</div>`;
    }
    else if(slug==='advertise')extra='<p>daamkitna helps shoppers compare prices before they buy. For partnership or advertising, contact us through <a href="/contact">Support</a>.</p>';
    else if(slug==='pricing-intelligence')extra='<p>Our price checks are recorded with the date shown on every card, and price history grows from real daily checks starting 9 Dec 2026. For business enquiries, contact us through <a href="/contact">Support</a>.</p>';
    else if(slug==='amazon-quiz')extra='<p>Amazon quiz answers change daily and are confirmed inside the Amazon app. Open Amazon from <a href="/lens">Lens</a> to play today\'s quiz.</p>';
    else if(slug==='goodies')extra='<p>Goodies and rewards launch with the Refer &amp; Win programme. <a href="/refer-and-win">Join the Refer Club →</a></p>';
    else if(!extra)extra='<p><a href="/deals">See today\'s checked deals →</a></p>';
    seoPage(req,res,title,desc,slug==='contact'?extra:`<h1>${title}</h1><p>${desc}</p>${extra}`);
  });
}
app.get('/product/:id',async(req,res)=>{
  const p=PRODUCTS.find(x=>x.id===req.params.id);
  if(!p)return res.status(404).send('Not found');
  let history;
  if(pool)history=await q(`SELECT store,price,checked_on FROM price_history WHERE product_id=$1 ORDER BY checked_on`,[p.id]).catch(()=>[]);
  else history=mem.history.filter(h=>h.product_id===p.id);
  const byDate={};
  for(const h of history){const d=String(h.checked_on).slice(0,10);byDate[d]=Math.min(byDate[d]??1e18,h.price);}
  const points=Object.entries(byDate).sort().map(([date,price])=>({date,price}));
  if(!points.length)points.push({date:p.checked||CHECKED,price:lowest(p)});
  const candles=points.map((pt,i)=>{const prev=i?points[i-1].price:pt.price;
    return {date:pt.date,open:prev,close:pt.price,high:Math.max(prev,pt.price),low:Math.min(prev,pt.price)};});
  const checkedRows=p.stores.slice().sort((a,b)=>a[1]-b[1]);
  const rows=displayStores(p);
  const priced=rows.filter(r=>r.price);
  const hiPrice=Math.max(...priced.map(r=>r.price)), loPrice=Math.min(...priced.map(r=>r.price));
  const storeBg={Amazon:'#131921',Flipkart:'#2874f0',Myntra:'#ff3f6c',Ajio:'#2c4152',Meesho:'#9f2089',Snapdeal:'#e40046',Nykaa:'#fc2779',Croma:'#00b9a3','Reliance Digital':'#e42529','Tata CLiQ':'#da1c5c'};
  const table=rows.map((r,i)=>{
    let right;
    if(r.price){
      const pct=r.price===loPrice
        ? (hiPrice>loPrice?`<span style="color:#0a8a5f;font-weight:800;font-size:13px">${Math.round((hiPrice-loPrice)/hiPrice*100)}% Cheaper</span>`:'<span style="color:#0a8a5f;font-weight:800;font-size:13px">Lowest price</span>')
        : `<span style="color:#e23744;font-weight:800;font-size:13px">${Math.round((r.price-loPrice)/loPrice*100)}% Higher</span>`;
      right=`<span style="text-align:right"><b style="font-size:20px">₹${r.price.toLocaleString('en-IN')}</b><br>${pct}</span>`;
    } else right='<span style="text-align:right;color:#5146d8;font-weight:800">Check<br>price</span>';
    return `<a href="/go/${p.id}/${encodeURIComponent(r.store)}" rel="nofollow sponsored noopener" style="display:flex;align-items:center;gap:12px;padding:14px 12px;margin:8px 0;background:#fff;border:1.5px solid ${r.price===loPrice?'#0a8a5f':'#e7e4ff'};border-radius:16px;text-decoration:none;color:#14112e">
      ${storeLogo(r.store,44)}
      <span style="flex:1;min-width:0"><b style="font-size:17px">${r.store}</b>${r.price===loPrice?' <span style="background:#0a8a5f;color:#fff;border-radius:99px;padding:2px 7px;font-size:10px;font-weight:800;white-space:nowrap">BEST DEAL</span>':''}<br><small style="color:#5b5f7d">Check delivery on store</small></span>
      ${right}<span style="color:#9aa0c7;font-size:22px;font-weight:800">›</span></a>`;
  }).join('');
  // Deal Scanner — only our own tracked points (lowest per checked date)
  const tracked=points.map(x=>x.price);
  const tHi=Math.max(...tracked), tLo=Math.min(...tracked);
  const tAvg=Math.round(tracked.reduce((a,b)=>a+b,0)/tracked.length);
  const cur=lowest(p);
  let verdict, vColor, needle; // needle 0=red(left) 50=yellow 100=green(right)
  if(points.length<3){ verdict='Too early to call — tracking just started'; vColor='#b8860b'; needle=50; }
  else if(cur<=tAvg*0.97){ verdict='Good time to buy'; vColor='#0a8a5f'; needle=85; }
  else if(cur<=tAvg*1.03){ verdict='Fair price — buy if you need it'; vColor='#b8860b'; needle=50; }
  else { verdict='Wait if you can — price is above average'; vColor='#e23744'; needle=15; }
  const ang=Math.PI*(1-needle/100), nx=110+78*Math.cos(ang), ny=105-78*Math.sin(ang);
  const ds=dealScore(p);
  const scanner=`<div style="display:flex;gap:8px;margin-top:18px" role="tablist">
    <button onclick="dkTab('scan',this)" class="dkTabBtn" style="flex:1;background:#5146d8;color:#fff;border:0;border-radius:12px;padding:12px;font-weight:900;cursor:pointer">Deal Scanner</button>
    <button onclick="dkTab('drop',this)" class="dkTabBtn" style="flex:1;background:#f4f1ff;color:#5146d8;border:0;border-radius:12px;padding:12px;font-weight:900;cursor:pointer">Price Drop</button></div>
    <div id="dkTabScan">
    <div style="background:#fff;border:1.5px solid #e7e4ff;border-radius:20px;padding:16px;margin-top:12px">
      <div style="display:flex;justify-content:space-between;align-items:center"><b>Deal Score</b>
      <span style="font-size:30px;font-weight:900;color:${ds.score>=55?'#0a8a5f':'#b8860b'}">${ds.score}<small style="font-size:14px;color:#5b5f7d">/100</small></span></div>
      ${[['Discount vs MRP',ds.mrpPart,50],['Cheapest vs other stores',ds.spreadPart,30],['Stores compared',ds.storesPart,20]].map(([t,v,m])=>`<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700"><span>${t}</span><span>${v}/${m}</span></div><div style="background:#eee;border-radius:99px;height:9px"><div style="background:#5146d8;height:9px;border-radius:99px;width:${Math.round(v/m*100)}%"></div></div></div>`).join('')}
      <p style="color:#5b5f7d;font-size:13px;margin:8px 0 0">Score uses only checked prices${p.mrp?' and MRP':''}. Price tracking started 9 Dec 2026, so the score gets sharper as history grows.</p>
    </div>
    <div style="background:#fff;border:1.5px solid #e7e4ff;border-radius:20px;padding:16px;text-align:center">
      <div style="font-size:13px;letter-spacing:.1em;color:#5b5f7d;font-weight:800">SHOULD YOU BUY NOW?</div>
      <div style="display:flex;gap:6px;justify-content:center;margin:10px 0">${['2-3 Days','1 Week','1 Month'].map((t,i)=>`<button type="button" onclick="this.parentNode.querySelectorAll('button').forEach(b=>b.style.background='#f4f1ff');this.style.background='#5146d8';this.style.color='#fff'" style="border:0;background:${i===1?'#5146d8':'#f4f1ff'};color:${i===1?'#fff':'#5146d8'};border-radius:99px;padding:7px 14px;font-weight:800;cursor:pointer">${t}</button>`).join('')}</div>
      <svg viewBox="0 0 220 120" style="width:240px;max-width:100%" role="img" aria-label="${verdict}">
        <path d="M20 105 A90 90 0 0 1 65 27" fill="none" stroke="#e23744" stroke-width="16" stroke-linecap="round"/>
        <path d="M72 23 A90 90 0 0 1 148 23" fill="none" stroke="#ffd23e" stroke-width="16" stroke-linecap="round"/>
        <path d="M155 27 A90 90 0 0 1 200 105" fill="none" stroke="#0a8a5f" stroke-width="16" stroke-linecap="round"/>
        <line x1="110" y1="105" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#14112e" stroke-width="4" stroke-linecap="round"/>
        <circle cx="110" cy="105" r="8" fill="#14112e"/>
        <text x="8" y="120" font-size="11" font-weight="800" fill="#e23744">Bad Time</text>
        <text x="150" y="120" font-size="11" font-weight="800" fill="#0a8a5f">Good Time</text>
      </svg>
      <div style="font-size:19px;font-weight:900;color:${vColor}">${verdict}</div>
      <h3 style="text-align:left;margin:16px 0 8px">Price Stats</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        ${[['Highest Price',tHi,'#e23744'],['Average Price',tAvg,'#b8860b'],['Lowest Price',tLo,'#0a8a5f'],['Current Lowest',cur,'#5146d8']].map(([t,v,c])=>`<div style="background:#f7f6ff;border-radius:14px;padding:12px"><div style="font-size:12px;color:#5b5f7d;font-weight:700">${t}</div><b style="color:${c};font-size:19px">₹${v.toLocaleString('en-IN')}</b></div>`).join('')}
      </div>
      <p style="font-weight:800;margin:16px 0 8px">Set price drop alert to buy later</p>
      <div style="display:flex;gap:8px"><input id="dkAlertPrice2" type="number" min="1" value="${cur}" style="flex:1;border:1.5px solid #dfe3f2;border-radius:12px;padding:12px;font:inherit" aria-label="Target price">
      <a href="/set-price-alert?product=${p.id}" onclick="this.href='/set-price-alert?product=${p.id}&target='+document.getElementById('dkAlertPrice2').value" style="background:#5146d8;color:#fff;border-radius:12px;padding:13px 16px;font-weight:900;text-decoration:none">Login &amp; Set Alert</a></div>
      <p style="color:#5b5f7d;font-weight:800;margin:12px 0 8px">OR</p>
      <a href="/go/${p.id}/${encodeURIComponent(checkedRows[0][0])}" rel="nofollow sponsored noopener" style="display:block;background:#ff7a00;color:#fff;font-weight:900;border-radius:12px;padding:14px;text-decoration:none">Buy on ${checkedRows[0][0]} — ₹${cur.toLocaleString('en-IN')}</a>
      <p style="color:#5b5f7d;font-size:13px;margin:12px 0 0">Price Stats from our own tracked prices (${points.length} check${points.length>1?'s':''} since 9 Dec 2026). The signal gets stronger as tracking grows — no invented history.</p>
    </div></div>
    <div id="dkTabDrop" hidden style="background:#fff;border:1.5px solid #e7e4ff;border-radius:20px;padding:16px;margin-top:12px">
      <b>Set a price-drop alert</b>
      <p style="color:#5b5f7d;font-size:14px">Tell us your target price. Login with Google and we email you when our checked price drops to it.</p>
      <div style="display:flex;gap:8px"><input id="dkAlertPrice" type="number" min="1" value="${lowest(p)}" style="flex:1;border:1.5px solid #dfe3f2;border-radius:12px;padding:12px;font:inherit" aria-label="Target price">
      <a id="dkAlertBtn" href="/set-price-alert?product=${p.id}" style="background:#5146d8;color:#fff;border-radius:12px;padding:13px 18px;font-weight:900;text-decoration:none">Set Alert</a></div>
    </div>
    <script>function dkTab(which,btn){
      document.getElementById('dkTabScan').hidden=which!=='scan';
      document.getElementById('dkTabDrop').hidden=which!=='drop';
      document.querySelectorAll('.dkTabBtn').forEach(function(b){b.style.background='#f4f1ff';b.style.color='#5146d8';});
      btn.style.background='#5146d8';btn.style.color='#fff';}
    document.getElementById('dkAlertPrice').addEventListener('input',function(){
      document.getElementById('dkAlertBtn').href='/set-price-alert?product=${p.id}&target='+this.value;});</script>`;
  const catPage={'Smartphones':'/smartphones','Fashion & T-Shirts':'/t-shirts','Fashion & Jeans':'/jeans','Food & Biryani':'/food','Headphones & Earbuds':'/earbuds','Home & Kitchen':'/home-kitchen'}[p.cat]||'/deals';
  const similar=PRODUCTS.filter(x=>x.id!==p.id&&x.cat===p.cat);
  const lookAlike=(similar.length>=10?similar:[...similar,...PRODUCTS.filter(x=>x.id!==p.id&&x.cat!==p.cat)]).slice(0,10);
  let catDeals=PRODUCTS.filter(x=>x.id!==p.id&&x.cat===p.cat&&offPct(x)).sort((a,b)=>offPct(b)-offPct(a)).slice(0,10);
  if(catDeals.length<4)catDeals=[...catDeals,...PRODUCTS.filter(x=>x.id!==p.id&&x.cat!==p.cat&&offPct(x)).sort((a,b)=>offPct(b)-offPct(a))].slice(0,10);
  const gallery=[p.img,...PRODUCTS.filter(x=>x.id!==p.id&&x.cat===p.cat).map(x=>x.img)].filter((v,i,a)=>a.indexOf(v)===i).slice(0,5);
  seoPage(req,res,`${p.name} Price in India`,
   `${p.name} lowest price ₹${lowest(p).toLocaleString('en-IN')}. All-platform prices, price chart and reviews before you buy.`,
   `<p><a href="/search?q=${encodeURIComponent(p.cat.includes('T-Shirt')?'Tshirt':p.name.split(' ')[0])}">← Back to results</a></p>
    <div id="dkGallery" style="text-align:center"><img id="dkMainImg" src="${p.img}" alt="${p.name}" style="max-width:100%;height:300px;width:100%;object-fit:cover;border-radius:16px;background:#f7f6ff">
    <div style="display:flex;gap:8px;justify-content:center;margin-top:8px">${gallery.map(g=>`<img src="${g}" onclick="document.getElementById('dkMainImg').src='${g}'" style="width:56px;height:56px;object-fit:cover;border:2px solid #e7e4ff;border-radius:12px;cursor:pointer;background:#fff" alt="preview">`).join('')}</div></div>
    <p style="margin:14px 0 0">${storePill(checkedRows[0][0])} <span style="background:#171238;color:#ffd23e;border-radius:99px;padding:4px 11px;font-size:12px;font-weight:900">◐ ${dealScore(p).score} Deal Score · ${dealScore(p).label}</span></p>
    <h1 style="font-size:23px;line-height:1.35;margin:10px 0 2px">${p.name}</h1>
    ${starsHtml(p)||'<p style="color:#5b5f7d;margin:4px 0">Rating not checked yet — read real reviews on the store page.</p>'}
    <p style="font-size:26px;margin:6px 0"><b>₹${lowest(p).toLocaleString('en-IN')}</b>
    ${p.mrp?`<s style="color:#5b5f7d;font-size:18px">₹${p.mrp.toLocaleString('en-IN')}</s> <span style="color:#0a8a5f;font-weight:900;font-size:16px">↓ ${offPct(p)}% OFF MRP</span>`:''}
    <br><small style="color:#5b5f7d">Lowest checked price at ${checkedRows[0][0]} · checked ${p.checked||CHECKED} · confirm final price on store</small></p>
    <p style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><span style="font-weight:800">Share on</span>
    <a href="https://wa.me/?text=${encodeURIComponent(p.name+' — lowest price ₹'+lowest(p).toLocaleString('en-IN')+' on daamkitna: ')}" id="dkWaShare" target="_blank" rel="noopener" style="background:#25d366;color:#fff;border-radius:99px;padding:9px 18px;font-weight:900;text-decoration:none">WhatsApp</a>
    <button onclick="navigator.clipboard.writeText(location.href);this.textContent='Link copied ✓'" style="background:#f4f1ff;color:#5146d8;border:0;border-radius:99px;padding:10px 18px;font-weight:900;cursor:pointer">Copy link</button></p>
    <p><a href="/go/${p.id}/${encodeURIComponent(checkedRows[0][0])}" rel="nofollow sponsored noopener" style="display:block;text-align:center;background:#ff7a00;color:#fff;font-weight:900;font-size:18px;border-radius:14px;padding:16px;text-decoration:none">Buy on ${checkedRows[0][0]}</a></p>
    ${COLOURS[p.id]?`<h3 style="margin:16px 0 8px">Colour</h3><div style="display:flex;gap:8px;flex-wrap:wrap">${COLOURS[p.id].map((c,i)=>`<span style="border:2px solid ${i===0?'#5146d8':'#e7e4ff'};border-radius:12px;padding:9px 13px;font-weight:800;background:${i===0?'#f4f1ff':'#fff'}">${c}</span>`).join('')}</div><p style="color:#5b5f7d;font-size:13px">Colours from the store listing — availability and price can differ by colour.</p>`:''}
    <script>document.getElementById('dkWaShare').href='https://wa.me/?text='+encodeURIComponent(document.title.split('|')[0]+' — '+location.href);</script>
    <h2>Compare ${priced.length} Available Prices</h2>
    <p style="color:#5b5f7d;margin:4px 0 8px">Tap a store to buy there · Cheaper than the highest price · Higher than the lowest</p>
    <div>${table}</div>
    <p style="background:#f7f6ff;border-radius:12px;padding:12px"><b>Total cost note:</b> delivery, platform fee and coupon conditions are added by the store at checkout — the final total is confirmed on the store page before you pay. Prices checked ${p.checked||CHECKED}; prices change daily. On some stores the price is for a similar style from the same brand — confirm the exact item on the store page.</p>
    ${scanner}
    <h2>Price History</h2>
    <div style="background:#0f0d24;border-radius:20px;padding:16px;color:#fff">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px">
        <div><div style="font-size:12px;letter-spacing:.12em;color:#9aa0c7">CURRENT LOWEST PRICE</div>
        <div style="font-size:34px;font-weight:900;line-height:1.1">₹${lowest(p).toLocaleString('en-IN')}</div>
        <div id="dkChange" style="font-size:13px;font-weight:700;color:#9aa0c7">${points.length>1?'vs yesterday':'Tracking just started — change shows from tomorrow'}</div></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">${[[30,'1 Month'],[90,'3 Month'],[3650,'Max']].map(([d,t])=>`<button class="dkRange" data-d="${d}" style="border:1.5px solid #5146d8;background:${d===30?'#5146d8':'transparent'};color:#fff;border-radius:99px;padding:6px 14px;font-weight:800;cursor:pointer">${t}</button>`).join('')}
        <button class="dkMode" data-m="line" style="border:1.5px solid #e23744;background:#e23744;color:#fff;border-radius:99px;padding:6px 14px;font-weight:800;cursor:pointer">Price Line</button>
        <button class="dkMode" data-m="candle" style="border:1.5px solid #2ee6a8;background:transparent;color:#fff;border-radius:99px;padding:6px 14px;font-weight:800;cursor:pointer">Candles</button></div>
      </div>
      <div id="dkCandles" style="margin-top:10px"></div>
      <div id="dkChips" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"></div>
    </div>
    <p id="dkCandleNote" style="color:#5b5f7d"></p>
    <p>Today: <b>₹${lowest(p).toLocaleString('en-IN')}</b> · Yesterday: <b>${points.length>1?'₹'+points[points.length-2].price.toLocaleString('en-IN'):'tracking just started'}</b> · 30 days ago: <b>${points.length>30?'₹'+points[points.length-31].price.toLocaleString('en-IN'):'not tracked yet'}</b></p>
    <h2>Related Products</h2>${CARD_CSS}<div class="dk-grid">${PRODUCTS.filter(x=>x.id!==p.id&&(x.cat===p.cat)).slice(0,4).map(x=>listingCard(x,x.stores.slice().sort((a,b)=>a[1]-b[1])[0][0],lowest(x))).join('')||PRODUCTS.filter(x=>x.id!==p.id).slice(0,4).map(x=>listingCard(x,x.stores.slice().sort((a,b)=>a[1]-b[1])[0][0],lowest(x))).join('')}</div>
    <h2>LookAlike</h2><p style="color:#5b5f7d">Similar products starting at <b>₹${Math.min(...lookAlike.map(lowest)).toLocaleString('en-IN')}</b></p>
    <div>${lookAlike.map(x=>{const st=x.stores.slice().sort((a,b)=>a[1]-b[1])[0];return `<div style="display:flex;gap:12px;align-items:center;border:1px solid #e7e4ff;border-radius:16px;padding:10px;margin:8px 0;background:#fff">
      <img src="${x.img}" alt="${x.name}" loading="lazy" style="width:64px;height:64px;object-fit:cover;border-radius:12px">
      <div style="flex:1;min-width:0"><a href="/product/${x.id}" style="color:#171238;text-decoration:none;font-weight:800">${x.name}</a>${starsHtml(x,true)}
      <div>${storePill(st[0])} <b>₹${st[1].toLocaleString('en-IN')}</b></div></div>
      <a href="/go/${x.id}/${encodeURIComponent(st[0])}" rel="nofollow sponsored noopener" style="background:#f4f1ff;color:#5146d8;font-weight:900;border-radius:12px;padding:11px 14px;text-decoration:none">Buy now</a></div>`;}).join('')}</div>
    <p style="text-align:center"><a href="${catPage}" style="display:inline-block;border:2px solid #5146d8;color:#5146d8;border-radius:99px;padding:12px 30px;font-weight:900;text-decoration:none">View all ${p.cat}</a></p>
    <div style="background:linear-gradient(135deg,#5146d8,#7b5cff);color:#fff;border-radius:20px;padding:22px;margin:22px 0">
      <div style="font-size:22px;font-weight:900">Get the daamkitna App</div>
      <p style="opacity:.92">Price alerts, Deal Score and lowest prices across Amazon, Flipkart, Myntra, Zomato and more — free, no subscription.</p>
      <a href="/" style="display:inline-block;background:#ffd23e;color:#171238;font-weight:900;border-radius:99px;padding:13px 26px;text-decoration:none">Download App</a></div>
    ${catDeals.length?`<h2>${catDeals.some(x=>x.cat!==p.cat)?'Top Deals For You':'Deals in '+p.cat}</h2><div class="dk-grid">${catDeals.map(x=>listingCard(x,x.stores.slice().sort((a,b)=>a[1]-b[1])[0][0],lowest(x))).join('')}</div>`:''}
    <h2>Rating &amp; Reviews</h2>${RATINGS[p.id]?starsHtml(p)+'<p>Rating from the source and date shown above. Read the full reviews on the store page before you pay.</p>':'<p>Real ratings and reviews are on the store page — tap a store above to read them before you pay. We do not invent ratings.</p>'}
    <p><a href="/set-price-alert?product=${p.id}">🔔 Set a price-drop alert</a> · <a href="/onelist">♥ Add to Onelist</a></p>
    <script>
    var CANDLES=${JSON.stringify(candles)};
    var dkMode='line',dkDays=30;
    function drawCandles(days){dkDays=days;
      var cut=new Date(Date.now()-days*864e5).toISOString().slice(0,10);
      var cs=CANDLES.filter(function(c){return c.date>=cut;});
      if(!cs.length)cs=CANDLES.slice(-1);
      var W=390,H=240,P=48;
      var lo=Math.min.apply(null,cs.map(function(c){return c.low;})),hi=Math.max.apply(null,cs.map(function(c){return c.high;}));
      if(hi===lo){hi=lo*1.05+10;lo=lo*0.95-10;}
      var y=function(v){return P+(hi-v)/(hi-lo)*(H-2*P);};
      var step=(W-2*P)/Math.max(cs.length,1),bw=Math.max(10,Math.min(42,step*0.55));
      var grid='';
      for(var i=0;i<=4;i++){var v=lo+(hi-lo)*i/4,yy=y(v);
        grid+='<line x1="'+P+'" y1="'+yy+'" x2="'+(W-10)+'" y2="'+yy+'" stroke="#e7e4ff"/><text x="2" y="'+(yy+4)+'" font-size="11" fill="#7a7f9c">₹'+Math.round(v).toLocaleString('en-IN')+'</text>';}
      var bars=cs.map(function(c,i){var cx=P+step*i+step/2,up=c.close>=c.open,col=up?'#0a8a5f':'#e23744';
        var top=y(Math.max(c.open,c.close)),bot=y(Math.min(c.open,c.close));
        return '<line x1="'+cx+'" y1="'+y(c.high)+'" x2="'+cx+'" y2="'+y(c.low)+'" stroke="'+col+'" stroke-width="2"/>'
        +'<rect x="'+(cx-bw/2)+'" y="'+top+'" width="'+bw+'" height="'+Math.max(4,bot-top)+'" rx="3" fill="'+col+'"/>'
        +'<text x="'+cx+'" y="'+(H-12)+'" font-size="10" fill="#7a7f9c" text-anchor="middle">'+c.date.slice(5)+'</text>'
        +'<text x="'+cx+'" y="'+(y(c.high)-8)+'" font-size="11" font-weight="700" fill="'+col+'" text-anchor="middle">₹'+c.close.toLocaleString('en-IN')+'</text>';}).join('');
      var lowC=cs.reduce(function(a,c){return c.low<a.low?c:a;},cs[0]);
      var highC=cs.reduce(function(a,c){return c.high>a.high?c:a;},cs[0]);
      var xs=cs.map(function(c,i){return P+step*i+step/2;});
      var stepped=cs.length>1?cs.map(function(c,i){return (i?'L'+xs[i]+','+y(cs[i-1].close)+' L':'M')+xs[i]+','+y(c.close);}).join(' '):'';
      // Latest-point trend: green = down vs previous point or at the lowest
      // (good time to buy), red = up, amber = flat or single tracked point.
      var last=cs[cs.length-1],prevC=cs.length>1?cs[cs.length-2]:null;
      var trend=!prevC?'flat':(last.close<prevC.close||last.close<=lowC.low)?'down':last.close>prevC.close?'up':'flat';
      var tCol=trend==='down'?'#0a8a5f':trend==='up'?'#e23744':'#f5a623';
      var tRgb=trend==='down'?'10,138,95':trend==='up'?'226,55,68':'245,166,35';
      // Glowing pulsing dot on the latest point (SMIL animate: expanding
      // ring + breathing halo + drop-shadow core).
      var pulse=function(cx,cy){return '<g class="dk-pulse" data-trend="'+trend+'">'
        +'<circle cx="'+cx+'" cy="'+cy+'" r="6" fill="none" stroke="'+tCol+'" stroke-width="2" opacity=".55"><animate attributeName="r" values="6;19" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".55;0" dur="1.6s" repeatCount="indefinite"/></circle>'
        +'<circle cx="'+cx+'" cy="'+cy+'" r="10" fill="'+tCol+'" opacity=".28"><animate attributeName="r" values="8;13;8" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".34;.14;.34" dur="1.6s" repeatCount="indefinite"/></circle>'
        +'<circle class="dk-pulse-core" cx="'+cx+'" cy="'+cy+'" r="5.5" fill="'+tCol+'" stroke="#fff" stroke-width="2" style="filter:drop-shadow(0 0 7px '+tCol+')"/></g>';};
      var area=cs.length>1?'<path d="'+stepped+' L'+xs[xs.length-1]+','+(H-P)+' L'+xs[0]+','+(H-P)+' Z" fill="rgba('+tRgb+',.16)"><animate attributeName="opacity" values="0;1" dur=".9s" fill="freeze"/></path>':'';
      // One stepped segment per move, coloured by direction, drawn in
      // left-to-right (dashoffset animation, staggered).
      var segs='';
      if(cs.length>1)for(var j=1;j<cs.length;j++){var d=cs[j].close-cs[j-1].close,sc=d<0?'#0a8a5f':d>0?'#e23744':'#f5a623';
        segs+='<path d="M'+xs[j-1]+','+y(cs[j-1].close)+' L'+xs[j]+','+y(cs[j-1].close)+' L'+xs[j]+','+y(cs[j].close)+'" fill="none" stroke="'+sc+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"><animate attributeName="stroke-dashoffset" values="1;0" dur=".6s" begin="'+(Math.min(j,6)*0.12).toFixed(2)+'s" fill="freeze"/></path>';}
      var dots=cs.length>1?cs.slice(0,-1).map(function(c,i){var dc=i===0?'#f5a623':c.close<cs[i-1].close?'#0a8a5f':c.close>cs[i-1].close?'#e23744':'#f5a623';
        return '<circle cx="'+xs[i]+'" cy="'+y(c.close)+'" r="4" fill="'+dc+'" stroke="#fff" stroke-width="1.5"/>';}).join(''):'';
      var lastLabel='<text x="'+Math.min(xs[xs.length-1]+16,W-6)+'" y="'+(y(last.close)-14)+'" font-size="12" font-weight="800" fill="'+tCol+'" text-anchor="end">₹'+last.close.toLocaleString('en-IN')+'</text>';
      // Single point stays honest: just the pulsing dot + price, no fake line.
      var line=cs.length>1?area+segs+dots+pulse(xs[xs.length-1],y(last.close))+lastLabel
        :pulse(xs[0],y(cs[0].close))+'<text x="'+xs[0]+'" y="'+(y(cs[0].close)-16)+'" font-size="12" font-weight="800" fill="'+tCol+'" text-anchor="middle">₹'+cs[0].close.toLocaleString('en-IN')+'</text>';
      document.getElementById('dkCandles').innerHTML='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;background:#fff;border-radius:12px">'+grid+(dkMode==='candle'?bars+pulse(xs[xs.length-1],y(last.close)):line)+'</svg>';
      var chip=function(t,v,c){return '<span style="background:#1d1a3d;border:1px solid #322d63;border-radius:99px;padding:5px 12px;font-size:12px;font-weight:700;color:'+c+'">'+t+' ₹'+v.toLocaleString('en-IN')+'</span>';};
      document.getElementById('dkChips').innerHTML=chip('Lowest',lowC.low,'#2ee6a8')+chip('Highest',highC.high,'#ff8a94')+chip('Today',cs[cs.length-1].close,'#ffd23e');
      if(CANDLES.length>1){var cur=CANDLES[CANDLES.length-1].close,prev=CANDLES[CANDLES.length-2].close,diff=cur-prev;
        var el=document.getElementById('dkChange');
        el.textContent=(diff<0?'▼ ₹'+Math.abs(diff).toLocaleString('en-IN')+' vs yesterday':diff>0?'▲ ₹'+diff.toLocaleString('en-IN')+' vs yesterday':'No change vs yesterday');
        el.style.color=diff<0?'#2ee6a8':diff>0?'#ff8a94':'#9aa0c7';}
      document.getElementById('dkCandleNote').textContent='Lowest ₹'+lowC.low.toLocaleString('en-IN')+' ('+lowC.date+') · Highest ₹'+highC.high.toLocaleString('en-IN')+' ('+highC.date+'). Tracking started 9 Dec 2026 — candles build daily from our own checked prices. No invented history.';
    }
    document.querySelectorAll('.dkRange').forEach(function(b){b.onclick=function(){
      document.querySelectorAll('.dkRange').forEach(function(x){x.style.background='transparent';});
      b.style.background='#5146d8';drawCandles(+b.dataset.d);};});
    document.querySelectorAll('.dkMode').forEach(function(b){b.onclick=function(){
      dkMode=b.dataset.m;
      document.querySelectorAll('.dkMode').forEach(function(x){x.style.background='transparent';});
      b.style.background=b.dataset.m==='line'?'#e23744':'#0a8a5f';drawCandles(dkDays);};});
    drawCandles(30);
    </script>`);
});

app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'public','index.html')));
initDb().then(()=>app.listen(PORT,()=>console.log('daamkitna on',PORT)))
  .catch(e=>{console.error(e);process.exit(1);});
