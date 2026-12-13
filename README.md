# Portfolio
`npm install`, then `npm run dev`.

- Edit content in `data/`. Put screenshots in `public/` and set `thumbnail: "/name.webp"`.
- About page text is in `app/about/page.tsx`.
- Deploy: push to GitHub, import the repo in Vercel, set `NEXT_PUBLIC_SITE_URL` to the live URL, redeploy.

## Admin (/admin)
Create `.env.local` with `ADMIN_PASSWORD` (12+ characters) and `SESSION_SECRET` (32+ random characters).
Locally, content is saved to `.data/content.json`. On Vercel, add the two variables, connect a Redis store (Redis sets `REDIS_URL`; Upstash also works), then redeploy.
Once content is saved, it replaces the defaults in `data/`.
