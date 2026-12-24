const {chromium,webkit}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=process.env.TEST_URL||'http://127.0.0.1:4368/';
const dir='output/relationship-review/'+(process.env.RUN||'v5')+'/court';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 for(const [engine,w,h] of [[chromium,390,844],[webkit,320,568],[webkit,844,390]]){
  const b=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  const p=await b.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  p.setDefaultTimeout(12500);
  let resume,waiting;
  if(process.env.SLOW_POSE){
   const held=new Promise(r=>{resume=r});
   waiting=new Promise(resolve=>p.route('**/men5/shen/apart.webp',async route=>{resolve();await held;await route.continue()}));
  }
  const active=()=>p.locator('#folio[open],body:not(:has(dialog[open])) main');
  const tap=async s=>{const el=active().locator(s).first();await el.scrollIntoViewIfNeeded();await el.tap()};
  const act=a=>tap('[data-do="'+a+'"]'),life=k=>tap('[data-key="'+k+'"]'),beat=i=>tap('[data-do=date-pick][data-index="'+i+'"]');
  const shot=async tag=>{
   await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>!i.hidden&&(i.offsetWidth||i.matches("#stage img.cast"))).map(i=>i.decode()))});
   await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
   if(['work','risk','apart','shen'].includes(tag)){
    const visible=await p.locator('#stage img.cast').evaluate(el=>el.naturalWidth>0&&el.getBoundingClientRect().height>100&&getComputedStyle(el).opacity>.1);
    assert(visible,tag+' missing portrait');
   }
   if(['people','power','order'].includes(tag)){
    const head=await p.locator('#folio .cap h2').boundingBox();
    assert(head&&head.x+head.width<=w&&head.height<100,'caption clipped '+tag);
    const back=await p.locator('#folio .court-back').boundingBox();
    assert(back&&back.x>=0&&back.width<110&&back.height>=44);
    const panel=p.locator('#folio .contents');
    if(await panel.evaluate(e=>e.scrollHeight-e.clientHeight>5))assert(await p.locator('#folio .more-below').isVisible());
   }
   const text=await active().innerText();assert(!/undefined|NaN/.test(text));
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&(!document.querySelector('#folio[open]')||document.querySelector('#folio .contents').scrollWidth<=innerWidth)));
   await p.screenshot({path:dir+'/'+w+'-'+tag+'.jpg',quality:90});
  };
  try{
   await p.goto(root,{waitUntil:'domcontentloaded'});await act('start');await shot('start');await life('register');await shot('register');
   await active().locator('[data-do=life-pick]').filter({hasText:'争外院掌事'}).tap();
   await act('life-follow');await shot('power');await life('power:seal');await shot('people');await life('court:shen');await shot('shen');
   await act('life-pick');await beat(0);await shot('work');
   const before=await active().innerText();await p.reload({waitUntil:'domcontentloaded'});
   await p.locator('[data-do=date-pick]').first().waitFor();assert.equal(await active().innerText(),before);
   await beat(-1);await act('life-follow');await act('life-pick');await beat(1);await beat(-1);
   await act('life-follow');await act('life-pick');await beat(1);await beat(-1);await shot('letter');
   await act('life-follow');await act('life-pick');await shot('risk');await beat(1);
   if(waiting){
    await Promise.race([waiting,p.waitForTimeout(3500)]);
    const pose=await p.locator('#stage img.cast').evaluate(i=>[i.dataset.preview,i.offsetWidth,getComputedStyle(i).backgroundImage]);
    await p.screenshot({path:dir+'/'+w+'-held.jpg'});
    resume();assert(pose[0]?.endsWith('/work.webp')&&pose[1]>100&&pose[2].includes('work.webp'),JSON.stringify(pose));
   }
   await shot('apart');assert.equal(await p.locator('#stage img.cast').getAttribute('data-preview'),null);await beat(0);await beat(-1);await act('life-follow');
   await life('court:rise');await shot('promotion');await act('life-pick');await act('life-follow');await shot('order');await life('court:order');await act('life-pick');
   await p.locator('.consequence').waitFor();await shot('earned');assert((await active().innerText()).includes('技能点'));
   if(process.env.ALL_RANKS){
    const version=new URL(root).pathname.match(/\/v(\d+)\//);
    const key='yanhui-easy-'+(version?'archive-v'+version[1]+'-':'')+'rebuild-v4';
    const ids=['steward','council','regent'];
    for(const [n,name] of ids.entries()){
     const save=fs.readFileSync('output/rank-fixtures/'+n+'.json','utf8');
     await p.evaluate(([k,s])=>localStorage.setItem(k,s),[key,save]);
     await p.reload({waitUntil:'domcontentloaded'});
     await p.locator('#folio [data-do=life-pick]').first().waitFor();
     await shot(name);assert((await p.locator('#stage img.background').first().getAttribute('src')).endsWith('/places5/'+name+'.webp'));
     await act('life-pick');await shot(name+'-won');
    }
   }
   assert.deepEqual(errors,[]);console.log('PASS court UI',w,'register, negotiation, reload after choice, pause, resume, letter, seizure, promotion and order');
  }catch(e){console.error(errors,await p.locator('body').innerText().then(t=>t.slice(-490)));await p.screenshot({path:dir+'/'+w+'-error.jpg'});throw e}finally{await b.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
