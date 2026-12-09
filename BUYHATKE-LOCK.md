# daamkitna — BuyHatke Frame-by-Frame LOCK Spec
Locked 9 Dec 2026 from Jeri's screenshots. Build ONE piece at a time, in this order,
screenshot-check each at 390px before moving to the next. Own brand/logo/words only —
never copy BuyHatke logo, ratings, user counts, or exact text. Honest numbers only.

## Global
- Mobile-first, content max-width ~1100px, side padding 16px mobile.
- Background white; top area light lavender gradient (#efeafd → #fff).
- Brand purple #5146d8, yellow #ffd23e, ink #14142b, muted #6b6f8d, line #e6e8f4.
- Logo: purple rounded square, white lowercase "d", yellow ulta arch + yellow dot.
- Font: clean geometric sans (Manrope), headings 800 weight.
- Cards: white, 1px line border, radius 16-18px, soft shadow, no gradients/glow/glass.
- English only, ₹ prices, India (INR) default, no address, free/no subscription,
  no visible commission line. Sample prices carry a small honest label.

## 1. Top strip
- Full-width purple bar, white centred text ~13px, padding 10px 16px:
  Find best price by adding "daamkitna.com/" before any product link (domain bold).

## 2. Header
- Light lavender. Left: logo mark only (~44px), no name text.
- Right: purple "Download App" pill button + white hamburger box (radius 12px).

## 3. Search bar
- White rounded rect radius 14px, 1.5px line border, padding 14px 16px.
- Purple magnifier left, placeholder "Search for any product or paste any link",
  divider, purple mic right.

## 4. PRICE HISTORY & TRACKER
- Small grey letter-spaced uppercase label, left aligned, ~12px, margin-top 18px.

## 5. Hero floating cards (CRITICAL — was broken huge)
- Stage: centred, max-width 520px, height 420px mobile / 430px desktop.
- Back card: width min(292px,84%), left 0, top 0 — title + round store icons
  (30px, green dot), inner search pill, highlighted item row (thumb 54x48,
  name, meta, "from" price).
- Front card: width min(292px,86%), right 0, top ~152px, overlapping back card —
  coupon/compare head, store tiles (icon 32px, name+meta, price+strike+off chip,
  BEST DEAL green tag on lowest), small sample label 11px.
- Green "You save ₹X" pill bottom-right of stage, ~14px text.
- White space around cards; cards never full-width, never stacked tall.
- 9 slides auto-advance ~3.5s, smooth fade/slide, swipe + pause on touch.

## 6. Dots
- Row centred under stage, 9 dots, each 8x8px, gap 6px, light lavender-grey;
  active = 26x8px pill with purple progress fill. Never giant bars.

## 7. Typing headline + subline
- "Compare & Find Best Prices for X" ~34px mobile, X in purple, yellow caret,
  types per slide. Subline grey ~17px, 2 lines max.

## 8. Watch Demo / Download App
- Side by side, equal width, radius 14px, padding 16px: outline purple
  Watch Demo (play icon) + solid purple Download App. No fake store ratings below.

## 9. Stats strip
- 3 shield-icon stats, honest only (products tracked, stores compared, 100% Free).

## 10. Deals for You With Big Savings
- Heading with "Big Savings" yellow highlight; Min 40/50/60% off chips;
  product cards 2-col / peek-scroll: photo, 1-line name, store icon + bold price,
  green "X% (₹Y) off" line. View All outline button.

## 11. Pastel category blocks
- Lavender/yellow-green rounded block, green/blue "Up to X% off" tab hanging
  top-left, centred heading, "Top Brands - Latest Trends - Best Prices" line,
  faint logo watermark, category cards photo + off badge + name. No fake deal counts.

## 12. Gift Cards
- "Top Brands, All in One Place", category chips row, brand cards with store
  logos, View All. No fake cashback %.

## 13. Save Everytime + Feature accordion
- Heading + feature rows (Price graph, Price drop predictions, Deal scanner,
  Price comparison, Product lens insights, Price alerts): bold title, chevron,
  one open at a time, smooth expand.
- Illustration: ONE professional coded SVG scene per feature (chart card /
  magnifier over cards / store-vs-store / phone scan / bell card), purple-yellow
  brand, radius 20px. NEVER emoji trios (scale/bags/coin etc).

## 14. Never miss a price drop / Smart insights cards
- Download App + QR install card; insights card. No fake store badges/extension.

## 15. Reviews
- "Real Shoppers, Real Savings" carousel + working review form (name/stars/text),
  DB-stored. No seeded fake reviews.

## 16. FAQ
- "Still Have Questions?" accordion, 5 questions, own words, honest tracking date.

## 17. SEO text + Footer
- Dark navy footer: logo+daamkitna, social circles (real IG/YT links),
  QR + install box, link columns (Products / Price History Tracker / Company /
  Other), India + English pills, "daamkitna by Sahil Khan © 2026",
  Legal Terms · Privacy & Policies. SEO link columns above footer, own words.

## 18. Drawer (3-lines menu)
- Logo+daamkitna+X; grey Welcome! + outline Login (or email+Logout);
  search bar; Deals, Compare> (Products/Flights/Hotels/Grocery/Food/Cabs),
  Compare Flights, Lens> (Spend Lens/Price History Lens), Gift Card,
  Alerts> (Set a Price Drop Alert), Refer & Win, purple-heart Onelist;
  Country/region India (INR ₹) tricolour; Language English.
- Every item opens a real page; drawer closes; back works.

## 19. Search results
- Purple top strip, back-arrow circle left, Download App + hamburger right,
  search bar with query+mic, 'Search Results for "X"', 2-col cards
  (photo, round store badge overlapping bottom-left, 2-line name, bold price,
  lavender Buy Now), "Did you find what you were looking for?" strip,
  bottom Sort | Filter bar working. No fake star ratings.

## 20. Contact / Support
- SUPPORT, "Have feedback? Contact Us", Mail Us / WhatsApp Chat
  (+91 69132 29920) / Live Chat cards, support form, floating WhatsApp (contact only).

## 21. Country sheet
- Bottom sheet, 49 countries: round flag, name, currency code+symbol;
  India INR default first; honest note prices in ₹.

## 22. Login sheet
- Bottom sheet over dimmed page: lavender avatar circle, "Login to Continue",
  sync subline, white pill Continue with Google, "Or",
  "Continue via OTP Verification", Enter Email field, big purple Send OTP pill, X.

## Cache rule
- JS/CSS must cache-bust on every visual change (version query + SW cache bump),
  else Jeri's phone shows the old design. Current: v=20261209b, SW daamkitna-v2.

## Measured 9 Dec 2026 (BuyHatke HTML/CSS + daamkitna 390px screenshots)
- BH font Metropolis; headline mobile 28px/36 w400, highlighted word 700 #5855e5,
  yellow caret #facc15 3px. Label 10px ls.12em #CAD5E2 left. Buttons h48 r12 16px.
  Dots 8px, active 20px, fill #5855e5. Ink #020618, muted #45556C/#62748E,
  lavender #EFEFFF, green #008357, chip mobile h32 r8 12px.
- daamkitna BEFORE: Manrope/Bricolage, headline 36.8/39 w800 centred, strip h61
  2 lines, Watch btn h74 wrapped, label bold centred, section h2 28/800.
- daamkitna AFTER (polish.css, cache v=20261209c): Plus Jakarta Sans everywhere,
  headline 30/38 w500 left (typed word 700 purple), strip 10.5px one line h34,
  label 10px #b3bcd4 left, buttons h48 nowrap 15/600, section h2 24/31 w700,
  body 15/22.5, card text 13-14px, save pill 13px, dots 8/active20.
  Font/text cleaner than BH Metropolis, sizes matched not oversized.
