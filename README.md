# Holland Diensten – Vercel Ready

Property & Home Services website with Express API + multi-page frontend.

## Deploy to Vercel (3 ways)

### 1. Vercel Website (easiest)

1. Push this folder to a **GitHub** repo
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import the repo
4. Framework: **Other**
5. Click **Deploy**

### 2. Vercel CLI

```bash
npm i -g vercel
cd cleannova-vercel
vercel
```

Follow prompts → login → deploy.

### 3. Local test before deploy

```bash
npm install
npm start
# open http://localhost:3000
```

> Note: Local `npm start` runs the Express app directly.  
> On Vercel the same `api/index.js` runs as a serverless function.

## Environment Variables (Vercel Dashboard)

| Name | Required | Description |
|------|----------|-------------|
| `SUPABASE_URL` | No | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Service role key (server only) |
| `ADMIN_SECRET` | No | Secret for GET /api/quotes |

Without Supabase keys the app runs in **demo mode** (quotes stored in memory).

## Project structure

```
├── api/
│   └── index.js          ← Express app (Vercel serverless)
├── public/
│   ├── index.html        ← Home
│   ├── distribution.html
│   ├── home-cleaning.html
│   ├── logistics.html
│   ├── concierge-services.html
│   ├── maintenance.html
│   ├── electrical.html
│   ├── plumbing.html
│   └── decorating.html
├── package.json
├── vercel.json
└── .env.example
```

## Features

- Multi-page service pages
- Quote form → API → Supabase (or demo)
- EN / NL language toggle (home page)
- Cookie banner + Privacy / Cookies / Terms
- Mobile responsive
- Footer: Design by Rakpal.com

## Supabase setup (optional)

1. Create project at supabase.com
2. SQL Editor → run `supabase/schema.sql` (if included) or create `quotes` table
3. Add env vars in Vercel

---

© 2026 Holland Diensten · Design by [Rakpal.com](https://rakpal.com)


## 2026-12-24 refinement pass

- Added a responsive corporate homepage section set for locations, project portfolio, client-review empty state, service advantages, enquiry process and partnership enquiries.
- Replaced the schematic location graphic with an interactive Leaflet map using public OpenStreetMap tiles, visible attribution and verified location coordinates. The default tiles come from `tile.openstreetmap.de`; set `window.HD_MAP_TILE_URL` before loading `home-extra.js` to configure another compatible provider, and follow that provider's usage policy.
- Improved contrast for the Hari Earth section and cookie-policy links, and increased the size/contrast of explanatory text in homepage cards and map controls.
- Kept Jersey as previous experience and the Netherlands as current business focus; no unverified offices, project names, customer reviews or performance claims are fabricated.
- Replaced externally hosted stock photos with locally served, license-reviewed WebP images. Source and license notes are maintained in `IMAGE-LICENSES.md`; stock photos are not presented as completed company work.
- Added responsive refinements for mobile, tablet, desktop and reduced-motion preferences.
- Added EN/NL homepage metadata updates when the language is switched.
- Tightened partnership form validation and added explicit consent validation for both quote and partnership enquiries.
- Added consent fields to the Supabase schema. Apply the updated `supabase/schema.sql` to the connected Supabase project before deploying the API changes.
- Existing eight service detail pages, API routes, quote flow, language toggle, cookie controls and Vercel configuration are retained.

## Before production deployment

1. Confirm the official contact email, telephone number and business address with management; existing values were preserved and not assumed to be verified.
2. Apply the updated Supabase schema and confirm the Vercel environment uses `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
3. Submit test quote and partnership enquiries and verify that rows are stored with `consent = true`.
4. Supply approved Jersey/Netherlands project photos and details before publishing project cards.
5. Supply genuine review links and written permission before publishing testimonials or ratings.
6. Verify Dutch translations, legal policy wording and cookie-consent behaviour with the business/legal owner.
7. Run a production build and test all pages and forms on the deployed preview before promoting the domain.
