const isWebKit=process.env.BROWSER==='webkit';
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path');
const url=process.env.TEST_URL||require('node:url').pathToFileURL(path.resolve('index.html')).href;
(async()=>{
const browser=isWebKit?await webkit.launch({headless:true}):await chromium.launch({channel:'chrome',headless:true});
try{
 for(const [width,height] of [[390,844],[1440,900],[320,568],[375,667],[768,1024],[844,390],[1024,768],[430,932]]){
 const p=await browser.newPage({viewport:{width,height},hasTouch:width<1024,isMobile:width<1024,reducedMotion:'reduce'});
 p.setDefaultTimeout(8000);
 const errors=[];p.on('pageerror',err=>{console.error(err);errors.push(String(err))});
 p.on('requestfailed',r=>errors.push(r.url()));
 const click=async(action,idx=0)=>{const loc=p.locator('dialog[open] [data-do="'+action+'"],body:not(:has(dialog[open])) main [data-do="'+action+'"]').nth(idx);await loc[width<1024?'tap':'click']()};
 const check=async(name)=>{
 await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(im=>im.decode()))});
 const q=await p.evaluate(()=>({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,scroll:[...document.querySelectorAll('dialog[open] .contents')].map(e=>e.scrollHeight-e.clientHeight),small:[...document.querySelectorAll('button,summary')].filter(e=>e.offsetWidth&&e.offsetHeight<44).map(e=>e.innerText),bad:[...document.images].filter(e=>e.complete&&!e.naturalWidth).map(e=>e.src)}));
 if(q.width>width||q.small.length||q.bad.length||q.height>height+2||q.scroll[0]>1)console.log(width,name,JSON.stringify(q));
 assert(q.width<=width);assert.equal(q.small.length,0);
 if([390,1440,320,844,375].includes(width))await p.screenshot({path:'output/accept/'+(isWebKit?'webkit-':'')+width+'-'+name+'.png'});
 };
 await p.goto(url);await check('cover');await click('setup');await check('setup');await p.fill('#name','青梅');await p.selectOption('select[name=origin]','canal');await click('short');await check('arrival');
 await click('event');await check('choices');await click('explore');await check('explore');await click('probe');await check('discovery');await click('event');await click('choose');await p.locator('[data-do=continue]').waitFor();await check('result');
 await click('close');await p.reload();await p.locator('[data-do=continue]').waitFor();await click('continue');await check('ledger');await click('roster');await click('person',1);await check('roster');await click('close');await click('log');await check('log');await click('close');
 for(let i=2;i<=7;i++){await click('event');await click('choose');await click('continue')}
 await check('ending');await click('fates');await check('fates');await click('restart');await click('fresh');await click('short');await click('event');await click('close');
 assert.deepEqual(errors,[]);console.log(width,'passed');await p.close();
 }
}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
