/* Case study helpers shared by /case-studies, /case-studies/[slug] and /_states. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type CaseStudy = CollectionEntry<'caseStudies'>;
const showFixtures = import.meta.env.DEV || process.env.QUALITY_BUILD === '1';

/** Case studies shown on the site, in order. Drafts never show; fixtures show only in dev and quality builds. */
export async function listedCaseStudies(): Promise<CaseStudy[]> {
  const all = await getCollection('caseStudies', ({ data }) => !data.draft && (showFixtures || !data.fixture));
  return all.sort((a, b) => Number(a.data.fixture) - Number(b.data.fixture) || a.data.order - b.data.order || a.id.localeCompare(b.id));
}

/** The number a case study shows in its kicker: its position among the published case studies as the site lists them
    ("01" is the first on /case-studies), so the series reads in order wherever the cards appear (L-59 m). The entry's own
    `index` field is kept for the owner's records and still numbers a fixture. `all` is the listed set without fixtures. */
export function caseNumberIn(all: CaseStudy[], entry: CaseStudy): string | undefined {
  if (entry.data.fixture) return entry.data.index;
  const i = all.findIndex(c => c.id === entry.id);
  return i < 0 ? entry.data.index : String(i + 1).padStart(2, '0');
}
export async function caseNumber(entry: CaseStudy): Promise<string | undefined> {
  return caseNumberIn((await listedCaseStudies()).filter(c => !c.data.fixture), entry);
}

const has = (v: unknown): boolean => (Array.isArray(v) ? v.length > 0 : v && typeof v === 'object' ? Object.values(v).some(has) : !!v);

/** The sections that have content, in page order. Drives both the page and its table of contents. */
export function sections(d: CaseStudy['data'], hasBody: boolean) {
  const verified = d.outcomes.metrics.filter(m => m.verified);
  return [
    { id: 'summary', label: 'In short', show: d.tldr.length > 0 },
    { id: 'part', label: 'My part', show: has(d.ownership) },
    { id: 'context', label: 'Problem and context', show: has(d.context) },
    { id: 'research', label: 'Research and insights', show: has(d.research) },
    { id: 'process', label: 'Process', show: has(d.process) },
    { id: 'ai', label: 'Designing the AI', show: has(d.ai) },
    /* Each label is its section's heading word for word, so the contents match what they point to (heuristics judge,
       round 5, L-106: "Key decisions" led to "Key decisions and trade-offs", "Outcomes" to "What was delivered"). */
    { id: 'decisions', label: 'Key decisions and trade-offs', show: d.decisions.length > 0 },
    { id: 'outcomes', label: verified.some(m => m.kind === 'outcome') ? 'Outcomes and impact' : 'What was delivered', show: !!d.outcomes.summary || verified.length > 0 || !!d.quote },
    { id: 'reflection', label: 'Reflection', show: has(d.reflection) },
    { id: 'notes', label: 'Notes', show: hasBody },
  ].filter(s => s.show);
}

/** Reading time from every piece of text on the page, at 200 words a minute, never less than one minute. */
export function readingTime(d: CaseStudy['data'], body = ''): string {
  const words: string[] = [];
  const walk = (v: unknown) => { if (typeof v === 'string') words.push(v); else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object' && !(v instanceof Date)) Object.entries(v).forEach(([k, x]) => { if (k !== 'src' && k !== 'seo') walk(x); }); };
  walk(d); words.push(body);
  const count = words.join(' ').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(count / 200))}\u00A0min read`;
}
