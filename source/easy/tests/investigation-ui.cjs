// From a clean browser. No game-state injection, fixed dice or user profiles.
// By default use an isolated ephemeral loopback port and serve the source tree.
const {chromium,webkit}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',woff:'font/woff',mp3:'audio/mpeg',svg:'image/svg+xml'};
const server=http.createServer((req,res)=>{
 const file=new URL(req.url,'http://localhost').pathname.replace(/^\/$/,'/index.html');
 const ext=file.split('.').at(-1);
 if(!Object.hasOwn(types,ext)||!/^\/(?:[\w.-]+|assets\/[\w./-]+)$/.test(file)||file.includes('..')){
  res.writeHead(404).end();return;
 }
 const stream=fs.createReadStream(path.join(root,file));
 stream.on('error',()=>res.writeHead(404).end());res.setHeader('Content-Type',types[ext]);stream.pipe(res);
});
async function walk(engine,width,height,url){
 const b=await engine.launch(engine===chromium?(process.env.TEST_CHROMIUM?{executablePath:process.env.TEST_CHROMIUM}:{channel:'chrome'}):{});
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 const errors=[],active=()=>p.locator('#folio[open],body:not(:has(dialog[open])) main');
 p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 p.setDefaultTimeout(6500);
 const version=new URL(url).pathname.split('/').find(s=>/^v\d+$/.test(s));
 const key=version?'yanhui-easy-archive-'+version+'-rebuild-v4':'yanhui-easy-rebuild-v4';
 const life=()=>p.evaluate(key=>JSON.parse(localStorage.getItem(key))?.life,key);
 let taps=0,screens=0;
 const check=async label=>{
  await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.offsetWidth&&!i.hidden).map(i=>i.decode()))});
  const current=await active().innerText();assert(!/undefined|NaN/.test(current),label);
  const dims=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,...[...document.querySelectorAll('#folio[open] .contents')].map(e=>e.scrollWidth-e.clientWidth)]);
  assert(dims.every(x=>x<=1),label+' overflow: '+dims);
  assert.deepEqual(errors,[]);
  if(process.env.SHOW_FRAMES&&['bill','inspect','proof','reply'].includes(label)){
   console.log('SHOT',width,label,(await p.screenshot({type:'jpeg',quality:75})).toString('base64'));
  }
  screens++;
 };
 const control=id=>active().locator('[data-do="'+id+'"]').first();
 async function tap(btn){
  await btn.waitFor({state:'visible'});
  assert(await btn.isEnabled());
  const label=(await btn.textContent()).trim().slice(0,30);
  await btn.scrollIntoViewIfNeeded();
  const rect=await btn.evaluate(e=>{
   const r=e.getBoundingClientRect();
   return [r.width,r.height,e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))];
  });
  assert(rect[0]>=40&&rect[1]>=40&&rect[2],label+' unreachable '+rect);
  await btn.tap();taps++;
 }
 const action=id=>tap(control(id));
 const choose=key=>tap(active().locator('[data-do="life"][data-key="'+key+'"]').first());
 const pick=async (label,expected)=>{
  const prior=JSON.stringify((await life()).inquiry)||"";
  await tap(active().locator('[data-do="life-pick"]:enabled').filter({hasText:label}).first());
  await p.waitForFunction(([k,t,before])=>{
   const c=JSON.parse(localStorage.getItem(k)).life;
   return t==='result'?!!c.result:c.inquiry?.node===t&&JSON.stringify(c.inquiry)!==before;
  },[key,expected,prior]);
 };
 const close=async()=>{
  await action('close');
  await p.waitForFunction(k=>{const c=JSON.parse(localStorage.getItem(k)).life;return !c.result&&!c.open},key);
 };
 const proceed=async(expected)=>{
  const go=control('life-follow');
  assert(!/当差|记账|抄书/.test(await go.innerText()),await go.innerText());
  await tap(go);
  let c=await life();
  if(c.open?.startsWith('encounter:')){
   await pick('打个招呼','result');
   await tap(control('life-follow'));c=await life();
  }
  assert.equal(c.open,expected,(await active().innerText()).slice(-500));
 };
 try{
  await p.goto(url,{waitUntil:'domcontentloaded'});
  await action('start');await choose('register');await pick(/暂住南埠/,'result');await close();
  await choose('diary');await choose('venture:record');await check('bill');
  await pick(width===320?'去织造院':'去更楼','follow');
  await pick(width===320?'湿透的布鞋':'借灯光','interruption');
  await check('interruption');const saved=await life();
  await p.reload({waitUntil:'domcontentloaded'});assert.deepEqual((await life()).inquiry,saved.inquiry);
  await pick(/多一位证人/,'result');assert.equal((await life()).used,1);
  await proceed('venture:record');await pick('约个人来帮我','invite');
  await pick(width===320?'闻照':'沈既白','enter');await pick('商量分工','team');await check('team');
  await pick(width===320?'后门进去':'周旋','find');
  await pick(/先往巷口|等孩子回|分开问/,'result');assert.equal((await life()).used,2);await proceed('venture:record');
  await pick('替姐姐翻案','inspect');await check('inspect');
  await pick('翻过半张','inspect');assert.match(await active().innerText(),/1\/2/);
  await close();await choose('diary');await choose('venture:record');assert.match(await active().innerText(),/1\/2/);
  await pick('问老梁','inspect');assert.match(await active().innerText(),/2\/2/);
  await pick('接着问','inspect');await pick('对一对','proof');await check('proof');
  await pick('带证人认轿','home');await pick('陪我坐一会','result');
  assert.equal((await life()).flags.sealProof,1);assert.equal((await life()).used,3);
  await proceed('investigation:grain');
  await pick('卖伞的周家','uncover');await pick(/借把伞|假意答应|帮她把鱼/,'reckon');
  await check('grain');const before=(await life()).money;await pick('收下六钱','result');
  assert.equal((await life()).money,before+6);assert.equal((await life()).used,4);
  await choose('pay');await p.locator('#folio[open] .consequence').waitFor();
  assert.equal((await life()).s,1);await proceed('investigation:reply');await check('reply');
  await pick('拿出六钱','letter');const beforePay=(await life()).money;
  await pick('六钱包好','result');assert.equal((await life()).money,beforePay-6);assert.equal((await life()).used,0);
  await check('done');await close();await choose('diary');
  assert.equal(await active().locator('[data-key="investigation:reply"]').count(),0);
  console.log('PASS',engine.name(),width+'x'+height,taps+' touches, '+screens+' layout checks, reload, resume, partner, proof, next season and reply');
 }catch(e){console.error(width,errors,(await active().innerText().catch(()=>'' )).slice(-900));throw e}
 finally{await b.close()}
}
(async()=>{
 let url=process.env.TEST_URL;
 if(!url){
  await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve));
  url='http://127.0.0.1:'+server.address().port+'/';
 }
 try{
  for(const [engine,w,h] of [[webkit,320,568],[chromium,390,844],[webkit,844,390]])await walk(engine,w,h,url);
 }finally{if(server.listening)server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
