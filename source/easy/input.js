let state=loadState(),atTitle=false,draft=baseState(),busy=false,soundOn=true;
const soundPreference='yanhui-easy-sound';
try{soundOn=localStorage.getItem(soundPreference)!=='off'}catch{}
const systemMotion=matchMedia('(prefers-reduced-motion: reduce)');
let motion=!systemMotion.matches;
function settings(){
 sheet('设置',button('sound',soundOn?'关闭音乐与环境音':'开启音乐与环境音',soundOn?'sound':'quiet','row')+button('motion',motion?'停用动态效果':'启用动态效果','moon','row')+
 button('type',document.body.classList.contains('large')?'恢复字号':'放大正文','brush','row')+
 button('guide','数值怎么看','book','row')+button('coaching',coaching?'关闭新手引导':'开启新手引导','eye','row')+button('help','重看玩法说明','scroll','row')+
 button('bookmarks','书签 · 另存与重读','scroll','row')+
 (state.started&&!atTitle?button('title','回到题页','book','row')+button('restart','另启新局','scroll','row'):'')+
 '<p>进度自动保存在本机浏览器。'+(storageFailed?'本次保存失败。':'')+'</p>');
}
let lastSound='';
function syncSoundScene(){
 if(!window.yanSound)return;
 const c=state.life,phase=atTitle||!state.started?'cover':state.ending?'ending':inLife()?'life':'night';
 const summary={place:stage.dataset.scene,season:phase==='life'?c.s%4:0,period:phase==='life'?(c.used<=1?0:c.used===2?1:2):2,phase};
 const token=JSON.stringify(summary);
 if(lastSound===token)return;
 lastSound=token;window.yanSound.scene(summary);
}
document.addEventListener('DOMContentLoaded',syncSoundScene,{once:true});
function ambience(){
 soundOn=!soundOn;
 try{localStorage.setItem(soundPreference,soundOn?'on':'off')}catch{}
 syncSoundScene();window.yanSound?.setEnabled(soundOn);
 const toolbar=app.querySelector('.tools');if(toolbar)toolbar.outerHTML=toolsBar();
 if(folio.open)settings();
}
function commit(){saveState();render();weather();syncSoundScene()}
function go(){
 folio.close(); window.scrollTo(0,0);commit();
 app.querySelector('.vermilion')?.focus({preventScroll:true});
}
folio.addEventListener('input',({target:t})=>{
 if(!t.name)return;
 draft[t.name]=t.value;
 if(t.tagName==='SELECT')folio.querySelector('[data-note="'+t.name+'"]').textContent=({origin:ORIGINS,goal:GOALS})[t.name][t.value].detail;
});
folio.addEventListener('submit',e=>{e.preventDefault();folio.querySelector('[data-do=start]')?.click()});
folio.addEventListener('cancel',e=>{if(guideOrigin){e.preventDefault();returnFromGuide()}else if(busy)e.preventDefault()});
document.addEventListener('click',e=>{
 if(busy)return;
 const b=e.target.closest('[data-do]');
 if(!b){
  const number=e.target.closest('#folio dl.changes>div,#folio dl.figures>div');
  if(number){showGuide(number.querySelector('dt')?.textContent);return}
  if(e.target===folio){const r=folio.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)guideOrigin?returnFromGuide():folio.close()}
  return;
 }
 if(!folio.open){const r=b.getBoundingClientRect();folio.style.setProperty('--source',((r.left+r.width/2)/innerWidth*100)+'% '+((r.top+r.height/2)/innerHeight*100)+'%')}
 const {do:action,key,index}=b.dataset;
 switch(action){
  case 'sound':ambience();break;
  case 'settings':settings();break;
  case 'guide':showGuide(b.dataset.topic);break;
  case 'guide-back':returnFromGuide();break;
  case 'coaching':toggleCoaching();break;
  case 'ask':if(rememberQuestion(key))saveState();break;
  case 'bookmarks':bookmarkSheet();break;
  case 'slot':bookmarkSheet(+index);break;
  case 'preserve':bookmarkSheet(+index,writeBookmark(+index)?'已把这一刻夹进书里。':'保存失败。浏览器的本机存储不可用或已满。');break;
  case 'recall':{
   const file=readBookmark(+index);
   if(!file){bookmarkSheet(+index,'没有读到这枚书签。');break}
   state=file;atTitle=false;go();
   if(inLife()&&state.life.result)showLifeEvent();
   else if(inLife()&&state.life.open&&state.life.open!=='first')showLifeEvent();
   else if(state.eventModal.phase==='result')showEvent();
   break;
  }
  case 'motion':motion=!motion;weather();settings();break;
  case 'type':document.body.classList.toggle('large');settings();break;
  case 'close':folio.close();break;
  case 'title':atTitle=true;go();break;
  case 'resume':atTitle=false;go();if(inLife()&&(state.life.open||state.life.result))showLifeEvent();if(state.eventModal.phase==='result')showEvent();break;
  case 'help':sheet('刚开始怎么玩？','<h4>你为何来京？</h4><p>你从北渠来认领姐姐的遗物，账房却说，报丧后她仍在领钱。尚宫病休，外院争位。点「留下，选条出路」可直接争掌事，也可先约人、当差或核对领钱簿。客居不必入职，喜欢的人也可以慢慢认识。</p><h4>想和谁见面？</h4><p>在「约会」里选人，先看邀约，答应才用行动。「约别人」随时换人，已有关系会保留。做任务时也会在路上偶遇，对方来做什么会说明白，停留或先走都由你决定。</p><h4>感情如何推进？</h4><p>普通好感和恋爱亲密度分开。新的约会、共同经历、说开分歧会增进亲密度，重复闲聊不会刷分。先了解对方的顾虑，再确认关系，往后才有主动亲近、共同生活和孩子。</p><h4>日子不会因剧情收束而重开</h4><p>每季可做 4 件事，没当差就不领工钱，仍能约会。孩子会随季节长大，也能再添孩子。某段故事有了着落后，点「继续这段生活」即可保留当前家人、营生与未办完的事。</p>'+guideButton()+primary('close','知道了'));break;
  case 'restart':sheet('另启新局','<p>开始新局时将覆盖本局进度，已收录的结局保留。</p>'+primary('fresh','重新定身世')+button('close','保留本局','','alt'));break;
  case 'fresh':draft=baseState();setup();break;
  case 'setup':setup();break;
  case 'start':beginLife(folio.open?draft:baseState(),true);atTitle=false;go();break;
  case 'short':newGame(draft);atTitle=false;go();break;
  case 'life':lifeClick(key);break;
  case 'family-name-save':if(renameFamilyChild(key,document.getElementById('family-name')?.value)){saveState();lifeClick('family:child:'+key)}break;
  case 'life-continue':if(continueLifeStory()){atTitle=false;commit();go()}break;
  case 'token-buy':if(inLife()&&tokenBuy(key)){commit();dateBox()}break;
  case 'court-stay':if(inLife()&&stayForCall()){saveState();showLifeEvent()}break;
  case 'date-pick':if(inLife()&&advanceDate(Number(index))){saveState();showLifeEvent()}break;
  case 'life-pick':{
   if(!inLife()||!state.life.open||state.life.result)break;
   busy=true;b.classList.add('picked');
   setTimeout(()=>{
    busy=false;
    if(!resolveLife(Number(index)))return;
    if(!inLife()){if(state.ending)rememberEnding();go();return}
    commit();showLifeEvent();
   },motion?240:0);
   break;
  }
  case 'life-another':if(inLife()&&state.life.result&&nextStep()){afterLifeResult();commit();romanceSheet()}break;
  case 'life-change':{
   if(inLife()&&state.life.result&&nextStep()){const target=nextStep().key==='menu'?'intentions':'menu';afterLifeResult();commit();lifeClick(target)}
   break;
  }
  case 'life-follow':{
   if(!inLife()||!state.life.result)break;
   const step=nextStep();
   if(!step)break;
   afterLifeResult();
   if(state.life.easy){commit();lifeClick(step.key);break}
   if(!state.life.open)setDecision(step.key);
   commit();
   if(state.life.open)showLifeEvent();else folio.close();
   break;
  }
  case 'life-next':afterLifeResult();go();if(state.life.open)showLifeEvent();break;
  case 'campaign':sheet('三年篇','<p>从尚宫病休那年春天开始。新开局会替换旧进度，已经收录的结局保留。</p>'+primary('fresh','自定身世')+button('close','保留本局','','alt'));break;
  case 'event':showEvent();break;
  case 'choose':
   if(state.eventModal.phase!=='reading')break;
   busy=true;b.classList.add('picked');
   setTimeout(()=>{busy=false;chooseAction(+index);commit();showEvent()},motion?250:0);break;
  case 'continue':continueEvent();if(state.scene==='ending')rememberEnding();go();break;
  case 'explore':explore();break;
  case 'probe':{
   const n=sceneExplorationEntries().find(a=>a.id===key);
   if(!n||state.eventModal.phase!=='reading')break;
   if(!nodeExplored(state.scene,key)){
    if(!state.actionPoints)break;
    exploreCurrent(key);commit();
   }
   const rec=state.history.find(h=>h.scene===state.scene&&h.title===n.title);
   sheet(n.title,`<p>${escapeHTML(rec?.text||n.hint)}</p><small>本幕还可探查 ${state.actionPoints} 次${availableActions().length===5?"　·　已解锁新回应":""}</small>`+primary('event','回去回应')+button('explore',state.actionPoints?'继续探查':'回看发现','','alt'),'decision result','explore');break;
  }
  case 'speaker':if(state.life)contactSheet(SCENES[state.scene].npc);else roster(SCENES[state.scene].npc);break;
  case 'person':roster(key);folio.querySelector('[aria-pressed=true]').focus({preventScroll:true});break;
  case 'roster':roster(SCENES[state.scene]?.npc);break;
  case 'clues':case 'log':case 'fates':records(action);break;
 }
});
document.addEventListener('error',e=>{
 const t=e.target;
 if(t.tagName!=='IMG')return;
 if(t.classList.contains('cast')&&!t.dataset.retry){
  if(outerPortraits.has(stage.dataset.face)){t.hidden=true;return}
  t.dataset.retry='1';t.src=portraitSrc(stage.dataset.face||SCENES[state.scene]?.npc||'rong');t.classList.add('backup');
 }else if(t.closest('h1')){t.replaceWith(t.alt)}
 else t.hidden=true;
},true);
const canvas=document.querySelector('#weather'),ctx=canvas.getContext('2d');
let raf,lastFrame=0;
const drops=Array.from({length:150},()=>[Math.random(),Math.random(),Math.random()]);
function draw(t){
 raf=requestAnimationFrame(draw);
 if(t-lastFrame<32)return;
 lastFrame=t;
 const w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);
 if(['ledger','council','witness','archive-vault','seal'].includes(stage.dataset.scene))return;
 ctx.strokeStyle='rgba(206,228,247,.18)';ctx.lineWidth=.75;ctx.beginPath();
 for(const [x,y,z] of drops.slice(0,Math.min(150,Math.round(w/6)))){
  const py=((y+t*(.00038+.00048*z))%1)*(h+38)-19;
  const px=x*(w+80)-py*.08;
  ctx.moveTo(px,py);ctx.lineTo(px-1-z,py+7+14*z);
 }
 ctx.stroke();
}
function weather(){
 cancelAnimationFrame(raf);
 canvas.width=innerWidth;canvas.height=innerHeight;
 document.body.classList.toggle('still',!motion);
 weatherLife();
 if(motion&&!document.hidden&&ctx&&(!inLife()||atTitle))raf=requestAnimationFrame(draw);
}
window.addEventListener('resize',weather);
document.addEventListener('visibilitychange',weather);
systemMotion.addEventListener('change',()=>{motion=!systemMotion.matches;weather()});
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!motion||folio.open)return;
 stage.style.setProperty('--pan',(e.clientX/innerWidth-.5)*12+'px');
});
if(state.eventModal?.phase==='closed'&&state.started&&state.scene!=='ending')state.eventModal.phase='reading';
render();weather();
if(state.started&&state.eventModal?.phase==='result')showEvent();
if(inLife()&&(state.life.result||state.life.open&&state.life.open!=='first'))showLifeEvent();
folio.addEventListener('close',()=>{
 if(!folio.open&&!atTitle&&inLife()&&state.life.easy&&state.life.result&&(nextStep()||state.life.used===4||!state.life.registered&&!state.life.job)){
  afterLifeResult();commit();return;
 }
 if(!folio.open&&inLife()&&!state.life.result&&state.life.open&&!(state.life.easy?['first','cross']:['first','season','cross']).includes(state.life.open)){
  state.life.open=null;state.life.fromSite=null;saveState();
  if(!atTitle){renderLife();syncSoundScene()}
 }
});
