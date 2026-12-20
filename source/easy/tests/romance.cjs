// Exercise courtship through the same decisions and season changes offered by the UI.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const list=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const source=list.slice(0,list.indexOf('performance.js')).concat('tests/helpers/romance-fixture.js').map(file=>fs.readFileSync(file,'utf8')).join('\n');
vm.runInNewContext(source+'\nlet state;('+function(){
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
 const {date:day,season,blocker,room}=createRomanceFixture(take);
 function toYear(){while(state.life.s<4)season();room()}
 for(const id of Object.keys(courtships)){
  for(const [idx,visibility] of [[0,'public'],[1,'private']]){
   start();day(id,'date'+idx);
   const reply=season();assert(reply.includes('捎来一句话'));assert(!/undefined|NaN/.test(reply)&&reply.includes(dateMessages[id]),id);
   while(blocker(id)){}
   assert(lifeDecision('love:'+id).body.includes(courtships[id].reply[idx]));
   day(id,visibility);day(id,'plan');assert(loveEndAllowed(id));
   toYear();take('early',a=>a.finish==='love:'+id);
   assert.equal(state.ending.title,courtships[id].end[0]);
   assert.equal(state.life.householdPartner,id);
   assert(state.ending.continuable&&isLover(id));
  }
 }
 function affair(){
  start();day('luo','date0');day('luo','public');day('luo','plan');
  day('qiu','date1');season();day('qiu','affair');day('qiu','plan');
  assert(!state.life.quarrel.hurt);assert.equal(loveStatus('qiu'),'秘密交往 · 已约定将来');
 }
 affair();day('qiu','public');const prior=bondOf('luo').like;
 assert(season().includes('私约'));assert.equal(state.life.quarrel.hurt,'luo');assert.equal(bondOf('luo').like,prior-1);assert(romanceRead('luo').tension);assert(!loveEndAllowed('qiu'));
 day('luo','choose');assert(!isLover('qiu'));day('luo','meet');assert(loveEndAllowed('luo'));
 affair();day('luo','tell');day('luo','part');assert(!isLover('luo'));assert(loveEndAllowed('qiu'));
 affair();toYear();take('early',a=>a.finish==='love:qiu');assert.equal(state.life.householdPartner,'qiu');assert(isLover('luo')&&isLover('qiu'));
 start();day('qiu','date0');day('qiu','private');day('yan','date1');
 while(blocker('yan')){}assert(lifeDecision('love:yan').options.some(a=>a.loveAct==='friend'));
 day('yan','friend');season();day('qiu','part');day('yan','date1');day('yan','public');
 start();day('rong','date1');day('rong','friend');assert(!isLover('rong'));season();
 day('rong','date0');day('rong','private');assert(isLover('rong'));
 for(const id of Object.keys(courtships)){
  for(const index of [0,1]){
   start();day(id,'date0');day(id,'public');day(id,'meet');day(id,'keep'+index);season();
   const clue=loveKeepsakes[id].options[index][2];
   assert(day(id,'meet').includes(clue));day(id,'plan');toYear();
   take('early',a=>a.finish==='love:'+id);assert(state.ending.hook.includes(clue));
  }
 }
 // All four may flirt before answering anybody. A shared future is optional.
 start();
 for(const id of ['luo','rong','qiu','yan'])day(id,'date1');
 season();day('yan','flirt');assert.equal(loveEntry('yan').stage,'met');
 day('luo','public');day('rong','open');day('qiu','open');season();
 day('yan','open');
 for(const id of ['luo','rong','qiu','yan']){
  if(state.life.used===4)season();
  assert(isLover(id));assert(loveEntry(id).open);day(id,'plan');
 }
 toYear();take('early',a=>a.finish==='together');assert.equal(state.ending.title,'各家灯火');
 for(const id of ['luo','rong','qiu','yan'])assert(state.ending.body.includes(correspondents[id][0]));
 affair();day('luo','tell');day('luo','open');assert(!state.life.quarrel);day('luo','meet');
 assert(isLover('luo')&&isLover('qiu')&&loveEndAllowed('luo')&&loveEndAllowed('qiu'));
 start();assert(lifeReady('love:xu'));assert(!lifeReady('love:invalid'));
 for(const [id,age,place,history] of [['shen',26,'study','供词'],['lu',23,'tower','我哥'],['he',32,'market','义仓']]){
  assert.equal(courtships[id].age,age);assert.equal(courtships[id].place,place);
  start();day('qiu','date0');day('qiu','private');day(id,'date0');
  assert(!day(id,'open').includes('undefined'));season();
  assert(day(id,'meet').includes(history));
 }
 for(const [id,age] of [['du',27],['pei',24],['xu',29],['yan',31]])assert.equal(courtships[id].age,age);
 assert.equal(Object.keys(courtships).length,15);
 console.log('PASS', count,'decisions, fifteen couples, distinct memories, public and secret dating, discovered and confessed affairs, refusal, separation, reconciliation, thirty couple exits, four concurrent romances and a shared ending');
}.toString()+')()', {console,assert,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
