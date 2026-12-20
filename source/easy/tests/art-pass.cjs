// Test the actual standalone build and the public site using the same hit targets.
const {chromium,webkit}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const {KIT,CLASSIC,TEST_URL,RUN,FAST}=process.env;
const dir='output/art-review/'+RUN+'/'+(KIT?'webkit':'chrome')+(CLASSIC?'-classic':'-easy');
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const b=await(KIT?webkit.launch():chromium.launch({channel:'chrome'}));
 try{
 for(const [w,h] of FAST?[[320,568]]:[[320,568],[390,844],[844,390],[1440,900]]){
  const p=await b.newPage({viewport:{width:w,height:h},isMobile:w<1000,hasTouch:true,reducedMotion:'reduce'});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
  p.setDefaultTimeout(TEST_URL.startsWith('https')?30000:6000);
  const area=()=>p.locator('#folio[open],body:not(:has(dialog[open])) main');
  const click=async selector=>{const c=area().locator(selector).first();await c.waitFor();await c.tap()};
  const act=a=>click('[data-do="'+a+'"]'),life=k=>click('[data-key="'+k+'"]');
  const shot=async name=>{
   await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.offsetWidth).map(i=>i.decode()));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
   const x=await p.evaluate(()=>({wide:document.documentElement.scrollWidth-innerWidth,body:[...document.querySelectorAll('#folio[open] .contents')].some(c=>c.scrollWidth>c.clientWidth+1)}));
   assert(x.wide<=1&&!x.body,JSON.stringify([w,name,x]));
   await p.screenshot({path:dir+'/'+w+'-'+name+'.png'});
  };
  const used=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)).life.used,CLASSIC?'yanhui-rebuild-v4':'yanhui-easy-rebuild-v4');
  await p.goto(TEST_URL,{waitUntil:'domcontentloaded',timeout:60000});await p.locator('main [data-do=start]').waitFor();
  await p.locator('#stage .light-pass').waitFor();await p.locator('.edge-light').waitFor();await shot('01-cover');
  await act('start');await life('first');await act('life-pick');await act('life-next');await click('[data-do=life-pick][data-index="1"]');await act('life-follow');
  const jobs=area().locator('[data-do=life-pick]');await jobs.last().waitFor();assert.equal(await jobs.count(),4);
  await shot('02-jobs');
  const sizes=await jobs.evaluateAll(a=>a.map(b=>Math.round(b.getBoundingClientRect().height)));assert(Math.min(...sizes)>=44);
  const hit=async c=>{await c.scrollIntoViewIfNeeded();assert(await c.evaluate(b=>{const r=b.getBoundingClientRect();return b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}))};
  await hit(jobs.nth(1));await hit(jobs.last());await shot('03-last');
  await jobs.last().tap();await area().locator('.consequence').waitFor();
  assert((await area().innerText()).includes('听漏院'));
  if(CLASSIC){await act('life-next');await life('menu');await life('map')}
  else {await act('close');await life('map')}
  await p.locator('.city-chart .place-pin').first().waitFor();
  const check=async()=>{
   const pins=await p.locator('.place-pin').evaluateAll(all=>all.map(s=>{const row=s.closest('.row'),b=row.getBoundingClientRect();return {h:b.height,l:b.left,t:b.top,r:b.right,b:b.bottom,hit:row.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))}}));
   assert.equal(pins.length,8);assert.equal(await p.locator('.map-thread path').count(),8);
   for(const [i,a] of pins.entries()){
    assert(a.hit&&a.h>=44&&a.l>=0&&a.r<=p.viewportSize().width&&a.t>=0&&a.b<=p.viewportSize().height,JSON.stringify([w,a]));
    for(const z of pins.slice(i+1))assert(a.l>=z.r||z.l>=a.r||a.t>=z.b||z.t>=a.b);
   }
  };
  assert.equal(await used(),0);await shot('04-map');await check();
  await click('.open-map-art');await p.locator('.map-viewer[open]').waitFor();await p.locator('.zoom-map').tap();
  const offset=()=>p.locator('.view-scroll.zoomed').evaluate(x=>[x.scrollLeft,x.scrollTop]);
  const [x,y]=await offset();assert(x>0&&y>0);await p.mouse.move(w/2,h/2);await p.mouse.down();await p.mouse.move(w/2+40,h/2+48,{steps:6});await p.mouse.up();
  const [u,v]=await offset();assert(u<x&&v<y,JSON.stringify([w,x,y,u,v]));await shot('05-zoom');
  await p.locator('.return-map').tap();await p.locator('.map-viewer').waitFor({state:'detached'});
  await click('.chart-switch');assert.equal(await p.locator('.as-list .row').count(),8);await click('.chart-switch');
  if(w===390){await p.setViewportSize({width:h,height:w});await p.waitForTimeout(250);await check();await p.setViewportSize({width:w,height:h});await p.waitForTimeout(250);await check()}
  for(const k of ['study','court','tower','market','garden','paper','reed','wharf']){
   await life('site:'+k);await p.locator('.back-map').waitFor();if(['study','wharf'].includes(k))await shot('06-'+k);
   await click('.back-map');await p.locator('.city-chart').waitFor();assert.equal(await used(),0);
  }
  await life('site:wharf');await act('life-pick');await area().locator('.consequence').waitFor();assert.equal(await used(),1);
  assert.deepEqual(errors,[]);console.log('PASS',w,'jobs',sizes,'8 pins, drag, return, one paid action');await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
