const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scripts=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1]);
const rules=scripts.slice(0,scripts.indexOf('performance.js')).filter(x=>x!=='authority.js');
const src=rules.map(x=>fs.readFileSync(x,'utf8')).join('\n')+'\n'+fs.readFileSync('authority.js','utf8');
vm.runInNewContext(src+'\nlet state;('+function(){
 let actions=0;
 function fresh(){beginLife(baseState(),true);state.life.registered=true;state.life.flags.intro=1;return state.life}
 function take(key,act){
  const d=authorityDecision(key),a=d.options.find(o=>o.authorityAct===act);
  assert(a&&!a.locked,key+' '+act+' '+a?.locked);
  recordChange(a.fx);const notes=[];recordAuthority(a,notes);actions++;
  assert(!/undefined|NaN/.test(d.body+a.text+notes.join('')));return a;
 }
 function office(){const c=fresh();c.job='ink';Object.assign(c.jobs.ink,{level:2,done:4,skill:5});c.standing=3;return c}
 let c=fresh();assert.equal(authorityRead().rank,0);assert(!authorityHas('review'));
 c.money=99;c.trace=99;
 const untouched=JSON.stringify(c);authorityClaimGate('evidence');authoritySources();authorityRead();authorityPatrons();assert.equal(JSON.stringify(c),untouched);
 assert(authorityClaimGate('office'));assert(authorityClaimGate('evidence'));
 assert(!authorityReady('review'));assert.equal(authorityRead().rank,0);
 c=office();assert.equal(authorityClaimGate('office'),'');assert.equal(authorityRead().rank,0);
 take('office','claim:office');assert.equal(c.authority.route,'office');assert.equal(c.authority.rank,1);assert.equal(c.job,'ink');assert(authorityHas('review'));
 c.money=5;take('delegate','delegate');assert.equal(c.money,3);
 const shift={shift:true,fx:{}};assert(authorityFreeAction(shift));
 assert(!authorityFreeAction({loveAct:'meet',fx:{}}));assert(!authorityFreeAction({work:true,fx:{}}));
 recordAuthority(shift,[]);assert(!authorityFreeAction(shift));assert(c.authority.errand.used);
 assert(authorityDecision('delegate').options.find(x=>x.authorityAct==='delegate').locked);
 c.s++;advanceAuthority([]);assert(!c.authority.errand);assert(!authorityFreeAction(shift));
 c.money=6;take('household','household');assert.equal(c.money,4);
 const care={familyAct:'guardian:child-1:bo',fx:{money:-3}};recordChange(care.fx);recordAuthority(care,[]);assert.equal(c.money,2);
 recordChange(care.fx);recordAuthority(care,[]);assert.equal(c.money,0);
 c.s++;c.money=3;recordChange(care.fx);recordAuthority(care,[]);assert.equal(c.money,1);
 // Wealth and a high trace counter do not invent witnessed evidence.
 assert.equal(authoritySources().length,0);assert(authorityClaimGate('evidence'));
 c.flags.knownPrint=1;const proof=JSON.stringify(c.flags);take('review','review:print');assert.equal(c.trace,1);assert.equal(JSON.stringify(c.flags),proof);
 c.s++;advanceAuthority([]);assert(authorityDecision('review').options.find(x=>x.authorityAct==='review:print').locked);
 c.flags.checkedStamp=1;take('review','review:stamp');assert.equal(c.trace,2);
 c.loves={shen:{stage:'met'}};c.money=3;
 const closeness=intimacy('shen');take('invite','invite:shen');assert(c.authority.invitations.shen.accepted);assert.equal(intimacy('shen'),closeness);assert.equal(c.money,2);
 assert(authorityDecision('invite').options.find(x=>x.authorityAct==='invite:shen').locked);
 c.s++;c.bonds.shen={step:4,like:2};take('invite','invite:shen');assert.equal(c.authority.invitations.shen.accepted,false);assert.equal(intimacy('shen'),closeness);
 Object.assign(c.jobs.ink,{level:3,done:6,skill:8});c.standing=5;take('promote','promote');assert.equal(c.authority.rank,2);assert(authorityHas('inner-pass'));assert(!authorityReady('inner'));
 take('innerpass','innerpass');assert(authorityReady('inner'));assert.equal(c.flags.authorityPass,1);
 c.s++;c.flags.fareSlip=1;const beforeFacts=JSON.stringify(c.flags);take('inner','submit:fare');assert.equal(JSON.stringify(c.flags),beforeFacts);assert(c.authority.receipts.some(x=>x.kind==='submit'&&x.source==='fare'));
 // A functioning enterprise has a cheaper registration path than money alone.
 c=fresh();c.money=16;take('commerce','claim:commerce');assert.equal(c.money,8);assert.equal(c.job,null);assert(authorityHas('delegate'));
 c=fresh();c.money=4;c.plans={clinic:{stage:'open'}};take('commerce','claim:commerce');assert.equal(c.money,0);assert.equal(c.authority.route,'commerce');
 c.money=10;c.plans.clinic.runs=2;take('promote','promote');assert.equal(c.money,0);assert.equal(c.authority.rank,2);
 // Evidence appointment follows actual testimony and leaves knowledge unchanged.
 c=fresh();c.trace=6;c.flags.knownPrint=1;const facts=JSON.stringify(c.flags);take('evidence','claim:evidence');assert.equal(c.authority.route,'evidence');assert.equal(JSON.stringify(c.flags),facts);assert(!c.job);
 // A real accepted introduction works before romance becomes intimate.
 c=fresh();c.storyOffers={rong:{support:'letter',from:'rong',season:0}};assert(authorityPatrons().includes('rong'));
 const relation=JSON.stringify(c.loves||{});const claim=authorityDecision('recommend').options.find(x=>x.authorityPatron==='rong');assert(claim&&!claim.locked);
 recordChange(claim.fx);recordAuthority(claim,[]);actions++;assert.equal(c.authority.patron,'rong');assert.equal(JSON.stringify(c.loves||{}),relation);assert.equal(c.job,null);
 c.money=16;take('commerce','claim:commerce');assert(authorityHas('delegate'));take('recommend','select:recommend');assert.equal(c.authority.route,'recommend');assert(c.authority.routes.commerce);
 for(const id of ['rong','shen','shao','qiu'])assert(authorityContext(id).length>10);
 saveState();state=loadState();migrateAuthority();assert(state.life.authority.routes.commerce);assert(state.life.authority.rights.includes('courtesy'));
 const old=JSON.stringify(state.life.authority);migrateAuthority();assert.equal(JSON.stringify(state.life.authority),old);
 console.log('PASS',actions,'authority operations,4 elective routes,delegation,real family refund,source-bound review,real invitations,limited inner access,multi-route switching,and save migration');
}.toString()+')()',{console,assert,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
