// Behaviour test for /work filters (keyboard only) and screenshots of the project pages. Run after a quality build.
import fs from 'node:fs';
import { serve, launch } from '../lib.mjs';
fs.mkdirSync('reports/projects', { recursive: true });
const server = await serve('dist', 4470); const browser = await launch(); const O = 'http://127.0.0.1:4470'; const out = {};
const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' }); const page = await ctx.newPage();
await page.goto(O + '/work?theme=light', { waitUntil: 'load' }); await page.waitForTimeout(600);
const state = () => page.evaluate(() => ({ count: document.querySelector('[data-result-count]').textContent, visible: [...document.querySelectorAll('[data-project]')].filter(c => !c.closest('li').hidden).map(c => c.querySelector('a').textContent), emptyShown: !document.querySelector('[data-project-empty]').hidden, pressed: [...document.querySelectorAll('.ui-chip[aria-pressed="true"]')].map(c => c.textContent) }));
out.filtersVisibleWithJs = await page.evaluate(() => !document.querySelector('[data-project-filters]').hidden);
out.initial = await state();
// keyboard: Tab until the first chip, press Space, then keep tabbing to a status chip and press Enter
// Chips are found by their data attribute: their text carries a count ("Marketing, 1"), and the status chips are
// In progress and Shipped. Marketing (one shipped project) and In progress together match nothing: the empty state.
// With eight or more topics the topic chips sit in a closed fold (L-137): the walk opens it from the keyboard, as a visitor
// would, when it reaches the fold that holds the chip it is looking for (2 January 2027, L-152: without this the walk never
// reached a topic chip, pressed Enter on a link and left the page).
const focusChip = async sel => { for (let i = 0; i < 40; i++) { await page.keyboard.press('Tab'); if (await page.evaluate(s => document.activeElement.matches('.ui-chip' + s), sel)) return true;
  if (await page.evaluate(s => { const a = document.activeElement, d = a.closest('details'); return a.tagName === 'SUMMARY' && !!d && !d.open && !!d.querySelector('.ui-chip' + s); }, sel)) { await page.keyboard.press('Enter'); await page.waitForTimeout(150); } } return false; };
out.reachedMarketing = await focusChip('[data-filter-tag="Marketing"]'); await page.keyboard.press('Space'); await page.waitForTimeout(150); out.afterMarketing = await state();
out.focusOutlineOnChip = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle + ' ' + getComputedStyle(document.activeElement).outlineWidth);
out.reachedInProgress = await focusChip('[data-filter-status="in-progress"]'); await page.keyboard.press('Enter'); await page.waitForTimeout(150); out.afterMarketingAndInProgress = await state();
await page.screenshot({ path: 'reports/projects/work-empty-1280-light.png' });
// clear filters from the keyboard
for (let i = 0; i < 6; i++) { await page.keyboard.press('Tab'); if (await page.evaluate(() => document.activeElement.hasAttribute('data-clear-filters'))) break; }
out.focusOnClear = await page.evaluate(() => document.activeElement.textContent.trim()); await page.keyboard.press('Enter'); await page.waitForTimeout(150); out.afterClear = await state(); out.focusAfterClear = await page.evaluate(() => document.activeElement.textContent.trim());
await ctx.close();
// JavaScript off: all projects listed, filter bar hidden
{ const c = await browser.newContext({ viewport: { width: 1280, height: 720 }, javaScriptEnabled: false }); const p = await c.newPage(); await p.goto(O + '/work', { waitUntil: 'load' }); out.noJs = await p.evaluate(() => ({ filtersHidden: document.querySelector('[data-project-filters]').hidden, cards: document.querySelectorAll('[data-project]').length })); await c.close(); }
// screenshots
for (const [name, path, w, h, theme] of [['work-1280-light', '/work', 1280, 720, 'light'], ['work-390-dark', '/work', 390, 844, 'dark'], ['project-1280-light', '/work/colaberry-design-system', 1280, 720, 'light'], ['project-390-dark', '/work/freight-design-system', 390, 844, 'dark'], ['project-stress-320-light', '/work/stress-fixture', 320, 568, 'light']]) {
  const c = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: theme, reducedMotion: 'reduce' }); const p = await c.newPage(); await p.goto(O + path + '?theme=' + theme, { waitUntil: 'load' }); await p.waitForLoadState('networkidle').catch(() => {}); await p.waitForTimeout(500); await p.screenshot({ path: `reports/projects/${name}.png`, fullPage: true }); out['overflow ' + name] = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1); await c.close();
}
// equal card heights on the index at 1280
{ const c = await browser.newContext({ viewport: { width: 1280, height: 720 } }); const p = await c.newPage(); await p.goto(O + '/work', { waitUntil: 'load' }); await p.waitForTimeout(500); out.cardHeights1280 = await p.evaluate(() => [...document.querySelectorAll('[data-project]')].map(c => Math.round(c.getBoundingClientRect().top) + ':' + Math.round(c.getBoundingClientRect().height))); await c.close(); }
console.log(JSON.stringify(out, null, 1)); await browser.close(); server.close();
