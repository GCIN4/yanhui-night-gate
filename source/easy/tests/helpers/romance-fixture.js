// Drive relationship preparation through the same choices a player can make.
// No relationship flags, completed chapters or motives are fabricated here.
function createRomanceFixture(take){
 const current=()=>state.life;
 function continueLife(){
  if(current().s===12&&!current().extended)take('cross',a=>a.continueLife);
 }
 function season(){
  continueLife();
  if(current().used<4)take('skip');
  const result=take('season',a=>a.decline);
  if(current().hearing)take('hearing:'+current().hearing,a=>a.decline);
  return result;
 }
 function room(){continueLife();if(current().used>=4)season()}
 function promise(id){
  for(let guard=0;bondOf(id).step!==3&&guard<4;guard++){
   room();
   const step=bondOf(id).step;
   take('visit:'+id,a=>a.step===(step===0?1:step===1?2:3));
  }
  assert.equal(bondOf(id).step,3,id+' completed promise');
 }
 function motive(id){
  if(!romanceMotiveGate(id))return;
  if(['pei','he','shao'].includes(id)){
   room();take('favor:'+id,a=>a.romanceFavor?.method==='investigate');
   room();take('favor:'+id,a=>a.romanceFavor?.method==='work');
  }else promise(id);
  assert.equal(romanceMotiveGate(id),'',id+' witnessed motive');
 }
 function blocker(id){
  room();
  const choices=loveDecision(id).options;
  const event=choices.find(a=>!a.locked&&a.romanceStep&&(
   a.romanceStep==='repair'||(()=>{const spec=romanceStory(id)[a.romanceStep].options[a.romanceChoice];return spec.delta>0&&!spec.tension})()));
  if(event){take('love:'+id,a=>a.loveAct===event.loveAct);return true}
  const talk=choices.find(a=>!a.locked&&a.loveAct==='smalltalk:0');
  if(talk){take('love:'+id,a=>a.loveAct===talk.loveAct);return true}
  return false;
 }
 function raise(id,need){
  for(let guard=0;intimacy(id)<need&&guard<20;guard++){
   if(blocker(id))continue;
   if(isLover(id)&&romanceRead(id).journey.friction&&!romanceRead(id).journey.touch&&intimacy(id)>=4){season();continue}
   const choices=loveDecision(id).options;
   // A visit unlocks a unique keepsake. Repeated visits never earn intimacy.
   const act=!loveEntry(id).visits?'meet':!Object.hasOwn(romanceRead(id).earned,'keepsake')?'keep0':!loveEntry(id).confided?'confide':loveEntry(id).sharedMemory?'answer':null;
   if(act&&choices.some(a=>a.loveAct===act&&!a.locked)){take('love:'+id,a=>a.loveAct===act);continue}
   if(bondOf(id).step!==3){promise(id);continue}
   season();
  }
  assert(intimacy(id)>=need,id+' intimacy '+intimacy(id)+' / '+need);
 }
 function date(id,act){
  for(let guard=0;guard<25;guard++){
   room();
   const choices=loveDecision(id).options;
   if(choices.some(a=>a.loveAct===act&&!a.locked))return take('love:'+id,a=>a.loveAct===act);
   if(blocker(id))continue;
   if(loveEntry(id).stage==='met'&&['public','private','open','affair','replace'].includes(act)){
    motive(id);season();continue;
   }
   if(act==='plan'&&intimacy(id)<6){raise(id,6);continue}
   assert.fail(id+' cannot choose '+act+': '+choices.map(a=>a.loveAct+' '+(a.locked||'')).join('|'));
  }
  assert.fail(id+' preparation did not reach '+act);
 }
 return {season,room,date,raise,promise,motive,blocker};
}
