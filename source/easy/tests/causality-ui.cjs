// Exercise both endings with the same route and all three stated intentions.
// This only reads the rendered story. No save inspection or injected state.
const {chromium,webkit}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const engine=process.env.KIT?webkit:chromium;
 const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{});
 const url=process.env.TEST_URL||'http://127.0.0.1:4173/';
 const references=new Map(), errors=[];
 try{
  for(const goal of ['escape','truth','leverage'])for(const signed of [true,false]){
   const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
   page.setDefaultTimeout(12000);
   page.on('pageerror',e=>errors.push(e.message));
   page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   const ui=page.locator('#folio[open],body:not(:has(dialog[open])) main');
   const tap=(action,sel='')=>ui.locator('[data-do="'+action+'"]'+sel).tap();
   await page.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
   await tap('setup');
   assert.deepEqual(await ui.locator('[name]').evaluateAll(nodes=>nodes.map(n=>n.name)),['name','origin','goal']);
   await ui.locator('select[name=origin]').selectOption('scribe');
   await ui.locator('select[name=goal]').selectOption(goal);
   if(signed&&goal==='escape')await page.screenshot({path:'output/accept/dialogue/setup-'+engine.name()+'.png'});
   await tap('short');
   for(const [i,index] of [0,1,1,1,1,signed?3:1,signed?1:0].entries()){
    await tap('event');
    const row='[data-index="'+index+'"]';
    if(i===5)assert.match(await ui.locator('[data-do=choose]'+row).innerText(),signed?/掌钥房/:/南埠/);
    await tap('choose',row);await tap('continue');
    if(i===5){
     await page.reload({waitUntil:'domcontentloaded',timeout:90000});
     assert.match(await page.locator('main h1').innerText(),signed?/要把谁交出去/:/只剩一张出城证/);
    }
   }
   await page.locator('.ending h1').waitFor();
   const title=await page.locator('.ending h1').innerText();
   assert.match(title,signed?/守门人/:/渡资|不挂旗的船/);
   assert.doesNotMatch(await ui.innerText(),/守誓|违誓|入宫时的誓/);
   await tap('fates');
   const fates=await ui.innerText();
   assert.match(fates,signed?/三家共同作保/:/带兄长渡过南埠/);
   if(references.has(signed))assert.deepEqual({title,fates},references.get(signed));
   references.set(signed,{title,fates});
   console.log(engine.name(),goal,title,'PASS');
   await page.close();
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
