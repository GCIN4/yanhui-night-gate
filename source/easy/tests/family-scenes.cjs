// Every path is played through resolveLife. A bookmark and the autosave must agree at each turn.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
assert(files.includes('family-scenes.js'));
const source=files.slice(0,files.indexOf('performance.js')).concat('life-view.js').map(f=>fs.readFileSync(f,'utf8')).join('\n');
const storage={getItem(k){return this[k]},setItem(k,v){this[k]=v}};
vm.runInNewContext(source+'\nlet state,atTitle=false;('+function(){
 let count=0,stories=0;
 const c=()=>state.life,ch=()=>familyChildren()[0],scene=()=>'family:scene-'+ch().id;
 function restore(){
  const before=JSON.stringify(lifeOptions());
  assert(!/undefined|NaN|\{n\}/.test(before));saveState();assert(writeBookmark(1));state=loadState();
  assert.equal(JSON.stringify(lifeOptions()),before);state=readBookmark(1);assert.equal(JSON.stringify(lifeOptions()),before);
 }
 function choose(n){
  restore();
  const before=c().used,act=lifeOptions().options[n];assert(act&&!act.locked);assert(resolveLife(n));count++;
  saveState();state=loadState();
  if(act.familySceneStep){assert.equal(c().open,scene());assert(!c().result);assert.equal(c().used,before)}
  else{assert(c().result);assert(!/undefined|NaN|\{n\}/.test(c().result.body));afterLifeResult()}
 }
 function take(k,p=()=>true){
  assert(setDecision(k),k);const i=lifeOptions().options.findIndex(a=>!a.locked&&p(a));assert(i>=0,k);choose(i)
 }
 function season(){if(c().used<4)take('skip');take('season',a=>a.decline);if(c().hearing)take('hearing:'+c().hearing,a=>a.decline)}
 function fresh(age){
  beginLife(baseState(),true);take('register',a=>a.guest);c().extended=true;c().money=40;c().loves={};
  for(const id of ['he','qiu','lu','shao']){c().loves[id]={stage:'private',plan:true,open:true,romance:{closeness:8,earned:{},journey:{},contacts:[{source:'fixture',type:'close'}],firstSeason:0}};c().bonds[id]={step:3,like:8}}
  take('family:adopt',a=>a.familyAct==='adopt:he');
  c().s=age;normaliseFamily();
  assert(childSheetHTML(ch().id).includes(scene()));
 }
 for(const age of [0,4,24,48,72])for(const draw of [0,.99])for(const i of [0,1])for(const j of [0,1,2])for(const e of [0,1]){
  fresh(age);const before=c().used,oldStage=ch().stage;
  Math.random=()=>draw;take(scene(),a=>a.familySceneStep?.guest==='qiu');
  Math.random=()=>1-draw-.001;
  const id=hearthDeck[oldStage][draw?1:0];assert.equal(ch().hearthScene.tale,id);
  assert.equal(lifeOptions().face,'qiu');
  choose(i);
  const earlier=JSON.stringify(lifeOptions());c().open=null;assert(childSheetHTML(ch().id).includes('接着玩'));assert(setDecision(scene()));assert.equal(JSON.stringify(lifeOptions()),earlier);
  const repeat={...lifeOptions().options[j].familySceneStep};choose(j);assert(!advanceFamilyScene(repeat));
  const final=lifeOptions().options[e];choose(e);stories++;
  assert.equal(c().used,before+1);assert.equal(ch().lastCare,c().s);assert(!lifeReady(scene()));
  const memory=ch().memories.at(-1);assert(memory.text.includes(final.text));assert.deepEqual(memory.picks,[i,j,e]);assert.equal(memory.with,'qiu');
  assert(ch().caregivers.includes('qiu'));assert.equal(ch().traits[j===2?hearthHelp[id][2]:hearthTales[id][2+i][2+j][2]],1); if(j===2)assert(memory.text.includes('邱照野'));
  const route=hearthTales[id][5+e][3];season();
  assert(ch().hearthMaterials[route]);assert(!ch().hearthLetter);assert(childSheetHTML(ch().id).includes('的回音'));
  const n=ch().memories.length;advanceFamilyStories(ch(),[]);assert.equal(ch().memories.length,n);
  assert(!hearthPool(ch()).includes(id));assert.notEqual(hearthCompany(ch(),'qiu'),hearthVoices.qiu);assert.equal(hearthCompany(ch(),'he'),hearthVoices.he);
  if(age>=24){
   const old=c().money,k='family:career-'+ch().id;
   const pick=a=>a.familyAct?.split(':')[2]===route;
   take(k,pick);assert.equal(c().money,old-(age<48?0:1));assert(!ch().hearthMaterials[route]);
   take(k,pick);assert.equal(c().money,old-(age<48?1:3));
  }
 }
 // Two gifts of the same kind carry over independently, with no duplication on a reload.
 fresh(0);Math.random=()=>0;
 for(const tale of ['song','quilt']){
  take(scene(),a=>a.familySceneStep.guest==='he');
  assert.equal(ch().hearthScene.tale,tale);
  if(tale==='quilt')assert(lifeOptions().body.includes('卖藕'));
  choose(0);choose(0);choose(0);season();
 }
 assert.equal(ch().hearthMaterials.ink,2);assert.equal(hearthPool(ch()).length,0);
 take(scene());assert.equal(ch().hearthScene.tale,'boat');
 choose(0);choose(0);choose(0);assert.equal(ch().boatGames.best,3);assert.equal(ch().boatGames.wins,0);
 c().s=24;normaliseFamily();const before=c().money;
 for(let i=0;i<3;i++)take('family:career-'+ch().id,a=>a.familyAct.endsWith(':ink:exploring'));
 assert.equal(c().money,before-1);assert(!ch().hearthMaterials.ink);
 fresh(23);take(scene());choose(0);c().open=null;season();assert(!ch().hearthScene);assert.equal(ch().stage,'school');assert(!ch().hearthDone);
 fresh(4);take(scene());choose(0);c().open=null;take('family:transfer-'+ch().id,a=>a.familyAct==='exchange-transfer:'+ch().id+':shao');
 assert(!lifeReady(scene()));assert(!childSheetHTML(ch().id).includes(scene()));assert(!advanceFamilyScene({uid:ch().id,choice:0,round:1}));
 fresh(24);take('family:guardian-'+ch().id,a=>a.familyAct==='guardian:'+ch().id+':qiu');
 take(scene());choose(0);choose(0);choose(0);assert.equal(ch().custody.guardian,'qiu');assert.equal(ch().custody.lastVisit,c().s);
 fresh(24);take('family:adopt',a=>a.familyAct==='adopt:qiu');c().s+=12;normaliseFamily();
 for(const draw of [0,.99]){
  Math.random=()=>draw;take(scene(),a=>a.familySceneStep.mode==='boat');
  Math.random=()=>.3;choose(1);choose(1);choose(1);
  assert.equal(ch().boatGames.wins,1);assert.equal(ch().boatGames.best,9);
  assert.equal(c().children[1].memories.at(-1).kind,'sibling-game');season();
 }
 assert.equal(ch().boatGames.rounds,2);
 console.log('PASS',stories,'family paths,',count,'decisions, save/reopen, siblings, foster, contracts, career discounts, race');
}.toString()+')()',{
 console,assert,localStorage:storage,button:(a,l,i,k,v)=>'<button '+(v||'')+'>'+l+'</button>',Math:Object.assign(Object.create(Math),{random:()=>0})
});
