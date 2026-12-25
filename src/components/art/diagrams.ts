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
    viewBox: '0 0 528 300',
    label: 'The loop in eight steps: rules, request, measure, change, gate, review, record, approve. Below the bar, the review sends the work back to change.',
    flow: ['M72 72H456V228H72', 'M328 192C328 150 368 132 416 110'],
    tall: { rows: [{ m: '01', l: 'Rules' }, { m: '02', l: 'Request' }, { m: '03', l: 'Measure' }, { m: '04', l: 'Change' }, { m: '05', l: 'Gate' }, { m: '06', l: 'Review' }, { m: '07', l: 'Record' }, { k: 'fill', m: '08', l: 'Approve' }], loops: [{ from: 5, to: 3, label: 'below the bar' }] },
    svg: `
    <path class="pa-stroke" d="M126 72H146M142 68l4 4-4 4"/>
    <path class="pa-stroke" d="M254 72H274M270 68l4 4-4 4"/>
    <path class="pa-stroke" d="M382 72H402M398 68l4 4-4 4"/>
    <path class="pa-stroke" d="M456 110V190M452 186l4 4 4-4"/>
    <path class="pa-stroke" d="M402 228H382M386 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M274 228H254M258 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M146 228H126M130 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M328 192C328 150 368 132 416 110"/><path class="pa-accent" d="M407 108l9 2-4 8"/>
    <text class="pa-mono" x="318" y="152" text-anchor="end">below the bar</text>
    ${DOTS}
    <rect class="pa-card" x="24" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="38" y="64">01</text><text class="pa-label" x="38" y="88">Rules</text>
    <rect class="pa-card" x="152" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="166" y="64">02</text><text class="pa-label" x="166" y="88">Request</text>
    <rect class="pa-card" x="280" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="294" y="64">03</text><text class="pa-label" x="294" y="88">Measure</text>
    <rect class="pa-card" x="408" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="422" y="64">04</text><text class="pa-label" x="422" y="88">Change</text>
    <rect class="pa-card" x="408" y="196" width="96" height="64" rx="12"/><text class="pa-mono" x="422" y="220">05</text><text class="pa-label" x="422" y="244">Gate</text>
    <rect class="pa-card" x="280" y="196" width="96" height="64" rx="12"/><text class="pa-mono" x="294" y="220">06</text><text class="pa-label" x="294" y="244">Review</text>
    <rect class="pa-card" x="152" y="196" width="96" height="64" rx="12"/><text class="pa-mono" x="166" y="220">07</text><text class="pa-label" x="166" y="244">Record</text>
    <rect class="pa-fill" x="24" y="196" width="96" height="64" rx="12"/><text class="pa-mono pa-num" x="38" y="220">08</text><text class="pa-label pa-num" x="38" y="244">Approve</text>`,
  },
  /* The nine phases of the redesign playbook (case study and blog post of 2 December 2026, L-114), drawn as the playbook draws
     them: Kickoff to Build left to right, Gate back to Ship, the review loop dashed under Review, the lessons dashed back to
     the rules file, and Ship, the phase that sends work live, lit. */
  redesignPlaybook: {
    viewBox: '0 0 648 312',
    label: 'The redesign playbook in nine phases: 0 Kickoff, 1 Audit, 2 System, 3 Plan, 4 Build, 5 Gate, 6 Polish, 7 Review, 8 Ship. Every phase stops for approval. Under a rating of 9, Review sends the work back to be fixed and judged again; the lessons of each project go back into the rules file at Kickoff.',
    flow: ['M68 72H580V228H196', 'M196 228H68V72', 'M346 262c0 22-44 22-44 4'],
    tall: { rows: [{ m: '00', l: 'Kickoff' }, { m: '01', l: 'Audit' }, { m: '02', l: 'System' }, { m: '03', l: 'Plan' }, { m: '04', l: 'Build' }, { m: '05', l: 'Gate' }, { m: '06', l: 'Polish' }, { m: '07', l: 'Review' }, { k: 'fill', m: '08', l: 'Ship' }], loops: [{ from: 7, to: 7, label: 'rated under 9' }, { from: 8, to: 0, label: ['lessons', 'to rules'] }] },
    svg: `
    <path class="pa-stroke" d="M122 72H142M138 68l4 4-4 4"/>
    <path class="pa-stroke" d="M250 72H270M266 68l4 4-4 4"/>
    <path class="pa-stroke" d="M378 72H398M394 68l4 4-4 4"/>
    <path class="pa-stroke" d="M506 72H526M522 68l4 4-4 4"/>
    <path class="pa-stroke" d="M580 110V190M576 186l4 4 4-4"/>
    <path class="pa-stroke" d="M526 228H506M510 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M398 228H378M382 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M270 228H250M254 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M142 228H68V112"/><path class="pa-accent" d="M62 116l6-6 6 6"/>
    <text class="pa-mono" x="78" y="150">lessons</text><text class="pa-mono" x="78" y="168">to rules</text>
    <path class="pa-accent pa-loop" d="M346 262c0 22-44 22-44 4"/><path class="pa-accent" d="M296 272l6-6 6 6"/>
    <text class="pa-mono" x="324" y="300" text-anchor="middle">rated under 9</text>
    ${DOTS}
    <rect class="pa-card" x="20" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="34" y="64">00</text><text class="pa-label" x="34" y="88">Kickoff</text>
    <rect class="pa-card" x="148" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="162" y="64">01</text><text class="pa-label" x="162" y="88">Audit</text>
    <rect class="pa-card" x="276" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="290" y="64">02</text><text class="pa-label" x="290" y="88">System</text>
    <rect class="pa-card" x="404" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="418" y="64">03</text><text class="pa-label" x="418" y="88">Plan</text>
    <rect class="pa-card" x="532" y="40" width="96" height="64" rx="12"/><text class="pa-mono" x="546" y="64">04</text><text class="pa-label" x="546" y="88">Build</text>
    <rect class="pa-card" x="532" y="196" width="96" height="64" rx="12"/><text class="pa-mono" x="546" y="220">05</text><text class="pa-label" x="546" y="244">Gate</text>
    <rect class="pa-card" x="404" y="196" width="96" height="64" rx="12"/><text class="pa-mono" x="418" y="220">06</text><text class="pa-label" x="418" y="244">Polish</text>
    <rect class="pa-card" x="276" y="196" width="96" height="64" rx="12"/><text class="pa-mono" x="290" y="220">07</text><text class="pa-label" x="290" y="244">Review</text>
    <rect class="pa-fill" x="148" y="196" width="96" height="64" rx="12"/><text class="pa-mono pa-num" x="162" y="220">08</text><text class="pa-label pa-num" x="162" y="244">Ship</text>`,
  },
  /* The AI ad reel pipeline (case study ai-ad-reel-pipeline, L-115): the brand skill feeds five stages, script to logo
     reveal, a person approves every stage, and a recast or a swapped scene goes back in as one instruction. */
  adReel: {
    viewBox: '0 0 584 280',
    label: 'The reel pipeline: the brand skill (cast, style, accent colour, caption rules, logo reveal) starts every run, then five stages: script, scene plan, generation, captions and logo reveal, ending in the finished reel. A person approves every stage, and recasting a character or swapping a scene goes back in as one instruction, not a new start.',
    flow: ['M72 150H134C152 150 144 72 168 72H512V228H224', 'M252 196C252 150 368 150 368 104'],
    tall: { chainW: 160, note: ['a person approves every stage'], rows: [{ m: 'skill', l: 'Brand' }, { m: '01', l: 'Script' }, { m: '02', l: 'Scenes' }, { m: '03', l: 'Generate' }, { m: '04', l: 'Captions' }, { m: '05', l: 'Logo' }, { k: 'fill', m: 'output', l: 'Reel' }], loops: [{ from: 6, to: 2, label: ['recast or swap:', 'one instruction'] }] },
    svg: `
    <text class="pa-mono" x="16" y="22">a person approves every stage</text>
    <path class="pa-stroke" d="M134 150C152 150 144 72 162 72M158 68l4 4-4 4"/>
    <path class="pa-stroke" d="M286 72H306M302 68l4 4-4 4"/>
    <path class="pa-stroke" d="M430 72H450M446 68l4 4-4 4"/>
    <path class="pa-stroke" d="M512 110V190M508 186l4 4 4-4"/>
    <path class="pa-stroke" d="M450 228H430M434 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M306 228H286M290 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M252 190C252 150 368 150 368 112"/><path class="pa-accent" d="M362 118l6-6 6 6"/>
    <text class="pa-mono" x="380" y="140">recast or swap:</text><text class="pa-mono" x="380" y="158">one instruction</text>
    ${DOTS}
    <rect class="pa-card" x="16" y="118" width="112" height="64" rx="12"/><text class="pa-mono" x="30" y="142">skill</text><text class="pa-label" x="30" y="166">Brand</text>
    <rect class="pa-card" x="168" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="182" y="64">01</text><text class="pa-label" x="182" y="88">Script</text>
    <rect class="pa-card" x="312" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="326" y="64">02</text><text class="pa-label" x="326" y="88">Scenes</text>
    <rect class="pa-card" x="456" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="470" y="64">03</text><text class="pa-label" x="470" y="88">Generate</text>
    <rect class="pa-card" x="456" y="196" width="112" height="64" rx="12"/><text class="pa-mono" x="470" y="220">04</text><text class="pa-label" x="470" y="244">Captions</text>
    <rect class="pa-card" x="312" y="196" width="112" height="64" rx="12"/><text class="pa-mono" x="326" y="220">05</text><text class="pa-label" x="326" y="244">Logo</text>
    <rect class="pa-fill" x="168" y="196" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="182" y="220">output</text><text class="pa-label pa-num" x="182" y="244">Reel</text>`,
  },
  /* Access requests (case study access-requests-audit-ready, L-115): from the manager's ask to the auditor's review, the
     closed ticket carrying the record, and the backlog rebuilt into the same register, which is lit: it is what the
     auditor reads. */
  accessRequests: {
    viewBox: '0 0 554 276',
    label: 'An access request from ask to audit: a manager raises a ticket on the service desk with the template for that tool; IT grants the access and closes the ticket with the access record attached; a Basecamp MCP connection pulls the completed tickets into the Access Log Register; the register feeds the twice-yearly Access Rights Review. The April to September backlog is being rebuilt into the same register.',
    flow: ['M95 72H459V192H95', 'M277 270V224'],
    tall: { rows: [{ m: 'manager', l: 'Request' }, { m: 'tool template', l: 'Ticket' }, { m: 'IT', l: 'Grant' }, { m: 'with record', l: 'Close' }, { m: 'MCP pull', l: 'Register' }, { k: 'fill', m: 'twice a year', l: 'Review' }], input: { to: 4, label: 'backlog rebuilt in' } },
    svg: `
    <path class="pa-stroke" d="M176 72H196M192 68l4 4-4 4"/>
    <path class="pa-stroke" d="M358 72H378M374 68l4 4-4 4"/>
    <path class="pa-stroke" d="M459 110V154M455 150l4 4 4-4"/>
    <path class="pa-stroke" d="M378 192H358M362 188l-4 4 4 4"/>
    <path class="pa-stroke" d="M196 192H176M180 188l-4 4 4 4"/>
    <path class="pa-stroke" d="M277 270V230"/><path class="pa-stroke" d="M273 234l4-4 4 4"/>
    <text class="pa-mono" x="289" y="262">backlog rebuilt in</text>
    ${DOTS}
    <rect class="pa-card" x="20" y="40" width="150" height="64" rx="12"/><text class="pa-mono" x="34" y="64">manager</text><text class="pa-label" x="34" y="88">Request</text>
    <rect class="pa-card" x="202" y="40" width="150" height="64" rx="12"/><text class="pa-mono" x="216" y="64">tool template</text><text class="pa-label" x="216" y="88">Ticket</text>
    <rect class="pa-card" x="384" y="40" width="150" height="64" rx="12"/><text class="pa-mono" x="398" y="64">IT</text><text class="pa-label" x="398" y="88">Grant</text>
    <rect class="pa-card" x="384" y="160" width="150" height="64" rx="12"/><text class="pa-mono" x="398" y="184">with record</text><text class="pa-label" x="398" y="208">Close</text>
    <rect class="pa-card" x="202" y="160" width="150" height="64" rx="12"/><text class="pa-mono" x="216" y="184">MCP pull</text><text class="pa-label" x="216" y="208">Register</text>
    <rect class="pa-fill" x="20" y="160" width="150" height="64" rx="12"/><text class="pa-mono pa-num" x="34" y="184">twice a year</text><text class="pa-label pa-num" x="34" y="208">Review</text>`,
  },
  /* The design-system audit skill (case study design-system-audit-skill, L-115): the system, the skill made from it, the
     audit, which splits into fixes on a branch and a log of the rest, both handed over with the evidence. */
  auditSkill: {
    viewBox: '0 0 608 240',
    label: 'The audit in five steps: the design system (tokens, components, accessibility rules, light and dark) becomes a Claude Code skill; the skill audits 97 screens in both themes at three widths; the audit splits into fixes on the dev branch in 4 commits and a log of 22 to-dos for the rest; both are handed to the dev team with the evidence, and the team reviews, tests and merges.',
    flow: ['M76 72H532V192', 'M76 72H380V192H532'],
    tall: { note: ['screens only · presentational only'], rows: [{ m: 'design', l: 'System' }, { m: 'claude code', l: 'Skill' }, { m: '97 screens', l: 'Audit' }, { split: [{ m: '4 commits', l: 'Fix' }, { m: '22 to-dos', l: 'Log' }] }, { k: 'fill', m: 'evidence', l: 'Handover' }] },
    svg: `
    <text class="pa-mono" x="16" y="22">screens only · presentational only</text>
    <path class="pa-stroke" d="M142 72H162M158 68l4 4-4 4"/>
    <path class="pa-stroke" d="M294 72H314M310 68l4 4-4 4"/>
    <path class="pa-stroke" d="M446 72H466M462 68l4 4-4 4"/>
    <path class="pa-stroke" d="M380 110V154M376 150l4 4 4-4"/>
    <path class="pa-stroke" d="M532 110V154M528 150l4 4 4-4"/>
    <path class="pa-stroke" d="M446 192H466M462 188l4 4-4 4"/>
    ${DOTS}
    <rect class="pa-card" x="16" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="30" y="64">design</text><text class="pa-label" x="30" y="88">System</text>
    <rect class="pa-card" x="168" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="182" y="64">claude code</text><text class="pa-label" x="182" y="88">Skill</text>
    <rect class="pa-card" x="320" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="334" y="64">97 screens</text><text class="pa-label" x="334" y="88">Audit</text>
    <rect class="pa-card" x="472" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="486" y="64">4 commits</text><text class="pa-label" x="486" y="88">Fix</text>
    <rect class="pa-card" x="320" y="160" width="120" height="64" rx="12"/><text class="pa-mono" x="334" y="184">22 to-dos</text><text class="pa-label" x="334" y="208">Log</text>
    <rect class="pa-fill" x="472" y="160" width="120" height="64" rx="12"/><text class="pa-mono pa-num" x="486" y="184">evidence</text><text class="pa-label pa-num" x="486" y="208">Handover</text>`,
  },
  /* The top-of-funnel content system (case study top-of-funnel-content-system, L-115): what was already live, sorted into
     five formats, each a weekday block feeding one daily video; reach per block is the next step, dashed and still. */
  contentBlocks: {
    viewBox: '0 0 656 336',
    label: 'The content system: the posts already live were sorted into five formats, and each became a block with its own weekday: AI news, micro dramas, AI skits, AI actor videos and repurposed recordings. The five blocks feed one daily video, made with a video editor on the team. Tracking reach for each block is the next step.',
    flow: ['M76 176C168 176 168 62 268 62C364 62 364 176 448 176', 'M76 176C168 176 168 118 268 118C364 118 364 176 448 176', 'M76 176H448', 'M76 176C168 176 168 230 268 230C364 230 364 176 448 176', 'M76 176C168 176 168 286 268 286C364 286 364 176 448 176'],
    tall: { note: ['five blocks, one per weekday'], rows: [{ m: 'already live', l: 'Posts' }, { group: [{ l: 'AI news' }, { l: 'Micro dramas' }, { l: 'AI skits' }, { l: 'AI actors' }, { l: 'Recordings' }] }, { k: 'fill', m: 'one a day', l: 'Video' }, { k: 'dashed', m: 'next step', l: 'Reach' }] },
    svg: `
    <text class="pa-mono" x="200" y="22">five blocks, one per weekday</text>
    <path class="pa-stroke" d="M136 176C168 176 168 62 194 62M190 58l4 4-4 4"/>
    <path class="pa-stroke" d="M136 176C168 176 168 118 194 118M190 114l4 4-4 4"/>
    <path class="pa-stroke" d="M136 176H194M190 172l4 4-4 4"/>
    <path class="pa-stroke" d="M136 176C168 176 168 230 194 230M190 226l4 4-4 4"/>
    <path class="pa-stroke" d="M136 176C168 176 168 286 194 286M190 282l4 4-4 4"/>
    <path class="pa-stroke" d="M336 62C364 62 364 176 386 176"/>
    <path class="pa-stroke" d="M336 118C364 118 364 176 386 176"/>
    <path class="pa-stroke" d="M336 174H386M382 172l4 4-4 4"/>
    <path class="pa-stroke" d="M336 230C364 230 364 176 386 176"/>
    <path class="pa-stroke" d="M336 286C364 286 364 176 386 176"/>
    <path class="pa-dashed" d="M510 176H530"/><path class="pa-stroke" d="M526 172l4 4-4 4"/>
    ${DOTS}
    <rect class="pa-card" x="16" y="144" width="120" height="64" rx="12"/><text class="pa-mono" x="30" y="168">already live</text><text class="pa-label" x="30" y="192">Posts</text>
    <rect class="pa-card" x="200" y="40" width="136" height="44" rx="12"/><text class="pa-label" x="214" y="68">AI news</text>
    <rect class="pa-card" x="200" y="96" width="136" height="44" rx="12"/><text class="pa-label" x="214" y="124">Micro dramas</text>
    <rect class="pa-card" x="200" y="152" width="136" height="44" rx="12"/><text class="pa-label" x="214" y="180">AI skits</text>
    <rect class="pa-card" x="200" y="208" width="136" height="44" rx="12"/><text class="pa-label" x="214" y="236">AI actors</text>
    <rect class="pa-card" x="200" y="264" width="136" height="44" rx="12"/><text class="pa-label" x="214" y="292">Recordings</text>
    <rect class="pa-fill" x="392" y="144" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="406" y="168">one a day</text><text class="pa-label pa-num" x="406" y="192">Video</text>
    <rect class="pa-dashed" x="536" y="144" width="104" height="64" rx="12"/><text class="pa-mono" x="550" y="168">next step</text><text class="pa-label" x="550" y="192">Reach</text>`,
  },
  /* The Colaberry Design System's layers (case study and project colaberry-design-system, 3 December 2026): tokens first,
     then components, then templates, and a path for each kind of maker; the brands are token files on the same base. */
  dsLayers: {
    viewBox: '0 0 664 296',
    label: 'The system in layers: tokens first (187 base values and 44 dark-theme overrides), then twenty components, each with a contract, then templates for the work people request most: fifteen at release, twenty-six now. From the templates there is a path for each kind of maker: colleagues who are not designers start from a prompt, developers link one stylesheet. The tokens also carry five brands, each a token file on the same foundation.',
    flow: ['M82 150H416C496 150 492 72 586 72', 'M82 150H416C496 150 492 228 586 228', 'M82 150V246'],
    tall: { note: ['built in layers: tokens first'], rows: [{ side: [{ m: '187 + 44 dark', l: 'Tokens' }, { k: 'fill', m: 'token files', l: '5 brands' }] }, { m: '20, contracts', l: 'Components' }, { m: '15 then 26', l: 'Templates' }, { split: [{ k: 'fill', m: 'a prompt', l: 'Colleagues' }, { k: 'fill', m: 'a stylesheet', l: 'Developers' }] }] },
    svg: `
    <text class="pa-mono" x="16" y="22">built in layers: tokens first</text>
    <path class="pa-stroke" d="M154 150H174M170 146l4 4-4 4"/>
    <path class="pa-stroke" d="M322 150H342M338 146l4 4-4 4"/>
    <path class="pa-stroke" d="M490 150C506 150 500 72 518 72M514 68l4 4-4 4"/>
    <path class="pa-stroke" d="M490 150C506 150 500 228 518 228M514 224l4 4-4 4"/>
    <path class="pa-stroke" d="M82 188V208M78 204l4 4 4-4"/>
    ${DOTS}
    <rect class="pa-card" x="16" y="118" width="132" height="64" rx="12"/><text class="pa-mono" x="30" y="142">187 + 44 dark</text><text class="pa-label" x="30" y="166">Tokens</text>
    <rect class="pa-card" x="180" y="118" width="136" height="64" rx="12"/><text class="pa-mono" x="194" y="142">20, contracts</text><text class="pa-label" x="194" y="166">Components</text>
    <rect class="pa-card" x="348" y="118" width="136" height="64" rx="12"/><text class="pa-mono" x="362" y="142">15 then 26</text><text class="pa-label" x="362" y="166">Templates</text>
    <rect class="pa-fill" x="524" y="40" width="124" height="64" rx="12"/><text class="pa-mono pa-num" x="538" y="64">a prompt</text><text class="pa-label pa-num" x="538" y="88">Colleagues</text>
    <rect class="pa-fill" x="524" y="196" width="124" height="64" rx="12"/><text class="pa-mono pa-num" x="538" y="220">a stylesheet</text><text class="pa-label pa-num" x="538" y="244">Developers</text>
    <rect class="pa-fill" x="16" y="214" width="132" height="64" rx="12"/><text class="pa-mono pa-num" x="30" y="238">token files</text><text class="pa-label pa-num" x="30" y="262">5 brands</text>`,
  },
  /* One kit, five brands (case study multi-brand-component-system, 3 December 2026): read the source, offer real options,
     derive tokens by rule, measure, package; an edit to the tokens is measured again. */
  multiBrand: {
    viewBox: '0 0 568 280',
    label: 'Read the source, offer real options, derive tokens by rule, measure, then package: the shipping repository read first; two complete options for each brand with no identity; eleven roles derived from each accent by rule; the five AA contrast pairs measured live for all eight systems in both modes, so any edit re-audits itself; one kit that eight skins re-style, handed over with a registry of every system.',
    flow: ['M76 72H380V228H76', 'M380 218H446C488 218 488 82 446 82H380'],
    tall: { note: ['read, offer, derive, measure, package'], rows: [{ m: 'the repo', l: 'Source' }, { m: '2 per brand', l: 'Options' }, { m: '11 roles', l: 'Tokens' }, { m: '5 AA pairs', l: 'Measure' }, { m: '8 skins', l: 'Kit' }, { k: 'fill', m: 'registry', l: 'Handoff' }], loops: [{ from: 3, to: 2, label: 'an edit re-audits' }] },
    svg: `
    <text class="pa-mono" x="16" y="22">read, offer, derive, measure, package</text>
    <path class="pa-stroke" d="M142 72H162M158 68l4 4-4 4"/>
    <path class="pa-stroke" d="M294 72H314M310 68l4 4-4 4"/>
    <path class="pa-stroke" d="M380 110V190M376 186l4 4 4-4"/>
    <path class="pa-stroke" d="M314 228H294M298 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M162 228H142M146 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M446 218C488 218 488 82 452 82"/><path class="pa-accent" d="M458 76l-6 6 6 6"/>
    <text class="pa-mono" x="490" y="146">an edit</text><text class="pa-mono" x="490" y="164">re-audits</text>
    ${DOTS}
    <rect class="pa-card" x="16" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="30" y="64">the repo</text><text class="pa-label" x="30" y="88">Source</text>
    <rect class="pa-card" x="168" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="182" y="64">2 per brand</text><text class="pa-label" x="182" y="88">Options</text>
    <rect class="pa-card" x="320" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="334" y="64">11 roles</text><text class="pa-label" x="334" y="88">Tokens</text>
    <rect class="pa-card" x="320" y="196" width="120" height="64" rx="12"/><text class="pa-mono" x="334" y="220">5 AA pairs</text><text class="pa-label" x="334" y="244">Measure</text>
    <rect class="pa-card" x="168" y="196" width="120" height="64" rx="12"/><text class="pa-mono" x="182" y="220">8 skins</text><text class="pa-label" x="182" y="244">Kit</text>
    <rect class="pa-fill" x="16" y="196" width="120" height="64" rx="12"/><text class="pa-mono pa-num" x="30" y="220">registry</text><text class="pa-label pa-num" x="30" y="244">Handoff</text>`,
  },
  /* The walk-in drive poster (case study and project walk-in-drive-poster, 3 December 2026): diverge three times, converge
     once, then audit. */
  posterRounds: {
    viewBox: '0 0 624 240',
    label: 'Diverge three times, converge once, then audit: round 1 tried five directions, round 2 ran a challenger with two band layouts, round 3 remixed a supplied reference; the bento grid won, with the split hero from round 3. One portrait master was built in three zones, adapted to landscape and square ads and exported at twice the size, and a UX-law audit of a late change took it from 6 to 9 out of 10.',
    flow: ['M78 72H546V192H234'],
    tall: { note: ['three rounds, then one master'], rows: [{ m: '5 directions', l: 'Round 1' }, { m: 'challenger', l: 'Round 2' }, { m: 'remix', l: 'Round 3' }, { m: 'won', l: 'Bento' }, { m: 'portrait', l: 'Master' }, { m: '2x export', l: 'Formats' }, { k: 'fill', m: 'score 6 to 9', l: 'Audit' }] },
    svg: `
    <text class="pa-mono" x="16" y="22">three rounds, then one master</text>
    <path class="pa-stroke" d="M146 72H166M162 68l4 4-4 4"/>
    <path class="pa-stroke" d="M302 72H322M318 68l4 4-4 4"/>
    <path class="pa-stroke" d="M458 72H478M474 68l4 4-4 4"/>
    <path class="pa-stroke" d="M546 110V154M542 150l4 4 4-4"/>
    <path class="pa-stroke" d="M478 192H458M462 188l-4 4 4 4"/>
    <path class="pa-stroke" d="M322 192H302M306 188l-4 4 4 4"/>
    ${DOTS}
    <rect class="pa-card" x="16" y="40" width="124" height="64" rx="12"/><text class="pa-mono" x="30" y="64">5 directions</text><text class="pa-label" x="30" y="88">Round 1</text>
    <rect class="pa-card" x="172" y="40" width="124" height="64" rx="12"/><text class="pa-mono" x="186" y="64">challenger</text><text class="pa-label" x="186" y="88">Round 2</text>
    <rect class="pa-card" x="328" y="40" width="124" height="64" rx="12"/><text class="pa-mono" x="342" y="64">remix</text><text class="pa-label" x="342" y="88">Round 3</text>
    <rect class="pa-card" x="484" y="40" width="124" height="64" rx="12"/><text class="pa-mono" x="498" y="64">won</text><text class="pa-label" x="498" y="88">Bento</text>
    <rect class="pa-card" x="484" y="160" width="124" height="64" rx="12"/><text class="pa-mono" x="498" y="184">portrait</text><text class="pa-label" x="498" y="208">Master</text>
    <rect class="pa-card" x="328" y="160" width="124" height="64" rx="12"/><text class="pa-mono" x="342" y="184">2x export</text><text class="pa-label" x="342" y="208">Formats</text>
    <rect class="pa-fill" x="172" y="160" width="124" height="64" rx="12"/><text class="pa-mono pa-num" x="186" y="184">score 6 to 9</text><text class="pa-label pa-num" x="186" y="208">Audit</text>`,
  },
  /* Loan onboarding (case study lending-onboarding-design-system, 3 December 2026): the system and the rules first, the
     system improved, the flow designed from it, the same foundations carried to mobile and cards, marketing alongside. */
  loanOnboarding: {
    viewBox: '0 0 608 240',
    label: 'From the system to every surface: learn the client’s design system, design language and compliance guidelines; improve the system with the Design Manager; design the loan onboarding screens from system components only; carry the same foundations to the mobile app and the card designs. Alongside the onboarding pages, work with the digital marketing team on layouts and search.',
    flow: ['M76 72H484'],
    tall: { note: ['the system and the rules first'], rows: [{ m: 'compliance', l: 'Rules' }, { m: 'improved', l: 'System' }, { side: [{ m: 'system only', l: 'Onboarding' }, { m: 'page layouts', l: 'Marketing' }], plain: true, note: 'alongside' }, { k: 'fill', m: 'app, cards', l: 'Mobile' }] },
    svg: `
    <text class="pa-mono" x="16" y="22">the system and the rules first</text>
    <path class="pa-stroke" d="M142 72H162M158 68l4 4-4 4"/>
    <path class="pa-stroke" d="M294 72H314M310 68l4 4-4 4"/>
    <path class="pa-stroke" d="M446 72H466M462 68l4 4-4 4"/>
    <path class="pa-stroke" d="M380 110V154"/>
    <text class="pa-mono" x="392" y="137">alongside</text>
    ${DOTS}
    <rect class="pa-card" x="16" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="30" y="64">compliance</text><text class="pa-label" x="30" y="88">Rules</text>
    <rect class="pa-card" x="168" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="182" y="64">improved</text><text class="pa-label" x="182" y="88">System</text>
    <rect class="pa-card" x="320" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="334" y="64">system only</text><text class="pa-label" x="334" y="88">Onboarding</text>
    <rect class="pa-fill" x="472" y="40" width="120" height="64" rx="12"/><text class="pa-mono pa-num" x="486" y="64">app, cards</text><text class="pa-label pa-num" x="486" y="88">Mobile</text>
    <rect class="pa-card" x="320" y="160" width="120" height="64" rx="12"/><text class="pa-mono" x="334" y="184">page layouts</text><text class="pa-label" x="334" y="208">Marketing</text>`,
  },
  /* The freight platform rebrand (case study freight-platform-rebrand, 3 December 2026): identity as tokens, shipped first
     as a theme, carried into the product and the launch page, later the platform's own system. */
  freightRebrand: {
    viewBox: '0 0 638 290',
    label: 'Identity as a system: wordmark, colour and type defined as tokens before any artwork, so the brand shipped first as a theme on the shared design system. The theme carried the identity into the product interface, with no new components, and into a launch page built from system components. It later became the platform’s own design system.',
    flow: ['M76 150H302C324 150 318 72 402 72', 'M76 150H302C324 150 318 228 402 228', 'M76 150H558'],
    tall: { note: ['tokens before any artwork'], rows: [{ m: 'wordmark', l: 'Identity' }, { side: [{ m: 'on the system', l: 'Theme' }, { k: 'fill', m: 'later', l: 'Own system' }] }, { split: [{ k: 'fill', m: 'themed', l: 'Product UI' }, { k: 'fill', m: 'launch', l: 'Landing' }], ends: true }] },
    svg: `
    <text class="pa-mono" x="16" y="22">tokens before any artwork</text>
    <path class="pa-stroke" d="M142 150H162M158 146l4 4-4 4"/>
    <path class="pa-stroke" d="M308 150C328 150 322 72 336 72M332 68l4 4-4 4"/>
    <path class="pa-stroke" d="M308 150C328 150 322 228 336 228M332 224l4 4-4 4"/>
    <path class="pa-stroke" d="M308 150H488M484 146l4 4-4 4"/>
    ${DOTS}
    <rect class="pa-card" x="16" y="118" width="120" height="64" rx="12"/><text class="pa-mono" x="30" y="142">wordmark</text><text class="pa-label" x="30" y="166">Identity</text>
    <rect class="pa-card" x="168" y="118" width="134" height="64" rx="12"/><text class="pa-mono" x="182" y="142">on the system</text><text class="pa-label" x="182" y="166">Theme</text>
    <rect class="pa-fill" x="342" y="40" width="120" height="64" rx="12"/><text class="pa-mono pa-num" x="356" y="64">themed</text><text class="pa-label pa-num" x="356" y="88">Product UI</text>
    <rect class="pa-fill" x="342" y="196" width="120" height="64" rx="12"/><text class="pa-mono pa-num" x="356" y="220">launch</text><text class="pa-label pa-num" x="356" y="244">Landing</text>
    <rect class="pa-fill" x="494" y="118" width="128" height="64" rx="12"/><text class="pa-mono pa-num" x="508" y="142">later</text><text class="pa-label pa-num" x="508" y="166">Own system</text>`,
  },
  /* AL LinkedIn Gen (project al-linkedin-gen, 3 December 2026): style, content, layout, the six-way gate that changes the
     layout itself up to three rounds, and export, which stays locked until every check passes. */
  linkedinGen: {
    viewBox: '0 0 584 270',
    label: 'From design system to post: the app reads the style once and distils a Design Language Profile; Claude transcribes the source exactly into a form the person can correct; a bento layout appears and Claude arranges it; the quality gate checks the full-size post six ways (overflow, contrast, an axe audit, text size, the hook in the top third, spacing from tokens). A failed check changes the layout and checks again, up to three rounds. Export stays locked until every check passes. Posts are real HTML and CSS, never AI-generated pixels.',
    flow: ['M76 72H508V228', 'M464 106C464 146 392 146 392 112'],
    tall: { rows: [{ m: 'profile', l: 'Style' }, { m: 'transcribed', l: 'Content' }, { m: 'bento', l: 'Layout' }, { m: '6 checks', l: 'Gate' }, { k: 'fill', m: 'all pass', l: 'Export' }], loops: [{ from: 3, to: 2, label: 'up to 3 rounds' }], end: ['real HTML, never AI pixels'] },
    svg: `
    <path class="pa-stroke" d="M138 72H158M154 68l4 4-4 4"/>
    <path class="pa-stroke" d="M282 72H302M298 68l4 4-4 4"/>
    <path class="pa-stroke" d="M426 72H446M442 68l4 4-4 4"/>
    <path class="pa-stroke" d="M508 110V190M504 186l4 4 4-4"/>
    <path class="pa-accent pa-loop" d="M464 106C464 146 392 146 392 112"/><path class="pa-accent" d="M386 118l6-6 6 6"/>
    <text class="pa-mono" x="428" y="162" text-anchor="middle">up to 3 rounds</text>
    <text class="pa-mono" x="436" y="233" text-anchor="end">real HTML, never AI pixels</text>
    ${DOTS}
    <rect class="pa-card" x="20" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="34" y="64">profile</text><text class="pa-label" x="34" y="88">Style</text>
    <rect class="pa-card" x="164" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="178" y="64">transcribed</text><text class="pa-label" x="178" y="88">Content</text>
    <rect class="pa-card" x="308" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="322" y="64">bento</text><text class="pa-label" x="322" y="88">Layout</text>
    <rect class="pa-card" x="452" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="466" y="64">6 checks</text><text class="pa-label" x="466" y="88">Gate</text>
    <rect class="pa-fill" x="452" y="196" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="466" y="220">all pass</text><text class="pa-label pa-num" x="466" y="244">Export</text>`,
  },
  /* How AI builds with the freight platform design system (project freight-design-system, 3 December 2026): a brief, the
     skill pack, Claude composing from the real parts, and a checker that flags what should not ship. */
  freightAi: {
    viewBox: '0 0 584 270',
    label: 'How AI builds with the system: a person writes the brief the way a product owner would; the Claude Code skill pack makes Claude compose from the real components and tokens, in the house voice and with every state; a checker script flags what should not ship (colours outside the palette, more than one orange action in a view, icon buttons without labels, fields with only a placeholder). The two example pages were built this way with no hand edits.',
    flow: ['M76 72H508V228', 'M464 106C464 146 392 146 392 112'],
    tall: { rows: [{ m: 'a person', l: 'Brief' }, { m: 'skill pack', l: 'Skill' }, { m: 'components', l: 'Compose' }, { m: '4 rules', l: 'Checker' }, { k: 'fill', m: 'pages', l: 'Ship' }], loops: [{ from: 3, to: 2, label: 'flagged' }], end: ['example pages: no hand edits'] },
    svg: `
    <path class="pa-stroke" d="M138 72H158M154 68l4 4-4 4"/>
    <path class="pa-stroke" d="M282 72H302M298 68l4 4-4 4"/>
    <path class="pa-stroke" d="M426 72H446M442 68l4 4-4 4"/>
    <path class="pa-stroke" d="M508 110V190M504 186l4 4 4-4"/>
    <path class="pa-accent pa-loop" d="M464 106C464 146 392 146 392 112"/><path class="pa-accent" d="M386 118l6-6 6 6"/>
    <text class="pa-mono" x="428" y="162" text-anchor="middle">flagged</text>
    <text class="pa-mono" x="436" y="233" text-anchor="end">example pages: no hand edits</text>
    ${DOTS}
    <rect class="pa-card" x="20" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="34" y="64">a person</text><text class="pa-label" x="34" y="88">Brief</text>
    <rect class="pa-card" x="164" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="178" y="64">skill pack</text><text class="pa-label" x="178" y="88">Skill</text>
    <rect class="pa-card" x="308" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="322" y="64">components</text><text class="pa-label" x="322" y="88">Compose</text>
    <rect class="pa-card" x="452" y="40" width="112" height="64" rx="12"/><text class="pa-mono" x="466" y="64">4 rules</text><text class="pa-label" x="466" y="88">Checker</text>
    <rect class="pa-fill" x="452" y="196" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="466" y="220">pages</text><text class="pa-label pa-num" x="466" y="244">Ship</text>`,
  },
  /* The WoT AI Design System's playground (project wot-ai-design-system, 3 December 2026): one manifest is both the model's
     instruction and the renderer's list, so anything invented is shown as a label, not drawn. */
  manifestGuard: {
    viewBox: '0 0 584 296',
    label: 'How AI builds with the system: a plain request goes to the model, and the interface comes back made only from the system’s components. One manifest file feeds both sides: it is the instruction given to the model and the list of what the renderer will accept. Anything the model invents outside that list shows as a visible “unknown tag” label instead of being drawn; event handlers are removed and links are limited to safe addresses.',
    flow: ['M76 88H508', 'M268 244C268 176 220 176 220 120', 'M316 244C316 176 364 176 364 120'],
    tall: { w: 344, chainW: 160, rows: [{ m: 'plain words', l: 'Request' }, { m: 'generates', l: 'Model' }, { m: 'checks', l: 'Renderer', note: ['outside the list:', 'an “unknown tag” label'] }, { k: 'fill', m: 'system only', l: 'Interface' }], feed: { card: { m: 'one file', l: 'Manifest' }, to: [1, 2], labels: ['its instruction', 'what it accepts'] } },
    svg: `
    <text class="pa-mono" x="308" y="22">outside the list:</text><text class="pa-mono" x="308" y="40">an “unknown tag” label</text>
    <path class="pa-stroke" d="M138 88H158M154 84l4 4-4 4"/>
    <path class="pa-stroke" d="M282 88H302M298 84l4 4-4 4"/>
    <path class="pa-stroke" d="M426 88H446M442 84l4 4-4 4"/>
    <path class="pa-stroke" d="M268 210C268 176 220 176 220 128M216 132l4-4 4 4"/>
    <path class="pa-stroke" d="M316 210C316 176 364 176 364 128M360 132l4-4 4 4"/>
    <text class="pa-mono" x="208" y="192" text-anchor="end">its instruction</text>
    <text class="pa-mono" x="376" y="192">what it accepts</text>
    ${DOTS}
    <rect class="pa-card" x="20" y="56" width="112" height="64" rx="12"/><text class="pa-mono" x="34" y="80">plain words</text><text class="pa-label" x="34" y="104">Request</text>
    <rect class="pa-card" x="164" y="56" width="112" height="64" rx="12"/><text class="pa-mono" x="178" y="80">generates</text><text class="pa-label" x="178" y="104">Model</text>
    <rect class="pa-card" x="308" y="56" width="112" height="64" rx="12"/><text class="pa-mono" x="322" y="80">checks</text><text class="pa-label" x="322" y="104">Renderer</text>
    <rect class="pa-fill" x="452" y="56" width="112" height="64" rx="12"/><text class="pa-mono pa-num" x="466" y="80">system only</text><text class="pa-label pa-num" x="466" y="104">Interface</text>
    <rect class="pa-card" x="236" y="212" width="112" height="64" rx="12"/><text class="pa-mono" x="250" y="236">one file</text><text class="pa-label" x="250" y="260">Manifest</text>`,
  },
  /* The quality gate behind the portfolio (blog post portfolio-quality-gate, 3 December 2026): the five things done, in
     order. */
  qualityGate: {
    viewBox: '0 0 660 120',
    label: 'The method in five steps: write the rules once in CLAUDE.md, where the model reads them every session; a gate checks every page against them in six steps; a decision log gives every deviation a reason and an approver; independent reviewers rate the work against a bar of 8; the method becomes a skill other people can use. A check is never weakened to make it pass.',
    flow: ['M66 72H594'],
    tall: { note: ['a check is never weakened', 'to make it pass'], rows: [{ m: 'CLAUDE.md', l: 'Rules' }, { m: '6 steps', l: 'Gate' }, { m: 'decisions', l: 'Log' }, { m: 'bar of 8', l: 'Review' }, { k: 'fill', m: 'shared', l: 'Skill' }] },
    svg: `
    <text class="pa-mono" x="16" y="22">a check is never weakened to make it pass</text>
    <path class="pa-stroke" d="M122 72H142M138 68l4 4-4 4"/>
    <path class="pa-stroke" d="M254 72H274M270 68l4 4-4 4"/>
    <path class="pa-stroke" d="M386 72H406M402 68l4 4-4 4"/>
    <path class="pa-stroke" d="M518 72H538M534 68l4 4-4 4"/>
    ${DOTS}
    <rect class="pa-card" x="16" y="40" width="100" height="64" rx="12"/><text class="pa-mono" x="30" y="64">CLAUDE.md</text><text class="pa-label" x="30" y="88">Rules</text>
    <rect class="pa-card" x="148" y="40" width="100" height="64" rx="12"/><text class="pa-mono" x="162" y="64">6 steps</text><text class="pa-label" x="162" y="88">Gate</text>
    <rect class="pa-card" x="280" y="40" width="100" height="64" rx="12"/><text class="pa-mono" x="294" y="64">decisions</text><text class="pa-label" x="294" y="88">Log</text>
    <rect class="pa-card" x="412" y="40" width="100" height="64" rx="12"/><text class="pa-mono" x="426" y="64">bar of 8</text><text class="pa-label" x="426" y="88">Review</text>
    <rect class="pa-fill" x="544" y="40" width="100" height="64" rx="12"/><text class="pa-mono pa-num" x="558" y="64">shared</text><text class="pa-label pa-num" x="558" y="88">Skill</text>`,
  },
  /* An AI-readable design system (blog post ai-readable-design-system, 3 December 2026): four pieces that build on each
     other, the sync routine bringing the specs back up to date. */
  aiReady: {
    viewBox: '0 0 480 300',
    label: 'Four pieces that build on each other: spec files next to the code, which the agent reads before it touches the interface; a closed token layer, so it chooses from decisions already made; automated audits that fail the build in CI before a violation merges; and a sync routine that keeps the specs current, back to the first piece.',
    flow: ['M100 72H380V228H100V72'],
    tall: { note: ['each builds on the last'], rows: [{ m: 'next to code', l: 'Specs' }, { m: 'closed layer', l: 'Tokens' }, { m: 'in CI', l: 'Audit' }, { m: 'routine', l: 'Sync' }], loops: [{ from: 3, to: 0, solid: true }] },
    svg: `
    <path class="pa-stroke" d="M162 72h150M308 68l4 4-4 4"/>
    <path class="pa-stroke" d="M380 106v84M376 186l4 4 4-4"/>
    <path class="pa-stroke" d="M318 228h-150M172 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M100 194v-84M96 114l4-4 4 4"/>
    <text class="pa-mono" x="40" y="22">each builds on the last</text>
    ${DOTS}
    <rect class="pa-card" x="40" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="54" y="64">next to code</text><text class="pa-label" x="54" y="88">Specs</text>
    <rect class="pa-card" x="320" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="334" y="64">closed layer</text><text class="pa-label" x="334" y="88">Tokens</text>
    <rect class="pa-card" x="320" y="196" width="120" height="64" rx="12"/><text class="pa-mono" x="334" y="220">in CI</text><text class="pa-label" x="334" y="244">Audit</text>
    <rect class="pa-card" x="40" y="196" width="120" height="64" rx="12"/><text class="pa-mono" x="54" y="220">routine</text><text class="pa-label" x="54" y="244">Sync</text>`,
  },
  /* How the portfolio was built (blog post portfolio-with-claude-design-and-claude-code, 3 December 2026): four stages,
     each in the tool suited to it, and the fix loop inside Claude Code. */
  portfolioBuild: {
    viewBox: '0 0 636 212',
    label: 'Four stages, each in the tool best suited to it: explore the ideas and set up the design system in Claude Design; copy the project to a local drive; fix it in Claude Code one issue per prompt, each prompt naming the problem, the UX law, the constraint and the check; ship it through GitHub, GitHub Pages and Vercel.',
    flow: ['M83 72H553', 'M366 106C366 158 422 158 422 112'],
    tall: { chainW: 140, rows: [{ m: 'Claude Design', l: 'Explore' }, { m: 'local drive', l: 'Copy' }, { m: 'Claude Code', l: 'Fix' }, { k: 'fill', m: 'Pages, Vercel', l: 'Ship' }], loops: [{ from: 2, to: 2, label: ['problem, law, fix, check', 'one issue per prompt'] }] },
    svg: `
    <path class="pa-stroke" d="M156 72H176M172 68l4 4-4 4"/>
    <path class="pa-stroke" d="M308 72H328M324 68l4 4-4 4"/>
    <path class="pa-stroke" d="M460 72H480M476 68l4 4-4 4"/>
    <path class="pa-accent pa-loop" d="M366 106C366 158 422 158 422 112"/><path class="pa-accent" d="M416 118l6-6 6 6"/>
    <text class="pa-mono" x="394" y="174" text-anchor="middle">problem, law, fix, check</text>
    <text class="pa-mono" x="394" y="192" text-anchor="middle">one issue per prompt</text>
    ${DOTS}
    <rect class="pa-card" x="16" y="40" width="134" height="64" rx="12"/><text class="pa-mono" x="30" y="64">Claude Design</text><text class="pa-label" x="30" y="88">Explore</text>
    <rect class="pa-card" x="182" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="196" y="64">local drive</text><text class="pa-label" x="196" y="88">Copy</text>
    <rect class="pa-card" x="334" y="40" width="120" height="64" rx="12"/><text class="pa-mono" x="348" y="64">Claude Code</text><text class="pa-label" x="348" y="88">Fix</text>
    <rect class="pa-fill" x="486" y="40" width="134" height="64" rx="12"/><text class="pa-mono pa-num" x="500" y="64">Pages, Vercel</text><text class="pa-label pa-num" x="500" y="88">Ship</text>`,
  },
  /* Onboarding designed against measured drop-offs (case study onboarding-against-drop-offs, 19 December 2026, L-137): the concept answered with evidence, the events specified before the screens, the figures re-derived on their right bases, and the scope re-aimed, which is where the case study ends. */
  onboardingEvidence: {
    viewBox: '0 0 656 300',
    label: 'Onboarding against measured drop-offs, in seven steps: the concept of six blocks, the drop-offs measured in production, a build-or-leave-out list, the event specification before any screen, a check that the groups add up, the figures re-derived on the right bases, and the scope re-aimed. A wrong base sends the work back to the build list.',
    flow: ['M88 72H568V228H248', 'M408 192V112'],
    tall: { rows: [{ m: 'six blocks', l: 'Concept' }, { m: 'measured', l: 'Drop-offs' }, { m: 'decided', l: 'Build list' }, { m: 'before UI', l: 'Event spec' }, { m: 'add up?', l: 'Bases' }, { m: 're-derived', l: 'Figures' }, { k: 'fill', m: 're-aimed', l: 'Scope' }], loops: [{ from: 5, to: 2, label: 'wrong base' }] },
    svg: `
    <path class="pa-stroke" d="M158 72H178M174 68l4 4-4 4"/>
    <path class="pa-stroke" d="M318 72H338M334 68l4 4-4 4"/>
    <path class="pa-stroke" d="M478 72H498M494 68l4 4-4 4"/>
    <path class="pa-stroke" d="M568 110V190M564 186l4 4 4-4"/>
    <path class="pa-stroke" d="M498 228H478M482 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M338 228H318M322 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M408 192V112"/><path class="pa-accent" d="M403 117l5-5 5 5"/>
    <text class="pa-mono" x="420" y="154">wrong base</text>
    ${DOTS}
    <rect class="pa-card" x="24" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="38" y="64">six blocks</text><text class="pa-label" x="38" y="88">Concept</text>
    <rect class="pa-card" x="184" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="198" y="64">measured</text><text class="pa-label" x="198" y="88">Drop-offs</text>
    <rect class="pa-card" x="344" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="358" y="64">decided</text><text class="pa-label" x="358" y="88">Build list</text>
    <rect class="pa-card" x="504" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="518" y="64">before UI</text><text class="pa-label" x="518" y="88">Event spec</text>
    <rect class="pa-card" x="504" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="518" y="220">add up?</text><text class="pa-label" x="518" y="244">Bases</text>
    <rect class="pa-card" x="344" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="358" y="220">re-derived</text><text class="pa-label" x="358" y="244">Figures</text>
    <rect class="pa-fill" x="184" y="196" width="128" height="64" rx="12"/><text class="pa-mono pa-num" x="198" y="220">re-aimed</text><text class="pa-label pa-num" x="198" y="244">Scope</text>`,
  },
  /* The AI podcast system (case study ai-podcast-system, 19 December 2026, L-137): sources in, an approval, the episode generated and checked, then hosted, published and posted, ending where a listener leaves their details. */
  podcastSystem: {
    viewBox: '0 0 656 300',
    label: 'The AI podcast system in eight steps: sources gathered, approved by the project owner, the episode generated in NotebookLM, the audio checked against its sources, hosted, published to the podcast apps, posted to the show page and social channels, and ending where a listener signs up.',
    flow: ['M88 72H568V228H88'],
    tall: { rows: [{ m: 'curated', l: 'Sources' }, { m: 'owner', l: 'Approve' }, { m: 'NotebookLM', l: 'Generate' }, { m: 'the audio', l: 'Check' }, { m: 'Buzzsprout', l: 'Host' }, { m: 'podcast apps', l: 'Publish' }, { m: 'show page', l: 'Post' }, { k: 'fill', m: 'sign-up', l: 'Lead' }], loops: [] },
    svg: `
    <path class="pa-stroke" d="M158 72H178M174 68l4 4-4 4"/>
    <path class="pa-stroke" d="M318 72H338M334 68l4 4-4 4"/>
    <path class="pa-stroke" d="M478 72H498M494 68l4 4-4 4"/>
    <path class="pa-stroke" d="M568 110V190M564 186l4 4 4-4"/>
    <path class="pa-stroke" d="M498 228H478M482 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M338 228H318M322 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M178 228H158M162 224l-4 4 4 4"/>
    ${DOTS}
    <rect class="pa-card" x="24" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="38" y="64">curated</text><text class="pa-label" x="38" y="88">Sources</text>
    <rect class="pa-card" x="184" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="198" y="64">owner</text><text class="pa-label" x="198" y="88">Approve</text>
    <rect class="pa-card" x="344" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="358" y="64">NotebookLM</text><text class="pa-label" x="358" y="88">Generate</text>
    <rect class="pa-card" x="504" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="518" y="64">the audio</text><text class="pa-label" x="518" y="88">Check</text>
    <rect class="pa-card" x="504" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="518" y="220">Buzzsprout</text><text class="pa-label" x="518" y="244">Host</text>
    <rect class="pa-card" x="344" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="358" y="220">podcast apps</text><text class="pa-label" x="358" y="244">Publish</text>
    <rect class="pa-card" x="184" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="198" y="220">show page</text><text class="pa-label" x="198" y="244">Post</text>
    <rect class="pa-fill" x="24" y="196" width="128" height="64" rx="12"/><text class="pa-mono pa-num" x="38" y="220">sign-up</text><text class="pa-label pa-num" x="38" y="244">Lead</text>`,
  },
  /* One design system and a gate before each build (case study design-e-student-platform, 19 December 2026, L-137): the system, the approved target, a mockup and spec per screen, written approval, the build compared with the design, and the platform live on it. */
  designGate: {
    viewBox: '0 0 624 348',
    label: 'A design gate before each build, in seven steps: the design system, the platform target approved on it, a mockup and build spec for each screen, written approval, the build, a comparison with the approved design, and the platform live on the system. A screen not approved goes back to its mockup; a defect found in the comparison goes back to the build.',
    flow: ['M84 96H540V252H236', 'M540 60C540 32 388 32 388 56', 'M388 288C388 314 540 314 540 292'],
    tall: { rows: [{ m: 'tokens', l: 'System' }, { m: 'approved', l: 'Target' }, { m: 'one screen', l: 'Mockup' }, { m: 'in writing', l: 'Gate' }, { m: 'developers', l: 'Build' }, { m: 'with design', l: 'Compare' }, { k: 'fill', m: 'launched', l: 'Live' }], loops: [{ from: 3, to: 2, label: 'not approved' }, { from: 5, to: 4, label: 'a defect' }] },
    svg: `
    <path class="pa-stroke" d="M150 96H170M166 92l4 4-4 4"/>
    <path class="pa-stroke" d="M302 96H322M318 92l4 4-4 4"/>
    <path class="pa-stroke" d="M454 96H474M470 92l4 4-4 4"/>
    <path class="pa-stroke" d="M540 134V214M536 210l4 4 4-4"/>
    <path class="pa-stroke" d="M474 252H454M458 248l-4 4 4 4"/>
    <path class="pa-stroke" d="M322 252H302M306 248l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M540 60C540 32 388 32 388 56"/><path class="pa-accent" d="M383 51l5 5 5-5"/>
    <text class="pa-mono" x="464" y="24" text-anchor="middle">not approved</text>
    <path class="pa-accent pa-loop" d="M388 288C388 314 540 314 540 292"/><path class="pa-accent" d="M535 297l5-5 5 5"/>
    <text class="pa-mono" x="464" y="336" text-anchor="middle">a defect</text>
    ${DOTS}
    <rect class="pa-card" x="24" y="64" width="120" height="64" rx="12"/><text class="pa-mono" x="38" y="88">tokens</text><text class="pa-label" x="38" y="112">System</text>
    <rect class="pa-card" x="176" y="64" width="120" height="64" rx="12"/><text class="pa-mono" x="190" y="88">approved</text><text class="pa-label" x="190" y="112">Target</text>
    <rect class="pa-card" x="328" y="64" width="120" height="64" rx="12"/><text class="pa-mono" x="342" y="88">one screen</text><text class="pa-label" x="342" y="112">Mockup</text>
    <rect class="pa-card" x="480" y="64" width="120" height="64" rx="12"/><text class="pa-mono" x="494" y="88">in writing</text><text class="pa-label" x="494" y="112">Gate</text>
    <rect class="pa-card" x="480" y="220" width="120" height="64" rx="12"/><text class="pa-mono" x="494" y="244">developers</text><text class="pa-label" x="494" y="268">Build</text>
    <rect class="pa-card" x="328" y="220" width="120" height="64" rx="12"/><text class="pa-mono" x="342" y="244">with design</text><text class="pa-label" x="342" y="268">Compare</text>
    <rect class="pa-fill" x="176" y="220" width="120" height="64" rx="12"/><text class="pa-mono pa-num" x="190" y="244">launched</text><text class="pa-label pa-num" x="190" y="268">Live</text>`,
  },
  /* A design review turned into tested sprints (case study colaberry-in-design-pass, 19 December 2026, L-137): the audit, a ranked list, the identity proposal, sprints written tests first and rated by a reviewer who did not do the work, merged by the developer into the staff preview; the merge into main is still to come. */
  reviewSprints: {
    viewBox: '0 0 656 300',
    label: 'A design review in eight steps: an audit at ten screen sizes, a ranked list of findings, the identity proposal, a sprint written tests first and run through the developer’s full gate, an independent rating, the developer’s review, the merge into the staff preview and the merge into main. A rating under the bar sends the work back to the sprint.',
    flow: ['M88 72H568V228H88', 'M532 192V112'],
    tall: { rows: [{ m: 'ten sizes', l: 'Audit' }, { m: 'ranked', l: 'Priorities' }, { m: 'proposed', l: 'Identity' }, { m: 'tests first', l: 'Sprint' }, { m: 'independent', l: 'Rating' }, { m: 'developer', l: 'Review' }, { m: 'merged', l: 'Preview' }, { k: 'fill', m: '19 Dec', l: 'Main' }], loops: [{ from: 4, to: 3, label: 'under the bar' }] },
    svg: `
    <path class="pa-stroke" d="M158 72H178M174 68l4 4-4 4"/>
    <path class="pa-stroke" d="M318 72H338M334 68l4 4-4 4"/>
    <path class="pa-stroke" d="M478 72H498M494 68l4 4-4 4"/>
    <path class="pa-stroke" d="M568 110V190M564 186l4 4 4-4"/>
    <path class="pa-stroke" d="M498 228H478M482 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M338 228H318M322 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M178 228H158M162 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M532 192V112"/><path class="pa-accent" d="M527 117l5-5 5 5"/>
    <text class="pa-mono" x="520" y="154" text-anchor="end">under the bar</text>
    ${DOTS}
    <rect class="pa-card" x="24" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="38" y="64">ten sizes</text><text class="pa-label" x="38" y="88">Audit</text>
    <rect class="pa-card" x="184" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="198" y="64">ranked</text><text class="pa-label" x="198" y="88">Priorities</text>
    <rect class="pa-card" x="344" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="358" y="64">proposed</text><text class="pa-label" x="358" y="88">Identity</text>
    <rect class="pa-card" x="504" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="518" y="64">tests first</text><text class="pa-label" x="518" y="88">Sprint</text>
    <rect class="pa-card" x="504" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="518" y="220">independent</text><text class="pa-label" x="518" y="244">Rating</text>
    <rect class="pa-card" x="344" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="358" y="220">developer</text><text class="pa-label" x="358" y="244">Review</text>
    <rect class="pa-card" x="184" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="198" y="220">merged</text><text class="pa-label" x="198" y="244">Preview</text>
    <rect class="pa-fill" x="24" y="196" width="128" height="64" rx="12"/><text class="pa-mono pa-num" x="38" y="220">19 Dec</text><text class="pa-label pa-num" x="38" y="244">Main</text>`,
  },
  hallmarkRedesign: {
    viewBox: '0 0 656 300',
    label: 'A Hallmark redesign in eight steps: an audit of ten routes, a plan the owner approved, the design system’s floor first, then the pages, a sweep in a real browser, the developer’s checks on the photographs, the merge into main on 19 December 2026 and the release to production on 20 December 2026. A Floor finding left after the sweep sends the work back to the pages.',
    flow: ['M88 72H568V228H88', 'M532 192V112'],
    tall: { rows: [{ m: 'ten routes', l: 'Audit' }, { m: 'owner’s go', l: 'Plan' }, { m: 'system first', l: 'Floor' }, { m: 'home first', l: 'Pages' }, { m: 'in a browser', l: 'Sweep' }, { m: 'full size', l: 'Photos' }, { m: '19 Dec', l: 'Main' }, { k: 'fill', m: '20 Dec', l: 'Release' }], loops: [{ from: 4, to: 3, label: 'finding left' }] },
    svg: `
    <path class="pa-stroke" d="M158 72H178M174 68l4 4-4 4"/>
    <path class="pa-stroke" d="M318 72H338M334 68l4 4-4 4"/>
    <path class="pa-stroke" d="M478 72H498M494 68l4 4-4 4"/>
    <path class="pa-stroke" d="M568 110V190M564 186l4 4 4-4"/>
    <path class="pa-stroke" d="M498 228H478M482 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M338 228H318M322 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M178 228H158M162 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M532 192V112"/><path class="pa-accent" d="M527 117l5-5 5 5"/>
    <text class="pa-mono" x="520" y="154" text-anchor="end">finding left</text>
    ${DOTS}
    <rect class="pa-card" x="24" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="38" y="64">ten routes</text><text class="pa-label" x="38" y="88">Audit</text>
    <rect class="pa-card" x="184" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="198" y="64">owner’s go</text><text class="pa-label" x="198" y="88">Plan</text>
    <rect class="pa-card" x="344" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="358" y="64">system first</text><text class="pa-label" x="358" y="88">Floor</text>
    <rect class="pa-card" x="504" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="518" y="64">home first</text><text class="pa-label" x="518" y="88">Pages</text>
    <rect class="pa-card" x="504" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="518" y="220">in a browser</text><text class="pa-label" x="518" y="244">Sweep</text>
    <rect class="pa-card" x="344" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="358" y="220">full size</text><text class="pa-label" x="358" y="244">Photos</text>
    <rect class="pa-card" x="184" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="198" y="220">19 Dec</text><text class="pa-label" x="198" y="244">Main</text>
    <rect class="pa-fill" x="24" y="196" width="128" height="64" rx="12"/><text class="pa-mono pa-num" x="38" y="220">20 Dec</text><text class="pa-label pa-num" x="38" y="244">Release</text>`,
  },
  /* A book cover from idea to print (case study book-cover-to-print, 23 December 2026): a colleague's concept redrawn, the
     front and the back, the full wrap on Amazon KDP's template, a printed proof that sent the art back, the final files. */
  bookCover: {
    viewBox: '0 0 656 316',
    label: 'From the cover concept the CEO chose to a book in print: an AI edit of the concept, the front cover with its palette and QR code, the back cover with its new art, the full wrap with a spine on Amazon KDP’s template, a printed proof, the final 6 by 9 inch files for 280 pages, and the book published on Amazon. The proof printed too faint, which sent the wrap back to be darkened.',
    flow: ['M88 72H568V228H88', 'M408 264C408 292 568 292 568 268'],
    tall: { rows: [{ m: 'concept', l: 'Idea' }, { m: 'AI edit', l: 'Redraw' }, { m: 'palette, QR', l: 'Front' }, { m: 'new art', l: 'Back' }, { m: 'spine, KDP', l: 'Wrap' }, { m: 'printed', l: 'Proof' }, { m: '6 × 9 in', l: 'Final' }, { k: 'fill', m: 'Amazon', l: 'Published' }], loops: [{ from: 5, to: 4, label: 'printed faint' }] },
    svg: `
    <path class="pa-stroke" d="M158 72H178M174 68l4 4-4 4"/>
    <path class="pa-stroke" d="M318 72H338M334 68l4 4-4 4"/>
    <path class="pa-stroke" d="M478 72H498M494 68l4 4-4 4"/>
    <path class="pa-stroke" d="M568 110V190M564 186l4 4 4-4"/>
    <path class="pa-stroke" d="M498 228H478M482 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M338 228H318M322 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M178 228H158M162 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M408 264C408 292 568 292 568 268"/><path class="pa-accent" d="M563 273l5-5 5 5"/>
    <text class="pa-mono" x="488" y="308" text-anchor="middle">printed faint</text>
    ${DOTS}
    <rect class="pa-card" x="24" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="38" y="64">concept</text><text class="pa-label" x="38" y="88">Idea</text>
    <rect class="pa-card" x="184" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="198" y="64">AI edit</text><text class="pa-label" x="198" y="88">Redraw</text>
    <rect class="pa-card" x="344" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="358" y="64">palette, QR</text><text class="pa-label" x="358" y="88">Front</text>
    <rect class="pa-card" x="504" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="518" y="64">new art</text><text class="pa-label" x="518" y="88">Back</text>
    <rect class="pa-card" x="504" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="518" y="220">spine, KDP</text><text class="pa-label" x="518" y="244">Wrap</text>
    <rect class="pa-card" x="344" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="358" y="220">printed</text><text class="pa-label" x="358" y="244">Proof</text>
    <rect class="pa-card" x="184" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="198" y="220">6 × 9 in</text><text class="pa-label" x="198" y="244">Final</text>
    <rect class="pa-fill" x="24" y="196" width="128" height="64" rx="12"/><text class="pa-mono pa-num" x="38" y="220">Amazon</text><text class="pa-label pa-num" x="38" y="244">Published</text>`,
  },
  /* A product demo film built in code (case study freight-demo-film, 23 December 2026): the approved middle kept, the console
     recorded frame by frame, new scenes, sound and two narrators, a render, review rounds that sent it back, version 18. */
  demoFilm: {
    viewBox: '0 0 656 316',
    label: 'How the demo film was made: the approved 45-second middle kept frame for frame, the product console recorded frame by frame from its mockups, new scenes built in HTML and CSS, music and interface sounds, two narrators, a render at 1080p and 30 frames a second, and review rounds, until stakeholders approved version 18. Each round’s notes sent the film back to be rendered again.',
    flow: ['M88 72H568V228H88', 'M248 264C248 292 408 292 408 268'],
    tall: { rows: [{ m: '45 s kept', l: 'Middle' }, { m: 'mockup ZIP', l: 'Capture' }, { m: 'HTML, CSS', l: 'Scenes' }, { m: 'music, SFX', l: 'Sound' }, { m: '2 narrators', l: 'Voice' }, { m: '1080p30', l: 'Render' }, { m: '12 rounds', l: 'Review' }, { k: 'fill', m: 'v18', l: 'Approved' }], loops: [{ from: 6, to: 5, label: 'notes' }] },
    svg: `
    <path class="pa-stroke" d="M158 72H178M174 68l4 4-4 4"/>
    <path class="pa-stroke" d="M318 72H338M334 68l4 4-4 4"/>
    <path class="pa-stroke" d="M478 72H498M494 68l4 4-4 4"/>
    <path class="pa-stroke" d="M568 110V190M564 186l4 4 4-4"/>
    <path class="pa-stroke" d="M498 228H478M482 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M338 228H318M322 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M178 228H158M162 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M248 264C248 292 408 292 408 268"/><path class="pa-accent" d="M403 273l5-5 5 5"/>
    <text class="pa-mono" x="328" y="308" text-anchor="middle">notes</text>
    ${DOTS}
    <rect class="pa-card" x="24" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="38" y="64">45 s kept</text><text class="pa-label" x="38" y="88">Middle</text>
    <rect class="pa-card" x="184" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="198" y="64">mockup ZIP</text><text class="pa-label" x="198" y="88">Capture</text>
    <rect class="pa-card" x="344" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="358" y="64">HTML, CSS</text><text class="pa-label" x="358" y="88">Scenes</text>
    <rect class="pa-card" x="504" y="40" width="128" height="64" rx="12"/><text class="pa-mono" x="518" y="64">music, SFX</text><text class="pa-label" x="518" y="88">Sound</text>
    <rect class="pa-card" x="504" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="518" y="220">2 narrators</text><text class="pa-label" x="518" y="244">Voice</text>
    <rect class="pa-card" x="344" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="358" y="220">1080p30</text><text class="pa-label" x="358" y="244">Render</text>
    <rect class="pa-card" x="184" y="196" width="128" height="64" rx="12"/><text class="pa-mono" x="198" y="220">12 rounds</text><text class="pa-label" x="198" y="244">Review</text>
    <rect class="pa-fill" x="24" y="196" width="128" height="64" rx="12"/><text class="pa-mono pa-num" x="38" y="220">v18</text><text class="pa-label pa-num" x="38" y="244">Approved</text>`,
  },
  /* The seven deliverables of /design-process (L-146): the six documents written around the design system, each with the
     document it replaces in mono, and the system, the one they are all written against, lit in the middle where their
     lines end. Not offered to the editors: it belongs to that page. */
  deliverablesHub: {
    viewBox: '0 0 688 296',
    label: 'Seven deliverables, each written for two readers, the team and the AI. Around the design system, which was a UI kit: the intent map, which was a journey map; the context doc, which was a research deck; the behaviour spec, which was a copy doc; the working prototype, which was wireframes; the AI evals, which are new; and the decision log, which was meeting notes. Every one of the six is written against the design system, and what it settles goes back into the system.',
    flow: ['M108 72H200C228 72 228 160 256 160H344', 'M108 160H344', 'M108 248H200C228 248 228 160 256 160H344', 'M580 72H488C460 72 460 160 432 160H344', 'M580 160H344', 'M580 248H488C460 248 460 160 432 160H344'],
    tall: { note: ['two readers each:', 'the team and the AI'], rows: [{ group: [{ m: 'was journey map', l: 'Intent map' }, { m: 'was research deck', l: 'Context doc' }, { m: 'was copy doc', l: 'Behaviour spec' }, { m: 'was wireframes', l: 'Working prototype' }, { m: 'new', l: 'AI evals' }, { m: 'was meeting notes', l: 'Decision log' }] }, { k: 'fill', m: 'was UI kit', l: 'Design system' }] },
    svg: `
    <text class="pa-mono" x="16" y="22">two readers each: the team and the AI</text>
    <path class="pa-stroke" d="M206 72C228 72 228 160 250 160"/>
    <path class="pa-stroke" d="M206 160H250M246 156l4 4-4 4"/>
    <path class="pa-stroke" d="M206 248C228 248 228 160 250 160"/>
    <path class="pa-stroke" d="M482 72C460 72 460 160 438 160"/>
    <path class="pa-stroke" d="M482 160H438M442 156l-4 4 4 4"/>
    <path class="pa-stroke" d="M482 248C460 248 460 160 438 160"/>
    ${DOTS}
    <rect class="pa-card" x="16" y="40" width="184" height="64" rx="12"/><text class="pa-mono" x="30" y="64">was journey map</text><text class="pa-label" x="30" y="88">Intent map</text>
    <rect class="pa-card" x="16" y="128" width="184" height="64" rx="12"/><text class="pa-mono" x="30" y="152">was research deck</text><text class="pa-label" x="30" y="176">Context doc</text>
    <rect class="pa-card" x="16" y="216" width="184" height="64" rx="12"/><text class="pa-mono" x="30" y="240">was copy doc</text><text class="pa-label" x="30" y="264">Behaviour spec</text>
    <rect class="pa-fill" x="256" y="128" width="176" height="64" rx="12"/><text class="pa-mono pa-num" x="270" y="152">was UI kit</text><text class="pa-label pa-num" x="270" y="176">Design system</text>
    <rect class="pa-card" x="488" y="40" width="184" height="64" rx="12"/><text class="pa-mono" x="502" y="64">was wireframes</text><text class="pa-label" x="502" y="88">Working prototype</text>
    <rect class="pa-card" x="488" y="128" width="184" height="64" rx="12"/><text class="pa-mono" x="502" y="152">new</text><text class="pa-label" x="502" y="176">AI evals</text>
    <rect class="pa-card" x="488" y="216" width="184" height="64" rx="12"/><text class="pa-mono" x="502" y="240">was meeting notes</text><text class="pa-label" x="502" y="264">Decision log</text>`,
  },
  /* The process of /design-process (L-146): the six design-thinking phases of lib/process.ts in two rows that read left to
     right and back, each with what it hands over in mono, the test's return to the prototype and the lessons' return to
     the context doc dashed, and Implement, the phase that sends work live, lit. */
  aiEraProcess: {
    viewBox: '0 0 632 324',
    label: 'My design process in six phases, each with what it hands over: Empathise, the intent map; Define, the context doc; Ideate, the behaviour spec; Prototype, the design system and a working prototype; Test, the AI evals; Implement, the decision log. A person approves every phase. Below the bar, Test sends the work back to Prototype, and the lessons of each project go back into the context doc at Define.',
    flow: ['M108 72H524V228H108', 'M316 266C316 300 524 300 524 270', 'M108 190C108 150 316 150 316 114'],
    tall: { note: ['a person approves every phase'], rows: [{ m: 'intent map', l: 'Empathise' }, { m: 'context doc', l: 'Define' }, { m: 'behaviour spec', l: 'Ideate' }, { m: 'system, prototype', l: 'Prototype' }, { m: 'AI evals', l: 'Test' }, { k: 'fill', m: 'decision log', l: 'Implement' }], loops: [{ from: 5, to: 1, label: 'lessons' }, { from: 4, to: 3, label: 'below the bar' }] },
    svg: `
    <text class="pa-mono" x="24" y="22">a person approves every phase</text>
    <path class="pa-stroke" d="M198 72H226M222 68l4 4-4 4"/>
    <path class="pa-stroke" d="M406 72H434M430 68l4 4-4 4"/>
    <path class="pa-stroke" d="M524 110V190M520 186l4 4 4-4"/>
    <path class="pa-stroke" d="M434 228H406M410 224l-4 4 4 4"/>
    <path class="pa-stroke" d="M226 228H198M202 224l-4 4 4 4"/>
    <path class="pa-accent pa-loop" d="M316 266C316 300 524 300 524 270"/><path class="pa-accent" d="M518 272l6-6 6 6"/>
    <text class="pa-mono" x="420" y="312" text-anchor="middle">below the bar</text>
    <path class="pa-accent pa-loop" d="M108 190C108 150 316 150 316 114"/><path class="pa-accent" d="M310 116l6-6 6 6"/>
    <text class="pa-mono" x="124" y="140">lessons</text>
    ${DOTS}
    <rect class="pa-card" x="24" y="40" width="168" height="64" rx="12"/><text class="pa-mono" x="38" y="64">intent map</text><text class="pa-label" x="38" y="88">Empathise</text>
    <rect class="pa-card" x="232" y="40" width="168" height="64" rx="12"/><text class="pa-mono" x="246" y="64">context doc</text><text class="pa-label" x="246" y="88">Define</text>
    <rect class="pa-card" x="440" y="40" width="168" height="64" rx="12"/><text class="pa-mono" x="454" y="64">behaviour spec</text><text class="pa-label" x="454" y="88">Ideate</text>
    <rect class="pa-card" x="440" y="196" width="168" height="64" rx="12"/><text class="pa-mono" x="454" y="220">system, prototype</text><text class="pa-label" x="454" y="244">Prototype</text>
    <rect class="pa-card" x="232" y="196" width="168" height="64" rx="12"/><text class="pa-mono" x="246" y="220">AI evals</text><text class="pa-label" x="246" y="244">Test</text>
    <rect class="pa-fill" x="24" y="196" width="168" height="64" rx="12"/><text class="pa-mono pa-num" x="38" y="220">decision log</text><text class="pa-label pa-num" x="38" y="244">Implement</text>`,
  },
} as const;

export type DiagramName = keyof typeof DIAGRAMS;
/* Every name the editors offer must be drawn here (a type error otherwise). */
const offered: Record<(typeof DIAGRAM_OPTIONS)[number][0], unknown> = DIAGRAMS;
void offered;
