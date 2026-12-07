// Repete a caça até ver o "// bug corrigido" e captura o momento.
const { chromium } = require('playwright-core');
const OUT = 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas/fase4g';
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
  await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.__kc, null, { timeout: 8000 });
  await p.waitForTimeout(1200); await p.mouse.move(5, 5);
  let fixed = false, runs = 0;
  while (!fixed && runs < 6) {
    runs++;
    const hunt = p.evaluate(() => __kc.huntBug());
    for (let t = 0; t < 130 && !fixed; t++) {
      await p.waitForTimeout(80);
      const o = await p.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.kc-fixed')).opacity));
      if (o > 0.6) {
        fixed = true;
        const r = await p.evaluate(() => { const x = document.querySelector('.kc-wrap').getBoundingClientRect(); return [x.left, x.top]; });
        await p.screenshot({ path: `${OUT}/bug-corrigido.png`, clip: { x: Math.max(0, Math.min(1440 - 420, r[0] - 140)), y: Math.max(0, Math.min(900 - 240, r[1] - 90)), width: 420, height: 240 } });
      }
    }
    await hunt;
  }
  console.log('pegou o bug em', runs, 'tentativa(s):', fixed, '| erros:', errors.length ? errors.join(' | ') : 'nenhum');
  await b.close();
})();
