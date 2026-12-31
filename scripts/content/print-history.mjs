// Prints the owner's "Portfolio rebuild history" page (a Claude artifact; its source is kept in reports/site-history/:
// index.html and img/) to public/downloads/portfolio-rebuild-history.pdf, the file the portfolio-rebuild project and case
// study offer for download (L-150). Run it whenever that page changes:   node scripts/content/print-history.mjs
// The PDF is A4 in the light theme, tagged, with bookmarks from the headings and page numbers. The words and pictures are the
// page's own. Only what a sheet of paper cannot do is laid out again: the sideways filmstrip becomes a grid, the two
// scrolling full-page pictures become strips at one scale, the months of the change log are open, the pictures are no longer
// links, and two phrases that tell a reader to scroll or to open something are left out.
// --in=<folder> reads another copy of the page; --out=<file> writes somewhere else (for a draft to review).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { ROOT, serve, launch, arg } from '../lib.mjs';

const src = path.resolve(ROOT, arg('in', 'reports/site-history'));
const out = path.resolve(ROOT, arg('out', 'public/downloads/portfolio-rebuild-history.pdf'));
if (!fs.existsSync(path.join(src, 'index.html'))) throw new Error(`No index.html in ${src}. Save the artifact's files there first (index.html and img/).`);

/* A working copy: the page, the site's own two typefaces in place of the request to Google Fonts, and every picture as a
   JPEG no wider than 1120 px. The browser stores a JPEG in the PDF as it is and any other format without compression, so
   the same pictures as WebP made a file several times the size. */
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'history-pdf-'));
fs.mkdirSync(path.join(work, 'img'));
fs.mkdirSync(path.join(work, 'fonts'));
const FONTS = { sans: 'plus-jakarta-sans-latin-variable', mono: 'jetbrains-mono-latin-variable' };
const fontFile = stem => { const f = fs.readdirSync(path.join(ROOT, 'public/fonts')).find(n => n.startsWith(stem) && n.endsWith('.woff2')); if (!f) throw new Error(`public/fonts has no ${stem}*.woff2`); fs.copyFileSync(path.join(ROOT, 'public/fonts', f), path.join(work, 'fonts', f)); return f; };
const sans = fontFile(FONTS.sans), mono = fontFile(FONTS.mono);
const pictures = fs.readdirSync(path.join(src, 'img')).filter(f => /\.(webp|png|jpe?g)$/i.test(f));
for (const f of pictures) await sharp(path.join(src, 'img', f)).resize({ width: 1120, withoutEnlargement: true }).flatten({ background: '#ffffff' }).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(work, 'img', f.replace(/\.\w+$/, '.jpg')));
const html = fs.readFileSync(path.join(src, 'index.html'), 'utf8')
  .replace(/<link[^>]+fonts\.(googleapis|gstatic)\.com[^>]*>\s*/g, '')
  .replace(/(src|href)="img\/([\w-]+)\.(webp|png|jpe?g)"/g, '$1="img/$2.jpg"');
fs.writeFileSync(path.join(work, 'index.html'), html);

const PRINT = `
  @font-face { font-family: 'Plus Jakarta Sans'; font-weight: 400 800; src: url(fonts/${sans}) format('woff2'); }
  @font-face { font-family: 'JetBrains Mono'; font-weight: 400 600; src: url(fonts/${mono}) format('woff2'); }
  :root { --page: #FFFFFF; }
  html { scroll-behavior: auto; }
  .jump, .skip, .strip-bar, dialog { display: none !important; }
  .wrap { max-width: none; padding: 0; }
  .mast { padding: 0 0 28px; }
  section { padding: 30px 0 6px; }
  .stats { grid-template-columns: repeat(3, 1fr); }
  .versus, .figs.two { grid-template-columns: 1fr 1fr; gap: 18px 16px; }
  .figs.phone { grid-template-columns: repeat(3, 190px); }
  .shot { cursor: auto; }
  /* The filmstrip as a sheet of frames. */
  .strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px 14px; overflow: visible; padding: 0; margin: 0; }
  .frame { min-width: 0; }
  /* The two whole pages of Home, cut into strips of one width, so both are drawn at one scale. */
  .figs.two.tall { grid-template-columns: 1fr; }
  .slices { display: grid; grid-template-columns: repeat(var(--n), 150px); gap: 10px; }
  .slice { position: relative; overflow: hidden; border: 1px solid var(--line); border-radius: var(--r-sm); background: var(--sunken); }
  .slice img { position: absolute; left: 0; width: 100%; max-width: none; }
  /* A chapter: its number and dates on one line above it. */
  .chapter { grid-template-columns: 1fr; gap: 10px; padding: 26px 0 10px; }
  .rail { position: static; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px; }
  .rail .dates, .rail .count { display: inline; margin: 0; }
  /* The change log: every month open, a table that runs over pages with its head repeated. */
  .month { overflow: visible; }
  .month > summary { pointer-events: none; }
  .month > summary::after, .month[open] > summary::after { content: none; }
  #log { break-before: page; }
  .log th, .log td { padding-block: 6px; }
  .table-wrap, .weeks { overflow: visible; }
  .weeks-grid { min-width: 0; }
  thead { display: table-header-group; }
  /* Nothing is cut in two by the foot of a page, and a heading stays with what it heads. */
  figure, .stat, .rule, .changes li, .gain, tr, .frame, .toc li, .panel li, .weeks, .slices { break-inside: avoid; }
  h1, h2, h3, .sec-head, .rail, .sum, .frame .n, .month > summary, .pair h3 { break-after: avoid; }
  * { animation: none !important; transition: none !important; }
`;

const server = await serve(work, 4349);
const browser = await launch();
try {
  const ctx = await browser.newContext({ colorScheme: 'light', reducedMotion: 'reduce', viewport: { width: 880, height: 1200 } });
  /* The page is printed from its own files alone. */
  await ctx.route(u => !u.href.startsWith('http://127.0.0.1:4349/'), r => r.abort());
  const page = await ctx.newPage();
  const res = await page.goto('http://127.0.0.1:4349/index.html', { waitUntil: 'load' });
  if (!res || res.status() !== 200) throw new Error(`the page answered ${res?.status()}`);
  await page.addStyleTag({ content: PRINT });
  const facts = await page.evaluate(async () => {
    document.documentElement.dataset.theme = 'light';
    /* Words that only make sense on a screen. Each must be found, so a change to the page's wording is noticed here. */
    const drop = (el, words) => { if (!el || !el.innerHTML.includes(words)) throw new Error(`"${words}" was not found on the page`); el.innerHTML = el.innerHTML.replace(words, ''); };
    drop([...document.querySelectorAll('.tall figcaption')].find(c => c.textContent.includes('scroll inside the frame')), ' (scroll inside the frame)');
    drop(document.querySelector('#log .sec-head p:last-child'), " Open a month to read it; the browser's find-in-page also looks inside closed months.");
    document.querySelectorAll('details').forEach(d => { d.open = true; });
    /* A picture is no longer a link: on paper its address would lead nowhere. */
    document.querySelectorAll('a.shot').forEach(a => { const s = document.createElement('span'); s.className = 'shot'; s.append(...a.childNodes); a.replaceWith(s); });
    const imgs = [...document.images].filter(i => i.getAttribute('src')); // not the empty picture of the large view
    imgs.forEach(i => { i.loading = 'eager'; i.removeAttribute('decoding'); });
    await Promise.all(imgs.map(i => (i.complete && i.naturalWidth ? null : new Promise((ok, no) => { i.onload = ok; i.onerror = () => no(new Error(`${i.getAttribute('src')} did not load`)); }))));
    /* The whole-page pictures: strips of at most 1,400 px of the picture each, side by side. */
    document.querySelectorAll('.tall figure').forEach(fig => {
      const img = fig.querySelector('img'), shot = fig.querySelector('.shot');
      const n = Math.ceil(img.naturalHeight / 1400), part = img.naturalHeight / n;
      const row = document.createElement('div'); row.className = 'slices'; row.style.setProperty('--n', String(n));
      for (let k = 0; k < n; k++) {
        const box = document.createElement('div'); box.className = 'slice'; box.style.aspectRatio = `${img.naturalWidth} / ${part}`;
        const piece = img.cloneNode(); piece.removeAttribute('width'); piece.removeAttribute('height'); piece.alt = k ? '' : img.alt;
        piece.style.top = `${-k * 100}%`; piece.style.height = `${n * 100}%`;
        box.append(piece); row.append(box);
      }
      shot.replaceWith(row);
    });
    await document.fonts.ready;
    const fonts = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/['"]/g, ''));
    for (const need of ['Plus Jakarta Sans', 'JetBrains Mono']) if (!fonts.includes(need)) throw new Error(`${need} did not load`);
    const h1 = document.querySelector('h1').textContent.trim();
    document.title = `Portfolio rebuild history: ${h1.charAt(0).toLowerCase()}${h1.slice(1)}`;
    return { pictures: document.querySelectorAll('figure').length, links: [...document.querySelectorAll('a[href]')].filter(a => !a.getAttribute('href').startsWith('#') && a.getClientRects().length).map(a => a.href), title: document.title };
  });
  if (facts.links.length) throw new Error(`the page links outside itself, which would end up in the PDF: ${facts.links.join(', ')}`);
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  await page.waitForTimeout(500);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const foot = '<div style="box-sizing: border-box; width: 100%; padding: 0 12mm; display: flex; justify-content: space-between; font: 7.5px Arial, sans-serif; color: #525A6B;"><span>Portfolio rebuild history · 4 October to 31 December 2026</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>';
  await page.pdf({ path: out, format: 'A4', scale: 0.8, printBackground: true, margin: { top: '13mm', bottom: '16mm', left: '12mm', right: '12mm' }, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: foot, tagged: true, outline: true });
  console.log(`Printed "${facts.title}" to ${path.relative(ROOT, out)}: ${facts.pictures} pictures, ${(fs.statSync(out).size / 1048576).toFixed(1)} MB`);
} finally {
  await browser.close();
  server.close();
  fs.rmSync(work, { recursive: true, force: true });
}
