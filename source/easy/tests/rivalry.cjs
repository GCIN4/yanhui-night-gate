const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scripts=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const js=scripts.slice(0,scripts.indexOf('performance.js')).concat('life-view.js').map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(js+'\nlet state,atTitle=false;('+function(){
 let cases=0, steps=0,sheetBody, rendered=[];
 const ids=Object.keys(courtships);
 assert.deepEqual(ids.slice().sort(),Object.keys(rivalryVoices).sort());
 assert.equal(ids.length,15);
 assert.match(rivalryVoices.wen.reply,/右耳/);
 assert.match(rivalryVoices.wen.note,/右边/);
 for(const id of ['du','pei','xu','yan','shen','lu','he'])assert.doesNotMatch(JSON.stringify(rivalryVoices[id]),/她|郡主|老夫/);
 const total=ids.length*(ids.length-1)/2;
 lifeSheet=(title,body)=>{sheetBody=body;assert(!/undefined|NaN/.test(body))};
 lbutton=(k,title,hint)=>{rendered.push(k);return [k,title,hint].join(' ')};
 function play(k,i){
   assert(setDecision(k),k);
   saveState(); state=loadState();
   assert(!/undefined|NaN/.test(JSON.stringify(lifeOptions())));
   assert(resolveLife(i));assert(!resolveLife(i));steps++;
   saveState();state=loadState();
   assert(!/undefined|NaN/.test(state.life.result.body));
   afterLifeResult();
 }
 for(const a of Object.keys(courtships))for(const b of Object.keys(courtships)){
  if(a>=b)continue;
  const k=a+'-'+b;
  for(const x of [0,1])for(const y of [0,1,2])for(const z of (y===2?[0]:[0,1]))for(const lovers of [true,false]){
   beginLife(baseState(),true);play('first',0);play('job',0);
   state.life.used=0;
   assert(!lifeReady('feud:'+k));
   state.life.bonds={[a]:{step:1,like:3},[b]:{step:1,like:3}};
   if(lovers)state.life.loves={[a]:{stage:'private',open:true},[b]:{stage:'private',open:true}};
   assert(!lifeReady('feud:'+b+'-'+a));assert(!lifeReady('feud:'+a+'-'+a));
   rivalrySheet(a);assert(sheetBody.includes('feud:'+k));
   const trace=state.life.trace;
   play('feud:'+k,x);
   assert(rivalryLink().includes('闹翻'));
   rivalrySheet();assert(sheetBody.includes('feud:'+k));
   const t=x?b:a;state.alive[t]=false;assert(!lifeReady('feud:'+k));state.alive[t]=true;
   play('feud:'+k,y);
   if(y!==2)play('feud:'+k,z);
   assert(!lifeReady('feud:'+k));
   const r=state.life.rivalries[k];
   const cut=y!==2&&!z;
   assert.equal(r.stage,cut?'cut':'peace');
   assert.equal(state.life.trace,trace+(cut?2:0));
   assert.equal([a,b].filter(isLover).length,lovers?(cut?1:2):0);
   if(!lovers)assert.equal(Object.keys(state.life.loves||{}).length,0,'Friendship rivalry must not create romantic intimacy');
   assert(rivalryAfter().includes(cut?'断交':'勾销'));cases++;
  }
 }
 // With every candidate available, no invitation page may contain more than four people.
 beginLife(baseState(),true);play('first',0);play('job',0);
 state.life.bonds=Object.fromEntries(ids.map(id=>[id,{step:1,like:4}]));
 function collect(view,accept){
   const hits=[];
   for(let n=0;n<Math.ceil(total/4);n++){
    rendered=[];lifeClick('rivals:'+view+'.'+n);
    const rows=rendered.filter(accept);
    assert(rows.length<=4);hits.push(...rows);
    if(!rendered.includes('rivals:'+view+'.'+(n+1)))break;
   }
   return hits;
 }
 const candidates=collect('list',k=>k.startsWith('rivals:')&&!k.includes('.'));
 assert.equal(candidates.length,ids.length);
 assert.equal(new Set(candidates).size,ids.length);
 const pairs=new Set();
 for(const candidate of candidates){
  const selected=candidate.split(':')[1];
  const keys=collect(selected,k=>k.startsWith('feud:'));
  assert.equal(keys.length,ids.length-1);
  assert.equal(new Set(keys).size,ids.length-1);
  for(const key of keys){
   assert(lifeReady(key));assert(key.slice(5).split('-').includes(selected));pairs.add(key);
  }
 }
 assert.equal(pairs.size,total);
 state.life.rivalries=Object.fromEntries([...pairs].map(key=>{
  const pair=key.slice(5),[x,y]=pair.split('-');return [pair,{stage:'fight',x,y}];
 }));
 const ongoing=collect('ongoing',k=>k.startsWith('feud:'));
 assert.equal(ongoing.length,total);assert.equal(new Set(ongoing).size,total);
 assert(rivalryAfter().includes('<details>'));
 for(const r of Object.values(state.life.rivalries))r.stage='peace';
 assert(![...pairs].some(k=>lifeReady(k)));
 lifeClick('rivals');assert(sheetBody.includes('翻看旧事'));
 lifeClick('rivals:past.'+Math.floor((total-1)/4));assert.equal((sheetBody.match(/已和解/g)||[]).length,total%4||4);
 assert.equal(cases,total*20);
 console.log({pairs:pairs.size,cases,steps});
}.toString()+')()', {console,assert,button:()=>'',localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
