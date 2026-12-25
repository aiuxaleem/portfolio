/* Cards that stack as the page scrolls (owner request, 16 November 2026, L-76: "if there are more than 3 cards ... animate
   them in a card stack on scroll, next cards will show up"). A list marked `data-stack-scroll` with four or more cards
   showing: each row of cards sticks under the header, the next row slides over it, and the row underneath recedes (a
   little smaller, dimmed toward the page) as it is covered. The cards keep their place in the flow, so the page is no
   longer than before and nothing shifts (CLS); only `position: sticky` and two custom properties change (motion.css).
   - A row taller than the screen sticks only once its foot is on screen (its top goes above the header), so no part of a
     card is covered before it has been seen.
   - Rows are found from the layout, so a grid of three, two or one column stacks row by row, and a filter or "Show more"
     that changes the list rebuilds the rows.
   - A focused card comes to the front (motion.css, 2.4.11: focus never hidden).
   - Only with motion on (html[data-motion="on"]): reduced motion, fade mode and the automated checks see the plain list.
     Not on a short screen (under 600 px tall: phone landscape), where a stuck row would take the whole view.
   - A list stacks only while its tallest row is a small share of the room under the header (L-99, below). One list may
     carry a share of its own in `data-stack-limit`, at the owner's word for that list: the seven deliverables of
     /design-process stack while a card is at most 0.8 of the room (owner request, 25 December 2026, L-146: "can you do
     stack onscroll animation to the 7 cards"). Never more than the room: a card is whole on screen before the next one
     reaches it. */
const root = document.documentElement;
const lists = [...document.querySelectorAll<HTMLElement>('[data-stack-scroll]')];
const tall = matchMedia('(min-height: 600px)');

if (lists.length && root.dataset.motion === 'on') {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const EDGE = 10; /* each later row sticks this much lower, so the edges of the rows beneath show as a deck */
  const GAP = 16;
  const SHORT = 0.45; /* the tallest row a stacking list may hold, as a share of the room under the header (L-99) */

  type Row = { items: HTMLElement[]; natural: number; height: number; top: number; recede: number };
  const state = new Map<HTMLElement, Row[]>();

  /* Where the header's foot is, which is where cards stick (the island's band, layout/site-header.astro, L-131). */
  const headerFoot = () => {
    if (!header) return 0;
    const t = getComputedStyle(header).transform;
    let foot = header.getBoundingClientRect().bottom - (t && t !== 'none' ? new DOMMatrixReadOnly(t).m42 : 0);
    return foot;
  };

  const visible = (list: HTMLElement) => [...list.children].filter((li): li is HTMLElement => li instanceof HTMLElement && !li.hidden && li.offsetParent !== null);

  const measure = (list: HTMLElement) => {
    const items = visible(list);
    /* Not a row that scrolls sideways (cards on a narrow container, L-56): it is its own scroller. */
    const sideways = /auto|scroll/.test(getComputedStyle(list).overflowX);
    const on = tall.matches && items.length >= 4 && !sideways;
    /* Natural places are read with the stacking off, so a stuck card does not report where it is stuck. */
    list.removeAttribute('data-stacking');
    if (!on) { state.delete(list); items.forEach(li => { li.style.removeProperty('--stack-top'); li.style.removeProperty('--stack-recede'); }); return; }
    const base = headerFoot() + GAP;
    const y = window.scrollY;
    const rows: Row[] = [];
    for (const li of items) {
      const box = li.getBoundingClientRect();
      const natural = Math.round(box.top + y);
      const row = rows.find(r => Math.abs(r.natural - natural) < 4);
      if (row) { row.items.push(li); row.height = Math.max(row.height, box.height); }
      else rows.push({ items: [li], natural, height: box.height, top: 0, recede: -1 });
    }
    /* One row has nothing to stack on. And a row is covered from its foot up as soon as it sticks, which is where a reader
       still is on a card that is tall for the screen: three of five usability testers lost the part they came for (Build with
       it, the Claude Code steps, a loaded LinkedIn post; 29 November 2026, L-99). So a list stacks only while every row is at
       most SHORT of the room under the header (or the list's own share, `data-stack-limit`); a list with a taller row, on
       this screen, reads as a plain list. */
    const room = window.innerHeight - (base - GAP);
    const own = parseFloat(list.dataset.stackLimit || '');
    const limit = own > 0 ? Math.min(own, 1) : SHORT;
    if (rows.length < 2 || rows.some(r => r.height > room * limit)) { state.delete(list); items.forEach(li => { li.style.removeProperty('--stack-top'); li.style.removeProperty('--stack-recede'); }); return; }
    const edge = base - GAP; /* the header's foot */
    rows.forEach((r, i) => {
      r.top = Math.round(Math.min(base + Math.min(i, 3) * EDGE, window.innerHeight - r.height - GAP));
      /* A row that fits between the header and the screen's foot gives up the gap and the deck's offset before it would go
         under the header: only a row taller than that rises above the header's foot. */
      if (r.height <= window.innerHeight - edge) r.top = Math.max(r.top, Math.round(edge));
      r.items.forEach(li => li.style.setProperty('--stack-top', `${r.top}px`));
    });
    state.set(list, rows);
    list.setAttribute('data-stacking', '');
  };

  /* How far each row is covered by the next: 0 while the next row is below its foot, 1 once the next row is stuck on it. */
  const paint = () => {
    const y = window.scrollY;
    state.forEach(rows => rows.forEach((r, i) => {
      const next = rows[i + 1];
      let p = 0;
      if (next) {
        const nextAt = Math.max(next.natural - y, next.top);
        const span = r.top + r.height - next.top;
        p = span > 0 ? Math.min(1, Math.max(0, (r.top + r.height - nextAt) / span)) : 0;
      }
      p = Math.round(p * 50) / 50;
      if (p !== r.recede) { r.recede = p; r.items.forEach(li => li.style.setProperty('--stack-recede', String(p))); }
    }));
  };

  let frame = 0;
  const schedule = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; paint(); }); };
  let rebuild = 0;
  const remeasure = () => { cancelAnimationFrame(rebuild); rebuild = requestAnimationFrame(() => { lists.forEach(measure); paint(); }); };

  lists.forEach(list => {
    /* A filter or "Show more" hides and shows rows of the list. */
    new MutationObserver(remeasure).observe(list, { subtree: false, childList: true, attributes: true, attributeFilter: ['hidden'] });
    [...list.children].forEach(li => new MutationObserver(remeasure).observe(li, { attributes: true, attributeFilter: ['hidden'] }));
  });
  new ResizeObserver(remeasure).observe(document.body);
  tall.addEventListener('change', remeasure);
  addEventListener('scroll', schedule, { passive: true });
  /* Pictures and fonts that arrive late change the cards' heights. */
  addEventListener('load', remeasure, { once: true });
  remeasure();
}

/* A module, so its names stay its own (site-chrome.ts has a root too). */
export {};
