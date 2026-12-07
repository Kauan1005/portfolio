const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const m = await b.newPage({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  const err = []; m.on('pageerror', (e) => err.push(String(e)));
  await m.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await m.waitForTimeout(3500);
  const r = await m.evaluate(() => { const w = document.querySelector('.nav .kc-wrap').getBoundingClientRect(); return [w.left + w.width / 2, w.top + w.height / 2]; });
  await m.tap('.nav .kc-wrap'); await m.waitForTimeout(120);
  const jumped = await m.evaluate(() => getComputedStyle(document.querySelector('.kc-burst')).opacity);
  console.log('mobile tap burst opacity', jumped, 'sw', await m.evaluate(() => document.documentElement.scrollWidth), err.length ? err.join('|') : 'no errors');
  await b.close();
})();
