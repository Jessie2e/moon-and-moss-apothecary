// Moon & Moss presentation for 2e Studio Live Events Manager v0.2.0.
// Event content is managed in the private client Sheet, not this file.
const eventsGrid = document.querySelector('#events-grid');
const eventDateFormat = (date, options) => new Intl.DateTimeFormat('en-US', {
  ...options, timeZone: 'UTC',
}).format(date);

function renderMoonEvent(event) {
  const date = new Date(`${event.startDate}T12:00:00Z`);
  const card = document.createElement('article');
  card.className = 'event-card';
  const calendar = document.createElement('time');
  calendar.className = 'event-date';
  calendar.dateTime = event.startDate;
  calendar.setAttribute('aria-label', eventDateFormat(date, { dateStyle: 'full' }));
  ['month', 'day', 'year'].forEach((part) => {
    const text = document.createElement('span');
    text.className = `event-date__${part}`;
    text.setAttribute('aria-hidden', 'true');
    text.textContent = eventDateFormat(date, { [part]: part === 'month' ? 'short' : 'numeric' });
    calendar.append(text);
  });

  const copy = document.createElement('div');
  copy.className = 'event-copy';
  const day = document.createElement('p');
  day.className = 'event-weekday';
  const end = event.endDate && event.endDate !== event.startDate
    ? ` – ${eventDateFormat(new Date(`${event.endDate}T12:00:00Z`), { month: 'short', day: 'numeric' })}` : '';
  day.textContent = `${eventDateFormat(date, { weekday: 'long' })}${end}${event.time ? ` · ${event.time}` : ''}`;
  const title = document.createElement('h3');
  title.textContent = event.name;
  const location = document.createElement('p');
  location.className = 'event-location';
  location.textContent = event.location;
  const description = document.createElement('p');
  description.className = 'event-description';
  description.textContent = event.description;
  copy.append(day, title, location, description);
  if (event.imageUrl) {
    const image = document.createElement('img');
    image.className = 'event-image';
    image.src = event.imageUrl; image.alt = event.imageAlt; image.loading = 'lazy';
    copy.append(image);
  }
  if (event.externalUrl) {
    const link = document.createElement('a');
    link.className = 'event-link'; link.href = event.externalUrl;
    link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = 'Event details ↗';
    copy.append(link);
  }
  card.append(calendar, copy);
  return card;
}

if (eventsGrid && window.LiveEventsClient) {
  window.LiveEventsClient.mount({
    container: eventsGrid,
    renderEvent: renderMoonEvent,
    emptyText: 'More gatherings are on the way. Check back soon.',
    errorText: 'We could not load upcoming events right now.'
  });
}
