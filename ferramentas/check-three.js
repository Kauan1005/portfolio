// Testa: caça ao bug, laser no botão direito e atenção/comemoração nos botões de contato.
const { chromium } = require('playwright-core');
const OUT = 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas/fase4g';
(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; p.on('pageerror', (e) => errors.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.__kc, null, { timeout: 8000 });
  await p.waitForTimeout(1500);
  await p.mouse.move(5, 5);
  const st = () => p.evaluate(() => ({ mode: __kc.mode, pose: __kc.pose, laser: __kc.laser, bug: __kc.bugVisible, x: Math.round(__kc.pos.x), steal: document.documentElement.classList.contains('kc-steal') }));
  const shotCat = async (name, extra = 0) => { const r = await p.evaluate(() => { const x = document.querySelector('.kc-wrap').getBoundingClientRect(); return [x.left, x.top]; }); await p.screenshot({ path: `${OUT}/${name}.png`, clip: { x: Math.max(0, Math.min(1440 - 420, r[0] - 140 - extra)), y: Math.max(0, Math.min(900 - 240, r[1] - 90)), width: 420, height: 240 } }); };

  // 1. caça ao bug
  const hunt = p.evaluate(() => __kc.huntBug());
  let saw = { bug: false, crouch: false, pounce: false, fixed: false, q: false };
  for (let t = 0; t < 120; t++) {
    await p.waitForTimeout(100);
    const s = await p.evaluate(() => ({ pose: __kc.pose, bug: __kc.bugVisible, fixed: getComputedStyle(document.querySelector('.kc-fixed')).opacity, q: getComputedStyle(document.querySelector('.kc-q')).opacity }));
    if (s.bug) saw.bug = true;
    if (s.pose === 'crouch' && !saw.crouch) { saw.crouch = true; await shotCat('bug-espreitando', 60); }
    if (s.pose === 'pounce') saw.pounce = true;
    if (parseFloat(s.fixed) > 0.5 && !saw.fixed) { saw.fixed = true; await shotCat('bug-corrigido'); }
    if (parseFloat(s.q) > 0.5) saw.q = true;
  }
  await hunt;
  console.log('caça ao bug:', JSON.stringify(saw), '| depois:', JSON.stringify(await st()));

  // 2. laser
  await p.mouse.move(300, 650);
  await p.mouse.down({ button: 'right' });
  await p.waitForTimeout(350);
  console.log('laser ligado:', JSON.stringify(await st()));
  await p.mouse.move(1100, 700, { steps: 25 });
  await p.waitForTimeout(1600);
  const near = await st();
  console.log('gato perto do laser (x=1100)?', near.x);
  await p.screenshot({ path: `${OUT}/laser.png`, clip: { x: 860, y: 600, width: 420, height: 300 } });
  let pounced = false;
  for (let t = 0; t < 20 && !pounced; t++) { await p.waitForTimeout(100); pounced = (await st()).pose === 'pounce'; }
  console.log('saltou no laser parado:', pounced);
  const prevented = p.evaluate(() => new Promise((res) => { addEventListener('contextmenu', (e) => setTimeout(() => res(e.defaultPrevented), 0), { once: true }); }));
  await p.mouse.up({ button: 'right' });
  await p.waitForTimeout(400);
  console.log('soltou o botão:', JSON.stringify(await st()), '| menu do botão direito bloqueado:', await Promise.race([prevented, new Promise((r) => setTimeout(() => r('sem evento'), 300))]));
  await p.waitForTimeout(1500);

  // 3. botões de contato (hero): atento no hover, comemora no clique
  const btn = await p.evaluate(() => { const a = document.querySelector('.hero a[download]'); const r = a.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await p.mouse.move(btn[0], btn[1], { steps: 5 });
  await p.waitForTimeout(500);
  console.log('hover no botão do currículo:', JSON.stringify(await st()));
  await p.mouse.click(btn[0], btn[1]);
  await p.waitForTimeout(200);
  const miau = await p.evaluate(() => getComputedStyle(document.querySelector('.kc-miau')).opacity);
  await shotCat('comemora');
  console.log('clique: miau visível', miau, JSON.stringify(await st()));
  console.log('erros:', errors.length ? errors.join(' | ') : 'nenhum');
  await b.close();
})();
