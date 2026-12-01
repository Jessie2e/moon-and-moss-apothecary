// Cloudflare Pages adapter for the existing Vercel live-events endpoint.
// The shared secret remains in Vercel's server-side environment.
const EVENTS_URL = 'https://moon-and-moss-apothecary.vercel.app/api/events';

const json = (body, status) => new Response(JSON.stringify(body), {
  status,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  },
});

export async function onRequest({ request }) {
  if (request.method !== 'GET') {
    return json({ ok: false, error: 'Method not allowed.' }, 405);
  }

  try {
    const upstream = await fetch(EVENTS_URL, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(12000),
    });
    if (!upstream.ok) throw new Error('Events unavailable');
    const data = await upstream.json();
    if (data?.ok !== true || !Array.isArray(data.events)) {
      throw new Error('Invalid events response');
    }
    return json({ ok: true, events: data.events }, 200);
  } catch {
    return json({ ok: false, error: 'Events are temporarily unavailable.' }, 502);
  }
}
