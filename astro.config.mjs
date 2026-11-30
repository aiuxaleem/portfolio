import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';
import fs from 'node:fs';

/* /_states shows every component in every state. It exists in dev and in quality runs only:
   it is never part of a normal production build and never in the sitemap (CLAUDE.md 2.6). */
const withStates = process.env.QUALITY_BUILD === '1';
/* The content editor (Keystatic, local mode) runs with `npm run dev` only, at /keystatic. */
const isDev = process.argv.includes('dev');
/* Hosting differences. Vercel serves about.html at /about, so pages are built as files. GitHub Pages redirects /work to
   /work/ whenever a work/ folder exists, so its build sets BUILD_FORMAT=directory (work/index.html). SITE_URL is the
   address used for canonical links, the sitemap and share images; it defaults to the main domain. */
const siteUrl = process.env.SITE_URL || 'https://aiuxaleem.com';
const asFolders = process.env.BUILD_FORMAT === 'directory';
/* The admin area (sign-in, and later the dashboard and editors) needs a server. It is part of the build only on Vercel,
   or when ADMIN_APP=1 is set to try that build locally. Every other build (quality runs, GitHub Pages) stays fully static
   and does not contain the admin routes at all. In dev the routes are always there. */
const withAdmin = !!process.env.VERCEL || process.env.ADMIN_APP === '1';
const devOnly = {
  name: 'dev-only-routes',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command === 'dev' || withStates) injectRoute({ pattern: '/_states', entrypoint: './src/dev/states.astro' });
      if (command === 'dev' || withStates) injectRoute({ pattern: '/_states-admin', entrypoint: './src/dev/states-admin.astro' });
      if (command === 'dev' || withStates) injectRoute({ pattern: '/_states-dashboard', entrypoint: './src/dev/states-dashboard.astro' });
      if (command === 'dev' || withStates) injectRoute({ pattern: '/_states-home', entrypoint: './src/dev/states-home.astro' });
      if (command === 'dev' || withAdmin) {
        injectRoute({ pattern: '/admin', entrypoint: './src/admin/pages/index.astro' });
        injectRoute({ pattern: '/admin/login', entrypoint: './src/admin/pages/login.astro' });
        injectRoute({ pattern: '/admin/logout', entrypoint: './src/admin/pages/logout.ts' });
        injectRoute({ pattern: '/api/hit', entrypoint: './src/admin/pages/hit.ts' });
        injectRoute({ pattern: '/admin/youtube', entrypoint: './src/admin/pages/youtube.astro' });
        injectRoute({ pattern: '/admin/images', entrypoint: './src/admin/pages/images.astro' });
        injectRoute({ pattern: '/admin/images/file', entrypoint: './src/admin/pages/image-file.ts' });
        // Visitors suggest a UX resource here (saved as a draft for review); the owner can add or publish one with a key.
        injectRoute({ pattern: '/api/resources', entrypoint: './src/admin/pages/resources-api.ts' });
        // A LinkedIn post or article from its link (docs/LINKEDIN_CAPTURE.md): the share page a phone's share sheet opens,
        // the owner's API, and the manifest that lets a phone install the admin as an app.
        injectRoute({ pattern: '/admin/share', entrypoint: './src/admin/pages/share.astro' });
        injectRoute({ pattern: '/api/linkedin', entrypoint: './src/admin/pages/linkedin-api.ts' });
        injectRoute({ pattern: '/admin/manifest.webmanifest', entrypoint: './src/admin/pages/manifest.ts' });
        // One list and one editor for every kind of entry: /admin/projects, /admin/case-studies, /admin/posts.
        // The Opportunity check: private, in the database (src/admin/lib/opportunities.ts). Before the [kind] routes.
        injectRoute({ pattern: '/admin/opportunities', entrypoint: './src/admin/pages/opportunities/index.astro' });
        injectRoute({ pattern: '/admin/opportunities/new', entrypoint: './src/admin/pages/opportunities/edit.astro' });
        injectRoute({ pattern: '/admin/opportunities/[id]', entrypoint: './src/admin/pages/opportunities/edit.astro' });
        // Private work (docs/PRIVATE_WORK.md): the access requests and the private links, in the database. Before the [kind] routes.
        injectRoute({ pattern: '/admin/access', entrypoint: './src/admin/pages/access/index.astro' });
        injectRoute({ pattern: '/admin/access/links', entrypoint: './src/admin/pages/access/links.astro' });
        injectRoute({ pattern: '/admin/access/links/new', entrypoint: './src/admin/pages/access/link-edit.astro' });
        injectRoute({ pattern: '/admin/access/links/[id]', entrypoint: './src/admin/pages/access/link-edit.astro' });
        // ...and its public side: the request page, the sign-in step an emailed link opens, and Sign out. Server pages with a
        // session of their own (viewer_session); the middleware gives them the admin's headers but not its sign-in guard.
        injectRoute({ pattern: '/private-work', entrypoint: './src/admin/pages/private-work/index.astro' });
        injectRoute({ pattern: '/private-work/enter', entrypoint: './src/admin/pages/private-work/enter.astro' });
        injectRoute({ pattern: '/private-work/leave', entrypoint: './src/admin/pages/private-work/leave.ts' });
        injectRoute({ pattern: '/admin/[kind]', entrypoint: './src/admin/pages/entries/index.astro' });
        injectRoute({ pattern: '/admin/[kind]/new', entrypoint: './src/admin/pages/entries/edit.astro' });
        injectRoute({ pattern: '/admin/[kind]/[slug]', entrypoint: './src/admin/pages/entries/edit.astro' });
      }
    },
  },
};

/* The sitemap is written after the pages, so a page's own noindex tag can be read from the built file. */
const inSitemap = page => {
  if (page.includes('/_states')) return false;
  if (withStates) return true;
  /* The audience websites (docs/SITES.md) have sitemaps of their own, on their own hosts. */
  if (/^\/(job|clients)(\/|$)/.test(new URL(page).pathname)) return false;
  /* The owner's area and the endpoints are rendered by the server, so there is no built file whose noindex could be read:
     on the Vercel build all seven admin pages reached the live sitemap (QA 15 Nov 2026). They never belong in it. */
  /* The private work pages (docs/PRIVATE_WORK.md) are for approved visitors and are never indexed either. */
  if (/^\/(admin|api|private-work)(\/|$)/.test(new URL(page).pathname)) return false;
  const route = new URL(page).pathname.replace(/\/$/, '');
  // With the Vercel adapter the built pages are under dist/client.
  const file = ['dist', 'dist/client'].flatMap(d => [`${d}${route || '/index'}.html`, `${d}${route}/index.html`]).find(f => fs.existsSync(f));
  return !(file && /<meta name="robots" content="noindex/.test(fs.readFileSync(file, 'utf8')));
};

/* The sitemap's last-changed dates: a blog post's own date (updated, else published), read from its file, so a search
   engine can tell which posts changed. Other pages carry no date rather than a guessed one. */
const postDates = (() => {
  const dir = 'src/content/posts', out = {};
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.mdx'))) {
    const head = fs.readFileSync(`${dir}/${f}`, 'utf8').split(/^---$/m)[1] || '';
    const pick = k => head.match(new RegExp(`^${k}:\\s*['"]?(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];
    const d = pick('updated') || pick('published');
    if (d) out[`/blog/${f.replace(/\.mdx$/, '')}`] = d;
  }
  return out;
})();
/* The pages that exist in English and Arabic name each other in the sitemap too, as their hreflang links do (task 7 of the owner's
   programme, 29 November 2026, L-105). The same list as BILINGUAL in src/lib/seo.ts. */
const BILINGUAL = ['/', '/case-studies/colaberry-design-system'];
const alternates = path => {
  const en = path.replace(/^\/ar(?=\/|$)/, '').replace(/\/$/, '') || '/';
  if (!BILINGUAL.includes(en)) return undefined;
  const at = p => new URL(p, siteUrl).href;
  return [{ lang: 'en', url: at(en) }, { lang: 'ar', url: at(en === '/' ? '/ar' : `/ar${en}`) }, { lang: 'x-default', url: at(en) }];
};
const withDates = item => {
  const path = new URL(item.url).pathname.replace(/\/$/, '') || '/';
  const d = postDates[path];
  const links = alternates(path);
  return { ...item, ...(d ? { lastmod: new Date(`${d}T00:00:00Z`).toISOString() } : {}), ...(links ? { links } : {}) };
};
/* Marks each link that is the only content of its paragraph (whitespace aside) with data-lone-link. */
const markLoneLinks = () => tree => {
  const walk = node => {
    if (node.type === 'element' && node.tagName === 'p') {
      const kids = node.children.filter(c => !(c.type === 'text' && !c.value.trim()));
      if (kids.length === 1 && kids[0].type === 'element' && kids[0].tagName === 'a') kids[0].properties = { ...kids[0].properties, dataLoneLink: '' };
    }
    node.children?.forEach(walk);
  };
  walk(tree);
};

export default defineConfig({
  site: siteUrl,
  /* Astro's own cross-site check compares the full address of the request with the Origin header. Behind Vercel's proxy
     those differ for genuine posts, so it refused every sign-in and page view (403). The admin routes do the check
     themselves by host name: sameOrigin() in src/admin/lib/auth.ts, covered by scripts/quality/check-admin.mjs. */
  security: { checkOrigin: false },
  ...(withAdmin ? { adapter: vercel() } : {}),
  /* 'never' in builds (clean URLs); 'ignore' in dev, where a strict setting breaks the editor's own script requests. */
  trailingSlash: isDev ? 'ignore' : 'never',
  /* The one stylesheet (about 14 KB gzipped) is inlined into each page, so the first paint does not wait for a second request. */
  build: { format: asFolders ? 'directory' : 'file', inlineStylesheets: 'always' },
  /* Code blocks are plain <pre><code>, styled with tokens so they follow the theme. A highlighter would inline fixed colours. */
  /* A link that is a paragraph on its own (a "Read the case study" line) is marked, so the long-form styles give it a
     44px target (CLAUDE.md 2.4); a link inside a sentence stays inline. */
  markdown: { syntaxHighlight: false, rehypePlugins: [markLoneLinks] },
  /* The editor's server entry imports an Astro virtual module that the dev dependency optimiser cannot resolve; leave it unbundled. */
  /* COUNT_VISITS tells the page head whether to send a page view: only where the /api/hit route exists. */
  vite: { optimizeDeps: { exclude: ['@keystatic/astro'] }, define: { 'import.meta.env.COUNT_VISITS': JSON.stringify(withAdmin || isDev ? '1' : '') } },
  /* The Read page was at /writing until Phase 24. Old links keep working. */
  redirects: { '/writing': '/posts', '/read': '/posts' },
  integrations: [mdx(), sitemap({ filter: inSitemap, serialize: withDates }), devOnly, ...(isDev ? [react(), keystatic()] : [])],
});
