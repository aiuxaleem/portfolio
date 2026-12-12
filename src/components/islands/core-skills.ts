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
    const seen = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) light(Number((e.target as HTMLElement).dataset.skillRow)); }), { rootMargin: '-45% 0px -50% 0px' });
    rows.forEach(r => seen.observe(r));
  });
}

export {};
