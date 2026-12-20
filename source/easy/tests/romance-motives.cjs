// Exercise witnessed preferences and the alternative ways to resolve a real favour.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scripts=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1]);
const rules=scripts.slice(0,scripts.indexOf('performance.js')).filter(x=>x!=='romance-motives.js');
const source=rules.map(x=>fs.readFileSync(x,'utf8')).join('\n')+'\n'+fs.readFileSync('romance-motives.js','utf8');
vm.runInNewContext(source+'\nlet state;('+function(){
 let actions=0;
 const copy=x=>JSON.parse(JSON.stringify(x));
 function fresh(){beginLife(baseState(),true);state.life.registered=true;state.life.flags.intro=1;return state.life}
 function meet(id){const c=state.life;(c.loves??={})[id]={stage:'met'};return c}
 function take(id,method){
  const c=state.life,d=romanceMotiveDecision(id),a=d.options.find(x=>x.romanceFavor?.method===method);
  assert(a&&!a.locked,id+':'+method+' '+a?.locked);
  const snapshot=copy(c),notes=[];
  recordChange(a.fx);recordRomanceMotives('favor:'+id,a,snapshot,notes);actions++;
  assert(!/undefined|NaN/.test(d.body+a.text+notes.join('')));
  return {a,notes,d,snapshot};
 }
 fresh();
 const ids=Object.keys(courtships);
 assert.equal(ids.length,15);
 assert(ids.filter(id=>!romanceMotiveGate(id)).length>=8);
 for(const id of ids){
  const before=JSON.stringify(state.life);
  assert.equal(typeof romanceMotiveGate(id),'string');
  assert.equal(typeof romanceMotiveHint(id),'string');
  romanceMotiveGate(id);romanceMotiveHint(id);romanceMotiveReady(id);
  assert.equal(JSON.stringify(state.life),before,'render mutated '+id);
 }
 // A skill number without actual service is not evidence of finishing work.
 for(const [id,job] of [['shen','ink'],['qiu','tide'],['yan','seal']]){
  fresh();meet(id);assert(romanceMotiveGate(id));
  state.life.jobs[job].skill=3;assert(romanceMotiveGate(id));
  state.life.jobs[job].shifts=1;assert.equal(romanceMotiveGate(id),'');
  const before=bondOf(id).like,snapshot=copy(state.life),a={loveAct:'flirt',fx:{}};
  recordRomanceMotives('love:'+id,a,snapshot,[]);
  recordRomanceMotives('love:'+id,a,snapshot,[]);
  assert.equal(bondOf(id).like,before+1);
  fresh();state.life.bonds[id]={like:0,step:3};assert.equal(romanceMotiveGate(id),'');
  fresh();state.life.arcs={[id]:{done:[0],choices:[0],read:2}};assert.equal(romanceMotiveGate(id),'');
 }
 // Capital only counts after the character has actually seen it.
 for(const [id,amount] of [['he',8],['shao',12]]){
  const c=fresh();meet(id);c.money=amount;
  assert(romanceMotiveGate(id));assert(romanceMotiveReady(id));
  const before=bondOf(id).like,first=take(id,'show');
  assert.equal(c.money,amount);assert.equal(romanceMotiveGate(id),'');
  assert.equal(bondOf(id).like,before+1);
  recordRomanceMotives('favor:'+id,first.a,first.snapshot,[]);
  assert.equal(bondOf(id).like,before+1);
  c.money=amount-1;assert(romanceMotiveGate(id));
  fresh();state.life.bonds[id]={step:3,like:0};assert.equal(romanceMotiveGate(id),'');
 }
 // All three have a zero-money investigation and non-lethal resolution.
 for(const id of ['pei','shao','he']){
  const c=fresh();meet(id);c.money=0;
  assert(romanceMotiveReady(id));
  const d=romanceMotiveDecision(id);assert(d.body.length>=200);
  const spec=romanceFavorStories[id];assert(spec.actor.age>=18);
  assert(d.body.includes(spec.actor.name)&&d.body.includes(String(spec.actor.age).replace('36','三十六').replace('42','四十二').replace('38','三十八')));
  const pay=d.options.find(a=>a.romanceFavor?.method==='pay');assert(pay.locked);
  take(id,'investigate');assert.equal(c.romanceMotives[id].progress,1);assert(!c.romanceMotives[id].fulfilled);
  const before=bondOf(id).like,second=take(id,'work');
  assert(c.romanceMotives[id].fulfilled);assert.equal(c.money,0);assert.equal(romanceMotiveGate(id),'');
  assert.equal(c.storyActors[spec.actor.id].alive,true);assert.notEqual(c.storyActors[spec.actor.id].role,spec.actor.role);
  assert.equal(bondOf(id).like,before+1);
  recordRomanceMotives('favor:'+id,second.a,second.snapshot,[]);assert.equal(bondOf(id).like,before+1);
  assert(!romanceMotiveReady(id));
  saveState();state=loadState();assert(state.life.romanceMotives[id].fulfilled);assert(state.life.storyActors[spec.actor.id].alive);
 }
 // Paying is a distinct, exact expense. The rules never charge it a second time.
 for(const id of ['pei','shao','he']){
  const c=fresh();meet(id);c.money=12;
  take(id,'pay');assert.equal(c.money,12-romanceFavorStories[id].cash);
  assert(c.romanceMotives[id].fulfilled);
 }
 // Fictional adult opponents remain dead after re-entry and save restoration.
 for(const id of ['pei','shao']){
  const c=fresh();meet(id);c.money=3;const spec=romanceFavorStories[id];
  take(id,'remove');assert.equal(c.money,0);assert.equal(c.watch,2);
  assert.equal(c.storyActors[spec.actor.id].alive,false);assert.equal(c.storyActors[spec.actor.id].role,'已故');
  assert(!romanceMotiveReady(id));
  const revisit=romanceMotiveDecision(id);assert(revisit.body.includes('已经死去'));
  assert.equal(revisit.options.length,1);
  saveState();state=loadState();assert.equal(state.life.storyActors[spec.actor.id].alive,false);
  assert(!romanceMotiveReady(id));
 }
 fresh();meet('he');take('he','investigate');take('he','pressure');
 assert(state.life.storyActors.he_han_duan.alive);assert.equal(romanceMotiveGate('he'),'');
 // Normal emotional routes remain open and use different witnessed actions.
 const preferences=[['rong',{romanceStep:'return',romanceChoice:0}],['luo',{romanceStep:'friction',romanceChoice:0}],['ji',{romanceStep:'friction',romanceChoice:0}],['lu',{loveAct:'date1'}],['mei',{arcStep:0,arcChoice:1}],['bo',{loveAct:'date0'}],['du',{loveAct:'date0'}],['xu',{romanceStep:'friction',romanceChoice:0}],['wen',{romanceStep:'return',romanceChoice:0}]];
 for(const [id,a] of preferences){
  fresh();meet(id);assert.equal(romanceMotiveGate(id),'');
  const before=bondOf(id).like,snapshot=copy(state.life),key=(a.arcStep!=null?'arc:':'love:')+id;
  recordRomanceMotives(key,a,snapshot,[]);recordRomanceMotives(key,a,snapshot,[]);
  assert.equal(bondOf(id).like,before+1,id);
 }
 console.log('PASS',actions,'favour actions,15 distinct motives,9 open emotional routes,6 alternative gates,visible wealth,3 non-lethal resolutions,2 lasting deaths,and save restoration');
}.toString()+')()', {console,assert,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
