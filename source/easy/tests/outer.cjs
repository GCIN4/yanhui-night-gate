const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const url=process.env.TEST_URL||'http://127.0.0.1:4173/';
const outer=['mei','bo','du','pei','xu','shao','wen','yan','shen','lu','he'];
(async()=>{
 for(const [engine,width,height] of process.env.LIVE?[[chromium,390,844]]:[[chromium,390,844],[webkit,320,568],[webkit,844,390]]){
  const browser=await (engine===webkit?engine.launch():engine.launch({channel:'chrome'}));
  const errors=[];
  try{
   const opts={isMobile:true,viewport:{width,height},hasTouch:true,reducedMotion:'reduce'};
   const session=process.env.REVISIT?await browser.newContext(opts):null;
   for(const id of outer){
    const page=session?await session.newPage():await browser.newPage(opts);
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});page.on('pageerror',e=>errors.push(String(e)));
    page.setDefaultTimeout(10000);const menu=()=>page.locator('dialog[open],body:not(:has(dialog[open])) main');
    if(url.startsWith('https:'))page.setDefaultNavigationTimeout(45000);
    const tap=(cmd,attr='')=>menu().locator('[data-do="'+cmd+'"]'+attr).first().tap();
    const life=k=>tap('life','[data-key="'+k+'"]');
    const choose=async()=>{await tap('life-pick');await tap('life-next')};
    const visit=async()=>{await life('people');await life('person:'+id);await life('visit:'+id)};
    const shot=async tag=>{
     await page.evaluate(()=>document.fonts.ready);
     const m=await page.evaluate(()=>({
      overflow:document.documentElement.scrollWidth>innerWidth||[...document.querySelectorAll('.contents')].some(e=>e.scrollWidth>e.clientWidth+1),
      tiny:[...document.querySelectorAll('button')].filter(e=>e.offsetWidth&&(e.offsetHeight<44||e.offsetWidth<44)).map(e=>e.innerText)
     }));
     assert(!m.overflow&&!m.tiny.length,JSON.stringify(m));
     await page.screenshot({path:'output/life/'+width+'-'+id+'-'+tag+'.png'});
    };
    const check=async sel=>{
     const element=page.locator(sel);
     // A full stage portrait replaces the small headshot outside compact portrait mode.
     const stageOnly=sel==='dialog .headshot img'&&await page.locator('#folio.in-scene').count()&&
      (width>height||!await page.locator('#folio .paper.compact').count());
     await element.waitFor({state:stageOnly?'attached':'visible'});
     const file=await element.evaluate(async e=>{await e.decode();return e.currentSrc});
     assert(file.endsWith('/unified/'+id+'.webp'),file);
    };
    const start=Date.now();
    page.once('load',()=>console.log(id,'initial load (ms)',Date.now()-start));
    await page.goto(url,{waitUntil:'domcontentloaded'});
    if(Date.now()-start>10000)console.warn('Slow DOM ready (ms)',id,Date.now()-start);
    await tap('roster');
    assert.equal(await menu().locator('[data-key^="person:"]').count(),15);
    assert((await menu().locator('[data-key="person:'+id+'"]').getAttribute('style')).includes('/unified/'+id+'.webp'));
    await life('person:'+id);await check('dialog .profile img');await tap('close');
    await tap('start');await life('first');await choose();await choose();
    await life('people');if(id==='mei')await shot('list');
    await life('person:'+id);await check('dialog .profile img');
    await life('visit:'+id);await check('dialog .headshot img');await check('#stage .cast');
    if(id==='mei')await shot('visit');await choose();await check('#stage .cast');await shot('cast');
    await page.reload();await check('#stage .cast');
    await visit();await choose();await visit();await choose();await life('menu');await life('rest');await life('skip');await choose();await choose();
    await life('letter:'+id);await check('dialog .headshot img');await check('#stage .cast');await shot('letter');await choose();await check('#stage .cast');
    // Only the isolated Playwright context is reused. Keep the HTTP cache between runs.
    if(session)await page.evaluate(()=>localStorage.clear());
    await page.close();console.log(engine.name(),width,id,'PASS');
   }
   assert.deepEqual(errors,[]);
  }finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
