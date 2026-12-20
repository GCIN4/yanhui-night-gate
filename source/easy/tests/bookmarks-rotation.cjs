const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 for(const engine of [chromium,webkit]){
  const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try{
   const portrait={width:390,height:844},landscape={width:844,height:390};
   const p=await browser.newPage({viewport:portrait,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
   p.setDefaultTimeout(9000);
   const errors=[];
   p.on('pageerror',err=>errors.push(err.message));
   const scope=()=>p.locator('dialog[open],body:not(:has(dialog[open])) main');
   const tap=(key,i)=>scope().locator('[data-do="'+key+'"]'+(i?'[data-index="'+i+'"]':'')).first().tap();
   const slot=async i=>{await tap('settings');await tap('bookmarks');await tap('slot',i)};
   const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('yanhui-rebuild-v4')));
   const places=[];
   const url=process.env.TEST_URL||'http://127.0.0.1:4173/';
   if(url.startsWith('https:'))p.setDefaultNavigationTimeout(45000);
   const start=Date.now();
   p.on('load',()=>console.log(engine.name(),'load event, elapsed ms',Date.now()-start));
   p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   await p.goto(url,{waitUntil:'domcontentloaded'});
   console.log(engine.name(),'DOM ready (ms)',Date.now()-start);
   await tap('setup');await p.fill('#name','阿梨');await tap('short');
   await tap('explore');await p.setViewportSize(landscape);
   const last=scope().locator('.contents button').last();
   await last.scrollIntoViewIfNeeded();
   await last.tap();
   if(await p.locator('dialog[open]').count())await p.keyboard.press('Escape');
   await p.setViewportSize(portrait);
   for(const i of [1,2,3]){
    places[i]=await read();
    await slot(i);await tap('preserve');await tap('close');
    await tap('event');await tap('choose');await tap('continue');
   }
   assert.equal(new Set(places.slice(1).map(x=>x.scene)).size,3);
   await p.reload();
   for(const i of [2,1,3,2]){
    await slot(i);await tap('recall');await p.reload();
    const s=await read();
    assert.equal(s.scene,places[i].scene);assert.equal(s.name,'阿梨');
    assert.deepEqual(s.history,places[i].history);
    await p.locator('main [data-do=event]').waitFor();
   }
   assert.deepEqual(errors,[]);
   console.log(engine.name(),'PASS rotation + three separate bookmarks + reload');
  }finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
