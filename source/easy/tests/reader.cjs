// Interactive pass. Pick a button by its displayed words, or its visible order.
// No access to game state or saves. Every run starts in a fresh browser context.
const {chromium,webkit}=require('playwright'),fs=require('node:fs'),readline=require('node:readline');
(async()=>{
 const engine=process.env.KIT?webkit:chromium,width=+process.env.WIDTH||390;
 const b=await engine.launch(engine===chromium?{channel:'chrome'}:{});
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width,height:width===320?568:844},reducedMotion:'reduce'});
 const dir='output/first-player/'+(process.env.RUN||'initial');
 fs.mkdirSync(dir,{recursive:true});
 const issues=[];
 p.on('pageerror',e=>issues.push(e.message));p.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url())});
 p.setDefaultTimeout(6500);
 await p.goto(process.env.TEST_URL||'https://gcin4.github.io/yanhui-night-gate/',{waitUntil:'domcontentloaded',timeout:90000});
 await p.locator('main button').first().waitFor();
 const active=p.locator('#folio[open],body:not(:has(dialog[open])) main');
 const buttons=()=>active.locator('button:visible,summary:visible');
 let n=0;
 const show=async(brief=false)=>{
  const info=await active.evaluate(el=>{
   const label=b=>b.innerText.trim().replace(/\n/g,' / ')||b.getAttribute('aria-label')||'';
   const visible=[...el.querySelectorAll('button,summary')].filter(b=>b.offsetWidth&&b.offsetHeight);
   const items=visible.map((b,i)=>(i+1)+(b.disabled?'×':'')+label(b));
   const x=el.cloneNode(true);
   x.querySelectorAll('button,details:not([open]),summary,svg').forEach(b=>b.remove());
   return {body:x.textContent.replace(/\s+/g,' ').trim(),items,overflow:[...el.querySelectorAll('.contents')].some(c=>c.scrollWidth>c.clientWidth+1)||document.documentElement.scrollWidth>innerWidth};
  });
  if(/undefined|NaN|入宫时的誓|守誓|违誓/.test(info.body))issues.push('unexpected text '+n);
  if(info.overflow)issues.push('overflow '+n);
  fs.appendFileSync(dir+'/pages.jsonl',JSON.stringify({n,...info})+'\n');
  if(!brief)console.log(n+' '+info.body+'\n'+info.items.join('  '));
 };
 const tap=async t=>{
  if(t==='@reload'){
   const before=await buttons().allInnerTexts();
   await p.reload({waitUntil:'domcontentloaded'});await buttons().first().waitFor();
   await p.waitForTimeout(200);
   const after=await buttons().allInnerTexts();
   if(before[1]!==after[1]||before[2]!==after[2])throw Error('刷新后操作变化 '+before+' => '+after);
   return;
  }
  if(t[0]==='#'){
   await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.offsetWidth).map(i=>i.decode().catch(()=>{})))});
   await p.screenshot({path:dir+'/'+t.slice(1)+'.png'});return;
  }
  const labels=await buttons().allInnerTexts();
  const i=/^\d+$/.test(t)?+t-1:labels.findIndex(s=>s.includes(t));
  if(i<0||i>=labels.length||!await buttons().nth(i).isEnabled())throw Error('unavailable '+t);
  const text=labels[i].trim().split('\n')[0];
  await buttons().nth(i).tap();await p.waitForTimeout(95);
  fs.appendFileSync(dir+'/choices.txt',t+'\n');n++;
 };
 const run=async line=>{
  const terse=line.startsWith('!');
  const arr=line.replace(/^!/,'').split('|').filter(Boolean);
  for(const t of arr){try{await tap(t);if(t[0]!=='#')await show(terse&&t!==arr.at(-1))}catch(e){console.log(e.message);await show();break}}
  if(issues.length)console.log('ISSUE',issues);
 };
 try{
  await show();
  if(process.env.REPLAY){
   for(const t of fs.readFileSync(process.env.REPLAY,'utf8').trim().split('\n')){
    try{await tap(t)}catch(e){console.error(n,await buttons().allInnerTexts());throw e}
    if(t.startsWith('#'))continue;
    await show(true);
    if(n%20===0||n<=2||n===24||n===66||n===108||n>=171)await tap('#step-'+n);
   }
   const all=fs.readFileSync(dir+'/pages.jsonl','utf8');
   if(process.env.AUTO&&process.env.REPLAY.endsWith('reader-route.txt')){
    const paragraphs=all.trim().split('\n').map(row=>JSON.parse(row).body);
    let start=0;
    for(const cue of ['像个歪了的山字','茶摊','改送义庄','怎么就不能早到一步','半碗粥算多少米','白点正好重在一处','春水初生','针眼偏了半分','春水初生','我给她磨的墨','报立春','白点却错开了半分','周婶','照着真账','同船姊妹','故人去向']){
     const offset=paragraphs.slice(start).findIndex(t=>t.includes(cue));
     if(offset<0)throw Error('缺少剧情回响 '+cue+' after '+start);
     start+=offset;
    }
   }
   console.log({taps:n,issues});
  }
  console.log('READY');
  if(!process.env.AUTO)for await (const line of readline.createInterface({input:process.stdin})){
   if(line==='end')break;await run(line);console.log('READY')
  }
  if(issues.length)throw Error(JSON.stringify(issues));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
