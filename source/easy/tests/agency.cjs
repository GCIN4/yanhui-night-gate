// All paths start at a fresh game. The test chooses through the same public
// decisions as the interface. Save and restore before and after each turn.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const all=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const js=all.slice(0,all.indexOf('performance.js')).map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(js+'\nlet state;('+function(){
 let n=0,paths=0;
 const c=()=>state.life;
 function moveAt(k,selector=0){
  assert(setDecision(k),k+JSON.stringify([c().s,c().used,c().open]));
  saveState();state=loadState();
  const opts=lifeOptions().options;
  const index=typeof selector==='function'?opts.findIndex(selector):selector<0?opts.length+selector:selector;
  const a=opts[index];assert(a&&!a.locked,k+' -> '+index+' '+JSON.stringify(opts.map(o=>[o.title,o.locked])));
  assert(resolveLife(index));n++;
  assert(c().money>=0);
  const body=c().result?.body||'';
  assert(!body.includes('undefined'));
  if(inLife()){
   const untouched=JSON.stringify(state);assert(!resolveLife(index));assert.equal(JSON.stringify(state),untouched);
   saveState();state=loadState();afterLifeResult();
  }
  return body;
 }
 const start=(job=0,first=1)=>{
  paths++;beginLife(baseState());moveAt('first',first);moveAt('job',job);
 };
 function advance(hear=0,season=-1){
  if(c().used<4)moveAt('skip');
  const text=moveAt('season',season);if(c().hearing)moveAt('hearing:'+c().hearing,hear);return text;
 }
 function until(season,hear=0){while(c().s<season)advance(hear)}
 function finish(path){moveAt(c().s===12?'cross':'early',o=>o.finish===path);assert(state.ending||c().night)}
 const visit=(id,times=1,choice=0)=>{for(let i=0;i<times;i++)moveAt('visit:'+id,choice)};
 const tie=(id)=>{visit(id,3);assert.equal(bondOf(id).step,3)};
 const act=i=>{chooseAction(i);continueEvent()};
 const self=o=>o.title.includes('跑腿');
 function project(id,helper=self,side=0,site=0){
  moveAt('venture:'+id,site);moveAt('venture:'+id,helper);moveAt('venture:'+id,side);assert(built(id));assert(!lifeReady('venture:'+id));
 }
 for(const id of Object.keys(ventures)){
  for(const choice of [0,1]){
   start();project(id,self,choice,choice);finish('own:'+id);
   assert.equal(state.ending.title,ventures[id].end[0]);
   assert(!/undefined/.test(state.ending.body));
  }
  start();moveAt('venture:'+id);moveAt('venture:'+id,o=>o.planStage==='drop');assert(!c().plans[id]);assert.equal(c().used,1);
  moveAt('venture:'+id);moveAt('job');advance();moveAt('venture:'+id,self);moveAt('venture:'+id,1);assert(built(id));
 }
 for(const id of Object.keys(correspondents)){
  start();visit(id);project('school',o=>o.ally===id);assert.equal(c().plans.school.ally,id);
  advance();moveAt('venture:ferry');assert(!lifeDecision('venture:ferry').options.some(o=>o.ally===id));
 }
 start();project('school');advance();project('clinic');advance();project('ferry');advance();project('record');advance();
 for(const i of [4,6,8,9,10,11]){
  until(i);const a=ventureReply();assert(a);advance(0,o=>o.title===a.title);
 }
 assert(c().flags.safeLuo&&c().flags.safeJi&&c().flags.petition&&c().flags.riverWitness);finish('own:school');
 start();tie('yan');advance();visit('rong',2);advance();
 const before=bondOf('yan').like;visit('rong',1,o=>o.postpone);assert.equal(bondOf('yan').like,before-2);
 assert.equal(c().used,0);assert.equal(bondOf('rong').due,3);advance();visit('rong');assert.equal(bondOf('rong').step,3);
 visit('rong');assert.equal(c().flags.partner,'rong');visit('rong',1,o=>o.fx.partner===null);assert(!c().flags.partner);
 for(const id of Object.keys(tieStories)){
  for(const outcome of [0,1,-1]){
   start();tie(id);advance();assert(lifeReady('letter:'+id));
   if(outcome!==-1)moveAt('letter:'+id,outcome);
   advance();assert.equal(c().letters[id].choice,outcome);assert(letterAftermath(id));
   if(outcome===-1){assert(!canOfferPassage(id));continue}
   until(8);assert(canOfferPassage(id));moveAt('passage:'+id,0);assert(crossingWarning());
   if(outcome===1){
    moveAt('walk:wharf',2);moveAt('walk:wharf',2);moveAt('passage:'+id,o=>o.fx.money===-6);assert(!crossingWarning());
   }
   until(12);finish('hired');assert.equal(npcAlive(id),outcome===1);
   assert.equal(state.fates[id],crossingStories[id][outcome?'safe':'loss']);
  }
  start();tie(id);advance();moveAt('letter:'+id,1);until(11);moveAt('passage:'+id);advance();moveAt('withdraw:'+id);
  assert(!crossingWarning());finish('hired');assert(npcAlive(id));assert(c().stayed[id]);
 }
 start();tie('wen');advance();moveAt('letter:wen');until(12);finish('night');act(2);assert(hasClue('west-bell'));
 start();tie('mei');advance();moveAt('letter:mei',1);visit('mei');until(8);moveAt('passage:mei');until(12);finish('night');for(let i=0;i<7;i++)act(0);
 assert(!npcAlive('mei'));assert(c().promiseEnd.includes('搬了三次家'));
 for(const id of Object.keys(fieldThreads)){
  const t=fieldThreads[id];
  for(const i of [0,1]){
   start(officeKeys.indexOf(t.job));for(let j=0;j<=t.at;j++){
    if(c().used===4)advance();moveAt('work',i);
   }
   if(c().used===4)advance();assert(lifeReady('thread:'+id));
   moveAt('job');if(c().used===4)advance();moveAt('thread:'+id,i);assert(!isLoose(id));
  }
 }
 for(const [idx,job] of officeKeys.entries())for(const route of [0,1])for(const result of [0,1]){
  start(idx);invest('craft');for(let i=0;i<4;i++)moveAt('work',1);advance();moveAt('calling',route);
  const title=officeTitle();moveAt('errand',result);moveAt('job');
  assert(advance().includes(afterHours[title].choices[result].later));
  assert(!advance().includes(afterHours[title].choices[result].later));
 }
 for(const first of [0,1,2]){
  start(0,first);moveAt('study',1);moveAt('job');until(3);advance(0);
  assert(c().flags.printProof);until(7);advance(o=>o.title.includes('覆纸'));assert(c().flags.sealProof);
  until(12);finish('night');act(0);act(1);act(0);exploreCurrent('wood');assert(canProve());
  act(0);assert(hasClue('chain-proof'));
 }
 for(const protect of [true,false]){
  start(2);moveAt('work');moveAt('work');moveAt('thread:wharf',protect?0:1);until(12);
  finish('night');act(0);act(1);act(2);assert(!canWitness());exploreCurrent('wood');assert.equal(canProve(),protect);
  act(0);assert.equal(hasClue('chain-proof'),protect);
 }
 start();until(3);advance(-1);assert(c().flags.quiet);until(8);assert(!c().flags.warrant);
 for(const season of [0,10,11]){
  start();until(season);moveAt('walk:market');moveAt('walk:market',1);until(12,0);assert(c().flags.bowl);
 }
 for(const death of [0,1]){
  start();tie('rong');visit('rong');advance();tie('luo');until(12);finish('night');
  assert(nightHelp('arrival'));exploreCurrent('friend');assert(nightHelp('arrival'));assert.equal(state.actionPoints,1);exploreCurrent('friend');assert.equal(state.actionPoints,1);act(0);
  assert(!nightHelp('ledger'));act(0);act(0);act(0);act(0);act(death?2:0);act(0);
  assert.equal(npcAlive('rong'),!death);assert(c().promiseEnd.includes(death?'搬了三次家':'扫帚'));
 }
 // A reason to re-open the inquest is not a signed petition from 47 families.
 start();project('record');finish('own:record');assert.equal(state.ending.title,'干鞋');assert(!state.ending.wish.includes('如愿'));
 start();project('record');advance();for(let i=0;i<5;i++){
  moveAt('walk:study',2);moveAt('walk:study',2);moveAt('rest',1);moveAt('rest',1);advance();
 }
 until(9);advance(0,o=>o.title.includes('上房请赏'));until(12);
 assert(c().trace>=12&&c().people>=8);assert(!c().flags.petition);assert.equal(c().futures.shao,undefined);
 assert(lifeDecision('cross').options.find(o=>o.finish==='writ').locked);
 // A sold confidence does not improve future commitments.
 start();visit('luo');moveAt('venture:school');moveAt('venture:school',o=>o.ally==='luo');
 visit('luo',1,2);advance();assert(!workingAlly(c().plans.school));
 assert(!lifeDecision('venture:school').options.some(o=>o.planStage==='open'));
 moveAt('venture:school',0);assert.equal(c().used,0);moveAt('venture:school',self);moveAt('venture:school');
 assert.equal(bondOf('luo').step,4);assert.equal(c().plans.school.ally,null);
 start();tie('mei');advance();moveAt('letter:mei',1);until(8);moveAt('passage:mei');until(12);finish('hired');
 assert(!npcAlive('mei'));assert(!closest().includes('mei'));
 start();invest('craft');for(let i=0;i<4;i++)moveAt('work',1);advance();
 moveAt('work',1);moveAt('work',1);moveAt('job');assert(advance().includes('领到工钱 5 钱'));
 moveAt('work',1);moveAt('job');assert(advance().includes('领到工钱 2 钱'));
 start();tie('du');advance();moveAt('job',1);moveAt('work');moveAt('work');
 const original=JSON.stringify(state);const du=bondOf('du').like;moveAt('thread:wharf',3);assert.equal(bondOf('du').like,du-2);assert(c().flags.riverWitness);
 state=JSON.parse(original);moveAt('thread:wharf',0);assert.equal(bondOf('du').like,du);
 start();project('ferry');advance();tie('mei');advance();moveAt('letter:mei',1);until(8);moveAt('passage:mei');moveAt('passage:mei',0);assert.equal(c().crossing.plan,'safe');
 for(const id of Object.keys(correspondents)){
  start();visit(id,1);const before=bondOf(correspondents[id][10]).like;
  moveAt('petition:'+id,o=>o.caseSide==='tell');assert.equal(bondOf(id).step,4);assert(!lifeReady('visit:'+id));
  assert.equal(bondOf(correspondents[id][10]).like,before-2);
  moveAt('petition:'+id,0);assert(lifeReady('visit:'+id));assert(!lifeReady('petition:'+id));assert.equal(bondOf(id).step,1);
  start();const helper=id==='yan'?'luo':'yan';tie(helper);advance();visit(id);
  const trust=bondOf(helper).like;moveAt('petition:'+id,o=>o.sponsor===helper);
  assert.equal(bondOf(helper).like,trust-2);assert(guaranteed(id));assert(!lifeReady('petition:'+id));
  if(crossingStories[id]){
   visit(id,2);advance();moveAt('letter:'+id,1);until(8);moveAt('passage:'+id,o=>o.plan==='safe');
   until(12);finish('hired');assert(npcAlive(id));assert.equal(state.fates[id],crossingStories[id].safe);
  }
 }
 start();visit('rong');moveAt('work');moveAt('work');moveAt('petition:rong',0);until(12);finish('night');
 for(const step of [0,1,2,0,1,2,0])act(step);
 assert(npcAlive('rong'));assert.equal(state.ending.title,'一只手的两笔');
 start();tie('rong');visit('rong');advance();moveAt('petition:rong',o=>o.caseSide==='tell');assert(!c().flags.partner);assert(!lifeReady('visit:rong'));assert(!workingAlly({ally:'rong'}));
 start();visit('rong');moveAt('petition:rong',o=>o.caseSide==='tell');advance(0,1);assert(c().heldJobs.rong!=null);
 assert.equal(c().futures.rong,undefined);moveAt('petition:rong');assert.equal(c().futures.rong,0);
 for(const i of bookmarkSlots){assert(writeBookmark(i));moveAt('work');assert.equal(readBookmark(i).life.used,i)}
 assert(!writeBookmark(0));assert(!readBookmark(0));
 // Waiting, taking sides, and deliberately taking the road without a post.
 const outside=new Set();
 for(const [n,job] of officeKeys.entries()){
  for(const route of [-1,0,1]){
   start(n);invest('craft');for(let s=0;s<2;s++){
    while(c().used<4)moveAt('work',1);advance();
   }
   if(route!==-1)moveAt('calling',route);
   until(12);finish('office');outside.add(state.ending.title);
  }
 }
 for(const id of Object.keys(correspondents)){
  start();tie(id);visit(id);until(12);finish('friend:'+id);outside.add(state.ending.title);
 }
 for(const id of Object.keys(ventures)){
  start();project(id);finish('own:'+id);outside.add(state.ending.title);
 }
 start();until(12);finish('hired');outside.add(state.ending.title);
 start();for(let i=0;i<6;i++){if(c().used===4)advance();moveAt('walk:wharf',2)}until(12);finish('free');outside.add(state.ending.title);
 start();project('school');advance();for(let i=0;i<3;i++)moveAt('rest',1);until(12);finish('school');outside.add(state.ending.title);
 start(1);moveAt('work');moveAt('work');advance();project('clinic');until(12);finish('clinic');outside.add(state.ending.title);
 start();for(let i=0;i<6;i++){moveAt('walk:study',2);moveAt('walk:study',2);moveAt('rest',1);moveAt('rest',1);advance()}
 until(9);advance(0,0);until(12);finish('writ');outside.add(state.ending.title);
 assert.equal(outside.size,officeKeys.length*3+Object.keys(correspondents).length+Object.keys(ventures).length+5);console.log({outside:outside.size});
 start();advance(0,1);until(7);advance(0,1);until(12);finish('night');act(1);act(1);assert(hasClue('three-pages'));
 act(1);act(1);act(1);act(0);act(3);assert.equal(state.ending.title,'同船姊妹');
 start();visit('rong');moveAt('petition:rong',o=>o.warn);assert(lifeReady('petition:rong'));
 assert(!lifeDecision('petition:rong').options.some(o=>o.warn));
 console.log({paths,decisions:n,status:'PASS'});
}.toString()+')()', {console,assert,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
