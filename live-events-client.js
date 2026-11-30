/* Browser loader. Sites supply their own renderEvent and visual styles. */
(function (root) {
  async function mount(options) {
    const { container, endpoint = '/api/events', renderEvent, emptyText = 'No upcoming events yet.', errorText = 'Events are temporarily unavailable.' } = options;
    if (!container || typeof renderEvent !== 'function') throw new Error('Events container and renderer are required.');
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.className = 'events-message';
    async function load() {
      container.replaceChildren(status);
      status.textContent = 'Loading events…';
      try {
        const response = await fetch(endpoint, { cache: 'no-store' });
        if (!response.ok) throw new Error('Events unavailable');
        const data = await response.json();
        if (!data || !data.ok || !Array.isArray(data.events)) throw new Error('Invalid events response');
        container.replaceChildren();
        if (!data.events.length) { status.textContent = emptyText; container.append(status); return; }
        data.events.forEach(event => container.append(renderEvent(event)));
      } catch {
        container.replaceChildren();
        status.textContent = errorText + ' ';
        const retry = document.createElement('button');
        retry.type = 'button'; retry.textContent = 'Try again'; retry.addEventListener('click', load);
        status.append(retry); container.append(status);
      }
    }
    await load();
    return { reload: load };
  }
  root.LiveEventsClient = { mount };
})(typeof globalThis === 'object' ? globalThis : this);
