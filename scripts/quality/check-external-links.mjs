// Every link from the built site to another site still answers (task 6 of the owner's programme, 30 November 2026, L-103).
// node scripts/quality/check-external-links.mjs [--dir=dist]   (after a build; the weekly workflow runs it)
// The site's own links are checked by check-links.mjs in every build; this one checks the outside world, which changes on
// its own schedule. A link fails when it answers 404 or 410, a server error, or not at all. Sites that refuse automated
// requests (401, 403, 405, 429, LinkedIn's 999) are listed as notes, not failures: a person in a browser gets through.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, arg } from '../lib.mjs';

const dir = path.join(ROOT, arg('dir', 'dist'));
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const pages = walk(dir).filter(f => f.endsWith('.html') && !/^_states/.test(path.basename(f)));
const own = /^https?:\/\/([a-z0-9-]+\.)*(aiuxaleem\.com|aiuxaleem-[a-z]+\.vercel\.app|aiuxaleem\.github\.io)(\/|$)/i;
const links = new Map();
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="(https?:\/\/[^"]+)"/g)) {
    const url = href.replace(/&amp;/g, '&').split('#')[0];
    if (own.test(url) || /example\.(com|org)/.test(url)) continue;
    if (!links.has(url)) links.set(url, '/' + path.relative(dir, file).split(path.sep).join('/'));
  }
}
const REFUSES = new Set([401, 403, 405, 429, 999]);
/* Links that come from Anthropic's plugin directory (the weekly feed behind /claude-skills) are that directory's to fix: a dead
   one is listed as a note naming the feed, so the run fails only on links the site's own content controls. */
const feedFile = path.join(ROOT, 'src/content/feeds/claude-plugins.json');
const feed = fs.existsSync(feedFile) ? fs.readFileSync(feedFile, 'utf8') : '';
const fromFeed = url => feed.includes(url) || feed.includes(url.replace(/\/$/, ''));
/* A site that answers with headers too large for Node's client is up; it is not a broken link. */
const ANSWERED = /UND_ERR_HEADERS_OVERFLOW/;
const fails = [], notes = [];
const check = async ([url, from]) => {
  let status = 0, err = '';
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(url, { method, redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (compatible; portfolio link check)' }, signal: AbortSignal.timeout(20000) });
      status = r.status; await r.body?.cancel().catch(() => {});
      if (status < 400 || REFUSES.has(status)) break;
    } catch (e) { err = String(e.cause?.code || e.message).slice(0, 80); }
  }
  if (REFUSES.has(status)) notes.push(`${status} (refuses automated requests): ${url}`);
  else if (!status && ANSWERED.test(err)) notes.push(`answered with oversized headers (up): ${url}`);
  else if ((!status || status >= 400) && fromFeed(url)) notes.push(`${status || err} in Anthropic's plugin directory, fixed upstream: ${url}`);
  else if (!status || status >= 400) fails.push(`${status || err} ${url} (from ${from})`);
};
const queue = [...links.entries()];
await Promise.all(Array.from({ length: 8 }, async () => { for (let x; (x = queue.shift());) await check(x); }));
for (const n of notes) console.log('  note ' + n);
for (const f of fails) console.log('  FAIL ' + f);
console.log(`${links.size} outside links on ${pages.length} pages; ${fails.length ? `FAILED ${fails.length}` : 'all answer'}`);
process.exit(fails.length ? 1 : 0);
