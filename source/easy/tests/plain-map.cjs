const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const url=process.env.TEST_URL||'http://127.0.0.1:4173/';
(async()=>{
 for(const engine of process.env.LIVE?[chromium]:[chromium,webkit]){
  const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try{
   const width=engine===chromium?390:320;
   const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width,height:width===320?568:844},reducedMotion:'reduce'});
   p.setDefaultNavigationTimeout(90000);p.setDefaultTimeout(9000);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   const tap=(a,x='')=>p.locator('#folio[open],body:not(:has(dialog[open])) main').locator('[data-do="'+a+'"]'+x).first().tap();
   const life=k=>tap('life','[data-key="'+k+'"]');
   const book=p.locator('#folio[open]');
   const pick=async i=>{await tap('life-pick','[data-index="'+i+'"]');await book.locator('[data-do=life-next]').waitFor()};
   const save=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('yanhui-rebuild-v4')).life);
   await p.goto(url,{waitUntil:'domcontentloaded'});await tap('start');await life('first');await pick(1);await tap('life-next');await pick(0);await tap('life-next');
   await life('menu');await life('map');
   await p.evaluate(()=>document.fonts.ready);
   const labels=await book.locator('.place-pin small').allTextContents();
   assert.deepEqual(labels,['给王妃请安','补衣挣钱','帮大夫分药','搬货挣钱','替人守夜','查粮船旧账','买东西','帮船家放哨']);
   for(const label of labels){
    const pin=book.locator('.place-pin').filter({hasText:label});
    await pin.tap();
    const opts=book.locator('.list .row');
    assert((await opts.first().innerText()).includes(label),label);
    if(label==='买东西'){
     await life('shop');assert.match(await book.innerText(),/茶/);await life('site:market');
    }
    if(label==='搬货挣钱'){
     await life('walk:wharf');assert.match(await book.innerText(),/船家/);await life('site:wharf');
    }
    await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.offsetWidth).map(i=>i.decode()))});
    if(['搬货挣钱','买东西'].includes(label))await p.screenshot({path:'output/accept/dialogue/'+width+'-place-'+label+'.png'});
    await book.locator('.back-map').tap();
    await book.locator('.city-chart').waitFor();
   }
   assert.equal((await save()).used,0);await tap('close');await life('menu');await life('work');await pick(0);
   const follow=async()=>{const used=(await save()).used;await tap('life-follow');assert.equal((await save()).used,used)};
   assert((await book.locator('[data-do=life-follow]').innerText()).includes('查姐姐的死因'));
   await follow();await pick(1);await follow();
   const run=book.locator('[data-do=life-pick]').filter({hasText:'跑腿'});
   await pick(await run.getAttribute('data-index'));await follow();
   await tap('ask');assert.match(await book.innerText(),/蓝布鞋/);await pick(1);
   assert.equal((await save()).plans.record.stage,'open');assert.equal((await save()).used,4);
   await tap('life-next');assert.match(await book.innerText(),/账房/);assert.deepEqual(errors,[]);
   console.log(width,'PASS all 8 map promises, free preview, 1 job + 3-step investigation in first season');
  }finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
