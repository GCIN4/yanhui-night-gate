const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const source=['story.js','game.js','save.js'].map(file=>fs.readFileSync(file,'utf8')).join('\n');
vm.runInNewContext(source+'\nlet state;('+function(){
 const hooks=[
  ['你守住了入宫时的誓。姐姐的旧门牌，终于可以收起来了。',''],
  ['你破了入宫时的誓。夜门牌上，多了一枚洗不掉的红指印。',''],
  ['你破了入宫时的誓言「不沾人命」。季沉香没等到救她的人，死在了军医署的牢里。','季沉香没等到救她的人，死在了军医署的牢里。'],
  ['你守住了入宫时的誓言「不说假话」。',''],
  ['你守住了入宫时的誓言「不交真心」。',''],
  ['丧帖已改。','丧帖已改。']
 ];
 for(const version of [3,4]){
  for(const [hook,expected] of hooks){
   const file={...baseState(),name:'小七',started:true,scene:'ending',version,limit:'noBlood',ending:{hook,title:'渡口失约',next:'船在闸下失事。你违背了不沾人命的誓言。'}};
   localStorage.setItem(bookmarkKey(1),JSON.stringify(file));
   const restored=readBookmark(1);
   assert(!Object.hasOwn(restored,'limit'));assert.equal(restored.ending.hook,expected);
   assert.equal(restored.ending.next,'船在闸下失事。');
   assert.deepEqual(loadState(JSON.stringify(restored)),restored);
  }
  for(const limit of ['noBlood','noLies','noAlly']){
   newGame({...baseState(),limit});assert(!Object.hasOwn(state,'limit'));
   for(const i of [0,1,2,0,1,1]){chooseAction(i);continueEvent()}
   state=loadState(JSON.stringify({...state,version,limit}));
   assert(!Object.hasOwn(state,'limit'));assert.equal(state.scene,'ferry');
   chooseAction(0);continueEvent();
   assert.equal(state.ending.title,'渡口失约');assert(!state.alive.ji&&!state.alive.qiu);
   assert(!state.ending.hook.includes('誓'));
  }
 }
 console.log('PASS v3/v4 saved endings and bookmarks, legacy choice removed, character outcomes retained');
}.toString()+')()', {assert,console,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
