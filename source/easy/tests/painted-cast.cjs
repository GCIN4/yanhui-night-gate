const {chromium,webkit}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const ids='shen lu he du pei xu yan wen qiu bo rong ji luo mei shao'.split(' ');
const dest='output/distinct/'+(process.env.RUN||'local');
fs.mkdirSync(dest,{recursive:true});
(async()=>{
 await Promise.all([webkit,chromium].map(async engine=>{
 const b=engine===webkit?await webkit.launch():await chromium.launch({channel:'chrome'});
 const log=[];
 try{
 const w=engine===webkit?320:390,h=w===320?568:844;
 const p=await b.newPage({viewport:{width:w,height:h},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 p.on('pageerror',e=>log.push(e.message));p.on('response',r=>{if(r.status()>=400)log.push(r.status()+' '+r.url())});
 p.setDefaultTimeout(15000);
 const app=p.locator('#folio[open],body:not(:has(dialog[open])) main');
 const tap=async cmd=>{await app.locator('[data-do='+cmd+']').first().tap()};
 const life=async id=>{await app.locator('[data-key="'+id+'"]').first().tap()};
 const check=async()=>{
  const x=await p.evaluate(()=>({wide:document.documentElement.scrollWidth>innerWidth||[...document.querySelectorAll('dialog[open] .contents')].some(c=>c.scrollWidth>c.clientWidth+1),err:/undefined|NaN/.test(document.querySelector('dialog[open]')?.innerText||'')}));
  assert(!x.wide&&!x.err,JSON.stringify(x));
 };
 await p.goto(process.env.TEST_URL||'http://127.0.0.1:4187/',{waitUntil:'domcontentloaded'});
 await tap('roster');
 assert.equal(await app.locator('[data-key^="person:"]').count(),15);
 for(const id of ids){
  await life('person:'+id);
  const f=await p.locator('dialog[open] .profile img').evaluate(async e=>{await e.decode();return e.currentSrc});
  assert(f.endsWith('/distinct/'+id+'.webp'),f);
  await check();await tap('close');await tap('roster');
 }
 await tap('close');await tap('start');await life('register');await tap('life-pick');await p.waitForTimeout(410);await tap('close');
 for(const id of ids){
  await life('romances');await life('love:'+id);
  await p.waitForSelector('#folio[data-tone="'+id+'"]');
  const f=await p.locator('#stage img.cast').evaluate(async e=>{await e.decode();await document.fonts.ready;return e.currentSrc});
  assert(f.endsWith('/distinct/'+id+'.webp'),f);
  await check();await p.screenshot({path:dest+'/'+w+'-'+id+'.jpg',quality:91});
  await tap('close');
 }
 assert.deepEqual(log,[]);console.log(w,'PASS 15 profiles, 15 themed dates');
 }finally{await b.close()}
 }));
})().catch(e=>{console.error(e);process.exitCode=1});
