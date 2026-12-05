/* Diagrams for long-form bodies (content/diagram.astro, the MDX block Diagram), drawn in the site's illustration style
   (styles/art.css: every colour a semantic token). Each has its own view box and words read out in its place, since a
   diagram in an article carries meaning (seventh review, 26 November 2026: a 23-minute case study had no figure).
   Live flow (owner request, 3 December 2026, L-115): every diagram is live. `flow` lists its routes, invisible paths that
   dots travel (islands/live-flow.ts) to show which way the work runs; DOTS marks where the dots are drawn, after the
   strokes and before the cards, so a dot shows in the gaps and along the loops and passes beneath a card. A planned step
   gets no route: nothing flows through what has not happened yet.
   Portrait (owner, 5 December 2026, L-119): `tall` gives the same steps, in the same words, for a narrow column; art/
   diagram-portrait.ts lays them out top to bottom, so on a phone the words are drawn at about full size. */
import type { DIAGRAM_OPTIONS } from '../../lib/content-schemas';
const DOTS = '<g data-flow-dots=""></g>';
export const DIAGRAMS = {
  /* The loop of the iterative-prompting case study, its eight steps as the body lists them, in two rows that read left to
     right and back, the review's return to Change dashed, and the approval, the step that sends work live, lit. */
  promptLoop: {
    viewBox: '0 0 480 300',
    label: 'The loop in eight steps: rules, request, measure, change, gate, review, record, approve. Below the bar, the review sends the work back to change.',
    flow: ['M72 72H408V228H72', 'M296 192C296 150 320 128 352 108'],
    tall: { rows: [{ m: '01', l: 'Rules' }, { m: '02', l: 'Request' }, { m: '03', l: 'Measure' }, { m: '04', l: 'Change' }, { m: '05', l: 'Gate' }, { k: 'chip', m: '06', l: 'Review' }, { m: '07', l: 'Record' }, { k: 'fill', m: '08', l: 'Approve' }], loops: [{ from: 5, to: 3, label: 'below the bar' }] },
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
    tall: { rows: [{ m: '00', l: 'Kickoff' }, { m: '01', l: 'Audit' }, { m: '02', l: 'System' }, { m: '03', l: 'Plan' }, { m: '04', l: 'Build' }, { m: '05', l: 'Gate' }, { m: '06', l: 'Polish' }, { k: 'chip', m: '07', l: 'Review' }, { k: 'fill', m: '08', l: 'Ship' }], loops: [{ from: 7, to: 7, label: 'under 9' }, { from: 8, to: 0, label: ['lessons', 'to rules'] }] },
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
    tall: { note: ['a person approves every stage'], rows: [{ k: 'chip', m: 'skill', l: 'Brand' }, { m: '01', l: 'Script' }, { m: '02', l: 'Scenes' }, { m: '03', l: 'Generate' }, { m: '04', l: 'Captions' }, { m: '05', l: 'Logo' }, { k: 'fill', m: 'done', l: 'Reel' }], loops: [{ from: 6, to: 2, label: ['recast or swap:', 'one instruction'] }] },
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
    tall: { rows: [{ m: 'manager', l: 'Request' }, { m: 'tool template', l: 'Ticket' }, { m: 'IT', l: 'Grant' }, { m: 'with record', l: 'Close' }, { k: 'fill', m: 'MCP pull', l: 'Register' }, { m: 'twice a year', l: 'Review' }], input: { to: 4, label: 'backlog rebuilt in' } },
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
    tall: { note: ['screens only · presentational only'], rows: [{ m: 'design', l: 'System' }, { m: 'claude code', l: 'Skill' }, { k: 'chip', m: '97 screens', l: 'Audit' }, { split: [{ m: '4 commits', l: 'Fix' }, { m: '22 to-dos', l: 'Log' }] }, { k: 'fill', m: 'evidence', l: 'Handover' }] },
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
    tall: { note: ['five blocks, one per weekday'], rows: [{ m: 'already live', l: 'Posts' }, { group: [{ l: 'AI news' }, { l: 'Micro dramas' }, { l: 'AI skits' }, { l: 'AI actors' }, { l: 'Recordings' }] }, { k: 'fill', m: 'one a day', l: 'Video' }, { k: 'dashed', m: 'next step', l: 'Reach' }] },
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
  /* The Colaberry Design System's layers (case study and project colaberry-design-system, 3 December 2026): tokens first,
     then components, then templates, and a path for each kind of maker; the brands are token files on the same base. */
  dsLayers: {
    viewBox: '0 0 600 290',
    label: 'The system in layers: tokens first (187 base values and 44 dark-theme overrides), then twenty components, each with a contract, then fifteen templates for the work people request most. From the templates there is a path for each kind of maker: colleagues who are not designers start from a prompt, developers link one stylesheet. The tokens also carry five brands, each a token file on the same foundation.',
    flow: ['M76 150H380C456 150 452 72 526 72', 'M76 150H380C456 150 452 228 526 228', 'M76 150V250'],
    tall: { note: ['built in layers: tokens first'], rows: [{ side: [{ k: 'chip', m: '187 + 44 dark', l: 'Tokens' }, { m: 'token files', l: '5 brands' }] }, { m: '20, contracts', l: 'Components' }, { k: 'fill', m: '15 at release', l: 'Templates' }, { split: [{ m: 'a prompt', l: 'Colleagues' }, { m: 'a stylesheet', l: 'Developers' }] }] },
    svg: `
    <text class="pa-mono" x="168" y="22">built in layers: tokens first</text>
    <path class="pa-stroke" d="M142 150h20M158 146l4 4-4 4"/>
    <path class="pa-stroke" d="M298 150h12M306 146l4 4-4 4"/>
    <path class="pa-stroke" d="M442 150C456 150 452 72 462 72M458 68l4 4-4 4"/>
    <path class="pa-stroke" d="M442 150C456 150 452 228 462 228M458 224l4 4-4 4"/>
    <path class="pa-stroke" d="M76 184v32M72 212l4 4 4-4"/>
    ${DOTS}
    <rect class="pa-chip" x="16" y="118" width="124" height="64" rx="12"/><text class="pa-mono" x="30" y="142">187 + 44 dark</text><text class="pa-label" x="30" y="166">Tokens</text>
    <rect class="pa-card" x="164" y="118" width="132" height="64" rx="12"/><text class="pa-mono" x="178" y="142">20, contracts</text><text class="pa-label" x="178" y="166">Components</text>
    <rect class="pa-fill" x="316" y="118" width="124" height="64" rx="12"/><text class="pa-mono pa-num" x="330" y="142">15 at release</text><text class="pa-label pa-num" x="330" y="166">Templates</text>
    <rect class="pa-card" x="466" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="480" y="64">a prompt</text><text class="pa-label" x="480" y="88">Colleagues</text>
    <rect class="pa-card" x="466" y="196" width="120" height="64" rx="12"/><text class="pa-mono" x="480" y="220">a stylesheet</text><text class="pa-label" x="480" y="244">Developers</text>
    <rect class="pa-card" x="16" y="220" width="120" height="60" rx="12"/><text class="pa-mono" x="30" y="242">token files</text><text class="pa-label" x="30" y="266">5 brands</text>`,
  },
  /* One kit, five brands (case study multi-brand-component-system, 3 December 2026): read the source, offer real options,
     derive tokens by rule, measure, package; an edit to the tokens is measured again. */
  multiBrand: {
    viewBox: '0 0 560 290',
    label: 'Read the source, offer real options, derive tokens by rule, measure, then package: the shipping repository read first; two complete options for each brand with no identity; eleven roles derived from each accent by rule; the five AA contrast pairs measured live for all eight systems in both modes, so any edit re-audits itself; one kit that eight skins re-style, handed over with a registry of every system.',
    flow: ['M76 72H484V228H348', 'M440 106C440 146 360 146 360 112'],
    tall: { note: ['read, offer, derive, measure, package'], rows: [{ m: 'the repo', l: 'Source' }, { m: '2 a brand', l: 'Options' }, { m: '11 roles', l: 'Tokens' }, { k: 'chip', m: '5 AA pairs', l: 'Measure' }, { m: '8 skins', l: 'Kit' }, { k: 'fill', m: 'registry', l: 'Handoff' }], loops: [{ from: 3, to: 2, label: 'an edit re-audits' }] },
    svg: `
    <text class="pa-mono" x="20" y="22">read, offer, derive, measure, package</text>
    <path class="pa-stroke" d="M134 72h16M146 68l4 4-4 4"/>
    <path class="pa-stroke" d="M270 72h16M282 68l4 4-4 4"/>
    <path class="pa-stroke" d="M406 72h16M418 68l4 4-4 4"/>
    <path class="pa-stroke" d="M484 106v84M480 186l4 4 4-4"/>
    <path class="pa-stroke" d="M426 228h-16M414 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M440 106C440 146 360 146 360 112"/><path class="pa-accent" d="M354 118l6-6 6 6"/>
    <text class="pa-mono" x="340" y="168" text-anchor="end">an edit re-audits</text>
    ${DOTS}
    <rect class="pa-card" x="20" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="34" y="64">the repo</text><text class="pa-label" x="34" y="88">Source</text>
    <rect class="pa-card" x="156" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="170" y="64">2 a brand</text><text class="pa-label" x="170" y="88">Options</text>
    <rect class="pa-card" x="292" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="306" y="64">11 roles</text><text class="pa-label" x="306" y="88">Tokens</text>
    <rect class="pa-chip" x="428" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="442" y="64">5 AA pairs</text><text class="pa-label" x="442" y="88">Measure</text>
    <rect class="pa-card" x="428" y="196" width="112" height="64" rx="12"/><text class="pa-mono" x="442" y="220">8 skins</text><text class="pa-label" x="442" y="244">Kit</text>
    <rect class="pa-fill" x="292" y="196" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="306" y="220">registry</text><text class="pa-label pa-num" x="306" y="244">Handoff</text>`,
  },
  /* The walk-in drive poster (case study and project walk-in-drive-poster, 3 December 2026): diverge three times, converge
     once, then audit. */
  posterRounds: {
    viewBox: '0 0 600 290',
    label: 'Diverge three times, converge once, then audit: round 1 tried five directions, round 2 ran a challenger with two band layouts, round 3 remixed a supplied reference; the bento grid won, with the split hero from round 3. One portrait master was built in three zones, adapted to landscape and square ads and exported at twice the size, and a UX-law audit of a late change took it from 6 to 9 out of 10.',
    flow: ['M76 52C168 52 168 150 256 150H528V246', 'M76 150H528V246', 'M76 248C168 248 168 150 256 150H528V246'],
    tall: { note: ['diverge three times, converge once'], rows: [{ group: [{ m: '5 directions', l: 'Round 1' }, { m: 'challenger', l: 'Round 2' }, { m: 'remix', l: 'Round 3' }] }, { k: 'chip', m: 'won', l: 'Bento' }, { m: 'portrait', l: 'Master' }, { m: '2x export', l: 'Formats' }, { k: 'fill', m: '6 to 9', l: 'Audit' }] },
    svg: `
    <text class="pa-mono" x="200" y="22">diverge three times, converge once</text>
    <path class="pa-stroke" d="M146 52C172 52 168 150 194 150"/>
    <path class="pa-stroke" d="M146 150H194M190 146l4 4-4 4"/>
    <path class="pa-stroke" d="M146 248C172 248 168 150 194 150"/>
    <path class="pa-stroke" d="M314 150h16M326 146l4 4-4 4"/>
    <path class="pa-stroke" d="M450 150h16M462 146l4 4-4 4"/>
    <path class="pa-stroke" d="M528 184v24M524 204l4 4 4-4"/>
    ${DOTS}
    <rect class="pa-card" x="16" y="24" width="128" height="56" rx="12"/><text class="pa-mono" x="30" y="46">5 directions</text><text class="pa-label" x="30" y="68">Round 1</text>
    <rect class="pa-card" x="16" y="122" width="128" height="56" rx="12"/><text class="pa-mono" x="30" y="144">challenger</text><text class="pa-label" x="30" y="166">Round 2</text>
    <rect class="pa-card" x="16" y="220" width="128" height="56" rx="12"/><text class="pa-mono" x="30" y="242">remix</text><text class="pa-label" x="30" y="264">Round 3</text>
    <rect class="pa-chip" x="200" y="118" width="112" height="64" rx="12"/><text class="pa-mono" x="214" y="142">won</text><text class="pa-label" x="214" y="166">Bento</text>
    <rect class="pa-card" x="336" y="118" width="112" height="64" rx="12"/><text class="pa-mono" x="350" y="142">portrait</text><text class="pa-label" x="350" y="166">Master</text>
    <rect class="pa-card" x="472" y="118" width="112" height="64" rx="12"/><text class="pa-mono" x="486" y="142">2x export</text><text class="pa-label" x="486" y="166">Formats</text>
    <rect class="pa-fill" x="472" y="214" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="486" y="238">6 to 9</text><text class="pa-label pa-num" x="486" y="262">Audit</text>`,
  },
  /* Loan onboarding (case study lending-onboarding-design-system, 3 December 2026): the system and the rules first, the
     system improved, the flow designed from it, the same foundations carried to mobile and cards, marketing alongside. */
  loanOnboarding: {
    viewBox: '0 0 560 270',
    label: 'From the system to every surface: learn the client’s design system, design language and compliance guidelines; improve the system with the Design Manager; design the loan onboarding screens from system components only; carry the same foundations to the mobile app and the card designs. Alongside the onboarding pages, work with the digital marketing team on layouts and search.',
    flow: ['M76 72H484'],
    tall: { note: ['the system and the rules first'], rows: [{ m: 'compliance', l: 'Rules' }, { m: 'improved', l: 'System' }, { side: [{ k: 'fill', m: 'system only', l: 'Onboarding' }, { m: 'page layouts', l: 'Marketing' }], plain: true, note: 'alongside' }, { m: 'and cards', l: 'Mobile' }] },
    svg: `
    <text class="pa-mono" x="20" y="22">the system and the rules first</text>
    <path class="pa-stroke" d="M138 72h10M144 68l4 4-4 4"/>
    <path class="pa-stroke" d="M274 72h10M280 68l4 4-4 4"/>
    <path class="pa-stroke" d="M410 72h10M416 68l4 4-4 4"/>
    <path class="pa-stroke" d="M348 106v88"/>
    ${DOTS}
    <rect class="pa-card" x="16" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="30" y="64">compliance</text><text class="pa-label" x="30" y="88">Rules</text>
    <rect class="pa-card" x="152" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="166" y="64">improved</text><text class="pa-label" x="166" y="88">System</text>
    <rect class="pa-fill" x="288" y="40" width="120" height="64" rx="12"/><text class="pa-mono pa-num" x="302" y="64">system only</text><text class="pa-label pa-num" x="302" y="88">Onboarding</text>
    <rect class="pa-card" x="424" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="438" y="64">and cards</text><text class="pa-label" x="438" y="88">Mobile</text>
    <rect class="pa-card" x="288" y="196" width="120" height="64" rx="12"/><text class="pa-mono" x="302" y="220">page layouts</text><text class="pa-label" x="302" y="244">Marketing</text>
    <text class="pa-mono" x="338" y="154" text-anchor="end">alongside</text>`,
  },
  /* The freight platform rebrand (case study freight-platform-rebrand, 3 December 2026): identity as tokens, shipped first
     as a theme, carried into the product and the launch page, later the platform's own system. */
  freightRebrand: {
    viewBox: '0 0 600 290',
    label: 'Identity as a system: wordmark, colour and type defined as tokens before any artwork, so the brand shipped first as a theme on the shared design system. The theme carried the identity into the product interface, with no new components, and into a launch page built from system components. It later became the platform’s own design system.',
    flow: ['M76 150H290C314 150 310 72 396 72', 'M76 150H290C314 150 310 228 396 228', 'M76 150H524'],
    tall: { note: ['tokens before any artwork'], rows: [{ m: 'tokens first', l: 'Identity' }, { k: 'chip', m: 'on the system', l: 'Theme' }, { split: [{ m: 'themed', l: 'Product UI' }, { m: 'launch', l: 'Landing' }], ends: true }, { k: 'fill', m: 'later', l: 'Own system' }], bypass: [{ from: 1, to: 3 }] },
    svg: `
    <text class="pa-mono" x="16" y="22">tokens before any artwork</text>
    <path class="pa-stroke" d="M138 150h26M160 146l4 4-4 4"/>
    <path class="pa-stroke" d="M294 150C316 150 310 72 334 72M330 68l4 4-4 4"/>
    <path class="pa-stroke" d="M294 150C316 150 310 228 334 228M330 224l4 4-4 4"/>
    <path class="pa-stroke" d="M294 150H460M456 146l4 4-4 4"/>
    ${DOTS}
    <rect class="pa-card" x="16" y="118" width="120" height="64" rx="12"/><text class="pa-mono" x="30" y="142">tokens first</text><text class="pa-label" x="30" y="166">Identity</text>
    <rect class="pa-chip" x="166" y="118" width="126" height="64" rx="12"/><text class="pa-mono" x="180" y="142">on the system</text><text class="pa-label" x="180" y="166">Theme</text>
    <rect class="pa-card" x="336" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="350" y="64">themed</text><text class="pa-label" x="350" y="88">Product UI</text>
    <rect class="pa-card" x="336" y="196" width="120" height="64" rx="12"/><text class="pa-mono" x="350" y="220">launch</text><text class="pa-label" x="350" y="244">Landing</text>
    <rect class="pa-fill" x="464" y="118" width="120" height="64" rx="12"/><text class="pa-mono pa-num" x="478" y="142">later</text><text class="pa-label pa-num" x="478" y="166">Own system</text>`,
  },
  /* AL LinkedIn Gen (project al-linkedin-gen, 3 December 2026): style, content, layout, the six-way gate that changes the
     layout itself up to three rounds, and export, which stays locked until every check passes. */
  linkedinGen: {
    viewBox: '0 0 560 270',
    label: 'From design system to post: the app reads the style once and distils a Design Language Profile; Claude transcribes the source exactly into a form the person can correct; a bento layout appears and Claude arranges it; the quality gate checks the full-size post six ways (overflow, contrast, an axe audit, text size, the hook in the top third, spacing from tokens). A failed check changes the layout and checks again, up to three rounds. Export stays locked until every check passes. Posts are real HTML and CSS, never AI-generated pixels.',
    flow: ['M76 72H484V228', 'M440 106C440 146 360 146 360 112'],
    tall: { rows: [{ m: 'profile', l: 'Style' }, { m: 'transcribed', l: 'Content' }, { m: 'bento', l: 'Layout' }, { k: 'chip', m: '6 checks', l: 'Gate' }, { k: 'fill', m: 'all pass', l: 'Export' }], loops: [{ from: 3, to: 2, label: 'up to 3 rounds' }], end: ['real HTML, never AI pixels'] },
    svg: `
    <path class="pa-stroke" d="M134 72h16M146 68l4 4-4 4"/>
    <path class="pa-stroke" d="M270 72h16M282 68l4 4-4 4"/>
    <path class="pa-stroke" d="M406 72h16M418 68l4 4-4 4"/>
    <path class="pa-stroke" d="M484 106v84M480 186l4 4 4-4"/>
    <path class="pa-accent pa-loop" d="M440 106C440 146 360 146 360 112"/><path class="pa-accent" d="M354 118l6-6 6 6"/>
    <text class="pa-mono" x="340" y="168" text-anchor="end">up to 3 rounds</text>
    <text class="pa-mono" x="20" y="236">real HTML, never AI pixels</text>
    ${DOTS}
    <rect class="pa-card" x="20" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="34" y="64">profile</text><text class="pa-label" x="34" y="88">Style</text>
    <rect class="pa-card" x="156" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="170" y="64">transcribed</text><text class="pa-label" x="170" y="88">Content</text>
    <rect class="pa-card" x="292" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="306" y="64">bento</text><text class="pa-label" x="306" y="88">Layout</text>
    <rect class="pa-chip" x="428" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="442" y="64">6 checks</text><text class="pa-label" x="442" y="88">Gate</text>
    <rect class="pa-fill" x="428" y="196" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="442" y="220">all pass</text><text class="pa-label pa-num" x="442" y="244">Export</text>`,
  },
  /* How AI builds with the freight platform design system (project freight-design-system, 3 December 2026): a brief, the
     skill pack, Claude composing from the real parts, and a checker that flags what should not ship. */
  freightAi: {
    viewBox: '0 0 560 270',
    label: 'How AI builds with the system: a person writes the brief the way a product owner would; the Claude Code skill pack makes Claude compose from the real components and tokens, in the house voice and with every state; a checker script flags what should not ship (colours outside the palette, more than one orange action in a view, icon buttons without labels, fields with only a placeholder). The two example pages were built this way with no hand edits.',
    flow: ['M76 72H484V228', 'M440 106C440 146 360 146 360 112'],
    tall: { rows: [{ m: 'a person', l: 'Brief' }, { m: 'skill pack', l: 'Skill' }, { m: 'components', l: 'Compose' }, { k: 'chip', m: '4 rules', l: 'Checker' }, { k: 'fill', m: 'pages', l: 'Ship' }], loops: [{ from: 3, to: 2, label: 'flagged' }], end: ['example pages: no hand edits'] },
    svg: `
    <path class="pa-stroke" d="M134 72h16M146 68l4 4-4 4"/>
    <path class="pa-stroke" d="M270 72h16M282 68l4 4-4 4"/>
    <path class="pa-stroke" d="M406 72h16M418 68l4 4-4 4"/>
    <path class="pa-stroke" d="M484 106v84M480 186l4 4 4-4"/>
    <path class="pa-accent pa-loop" d="M440 106C440 146 360 146 360 112"/><path class="pa-accent" d="M354 118l6-6 6 6"/>
    <text class="pa-mono" x="340" y="168" text-anchor="end">flagged</text>
    <text class="pa-mono" x="20" y="236">example pages: no hand edits</text>
    ${DOTS}
    <rect class="pa-card" x="20" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="34" y="64">a person</text><text class="pa-label" x="34" y="88">Brief</text>
    <rect class="pa-card" x="156" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="170" y="64">skill pack</text><text class="pa-label" x="170" y="88">Skill</text>
    <rect class="pa-card" x="292" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="306" y="64">components</text><text class="pa-label" x="306" y="88">Compose</text>
    <rect class="pa-chip" x="428" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="442" y="64">4 rules</text><text class="pa-label" x="442" y="88">Checker</text>
    <rect class="pa-fill" x="428" y="196" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="442" y="220">pages</text><text class="pa-label pa-num" x="442" y="244">Ship</text>`,
  },
  /* The WoT AI Design System's playground (project wot-ai-design-system, 3 December 2026): one manifest is both the model's
     instruction and the renderer's list, so anything invented is shown as a label, not drawn. */
  manifestGuard: {
    viewBox: '0 0 560 290',
    label: 'How AI builds with the system: a plain request goes to the model, and the interface comes back made only from the system’s components. One manifest file feeds both sides: it is the instruction given to the model and the list of what the renderer will accept. Anything the model invents outside that list shows as a visible “unknown tag” label instead of being drawn; event handlers are removed and links are limited to safe addresses.',
    flow: ['M76 72H484', 'M256 228C256 160 212 160 212 104', 'M304 228C304 160 348 160 348 104'],
    tall: { w: 344, chainW: 160, note: ['outside the list:', 'an “unknown tag” label'], rows: [{ m: 'plain words', l: 'Request' }, { m: 'generates', l: 'Model' }, { m: 'checks', l: 'Renderer' }, { k: 'fill', m: 'system only', l: 'Interface' }], feed: { card: { k: 'chip', m: 'one file', l: 'Manifest' }, to: [1, 2], labels: ['its instruction', 'what it accepts'] } },
    svg: `
    <text class="pa-mono" x="20" y="22">outside the list: an “unknown tag” label</text>
    <path class="pa-stroke" d="M134 72h16M146 68l4 4-4 4"/>
    <path class="pa-stroke" d="M270 72h16M282 68l4 4-4 4"/>
    <path class="pa-stroke" d="M406 72h16M418 68l4 4-4 4"/>
    <path class="pa-stroke" d="M256 194C256 160 212 160 212 112M208 116l4-4 4 4"/>
    <path class="pa-stroke" d="M304 194C304 160 348 160 348 112M344 116l4-4 4 4"/>
    <text class="pa-mono" x="200" y="176" text-anchor="end">its instruction</text>
    <text class="pa-mono" x="360" y="176">what it accepts</text>
    ${DOTS}
    <rect class="pa-card" x="20" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="34" y="64">plain words</text><text class="pa-label" x="34" y="88">Request</text>
    <rect class="pa-card" x="156" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="170" y="64">generates</text><text class="pa-label" x="170" y="88">Model</text>
    <rect class="pa-card" x="292" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="306" y="64">checks</text><text class="pa-label" x="306" y="88">Renderer</text>
    <rect class="pa-fill" x="428" y="40" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="442" y="64">system only</text><text class="pa-label pa-num" x="442" y="88">Interface</text>
    <rect class="pa-chip" x="224" y="196" width="112" height="64" rx="12"/><text class="pa-mono" x="238" y="220">one file</text><text class="pa-label" x="238" y="244">Manifest</text>`,
  },
  /* The quality gate behind the portfolio (blog post portfolio-quality-gate, 3 December 2026): the five things done, in
     order. */
  qualityGate: {
    viewBox: '0 0 560 270',
    label: 'The method in five steps: write the rules once in CLAUDE.md, where the model reads them every session; a gate checks every page against them in six steps; a decision log gives every deviation a reason and an approver; independent reviewers rate the work against a bar of 8; the method becomes a skill other people can use. A check is never weakened to make it pass.',
    flow: ['M76 72H484V228'],
    tall: { note: ['a check is never weakened', 'to make it pass'], rows: [{ m: 'CLAUDE.md', l: 'Rules' }, { k: 'chip', m: '6 steps', l: 'Gate' }, { m: 'decisions', l: 'Log' }, { m: 'bar of 8', l: 'Review' }, { k: 'fill', m: 'shared', l: 'Skill' }] },
    svg: `
    <text class="pa-mono" x="20" y="22">a check is never weakened to make it pass</text>
    <path class="pa-stroke" d="M134 72h16M146 68l4 4-4 4"/>
    <path class="pa-stroke" d="M270 72h16M282 68l4 4-4 4"/>
    <path class="pa-stroke" d="M406 72h16M418 68l4 4-4 4"/>
    <path class="pa-stroke" d="M484 106v84M480 186l4 4 4-4"/>
    ${DOTS}
    <rect class="pa-card" x="20" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="34" y="64">CLAUDE.md</text><text class="pa-label" x="34" y="88">Rules</text>
    <rect class="pa-chip" x="156" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="170" y="64">6 steps</text><text class="pa-label" x="170" y="88">Gate</text>
    <rect class="pa-card" x="292" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="306" y="64">decisions</text><text class="pa-label" x="306" y="88">Log</text>
    <rect class="pa-card" x="428" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="442" y="64">bar of 8</text><text class="pa-label" x="442" y="88">Review</text>
    <rect class="pa-fill" x="428" y="196" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="442" y="220">shared</text><text class="pa-label pa-num" x="442" y="244">Skill</text>`,
  },
  /* An AI-readable design system (blog post ai-readable-design-system, 3 December 2026): four pieces that build on each
     other, the sync routine bringing the specs back up to date. */
  aiReady: {
    viewBox: '0 0 480 300',
    label: 'Four pieces that build on each other: spec files next to the code, which the agent reads before it touches the interface; a closed token layer, so it chooses from decisions already made; automated audits that fail the build in CI before a violation merges; and a sync routine that keeps the specs current, back to the first piece.',
    flow: ['M100 72H380V228H100V72'],
    tall: { note: ['each builds on the last'], rows: [{ m: 'next to code', l: 'Specs' }, { m: 'closed layer', l: 'Tokens' }, { k: 'chip', m: 'in CI', l: 'Audit' }, { m: 'routine', l: 'Sync' }], loops: [{ from: 3, to: 0, solid: true }] },
    svg: `
    <path class="pa-stroke" d="M162 72h150M308 68l4 4-4 4"/>
    <path class="pa-stroke" d="M380 106v84M376 186l4 4 4-4"/>
    <path class="pa-stroke" d="M318 228h-150M172 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M100 194v-84M96 114l4-4 4 4"/>
    <text class="pa-mono" x="240" y="154" text-anchor="middle">each builds on the last</text>
    ${DOTS}
    <rect class="pa-card" x="40" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="54" y="64">next to code</text><text class="pa-label" x="54" y="88">Specs</text>
    <rect class="pa-card" x="320" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="334" y="64">closed layer</text><text class="pa-label" x="334" y="88">Tokens</text>
    <rect class="pa-chip" x="320" y="196" width="120" height="64" rx="12"/><text class="pa-mono" x="334" y="220">in CI</text><text class="pa-label" x="334" y="244">Audit</text>
    <rect class="pa-card" x="40" y="196" width="120" height="64" rx="12"/><text class="pa-mono" x="54" y="220">routine</text><text class="pa-label" x="54" y="244">Sync</text>`,
  },
  /* How the portfolio was built (blog post portfolio-with-claude-design-and-claude-code, 3 December 2026): four stages,
     each in the tool suited to it, and the fix loop inside Claude Code. */
  portfolioBuild: {
    viewBox: '0 0 560 220',
    label: 'Four stages, each in the tool best suited to it: explore the ideas and set up the design system in Claude Design; copy the project to a local drive; fix it in Claude Code one issue per prompt, each prompt naming the problem, the UX law, the constraint and the check; ship it through GitHub, GitHub Pages and Vercel.',
    flow: ['M76 72H484', 'M330 106C330 150 366 150 366 112'],
    tall: { rows: [{ m: 'Claude Design', l: 'Explore' }, { m: 'local drive', l: 'Copy' }, { k: 'chip', m: 'Claude Code', l: 'Fix' }, { k: 'fill', m: 'Pages, Vercel', l: 'Ship' }], loops: [{ from: 2, to: 2, label: ['problem, law, fix, check', 'one issue per prompt'] }] },
    svg: `
    <path class="pa-stroke" d="M140 72h8M144 68l4 4-4 4"/>
    <path class="pa-stroke" d="M274 72h10M280 68l4 4-4 4"/>
    <path class="pa-stroke" d="M410 72h6M412 68l4 4-4 4"/>
    <path class="pa-accent pa-loop" d="M330 106C330 150 366 150 366 112"/><path class="pa-accent" d="M360 118l6-6 6 6"/>
    <text class="pa-mono" x="348" y="178" text-anchor="middle">problem, law, fix, check</text>
    <text class="pa-mono" x="348" y="198" text-anchor="middle">one issue per prompt</text>
    ${DOTS}
    <rect class="pa-card" x="14" y="40" width="124" height="64" rx="12"/><text class="pa-mono" x="28" y="64">Claude Design</text><text class="pa-label" x="28" y="88">Explore</text>
    <rect class="pa-card" x="152" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="166" y="64">local drive</text><text class="pa-label" x="166" y="88">Copy</text>
    <rect class="pa-chip" x="288" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="302" y="64">Claude Code</text><text class="pa-label" x="302" y="88">Fix</text>
    <rect class="pa-fill" x="420" y="40" width="124" height="64" rx="12"/><text class="pa-mono pa-num" x="434" y="64">Pages, Vercel</text><text class="pa-label pa-num" x="434" y="88">Ship</text>`,
  },
} as const;

export type DiagramName = keyof typeof DIAGRAMS;
/* Every name the editors offer must be drawn here (a type error otherwise). */
const offered: Record<(typeof DIAGRAM_OPTIONS)[number][0], unknown> = DIAGRAMS;
void offered;
