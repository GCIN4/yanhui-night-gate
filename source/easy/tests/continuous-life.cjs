const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const source=names.slice(0,names.indexOf('performance.js')).map(f=>fs.readFileSync(f,'utf8')).join('\n');
const random=Object.create(Math);let roll=.99;random.random=()=>roll;
const family=JSON.parse(fs.readFileSync('output/family-fixtures/multi-households.json','utf8'));
vm.runInNewContext(source+'\nlet state;('+function(){
 let n=0;
 function take(key,which=()=>true){
  assert(setDecision(key),key);const d=lifeOptions(),i=d.options.findIndex(o=>!o.locked&&which(o));assert(i>=0,key);
  assert(resolveLife(i));n++;saveState();state=loadState();if(inLife())afterLifeResult();
 }
 for(const path of ['hired','free','office','school','clinic','writ','love:qiu','together','own:record','friend:yan']){
  state=loadState(JSON.stringify(family));state.life.money=100;
  state.life.pendingHearings=['print'];state.life.bonds.qiu={step:2,like:8,due:state.life.s};
  state.life.letters.qiu={due:state.life.s,choice:null};
  const children=JSON.stringify(state.life.children),jobs=JSON.stringify(state.life.jobs),season=state.life.s;
  concludeLife(path);assert(state.ending?.continuable,path);assert.equal(JSON.stringify(state.life.children),children);
  assert.equal(JSON.stringify(state.life.jobs),jobs);assert.equal(state.life.bonds.qiu.step,2);assert.equal(state.life.letters.qiu.choice,null);
  saveState();state=loadState();assert(continueLifeStory());assert(inLife());assert.equal(state.life.s,season);
  assert.equal(JSON.stringify(state.life.children),children);assert(state.life.pendingHearings.includes('print'));
  assert.equal(state.life.chapterOutcomes.length,1);assert(lifeReady('love:qiu'));
 }
 // Night outcomes retain what really happened to NPCs while the household survives.
 state=loadState(JSON.stringify(family));state.life.night=true;state.alive.ji=false;
 state.ending={title:'夜审以后',body:'旧案已有着落。'};state.scene='ending';
 assert(continueLifeStory());assert(inLife());assert.equal(state.alive.ji,false);assert.equal(state.life.children.length,family.life.children.length);
 // Use a production shift to trigger one saved, optional encounter.
 beginLife(baseState(),true);take('register',o=>o.guest);take('job',o=>o.job==='ink');setRoll(0);
 take('shift');assert(state.life.encounter);const e=JSON.stringify(state.life.encounter),used=state.life.used;
 saveState();state=loadState();assert.equal(JSON.stringify(state.life.encounter),e);
 assert.equal(state.life.open,'encounter:'+state.life.encounter.id);
 take(state.life.open,o=>o.encounterChoice==='leave');assert.equal(state.life.used,used);assert(!state.life.encounter);
 take('shift');assert(!state.life.encounter,'one encounter per season');
 assert.equal(Object.keys(taskEncounterLines).length,15);
 for(const id of Object.keys(taskEncounterLines)){
  state.life.result=null;state.life.encounter={id,site:taskEncounterLines[id][0],task:'shift',season:state.life.s};
  const d=taskEncounterDecision(id);assert(d.body.includes('手边的事已经办完'));assert(!/undefined|NaN/.test(d.body));assert.equal(d.options.length,3);
  assert(d.options.every(o=>o.free));
 }
 console.log('PASS 10 continuing chapter outcomes, preserved household/career/unfinished promises, night consequences and 15 saved task encounters',n,'actions');
}.toString()+')()', {console,assert,family,Math:random,setRoll(x){roll=x},localStorage:{getItem(k){return this[k]},setItem(k,v){this[k]=v}}});
