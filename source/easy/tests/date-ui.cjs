const {chromium,webkit}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=process.env.TEST_URL||'http://127.0.0.1:4279/';
const dir='output/relationship-review/'+(process.env.RUN||'dates')+'/portraits';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 for(const [engine,w,h] of [[chromium,390,844],[webkit,320,568]]){
  const b=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try{
   const p=await b.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
   const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   p.setDefaultTimeout(6000);
   const tap=async s=>{const el=p.locator('#folio[open] '+s+', body:not(:has(dialog[open])) main '+s).first();await el.scrollIntoViewIfNeeded();await el.tap()};
   const act=a=>tap('[data-do="'+a+'"]'),life=k=>tap('[data-key="'+k+'"]'),beat=i=>tap('[data-do=date-pick][data-index="'+i+'"]');
   const shot=async tag=>{
    await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.offsetWidth&&!i.hidden).map(i=>i.decode()))});
    assert(!/undefined|NaN/.test(await p.locator('#folio').innerText()));
    assert(await p.evaluate(()=>document.querySelector('#folio .contents').scrollWidth<=innerWidth));
    await p.screenshot({path:dir+'/'+w+'-'+tag+'.jpg',quality:90});
   };
   await p.goto(root,{waitUntil:'domcontentloaded'});await act('start');await life('register');
   await p.locator('[data-do=life-pick]').filter({hasText:'暂住南埠'}).tap();
   await p.locator('.consequence').waitFor();await act('life-change');if(await p.locator('#folio[open]').count())await act('close');
   const baseline=await p.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
   for(const id of 'lu du shen yan qiu he bo pei wen'.split(' ')){
    await p.evaluate(s=>{for(const [k,v] of Object.entries(s))localStorage.setItem(k,v)},baseline);await p.reload({waitUntil:'domcontentloaded'});
    await life('romances');await life('love:'+id);
    const cast=p.locator('#stage .cast');
    await cast.waitFor({state:'visible'});
    assert((await cast.getAttribute('src')).endsWith('distinct/'+id+'.webp'));
    await shot(id+'-first');
    await act('life-pick');await p.locator('[data-do=date-pick]').first().waitFor();await shot(id+'-warm');
    assert((await p.locator('#stage .cast').getAttribute('src')).endsWith('dates/'+id+'.webp'),id);
    if(id!=='lu')continue;
    await beat(0);await beat(0);await beat(1);await beat(-1);
    await act('life-another');await life('date-box');await tap('summary');await shot('box');
    await act('token-buy');await tap('summary');await shot('bought');await life('love:lu');
    await p.locator('[data-do=life-pick]').filter({hasText:'陪他坐下刷马'}).tap();
    await beat(2);await shot('moment');await p.reload({waitUntil:'domcontentloaded'});await beat(1);await beat(0);await beat(1);await beat(0);await beat(0);await beat(0);await beat(-1);
    await act('life-another');await life('date-box');await tap('summary');await shot('memory');
    assert((await p.locator('#folio').innerText()).includes('鞭套'));
   }
   assert.deepEqual(errors,[]);console.log('PASS',w,'9 portraits, first and warm, token buy, gesture, reload, follow-up, memory');
  }finally{await b.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
