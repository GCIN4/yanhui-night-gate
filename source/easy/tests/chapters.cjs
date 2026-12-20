// Exercise chapter choices through the production decision and save rules.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const src=names.slice(0,names.indexOf('performance.js')).concat('life-view.js','tests/helpers/romance-fixture.js').map(f=>fs.readFileSync(f,'utf8')).join('\n');
const rng=Object.create(Math);rng.random=()=>0;
vm.runInNewContext(src+'\nlet state,atTitle=false;('+function(){
 let n=0;
 const c=()=>state.life;
 function take(k,p=()=>true){
  assert(setDecision(k),k+JSON.stringify([c().s,c().used,c().job,c().hearing]));
  const opts=lifeOptions().options,i=typeof p==='number'?p:opts.findIndex(a=>!a.locked&&p(a));
  assert(opts[i]&&!opts[i].locked,k+' '+opts.map(o=>o.title+' '+o.locked));
  const a=JSON.parse(JSON.stringify(opts[i]));
  assert(resolveLife(i));n++;
  const text=c().result?.body||'';
  assert(!/undefined|NaN/.test(text),text);
  saveState();state=loadState();if(inLife())afterLifeResult();
  return {a,text};
 }
 function guest(){beginLife(baseState(),true);take('register',a=>a.guest)}
 const {season,room,date,raise}=createRomanceFixture(take);
 function ready(id){
  for(let j=0;j<30&&!lifeReady('arc:'+id);j++){
   room();
   if(arcGate(id).ok)break;
   if(intimacy(id)<[2,4,6][arcIndex(id)])raise(id,[2,4,6][arcIndex(id)]);else season();
  }
  assert(lifeReady('arc:'+id),id+' '+arcGate(id).reason);
 }
 assert.equal(Object.keys(characterDossiers).length,15);
 for(const id of Object.keys(characterDossiers)){
  const d=characterDossiers[id];
  assert.equal(d.history.length,6);assert.equal(d.chapters.length,3);
  assert(d.history.join('').length>=850,id);
  for(let mask=0;mask<8;mask++){
   guest();assert(!arcReady(id));date(id,'date0');assert(!arcReady(id));date(id,'private');
   for(let j=0;j<3;j++){
    ready(id);const bit=(mask>>j)&1,o=d.chapters[j].options[bit];
    if(c().money+(o.effects?.money||0)<0){room();take('site:wharf');ready(id)}
    if(mask===0){setDecision('arc:'+id);fixture(id+'-'+j,JSON.stringify(state))}
    const before=c().money;
    const out=take('arc:'+id,bit);
    assert(out.text.includes(o.text),id);
    assert.equal(c().money,before+(o.effects?.money||0));
    assert.equal(arcIndex(id),j+1);assert.equal(arcRecord(id).read,(j+1)*2);
    if(o.career)assert.equal(c().futures[o.career.id||id],o.career.route);
    if(o.role)assert.equal(currentCareer(id).role,o.role.role);
    if(j<2)assert(lifeDecision('arc:'+id).body.includes(o.text.match(/[^。！？]+[。！？]?/g).slice(0,2).join('')));
   }
   assert(!arcReady(id));assert(arcEnding(id).includes(d.chapters[2].options[(mask>>2)&1].text));
  }
  guest();date(id,'date0');date(id,'private');date(id,'plan');
  assert(incomingReady(id),id+' should make an early visit');
  let old=loveEntry(id).stage,used=c().used;
  take('intimate:'+id,a=>a.intimateChoice==='later');
  assert.equal(c().used,used);assert.equal(loveEntry(id).stage,old);assert(!incomingHint());
  take('intimate:'+id,a=>a.intimateChoice===0);
  assert.equal(c().visitsSeen[id][0],'early');assert(!c().family);
  raise(id,5);season();
  assert.equal(c().incoming.id,id);assert.equal(c().incoming.kind,'deep');
  take('intimate:'+id,a=>a.intimateChoice===1);
  assert(c().visitsSeen[id].includes('deep'));assert(!c().family);
 }
 guest();date('rong','date0');date('rong','private');take('companion',a=>a.companion==='rong');
 room();take('venture:record');room();take('venture:record',a=>a.ally==='rong');room();take('venture:record');
 assert(reckonReady('rong'));room();take('reckoning:rong',a=>a.reckon==='signed');
 assert.equal(c().flags.rongStatement,1);assert(!reckonReady('rong'));
 for(const id of ['he','shao','pei']){
  for(const answer of ['pay','goods','job','guard','expose']){
   guest();date(id,'date0');date(id,'private');date(id,'plan');date(id,'meet');
   room();take('visit:'+id);room();take('visit:'+id,a=>a.step===2);room();take('visit:'+id,a=>a.step===3);
   date(id,'part');assert(troubleReady(id),id);
   const initial=troubleOf(id).ticks;room();take('site:wharf');assert(troubleOf(id).ticks>=initial+1);
   room();take('site:wharf');assert(troubleOf(id).phase==='pressure'||troubleOf(id).phase==='attack');
   if(answer==='goods'){while(c().money<5){room();take('site:wharf')}room();take('shop',a=>a.buy==='letter');assert(c().stock.letter)}
   if(answer==='pay'||answer==='guard')while(c().money<6){room();take('site:wharf')}
   if(answer==='expose')c().flags.printProof=1; // The branch tests a retained impression independently of its hearing.
   const before=loveEntry(id).stage;
   take('trouble:'+id,a=>a.troubleAct===answer);
   if(answer==='job'){room();take('trouble:'+id,a=>a.troubleAct==='work0')}
   assert(!troubleReady(id));assert.equal(loveEntry(id).stage,before);
  }
 }
 guest();date('pei','date0');date('pei','private');date('pei','plan');date('pei','part');
 assert(!troubleOf('pei'),'a date and a refusal alone cannot create a material debt');
 guest();date('pei','date0');date('pei','private');date('pei','plan');date('pei','meet');
 room();take('visit:pei');room();take('visit:pei',a=>a.step===2);room();take('visit:pei',a=>a.step===3);
 date('pei','part');
 assert(troubleOf('pei').closeness>=6&&troubleOf('pei').danger===2);
 let guard=0;while(troubleOf('pei').phase!=='attack'&&guard++<6){room();take('site:wharf')}
 assert(troubleOf('pei').attempted);

 guest();date('qiu','date0');date('qiu','private');date('qiu','plan');
 date('he','date0');date('he','open');date('he','plan');
 room();take('visit:he');room();take('visit:he',a=>a.step===2);room();take('visit:he',a=>a.step===3);
 date('he','part');assert.equal(troubleOf('he').target,'qiu');
 let rumorTurns=0;while(!rumorSource('qiu')&&rumorTurns++<4){room();take('site:wharf')}
 assert(rumorSource('qiu'));room();take('rumor:qiu',a=>a.rumorAnswer==='reserve');assert(!rumorSource('qiu'));
 console.log('PASS',n,'decisions; 45 chapters x both outcomes, 30 invitations, 15 retaliation settlements, linked careers and delayed testimony');
}.toString()+')()', {console,assert,Math:rng,fixture:(name,s)=>{if(process.env.FIXTURES){fs.mkdirSync('output/scene-fixtures',{recursive:true});fs.writeFileSync('output/scene-fixtures/'+name+'.json',s)}},localStorage:{getItem(k){return this[k]},setItem(k,v){this[k]=v}}});
