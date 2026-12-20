// These checks use the exact decisions, costs, action budget and save hooks used by the game.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scripts=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1]);
assert(scripts.includes('authority.js')&&scripts.includes('family-exchange.js'),'Production entry must include both modules');
const source=scripts.slice(0,scripts.indexOf('performance.js')).map(x=>fs.readFileSync(x,'utf8')).join('\n');
vm.runInNewContext(source+'\nlet state;('+function(){
 let actions=0;
 function fresh(){beginLife(baseState(),true);const c=state.life;c.registered=true;c.flags.intro=1;c.flags.openingChecked=1;c.open=null;c.money=24;return c}
 function take(key,pick){
  assert(setDecision(key),'cannot open '+key+' '+JSON.stringify({used:state.life.used,result:state.life.result?.title,hearing:state.life.hearing}));
  const d=lifeOptions(),i=d.options.findIndex(a=>!a.locked&&pick(a));
  assert(i>=0,'no choice for '+key+' '+JSON.stringify(d.options.map(a=>({title:a.title,act:a.authorityAct,family:a.familyAct,locked:a.locked}))));
  const selected=JSON.parse(JSON.stringify(d.options[i]));
  assert(resolveLife(i),'cannot resolve '+key);actions++;
  const body=state.life.result?.body||'';
  assert(!/undefined|NaN/.test(body));
  if(inLife())afterLifeResult();
  return {selected,body};
 }
 const act=(key,value)=>take('authority:'+key,a=>a.authorityAct===value);
 const know=id=>take('visit:'+id,a=>a.visit&&a.step===1);
 function season(){if(state.life.used<4)take('skip',()=>true);take('season',a=>a.decline)}
 function child(father='he'){
  const c=state.life;c.family={id:'child-1',father,start:0,born:true,birthSeason:0,name:'小禾',gift:'bell'};
  normaliseFamily();assert.equal(c.children.length,1);return c.children[0];
 }
 let c=fresh();
 const originalJob=c.job;
 const closed=lifeDecision('authority:office');assert(closed.options.find(a=>a.authorityAct==='claim:office').locked);
 assert.equal(c.job,originalJob);assert.equal(authorityRead().rank,0);
 c.job='ink';Object.assign(c.jobs.ink,{done:4,shifts:0,level:2,skill:5});c.standing=3;
 act('office','claim:office');assert.equal(c.used,1);assert.equal(c.authority.rank,1);assert.equal(c.job,'ink');
 const capital=c.money;
 act('delegate','delegate');assert.equal(c.money,capital-2);assert.equal(c.used,1,'Hiring is paid but does not spend an action');
 const beforeShift=c.jobs.ink.shifts;
 const shifted=take('shift',a=>a.shift);assert.equal(c.used,1,'The actual shift consumes the delegation credit');assert.equal(c.jobs.ink.shifts,beforeShift+1);
 assert(c.authority.errand.used);assert(shifted.body.includes('不耗行动'));
 assert(lifeDecision('authority:delegate').options.find(a=>a.authorityAct==='delegate').locked);
 c.flags.knownPrint=1;const known=JSON.stringify(c.flags),trace=c.trace;
 act('review','review:print');assert.equal(c.used,2);assert.equal(c.trace,trace+1);assert.equal(JSON.stringify(c.flags),known);
 assert(c.authority.receipts.some(x=>x.source==='print'));
 c.flags.checkedStamp=1;assert(lifeDecision('authority:review').options.find(a=>a.authorityAct==='review:stamp').locked);
 child();act('household','household');assert.equal(c.used,3);
 const beforeCare=c.money;
 const cared=take('family:guardian-child-1',a=>a.familyAct==='guardian:child-1:bo');
 assert.equal(cared.selected.fx.money,-3);assert.equal(c.money,beforeCare-2,'The real family payment is 3 minus the registered 1 reduction');
 assert.equal(c.used,4);assert.equal(c.authority.used.familyRelief,0);assert(cared.body.includes('减免 1 钱'));
 assert(lifeReady('authority:review'),'A full season still permits reading the authority menu');
 act('status','leave');assert.equal(c.used,4,'Inspecting and leaving the menu must not add a fifth action');
 season();assert.equal(c.s,1);assert.equal(c.used,0);assert(!c.authority.errand);
 const secondMoney=c.money;take('family:guardian-child-1',a=>a.familyAct==='guardian:child-1:lu');assert.equal(c.money,secondMoney-2);assert.equal(c.authority.used.familyRelief,1);
 assert(lifeDecision('authority:review').options.find(a=>a.authorityAct==='review:print').locked,'A new season must not make the same source new evidence');
 act('review','review:stamp');assert.equal(c.trace,trace+2);
 // The credit also works through production validation when all four actions have been used.
 while(c.used<4)take('shift',a=>a.shift);
 const full=c.used;act('delegate','delegate');assert.equal(c.used,full);const fullShift=c.jobs.ink.shifts;take('shift',a=>a.shift);assert.equal(c.used,4);assert.equal(c.jobs.ink.shifts,fullShift+1);
 assert(!lifeReady('shift'),'No second free shift after the credit has been used');
 // A legitimate exchange changes legal upbringing rights, then supplies the promised introduction.
 for(const to of ['pei','rong','shen','qiu','lu','yan']){
  c=fresh();const baby=child(),blood=baby.father,appearance=JSON.stringify([baby.appearanceParent,baby.appearanceVariant]);
  know(to);const beforeIntimacy=intimacy(to),before=c.used;
  take('family:transfer-child-1',a=>a.familyAct==='exchange-transfer:child-1:'+to);
  assert.equal(c.used,before+1);assert.equal(baby.legalParentId,to);assert(baby.transferBenefitGranted);assert.equal(baby.father,blood);
  assert.equal(JSON.stringify([baby.appearanceParent,baby.appearanceVariant]),appearance);
  assert.equal(c.storyOffers[to].support,'letter');assert.equal(c.storyOffers[to].source,'child-transfer');
  assert(authorityPatrons().includes(to),'Genuine introduction rejected for '+to);
  assert.equal(authorityRead().rank,0,'Receiving a letter must not silently appoint the player');
  const result=take('authority:recommend',a=>a.authorityAct==='claim:recommend'&&a.authorityPatron===to);
  assert.equal(c.authority.patron,to);assert.equal(c.authority.rank,1);assert.equal(c.job,null);
  assert(!c.authority.rights.includes('inner-pass'));assert(!c.flags.authorityPass);assert.equal(intimacy(to),beforeIntimacy);
  assert(!result.body.includes('看过你实际办过的那件事'),'A contractual introduction must not invent past service');
  saveState();state=loadState();c=state.life;
  assert.equal(c.authority.patron,to);assert.equal(c.storyOffers[to].source,'child-transfer');assert.equal(c.children[0].transfer.status,'active');
 }
 // Training and workshop guarantees are useful resources, but are not official sponsorship.
 for(const [to,job,gain] of [['xu','ink',2],['bo','herb',2],['ji','herb',2],['luo','ink',2],['mei',null,1],['wen',null,1]]){
  c=fresh();child();know(to);const old=job?c.jobs[job].skill:c.points;
  take('family:transfer-child-1',a=>a.familyAct==='exchange-transfer:child-1:'+to);
  assert.equal(job?c.jobs[job].skill:c.points,old+gain,to+' promised training missing');
  assert(!authorityPatrons().includes(to),to+' must not gain appointment authority from craft training');
  assert(authorityClaimGate('recommend'));assert.equal(authorityRead().rank,0);assert.equal(c.job,null);
 }
 // Pure cash remains cash. A merchant is not a sponsor solely because money changed hands.
 for(const [to,gain] of [['shao',10],['he',8],['du',6]]){
  c=fresh();child(to==='he'?'shen':'he');know(to);const cash=c.money;
  take('family:transfer-child-1',a=>a.familyAct==='exchange-transfer:child-1:'+to);
  assert.equal(c.money,cash+gain);assert(!authorityPatrons().includes(to));assert.equal(authorityRead().rank,0);
 }
 // Contract buyback and amendment fees are not childcare expenses.
 for(const amend of [false,true]){
  c=fresh();c.money=40;child('shen');act('commerce','claim:commerce');act('household','household');know('he');
  take('family:transfer-child-1',a=>a.familyAct==='exchange-transfer:child-1:he');
  season();
  if(amend){
   const before=c.money;
   take('family:exchangeevent-child-1',a=>a.familyAct==='exchange-event:child-1:retain');
   assert.equal(c.money,before-2,'Contract amendment must not receive family allowance');
  }else{
   const before=c.money;
   take('family:redeem-child-1',a=>a.familyAct==='exchange-redeem:child-1');
   assert.equal(c.money,before-12,'Contract buyback must not receive family allowance');
  }
  assert.equal(c.authority.used.familyRelief,undefined);
 }
 // A business offer becomes an actual lower-cost registration, through the real romance result.
 function preparedPartner(id){
  state.life.loves={[id]:{stage:'public',memory:0,romance:{closeness:4,earned:{first:1},journey:{return:{choice:0,season:0}},contacts:[],firstSeason:0}}};
 }
 c=fresh();c.money=8;preparedPartner('he');
 take('love:he',a=>a.romanceStep==='friction'&&romanceStory('he').friction.options[a.romanceChoice].consequence?.support==='business');
 assert.equal(c.storyOffers.he.support,'business');assert.equal(authorityBusinessSponsor(),'he');
 let unchanged=JSON.stringify(c);for(let n=0;n<3;n++){authorityDecision('commerce');authorityClaimGate('commerce');authorityBusinessSponsor();}assert.equal(JSON.stringify(c),unchanged);
 const heart=intimacy('he');act('commerce','claim:commerce');assert.equal(c.money,4);assert.equal(c.authority.routes.commerce.sponsor,'he');assert.equal(c.authority.sponsor,'he');assert.equal(intimacy('he'),heart);assert.equal(c.job,null);
 saveState();state=loadState();c=state.life;assert.equal(c.authority.routes.commerce.sponsorshipSource.support,'business');
 c=fresh();c.money=7;c.storyOffers={he:{support:'business',from:'he'}};assert(authorityClaimGate('commerce'));c.money=8;assert.equal(authorityClaimGate('commerce'),'');
 state.alive.he=false;assert.equal(authorityBusinessSponsor(),null);assert(authorityClaimGate('commerce'));
 c=fresh();c.money=8;c.storyOffers={he:{support:'business',from:'he'}};c.bonds.he={step:4,like:5};assert.equal(authorityBusinessSponsor(),null);assert(authorityClaimGate('commerce'));
 // Accepting real housing opens a reversible residence choice, without moving a child or a job.
 c=fresh();c.residence='court';c.job='ink';c.jobs.ink.skill=3;child('he');preparedPartner('pei');
 take('love:pei',a=>a.romanceStep==='friction'&&romanceStory('pei').friction.options[a.romanceChoice].consequence?.support==='housing');
 assert.equal(c.storyOffers.pei.support,'housing');assert.equal(c.residence,'court');assert(authorityReady('lodging'));
 const family=JSON.stringify(c.children),job=c.job,funds=c.money,budget=c.used,close=intimacy('pei');
 unchanged=JSON.stringify(c);for(let n=0;n<3;n++){authorityDecision('lodging');authorityResidenceContext();authorityHousingOffer();}assert.equal(JSON.stringify(c),unchanged);
 act('lodging','lodging:move');assert.equal(c.residence,'prince-outer');assert.equal(c.authority.priorResidence,'court');assert.equal(c.authority.used.lodging,c.s);
 assert.equal(c.money,funds);assert.equal(c.used,budget);assert.equal(c.job,job);assert.equal(JSON.stringify(c.children),family);assert.equal(intimacy('pei'),close);assert.equal(c.authority.rank,0);assert(authorityResidenceContext().includes('王府外院客舍'));
 assert(lifeDecision('authority:lodging').options.find(a=>a.authorityAct==='lodging:move').locked);
 saveState();state=loadState();c=state.life;assert.equal(c.residence,'prince-outer');assert.equal(c.authority.priorResidence,'court');
 const savedFamily=JSON.stringify(c.children);act('lodging','lodging:return');assert.equal(c.residence,'court');assert.equal(c.job,job);assert.equal(JSON.stringify(c.children),savedFamily);assert.equal(c.authority.residenceMoves.length,2);assert.equal(c.authority.rank,0);assert.equal(c.money,funds);assert(authorityResidenceContext().includes('外院的值房'));
 assert(lifeDecision('authority:lodging').options.find(a=>a.authorityAct==='lodging:return').locked);
 c=fresh();c.storyOffers={pei:{support:'letter',from:'pei'}};assert(!authorityReady('lodging'),'An introduction is not a housing offer');
 console.log('PASS',actions,'production resolutions,real authority costs and action budgets,source-bound review,family reduction,6 contractual introductions,6 non-official training resources,3 cash offers,and save restoration');
}.toString()+')()',{console,assert,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
