// Production actions prove that giving up upbringing rights grants real resources once.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
assert(files.includes('family-exchange.js'));
const source=files.slice(0,files.indexOf('performance.js')).concat('life-view.js').map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(source+'\nlet state,atTitle=false;('+function(){
 let n=0;
 const c=()=>state.life,child=()=>familyChildren()[0];
 function take(key,p=()=>true){
  assert(setDecision(key),key+' '+JSON.stringify([c().s,c().used]));
  const i=lifeOptions().options.findIndex(o=>!o.locked&&p(o));assert(i>=0,key+' '+lifeOptions().options.map(x=>x.title+' '+x.locked));
  assert(resolveLife(i));n++;saveState();state=loadState();if(inLife())afterLifeResult();
 }
 function season(){if(c().used<4)take('skip');take('season',a=>a.decline);if(c().hearing)take('hearing:'+c().hearing,a=>a.decline)}
 function room(){if(c().used===4)season()}
 function pick(key,act){room();take(key,a=>a.familyAct===act)}
 function capture(name){assert(!c().result&&!c().open&&c().used<4);if(makeExchangeFixtures)exchangeFixture(name,JSON.stringify(state))}
 function fresh(parent='wen'){
  beginLife(baseState(),true);take('register',a=>a.guest);c().extended=true;c().money=40;c().loves={};
  for(const id of Object.keys(courtships)){c().loves[id]={stage:'private',plan:true,open:true,romance:{closeness:8,earned:{},journey:{},contacts:[{source:'fixture',type:'close'}],firstSeason:0}};c().bonds[id]={step:3,like:8}}
  pick('family:adopt','adopt:'+parent);return child().id;
 }
 function give(to){const uid=child().id;pick('family:transfer-'+uid,'exchange-transfer:'+uid+':'+to);return child()}
 for(const [to,offer] of Object.entries(childTransferOffers)){
  const uid=fresh(to==='wen'?'mei':'wen'),before=c().money,points=c().points,skill=offer.office?c().jobs[offer.office].skill:0;
  const d=familyDecision('transfer-'+uid),o=d.options.find(a=>a.familyAct==='exchange-transfer:'+uid+':'+to);
  assert(d.body.length>=200);assert(o.text.length>=120);const face=childPortraitSrc(child()),source=child().source,parent=child().parentId;
  give(to);assert.equal(child().transfer.to,to);assert.equal(child().legalParentId,to);assert.equal(child().custody.mode,'adopted-out');assert.equal(child().source,source);assert.equal(child().parentId,parent);assert.equal(childPortraitSrc(child()),face);
  assert.equal(c().money,before+(offer.resource==='money'?offer.amount:0));
  if(offer.resource==='letter')assert.equal(c().stock.letter,1);
  if(offer.resource==='training')assert.equal(c().jobs[offer.office].skill,skill+offer.amount);
  if(offer.resource==='points')assert.equal(c().points,points+offer.amount);
  if(offer.support==='letter'){assert.equal(c().storyOffers[to].support,'letter');assert(authorityPatrons().includes(to))}
  for(const key of ['guardian','return','visit','career','bring','care','growth','gift','rename'])assert(!familyReady(key+'-'+uid),key);
  assert(!renameFamilyChild(uid,'换个名字'));assert(!familyReady('transfer-'+uid));
  const html=childSheetHTML(uid);assert(html.includes('收养契'));assert(!html.includes('另选一位照料人'));assert(!html.includes('下回当差带'));assert(!html.includes('和'+childName(child())+'商量学业或职业'));
  const saved=JSON.stringify(child().transfer);saveState();state=loadState();assert.equal(JSON.stringify(child().transfer),saved);
 }
 // Cash is granted once. An unaffordable redemption cannot resolve or alter the contract.
 let uid=fresh();give('shao');const price=child().transfer.redeemCost,identity=child().id,face=childPortraitSrc(child());
 c().money=0;assert(setDecision('family:redeem-'+uid));let opts=lifeOptions().options,i=opts.findIndex(x=>x.familyAct==='exchange-redeem:'+uid);assert(opts[i].locked);assert(!resolveLife(i));assert.equal(child().transfer.status,'active');assert.equal(c().money,0);c().open=null;
 c().money=price+5;pick('family:redeem-'+uid,'exchange-redeem:'+uid);assert.equal(c().money,5);assert.equal(child().transfer.status,'redeemed');assert.equal(child().id,identity);assert.equal(childPortraitSrc(child()),face);assert.equal(child().legalParentId,'self');assert(familyCanControlChild(child()));assert(!familyReady('transfer-'+uid));
 // A real letter can acquire the existing authority route. Redemption is not a childcare refund.
 uid=fresh();give('pei');room();take('authority:recommend',a=>a.authorityPatron==='pei');assert.equal(c().authority.route,'recommend');assert.equal(c().authority.patron,'pei');assert.equal(c().job,null);
 room();take('authority:household',a=>a.authorityAct==='household');assert(c().authority.household);room();const exact=child().transfer.redeemCost;c().money=exact+4;pick('family:redeem-'+uid,'exchange-redeem:'+uid);assert.equal(c().money,4);
 // A craftsman's introduction gives skill resources, without creating an official appointment.
 uid=fresh('mei');c().bonds.wen={step:0,like:0};delete c().loves.wen;assert(familyExchangeTargetGate(child(),'wen'));
 c().bonds.wen={step:1,like:1};give('wen');assert.equal(c().storyOffers.wen.support,'points');assert(!authorityPatrons().includes('wen'));assert.equal(c().job,null);
 // Adult offspring, the birth father, and an existing adopting parent are not new transfer offers.
 uid=fresh();c().s=child().birthSeason+72;normaliseFamily();assert(!familyReady('transfer-'+uid));
 uid=fresh();assert(familyExchangeTargetGate(child(),'wen'));assert(!familyDecision('transfer-'+uid).options.some(x=>x.familyAct==='exchange-transfer:'+uid+':wen'));
 fresh();c().children=[];c().family={father:'qiu',start:0,born:true,told:'qiu'};c().s=3;normaliseFamily();uid=child().id;assert(familyExchangeTargetGate(child(),'qiu'));
 pick('family:guardian-'+uid,'guardian:'+uid+':he');assert(familyExchangeTargetGate(child(),'he'));
 // A known father reacts to an undisclosed contract according to his actual interests.
 function born(father){fresh();c().children=[];c().family={father,start:0,born:true,told:father};c().s=3;normaliseFamily();return child().id}
 uid=born('qiu');give('shao');const prior=intimacy('qiu');season();assert.equal(intimacy('qiu'),prior-2);assert.equal(child().transfer.fatherReaction.supportive,false);
 uid=born('pei');give('rong');const political=intimacy('pei');season();assert.equal(intimacy('pei'),political+1);assert.equal(child().transfer.fatherReaction.supportive,true);
 uid=born('yan');pick('family:transfer-'+uid,'exchange-notice:'+uid);give('shao');season();assert(!child().transfer.fatherReaction);
 // A real contract creates a later naming event, which changes the legal record only.
 uid=fresh();give('pei');season();assert(familyReady('exchangeevent-'+uid));const oldName=childName(child()),originalFace=childPortraitSrc(child());pick('family:exchangeevent-'+uid,'exchange-event:'+uid+':accept');assert.equal(childName(child()),oldName);assert.equal(child().legalName,'裴'+oldName);assert.equal(child().transfer.status,'active');assert.equal(childPortraitSrc(child()),originalFace);
 capture('exchange-active');
 // An estate keeps the active agreement. Death cannot bypass a redemption fee.
 state.alive.pei=false;season();assert.equal(child().transfer.status,'active');assert.equal(child().custody.mode,'adopted-out');assert.equal(child().legalParentId,'pei');assert(familyDecision('redeem-'+uid).body.includes('经手人'));
 // A legacy contract missing service or custody containers is normalised without granting again.
 const receipt=JSON.stringify(child().transfer);delete c().jobs;delete c().stock;delete child().custody;normaliseFamily();assert(c().jobs.ink);assert.equal(child().custody.mode,'adopted-out');assert.equal(JSON.stringify(child().transfer),receipt);assert(child().transferBenefitGranted);
 uid=fresh();give('pei');capture('exchange-active');season();capture('exchange-followup');const redeemPrice=child().transfer.redeemCost,priorMoney=c().money;pick('family:redeem-'+uid,'exchange-redeem:'+uid);assert.equal(c().money,priorMoney-redeemPrice);capture('exchange-redeem');
 // Upbringing control expires at adulthood through actual season changes, never by a permanent price.
 uid=fresh();give('rong');const parent=child().parentId,original=childPortraitSrc(child()).split('/').slice(0,-1).join('/');
 for(let s=0;s<72;s++)season();assert.equal(childAgeSeasons(child()),72);assert.equal(child().transfer.status,'grown');assert.equal(child().transfer.grownAt,child().birthSeason+72);assert.equal(child().legalParentId,'rong');assert.equal(child().parentId,parent);assert.equal(childPortraitSrc(child()).split('/').slice(0,-1).join('/'),original);
 assert(!familyReady('redeem-'+uid));assert(!familyReady('transfer-'+uid));assert(familyCanControlChild(child()));assert(familyExchangeEnding(child()).includes('无须再交钱赎回'));
 saveState();state=loadState();assert.equal(child().transfer.status,'grown');capture('exchange-grown');
 console.log('PASS',n,'production actions; real exchange resources, authority letters, relinquished control, paid redemption, single settlement, naming, fathers and legacy contracts');
}.toString()+')()',{console,assert,localStorage:{getItem(k){return this[k]},setItem(k,v){this[k]=v}},button:(a,l,i,k,at)=>'<button '+(at||'')+'>'+l+'</button>',Math:Object.assign(Object.create(Math),{random:()=>0}),makeExchangeFixtures:!!process.env.FIXTURES,exchangeFixture:(n,data)=>{fs.mkdirSync('output/family-fixtures',{recursive:true});fs.writeFileSync('output/family-fixtures/'+n+'.json',data)}});
