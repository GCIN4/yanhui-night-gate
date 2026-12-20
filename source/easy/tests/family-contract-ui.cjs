// Verify the contract through visible mobile controls and the saved production state.
const {chromium,webkit}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const url=process.env.TEST_URL||'http://127.0.0.1:4187/';
const version=new URL(url).pathname.split('/').find(s=>/^v\d+$/.test(s));
const key=version?'yanhui-easy-archive-'+version+'-rebuild-v4':'yanhui-easy-rebuild-v4';
const out='output/relationship-review/'+(process.env.RUN||'contracts');fs.mkdirSync(out,{recursive:true});
(async()=>{
 for(const [engine,w,h] of [[chromium,390,844],[webkit,320,568],[webkit,844,390]]){
  const b=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try{
   const p=await b.newPage({viewport:{width:w,height:h},hasTouch:true,isMobile:true,reducedMotion:'reduce'}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
   p.setDefaultTimeout(12000);
   const active=()=>p.locator('#folio[open],body:not(:has(dialog[open])) main');
   const tap=s=>active().locator(s).first().tap();
   const action=a=>tap('[data-do="'+a+'"]'),life=id=>tap('[data-do=life][data-key="'+id+'"]');
   const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
   const load=async name=>{await p.evaluate(([k,s])=>localStorage.setItem(k,s),[key,fs.readFileSync('output/family-fixtures/'+name+'.json','utf8')]);await p.reload({waitUntil:'domcontentloaded'})};
   const pick=async text=>{await active().locator('[data-do=life-pick]:not([disabled])').filter({hasText:text}).first().tap();await p.locator('.consequence').waitFor()};
   const settle=async()=>{if(await active().locator('[data-do=life-next]').count())await action('life-next');else {await action('life-change');if(await p.locator('#folio[open]').count())await action('close')}};
   const openChild=async id=>{await life('romances');await life('family:album');await life('family:child:'+id)};
   const shot=async name=>{
    await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.offsetWidth&&!i.hidden).map(i=>i.decode()))});
    const body=await active().innerText();assert(!/undefined|NaN/.test(body));
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('#folio[open] .contents')].every(e=>e.scrollWidth<=e.clientWidth+1)));
    await p.screenshot({path:out+'/'+w+'-'+name+'.jpg',quality:88});
   };
   await p.goto(url,{waitUntil:'domcontentloaded'});await load('multi-households');
   let data=await state();const id=data.life.children[0].id,face=data.life.children[0].appearanceVariant;
   await openChild(id);await life('family:rename-'+id);await p.fill('#family-name','阿禾');await action('family-name-save');
   assert.equal((await state()).life.children[0].name,'阿禾');
   await life('family:transfer-'+id);await shot('exchange-choices');
   const before=await state();await pick('送给邵明珠');let after=await state();
   assert.equal(after.life.money,before.life.money+10);assert.equal(after.life.children[0].transfer.to,'shao');assert.equal(after.life.children[0].appearanceVariant,face);
   await p.reload({waitUntil:'domcontentloaded'});await settle();await openChild(id);await shot('active-contract');
   for(const k of ['rename','guardian','return','career','bring'])assert.equal(await active().locator('[data-key="family:'+k+'-'+id+'"]').count(),0,k);
   await life('family:redeem-'+id);await shot('redemption');const cash=(await state()).life.money;
   await pick('花 14 钱');after=await state();assert.equal(after.life.money,cash-14);assert.equal(after.life.children[0].transfer.status,'redeemed');
   await settle();await openChild(id);assert.equal(await active().locator('[data-key="family:transfer-'+id+'"]').count(),0);
   await shot('redeemed');await action('close');
   await load('exchange-followup');data=await state();const followId=data.life.children[0].id;
   await openChild(followId);await life('family:exchangeevent-'+followId);await shot('naming-letter');
   const old=(await state()).life.money;await pick('花 2 钱');assert.equal((await state()).life.money,old-2);
   await p.reload({waitUntil:'domcontentloaded'});assert.equal((await state()).life.children[0].transfer.followup.choice,'retain');
   assert.deepEqual(errors,[]);console.log('PASS',engine.name(),w,'rename, real cash exchange, lost control, exact redemption fee, one-time resource, naming reply and saved contract');
  }finally{await b.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
