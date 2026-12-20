// Verify that housing, employment, affection and investigation do not appoint or overwrite one another.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const src=names.slice(0,names.indexOf('performance.js')).concat('life-view.js','notebook.js').map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(src+'\nlet state,atTitle=false;const escapeHTML=x=>String(x);const button=String;('+function(){
 let steps=0;
 const c=()=>state.life;
 function take(k,p=()=>true){
  assert(setDecision(k),k+JSON.stringify([c().s,c().used,c().job,c().registered,c().hearing]));
  const opts=lifeOptions().options,i=typeof p==='number'?p:opts.findIndex(a=>!a.locked&&p(a));
  assert(i>=0,k);assert(resolveLife(i));steps++;
  const text=c().result?.body||'';
  assert(!/undefined|NaN/.test(text),text);
  saveState();state=loadState();
  if(inLife())afterLifeResult();
  return text;
 }
 function guest(){beginLife(baseState(),true);assert(!lifeReady('love:lu'));take('register',a=>a.guest);assert(c().registered&&!c().job);assert(lifeReady('first'))}
 function season(){if(c().used<4)take('skip');take('season',a=>a.decline)}
 beginLife(baseState(),true);take('first',1);assert.equal(c().open,'register');assert.equal(currentLifeScene().action,'register');take('register',a=>a.guest);assert(!c().flags.deferredLedger&&c().flags.openingChecked);
 guest();take('love:lu',a=>a.loveAct==='date0');assert(!c().job);assert(c().flags.deferredLedger);
 take('first',1);assert(!c().flags.deferredLedger);assert(c().flags.openingChecked);assert(!c().job);
 take('companion',a=>a.companion==='shen');
 take('love:lu',a=>a.romanceStep==='return'&&romanceStory('lu').return.options[a.romanceChoice].delta>0&&!romanceStory('lu').return.options[a.romanceChoice].tension);
 take('love:lu',a=>a.loveAct==='smalltalk:0');season();
 take('love:lu',a=>a.loveAct==='public');
 assert.equal(c().intent,'record');assert.equal(c().companion,'shen');
 assert(!JSON.stringify(currentLifeScene()).includes('undefined'));
 season();assert(!c().job);assert.equal(expectedWage(),0);
 take('job',0);assert.equal(c().job,'ink');
 take('shift');assert(expectedWage()>0);
 guest();for(let i=0;i<4;i++)season();
 assert.equal(c().s,4);assert(!c().hearing);assert(c().pendingHearings.includes('print'));
 assert(lifeReady('love:lu'));assert(!c().flags.knownPrint);
 // Merely letting time pass never grants the witness's testimony.
 assert(!caseNotes().includes('罗绾青的娘用姐姐留下的木印'));
 c().hearing='print';c().open='hearing:print';postponeHearing();assert(!c().hearing&&c().pendingHearings.includes('print'));
 c().hearing='print';take('hearing:print',a=>a.decline);assert(c().flags.knownPrint);
 while(c().s<12)season();
 assert(!/当差满三年|御史退回|四十七道刻痕/.test(c().journal.at(-1).text));
 take('cross',a=>a.continueLife);season();assert.equal(c().s,13);assert(!c().job);
 guest();delete c().weave;saveState();state=loadState();assert.equal(c().weave,2);for(let i=0;i<4;i++)season();assert(!c().hearing&&c().pendingHearings.includes('print'));
 guest();take('early',a=>a.finish==='hired');assert(state.ending);
 guest();for(let i=0;i<6;i++){if(c().used===4)season();take('site:wharf',0)}
 assert(c().money>=20);if(c().used===4)season();take('early',a=>a.finish==='free');assert(!state.ending.body.includes('身契'));
 console.log('PASS',steps,'meaningful housing, deferred evidence, independent goals, optional witnesses and free departures');
}.toString()+')()',{console,assert,localStorage:{getItem(k){return this[k]},setItem(k,v){this[k]=v}}});
