const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scripts=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const names=scripts.slice(0,scripts.indexOf('performance.js'));
if(!names.includes('date-conflicts.js'))names.push('date-conflicts.js');
const src=names.concat('tests/helpers/romance-fixture.js').map(f=>fs.readFileSync(f,'utf8')).join('\n');
const random=Object.create(Math);random.random=()=>.91;
vm.runInNewContext(src+'\nlet state;('+function(){
 const reload=()=>{saveState();state=loadState()};
 const c=()=>state.life;
 const options=()=>lifeOptions().options;
 function take(key,choose=()=>true,stay=false){
  assert(setDecision(key),key);
  const i=options().findIndex(a=>!a.locked&&choose(a));
  assert(i>=0,key+' '+options().map(a=>a.loveAct||a.title));
  const before=JSON.stringify(lifeOptions());reload();assert.equal(JSON.stringify(lifeOptions()),before);
  assert(resolveLife(i));reload();assert(!/undefined|NaN/.test(c().result.body));
  if(!stay)afterLifeResult();
 }
 const f=createRomanceFixture(take);
 const talk=(id,i)=>{
  f.room();take('love:'+id,a=>a.loveAct==='meet',true);
  for(let j=0;j<12;j++){
   const x=c().result.together;
   assert(x,id+' expected date');
   if(x.phase==='secret'){assert(advanceDate(i));break}
   assert(advanceDate(0));
  }
  assert.equal(c().result.together.phase,'reply');reload();
  assert(advanceDate(i===3?1:0));assert(advanceDate(-1));reload();afterLifeResult();reload();
 };
 const names=Object.keys(courtships);assert.equal(names.length,15);
 const line=new Set();let endings=0;
 for(const id of names){
  beginLife(baseState(),true);take('register',a=>a.guest);
  f.date(id,'date0');f.date(id,'public');f.raise(id,6);
  assert(!romanceRead(id).tension);talk(id,dateLetterVoices[id].reply);
  assert(!romanceRead(id).distantReply);talk(id,3);
  assert(!romanceRead(id).tension);const first=JSON.stringify(state);
  f.season();f.season();
  const waited=JSON.stringify(state);
  talk(id,0);assert(!romanceRead(id).tension);assert(!romanceRead(id).distantReply);
  state=loadState(waited);talk(id,3);
  assert(isLover(id));assert.equal(romanceRead(id).tension?.key,'date-talk',id);
  assert(!romanceFamilyReady(id));assert(!incomingEligible(id,'early'));
  assert.match(romanceGuidance(id),/纳妾|分开/);
  assert.match(loveDecision(id).body,/隔了/);
  line.add(loveDecision(id).body);
  const fork=JSON.stringify(state),before=c().used;
  for(const action of ['mend','space','part',...(['he','pei'].includes(id)?['share']:[])]){
   state=loadState(fork);
   take('love:'+id,a=>a.dateChoice===(action==='mend'?'explain':'ask'));
   assert(isLover(id));assert(romanceRead(id).dateTalk.heard);
   assert(!loveDecision(id).options.some(a=>a.dateChoice==='ask'));
   take('love:'+id,a=>a.dateChoice===action);reload();
   assert.equal(c().used,before);assert.equal(isLover(id),action!=='part');
   assert(!romanceRead(id).tension);assert(!romanceRead(id).dateTalk);
   if(action==='share'){
    assert(loveStatus(id).includes(romanceRead(id).secondHouse.name));
    assert(loveDecision(id).body.includes(dateHouseholds[id][2]));
   }else assert(!romanceRead(id).secondHouse);
   assert(!loveDecision(id).options.some(a=>a.dateChoice));endings++;
  }
  state=loadState(first);talk(id,3);assert(!romanceRead(id).tension);
  // A repaired disagreement also supplies a reason even with no long gap.
  state=loadState(first);romanceRecord(id).repairs=1;talk(id,3);
  assert.match(loveDecision(id).body,/闹过别扭/);
 }
 assert.equal(line.size,15);assert.equal(endings,47);
 console.log('PASS: 15 voices, 47 choices, missed dates and prior disagreements, pause, repair, departure, two household arrangements, reloads');
}.toString()+')()', {console,assert,Math:random,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
