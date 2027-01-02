/* /design-process: "My Design Process" (owner request, 25 December 2026, L-146: "understand this new UX design process,
   create a new page named My Design Process in the new AI era 2027 ... use my process for the content ... if you have better
   ideas use them"). He sent a list of 2027 UX deliverables shared on LinkedIn (six documents renamed for AI products) and said
   he tends to agree with it.
   What the page says: his process is still design thinking, in the six phases of lib/process.ts; what each phase hands over
   has changed, from pictures of screens to files a team and an AI agent both work from. Six of the seven deliverables follow
   that list, each said as he does it; the seventh, the decision log, is his own practice (this site keeps one), and so are
   the design system as the hub, the two readers of every deliverable and the two loops.
   Rules these words keep (CLAUDE.md 1): no outcome and no number is claimed that the site does not already show; every
   "in practice" link goes to a page that exists and shows that deliverable in real work; the step each deliverable is made
   in is a step of lib/process.ts, by its number there. */
import type { ProcessPhase } from './process';

export type DeliverableArt = 'intent' | 'context' | 'behaviour' | 'system' | 'prototype' | 'evals' | 'log';
export interface Deliverable {
  id: string;
  name: string;
  /** The document it replaces; left out for one that is new. */
  was?: string;
  /** A short mark beside the name ("New", "My addition"). */
  tag?: string;
  phase: ProcessPhase;
  /** The step of lib/process.ts it is made in, counted from 1. */
  step: number;
  /** What it is, in one line. */
  line: string;
  body: string;
  /** What is in it. */
  inside: string[];
  /** A page that shows it in real work. */
  proof?: { label: string; href: string };
  /** Its drawing (components/design-process/deliverable-art.ts); a deliverable may leave it out. */
  art?: DeliverableArt;
  /** The design system: drawn as the ink card, the one the others are written against. */
  hub?: boolean;
}

export const designProcess = {
  href: '/design-process',
  /* The page in the header's Work card (layout/site-header.astro); its name and its line in the menus are in content/site.ts. */
  feature: { title: 'A design process for people and AI agents', text: 'Six design-thinking phases, the seven deliverables each one hands over, and the loops that send work back.', cta: 'See the process' },
  hero: {
    overline: 'Work · My Design Process',
    overlineShort: 'My Design Process',
    status: '2027',
    title: 'A design process for people and AI agents.',
    accent: 'AI agents',
    lead: 'An AI product has no fixed screens: the same request can bring a different answer each time. I still work through design thinking, but what each phase hands over has changed, from pictures of screens to files a team and an AI agent both work from.',
  },
  deliverables: {
    overline: 'What each phase hands over',
    title: 'Seven deliverables, each with two readers',
    lead: 'Every one is written for the team and for the AI agent that works beside it. Six replace a document I used to hand over, and one is new. The design system sits in the middle, because the other six are written against it.',
    insideLabel: 'What is in it',
    madeLabel: 'Made in',
    wasLabel: 'Was',
    caption: 'The small line on each card is the document it replaces.',
  },
  loop: {
    overline: 'How the work moves',
    title: 'Six phases, two loops, one person who approves',
    lead: 'The phases are design thinking, in order. Two things keep AI-made work honest: a test that can send it back, and a file that remembers what the last round taught.',
    rules: [
      { title: 'A person approves every phase', body: 'Each phase ends at a stop. The work moves on only when a person has seen the evidence and said yes.' },
      { title: 'Below the bar, the work goes back', body: 'Each round of testing is scored out of 10 against written criteria. Under the bar I set, usually 8 or 9, it returns to the prototype.' },
      { title: 'Lessons go back into the context doc', body: 'What a project teaches becomes a rule in the file the next session starts from, so the same mistake is not made twice.' },
    ],
  },
  steps: {
    overline: 'Step by step',
    title: 'The same process as eight steps of real work',
    lead: 'Each step below belongs to one of the six phases and shows what I do in it, the terms of the craft it uses and how the design system enters it.',
  },
  same: {
    overline: 'What has not changed',
    title: 'The classics still hold',
    lead: 'New deliverables do not replace the reasons design exists. These four are the same as they were before AI drew its first screen.',
    items: [
      { title: 'People first', body: 'Personas, jobs-to-be-done and research with real people still open every project. I add a second persona for the AI agent; I do not drop the first.' },
      { title: 'The problem comes first', body: 'One sentence the team agrees on, and a structure tested before any visual design. AI makes screens cheap. It does not make the problem clear.' },
      { title: 'Accessibility is the floor', body: 'WCAG AA in every theme and state, 44 px touch targets, keyboard and screen reader checked. A generated screen meets the same floor as a drawn one.' },
      { title: 'The laws of UX still apply', body: 'Visual hierarchy, Fitts’s law and Nielsen’s heuristics describe people, not tools. I write them into the system as rules, so an AI agent meets them too.' },
    ],
  },
  proof: {
    overline: 'In real work',
    title: 'Where this process is written up',
    lead: 'Three case studies that show the deliverables and the loops on real projects.',
    slugs: ['website-redesign-playbook', 'iterative-prompting-design-method', 'multi-brand-component-system'],
  },
} as const;

export const deliverables: Deliverable[] = [
  {
    id: 'intent-map',
    name: 'Intent map',
    was: 'Journey map',
    phase: 'Empathise',
    step: 1,
    art: 'intent',
    line: 'What people want done, across every screen, app and agent that does it.',
    body: 'A journey map follows one person through fixed screens. An intent map starts from the job: what the person wants done, which parts an AI agent can do for them, and where the work comes back to the person. I mark that handoff first, because it is where trust breaks.',
    inside: ['The job to be done, in the person’s own words', 'Who acts at each step: the person or the agent', 'The handoff back to the person, with the context the agent built'],
    proof: { label: 'Designing for two users', href: '/blog/designing-for-two-users' },
  },
  {
    id: 'context-doc',
    name: 'Context doc',
    was: 'Research deck',
    phase: 'Define',
    step: 2,
    art: 'context',
    line: 'One living file the team and the AI both start from.',
    body: 'A research deck is presented once and filed. A context doc stays open: the brief, the people, the problem in one sentence, the rules and what has been decided so far, in a file the AI reads at the start of every session. When a project teaches me something, the lesson goes back into it.',
    inside: ['The brief, the audiences and the problem in one sentence', 'The rules: accessibility, the design system, the tone', 'Lessons from the last round, added as they are learned'],
    proof: { label: 'The website redesign playbook', href: '/case-studies/website-redesign-playbook' },
  },
  {
    id: 'behaviour-spec',
    name: 'Behaviour spec',
    was: 'Copy doc',
    phase: 'Ideate',
    step: 3,
    art: 'behaviour',
    line: 'How the AI talks, acts and decides, including when it says it does not know.',
    body: 'A copy doc fixes the words on a screen. When the answer is generated there is no fixed screen to write for, so I specify behaviour: the voice, what the AI may do alone, what needs a person’s approval, and what it does with a fact it does not have. In my own work that last rule reads: never invent, mark the gap and ask.',
    inside: ['The voice, with examples of right and wrong', 'What it may do alone, and what needs approval', 'What to do when it does not know: say so, never invent'],
    proof: { label: 'One LinkedIn infographic a day', href: '/blog/how-i-build-one-linkedin-infographic-a-day' },
  },
  {
    id: 'design-system',
    name: 'Design system',
    was: 'UI kit',
    phase: 'Prototype',
    step: 4,
    art: 'system',
    hub: true,
    line: 'Guardrails that keep AI-generated screens on the product.',
    body: 'A UI kit is a file of parts for designers. A design system is tokens, components, every state and the rules between them, published so a designer, an engineer and an AI agent read the same source. AI can draw a screen in seconds. The system is what makes that screen consistent, accessible and ready to build.',
    inside: ['Tokens in light and dark, with contrast measured', 'Components with every state, and a spec file for each', 'Templates for colleagues who do not design'],
    proof: { label: 'The design systems I built', href: '/my-design-systems' },
  },
  {
    id: 'working-prototype',
    name: 'Working prototype',
    was: 'Wireframes',
    phase: 'Prototype',
    step: 7,
    art: 'prototype',
    line: 'Real code people can click and test, not a picture of a screen.',
    body: 'Wireframes still settle the structure, in grey. What stakeholders approve is now a working prototype, built from the system’s components with its loading, empty, error and success states. A person can test it, a keyboard can walk it and an automated check can measure it, which a static screen does not allow.',
    inside: ['Built from system components, not drawn from scratch', 'Every state: loading, empty, error and success', 'Runs in a browser, at every screen size'],
    proof: { label: 'How this site was built', href: '/blog/portfolio-with-claude-design-and-claude-code' },
  },
  {
    id: 'ai-evals',
    name: 'AI evals',
    tag: 'New',
    phase: 'Test',
    step: 6,
    art: 'evals',
    line: 'Written criteria for a good result, and the tests that check them.',
    body: 'When the output changes on every run, one review of one screen proves little. So the criteria are written first: what a good result is, how it is measured and the bar it has to reach. Automated checks cover what can be measured, and each round is scored out of 10. Work below the bar goes back.',
    inside: ['Criteria written before the work is judged', 'Automated checks for everything that can be measured', 'A score out of 10 and a bar, usually 8 or 9'],
    proof: { label: 'The quality gate', href: '/blog/portfolio-quality-gate' },
  },
  {
    id: 'decision-log',
    name: 'Decision log',
    was: 'Meeting notes',
    tag: 'My addition',
    phase: 'Implement',
    step: 8,
    art: 'log',
    line: 'Every deviation, with its reason and who approved it.',
    body: 'This one is not on the list the others follow. Working with AI means hundreds of small decisions a day, and most are never said aloud in a meeting. The log records each change that departs from the design, the rule that forced it and who approved it, so a person can overrule any of them later.',
    inside: ['What changed, and the rule that forced it', 'The evidence: a measured value or a passing check', 'Who approved it, and when'],
    /* The log itself, written up (L-151): the case study of this site's rebuild is compiled from its ledger of deviations and
       offers the history as a file. The case study this card named before is one of the page's three under "In real work". */
    proof: { label: 'This site’s change history', href: '/case-studies/portfolio-rebuild' },
  },
];
