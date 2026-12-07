// Mede a perseguição do gato durante a rolagem: anda de verdade? é fluido? fica visível?
const { chromium } = require('playwright-core');
const OUT = 'C:/DISPAROS/Kauan/Curriculo-Portfolio/direcao-visual/capturas/fase4c';
(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
  await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.__kc, null, { timeout: 8000 });
  await p.waitForTimeout(1500);
  const startRec = () => p.evaluate(() => { window.__rec = []; const f = () => { const w = document.querySelector('.kc-wrap'); const r = w.getBoundingClientRect(); window.__rec.push([r.left, r.top, getComputedStyle(w).opacity === '1' && r.bottom > 0 && r.top < innerHeight ? 1 : 0, window.__kc.mode]); if (window.__rec.length < 600) requestAnimationFrame(f); }; requestAnimationFrame(f); });
  const stopRec = () => p.evaluate(() => { const a = window.__rec.slice(); window.__rec = Array(9999); let dx = 0, maxJy = 0, maxJx = 0, vis = 0, follow = 0; for (let i = 1; i < a.length; i++) { dx += Math.abs(a[i][0] - a[i - 1][0]); maxJy = Math.max(maxJy, Math.abs(a[i][1] - a[i - 1][1])); maxJx = Math.max(maxJx, Math.abs(a[i][0] - a[i - 1][0])); vis += a[i][2]; if (a[i][3] === 'follow') follow++; } return { frames: a.length, xTravel: Math.round(dx), maxJumpY: Math.round(maxJy), maxJumpX: Math.round(maxJx), visible: Math.round(vis / (a.length - 1) * 100) + '%', followFrames: follow }; });
  await p.mouse.move(700, 300);
  // descendo devagar
  await startRec();
  for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, 70); await p.waitForTimeout(50); }
  await p.waitForTimeout(300);
  await p.screenshot({ path: `${OUT}/descendo.png` });
  console.log('descendo:', JSON.stringify(await stopRec()));
  await p.waitForTimeout(1500);
  // subindo devagar
  await startRec();
  for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, -70); await p.waitForTimeout(50); }
  await p.waitForTimeout(300);
  console.log('subindo:', JSON.stringify(await stopRec()));
  await p.waitForTimeout(1600);
  console.log('depois de parar:', await p.evaluate(() => window.__kc.mode + ' / ' + window.__kc.pose));
  console.log('erros:', errors.length ? errors.join(' | ') : 'nenhum');
  await b.close();
})();
