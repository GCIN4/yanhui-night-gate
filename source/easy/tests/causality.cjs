// Only concrete acts (including what the player earned beforehand) may decide
// a verdict. The opening wish may still change the wording of the epilogue.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const sources=Array.from(fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g),m=>m[1]);
assert(sources.indexOf('performance.js')>0);
const scripts=sources.slice(0,sources.indexOf('performance.js')).map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(scripts+'\nlet state;('+function(){
  const act=i=>{
    assert(availableActions()[i]);
    chooseAction(i);
    assert(state.eventModal.result.story);
    continueEvent();
  };
  function night(goal,path){
    newGame({name:'阿蘅',origin:'scribe',goal});
    path.forEach(act);
  }
  for(const goal of Object.keys(GOALS)){
    night(goal,[0,1,1,1,1]);
    assert(hasClue('unmarked-boat'));
    assert.equal(state.scene,'council');
    assert(actionHint(3).includes('掌钥房'),goal+' 签字去向提示');
    act(3);
    assert(state.flags.signed);
    assert.equal(state.scene,'seal');
    act(1);
    assert(npcAlive('yan'));
    night(goal,[0,1,1,1,1,1,0]);
    assert(npcAlive('qiu'));
    assert(['渡资','不挂旗的船'].includes(state.ending.title));
    for(const [evidence,leverage,can] of [[34,24,false],[34,25,true],[35,0,true]]){
      night(goal,[0,2,3,1,3,0]);
      assert(hasClue('keeper-stamp'));
      Object.assign(state,{evidence,leverage});
      assert.equal(canPetition(),can,goal+' '+[evidence,leverage]);
      act(2);
      assert.equal(npcAlive('luo'),can);
      assert.equal(state.ending.title,can?'百官同押':'空白的供纸');
    }
    for(const choice of [0,1,3]){
      night(goal,[0,1,2,0,1,1]);
      assert(!canWitness() && npcAlive('ji') && doctorInDanger());
      assert(!hasPassage());
      act(choice);
      assert.equal(npcAlive('ji'),choice!==0);
      assert.equal(npcAlive('qiu'),choice!==0);
      const final=JSON.stringify([state.fates,state.alive]);
      saveState();state=loadState();
      assert.equal(JSON.stringify([state.fates,state.alive]),final);
    }
  }
  function move(key,select=0){
    assert(setDecision(key),key);
    const opts=lifeOptions().options;
    const i=typeof select==='function'?opts.findIndex(select):select<0?opts.length+select:select;
    assert(opts[i]&&!opts[i].locked,key);
    assert(resolveLife(i));
    saveState();state=loadState();
    if(inLife())afterLifeResult();
  }
  function advance(choice=-1){
    if(state.life.used<4)move('skip');
    move('season',choice);
    if(state.life.hearing)move('hearing:'+state.life.hearing);
  }
  for(const recant of [true,false]){
    beginLife(baseState());move('first',1);move('job');
    move('visit:rong');move('petition:rong',o=>o.caseSide==='tell');
    advance(1);
    assert.equal(state.life.heldJobs.rong,0);
    assert.equal(state.life.futures.rong,undefined);
    if(recant)move('petition:rong',o=>o.caseSide==='recant');
    while(state.life.s<12)advance();
    move('cross',o=>o.finish==='hired');
    assert.equal(state.life.futures.rong,recant?0:undefined);
    assert.equal(state.fates.rong.includes(careerPaths.rong[0].role),recant);
  }
  // Selling a confidence before making a promise must not become a missed
  // appointment in the epilogue. Compare both routes for every principal.
  for(const id of mainCast){
    beginLife(baseState());move('first',1);move('job');
    move('visit:'+id);move('visit:'+id,1);
    assert.equal(bondLabel(bondOf(id)),'已托人办妥');
    const outcomes=[];
    for(const choice of [0,2]){
      beginLife(baseState());move('first',1);move('job');
      move('visit:'+id);move('visit:'+id,choice);
      while(state.life.s<12)advance();
      move('cross',o=>o.finish==='hired');
      assert.equal(bondOf(id).breach,choice===2?'sold':'missed');
      assert.equal(bondLabel(bondOf(id)),choice===2?'秘密已泄露':'失约');
      assert(state.fates[id]);
      outcomes.push(state.fates[id]);
    }
    assert.notEqual(...outcomes,id+' 出卖与失约的后果应有区别');
  }
  console.log('PASS 玩家行动改变夜审去处、生死、撤诉与调任，读档保持结果');
}.toString()+')()', {assert,console,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
