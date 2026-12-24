// Start from an empty browser and use visible controls, without injecting progress.
const {chromium,webkit}=require('playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const url=process.env.TEST_URL||'http://127.0.0.1:4187/';
const version=new URL(url).pathname.split('/').find(s=>/^v\d+$/.test(s));
const key=version?'yanhui-easy-archive-'+version+'-rebuild-v4':'yanhui-easy-rebuild-v4';
const out='output/relationship-review/'+(process.env.RUN||'onboarding');fs.mkdirSync(out,{recursive:true});
(async()=>{
 for(const [engine,width,height] of [[chromium,390,844],[webkit,320,568]]){
  const b=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try{
   const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),errors=[],transcript=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
   p.setDefaultTimeout(12000);
   const active=()=>p.locator('#folio[open],body:not(:has(dialog[open])) main');
   const tap=async selector=>{await active().locator(selector).first().tap()};
   const action=a=>tap('[data-do="'+a+'"]'),life=id=>tap('[data-do=life][data-key="'+id+'"]');
   const save=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
   const record=async label=>{
    await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.offsetWidth&&!i.hidden).map(i=>i.decode()))});
    const text=await active().innerText();assert(!/undefined|NaN/.test(text));transcript.push(label+'\n'+text);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('#folio[open] .contents')].every(e=>e.scrollWidth<=e.clientWidth+1)));
    await p.screenshot({path:out+'/'+width+'-'+label+'.jpg',quality:88});
   };
   const choose=async pattern=>{
    const btn=active().locator('[data-do=life-pick]:not([disabled])').filter({hasText:pattern}).first();
    assert(await btn.count(),'Missing choice '+pattern);assert(!(await btn.isDisabled()));
    await btn.tap();await p.locator('.consequence').waitFor();
    let turns=0;
    while(await active().locator('[data-do=date-pick]').count()){
     const x=(await save()).life.result.together;
     if(x.first||x.phase==='game')await record('date-'+x.phase+turns);
     if(x.phase==='branch'){await p.reload({waitUntil:'domcontentloaded'});assert.deepEqual((await save()).life.result.together,x)}
     const i=x.phase==='game'?1-x.wind[x.throws.length]:x.phase==='after'&&!x.throws.length?1:x.phase==='end'?-1:0;
     await tap('[data-do=date-pick][data-index="'+i+'"]');
     assert(++turns<=16);
    }
   };
   const another=()=>action('life-another');
   const settle=async()=>{
    if(await active().locator('[data-do=life-next]').count())await action('life-next');
    else {await action('life-change');if(await p.locator('#folio[open]').count())await action('close')}
   };
   const pass=async()=>{
    await life('pay');await p.locator('.consequence').waitFor();await settle();
    if(await active().locator('[data-key=decline]').count()){await life('decline');await settle()}
   };
   await p.goto(url,{waitUntil:'domcontentloaded'});await action('start');await record('arrival');
   await life('register');await choose('暂住南埠');await settle();
   await life('romances');await record('choose-person');await life('love:lu');await record('first-date');
   await choose(/./);assert.equal((await save()).life.loves.lu.romance.closeness,1);await another();
   await life('love:lu');await record('second-meeting');await choose('陪他坐下刷马');await another();
   await life('love:lu');await record('private-talk');await choose(/./);await another();
   assert.equal((await save()).life.loves.lu.romance.closeness,3);
   await life('love:lu');await record('waiting-next-season');
   assert.equal(await active().locator('#vow-reason').count(),1);
   const waiting=await active().innerText();
   assert.equal(waiting.split('下季再来').length,2);
   assert(!waiting.includes('你肯不肯')&&waiting.includes('马厩门口的风'));
   assert.equal(await active().locator('[data-do=life-pick][disabled][aria-describedby=vow-reason]').count(),2);
   assert(await active().locator('.meeting').evaluate(e=>e.getBoundingClientRect().top>=innerHeight*.19));
   const routesVisible=()=>active().locator('#vow-reason').evaluate(e=>{
    const panel=e.closest('.contents').getBoundingClientRect();
    return e.getBoundingClientRect().top>=panel.top-1&&e.nextElementSibling.getBoundingClientRect().bottom<=panel.bottom+1;
   });
   for(let n=0;n<4&&!await routesVisible();n++)await tap('.more-below');
   assert(await routesVisible(),'Locked routes must be visible with their shared reason');
   await record('waiting-routes');
   const beforeMemory=await save();
   await tap('.date-memory summary');
   assert.match(await active().locator('.date-memory p').innerText(),/红线轴/);
   await tap('.date-memory summary');
   assert.deepEqual(await save(),beforeMemory);
   await action('close');
   await life('menu');await life('rest');await life('skip');await choose(/./);await pass();
   assert.equal((await save()).life.s,1);
   await life('romances');await life('love:lu');await record('confirm-relationship');
   assert.equal(await active().locator('#vow-reason').count(),0);
   assert((await active().innerText()).includes('你肯不肯'));
   const stageChoices=active().locator('[data-do=life-pick]:not([disabled])');
   const firstTitle=await stageChoices.first().innerText();assert(!/先不定|只做朋友/.test(firstTitle));
   await choose(/./);await another();
   assert.equal((await save()).life.loves.lu.stage,'public');
   await life('love:lu');await record('different-wishes');await choose('请他陪你回去');await another();
   await life('love:lu');await record('listen-to-the-past');
   await choose('问起他鞍旁空着的鞭套');await another();
   await life('love:lu');await record('first-contact');await choose('让他坐近些');
   const state=await save();assert.equal(state.life.loves.lu.romance.earned.longTalk,1);assert.equal(state.life.loves.lu.romance.closeness,7);assert.equal(state.life.loves.lu.romance.contacts[0].type,'kiss');
   await p.reload({waitUntil:'domcontentloaded'});assert.deepEqual((await save()).life.loves.lu,state.life.loves.lu);
   await record('saved-contact-result');await pass();
   await life('romances');await record('family-unlocked');
   assert.match(await active().innerText(),/孩子/);assert.deepEqual(errors,[]);
   fs.writeFileSync(out+'/'+width+'-transcript.txt',transcript.join('\n\n'));
   console.log('PASS',engine.name(),width,'empty save, lodging, 3 meetings, explicit waiting, voluntary relationship, disagreement, past, contact, reload and family unlock');
  }finally{await b.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
