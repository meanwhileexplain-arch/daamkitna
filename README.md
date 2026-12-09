# daamkitna — Before You Buy
Free price-comparison app for India. Affiliate only (Amazon tag + Cuelinks).
## Run locally
npm install && npm start   # in-memory DB, OTP printed to console in dev
## Production env
DATABASE_URL (Neon Postgres), ADMIN_EMAIL,
RESEND_API_KEY + OTP_FROM=daamkitna <otp@daamkitna.com> (after domain purchase)
OR GMAIL_CLIENT_ID/GMAIL_CLIENT_SECRET/GMAIL_REFRESH_TOKEN/GMAIL_SENDER (Gmail API OTP).
Attach custom domain daamkitna.com in Render dashboard after purchase.
