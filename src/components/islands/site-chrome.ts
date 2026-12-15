/* Behaviour for the shared layout: theme toggle, mobile menu, email copy. No dependencies. */
const THEME_KEY = 'aiuxaleem-theme';
const root = document.documentElement;

/* ---------- Theme (CLAUDE.md 2.5): dark until the visitor chooses (owner instruction, 2 November 2026, L-38); the choice
   persists. The OS preference is not consulted, so a change of it is not followed either. ---------- */
function paintTheme() {
  const dark = root.getAttribute('data-theme') === 'dark';
  document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach(btn => {
    /* The button names what it will do; no aria-pressed, which contradicted that name (L-94). */
    const label = dark ? btn.dataset.labelLight : btn.dataset.labelDark;
    /* The menu's button shows the short words ("Light theme") and keeps the whole sentence as its name, which holds them (2.5.3). */
    if (btn.hasAttribute('data-menu-theme')) { const text = btn.querySelector('[data-theme-text]'); const tip = dark ? btn.dataset.tipLight : btn.dataset.tipDark; if (text && tip) text.textContent = tip; if (label) btn.setAttribute('aria-label', label); }
    else if (label) { btn.setAttribute('aria-label', label); btn.title = (dark ? btn.dataset.tipLight : btn.dataset.tipDark) || label; }
  });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', getComputedStyle(root).getPropertyValue('--surface-page').trim() || meta.getAttribute('content') || '');
}
function setTheme(next: 'light' | 'dark', store: boolean) {
  const apply = () => {
    root.setAttribute('data-theme-switching', '');
    root.setAttribute('data-theme', next);
    if (store) { try { localStorage.setItem(THEME_KEY, next); } catch { /* storage may be blocked */ } }
    requestAnimationFrame(() => requestAnimationFrame(() => root.removeAttribute('data-theme-switching')));
    paintTheme();
  };
  /* The page cross-fades to its new colours (a same-document view transition, styled in motion.css under
     html[data-vt="theme"]). Without the API, with reduced motion, or while a list is already changing, the colours change
     at once. */
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
  if (doc.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches && !root.dataset.vt) {
    root.dataset.vt = 'theme';
    doc.startViewTransition(apply).finished.finally(() => { if (root.dataset.vt === 'theme') delete root.dataset.vt; });
  } else apply();
}
/* After a press, a screen reader hears what changed, not only the button's new name (usability test, 29 November 2026,
   L-99): one polite status, made when first needed. */
let themeStatus: HTMLElement | null = null;
const announceTheme = (next: 'light' | 'dark') => {
  if (!themeStatus) { themeStatus = document.createElement('p'); themeStatus.className = 'cory-visually-hidden'; themeStatus.setAttribute('role', 'status'); document.body.append(themeStatus); }
  const ar = root.lang === 'ar';
  themeStatus.textContent = next === 'light' ? (ar ? 'الوضع الفاتح مفعّل' : 'Light theme on') : (ar ? 'الوضع الداكن مفعّل' : 'Dark theme on');
};
document.querySelectorAll('[data-theme-toggle]').forEach(btn => btn.addEventListener('click', () => { const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; setTheme(next, true); announceTheme(next); }));
paintTheme();

/* ---------- The header is marked once the page has moved under it, and its island lifts a step off the page
   (layout/site-header.astro, L-131). ---------- */
const header = document.querySelector<HTMLElement>('[data-site-header]');
if (header) {
  let queued = false;
  const mark = () => { header.toggleAttribute('data-scrolled', window.scrollY > 8); queued = false; };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  mark();
}

/* ---------- Header menus: one open state for mouse, touch and keyboard, so one menu is open at a time. A mouse opens a
   group on hover and closes it a moment after leaving (time to travel down to the card), so a mouse click on the button
   keeps it open rather than toggling it shut under the pointer. Touch and keyboard toggle it with a tap, Enter or Space;
   Escape, a click outside or focus leaving the group closes it. Without this script, the header's hover rule still opens
   the cards. ---------- */
const groups = [...document.querySelectorAll<HTMLElement>('[data-nav-group]')];
if (groups.length) root.setAttribute('data-nav-ready', '');
const LEAVE_DELAY = 200;
let leaveTimer = 0, pressedWith = '';
const buttonOf = (g: HTMLElement) => g.querySelector<HTMLButtonElement>('.nav-group-button');
const isOpen = (g: HTMLElement) => buttonOf(g)?.getAttribute('aria-expanded') === 'true';
const setOpen = (group: HTMLElement, open: boolean) => {
  clearTimeout(leaveTimer);
  groups.forEach(g => buttonOf(g)?.setAttribute('aria-expanded', String(open && g === group)));
};
const shut = () => { clearTimeout(leaveTimer); groups.forEach(g => buttonOf(g)?.setAttribute('aria-expanded', 'false')); };
groups.forEach(group => {
  const button = buttonOf(group);
  if (!button) return;
  group.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; clearTimeout(leaveTimer); if (!isOpen(group)) setOpen(group, true); });
  // A keyboard user's focus inside the card keeps it open when the mouse wanders off.
  group.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse' || group.contains(document.activeElement) && document.activeElement !== button) return; clearTimeout(leaveTimer); leaveTimer = window.setTimeout(() => { if (isOpen(group)) setOpen(group, false); }, LEAVE_DELAY); });
  button.addEventListener('pointerdown', e => { pressedWith = e.pointerType; });
  button.addEventListener('click', e => {
    const mouse = e.detail > 0 && pressedWith === 'mouse'; pressedWith = '';
    setOpen(group, mouse || !isOpen(group));
  });
  group.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen(group)) { setOpen(group, false); button.focus(); } });
  // Arrow keys walk the card (L-125): Down from the button opens it and lands on its first page, Down and Up move between
  // the pages and stop at the ends, Up from the first goes back to the button, Home and End jump. Tab works as before.
  group.addEventListener('keydown', e => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key) || e.altKey || e.ctrlKey || e.metaKey) return;
    const links = [...group.querySelectorAll<HTMLElement>('.nav-panel-link')]; if (!links.length) return;
    const at = links.indexOf(document.activeElement as HTMLElement);
    if (at < 0 && (document.activeElement !== button || e.key !== 'ArrowDown')) return;
    e.preventDefault();
    if (at < 0) { setOpen(group, true); links[0].focus(); return; }
    if (e.key === 'ArrowUp' && at === 0) { button.focus(); return; }
    links[e.key === 'Home' ? 0 : e.key === 'End' ? links.length - 1 : Math.max(0, Math.min(links.length - 1, at + (e.key === 'ArrowDown' ? 1 : -1)))].focus();
  });
  group.addEventListener('focusout', e => { if (!group.contains(e.relatedTarget as Node | null) && isOpen(group)) setOpen(group, false); });
});
document.addEventListener('click', e => { if (!(e.target as HTMLElement).closest?.('[data-nav-group]')) shut(); });

/* ---------- Mobile menu: focus moves in, Tab stays inside, Escape closes, focus returns, page behind is inert ---------- */
const menu = document.querySelector<HTMLElement>('[data-menu]');
const menuOpener = document.querySelector<HTMLElement>('[data-menu-open]');
if (menu && menuOpener) {
  const outside = () => [...document.body.querySelectorAll<HTMLElement>(':scope > *, #dc-root > .sc-host > *')].filter(el => !el.contains(menu) && el !== menu && !menu.contains(el));
  const focusables = () => [...menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(el => el.offsetParent !== null);
  const close = (restore = true) => {
    if (menu.hidden) return;
    menu.hidden = true; menuOpener.setAttribute('aria-expanded', 'false'); root.style.overflow = '';
    outside().forEach(el => el.removeAttribute('inert'));
    if (restore) menuOpener.focus();
  };
  /* The page behind becomes inert just after the open menu has painted: setting inert restyles the whole page (136 to
     185 ms with a phone's processor on About), which made the tap wait 290 to 510 ms for its first frame (INP, mobile test,
     16 November 2026, L-74). Focus is inside the menu at once and Tab stays there (the trap below), so nothing behind it
     can be reached in between. */
  const open = () => {
    menu.hidden = false; menuOpener.setAttribute('aria-expanded', 'true'); root.style.overflow = 'hidden';
    (menu.querySelector<HTMLElement>('[data-menu-close]') || menu).focus();
    requestAnimationFrame(() => setTimeout(() => { if (!menu.hidden) outside().forEach(el => el.setAttribute('inert', '')); }));
  };
  menuOpener.addEventListener('click', open);
  menu.querySelector('[data-menu-close]')?.addEventListener('click', () => close());
  menu.querySelectorAll('a[href]').forEach(a => a.addEventListener('click', () => close(false)));
  document.addEventListener('keydown', e => {
    if (menu.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const items = focusables(); if (!items.length) return;
    const first = items[0], last = items[items.length - 1], active = document.activeElement;
    if (e.shiftKey && (active === first || active === menu)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
  });
  // The menu only exists below the header's 960px breakpoint; close it if the layout grows past that.
  matchMedia('(min-width: 1100px)').addEventListener('change', e => { if (e.matches) close(false); });
}

/* ---------- Skip link: move focus to <main> ---------- */
document.querySelector('.skip-link')?.addEventListener('click', () => { const main = document.getElementById('main'); if (main) { main.setAttribute('tabindex', '-1'); main.focus({ preventScroll: false }); } });

/* ---------- Email copy, and a line to copy (My Design Systems): idle -> copied, or select the text when the clipboard is blocked ---------- */
document.querySelectorAll<HTMLElement>('[data-email-copy], [data-copy]').forEach(wrap => {
  const link = wrap.querySelector<HTMLElement>('[data-email], [data-copy-text]'), button = wrap.querySelector('button'), status = wrap.querySelector('[role="status"]');
  if (!link || !button || !status) return;
  let timer = 0;
  /* Only the words on screen are copied: the link also carries words for screen readers (" (opens your email app)", the
     subject), and those went onto the clipboard with the address (usability round 2, L-107). */
  const hidden = link.querySelector('.cory-visually-hidden');
  const shown = () => { const c = link.cloneNode(true) as HTMLElement; c.querySelectorAll('.cory-visually-hidden').forEach(n => n.remove()); return (c.textContent || '').trim(); };
  button.addEventListener('click', async () => {
    const say = (text: string, ms: number) => { status.textContent = text; clearTimeout(timer); timer = window.setTimeout(() => { status.textContent = ''; delete wrap.dataset.state; }, ms); };
    try { await navigator.clipboard.writeText(shown()); wrap.dataset.state = 'copied'; say(wrap.dataset.copied || '', 2200); }
    catch { const range = document.createRange(); range.selectNodeContents(link); if (hidden) range.setEndBefore(hidden); const sel = getSelection(); sel?.removeAllRanges(); sel?.addRange(range); say(wrap.dataset.fallback || '', 5000); }
  });
});

/* ---------- Rows that scroll sideways on a narrow screen (site.css [data-scroll-row]): the row can be reached and scrolled with
   the keyboard only while it has something to scroll, so it is no empty tab stop on a wide screen. ---------- */
document.querySelectorAll<HTMLElement>('[data-scroll-row]').forEach(row => {
  if (!row.getAttribute('aria-label')) row.setAttribute('aria-label', row.dataset.scrollRow || 'Scroll sideways for more');
  /* A tab stop only while the row itself scrolls (overflow-x auto or scroll and content wider than the row); the stacked grid never is. */
  const fit = () => { row.tabIndex = /(auto|scroll)/.test(getComputedStyle(row).overflowX) && row.scrollWidth > row.clientWidth + 2 ? 0 : -1; };
  fit(); new ResizeObserver(fit).observe(row);
  /* A card that peeks in from the edge counts as visible to the browser, so focusing its link would not scroll the row: bring the
     whole card to the start when anything in it takes focus (smoothly when motion is allowed). */
  row.addEventListener('focusin', e => { const item = (e.target as HTMLElement).closest('li'); if (item && row.scrollWidth > row.clientWidth + 2) item.scrollIntoView({ block: 'nearest', inline: 'start', behavior: root.getAttribute('data-motion') === 'on' ? 'smooth' : 'auto' }); });
});

/* ---------- Balanced card rows (site.css, [data-cq-balance]) by the cards that show (task 2, 29 November 2026, L-100) ----------
   The stylesheet balances rows by counting children, hidden ones too, so a list paged by "Show more" or narrowed by a filter
   left a lone card under a full row (the AI tools: 7 of 11 showing, the seventh alone). The script marks the cards that end
   the list: from 960 px of container, the last two of 3n + 2 and the last four of 3n + 1 (and all of exactly four) take
   halves, so the last rows read 3, 2, 2 and no card stands alone (this replaces L-59 n's lone third); from 600 to 959 px a
   last odd card spans the row. Without the script the stylesheet's own rule stands. */
const balance = (list: HTMLElement) => {
  const shown = [...list.children].filter((c): c is HTMLElement => c instanceof HTMLElement && !c.hidden);
  [...list.children].forEach(c => { if (c instanceof HTMLElement) { c.removeAttribute('data-half'); c.removeAttribute('data-wide'); } });
  const n = shown.length;
  const halves = n === 4 ? 4 : n % 3 === 2 ? 2 : n % 3 === 1 && n > 4 ? 4 : 0;
  shown.slice(n - halves).forEach(c => c.setAttribute('data-half', ''));
  if (n % 2 === 1) shown[n - 1]?.setAttribute('data-wide', '');
  list.setAttribute('data-js-balance', '');
};
document.querySelectorAll<HTMLElement>('[data-cq-balance]').forEach(list => {
  balance(list);
  const watch = new MutationObserver(() => balance(list));
  watch.observe(list, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
});
