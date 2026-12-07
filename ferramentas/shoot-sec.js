// Captura seções específicas em 1440 e 375 (gato desligado).
const { chromium } = require('playwright-core');
const OUT = 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas/fase7';
(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  for (const [w, h] of [[1440, 900], [375, 812]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: w < 500 });
    const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
    await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
    for (const sel of ['.code-wrap', '#github', '#automacao .facts']) {
      await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'start' }), sel);
      await p.waitForTimeout(1800);
      const el = await p.$(sel);
      await el.screenshot({ path: `${OUT}/${sel.replace(/[#. ]/g, '')}-${w}.png` });
    }
    console.log(w, 'largura', await p.evaluate(() => document.documentElement.scrollWidth), errs.length ? errs : 'sem erros');
    await p.close();
  }
  await b.close();
})();
