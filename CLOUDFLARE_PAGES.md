# Madhur 777 deployment

This branch builds a separate Madhur 777 landing page with the supplied horizontal and vertical logos.

| Setting | Value |
| --- | --- |
| Git branch | `madhur-777` |
| Cloudflare Pages project | `madhur777-landing` |
| Result API | `https://madhurmatkaapp.net/api/` |
| Android APK | `https://cdn.kalyanfastline.com/madhur777apk` |
| WhatsApp | Not configured; both controls are hidden |

The shared API base is `RESULTS_BASE_URL` in `src/lib/results.ts`. Public feeds load on the server through the Query cache, and chart URLs resolve against the provider origin. Missing or invalid feeds show unavailable states.

`APK_URL` in `src/lib/data.ts` configures the direct APK download. All app-download controls use `DownloadLink`, which starts the file download directly and records the CTA before the APK attempt. There is no separate download page. Set `WHATSAPP_SUPPORT_URL` in the same file to enable both support controls. No other brand's Meta Pixel is loaded.

## Local development

```sh
bun install --frozen-lockfile
npm run dev
npm test
npx tsc --noEmit
npm run build
npm run preview:pages
```

The Cloudflare preview runs at `http://localhost:4174`. Deploy the entire `dist` directory, including `_worker.js`; server rendering, result requests and conversion callbacks require the worker.

## Cloudflare setup

Create a separate Direct Upload project:

```sh
npx wrangler login
npx wrangler pages project create madhur777-landing --production-branch madhur-777
```

The branch workflow runs on pushes to `madhur-777` and uploads to this project. It uses `CLOUDFLARE_ACCOUNT_ID` and the `CLOUDFLARE_API_TOKEN` secret. Optional browser tracking uses the repository variables `MADHUR777_VITE_SUPABASE_URL` and `MADHUR777_VITE_SUPABASE_PUBLISHABLE_KEY`; neither is required for live results or charts.

For conversion storage, configure matching `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` runtime values in the new Pages project, and store `SUPABASE_SERVICE_ROLE_KEY` and `CONVERSION_WEBHOOK_SECRET` as encrypted runtime secrets. Do not copy another brand's analytics settings. See [CONVERSION_TRACKING.md](./CONVERSION_TRACKING.md) for the callback contract and attribution limitations.

After project setup, deploy manually with:

```sh
npm run deploy:pages
```

Keep Madhur changes on this branch so other landing pages retain their own deployment targets.
