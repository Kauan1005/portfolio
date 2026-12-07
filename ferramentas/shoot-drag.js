// Capturas do arrastar: segurando pelo cangote, em cima das letras e em cima de um card.
const { chromium } = require('playwright-core');
const OUT = 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas/fase4e';
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.__kc, null, { timeout: 8000 });
  await p.waitForTimeout(3500);
  const catBox = () => p.evaluate(() => { const r = document.querySelector('.kc-wrap').getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; });
  const around = async (name) => { const r = await catBox(); await p.screenshot({ path: `${OUT}/${name}.png`, clip: { x: Math.max(0, r.x + r.w / 2 - 190), y: Math.max(0, r.y - 50), width: 380, height: 230 } }); };
  const grab = async () => { const c = await p.evaluate(() => { const r = document.querySelector('.kc-wrap .kc-body ellipse').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height * 0.35]; }); await p.mouse.move(c[0], c[1]); await p.mouse.down(); await p.mouse.move(c[0] + 20, c[1] - 20, { steps: 3 }); };
  const g = await p.evaluate(() => { const n = document.createTreeWalker(document.querySelector('.hero h1'), NodeFilter.SHOW_TEXT).nextNode(); const rg = document.createRange(); rg.selectNodeContents(n); const r = rg.getClientRects()[0]; return { top: r.top, left: r.left, w: r.width }; });
  await grab(); await p.mouse.move(g.left + g.w * 0.45, g.top - 60, { steps: 12 }); await p.mouse.move(g.left + g.w * 0.45 + 30, g.top - 60, { steps: 4 });
  await p.waitForTimeout(80); await around('1-segurando');
  await p.mouse.up(); await p.waitForTimeout(1100); await p.mouse.move(5, 5); await around('2-nas-letras');
  const card = await p.evaluate(() => { const r = document.querySelector('.hero__bento .mini').getBoundingClientRect(); return [r.left + r.width / 2, r.top]; });
  await grab(); await p.mouse.move(card[0], card[1] - 70, { steps: 12 }); await p.mouse.up(); await p.waitForTimeout(1100); await p.mouse.move(5, 5); await around('3-no-card');
  await b.close();
})();
