const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const code=[...src.slice(0,src.indexOf('performance.js')),'life-view.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(code+'\nlet state;('+function(){
 const c=()=>state.life;
 const resolve=(key,i=0)=>{
  assert(setDecision(key),key);
  const d=lifeOptions();
  assert(!/undefined|NaN/.test(JSON.stringify(d)),key);
  assert(resolveLife(i),key);
  state=loadState(JSON.stringify(state));
  const r=c().result;
  assert(!/undefined|NaN/.test(r.body),r.body);
  const step=nextStep();
  afterLifeResult();
  if(step)assert(lifeReady(step.key),step.key);
  return r;
 };
 function start(first=0,job=0){beginLife(baseState());resolve('first',first);resolve('job',job)}
 function season(){
  if(c().used<4)resolve('skip');
  const d=lifeOptions();const expected=seasonalStories[c().s];
  assert(d.body.includes(expected[3])&&d.body.includes(expected[4]));
  resolve('season',d.options.length-1);
  if(c().hearing)resolve('hearing:'+c().hearing);
 }
 for(const first of [0,1,2]){
  start(first);for(let i=0;i<12;i++)season();assert.equal(c().s,12);
 }
 for(const id of Object.keys(correspondents)){
  const k='visit:'+id;
  for(const sold of [0,1,2]){
   start();resolve(k);assert.equal(nextStep().key,k);
   if(sold===1)resolve(k,2);
   else{
    const r=resolve(k);assert(r.body.includes(lifeVoice(id,'accept')));
    if(sold===2)resolve(k,1);else {season();season()}
   }
   assert.equal(bondOf(id).breach,sold?'sold':'missed');
   const d=lifeDecision(k);
   assert(d.body.includes(sold?soldConfidence[id]:lifeVoice(id,'hurt')));
   assert(!d.body.includes(sold?lifeVoice(id,'hurt'):soldConfidence[id]));
   assert.equal(d.options[1].title.includes('出卖'),!!sold);
   resolve(k,0);assert(!bondOf(id).breach);
  }
  start();resolve(k);resolve(k);const x=resolve(k);
  assert.equal(bondOf(id).step,3);
  if(id==='luo')assert.match(x.body,/红线/);
 }
 for(const id of Object.keys(walks)){
  start();resolve('walk:'+id);assert.equal(nextStep().key,'walk:'+id);
  assert.equal(resolve('walk:'+id).body.split('\n')[0],walkOutcomes[id]);
 }
 for(const id of Object.keys(ventures)){
  start();const key='venture:'+id;
  resolve(key);assert.equal(nextStep().key,key);
  const a=lifeDecision(key).options.findIndex(o=>o.title.includes('跑腿'));
  resolve(key,a);assert.equal(nextStep().key,key);
  resolve(key);assert(built(id));assert.equal(nextStep().key,'early');
 }
 for(const j of officeKeys){
  start(0,officeKeys.indexOf(j));
  assert.equal(lifeDecision('study').title,lessons[j][0][0]);
  resolve('study',0);
  assert.equal(lifeDecision('study').title,lessons[j][1][0]);
  const who=offices[j].mentor;
  resolve('visit:'+who);resolve('visit:'+who,2);
  assert.equal(lifeDecision('study').face,null);
  const like=bondOf(who).like;
  resolve('study',1);assert.equal(bondOf(who).like,like);
  assert.equal(offices[j].cases.length,6);
  for(const entry of offices[j].cases){assert.equal(entry.length,8);assert(entry[6].includes('一钱'))}
 }
 console.log('PASS 36 seasonal conversations · 15 friends x 4 outcomes · 8 outings · 4 projects · 24 jobs');
}.toString()+')()', {assert,console});
