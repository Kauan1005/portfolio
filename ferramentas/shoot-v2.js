// Capturas do portfólio v2 em 1440, 768 e 375 + checagens básicas.
const { chromium } = require('playwright-core');
const OUT = process.argv[2] || 'C:/DISPAROS/Kauan/Curriculo-Portfolio/tools/checks/v2';
const PAGE = process.argv[3] || 'index.html';
(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  for (const [w, h] of [[1440, 900], [768, 1024], [375, 812]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const errors = [];
    p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    p.on('pageerror', (e) => errors.push(String(e)));
    await p.goto(`http://127.0.0.1:5173/${PAGE}`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    const info = await p.evaluate(() => {
      const sw = document.documentElement.scrollWidth;
      const small = [...document.querySelectorAll('a, button')].filter((e) => {
        const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
        return r.width > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && !e.closest('.sheet') && (r.height < 44 || r.width < 44) && !e.classList.contains('skip');
      }).map((e) => `${e.textContent.trim().slice(0, 24) || e.getAttribute('aria-label')}:${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`);
      const secs = [...document.querySelectorAll('main > section')].map((s) => `${s.id}:${Math.round(s.getBoundingClientRect().height)}`);
      return { sw, small, secs };
    });
    await p.screenshot({ path: `${OUT}/${PAGE.replace('.html', '')}-${w}.png`, fullPage: true });
    console.log(w, JSON.stringify(info), errors.length ? 'ERR ' + errors.join(' | ') : 'no errors');
    await p.close();
  }
  await b.close();
})();
