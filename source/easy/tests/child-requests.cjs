// Exercise every request through the same decision and save paths as mobile input.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const src=names.slice(0,names.indexOf('performance.js')).concat('life-view.js').map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(src+'\nlet state,atTitle=false;('+function(){
 const c=()=>state.life,ch=()=>familyChildren()[0],path=()=>'family:request-'+ch().id;
 function pick(key,n){
  assert(setDecision(key),key);
  const opts=JSON.stringify(lifeOptions());
  assert(!/undefined|NaN|\{n\}|\{other\}/.test(opts));
  saveState();state=loadState();assert.equal(JSON.stringify(lifeOptions()),opts);
  assert(writeBookmark(1));state=readBookmark(1);assert.equal(JSON.stringify(lifeOptions()),opts);
  const i=typeof n==='function'?lifeOptions().options.findIndex(n):n;
  assert(resolveLife(i),key+' '+i);
  saveState();state=loadState();
  if(c().result){assert(!/undefined|NaN|\{n\}|\{other\}/.test(c().result.body));afterLifeResult()}
 }
 function season(){if(c().used<4)pick('skip',0);pick('season',a=>a.decline)}
 function setup(k){
  beginLife(baseState(),true);pick('register',a=>a.guest);
  const l=c();l.extended=true;l.money=20;l.s=({baby:3,toddler:23,school:47,teen:71,sibling:30,foster:30,contract:71})[k]??76;
  l.children=[{id:'child-1',birthSeason:0,father:'he'}];
  if(k==='sibling')l.children.push({id:'child-2',birthSeason:4,father:'he'});
  if(k==='foster')l.children[0].custody={guardian:'luo'};
  if(k==='contract')l.children[0].transfer={to:'luo',givenAt:2,status:'active'};
  if(familyCareers[k])l.children[0].childCareerPlan={route:k,phase:'working',since:72};
  normaliseFamily();
  assert.equal(childRequest(ch()).key,k);
  assert(childSheetHTML(ch().id).includes(path()));
  assert(familySheetHTML().includes(childInvitations[k][0]));
 }
 let n=0;
 for(const k of Object.keys(childInvitations))for(const probe of [0,1])for(const plan of [0,1])for(const reply of [0,1]){
  setup(k);const before=c().used;
  pick(path(),probe);assert(!c().result&&c().open===path());
  assert(!listenChildRequest(ch().id,k,probe));assert.equal(c().used,before);
  c().open=null;assert(childSheetHTML(ch().id).includes('接着商量'));
  pick(path(),plan);assert.equal(c().used,before+1);
  assert.equal(ch().requests.promise.plan,plan);assert(!lifeReady(path()));
  if(k==='sibling')assert.equal(c().children[1].memories.at(-1).kind,'sibling-request');
  season();
  assert(childSheetHTML(ch().id).includes('有回信'));
  assert(!advanceFamilyScene({uid:ch().id,mode:'request',key:k,choice:probe}));
  const old=JSON.parse(JSON.stringify(c()));
  pick(path(),reply);
  assert.equal(c().used,old.used);assert(!lifeReady(path()));
  const rec=ch().requests.done[k],gain=rec.gain;
  assert.equal(rec.probe,probe);assert.equal(rec.plan,plan);assert.equal(rec.reply,reply);
  const [label,fx,job]=childPerks[gain];
  for(const [key,value] of Object.entries(fx||{}))assert.equal(c()[key],old[key]+value,label);
  if(job)assert.equal(c().jobs[job].skill,old.jobs[job].skill+1,label);
  if(gain==='point')assert.equal(c().points,old.points+1);
  if(['ink','craft'].includes(gain))assert.equal(ch().hearthMaterials[gain],1);
  const snapshot=JSON.stringify(c());settleChildRequest(ch().id,'reply',reply,[]);assert.equal(JSON.stringify(c()),snapshot);
  season();assert.notEqual(childRequest(ch())?.key,k);
  n++;
 }
 setup('teen');c().money=0;pick(path(),0);assert(lifeOptions().options[0].locked);assert(!resolveLife(0));assert(resolveLife(1));
 setup('contract');c().s=30;normaliseFamily();pick(path(),0);pick(path(),1);season();pick(path(),0);
 assert(familyExchangeActive(ch()));assert(!lifeReady('family:career-'+ch().id));
 setup('school');pick(path(),0);pick(path(),1);const id=ch().id;c().bonds.shao={step:1,like:2};
 pick('family:transfer-'+id,a=>a.familyAct==='exchange-transfer:'+id+':shao');
 season();assert.equal(childRequest(ch()).key,'school');pick(path(),0);
 assert(familyExchangeActive(ch()));assert(!lifeReady('family:guardian-'+id));
 season();assert.equal(childRequest(ch()).key,'contract');
 setup('sibling');c().children.push({id:'child-3',birthSeason:5,father:'he'});normaliseFamily();
 pick(path(),0);pick(path(),1);
 for(const peer of c().children.slice(1))assert.notEqual(childRequest(peer)?.key,'sibling');
 season();pick(path(),0);assert.equal(c().children[1].memories.at(-1).kind,'sibling-reply');
 setup('ink');pick(path(),0);pick(path(),1);
 pick('family:career-'+ch().id,a=>a.familyAct.endsWith(':tide:probation'));season();assert.equal(childRequest(ch()).key,'ink');
 assert(childRequestDecision(ch().id).body.includes('换了营生'));pick(path(),1);
 assert.equal(ch().childCareerPlan.route,'tide');
 setup('school');c().s=26;normaliseFamily();pick(path(),0);pick(path(),0);season();pick(path(),0);
 assert.equal(childInclination(ch()),'herb');
 const own='family:career-'+ch().id,herb=a=>a.familyAct.endsWith(':herb:exploring'),cost=c().money;
 ch().hearthMaterials.herb=1;
 pick(own,herb);assert.equal(c().money,cost);assert.equal(ch().hearthMaterials.herb,1);
 assert.equal(ch().requests.startedStudy.route,'herb');
 pick(own,herb);assert.equal(c().money,cost);assert(!ch().hearthMaterials.herb);
 pick(own,herb);assert.equal(c().money,cost-1);
 console.log('PASS',n,'child request routes, milestones, career rewards, transfers, money gate, autosave and bookmarks');
}.toString()+')()', {console,assert,localStorage:{getItem(k){return this[k]},setItem(k,v){this[k]=v}},button:(a,l,i,k,v)=>'<button '+(v||'')+'>'+l+'</button>',Math:Object.assign(Object.create(Math),{random:()=>.99})});
