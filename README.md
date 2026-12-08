# Roofline

Solar, battery and hot water retailer directory. Next.js + Payload CMS (Postgres).

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and fill `DATABASE_URL` (a Postgres database) and `PAYLOAD_SECRET`.
3. `npm run dev` then open http://localhost:3000/admin and create the first user.
4. Optional: `npm run seed` adds ~590 dummy retailers (names end with "dummy N"; delete before launch).

## Deploy on Vercel
1. Import this GitHub repo in Vercel (Framework: Next.js).
2. Add a Neon Postgres database in Vercel > Storage.
3. Environment variables: `DATABASE_URL` (the Postgres connection string) and `PAYLOAD_SECRET`.
4. Deploy. Open `/admin` once to create the tables and the first user.

Map tiles come from OpenFreeMap (OpenStreetMap data). Keep the attribution MapLibre shows.
