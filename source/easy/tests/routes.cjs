const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const lib = ['story.js','game.js'].map(p=>fs.readFileSync(p,'utf8')).join('\n');
vm.runInNewContext(lib+`
let state;
const lives={};
const endings=new Set(), paths=new Set(), extra=new Set(),fates=new Set();
function play(seq,probe=false,origin='scribe',goal='truth'){
 newGame({name:'秦芷',origin,goal});
 for(let turn=1;turn<=7;turn++){
  assert.equal(state.turn,turn);
  const scene=state.scene;
  if(turn===7) paths.add(scene);
  if(probe&&turn<7){
    for(const k of [['place','object'],['object','place'],['person','object'],probe==='keeper'?['person','object']:['place','object'],['place','person'],['place','object']][turn-1]){
      exploreCurrent(k);
      const n=state.actionPoints;
      exploreCurrent(k);
      assert.equal(state.actionPoints,n);
    }
    assert.equal(state.actionPoints,0);
  }
  let idx=seq[turn-1];
  if(idx===4){assert.equal(availableActions().length,5);extra.add(scene)}
  assert(availableActions()[idx]);
  chooseAction(idx);
  assert(state.eventModal.result.story);
  assert.equal(state.choices.length,turn);
  if(turn>=3 && turn<7 && seq[2]===2){assert(npcAlive('ji'));assert(!canWitness());assert(!hasClue('chain-proof'))}
  if(turn===7)assert(!state.flags.detained);
  const check=JSON.stringify(state);
  chooseAction(0);exploreCurrent('place');
  assert.equal(JSON.stringify(state),check);
  continueEvent();
  assert.notEqual(scene,state.scene);
 }
 assert.equal(state.scene,'ending');
 assert.equal(Object.keys(state.fates).length,5);
 assert(!Object.hasOwn(state,'limit'));assert(!/誓言|你破了入宫|你守住了入宫/.test(JSON.stringify(state.ending)));
 endings.add(state.ending.title);
 fates.add(state.alive.ji);
 for(const [id,alive] of Object.entries(state.alive)){
  (lives[id]??=new Set()).add(alive);
  assert.equal(alive,!/问斩|死于/.test(state.fates[id]));
 }
 return state.ending.title;
}
for(let n=0;n<4096;n++){
 const nums=n.toString(4).padStart(6,'0').split('').map(Number);
 for(let i=0;i<3;i++)play([...nums,i]);
}
assert.equal(play([4,4,4,4,4,4,0],true),'两份名单');
for(const origin of Object.keys(ORIGINS)) for(const goal of Object.keys(GOALS)){
 for(const i of [0,1,2])play([0,2,0,1,1,1,i],true,origin,goal);
}
assert.equal(play([4,4,0,3,4,0,3],true),'同船姊妹');
assert.equal(play([0,1,2,0,1,1,3]),'改道的囚车');assert(state.alive.ji);
assert.equal(play([0,1,2,0,1,1,1]),'一纸还乡');assert(state.alive.ji);
assert.equal(play([0,1,2,0,1,1,0]),'渡口失约');assert(!state.alive.ji&&!state.alive.qiu);assert(state.ending.hook.includes('季沉香'));
assert.equal(play([4,0,0,0,1,2,3],'keeper'),'开闸人');
assert.equal(play([0,2,3,1,3,0,2]),'空白的供纸');assert(!state.alive.luo);
assert.equal(play([0,2,3,1,3,0,2],true),'百官同押');assert(state.alive.luo);
assert.equal(play([0,0,0,0,3,2,1]),'守门人');assert(!state.alive.yan);
assert.equal(play([0,0,0,0,3,3,1]),'守门人');assert(state.alive.yan);
for(const id of Object.keys(lives))assert.equal(lives[id].size,2);
console.log(lives);
assert.equal(endings.size,20);
assert.equal(paths.size,3);assert.equal(extra.size,6);assert.equal(fates.size,2);
console.log(paths,endings,extra);
`,{assert,console});
