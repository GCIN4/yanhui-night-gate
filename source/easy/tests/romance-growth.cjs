// Exercise the production decisions. Motive-specific requirements have their own suite.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const source=names.slice(0,names.indexOf('performance.js')).map(f=>fs.readFileSync(f,'utf8')).join('\n');
const random=Object.create(Math);random.random=()=>.99;
vm.runInNewContext(source+'\nlet state;('+function(){
 let actions=0;
 function take(key,pick=()=>true){
  assert(setDecision(key),key+' at '+state.life.s+'/'+state.life.used);
  const d=lifeOptions(),i=d.options.findIndex(o=>!o.locked&&pick(o));
  assert(i>=0,key+' '+d.options.map(o=>o.loveAct||o.title).join('|'));
  if(FIXTURES&&d.options[i].romanceStep&&d.options[i].romanceStep!=='repair')writeFixture(key.split(':')[1]+'-'+d.options[i].romanceStep,state);
  const before=JSON.stringify(d);saveState();state=loadState();assert.equal(JSON.stringify(lifeOptions()),before);
  assert(resolveLife(i));actions++;
  assert(!/undefined|NaN/.test(state.life.result?.body||''),key);
  const body=state.life.result?.body||'';
  saveState();state=loadState();if(inLife())afterLifeResult();return body;
 }
 function season(){
  if(state.life.used<4)take('skip');take('season',o=>o.decline);
  if(state.life.hearing)take('hearing:'+state.life.hearing,o=>o.decline);
 }
 function room(){if(state.life.used>=4)season()}
 function date(id,act){room();return take('love:'+id,o=>o.loveAct===act)}
 function fresh(){beginLife(baseState(),true);take('register',o=>o.guest);state.life.money=20}
 for(const id of Object.keys(courtships))for(const contact of [0,1]){
  fresh();date(id,'date0');assert.equal(intimacy(id),1);
  const d=loveDecision(id);assert(d.options.every(o=>!['public','private'].includes(o.loveAct)),id);
  assert(take('love:'+id,o=>o.romanceStep==='return'&&romanceStory(id).return.options[o.romanceChoice].delta>0&&!romanceStory(id).return.options[o.romanceChoice].tension).length>=100);
  assert.equal(intimacy(id),2);date(id,'smalltalk:0');assert.equal(intimacy(id),3);
  const wait=loveDecision(id),blocked=wait.options.filter(o=>['public','private'].includes(o.loveAct));
  assert.equal(blocked.length,2,id);
  assert(wait.confessionGate&&blocked.every(o=>o.locked===wait.confessionGate),id);
  assert(!wait.body.includes(courtships[id].yes)&&wait.body.includes(almostSpoken[id][1]),id);
  assert(!wait.body.includes(wait.confessionGate),id);
  assert.equal(new Set(Object.values(almostSpoken).map(x=>x[1])).size,15);
  const saved=JSON.stringify(wait);saveState();state=loadState();
  assert.equal(JSON.stringify(loveDecision(id)),saved,id+' hesitation changed after reload');
  season();
  // An established fulfilled promise isolates the personality requirement.
  if(typeof romanceMotiveGate==='function'&&romanceMotiveGate(id))state.life.bonds[id]={step:3,like:2};
  if(typeof romanceMotiveGate==='function'&&romanceMotiveGate(id))(state.life.romanceMotives??={})[id]={fulfilled:true};
  const ready=loveDecision(id);
  assert(!ready.confessionGate&&ready.body.includes(courtships[id].yes),id);
  date(id,'public');assert(isLover(id));assert.equal(intimacy(id),3);
  room();take('love:'+id,o=>o.romanceStep==='friction'&&romanceStory(id).friction.options[o.romanceChoice].delta>0&&!romanceStory(id).friction.options[o.romanceChoice].tension);
  assert.equal(intimacy(id),4);
  if(romanceJourneyReady(id,'touch')){room();take('love:'+id,o=>o.romanceStep==='touch'&&o.romanceChoice===contact);date(id,'confide')}
  else{date(id,'confide');room();take('love:'+id,o=>o.romanceStep==='touch'&&o.romanceChoice===contact)}
  assert.equal(intimacy(id),6);assert(romanceFamilyReady(id));
  assert.equal(romanceRead(id).contacts[0].type,contact?'hold':'kiss');
  for(let i=0;i<5;i++)date(id,'meet');
  assert.equal(intimacy(id),6,'ordinary visits must not farm intimacy');
  recordChange({[id]:20});assert.equal(intimacy(id),6,'friendship does not become romantic intimacy');
  date(id,'plan');assert(loveEndAllowed(id));
 }
 for(const id of Object.keys(courtships)){
  const bad=romanceStory(id).return.options.findIndex(o=>o.tension);if(bad<0)continue;
  fresh();date(id,'date0');take('love:'+id,o=>o.romanceStep==='return'&&o.romanceChoice===bad);
  assert(romanceRead(id).tension);assert.equal(intimacy(id),1);
  take('love:'+id,o=>o.romanceStep==='repair');assert(!romanceRead(id).tension);assert.equal(intimacy(id),2);
  date(id,'smalltalk:0');assert.equal(intimacy(id),3);
  assert(!loveDecision(id).options.some(o=>o.romanceStep==='repair'));
 }
 fresh();state.life.loves={luo:{stage:'public',plan:true}};state.life.bonds.luo={step:3,like:9};delete state.life.romanceVersion;
 saveState();state=loadState();assert(isLover('luo'));assert.equal(intimacy('luo'),9);assert(!romanceRead('luo').journey.return);
 const old=JSON.stringify(state.life.loves.luo);saveState();state=loadState();assert.equal(JSON.stringify(state.life.loves.luo),old);
 console.log('PASS',actions,'actions, 15 individual courtships, both contact routes, meaningful setbacks, no repeat farming and legacy relationships');
}.toString()+')()', {console,assert,Math:random,FIXTURES:!!process.env.FIXTURES,writeFixture(name,data){const dir='output/romance-fixtures';fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(dir+'/'+name+'.json',JSON.stringify(data))},localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
