// npm run quality            build the site and run every check on every route, viewport and theme
// npm run quality:quick      two viewports per theme, for use while working
// npm run quality:legacy     run the same checks against the untouched export in legacy/
// Exit code 1 if anything fails. No check is skipped or downgraded.
// Since 1 November 2026 the full run ends with the measured sections of verify.mjs (contrast, zoom and text spacing, first view).
// Since 16 November 2026 it ends with the mobile test (check-mobile.mjs): phones and tablets by touch.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { ROOT, VIEWPORTS, QUICK_VIEWPORTS, THEMES, serve, launch, routes, arg, open, revealAll } from '../lib.mjs';
import { pageChecks, focusProbe, settleImages } from './checks.mjs';

const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const target = arg('target', 'dist');
const quick = !!arg('quick', false);
const PORT = Number(process.env.QUALITY_PORT) || 4400; // QUALITY_PORT moves the server when another program holds 4400 (10 December 2026: another session's server did)
const VIEW_LIMIT = 25; // minutes for one route at one size and theme
const failures = [];
const started = Date.now(), elapsed = since => Math.round((Date.now() - since) / 1000) + ' s';
const fail = (check, route, view, detail) => failures.push({ check, route, view, detail });
const run = (cmd, env = {}) => spawnSync(cmd, { cwd: ROOT, shell: true, stdio: 'inherit', env: { ...process.env, ...env } }).status === 0;

// 1. Types, content and build (built site only)
if (target === 'dist') {
  console.log('\n[1/6] astro check');
  if (!run('npx astro check')) fail('type-check', '-', '-', 'astro check reported errors');
  console.log('\n[2/6] build (with /_states)');
  if (!run('npx astro build', { QUALITY_BUILD: '1' })) { fail('build', '-', '-', 'astro build failed'); report(); }

  // 2. Budgets (CLAUDE.md 2.9): gzipped JS <= 100 KB and CSS <= 50 KB per page
  console.log('\n[3/6] budgets');
  const dist = path.join(ROOT, 'dist');
  const gz = file => zlib.gzipSync(fs.readFileSync(file)).length;
  const htmlFiles = fs.readdirSync(dist, { recursive: true }).filter(f => String(f).endsWith('.html'));
  for (const file of htmlFiles) {
    const html = fs.readFileSync(path.join(dist, String(file)), 'utf8');
    const local = re => [...html.matchAll(re)].map(m => m[1]).filter(u => u.startsWith('/')).map(u => path.join(dist, u.split('?')[0])).filter(f => fs.existsSync(f));
    const inlineJs = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].reduce((n, m) => n + zlib.gzipSync(m[1]).length, 0);
    // The GSAP module is fetched by an import() in the head after the load event (base-layout.astro): it is page JavaScript all the same.
    const js = local(/<script[^>]+src="([^"]+)"/g).reduce((n, f) => n + gz(f), 0) + local(/import\("([^"]+)"\)/g).reduce((n, f) => n + gz(f), 0) + inlineJs;
    const css = local(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g).reduce((n, f) => n + gz(f), 0) + [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].reduce((n, m) => n + zlib.gzipSync(m[1]).length, 0);
    console.log(`  ${file}: JS ${(js / 1024).toFixed(1)} KB, CSS ${(css / 1024).toFixed(1)} KB (gzip)`);
    if (js > 100 * 1024) fail('budget-js', String(file), '-', `${(js / 1024).toFixed(1)} KB gzipped, limit 100`);
    if (css > 50 * 1024) fail('budget-css', String(file), '-', `${(css / 1024).toFixed(1)} KB gzipped, limit 50`);
    if (/\[VERIFY\]|\[METRIC:/.test(html) && !String(file).includes('_states')) fail('unverified-content', String(file), '-', 'page still contains a [VERIFY] or [METRIC] placeholder');
    // No :has() whose argument reads the style attribute (L-118): Chrome then rechecks every :has() rule up to the body on each
    // inline-style write, which the scroll animations make every frame (600 to 800 ms of blocked frames on /about).
    const sheet = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('\n');
    for (let i = sheet.indexOf(':has('); i >= 0; i = sheet.indexOf(':has(', i + 5)) {
      let depth = 0, j = i + 4; for (; j < sheet.length; j++) { if (sheet[j] === '(') depth++; else if (sheet[j] === ')' && --depth === 0) break; }
      const arg = sheet.slice(i + 5, j); if (/\[style[\]*^$|~=]/.test(arg)) { fail('has-style-attribute', String(file), '-', `:has(${arg.slice(0, 80)}) reads the style attribute`); break; }
    }
  }
}

// 2b. SEO and structured data on every built page: titles, descriptions, canonicals, share images, JSON-LD, feeds, robots.
//     (The sitemap rules are for production builds; run `node scripts/quality/check-seo.mjs` after `npm run build` for those.)
if (target === 'dist') {
  console.log('\n[3b] SEO and structured data');
  if (!run('node scripts/quality/check-seo.mjs --fixtures')) fail('seo', '-', '-', 'see the list above and reports/seo/check-seo.json');
}

// 2c. Owner facts on every built page: one job title, one contact email, the resume link from site settings, no phone number.
if (target === 'dist') {
  console.log('\n[3c] owner facts');
  if (!run('node scripts/quality/check-owner-facts.mjs')) fail('owner-facts', '-', '-', 'see the list above');
}

// 2d. Text over the page's field (src/components/layout/ai-field.astro): every text colour at 4.5:1 or more where it can sit
//     on a glow's peak.
if (target === 'dist') {
  console.log('\n[3d] text over the background field');
  if (!run('node scripts/quality/check-field.mjs')) fail('field-contrast', '-', '-', 'see the list above');
}

// 2e. The landing pages' first screens over their own field (L-83, 18 November 2026): every hero text box at its minimum
//     contrast over the live WebGL field and over the CSS picture, at six sizes in both themes.
if (target === 'dist') {
  console.log('\n[3e] text over the landing field');
  if (!run('node scripts/quality/check-landing-field.mjs')) fail('landing-field-contrast', '-', '-', 'see the list above');
}

// 2f. Every link and file a page points to on its own site resolves to a built file, the audience sites by their hosts' rules
//     (29 November 2026, L-99: the usability test found two proof links on the client page ending on a 404).
if (target === 'dist') {
  console.log('\n[3f] links and files');
  if (!run('node scripts/quality/check-links.mjs')) fail('links', '-', '-', 'see the list above');
}

// 3. Browser checks on every route x viewport x theme
console.log(`\n[4/6] browser checks against ${target}/`);
const server = await serve(target === 'legacy' ? 'legacy' : 'dist', PORT);
const origin = `http://127.0.0.1:${PORT}`;
const browser = await launch();
const list = routes(target);
const viewports = quick ? QUICK_VIEWPORTS : VIEWPORTS;
/* Scheduling (15 November 2026, L-73): two views of one route never run at the same time, the long development pages
   (/_states, /_states-admin, /_states-dashboard, /_states-home; /_states is 76,000 px tall on a phone) share one lane so only one of their
   views runs at a time, and they are queued first, so their views spread over the whole run and run beside the short pages. Queued last and taken three at a time, three phone views of /_states ran together and each took more
   than 25 minutes, where one alone takes 5.5 (scratch timing, 15 November 2026). Every view and check is unchanged. */
const heavy = r => /^\/_states/.test(r.path);
const jobs = [];
for (const route of [...list.filter(heavy), ...list.filter(r => !heavy(r))]) for (const [width, height] of viewports) for (const theme of THEMES) jobs.push({ route, width, height, theme });
const total = jobs.length, running = new Set();
let done = 0;
const lane = r => (heavy(r) ? '/_states*' : r.path);
const take = () => { const i = jobs.findIndex(j => !running.has(lane(j.route))); return i < 0 ? (jobs.length ? 'wait' : null) : jobs.splice(i, 1)[0]; };
async function worker() {
  for (;;) {
    const job = take();
    if (job === null) return;
    if (job === 'wait') { await new Promise(r => setTimeout(r, 500)); continue; }
    const { route, width, height, theme } = job;
    running.add(lane(route));
    const view = `${width}x${height} ${theme}`;
    /* A view that is still running after VIEW_LIMIT minutes is a failure, not a wait: on 13 November 2026 a browser tab
       crashed on /_states-admin and the run sat at 2,820 of 2,832 views for seven hours. */
    let ctxOf, limitTimer;
    const limit = new Promise((_, reject) => { limitTimer = setTimeout(() => reject(new Error(`still running after ${VIEW_LIMIT} minutes`)), VIEW_LIMIT * 60000); });
    const work = (async () => {
      const { ctx, page } = await open(browser, origin, route, { width, height, theme }); ctxOf = ctx;
      /* On a laptop or larger screen (at least 1024 by 650), the first screen holds the hero's main action (owner, 26 October
         2026: sections must sit correctly in a laptop's screen). Measured before the reveals scroll the page. */
      if (width >= 1024 && height >= 650) {
        const fold = await page.evaluate(() => { /* The hero's actions: the first group of hero buttons that starts on the first screen (a page with no hero at its top, such as /_states, has none). */
        const a = [...document.querySelectorAll('main [data-hero-ctas]')].filter(g => g.getBoundingClientRect().top < innerHeight).flatMap(g => [...g.querySelectorAll('a, button')]).find(x => x.getBoundingClientRect().height > 0); return a ? { bottom: Math.round(a.getBoundingClientRect().bottom), H: innerHeight, label: a.textContent.trim().slice(0, 40) } : null; });
        if (fold && fold.bottom > fold.H) fail('first-screen', route.name, view, `the hero's action "${fold.label}" ends at ${fold.bottom}px, below a ${fold.H}px screen`);
      }
      await revealAll(page, height);
      await page.evaluate(settleImages);
      for (const f of await page.evaluate(pageChecks)) fail(f.check, route.name, view, f.detail);
      await page.addScriptTag({ content: AXE });
      const violations = await page.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }, resultTypes: ['violations'] })).violations.map(v => `${v.id} (${v.impact}): ${v.nodes.length} node(s), first: ${String(v.nodes[0].target[0]).slice(0, 80)}`));
      for (const v of violations) fail('axe', route.name, view, v);
      await ctx.close();
    })();
    work.catch(() => {}); /* if the limit wins, the abandoned view may still fail later; that must not stop the run */
    try { await Promise.race([work, limit]); }
    catch (e) { fail('page-load', route.name, view, String(e.message).slice(0, 160)); await ctxOf?.close().catch(() => {}); }
    finally { clearTimeout(limitTimer); running.delete(lane(route)); }
    if (++done % 20 === 0 || done === total) console.log(`  ${done}/${total} views`);
  }
}
await Promise.all([worker(), worker(), worker()]);

// 4. Keyboard walk: every focus stop needs a real outline (CLAUDE.md 2.1). Once per route, desktop, both themes.
for (const route of list) for (const theme of quick ? ['light'] : THEMES) {
  try {
    const { ctx, page } = await open(browser, origin, route, { width: 1280, height: 720, theme });
    const seen = new Set();
    for (let i = 0; i < 90; i++) {
      await page.keyboard.press('Tab'); await page.waitForTimeout(40);
      let f = await page.evaluate(focusProbe); if (!f) continue;
      // A scroll-revealed element can still be fading in when it takes focus; give it time before judging it invisible.
      if (f.invisible) { await page.waitForTimeout(700); f = await page.evaluate(focusProbe); if (!f) continue; }
      if (seen.has(f.key)) { if (seen.size > 3) break; continue; } seen.add(f.key);
      if (f.invisible) fail('focus-invisible-control', route.name, `1280x720 ${theme}`, `"${f.label}" in ${f.where} takes focus but is not visible`);
      else if (!f.outline) fail('focus-outline', route.name, `1280x720 ${theme}`, `"${f.label}" in ${f.where} has no outline when focused`);
    }
    await ctx.close();
  } catch (e) { fail('focus-walk', route.name, `1280x720 ${theme}`, String(e.message).slice(0, 160)); }
}
await browser.close(); server.close();

// 5. The measured sections of the verification pass (scripts/quality/verify.mjs), part of the gate since 1 November 2026
//    (the owner: "complete everything"; docs/VERIFICATION_REPORT.md section 5 item 17): the contrast of every text node
//    in both themes at rest and of links and buttons on hover and on keyboard focus (CLAUDE.md 2.2); 200% and 400% zoom
//    and the WCAG text-spacing override (2.1); the first view at 1280x720 and 390x844, who, what level and one action
//    (2.8). Every finding is a failure. Lighthouse stays in `npm run perf`: its numbers swing with the machine
//    (docs/PERFORMANCE.md), so they are read, not gated. The quick run, for use while working, leaves this step out.
if (target === 'dist' && !quick) {
  console.log('\n[5/6] contrast, zoom and text spacing, first view (verify.mjs)');
  const t5 = Date.now();
  const ok = run('node scripts/quality/verify.mjs --dir=dist --only=contrast,zoom,fold');
  const file = path.join(ROOT, 'reports/verify/verify-contrast-zoom-fold.json');
  if (!ok || !fs.existsSync(file)) fail('verify', '-', '-', 'verify.mjs did not finish; see the output above');
  else for (const [name, s] of Object.entries(JSON.parse(fs.readFileSync(file, 'utf8')).sections)) for (const f of s.findings || []) fail(`verify-${name}`, String(f).split(' ')[0], '-', String(f));
  console.log(`  step 5 took ${elapsed(t5)}`);
}

// 6. Phones and tablets by touch (scripts/quality/check-mobile.mjs; part of the gate since 16 November 2026, after the second
//    mobile review found it run only by hand, L-74): every public route on three emulated touch devices with the page
//    checks, axe and the space between targets, a pass at the system text size of 130%, then the touch tests (menu,
//    keyboard, swipes, rotation, preview, responsiveness from taps, the accessibility tree, Arabic pages, fades, slow 4G,
//    blocked pictures, JavaScript off). The quick run sweeps the key routes only. Every failure there is a failure here.
if (target === 'dist') {
  console.log(`\n[6/6] phones and tablets by touch (check-mobile.mjs${quick ? ' --quick' : ''})`);
  const t6 = Date.now(), file = path.join(ROOT, 'reports/mobile/report.json');
  fs.rmSync(file, { force: true });
  const ok = run(`node scripts/quality/check-mobile.mjs${quick ? ' --quick' : ''}`);
  if (!fs.existsSync(file)) fail('mobile', '-', '-', 'check-mobile.mjs did not finish; see the output above');
  else {
    const r = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const f of r.fails) fail('mobile', String(f).split(':')[0], '-', String(f));
    if (!ok && !r.fails.length) fail('mobile', '-', '-', 'check-mobile.mjs ended with an error; see the output above');
  }
  console.log(`  step 6 took ${elapsed(t6)}`);
}
// 6b. The admin on a phone (check-admin-mobile.mjs), when a site with the admin is running and named: the admin needs a server
//     and its database, which this static build has not. Set ADMIN_ORIGIN (for example http://localhost:4323 from
//     serve-production.mjs) with ADMIN_EMAIL and ADMIN_PASSWORD in .env.local; without ADMIN_ORIGIN the step says it was not run.
if (target === 'dist' && process.env.ADMIN_ORIGIN) {
  console.log(`\n[6b] the admin on a phone (check-admin-mobile.mjs against ${process.env.ADMIN_ORIGIN})`);
  const file = path.join(ROOT, 'reports/mobile/admin-report.json'); fs.rmSync(file, { force: true });
  const ok = run(`node scripts/quality/check-admin-mobile.mjs --origin=${process.env.ADMIN_ORIGIN}`);
  if (!fs.existsSync(file)) fail('admin-mobile', '-', '-', 'check-admin-mobile.mjs did not finish; see the output above');
  else { const r = JSON.parse(fs.readFileSync(file, 'utf8')); for (const f of r.fails) fail('admin-mobile', String(f).split(':')[0], '-', String(f)); if (!ok && !r.fails.length) fail('admin-mobile', '-', '-', 'check-admin-mobile.mjs ended with an error'); }
} else if (target === 'dist') console.log('\n[6b] the admin on a phone: not run (set ADMIN_ORIGIN to a running site with the admin)');
report();

function report() {
  const dir = path.join(ROOT, 'reports/quality'); fs.mkdirSync(dir, { recursive: true });
  const pending = [...(target === 'dist' && !process.env.ADMIN_ORIGIN ? ['the admin on a phone (step 6b; set ADMIN_ORIGIN to a running site with the admin)'] : []), 'hover states', 'JavaScript-off and blocked-host runs on every page (step 6 covers four and three pages on a phone)', 'stress fixtures on /_states', 'typography scale and measure', 'link check', 'Lighthouse budgets', 'lint rules (no raw colours, no physical properties)'];
  fs.writeFileSync(path.join(dir, `${target}${quick ? '-quick' : ''}.json`), JSON.stringify({ target, quick, date: new Date().toISOString(), failures, notYetWired: pending }, null, 1));
  const byCheck = {};
  for (const f of failures) (byCheck[f.check] = byCheck[f.check] || []).push(f);
  console.log('\n================ quality report ================');
  for (const [check, items] of Object.entries(byCheck).sort((a, b) => b[1].length - a[1].length)) {
    const distinct = [...new Set(items.map(i => `${i.route}: ${i.detail}`))];
    console.log(`\n${check}: ${items.length} failure(s), ${distinct.length} distinct`);
    distinct.slice(0, 6).forEach(d => console.log('  - ' + d));
    if (distinct.length > 6) console.log(`  … ${distinct.length - 6} more in reports/quality/`);
  }
  console.log(`\nNot yet wired into this command (planned in docs/IMPLEMENTATION_PLAN.md section 6): ${pending.join('; ')}.`);
  console.log(`\nThe run took ${elapsed(started)}.`);
  console.log(failures.length ? `\nFAILED: ${failures.length} failure(s) across ${Object.keys(byCheck).length} check(s).` : '\nPASSED: 0 failures in the checks that are wired.');
  process.exit(failures.length ? 1 : 0);
}
