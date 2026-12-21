# Attriato — Vite + React SPA

A single-page rebuild of [attriato.com](https://attriato.com), crawled and
reconstructed as a client-routed React app (Home, Services, About, Contact,
Privacy Policy) built with Vite.

## Design

- **Palette:** ink navy `#0F1B2D`, paper `#EEF0EA`, signal green `#3EB489`,
  slate `#5C6670`, amber `#E0973A`.
- **Type:** Fraunces (display) + Inter (body) + JetBrains Mono (data/labels).

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build      # production build -> dist/
npm run deploy     # deploy the Cloudflare Worker and assets
npm run preview    # preview the production build
```

## Notes

- Routing uses `HashRouter` (URLs like `/#/services`) so the build deploys
  as static files anywhere (Netlify, Vercel, GitHub Pages, S3) with zero
  server rewrite config. Switch to `BrowserRouter` in `src/main.jsx` if your
  host supports SPA fallback routing.
- Images are referenced directly from `attriato.com`'s existing WordPress
  media library (`wp-content/uploads/...`). Swap in your own hosted assets
  or drop files into `public/` and update the `src` paths for a fully
  self-contained build.
- The Cloudflare Worker serves the built assets from `dist/` and preserves the
  headers and discovery resources emitted from `public/`.
- The Worker deployment uses the repository root, `npm run build` as its build
  command, and `dist` as its asset directory. The Worker entry point is
  `worker/index.js`, which handles `/api/contact`.

## Weekly resource publishing

The `Publish weekly resource pages` GitHub Actions workflow researches and
publishes one new GA4, Google Tag Manager, and Looker Studio guide each Sunday
at 8pm America/Chicago. It updates the generated article data, sitemap, and
`llms.txt`, then commits to the default branch and deploys the Cloudflare
Worker. The schedule probes both UTC offsets used by Central Standard and
Daylight Time; GitHub may delay scheduled jobs.

Add these repository Actions secrets before publishing:

- `CLOUDFLARE_AI_API_TOKEN` — Cloudflare token with Workers AI Read and Edit permissions.
- `CLOUDFLARE_API_TOKEN` — token allowed to deploy the Worker.
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account that owns the Worker.

`CLOUDFLARE_AI_MODEL` is an optional repository variable; the default is
`@cf/meta/llama-3.3-70b-instruct-fp8-fast`. Workers AI includes 10,000 Neurons
per day at no charge; exceeding that allocation requires a paid Workers plan.
Generated guides may cite only URLs already present in the topic's reviewed
source library, and the workflow checks each selected citation is reachable.
The workflow commits generated pages directly to the default branch, so GitHub
Actions must have permission to write repository contents.
