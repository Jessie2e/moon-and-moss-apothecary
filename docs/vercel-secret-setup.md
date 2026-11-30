# Moon & Moss server environment setup

Use the existing Vercel project for `Jessie2e/moon-and-moss-apothecary`. In the Vercel dashboard, open the Moon & Moss project, then **Settings → Environment Variables**. Add these **project-level** values:

| Name | Type | Value |
| --- | --- | --- |
| `LIVE_EVENTS_SCRIPT_URL` | Config | The existing Apps Script `/exec` URL supplied by the owner. |
| `LIVE_EVENTS_SCRIPT_SECRET` | Secret | The exact `SHARED_SECRET` value already in this client's Apps Script properties. |
| `LIVE_EVENTS_TIME_ZONE` | Config | `America/Chicago`, matching the spreadsheet and Apps Script. |

Select **Preview** for the review deployment. Add the same keys for **Production** when preparing the approved release, following any Vercel policy that requires a separate Production Secret value. Do not paste the secret into chat, GitHub, `.env`, the browser console, screenshots, source files, or Vercel build commands. Do not use `VITE_` or `NEXT_PUBLIC_` prefixes. Confirm the three **names and environments**, without revealing values, after saving. Environment-variable changes apply only to new deployments, so this does not alter the current production website by itself.

The Vercel function at `api/events.js` reads these values only on the server. It sends a POST with the shared secret to Apps Script and returns only validated public event fields through GET `/api/events`. A direct visitor cannot access the private Sheet or call the script successfully without the secret.
