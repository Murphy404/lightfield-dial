// Optional maintainer check: provide a Playwright module via PLAYWRIGHT_MODULE
// (defaults to 'playwright') and an optional CHROME_EXECUTABLE.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createServer } from 'node:http';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? 'playwright');
const editor = await readFile(new URL('index.html', import.meta.url), 'utf8');
const license = (await readFile(new URL('LICENSE', import.meta.url), 'utf8')).trim();
assert.ok(editor.includes('const license=`' + license + '`;'));

const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(editor);
});
await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROME_EXECUTABLE });
  const context = await browser.newContext({ viewport: { width: 1280, height: 880 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [], external = [];
  context.on('request', req => { if (/^https?:/.test(req.url()) && !req.url().startsWith('http://127.0.0.1:')) external.push(req.url()); });
  context.on('page', p => p.on('pageerror', err => errors.push(err.message)));
  page.on('pageerror', err => errors.push(err.message));
  const url = `http://127.0.0.1:${server.address().port}/`;
  await page.goto(url);
  for (const viewport of [{ width: 390, height: 844 }, { width: 1280, height: 880 }]) {
    await page.setViewportSize(viewport);
    const footer = await page.locator('.project-link').boundingBox();
    assert.ok(footer && footer.x >= 0 && footer.y >= 0 && footer.x + footer.width <= viewport.width && footer.y + footer.height <= viewport.height);
    assert.equal(await page.locator('#export').isVisible(), true);
  }
  const changeSpeed = () => page.locator('#speed').evaluate(input => { input.value = '133'; input.dispatchEvent(new Event('input')); });
  await changeSpeed();
  await page.locator('#save').click();
  await page.reload();
  assert.equal(await page.locator('#speed').inputValue(), '133');
  await page.locator('#reset').click();
  assert.equal(await page.locator('#speed').inputValue(), '100');
  await changeSpeed();
  const pixels = p => p.locator('#field').evaluate(canvas => {
    const copy = document.createElement('canvas');
    copy.width = copy.height = 32;
    const ctx = copy.getContext('2d');
    ctx.drawImage(canvas, 0, 0, 32, 32);
    return Array.from(ctx.getImageData(0, 0, 32, 32).data);
  });
  for (const mode of ['bubbles', 'focus', 'membrane']) {
    await page.locator(`[data-mode=${mode}]`).click();
    assert.equal(await page.locator(`[data-mode=${mode}]`).getAttribute('aria-pressed'), 'true');
    const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#export').click()]);
    assert.equal(download.suggestedFilename(), `lightfield-${mode}.html`);
    const html = await readFile(await download.path(), 'utf8');
    assert.ok(html.includes(license));
    assert.ok(html.includes(`"mode":"${mode}","speed":133`));
    assert.doesNotMatch(html, /localStorage|<aside|<button|data-mode|sanyulab\.com|github|project-link|给它一颗/i);
    const background = await context.newPage();
    await background.setContent(html);
    assert.equal(await background.locator('canvas').count(), 3);
    assert.deepEqual(errors, []);
    const size = p => p.locator('#field').evaluate(c => [innerWidth, innerHeight, c.width, c.height]);
    assert.deepEqual(await size(background), await size(page));
    const editorPixels = await pixels(page), exportPixels = await pixels(background);
    const error = editorPixels.reduce((total, x, i) => total + Math.abs(x - exportPixels[i]), 0) / editorPixels.length;
    assert.ok(error < 2 && exportPixels.some((x, i) => i % 4 === 3 && x > 10), `${mode}: unexpected field rendering (mean channel difference ${error})`);
    await background.keyboard.press('e');
    assert.equal(await background.locator('aside,button,input').count(), 0);
    const still = await pixels(background);
    await background.waitForTimeout(140);
    assert.deepEqual(await pixels(background), still);
    await background.emulateMedia({ reducedMotion: 'no-preference' });
    const beforeMotion = await background.locator('#field').evaluate(canvas => canvas.toDataURL());
    await background.waitForFunction(previous => document.querySelector('#field').toDataURL() !== previous, beforeMotion);
    await background.close();
  }
  if (process.argv.includes('--screenshot')) {
    await page.screenshot({ path: fileURLToPath(new URL('screenshots/local-preview.png', import.meta.url)) });
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(external, []);
  console.log('Passed: serving, save/reset, three standalone downloads, license, canvas parity, motion and no remote requests.');
} finally {
  try { await browser?.close(); } finally { server.close(); }
}
