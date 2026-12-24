// Exercise only player choices. Every prompt is rendered twice and reloaded.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const src=files.slice(0,files.indexOf('performance.js')).concat(['life-view.js','notebook.js','investigation.js','tests/helpers/romance-fixture.js']).map(name=>fs.readFileSync(name,'utf8')).join('\n');
const rng=Object.create(Math);rng.random=()=>.995;
vm.runInNewContext(src+'\nlet state,atTitle=false;const escapeHTML=String,button=(what,title)=>title;('+function(){
 const c=()=>state.life,record='venture:record',grain='investigation:grain',reply='investigation:reply';
 let actions=0,decisions=0;
 const open=key=>assert(setDecision(key),key+': '+JSON.stringify([c().used,c().s,c().result?.body]));
 function pick(by){
  const text=JSON.stringify(lifeOptions());
  assert(!/undefined|NaN/.test(text),text);
  saveState();state=loadState();
  assert.equal(JSON.stringify(lifeOptions()),text);
  const opts=lifeOptions().options;
  const i=typeof by==='number'?by:opts.findIndex(a=>typeof by==='function'?by(a):a.title.includes(by));
  assert(i>=0&&opts[i]&&!opts[i].locked,String(by)+': '+text);
  const before=c().used,old=JSON.stringify([c().money,c().trace,c().people,c().standing,c().journal]);
  const random=Math.random;
  if(!opts[i].investigate)Math.random=()=>.99; // isolate the saved scene draw from travel encounters
  try{assert(resolveLife(i))}finally{Math.random=random}
  decisions++;
  if(opts[i].investigate){
   assert.equal(c().used,before);assert.equal(c().result,null);
   assert.equal(JSON.stringify([c().money,c().trace,c().people,c().standing,c().journal]),old);
  }else{
   actions++;
   assert(c().result);assert(!/undefined|NaN/.test(c().result.body));
   if(opts[i].caseEntry)assert.equal(c().used,before+Number(!opts[i].free));
   saveState();state=loadState();
  }
 }
 const advance=()=>{assert(c().result);afterLifeResult()};
 const take=(k,o=0)=>{open(k);pick(o);advance()};
 function fresh(){
  beginLife(baseState(),true);take('register',a=>a.guest);
  assert(!lifeReady(grain));assert(!lifeReady(reply));
 }
 function season(){
  if(c().used<4)take('skip',0);
  take('season',a=>a.decline);
 }
 function recruit(id){
  open(record);pick(a=>a.investigate?.node==='invite');pick(a=>a.investigate?.invite===id);
  assert.equal(c().companion,id);
 }
 function bill(i,j,k){
  open(record);pick(i);pick(j);
  const screen=JSON.stringify(lifeOptions());
  open('rest');open(record);assert.equal(screen,JSON.stringify(lifeOptions()));
  pick(k);assert.equal(nextStep()?.key,record);
  advance();assert.equal(c().plans.record.site,i?'paper':'tower');
  assert(caseNotes().includes(c().caseTrail.bill.tag));
 }
 function yard(id,division,trust){
  recruit(id);
  if(id){pick(a=>a.investigate?.mode==='team');pick(division)}
  else pick(a=>a.investigate?.mode==='walk');
  pick(trust?0:1);advance();
  assert.equal(c().plans.record.ally,id);
  assert.equal(c().caseTrail.yard.trust,trust);
 }
 function tea(id,proof,reverse=false){
  open(record);pick(proof===2?1:0);assert(lifeOptions().title.endsWith('0/2'));
  pick(reverse?'问老梁':'翻过');assert(lifeOptions().title.endsWith('1/2'));
  if(id){pick(a=>a.investigate?.seen?.includes('partner'));assert(lifeOptions().title.endsWith('1/2'))}
  pick(reverse?'翻过':'问老梁');assert(lifeOptions().title.endsWith('2/2'));
  pick('对一对');const extra=id&&id!=='rong'&&c().caseTrail.bill.lead==='witness';
  assert.equal(lifeOptions().options.length,(proof===2?3:2)+Number(!!extra));
  pick(proof==='verify'?a=>a.investigate?.finding==='verify':proof);
  assert.equal(lifeOptions().title,'回去的路上');
  pick(0);
  assert(!c().result.body.includes('提前离宫'));
  assert.equal(nextStep()?.key,grain);advance();
  assert(built('record'));assert.equal(c().companion,id);
  if(id)assert.equal(romanceRead(id).earned['case-together'],1);
  assert(c().flags[proof===1||proof==='verify'?'sealProof':'fareSlip']);
  assert(caseNotes().includes('去南埠查两家人'));
 }
 function after(route,quiet,choice,answer){
  open(grain);pick(route);pick(quiet);pick(choice);
  advance();assert(!lifeReady(grain));assert(!lifeReady(reply));
  const status=c().caseTrail.grain;
  assert.equal(status.choice,['feed','file','sell'][choice]);
  season();assert(lifeReady(reply));assert(caseNotes().includes('口信'));
  open(reply);pick(answer);
  const before=c().money;
  pick(0);advance();
  assert.equal(c().money,before-(choice===2&&answer===1?6:0));
  assert(!lifeReady(reply));assert(!lifeReady(grain));assert(!lifeReady(record));
  assert.equal(c().caseTrail.reply.answer,answer);
 }
 for(const [n,id] of Object.keys(inquiryPartners).entries()){
  fresh();bill(n%2,n%2,n%2);yard(id,n%2,true);tea(id,n%3,!!(n%2));after(n%3,n%2,n%3,n%2);
 }
 for(const roll of [0,1,2])for(const [route,method,side] of [[0,1,0],[1,0,1]]){
  fresh();Math.random=()=>[.18,.54,.98][roll];
  open(record);pick(route);pick(method);
  const title=lifeOptions().body;
  assert.equal(c().inquiry.roll,roll);Math.random=()=>.98;
  assert.equal(lifeOptions().body,title);
  pick(side);advance();Math.random=()=>[.18,.54,.98][roll];
  yard(null,0,false);assert.equal(c().caseTrail.yard.roll,roll);tea(null,side);
  after(route,side,roll,1);assert.equal(c().caseTrail.grain.roll,roll);
 }
 fresh();bill(0,0,0);open(record);let i=lifeOptions().options.findIndex(a=>a.investigate?.mode==='hire');
 assert(i>=0&&lifeOptions().options[i].locked);assert(!resolveLife(i));
 pick('不查了');advance();assert(!c().caseTrail);assert(!c().plans.record);
 const start=c().standing;
 bill(0,0,0);assert.equal(c().standing,start);
 fresh();take('site:wharf',0);bill(1,1,0);open(record);pick('雇熟');const cash=c().money;
 pick('另想办法');assert.equal(c().money,cash);pick('雇熟');pick(0);advance();assert.equal(c().money,cash-5);
 open(record);pick(0);pick(0);take('companion',a=>a.companion==='lu');
 open(record);assert.equal(lifeOptions().face,'lu');assert(lifeOptions().title.includes('老梁'));
 fresh();bill(0,1,1);yard('shen',1,false);tea('shen','verify');assert(c().journal.at(-1).text.includes('证人认出'));
 // The tracker is not allowed to award a departed companion.
 fresh();bill(0,0,0);yard('qiu',0,true);
 open(record);pick(1);pick(0);c().bonds.qiu.betrayed=true;
 const oldLike=bondOf('qiu').like;
 assert.equal(lifeOptions().face,null);tea(null,0);
 assert.equal(bondOf('qiu').like,oldLike);
 fresh();
 const fixture=createRomanceFixture(take);
 fixture.date('lu','date0');fixture.date('lu','private');fixture.season();
 assert(isLover('lu'));
 bill(1,1,0);yard('lu',1,true);tea('lu',2);
 assert(c().journal.at(-1).text.includes('含章给你腾了半条凳'));
 fresh();
 for(const choices of [[0,0],[1],[0,1]]){
  open('court:shen');pick(0);for(const choice of choices)assert(advanceDate(choice));assert(advanceDate(-1));advance();
 }
 season();bill(0,0,0);yard('shen',0,true);tea('shen',1);
 open(grain);pick(a=>a.investigate?.route==='craft');pick(0);pick('另写证词');advance();
 assert(c().caseTrail.grain.declarations);assert(caseNotes().includes('两份证词'));
 season();open(reply);pick(0);pick(0);advance();
 assert.equal(threadOffer('shen').part,'reckon');open('court:shen');pick(0);assert(advanceDate(1));assert(advanceDate(-1));advance();
 assert.equal(threadOffer('shen').part,'settle');
 console.log('PASS investigation',decisions,'choices,',actions,'settlements, 15 companions, solo, hired help, 3 random interruptions, 3 grain outcomes');
}.toString()+')()',{console,assert,Math:rng,localStorage:{getItem(k){return this[k]},setItem(k,v){this[k]=v}}});
