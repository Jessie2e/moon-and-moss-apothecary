/* Read-only Vercel adapter. Copy into a client site with events.js beside it. */
const { upcoming, validDate } = require('./events');

module.exports = async function eventsHandler(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  if (request.method !== 'GET') return response.status(405).json({ ok: false, error: 'Method not allowed.' });
  const endpoint = process.env.LIVE_EVENTS_SCRIPT_URL;
  const secret = process.env.LIVE_EVENTS_SCRIPT_SECRET;
  const zone = process.env.LIVE_EVENTS_TIME_ZONE || 'America/Chicago';
  if (!endpoint || !secret || !/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(endpoint)) {
    return response.status(503).json({ ok: false, error: 'Events are not configured.' });
  }
  try {
    const upstream = await fetch(endpoint, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'events', secret }), redirect: 'follow', signal: AbortSignal.timeout(12000)
    });
    if (!upstream.ok) throw new Error('Upstream unavailable');
    const data = await upstream.json();
    if (!data || data.ok !== true || !Array.isArray(data.events)) throw new Error('Invalid upstream data');
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(new Date()).map(part => [part.type, part.value]));
    const today = `${parts.year}-${parts.month}-${parts.day}`;
    if (!validDate(today)) throw new Error('Invalid time zone');
    return response.status(200).json({ ok: true, events: upcoming(data.events, today) });
  } catch {
    return response.status(502).json({ ok: false, error: 'Events are temporarily unavailable.' });
  }
};
