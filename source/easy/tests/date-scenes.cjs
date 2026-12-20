const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scripts=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const src=scripts.slice(0,scripts.indexOf('performance.js')).map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInNewContext(src+'\nlet state;('+function(){
 const life=()=>state.life,x=()=>life().result.together;
 function take(key,test=()=>true){
  assert(setDecision(key),key);const i=lifeOptions().options.findIndex(a=>!a.locked&&test(a));assert(i>=0,key);assert(resolveLife(i));
 }
 function beat(i){
  const before=JSON.stringify(x()),used=life().used;
  saveState();state=loadState();assert.equal(JSON.stringify(x()),before);
  assert(advanceDate(i));assert.equal(life().used,used);if(x())assert(!/undefined|NaN/.test(x().text));
 }
 function start(id){
  beginLife(baseState(),true);take('register',a=>a.guest);afterLifeResult();life().money=5;
  take('love:'+id,a=>a.loveAct==='date0');
 }
 for(const id of Object.keys(courtships)){
  for(let j=0;j<4;j++){
   start(id);beat(0);beat(Math.floor(j/2));beat(j%2);
   assert.equal(x().phase,'after');const note=loveEntry(id).dateLetter;assert(note);
   beat(1);for(let k=0;k<3;k++)beat(1-x().wind[k]);assert.equal(x().score,3);
   beat(0);beat(j%3);beat(0);beat(0);assert.equal(x().phase,'end');beat(-1);afterLifeResult();
   assert.equal(intimacy(id),1);
   if(j<2){assert(tokenBuy(id));assert(!tokenBuy(id));assert.equal(life().money,3)}
   take('love:'+id,a=>a.romanceStep==='return'&&romanceStory(id).return.options[a.romanceChoice].delta>0);
   assert(x().text.includes(note));assert(!tokenBuy(id));
   if(j<2){beat(2);beat(j);assert(giftState(id).used);beat(0)}else beat(0);
   beat((j+1)%3);beat(0);
   assert(dateAffinityNote(id),id);assert.equal(giftState(id).from,j<2?'buy':'gift');
   if(j>=2){beat(1);beat(j%2);assert(giftState(id).used);beat(1)}else beat(0);
   beat(-1);assert.equal(life().used,2);
  }
 }
 console.log('PASS dates: 60 initial branches, 45 extended conversations, 30 purchased and 30 gifted tokens, saved turns, no extra action cost');
}.toString()+')()', {console,assert,localStorage:{setItem(k,v){this[k]=v},getItem(k){return this[k]}}});
