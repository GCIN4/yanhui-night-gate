const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
  const p=await b.newPage();
  await p.addInitScript(()=>{window.media=[];window.Audio=class extends Audio{constructor(...args){super(...args);media.push(this)}}});
  await p.goto(process.env.TEST_URL,{waitUntil:'domcontentloaded'});
  await p.locator('[data-do=sound]').first().click();
  for(const [id,phase,place] of [['yanxiashu','cover','arrival'],['courtyard','life','arrival'],['watch','life','seal'],['ferry','life','ferry'],['dawn','ending','arrival']]){
   await p.evaluate(s=>window.yanSound.scene(s),{phase,place});
   const current=()=>p.evaluate(id=>window.media.find(a=>a.src.includes(id+'.mp3')&&!a.paused&&!a.seeking)?.currentTime,id);
   await p.waitForFunction(id=>window.media.some(a=>a.src.includes(id+'.mp3')&&!a.paused&&!a.seeking&&a.readyState>=3),id,{timeout:25000});
   const start=await current();await p.waitForTimeout(780);const end=await current();
   console.log(id,start,end);if(!(end>start+.25))throw Error(id);
  }
  await p.locator('[data-do=sound]').first().click();
  await p.waitForFunction(()=>window.media.every(a=>a.paused));console.log('pause PASS');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
