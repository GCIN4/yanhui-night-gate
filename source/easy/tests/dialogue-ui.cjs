const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const url=process.env.TEST_URL||'http://127.0.0.1:4173/';
(async()=>{
 for(const engine of process.env.LIVE?[chromium]:[chromium,webkit]){
  const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try{
   const width=engine===chromium?390:320;
   const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width,height:width===390?844:568},reducedMotion:'reduce'});
   p.setDefaultTimeout(10000);p.setDefaultNavigationTimeout(90000);
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   const tap=(act,sel='')=>p.locator('dialog#folio[open],body:not(:has(dialog[open])) main').locator('[data-do="'+act+'"]'+sel).first().tap();
   const life=k=>tap('life','[data-key="'+k+'"]');
   const text=()=>p.locator('#folio').innerText();
   const pick=async n=>{await tap('life-pick','[data-index="'+n+'"]');await p.locator('[data-do=life-next]').waitFor()};
   const save=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('yanhui-rebuild-v4')).life);
   const shot=async tag=>{
    await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(im=>im.offsetWidth).map(im=>im.decode()))});
    assert(!/undefined|NaN/.test(await text()));
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('dialog[open] .contents')].every(el=>el.scrollWidth<=el.clientWidth+1)));
    await p.screenshot({path:'output/accept/dialogue/'+width+'-'+tag+'.png'});
   };
   const follow=async()=>{const b=await save();await tap('life-follow');const a=await save();assert.equal(b.used,a.used);assert(a.open&&!a.result)};
   await p.goto(url,{waitUntil:'domcontentloaded'});await tap('start');await life('first');await shot('print');
   await pick(1);await tap('life-next');await pick(0);await tap('life-next');
   await life('people');await life('person:luo');await p.locator('.art-open').tap();await p.locator('.art-zoom').tap();
   assert.equal(await p.locator('.art-zoom').getAttribute('aria-pressed'),'true');await p.locator('.art-dismiss').tap();
   await life('visit:luo');await pick(0);await follow();await shot('request');assert.match(await text(),/三船/);
   await pick(0);await shot('promise');assert.match(await text(),/红线/);await p.reload({waitUntil:'domcontentloaded'});
   await follow();await shot('choice');await pick(0);await shot('return');assert.match(await text(),/红线/);
   await tap('life-next');await life('menu');await life('work');await pick(0);await tap('life-next');
   assert.match(await text(),/账房/);await shot('season');await pick(0);await tap('life-next');
   await life('people');await life('person:ji');await life('visit:ji');await pick(0);await follow();await shot('doctor');
   await pick(2);await follow();await shot('betrayal');assert.match(await text(),/病人的名字/);
   assert.deepEqual(errors,[]);console.log(engine.name(),'PASS zoom, replies, pledge, restore, follow-up cost, red thread, season, betrayal');
  }finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
