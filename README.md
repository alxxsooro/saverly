# Saverly

**[▶ Live demo](https://saverly-dusky.vercel.app)** · The API runs on Render's free tier, so the first search after a while can take up to a minute.

Find working discount codes for any Shopify store. Paste a store URL and Saverly checks whether it runs on Shopify, shows the active codes it has for it and, if it has none yet, lets you request that store so it gets analyzed.

![Saverly landing page](images/landing_page.png)

## How it works

1. **Search a store.** Users paste any URL (`scuffers.com`, `https://www.scuffers.com/shop`...). The backend normalizes it to a clean domain.
2. **Detect Shopify.** Saverly first calls the store's `/cart.js` endpoint, which only Shopify stores expose. If that fails, it falls back to pattern detection on the homepage HTML. The result is cached per domain in Supabase.
3. **Show active codes.** Users see the active codes for that store and can save the ones they want to their profile.
4. **Request new stores.** If a store has no codes yet, users can request it. Requests are stored and queued for a backend worker, so coverage grows with real demand instead of a fixed list.

![Saverly home page](images/home_page.png)

## Tech stack

| Layer | Stack |
|---|---|
| Frontend | Next.js (App Router), TypeScript, Tailwind CSS |
| Backend | FastAPI (Python 3.11) |
| Auth and data | Supabase (Auth + Postgres) |

Engineering details worth a look:

- **Shopify detection** in two steps, `/cart.js` first and HTML patterns as a fallback (`backend/utils.py`).
- **Per-IP rate limiting** on store requests to prevent spam (8 requests per minute).
- **Supabase JWT authentication** on the backend for user-specific endpoints (saved codes, requests).

## API

| Endpoint | What it does |
|---|---|
| `GET /health` | Health check |
| `POST /api/store/inspect` | Normalizes a URL, detects whether the store runs on Shopify and saves it |
| `GET /api/coupons?url=...` | Active codes for a store |
| `GET /api/stores` | Stores with codes |
| `POST /api/requests` / `GET /api/requests` | Request a new store / list your requests |
| `POST /api/saved-codes` / `GET /api/saved-codes` | Save a code / list your saved codes |

Interactive docs at `/docs` when the backend is running.

## Quick start

Requirements: Python 3.11+, Node.js 20+ and a [Supabase](https://supabase.com) project.

**Backend**

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env             # add your Supabase URL, service role key and JWT secret
uvicorn main:app --reload --port 8000
```

**Frontend**

```bash
cd frontend
npm install
cp .env.example .env.local       # add the API URL and your Supabase URL and anon key
npm run dev
```

Open http://localhost:3000.

## Deploy

- **API on Render:** New > Blueprint > this repository (`render.yaml`). Fill in `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWT_SECRET` and `ALLOWED_ORIGINS` (your Vercel URL).
- **Web on Vercel:** import the repository with **Root Directory** `frontend` and set `NEXT_PUBLIC_API_BASE_URL` (the Render URL), `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- **Supabase:** add the Vercel URL under Authentication > URL Configuration (Site URL and redirect URLs, including `/auth/callback`).

## Status and next steps

Working today: store search, Shopify detection, active codes per store, saved codes, store requests and authentication.

Next: the background worker that processes queued store requests and finds and validates new codes automatically, with retries and visibility into each request's status. The worker is kept in a private module, so this public version runs without it and `/api/worker/kick` returns 503.
