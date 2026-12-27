// Playwright is not a dependency of this project (it brings a browser): it is taken from where the script is run.
import { createRequire } from 'node:module';
const { chromium } = createRequire(process.cwd() + '/')('playwright');
const b = await chromium.launch();
for (const name of ['light', 'dark']) {
  const page = await b.newPage({ viewport: { width: 760, height: 360 } });
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).split('\n')[0]));
  await page.goto(`file://${new URL(`../../check/${name}.html`, import.meta.url).pathname}`);
  await page.waitForSelector('.rich-table-embed table', { timeout: 6000 }); await page.waitForTimeout(500);
  const before = await page.locator('tbody td').first().innerText();
  await page.locator('.bt-sheet-tab', { hasText: 'Veg' }).click();
  await page.waitForFunction(() => document.querySelector('tbody td')?.textContent === 'leek');
  await page.locator('.bt-sheet-tab', { hasText: 'Fruit' }).click();
  await page.waitForFunction(() => document.querySelector('tbody td')?.textContent === 'apple');
  // what VS Code does after an edit or a theme change
  await page.evaluate(() => window.dispatchEvent(new Event('vscode.markdown.updateContent')));
  await page.waitForTimeout(400);
  const after = await page.evaluate(() => ({ tables: document.querySelectorAll('.rich-table-embed table').length, tabs: document.querySelectorAll('.bt-sheet-tab').length, bg: getComputedStyle(document.querySelector('.bt-render-root')).backgroundColor, color: getComputedStyle(document.querySelector('tbody td')).color }));
  console.log(name, JSON.stringify({ before, ...after, errors }));
  await page.screenshot({ path: new URL(`../../check/${name}.png`, import.meta.url).pathname });
}
await b.close();
