// Adversarial sequences across court power, private dates, household and chapter saves.
// Use the published script order, then go through the same decision API as mobile input.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const files=names.slice(0,names.indexOf('performance.js')).concat('tests/helpers/romance-fixture.js');
for(const f of ['court.js','court-voices.js','date-thread.js'])assert(files.includes(f));
const src=files.map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(src+'\nlet state,atTitle=false;('+function(){
 const c=()=>state.life,x=()=>c().result?.together;
 let runs=0,decisions=0,turns=0,saves=0;
 const failures=[];
 function check(name,run){
  try{run();runs++}catch(e){failures.push(name);console.error('FAIL '+name,e.stack)}
 }
 function reload(){
  const before=JSON.stringify([c().court,c().loves,c().result,c().used,c().money,c().s]);
  saveState();state=loadState();assert(writeBookmark(1));state=readBookmark(1);
  assert.equal(JSON.stringify([c().court,c().loves,c().result,c().used,c().money,c().s]),before);saves++;
 }
 function open(key,pick=()=>true){
  assert(setDecision(key),key+' unavailable at '+c().s+'/'+c().used);
  const d=lifeOptions(),i=d.options.findIndex(a=>!a.locked&&pick(a));
  assert(i>=0,key+' '+d.options.map(a=>a.title).join(' | '));
  assert(!/undefined|NaN/.test(JSON.stringify(d)),key);
  reload();assert.equal(JSON.stringify(lifeOptions()),JSON.stringify(d));
  assert(resolveLife(i),key);decisions++;
  assert(!resolveLife(i));assert(!/undefined|NaN/.test(c().result?.body));
 }
 function close(){if(x())assert(advanceDate(-1));reload();afterLifeResult()}
 function take(key,pick){open(key,pick);close()}
 function start(){
  beginLife(baseState(),true);take('register',a=>a.guest);
 }
 const f=createRomanceFixture(take);
 function say(i){
  const used=c().used;reload();
  assert(advanceDate(i),x().phase+' '+i);turns++;
  assert.equal(c().used,used);
  assert(x().text&&!/undefined|NaN/.test(x().text));
 }
 function speak(id,part,responses,via='court'){
  const used=c().used,offer=threadOffer(id);
  assert.equal(offer?.part,part,id+' expected '+part);
  open(via+':'+id,a=>a.thread===part);
  assert(x()?.thread);assert.equal(c().used,used+Number(!offer.free));
  const snap=JSON.stringify(state);assert(!advanceDate(999));assert.equal(JSON.stringify(state),snap);
  for(const i of responses)say(i);
  if(x().phase==='done'){
   const old=JSON.stringify(state);
   assert(!advanceDate(0));assert.equal(JSON.stringify(state),old);
  }
  close();
 }
 function claim(id,risk=0,vow=0){
  speak(id,'start',[0,0]);speak(id,'answer',[0]);speak(id,'risk',[risk,vow]);
  assert.equal(courtHistory(id).control,risk?'seized':'shared');
  assert(!lifeReady('court:'+id));assert(!threadOffer(id));
 }
 check('lost friendship cannot bypass the next-season challenge',()=>{
  start();claim('he',1);
  take('visit:he',a=>a.step===1);take('visit:he',a=>a.step===4);
  assert(!courtUsable('he'));f.season();assert(!courtUsable('he'));
  take('visit:he',a=>a.step===5);
  assert.equal(threadOffer('he').part,'settle');
  assert(!courtUsable('he'),'restoring contact revives seized power before negotiation');
  assert(!lifeReady('court:rise'));
  speak('he','settle',[0]);assert(courtUsable('he'));
 });
 check('retired patron can still send recommendations with no supporters',()=>{
  start();claim('he');claim('shen');f.season();claim('lu');f.season();
  for(let rank=1;rank<=3;rank++){
   take('court:rise');assert.equal(courtRead().rank,rank);assert(!lifeReady('court:rise'));f.season();
  }
  take('court:retire');assert.equal(courtRead().rank,4);assert(!lifeReady('court:return'));
  const keep=JSON.stringify(state);
  f.season();take('court:return');assert.equal(courtRead().rank,3);assert(!lifeReady('court:retire'));
  state=JSON.parse(keep);
  for(const id of ['he','shen','lu'])state.alive[id]=false;
  reload();assert.equal(Object.keys(courtSeats()).length,0);
  assert(lifeReady('court:order'),'retired patron was promised recommendation power');
  const points=c().points;
  take('court:order',a=>a.point);assert.equal(c().points,points+1);
  assert(!lifeReady('court:order'));assert(!lifeReady('court:return'));
 });
 check('chapter records title and resumes the same court',()=>{
  start();claim('he');take('court:rise');
  const title=courtTitle(),prior=JSON.stringify(courtRead()),baseline=JSON.stringify(state);
  for(const path of ['hired','office']){
   state=JSON.parse(baseline);concludeLife(path);reload();
   const chapter=c().chapterOutcomes.at(-1);
   assert.equal(chapter.path,path);assert(state.ending.continuable);
   const written=[state.ending.title,state.ending.body,state.ending.hook,state.ending.next].join(' ');
   assert(continueLifeStory());reload();
   assert.equal(JSON.stringify(courtRead()),prior);assert(courtUsable('he'));assert(lifeReady('court:order'));
   assert(written.includes(title),'missing court title in '+path+' ending');
   assert((chapter.title+chapter.body).includes(title),'missing court title in saved chapter');
  }
 });
 check('a rival cannot grant the same office twice',()=>{
  start();claim('he');f.season();claim('du');
  assert.equal(Object.keys(courtSeats()).length,1);assert.equal(courtSeats().purse.length,2);
  take('court:rise');f.season();assert(!lifeReady('court:rise'));
  for(let n=0;n<3;n++){
   const before=c().money,used=c().used;
   take('court:order',a=>a.fx.money>0);
   assert.equal(c().money,before+3);assert.equal(c().used,used);
   assert(!setDecision('court:order'));assert(!lifeReady('court:rise'));
   f.season();
  }
 });
 check('insufficient funds cannot buy a promotion',()=>{
  start();claim('lu');c().money=1;
  assert(setDecision('court:rise'));assert(lifeOptions().options[1].locked);
  const prior=JSON.stringify(state);assert(!resolveLife(1));assert.equal(JSON.stringify(state),prior);
  assert(resolveLife(0));close();assert.equal(courtRead().rank,1);assert.equal(c().money,1);
 });
 for(const [i,control] of ['shared','lost','own'].entries())check('seizure -> '+control,()=>{
  start();claim('he',1);assert(courtUsable('he'));assert(!craftWitness('he'));
  f.season();assert(!courtUsable('he'));assert(!lifeReady('court:rise'));
  assert.equal(threadOffer('he').part,'settle');f.season();assert(!courtUsable('he'));
  c().money=2;open('court:he');assert.equal(dateChoices(x()).length,2);
  const before=JSON.stringify(state);assert(!advanceDate(2));assert.equal(JSON.stringify(state),before);
  close();c().money=3;
  speak('he','settle',[i]);
  assert.equal(courtHistory('he').control,control);assert.equal(c().money,i===2?0:3);
  assert.equal(courtUsable('he'),control!=='lost');assert.equal(craftWitness('he'),control==='shared');
  assert(!setDecision('court:he'));assert(!threadOffer('he'));
  const job=c().jobs[dateTradeFor('he')];assert.equal(!!job.lessonsBy?.he,i===0);
  f.season();assert(!threadOffer('he'));assert(!lifeReady('court:he'));
  state.alive.he=false;reload();
  assert.equal(courtUsable('he'),control==='own');assert(!craftWitness('he'));
  assert.equal(lifeReady('court:rise'),control==='own');
 });
 check('court-only meetings do not create an unearned lover or delay a first date',()=>{
  start();claim('shen');f.season();speak('shen','settle',[1]);
  assert(!loveEntry('shen').stage);assert.equal(loveAfter('shen',''),'');assert(!isLover('shen'));assert.equal(intimacy('shen'),0);
  f.date('shen','date0');assert.equal(loveEntry('shen').stage,'met');assert.equal(intimacy('shen'),1);
  assert.equal(romanceRead('shen').firstSeason,c().s);assert(!threadOffer('shen'));
 });
 check('the same couple pauses and resumes across both entry points',()=>{
  start();f.date('he','date0');f.date('he','private');f.raise('he',6);f.season();
  const n=intimacy('he');
  speak('he','start',[1],'love');assert.equal(courtHistory('he').pending.phase,'branch');
  speak('he','start',[0]);assert.equal(courtHistory('he').branch,1);
  speak('he','answer',[0],'love');assert(courtHistory('he').letter);
  speak('he','risk',[1]);assert.equal(courtHistory('he').pending.phase,'commit');
  const cash=c().money;assert.equal(intimacy('he'),n);
  speak('he','risk',[0],'love');assert.equal(c().money,cash+1);assert.equal(c().used,2);
  assert.equal(intimacy('he'),n-1);assert.equal(romanceRead('he').earned.courtBreach,-1);
  assert(!loveDecision('he').options.some(a=>a.thread));assert(!lifeReady('court:he'));
  f.season();assert(!courtUsable('he'));
  speak('he','settle',[0],'love');assert.equal(intimacy('he'),n);assert.equal(c().used,0);
  assert.equal(romanceRead('he').earned.seasonStory,1);assert(!lifeReady('court:he'));
  assert(!loveDecision('he').options.some(a=>a.thread));
  f.date('he','part');assert(!isLover('he'));assert(courtUsable('he'));
  f.season();assert(!threadOffer('he'));assert(courtUsable('he'));
 });
 check('a shared witness can give one statement independently of the office settlement',()=>{
  start();claim('lu');assert(craftWitness('lu'));
  c().caseTrail={grain:{who:'lu',route:'craft',choice:'file'},reply:1};
  f.season();const t=c().trace;
  speak('lu','reckon',[1]);assert.equal(c().trace,t+1);assert.equal(c().used,0);
  assert.equal(threadOffer('lu').part,'settle');speak('lu','settle',[1]);
  f.season();assert(!threadOffer('lu'));assert.equal(c().trace,t+1);
 });
 check('one adult deputy, identified by stable child ID through reordering and promotion',()=>{
  start();c().extended=true;c().s=80;c().money=20;
  claim('he');take('court:rise');f.season();claim('shen');take('court:rise');f.season();
  const routes=['seal','herb','tide','ink','craft'];
  c().children=routes.map((route,i)=>({id:'child-'+(i+1),birthSeason:i,father:'he',childCareerPlan:{route,phase:'working',since:78}}));
  c().children[2].transfer={to:'luo',status:'active',givenAt:10};
  c().children[3].birthSeason=c().s-71;c().children[4].childCareerPlan.phase='probation';
  normaliseFamily();reload();
  assert.equal(courtHeirs().map(h=>h.id).join(','),'child-1,child-2,child-3');assert.equal(c().children[2].transfer.status,'grown');
  assert(!lifeReady('court:rise'));
  take('court:heir',a=>a.deputy==='child-1');
  assert.equal(c().used,1);assert.equal(courtDeputy().seat,'guard');assert(lifeReady('court:rise'));
  c().children.reverse();reload();assert.equal(courtDeputy().id,'child-1');
  assert(!courtDecision('heir').options.some(a=>a.deputy==='child-1'));
  take('court:heir',a=>a.deputy==='child-2');
  assert.equal(courtDeputy().seat,'seal');assert(!lifeReady('court:rise'));assert(!courtSeats().guard);
  take('court:heir',a=>a.deputy==='child-1');take('court:rise');assert.equal(courtRead().rank,3);
  f.season();take('family:career-child-1',a=>a.familyAct.endsWith(':tide:probation'));
  assert(!courtDeputy());assert(!courtSeats().guard);
 });
 check('an old career name cannot create a phantom fourth office',()=>{
  start();c().s=84;c().extended=true;
  c().children=[{id:'child-1',birthSeason:1,father:'he',childCareerPlan:{route:'retired_trade',phase:'working',since:74}}];
  normaliseFamily();reload();assert(!courtHeirs().length);assert(!lifeReady('court:heir'));
 });
 check('quarrels suspend both co-signers until the relationship is settled',()=>{
  start();f.date('he','date0');f.date('he','private');f.raise('he',6);f.season();
  claim('he');assert(courtUsable('he'));f.season();speak('he','settle',[1]);
  f.date('lu','date0');f.date('lu','affair');f.room();
  assert(isLover('lu'));assert(isLover('he'));
  if(!dateDispute('he'))take('love:he',a=>a.loveAct==='tell');
  assert(dateDispute('he'));assert(!courtUsable('he'));assert(!lifeReady('court:rise'));
  assert(!threadOffer('lu'));assert(!lifeReady('court:lu'));assert(!craftWitness('he'));
  f.room();take('love:he',a=>a.loveAct==='wait');assert(dateDispute('he'));assert(!courtUsable('he'));
  f.date('he','resume');
  f.date('he','open');assert(courtUsable('he'));assert(!dateDispute('lu'));
 });
 check('an unfinished bargain survives the third-year fork and chapter return',()=>{
  start();c().s=11;
  speak('he','start',[0,0]);speak('he','answer',[0]);speak('he','risk',[1]);
  f.season();assert.equal(c().s,12);assert(!lifeReady('court:he'));assert(lifeReady('cross'));
  take('cross',a=>a.continueLife);assert(c().extended);assert(lifeReady('court:he'));
  concludeLife('hired');reload();assert(continueLifeStory());
  speak('he','risk',[0]);assert.equal(courtHistory('he').season,12);assert.equal(c().used,0);
  assert(courtUsable('he'));f.season();assert(!courtUsable('he'));
  speak('he','settle',[0]);assert(courtUsable('he'));
 });
 assert.equal(failures.length,0,failures.join(', '));
 console.log('PASS court audit',runs,'cases',decisions,'decisions',turns,'replies',saves,'save + bookmark rounds');
}.toString()+')()', {console,assert,Math:Object.assign(Object.create(Math),{random:()=>.99}),localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
