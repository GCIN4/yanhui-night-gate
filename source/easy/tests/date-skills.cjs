const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scripts=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1]);
const names=scripts.slice(0,scripts.indexOf('performance.js')).concat('life-view.js');
assert(names.includes('date-skills.js'));
const source=names.map(x=>fs.readFileSync(x,'utf8')).join('\n');
const random=Object.create(Math);random.random=()=>.997;
vm.runInNewContext(source+'\nlet state,atTitle=false;const escapeHTML=String;('+function(){
 const c=()=>state.life;
 let actions=0;
 const reload=()=>{saveState();state=loadState()};
 function take(key,pick=()=>true){
  assert(setDecision(key),'cannot open '+key+' '+c().s+'/'+c().used);
  const d=lifeOptions(),i=d.options.findIndex(a=>!a.locked&&pick(a));
  assert(i>=0,key+' '+d.options.map(o=>o.title).join('|'));
  reload();assert.equal(JSON.stringify(lifeOptions()),JSON.stringify(d));
  assert(resolveLife(i));actions++;
  const body=c().result.body;assert(!/undefined|NaN/.test(body));
  if(c().job)assert(!learnDateSkill(Object.keys(dateTrades[c().job])[0]),'no training in a result');
  reload();afterLifeResult();
  return body;
 }
 function fresh(k){beginLife(baseState(),true);take('register',a=>a.guest);assert.equal(dateSkillHTML(),'');take('job',a=>a.job===k)}
 function season(){if(c().used<4)take('skip');take('season',a=>a.decline)}
 const ids=Object.values(dateTrades).flatMap(k=>Object.keys(k));
 assert.deepEqual(ids.slice().sort(),Object.keys(courtships).sort());
 const combos=new Set();
 for(const id of ids){
  const k=dateTradeFor(id),[title,fx,line1,line2]=dateTrades[k][id];
  combos.add(JSON.stringify(Object.entries(fx).sort()));
  fresh(k);
  assert(!learnDateSkill('bad'));assert(!learnDateSkill('constructor'));assert(!learnDateSkill(id));
  assert(dateSkillHTML().includes('visit:'+id));
  take('visit:'+id,a=>a.step===1);
  const snapshot=JSON.stringify(state),html=dateSkillHTML();
  assert.equal(snapshot,JSON.stringify(state));assert(html.includes('apprentice:'+id));assert(!/undefined|NaN/.test(html));
  const {points,used,money}=c();
  assert(learnDateSkill(id));assert(!learnDateSkill(id));
  assert.equal(c().points,points-1);assert.equal(c().used,used);assert.equal(c().money,money);
  const before={...c(),skill:working().skill};reload();
  assert.equal(working().technique,id);assert.equal(working().lessonsBy[id].uses,0);
  const receipt=take('shift');assert(receipt.includes(line1)&&receipt.includes(title),receipt);
  assert.equal(working().lessonsBy[id].uses,1);assert.equal(working().level,0);
  assert.equal(working().skill,before.skill+1+(fx.skill||0));assert.equal(c().used,used+1);
  for(const stat of Object.keys(statNames))assert.equal(c()[stat],Math.max(0,before[stat]+Number(stat==='standing')+(fx[stat]||0)),id+' '+stat);
  assert(!take('shift').includes(title));assert.equal(working().lessonsBy[id].uses,1);
  assert.equal(working().level,1);assert.equal(c().points,points);
  season();const receipt2=take('work');
  assert(receipt2.includes(line2),id+' '+receipt2);
  assert.equal(working().lessonsBy[id].uses,2);
  assert.equal(c().watch,Math.max(0,1+(fx.watch||0)));
  fresh(k);take('love:'+id,a=>a.loveAct==='date0');assert(learnDateSkill(id));
  assert.equal(intimacy(id),1);
 }
 assert.equal(combos.size,ids.length);
 fresh('ink');take('visit:xu',a=>a.step===1);take('visit:shen',a=>a.step===1);
 assert(learnDateSkill('xu'));assert(learnDateSkill('shen'));assert.equal(c().points,0);
 assert(learnDateSkill('xu'));assert.equal(c().points,0);
 take('shift');assert(learnDateSkill('shen'));assert.equal(c().points,0);
 assert(!take('shift').includes(dateTrades.ink.shen[2]));
 season();take('visit:yan',a=>a.step===1);assert(!learnDateSkill('yan'));
 take('shift');take('job',a=>a.job==='seal');assert(learnDateSkill('yan'));
 take('shift');assert.equal(working().lessonsBy.yan.uses,0,'transfer cannot reset bonus');
 season();take('job',a=>a.job==='ink');assert.equal(working().technique,'shen');
 assert(take('shift').includes(dateTrades.ink.shen[3]));
 fresh('ink');take('visit:xu',a=>a.step===1);
 invest('craft');invest('craft');assert(!learnDateSkill('xu'));
 fresh('ink');take('visit:xu',a=>a.step===1);
 state.alive.xu=false;assert(!learnDateSkill('xu'));
 console.log('PASS '+ids.length+' distinct techniques, visits, date unlocks, promotions, seasonal cap, transfers, persistence, '+actions+' actions');
}.toString()+')()',{assert,console,Math:random,button:(cmd,body,icon,cls,attrs)=>attrs+body,
localStorage:{getItem(k){return this[k]},setItem(k,v){this[k]=v}}});
