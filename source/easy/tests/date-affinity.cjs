const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const names=files.slice(0,files.indexOf('performance.js'));
if(!names.includes('date-affinity.js'))names.push('date-affinity.js');
const source=names.map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(source+'\nlet state;('+function(){
 const ids=Object.keys(dateStories),letters=new Set();
 assert.equal(ids.length,15);
 assert.deepEqual(Object.keys(dateLetterVoices).sort(),[...ids].sort());
 const fresh=()=>{beginLife(baseState(),true);const c=state.life;c.loves={};
  for(const id of ids)c.loves[id]={stage:'met',romance:{closeness:2,journey:{},earned:{},contacts:[]}};
  c.journal.push({title:'约会'});
 };
 const reload=()=>{saveState();state=loadState()};
 const next=()=>state.life.journal.push({title:'再会'});
 const active=id=>state.life.loves[id].dateAffinity;
 const unaffected=()=>{const life=JSON.parse(JSON.stringify(state.life));for(const r of Object.values(life.loves))delete r.dateAffinity;return JSON.stringify(life)};
 fresh();
 const before=JSON.stringify(state);
 for(const id of ids){
  assert.equal(dateAffinityNote(id),'');
  for(const args of [['first',4],['first',-1],['first',null],['secret',1],['reply',3],['reply',.5],['bad',0],['__proto__',0]])assert.equal(dateAffinity(id,...args),'');
 }
 assert.equal(dateAffinity('bad','reply',0),'');assert.equal(dateAffinityNote('toString'),'');
 assert.equal(JSON.stringify(state),before);
 for(const id of ids)for(let first=0;first<4;first++)for(let reply=0;reply<3;reply++){
  fresh();const v=dateLetterVoices[id],snapshot=unaffected();
  assert.match(dateAffinity(id,'first',first),first===v.first?/\+2/:/\+1/);
  assert.equal(dateAffinity(id,'first',(first+1)%4),'');
  assert.match(dateAffinity(id,'secret',0),/\+1/);
  assert.equal(dateAffinity(id,'secret',0),'');
  assert.equal(dateAffinityNote(id),'');
  assert.equal(unaffected(),snapshot);
  reload();next();
  const replyText=dateAffinity(id,'reply',reply);
  assert.equal(replyText.includes(v.echo),v.reply===reply);
  const score=active(id).points;
  assert.equal(score,Math.min(4,3+Number(first===v.first)+Number(reply===v.reply)));
  assert.equal(dateAffinity(id,'reply',(reply+1)%3),'');
  assert.equal(dateAffinity(id,'reply',reply),'');
  next();
  assert.equal(dateAffinity(id,'reply',reply),'');
  assert.equal(score,active(id).points);
  if(score===3){
   assert.equal(dateAffinityNote(id),'');
   next();assert.match(dateAffinity(id,'reply',(reply+1)%3),/收到/);
  }
  const note=dateAffinityNote(id);
  assert.equal(note,v.memory[first]+v.answer);
  assert(!/undefined|NaN/.test(note));
  letters.add(note);
  assert.equal(dateAffinityNote(ids[(ids.indexOf(id)+1)%ids.length]),'');
  reload();
  const after=JSON.stringify(state);
  assert.equal(dateAffinityNote(id),note);
  assert.equal(dateAffinity(id,'reply',(reply+2)%3),'');
  assert.equal(JSON.stringify(state),after);
  assert.equal(intimacy(id),2);
 }
 assert.equal(letters.size,60);
 for(const id of ids){
  const v=dateLetterVoices[id];
  fresh();dateAffinity(id,'first',v.first);dateAffinity(id,'secret',0);
  dateAffinity(id,'reply',v.reply);
  assert.equal(dateAffinityNote(id),'');reload();next();
  assert.match(dateAffinity(id,'reply',v.reply),/收到/);
  assert.equal(dateAffinityNote(id),v.memory[v.first]+v.answer);
  fresh();
  for(let j=0;j<3;j++){dateAffinity(id,'reply',j);next()}
  assert.equal(dateAffinityNote(id),v.answer);
 }
 console.log('PASS date affinity: 180 paths, 60 first-date callbacks, 15 legacy saves, replay, cooldown, isolation, no closeness changes');
}.toString()+')()',{assert,console,localStorage:{getItem(k){return this[k]},setItem(k,v){this[k]=v}}});
