# Carnama marketing site

Public site for [carnama.app](https://carnama.app). The product app and admin panel live in `carnama-web-app`.

## Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`API_URL` and `WEBSITE_API_KEY` are read on the server only. The key is sent as `X-Website-Key` and must match that environment’s API. Do not put it in `NEXT_PUBLIC_` or client code. Staging and production use different keys.

| Page | Source |
|------|--------|
| `/` and `/posts` | `GET /api/website/posts` |
| `/posts/[slug]` | `GET /api/website/posts/:slug` |
| `/posts/[slug]/preview` | `GET /api/website/posts/:slug/preview` |
| `/fuel-prices` | `GET /api/website/fuel-prices` |

Preview pages are `noindex` and are left out of the sitemap. Public post responses may be cached for 60 seconds. Preview is not cached.

## Deploy

Set `API_URL` and `WEBSITE_API_KEY` on the website host for each environment. The API must have the same `WEBSITE_API_KEY` (at least 16 characters). If it is missing or too short, website routes return `503`.
