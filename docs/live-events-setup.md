# Moon & Moss Live Events Manager

This site uses 2e Studio Live Events Manager v0.2.1. The existing homepage events section and card styling remain. `events.js` renders events from `/api/events`; `live-events-client.js` supplies loading, empty, error, and retry states. A Cloudflare Pages Function at `functions/api/events.js` forwards the public event feed from the existing Vercel serverless endpoint. Vercel reads its Google connection settings from server-side environment variables only; Cloudflare stores no shared secret. `_routes.json` limits Pages Function invocations to `/api/events`. Checkout, payment, and shipping behavior were not changed.

## Event content

`docs/events-migration.csv` records the two events previously hard-coded on the homepage. The original entries had no times. The November 7, 2026 Hometown Heroes event is retained in the private Sheet as an expired Draft. The December 12, 2026 Seasons Creepings event remains Published, with its time blank. A temporary test row was cleared. No event details were invented.

## Access and configuration

The Sheet is owned by 2e Studio. Its event-processing Apps Script is now a **standalone, studio-only project**, separate from the client-editable Sheet. The old Sheet-bound script has no `SHARED_SECRET` property and no installable edit trigger. The standalone project owns the edit trigger and web app deployment. Client Sheet editors must not be granted access to the standalone project or Vercel settings.

The existing Vercel project has `LIVE_EVENTS_SCRIPT_URL` and `LIVE_EVENTS_TIME_ZONE` as Config values and `LIVE_EVENTS_SCRIPT_SECRET` as a Secret value for Production and Preview. No private spreadsheet IDs, script endpoints, or secret values are committed to this repository. New Vercel deployments are required when its environment values change. The Vercel `/api/events` URL is a public, published-events-only feed used by Cloudflare Pages; the Cloudflare Function validates the response and returns generic errors on failure.

## Deployment and verification

The established repository is `Jessie2e/moon-and-moss-apothecary`. Its `main` branch deploys the public site to the existing Cloudflare Pages project and custom domain `https://themoonandmossapothecary.com/`; it also deploys the server-side Google connection to the existing Vercel project. The review branch is `codex/live-events-manager`. The Cloudflare Pages and Vercel production endpoints returned the approved public event fields. Draft and expired rows were excluded. Direct requests without the shared secret are rejected by the Apps Script handler.

On December 1, 2026, production Cloudflare Pages deployed commit `089a6d8`. Both the root and `www` custom domains returned `200` JSON from `/api/events` containing only the published December 12 Seasons Creepings event. The public homepage rendered that one event card; the November 7 Hometown Heroes Draft did not appear. The final-domain social image returned `200` with `image/jpeg`, and the page contains absolute HTTPS Open Graph and Twitter metadata. The old bound script no longer has a secret property or edit trigger and rejected an unauthenticated request. Follow `docs/website-launch-checklist.md` for later releases. The social card uses an approved branded still-life asset resized to 1200 × 630 for this release.
