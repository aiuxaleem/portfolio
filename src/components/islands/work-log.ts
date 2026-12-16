/* The work log's behaviour (pages/work-log.astro, L-134): the search field, the status and area chips, the live count,
   Clear, the empty state and each area's "Show more".
   A row shows when every search word appears in its work, product or area and, for each group with a choice, one of the
   chosen values matches (within a group any chosen value matches). An area with no matching row is hidden, and its count
   says how many of its rows match. Each area shows twelve rows; "Show more" adds the next twelve and moves focus to the
   first of them (L-59); any change of search or filter starts again from twelve. The choice is kept in the address
   (?status=Shipped&area=product-design&q=logo), so a filtered view can be shared. Without JavaScript the bar is hidden
   and every row shows. */
const bar = document.querySelector<HTMLElement>('[data-wl-filters]');
if (bar) {
  const PAGE = 12;
  const fold = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const search = bar.querySelector<HTMLInputElement>('[data-wl-search]');
  const count = bar.querySelector<HTMLElement>('[data-wl-count]');
  const empty = document.querySelector<HTMLElement>('[data-wl-empty]');
  const clears = [...document.querySelectorAll<HTMLButtonElement>('[data-wl-clear]')];
  const barClear = bar.querySelector<HTMLButtonElement>('[data-wl-clear]');
  const groups = [...bar.querySelectorAll<HTMLElement>('[data-wl-group]')].map(g => ({ key: g.dataset.wlGroup!, chips: [...g.querySelectorAll<HTMLButtonElement>('[data-wl-value]')] }));
  const areas = [...document.querySelectorAll<HTMLElement>('[data-wl-area]')].map(section => ({
    section,
    n: section.querySelector<HTMLElement>('[data-wl-area-n]'),
    total: section.querySelectorAll('[data-wl-item]').length,
    more: section.querySelector<HTMLElement>('[data-wl-more]'),
    button: section.querySelector<HTMLButtonElement>('[data-wl-show-more]'),
    rows: [...section.querySelectorAll<HTMLElement>('[data-wl-item]')].map(row => ({ row, status: row.dataset.status || '', area: row.dataset.area || '', text: fold(row.dataset.text || '') })),
    limit: PAGE,
  }));
  const all = areas.reduce((n, a) => n + a.rows.length, 0);
  const pressed = (chips: HTMLButtonElement[]) => chips.filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.dataset.wlValue!);

  const apply = (remember: boolean, focusIn?: (typeof areas)[number]) => {
    const chosen = Object.fromEntries(groups.map(g => [g.key, pressed(g.chips)]));
    const words = fold(search?.value || '').split(/\s+/).filter(Boolean);
    const active = words.length > 0 || groups.some(g => chosen[g.key].length > 0);
    let shown = 0;
    for (const a of areas) {
      const matching = a.rows.filter(r => (!chosen.status?.length || chosen.status.includes(r.status)) && (!chosen.area?.length || chosen.area.includes(r.area)) && words.every(w => r.text.includes(w)));
      const visible = matching.slice(0, matching.length - a.limit <= 3 ? matching.length : a.limit); /* three or fewer left over show at once (L-102) */
      let firstNew: HTMLElement | undefined;
      for (const r of a.rows) { const show = visible.includes(r); if (show && r.row.hidden && !firstNew && focusIn === a) firstNew = r.row; r.row.hidden = !show; }
      a.section.hidden = matching.length === 0;
      if (a.n) a.n.textContent = matching.length === a.total ? String(a.total) : `${matching.length} of ${a.total}`;
      if (a.more) a.more.hidden = visible.length >= matching.length;
      if (a.button && visible.length < matching.length) a.button.textContent = `Show ${Math.min(PAGE, matching.length - visible.length)} more`;
      if (firstNew) { firstNew.tabIndex = -1; firstNew.focus(); }
      shown += matching.length;
    }
    if (count) count.textContent = active ? `Showing ${shown} of ${all} pieces of work` : `${all} pieces of work`;
    if (barClear) barClear.hidden = !active || shown === 0;
    if (empty) empty.hidden = shown !== 0;
    if (!remember) return;
    const url = new URL(location.href);
    for (const g of groups) { if (chosen[g.key].length) url.searchParams.set(g.key, chosen[g.key].join(',')); else url.searchParams.delete(g.key); }
    if (words.length) url.searchParams.set('q', (search?.value || '').trim()); else url.searchParams.delete('q');
    history.replaceState(null, '', url);
  };
  const reset = () => areas.forEach(a => { a.limit = PAGE; });

  groups.forEach(g => g.chips.forEach(chip => chip.addEventListener('click', () => { chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true')); reset(); apply(true); })));
  clears.forEach(b => b.addEventListener('click', () => { groups.forEach(g => g.chips.forEach(c => c.setAttribute('aria-pressed', 'false'))); if (search) search.value = ''; reset(); apply(true); search?.focus(); }));
  if (search) { let timer = 0; search.addEventListener('input', () => { window.clearTimeout(timer); timer = window.setTimeout(() => { reset(); apply(true); }, 120); }); }
  areas.forEach(a => a.button?.addEventListener('click', () => { a.limit += PAGE; apply(false, a); }));

  /* A choice carried in the address when the page opened: from a shared link. */
  const params = new URL(location.href).searchParams;
  groups.forEach(g => { const wanted = (params.get(g.key) || '').split(',').filter(Boolean); g.chips.forEach(c => c.setAttribute('aria-pressed', String(wanted.includes(c.dataset.wlValue!)))); });
  if (search && params.has('q')) search.value = params.get('q') || '';
  apply(false);
}
export {};
