// Touch through two distinct lives without editing saves or bypassing decisions.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
const url=process.env.TEST_URL||'http://127.0.0.1:4173/';
const kit=process.env.BROWSER==='webkit',width=+(process.env.WIDTH||390);
(async()=>{
 const browser=await(kit?webkit.launch():chromium.launch({channel:'chrome'}));
 try{
 const p=await browser.newPage({viewport:{width,height:width===844?390:width===320?568:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 const errors=[];
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});p.on('pageerror',e=>{errors.push(String(e));console.error(e)});
 p.setDefaultTimeout(8500);
 await p.addInitScript(()=>{
  const Audio=window.AudioContext||window.webkitAudioContext;
  window.__audio=[];if(Audio)window.AudioContext=class extends Audio{constructor(...args){super(...args);window.__audio.push(this)}};
 });
 const scope=()=>p.locator('dialog[open],body:not(:has(dialog[open])) main');
 const tap=async(action,attr='')=>{
  const b=scope().locator('[data-do="'+action+'"]'+attr).first();
  try{await b.tap()}catch(err){console.log(await scope().innerText());throw err}
 };
 const life=k=>tap('life','[data-key="'+k+'"]');
 const name=async(label)=>{
  const b=scope().locator('button:enabled').filter({hasText:label}).first();
  try{await b.tap()}catch(err){console.log(label,await scope().innerText());throw err}
 };
 async function snap(tag){
  await p.evaluate(()=>document.fonts.ready);
  await p.evaluate(()=>Promise.all([...document.images].filter(i=>i.offsetWidth).map(i=>i.decode())));
  const desktop=await p.evaluate(()=>({
    w:document.documentElement.scrollWidth,
    tiny:[...document.querySelectorAll('button,summary')].filter(e=>e.offsetWidth&&(e.offsetWidth<44||e.offsetHeight<44)).map(e=>e.innerText),
    bad:[...document.querySelectorAll('.contents')].filter(e=>e.scrollWidth>e.clientWidth+1).length
  }));
  assert(!desktop.tiny.length&&!desktop.bad&&desktop.w<=width,JSON.stringify(desktop));
  assert(!/undefined|NaN/.test(await scope().innerText()));
  await p.screenshot({path:'output/life/'+(kit?'wk-':'')+width+'-'+tag+'.png'});
 }
 async function pick(i=0){
  if(typeof i==='string')await name(i);else await tap('life-pick','[data-index="'+i+'"]');
  await p.locator('dialog[open] [data-do=life-next]').waitFor();
 }
 const after=()=>tap('life-next');
 const choose=async i=>{await pick(i);await after()};
 const menu=async k=>{await life('menu');await life(k)};
 const visit=async id=>{await life('people');await life('person:'+id);await life('visit:'+id);await choose(0)};
 const quiet=async()=>{await choose('不插手')};
 const skip=async()=>{await menu('rest');await life('skip');await choose();await quiet()};
 await p.goto(url);await tap('sound');
 await p.waitForFunction(()=>window.__audio?.[0]?.state==='running'&&window.__audio[0].currentTime>0);
 await tap('sound');await p.waitForFunction(()=>window.__audio[0].state==='suspended');
 await tap('start');await life('first');await choose(1);await choose(2);
 await life('diary');await life('intentions');await snap('intentions');await life('intent:school');
 await life('venture:school');await snap('school');await choose(1);await visit('luo');
 await tap('settings');await tap('bookmarks');await tap('slot','[data-index="1"]');await tap('preserve');await snap('bookmark');await tap('close');
 await life('people');await life('person:luo');await life('petition:luo');await snap('petition');await pick('把密帖送进内库');await after();
 await life('people');await life('person:luo');assert((await scope().innerText()).includes('撤回密帖'));await tap('close');
 await tap('settings');await tap('bookmarks');await tap('slot','[data-index="1"]');await tap('recall');
 await life('venture:school');
 await snap('fund');await pick('请罗绾青');await p.reload();await after();await life('venture:school');
 await snap('oil');await choose();await quiet();await life('early');await snap('retire');await name('辞差，专心料理夜学');
 await p.locator('.ending').waitFor();assert.equal(await p.locator('.ending h1').innerText(),'窗外的先生');await snap('independent');
 await p.reload();await tap('fates');await snap('independent-fates');await tap('close');
 await tap('restart');await tap('fresh');await tap('start');await life('first');await choose(0);await choose(2);
 await menu('work');await choose();await menu('work');await pick();await snap('feng');await after();
 await menu('map');await life('thread:wharf');await snap('dock');await choose(0);await visit('wen');await quiet();
 await visit('wen');await visit('wen');await skip();await life('letter:wen');await snap('west');await choose();
 await skip();await skip();await snap('wood1');await choose(0);
 for(let n=0;n<4;n++)await skip();await snap('wood2');await choose(0);
 await menu('map');await life('passage:wen');await snap('drum');await choose();
 await menu('map');await life('passage:wen');await snap('escort');await choose('改走陆路');
 for(let n=0;n<4;n++)await skip();
 await tap('life-pick','[data-index="0"]');await p.locator('main [data-do=event]').waitFor();
 for(const i of [2,1,2]){await tap('event');await tap('choose','[data-index="'+i+'"]');await tap('continue')}
 await tap('explore');await tap('probe','[data-key="wood"]');await snap('shore');await tap('event');await tap('choose','[data-index="0"]');await tap('continue');
 for(const i of [1,0,0]){await tap('event');await tap('choose','[data-index="'+i+'"]');await tap('continue')}
 await snap('judgment');assert.equal(await p.locator('.ending h1').innerText(),'开仓日');
 await tap('fates');assert((await scope().innerText()).includes('小孙女'));await tap('roster');await life('person:ji');await snap('ji-fate');
 assert.deepEqual(errors,[]);console.log(kit?'WebKit':'Chrome',width,'PASS · 2 lives · sound enabled and suspended · 2 reloads · shore witness');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
