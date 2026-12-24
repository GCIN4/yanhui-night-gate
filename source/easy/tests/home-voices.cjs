// Keep the writing test independent of the full relationship simulation in date-levels.cjs.
// Enumerate every combination of choices, including the old archive's incomplete chapters.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync('date-levels.js','utf8');
const context={assert,console,correspondents:{},histories:{}};
vm.runInNewContext(`
 function romanceRead(id){return histories[id]}
`+code+'\n('+function(){
 const ids=Object.keys(homeArcs);
 assert.equal(ids.length,15);
 assert.deepEqual(ids.slice().sort(),Object.keys(homeWishes).sort());
 const titles=new Set(),choices=new Set(),requests=new Set();
 const good=(s,tag)=>{
  assert.equal(typeof s,'string',tag);
  assert(s.trim().length>0&&!/undefined|NaN|\[object |茶婆婆|重账/.test(s),tag+' '+s);
  assert(s.length<=166,tag+' long '+s.length);
 };
 let paths=0;
 for(const id of ids){
  correspondents[id]=['某某某'];
  assert(!requests.has(homeArcs[id].request));requests.add(homeArcs[id].request);
  histories[id]={homeDates:[]};
  for(let k=0;k<5;k++){
   const h=histories[id].homeDates;
   const x={id,phase:'home',homeDate:k,arc:true};
   const title=homeChapterTitle(id,k);
   assert(!titles.has(title));titles.add(title);
   good(homeArcOpening(id,k),id+' '+k);
   const first=dateLevelChoices(x),second=dateLevelChoices({...x,pick:0});
   assert.equal(first.length,2);assert.equal(second.length,2);
   for(const label of [...first,...second]){
    good(label,id);
    assert(!choices.has(label),id+' duplicate '+label);
    choices.add(label);
   }
   assert.notEqual(homeDateTurn(x,0),homeDateTurn(x,1));
   for(let pick=0;pick<2;pick++){
    const t={...x,pick};
    good(homeDateTurn(t,pick),id);
    assert.notEqual(homeDateEnd(t,0),homeDateEnd(t,1));
    const next=[];
    for(let end=0;end<2;end++){
     good(homeDateEnd(t,end),id);paths++;
     if(k<4){
      h.push({arc:true,pick,end});
      next.push(homeArcOpening(id,k+1));good(next.at(-1),id);h.pop();
     }
    }
    if(k<4)assert.notEqual(next[0],next[1],id+' missing callback '+k);
   }
   h.push({arc:true,pick:0,end:0});
  }
  for(let k=0;k<5;k++){
   histories[id]={homeDates:Array.from({length:k},()=>({pick:1,end:0})),homePending:{index:k,pick:1}};
   assert(!homeArcActive(id,k));
   assert.equal(homeChapterTitle(id,k),legacyHomeTitles[k]);
   const old={id,phase:'home',homeDate:k,pick:1};
   assert.equal(dateLevelChoices(old).length,2);assert(homeDateEnd(old,0));
  }
 }
 assert.equal(choices.size,300);
 console.log('PASS',titles.size,'home chapters,',choices.size,'individual response labels,',paths,'branches, 75 previous-version resumes');
}.toString()+')()',context);
