const {chromium,webkit}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=process.env.TEST_URL||'http://127.0.0.1:4368/';
const dir='output/relationship-review/'+(process.env.RUN||'v5')+'/private';
const version=new URL(root).pathname.match(/\/v(\d+)\//);
const key='yanhui-easy-'+(version?'archive-v'+version[1]+'-':'')+'rebuild-v4';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 for(const [engine,w,h] of [[chromium,390,844],[webkit,320,568],[webkit,844,390]]){
  const b=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  const p=await b.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  p.setDefaultTimeout(6000);
  const tap=async s=>{const el=p.locator(s).first();await el.scrollIntoViewIfNeeded();await el.tap()};
  const beat=i=>tap('#folio [data-do=date-pick][data-index="'+i+'"]');
  const get=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)).life,key);
  const load=async(id,folder)=>{
   const save=fs.readFileSync('output/'+folder+'-fixtures/'+id+'.json','utf8');
   await p.evaluate(([k,s])=>localStorage.setItem(k,s),[key,save]);await p.reload({waitUntil:'domcontentloaded'});
   await tap('main [data-key=romances]');await tap('#folio [data-key="love:'+id+'"]');
  };
  try{
   await p.goto(root,{waitUntil:'domcontentloaded'});
   const cast=(await p.locator('head').getAttribute('data-men-scenes')).split(' ').filter(Boolean);
   const replies=(await p.locator('head').getAttribute('data-reply-scenes')||'').split(' ').filter(Boolean);
   if(process.env.ALL_REPLIES)assert.equal(replies.length,10);
   if(process.env.ALL_POSES)assert.equal(cast.length,10);
   const shot=async(id,pose)=>{
    const image=p.locator('#stage .cast');await image.evaluate(e=>e.decode());
    const src=await image.getAttribute('src');
    if(cast.includes(id))assert(src.endsWith('/men5/'+id+'/'+pose+'.webp'),src+' '+pose);
    await p.evaluate(async()=>{await document.fonts.ready;await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))});
    assert(!/undefined|NaN/.test(await p.locator('#folio').innerText()));
    assert(await p.evaluate(()=>document.querySelector('#folio .contents').scrollWidth<=innerWidth));
    await p.screenshot({path:dir+'/'+w+'-'+id+'-'+pose+'.jpg',quality:90});
   };
   const list=w===844?['shen','wen']:fs.readdirSync('output/court-fixtures').filter(f=>f.endsWith('.json')).map(f=>f.split('.')[0]);
   for(const id of list){
    await load(id,'court');const u=(await get()).used;
    await tap('#folio [data-thread=risk]');await p.locator('#folio [data-do=date-pick]').first().waitFor();await shot(id,'work');
    await beat(1);await shot(id,'apart');await beat(1);await tap('[data-do=court-stay]');await beat(0);
    const prev=await get();await tap('#folio [data-recall]');const log=p.locator('.scene-transcript');
    assert((await log.innerText()).includes(prev.result.together.text));await tap('.scene-transcript button');assert.deepEqual(await get(),prev);
    if(id==='shen'){await p.reload({waitUntil:'domcontentloaded'});assert.deepEqual((await get()).result,prev.result)}
    await beat(0);assert((await get()).loves[id].romance.story.call);assert.equal((await get()).used,u+1);await beat(-1);
    if(replies.includes(id)){
     await load(id,'court');await tap('#folio [data-thread=risk]');await beat(0);await beat(0);await shot(id,'reply');
     await p.reload({waitUntil:'domcontentloaded'});await p.locator('#stage .cast').waitFor();
     assert((await p.locator('#stage .cast').getAttribute('src')).endsWith('/reply.webp'));
    }
    await load(id,'date');await p.locator('#folio [data-do=life-pick]').filter({hasText:'单独见面'}).first().tap();
    await beat(1);await shot(id,'close');await beat(1);
    assert.equal(await p.locator('[data-illustration]').count(),0);assert(!((await p.locator('#stage .cast').getAttribute('src')).includes('/embrace/')));
    if(cast.includes(id))assert((await p.locator('#stage .cast').getAttribute('src')).endsWith('/apart.webp'));
   }
   assert.deepEqual(errors,[]);console.log('PASS',w,list.length,'partners, in-scene visits, recap, choice memory, distance after close-up,',cast.length,'pose sets active');
  }catch(e){console.error(errors,(await p.locator('body').innerText()).slice(-450));throw e}finally{await b.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
