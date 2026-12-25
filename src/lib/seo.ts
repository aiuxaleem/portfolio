/* SEO helpers: which pages get a generated Open Graph image, and the JSON-LD objects.
   Nothing here invents a fact: every value comes from site settings, the profile file or a content entry, and a
   property is left out when its source is empty. */
import { site } from '../content/site';
import { profile } from '../content/profile';
import { listedPosts, postUrl, type Post } from './posts';
import { listedProjects } from './projects';
import { listedCaseStudies, type CaseStudy } from './case-studies';
import type { Video } from './videos';

const BASE = String(import.meta.env.SITE).replace(/\/$/, '');
export const abs = (p: string) => (/^https?:/.test(p) ? p : BASE + p);
export const PERSON_ID = `${BASE}/#person`;

export interface OgEntry { path: string; title: string; kicker?: string }
/** Every page that gets its own generated image. Other pages (tag pages, later list pages, 404) use the default one. */
export async function ogEntries(): Promise<OgEntry[]> {
  const pages: OgEntry[] = [
    { path: 'default', title: site.name, kicker: 'AI product design' },
    { path: 'home', title: 'I design AI products people can trust.', kicker: 'Hyderabad · GCC hours · KSA / UAE / remote' },
    { path: 'work', title: 'Projects', kicker: 'Work · My Projects' },
    { path: 'case-studies', title: 'Case studies', kicker: 'Work · My Case Studies' },
    { path: 'design-process', title: 'A design process for people and AI agents.', kicker: 'Work · My Design Process' },
    { path: 'work-log', title: 'Every piece of work, in one list.', kicker: 'Work · My Work Log' },
    { path: 'my-design-systems', title: 'Design systems people and AI agents build on.', kicker: 'Work · My Design Systems' },
    { path: 'skills', title: 'Skills I built, ready to use.', kicker: 'Work · My Claude Skills' },
    { path: 'blog', title: 'Blog', kicker: 'Writing · Blog' },
    { path: 'posts', title: 'Short posts and running series.', kicker: 'Writing · LinkedIn posts' },
    { path: 'articles', title: 'Longer pieces, published on LinkedIn.', kicker: 'Writing · LinkedIn articles' },
    { path: 'videos', title: 'Videos', kicker: 'Videos' },
    { path: 'resources', title: 'The UX library for AI product design.', kicker: 'Resources · UX Library' },
    { path: 'ai-tools', title: 'AI tools for product designers.', kicker: 'Resources · AI tools' },
    { path: 'design-systems', title: 'The design systems worth studying.', kicker: 'Resources · Design Systems' },
    { path: 'claude-skills', title: 'The Claude skills worth knowing.', kicker: 'Resources · Claude Skills' },
    { path: 'latest-skills', title: 'New skills worth knowing.', kicker: 'Resources · Latest Skills' },
    { path: 'sitemap', title: 'Every page, in one place.', kicker: 'Sitemap' },
    { path: 'about', title: 'I make AI products people can rely on.', kicker: 'About' },
    { path: 'resume', title: site.name, kicker: 'Resume' },
    { path: 'now', title: 'What I am building and learning.', kicker: 'Now' },
    { path: 'contact', title: "Let's talk.", kicker: 'Contact' },
    { path: 'services', title: 'Three things I can do for your team.', kicker: 'Services' },
  ];
  const projects = (await listedProjects()).map(p => ({ path: `work/${p.id}`, title: p.data.title, kicker: 'Project' }));
  const cases = (await listedCaseStudies()).map(c => ({ path: `case-studies/${c.id}`, title: c.data.title, kicker: ['Case study', c.data.category].filter(Boolean).join(' · ') }));
  const posts = (await listedPosts()).map(p => ({ path: postUrl(p).slice(1), title: p.data.title, kicker: ['Blog', p.data.category].filter(Boolean).join(' · ') }));
  return [...pages, ...projects, ...cases, ...posts];
}
let known: Set<string> | undefined;
/** What the generated share card shows, as its alt text: the card's title, then the name line under it. */
export async function ogAltFor(pathname: string): Promise<string> {
  const p = pathname.replace(/\.html$/, '').replace(/^\/|\/$/g, '');
  const entries = await ogEntries();
  const e = entries.find(x => x.path === (p === '' || p === 'ar' ? 'home' : p)) || entries.find(x => x.path === 'default')!;
  const who = `${site.name}, ${profile.headline}`;
  return e.title === site.name ? who : `${e.title.replace(/[.]$/, '')}: ${who}`;
}
/** The image for a pathname: its own generated image, or the default. */
export async function ogImageFor(pathname: string): Promise<string> {
  const p = pathname.replace(/\.html$/, '').replace(/^\/|\/$/g, '');
  if (p === '' || p === 'ar') return '/og/home.png';
  known ||= new Set((await ogEntries()).map(e => e.path));
  return `/og/${known.has(p) ? p : 'default'}.png`;
}

const clean = <T extends Record<string, unknown>>(o: T): T => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0))) as T;
const iso = (d?: Date) => (d ? d.toISOString() : undefined);
const authorRef = { '@type': 'Person', '@id': PERSON_ID, name: site.name, url: BASE + '/' };

export function personLd() {
  return clean({
    '@context': 'https://schema.org', '@type': 'Person', '@id': PERSON_ID,
    name: site.name, alternateName: site.brand, url: BASE + '/', image: abs('/assets/author-portrait.jpg'),
    jobTitle: profile.headline, description: profile.positioning, email: `mailto:${site.email}`,
    address: { '@type': 'PostalAddress', addressLocality: site.location.split(',')[0].trim(), addressCountry: 'IN' },
    worksFor: profile.career[0] ? { '@type': 'Organization', name: profile.career[0].company } : undefined,
    knowsAbout: [...profile.coreSkills.map(s => s.title), ...profile.expertise.map(e => e.title)],
    sameAs: [site.socials.linkedin, site.socials.behance, site.socials.youtube, site.socials.instagram, site.socials.substack].filter(Boolean),
  });
}
export const websiteLd = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${BASE}/#website`, url: BASE + '/', name: site.brand, description: site.positioning, inLanguage: 'en', publisher: { '@id': PERSON_ID } });

export function blogPostingLd(post: Post, image: string) {
  const d = post.data, url = abs(postUrl(post));
  return clean({
    '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': `${url}#post`, mainEntityOfPage: url, url,
    headline: d.title.slice(0, 110), description: d.excerpt, image: abs(image),
    /* Only a real publication date is stated. A post that only has an updated date gets dateModified alone. */
    datePublished: iso(d.published), dateModified: iso(d.updated || d.published),
    author: authorRef, publisher: authorRef, keywords: d.tags.join(', '), articleSection: d.category, inLanguage: 'en',
    isBasedOn: d.originallyPublished?.url,
  });
}
export function caseStudyLd(entry: CaseStudy, image: string) {
  const d = entry.data, url = abs(`/case-studies/${entry.id}`);
  return clean({
    '@context': 'https://schema.org', '@type': 'CreativeWork', '@id': `${url}#case-study`, url, mainEntityOfPage: url,
    name: d.title, headline: d.title.slice(0, 110), description: d.lead, image: abs(image), genre: 'Case study',
    author: authorRef, creator: authorRef, about: d.category, keywords: d.stack.join(', '), inLanguage: 'en',
    sourceOrganization: d.company && !d.confidential ? { '@type': 'Organization', name: d.company } : undefined,
  });
}
/** A VideoObject needs a real id, a description and an upload date. A video missing any of them gets no markup. */
export function videoLd(video: Video) {
  const d = video.data;
  if (!/^[\w-]{11}$/.test(d.youtubeId) || !d.published || !d.description) return undefined;
  return clean({
    '@context': 'https://schema.org', '@type': 'VideoObject', name: d.title, description: d.description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${d.youtubeId}/hqdefault.jpg`], uploadDate: iso(d.published),
    contentUrl: `https://www.youtube.com/watch?v=${d.youtubeId}`, embedUrl: `https://www.youtube-nocookie.com/embed/${d.youtubeId}`,
    duration: d.duration && /^PT/.test(d.duration) ? d.duration : undefined, author: authorRef, keywords: d.tags.join(', '),
  });
}
export const breadcrumbLd = (items: [string, string][]) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })) });

/* Pages that exist in English and Arabic. Each gets hreflang links to both, so search engines treat them as one page in
   two languages. Add a path here when its Arabic page is added under src/pages/ar/. */
/** The pages that exist in English and Arabic: the language switch and the hreflang links both read this (L-99). */
export const BILINGUAL = ['/', '/case-studies/colaberry-design-system'];
/** The same page in the other language, when there is one. */
export function languageCounterpart(pathname: string): string | undefined {
  const page = pathname.replace(/\.html$/, ''); /* the build writes /ar.html: test the path without it (IA judge, L-102: /ar's switch pointed at /ar) */
  const isAr = /^\/ar(?=\/|$)/.test(page);
  const en = page.replace(/^\/ar(?=\/|$)/, '').replace(/\/$/, '') || '/';
  if (!BILINGUAL.includes(en)) return undefined;
  return isAr ? en : en === '/' ? '/ar' : `/ar${en}`;
}
export function languageAlternates(pathname: string): { lang: string; href: string }[] {
  const en = pathname.replace(/\.html$/, '').replace(/^\/ar(?=\/|$)/, '').replace(/\/$/, '') || '/';
  if (!BILINGUAL.includes(en)) return [];
  const ar = en === '/' ? '/ar' : `/ar${en}`;
  return [{ lang: 'en', href: abs(en) }, { lang: 'ar', href: abs(ar) }, { lang: 'x-default', href: abs(en) }];
}

/** A page title that fits a search result (about 60 characters; task 7, 29 November 2026, L-105): the page's own title,
    then the section and the brand, dropping the section word and then the brand's second half before cutting into the
    page's own title. */
export function searchTitle(main: string, section?: string): string {
  const tries = [section ? `${main} · ${section} · Aleem | AIUX` : '', `${main} · Aleem | AIUX`, `${main} · Aleem`].filter(Boolean);
  return tries.find(t => t.length <= 60) ?? main;
}

/** About as a profile page for search engines: the page is about the person (task 7, 30 November 2026, L-105). */
export const profilePageLd = () => ({ '@context': 'https://schema.org', '@type': 'ProfilePage', url: abs('/about'), mainEntity: { '@id': PERSON_ID }, inLanguage: 'en' });

/** A list page as a collection whose items are its entries, in the order shown (task 7, L-105). */
export function collectionLd(name: string, path: string, items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name, url: abs(path), inLanguage: 'en', author: { '@id': PERSON_ID },
    mainEntity: { '@type': 'ItemList', numberOfItems: items.length, itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.url) })) },
  };
}
