const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  for (const [v,w,h,m] of [['desk',1440,900,false],['mob',390,844,true]]) {
    const p = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:2, isMobile:m });
    await p.goto('https://tonsorium.netlify.app',{waitUntil:'networkidle'});
    const H = await p.evaluate(()=>document.body.scrollHeight);
    for (let y=0;y<H;y+=300){ await p.evaluate(y=>scrollTo(0,y),y); await p.waitForTimeout(120); }
    await p.waitForTimeout(1500);
    const ids = await p.evaluate(()=>[...document.querySelectorAll('main section[id], section[id]')].map(s=>s.id));
    console.log(v, ids.join(','));
    for (const id of ids) {
      const el = await p.$('#'+id); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
      await p.evaluate(id=>{const r=document.getElementById(id).getBoundingClientRect();scrollTo(0,scrollY+r.top-60)},id);
      await p.waitForTimeout(700);
      await p.screenshot({path:`shots/t-${v}-${id}.png`});
    }
    // booking flow
    const btn = await p.$('a:has-text("Agendar horário"), button:has-text("Agendar horário")');
    if (btn) { await p.evaluate(()=>scrollTo(0,0)); await btn.click().catch(()=>{}); await p.waitForTimeout(1500); await p.screenshot({path:`shots/t-${v}-booking.png`}); console.log('booking url', p.url()); }
    await p.close();
  }
  await b.close();
})();
