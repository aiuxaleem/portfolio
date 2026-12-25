/* The drawings of the seven deliverables on /design-process (L-146): one small picture of what each document is, on the
   240 × 100 stage of the Process drawings (home/process-art.ts), every shape kept inside y 8 to 92 and every colour taken
   from the semantic tokens through the classes of styles/art.css, so both themes and the ink card work with no colour here.
   The same vocabulary: outlines 1.5, connectors 2, accents 3, text bars 4; a round shape is the person and a rounded square
   the AI agent, as in the two users drawing; the green tick means only an approval by a person (the decision log).
   Decorative: the card's words carry the meaning, so the stage is aria-hidden. With motion on, shapes marked data-pop
   settle in and lines marked data-draw draw themselves in the order --art-i gives when the card comes into view
   (islands/art-play.ts, motion.css .section-art); otherwise they are drawn whole. */
import type { DeliverableArt } from '../../lib/design-process';

const d = (i: number) => `data-draw="" pathLength="1" style="--art-i:${i}"`;
const p = (i: number) => `data-pop="" style="--art-i:${i}"`;

export const DELIVERABLE_ART: Record<DeliverableArt, string> = {
  /* Intent map: one intent, two ways to get it done (the person's lane and the agent's), the handoff between them in the
     accent, and the job finished. */
  intent: `
    <circle class="pa-chip" ${p(0)} cx="24" cy="50" r="8"/>
    <path class="pa-stroke" ${d(1)} d="M32 50h14c16 0 12-26 28-26h36M46 50c16 0 12 26 28 26h36"/>
    <rect class="pa-card" x="110" y="11" width="54" height="26" rx="9"/>
    <circle class="pa-soft pa-edge" cx="125" cy="24" r="6"/>
    <path class="pa-line" d="M138 24h16"/>
    <rect class="pa-card" x="110" y="63" width="54" height="26" rx="9"/>
    <rect class="pa-soft pa-edge" x="119" y="70" width="12" height="12" rx="3.5"/>
    <path class="pa-line" d="M138 76h16"/>
    <path class="pa-accent" ${d(2)} d="M137 62V38"/>
    <path class="pa-stroke" ${d(3)} d="M164 24h10c16 0 12 26 28 26M164 76h10c16 0 12-26 28-26h6"/>
    <circle class="pa-fill" ${p(4)} cx="216" cy="50" r="8"/>`,
  /* Context doc: one file in the middle, read by the person on one side and the agent on the other; its last line, the
     newest lesson, in the accent. */
  context: `
    <circle class="pa-soft pa-edge" ${p(0)} cx="34" cy="50" r="12"/>
    <rect class="pa-soft pa-edge" ${p(1)} x="194" y="38" width="24" height="24" rx="7"/>
    <path class="pa-stroke pa-glyph" d="M202 48v3M210 48v3"/>
    <path class="pa-stroke" ${d(2)} d="M50 50h32M158 50h32"/>
    <rect class="pa-card" x="88" y="9" width="64" height="82" rx="9"/>
    <path class="pa-title" d="M100 25h24"/>
    <path class="pa-line" d="M100 40h40M100 52h40M100 64h30"/>
    <path class="pa-accent" ${d(3)} d="M100 78h22"/>`,
  /* Behaviour spec: three rules on the left, the third for what is not known (dashed); on the right the answer it allows and
     the one that says "I don't know" rather than guessing. */
  behaviour: `
    <rect class="pa-card" x="16" y="11" width="100" height="78" rx="9"/>
    <rect class="pa-fill" ${p(0)} x="27" y="22" width="14" height="14" rx="4"/>
    <path class="pa-line" d="M51 29h52"/>
    <rect class="pa-fill" ${p(1)} x="27" y="43" width="14" height="14" rx="4"/>
    <path class="pa-line" d="M51 50h40"/>
    <rect class="pa-dashed" x="27" y="64" width="14" height="14" rx="4"/>
    <path class="pa-line" d="M51 71h46"/>
    <path class="pa-accent" ${d(2)} d="M118 29h26M118 71h26"/>
    <rect class="pa-card" ${p(3)} x="148" y="14" width="76" height="30" rx="10"/>
    <path class="pa-line" d="M160 29h48"/>
    <rect class="pa-dashed" x="148" y="56" width="76" height="30" rx="10"/>
    <path class="pa-accent pa-glyph" d="M182.5 67.5a3.6 3.6 0 1 1 5.6 3c-1.2.8-2.1 1.5-2.1 3M186 77.2v.3"/>`,
  /* Design system: named tokens on the left become the parts on the right, a button and two blocks. */
  system: `
    <circle class="pa-fill" ${p(0)} cx="30" cy="28" r="10"/>
    <circle class="pa-link" ${p(1)} cx="56" cy="28" r="10"/>
    <circle class="pa-soft pa-edge" ${p(2)} cx="82" cy="28" r="10"/>
    <path class="pa-title" d="M22 54h36"/>
    <path class="pa-line" d="M22 68h60M22 80h42"/>
    <path class="pa-accent" ${d(3)} d="M100 50h22"/>
    <rect class="pa-card" x="128" y="10" width="96" height="80" rx="9"/>
    <rect class="pa-fill" ${p(4)} x="138" y="20" width="46" height="16" rx="8"/>
    <rect class="pa-soft pa-edge" x="138" y="44" width="36" height="36" rx="6"/>
    <rect class="pa-soft pa-edge" x="180" y="44" width="34" height="36" rx="6"/>`,
  /* Working prototype: a page in a browser with a button being pressed, and the code it is made of. */
  prototype: `
    <rect class="pa-card" x="18" y="10" width="138" height="80" rx="9"/>
    <path class="pa-stroke pa-glyph" d="M18 27h138"/>
    <circle class="pa-soft pa-edge" cx="29" cy="18.5" r="2.6"/>
    <circle class="pa-soft pa-edge" cx="38" cy="18.5" r="2.6"/>
    <path class="pa-title" d="M32 42h46"/>
    <path class="pa-line" d="M32 56h86"/>
    <rect class="pa-fill" ${p(0)} x="32" y="66" width="52" height="16" rx="8"/>
    <path class="pa-strong pa-rim" ${p(1)} d="M76 70l5.2 15.4 3-6 6.2-2.2z"/>
    <path class="pa-stroke" ${d(2)} d="M158 50h14"/>
    <rect class="pa-card" x="174" y="26" width="48" height="48" rx="10"/>
    <path class="pa-accent" ${d(3)} d="M191 42l-7 8 7 8M205 42l7 8-7 8"/>`,
  /* AI evals: three criteria, each scored along its track; the dashed line is the bar, and the third falls short of it. */
  evals: `
    <rect class="pa-card" x="16" y="10" width="208" height="80" rx="9"/>
    <path class="pa-line" d="M30 30h24M30 50h24M30 70h24"/>
    <path class="pa-track pa-thin" d="M68 30h142M68 50h142M68 70h142"/>
    <path class="pa-progress" ${d(0)} d="M68 30h128"/>
    <path class="pa-progress" ${d(1)} d="M68 50h116"/>
    <path class="pa-progress" ${d(2)} d="M68 70h64"/>
    <path class="pa-dashed" d="M176 17v66"/>`,
  /* Decision log: a ledger of three entries; two approved by a person, the newest still being written and waiting. */
  log: `
    <rect class="pa-card" x="16" y="10" width="208" height="80" rx="9"/>
    <path class="pa-stroke pa-glyph" d="M16 36.5h208M16 63.5h208"/>
    <rect class="pa-soft pa-edge" x="28" y="17" width="28" height="13" rx="4"/>
    <path class="pa-line" d="M68 23.5h86"/>
    <circle class="pa-card" cx="204" cy="23.5" r="8"/>
    <path class="pa-ok" ${d(0)} d="M200 23.5l3 3 5-6"/>
    <rect class="pa-soft pa-edge" x="28" y="43.5" width="28" height="13" rx="4"/>
    <path class="pa-line" d="M68 50h66"/>
    <circle class="pa-card" cx="204" cy="50" r="8"/>
    <path class="pa-ok" ${d(1)} d="M200 50l3 3 5-6"/>
    <rect class="pa-chip" ${p(2)} x="28" y="70.5" width="28" height="13" rx="4"/>
    <path class="pa-accent" ${d(3)} d="M68 77h54"/>
    <circle class="pa-dashed" cx="204" cy="77" r="8"/>`,
};
