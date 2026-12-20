const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const url=process.env.TEST_URL||'http://127.0.0.1:4173/';
const kit=process.env.BROWSER==='webkit';
(async()=>{
 const browser=await (kit?webkit.launch():chromium.launch({channel:'chrome',headless:true}));
 try{
 for(const [width,height] of process.env.FULL?[[390,844]]:[[320,568],[390,844],[844,390],[1440,900]]){
 const p=await browser.newPage({viewport:{width,height},isMobile:width<1024,hasTouch:width<1024,reducedMotion:process.env.MOTION?'no-preference':'reduce'});
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 p.setDefaultTimeout(8000);
 let label='';
 const scope=()=>p.locator('dialog[open],body:not(:has(dialog[open])) main');
 const click=async(act,sel='')=>{
  const target=scope().locator('[data-do="'+act+'"]'+sel).first();
  try{await target[width<1024?'tap':'click']()}catch(err){console.log(label,await scope().innerText());throw err}
 };
 const life=k=>click('life','[data-key="'+k+'"]');
 const pick=async(i=0)=>{await click('life-pick','[data-index="'+i+'"]');await p.locator('dialog [data-do=life-next]').waitFor()};
 const next=()=>click('life-next');
 const snap=async(n)=>{
  label=n;
  await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.offsetWidth).map(i=>i.decode()));await Promise.all(document.getAnimations().map(a=>a.finished.catch(()=>{})))});
  const box=await p.evaluate(()=>{
   const dialog=document.querySelector('dialog[open] .contents');
   return {w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,inner:dialog?.scrollWidth-dialog?.clientWidth||0,scroll:dialog?.scrollHeight-dialog?.clientHeight||0,tiny:[...document.querySelectorAll('button,summary')].filter(e=>e.offsetWidth&&(e.offsetWidth<44||e.offsetHeight<44)).map(e=>e.innerText)};
  });
  if(box.h>height+1||box.scroll>0||box.inner||box.tiny.length)console.log(width,n,box);
  assert(box.w<=width&&box.inner<2&&!box.tiny.length);assert(!/undefined|NaN/.test(await scope().innerText()));
  await p.screenshot({path:'output/life/'+(kit?'wk-':'')+width+'-'+n+'.png'});
 };
 await p.goto(url);await snap('title');await click('start');await snap('first');await life('first');await snap('firstDoor');await pick(1);await snap('print');await next();await snap('jobs');await pick();await next();await snap('spring');
 await life('career');await snap('career');await life('skills');await life('invest:craft');await snap('perks');await click('close');
 await life('menu');await snap('daily');await life('work');await snap('work');await pick();await snap('workresult');await p.reload();await next();
 await life('people');await snap('people');await life('person:rong');await life('visit:rong');await snap('hello');await pick();await next();
 await life('people');await life('person:rong');await life('visit:rong');await snap('request');await pick();await next();
 await life('people');await life('person:rong');await life('visit:rong');await snap('kept');await pick();await next();await snap('season');
 await pick(1);await snap('promotion');await next();await snap('summer');
 await life('menu');await life('map');await snap('map');await life('site:wharf');await life('walk:wharf');await pick();await next();await life('diary');await snap('diary');await click('close');
 if(process.env.FULL){
  let finished=false;
  for(let n=0;n<80;n++){
   const k=await p.evaluate(()=>[...document.querySelectorAll('dialog[open] .cap h2')].map(x=>x.textContent).join());
   if(k==='天亮之前'){
    await snap('cross');await click('life-pick','[data-index="0"]');finished=true;break;
   }
   if(!k){
    await life('menu');
    if(await scope().getByText('选职业、学本事或换差事').count()){await life('career');await life('calling');await snap('calling')}
    else await life('work');
   }
   await pick(Number(await scope().locator('[data-do=life-pick]:enabled').first().getAttribute('data-index')));await next();
  }
  assert(finished);await snap('night');
  for(let n=0;n<7;n++){await click('event');await click('choose');await click('continue')}
  await snap('end');await click('fates');await snap('fates');
  await p.reload();await snap('reloaded');
 }
 assert.deepEqual(errors,[]);console.log(width,'PASS');await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
