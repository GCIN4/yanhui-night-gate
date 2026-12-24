const {chromium,webkit}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const assets=fs.existsSync('release-assets.json')?JSON.parse(fs.readFileSync('release-assets.json','utf8')).asset_base:'.';
const root=process.env.TEST_URL||'http://127.0.0.1:4279/';
const dir='output/relationship-review/'+(process.env.RUN||'release4')+'/late';
const version=new URL(root).pathname.match(/\/v(\d+)\//);
const key='yanhui-easy-'+(version?'archive-v'+version[1]+'-':'')+'rebuild-v4';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 for(const [engine,w,h] of [[chromium,390,844],[webkit,320,568],[webkit,844,390]]){
  const b=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try{
   const p=await b.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
   const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   p.setDefaultTimeout(8000);
   const tap=async s=>{const el=p.locator(s).first();await el.scrollIntoViewIfNeeded();await el.tap()};
   const life=k=>tap((k==='romances'?'main ':'#folio ')+ '[data-key="'+k+'"]'),beat=i=>tap('#folio [data-do=date-pick][data-index="'+i+'"]');
   const shot=async(id,folder)=>{
    const el=p.locator('#stage img.cast[src$="/'+folder+'/'+id+'.webp"]');
    await el.waitFor({state:'visible'});await el.evaluate(e=>e.decode());
    assert(!/undefined|NaN/.test(await p.locator('#folio').innerText()));
    await p.screenshot({path:dir+'/'+w+'-'+id+'-'+folder+'.jpg',quality:90});
   };
   await p.goto(root,{waitUntil:'domcontentloaded'});
   for(const id of (w===844?['lu']:fs.readdirSync('output/date-fixtures').map(f=>f.split('.')[0]))){
    const save=fs.readFileSync('output/date-fixtures/'+id+'.json','utf8');
    const load=async()=>{
     await p.evaluate(([key,save])=>localStorage.setItem(key,save),[key,save]);await p.reload({waitUntil:'domcontentloaded'});
     await life('romances');await life('love:'+id);
    };
    const pick=async text=>{await p.locator('#folio [data-do=life-pick]').filter({hasText:text}).first().tap();await p.locator('[data-do=date-pick]').first().waitFor()};
    await load();await pick('敲门暗号');await shot(id,'home');await beat(1);await beat(0);await beat(-1);
    if(!fs.existsSync(assets+'/assets/night/'+id+'.webp'))continue;
    await load();await pick('单独见面');await shot(id,'night');await beat(0);await shot(id,'embrace');
    if(id==='lu'){await p.reload({waitUntil:'domcontentloaded'});await shot(id,'embrace')}
    await tap('[data-illustration]');await p.locator('dialog.art-view img').evaluate(e=>e.decode());await tap('.art-dismiss');
    await beat(0);await beat(0);await beat(-1);
    if(id==='lu'){
     await load();await pick('单独见面');await beat(2);assert.equal(await p.locator('[data-illustration]').count(),0);await beat(0);await beat(-1);
    }
   }
   assert.deepEqual(errors,[]);console.log('PASS late',w);
  }finally{await b.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1});
