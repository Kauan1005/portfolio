const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
  const sites = [['tonsorium','https://tonsorium.netlify.app'],['acrilife','https://acrilife.com.br']];
  for (const [n,u] of sites) {
    for (const [v,w,h,m] of [['desk',1440,900,false],['mob',390,844,true]]) {
      const p = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor: m?2:1, isMobile:m });
      try {
        await p.goto(u,{waitUntil:'networkidle',timeout:45000});
        await p.waitForTimeout(2500);
        await p.screenshot({path:`shots/${n}-${v}-hero.png`});
        await p.screenshot({path:`shots/${n}-${v}-full.png`, fullPage:true});
        console.log(n,v,'ok', await p.title(), p.url());
      } catch(e){ console.log(n,v,'ERR',e.message.split('\n')[0]); }
      await p.close();
    }
  }
  await b.close();
})();
