const {chromium,webkit}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=process.env.TEST_URL||'http://127.0.0.1:4368/';
const v=new URL(root).pathname.match(/\/v(\d+)\//);
const key='yanhui-easy-'+(v?'archive-v'+v[1]+'-':'')+'rebuild-v4';
const dir='output/relationship-review/'+(process.env.RUN||'v5')+'/chance';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 for(const [engine,w,h] of [[chromium,390,844],[webkit,320,568],[webkit,844,390]]){
  const b=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try{
   const p=await b.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
   const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   p.setDefaultTimeout(6000);await p.goto(root,{waitUntil:'domcontentloaded'});
   const choices=p.locator('#folio [data-do=date-pick]');
   const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)).life,key);
   for(const id of ['shen','luo','he']){
    const save=fs.readFileSync('output/chance-fixtures/'+id+'.json','utf8');
    await p.evaluate(([k,s])=>localStorage.setItem(k,s),[key,save]);await p.reload({waitUntil:'domcontentloaded'});
    const used=(await read()).used;
    await choices.filter({hasText:'私下再谈'}).first().tap();
    const before=(await read()).result.together;
    assert.equal(before.phase,'confidence');await p.reload({waitUntil:'domcontentloaded'});await choices.first().waitFor();
    assert.deepEqual((await read()).result.together,before);
    await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.offsetWidth).map(i=>i.decode()))});
    assert(await p.evaluate(()=>document.querySelector('#folio .contents').scrollWidth<=innerWidth));
    await p.screenshot({path:dir+'/'+w+'-'+id+'.jpg'});
    await choices.nth(w===320?1:0).tap();const r=await read();
    assert.equal(r.result.together.phase,'confidenceReply');assert.equal(r.used,used);
    await choices.first().tap();assert.equal((await read()).result.together.phase,'secret');
    await choices.first().tap();await choices.first().tap();assert.equal((await read()).used,used);
   }
   assert.deepEqual(errors,[]);console.log('PASS',w,'private requests, reload, response, continued conversation');
  }finally{await b.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
