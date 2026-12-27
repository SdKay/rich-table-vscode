// Playwright is not a dependency of this project (it brings a browser): it is taken from where the script is run.
import { createRequire } from 'node:module';
const { chromium } = createRequire(process.cwd() + '/')('playwright');
const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 760, height: 360 } });
await page.goto('file://' + new URL('../../check/light.html', import.meta.url).pathname + '');
await page.waitForSelector('.rich-table-embed table');
await page.locator('.bt-sheet-tab', { hasText: 'Veg' }).click();
await page.waitForFunction(() => document.querySelector('tbody td')?.textContent === 'leek');
const count = () => page.evaluate(() => ({ active: document.querySelector('.bt-sheet-tab-active')?.textContent, tables: document.querySelectorAll('.rich-table-embed table').length, listeners: window.__l ?? null }));
console.log('on Veg      :', JSON.stringify(await count()));
await page.evaluate(() => window.dispatchEvent(new Event('vscode.markdown.updateContent')));
await page.waitForTimeout(500);
console.log('after update:', JSON.stringify(await count()));
await b.close();
