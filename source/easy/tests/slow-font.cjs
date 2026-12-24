const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 for(const engine of [chromium,webkit]){
  const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  let release;
  try{
   const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   let waiting=false;
   const stalled=new Promise(resolve=>{release=resolve});
   await page.route('**/song.woff',async r=>{waiting=true;await stalled;await r.continue()});
   const start=Date.now();
   const url=process.env.TEST_URL||'http://127.0.0.1:4368/';
   const version=new URL(url).pathname.split('/').find(s=>/^v[0-9]+$/.test(s));
   const key='yanhui-easy-'+(version?'archive-'+version+'-':'')+'rebuild-v4';
   await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
   console.log(engine.name(),'DOM ready ms',Date.now()-start);
   const tap=async sel=>page.locator(sel).first().tap({timeout:9000});
   await tap('[data-do=start]');await tap('[data-key=first]');await tap('[data-do=life-pick]');
   await page.locator('#folio .consequence').first().waitFor({timeout:9000});
   assert(waiting);assert(await page.evaluate(k=>!!JSON.parse(localStorage.getItem(k)).life.result,key));
   console.log(engine.name(),'PASS pending font, entered, chose and saved ms',Date.now()-start);
   release();
   await page.waitForLoadState('load',{timeout:60000});
   await page.evaluate(()=>document.fonts.ready);
   assert(await page.evaluate(()=>document.fonts.check('16px Yan')));
   assert.deepEqual(errors,[]);
   console.log(engine.name(),'PASS complete ms',Date.now()-start);
  }finally{release?.();await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1})
