// Walk in through player-facing options. No preset closeness or story flags.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const files=names.slice(0,names.indexOf('performance.js')).concat('tests/helpers/romance-fixture.js');
assert(files.includes('date-levels.js'));
const src=files.map(f=>fs.readFileSync(f,'utf8')).join('\n');
const random=Object.create(Math);random.random=()=>.99;
vm.runInNewContext(src+'\nlet state;('+function(){
 const c=()=>state.life,x=()=>c().result?.together;
 const reload=()=>{saveState();state=loadState()};
 let actions=0,dates=0;
 const open=(key,pick=()=>true)=>{
  assert(setDecision(key),key+' '+c().s+'/'+c().used);
  const d=lifeOptions(),i=d.options.findIndex(a=>!a.locked&&pick(a));
  assert(i>=0,key+' '+d.options.map(o=>o.loveAct||o.title).join('|'));
  reload();assert.equal(JSON.stringify(lifeOptions()),JSON.stringify(d));
  assert(resolveLife(i));actions++;
  assert(!/undefined|NaN/.test(c().result.body));
 };
 const take=(key,pick)=>{open(key,pick);if(x())assert(advanceDate(-1));reload();afterLifeResult()};
 const f=createRomanceFixture(take);
 const beat=i=>{
  const old=JSON.stringify(x()),used=c().used;
  reload();assert.equal(JSON.stringify(x()),old);
  assert(advanceDate(i));assert.equal(c().used,used);
  if(x())assert(!/undefined|NaN/.test(x().text));
 };
 for(const id of Object.keys(courtships)){
  beginLife(baseState(),true);take('register',a=>a.guest);
  assert(!dateAtHome(id));assert(dateLevel(id).endsWith('0/15'));assert(dateLevelHint(id));
  f.date(id,'date0');assert(!dateAtHome(id));
  f.date(id,'private');assert(isLover(id));
  f.raise(id,6);
  assert(dateAtHome(id));assert(!loveDecision(id).options.some(o=>o.homeDate!=null));
  f.raise(id,8);
  for(let n=0;n<4&&intimacy(id)<10;n++){
   f.room();
   if(arcReady(id))take('arc:'+id,a=>a.fx[id]>0);
   else f.season();
  }
  assert.equal(intimacy(id),10,id);
  // A new arc cannot jump ahead of an unfinished home date.
  if(arcReady(id)){f.room();take('arc:'+id,a=>a.fx[id]>0);assert.equal(intimacy(id),10)}
  f.room();const setup=JSON.stringify(state);
  if(write)write(id,setup);
  if(dateFlirts[id])for(let route=0;route<3;route++){
   state=JSON.parse(setup);open('love:'+id,a=>a.flirtInvite);assert(x().flirt);
   beat(route);assert.equal(x().branch,route);beat(0);assert.equal(x().phase,'end');beat(0);assert.equal(x().phase,'farewell');
   assert.equal(intimacy(id),10);beat(-1);afterLifeResult();
   assert.equal(loveEntry(id).nights.at(-1).choice,route);
  }
  for(let route=0;route<4;route++){
   state=JSON.parse(setup);
   if(route===0){
    open('love:'+id,a=>a.homeDate===0);beat(0);beat(-1);afterLifeResult();
    assert.equal(intimacy(id),10);assert.equal(dateHomeHistory(id).length,0);
   }
   for(let k=0;k<5;k++){
    f.room();const before=JSON.stringify(state);
    assert(dateLevelHint(id).includes(homeDateTitles[k]),id+dateLevelHint(id));
    assert(dateLevel(id).endsWith((10+k)+'/15'));
    assert.equal(JSON.stringify(state),before);
    const used=c().used;
    open('love:'+id,a=>a.homeDate===k);
    assert.equal(c().used,used+Number(k!==0||route!==0));assert.equal(dateChoices(x()).length,2);
    assert(!advanceDate(9));
    if(k===0&&route===0)assert.equal(x().pick,0);else beat(route%2);
    assert.equal(intimacy(id),10+k);
    assert.equal(dateChoices(x()).length,2);
    const {people,money,points}=c();
    beat(route>>1);assert.equal(x().phase,'end');assert.equal(dateChoices(x()).length,0);
    assert.equal(c().money,money+Number(k===2&&route<2)*2);
    assert.equal(c().people,people+Number(k===2&&route>=2));
    assert.equal(c().points,points+Number(k===4));
    assert.equal(intimacy(id),11+k);
    assert.equal(dateHomeHistory(id)[k].end,route>>1);
    assert(!advanceDate(0));beat(-1);reload();afterLifeResult();dates++;
    assert(!loveDecision(id).options.some(o=>o.homeDate===k));
   }
   assert(dateLevel(id).includes('相守'));assert.equal(intimacy(id),15);
   f.date(id,'meet');assert.equal(intimacy(id),15);
   f.date(id,'part');assert(!dateAtHome(id));assert(dateLevel(id).includes('别过'));
  }
 }
 console.log('PASS date levels: '+dates+' two-turn home dates, 15 partners, 4 paths, '+actions+' decisions, level cap, saves, early exit and breakup');
}.toString()+')()',{console,assert,Math:random,write:process.env.FIXTURES?((id,data)=>{fs.mkdirSync('output/date-fixtures',{recursive:true});fs.writeFileSync('output/date-fixtures/'+id+'.json',data)}):null,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
