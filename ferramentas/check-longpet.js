// Carinho longo: ronronar cresce, mordidinha após ~6 s, contador no rodapé.
const { chromium } = require('playwright-core');
const OUT = 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas/fase4h';
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
  await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.__kc, null, { timeout: 8000 });
  await p.waitForTimeout(1200);
  let ok = false;
  for (let k = 0; k < 8 && !ok; k++) {
    const c = await p.evaluate(() => { const r = document.querySelector('.kc-wrap .kc-body ellipse').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await p.mouse.move(c[0], c[1], { steps: 4 });
    await p.waitForTimeout(1300);
    ok = await p.evaluate(() => __kc.petting);
    if (!ok) { await p.mouse.move(80, 80); await p.waitForTimeout(500); }
  }
  console.log('carinho começou:', ok);
  const scales = [];
  let bit = false;
  for (let t = 0; t < 90 && !bit; t++) {
    await p.waitForTimeout(100);
    const s = await p.evaluate(() => ({ sc: new DOMMatrix(getComputedStyle(document.querySelector('.kc-say')).transform).a, nhac: parseFloat(getComputedStyle(document.querySelector('.kc-nhac')).opacity), pose: __kc.pose }));
    scales.push(Math.round(s.sc * 100) / 100);
    if (s.nhac > 0.5) { bit = true; const r = await p.evaluate(() => { const x = document.querySelector('.kc-wrap').getBoundingClientRect(); return [x.left, x.top]; }); await p.screenshot({ path: `${OUT}/02-mordida.png`, clip: { x: Math.max(0, Math.min(1440 - 420, r[0] - 140)), y: Math.max(0, Math.min(900 - 250, r[1] - 100)), width: 420, height: 250 } }); }
  }
  console.log('escala máxima do "prrr":', Math.max(...scales), '| mordida:', bit);
  await p.waitForTimeout(1500);
  console.log('contador:', await p.evaluate(() => document.querySelector('.kc-count').textContent), '| depois:', await p.evaluate(() => __kc.mode + '/' + __kc.pose));
  console.log('erros:', errors.length ? errors.join(' | ') : 'nenhum');
  await b.close();
})();
