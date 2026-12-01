const puppeteer = require('/home/hatch/workspace/tools/npm-global/lib/node_modules/hyperframes/node_modules/puppeteer-core');
const fs = require('fs');
const path = require('path');

const DIR = '/home/hatch/workspace/panggung-2d-ep03-indragiri-ai';
const FRAMES_DIR = path.join(DIR, 'frames');
const FPS = 30, DUR = 53.0, TOTAL = Math.round(FPS * DUR);
const ONLY = process.argv[2] ? process.argv[2].split(',').map(Number) : null;

(async () => {
  fs.mkdirSync(FRAMES_DIR, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: '/home/hatch/.cache/puppeteer/chrome/linux-157.0.8103.50/chrome-linux64/chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--force-color-profile=srgb'],
    defaultViewport: { width: 540, height: 960, deviceScaleFactor: 1 },
  });
  const page = await browser.newPage();
  page.on('pageerror', e => console.error('PAGE ERROR:', e.message));
  await page.goto('http://127.0.0.1:8945/index.html', { waitUntil: 'networkidle0', timeout: 60000 });
  await page.waitForFunction(() => window.__ready === true && window.__subsReady === true, { timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);
  const start = Date.now();
  for (let f = 0; f < TOTAL; f++) {
    if (ONLY && !ONLY.includes(f)) continue;
    const t = f / FPS;
    await page.evaluate(tt => window.renderFrame(tt), t);
    await page.evaluate(() => new Promise(r => requestAnimationFrame(r)));
    await page.screenshot({ path: path.join(FRAMES_DIR, `f${String(f).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 88 });
    if (f % 150 === 0) console.log(`frame ${f}/${TOTAL} (${((Date.now() - start) / 1000).toFixed(0)}s)`);
  }
  await browser.close();
  console.log('CAPTURE DONE');
})().catch(e => { console.error('FAILED:', e); process.exit(1); });
