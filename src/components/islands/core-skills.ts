/* Home's Core AI skills (home/core-skills.astro, L-127): while a skill's row is in the middle of the screen, its link in
   the index, with the plate of the stack it carries, is lit (the link marked aria-current), so the stack shows where the
   reader is. A colour change only, nothing moves, so it runs with motion on and in fade mode; in an automated browser under reduced motion (no
   data-motion) it does not run and nothing is lit, which is how every check sees the page. */
const mode = document.documentElement.getAttribute('data-motion');

if ((mode === 'on' || mode === 'fade') && 'IntersectionObserver' in window) {
  document.querySelectorAll<HTMLElement>('[data-core-skills]').forEach(section => {
    const links = [...section.querySelectorAll<HTMLElement>('[data-index-link]')];
    const rows = [...section.querySelectorAll<HTMLElement>('[data-skill-row]')];
    const light = (k: number) => {
      links.forEach(l => { if (Number(l.dataset.indexLink) === k) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current'); });
    };
    /* Beside the stack (from 1024 px) the lit skill is the last row whose top has passed 45% of the screen, read on each
       scrolled frame while the section is near, so a fast scroll that jumps a row past the middle still lights it, and the
       last skill is lit at the foot (owner, 15 December 2026: the index did not follow the scroll). */
    const wide = matchMedia('(min-width: 1024px)');
    const pick = () => { let k = -1; const mid = innerHeight * 0.45; rows.forEach((r, i) => { if (r.getBoundingClientRect().top <= mid) k = i; }); if (k < 0) links.forEach(l => l.removeAttribute('aria-current')); else light(Number(rows[k].dataset.skillRow)); };
    let near = false, frame = 0;
    new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near && wide.matches) pick(); }, { rootMargin: '50% 0px' }).observe(section);
    addEventListener('scroll', () => { if (near && wide.matches && !frame) frame = requestAnimationFrame(() => { frame = 0; pick(); }); }, { passive: true });
    /* On a narrower screen the rows are a sideways row or a column without the stack: the row in the middle band lights. */
    const seen = new IntersectionObserver(entries => entries.forEach(e => { if (!wide.matches && e.isIntersecting) light(Number((e.target as HTMLElement).dataset.skillRow)); }), { rootMargin: '-45% 0px -50% 0px' });
    rows.forEach(r => seen.observe(r));
  });
}

export {};
