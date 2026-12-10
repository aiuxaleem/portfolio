/* The portrait drawing of a diagram, for a narrow column (owner, 5 December 2026, L-119: "make it big"). The wide drawings
   in art/diagrams.ts are 480 to 688 units across, so on a phone they were drawn at about half size and their words came out
   at 7 to 9 px. A portrait drawing is 336 units across and reads top to bottom, so on a 390 px phone it is drawn at about
   full size: the mono words at about 12 px and the labels at about 15 px. content/diagram.astro shows it while the figure is
   under 520 px wide (the design's container breakpoint) and the wide drawing from there up, unchanged.
   Each diagram describes its portrait form as steps (the same words as its wide drawing, nothing added); this module lays
   them out in the site's illustration style (the same classes as the wide drawings: every colour a semantic token) and
   gives the routes the live dots travel (islands/live-flow.ts). The kinds of step:
   - a card: one step in the chain, drawn full width;
   - split: two cards side by side, the chain branching into them (ends: true when the branches finish there);
   - side: a chain card with a second card beside it (an arrow to it, or a plain line when it runs alongside);
   - group: several cards stacked tightly, fed from the left and gathered on the right;
   and around them: loops back up the right-hand margin (dashed in the accent colour, or solid for a ring), a bypass down
   the margin, an input coming in from the margin, a card in the margin that feeds two steps, and lines of mono text above
   and below. A dashed card is a planned step: it gets a dashed arrow and no route. */

export type PCard = { k?: 'card' | 'chip' | 'fill' | 'dashed'; m?: string; l: string; note?: readonly string[] };
export type PRow = PCard | { split: readonly PCard[]; ends?: boolean } | { side: readonly [PCard, PCard]; plain?: boolean; note?: string } | { group: readonly PCard[] };
export interface Portrait {
  note?: readonly string[];
  rows: readonly PRow[];
  loops?: readonly { from: number; to: number; label?: string | readonly string[]; solid?: boolean }[];
  bypass?: readonly { from: number; to: number }[];
  input?: { to: number; label: string };
  feed?: { card: PCard; to: readonly [number, number]; labels: readonly [string, string] };
  end?: readonly string[];
  w?: number;
  chainW?: number;
}

type Box = { x: number; y: number; w: number; h: number; c: PCard };
type Placed = { kind: 'one' | 'split' | 'side' | 'group'; boxes: Box[]; ends?: boolean; plain?: boolean; note?: string };

const CH = 56, GH = 40, GAP = 26, LINE = 18, MONO = 7.9; /* card height, label-only card height, row gap, mono line, mono advance */
const isCard = (r: PRow): r is PCard => 'l' in r;
const cx = (b: Box) => b.x + b.w / 2, cy = (b: Box) => b.y + b.h / 2, right = (b: Box) => b.x + b.w, bottom = (b: Box) => b.y + b.h;
const n = (v: number) => Math.round(v * 10) / 10;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* Words wrapped to the room there is, never cut or reordered. */
function wrap(text: string | readonly string[], room: number): string[] {
  if (typeof text !== 'string') return text.flatMap(t => wrap(t, room));
  const max = Math.max(4, Math.floor(room / MONO)), out: string[] = [];
  for (const word of text.split(' ')) { const last = out[out.length - 1]; if (last !== undefined && (last + ' ' + word).length <= max) out[out.length - 1] = last + ' ' + word; else out.push(word); }
  /* Balanced, never a lone short word on the last line ("backlog rebuilt / in"): words move down while that evens the lines. */
  while (out.length > 1) {
    const prev = out[out.length - 2].split(' '), lastLine = out[out.length - 1];
    if (prev.length < 2) break;
    const moved = prev[prev.length - 1] + ' ' + lastLine, kept = prev.slice(0, -1).join(' ');
    if (moved.length > max || Math.max(kept.length, moved.length) >= Math.max(prev.join(' ').length, lastLine.length)) break;
    out[out.length - 2] = kept; out[out.length - 1] = moved;
  }
  return out;
}
/* An orthogonal path through the points, its corners rounded. */
function ortho(pts: [number, number][], r = 10): string {
  let d = `M${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1], [x, y] = pts[i], [nx, ny] = pts[i + 1];
    const a = Math.min(r, Math.hypot(x - px, y - py) / 2), b = Math.min(r, Math.hypot(nx - x, ny - y) / 2);
    const ux = Math.sign(x - px), uy = Math.sign(y - py), vx = Math.sign(nx - x), vy = Math.sign(ny - y);
    d += `L${n(x - ux * a)} ${n(y - uy * a)}Q${n(x)} ${n(y)} ${n(x + vx * b)} ${n(y + vy * b)}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  return d + `L${n(lx)} ${n(ly)}`;
}
/* From one point down to another: straight when they line up, an S-curve when they do not. */
function down(x1: number, y1: number, x2: number, y2: number): string {
  if (Math.abs(x1 - x2) < 0.5) return `M${n(x1)} ${n(y1)}V${n(y2)}`;
  const ym = (y1 + y2) / 2;
  return `M${n(x1)} ${n(y1)}C${n(x1)} ${n(ym)} ${n(x2)} ${n(ym)} ${n(x2)} ${n(y2)}`;
}
/* A fork or a join between a row of one and a row of two: down, across, down, its corners rounded, so the branches start
   and end square under their cards rather than as skewed hairlines (round 2 of the review). */
function fork(x1: number, y1: number, x2: number, y2: number): string {
  if (Math.abs(x1 - x2) < 0.5) return `M${n(x1)} ${n(y1)}V${n(y2)}`;
  const ym = (y1 + y2) / 2;
  return ortho([[x1, y1], [x1, ym], [x2, ym], [x2, y2]], 8);
}
const tip = { down: (x: number, y: number) => `M${n(x - 4)} ${n(y - 4)}l4 4 4-4`, right: (x: number, y: number) => `M${n(x - 4)} ${n(y - 4)}l4 4-4 4`, left: (x: number, y: number) => `M${n(x + 4)} ${n(y - 4)}l-4 4 4 4` };

export function portrait(p: Portrait): { viewBox: string; svg: string; flow: string[] } {
  const hasSide = p.rows.some(r => !isCard(r) && 'side' in r);
  const W = p.w ?? (hasSide ? 352 : 336);
  const margin = !!(p.loops?.length || p.bypass?.length || p.input || p.feed);
  /* A chain with a card beside one of its steps keeps one straight column on the left, the side card to its right, so no
     arrow bends between steps (L-120). */
  /* A plain chain is 256 units wide, the width of a group's cards, so its cards fill the figure rather than leave gutters
     (round 3 of the review). */
  const oneW = hasSide ? 176 : margin ? (p.chainW ?? 168) : 256, oneX = hasSide || margin ? 16 : (W - 256) / 2;
  const pairW = 140, pairX = margin ? [16, 172] : [(W - 296) / 2, (W - 296) / 2 + 156];
  const sideX = oneX + oneW + 28, sideW = W - 8 - sideX;
  const groupX = 40, groupW = W - 80, busL = 24, busR = W - 24;
  const strokes: string[] = [], texts: string[] = [], cards: string[] = [], flow: string[] = [];
  const R = oneX + oneW, labelX = R + 14;
  /* A ring's words that would need more than two lines beside it go under it instead, the row below moved down to make room. */
  const under = new Map<number, string[]>();
  (p.loops || []).forEach(l => { if (l.from === l.to && l.label) { const lines = wrap(l.label, W - 8 - (R + 42)); if (lines.length > 4) under.set(l.from, wrap(l.label, W - 8 - (oneX + oneW / 2 + 16))); } });

  /* Layout, top to bottom. A note about the whole figure starts on the first card's edge. */
  const r0 = p.rows[0], noteX = isCard(r0) ? oneX : 'group' in r0 ? groupX : 'split' in r0 ? pairX[0] : oneX;
  let y = 16;
  (p.note || []).forEach((line, i) => { texts.push(`<text class="pa-mono" x="${noteX}" y="${22 + i * LINE}">${esc(line)}</text>`); y = 22 + i * LINE + LINE; });
  const rows: Placed[] = [];
  p.rows.forEach((r, i) => {
    const prev = rows[i - 1];
    if (i > 0) y += GAP + (prev.boxes[0].c.note?.length ?? 0) * LINE + (under.get(i - 1)?.length ?? 0) * LINE + (prev.kind === 'group' || !isCard(r) && 'group' in r ? 8 : 0);
    if (isCard(r)) rows.push({ kind: 'one', boxes: [{ x: oneX, y, w: oneW, h: CH, c: r }] });
    else if ('split' in r) {
      /* Under a chain kept to the left beside a side card, the pair's first card sits straight under the chain, so its branch has
         no kink; with a margin the pair keeps clear of the margin's lines. */
      const snap = hasSide && !margin && prev && prev.kind !== 'split' && prev.kind !== 'group' ? cx(prev.boxes[0]) - pairW / 2 : undefined;
      const xs = snap !== undefined && snap >= 16 && snap + 156 + pairW <= W - 8 ? [snap, snap + 156] : pairX;
      rows.push({ kind: 'split', ends: r.ends, boxes: r.split.map((c, j) => ({ x: xs[j], y, w: pairW, h: CH, c })) });
    }
    else if ('side' in r) rows.push({ kind: 'side', plain: r.plain, note: r.note, boxes: [{ x: oneX, y, w: oneW, h: CH, c: r.side[0] }, { x: sideX, y, w: sideW, h: CH, c: r.side[1] }] });
    else { const h = r.group.every(c => c.m) ? CH : GH; rows.push({ kind: 'group', boxes: r.group.map((c, j) => ({ x: groupX, y: y + j * (h + 10), w: groupW, h, c })) }); }
    const last = rows[i].boxes[rows[i].boxes.length - 1];
    y = bottom(last);
  });
  const chain = (i: number) => rows[i].boxes[0];
  const outs = (row: Placed) => row.kind === 'split' ? row.boxes : [row.boxes[0]];

  /* The arrows between rows. */
  for (let i = 0; i < rows.length - 1; i++) {
    const a = rows[i], b = rows[i + 1];
    if (a.kind === 'split' && a.ends) continue;
    const dashed = b.boxes.every(x => x.c.k === 'dashed');
    const cls = dashed ? 'pa-dashed' : 'pa-stroke';
    if (b.kind === 'group') {
      const o = outs(a)[0];
      for (const c of b.boxes) strokes.push(`<path class="${cls}" d="${ortho([[cx(o), bottom(o) + 6], [cx(o), bottom(o) + 18], [busL, bottom(o) + 18], [busL, cy(c)], [c.x - 6, cy(c)]])}"/><path class="pa-stroke" d="${tip.right(c.x - 6, cy(c))}"/>`);
    } else if (a.kind === 'group') {
      const t = b.boxes[0];
      for (const c of a.boxes) strokes.push(`<path class="${cls}" d="${ortho([[right(c) + 6, cy(c)], [busR, cy(c)], [busR, t.y - 18], [cx(t), t.y - 18], [cx(t), t.y - 6]])}"/>`);
      strokes.push(`<path class="pa-stroke" d="${tip.down(cx(t), t.y - 6)}"/>`);
    } else {
      const ins = b.kind === 'split' ? b.boxes : [b.boxes[0]];
      const branch = a.kind === 'split' || b.kind === 'split' ? fork : down;
      for (const o of outs(a)) for (const t of ins) strokes.push(`<path class="${cls}" d="${branch(cx(o), bottom(o) + 6, cx(t), t.y - 6)}"/><path class="pa-stroke" d="${tip.down(cx(t), t.y - 6)}"/>`);
    }
  }
  /* A side card: an arrow to it, or a plain line beside, and the line's note. */
  rows.forEach(r => {
    if (r.kind !== 'side') return;
    const [a, b] = r.boxes;
    strokes.push(r.plain ? `<path class="pa-stroke" d="M${right(a) + 4} ${cy(a)}H${b.x - 4}"/>` : `<path class="pa-stroke" d="M${right(a) + 4} ${cy(a)}H${b.x - 4}"/><path class="pa-stroke" d="${tip.right(b.x - 4, cy(a))}"/>`);
    if (!r.plain) flow.push(`M${cx(a)} ${cy(a)}H${cx(b)}`);
    /* The note names the line, so it sits over the line's end at the side card's corner, not under the card as its detail. */
    if (r.note) texts.push(`<text class="pa-mono" x="${right(a) + 4}" y="${b.y - 8}">${esc(r.note)}</text>`);
  });

  /* Loops back up the margin: a ring's return is solid, every other loop dashed in the accent colour. A loop's words sit
     where it leaves its step, just above the line, not halfway up beside a step they have nothing to do with (L-120). */
  let outer = 0;
  (p.loops || []).forEach(l => {
    const a = chain(l.from), b = chain(l.to), line = l.solid ? 'pa-stroke' : 'pa-accent pa-loop', head = l.solid ? 'pa-stroke' : 'pa-accent';
    if (l.from === l.to) {
      const d = `M${R + 6} ${cy(a) - 16}C${R + 34} ${cy(a) - 16} ${R + 34} ${cy(a) + 16} ${R + 10} ${cy(a) + 16}`;
      strokes.push(`<path class="${line}" d="${d}"/><path class="${head}" d="${tip.left(R + 6, cy(a) + 16)}"/>`);
      flow.push(d);
      const below = under.get(l.from);
      if (below) below.forEach((t, j) => texts.push(`<text class="pa-mono" x="${W - 8}" y="${n(bottom(a) + 18 + j * LINE)}" text-anchor="end">${esc(t)}</text>`));
      else if (l.label) wrap(l.label, W - 8 - (R + 42)).forEach((t, j, all) => texts.push(`<text class="pa-mono" x="${R + 42}" y="${n(cy(a) + 4 - (all.length - 1) * LINE / 2 + j * LINE)}">${esc(t)}</text>`));
      return;
    }
    const lx = W - 12 - outer++ * 14, d = ortho([[R + 6, cy(a)], [lx, cy(a)], [lx, cy(b)], [R + 10, cy(b)]]);
    strokes.push(`<path class="${line}" d="${d}"/><path class="${head}" d="${tip.left(R + 6, cy(b))}"/>`);
    flow.push(d);
    /* Words 12 units clear of the line (the descenders too): above the line where the loop leaves its step; a loop that climbs
       past several steps is named under the line where it arrives, so its words never sit between two loops (round 2). */
    if (l.label) {
      const lines = wrap(l.label, lx - 8 - labelX), arrive = l.from - l.to > 2;
      lines.forEach((t, j) => texts.push(`<text class="pa-mono" x="${labelX}" y="${n(arrive ? cy(b) + 22 + j * LINE : cy(a) - 12 - (lines.length - 1 - j) * LINE)}">${esc(t)}</text>`));
    }
  });
  /* A bypass runs down the margin, beside the rows it passes: drawn straight down between a row of two it read as the two
     merging into the step below (round 3 of the review). */
  (p.bypass || []).forEach(b => {
    const a = chain(b.from), t = chain(b.to), lx = W - 12, d = ortho([[R + 6, cy(a)], [lx, cy(a)], [lx, cy(t)], [right(t) + 10, cy(t)]]);
    strokes.push(`<path class="pa-stroke" d="${d}"/><path class="pa-stroke" d="${tip.left(right(t) + 6, cy(t))}"/>`);
  });
  /* An input from the margin, its words above it. */
  if (p.input) {
    const t = chain(p.input.to), d = `M${W - 8} ${cy(t)}H${R + 10}`;
    strokes.push(`<path class="pa-stroke" d="${d}"/><path class="pa-stroke" d="${tip.left(R + 6, cy(t))}"/>`); /* an input is solid: dashed means a loop or a planned step */
    flow.push(`M${W - 8} ${cy(t)}H${R}`);
    const lines = wrap(p.input.label, W - 8 - labelX);
    lines.forEach((t2, j) => texts.push(`<text class="pa-mono" x="${labelX}" y="${n(cy(t) - 12 - (lines.length - 1 - j) * LINE)}">${esc(t2)}</text>`));
  }
  /* A card in the margin feeding two steps, a few words over each arrow's end. */
  let fed: Box | undefined;
  if (p.feed) {
    const [ia, ib] = p.feed.to, a = chain(ia), b = chain(ib), fx = R + 40, fw = W - 8 - fx;
    fed = { x: fx, y: (cy(a) + cy(b)) / 2 - CH / 2, w: fw, h: CH, c: p.feed.card };
    const ends: [Box, number][] = [[a, fed.y + 14], [b, bottom(fed) - 14]];
    for (const [t, sy] of ends) {
      const d = `M${fx - 6} ${n(sy)}C${fx - 24} ${n(sy)} ${R + 24} ${cy(t)} ${R + 10} ${cy(t)}`;
      strokes.push(`<path class="pa-stroke" d="${d}"/><path class="pa-stroke" d="${tip.left(R + 6, cy(t))}"/>`);
      flow.push(`M${cx(fed)} ${n(sy)}H${fx}C${fx - 24} ${n(sy)} ${R + 24} ${cy(t)} ${R} ${cy(t)}H${cx(t)}`);
    }
    texts.push(`<text class="pa-mono" x="${fx}" y="${n(fed.y - 10)}">${esc(p.feed.labels[0])}</text>`);
    texts.push(`<text class="pa-mono" x="${fx}" y="${n(bottom(fed) + 22)}">${esc(p.feed.labels[1])}</text>`);
  }

  /* The routes the dots travel: every way through the rows, from the first card to a last one, stopping before a planned
     step; then the bypasses, each from the start of the chain. */
  const seg = (a: Box, ra: Placed, b: Box, rb: Placed): string => {
    if (rb.kind === 'group') return ortho([[cx(a), cy(a)], [cx(a), bottom(a) + 18], [busL, bottom(a) + 18], [busL, cy(b)], [cx(b), cy(b)]]).replace(/^M[^LQ]+/, '');
    if (ra.kind === 'group') return ortho([[cx(a), cy(a)], [busR, cy(a)], [busR, b.y - 18], [cx(b), b.y - 18], [cx(b), cy(b)]]).replace(/^M[^LQ]+/, '');
    if (ra.kind === 'split' || rb.kind === 'split') return `L${cx(a)} ${bottom(a)}` + fork(cx(a), bottom(a), cx(b), b.y).replace(/^M[^VLQ]+/, '') + `L${cx(b)} ${cy(b)}`;
    return `L${cx(a)} ${bottom(a)}` + down(cx(a), bottom(a), cx(b), b.y).replace(/^M[^VC]+/, '') + `L${cx(b)} ${cy(b)}`;
  };
  const walk = (i: number, at: Box, d: string, out: string[]) => {
    const row = rows[i], next = rows[i + 1];
    const stop = !next || (row.kind === 'split' && row.ends) || next.boxes.every(x => x.c.k === 'dashed');
    if (stop) { out.push(d); return; }
    const targets = next.kind === 'split' || next.kind === 'group' ? next.boxes : [next.boxes[0]];
    for (const t of targets) walk(i + 1, t, d + seg(at, row, t, next), out);
  };
  const ways: string[] = [];
  const firsts = rows[0].kind === 'group' || rows[0].kind === 'split' ? rows[0].boxes : [rows[0].boxes[0]];
  for (const f of firsts) walk(0, f, `M${cx(f)} ${cy(f)}`, ways);
  (p.bypass || []).forEach(b => {
    const a = chain(b.from), t = chain(b.to);
    let d = `M${cx(chain(0))} ${cy(chain(0))}`;
    for (let i = 0; i < b.from; i++) d += seg(chain(i), rows[i], chain(i + 1), rows[i + 1]);
    d += `L${R} ${cy(a)}` + ortho([[R, cy(a)], [W - 12, cy(a)], [W - 12, cy(t)], [right(t), cy(t)]]).replace(/^M[^LQ]+/, '') + `L${cx(t)} ${cy(t)}`;
    ways.push(d);
  });
  flow.unshift(...ways);

  /* The cards, drawn last so the dots pass beneath them. */
  const draw = (b: Box) => {
    const k = b.c.k ?? 'card', num = k === 'fill' ? ' pa-num' : '', rect = k === 'card' ? 'pa-card' : k === 'chip' ? 'pa-chip' : k === 'fill' ? 'pa-fill' : 'pa-dashed';
    cards.push(`<rect class="${rect}" x="${n(b.x)}" y="${n(b.y)}" width="${n(b.w)}" height="${b.h}" rx="12"/>`);
    if (b.c.m) cards.push(`<text class="pa-mono${num}" x="${n(b.x + 14)}" y="${n(b.y + 22)}">${esc(b.c.m)}</text><text class="pa-label${num}" x="${n(b.x + 14)}" y="${n(b.y + 44)}">${esc(b.c.l)}</text>`);
    else cards.push(`<text class="pa-label${num}" x="${n(b.x + 14)}" y="${n(b.y + b.h / 2 + 6)}">${esc(b.c.l)}</text>`);
  };
  rows.forEach(r => r.boxes.forEach(draw));
  /* A note about one step, under that step, beside the arrow that leaves it, never across it (round 3 of the review). */
  rows.forEach(r => r.boxes.forEach(b => (b.c.note || []).forEach((t, j) => texts.push(`<text class="pa-mono" x="${n(cx(b) + 12)}" y="${n(bottom(b) + 20 + j * LINE)}">${esc(t)}</text>`))));
  if (fed) draw(fed);

  /* Lines of mono text under the last row. */
  let h = Math.max(y, fed ? bottom(fed) + 30 : 0);
  const endX = rows[rows.length - 1].boxes[0].x + 14; /* a note on the last step, aligned with that step's words */
  (p.end || []).forEach((line, i) => texts.push(`<text class="pa-mono" x="${endX}" y="${h + 26 + i * LINE}">${esc(line)}</text>`));
  if (p.end?.length) h += 26 + (p.end.length - 1) * LINE;
  h += 16;

  return { viewBox: `0 0 ${W} ${n(h)}`, svg: `\n    ${strokes.join('\n    ')}\n    ${texts.join('\n    ')}\n    <g data-flow-dots=""></g>\n    ${cards.join('\n    ')}`, flow };
}
