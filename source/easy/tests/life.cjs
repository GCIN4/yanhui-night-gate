const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=['story','game','save','seasons','voices','futures','ties','hearings','vignettes','afterhours','crossings','rounds','threads','ventures','petitions','life','additional','story-weave','dossiers-court','dossiers-city','bonds','family','rivalry'].map(s=>fs.readFileSync(s+'.js','utf8')).join('\n');
vm.runInNewContext(src+'\nlet state;('+function(){
 let turns=0, triggered=new Set(),paths=new Set(),endings=new Set();
 function take(k,idx=0){
  const c=state.life;
  assert(lifeReady(k),k+' not ready '+[c.s,c.used,c.open]);
  assert(setDecision(k));state=loadAgain();
  const d=lifeOptions(),a=d.options[idx];
  assert(a&&!a.locked,JSON.stringify({k,idx,a}));assert(!JSON.stringify(d).includes('undefined'));
  assert(resolveLife(idx));turns++;
  assert(state.life.money>=0);
  if(inLife()){
   const save=JSON.stringify(state);
   assert(!resolveLife(idx));assert.equal(JSON.stringify(state),save);
   state=loadAgain();afterLifeResult();
  }
 }
 function loadAgain(){saveState();return loadState()}
 function start(job=0){
  beginLife(baseState());take('first',1);take('job',job);
 }
 function endSeason(i=0){
  while(state.life.used<4)take('work',1);
  const extra=(lifeDecision('season').options[0].tool?1:0);
  take('season',i+extra);
  while(state.life.hearing)take('hearing:'+state.life.hearing);
  for(const id of Object.keys(state.life.futures))triggered.add(id);
 }
 function end(path){
  const d=lifeDecision('cross');
  const ix=d.options.findIndex(a=>a.finish===path);
  assert(ix>=0,path);take('cross',ix);
  if(path==='night'){
   for(let i=0;i<7;i++){chooseAction(i===2?2:0);continueEvent()}
   assert(state.alive.ji);
  }
  assert.equal(state.scene,'ending');endings.add(state.ending.title);
 }
 for(const [n,job] of officeKeys.entries())for(const route of [0,1]){
  start(n);invest('craft');invest('heart');
  endSeason(1);assert(eligible());take('calling',route);
  paths.add(officeTitle());assert(!lifeReady('calling'));
  endSeason(0);assert.equal(working().level,3);
  for(const i of [1,0,0,1,0,1,0,0,2,0])endSeason(i);
  end('office');
 }
 assert.equal(paths.size,8);start();for(let n=0;n<12;n++)endSeason();assert.equal(triggered.size,12);
 for(const path of ['night','free','school','writ','clinic','friend:rong']){
  start(1);take('visit:rong');take('visit:rong');take('visit:rong');take('visit:rong');endSeason();
  for(const id of Object.keys(venues)){take('walk:'+id);take('walk:'+id);if(state.life.used===4)endSeason()}
  for(const i of [0,0,1,0,0,0,0,1,0,0,0,0])if(state.life.s<12)endSeason(i);
  end(path);
 }
 for(const id of Object.keys(correspondents)){
  start();take('visit:'+id);take('visit:'+id);endSeason();endSeason();
  assert.equal(bondOf(id).step,4);take('visit:'+id);take('visit:'+id);take('visit:'+id);
  assert.equal(bondOf(id).step,3);assert(!lifeReady('future:'+id));
 }
 start();take('shop',0);take('visit:bo',2);assert.equal(state.life.stock.tea,0);
 take('study',1);take('work');endSeason();
 take('job',0);assert.equal(state.life.job,'herb');take('job',0);assert.equal(working().done,1);
 console.log({turns,triggered,paths,endings});
}.toString()+')()', {console,assert,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
