const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const url=process.env.TEST_URL||'http://127.0.0.1:4173/';
(async()=>{
 for(const engine of process.env.LIVE?[chromium]:[chromium,webkit]){
  const width=engine===chromium?390:320;
  const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try{
   const p=await browser.newPage({viewport:{width,height:width===390?844:568},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
   p.setDefaultTimeout(11000);p.setDefaultNavigationTimeout(90000);
   const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('response',r=>{if(r.status()>=400)errs.push(r.url())});
   const book=p.locator('#folio[open]');
   const tap=(a,x='')=>p.locator('#folio[open],body:not(:has(dialog[open])) main').locator('[data-do="'+a+'"]'+x).first().tap();
   const life=k=>tap('life','[data-key="'+k+'"]');
   const pick=async i=>{await tap('life-pick','[data-index="'+i+'"]');await book.locator('[data-do=life-next]').waitFor()};
   const next=()=>tap('life-next');
   const snapshot=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('yanhui-rebuild-v4')));
   const shot=async name=>{
    const ok=await book.evaluate(async b=>{
     await document.fonts.ready;
     const el=b.querySelector('.contents');
     return !/undefined|NaN/.test(b.innerText)&&el.scrollWidth<=el.clientWidth+1&&document.documentElement.scrollWidth<=innerWidth&&[...b.querySelectorAll('button,summary')].every(e=>!e.offsetWidth||(e.offsetWidth>=44&&e.offsetHeight>=44));
    });
    assert(ok,name);
    await p.screenshot({path:'output/accept/dialogue/'+width+'-'+name+'.png'});
   };
   const lookup=async(name,number)=>{
    const old=await snapshot(),before=await book.locator('.contents').innerText();
    if(number)await book.locator('dt').filter({hasText:number}).first().tap();else await tap('guide');
    assert.match(await book.innerText(),/数值怎么看/);
    if(number)assert((await book.locator('details[open] summary').innerText()).includes(number));
    await shot(name);
    await tap('guide-back');
    assert.deepEqual(await snapshot(),old);
    assert.equal(await book.locator('.contents').innerText(),before);
   };
   await p.goto(url,{waitUntil:'domcontentloaded'});await tap('start');await life('first');
   await lookup('first-help');await pick(2);assert.match(await book.innerText(),/账房就会盯着你/);
   await lookup('watch','怀疑度');await next();await tap('ask');await shot('packets');
   const marked=await snapshot();assert(marked.life.interviews.packets);assert.equal(marked.life.used,0);
   await lookup('packets-help');await tap('ask');await pick(0);await shot('appointed');assert.match(await book.innerText(),/4 件事/);
   await p.reload({waitUntil:'domcontentloaded'});await next();await life('career');await lookup('career-help','上司认可');await tap('close');
   await life('diary');await book.getByText(/重读追问/).tap();assert.match(await book.innerText(),/周婶/);await shot('notebook');
   await life('venture:record');await lookup('project-help');await tap('close');
   await life('menu');await life('map');await life('site:wharf');
   await lookup('port-help');await book.locator('.back-map').tap();
   await book.locator('.city-chart').waitFor();await shot('map-back');
   await tap('close');assert.equal((await snapshot()).life.used,0);
   await tap('settings');await tap('coaching');await tap('close');
   await p.reload({waitUntil:'domcontentloaded'});await life('menu');await lookup('menu-help','技能点');await life('work');await pick(0);
   assert.equal(await book.locator('[data-lesson]').count(),0);await next();await tap('settings');await tap('coaching');await tap('close');
   for(let i=0;i<12;i++){
    await life('menu');await life('rest');await life('skip');await pick(0);await next();
    await tap('ask');await tap('ask');
    const which=i===4?'请分钱的女孩':i===9?'把孩子们核过':null;
    if(which){const b=book.locator('[data-do=life-pick]').filter({hasText:which});await pick(await b.getAttribute('data-index'))}
    else await pick(0);
    if(!i)assert.match(await book.innerText(),/每季只发一次/);
    await next();
    if(i===3||i===7){
     await tap('ask');if(i===3){await shot('rice-money');await lookup('winter-help')}
     await tap('ask');await pick(0);await next();
    }
   }
   assert((await snapshot()).life.flags.receiptWrit);
   await tap('life-pick','[data-index="0"]');await tap('event');assert.match(await book.innerText(),/探查 2 次/);await lookup('night-guide');await tap('close');
   await tap('log');await lookup('ledger-guide');await tap('close');
   for(const i of [2,1,2]){await tap('event');await tap('choose','[data-index="'+i+'"]');await tap('continue')}
   await tap('explore');await tap('probe','[data-key="wood"]');await shot('witness');assert.match(await book.innerText(),/周婶/);
   assert((await snapshot()).clues.some(q=>q.id==='shore-voice'));await tap('event');await tap('choose','[data-index="0"]');await book.locator('[data-do=continue]').waitFor();
   assert.match(await book.innerText(),/归字号，今夜过闸/);assert.doesNotMatch(await book.innerText(),/锁眼/);await shot('receipt-proof');
   assert.deepEqual(errs,[]);
   console.log(engine.name(),width,'PASS guide return, ask, saved diary, toggle, 12 seasons, school, petition, witness');
  }finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
