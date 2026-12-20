const { chromium } = require('playwright');
const assert = require('node:assert/strict');
require('node:fs').mkdirSync('output/accept',{recursive:true});
const url=process.env.TEST_URL||'http://127.0.0.1:4187/';
const cases=[
 {route:'ferry',moves:[0,1,2,0,1,1,3],probes:{},title:'改道的囚车'},
 {route:'seal',moves:[4,0,0,0,1,2,3],probes:{0:['place','object'],3:['person']},title:'开闸人'},
 {route:'witness',moves:[0,0,0,3,4,0,3],probes:{4:['place','person']},title:'同船姊妹'},
];
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 for(const {route,moves,probes,title} of cases){
  const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  const tap=async(action,suffix='')=>p.locator('dialog[open] [data-do='+action+']'+suffix+',body:not(:has(dialog[open])) main [data-do='+action+']'+suffix).tap();
  async function save(name){
   await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))});
   await p.screenshot({path:'output/accept/live-'+name+'.png'});
  }
  await p.goto(url);await tap('setup');await tap('short');
  for(const [i,move] of moves.entries()){
   if(probes[i]){
    await tap('explore');
    for(const [j,key] of probes[i].entries()){
     if(j)await tap('explore','.alt');
     await tap('probe','[data-key='+key+']');
    }
   }
   if(route==='ferry'&&i<6)await save('chapter'+(i+1));
   if(i===6){
    await p.reload();
    await save(route+'-scene');
   }
   await tap('event');
   if(i===6){
    assert.equal(await p.locator('dialog [data-do=choose]').first().getAttribute('data-index'),'3');
    await save(route+'-choices');
   }
   await tap('choose','[data-index="'+move+'"]');await tap('continue');
  }
  assert.equal(await p.locator('main h1').textContent(),title);
  await save(route+'-ending');await tap('fates');await save(route+'-people');
  if(route==='ferry')assert((await p.locator('#folio[open]').textContent()).includes('桑禾'));
  assert.deepEqual(errors,[]);console.log(route,title,'passed');await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
