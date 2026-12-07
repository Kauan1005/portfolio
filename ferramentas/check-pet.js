// Testa: carinho (mouse parado 1 s no gato), pegar o cursor no duplo clique, soltar, e escapar com gato bravo.
const { chromium } = require('playwright-core');
const OUT = 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas/fase4d';
(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; p.on('pageerror', (e) => errors.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.__kc, null, { timeout: 8000 });
  await p.waitForTimeout(1200);
  const st = () => p.evaluate(() => ({ pose: __kc.pose, mode: __kc.mode, carrying: __kc.carrying, petting: __kc.petting, steal: document.documentElement.classList.contains('kc-steal'), fake: getComputedStyle(document.querySelector('.kc-cursor')).opacity }));
  const clip = async (name) => { const r = await p.evaluate(() => { const x = document.querySelector('.kc-wrap').getBoundingClientRect(); return [x.left, x.top]; }); await p.screenshot({ path: `${OUT}/${name}.png`, clip: { x: Math.max(0, Math.min(1440 - 360, r[0] - 110)), y: Math.max(0, Math.min(900 - 240, r[1] - 80)), width: 360, height: 240 } }); };

  // 1. carinho
  let pet = null;
  for (let k = 0; k < 8 && !pet; k++) {
    const c = await p.evaluate(() => { const r = document.querySelector('.kc-wrap .kc-body ellipse').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    await p.mouse.move(c[0], c[1], { steps: 4 });
    await p.waitForTimeout(1350);
    const s = await st();
    if (s.petting && s.pose === 'pet') { pet = s; await clip('carinho'); }
    else { await p.mouse.move(100, 100); await p.waitForTimeout(600); }
  }
  console.log('carinho:', pet ? JSON.stringify(pet) : 'não ativou');
  await p.mouse.move(300, 200, { steps: 6 }); await p.waitForTimeout(1200);
  console.log('depois de tirar o mouse:', JSON.stringify(await st()));

  // 2. duplo clique: pega o cursor, corre e solta
  await p.mouse.move(820, 520); await p.waitForTimeout(200);
  await p.mouse.dblclick(820, 520);
  let caught = null;
  for (let t = 0; t < 30 && !caught; t++) { await p.waitForTimeout(100); const s = await st(); if (s.carrying) caught = s; }
  console.log('pegou o cursor:', caught ? JSON.stringify(caught) : 'não');
  if (caught) { await p.waitForTimeout(350); await clip('carregando'); }
  await p.waitForTimeout(2600);
  console.log('soltou:', JSON.stringify(await st()));

  // 3. duplo clique e mexer o mouse durante a corrida: escapa e gato bravo
  await p.waitForTimeout(800);
  await p.mouse.move(600, 560); await p.waitForTimeout(200);
  await p.mouse.dblclick(600, 560);
  let c2 = false;
  for (let t = 0; t < 30 && !c2; t++) { await p.waitForTimeout(100); c2 = (await st()).carrying; }
  await p.waitForTimeout(450);
  await p.mouse.move(700, 420, { steps: 5 });
  await p.waitForTimeout(250);
  const angry = await st();
  console.log('mexeu durante a corrida:', JSON.stringify(angry));
  if (angry.pose === 'angry') await clip('bravo');
  await p.waitForTimeout(2200);
  console.log('volta à rotina:', JSON.stringify(await st()));
  console.log('erros:', errors.length ? errors.join(' | ') : 'nenhum');
  await b.close();
})();
