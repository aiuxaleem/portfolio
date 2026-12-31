// Behaviour test for the file a project or a case study offers for download (ui/file-download.astro, L-150). Run after a
// quality build (QUALITY_BUILD=1, so the fixtures and /_states are there):   node scripts/quality/check-downloads.mjs
// It reads the content files for every entry with a download, so a new one is tested without being added here.
// --dir=<folder> serves another build. Must end with PASSED.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, serve, launch, arg } from '../lib.mjs';

const dir = path.resolve(ROOT, arg('dir', 'dist'));
const PORT = 4486, O = `http://127.0.0.1:${PORT}`;
const failures = [], notes = [];
const fail = (where, what) => { failures.push(`${where}: ${what}`); console.log(`  FAIL ${where}: ${what}`); };
const ok = (where, what) => console.log(`  ok   ${where}: ${what}`);
const sizeLabel = bytes => (bytes < 1024 ? `${bytes}\u00A0B` : bytes < 1048576 ? `${Math.max(1, Math.round(bytes / 1024))}\u00A0KB` : `${(bytes / 1048576).toFixed(1)}\u00A0MB`);

/* Every entry that names a download: its page on each of the three sites, the file, and the button's words. */
const entries = [];
for (const [folder, base] of [['projects', 'work'], ['case-studies', 'case-studies']]) {
  for (const f of fs.readdirSync(path.join(ROOT, 'src/content', folder)).filter(n => n.endsWith('.mdx'))) {
    const head = fs.readFileSync(path.join(ROOT, 'src/content', folder, f), 'utf8').split(/^---\s*$/m)[1] || '';
    const m = /^download:\s*\r?\n\s+label:\s*(.+?)\s*\r?\n\s+file:\s*(\S+)\s*$/m.exec(head);
    if (!m || /^draft:\s*true/m.test(head)) continue;
    const slug = f.replace(/\.mdx$/, ''), fixture = /^fixture:\s*true/m.test(head);
    for (const site of fixture ? [''] : ['', '/job', '/clients']) entries.push({ route: `${site}/${base}/${slug}`, label: m[1].replace(/^["']|["']$/g, ''), file: m[2], fixture });
  }
}
if (!entries.some(e => !e.fixture)) fail('content', 'no published project or case study has a download');

const server = await serve(dir, PORT);
const browser = await launch();
try {
  for (const e of entries) {
    const onDisk = path.join(dir, ...e.file.split('/').filter(Boolean));
    if (!fs.existsSync(onDisk)) { fail(e.route, `${e.file} is not in the build`); continue; }
    const bytes = fs.statSync(onDisk).size, size = sizeLabel(bytes), ext = path.extname(e.file).slice(1).toLowerCase();
    for (const [w, h, theme] of [[1280, 720, 'dark'], [320, 568, 'light']]) {
      const where = `${e.route} ${w}px ${theme}`;
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: theme, reducedMotion: 'reduce', acceptDownloads: true });
      const page = await ctx.newPage();
      const res = await page.goto(`${O}${e.route}?theme=${theme}`, { waitUntil: 'load' });
      if (!res || res.status() !== 200) { fail(where, `the page answered ${res?.status()}`); await ctx.close(); continue; }
      await page.evaluate(() => document.fonts.ready);
      const link = page.locator('main [data-file-download] a[download]');
      if (await link.count() !== 1) { fail(where, `${await link.count()} download buttons, expected 1`); await ctx.close(); continue; }
      const f = await link.evaluate(a => {
        const r = a.getBoundingClientRect(), note = a.parentElement.querySelector('.file-download-note'), nr = note.getBoundingClientRect();
        const head = a.closest('[data-article-head]');
        return { href: a.getAttribute('href'), download: a.getAttribute('download'), text: a.textContent.replace(/\s+/g, ' ').trim(), w: r.width, h: r.height, left: r.left, right: r.right,
          note: note.textContent.trim(), noteHidden: note.getAttribute('aria-hidden'), noteLeft: nr.left, noteRight: nr.right, noteLines: note.getClientRects().length,
          inHead: !!head, vw: document.documentElement.clientWidth, scrollW: document.documentElement.scrollWidth, icon: !!a.querySelector('svg[aria-hidden="true"]') };
      });
      const spoken = ext === 'pdf' ? 'a PDF file' : ext === 'zip' ? 'a zip file' : ext === 'md' ? 'a Markdown file' : `a .${ext} file`;
      const short = ext === 'pdf' ? 'PDF' : ext === 'zip' ? 'ZIP' : ext === 'md' ? 'Markdown' : ext.toUpperCase();
      const name = `${e.label}, ${spoken}, ${size}`.replace(/\s+/g, ' '); // read as the page's text is read below: any white space as one space
      if (f.href !== e.file) fail(where, `href ${f.href}, expected ${e.file}`);
      if (f.download !== path.basename(e.file)) fail(where, `download="${f.download}", expected ${path.basename(e.file)}`);
      if (f.text !== name) fail(where, `the button's name is "${f.text}", expected "${name}"`);
      if (f.note !== `${short}\u00A0·\u00A0${size}`) fail(where, `the note reads "${f.note}", expected "${short} · ${size}"`);
      if (f.noteHidden !== 'true') fail(where, 'the note is read out as well as the name');
      if (!f.icon) fail(where, 'no decorative icon in the button');
      if (!f.inHead) fail(where, 'the button is not in the page head');
      if (f.h < 44) fail(where, `the button is ${f.h.toFixed(1)} px tall, under 44`);
      if (f.left < -0.5 || f.right > f.vw + 0.5 || f.noteRight > f.vw + 0.5) fail(where, `the button or its note runs off the screen (${f.left.toFixed(0)} to ${Math.max(f.right, f.noteRight).toFixed(0)} of ${f.vw})`);
      if (f.scrollW > f.vw + 1) fail(where, `the page scrolls sideways (${f.scrollW} of ${f.vw})`);
      if (f.noteLines !== 1) fail(where, `the note is on ${f.noteLines} lines`);
      /* Keyboard: the button takes focus and shows it. */
      await link.focus();
      const focus = await link.evaluate(a => { const s = getComputedStyle(a); return { active: document.activeElement === a, outline: `${s.outlineStyle} ${s.outlineWidth}`, visible: a.matches(':focus-visible') }; });
      if (!focus.active || !focus.visible || /^none|0px$/.test(focus.outline)) fail(where, `focus is not shown (${JSON.stringify(focus)})`);
      /* Enter downloads the file under its own name, and the file is the one in the build. */
      if (w === 1280) {
        const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 15000 }), page.keyboard.press('Enter')]);
        const saved = await dl.path();
        const got = fs.readFileSync(saved);
        if (dl.suggestedFilename() !== path.basename(e.file)) fail(where, `saved as ${dl.suggestedFilename()}`);
        if (got.length !== bytes) fail(where, `the download is ${got.length} bytes, the file ${bytes}`);
        if (ext === 'pdf' && got.subarray(0, 5).toString() !== '%PDF-') fail(where, 'the download is not a PDF');
        if (page.url().split('?')[0] !== `${O}${e.route}`) fail(where, `the page left for ${page.url()}`);
      }
      ok(where, `"${f.text}", ${f.w.toFixed(0)} x ${f.h.toFixed(0)} px, note "${f.note}"`);
      await ctx.close();
    }
  }

  /* The same button and file on a project's page and on its case study. */
  for (const site of ['', '/job', '/clients']) {
    const pair = entries.filter(e => !e.fixture && e.route.startsWith(`${site}/`) && (site || !/^\/(job|clients)\//.test(e.route)) && /portfolio-rebuild$/.test(e.route));
    if (pair.length !== 2 || pair[0].file !== pair[1].file || pair[0].label !== pair[1].label) fail(`${site || '/'} portfolio-rebuild`, `the project and the case study do not offer the same file with the same words (${JSON.stringify(pair.map(p => [p.route, p.label, p.file]))})`);
    else ok(`${site || '/'} portfolio-rebuild`, 'the project and the case study offer the same file with the same words');
  }

  /* JavaScript off: the link is there all the same. */
  { const e = entries.find(x => !x.fixture);
    if (e) { const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, javaScriptEnabled: false }); const page = await ctx.newPage(); await page.goto(`${O}${e.route}`, { waitUntil: 'load' });
      const n = await page.locator(`main [data-file-download] a[download][href="${e.file}"]`).count();
      if (n !== 1) fail(`${e.route} without JavaScript`, `${n} download links`); else ok(`${e.route} without JavaScript`, 'the link is there');
      await ctx.close(); } }

  /* A page without a download has no button and no empty row in its head. */
  { const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }); const page = await ctx.newPage();
    for (const route of ['/case-studies/colaberry-design-system', '/work/stress-fixture']) {
      await page.goto(`${O}${route}`, { waitUntil: 'load' });
      const f = await page.evaluate(() => ({ buttons: document.querySelectorAll('[data-file-download]').length, emptyRows: [...document.querySelectorAll('[data-article-head] [data-hero-ctas]')].filter(r => !r.children.length).length }));
      if (f.buttons || f.emptyRows) fail(route, `${f.buttons} download buttons and ${f.emptyRows} empty rows on a page without a download`); else ok(route, 'no button and no empty row');
    }
    await ctx.close(); }

  /* /_states: in each theme five buttons (two sizes, three stress labels) and nothing for the file that is not there; a
     120-character label wraps inside a 320 px column, and the note stays whole. */
  if (fs.existsSync(path.join(dir, '_states.html'))) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' }); const page = await ctx.newPage();
    await page.goto(`${O}/_states`, { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready);
    const f = await page.evaluate(() => {
      const all = [...document.querySelectorAll('[data-file-download]')];
      return { count: all.length, missing: document.querySelectorAll('a[href="/a-file-that-is-not-there.pdf"]').length,
        boxes: all.map(b => { const a = b.querySelector('a'), col = b.parentElement.getBoundingClientRect(), r = a.getBoundingClientRect(), n = b.querySelector('.file-download-note').getBoundingClientRect(); return { over: Math.max(r.right, n.right) - col.right, lines: Math.round(r.height), clipped: a.scrollWidth > a.clientWidth + 1 || a.scrollHeight > a.clientHeight + 1, noteLines: b.querySelector('.file-download-note').getClientRects().length }; }) };
    });
    if (f.count !== 10) fail('/_states', `${f.count} download buttons, expected 10 (five in each theme)`);
    if (f.missing) fail('/_states', 'the file that is not there has a link');
    const bad = f.boxes.filter(b => b.over > 0.5 || b.clipped || b.noteLines !== 1);
    if (bad.length) fail('/_states', `${bad.length} buttons run out of their column, clip their words or break their note: ${JSON.stringify(bad)}`);
    if (!failures.some(x => x.startsWith('/_states'))) ok('/_states', `10 buttons, none for the missing file, tallest ${Math.max(...f.boxes.map(b => b.lines))} px (the 120-character label, wrapped)`);
    await ctx.close();
  } else notes.push('/_states is not in this build (a production build), so its states were not tested');
} finally {
  await browser.close();
  server.close();
}
for (const n of notes) console.log(`  note ${n}`);
console.log(failures.length ? `\nFAILED: ${failures.length} failure(s)` : '\nPASSED: 0 failures');
process.exit(failures.length ? 1 : 0);
