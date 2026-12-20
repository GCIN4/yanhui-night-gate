// Deterministic mixed strategies, including mid-choice restores. A blocked
// voluntary panel may be closed without advancing the calendar.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const all=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const js=all.slice(0,all.indexOf('performance.js')).map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(js+'\nlet state;('+function(){
 let seed=1709,decisions=0,skipped=0,loose=new Set(),ends=new Set(),roles=new Set(),visits=new Set();
 const rand=limit=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(limit*(seed/4294967296))};
 const pick=l=>l[rand(l.length)];
 const keys=(prefix,obj)=>Object.keys(obj).map(id=>prefix+':'+id);
 const acts=[...keys('visit',correspondents),...keys('walk',venues),...keys('thread',fieldThreads),...keys('venture',ventures),...keys('letter',tieStories),...keys('petition',petitions),...keys('passage',tieStories),'rest','study','job','work','shop','skip','errand','calling'];
 for(let game=0;game<450;game++){
  beginLife({...baseState(),origin:pick(Object.keys(ORIGINS)),goal:pick(Object.keys(GOALS))});
  let tick=0;
  while(inLife()){
   assert(++tick<120,'stalled '+game);
   const c=state.life;
   if(!c.open&&c.points)invest(pick(Object.keys(talents)));
   const bias=game%6,hint=['work','visit:','venture:','walk:','petition:','job'][bias];
   const options=acts.filter(k=>lifeReady(k));
   const urgency=options.filter(k=>k.startsWith('letter:')||k.startsWith('thread:')||['errand','calling'].includes(k));
   const prefs=options.filter(k=>k.startsWith(hint));
   let key=c.open||(urgency.length&&rand(4)>0?pick(urgency):prefs.length&&rand(4)>1?pick(prefs):pick(options));
   if(c.s>=4&&!c.open&&!rand(100)&&lifeReady('early'))key='early';
   assert(key&&setDecision(key),JSON.stringify([c.s,c.used,c.open,key]));
   const d=lifeOptions();
   assert(!/undefined|NaN/.test(JSON.stringify(d)),JSON.stringify(d));
   const allow=d.options.map((o,i)=>o.locked?-1:i).filter(n=>n>=0);
   if(!allow.length){
    assert(key==='shop'||key.startsWith('petition:'),key);skipped++;c.open=null;continue;
   }
   if(!rand(6)){saveState();state=loadState();assert.equal(JSON.stringify(lifeOptions()),JSON.stringify(d))}
   const choice=key==='cross'&&game%2===0?0:pick(allow);
   if(key.startsWith('thread:'))loose.add(key);
   if(key.startsWith('visit:'))visits.add(key);
   if(key==='calling')roles.add(d.options[choice].title);
   assert(resolveLife(choice));decisions++;
   const l=state.life;
   assert(l.s<=12&&l.used<=4&&l.used>=0&&l.money>=0&&l.standing>=0&&l.watch>=0);
   assert(!Object.values(l.jobs).some(j=>j.tool<0||j.level>3));
   if(inLife()){assert(l.result);assert(!/undefined|NaN/.test(l.result.body));afterLifeResult()}
  }
  if(state.life.night){
   for(let i=0;i<7;i++){
    if(i<6){
     const places=sceneExplorationEntries();
     for(let k=0;k<2;k++)if(rand(3)>0)exploreCurrent(pick(places).id);
    }
    chooseAction(rand(availableActions().length));assert(state.eventModal.result.story);continueEvent();
   }
  }
  assert(!Object.hasOwn(state,'limit'));assert(!/誓言|你破了入宫|你守住了入宫/.test(JSON.stringify(state.ending)));
  assert.equal(state.scene,'ending');assert(!/undefined|NaN/.test(JSON.stringify(state.ending)));
  const c=state.life;
  assert(Object.values(c.errands||{}).every(x=>x.closed));
  assert(!Object.values(c.bonds).some(b=>b.step===2));assert(!Object.values(c.letters).some(l=>l.choice===null));
  assert(!c.crossing||c.crossing.end);
  if(c.flags.partner&&c.path!=='friend:'+c.flags.partner)assert(c.promiseEnd);
  ends.add(state.ending.title);
 }
 console.log({games:450,decisions,skipped,distinctTitles:ends.size,loose:loose.size,visits:visits.size,specialties:roles.size});
}.toString()+')()', {console,assert,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
