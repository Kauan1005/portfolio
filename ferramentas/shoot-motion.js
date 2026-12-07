// Quadros da animação do hero, da revelação e do brilho no cursor, montados numa folha de contato.
const { chromium } = require('playwright-core');
const OUT = 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas/fase3';
(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'domcontentloaded' });
  const t0 = Date.now();
  for (const ms of [450, 900, 1400, 2000, 3200]) {
    const wait = ms - (Date.now() - t0); if (wait > 0) await p.waitForTimeout(wait);
    await p.screenshot({ path: `${OUT}/hero-${String(ms).padStart(4, '0')}ms.png` });
  }
  // revelação: rola até Projetos e captura no meio da entrada
  await p.mouse.move(720, 450);
  await p.evaluate(() => window.scrollTo(0, innerHeight * 0.55));
  await p.waitForTimeout(260);
  await p.screenshot({ path: `${OUT}/reveal-meio.png` });
  await p.waitForTimeout(1400);
  await p.screenshot({ path: `${OUT}/reveal-fim.png` });
  // brilho no cursor sobre o card de habilidades
  const card = await p.$('#habilidades .card.skill');
  await card.scrollIntoViewIfNeeded(); await p.waitForTimeout(1600);
  const r = await card.boundingBox();
  await p.mouse.move(r.x + r.width * 0.3, r.y + r.height * 0.4, { steps: 8 });
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${OUT}/brilho-cursor.png` });
  await b.close();
})();
