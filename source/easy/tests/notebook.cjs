const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1]);
const code=files.slice(0,files.indexOf('performance.js')).concat(['guide.js','notebook.js']).map(name=>fs.readFileSync(name,'utf8')).join('\n');
vm.runInNewContext(code+'\nlet state,atTitle=false,page;const escapeHTML=String,button=()=>"",lbutton=()=>"",sheet=(title,body)=>page=body;('+function(){
 const c=()=>state.life;
 let rounds=0,asks=0;
 const act=(key,index=0,read=false)=>{
  assert(setDecision(key));
  const q=caseQuestion();
  if(read){
   assert(q,key);
   const before=JSON.stringify(state);
   assert(!rememberQuestion('wrong-scene'));
   assert(rememberQuestion(q.id));assert(!rememberQuestion(q.id));asks++;
   const copy=JSON.parse(JSON.stringify(state)),old=JSON.parse(before);
   delete copy.life.interviews;delete old.life.interviews;
   assert.deepEqual(copy,old);saveState();state=loadState();
   assert(c().interviews[q.id].lines.length>1);
   assert(writeBookmark(2));assert.deepEqual(readBookmark(2).life.interviews,c().interviews);
  }
  const snap=JSON.stringify(state);statGuide();assert.equal(snap,JSON.stringify(state));
  assert(!/NaN|undefined/.test(page+caseNotes()));
  const opts=lifeOptions().options;
  assert(resolveLife(typeof index==='number'?index:opts.findIndex(index)),key);
  if(c().result)afterLifeResult();
 };
 for(const first of [0,1,2])for(const path of ['follow','omit','sell','drop','abstain','quit']){
  rounds++;
  beginLife(baseState());act('first',first);
  assert(!('interviews' in c()));state=loadState(JSON.stringify(state));
  act('job',first,true);
  assert.equal(c().used,0);assert(!caseNotes().includes('梨木印'));
  act('venture:record');act('venture:record',a=>a.title.includes('跑腿'));act('venture:record',first%2,true);
  assert(built('record'));assert(caseNotes().includes('义庄'));
  act('visit:rong',0,path!=='omit');
  if(path!=='omit')assert.match(c().interviews.fareKey.lines[0],first%2?/歪山字/:/告示/);
  for(let n=0;n<12;n++){
   if(c().used<4)act('skip');
   const offers=lifeDecision('season').options;
   const access=!['omit','sell'].includes(path);
   if(n===4)assert.equal(offers.some(x=>x.fx.receiptClass),access);
   if(n===9)assert.equal(offers.some(x=>x.fx.receiptWrit),access&&path!=='drop');
   const index=n===4&&access&&path!=='drop'?a=>a.fx.receiptClass:n===9&&path==='follow'?a=>a.fx.receiptWrit:0;
   act('season',index,true);
   if(n===3)act('hearing:print',path==='sell'?2:path==='quit'?3:0,path!=='omit');
   if(n===7)act('hearing:stamp',0,true);
  }
  assert.equal(c().interviews.reason.lines.join('').includes('我给她磨的墨'),path!=='omit');
  assert.equal(!!c().flags.receiptWrit,path==='follow');
  assert.equal(!!c().flags.riverWitness,path==='follow');
  assert(caseNotes().includes('重读追问'));assert(c().interviews.reason.lines.join('').includes('收尸'));
  act('cross');
  for(let i=0;i<3;i++){chooseAction(0);continueEvent()}
  exploreCurrent('wood');
  assert.equal(hasClue('shore-voice'),path==='follow');
 }
 console.log({rounds,asks,passed:true});
}.toString()+')()', {console,assert,localStorage:{getItem(k){return this[k]},setItem(k,v){this[k]=v}}});
