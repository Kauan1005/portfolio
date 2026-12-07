const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5 });
  await p.goto('http://127.0.0.1:5174/gato/estados.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas/fase4-gato-estados.png', fullPage: true });
  await b.close();
})();
