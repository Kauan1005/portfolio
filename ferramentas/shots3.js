// Captura o modal de agendamento do Tonsorium no celular.
const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto('https://tonsorium.netlify.app', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  const btns = await p.getByText('Agendar horário', { exact: false }).all();
  for (const x of btns) { if (await x.isVisible()) { await x.click(); break; } }
  await p.waitForTimeout(1200);
  const sel = await p.$('select');
  if (sel) {
    const opts = await sel.$$eval('option', (o) => o.map((x) => x.value).filter(Boolean));
    if (opts[0]) await sel.selectOption(opts[0]);
  }
  await p.waitForTimeout(1000);
  await p.screenshot({ path: 'shots/t-mob-booking.png' });
  await b.close();
})();
