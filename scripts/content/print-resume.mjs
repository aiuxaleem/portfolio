// Prints the site's /resume page to public/resume.pdf, so the resume file says exactly what the site says (L-110: the
// usability testers' first doubt was a PDF whose facts disagreed with the site). Run it after a production build whenever
// the resume content changes:   npm run build && node scripts/content/print-resume.mjs
// The PDF is A4 in the light theme, tagged (headings, lists and links read by screen readers and applicant tracking systems),
// with bookmarks from the headings. The site's header, footer, buttons and skip link are left out; nothing else is changed.
// --origin=<url> prints from a running site instead of dist/; --out=<file> writes somewhere else (for a draft to review).
import path from 'node:path';
import { ROOT, serve, launch, arg } from '../lib.mjs';

const out = path.resolve(ROOT, arg('out', 'public/resume.pdf'));
let origin = arg('origin', '');
let server;
if (!origin) { server = await serve('dist', 4347); origin = 'http://127.0.0.1:4347'; }

const browser = await launch();
try {
  const ctx = await browser.newContext({ colorScheme: 'light', reducedMotion: 'reduce', viewport: { width: 900, height: 1200 } });
  await ctx.route('**/api/hit', r => r.fulfill({ status: 204 }));
  await ctx.addInitScript(() => { try { localStorage.setItem('theme', 'light'); } catch {} });
  const page = await ctx.newPage();
  const res = await page.goto(origin + '/resume', { waitUntil: 'networkidle' });
  if (!res || res.status() !== 200) throw new Error(`/resume answered ${res?.status()} at ${origin}`);
  /* The PDF's title, as a reader's PDF app shows it: the name and the role, as the page's heading and first line say them. */
  await page.evaluate(() => {
    document.documentElement.dataset.theme = 'light';
    const name = document.querySelector('main h1')?.textContent.trim(), role = document.querySelector('main h1 ~ p')?.textContent.trim().split('.')[0];
    if (!name || !role) throw new Error('the resume heading or its first line was not found');
    document.title = `${name}, ${role}, resume`;
  });
  await page.addStyleTag({ content: `
    [data-site-header], [data-site-footer], [data-site-switch], .skip-link, [class*="skip"], .ui-button, a.button, dialog { display: none !important; }
    main { padding-top: 0 !important; }
    .cory-visually-hidden { display: none !important; }
    * { animation: none !important; transition: none !important; }
  ` });
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  await page.waitForTimeout(500);
  const links = await page.locator('main a[href]').evaluateAll(as => as.filter(a => a.getClientRects().length).map(a => a.href).filter(h => /^https?:\/\/(localhost|127\.0\.0\.1)/.test(h)));
  if (links.length) throw new Error(`/resume links to the local server, which would end up in the PDF: ${links.join(', ')}`);
  await page.pdf({ path: out, format: 'A4', printBackground: true, margin: { top: '14mm', bottom: '14mm', left: '12mm', right: '12mm' }, tagged: true, outline: true });
  console.log(`Printed ${origin}/resume to ${path.relative(ROOT, out)}`);
} finally {
  await browser.close();
  server?.close();
}
