const isWebKit=process.env.BROWSER==='webkit';
const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const url=process.env.TEST_URL||require('node:url').pathToFileURL(require('node:path').resolve('index.html')).href;
(async()=>{
 const browser=isWebKit?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true});
 try{
 for(const [width,height] of (process.env.TEST_URL?[[390,844]]:[[320,568],[390,844],[844,390]])){
 const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'no-preference'});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('response',r=>{if(r.status()>=400)errs.push(r.url())});
 p.setDefaultTimeout(12000);
 const tap=async(action,more='')=>p.locator('dialog[open] [data-do='+action+']'+more+',body:not(:has(dialog[open])) main [data-do='+action+']'+more).tap();
 const shot=async(name)=>{
 await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.offsetWidth).map(i=>i.decode()));await Promise.all(document.getAnimations().map(a=>a.finished.catch(()=>{})))});
 const m=await p.evaluate(()=>{const c=document.querySelector('dialog[open] .contents');return {w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,inner:c?.scrollWidth-c?.clientWidth||0,scroll:c?.scrollHeight-c?.clientHeight||0}});
 console.log(name,m);assert(m.w<=width&&m.inner<=1);
 await p.screenshot({path:'output/accept/'+(isWebKit?'webkit-':'')+width+'-'+name+'.png'});
 };
 await p.goto(url);await tap('sound');await p.locator('.tools [aria-pressed=true]').waitFor();await tap('sound');
 await tap('settings');await tap('type');await tap('close');await tap('setup');await p.fill('#name','钟离秋雁南飞归来');await tap('short');await shot('large');
 await tap('settings');await tap('type');await tap('close');
 for(const [i,pair] of [['place','object'],['object','place'],['person','object'],['place','object'],['place','person'],['place','object']].entries()){
   await tap('explore');await tap('probe','[data-key='+pair[0]+']');await tap('explore','.alt');await tap('probe','[data-key='+pair[1]+']');await tap('event');
   const first=p.locator('dialog [data-do=choose]').first();
   assert.equal(await first.getAttribute('data-index'),'4');
   if(i===0||i===2)await shot('secret'+i);
   await first.tap();await p.locator('[data-do=continue]').waitFor();
   if(i===0){await p.reload();await p.locator('[data-do=continue]').waitFor();}
   await tap('continue');
 }
 await tap('event');await tap('choose','[data-index="0"]');await tap('continue');await shot('hidden-ending');
 assert.equal(await p.locator('main h1').innerText(),'两份名单');
 await tap('fates');await tap('roster');await tap('person','[data-key=ji]');await shot('unlocked');
 assert.deepEqual(errs,[]);await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
