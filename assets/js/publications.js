(() => {
  const grid = document.getElementById('research-grid');
  const desktop = window.matchMedia('(min-width: 961px)');
  if (grid) {
    const nav = document.querySelector('.research-navigation');
    const [previous, next] = nav.querySelectorAll('button');
    const cards = Array.from(grid.querySelectorAll('.publication-card'));
    let first = 0;
    const renderCards = () => {
      const columns = desktop.matches ? 3 : cards.length;
      nav.hidden = cards.length <= columns;
      previous.disabled = first === 0;
      next.disabled = first + columns >= cards.length;
      cards.forEach((card, index) => {
        const hidden = index < first || index >= first + columns;
        if (hidden) card.querySelector('button[aria-expanded="true"]')?.click();
        card.hidden = hidden;
      });
    };
    previous.addEventListener('click', () => { first--; renderCards(); });
    next.addEventListener('click', () => { first++; renderCards(); });
    desktop.addEventListener('change', () => {
      grid.querySelectorAll('button[aria-expanded="true"]').forEach(button => button.click());
      first = 0;
      renderCards();
    });
    renderCards();
  }

  // Keep native disclosures when JavaScript is unavailable. With scripting,
  // group the triggers together and show the active panel below the controls.
  for (const card of document.querySelectorAll('.publication-card')) {
    const controls = card.querySelector('.publication-controls');
    const details = controls.querySelectorAll('details');
    if (!details.length) continue;

    const toggles = document.createElement('div');
    toggles.className = 'publication-toggles';
    controls.append(toggles);
    let active = null;

    for (const detail of details) {
      const panel = detail.querySelector('.publication-detail');
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = detail.querySelector('summary').textContent;
      panel.id = card.id + '-' + button.textContent.toLowerCase();
      panel.hidden = true;
      button.setAttribute('aria-controls', panel.id);
      button.setAttribute('aria-expanded', 'false');
      button.addEventListener('click', () => {
        const opening = panel.hidden;
        if (opening && grid && desktop.matches) {
          // Let long abstracts use the whole row without stretching adjacent cards.
          grid.querySelector('button[aria-expanded="true"]')?.click();
          grid.after(panel);
        } else if (grid) {
          card.append(panel);
        }
        if (active) {
          active.panel.hidden = true;
          active.button.setAttribute('aria-expanded', 'false');
        }
        panel.hidden = !opening;
        button.setAttribute('aria-expanded', String(opening));
        active = opening ? { button, panel } : null;
      });
      toggles.append(button);
      card.append(panel);
      detail.remove();
    }
  }

  const filters = document.querySelector('.publication-filters');
  if (!filters) return;
  const lead = filters.querySelector('[data-publication-filter="lead"]');
  const buttons = Array.from(filters.querySelectorAll('[data-publication-year]'));
  const empty = document.querySelector('.publication-empty');
  const search = filters.querySelector('input[type="search"]');
  const results = document.querySelector('.publication-results');
  const normalize = text => text.toLowerCase().normalize('NFKD')
    .replace(/\p{M}/gu, '').replace(/[#*]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const groups = buttons.slice(1).map(button => {
    const key = button.dataset.publicationYear;
    const section = document.getElementById('publications-' + key);
    const cards = Array.from(section.querySelectorAll('.publication-card'), card => {
      const fields = card.querySelectorAll('.publication-title, .publication-authors, .publication-venue-line, .publication-detail p');
      const content = [card.dataset.identifiers, ...Array.from(fields, field => field.textContent)].join(' ');
      // Index both spellings of hyphenated terms, e.g. NEP-kappa and nepkappa.
      const aliases = content.match(/[\p{L}\p{N}]+(?:[-‐‑–][\p{L}\p{N}]+)+/gu) || [];
      const text = normalize(content + ' ' + aliases.join(' ').replace(/[-‐‑–]/g, ''));
      return { card, text };
    });
    return { button, section, cards };
  });

  function render() {
    const selected = groups.find(group => '#' + group.section.id === location.hash);
    buttons[0].setAttribute('aria-pressed', String(!selected));
    const query = search.value.trim().replace(/^https?:\/\/(?:dx\.)?(?:doi\.org\/|arxiv\.org\/(?:abs|pdf)\/)/i, '')
      .replace(/^(?:doi|arxiv):\s*/i, '').replace(/^(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?$/i, '$1');
    const terms = normalize(query).split(' ').filter(Boolean);
    let total = 0;
    for (const group of groups) {
      let count = 0;
      for (const { card, text } of group.cards) {
        card.hidden = (lead.checked && card.dataset.authorRole !== 'lead') ||
          !terms.every(term => text.includes(term));
        if (!card.hidden) count++;
      }
      group.button.setAttribute('aria-pressed', String(selected === group));
      group.button.querySelector('span').textContent = count;
      group.section.querySelector('.publication-year-count').textContent =
        count + (count === 1 ? ' paper' : ' papers');
      group.section.hidden = (selected && selected !== group) || count === 0;
      if (!group.section.hidden) total += count;
    }
    empty.hidden = total !== 0;
    results.textContent = terms.length || lead.checked ? total + (total === 1 ? ' result' : ' results') : '';
  }

  function select(button) {
    const key = button.dataset.publicationYear;
    const url = new URL(location.href);
    url.hash = key === 'all' ? '' : 'publications-' + key;
    history.replaceState(null, '', url);
    render();
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => select(button));
    button.addEventListener('keydown', event => {
      const targets = {
        ArrowRight: (index + 1) % buttons.length,
        ArrowLeft: (index - 1 + buttons.length) % buttons.length,
        Home: 0, End: buttons.length - 1
      };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      const next = buttons[targets[event.key]];
      next.focus();
      select(next);
    });
  });
  search.addEventListener('input', render);
  empty.querySelector('button').addEventListener('click', () => {
    lead.checked = false;
    search.value = '';
    select(buttons[0]);
    search.focus();
  });
  lead.addEventListener('change', render);
  window.addEventListener('hashchange', render);
  window.addEventListener('pageshow', render);
  filters.hidden = false;
  render();
})();
