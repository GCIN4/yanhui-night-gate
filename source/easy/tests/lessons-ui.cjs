const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 for(const engine of [chromium,webkit]){
  const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try{
   const width=engine===chromium?390:320;
   for(const [i,name] of ['罗绾青','季沉香','邱照野','严无咎'].entries()){
    const p=await browser.newPage({viewport:{width,height:width===390?844:568},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    p.setDefaultTimeout(9000);
    const errors=[];p.on('pageerror',e=>errors.push(e.message));
    const dialog=p.locator('#folio[open]');
    const tap=(key,sel='')=>p.locator('dialog#folio[open],body:not(:has(dialog[open])) main').locator('[data-do="'+key+'"]'+sel).first().tap();
    const life=k=>tap('life','[data-key="'+k+'"]');
    const pick=async n=>{await tap('life-pick','[data-index="'+n+'"]');await tap('life-next')};
    await p.goto(process.env.TEST_URL||'http://127.0.0.1:4173/');
    await tap('start');await life('first');await pick(0);await pick(i);
    const titles=[];
    for(const n of [0,1]){
     await life('career');await life('study');assert.match(await dialog.innerText(),new RegExp(name));
     titles.push(await dialog.locator('h2').innerText());
     await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(im=>im.offsetWidth).map(im=>im.decode()))});
     const w=await dialog.locator('.contents').evaluate(e=>e.scrollWidth-e.clientWidth);assert(w<2);
     await p.screenshot({path:'output/accept/dialogue/'+width+'-study-'+i+'-'+n+'.png'});
     await pick(n);
    }
    assert.notEqual(titles[0],titles[1]);assert.deepEqual(errors,[]);console.log(engine.name(),name,...titles,'PASS');await p.close();
   }
  }finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
