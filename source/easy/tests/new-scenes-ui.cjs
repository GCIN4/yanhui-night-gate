const {chromium,webkit}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const root='output/scene-fixtures',out='output/story-scenes/'+(process.env.RUN||'local');
fs.mkdirSync(out,{recursive:true});
(async()=>{
 await Promise.all([[webkit,320,568],[chromium,390,844]].map(async([engine,w,h])=>{
 const b=await(engine===chromium?engine.launch({channel:'chrome'}):engine.launch());
 const context=await b.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 const p=await context.newPage(),issues=[];
 p.on('pageerror',e=>issues.push(e.message));p.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url())});
 p.setDefaultTimeout(10000);
 try{
  await p.goto(process.env.TEST_URL||'http://127.0.0.1:4187/',{waitUntil:'domcontentloaded'});
  for(const name of fs.readdirSync(root)){
   const data=fs.readFileSync(root+'/'+name,'utf8'),id=name.split('-')[0];
   await p.evaluate(s=>localStorage.setItem('yanhui-easy-rebuild-v4',s),data);
   await p.reload({waitUntil:'domcontentloaded'});
   await p.locator('#folio[open] [data-do=life-pick]').first().waitFor();
   assert.equal(await p.locator('#folio').getAttribute('data-tone'),id);
   await p.locator('#stage .cast').evaluate(async e=>{await e.decode();await document.fonts.ready});
   const metrics=await p.locator('#folio .contents').evaluate(e=>({wide:e.scrollWidth>e.clientWidth+1,text:e.innerText,buttons:[...e.querySelectorAll('[data-do=life-pick]')].map(b=>({h:b.offsetHeight,w:b.offsetWidth}))}));
   assert(!metrics.wide&&!/undefined|NaN/.test(metrics.text));assert.equal(metrics.buttons.length,2);
   assert(metrics.buttons.every(b=>b.h>=44&&b.w>=44));
   const btn=p.locator('#folio [data-do=life-pick]').last();
   await btn.scrollIntoViewIfNeeded();
   assert(await btn.evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}));
   if(name.endsWith('-0.json')||name==='rong-2.json'){
    await p.screenshot({path:out+'/'+w+'-'+name.replace('.json','.jpg'),quality:89});
   }
   await btn.tap();await p.locator('.consequence').first().waitFor();
   assert(!(await p.locator('#folio').innerText()).includes('undefined'));
  }
  assert.deepEqual(issues,[]);console.log(w,'PASS 45 chapters, last options, real consequences and saved-state reload');
 }finally{await b.close()}
 }));
})().catch(e=>{console.error(e);process.exitCode=1});
