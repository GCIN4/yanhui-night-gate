const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1]);
const code=files.slice(0,files.indexOf('performance.js')).concat('life-view.js').map(name=>fs.readFileSync(name,'utf8')).join('\n');
vm.runInNewContext(code+'\nlet state;('+function(){
 const c=()=>state.life;
 const act=(key,i=0)=>{
  assert(setDecision(key));state=loadState(JSON.stringify(state));
  assert(resolveLife(i));const r=c().result;assert(!resolveLife(i));afterLifeResult();return r;
 };
 let days=0;
 for(const id of Object.keys(venues)){
  for(const firstVisit of [true,false]){
   beginLife(baseState());act('first',2);act('job',1);
   if(!firstVisit)act('walk:'+id);
   const x=JSON.parse(JSON.stringify(c())),key='site:'+id;
   const [,,,,title,,stat]=venues[id];
   assert.equal(lifeDecision(key).options[0].title,title);
   const result=act(key);
   assert.equal(result.title,title);assert.equal(c().used,x.used+1);assert.deepEqual(c().places,x.places);
   assert.equal(c()[stat],Math.max(0,x[stat]+(stat==='watch'?-2:stat==='money'?3:1)));
   assert.equal(c().venue,id);assert.equal(nextStep(),undefined);
   assert(!result.body.includes('undefined'));assert(!c().journal.at(-1).title.includes(walks[id][0]));days++;
   if(id==='market'){assert(setDecision(key));act('shop');assert.equal(c().stock.tea,1)}
  }
 }
 assert.equal(readableDelta('声望 +1　案证 +2　风声 -1　民心 +2'),'上司认可 +1　查案进度 +2　怀疑度 -1　街坊支持 +2');
 console.log('PASS',days,'local actions before and during an optional story, including shopping and old labels');
}.toString()+')()', {console,assert,escapeHTML:String});
