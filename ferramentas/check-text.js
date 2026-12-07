// Confere que os textos do gato (prrr, ?, hss!) nunca ficam espelhados, para os dois lados.
const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://127.0.0.1:5173/index.html', { waitUntil: 'networkidle' });
  await p.waitForFunction(() => window.__kc, null, { timeout: 8000 });
  const seen = {};
  for (let i = 0; i < 40; i++) {
    await p.waitForTimeout(250);
    const r = await p.evaluate(() => {
      const flip = new DOMMatrix(getComputedStyle(document.querySelector('.kc-flip')).transform).a;
      const txt = [...document.querySelectorAll('.kc-say, .kc-q, .kc-hss')].map((t) => Math.sign(t.getScreenCTM().a));
      return { side: flip < 0 ? 'esquerda' : 'direita', mirrored: txt.some((x) => x < 0) };
    });
    seen[r.side] = seen[r.side] || r.mirrored;
  }
  console.log('texto espelhado por lado do gato:', JSON.stringify(seen));
  await b.close();
})();
