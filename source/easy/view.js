function portraitSrc(id) { return hasPerformance(id)?performanceSrc(id,'neutral'):''; }
const SCENE_ART = {
  arrival: `<svg viewBox="0 0 640 180" role="img" aria-label="铜镜长廊"><defs><linearGradient id="a" x1="0" x2="1"><stop stop-color="#d95b4e" stop-opacity=".28"/><stop offset="1" stop-color="#7ec6b1" stop-opacity=".06"/></linearGradient></defs><rect width="640" height="180" fill="url(#a)"/><g fill="none" stroke="#e9e2d3" stroke-opacity=".42"><path d="M40 180V72c0-35 22-55 54-55s54 20 54 55v108M166 180V72c0-35 22-55 54-55s54 20 54 55v108M292 180V72c0-35 22-55 54-55s54 20 54 55v108"/><path d="M388 150c62-28 118-28 212 12" stroke="#d95b4e" stroke-opacity=".7"/><circle cx="514" cy="45" r="23" stroke="#e2b66c"/><path d="M503 45h22M514 34v22" stroke="#e2b66c"/></g><path d="M0 160c88-28 146-28 236 2s170 32 260 0 100-22 144-5v23H0z" fill="#0d1014" fill-opacity=".55"/></svg>`,
  ledger: `<svg viewBox="0 0 640 180" role="img" aria-label="缺页账册"><defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e2b66c" stop-opacity=".24"/><stop offset="1" stop-color="#0d1014" stop-opacity="0"/></linearGradient></defs><rect width="640" height="180" fill="url(#b)"/><g fill="#e9e2d3" fill-opacity=".08" stroke="#e9e2d3" stroke-opacity=".42"><path d="M94 28h202l34 22v106H94z"/><path d="M296 28v22h34M330 50H128v106h202"/><path d="M130 74h166M130 96h134M130 118h90"/><path d="M402 26h112l30 22v108H402z"/><path d="M514 26v22h30M434 72h86M434 98h58M434 124h33" stroke="#d95b4e"/></g><circle cx="512" cy="124" r="17" fill="none" stroke="#d95b4e" stroke-opacity=".75"/><path d="M502 124l7 7 14-17" fill="none" stroke="#d95b4e"/></svg>`,
  'rain-platform': `<svg viewBox="0 0 640 180" role="img" aria-label="听雨台"><defs><linearGradient id="c" x1="0" x2="1"><stop stop-color="#7ec6b1" stop-opacity=".15"/><stop offset="1" stop-color="#0d1014"/></linearGradient></defs><rect width="640" height="180" fill="url(#c)"/><g stroke="#7ec6b1" stroke-opacity=".52" fill="none"><path d="M45 32c42 18 42 54 0 72M98 22c42 18 42 54 0 72M151 12c42 18 42 54 0 72"/><path d="M0 144c98-26 182-26 278 0s170 22 362-3" stroke="#e9e2d3" stroke-opacity=".34"/><path d="M372 32v108M406 32v108M440 32v108"/><path d="M354 32h104M354 48h104"/></g><circle cx="526" cy="78" r="30" fill="none" stroke="#e2b66c" stroke-opacity=".6"/><path d="M510 78h32M526 62v32" stroke="#e2b66c"/></svg>`,
  'water-gate': `<svg viewBox="0 0 640 180" role="img" aria-label="北水门"><defs><linearGradient id="d" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#0d1014"/><stop offset=".55" stop-color="#7ec6b1" stop-opacity=".17"/><stop offset="1" stop-color="#d95b4e" stop-opacity=".12"/></linearGradient></defs><rect width="640" height="180" fill="url(#d)"/><g fill="none" stroke="#e9e2d3" stroke-opacity=".48"><path d="M84 180V58c0-30 22-52 52-52s52 22 52 52v122M270 180V58c0-30 22-52 52-52s52 22 52 52v122"/><path d="M84 72h238M84 97h238M84 122h238"/><circle cx="450" cy="92" r="34" stroke="#e2b66c"/><path d="M450 58v68M416 92h68M427 69l46 46M473 69l-46 46" stroke="#e2b66c"/><path d="M370 166c70-18 139-18 270 2" stroke="#7ec6b1"/></g></svg>`,
  council: `<svg viewBox="0 0 640 180" role="img" aria-label="小朝会"><defs><radialGradient id="e"><stop stop-color="#d95b4e" stop-opacity=".28"/><stop offset="1" stop-color="#0d1014" stop-opacity="0"/></radialGradient></defs><rect width="640" height="180" fill="url(#e)"/><g fill="none" stroke="#e9e2d3" stroke-opacity=".42"><ellipse cx="320" cy="116" rx="212" ry="42"/><ellipse cx="320" cy="116" rx="150" ry="25"/><path d="M108 112V56M170 94V44M232 80V34M408 80V34M470 94V44M532 112V56"/><circle cx="320" cy="64" r="24" stroke="#e2b66c"/><path d="M306 64h28M320 50v28" stroke="#e2b66c"/></g><path d="M0 166c90-14 174-14 256 0s180 14 384-3v17H0z" fill="#0d1014" fill-opacity=".54"/></svg>`,
  'archive-vault': `<svg viewBox="0 0 640 180" role="img" aria-label="封印库"><g fill="none" stroke="#e2b66c" stroke-opacity=".28"><path d="M90 170V48h460v122M128 48V24h384v24M170 170V82h90v88M380 170V82h90v88"/><path d="M288 50v120M352 50v120" stroke="#83d5c1" stroke-opacity=".18"/></g></svg>`
};
const SCENE_PHOTO = {
  arrival: 'assets/generated/scenes/scene-arrival.webp',
  ledger: 'assets/generated/scenes/scene-ledger.webp',
  'rain-platform': 'assets/generated/scenes/scene-rain.webp',
  'water-gate': 'assets/generated/scenes/scene-water.webp',
  'archive-vault': 'assets/generated/scenes/vault.webp',
  council: 'assets/generated/scenes/scene-council.webp',
};
const app=document.querySelector('#app'),stage=document.querySelector('#stage'),folio=document.querySelector('#folio');
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iconPaths={
 sound:'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
 quiet:'M3 9h4l5-5v16l-5-5H3z M16 10l5 5m0-5l-5 5',
 settings:'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M7 6a2 2 0 1 1 4 0a2 2 0 1 1-4 0M13 12a2 2 0 1 1 4 0a2 2 0 1 1-4 0M7 18a2 2 0 1 1 4 0a2 2 0 1 1-4 0',
 people:'M3 20h18M4 18c0-4 3-4 5-6V9a4 4 0 0 1 0-5q3-4 6 0a4 4 0 0 1 0 5v3c2 2 5 2 5 6M8 13l5 6m-2-2l5-4M6 5h12',
 scroll:'M4 3h15q4 0 2 4h-3M4 3q2 0 2 2v12h12V5q0-2 2-2M6 17H2v1q0 3 3 3h11q3 0 2-4M9 8h6m-6 4h5',
 brush:'M3 21q1-1 1-4t5-4L19 3q3-2 2 1L12 15q0 5-9 6M9 13l3 2',
 close:'M5 5l14 14M5 19L19 5', back:'M14 5l-7 7 7 7M7 12h14',
 eye:'M2 12Q12-2 22 12Q12 26 2 12zM9 12a3 3 0 1 1 6 0a3 3 0 1 1-6 0',
 moon:'M19 16A9 9 0 0 1 9 3a9 9 0 1 0 10 13M17 3v7m-3.5-3.5h7',
 book:'M2 5Q7 3 12 6Q17 3 22 5V19Q17 17 12 20Q7 17 2 19ZM12 6V20',
};
function icon(name){return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${iconPaths[name]}"/></svg>`;}
function button(action,label,symbol='',cls='',attr=''){
 return `<button type="button" class="${cls}" data-do="${action}" ${attr}>${symbol?icon(symbol):''}${label}</button>`;
}
function primary(action,label){return button(action,`<span>${label}</span>`,'','vermilion')}
function toolsBar(){
 return `<div class="tools">${button('sound','',soundOn?'sound':'quiet','disc',`aria-label="${soundOn?'关闭':'开启'}音乐与环境音" aria-pressed="${soundOn}"`)}${button('settings','','settings','disc','aria-label="设置"')}</div>`;
}
const backdrops={...SCENE_PHOTO,arrival:'assets/generated/scenes/hero-frost-canal.webp',witness:SCENE_PHOTO.council,ferry:SCENE_PHOTO['water-gate'],seal:SCENE_PHOTO.ledger,ending:'assets/generated/scenes/hero-frost-canal.webp'};
for(const id of Object.keys(courtVoices))backdrops['place-'+id]='assets/places5/'+id+'.webp';
const rankScenes=new Set((document.head.dataset.courtArt||'').split(' ').filter(Boolean));
for(const id of rankScenes)backdrops['place-'+id]='assets/places5/'+id+'.webp';
function rankScene(key,otherwise='council'){return rankScenes.has(key)?'place-'+key:otherwise}
const chap=['壹','贰','叁','肆','伍','陆','柒'];
const hours=['初更','二更','二更末','三更','四更','五更','破晓'];
function scenery(key,face=key==='cover'?'rong':SCENES[key]?.npc){
 const srcFace=face?performanceSrc(face,moodFor(face)):'';
 if(stage.dataset.scene===key&&stage.dataset.look===srcFace)return;
 // Keep the last decoded pose of this speaker while the next one downloads.
 const prior=face&&stage.dataset.face===face?stage.querySelector('img.cast'):null;
 const preview=prior?.naturalWidth?prior.getAttribute('src'):prior?.dataset.preview;
 stage.dataset.scene=key;stage.dataset.look=srcFace;stage.dataset.face=face||'';
 const src=key==='cover'?SCENE_PHOTO.arrival:backdrops[key]||backdrops.arrival;
 stage.innerHTML=`<div class="fallback">${SCENE_ART[key]||SCENE_ART.arrival}</div><img class="background" alt="" src="${src}">${face?`<img class="cast" alt="" fetchpriority="high" src="${srcFace}">`:''}<div class="wash"></div>`;
 if(preview&&preview!==srcFace){
  const current=stage.querySelector('img.cast');
  if(!current.complete){
   current.dataset.preview=preview;
   current.style.aspectRatio='auto 2 / 3';
   current.style.background='url("'+preview+'") center / contain no-repeat';
   current.addEventListener('load',()=>{
    current.style.removeProperty('background');
    current.style.removeProperty('aspect-ratio');
    delete current.dataset.preview;
   },{once:true});
  }
 }
}
const preloaded=new Map();
function render(){
 const cover=!state.started||atTitle;
 document.querySelector('#notice').textContent=storageFailed?'浏览器无法保存，刷新会丢失本局':'';
 if(!cover&&inLife()){renderLife();return}
 window.setAtmosphere({enabled:false});
 const key=cover?'cover':state.scene;
 scenery(key);
 if (!cover&&!navigator.connection?.saveData) {
  const nextKey=cover?'arrival':state.eventModal.nextScene!==state.scene?state.eventModal.nextScene:Object.keys(SCENES)[state.turn];
  const face=SCENES[nextKey]?.npc;
  [backdrops[nextKey],face&&performanceSrc(face,moodFor(face)),SCENES[key]&&portraitSrc(SCENES[key].npc)].filter(Boolean).forEach(src=>{
    if(!preloaded.has(src)){const im=new Image();im.src=src;preloaded.set(src,im)}
  });
 }
 document.body.dataset.mode=cover?'cover':key==='ending'?'ending':'play';
 const item=SCENES[key],e=state.ending;
 const resume=state.started;
 const reading=state.eventModal.phase==='reading';
 app.innerHTML=toolsBar()+(cover?`
  <section class="opening">
    <h1><img src="assets/lettering/title.webp" alt="雁回朝"><span>初入京</span></h1>
    <p class="verse entry-verse"><span>那年春天，我进京领姐姐的遗物。</span><span>后来，轮到他们排着队来求我。</span></p>
    ${resume&&state.life?'<p class="entry-save">'+escapeHTML(state.name)+'　·　'+dateName(state.life.s)+'　·　'+(state.life.court?.rank?courtTitle():state.life.job?officeTitle():'客居南埠')+'</p>':''}
    ${primary(resume?'resume':'start',resume?'继续游戏':'开始游戏')}
    <nav>${button(resume?'restart':'setup',resume?'重新开始':'自选身世','brush')}${button('roster','人物志','people')}${button('help','玩法','book')}</nav>
  </section>`:key==='ending'?`
    <section class="ending"><small>${escapeHTML(e.type)}</small><h1>${escapeHTML(e.title)}</h1>
    <p>${escapeHTML(e.body)}</p>${e.hook?`<p>${escapeHTML(e.hook)}</p>`:''}${e.next?`<p>${escapeHTML(e.next)}</p>`:''}${e.wish?`<small>${escapeHTML(e.wish)}</small><br>`:""}
    ${state.life?.easy?primary('life-continue','继续这段生活'):primary('fates','查看众人归宿')}
    <nav>${button('log','回顾','scroll')}${button('restart','重走一程','brush')}${button('title','题页','book')}</nav></section>`:`
  <header>${icon('moon')}<div><strong>${item.label.split(' · ')[1]}</strong><small>第${chap[state.turn-1]}幕　·　${hours[state.turn-1]}</small></div></header>
  <section class="talk">
  <h1>${item.title}</h1>
  <p>${narration()}</p>
  ${button('speaker',`${item.speaker}<small>${npc(item.npc).role}</small>`,'','speaker')}
  <blockquote>${spokenLine()}</blockquote>
  <div class="verbs">${primary('event',reading?'如何回应':'查看结果')}
  ${reading&&sceneExplorationEntries().length?button('explore',state.actionPoints?`探查 <small>余 ${state.actionPoints} 次</small>`:'重读线索','eye','look'):''}</div>
  <nav>${button('roster','人物志','people')}${button('clues','线索簿','scroll')}${button('log','夜门簿','book')}</nav>
  </section>`);
 if(storageFailed)document.querySelector('#notice').textContent='浏览器无法保存，刷新会丢失本局';
}
function prisonerAtDock(){return state.flags.detained||state.ending?.wasDetained}
function spokenLine(){
 const key=state.scene;
 if(key==='arrival'){
  if(state.life&&bondOf('rong').betrayed)return '“那封告我的密帖还在内库呢。门牌给你。往后别说是我带你进来的。”';
  if(state.life&&bondOf('rong').breach==='sold')return '“听说管事给钱很爽快。今晚我只带你到这儿，剩下的，你找他打听吧。”';
  if(state.life&&bondOf('rong').step===4)return '“上回我在北渠等到天黑。今儿我只带你到门口。守卫要问你姐姐的牌哪儿来的，你自己答。”';
  if(state.life&&built('record')){
   if(state.life.interviews?.fareKey)return '“当年你姐姐进这道门，我跟在她身后。今夜换我走在前头。你若不愿应她的名，我替你挡一挡。”';
   return state.life.plans.record.side?'“轿行的掌柜把账给你看了吧？钱是我付的。跟我来，去看看你姐姐最后抄的那笔账。”':'“告示我揭了，轿夫的名字可千万别说。进门左手那间，放着你姐姐最后抄的账。”';
  }
  return '“'+escapeHTML(state.name)+'，听好了。待会儿他们点你姐姐的名，你应一声就成。旁的我来说。”';
 }
 if(state.life&&key==='ledger'&&bondOf('luo').step===4)return bondOf('luo').breach==='missed'?'“那天我娘等你，一直等到人家收摊。她没等到你，按了张白纸。你看人家往上头填的什么。”':'“管事让你再来问一遍？行。我娘领了半碗米，他们记了三船。这回劳你把后半句也带到。”';
 if(state.life&&key==='ledger'&&bondOf('luo').step===3)return '“你还留着我娘按过手印的抄本么？半碗。你亲手写的。他们又把那三船米算在了她头上。”';
 if(state.life&&key==='rain-platform'&&bondOf('ji').step===4)return bondOf('ji').breach==='missed'?'“上回你没来，医署已经停了我的行医帖。趁他们还没搜到我，帮我藏好这些病人的名字。”':'“往后你要拿我的事去换什么，我管不着。这箱里是病人的名册。别把他们也交出去。”';
 if(state.life&&key==='rain-platform'&&bondOf('ji').step===3)return '“你替我续的行医帖，还在箱底压着呢。底下那本病册，记的全是船上活下来的人。快帮我藏一藏！”';
 if(key==='council'&&state.flags.detained)return doctorInDanger()?'“笔先放下。你若留下来跟他们对质，谁去救季大夫？天一亮，囚车就过南埠了。”':'“季大夫有人作保，能活着出来。可这张纸你一签，往后谁替你姐姐喊冤？”';
 if(key==='seal'&&state.flags.rongWrit)return '“你当初替容砚秋担过保。今天要告她，就得跟她一块儿留下对质。”';
 if(key==='ferry'&&prisonerAtDock())return '“押差答应了，拿路引来换人。可我就剩这一张了。你走，还是留给季大夫？”';
 if(key==='ferry'&&!hasPassage())return '“路引我有。可你没订船位，巡船要查人头。真要闯？”';
 return SCENES[key].quote;
}
function narration(){
 if(state.scene==='arrival'&&state.life)return '外院的腰牌刚交回去，容砚秋便递来另一块。你摸着牌上刻的名字。三年了，今夜去织造院补签旧账，仍要用姐姐的名。廊外钟响了。';
 if(state.scene==='ferry'&&prisonerAtDock())return '南埠停着押送季沉香的囚车。邱照野的哥哥藏在船里，当年他亲手把赈粮卸进太后私库。眼下只剩一张出城用的路引。';
 if(state.scene==='witness'&&hasClue('dry-shoes'))return '容砚秋认出轿夫的收据。“米进了太后私库。你姐姐不肯改账，死在这道帘子底下。我叫人改送义庄。她临了还说，鞋子留给妹妹。”';
 if(state.scene==='witness'&&endangeredClerk())return '你当初举报缺页的那张纸，如今成了判罗绾青死罪的凭据。容砚秋终于跪了下来。“粮是太后私库收的。她姐姐不肯改账，就死在这儿。”';
 if(state.scene==='witness'&&hasClue('stitched'))return '隔着补过的袖缝，隐约能看见姐姐的字。三年前，太后私库收了赈粮。姐姐不肯认下沉船的假账，死在这道帘下。';
 if(state.scene==='witness'&&hasClue('third-voice'))return '帘后的记账人折断了笔。容砚秋跪下来认了。太后私库吞了赈粮，姐姐不肯改账，便再没走出这间屋。';
 if(state.scene==='council'&&state.flags.detained)return '押送季沉香的囚车就要经过南埠。堂上，管账、押船、守门的人都到了。容砚秋递给你一张认罪书，上面写着姐姐私吞了赈粮。';
 if(state.scene==='water-gate'&&state.flags.detained)return '季沉香被押走了。北水门外，一条布船露出半个“归”字。掌钥人严无咎拿出的沉船单上，签着姐姐的名字。';
 return SCENES[state.scene].deck;
}
let currentPage;
function sheet(title,body,kind='page',back='close'){
 currentPage=[title,body,kind,back];
 const opened=folio.open;
 folio.className=kind;
 folio.innerHTML=`<div class="paper"><div class="cap"><h2 id="caption">${title}</h2>${button(back,'',back==='close'?'close':'back','x',`aria-label="${back==='close'?'关闭':'返回'}"`)}</div><div class="contents">${body}</div></div>`;
 if(!opened)folio.showModal();
 folio.querySelector('.x').focus({preventScroll:true});
}
function setup(){
 const field=(key,title,data)=>`<label>${title}<select name="${key}">${Object.entries(data).map(([id,o])=>`<option value="${id}" ${draft[key]===id?'selected':''}>${o.label}</option>`).join('')}</select></label><p data-note="${key}">${data[draft[key]].detail}</p>`;
 sheet('你的身世',`<form><label>姓名<input name="name" id="name" maxlength="8" autocomplete="off" value="${escapeHTML(draft.name)}" placeholder="阿蘅"></label>
 ${field('origin','出身',ORIGINS)}<details><summary>可选 · 先给自己留个打算</summary>${field('goal','打算随时能改',GOALS)}</details>
 ${primary('start','进京寻姐')+button('short','只玩七幕夜审','','alt')}</form>`,'setup');
}
function showEvent(){
 const s=SCENES[state.scene],m=state.eventModal;
 if(m.phase==='result'){
 const r=m.result;
 sheet(escapeHTML(r.title),`<p class="consequence">${escapeHTML(r.story||r.body)}</p>
 ${r.story&&m.nextScene!=='ending'?`<details><summary>查看线索与关系变化</summary><p>${escapeHTML(r.body)}</p></details>`:''}
 ${primary('continue',m.nextScene==='ending'?'翻至终章':'前往'+SCENES[m.nextScene].label.split(' · ')[1])}${guideButton()}`,'decision result');
 return;
 }
 const warning=doctorInDanger()?({
  council:'若不到南埠救人，季沉香会死在狱中。',
  ferry:lastPacts.ferry.requires()?'要救季沉香，得把路引给她或设法截车。':'要救季沉香，得把路引给她。'
 })[state.scene]:'';
 sheet(s.title,`<div class="quote"><span class="headshot"><img alt="" class="acting" src="${performanceSrc(s.npc,moodFor(s.npc))}"></span><p>${s.speaker}　${spokenLine()}</p></div>
 ${nightLesson()}${warning?`<p class="red">${warning}</p>`:''}<div class="list">${availableActions().map((a,i)=>({a,i})).sort((a,b)=>b.i>=s.actions.length?1:a.i>=s.actions.length?-1:0).map(({a,i})=>button('choose',`<i class="door"><i></i><i></i></i><span>${a.title}<small>${i>=s.actions.length?a.copy:actionHint(i)}</small></span><b>›</b>`,'','row',`data-index="${i}" ${i>=s.actions.length?'data-secret':''}`)).join('')}</div>
 ${sceneExplorationEntries().length?button('explore',state.actionPoints?'先查线索　·　余 '+state.actionPoints+' 次':'重读线索','eye','alt'):''}${guideButton()}`,'decision');
}
function explore(){
 const left=state.actionPoints;
 sheet('探查'+SCENES[state.scene].label.split(' · ')[1],`<p>${left?'还能查 '+left+' 次。查完再选，可能多一种做法。':'本幕查完了。可以重读线索，或返回做决定。'}</p>`+
 sceneExplorationEntries().map(n=>{
 const seen=nodeExplored(state.scene,n.id);
 return button('probe',`<span>${n.label}<small>${seen?n.title:n.hint}</small></span><small>${seen?'重读':left?'查探':'次数用完'}</small>`,'','row',`data-key="${n.id}" ${!left&&!seen?'disabled':''}`);
 }).join('')+primary('event','返回抉择'),'decision');
}
function roster(id='rong'){
 if(atTitle||!state.started){
  lifeSheet('人物志',Object.entries(correspondents).map(([key,p])=>lbutton('person:'+key,p[0]+'　'+p[1],venues[p[2]][0]+'　·　来处待访')).join(''),true);
  return;
 }
 if(state.life){peopleSheet();return}
 const n=npc(id),rel=state.relations[id]||RELATION_DEFAULT();
 const lore=CHARACTER_LORE[id];
 sheet('人物志',`<nav class="names">${NPCS.map(p=>button('person',p.name,'','',`data-key="${p.id}" aria-pressed="${p.id===id}"`)).join('')}</nav>
 <div class="profile"><img class="acting" src="${performanceSrc(id,moodFor(id))}" alt="${n.name}"><div><h3>${n.name}</h3><small>${n.role.includes(FACTIONS[n.faction].name)?n.role:FACTIONS[n.faction].name+" · "+n.role}</small><p>${n.tell}。</p>${state.started?`<small>信任 ${rel.trust}　疑心 ${rel.suspicion}　人情 ${rel.debt}</small>`:''}</div></div>
 ${state.fates[id]?`<p class="red">${escapeHTML(state.fates[id])}</p>`:''}
 ${lore.map((l,i)=>loreUnlocked(l,id)?`<h4>${l.title}</h4><p>${l.text}</p>`:`<p class="locked">身世 · ${i+1}　尚待探明</p>`).join('')}
 ${rel.links.map(l=>`<p>${npc(l.to)?.name} · ${escapeHTML(l.note)}</p>`).join('')}
 ${(state.memories[id]||[]).map(m=>`<p>记忆　${escapeHTML(m.text)}</p>`).join('')}`,'drawer');
}
function records(tab){
 const list=(a,fn)=>a.length?a.slice().reverse().map(fn).join(''):'<p>尚无记录。</p>';
 if(tab==='clues')sheet('线索簿',list(state.clues,c=>`<h4>${escapeHTML(c.title)} <small>${escapeHTML(c.reliability)}</small></h4><p>${escapeHTML(c.text)}</p><small>取自　${escapeHTML(c.source)}</small>`)+
 '<h3>宫中传闻</h3>'+list(state.rumors,r=>`<p>${escapeHTML(r.text)}</p>`),'drawer');
 else if(tab==='fates')sheet('故人去向',NPCS.map(n=>`<h4>${n.name}</h4><p>${escapeHTML(state.fates[n.id]||'尚无消息')}</p>`).join('')+rollOfLife()+button('roster','翻阅人物志','people','alt')+primary('restart','再入宫门'),'drawer');
 else if(state.life&&!state.life.night)diarySheet();
 else sheet('夜门簿',`<h3>${escapeHTML(state.name)} · ${ORIGINS[state.origin].label}</h3><p>${GOALS[state.goal].label}</p>
 <p>证据 ${state.evidence}　筹码 ${state.leverage}　暴露 ${state.heat}<br>镇定 ${state.calm}　负债 ${state.debt}</p>
 ${guideButton()}<details><summary>看看能请谁帮忙、还差什么</summary>${Object.values(FACTIONS).map(f=>`<p>${f.name}　${f.tone}</p>`).join('')}<p>证据满 35，或筹码满 25，官员就肯联名重审。三家签过名或筹码满 30，就能拿走备用账本，内廷旧役只需 20。暴露满 65 且镇定不足 60 会招来跟踪。乘船离宫时负债满 35，得做工还债。</p></details>
 ${state.life?'<p>'+nightFavorNote()+'</p>'+lbutton('diary','三年手记'):''}<h3>今夜行迹</h3>${list(state.history.filter(h=>h.text),h=>`<h4>${SCENES[h.scene]?.label||''}　${escapeHTML(h.title)}</h4><p>${escapeHTML(h.text)}</p>`)}
 <h3>历次结局</h3>${list(endedTitles(),t=>`<p>${escapeHTML(t)}</p>`)}`,'drawer');
}
