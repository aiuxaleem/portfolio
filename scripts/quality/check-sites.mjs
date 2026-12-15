// Behaviour test for the three connected websites (docs/SITES.md): on each, the website switch (layout/site-picker.astro,
// folded into the header's island in L-131) names all three, links to the other two and marks its own, at a wide screen in
// the header (opened by a click, and by the Down arrow from its button) and on a phone at the top of the menu; the header
// stays in view after a scroll; the header's "Let's talk", on every page but Contact, leads to that website's contact page;
// /v2 (the ended A/B test) goes Home.
// Against a production build (default: dist, where the websites are /job and /clients) or the live sites (--live).
// node scripts/quality/check-sites.mjs [--live]
import { launch, serve, arg } from '../lib.mjs';
const live = arg('live', false) !== false;
const MAIN = 'https://aiuxaleem-portfolio-app.vercel.app', JOB = 'https://aiuxaleem-job.vercel.app', CLIENTS = 'https://aiuxaleem-clients.vercel.app'; // src/lib/sites.ts
const server = live ? null : await serve('dist', 4554);
const local = 'http://127.0.0.1:4554';
const sites = live
  ? [{ key: 'main', home: MAIN + '/', contact: '/contact' }, { key: 'job', home: JOB + '/', contact: '/contact' }, { key: 'clients', home: CLIENTS + '/', contact: '/contact' }]
  : [{ key: 'main', home: local + '/', contact: '/contact' }, { key: 'job', home: local + '/job', contact: '/contact' }, { key: 'clients', home: local + '/clients', contact: '/contact' }];
const browser = await launch(); const fails = []; const fail = m => fails.push(m);
for (const [w, h] of [[1280, 800], [360, 740]]) {
  const p = await (await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })).newPage();
  for (const s of sites) {
    await p.goto(s.home, { waitUntil: 'load' });
    const at = `${s.key} at ${w}px`;
    const talk = await p.evaluate(() => { const a = document.querySelector('[data-hdr-talk] a, [data-site-header] a.ui-button-secondary'); return a ? { text: a.textContent.trim(), href: a.getAttribute('href') } : null; });
    /* Wide: the switch is in the header; a click opens its card. Phone: the menu opens, and the switch is its first row. */
    const wide = await p.evaluate(() => { const b = document.querySelector('[data-site-header] [data-site-picker] .nav-group-button'); return !!b && b.getBoundingClientRect().width > 0; });
    if (wide) await p.click('[data-site-header] [data-site-picker] .nav-group-button');
    else { await p.click('[data-menu-open]'); }
    await p.waitForTimeout(400);
    const bar = await p.evaluate(() => {
      const nav = [...document.querySelectorAll('[data-site-picker]')].find(n => n.getBoundingClientRect().width > 0 && n.querySelector('a')?.getBoundingClientRect().width > 0); if (!nav) return null;
      const links = [...nav.querySelectorAll('a')].map(a => ({ href: a.getAttribute('href'), text: a.innerText.trim(), current: a.getAttribute('aria-current'), box: a.getBoundingClientRect().toJSON() }));
      return { name: nav.getAttribute('aria-label'), links };
    });
    if (!bar) { fail(`${at}: no website switch ${wide ? 'opens in the header' : 'in the menu'}`); continue; }
    if (bar.links.length !== 3) fail(`${at}: the switch has ${bar.links.length} links, not 3`);
    const current = bar.links.filter(l => l.current === 'true');
    if (current.length !== 1) fail(`${at}: ${current.length} links marked current`);
    const others = { main: [JOB, CLIENTS], job: [MAIN, CLIENTS], clients: [MAIN, JOB] }[s.key];
    for (const o of others) if (!bar.links.some(l => (l.href || '').replace(/\/$/, '') === o)) fail(`${at}: no link to ${o}`);
    if (bar.links.some(l => l.box.height < 44 || l.box.width < 44)) fail(`${at}: a link in the switch is smaller than 44 by 44`);
    if (bar.links.some(l => l.box.right > w + 1 || l.box.left < -1)) fail(`${at}: a link in the switch runs off the screen`);
    if (!talk || talk.text !== "Let's talk" || talk.href !== s.contact) fail(`${at}: the header button is ${JSON.stringify(talk)}, not "Let's talk" to ${s.contact}`);
    if (wide) {
      /* The keyboard: Escape closes the card; Down from the button opens it on its first website (site-chrome.ts). */
      await p.keyboard.press('Escape'); await p.waitForTimeout(200);
      await p.focus('[data-site-header] [data-site-picker] .nav-group-button'); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(300);
      const kb = await p.evaluate(() => { const a = document.activeElement; const nav = a?.closest('[data-site-picker]'); return { inSwitch: !!nav, first: !!nav && nav.querySelector('a') === a, open: nav?.querySelector('.nav-group-button')?.getAttribute('aria-expanded') }; });
      if (!kb.inSwitch || !kb.first || kb.open !== 'true') fail(`${at}: Down from the switch did not open it on its first website (${JSON.stringify(kb)})`);
      await p.keyboard.press('Escape');
    } else await p.keyboard.press('Escape');
    await p.waitForTimeout(200);
    /* The header floats in view all the way down the page, so the switch is always one click away. */
    await p.evaluate(() => window.scrollTo(0, 600)); await p.waitForTimeout(300);
    const hdr = await p.evaluate(() => { const r = document.querySelector('[data-site-header] .hdr-island')?.getBoundingClientRect(); return r ? { top: r.top, bottom: r.bottom } : null; });
    if (!hdr || hdr.top < 0 || hdr.bottom > h) fail(`${at}: the header is out of view after a scroll (${JSON.stringify(hdr)})`);
  }
  await p.context().close();
}
/* Every page but Contact has "Let's talk" in its header, to its own website's contact form. */
{
  const pages = { main: ['case-studies', 'work', 'about', 'services', 'resume', 'resources', 'ai-tools', 'videos', 'read'], job: ['case-studies', 'work', 'experience', 'resume'], clients: ['case-studies', 'work', 'resources', 'ai-tools', 'about'] };
  const p = await (await browser.newContext({ viewport: { width: 1280, height: 800 } })).newPage();
  for (const s of sites) for (const route of pages[s.key]) {
    await p.goto(`${s.home.replace(/\/$/, '')}/${route}`, { waitUntil: 'load' });
    // A page may rewrite its own address once loaded (Read keeps its section in it); read the header after it settles.
    const read = () => p.evaluate(() => { const a = document.querySelector('[data-hdr-talk] a'); return a && !a.closest('[aria-hidden="true"]') ? { text: a.textContent.trim(), href: a.getAttribute('href') } : null; });
    const talk = await read().catch(async () => { await p.waitForLoadState('load'); return read(); });
    if (!talk || talk.text !== "Let's talk" || talk.href !== s.contact) fail(`${s.key} /${route}: the header button is ${JSON.stringify(talk)}`);
  }
  await p.context().close();
}
if (live) {
  const p = await browser.newPage(); const res = await p.goto(MAIN + '/v2', { waitUntil: 'load' });
  if (new URL(p.url()).pathname !== '/' || res?.status() !== 200) fail(`/v2 did not lead Home (${p.url()})`);
}
await browser.close(); server?.close();
console.log(fails.length ? `FAILED:\n  - ${fails.join('\n  - ')}` : `PASSED: the website switch and "Let's talk" on all three websites, at two widths${live ? ', and /v2 leads Home' : ''}.`);
process.exit(fails.length ? 1 : 0);
