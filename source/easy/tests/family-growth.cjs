// Family rules are exercised through the production action, season and save paths.
// Prepared adult partnerships isolate this suite from the separate courtship gate suite.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const source=names.slice(0,names.indexOf('performance.js')).concat('life-view.js').map(f=>fs.readFileSync(f,'utf8')).join('\n');
const store={getItem(k){return this[k]},setItem(k,v){this[k]=v}};
vm.runInNewContext(source+'\nlet state,atTitle=false;\n'+'('+function(){
 let actions=0,seasonsPassed=0;
 const now=()=>state.life;
 function reload(){normaliseFamily();saveState();state=loadState();normaliseFamily()}
 function capture(name){assert(!now().result&&!now().open);normaliseFamily();familyFixture(name,JSON.stringify(state))}
 function take(key,select=()=>true){
  assert(setDecision(key),key+' '+JSON.stringify([now().s,now().used,now().hearing]));
  const before=JSON.stringify(lifeOptions());reload();assert.equal(JSON.stringify(lifeOptions()),before);
  const i=lifeOptions().options.findIndex(a=>!a.locked&&select(a));assert(i>=0,key);
  assert(resolveLife(i));actions++;
  assert(!/undefined|NaN/.test(now().result?.body||''));reload();if(inLife())afterLifeResult();
 }
 function fresh(){
  beginLife(baseState(),true);take('register',a=>a.guest);
  now().extended=true;now().money=100;now().loves={};
  for(const id of Object.keys(courtships)){
   now().loves[id]={stage:'private',plan:true,open:true,romance:{closeness:8,earned:{first:1},journey:{},contacts:[{source:'fixture',type:'close',season:0}],firstSeason:0}};now().bonds[id]={step:3,like:8};
  }
  now().result=null;now().open=null;normaliseFamily();
 }
 function season(){
  if(now().used<4)take('skip');
  take('season',a=>a.decline);seasonsPassed++;
  if(now().hearing)take('hearing:'+now().hearing,a=>a.decline);
 }
 function room(){if(now().used===4)season()}
 function pick(key,act){room();take(key,a=>a.familyAct===act)}
 function conceive(id){pick('family:plan','start:'+id)}
 function growToBirth(){for(let i=0;i<3;i++)season();assert(now().family.born)}
 function gift(child,kind='bell'){pick('family:gift-'+child.id,'gift:'+kind+':'+child.id)}

 fresh();assert.equal(familyChildren().length,0);assert(!familyPrompt());
 const initialUsed=now().used;conceive('qiu');assert.equal(now().used,initialUsed+1);assert.equal(now().family.birthSeason,3);
 assert(!familyReady('plan'));assert(!familyReady('home'));
 season();assert.equal(familyPregnancyStep(),'tell');pick('family:home','tell:qiu');assert(familyHasSharedHistory('qiu'));
 season();assert.equal(familyPregnancyStep(),'name');pick('family:home','name:阿响');
 season();let first=familyChildren()[0];assert.equal(first.name,'阿响');assert.equal(first.birthSeason,3);assert.equal(first.ageSeasons,0);
 assert.equal(first.appearanceParent,'qiu');assert.equal(first.siblingIndex,0);assert.equal(first.appearanceVariant,'a');
 assert.equal(first.source,'born');assert.equal(first.parentId,'qiu');assert(childPortraitSrc(first).endsWith('/qiu/a/baby.webp'));
 gift(first);first=familyChildren().find(x=>x.id===first.id);assert.equal(first.gift,'bell');
 for(let i=0;i<3;i++){conceive('qiu');growToBirth();gift(familyChildren().at(-1),'print')}
 let siblings=familyChildren();assert.equal(siblings.length,4);assert.equal(new Set(siblings.map(x=>x.id)).size,4);
 assert.deepEqual(siblings.map(x=>x.appearanceVariant),['a','b','c','d']);assert.deepEqual(siblings.map(x=>x.siblingIndex),[0,1,2,3]);
 assert.equal(siblings[0].name,'阿响');assert.equal(siblings[0].gift,'bell');assert.equal(siblings[0].birthSeason,3);
 assert.equal(siblings[0].ageSeasons,9);assert.equal(siblings[0].stage,'toddler');
 const face=siblings[0].appearanceParent+'/'+siblings[0].appearanceVariant;
 now().loves.qiu.stage='left';room();pick('family:care-'+siblings[0].id,'care:'+siblings[0].id+':rong');
 siblings=familyChildren();
 assert(siblings[0].caregivers.includes('rong'));assert.equal(siblings[0].appearanceParent+'/'+siblings[0].appearanceVariant,face);
 assert(!familyReady('care-'+siblings[0].id));
 assert(familyHasSharedHistory('qiu')&&familyHasSharedHistory('rong'));
 assert(siblings[0].memories.some(m=>m.kind==='care'));
 reload();assert.equal(familyChildren()[0].appearanceParent+'/'+familyChildren()[0].appearanceVariant,face);

 // A different father creates a distinct permanent family resemblance.
 conceive('yan');growToBirth();const fifth=familyChildren().at(-1);assert.equal(fifth.father,'yan');assert.equal(fifth.appearanceParent,'yan');assert.equal(fifth.siblingIndex,0);assert.equal(fifth.appearanceVariant,'a');
 const fifthId=fifth.id;reload();assert.equal(familyChildren().at(-1).id,fifthId);
 capture('multi-households');

 // Adoption accepts every prepared adult partner, including the five women.
 for(const id of Object.keys(courtships)){
  fresh();const money=now().money;pick('family:adopt','adopt:'+id);
  const child=familyChildren()[0];assert.equal(child.source,'adopted');assert.equal(child.father,null);assert.equal(child.parentId,id);
  assert.equal(child.appearanceParent,id);assert.equal(child.appearanceVariant,'a');assert.equal(child.birthSeason,now().s);assert.equal(childAgeSeasons(child),0);
  assert(child.caregivers.includes(id));assert.equal(now().money,money-2);
  const html=childSheetHTML(child.id);assert(html.includes('共同领养'));assert(html.includes('生父未记载'));assert(html.includes('/'+id+'/a/baby.webp'));
 }
 fresh();conceive('shen');const pregnancy=JSON.stringify(now().family);pick('family:adopt','adopt:luo');assert.equal(JSON.stringify(now().family),pregnancy);
 assert.equal(familyChildren().length,1);growToBirth();assert.equal(familyChildren().length,2);assert.equal(familyChildren()[0].source,'adopted');assert.equal(familyChildren()[1].father,'shen');

 // Legacy newborn and overdue-pregnancy saves migrate once without losing fields.
 fresh();now().s=9;delete now().children;delete now().familySeq;now().family={father:'qiu',start:0,born:true,name:'豆儿',told:'qiu',gift:'print'};
 normaliseFamily();let old=familyChildren()[0];assert.equal(old.name,'豆儿');assert.equal(old.birthSeason,3);assert.equal(old.ageSeasons,6);assert.equal(old.gift,'print');
 assert.equal(old.appearanceVariant,'a');const migrated=JSON.stringify(now());normaliseFamily();assert.equal(JSON.stringify(now()),migrated);reload();assert.equal(familyChildren().length,1);
 const stable=familyChildren()[0].id;conceive('pei');assert.equal(familyChildren()[0].id,stable);growToBirth();assert.equal(familyChildren().length,2);
 fresh();now().s=10;now().family={father:'pei',start:2,name:'阿宁'};normaliseFamily();assert(now().family.born);assert.equal(familyChildren()[0].birthSeason,5);assert.equal(familyChildren()[0].ageSeasons,5);
 assert.equal(familyPregnancyStep(),'gift');assert(familyReady('plan'));

 // Growth is time-driven. Looking at a page or reloading changes no age or choice.
 fresh();pick('family:adopt','adopt:xu');let child=familyChildren()[0];
 const cases=[[0,'baby'],[4,'toddler'],[24,'school'],[48,'teen'],[72,'adult']];
 for(const [elapsed,stage] of cases){now().s=child.birthSeason+elapsed;advanceFamily([]);assert.equal(child.stage,stage);assert.equal(childAgeSeasons(child),elapsed)}
 assert.equal(child.pending.length,5);assert(childPortraitSrc(child).endsWith('/adult.webp'));
 const before=JSON.stringify(now());const h=childSheetHTML(child.id);assert.equal(childSheetHTML(child.id),h);assert.equal(JSON.stringify(now()),before);reload();child=familyChildren()[0];
 assert.equal(child.pending.length,5);assert.equal(child.appearanceVariant,'a');
 const growth=childGrowthDecision(child.id);assert(growth.title.includes('成长回忆'));assert(growth.body.includes('第'));assert(growth.body.includes('回看'));
 const key=child.pending[0],trait=childGrowthStories[key].options[0][2];pick('family:growth-'+child.id,'grow:'+child.id+':'+key+':'+trait);child=familyChildren().find(x=>x.id===child.id);
 assert.equal(child.pending.length,4);assert.equal(child.milestones.walk.season,child.birthSeason+4);assert.equal(child.milestones.walk.readAt,now().s);
 const memories=child.memories.length;normaliseFamily();reload();child=familyChildren()[0];assert.equal(child.memories.length,memories);assert(!child.pending.includes('walk'));
 for(const item of Object.values(childGrowthStories))assert(item.body.length>=180,item.title);
 assert(familyEnding().includes('自己拿定主意'));

 // Existing a/b appearances survive the expansion to four variants.
 fresh();now().s=14;now().children=[
  {id:'old-b',birthSeason:4,father:'he',appearanceParent:'he',siblingIndex:1,appearanceVariant:'b'},
  {id:'old-a',birthSeason:1,father:'he',appearanceParent:'he',siblingIndex:0,appearanceVariant:'a'},
  {id:'new-third',birthSeason:7,father:'he'},
  {id:'new-fourth',birthSeason:10,father:'he'}
 ];normaliseFamily();assert.deepEqual(now().children.map(x=>x.appearanceVariant),['b','a','c','d']);
 now().s+=24;advanceFamily([]);assert.deepEqual(now().children.map(x=>x.appearanceVariant),['b','a','c','d']);
 // Planned birth is carried into an early ending independently of existing children.
 fresh();pick('family:adopt','adopt:rong');conceive('du');now().path='love:rong';const ending=familyEnding();assert(ending.includes('后来孩子平安降生'));assert(ending.includes('容砚秋'));
 // Custody is a chosen, persistent place to live. Money, visits and return are real actions.
 fresh();pick('family:adopt','adopt:he');child=familyChildren()[0];const uid=child.id,appearance=child.appearanceParent+'/'+child.appearanceVariant;
 const used=now().used;pick('family:bring-'+uid,'bring:'+uid+':on');assert.equal(now().used,used);assert.equal(now().accompanyChild,uid);
 now().job='ink';assert(familyWorkContext().includes('核完一页字'));const pure=JSON.stringify(now());familyWorkContext();assert.equal(JSON.stringify(now()),pure);
 const workNotes=[];recordFamilyWork(workNotes);recordFamilyWork(workNotes);child=familyChildren().find(x=>x.id===uid);assert.equal(child.practicedSeasons.length,1);assert.equal(child.memories.filter(m=>m.kind==='work').length,1);
 const cash=now().money;pick('family:guardian-'+uid,'guardian:'+uid+':luo');child=familyChildren().find(x=>x.id===uid);
 assert.equal(now().money,cash);assert.equal(child.custody.guardian,'luo');assert.equal(child.custody.mode,'foster');assert(!now().accompanyChild);assert.equal(familyWorkContext(),'');
 season();child=familyChildren().find(x=>x.id===uid);assert.equal(child.custody.messages.length,1);const messages=child.custody.messages.length;advanceFamily([]);assert.equal(child.custody.messages.length,messages);
 capture('guardian');
 pick('family:visit-'+uid,'visit:'+uid+':talk');child=familyChildren().find(x=>x.id===uid);assert.equal(child.custody.visits.length,1);assert(familyReady('visit-'+uid));
 now().loves.mei.stage='left';now().bonds.mei={step:0,like:0};const fee=familyGuardianFee(child,'mei');assert.equal(fee,3);const beforeFee=now().money;
 pick('family:guardian-'+uid,'guardian:'+uid+':mei');assert.equal(now().money,beforeFee-3);child=familyChildren().find(x=>x.id===uid);assert.equal(child.appearanceParent+'/'+child.appearanceVariant,appearance);
 pick('family:return-'+uid,'return:'+uid);child=familyChildren().find(x=>x.id===uid);assert(familyChildIsHome(child));assert(child.custody.history.some(x=>x.to==='luo')&&child.custody.history.some(x=>x.to==='mei'));assert(child.caregivers.includes('luo')&&child.caregivers.includes('mei'));
 assert.equal(child.appearanceParent+'/'+child.appearanceVariant,appearance);
 // Six-year-old study, twelve-year-old apprenticeship and adult employment are separate stages.
 now().s=child.birthSeason+24;now().used=0;advanceFamily([]);pick('family:career-'+uid,'career:'+uid+':ink:exploring');child=familyChildren().find(x=>x.id===uid);assert.equal(child.childCareerPlan.phase,'exploring');
 now().s=child.birthSeason+48;now().used=0;advanceFamily([]);pick('family:career-'+uid,'career:'+uid+':ink:apprentice');child=familyChildren().find(x=>x.id===uid);assert.equal(child.childCareerPlan.mentor,'xu');
 now().s=child.birthSeason+72;now().used=0;advanceFamily([]);pick('family:career-'+uid,'career:'+uid+':ink:working');child=familyChildren().find(x=>x.id===uid);assert.equal(child.childCareerPlan.phase,'working');assert(familyChildCareerText(child).includes('书铺抄手'));
 const earnings=now().money;season();assert.equal(now().money,earnings+1);const paid=now().money;advanceFamily([]);assert.equal(now().money,paid);
 now().used=0;pick('family:career-'+uid,'career:'+uid+':craft:probation');const began=now().s;
 for(let i=0;i<4;i++)season();child=familyChildren().find(x=>x.id===uid);assert.equal(now().s,began+4);assert.equal(child.childCareerPlan.phase,'working');assert.equal(child.childCareerPlan.route,'craft');assert(child.childCareerPlan.history.length>=3);
 // An unavailable guardian returns the child and old belongings to a known home, without loss or a morality penalty.
 room();pick('family:guardian-'+uid,'guardian:'+uid+':qiu');state.alive.qiu=false;season();child=familyChildren().find(x=>x.id===uid);assert(familyChildIsHome(child));assert.equal(child.appearanceParent+'/'+child.appearanceVariant,appearance);
 reload();assert.equal(familyChildren().find(x=>x.id===uid).childCareerPlan.route,'craft');
 // Parentage knowledge changes only through the selected disclosure, never through custody.
 function biological(){fresh();conceive('qiu');growToBirth();return familyChildren()[0].id}
 for(const strategy of ['tell-all','tell-father-only','keep-private']){
  const id=biological(),beforeMoney=now().money,beforeWatch=now().watch;
  assert(!familyKnowsParentage(familyChildren()[0],'qiu'));assert(familyReady('parentage-'+id+'~he'));
  pick('family:parentage-'+id+'~he','parentage:'+id+':he:'+strategy);
  const x=familyChildren()[0];assert.equal(x.knowledge.policy,strategy);assert.equal(familyKnowsParentage(x,'qiu'),strategy!=='keep-private');assert.equal(familyKnowsParentage(x,'he'),strategy==='tell-all');
  assert.equal(now().money,beforeMoney);assert.equal(now().watch,beforeWatch);
  if(strategy==='tell-all')assert(familyParentageDecision(id+'~he').options.find(o=>o.familyAct==='parentage:'+id+':he:tell-father-only').locked);
  reload();assert.equal(familyChildren()[0].knowledge.policy,strategy);
 }
 fresh();pick('family:adopt','adopt:he');assert(!familyReady('parentage-'+familyChildren()[0].id));
 let bio=biological();for(const id of Object.keys(now().loves))if(id!=='qiu')now().loves[id].stage='left';assert(!familyReady('parentage-'+bio));
 bio=biological();now().loves.he.open=false;now().loves.qiu.open=false;now().quarrel={first:'he',with:'qiu',due:null};
 pick('family:parentage-'+bio+'~he','parentage:'+bio+':he:tell-all');assert.equal(secretPairs().find(q=>q.first==='he').hurt,'he');assert(intimacy('he')<8);
 bio=biological();now().loves.he.open=false;now().loves.qiu.open=false;now().quarrel={first:'he',with:'qiu',due:null};
 pick('family:parentage-'+bio+'~he','parentage:'+bio+':he:tell-father-only');assert(!secretPairs().find(q=>q.first==='he').hurt);assert(!familyKnowsParentage(familyChildren()[0],'he'));
 // A real adult conflict must predate the caregiving drama. Four outcomes alter actual custody.
 for(const strategy of ['choose-guardian','switch-father','keep-home','provoke-rivalry']){
  bio=biological();pick('family:guardian-'+bio,'guardian:'+bio+':he');assert(!familyReady('rivalry-'+bio));
  pick('family:parentage-'+bio+'~he','parentage:'+bio+':he:tell-father-only');assert(!familyReady('rivalry-'+bio));
  const pair=rivalPair('qiu','he');now().rivalries={[pair]:{x:'qiu',y:'he',stage:'fight'}};
  assert(familyReady('rivalry-'+bio));room();const shape=familyChildren()[0].appearanceParent+'/'+familyChildren()[0].appearanceVariant;
  pick('family:rivalry-'+bio,'adult-drama:'+bio+':he:'+strategy);child=familyChildren()[0];
  assert.equal(child.custody.guardian,strategy==='switch-father'?'qiu':strategy==='keep-home'?'self':'he');assert.equal(child.appearanceParent+'/'+child.appearanceVariant,shape);
  assert.equal(child.adultDisputes[0].lastChoice,strategy);assert.equal(child.father,'qiu');assert.equal(now().rivalries[pair].stage,'fight');
  if(strategy==='provoke-rivalry'){
   assert.equal(intimacy('qiu'),7);assert.equal(intimacy('he'),7);capture('adult-drama');
   pick('family:rivalry-'+bio,'adult-drama:'+bio+':he:provoke-rivalry');assert.equal(intimacy('qiu'),7);assert.equal(intimacy('he'),7);
   season();child=familyChildren()[0];assert.equal(child.adultDisputes[0].stage,'waiting');
   pick('family:return-'+bio,'return:'+bio);assert(familyChildIsHome(familyChildren()[0]));assert(familyReady('rivalry-'+bio));
  }
  const dispute=familyChildren()[0].adultDisputes[0];pick('family:rivalry-'+bio,'adult-settle:'+bio+':'+dispute.id);
  assert.equal(familyChildren()[0].adultDisputes[0].stage,'settled');assert(!familyReady('rivalry-'+bio));
 }
 // A hidden relationship alone does not mean two people already resent each other.
 bio=biological();pick('family:guardian-'+bio,'guardian:'+bio+':he');pick('family:parentage-'+bio+'~he','parentage:'+bio+':he:tell-father-only');
 now().loves.he.open=false;now().loves.qiu.open=false;now().quarrel={first:'he',with:'qiu',due:null};assert(!familyReady('rivalry-'+bio));
 revealLove([],'he','qiu');assert(familyReady('rivalry-'+bio));
 // UI fixtures cross real season transitions. Only the adult partnership setup is prepared.
 if(makeFamilyFixtures){
  fresh();pick('family:adopt','adopt:he');capture('age-0');
  for(let i=1;i<=72;i++){season();if([4,24,48,72].includes(i))capture('age-'+i/4)}
 }
 console.log('PASS',actions,'production actions,',seasonsPassed,'season changes; siblings, adoption, stable art, growth, custody, work, careers, parentage and adult disputes');
}.toString()+')()',{
 console,assert,localStorage:store,
 button:(action,label,icon,kind,attrs)=>'<button '+(attrs||'')+'>'+label+'</button>',
 makeFamilyFixtures:!!process.env.FIXTURES,
 familyFixture:(name,data)=>{if(process.env.FIXTURES){fs.mkdirSync('output/family-fixtures',{recursive:true});fs.writeFileSync('output/family-fixtures/'+name+'.json',data)}},
 Math:Object.assign(Object.create(Math),{random:()=>0})
});
