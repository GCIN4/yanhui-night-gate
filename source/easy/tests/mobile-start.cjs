const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const site=process.env.TEST_URL||'http://127.0.0.1:4368/';
const dir='output/relationship-review/'+(process.env.RUN||'phone')+'/boot';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 for(const [engine,w,h] of [[chromium,360,640],[webkit,320,568],[webkit,393,852]]){
  const b=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try{
   for(const test of ['blocked','limited','normal']){
    const p=await b.newPage({viewport:{width:w,height:h},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
    p.setDefaultTimeout(12000);
    const errors=[],files=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>files.push(r.url()));
    if(test==='limited')await p.addInitScript(()=>{
     if(window.HTMLDialogElement)for(const k of ['showModal','close'])Object.defineProperty(HTMLDialogElement.prototype,k,{value:undefined,configurable:true});
     window.Path2D=undefined;window.ResizeObserver=undefined;Object.fromEntries=undefined;Object.hasOwn=undefined;
     Array.prototype.at=undefined;Array.prototype.findLast=undefined;
     window.matchMedia=innerWidth===320?undefined:()=>({matches:false,addListener(){},removeListener(){}});
     Object.defineProperty(window,'localStorage',{get(){throw new DOMException('blocked','SecurityError')}});
    });
    if(test==='blocked')await p.route(/-game\.js(?:\?|$)|-style\.css(?:\?|$)/,r=>r.abort());
    try{
     await p.goto(new URL(test==='limited'?'phone.html':'index.html',site).href,{waitUntil:'domcontentloaded',timeout:45000});
     if(test==='blocked'){
      await p.locator('#arrival-retry').waitFor({state:'visible'});await p.locator('#arrival-retry').tap();
      await p.waitForURL(/phone\.html/,{waitUntil:'domcontentloaded',timeout:45000});
     }
     await p.locator('#arrival-gate').waitFor({state:'hidden'});
     const tap=async sel=>p.locator(sel).first().tap();
     assert(!files.some(u=>u.endsWith('song.woff')),files.join(','));
     await tap('[data-do=start]');await tap('[data-key=register]');
     const choice=p.locator('#folio [data-do=life-pick]').nth(2);
     await choice.scrollIntoViewIfNeeded();const r=await choice.boundingBox();
     assert(r.y>=0&&r.y+r.height<=h+1&&r.height>=43,JSON.stringify(r));await choice.tap();
     await p.locator('#folio .consequence').first().waitFor();
     if(test==='normal'){
      const s=await p.locator('#folio .consequence').first().innerText();
      await p.goto(new URL('phone.html',site).href,{waitUntil:'domcontentloaded',timeout:45000});
      assert.equal(await p.locator('#folio .consequence').first().innerText(),s);
     }
     await p.screenshot({path:dir+'/'+w+'-'+test+'.jpg'});
     assert.deepEqual(errors,[]);console.log('PASS',w,test);
    }catch(e){console.log(errors,(await p.locator('body').innerText()).slice(0,250));throw e}
    finally{await p.close()}
   }
  }finally{await b.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
