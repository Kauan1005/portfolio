const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: false, args: ['--window-position=-2400,0'] });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const front = await ctx.newPage(); await front.goto('about:blank');
  const p = await ctx.newPage(); await front.bringToFront();
  await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'load' });
  await p.waitForTimeout(4000);
  const bg = await p.evaluate(() => ({ vis: document.visibilityState, inline: document.querySelector('.kc-wrap') && document.querySelector('.kc-wrap').style.opacity }));
  await p.bringToFront(); await p.waitForTimeout(1500);
  const fg = await p.evaluate(() => { const w = document.querySelector('.kc-wrap'); const r = w.getBoundingClientRect(); return { vis: document.visibilityState, op: getComputedStyle(w).opacity, inView: r.bottom > 0 && r.top < innerHeight, mode: window.__kc.mode }; });
  console.log('em segundo plano:', JSON.stringify(bg), '| depois na frente:', JSON.stringify(fg));
  await b.close();
})();
