# Frontend

pnpm monorepo with shared packages and Vite React apps under `apps/`.

Vercel SPA rewrites (`/(.*)` → `/index.html`) live in [`vercel.json`](./vercel.json), [`apps/web/vercel.json`](./apps/web/vercel.json), [`apps/web2/vercel.json`](./apps/web2/vercel.json), and [`apps/web1/vercel.json`](./apps/web1/vercel.json) so client-side routes do not 404 on refresh. Keep the copy that matches the Vercel Root Directory.

| App | Purpose | Dev port |
| --- | --- | --- |
| `web` | Template authenticated app | 5173 |
| `web2` | Second template app | 5174 |
| `web1` | DroneShiksha Technologies corporate + shop site | 5175 |

## Setup

Setup steps live in [SETUP_GUIDE.md](./SETUP_GUIDE.md).

For the full local stack order, see the root [SETUP_GUIDE.md](../SETUP_GUIDE.md). Contribution rules: [CONTRIBUTING.md](./CONTRIBUTING.md).
