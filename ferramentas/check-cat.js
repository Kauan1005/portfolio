// Testa o gato: monta, nunca cobre conteúdo, clique, pausa, sono, celular e reduced-motion.
const { chromium } = require('playwright-core');
const OUT = 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas/fase4';
const covers = () => {
  const w = document.querySelector('.kc-wrap'); if (!w) return 'sem gato';
  const r = w.getBoundingClientRect(); if (getComputedStyle(w).opacity === '0' || r.top >= innerHeight) return false;
  const own = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  const hits = [];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
    const x = r.left + r.width * (0.18 + 0.64 * i / 5), y = r.top + r.height * (0.1 + 0.85 * j / 3);
    for (const el of document.elementsFromPoint(x, y)) {
      if (w.contains(el) || el.closest('.kc-layer') || el === document.body || el === document.documentElement) continue;
      if (el.closest('.nav')) continue;
      if (el.matches('a,button,img,svg,code,pre,input') || own(el)) hits.push(el.tagName + '.' + (el.className.baseVal ?? el.className));
    }
  }
  return hits.length ? [...new Set(hits)].slice(0, 3).join(' | ') : false;
};
(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  p.on('pageerror', (e) => errors.push(String(e)));
  await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await p.waitForTimeout(4500);
  console.log('mounted', await p.evaluate(() => !!document.querySelector('.kc-layer .kc-wrap')), 'pause btn visible', await p.evaluate(() => !document.querySelector('.nav__cat').hidden));
  console.log('hero covers:', await p.evaluate(covers));
  await p.screenshot({ path: `${OUT}/desktop-hero.png` });
  // percorre as seções
  const ids = ['projetos', 'acrilife', 'automacao', 'habilidades', 'experiencia', 'contato'];
  for (const id of ids) {
    await p.mouse.move(700, 300);
    const link = await p.$(`.nav__links a[href="#${id}"]`);
    if (link) await link.click(); else { for (let k = 0; k < 8; k++) { await p.mouse.wheel(0, 120); await p.waitForTimeout(40); } }
    await p.waitForTimeout(2600);
    const where = await p.evaluate(() => { const m = innerHeight / 2; const s = [...document.querySelectorAll('main > section')].find((x) => { const r = x.getBoundingClientRect(); return r.top <= m && r.bottom > m; }); return s && s.id; });
    const c = await p.evaluate(covers);
    const st = await p.evaluate(() => { const w = document.querySelector('.kc-wrap'); return getComputedStyle(w).opacity === '0' ? 'escondido' : 'visível x=' + Math.round(w.getBoundingClientRect().left); });
    console.log(id, '(na tela: ' + where + ')', st, 'covers:', c);
    if (id === 'habilidades') await p.screenshot({ path: `${OUT}/desktop-habilidades.png` });
  }
  // clique no gato
  await p.click('.nav__links a[href="#contato"]');
  await p.waitForTimeout(2600);
  const box = await p.evaluate(() => { const r = document.querySelector('.kc-wrap svg').getBoundingClientRect(); return [r.left + r.width * 0.55, r.top + r.height * 0.6, getComputedStyle(document.querySelector('.kc-wrap')).opacity]; });
  if (box[2] !== '0') {
    await p.mouse.click(box[0], box[1]); await p.waitForTimeout(160);
    await p.screenshot({ path: `${OUT}/desktop-clique.png`, clip: { x: Math.max(0, box[0] - 160), y: 900 - 220, width: 320, height: 220 } });
  }
  // pausa
  await p.click('.nav__cat');
  console.log('paused', await p.evaluate(() => document.querySelector('.nav__cat').getAttribute('aria-pressed')), await p.evaluate(() => localStorage.getItem('kc-paused')));
  await p.click('.nav__cat');
  // sono: 21 s sem interação
  await p.waitForTimeout(21500);
  const asleep = await p.evaluate(() => getComputedStyle(document.querySelector('.kc-zzz')).opacity);
  console.log('zzz opacity after idle', asleep);
  const b2 = await p.evaluate(() => { const r = document.querySelector('.kc-wrap').getBoundingClientRect(); return [r.left, r.top, getComputedStyle(document.querySelector('.kc-wrap')).opacity]; });
  if (b2[2] !== '0') await p.screenshot({ path: `${OUT}/desktop-dormindo.png`, clip: { x: Math.max(0, b2[0] - 110), y: 900 - 200, width: 330, height: 200 } });
  console.log('desktop errors', errors.length ? errors.join(' | ') : 'none');
  await p.close();

  // celular
  const m = await b.newPage({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  const merr = [];
  m.on('pageerror', (e) => merr.push(String(e)));
  await m.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await m.waitForTimeout(4000);
  console.log('mobile', JSON.stringify(await m.evaluate(() => { const w = document.querySelector('.nav .kc-wrap'); const bar = document.querySelector('.nav__bar').getBoundingClientRect(); const r = w && w.getBoundingClientRect(); return { inNav: !!w, w: r && Math.round(r.width), inside: r && r.left >= bar.left && r.right <= bar.right, sw: document.documentElement.scrollWidth }; })), merr.length ? merr.join('|') : 'no errors');
  await m.screenshot({ path: `${OUT}/mobile-nav.png`, clip: { x: 0, y: 0, width: 375, height: 120 } });
  await m.close();

  // reduced motion
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const r = await ctx.newPage();
  await r.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await r.waitForTimeout(3500);
  console.log('reduced', JSON.stringify(await r.evaluate(() => ({ mounted: !!document.querySelector('.kc-wrap'), btnHidden: document.querySelector('.nav__cat').hidden, anims: document.getAnimations().length }))), 'covers:', await r.evaluate(covers));
  await b.close();
})();
