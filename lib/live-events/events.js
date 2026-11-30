/* Live Events Manager v0.2.0. Public-field validation, independent of any client. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LiveEvents = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  const publicFields = ['id', 'name', 'startDate', 'endDate', 'time', 'location', 'description', 'externalUrl', 'imageUrl', 'imageAlt'];
  function validDate(value) {
    if (typeof value !== 'string' || !datePattern.test(value)) return false;
    const [y, m, d] = value.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
  }
  function timeMinutes(value) {
    if (!String(value || '').trim()) return 1440; // Unknown times sort after known times on the same day.
    const match = String(value || '').trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
    if (!match) return null;
    let hour = Number(match[1]);
    const minute = Number(match[2]);
    if (minute > 59 || hour > (match[3] ? 12 : 23) || hour < (match[3] ? 1 : 0)) return null;
    if (match[3]) hour = hour % 12 + (match[3].toUpperCase() === 'PM' ? 12 : 0);
    return hour * 60 + minute;
  }
  function httpsUrl(value) {
    if (!value) return true;
    try { return new URL(value).protocol === 'https:'; } catch { return false; }
  }
  function normalize(raw) {
    if (!raw || typeof raw !== 'object' || raw.status && String(raw.status).toLowerCase() !== 'published') return null;
    const event = Object.fromEntries(publicFields.map(key => [key, String(raw[key] || '').trim()]));
    if (!event.id || !event.name || !event.location || !event.description || !validDate(event.startDate) ||
        event.endDate && (!validDate(event.endDate) || event.endDate < event.startDate) ||
        timeMinutes(event.time) === null || !httpsUrl(event.externalUrl) || !httpsUrl(event.imageUrl) ||
        event.imageUrl && !event.imageAlt) return null;
    return event;
  }
  function upcoming(rows, today) {
    return (Array.isArray(rows) ? rows : []).map(normalize).filter(event => event &&
      (!today || (event.endDate || event.startDate) >= today))
      .sort((a, b) => a.startDate.localeCompare(b.startDate) || timeMinutes(a.time) - timeMinutes(b.time) || a.name.localeCompare(b.name));
  }
  return { validDate, timeMinutes, normalize, upcoming, publicFields };
});
