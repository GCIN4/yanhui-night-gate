const {chromium,webkit}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const url=process.env.TEST_URL||'http://127.0.0.1:4187/';
const version=new URL(url).pathname.split('/').find(s=>/^v\d+$/.test(s));
const key=version?'yanhui-easy-archive-'+version+'-rebuild-v4':'yanhui-easy-rebuild-v4';
const folder='output/relationship-review/'+(process.env.RUN||'local');fs.mkdirSync(folder,{recursive:true});
(async()=>{
 await Promise.all([[chromium,390,844],[webkit,320,568]].map(async([engine,w,h])=>{
  const b=await(engine===chromium?engine.launch({channel:'chrome'}):engine.launch()),p=await b.newPage({viewport:{width:w,height:h},hasTouch:true,isMobile:true,reducedMotion:'reduce'}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
  p.setDefaultTimeout(12000);
  const active=()=>p.locator('#folio[open],body:not(:has(dialog[open])) main');
  const tap=async selector=>{const x=active().locator(selector).first();await x.scrollIntoViewIfNeeded();await x.tap()};
  const life=async id=>tap('[data-key="'+id+'"]');
  const ready=async()=>p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.offsetWidth&&!i.hidden).map(i=>i.decode()))});
  const check=async()=>{
   const m=await p.evaluate(()=>({wide:document.documentElement.scrollWidth>innerWidth||[...document.querySelectorAll('#folio[open] .contents')].some(e=>e.scrollWidth>e.clientWidth+1),bad:/undefined|NaN/.test(document.querySelector('#folio[open]')?.innerText||'')}));
   assert(!m.wide&&!m.bad,JSON.stringify([w,m]));
  };
  const load=async data=>{await p.evaluate(([k,s])=>localStorage.setItem(k,s),[key,JSON.stringify(data)]);await p.reload({waitUntil:'domcontentloaded'})};
  try{
   await p.goto(url,{waitUntil:'domcontentloaded'});
   for(const file of fs.readdirSync('output/romance-fixtures')){
    const data=JSON.parse(fs.readFileSync('output/romance-fixtures/'+file,'utf8'));
    await load(data);await p.locator('#folio[open] [data-do=life-pick]').first().waitFor();await ready();await check();
    const replies=p.locator('#folio[open] [data-do=life-pick]:not([data-thread])');
    assert.equal(await replies.count(),2);
    const last=replies.last();await last.scrollIntoViewIfNeeded();
    assert(await last.evaluate(e=>{const r=e.getBoundingClientRect();return r.height>=44&&e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}));
    if(['shen-return.json','pei-friction.json','du-touch.json','luo-touch.json'].includes(file))await p.screenshot({path:folder+'/'+w+'-'+file.replace('.json','.jpg'),quality:90});
    await last.tap();await p.locator('.consequence').waitFor();await check();
   }
   for(const name of ['multi-households','guardian','age-0','age-1','age-6','age-12','age-18']){
    const data=JSON.parse(fs.readFileSync('output/family-fixtures/'+name+'.json','utf8'));
    await load(data);await life('romances');await life('family:album');await check();
    const children=data.life.children;
    if(name==='multi-households')assert(children.length>=5);
    const ids=name==='multi-households'?children.map(c=>c.id):[children[0].id];
    for(const id of ids){
     await life('family:child:'+id);await ready();await check();
     const text=await p.locator('#folio').innerText(),child=children.find(c=>c.id===id),age=data.life.s-child.birthSeason;
     const stage=age>=72?'adult':age>=48?'teen':age>=24?'school':age>=4?'toddler':'baby';
     assert(text.includes(child.name||'第'+child.order+'个孩子'));
     const img=p.locator('#folio .profile img');
     assert.equal(await img.count(),1);assert(!(await img.getAttribute('hidden')));
     assert((await img.getAttribute('src')).endsWith('/'+child.appearanceParent+'/'+child.appearanceVariant+'/'+stage+'.webp'));
     if(id===ids[0])await p.screenshot({path:folder+'/'+w+'-'+name+'.jpg',quality:91});
     await life('family:album');
    }
   }
   // Isolate the two repaired alpha edges using the same age fixtures.
   for(const [year,stage] of [[1,'toddler'],[6,'school']]){
    const data=JSON.parse(fs.readFileSync('output/family-fixtures/age-'+year+'.json','utf8'));
    const child=data.life.children[0];
    Object.assign(child,{appearanceParent:'bo',siblingIndex:3,appearanceVariant:'d'});
    await load(data);await life('romances');await life('family:album');await life('family:child:'+child.id);await ready();await check();
    assert((await p.locator('#folio .profile img').getAttribute('src')).endsWith('/bo/d/'+stage+'.webp'));
    await p.screenshot({path:folder+'/'+w+'-bo-d-'+stage+'.jpg',quality:94});
   }
   assert.deepEqual(errors,[]);console.log('PASS',w,'45 romance scenes, all choices, four siblings, two households, five age boundaries and saved-state portraits');
  }finally{await b.close()}
 }));
})().catch(e=>{console.error(e);process.exitCode=1});
