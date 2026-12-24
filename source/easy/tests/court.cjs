const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const src=files.slice(0,files.indexOf('performance.js')).concat('tests/helpers/romance-fixture.js').map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(src+'\nlet state;('+function(){
 const c=()=>state.life,x=()=>c().result?.together;
 const reload=()=>{const v=JSON.stringify(x());saveState();state=loadState();assert.equal(JSON.stringify(x()),v)};
 const choose=(key,fn=()=>true)=>{
  assert(setDecision(key),key+' s='+c().s+' used='+c().used);
  const d=lifeOptions(),i=d.options.findIndex(a=>!a.locked&&fn(a));
  assert(i>=0,key+' '+d.options.map(a=>a.title));const a=d.options[i],was=c().used;
  assert(resolveLife(i));if(a.thread)assert.equal(c().used,was+Number(!a.free));
 };
 const close=()=>{if(x())assert(advanceDate(-1));afterLifeResult()};
 const take=(k,fn)=>{choose(k,fn);close()};
 const fixture=createRomanceFixture(take);
 const beat=i=>{reload();const u=c().used;assert(dateChoices(x())[i]);assert(advanceDate(i));assert.equal(c().used,u);assert(!/undefined|NaN/.test(x().text))};
 const fresh=()=>{beginLife(baseState(),true);take('register',a=>a.bid);assert.equal(c().intent,'court');assert.equal(c().used,0)};
 const scene=(id,part,...answers)=>{choose('court:'+id,a=>a.thread===part);for(const i of answers)beat(i)};
 const all=courtNames();assert.equal(all.length,15);
 let paths=0,calls=0,outings=0;
 for(const id of all){
  const letters=new Set();
  for(let j=0;j<8;j++){
   fresh();scene(id,'start',j>>2,(j>>1)%2);close();
   scene(id,'answer',j%2);close();letters.add(courtHistory(id).letter);
   assert(!loveEntry(id).stage&&!intimacy(id));assert.equal(c().used,1);
   const checkpoint=JSON.stringify(state);
   for(let k=0;k<4;k++){
    state=JSON.parse(checkpoint);scene(id,'risk',k>>1,k%2);assert(!stayForCall());close();
    assert(courtUsable(id));assert.equal(c().used,2);assert(lifeReady('court:rise'));fixture.season();
    assert.equal(courtUsable(id),k<2);assert.equal(threadOffer(id).part,'settle');
    scene(id,'settle',k%2);close();assert.equal(c().used,0);assert.equal(courtUsable(id),k!==3);
    assert(!threadOffer(id));assert(!loveEndAllowed(id));paths++;
   }
  }
  assert.equal(letters.size,8,id);
 }
 fresh();
 for(const [n,id] of ['shen','lu','he'].entries()){
  scene(id,'start',1,0);close();scene(id,'answer',0);close();scene(id,'risk',0,1);close();
  assert(setDecision('court:rise'));
  if(!n)assert(lifeOptions().options.every(o=>o.text.includes('容砚秋')));
  if(rankWrite){saveState();rankWrite(n,JSON.stringify(loadState()))}
  c().open=null;
  take('court:rise');assert.equal(courtRead().rank,n+1);assert(!lifeReady('court:rise'));
  take('court:order',a=>a.point);assert(!lifeReady('court:order'));assert.equal(c().used,3);
  fixture.season();
 }
 assert.equal(c().s,3);assert(!c().job&&!c().caseTrail);
 for(const id of Object.keys(courtCalls)){
  fresh();fixture.date(id,'date0');fixture.date(id,'private');fixture.raise(id,6);fixture.season();
  const couple=JSON.stringify(state);
  scene(id,'start',0,1);close();scene(id,'answer',0);close();
  const prep=JSON.stringify(state);if(fixtureWrite)fixtureWrite(id,prep);
  for(let i=0;i<8;i++){
   state=JSON.parse(prep);scene(id,'risk',i>>2,1);reload();
   assert(stayForCall());assert(!stayForCall());assert.equal(x().part,'call');
   beat((i>>1)%2);const line=x().text;close();assert.equal(threadOffer(id).part,'call');
   choose('love:'+id,a=>a.thread==='call');assert.equal(x().text,line);
   const answer=courtCalls[id][i>>2].branches[(i>>1)%2].replies[i%2];
   beat(i%2);assert.equal(courtHistory(id).call.memory,answer.memory);
   assert.equal(courtHistory(id).call.kind,answer.kind);assert.equal(c().used,2);assert(!advanceDate(0));close();
   assert(!threadOffer(id));fixture.season();assert.equal(threadOffer(id).part,'settle');
   scene(id,'settle',0);close();take('court:rise');
   const hasOrder=()=>courtDecision('order').options.some(a=>a.patron===id);
   assert.equal(hasOrder(),answer.kind==='favor');
   if(hasOrder()){
    const used=c().used;take('court:order',a=>a.patron===id);assert.equal(c().used,used);
    assert(!lifeReady('court:order'));fixture.season();assert(hasOrder());
    state.alive[id]=false;assert(!hasOrder());
   }
   calls++;
  }
  state=JSON.parse(couple);
  for(let j=0;j<4;j++){
   fixture.room();const n=outingStyle(id);if(!n){take('love:'+id,a=>a.loveAct==='meet');continue}
   const start=JSON.stringify(state);
   for(const i of [0,1]){
    state=JSON.parse(start);const a=personalOutings[id][n-1];choose('love:'+id,a=>a.loveAct==='meet');
    assert(x().text.includes(a[1]),id+' '+x().text);assert.equal(dateChoices(x())[i],a[2+i*2]);
    beat(i);assert.equal(x().text,a[3+i*2]);assert.equal(loveEntry(id).dateLetter,a[6]);close();outings++;
   }
  }
 }
 assert.equal(calls,80);assert.equal(outings,60);
 console.log('PASS',paths,'personal bargains, 3 consecutive promotions,',calls,'private calls,',outings,'outing replies');
}.toString()+')()', {console,assert,rankWrite:process.env.FIXTURES?((n,save)=>{fs.mkdirSync('output/rank-fixtures',{recursive:true});fs.writeFileSync('output/rank-fixtures/'+n+'.json',save)}):null,fixtureWrite:process.env.FIXTURES?((id,save)=>{fs.mkdirSync('output/court-fixtures',{recursive:true});fs.writeFileSync('output/court-fixtures/'+id+'.json',save)}):null,Math:Object.assign(Object.create(Math),{random:()=>.99}),localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
