// Testa as 15 interações novas do Banguela.
const { chromium } = require('playwright-core');
const OUT = 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas/fase4h';
(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; p.on('pageerror', (e) => errors.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.__kc, null, { timeout: 8000 });
  await p.waitForTimeout(1500); await p.mouse.move(5, 5);
  const res = {};
  const op = (sel) => p.evaluate((s) => parseFloat(getComputedStyle(document.querySelector(s)).opacity), sel);
  const shot = async (name) => { const r = await p.evaluate(() => { const x = document.querySelector('.kc-wrap').getBoundingClientRect(); return [x.left, x.top]; }); await p.screenshot({ path: `${OUT}/${name}.png`, clip: { x: Math.max(0, Math.min(1440 - 420, r[0] - 140)), y: Math.max(0, Math.min(900 - 250, r[1] - 100)), width: 420, height: 250 } }); };
  const watch = async (ms, fn) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const v = await fn(); if (v) return v; await p.waitForTimeout(80); } return false; };
  const catCenter = () => p.evaluate(() => { const r = document.querySelector('.kc-wrap .kc-body ellipse').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });

  // 1. nome no clique
  let c = await catCenter(); await p.mouse.click(c[0], c[1]);
  res.nome = await watch(800, async () => (await op('.kc-name')) > 0.5);
  if (res.nome) await shot('01-nome');
  await p.mouse.move(5, 5); await p.waitForTimeout(1200);

  // 2. carinho crescente, mordidinha, contador
  await p.evaluate(() => __kc.test.groom()); // fica parado
  c = await catCenter(); await p.mouse.move(c[0], c[1], { steps: 3 });
  res.carinho = await watch(2500, () => p.evaluate(() => __kc.petting));
  await p.waitForTimeout(3500);
  res.ronronarMaior = await p.evaluate(() => { const t = document.querySelector('.kc-say'); return t.getAttribute('transform') || getComputedStyle(t).transform; });
  res.mordida = await watch(4500, async () => (await op('.kc-nhac')) > 0.5);
  if (res.mordida) await shot('02-mordida');
  res.contador = await p.evaluate(() => document.querySelector('.kc-count') && document.querySelector('.kc-count').textContent);
  await p.mouse.move(5, 5); await p.waitForTimeout(2500);

  // 3. terminal: pisada no teclado (repete até digitar)
  let typed = false;
  for (let k = 0; k < 4 && !typed; k++) {
    const run = p.evaluate(() => __kc.test.terminal());
    typed = await watch(9000, () => p.evaluate(() => !!document.querySelector('.kc-typed') && document.querySelector('.kc-typed').textContent.length > 4));
    if (typed) { await p.waitForTimeout(200); await shot('03-teclado'); }
    await run;
  }
  res.pisadaTeclado = typed;

  // 4. comando secreto "cat" no terminal do hero
  const term = await p.evaluate(() => { const r = document.querySelector('.hero__bento .term').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
  await p.mouse.click(term[0], term[1]);
  await p.keyboard.type('cat'); await p.keyboard.press('Enter');
  res.comandoCat = await watch(1500, () => p.evaluate(() => [...document.querySelectorAll('.kc-out')].some((x) => /Banguela/.test(x.textContent))));
  res.gatoNoTerminal = await watch(2500, () => p.evaluate(() => document.querySelector('.kc-wrap').style.opacity === '0'));
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${OUT}/04-terminal-cat.png`, clip: { x: term[0] - 260, y: term[1] - 170, width: 520, height: 330 } });
  res.voltouDoTerminal = await watch(3500, () => p.evaluate(() => document.querySelector('.kc-wrap').style.opacity === '1'));
  await p.mouse.click(5, 5); await p.waitForTimeout(2500);

  // 5. Konami/miau: chuva de patinhas
  await p.keyboard.type('miau');
  res.chuvaPatinhas = await watch(800, () => p.evaluate(() => !!document.querySelector('.kc-rain')));
  if (res.chuvaPatinhas) { await p.waitForTimeout(600); await p.screenshot({ path: `${OUT}/05-patinhas.png`, clip: { x: 300, y: 200, width: 840, height: 500 } }); }
  await p.waitForTimeout(3000);

  // 6. tontura ao sacudir o mouse
  await p.mouse.move(700, 500);
  for (let i = 0; i < 10; i++) { await p.mouse.move(i % 2 ? 500 : 900, 500, { steps: 2 }); await p.waitForTimeout(30); }
  res.tontura = await watch(800, () => p.evaluate(() => __kc.pose === 'dizzy'));
  if (res.tontura) await shot('06-tonto');
  await p.waitForTimeout(3500);

  // 7. lamber, espirro, bocejo, caixa
  p.evaluate(() => __kc.test.groom()); res.lamber = await watch(1200, () => p.evaluate(() => __kc.pose === 'groom')); if (res.lamber) { await p.waitForTimeout(400); await shot('07-lambendo'); }
  await p.waitForTimeout(3500);
  p.evaluate(() => __kc.test.sneeze()); res.espirro = await watch(2500, async () => (await op('.kc-sneeze')) > 0.5); if (res.espirro) await shot('08-espirro');
  await p.waitForTimeout(2000);
  p.evaluate(() => __kc.test.yawn()); res.bocejo = await watch(1200, () => p.evaluate(() => __kc.pose === 'yawn'));
  await p.waitForTimeout(2000);
  p.evaluate(() => __kc.test.box()); res.caixa = await watch(6000, () => p.evaluate(() => !!document.querySelector('.kc-box') && Math.abs(__kc.pos.y - scrollY - (innerHeight - 6) + 29) < 4));
  if (res.caixa) { await p.waitForTimeout(400); await shot('09-caixa'); }
  await p.waitForTimeout(6000);

  // 8. projetos: deitar no horário verde e apontar
  await p.click('.nav__links a[href="#projetos"]');
  res.deitaNoHorario = await watch(9000, () => p.evaluate(() => __kc.pose === 'loaf'));
  if (res.deitaNoHorario) { await p.waitForTimeout(500); await shot('10-horario-verde'); }
  await p.waitForTimeout(3000);
  // 9. derrubar um chip
  p.evaluate(() => __kc.test.knock());
  res.derrubaChip = await watch(6000, () => p.evaluate(() => [...document.querySelectorAll('.chips .chip')].some((x) => (x.style.transform || '').includes('translate') && parseFloat(getComputedStyle(x).opacity) < 0.9)));
  if (res.derrubaChip) await shot('11-derruba-chip');
  await p.waitForTimeout(4000);
  // acrilife: apontar
  for (let i = 0; i < 10; i++) { await p.mouse.wheel(0, 90); await p.waitForTimeout(40); }
  res.apontaAcrilife = await watch(9000, () => p.evaluate(() => __kc.pose === 'point'));
  if (res.apontaAcrilife) await shot('12-aponta');
  await p.waitForTimeout(3000);

  // 10. esconde-esconde
  p.evaluate(() => __kc.test.hide());
  res.escondido = await watch(3000, () => p.evaluate(() => document.documentElement.classList.contains('kc-hide')));
  if (res.escondido) { await p.waitForTimeout(400); await shot('13-escondido'); const cc = await catCenter(); await p.mouse.move(cc[0] - 120, cc[1] - 140, { steps: 8 }); res.susto = await watch(1500, async () => (await op('.kc-boo')) > 0.5); }

  console.log(JSON.stringify(res, null, 1));
  console.log('erros:', errors.length ? errors.join(' | ') : 'nenhum');
  await b.close();
})();
