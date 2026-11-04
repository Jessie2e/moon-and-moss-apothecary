// UPCOMING EVENTS — edit this list to update the homepage.
// Use YYYY-MM-DD dates. Location and description are plain text.
// Keep entries in display order; add only confirmed event details.
const upcomingEvents = [
  {
    date: '2026-11-07',
    name: 'National Hometown Heroes Day',
    location: 'In-store community event',
    description: 'Honoring local first responders and veterans with activities and exclusive 10% hero discounts.',
  },
  {
    date: '2026-12-12',
    name: '3rd Annual Seasons Creepings Art Festival',
    location: 'Warrior, Alabama',
    description: 'A spooky Christmas market with 50+ alternative art, oddities, and handmade vendors.',
  },
];

const eventsGrid = document.querySelector('#events-grid');
const eventDateFormat = (date, options) => new Intl.DateTimeFormat('en-US', {
  ...options, timeZone: 'UTC',
}).format(date);

upcomingEvents.forEach((event) => {
  if (!eventsGrid) return;
  const date = new Date(`${event.date}T12:00:00Z`);
  const card = document.createElement('article');
  card.className = 'event-card';

  const calendar = document.createElement('time');
  calendar.className = 'event-date';
  calendar.dateTime = event.date;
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
  day.textContent = eventDateFormat(date, { weekday: 'long' });
  const title = document.createElement('h3');
  title.textContent = event.name;
  const location = document.createElement('p');
  location.className = 'event-location';
  location.textContent = event.location;
  const description = document.createElement('p');
  description.className = 'event-description';
  description.textContent = event.description;
  copy.append(day, title, location, description);
  card.append(calendar, copy);
  eventsGrid.append(card);
});
