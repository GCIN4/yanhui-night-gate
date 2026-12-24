// Load the exact resolver shipped to the browser without starting the gallery or a DOM.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const file=require('node:path').join(__dirname,'..','performance.js');
const src=fs.readFileSync(file,'utf8'),end=src.search(/^\(\(\)\s*=>\s*\{/m);
assert(end>src.indexOf('function performanceSrc(')&&src.includes('function performanceSrc('),'missing resolver or gallery boundary');
const actors='lu shen he du pei yan bo wen qiu xu'.split(' ');
const roster=[...actors,'rong','luo','ji','mei','shao'];
const work={thread:true,part:'start',phase:'start'},done={...work,phase:'done'};
let checks=0;
function load(men,reply){
 const dataset={menScenes:men.join(' '),datePortraits:''};
 if(reply!==undefined)dataset.replyScenes=reply.join(' ');
 const state={started:true,life:{easy:true,open:null}};
 const ctx={document:{head:{dataset}},state,atTitle:false,
  mainCast:['rong','luo','ji','yan','qiu'],inLife:()=>true,loveOpen:()=>true,
  isLover:()=>false,courtHistory:()=>({}),dateDispute:()=>false,dateAtHome:()=>!!state.life.result?.together?.flirt,
  romanceRead:()=>({}),secretPairs:()=>[],romanceJourneyReady:()=>false,intimacy:()=>0};
 vm.runInNewContext(src.slice(0,end),ctx,{filename:file});
 return function check(id,scene,pose){
  state.life.result={together:{id,...scene}};
  const saved=JSON.stringify(state);
  for(const who of roster){
   const expected=who===id&&pose?'assets/men5/'+id+'/'+pose+'.webp':'assets/distinct/'+who+'.webp';
   assert.equal(ctx.performanceSrc(who,'neutral'),expected,id+' '+JSON.stringify(scene)+' while rendering '+who);
   checks++;
  }
  assert.equal(JSON.stringify(state),saved,'choosing artwork changed the save');
 };
}
const all=load(actors,actors),legacy=load(actors),empty=load(actors,[]),none=load([],[]);
const partial=actors.filter((_,i)=>i%2===1),mixed=load(actors,partial);
for(const id of actors){
 all(id,work,'work');
 all(id,done,'reply');
 for(const phase of ['reply','present','surpriseReply'])all(id,{phase},'reply');
 all(id,{...done,part:'risk',branch:1},'apart');
 legacy(id,{phase:'reply'},'close');
 all(id,{flirt:true,branch:1,slow:false},'close');
 all(id,{flirt:true,branch:2},'apart');
 all(id,{flirt:true,branch:1,slow:true},'apart');
 all(id,{flirt:true,branch:0,slow:true},'apart');
 all(id,{avoided:true},'apart');
 all(id,{...done,avoided:true},'apart');
 all(id,{flirt:true,branch:1,avoided:true},'apart');
 legacy(id,work,'work');
 legacy(id,{flirt:true,branch:1},'close');
 legacy(id,{flirt:true,branch:2},'apart');
 legacy(id,done,'work');
 empty(id,done,'work');
 mixed(id,done,partial.includes(id)?'reply':'work');
 none(id,work,null);
 none(id,done,null);
}
console.log('PASS pose rules: 10 actors, work / reply / close / apart, partial and absent manifests, '+checks+' roster lookups');
