// Use the campaign's own transitions and save format. Only the encounter draw is seeded.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const list=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const files=list.slice(0,list.indexOf('performance.js'));
assert(files.includes('family.js'));files.push('life-view.js','tests/helpers/romance-fixture.js');
const source=files.map(file=>fs.readFileSync(file,'utf8')).join('\n');
vm.runInNewContext(source+'\nlet state;('+function(){
 let count=0;
 const now=()=>state.life;
 function take(key,select=()=>true){
  assert(setDecision(key),key+' '+now().s);
  const before=JSON.stringify(lifeOptions());
  saveState();state=loadState();
  assert.equal(JSON.stringify(lifeOptions()),before);
  const i=lifeOptions().options.findIndex(a=>!a.locked&&select(a));
  assert(i>=0,key+' '+lifeOptions().options.map(a=>a.title));
  assert(resolveLife(i));count++;
  saveState();state=loadState();
  if(inLife()){assert(!/undefined|NaN/.test(now().result.body));const before=nextStep()?.key;afterLifeResult();assert.equal(nextStep()?.key,before)}
 }
 const {date,season,room,raise,blocker}=createRomanceFixture(take);
 function close(id){
  raise(id,6);
  for(let guard=0;!romanceRead(id).contacts.length&&guard<5;guard++)if(!blocker(id))season();
  assert(romanceFamilyReady(id),id+' shared contact before a family plan');
 }
 const family=act=>{room();return take('family:home',a=>a.familyAct===act||act.startsWith('gift:')&&a.familyAct?.startsWith(act+':'))};
 function start(id){
  beginLife(baseState(),true);take('register',a=>a.guest);
  assert(!lifeReady('family:home'));
  date(id,'date0');assert(!lifeReady('family:home'));date(id,'private');
 }
 Math.random=()=>0;
 const dads=['qiu','yan','bo','xu','wen','du','pei','shen','lu','he'];
 const cast=Object.keys(courtships);
 assert.equal(cast.length,15);
 assert.deepEqual(Object.keys(familyPlans).sort(),dads.slice().sort());
 for(const id of dads)assert(!/她|郡主|老夫/.test(JSON.stringify([privateMoments[id],familyPlans[id]])),id);
 assert.deepEqual(Object.keys(privateMoments).sort(),cast.slice().sort());
 for(const id of cast){
  start(id);
  assert(!lifeReady('family:home'));
  if(dads.includes(id))assert(familyButton().includes(familyHint(id)));
  season();assert.equal(now().moment,id);assert.equal(familyPrompt().key,'family:chance');
  take('family:chance');assert.equal(now().used,0);assert(!lifeReady('family:chance'));
  season();assert(!now().moment);assert(!now().family);
  close(id);room();assert.equal(lifeReady('family:home'),dads.includes(id));
  assert(familyAdopters().includes(id));
 }
 for(const id of dads){
  start(id);close(id);family('later');assert(!now().family);
  family('start:'+id);assert(!lifeReady('family:home'));
  season();family('tell:'+id);date(id,'plan');
  assert(!lifeReady('family:home'));assert.equal(now().used,1);
  season();family('name:阿响');season();assert(now().family.born);
  family('gift:bell');season();take('early',a=>a.finish==='love:'+id);
  assert(state.ending.continuable);assert.match(familyEnding(),/阿响会走路/);assert(familyEnding().includes(correspondents[id][0]),id);
 }
 for(const id of cast.filter(id=>!dads.includes(id))){
  start(id);date('qiu','date0');date('qiu','open');season();
  close('qiu');family('start:qiu');season();family('tell:'+id);date(id,'meet');date(id,'plan');
  season();season();take('early',a=>a.finish==='love:'+id);
  assert(familyEnding().includes(correspondents[id][0]),id);
 }
 start('luo');date('mei','date0');date('mei','open');season();
 date('wen','date0');date('wen','affair');close('wen');family('start:wen');season();
 assert.equal(secretPairs().length,2);
 family('reveal:mei');
 assert.deepEqual(secretPairs().filter(q=>q.hurt).map(q=>q.first),['mei']);
 assert(familyLovers().includes('luo')&&!familyLovers().includes('mei'));
 start('luo');date('qiu','date0');date('qiu','affair');season();close('qiu');family('start:qiu');season();
 family('reveal:luo');assert.equal(now().quarrel.hurt,'luo');
 date('luo','open');date('qiu','part');assert(!isLover('qiu'));season();
 family('name:豆儿');season();family('gift:print');assert.match(familyEnding(),/豆儿学会走路/);
 start('yan');date('qiu','date0');date('qiu','open');season();
 close('yan');assert.deepEqual(familyFathers(),['yan']);assert(lifeDecision('family:home').body.includes(familyHint('qiu')));while(blocker('qiu')){}season();family('start:yan');date('yan','part');date('qiu','part');season();family('alone');season();season();
 assert(now().family.born);assert(!familyEnding().includes('严无咎'));
 start('qiu');close('qiu');date('qiu','plan');
 for(let i=0;i<4;i++)season();family('start:qiu');take('early',a=>a.finish==='love:qiu');assert(state.ending.continuable);assert.match(familyEnding(),/后来孩子平安降生/);
 assert.equal(typeof laterSeason,'function');{
  start('qiu');close('qiu');while(now().s<11)season();
  family('start:qiu');season();take('cross',a=>a.continueLife);
  family('tell:qiu');season();family('name:小满');season();family('gift:print');
  assert.equal(now().s,14);assert(now().family.born);assert.match(familyEnding(),/小满学会走路/);
 }
 console.log('PASS',count,'family & courtship decisions, fourth year tested:',typeof laterSeason==='function');
}.toString()+')()', {assert,console,button:(action,label,icon,kind,attrs)=>'<button '+(attrs||'')+'>'+label+'</button>',localStorage:{getItem(k){return this[k]},setItem(k,v){this[k]=v}}});
