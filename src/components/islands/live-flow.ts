/* Live flow (owner request, 3 December 2026, L-115): dots travel the routes of a diagram to show which way the work flows,
   the way a live path diagram shows work moving through a system. A block marked [data-live-flow] holds one or more
   invisible route paths (path[data-flow]) and a layer for the dots (g[data-flow-dots]), drawn under the cards so a dot shows
   in the gaps and along the loops and passes beneath a card. A block may instead draw its dots in CSS (Home's process
   rail, [data-flow-pulse]): this script then marks it live and, while motion is on, gives each CSS dot the time its own
   segment takes at the same pace (--pulse-dur), so the rail's dots move as calmly as a diagram's (owner, 3 December 2026).
   The dots say only which way the flow runs; the diagram's words are read out in its place, so nothing depends on them.
   They run only while all of these hold: motion is on (html[data-motion="on"], never under reduced motion, never in the
   checks), the block is on screen, the tab is visible, and the visitor has not pressed Pause. They may run for as long as
   the block is on screen: the owner's exception to the five-second rule for live diagrams (CLAUDE.md 2.7), with a Pause
   control beside every live block (WCAG 2.2.2). Pause is one choice for the whole site, remembered in this browser. */

const KEY = 'live-flow-paused';
const root = document.documentElement;
/* The pace is the motion tokens' (motion.css): --flow-speed is on-screen pixels a second, so every diagram moves alike at
   whatever size it is drawn, and --flow-gap the time between dots on one route. Slowed on 3 December 2026 at the owner's
   word (the playbook's dots were too fast at 90 drawing units a second, a new one every 1.5 s). */
const css = getComputedStyle(root);
const SPEED = Math.max(10, parseFloat(css.getPropertyValue('--flow-speed')) || 40);
/* A time in ms, whether written in ms or s: the build's minifier writes 3000ms as 3s. Never under 500 ms. */
function ms(v: string, fallback: number) { const n = parseFloat(v); if (!Number.isFinite(n)) return fallback; return Math.max(500, /ms\s*$/.test(v) ? n : /s\s*$/.test(v) ? n * 1000 : n); }
const GAP = ms(css.getPropertyValue('--flow-gap'), 3000);
const motionOn = () => root.dataset.motion === 'on';
const NS = 'http://www.w3.org/2000/svg';

let paused = false;
try { paused = localStorage.getItem(KEY) === '1'; } catch { /* storage blocked: not remembered */ }

function syncControls() {
  root.toggleAttribute('data-flow-paused', paused);
  document.querySelectorAll<HTMLButtonElement>('[data-flow-toggle]').forEach(b => {
    b.setAttribute('aria-pressed', String(paused));
    const label = b.querySelector('[data-flow-label]');
    if (label) label.textContent = paused ? 'Play motion' : 'Pause motion';
  });
  blocks.forEach(b => b.sync());
}

interface Block { sync(): void }
const blocks: Block[] = [];

/* A block may hold more than one drawing of the same diagram (content/diagram.astro: a wide one and a portrait one, L-119);
   the dots run on the one that is shown, chosen again when the block changes size. */
type Drawing = { svg: SVGSVGElement; layer: SVGGElement; paths: SVGPathElement[] };
function setup(el: HTMLElement): Block {
  const drawings: Drawing[] = Array.from(el.querySelectorAll<SVGSVGElement>('svg')).flatMap(svg => { const layer = svg.querySelector<SVGGElement>('g[data-flow-dots]'); return layer ? [{ svg, layer, paths: Array.from(svg.querySelectorAll<SVGPathElement>('path[data-flow]')) }] : []; });
  let current: Drawing | undefined, layer: SVGGElement | undefined;
  let routes: { el: SVGPathElement; length: number; offset: number }[] = [];
  const shown = () => drawings.find(d => d.svg.getBoundingClientRect().width > 0);
  let visible = false, frame = 0, startedAt = 0, scale = 1;
  const dots = new Map<string, SVGCircleElement>();
  const pulses = Array.from(el.querySelectorAll<HTMLElement>('[data-flow-pulse]'));
  function pace() {
    if (!motionOn()) return;
    pulses.forEach(p => { const q = p.getBoundingClientRect(), len = Math.max(q.width, q.height); if (len > 0) { p.style.setProperty('--pulse-dur', (len / SPEED).toFixed(2) + 's'); p.style.setProperty('--pulse-len', len.toFixed(1) + 'px'); } });
  }
  if (pulses.length) new ResizeObserver(pace).observe(el);

  function clear() { dots.forEach(c => c.remove()); dots.clear(); }
  function tick(now: number) {
    const t = now - startedAt;
    const seen = new Set<string>();
    routes.forEach((r, ri) => {
      const life = ((r.length * scale) / SPEED) * 1000;
      /* Every dot born on this route within its life is still travelling. */
      const first = Math.max(0, Math.ceil((t - r.offset - life) / GAP));
      for (let n = first; r.offset + n * GAP <= t; n++) {
        const age = t - r.offset - n * GAP;
        if (age > life) continue;
        const key = ri + ':' + n;
        seen.add(key);
        let c = dots.get(key);
        if (!c) { c = document.createElementNS(NS, 'circle'); c.setAttribute('r', '4'); c.setAttribute('class', 'flow-dot'); layer!.appendChild(c); dots.set(key, c); }
        const pt = r.el.getPointAtLength((age / life) * r.length);
        c.setAttribute('cx', pt.x.toFixed(1)); c.setAttribute('cy', pt.y.toFixed(1));
      }
    });
    dots.forEach((c, k) => { if (!seen.has(k)) { c.remove(); dots.delete(k); } });
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    const live = visible && motionOn() && !paused && !document.hidden;
    el.toggleAttribute('data-flow-live', live);
    if (!drawings.length) return;
    if (live && !frame) {
      current = shown(); if (!current || !current.paths.length) return;
      layer = current.layer; routes = current.paths.map((p, i) => ({ el: p, length: p.getTotalLength(), offset: i * (GAP / 4) }));
      scale = current.svg.getScreenCTM()?.a || 1; startedAt = performance.now(); frame = requestAnimationFrame(tick);
    }
    if (!live && frame) { cancelAnimationFrame(frame); frame = 0; clear(); }
  }
  /* The figure changed size: another drawing may be the one shown, or the same one at another scale. */
  if (drawings.length) new ResizeObserver(() => { if (!frame) return; const next = shown(), s = next?.svg.getScreenCTM()?.a || 1; if (next !== current || Math.abs(s - scale) > 0.05) { cancelAnimationFrame(frame); frame = 0; clear(); sync(); } }).observe(el);
  new IntersectionObserver(entries => { visible = entries[entries.length - 1].isIntersecting; sync(); }, { rootMargin: '0px 0px -10% 0px' }).observe(el);
  return { sync };
}

document.querySelectorAll<HTMLElement>('[data-live-flow]').forEach(el => blocks.push(setup(el)));
document.querySelectorAll<HTMLButtonElement>('[data-flow-toggle]').forEach(b => b.addEventListener('click', () => {
  paused = !paused;
  try { localStorage.setItem(KEY, paused ? '1' : '0'); } catch { /* not remembered */ }
  syncControls();
}));
document.addEventListener('visibilitychange', () => blocks.forEach(b => b.sync()));
syncControls();

export {}; /* a module, so its names stay its own */
