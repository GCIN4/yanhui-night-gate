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
 const scene=(id,part,...answers)=>{choose('court:'+id,a=>a.thread===part);for(const i of answers)beat(i);close()};
 let paths=0,requests=0;
 for(const id of courtNames()){
  fresh();fixture.date(id,'date0');fixture.date(id,'public');fixture.raise(id,6);fixture.season();
  const baseline=JSON.stringify(state);
  for(const k of [0,1])for(const answer of [0,1]){
   state=JSON.parse(baseline);
   Math.random=()=>k?.56:.15;
   const meet=()=>choose('love:'+id,a=>a.loveAct==='meet');
   meet();reload();assert.equal(x().interruption,k,id);
   beat(0);while(x().phase==='game')beat(1);
   assert.equal(x().phase,'after');beat(1);
   const event=dateSurprises[id][k],pick=event.options[answer];
   assert.equal(x().text,event.open);beat(answer);reload();
   assert.equal(x().text,pick.reply);assert(c().journal.at(-1).text.includes(pick.reply));
   const r=loveEntry(id),other={id};prepareInterruption(other,r);assert.equal(other.interruption,undefined);
   close();fixture.season();fixture.room();meet();reload();
   assert(x().text.includes(pick.echo),id);assert.equal(x().interruption,1-k);
   assert(!recallIncident({id},loveEntry(id)));close();paths++;
  }
  for(const answer of [0,1]){
   state=JSON.parse(baseline);Math.random=()=>.99;
   scene(id,'start',0,1);scene(id,'answer',1);scene(id,'risk',answer,0);
   fixture.season();scene(id,'settle',0);
   const meet=()=>choose('love:'+id,a=>a.loveAct==='meet');
   meet();beat(0);while(x().phase==='game')beat(1);
   if(fixtureWrite&&!answer)fixtureWrite(id,JSON.stringify(state));
   const i=dateChoices(x()).findIndex(label=>label.startsWith('私下再谈'));assert(i>=0,id);
   beat(i);assert.equal(x().phase,'confidence');beat(answer);reload();
   const q=privateRequests[id];assert.equal(x().text,q[3+answer*2]);close();
   meet();assert(x().text.includes(q[6+answer]));assert(!privateRequest(x()));close();requests++;
  }
  state=JSON.parse(baseline);Math.random=()=>.99;
  const r=loveEntry(id);r.missedIncident=0;r.outingDeck=shuffledVisit(4);r.talkQueue=[];const empty={id},hit={id};
  prepareInterruption(empty,r);assert.equal(empty.interruption,undefined);
  prepareInterruption(hit,r);assert(interruption(hit));
  for(let n=0;n<3;n++){
   const outings=new Set(),talks=new Set();
   for(let j=0;j<4;j++){const round=outingStyle(id);outings.add(round);rememberOuting({round},r)}
   for(let j=0;j<3;j++)talks.add(chooseWhisper(r));
   assert.equal(outings.size,4);assert.equal(talks.size,3);
  }
 }
 assert.equal(requests,30);assert.equal(paths,60);console.log('PASS 30 post-settlement replies and',paths,'incident choices, reloads, diary, next meeting, seasonal limit and shuffled topics');
}.toString()+')()', {console,assert,fixtureWrite:process.env.FIXTURES?((id,save)=>{fs.mkdirSync('output/chance-fixtures',{recursive:true});fs.writeFileSync('output/chance-fixtures/'+id+'.json',save)}):null,Math:Object.assign(Object.create(Math),{random:()=>.99}),localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
