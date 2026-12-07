// Subida rápida: some por baixo, volta pulando de baixo e fica cansado. Descida rápida continua igual.
const { chromium } = require('playwright-core');
const OUT = 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas/fase4f';
(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; p.on('pageerror', (e) => errors.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.__kc, null, { timeout: 8000 });
  await p.waitForTimeout(1500);
  await p.mouse.move(700, 300);
  const st = () => p.evaluate(() => ({ mode: __kc.mode, pose: __kc.pose, lostSide: __kc.lostSide, y: Math.round(scrollY) }));

  // desce devagar até o meio da página, deixando o gato acompanhar
  for (let i = 0; i < 50; i++) { await p.mouse.wheel(0, 90); await p.waitForTimeout(45); }
  await p.waitForTimeout(2500);
  console.log('no meio da página:', JSON.stringify(await st()));

  // sobe muito rápido
  let lost = null;
  for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, -1600); await p.waitForTimeout(25); const s = await st(); if (s.mode === 'lost') lost = lost || s; }
  await p.waitForTimeout(150);
  lost = lost || (await st());
  console.log('subida rápida:', JSON.stringify(lost));
  // espera reaparecer
  let back = null;
  for (let t = 0; t < 30 && !back; t++) { await p.waitForTimeout(100); const s = await st(); if (s.pose === 'tired') back = s; }
  console.log('reapareceu:', JSON.stringify(back));
  if (back) { const r = await p.evaluate(() => { const x = document.querySelector('.kc-wrap').getBoundingClientRect(); return [x.left, x.top]; }); await p.screenshot({ path: `${OUT}/cansado-de-baixo.png`, clip: { x: Math.max(0, r[0] - 110), y: Math.max(0, Math.min(900 - 230, r[1] - 100)), width: 360, height: 230 } }); }
  await p.waitForTimeout(3600);
  console.log('depois de 3 s:', JSON.stringify(await st()));

  // subida lenta: continua visível
  for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, 70); await p.waitForTimeout(40); }
  await p.waitForTimeout(2500);
  await p.evaluate(() => { window.__v = []; const f = () => { const w = document.querySelector('.kc-wrap'); const r = w.getBoundingClientRect(); window.__v.push(getComputedStyle(w).opacity === '1' && r.bottom > 0 && r.top < innerHeight ? 1 : 0); if (window.__v.length < 200) requestAnimationFrame(f); }; requestAnimationFrame(f); });
  for (let i = 0; i < 30; i++) { await p.mouse.wheel(0, -70); await p.waitForTimeout(50); }
  console.log('subida lenta visível:', await p.evaluate(() => Math.round(window.__v.reduce((a, b) => a + b, 0) / window.__v.length * 100) + '%'), JSON.stringify(await st()));

  // descida rápida: continua sumindo por cima e caindo do topo
  await p.waitForTimeout(2000);
  for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, 1600); await p.waitForTimeout(25); }
  await p.waitForTimeout(150);
  console.log('descida rápida:', JSON.stringify(await st()));
  await p.waitForTimeout(1500);
  console.log('reapareceu:', JSON.stringify(await st()));
  console.log('erros:', errors.length ? errors.join(' | ') : 'nenhum');
  await b.close();
})();
