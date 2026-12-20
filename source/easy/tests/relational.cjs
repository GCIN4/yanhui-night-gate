// Exercise courtship through the same decisions and season changes offered by the UI.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const list=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const source=list.slice(0,list.indexOf('performance.js')).concat('life-view.js','tests/helpers/romance-fixture.js').map(file=>fs.readFileSync(file,'utf8')).join('\n');
vm.runInNewContext(source+'\nlet state,atTitle=false;('+function(){
 let count=0;
 function take(key,pick=()=>true){
  assert(setDecision(key),key);
  const choices=lifeOptions().options;
  const i=choices.findIndex(a=>!a.locked&&pick(a));
  assert(i>=0,key+':'+choices.map(a=>a.title));
  assert(resolveLife(i));count++;
  const body=state.life.result?.body||'';
  saveState();state=loadState();
  if(inLife())afterLifeResult();
  return body;
 }
 function start(){beginLife(baseState(),true);take('first');take('job')}
 const {date:day,season,room}=createRomanceFixture(take);
 function toYear(){while(state.life.s<4)season();room()}

 assert.deepEqual(Object.keys(courtships).sort(),Object.keys(correspondents).sort());
 assert.equal(Object.keys(courtships).length,15);
 assert.equal(Object.keys(familyPlans).length,10);
 assert.equal(new Set(Object.values(personalScenes).map(t=>t[0])).size,15);
 for(const id of Object.keys(courtships)){
  beginLife(baseState(),true);take('register',a=>a.guest);
  day(id,'date1');day(id,'private');day(id,'plan');day(id,'meet');season();
  const t=personalScenes[id];
  assert(day(id,'confide').includes(t[4]));
  assert(lifeDecision('love:'+id).body.includes(t[5]));
  assert(day(id,'answer').includes(personalReplies[id][1]));
  assert(!lifeDecision('love:'+id).options.some(o=>o.loveAct==='answer'));
  toYear();take('early',a=>a.finish==='love:'+id);assert(state.ending.hook.includes(t[7]),id);
  beginLife(baseState(),true);take('register',a=>a.guest);const other=id==='lu'?'he':'lu';
  day(id,'date0');day(id,'public');day(other,'date0');day(other,'affair');season();day(id,'tell');
  assert(lifeDecision('love:'+id).body.includes(t[6]));
 }
 for(const id of Object.keys(courtships)){
  beginLife(baseState(),true);take('register',a=>a.guest);day('xu','date0');assert(!state.life.job);
  day('xu','private');
  room();take('companion',a=>a.companion===id);room();take('venture:record');room();take('venture:record',a=>a.ally===id);
  season();take('venture:record');assert.equal(state.life.plans.record.ally,id);
  assert(!JSON.stringify(currentLifeScene()).includes('undefined'));
 }
 beginLife(baseState(),true);take('register',a=>a.guest);day('luo','date1');day('luo','public');day('luo','meet');day('luo','plan');season();
 day('yan','date0');day('yan','affair');const beforeBreach=intimacy('luo');day('luo','tell');assert.equal(intimacy('luo'),beforeBreach-1);assert(romanceRead('luo').tension);
 day('luo','wait');season();day('luo','resume');day('luo','choose');assert(!isLover('yan'));
 day('wen','date1');day('wen','replace');assert(!isLover('luo'));assert(isLover('wen'));season();
 day('wen','part');day('wen','date1');day('wen','private');day('wen','plan');season();
 while(state.life.s<12)season();
 take('cross',a=>a.continueLife);
 while(state.life.s<44){
  take('site:wharf');take('love:wen',a=>a.loveAct==='meet');
  assert(!JSON.stringify(currentLifeScene()).includes('undefined'));take('skip');
  assert(!JSON.stringify(lifeDecision('season')).includes('undefined'));take('season',a=>a.fx.wen);
 }
 assert(dateName(state.life.s).includes('12年'));take('cross',a=>a.finish==='love:wen');assert(state.ending);
 console.log('PASS',count,'companion, trust, switch, restart, year 12');
}.toString()+')()', {console,assert,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
