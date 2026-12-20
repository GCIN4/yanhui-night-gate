// Easy campaign, without snapshots imported from previous builds.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scripts=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const js=scripts.slice(0,scripts.indexOf('performance.js')).concat('life-view.js').map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(js+'\nlet state,atTitle=false;('+function(){
 let decisions=0;
 const c=()=>state.life;
 function take(k,sel=0){
  assert(setDecision(k),k+' '+JSON.stringify([c().s,c().used,c().hearing,c().job]));
  saveState();state=loadState();
  const opts=lifeOptions().options;
  const ix=typeof sel==='function'?opts.findIndex(sel):sel<0?opts.length+sel:sel;
  assert(opts[ix]&&!opts[ix].locked,k+' '+JSON.stringify(opts.map(o=>[o.title,o.locked])));
  assert(resolveLife(ix));decisions++;
  assert(c().money>=0&&c().used<=4);assert(!resolveLife(ix));
  if(!inLife())return;
  const before=nextStep()?.key;
  saveState();state=loadState();
  assert.equal(before,nextStep()?.key);
  assert(!/undefined|NaN/.test(c().result.body));
  afterLifeResult();
  assert.equal(before,nextStep()?.key);
  if(before&&!['people','menu','intentions'].includes(before))assert(lifeReady(before),before);
 }
 function start(job=0){beginLife(baseState(),true);take('first',1);take('job',job)}
 function advance(){
  if(c().used<4)take('skip');
  const due=expectedWage(),cash=c().money;
  take('season',-1);
  assert.equal(c().money-cash,due);
  if(c().hearing)take('hearing:'+c().hearing,-1);
 }
 for(let job=0;job<4;job++)for(let route=0;route<2;route++){
  start(job);assert.equal(nextStep().key,'shift');
  take('shift');assert.equal(stepsToPromotion(),1);assert.equal(expectedWage(),2);
  take('shift');assert.equal(working().level,1);assert.equal(expectedWage(),3);assert.equal(nextStep().key,'side');
  take('side',1);assert(!lifeReady('side'));take('shift');advance();
  assert.equal(c().money,8);take('side',1);assert.equal(c().money,10);assert.equal(c().used,0);assert(!lifeReady('side'));
  while(!eligible())take('shift');
  take('calling',route);assert.equal(nextStep().key,'shift');
  const old=JSON.parse(JSON.stringify(c())),task=currentTask();assert.notEqual(task,dailyWork[c().job][0]);
  take('shift');assert(c().journal.at(-1).title.includes(task));
  const fx=callingGifts[c().job][route];
  for(const [name,amount] of Object.entries(fx)){
    if(statNames[name])assert.equal(c()[name],Math.max(0,old[name]+amount+Number(name==='standing')));
    else assert.equal(c().flags[name],amount);
  }
  assert.equal(working().done,0);if(c().used===4)advance();
  take('work',0);assert.equal(working().done,1);assert.equal(working().answers[0],0);
  while(working().level<3){if(c().used===4)advance();take('shift')}
  if(c().used===4)advance();take('round');assert(!lifeReady('round'));assert.equal(working().done,1);
  advance();const keep=c().job;take('job',0);assert.equal(working().level,0);
  take('job',x=>x.job===keep);assert.equal(currentTask(),task);assert.equal(working().level,3);
  while(c().s<12)advance();
  take('cross',o=>o.finish==='office');assert(state.ending&&!state.ending.wish);
 }
 for(const id of Object.keys(enterprises)){
  start();take('venture:'+id);take('venture:'+id,o=>o.planStage==='ready'&&!o.locked&&!(o.fx.money<0));
  take('venture:'+id);assert(runAvailable(id));take('run:'+id,o=>o.run==='train');
  assert(!runAvailable(id));advance();
  const balance=c().money;take('run:'+id,o=>o.run==='student');assert.equal(c().used,0);assert.equal(c().money,balance+3);
  assert(!lifeReady('run:'+id));advance();
  const x=c().money,rate=runTerms(id).pay;take('run:'+id);assert.equal(c().money,x+rate);
  take('early',a=>a.finish==='own:'+id);assert(state.ending.hook.includes(enterprises[id].helper));
 }
 start();take('site:wharf');take('venture:school');take('venture:school',o=>o.fx.watch===2);take('venture:school',1);
 advance();const budget=c().money;take('run:school',o=>o.run==='hire');
 assert.equal(c().money,budget-6);assert.equal(c().used,0);assert(!runAvailable('school'));
 advance();take('run:school',o=>o.run==='student');assert.equal(c().used,0);
 start();take('visit:luo');take('venture:school');take('venture:school',o=>o.ally==='luo');take('venture:school');
 advance();take('run:school',o=>o.run==='ally');assert.equal(c().used,0);
 take('visit:luo',2);advance();assert(!lifeDecision('run:school').options.some(o=>o.run==='ally'));
 take('visit:luo');assert(lifeDecision('run:school').options.some(o=>o.run==='ally'));
 start();take('visit:mei');take('visit:mei');advance();advance();assert.equal(bondOf('mei').step,4);
 take('visit:mei');assert.equal(bondOf('mei').step,1);
 start();take('shift');take('shift');take('visit:luo');take('visit:luo',2);advance();
 assert.equal(lifeDecision('side').options.length,1);take('visit:luo');assert.equal(lifeDecision('side').options.length,2);
 start();take('venture:record');take('venture:record',o=>o.planStage==='ready'&&!o.locked&&!(o.fx.money<0));
 take('venture:record');assert(!lifeReady('run:record'));take('early',o=>o.finish==='own:record');assert(state.ending);
 start();for(let i=0;i<12;i++){take('shift');advance()}
 take('cross',o=>o.finish==='night');for(let i=0;i<7;i++){chooseAction(0);continueEvent()}assert(state.ending);
 console.log('PASS',decisions,'decisions | 8 jobs, 3 enterprises, partners, broken agreements, investigator, three years, court');
}.toString()+')()', {console,assert,localStorage:{setItem(k,v){assert(k.startsWith('yanhui-easy-'));this[k]=v},getItem(k){assert(k.startsWith('yanhui-easy-'));return this[k]}}});
