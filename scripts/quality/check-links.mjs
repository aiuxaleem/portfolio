// Every link and file a built page points to on its own site resolves to a built file (29 November 2026, L-99: the usability
// test found two proof links on the client page, "Case Study.dc.html?case=...", that ended on a 404, and no check had looked).
// node scripts/quality/check-links.mjs [--dir=dist]
// The audience sites are served from dist/job and dist/clients on their own hosts (vercel.json): a page there resolves a root
// path first under its folder for the paths that host serves itself, and every other path on the main site, where the host
// sends it. Server routes (/api, /admin, /private-work, /keystatic) are not in a static build and are left to the admin checks.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, arg } from '../lib.mjs';

const dir = path.join(ROOT, arg('dir', 'dist'));
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
/* The development pages (/_states*) are not published and hold stress fixtures, such as a link to an address sixty
   characters long that no page has: they are left out. */
const pages = walk(dir).filter(f => f.endsWith('.html') && !/^_states/.test(path.basename(f)));
const HOSTED = { job: /^\/(?:case-studies|work|experience|resume|contact|sitemap\.xml|robots\.txt)(?:\/|$)/, clients: /^\/(?:case-studies|work|resources|ai-tools|about|contact|sitemap\.xml|robots\.txt)(?:\/|$)/ };
const SERVER = /^\/(?:api|admin|private-work|keystatic)(?:\/|$)/;
const exists = p => { const f = path.join(dir, decodeURIComponent(p)); return [f, f + '.html', path.join(f, 'index.html')].some(x => fs.existsSync(x) && fs.statSync(x).isFile()) || (p === '/' && fs.existsSync(path.join(dir, 'index.html'))); };
const fails = []; let checked = 0;
for (const file of pages) {
  const rel = '/' + path.relative(dir, file).split(path.sep).join('/');
  const site = /^\/(job|clients)(\/|\.html$)/.exec(rel)?.[1];
  const pagePath = rel.replace(/\.html$/, '').replace(/\/index$/, '/');
  const html = fs.readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<template[\s\S]*?<\/template>/g, '');
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g), ...html.matchAll(/\ssrcset="([^"]+)"/g).flatMap(m => m[1].split(',').map(s => [null, s.trim().split(/\s+/)[0]]))].map(m => m[1].replace(/&amp;/g, '&'));
  for (const ref of new Set(refs)) {
    if (!ref || /^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(ref) || ref.includes('{')) continue;
    const url = new URL(ref, 'https://site.test' + (site ? pagePath.replace(/^\/(job|clients)/, '') || '/' : pagePath));
    const p = url.pathname;
    if (SERVER.test(p)) continue;
    checked++;
    const ok = site ? (p === '/' ? exists('/' + site) : HOSTED[site].test(p) ? exists('/' + site + p) : exists(p)) : exists(p);
    if (!ok) fails.push(`${rel}: "${ref}" does not resolve to a built file`);
  }
}
/* The content's own cross-references (task 6, 29 November 2026, L-103): a project's `caseStudy` and a case study's `project`
   name an entry that exists, and a pair names each other, so "Read how this was designed" never leads to another study (the
   multi-brand project pointed at the Colaberry study; three case studies named a project that is not one). */
const content = path.join(ROOT, 'src/content');
const ids = dir => new Set(fs.readdirSync(path.join(content, dir)).map(f => f.replace(/\.(mdx?|ya?ml|json)$/, '')));
const field = (file, key) => (fs.readFileSync(file, 'utf8').match(new RegExp(`^${key}:\\s*["']?([\\w-]+)["']?\\s*$`, 'm')) || [])[1];
const fixture = file => /^(fixture|draft):\s*true/m.test(fs.readFileSync(file, 'utf8')); /* drafts and fixtures are never published */
const projectIds = ids('projects'), caseIds = ids('case-studies');
let refs = 0;
for (const [dir, key, targets, back] of [['projects', 'caseStudy', caseIds, 'project'], ['case-studies', 'project', projectIds, 'caseStudy']]) {
  for (const f of fs.readdirSync(path.join(content, dir)).filter(f => /\.mdx?$/.test(f))) {
    const file = path.join(content, dir, f); if (fixture(file)) continue;
    const id = field(file, key); if (!id) continue; refs++;
    if (!targets.has(id)) { fails.push(`src/content/${dir}/${f}: ${key} "${id}" is not an entry of ${key === 'caseStudy' ? 'case-studies' : 'projects'}`); continue; }
    const other = path.join(content, key === 'caseStudy' ? 'case-studies' : 'projects', `${id}.mdx`);
    const backId = fs.existsSync(other) ? field(other, back) : undefined;
    /* A project's case study names that project back; a case study's project may hold another study too (the freight
       design system has the rebrand and the audit), so that direction need not point back. */
    if (dir === 'projects' && backId && backId !== f.replace(/\.mdx?$/, '')) fails.push(`src/content/${dir}/${f}: ${key} "${id}", but that entry's ${back} is "${backId}"`);
  }
}
console.log(`${refs} cross-references between projects and case studies checked`);
for (const f of [...new Set(fails)]) console.log('  ' + f);
console.log(`${checked} links and files on ${pages.length} pages; ${fails.length ? `FAILED ${fails.length}` : 'all resolve'}`);
process.exit(fails.length ? 1 : 0);
