# Moon & Moss Live Events Manager review setup

This site uses 2e Studio Live Events Manager v0.2.0. It preserves the existing homepage events section and card styling. `events.js` now renders events from `/api/events`; `live-events-client.js` handles loading, empty, error, and retry states. `api/events.js` is a Vercel read-only function. No checkout or payment behavior changed.

## Current content migration

`docs/events-migration.csv` preserves the two previously hard-coded event descriptions, dates, and locations. The original entries had **no times**. They were copied into the private Sheet on 2026-11-30. The November 7, 2026 event is Draft and expired. The December 12, 2026 event remains Published, as it is on the current public site, and its time remains blank. Live Events Manager v0.2.0 supports published events without an announced time. No event details were invented.

## Account setup

The private Moon & Moss Sheet and Apps Script are installed under the owner's Google account. The existing web app deployment was updated to Version 2 with the reviewed v0.2.0 `Code.gs` on 2026-11-30; its `/exec` URL and Script properties were kept. The three server-side variables, `LIVE_EVENTS_SCRIPT_URL`, `LIVE_EVENTS_SCRIPT_SECRET`, and `LIVE_EVENTS_TIME_ZONE`, are configured in the existing Vercel project for **Preview only**. The owner entered the secret directly in Vercel's Secret environment-variable UI; it was not handled by the implementation agent or added to Git or browser code.

Follow [Vercel server environment setup](vercel-secret-setup.md) for exact variable names and safe dashboard steps.

## Hosting gate

The public GitHub repository is `Jessie2e/moon-and-moss-apothecary`, and its latest production deployment was created by `vercel[bot]` from `main` at commit `48bd096`. The established Vercel address is `moon-and-moss-apothecary.vercel.app`; the custom domain is served through Cloudflare and currently shows the same static events section. `api/events.js` uses Vercel's serverless route convention. The review branch is `codex/live-events-manager`; its Vercel Preview deployment successfully retrieved events through `/api/events`. Neither the current production domain nor its Vercel address has the live function deployed yet. Do not push to `main` or deploy production until approved.

## Review and launch

Production deployment requires explicit approval. Configure the same three Vercel variables for Production as part of that release, then follow `docs/website-launch-checklist.md` for final-domain checks, including social preview verification. The current social metadata was not changed by this integration.

Local review on 2026-11-30: five component tests passed for draft/expired filtering, optional times, sorting, public-field allowlisting, and GET-only endpoint behavior. JavaScript syntax and `git diff --check` passed. Headless browser fixtures with fictional events showed no horizontal overflow at 390px, 820px, or 1440px; the retry button recovered from a simulated network error to the empty state. The Sheet is private with one owner permission. A request to the deployed Apps Script without a secret returned `{"ok":false,"error":"Forbidden."}`. The Preview `/api/events` route returned only the December event. A fictional future test row appeared in Preview when Published, was excluded when Draft, and was removed after testing. The Preview homepage rendered one event card and its HTML contained neither the Sheet ID nor the Apps Script deployment ID. Final-domain verification remains pending an approved production deployment.
