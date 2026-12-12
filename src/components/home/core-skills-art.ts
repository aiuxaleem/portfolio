/* The Core AI skills drawings (owner request, 12 December 2026, L-127: "showcase these skills with little brief and
   illustrations"): one small drawing per layer of an AI product, from the product a person uses down to the code that runs
   it, on the Process drawings' 240 × 100 stage, every shape inside y 8 to 92. The vocabulary and colours of styles/art.css
   (outlines 1.5, connectors 2, accents 3, text bars 4, titles 7; no words in a drawing, since at this size they cannot be read), so both themes work with no colour in this file, and the
   success tick means a person's approval, as in the Process drawings. Decorative: the card's words carry the meaning, so
   the stage is aria-hidden. With motion on, the shapes settle and the lines draw as the card scrolls into view, and again
   when it is pointed at or focused (islands/art-play.ts, motion.css .section-art). */
import type { CORE_SKILL_ART } from '../../lib/content-schemas';

const d = (i: number) => `data-draw="" pathLength="1" style="--art-i:${i}"`;
const p = (i: number) => `data-pop="" style="--art-i:${i}"`;

export const CORE_SKILL_DRAWINGS: Record<(typeof CORE_SKILL_ART)[number], string> = {
  /* The product: one screen in the states a person meets (empty, loading, done), a trust cue (the shield) and the pointer on the done screen's one action. */
  product: `
    <rect class="pa-card" x="14" y="18" width="60" height="64" rx="10"/>
    <rect class="pa-dashed" x="26" y="32" width="36" height="28" rx="6"/><path class="pa-stroke" d="M44 40v12M38 46h12"/>
    <rect class="pa-card" x="90" y="18" width="60" height="64" rx="10"/>
    <rect class="pa-soft" x="100" y="30" width="40" height="8" rx="4"/><rect class="pa-soft" x="100" y="44" width="30" height="8" rx="4"/><rect class="pa-soft" x="100" y="58" width="36" height="8" rx="4"/>
    <rect class="pa-found" ${p(0)} x="166" y="14" width="62" height="72" rx="10"/>
    <path class="pa-title" d="M178 30h30"/><path class="pa-line" d="M178 42h38M178 52h28"/>
    <rect class="pa-fill" ${p(1)} x="178" y="62" width="34" height="12" rx="6"/>
    <path class="pa-chip" ${p(2)} d="M218 8l8 3v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10v-6z"/>
    <path class="pa-strong" ${p(3)} d="M202 68v13l4-4 3.5 7 2.6-1.3-3.5-6.8h5.6z"/>`,

  /* The agent: a plan the agent works through, two steps done and the third held, handed back to the person, who approves it. */
  agent: `
    <rect class="pa-card" x="14" y="10" width="112" height="80" rx="10"/>
    <path class="pa-title" d="M28 26h40"/>
    <circle class="pa-fill" cx="32" cy="44" r="7"/><path class="pa-on-fill pa-glyph" d="M28.5 44l2.5 2.5 4.5-5"/><path class="pa-line" d="M46 44h54"/>
    <circle class="pa-fill" cx="32" cy="62" r="7"/><path class="pa-on-fill pa-glyph" d="M28.5 62l2.5 2.5 4.5-5"/><path class="pa-line" d="M46 62h40"/>
    <circle class="pa-found" ${p(0)} cx="32" cy="80" r="6"/><path class="pa-line pa-faint" d="M46 80h46"/>
    <path class="pa-accent" ${d(1)} d="M98 80c30 0 40-4 56-18M146 60l8 2-2 8"/>
    <circle class="pa-card" cx="190" cy="28" r="12"/>
    <path class="pa-card" d="M164 70c0-15 11-24 26-24s26 9 26 24z"/>
    <rect class="pa-fill" ${p(2)} x="164" y="74" width="52" height="16" rx="8"/><path class="pa-on-fill pa-glyph" d="M184 82l4 4 8-8"/>`,

  /* The instructions: a prompt written as a structured document (a role, the scope, the quality bar, the test), sent to hit its target. */
  prompt: `
    <rect class="pa-card" x="14" y="10" width="116" height="80" rx="10"/>
    <rect class="pa-fill" x="26" y="22" width="14" height="8" rx="4"/><path class="pa-line" d="M48 26h64"/>
    <rect class="pa-soft pa-edge" x="26" y="38" width="14" height="8" rx="4"/><path class="pa-line" d="M48 42h50"/>
    <rect class="pa-soft pa-edge" x="26" y="54" width="14" height="8" rx="4"/><path class="pa-line" d="M48 58h58"/>
    <rect class="pa-soft pa-edge" x="26" y="70" width="14" height="8" rx="4"/><path class="pa-line" d="M48 74h40"/>
    <circle class="pa-card" cx="186" cy="50" r="34"/><circle class="pa-card" cx="186" cy="50" r="22"/>
    <circle class="pa-fill" ${p(0)} cx="186" cy="50" r="10"/>
    <path class="pa-accent" ${d(1)} d="M134 50h44M171 43l7 7-7 7"/>`,

  /* The model: the product sends a request to the model, drawn as a node at work (a hexagon with its dots), which hands back typed fields the interface can read and a bar for how sure it is. */
  model: `
    <rect class="pa-card" x="14" y="32" width="54" height="36" rx="10"/>
    <path class="pa-line" d="M26 45h30M26 56h20"/>
    <path class="pa-accent" ${d(0)} d="M70 50h14M78 44l6 6-6 6"/>
    <path class="pa-fill" ${p(1)} d="M106 28l19 11v22l-19 11-19-11V39z"/>
    <circle class="pa-play" cx="97" cy="50" r="3.5"/><circle class="pa-play" cx="106" cy="50" r="3.5"/><circle class="pa-play" cx="115" cy="50" r="3.5"/>
    <path class="pa-accent" ${d(2)} d="M128 50h14M136 44l6 6-6 6"/>
    <rect class="pa-card" x="146" y="12" width="80" height="76" rx="10"/>
    <rect class="pa-soft pa-edge" x="156" y="22" width="18" height="10" rx="5"/><path class="pa-line" d="M182 27h32"/>
    <rect class="pa-soft pa-edge" x="156" y="40" width="18" height="10" rx="5"/><path class="pa-line" d="M182 45h22"/>
    <path class="pa-track pa-thin" d="M158 70h56"/><path class="pa-progress" ${d(3)} d="M158 70h40"/>`,

  /* The knowledge: a team's documents, the passage the search finds in one of them (the lens), and an answer that cites it by number, so a person can open the source and check. */
  knowledge: `
    <rect class="pa-card" x="14" y="22" width="46" height="62" rx="7"/>
    <rect class="pa-card" x="24" y="16" width="46" height="62" rx="7"/>
    <rect class="pa-card" x="34" y="10" width="50" height="62" rx="7"/>
    <path class="pa-line" d="M44 24h30M44 34h22M44 58h26"/>
    <rect class="pa-soft" x="40" y="41" width="38" height="10" rx="3"/>
    <path class="pa-accent" d="M44 46h30"/>
    <path class="pa-accent" ${d(0)} d="M94 60c10 0 14 10 26 10"/>
    <rect class="pa-card" x="120" y="16" width="106" height="68" rx="12"/>
    <path class="pa-line" d="M134 32h76M134 44h60M134 56h70"/>
    <path class="pa-line" d="M134 70h40"/>
    <rect class="pa-fill" ${p(1)} x="180" y="62" width="16" height="16" rx="4"/><path class="pa-on-fill pa-glyph" d="M186 67l2.5-2v10"/>
    <circle class="pa-found" ${p(2)} cx="80" cy="46" r="11"/><path class="pa-accent" d="M88 54l6 6"/>`,

  /* The workflow: a pipeline from brief to finished file, with a person approving each stage on the way. */
  workflow: `
    <rect class="pa-card" x="14" y="16" width="40" height="40" rx="10"/><path class="pa-line" d="M24 30h20M24 42h12"/>
    <rect class="pa-card" x="72" y="16" width="40" height="40" rx="10"/><path class="pa-fill" d="M87 28v16l12-8z"/>
    <rect class="pa-card" x="130" y="16" width="40" height="40" rx="10"/><circle class="pa-soft pa-edge" cx="150" cy="36" r="10"/>
    <rect class="pa-fill" ${p(3)} x="188" y="12" width="40" height="48" rx="10"/><path class="pa-on-fill" d="M200 36l6 6 11-12"/>
    <path class="pa-accent" ${d(0)} d="M54 36h18M112 36h18M170 36h18"/>
    <path class="pa-stroke" d="M63 36v34M121 36v34M179 36v34"/>
    <rect class="pa-chip" ${p(1)} x="52" y="70" width="22" height="16" rx="8"/><path class="pa-ok" d="M58 78l3 3 6-6"/>
    <rect class="pa-chip" ${p(2)} x="110" y="70" width="22" height="16" rx="8"/><path class="pa-ok" d="M116 78l3 3 6-6"/>
    <rect class="pa-chip" ${p(3)} x="168" y="70" width="22" height="16" rx="8"/><path class="pa-ok" d="M174 78l3 3 6-6"/>`,

  /* The code: Python at its prompt (the three chevrons) in a terminal, and the picture it makes. */
  code: `
    <rect class="pa-fill" x="16" y="10" width="132" height="80" rx="10"/>
    <path class="pa-on-fill pa-glyph" d="M28 30l6 6-6 6M38 30l6 6-6 6M48 30l6 6-6 6"/><path class="pa-on-fill" d="M64 36h40" opacity="0.9"/>
    <path class="pa-on-fill" d="M30 58h80M30 72h52" opacity="0.55"/>
    <rect class="pa-play" ${p(0)} x="88" y="66" width="10" height="12" rx="2"/>
    <path class="pa-accent" ${d(1)} d="M148 50h16M158 44l6 6-6 6"/>
    <rect class="pa-soft pa-edge" x="168" y="18" width="58" height="64" rx="8"/>
    <circle class="pa-link" ${p(2)} cx="210" cy="34" r="6"/>
    <path class="pa-fill" ${p(3)} d="M174 74l16-22 10 12 7-8 13 18z"/>`,
};
