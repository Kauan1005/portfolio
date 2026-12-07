// Captura a direção visual (style tile e wireframes) em PNG.
const { chromium } = require('playwright-core');
const OUT = 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas';
(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const jobs = [
    ['style-tile.html', 1440, 900, 'style-tile-1440'],
    ['wireframe.html', 1440, 900, 'wireframe-1440'],
    ['wireframe.html', 375, 812, 'wireframe-375'],
  ];
  for (const [page, w, h, name] of jobs) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: w < 500 ? 2 : 1 });
    await p.goto(`http://127.0.0.1:5174/${page}`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    console.log(name, 'ok', 'scrollWidth', sw);
    await p.close();
  }
  await b.close();
})();
