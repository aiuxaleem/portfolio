/* /llms-full.txt: the whole public text of the site in one Markdown file, for AI agents and answer engines that read a site
   in one request (task 8 of the owner's programme, 29 November 2026, L-104; /llms.txt is the index, this is the full text).
   It says exactly what the pages say and no more: a confidential client is "Confidential", a metric appears only when it is
   verified (as on the page), the owner's private notes (`verify`) never appear, and drafts and fixtures are left out. */
import type { APIRoute } from 'astro';
import { site, availabilityLine } from '../content/site';
import { profile, period } from '../content/profile';
import { listedPosts, postUrl } from '../lib/posts';
import { listedCaseStudies } from '../lib/case-studies';
import { listedProjects } from '../lib/projects';
import { getCollection } from 'astro:content';
import { offers, steps as serviceSteps, faq } from '../lib/services-content';

/* MDX to plain Markdown: imports and exports go, a callout becomes a quote with its title, a component's alt text is kept,
   other tags are dropped and their words kept. */
const prose = (text: string, base: string) => text
  .replace(/^(import|export) .*$/gm, '')
  /* An entry's title is a level-3 heading here, so its own headings go two levels down (## to ####): an agent that splits
     the file by heading then keeps every section under its entry (writing judge, L-104). */
  .replace(/^(#{1,4}) /gm, '$1## ')
  .replace(/\]\((\/[^)\s]*)\)/g, `](${base}$1)`) /* a link inside the site, made whole for a reader of this file alone (writing judge, L-104) */
  .replace(/<Callout[^>]*title="([^"]*)"[^>]*>/g, '> **$1** ')
  .replace(/<\/Callout>/g, '')
  .replace(/<[A-Z][\w.]*[^>]*\balt="([^"]*)"[^>]*\/>/g, '[Picture: $1]')
  .replace(/<\/?[A-Za-z][^>]*>/g, '')
  .replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
/* Code blocks pass through untouched (a quoted prompt stays as written), each with a line beside it saying it keeps the facts
   of the day it was written, so an agent does not take it for the current profile (writing judge, L-104: an old prompt gave
   another title and spelling). */
const mdx = (body = '', base = '') => body
  .split(/(^```[^\n]*\n[\s\S]*?^```$)/m)
  .map(part => (part.startsWith('```') ? `> Quoted as written at the time. The current facts are at the top of this file.\n\n${part}` : prose(part, base)))
  .join('')
  .replace(/\n{3,}/g, '\n\n')
  .trim();
const list = (items: (string | undefined)[], prefix = '- ') => items.filter(Boolean).map(i => `${prefix}${i}`).join('\n');
const field = (label: string, value?: string) => (value ? `${label}: ${value}` : '');

export const GET: APIRoute = async ({ site: origin }) => {
  const base = String(origin).replace(/\/$/, '');
  const cases = (await listedCaseStudies()).filter(c => !c.data.fixture);
  const projects = (await listedProjects()).filter(p => !p.data.fixture);
  const posts = (await listedPosts()).filter(p => !p.data.fixture);
  const out: string[] = [];
  const push = (...lines: string[]) => out.push(...lines.filter(l => l !== undefined));

  push(`# ${site.brand}: ${site.name}`, '', `> ${profile.headline}. ${profile.positioning}`, '',
    `This file holds the full public text of ${base}: who I am, every case study, every project and every blog post. The index is ${base}/llms.txt.`, '',
    `Open to: ${site.hero.roles || site.hero.openTo}.`, '',
    `Contact: ${site.email}. Book a call: ${site.calendarUrl}. Based in ${site.location}, on GCC hours. ${availabilityLine}.`, '');

  push('## About', '', ...profile.summary.map(p => `${p}\n`));
  push('### Experience', '', ...profile.career.map(r => [`#### ${r.role}, ${r.company}`, [period(r), r.location].filter(Boolean).join(' · '), '', r.summary, list(r.highlights), ''].filter(l => l !== undefined).join('\n')));
  if (profile.coreSkills.length) push('### My Core AI Skills – 2027', '', list(profile.coreSkills.map(s => `${s.title}: ${s.body}`)), '');
  push('### Expertise', '', list(profile.expertise.map(e => `${e.title}: ${e.body}`)), '');
  push('### Principles', '', list(profile.principles.map(e => `${e.title}: ${e.body}`)), '');
  push('### How I work with AI', '', list(profile.aiWorkflow.map(e => `${e.title}: ${e.body}`)), '');
  push('### Tools', '', profile.tools.join(', '), '');
  push('### Education', '', list(profile.education.map(e => `${e.qualification}, ${e.school}`)), '');

  /* What I offer, what I am working on now, and the certifications, as the pages show them (L-105). */
  push('## Services', '', `${base}/services`, '');
  for (const o of offers) push(`### ${o.title}`, '', o.line, '', `Good fit when: ${o.fit}`, '', 'What you get:', list(o.gets), '');
  if (serviceSteps.length) push('### How an engagement runs', '', list(serviceSteps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`), ''), '');
  if (faq.length) push('### Questions before you write', '', ...faq.map(f => `**${f.q}** ${f.a}\n`));
  const [ny, nm] = profile.now.updated.split('-').map(Number);
  push('## Now', '', `${base}/now`, '', `Updated ${new Date(Date.UTC(ny, nm - 1, 1)).toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })}.`, '', list(profile.now.building.map(b => `${b.title} (${b.status}): ${b.body}`)), '');
  const certs = (await getCollection('certifications', ({ data }) => !data.draft && !data.fixture)).sort((a, b) => a.data.order - b.data.order);
  const label = { verified: 'verified', completed: 'completed', 'in-progress': 'in progress' } as Record<string, string>;
  push('## Certifications', '', list(certs.map(c => `${c.data.name}${c.data.issuer ? `, ${c.data.issuer}` : ''} (${label[c.data.status] || c.data.status})${c.data.verifyUrl ? `: ${c.data.verifyUrl}` : ''}`)), '');

  push('## Case studies', '');
  for (const c of cases) {
    const d = c.data;
    push(`### ${d.title}`, '', `${base}/case-studies/${c.id}`, '', d.lead, '');
    const meta = [field('Role', d.role), field('Company', d.confidential ? 'Confidential' : d.company), field('Timeline', d.timeline), field('Team', d.team), field('Platform', d.platform), d.stack.length ? field('Tools', d.stack.join(', ')) : ''].filter(Boolean);
    if (meta.length) push(list(meta), '');
    if (d.nda) push(d.ndaNote || 'This work is under a non-disclosure agreement: the page shows what may be shared.', '');
    if (d.tldr.length) push('In short:', list(d.tldr), '');
    if (d.ownership.owned || d.ownership.workedWith.length || d.ownership.declined.length) push('My part:', list([d.ownership.owned, d.ownership.workedWith.length ? `Worked with: ${d.ownership.workedWith.join('; ')}` : '', d.ownership.declined.length ? `Said no to: ${d.ownership.declined.join('; ')}` : '']), '');
    if (d.context.problem || d.context.business) push('Problem and context:', [d.context.problem, d.context.business].filter(Boolean).join(' '), list(d.context.constraints), '');
    if (d.research.summary || d.research.insights.length) push('Research:', d.research.summary || '', list(d.research.insights), '');
    if (d.process.summary || d.process.steps.length) push('Process:', d.process.summary || '', list(d.process.steps.map(s => `${s.title}: ${s.body}`)), '');
    const ai = d.ai;
    if (ai.summary || ai.behaviour.length || ai.trust.length || ai.guardrails.length) push('Designing the AI:', ai.summary || '', list([...ai.behaviour, ...ai.trust, ai.humanInLoop, ...ai.guardrails, ...ai.failureStates, ai.evaluation]), '');
    if (d.decisions.length) push('Key decisions:', list(d.decisions.map(x => (x.tradeoff ? `${x.decision} Trade-off: ${x.tradeoff}` : x.decision))), '');
    const verified = d.outcomes.metrics.filter(m => m.verified);
    if (d.outcomes.summary || verified.length) push('Outcomes:', d.outcomes.summary || '', list(verified.map(m => `${m.value} ${m.label}`)), '');
    if (d.reflection.summary || d.reflection.learnings.length) push('Reflection:', d.reflection.summary || '', list(d.reflection.learnings), '');
    const body = mdx(c.body, base);
    if (body) push(body, '');
  }

  push('## Projects', '');
  for (const p of projects) {
    const d = p.data;
    push(`### ${d.title}`, '', `${base}/work/${p.id}`, '', d.summary, '');
    const meta = [field('Status', d.status.replace('-', ' ')), field('Role', d.role), field('Team', d.team), d.stack.length ? field('Tools', d.stack.join(', ')) : '', field('Live', d.links.live), field('Code', d.links.repo)].filter(Boolean);
    if (meta.length) push(list(meta), '');
    if (!d.nda) { const body = mdx(p.body, base); if (body) push(body, ''); }
    if (d.updates.length) push('Updates:', list(d.updates.map(u => `${u.date.toISOString().slice(0, 10)}: ${u.title}. ${u.body}`)), '');
  }

  push('## Blog', '');
  for (const p of posts) {
    push(`### ${p.data.title}`, '', `${base}${postUrl(p)}`, '', p.data.excerpt || '', '', mdx(p.body, base), '');
  }

  const text = out.join('\n').replace(/\u2060/g, '').replace(/\n{3,}/g, '\n\n').trim() + '\n'; /* no word joiners: they break exact-match search (L-105) */
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
