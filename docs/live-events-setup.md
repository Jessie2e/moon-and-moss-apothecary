# Moon & Moss Live Events Manager

This site uses 2e Studio Live Events Manager v0.2.0. The existing homepage events section and card styling remain. `events.js` renders events from `/api/events`; `live-events-client.js` supplies loading, empty, error, and retry states. The Vercel function reads its connection settings from server-side environment variables only. Checkout, payment, and shipping behavior were not changed.

## Event content

`docs/events-migration.csv` records the two events previously hard-coded on the homepage. The original entries had no times. The November 7, 2026 Hometown Heroes event is retained in the private Sheet as an expired Draft. The December 12, 2026 Seasons Creepings event remains Published, with its time blank. A temporary test row was cleared. No event details were invented.

## Access and configuration

The Sheet is owned by 2e Studio. Its event-processing Apps Script is now a **standalone, studio-only project**, separate from the client-editable Sheet. The old Sheet-bound script has no `SHARED_SECRET` property and no installable edit trigger. The standalone project owns the edit trigger and web app deployment. Client Sheet editors must not be granted access to the standalone project or Vercel settings.

The existing Vercel project has `LIVE_EVENTS_SCRIPT_URL` and `LIVE_EVENTS_TIME_ZONE` as Config values and `LIVE_EVENTS_SCRIPT_SECRET` as a Secret value for Production and Preview. No IDs, URLs, or secret values are committed to this repository. New deployments are required when environment values change.

## Deployment and verification

The established repository is `Jessie2e/moon-and-moss-apothecary`; `main` deploys through the existing Vercel project to the established website and custom domain. The review branch is `codex/live-events-manager`. A refreshed Preview deployment read the newly deployed standalone script and returned the approved public event fields. Draft and expired rows were excluded. Direct requests without the shared secret are rejected by the Apps Script handler.

Before closing the launch, verify the production `/api/events` response and homepage card, final-domain HTTPS and social metadata/image, and that the old bound deployment cannot return events. Follow `docs/website-launch-checklist.md` for the retained 2e Studio launch requirements. The social card uses an approved branded still-life asset resized to 1200 × 630 for this release.
