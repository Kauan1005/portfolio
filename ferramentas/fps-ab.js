const { chromium } = require('playwright-core');
const variants = {
  base: '',
  noBlur: '.nav__bar{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:#101113!important}',
  noParallax: '',
};
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  for (const [name, css] of Object.entries(variants)) {
    const runs = [];
    for (let k = 0; k < 2; k++) {
      const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
      await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
      if (css) await p.addStyleTag({ content: css });
      if (name === 'noParallax') await p.evaluate(() => window.ScrollTrigger.getAll().filter((t) => t.vars.scrub).forEach((t) => t.kill()));
      await p.waitForTimeout(3000);
      await p.evaluate(() => { window.__f = []; let l = performance.now(); const f = (t) => { window.__f.push(t - l); l = t; if (window.__f.length < 300) requestAnimationFrame(f); }; requestAnimationFrame(f); });
      await p.mouse.move(700, 450);
      for (let i = 0; i < 30; i++) { await p.mouse.wheel(0, 260); await p.waitForTimeout(60); }
      await p.waitForTimeout(1500);
      runs.push(await p.evaluate(() => { const f = window.__f.slice(5); return Math.round(1000 / (f.reduce((a, b) => a + b, 0) / f.length)) + '/' + f.filter((x) => x > 34).length; }));
      await p.close();
    }
    console.log(name, runs.join('  '));
  }
  await b.close();
})();
