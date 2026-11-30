/* Fixes applied to the pages still served from a legacy snapshot, when the page is built.
   Loading fixes change nothing that is drawn:
   - Tool logos come from public/assets/tools/ (downloaded once by scripts/perf/fetch-icons.mjs) instead of a third-party CDN.
   - A link that opens a new tab says so in visually hidden text.
   - Images named by the page as below its first view on every screen size, and with no loading attribute, become lazy.
   Owner facts (decided 5 October 2026) replace what the legacy pages had hard-coded:
   - the job title, the contact email and the resume link all come from site settings and the profile file. */
import { site } from '../content/site';
import { profile } from '../content/profile';

/** The three home-page images that sit far below the first view (portrait, reel thumbnail, author avatar). */
export const HOME_BELOW_FOLD = ['/assets/media/portrait-home.webp', '/assets/media/reel-thumb.webp', '/assets/author-avatar.jpg'];

const LEGACY_EMAIL = 'hello@aiuxaleem.com';
/* The design's pages link the first YouTube channel; they follow the address in the site settings (L-69: the owner moved to a new channel). */
const LEGACY_YOUTUBE = 'https://www.youtube.com/@aiuxaleem';
const LEGACY_RESUME = 'https://drive.google.com/uc?export=download&amp;id=1cmkjeMQc1S9gIePpRh29T4nFkBBe3izm';
/* Job title, as the legacy English pages wrote it, and what replaces it. The legacy Arabic pages already say "lead product
   designer", so their wording is left alone. */
const TITLES: [string, string][] = [
  ['an AI-first Senior Product Designer', `${/^[aeiou]/i.test(profile.headline) ? 'an' : 'a'} ${profile.headline}`], // the article follows the headline's first letter
  ['AI-first Senior Product Designer', profile.headline],
  ['Lead product designer with 12+ years', `${profile.headline} with 12+ years`],
  ['Lead product designer', profile.headline],
  /* Services spoke of hiring a senior product designer; it names the job title from the profile instead. */
  ['hiring a senior product designer', `hiring a ${profile.headline}`],
  ['Hiring a senior product designer?', `Hiring a ${profile.headline}?`],
  /* One place on the Arabic Home said "senior"; it takes the "lead" wording the Arabic case study already uses. */
  ['مصمّم منتجات أول', 'مصمّم منتجات قائد'],
  /* One title in Arabic, as in English (usability round 2, L-107): the Arabic hero says قائد (lead), the footer, the case card
     and the case study said رئيسي (principal) and one tile أول (senior). */
  ['مصمّم منتجات رئيسي', 'مصمّم منتجات قائد'],
];

const RESUME_LABELS: [string, string][] = [['Download resume', 'View resume'], ['Resume (PDF)', 'View resume'], ['تحميل السيرة الذاتية', 'عرض السيرة الذاتية'], ['السيرة الذاتية (PDF)', 'عرض السيرة الذاتية']];

/** On an Arabic page, every link to a page that exists only in English says so: hreflang="en" and "(بالإنجليزية)" in text a
    screen reader reads (or in its aria-label). A card's second, unfocusable link is left as it is: its visible twin says it.
    Before L-106 only the cards carried it, so "View resume" and the Services card did not (both judges, round 5). */
export function markEnglishLinks(html: string): string {
  const MARK = ' (بالإنجليزية)';
  return html.replace(/<a\b[^>]*>[\s\S]*?<\/a>/g, link => {
    const tag = link.match(/^<a\b[^>]*>/)![0];
    const href = tag.match(/\shref="([^"]*)"/)?.[1];
    if (!href || !href.startsWith('/') || /^\/ar(?=[/#?]|$)/.test(href) || /^\/(assets|og|_astro|fonts)\//.test(href)) return link;
    if (/\shreflang=/.test(tag) || /tabindex="-1"/.test(tag)) return link;
    const marked = tag.replace(/^<a\b/, '<a hreflang="en"');
    if (link.includes('بالإنجليزية')) return link.replace(tag, marked); /* it says so in its words already: the attribute only */
    const label = tag.match(/\saria-label="([^"]*)"/);
    if (label) return link.replace(tag, marked.replace(`aria-label="${label[1]}"`, `aria-label="${label[1]}${MARK}"`));
    return link.replace(tag, marked).replace(/<\/a>$/, `<span class="cory-visually-hidden">${MARK}</span></a>`);
  });
}

export function tuneSnapshot(html: string, lazy: string[] = [], newTab = '(opens in a new tab)', subject = 'subject'): string {
  /* The design's old channel: the address, then the short form shown as a link's words (youtube.com/@…), which the
     Arabic Home's closing panel prints (QA 15 Nov 2026). */
  const youtube = site.socials.youtube ?? LEGACY_YOUTUBE;
  const shortForm = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  let out = themeColours(html.split(LEGACY_EMAIL).join(site.email).split(LEGACY_YOUTUBE).join(youtube).split(shortForm(LEGACY_YOUTUBE) + '<').join(shortForm(youtube) + '<'));
  for (const [from, to] of TITLES) out = out.split(from).join(to);
  /* The resume link: the legacy pages linked a direct download. A link to another site cannot be a download, so it opens in a new tab. */
  /* Its label says what it does: "View resume" for a link to another site, "Download resume" for a file on this one. */
  /* Since L-99 the link opens the resume page on this site: always "View resume", never a download or a new tab. */
  out = out.replace(/<a\b[^>]*>[\s\S]*?<\/a>/g, link => (link.includes(LEGACY_RESUME)
    /* A page on this site: no "(opens in a new tab)" and the forward arrow, not the out-of-site one (writing judge, L-104: the
       Services link told a screen reader it opened a tab, and it did not). */
    ? RESUME_LABELS.reduce((l, [from, to]) => l.split(from).join(to), link).replace(/<span class="cory-visually-hidden">\s*\(opens in a new tab\)<\/span>/g, '').replace('d="M7 17L17 7M8 7h9v9"', 'd="M5 12h14M12 5l7 7-7 7"').replace('<path d="M7 7h10v10"></path><path d="M7 17 17 7"></path>', '<path d="M5 12h14M12 5l7 7-7 7"></path>') /* the Arabic hero's tile drew the out-of-site arrow too (heuristics judge, round 5, L-106) */
    : link));
  out = out.replace(/<a\b[^>]*>/g, tag => {
    if (!tag.includes(LEGACY_RESUME)) return tag;
    const next = tag.replace(LEGACY_RESUME, site.resumeUrl.replace(/&/g, '&amp;'));
    return next.replace(/\sdownload(="[^"]*")?/, '').replace(/\starget="_blank"/, '').replace(/\srel="noopener"/, '');
  });
  return out
    .replace(/https:\/\/cdn\.simpleicons\.org\/([\w-]+)\/([0-9A-Fa-f]{6})/g, (_, slug, colour) => `/assets/tools/${slug}-${colour.toLowerCase()}.svg`)
    /* A link that opens a new tab says so, in text only screen readers get. Links that already say it are left alone. */
    .replace(/<a\b[^>]*target="_blank"[^>]*>[\s\S]*?<\/a>/g, link => {
      if (/new tab|تبويب/.test(link)) return link;
      /* A link named by an aria-label is read by that label alone, so the phrase goes into the label (the Home reel card). */
      const label = link.match(/^<a\b[^>]*?\baria-label="([^"]*)"/);
      if (label) return link.replace(`aria-label="${label[1]}"`, `aria-label="${label[1]} ${newTab}"`);
      return link.replace(/<\/a>$/, `<span class="cory-visually-hidden"> ${newTab}</span></a>`);
    })
    /* The address link that carries a mail subject says so in hidden text, so its name differs from the footer's plain
       address link (WCAG 2.4.4: the same name for two destinations). */
    .replace(/<a\b[^>]*data-email[^>]*href="mailto:[^"?]*\?subject=([^"&]+)"[^>]*>[\s\S]*?<\/a>/g, (link, enc) => (link.includes('data-subject-said') ? link : link.replace(/<\/a>$/, `<span class="cory-visually-hidden" data-subject-said=""> (${subject}: ${decodeURIComponent(enc).replace(/&/g, '&amp;').replace(/</g, '&lt;')})</span></a>`)))
    .replace(/<img\b[^>]*>/g, tag => (lazy.some(src => tag.includes(`src="${src}"`)) && !/\bloading=/.test(tag) ? tag.replace('<img', '<img loading="lazy" decoding="async"') : tag))
    /* A status chip of the design with no dot of its own (Home's Now section says "Shipped" in a plain pill) gets the tone the
       Now page's badge carries for the same word, and components.css draws the dot (L-59 l). */
    .replace(/data-badge=""><span class="sc-interp">(Shipped|In progress)<\/span>/g, (_, word: string) => `data-badge="" data-tone="${word === 'Shipped' ? 'success' : 'brand'}"><span class="sc-interp">${word}</span>`)
    /* The design's own certificate dialog goes: the certificates open in the page's image preview, with zoom (L-60). */
    .replace(/<dialog aria-labelledby="cert-dlg-title"[\s\S]*?<\/dialog>/g, '');
}

/* The Skills section tools tile shows every chip (owner instruction, 2 November 2026, L-37): the two groups the owner named
   become the cells of a small bento inside the tile (.home-tools, .home-tools-group in components.css). Applied to the
   Home section (skills.astro) and to the Arabic Home snapshot; a page without a skills section is returned as it is. */
/* Hard-coded light-theme colours in the legacy markup become the semantic tokens with the same light values, so the dark
   theme gets its own (panel of 2 November 2026, L-39): the grey pills (slate-100 on slate-700 = sunken on body text), the
   blue pills (blue-100 on blue-700 = the ghost tint on link text) and the blue icon tiles (blue-100 with a blue-600 icon = the
   ghost tint with the primary hover blue, 4.9:1 on a dark card). Applied by tuneSnapshot and by skills.astro. */
export function themeColours(src: string): string {
  return src
    .split('background: var(--slate-100); color: var(--slate-700)').join('background: var(--surface-sunken); color: var(--text-body)')
    .split('background: var(--blue-100); color: var(--blue-700)').join('background: var(--action-ghost-hover); color: var(--text-link)')
    .split('background: var(--blue-100); color: var(--blue-600)').join('background: var(--action-ghost-hover); color: var(--action-primary-hover)');
}

export function bentoTools(src: string, fold = false): string {
  const sec = src.indexOf('id="skills'); if (sec < 0) return src;
  const at = src.indexOf('<h4', sec); if (at < 0) return src;
  const liStart = src.lastIndexOf('<li', src.lastIndexOf('<h3', at)); if (liStart < 0) return src;
  let depth = 0, liEnd = -1;
  const re = /<li\b|<\/li>/g; re.lastIndex = liStart;
  for (let m; (m = re.exec(src));) { depth += m[0] === '</li>' ? -1 : 1; if (depth === 0) { liEnd = m.index; break; } }
  if (liEnd < 0) return src;
  const tile = src.slice(liStart, liEnd)
    .replace('<div style="display: grid; gap: var(--space-6);">', '<div class="home-tools">')
    .replace(/<div style="display: grid; gap: var\(--space-3\);">/g, '<div class="home-tools-group">');
  return src.slice(0, liStart) + (fold ? foldTools(tile) : tile) + src.slice(liEnd);
}

/* On the English Home the two groups of tools sit in a closed fold under the tile's heading (L-69): twenty-six chips were
   the longest unbroken list on the page (Hick's law), and a hiring manager scanning the skills needs the cards above
   them first. The summary names the first three tools and how many more, so the fold says what it holds. */
const CHEVRON = '<svg data-chevron width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>';
function foldTools(tile: string): string {
  const at = tile.indexOf('<div class="home-tools">'); if (at < 0) return tile;
  let depth = 0, end = -1;
  const re = /<div\b|<\/div>/g; re.lastIndex = at;
  for (let m; (m = re.exec(tile));) { depth += m[0] === '</div>' ? -1 : 1; if (depth === 0) { end = m.index + 6; break; } }
  if (end < 0) return tile;
  const names = [...tile.slice(at, end).matchAll(/<li class="skl-[^"]*"[\s\S]*?<span lang="en" dir="ltr"[^>]*>([\s\S]*?)<\/li>/g)].map(m => m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (names.length < 4) return tile;
  const summary = `<summary><span>Show the tools</span><span data-disclosure-state>${names.slice(0, 3).join(', ')} and ${names.length - 3}\u00a0more</span>${CHEVRON}</summary>`;
  return tile.slice(0, at) + `<details class="resource-disclosure home-tools-fold">${summary}` + tile.slice(at, end) + '</details>' + tile.slice(end);
}

/** Home's "Now" keeps its Building half (L-69): the Learning half repeated the certifications that About lists in full,
    and was the longest block of Home on a phone. The Learning block and the certificate dialog it opened are cut; a
    marker is left where Learning stood, so the page can put one link to About there. Returns the html unchanged when
    the design's Learning block is not found. */
export const LEARNING_MARK = '<!--learning-->';
export function buildingOnly(src: string): string {
  const h3 = src.indexOf('<span class="sc-interp">Learning</span></h3>'); if (h3 < 0) return src;
  const open = '<div style="display: grid; gap: var(--space-6);">';
  const start = src.lastIndexOf(open, h3); if (start < 0) return src;
  let depth = 0, end = -1;
  const re = /<div\b|<\/div>/g; re.lastIndex = start;
  for (let m; (m = re.exec(src));) { depth += m[0] === '</div>' ? -1 : 1; if (depth === 0) { end = m.index + 6; break; } }
  if (end < 0) return src;
  let out = src.slice(0, start) + LEARNING_MARK + src.slice(end);
  const d0 = out.indexOf('<dialog'), d1 = out.indexOf('</dialog>', d0);
  if (d0 >= 0 && d1 > d0 && out.slice(d0, d1).includes('cert-dlg')) out = out.slice(0, d0) + out.slice(d1 + 9);
  return out;
}
