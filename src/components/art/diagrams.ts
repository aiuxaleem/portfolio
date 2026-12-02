/* Diagrams for long-form bodies (content/diagram.astro, the MDX block Diagram), drawn in the site's illustration style
   (styles/art.css: every colour a semantic token). Each has its own view box and words read out in its place, since a
   diagram in an article carries meaning (seventh review, 26 November 2026: a 23-minute case study had no figure).
   Live flow (owner request, 3 December 2026, L-115): every diagram is live. `flow` lists its routes, invisible paths that
   dots travel (islands/live-flow.ts) to show which way the work runs; DOTS marks where the dots are drawn, after the
   strokes and before the cards, so a dot shows in the gaps and along the loops and passes beneath a card. A planned step
   gets no route: nothing flows through what has not happened yet. */
import type { DIAGRAM_OPTIONS } from '../../lib/content-schemas';
const DOTS = '<g data-flow-dots=""></g>';
export const DIAGRAMS = {
  /* The loop of the iterative-prompting case study, its eight steps as the body lists them, in two rows that read left to
     right and back, the review's return to Change dashed, and the approval, the step that sends work live, lit. */
  promptLoop: {
    viewBox: '0 0 480 300',
    label: 'The loop in eight steps: rules, request, measure, change, gate, review, record, approve. Below the bar, the review sends the work back to change.',
    flow: ['M72 72H408V228H72', 'M296 192C296 150 320 128 352 108'],
    svg: `
    <path class="pa-stroke" d="M122 72h10M128 68l4 4-4 4"/>
    <path class="pa-stroke" d="M234 72h10M240 68l4 4-4 4"/>
    <path class="pa-stroke" d="M346 72h10M352 68l4 4-4 4"/>
    <path class="pa-stroke" d="M408 106v86M404 188l4 4 4-4"/>
    <path class="pa-stroke" d="M358 228h-10M352 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M246 228h-10M240 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M134 228h-10M128 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M296 192C296 150 320 128 352 108"/><path class="pa-accent" d="M343 106l9 2-2 9"/>
    <text class="pa-mono" x="288" y="152" text-anchor="end">below the bar</text>
    ${DOTS}
    <rect class="pa-card" x="24" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="38" y="64">01</text><text class="pa-label" x="38" y="88">Rules</text>
    <rect class="pa-card" x="136" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="150" y="64">02</text><text class="pa-label" x="150" y="88">Request</text>
    <rect class="pa-card" x="248" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="262" y="64">03</text><text class="pa-label" x="262" y="88">Measure</text>
    <rect class="pa-card" x="360" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="374" y="64">04</text><text class="pa-label" x="374" y="88">Change</text>
    <rect class="pa-card" x="360" y="196" width="96" height="64" rx="12"/><text class="pa-mono" x="374" y="220">05</text><text class="pa-label" x="374" y="244">Gate</text>
    <rect class="pa-chip" x="248" y="196" width="96" height="64" rx="12"/><text class="pa-mono" x="262" y="220">06</text><text class="pa-label" x="262" y="244">Review</text>
    <rect class="pa-card" x="136" y="196" width="96" height="64" rx="12"/><text class="pa-mono" x="150" y="220">07</text><text class="pa-label" x="150" y="244">Record</text>
    <rect class="pa-fill" x="24" y="196" width="96" height="64" rx="12"/><text class="pa-mono pa-num" x="38" y="220">08</text><text class="pa-label pa-num" x="38" y="244">Approve</text>`,
  },
  /* The nine phases of the redesign playbook (case study and blog post of 2 December 2026, L-114), drawn as the playbook draws
     them: Kickoff to Build left to right, Gate back to Ship, the review loop dashed under Review, the lessons dashed back to
     the rules file, and Ship, the phase that sends work live, lit. */
  redesignPlaybook: {
    viewBox: '0 0 600 300',
    label: 'The redesign playbook in nine phases: 0 Kickoff, 1 Audit, 2 System, 3 Plan, 4 Build, 5 Gate, 6 Polish, 7 Review, 8 Ship. Every phase stops for approval. Under a rating of 9, Review sends the work back to be fixed and judged again; the lessons of each project go back into the rules file at Kickoff.',
    flow: ['M68 72H532V228H184', 'M184 228H68V72', 'M322 262c0 22-44 22-44 4'],
    svg: `
    <path class="pa-stroke" d="M122 72h10M128 68l4 4-4 4"/>
    <path class="pa-stroke" d="M238 72h10M244 68l4 4-4 4"/>
    <path class="pa-stroke" d="M354 72h10M360 68l4 4-4 4"/>
    <path class="pa-stroke" d="M470 72h10M476 68l4 4-4 4"/>
    <path class="pa-stroke" d="M532 106v86M528 188l4 4 4-4"/>
    <path class="pa-stroke" d="M474 228h-10M468 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M358 228h-10M352 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M242 228h-10M236 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M134 228H68V112"/><path class="pa-accent" d="M62 116l6-6 6 6"/>
    <text class="pa-mono" x="78" y="150">lessons</text><text class="pa-mono" x="78" y="168">to rules</text>
    <path class="pa-accent pa-loop" d="M322 262c0 22-44 22-44 4"/><path class="pa-accent" d="M272 272l6-6 6 6"/>
    <text class="pa-mono" x="300" y="296" text-anchor="middle">under 9</text>
    ${DOTS}
    <rect class="pa-card" x="20" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="34" y="64">00</text><text class="pa-label" x="34" y="88">Kickoff</text>
    <rect class="pa-card" x="136" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="150" y="64">01</text><text class="pa-label" x="150" y="88">Audit</text>
    <rect class="pa-card" x="252" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="266" y="64">02</text><text class="pa-label" x="266" y="88">System</text>
    <rect class="pa-card" x="368" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="382" y="64">03</text><text class="pa-label" x="382" y="88">Plan</text>
    <rect class="pa-card" x="484" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="498" y="64">04</text><text class="pa-label" x="498" y="88">Build</text>
    <rect class="pa-card" x="484" y="196" width="96" height="64" rx="12"/><text class="pa-mono" x="498" y="220">05</text><text class="pa-label" x="498" y="244">Gate</text>
    <rect class="pa-card" x="368" y="196" width="96" height="64" rx="12"/><text class="pa-mono" x="382" y="220">06</text><text class="pa-label" x="382" y="244">Polish</text>
    <rect class="pa-chip" x="252" y="196" width="96" height="64" rx="12"/><text class="pa-mono" x="266" y="220">07</text><text class="pa-label" x="266" y="244">Review</text>
    <rect class="pa-fill" x="136" y="196" width="96" height="64" rx="12"/><text class="pa-mono pa-num" x="150" y="220">08</text><text class="pa-label pa-num" x="150" y="244">Ship</text>`,
  },
  /* The AI ad reel pipeline (case study ai-ad-reel-pipeline, L-115): the brand skill feeds five stages, script to logo
     reveal, a person approves every stage, and a recast or a swapped scene goes back in as one instruction. */
  adReel: {
    viewBox: '0 0 560 300',
    label: 'The reel pipeline: the brand skill (cast, style, accent colour, caption rules, logo reveal) starts every run, then five stages: script, scene plan, generation, captions and logo reveal, ending in the finished reel. A person approves every stage, and recasting a character or swapping a scene goes back in as one instruction, not a new start.',
    flow: ['M76 72H484V228H212', 'M240 196C240 150 348 150 348 104'],
    svg: `
    <text class="pa-mono" x="20" y="22">a person approves every stage</text>
    <path class="pa-stroke" d="M134 72h16M146 68l4 4-4 4"/>
    <path class="pa-stroke" d="M270 72h16M282 68l4 4-4 4"/>
    <path class="pa-stroke" d="M406 72h16M418 68l4 4-4 4"/>
    <path class="pa-stroke" d="M484 106v84M480 186l4 4 4-4"/>
    <path class="pa-stroke" d="M426 228h-16M414 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M290 228h-16M278 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M240 196C240 150 348 150 348 110"/><path class="pa-accent" d="M342 116l6-6 6 6"/>
    <text class="pa-mono" x="20" y="150">recast or swap:</text><text class="pa-mono" x="20" y="168">one instruction</text>
    ${DOTS}
    <rect class="pa-chip" x="20" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="34" y="64">skill</text><text class="pa-label" x="34" y="88">Brand</text>
    <rect class="pa-card" x="156" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="170" y="64">01</text><text class="pa-label" x="170" y="88">Script</text>
    <rect class="pa-card" x="292" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="306" y="64">02</text><text class="pa-label" x="306" y="88">Scenes</text>
    <rect class="pa-card" x="428" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="442" y="64">03</text><text class="pa-label" x="442" y="88">Generate</text>
    <rect class="pa-card" x="428" y="196" width="112" height="64" rx="12"/><text class="pa-mono" x="442" y="220">04</text><text class="pa-label" x="442" y="244">Captions</text>
    <rect class="pa-card" x="292" y="196" width="112" height="64" rx="12"/><text class="pa-mono" x="306" y="220">05</text><text class="pa-label" x="306" y="244">Logo</text>
    <rect class="pa-fill" x="156" y="196" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="170" y="220">done</text><text class="pa-label pa-num" x="170" y="244">Reel</text>`,
  },
  /* Access requests (case study access-requests-audit-ready, L-115): from the manager's ask to the auditor's review, the
     closed ticket carrying the record, and the backlog rebuilt into the same register, which is lit: it is what the
     auditor reads. */
  accessRequests: {
    viewBox: '0 0 560 310',
    label: 'An access request from ask to audit: a manager raises a ticket on the service desk with the template for that tool; IT grants the access and closes the ticket with the access record attached; a Basecamp MCP connection pulls the completed tickets into the Access Log Register; the register feeds the twice-yearly Access Rights Review. The April to September backlog is being rebuilt into the same register.',
    flow: ['M95 72H465V228H95', 'M280 304V262'],
    svg: `
    <path class="pa-stroke" d="M172 72h28M196 68l4 4-4 4"/>
    <path class="pa-stroke" d="M357 72h28M381 68l4 4-4 4"/>
    <path class="pa-stroke" d="M465 106v84M461 186l4 4 4-4"/>
    <path class="pa-stroke" d="M388 228h-28M364 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M203 228h-28M179 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M280 304V268"/><path class="pa-accent" d="M274 272l6-6 6 6"/>
    <text class="pa-mono" x="292" y="298">backlog rebuilt in</text>
    ${DOTS}
    <rect class="pa-card" x="20" y="40" width="150" height="64" rx="12"/><text class="pa-mono" x="34" y="64">manager</text><text class="pa-label" x="34" y="88">Request</text>
    <rect class="pa-card" x="205" y="40" width="150" height="64" rx="12"/><text class="pa-mono" x="219" y="64">tool template</text><text class="pa-label" x="219" y="88">Ticket</text>
    <rect class="pa-card" x="390" y="40" width="150" height="64" rx="12"/><text class="pa-mono" x="404" y="64">IT</text><text class="pa-label" x="404" y="88">Grant</text>
    <rect class="pa-card" x="390" y="196" width="150" height="64" rx="12"/><text class="pa-mono" x="404" y="220">with record</text><text class="pa-label" x="404" y="244">Close</text>
    <rect class="pa-fill" x="205" y="196" width="150" height="64" rx="12"/><text class="pa-mono pa-num" x="219" y="220">MCP pull</text><text class="pa-label pa-num" x="219" y="244">Register</text>
    <rect class="pa-card" x="20" y="196" width="150" height="64" rx="12"/><text class="pa-mono" x="34" y="220">twice a year</text><text class="pa-label" x="34" y="244">Review</text>`,
  },
  /* The design-system audit skill (case study design-system-audit-skill, L-115): the system, the skill made from it, the
     audit, which splits into fixes on a branch and a log of the rest, both handed over with the evidence. */
  auditSkill: {
    viewBox: '0 0 688 300',
    label: 'The audit in five steps: the design system (tokens, components, accessibility rules, light and dark) becomes a Claude Code skill; the skill audits 97 screens in both themes at three widths; the audit splits into fixes on the dev branch in 4 commits and a log of 22 to-dos for the rest; both are handed to the dev team with the evidence, and the team reviews, tests and merges.',
    flow: ['M72 150H320C394 150 394 72 468 72C542 72 542 150 616 150', 'M320 150C394 150 394 228 468 228C542 228 542 150 616 150'],
    svg: `
    <text class="pa-mono" x="16" y="22">screens only · presentational only</text>
    <path class="pa-stroke" d="M130 150h6M132 146l4 4-4 4"/>
    <path class="pa-stroke" d="M254 150h6M256 146l4 4-4 4"/>
    <path class="pa-stroke" d="M376 150C394 150 394 72 408 72M404 68l4 4-4 4"/>
    <path class="pa-stroke" d="M376 150C394 150 394 228 408 228M404 224l4 4-4 4"/>
    <path class="pa-stroke" d="M524 72C542 72 542 150 556 150M552 146l4 4-4 4"/>
    <path class="pa-stroke" d="M524 228C542 228 542 150 556 150"/>
    ${DOTS}
    <rect class="pa-card" x="16" y="118" width="112" height="64" rx="12"/><text class="pa-mono" x="30" y="142">design</text><text class="pa-label" x="30" y="166">System</text>
    <rect class="pa-card" x="140" y="118" width="112" height="64" rx="12"/><text class="pa-mono" x="154" y="142">claude code</text><text class="pa-label" x="154" y="166">Skill</text>
    <rect class="pa-chip" x="264" y="118" width="112" height="64" rx="12"/><text class="pa-mono" x="278" y="142">97 screens</text><text class="pa-label" x="278" y="166">Audit</text>
    <rect class="pa-card" x="412" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="426" y="64">4 commits</text><text class="pa-label" x="426" y="88">Fix</text>
    <rect class="pa-card" x="412" y="196" width="112" height="64" rx="12"/><text class="pa-mono" x="426" y="220">22 to-dos</text><text class="pa-label" x="426" y="244">Log</text>
    <rect class="pa-fill" x="560" y="118" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="574" y="142">evidence</text><text class="pa-label pa-num" x="574" y="166">Handover</text>`,
  },
  /* The top-of-funnel content system (case study top-of-funnel-content-system, L-115): what was already live, sorted into
     five formats, each a weekday block feeding one daily video; reach per block is the next step, dashed and still. */
  contentBlocks: {
    viewBox: '0 0 640 320',
    label: 'The content system: the posts already live were sorted into five formats, and each became a block with its own weekday: AI news, micro dramas, AI skits, AI actor videos and repurposed recordings. The five blocks feed one daily video, made with a video editor on the team. Tracking reach for each block is the next step.',
    flow: ['M76 160C168 160 168 46 268 46C364 46 364 160 448 160', 'M76 160C168 160 168 102 268 102C364 102 364 160 448 160', 'M76 160H448', 'M76 160C168 160 168 214 268 214C364 214 364 160 448 160', 'M76 160C168 160 168 270 268 270C364 270 364 160 448 160'],
    svg: `
    <text class="pa-mono" x="200" y="14">five blocks, one per weekday</text>
    <path class="pa-stroke" d="M136 160C168 160 168 46 194 46M190 42l4 4-4 4"/>
    <path class="pa-stroke" d="M136 160C168 160 168 102 194 102M190 98l4 4-4 4"/>
    <path class="pa-stroke" d="M136 160H194M190 156l4 4-4 4"/>
    <path class="pa-stroke" d="M136 160C168 160 168 214 194 214M190 210l4 4-4 4"/>
    <path class="pa-stroke" d="M136 160C168 160 168 270 194 270M190 266l4 4-4 4"/>
    <path class="pa-stroke" d="M336 46C364 46 364 160 386 160"/>
    <path class="pa-stroke" d="M336 102C364 102 364 160 386 160"/>
    <path class="pa-stroke" d="M336 158H386M382 156l4 4-4 4"/>
    <path class="pa-stroke" d="M336 214C364 214 364 160 386 160"/>
    <path class="pa-stroke" d="M336 270C364 270 364 160 386 160"/>
    <path class="pa-dashed" d="M504 160h18"/><path class="pa-stroke" d="M518 156l4 4-4 4"/>
    ${DOTS}
    <rect class="pa-card" x="16" y="128" width="120" height="64" rx="12"/><text class="pa-mono" x="30" y="152">already live</text><text class="pa-label" x="30" y="176">Posts</text>
    <rect class="pa-card" x="200" y="24" width="136" height="44" rx="12"/><text class="pa-label" x="214" y="52">AI news</text>
    <rect class="pa-card" x="200" y="80" width="136" height="44" rx="12"/><text class="pa-label" x="214" y="108">Micro dramas</text>
    <rect class="pa-card" x="200" y="136" width="136" height="44" rx="12"/><text class="pa-label" x="214" y="164">AI skits</text>
    <rect class="pa-card" x="200" y="192" width="136" height="44" rx="12"/><text class="pa-label" x="214" y="220">AI actors</text>
    <rect class="pa-card" x="200" y="248" width="136" height="44" rx="12"/><text class="pa-label" x="214" y="276">Recordings</text>
    <rect class="pa-fill" x="392" y="128" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="406" y="152">one a day</text><text class="pa-label pa-num" x="406" y="176">Video</text>
    <rect class="pa-dashed" x="528" y="128" width="104" height="64" rx="12"/><text class="pa-mono" x="542" y="152">next step</text><text class="pa-label" x="542" y="176">Reach</text>`,
  },
} as const;

export type DiagramName = keyof typeof DIAGRAMS;
/* Every name the editors offer must be drawn here (a type error otherwise). */
const offered: Record<(typeof DIAGRAM_OPTIONS)[number][0], unknown> = DIAGRAMS;
void offered;
