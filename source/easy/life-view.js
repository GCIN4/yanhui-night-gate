function moodFor(id){
 const c=state.life;
 if(!id||atTitle||!state.started)return 'neutral';
 if(inLife()){
  if(c.focus===id&&(c.result||c.used>0))return c.mood;
  const b=bondOf(id);
  if(!b.step)return 'neutral';
  return b.step===4||b.like<0?'guarded':b.like>=4?'warm':'neutral';
 }
 const r=state.relations[id];
 if(!r||(!state.choices.length&&!c))return 'neutral';
 return r.suspicion>=3||r.trust<0?'guarded':r.trust>=4?'warm':'neutral';
}
// Recompute the way forward from live facts. Never store a menu index or auto-spend a turn.
function dailyStep(){
 const c=state.life,j=working(),o=offices[c.job],id=c.intent;
 const link=(key,label,short,reason)=>({key,label,short,reason});
 if(id==='court')return courtStep();
 if(id==='record'&&built(id)&&c.companion&&loveOpen(c.companion))return link('love:'+c.companion,'约'+correspondents[c.companion][0]+'单独见面','约'+correspondents[c.companion][0],'姐姐的死因查清了。要不要和'+correspondents[c.companion][0]+'单独见一面？');
 if(id==='romance'&&c.quarrel?.hurt)return romanceNextStep();
 if(id==='romance')return (typeof familyPrompt==='function'&&familyPrompt())||romanceNextStep();
 if(!c.job&&c.awaitingJob)return shiftOffer();
 if(!c.job&&(!id||id==='trade'))return link('romances','认识一个愿意来往的人','去认识人','你初来京城，可以先认识一个街坊。只聊天，还是继续来往，等见了再决定。');
 const plans=reason=>link('intentions','选个新目标','换个目标',reason);
 const extra=()=>link('side',dailyWork[c.job][1]+' · 看报酬','接私活',!canPair()?'自己做能拿 3 钱。老搭档眼下不愿帮忙。':j.partner?'上次的搭档还在。合做拿 2 钱，不花行动次数。':'独自做完能拿 3 钱，也可以找搭档。');
 if(c.watch>=(c.perks.nerve?8:6)&&!c.stock.wax)return link('rest','回值房避开盘问','回去休息','再不避一避，季末会被扣工钱。回值房睡觉能降低怀疑度。');
 if(ventures[id]){
  if(runAvailable(id))return link('run:'+id,enterprises[id].action, '去经营',venues[c.plans[id].site][0]+'的'+ventures[id].short+'开着。亲自去能挣 '+runTerms(id).pay+' 钱。');
  if(built(id)&&enterprises[id])return c.worked?link('menu','安排余下的时间','安排日程','本季的生意忙完了。下季再来，也能去做别的事。'):shiftOffer();
  if(built(id))return plans('已办成'+ventures[id].short+'。可以接着过日子，也能在值房选「提前离宫」。');
  const stage=c.plans?.[id]?.stage,i=stage==='ready'?2:stage==='start'?1:0;
  return link('venture:'+id,ventureSteps[id][i],(id==='record'?['查丧葬账','找轿夫','问轿夫']:['选地点','找帮手','做决定'])[i],'第 '+(i+1)+' 步，共 3 步。'+ventureSteps[id][i]+'。');
 }
 if(id==='free'){
  if(c.money>=20)return link('early','看看回北渠安家的去处','看安家打算','已攒够 20 钱。看过打算后再决定，选定去处才结局。');
  if(j.level&&!c.acted.side)return extra();
  return link('site:wharf','去南埠搬货，挣 3 钱','搬货挣钱','还差 '+(20-c.money)+' 钱。搬一趟货挣 3 钱，够钱便能回北渠另置住处，也可不花钱回去做短工。');
 }
 if(id==='folk'){
  const friend=c.flags.partner||Object.keys(c.bonds).find(k=>bondOf(k).step===2&&!bondOf(k).betrayed)||c.lastFriend;
  if(friend&&!bondOf(friend).betrayed){
   const b=bondOf(friend),name=correspondents[friend][0];
   if(c.flags.partner&&b.like>=4&&b.step===3){
    if(c.s>=4)return link('early','看看能否和'+name+'一起离开','看去处','你们约好了，可以一起出宫。选定去处才会结局。');
    return link('skip','已约好，查看怎么过季','准备过季','与'+name+'约好了。等到第二年春天，好感保持在 4 以上，就能一起走。');
   }
   if(b.step===2)return link('visit:'+friend,'去找'+name+'赴约','去赴约','最迟在'+dateName(b.due)+'末办妥。');
   if(b.step===3&&b.like>=4)return link('visit:'+friend,'约'+name+'一起离宫','去相约','你们的交情够深了。再见一面，商量往后的日子。');
   if([1,3,4].includes(b.step))return link('visit:'+friend,'再见'+name,'再去拜访',b.step===1?'听听对方的难处，自己决定帮不帮。':b.step===4?'可以赔礼，也可以解释。':'再聊聊，好感到 4 可以相约离宫。');
  }
  return link('people','挑一个人去拜访','找人聊天','挑个人聊两次，听听对方有什么难处。');
 }
 if(!id)return link('menu','自己安排下一件事','安排日程','去码头搬货、找人聊天、当差或查案，随你。');
 if(eligible())return link('calling','看看能选哪些职业','选职业','升职两次了，看看两种新差事。');
 if(j.route!=null&&c.previous?.key==='calling')return shiftOffer();
 if(j.level&&!c.acted.side&&(c.worked||j.partner&&canPair()))return extra();
 if(hasErrand())return link('errand','看看谁来找你办事','看委托',afterHours[officeTitle()].title+'，有人特地来找你。');
 if(j.level===3&&c.worked){
  if(!c.acted.round)return link('round','看看「'+seniorRounds[c.s%12][0]+'」','处理公事','你现在能做主了。'+seniorRounds[c.s%12][0]+'，要去看看吗？');
  const project=Object.keys(enterprises).find(k=>ventures[k].job===c.job);
  if(project&&!built(project))return link('venture:'+project,ventures[project].title,'自己开业','有了这门手艺，筹备'+ventures[project].short+'时不用花钱请人。');
  return plans('你在'+o.name+'已升到顶。可以换个地方当差，也能筹办自己的事业。')}
 return shiftOffer();
}
function dailyChoices(){
 const c=state.life,task=shiftOffer(),extra=lifeReady('side');
 const trades=Object.keys(enterprises).filter(runAvailable).map(id=>ventures[id].short);
 const offers=[extra?'私活':null,...trades].filter(Boolean);
 lifeSheet('这季还能做 '+(4-c.used)+' 件事','<p>'+currentPurpose()+'</p>'+
 lbutton('power','争权与用人')+
 (c.intent==='romance'?lbutton('romances','约会或换个人见','见面、表白、私会或分手'):'')+
 lbutton('shift',task.label,task.reason)+
 (c.intent!=='romance'?lbutton('romances','约会','认识心仪的人，或再约一次'):'')+
 (!built('record')?lbutton('companion','选破案搭档','一起查姐姐的死因，随时可以换人'):'')+
 (c.extended?lbutton('cross','决定去留或参加夜审','查看结局，关掉即可继续'):'')+
 lbutton('intentions','换个目标','升职、攒钱、交朋友、查案或做生意')+
 lbutton('jobs','接活或办差',offers.length?'这季可做 · '+offers.join('、'):c.job?offices[c.job].name+'的难事、学手艺、换差事':'先挑一份差事，才有官署工钱')+
 lbutton('people','拜访朋友','聊天、赴约、回信')+
 lbutton('map','看地图，出门办事','去码头搬货、绣房补衣或集市买东西')+
 lbutton('rest','回值房休息或离宫','避盘问、写家书、看离宫条件')+
 lbutton('affairs','眼前的事与来信','正在查什么、谁在等你、威胁该如何处理')+
 lbutton('world','我为何来京，这里有什么规矩','重读来意、身份和三方机构')+
 lbutton('skip','提前过季','先看看会错过什么'));
}
function moreJobs(){
 if(!state.life.job)return lifeSheet('先挑差事，或做别的事',lbutton('job','选一份官署差事','抄书、分药、点货或点灯，先看再选')+lbutton('site:wharf','去南埠搬货','当场挣 3 钱，不必入职')+lbutton('menu','回去安排别的事'));
 const c=state.life,j=working(),o=offices[c.job];
 const active=Object.keys(enterprises).filter(runAvailable);
 lifeSheet('接活或办差',
 (lifeReady('side')?lbutton('side',dailyWork[c.job][1],j.partner&&canPair()?'独做拿 3 钱，合做拿 2 钱且不花行动':'这季能接一次，做完当场收钱'):'')+
 active.map(id=>lbutton('run:'+id,enterprises[id].action,'亲自去挣 '+runTerms(id).pay+' 钱，或安排帮手')).join('')+
 (lifeReady('round')?lbutton('round','本季公事 · '+seniorRounds[c.s%12][0],'也算当差，先看看再决定'):'')+
 (lifeReady('errand')?lbutton('errand',officeTitle()+'的委托',afterHours[officeTitle()].title):'')+
 (o.cases[j.done]||!lifeReady('round')?lbutton('work','处理'+o.name+'的难事',(o.cases[j.done]?.[0]||seniorDuty().title)+' · 也算当差'):'')+
 lbutton('career',eligible()?'选职业':'学本事或换差事','学技能、找师傅、换差事')+
 lbutton('ventures','筹办自己的事','夜学、药车、渡船或查案')+
 lifeBack('menu'),true);
}
function directShift(){
 if(!setDecision('shift')||!resolveLife(0))return;
 if(state.life.used===4){commit();showLifeEvent();return}
 afterLifeResult();go();
}
function easyClose(){
 const c=state.life;
 if(!c.easy||c.result||(!c.job&&!c.registered)||c.used!==4||!lifeReady('season')||!setDecision('season'))return;
 const d=lifeOptions();
 // The player explicitly chose the same "stay out" outcome as in the full event.
 if(!resolveLife(d.options.findIndex(o=>o.decline)))return;
 commit();showLifeEvent();
}
function hearingOptions(){
 const first=state.life.hearing==='print';
 return '<p>'+(first?'罗母承认用姐姐的木印领工钱，分给船户坐船去领米。'+(built('record')?'':'放弃追查后，只有查明姐姐死因才有第二次验印的机会。'):'有人送来了另一块木印，想请你核对。')+'</p>'+
 primary('life-next','听听证人怎么说')+
 button('life',first?built('record')?'不追究罗母，保留验印机会':'不追究罗母，放下这件事':'不验木印，继续过日子','','alt','data-key="decline"');
}
function seasonButtons(){
 const c=state.life,warning=closeWarnings(),wage=expectedWage();
 if(c.extended)return button('life','和谁一起过季','','look','data-key="season"')+button('life','自己过季','','vermilion','data-key="pay"');
 if(!c.result)return button('life','查看这件事','','look','data-key="season"')+button('life',wage?'领 '+wage+' 钱过季':'直接过季','','vermilion','data-key="pay"');
 return (warning?'<p>'+escapeHTML(warning)+'</p>':'')+
 button('life','看看「'+(c.extended?laterStory():seasonalStories[c.s])[2]+'」','','alt','data-key="season"')+
 button('life',wage?'不插手，领 '+wage+' 钱过季':'不插手，直接过季','','vermilion','data-key="pay"');
}
function nextStep(){
 const c=state.life;
 if((!c.job&&!c.registered)||c.hearing||c.used>=4||(c.s>=12&&!c.extended))return;
 if(c.result&&c.previous?.key?.startsWith('family:request-'))return {key:'family:child:'+c.previous.key.slice('family:request-'.length),label:'回到孩子身边',short:'看孩子',reason:'看看孩子接下来想做什么。'};
 if(c.result&&c.previous?.key?.startsWith('family:scene-'))return {key:'family:child:'+c.previous.key.slice(13),label:'回到孩子身边',short:'看孩子',reason:'看看今天留下的回忆。'};
 const trouble=troubleHint();if(trouble)return trouble;
 if(c.quarrel?.hurt)return romanceNextStep();
 const [prev,who]=(c.previous?.key||'').split(':');
 if(c.easy&&prev==='court'&&!c.encounter)return courtStep();
 if(c.easy&&!c.encounter&&['love','intimate'].includes(prev)&&loveOpen(who)&&['met','private','public'].includes(loveEntry(who).stage)){
  const name=correspondents[who][0];
  const offer=typeof threadOffer==='function'&&threadOffer(who);
  if(offer&&offer.part!=='start')return {key:'love:'+who,label:(offer.label.includes(name)?offer.label:name+' · '+offer.label)+(offer.free?' · 免费':' · 1 次行动'),short:'再见'+name,reason:threadHint(who)};
  return {key:'love:'+who,label:romanceRead(who).tension?'和'+name+'把话说开':'再约'+name,short:'继续相约',reason:dateLevelHint(who)};
 }
 const family=typeof familyPrompt==='function'&&familyPrompt();if(family?.key==='family:home')return family;
 const [type,id]=(c.previous?.key||'').split(':');
 const link=(key,label,short,reason)=>({key,label,short,reason});
 const person=k=>correspondents[k][0];
 const fulfil=k=>link('visit:'+k,correspondents[k][6],'去赴约','答应了'+person(k)+'的事，最迟在'+dateName(bondOf(k).due)+'末办妥。');
 if(crossingWarning()){
  const who=c.crossing.id;
  return link('passage:'+who,'安排护船或劝'+person(who)+'下船','安排护船',crossingWarning());
 }
 const due=Object.keys(c.bonds).find(k=>c.bonds[k].step===2&&c.bonds[k].due===c.s&&!c.bonds[k].betrayed);
 const mail=letterKey();
 if(due)return fulfil(due);
 if(mail)return link('letter:'+mail,'读'+person(mail)+'的来信','读来信',person(mail)+'在等回信。过了这季就赶不上了。');
 if(c.easy)return dailyStep();
 if(type==='visit'&&!bondOf(id).betrayed){
  const b=bondOf(id);
  if(b.step===1)return link('visit:'+id,'再去见'+person(id)+'，听听所求','再去找人',person(id)+'还有一件私事想请你帮忙。先听听，再决定答不答应。');
  if(b.step===2)return fulfil(id);
  if(b.step===4)return link('visit:'+id,'找'+person(id)+'赔礼或解释','去解释',b.breach==='sold'?'你把私事卖给了管事。要不要亲口向'+person(id)+'认错？':'你没能赴约。还有机会当面说清楚。');
 }
 if(type==='walk'&&[1,2].includes(c.places[id]))return link('walk:'+id,'回'+venues[id][0]+'，'+walkNext[id],'接着查','再去'+venues[id][0]+'，可以'+walkNext[id]+'。');
 if(type==='work'&&!c.intent&&!c.pendingProject&&!c.plans?.record&&state.goal==='truth'&&officeKeys.every(k=>c.jobs[k].done<=(k===c.job?1:0))){
  return link('venture:record','去查姐姐的死因','查死因','工钱有着落了。去问问办丧事的人，姐姐是谁送回来的？');
 }
 if(type==='work'){
  const place=Object.keys(fieldThreads).find(k=>isLoose(k)&&fieldThreads[k].job===c.job&&fieldThreads[k].at===working().done-1);
  if(place)return link('thread:'+place,'去'+venues[place][0]+'追查'+fieldThreads[place].title,'追查线索','在'+venues[place][0]+'可以追查「'+fieldThreads[place].title+'」。');
 }
 if(type==='job'&&!c.intent)return link('work','去'+offices[c.job].name+'当差','去当差','先去当差拿工钱，还是点「手记」查姐姐的死因？');
 if(type==='calling'&&hasErrand())return link('errand','听听'+officeTitle()+'的新委托','接委托',afterHours[officeTitle()].title+'，有人特地来找你。');
 if(eligible()&&type==='work')return link('calling','选以后专做哪种差事','选职业','现在可以选一门专长。想先看看，点「选职业」。');
 const project=type==='venture'?id:c.pendingProject;
 if(project&&c.plans?.[project]&&!built(project)&&(type==='venture'||!c.intent||c.intent===project)){
  const step=c.plans[project].stage==='ready'?2:1;
  const goal=ventureSteps[project][step];
  return link('venture:'+project,goal,step===1?'找帮手':'接着办',venues[c.plans[project].site][0]+'的事还没办完。下一步，'+goal+'。');
 }
 if(type==='venture'&&built(id))return link('early','看看现在离宫能去哪里','看去处','这件事已办成。可以辞差离宫，也能留下继续当差。');
 if((type==='study'||type==='work')&&!c.intent&&working().done<6)return link('work','去当差，'+(working().done===1?'再做一次就升职':'学'+offices[c.job].art),'去当差','下次到'+offices[c.job].name+'当差，会遇到「'+(offices[c.job].cases[working().done]?.[0]||'值房委托')+'」。');
}
function currentLifeScene(){
 const c=state.life;
 if(c.easy&&!c.flags.intro)return {place:rankScene('bid','arrival'),face:'rong',title:'那把椅子空了',body:'姐姐的死讯传到北渠，才七天。你赶到京城领她的遗物，账房却说，她今早刚来领过钱。',say:'“别等了。尚宫病了，能替你做主的掌事还没选出来。”容砚秋催你按手印。你望向堂上那把空椅子。',who:'外院女官 · 容砚秋'};
 if(!c.flags.intro)return {place:'arrival',face:'rong',title:'谁领了姐姐的工钱？',body:'七天前，官府来报，姐姐在宫里落水身亡。你来领抚恤金，账房却说，姐姐今早还来领过工钱。',say:'“你姐是哪只手受过伤？先别告诉他。翻开簿子，自己瞧。”',who:'容砚秋 · 引路女官',verb:'翻开领钱簿',action:'first'};
 if(!c.job&&!c.registered)return {place:'arrival',face:'rong',title:'先安顿住处',body:'账簿的事有了头绪。你想在京里多留一阵，先定今晚住哪里。客居南埠不必入职，想另领工钱，也能挑差事。',say:'“先有个收信的地方。你姐姐的账不会因你住在河边就不让你查。”',who:'容砚秋',verb:'看看住处和差事',action:'register'};
 if(c.hearing){
  const h=hearing(c.hearing);
  return {place:h.background,face:h.face,title:h.title,body:c.hearing==='print'?'罗绾青的娘来找你。她说她知道谁拿了姐姐的工钱。':c.hearing==='stamp'?'棺材铺的伙计送来一块木头，上面刻着姐姐的指纹。':'有人带来一只旧碗，想和你说说当年谁来领过粥。',who:'待查的事',say:'先听听对方怎么说，再决定帮谁。',verb:'查看证据',action:'hearing:'+c.hearing};
 }
 if(c.s===12&&!c.extended)return {place:'arrival',face:'rong',title:'内廷来了一封传召',body:'你进京已满三年。内廷重核归字号粮案，要请抄账人的亲属出庭。去听一听、就此离京，或继续过眼前的日子，都由你定。',say:'“来京时你想领回姐姐的东西。如今还有什么非拿不可的，你想清楚再答。”',who:'容砚秋',verb:'看过传召，再决定',action:'cross'};
 if(c.easy&&c.intent==='court'&&c.used<4){
  const p=courtRead(),step=nextStep()||courtStep(),actor=p.last&&loveOpen(p.last)?p.last:null;
  return {place:actor?'place-'+actor:rankScene('bid'),face:actor,title:courtTitle(),body:sceneRecall(c.last)||'宫门口挤满了来求缺的人。谁会第一个替你开门？',who:'下一步',say:step.reason,quick:[step.reason,step.short,step.key],action:'power',verb:'争权与用人'};
 }
 const [place,id,title,intro]=(c.extended?laterStory():seasonalStories[c.s]);
 if(c.used>=4&&c.easy)return {place,face:id,title:'这季的事做完了',body:intro,say:closeWarnings()||'可以先看看。直接过季就不插手这件事。',who:'季末',action:'season'};
 if(c.used>=4)return {place,face:id,title,body:intro,say:'这一季的日程已经结束。处理完这件事，就能领工钱、过下一季。',who:'季末',verb:'查看这件事',action:'season'};
 const hearingDone=c.previous?.key?.startsWith('hearing:');
 const recent=c.used>0||c.previous?.key==='job'||!!(c.easy&&c.journal.at(-1)?.stamp===dateName(c.s)&&!hearingDone);
 const step=nextStep(),aim=c.easy?null:intention();
 const urgent=crossingWarning()||letterKey()||Object.values(c.bonds).some(b=>b.step===2&&b.due===c.s);
 const follow=aim&&!urgent?aim:step?[step.reason,step.short,step.key]:aim;
 const fallback=!c.worked?'想领工钱，这季至少去当一次差。':c.watch>=(c.perks.nerve?7:5)?'有人盯上你了。点「安排日程」，回值房睡一觉，免得被扣工钱。':'想挣零钱，去南埠搬货。想交朋友，点「人物志」。';
 const echo=seasonalEcho(c.s,c.flags);
 const start=c.s===0;
 const local=c.journal.at(-1);
 const firstDay=start&&!!c.job&&!c.used&&!shiftsDone(working());
 const season=climate[c.s%4];
 const past=c.lastSeason?.season===c.s-1?c.lastSeason:null;
 const transition={
  'hearing:print':c.flags.soldPrint?'罗家门上换了把锁。你把卖印样得的六钱收好，巷子里已听不见那孩子的声音了。':c.flags.kinVoice?'开春后，罗母托人报了平安。要找她认船，记得敲三下门。':c.flags.printProof?(c.flags.trail?'女孩说还有一块木印。等人肯替她作证，就能接着查。':'罗母的木印能替姐姐领钱。你收起印样，往后再见着姐姐的手印，就能拿出来比一比。'):'你没再追问木印的事。开春后，罗母照旧去领工钱，那个女孩跟着她，一路分发船钱。',
  'hearing:stamp':c.flags.outside?'你记下取印人上锁的手势。进了内廷，还得查谁拿着另一把钥匙。':c.flags.warrant?'你签了名，官府收了状纸。要看沉船单上的印，还得等到进内廷。':c.flags.quiet?'棺材铺的人已经走了。江上冰刚化，渡口又有人等船了。':'沉船单的原件在北水门。等能进内廷时，就能查姐姐到底有没有在上面按过手印。'
 };
 const summary=hearingDone?transition[c.previous.key]||season[1]:firstDay?echo||'你把新领的腰牌挂好，进了外院。':recent?sceneRecall(c.last):echo||sceneRecall(past?.after)||season[1];
 if(c.easy&&c.previous?.key==='shift'){
  const job=offices[c.job],j=working(),promoted=c.previous.promoted;
  const pay=expectedWage();
  const title=promoted?j.route!=null?'升到最高一阶':'升为'+job.titles[j.level]:currentTask()+'归来';
  const benefit=promoted?'季末预计领 '+pay+' 钱。技能点 +1。'+(j.level===3?'可处理公事。':''):'已当差 '+shiftsDone(j)+' 次 · 季末预计领 '+pay+' 钱';
  return {place:c.background,face:canPair()?job.mentor:null,title,body:c.last,who:benefit,say:follow?.[0]||fallback,quick:follow,action:'menu',verb:'换个安排'};
 }
 if(c.easy&&c.registered&&!c.job&&!c.used&&!c.s&&c.previous?.key==='register'&&follow){
  return {place:'ferry',face:'rong',title:'南埠初夜',body:'隔壁有人敲窗。容砚秋从窗缝里递进一沓名帖，最上面那张还沾着半枚水印。',who:'容砚秋',say:'“有想见的人，写个名字，我替你捎话。想先挣些钱，明早到码头找船家。”',quick:follow,verb:'安排日程',action:'menu'};
 }
 const heading=hearingDone?season[0]:firstDay?offices[c.job].name+'的第一天':recent?local.title.split(' · ')[0]:season[0];
 return {place:recent?c.background:place,face:recent?c.face:id,title:heading,body:c.easy&&!recent&&!hearingDone?season[1]:summary,
  say:follow?.[0]||fallback,quick:follow,who:follow?'下一步':'本季安排',verb:'安排日程',action:'menu'};
}
// Keep the spoken answer intact. Longer scenes have a complete account in the diary.
function sceneRecall(text=''){
 const paragraphs=text.split('\n').filter(Boolean);
 const last=paragraphs.at(-1)||'';
 if(text.length<=68)return text;
 if(last.length<=65)return last;
 const sentences=last.match(/[^。？！]+[。？！]”?”?/g);
 return sentences?.length>1&&!last.includes('“')?sentences.slice(-2).join(''):last;
}
function weatherLife(){
 if(!window.setAtmosphere)return;
 if(!inLife()||atTitle){window.setAtmosphere({enabled:false});return}
 const c=state.life,place=stage.dataset.scene;
 window.setAtmosphere({season:c.s%4,period:c.used<=1?0:c.used===2?1:2,place,inside:['ledger','council','archive-vault','seal','witness'].includes(place),motion,enabled:true});
}
function renderLife(){
 const c=state.life,s=currentLifeScene(),busySeason=(c.s>=12&&!c.extended)||c.used>=4;
 document.body.dataset.mode='play';
 const official=c.result&&c.previous?.key?.startsWith('court:');
 const key=official?(c.face?'place-'+c.face:rankScene(['bid','steward','council','regent','council'][courtRead().rank])):c.result?c.background:s.place, face=c.result?c.face:s.face;
 scenery(key,face||null);
 const mail=letterKey(),quick=s.quick;
 const forced=c.result?'receipt':s.action;
 const actions=c.easy&&!c.flags.intro&&!c.result?
 button('life','留下，选条出路','','vermilion','data-key="register"')+button('life','翻开领钱簿','','look','data-key="first"'):c.easy&&!c.result&&!c.hearing&&c.used===4?seasonButtons():c.easy&&quick&&!c.result?
 button('life',quick[1],'','vermilion','data-key="'+quick[2]+'"')+button('life',quick[2]==='menu'?'换个目标':'换个安排','','look','data-key="'+(quick[2]==='menu'?'intentions':'menu')+'"'):null;
 const money=(c.job||c.registered)?'<button data-do="life" data-key="career" class="office-label">'+officeTitle()+'　·　'+c.money+' 钱　›</button>':'';
 const seasonShown=c.result?.stamp||(c.hearing==='print'||c.hearing==='stamp'?dateName((c.hearingAt?.[c.hearing]??c.s)-1):c.hearing==='bowl'&&c.s===12&&!c.extended?dateName(11):null);
 const title=(c.job||c.registered)?(seasonShown||(c.s===12&&!c.extended?'三年期满':dateName(c.s))):'外院 · 初春';
 const stamp=!c.job&&!c.registered?'到京第一日':c.s===12&&!c.extended?'来京三年':busySeason?'季末':'这季还能做 '+(4-c.used)+' 件事';
 app.innerHTML=toolsBar()+'<header class="life-head">'+icon('moon')+'<div><strong>'+title+'</strong><small>'+stamp+'</small></div></header>'+
 '<section class="talk passage">'+money+'<h1>'+s.title+'</h1><p>'+s.body.replaceAll('\n','</p><p>')+'</p><div class="cue">'+s.who+'</div><blockquote>'+s.say+'</blockquote>'+
 '<div class="verbs">'+(actions||button('life','<span>'+(c.result?'查看结果':s.verb)+'</span>','','vermilion','data-key="'+forced+'"')+
 (c.job&&!busySeason&&!c.result&&!c.hearing?button('life',quick?quick[1]:mail?'拆来信':c.worked?'看地图':'去当差',mail?'scroll':c.worked?'eye':'brush','look','data-key="'+(quick?quick[2]:mail?'letter:'+mail:c.worked?'map':'work')+'"'):''))+'</div>'+
 '<nav>'+(c.easy&&!c.flags.intro?button('life','来京缘由','','','data-key="world"'):c.easy&&quick&&!c.result?button('life','约会','','','data-key="romances"'):'')+(c.easy&&quick&&!c.result?button('life','地图','','','data-key="map"'):'')+button('life','人物志','people','','data-key="people"')+(c.easy&&quick&&!c.result?button('life','查案手记','','','data-key="diary"'):button('life','履历','brush','','data-key="career"'))+((c.easy&&quick&&!c.result)?'':button('life','手记','book','','data-key="diary"'))+'</nav></section>';
 weatherLife();
}
function lbutton(key,title,hint='',disabled=false){
 const [cmd,id]=key.split(':');
 const portrait=(cmd==='person'||cmd==='love'||cmd==='court'&&Object.hasOwn(courtVoices,id))&&hasPerformance(id)?' style="--thread-color:'+personalScenes[id][1]+';--thread-ink:'+personalScenes[id][2]+';--portrait:url('+performanceSrc(id,moodFor(id)).replace('/distinct/','/thumbs/')+')"':'';
 return button('life','<span>'+title+(hint?'<small>'+hint+'</small>':'')+'</span><b>›</b>','','row','data-key="'+key+'" '+portrait+(disabled?' disabled':''));
}
const lifeBack=key=>button('life','返回','','alt','data-key="'+key+'"');
function lifeSheet(title,body,drawer=false){
 sheet(title,body,drawer?'drawer life':'decision life');
}
function lifeMenu(){
 if(state.life.easy)return dailyChoices();
 const c=state.life,o=offices[c.job],j=working();
 const leads=Object.keys(fieldThreads).filter(isLoose).length;
 const due=Object.values(c.bonds).filter(b=>b.step===2).length;
 lifeSheet('这季还能做 '+(4-c.used)+' 件事','<p>'+currentPurpose()+'</p>'+
 lbutton('work','去'+o.name+'当差',(o.cases[j.done]?.[0]||seniorDuty().title)+(c.worked?' · 学手艺，争取升职':' · 做完季末有工钱'))+
 lbutton('map','看地图，出门办事',crossingWarning()?'去南埠帮朋友安全过河':crossingReady().length?'有人来求船位':leads?leads+' 条线索可接着查':built('record')?'搬货挣钱、教孩子读书或摆渡':'查死因、搬货挣钱或分药')+
 lbutton('people','找朋友聊天或赴约',due?'有 '+due+' 个约定待办':'多去见几次，听听对方的心事')+
 lbutton('career',eligible()?'选职业、学本事或换差事':hasErrand()?'接委托、学本事或换差事':'学本事或换差事',hasErrand()?afterHours[officeTitle()].title:eligible()?callings[c.job].map(x=>x[0]).join(' 或 '):c.points?'还有 '+c.points+' 个技能点，学技能不花次数':'找师傅学'+o.art+'，也可以去别处当差')+
 lbutton('shop','买东西','有 '+c.money+' 钱，买茶、荐书或船票')+
 lbutton('rest','回值房睡觉或跳到下季','睡觉能少被盘问，写家书能挣 2 钱'));
}
function officeSheet(){
 const c=state.life;
 if(!c.job)return lifeSheet('在京身份','<h3>'+escapeHTML(state.name)+' · '+c.money+' 钱</h3>'+(c.court?.rank?lbutton('power',courtTitle(),courtNext()):'')+(c.points?lbutton('skills','学本事 · '+c.points+' 技能点'): '')+'<p>'+ORIGINS[state.origin].label+'。'+(c.registered?'客居南埠，日常零工抵食宿，目前没有接受官署差事。':'来认领姐姐遗物，尚未安顿。')+'</p>'+lbutton('job','想另领工钱，先选差事','先看内容，选定才入职')+lbutton('world','重读来京缘由和出入规矩')+authorityLinksHTML()+guideButton(),true);
 const j=working(),o=offices[c.job],progress=appointment(c.job),ok=lifeReady('study');
 const next=j.level===3?'已任本署最高职务':'下一职　'+o.titles[j.level+1]+'<br>还需 '+progress.join('、');
 const actions=ok?(hasErrand()?lbutton('errand','有人托你 · '+afterHours[officeTitle()].title,'以'+officeTitle()+'的身份办一件私事'):'')+(eligible()?lbutton('calling','选今后的职业',callings[c.job].map(x=>x[0]).join(' 或 ')):'')+lbutton('study','跟师傅学'+o.art,'自己练不花钱，请师傅教花 2 钱')+lbutton('job','换一份差事','学过的手艺、职位和道具都保留'):'';
 lifeSheet(o.name+' · '+officeTitle(),
 '<h3>'+escapeHTML(state.name)+'　'+c.money+' 钱</h3><p>'+next+'</p><p>当差 '+shiftsDone(j)+'　'+o.art+' '+j.skill+'　上司认可 '+c.standing+'<br>街坊支持 '+c.people+'　查案进度 '+c.trace+'　怀疑度 '+c.watch+'/'+(c.perks.nerve?8:6)+'</p><small>点上面的数值看用途。季末怀疑度达到 '+(c.perks.nerve?8:6)+'，管事就会来查你。</small>'+guideButton()+
 lbutton('skills','学技能 · 还剩 '+c.points+' 点','不花行动次数，选好就能用')+actions+
 authorityLinksHTML()+'<h4>各处资历</h4>'+officeKeys.map(k=>{const j=c.jobs[k],o=offices[k];return '<p>'+o.name+'　'+(shiftsDone(j)||k===c.job?o.titles[j.level]:'未任职')+'　'+o.art+' '+j.skill+'<br><small>'+(callings[k][j.route]?.[0]||callings[k].map(x=>x[0]).join(' / '))+'<br>'+o.tool+' × '+j.tool+'　'+o.gift+'</small></p>'}).join('')+
 '<h4>行囊</h4><p>'+(Object.entries(shopGoods).filter(([id])=>c.stock[id]).map(([,g])=>g[0]).join('、')||'尚无物件')+'</p>',true);
}
function talentSheet(){
 const c=state.life;
 lifeSheet('学技能 · 还剩 '+c.points+' 点','<p>学一项花 1 点，换用学过的招式免费。</p>'+Object.entries(talents).map(([id,[name,...levels]])=>{
 const n=c.perks[id];
 return lbutton('invest:'+id,(n===3?name:levels[n]),name+' '+n+'/3 · '+(n===3?'已学完':'花 1 个技能点'),n===3||!c.points||!!c.result||!!c.open);
 }).join('')+dateSkillHTML()+'<details><summary>学过的技能</summary>'+Object.entries(talents).map(([id,[name,...levels]])=>c.perks[id]?'<p>'+name+'　'+levels.slice(0,c.perks[id]).join('，')+'</p>':'').join('')+'</details>'+lifeBack('career'));
}
function mapSheet(){
 const c=state.life;
 const leads=Object.keys(fieldThreads).filter(isLoose);
 const passengers=c.crossing?.plan==='run'?[c.crossing.id]:crossingReady();
 lifeSheet('想去哪里？',lbutton('ventures',built('record')?'开夜校、摆渡或给人看病':'查姐姐的死因，或自己做生意','先看怎么做，不花次数')+passengers.map(id=>lbutton('passage:'+id,c.crossing?'护送'+correspondents[id][0]+'过闸':'南埠 · '+correspondents[id][0],crossingWarning()||crossingStories[id].title)).join('')+
 leads.map(id=>lbutton('thread:'+id,venues[id][0]+' · '+fieldThreads[id].title,'当差留下的疑点，可回头追问')).join('')+
 Object.entries(venues).map(([id,v])=>lbutton('site:'+id,v[0]+' · '+siteTask(id),(id==='market'?'买茶、印泥、荐书或船票':v[5])+(c.places[id]&&c.places[id]!==3?'，还能'+walkNext[id]:''))).join('')+lifeBack('menu'),true);
}
function peopleSheet(){
 const c=state.life;
 const priority=id=>lifeReady('letter:'+id)?-2:canOfferPassage(id)?-1:bondOf(id).step===2?0:bondOf(id).step===3?1:2;
 lifeSheet('人物志',(c.easy&&lifeReady('work')?lbutton('romances','约会，看看谁有空','挑人相邀，或说说两人的关系'):'')+Object.entries(correspondents).sort(([a],[b])=>priority(a)-priority(b)).map(([id,p])=>{
 const b=bondOf(id),role=currentCareer(id)?.role||p[1];
 return lbutton('person:'+id,p[0]+'　'+(npcAlive(id)?role:'故人'),!npcAlive(id)?'已故 · 翻阅生平':b.betrayed?bondLabel(b):lifeReady('letter:'+id)?'有来信 · 本季可回':canOfferPassage(id)?'想托你捎一程':b.step===2?'有约 · '+p[6]+'，限'+dateName(b.due):venues[p[2]][0]+' · '+bondLabel(b)+'　好感 '+b.like);
 }).join(''),true);
}
function romanceNextStep(){
 const c=state.life;
 if(c.quarrel?.hurt&&loveOpen(c.quarrel.hurt)){const id=c.quarrel.hurt;return {key:'love:'+id,label:'去见'+correspondents[id][0]+'，说清私会',short:'说清私会',reason:'对方已经知道另一段恋情，想听你亲口作答。当前查案目标会保留。'}}
 const threat=troubleHint();if(threat)return threat;
 const visitor=incomingHint();if(visitor)return visitor;
 const opportunity=storyOpportunities();
 if(opportunity&&!c.quarrel?.hurt)return opportunity;
 const id=c.quarrel?.hurt||c.invitedLove||c.lastTalk||c.lastLove;
 const list={key:'romances',label:'选一个想约的人',short:'约会',reason:'挑一个人相约，先看看对方愿意做什么。'};
 if(!id||!loveOpen(id))return list;
 const r=loveEntry(id),name=correspondents[id][0];
 if(r.stage==='left'||r.stage==='friend')return list;
 if(c.quarrel?.hurt===id)return {key:'love:'+id,label:'去见'+name+'，说清私会',short:'说清私会',reason:name+'知道你还在见别人，想当面听你的答复。'};
 if(c.invitedLove===id)return {key:'love:'+id,label:'赴'+name+'的约',short:'去赴约',reason:name+'捎来口信，邀你去'+venues[courtships[id].place][0]+'见面。'};
 if(c.easy&&typeof romanceGuidance==='function'&&r.stage)return {key:'love:'+id,label:'约见'+name,short:'见'+name,reason:romanceGuidance(id)};
 return {key:'love:'+id,label:(r.stage==='met'?'回应':'约见')+name,short:'见'+name,reason:r.stage==='met'?name+'还记得那回'+courtships[id].dates[r.memory][2]+'，这次可以当面说说心意。':r.plan?'想换个人见，在「约会」里选人。':name+'还在等你。再见一面，或约个旁人。'};
}
function romanceSheet(){
 const c=state.life;
 const order=id=>c.quarrel?.hurt===id?-4:c.invitedLove===id?-3:c.lastLove===id?-2:isLover(id)?-1:loveEntry(id).stage==='met'?0:1;
 const seats=['shen','lu','he','rong','qiu','pei','luo','bo','du','ji','yan','wen','mei','xu','shao'];
 const links=Object.entries(courtships).sort(([a],[b])=>order(a)-order(b)||seats.indexOf(a)-seats.indexOf(b)).map(([id,t])=>{
  const able=lifeReady('love:'+id);
  const label=able?(loveEntry(id).stage?'见'+correspondents[id][0]:t.first):'看'+correspondents[id][0]+'的名册';
  const status=c.invitedLove===id?'送来了邀约':loveStatus(id);
  const guidance=c.easy&&loveEntry(id).stage?(romanceRead(id).dateTalk?romanceGuidance(id):(courtHistory(id).pending&&threadHint(id)||dateLevelHint(id))):'';
  return lbutton(able?'love:'+id:'person:'+id,label,correspondents[id][1]+' · '+currentAge(id)+' 岁 · '+(loveEntry(id).stage?'亲密度 '+dateLevel(id)+' · '+status+(guidance?'。'+guidance:''):venues[t.place][0]));
 }).join('');
 lifeSheet('想约谁见面？','<p>想约谁，就给谁捎句话。'+(!c.job&&!c.registered?'你还没安顿。先选住处或差事，才方便约人见面。':'')+'先看邀约，赴约才花行动。可以同时和几人往来。</p>'+(troubleHint()?lbutton(troubleHint().key,troubleHint().label,troubleHint().reason):'')+(incomingHint(true)?lbutton(incomingHint(true).key,incomingHint(true).label,incomingHint(true).reason):'')+(typeof familyButton==='function'?familyButton():'')+((c.job||c.registered)&&Object.keys(courtships).filter(rivalEligible).length>=2?rivalryLink():'')+(c.s>=4&&Object.keys(courtships).some(loveEndAllowed)?lbutton('early','商量相伴离宫','把这一段生活定下来，之后仍可继续当前存档'):'')+(!c.registered&&!c.job?lbutton('register','先找落脚处','借住南埠或另挑差事'):'')+lbutton('date-box','信物匣 · 买东西、读来信','带信物赴约，触发专属互动')+links+lifeBack('people'),true);
}

function contactSheet(id){
 if(!state.started||atTitle){
  const p=correspondents[id];
  lifeSheet(p[0],'<div class="profile"><img alt="" src="'+performanceSrc(id,'neutral')+'"><div><h3>'+p[1]+'</h3><p>'+personalScenes[id][0]+' · '+courtships[id].age+' 岁</p><p>'+venues[p[2]][0]+'　·　'+p[3]+'</p></div></div><p>'+p[4]+'</p><p>在外院拜访后，才会知道这位故人的来处。</p>'+button('roster','返回人物志','people','alt'),true);
  return;
 }
 const p=correspondents[id],b=bondOf(id),c=state.life,job=currentCareer(id);
 const ok=lifeReady('visit:'+id);
 const picture=hasPerformance(id)?'<img alt="" src="'+performanceSrc(id,moodFor(id))+'">':'<div class="signet">'+p[3]+'</div>';
 const past=arcDossier(id);
 const night=!!(c.night&&mainCast.includes(id)),rel=state.relations[id]||RELATION_DEFAULT();
 const alive=state.alive[id]!==false,final=state.fates[id];
 const notes=night?'<h4>内廷见闻</h4><p>信任 '+rel.trust+'　疑心 '+rel.suspicion+'</p>'+CHARACTER_LORE[id].filter(l=>!l.always&&loreUnlocked(l,id)).map(l=>'<p>'+l.text+'</p>').join('')+(state.memories[id]||[]).map(m=>'<p>'+escapeHTML(m.text)+'</p>').join(''):'';
 const loveLink=c.easy&&Object.hasOwn(courtships,id)?(lifeReady('love:'+id)?lbutton('love:'+id,loveEntry(id).stage?'和'+p[0]+'谈感情':courtships[id].first,'来京时你二十二岁，对方'+courtships[id].age+'岁 · '+loveStatus(id)):loveEntry(id).stage?'<p>'+loveStatus(id)+'</p>':''):'';
 const stateText=b.betrayed?'你们自此断了往来。':b.step===2?p[6]+' · 限'+dateName(b.due):b.step===3?p[7]:b.step===4?(b.breach==='sold'?soldConfidence[id]:p[8]):b.step===5?(b.delegated?'你花了两钱托人办完这件事。':'你们已把旧话说开。'):p[4];
 lifeSheet(p[0],'<div class="profile">'+picture+'<div><h3>'+(alive?job?.role||p[1]:'故人 · '+p[1])+'</h3><p>'+venues[p[2]][0]+' · 好感 '+b.like+'</p></div></div><p>'+escapeHTML(final||stateText)+'</p>'+notes+loveLink+
 (c.easy&&!night&&lifeReady('court:'+id)?lbutton('court:'+id,threadOffer(id).label,threadOffer(id).free?'接着上次的话 · 免费':'和'+p[0]+'办事 · 1 次行动'):'')+
 (c.night&&state.flags.spentFavor===id?'<p>今夜受托于你。</p>':'')+
 (c.flags.partner===id?'<p>'+(c.promiseEnd||'你们约好，往后要一起过日子。')+'</p>':'')+
 (c.letters?.[id]?.choice!=null&&npcAlive(id)?'<h4>信后</h4><p>'+letterAftermath(id)+'</p>':'')+
 (lifeReady('passage:'+id)?lbutton('passage:'+id,c.crossing?'安排行船':crossingStories[id].title,'南埠 · 尚可商量'):'')+
 (lifeReady('letter:'+id)?lbutton('letter:'+id,'读来信 · '+tieStories[id].title,'本季内回复'):'')+
 (ok?lbutton('visit:'+id,b.step===2?'赴约 · '+p[6]:b.step===1?'再见'+p[0]+'，听听有什么难处':'去见'+p[0],extensionFor(id)?'可亲赴，也可请人改期':'用一次行动'):'')+

 (petitionNote(id)?'<h4>密帖 · '+petitions[id][0]+'</h4><p>'+petitionNote(id)+'</p>':'')+
 (lifeReady('petition:'+id)?lbutton('petition:'+id,b.betrayed?'撤回密帖，取消对'+p[0]+'的指控':'替'+p[0]+'作保或告发',b.betrayed?'退回赏钱或用考册抵罪':'具保、请人出面或递密帖'):'')+
 (job?'<h4>履历</h4><p>'+job.text+'</p>':'')+past+guideButton('好感与数值怎么看')+
 (b.step?lbutton('person:'+p[10],'来往 · '+correspondents[p[10]][0],inLife()?'守约会增进交情，递密帖也会牵连此人':'翻看此人的去向'):'')+lifeBack('people'),true);
}
// Translate labels in pre-tutorial receipts on display only. Preserve quoted dialogue.
function readableDelta(delta=''){
 return escapeHTML(delta||'').replace(/(民心|声望|案证|风声)(?= [+-]\d+)/g,k=>({民心:'街坊支持',声望:'上司认可',案证:'查案进度',风声:'怀疑度'})[k]);
}
function diarySheet(){
 const c=state.life;
 lifeSheet('在京手记','<h3>'+escapeHTML(state.name)+'　'+(c.easy?'在京手记':GOALS[state.goal].label)+'</h3>'+'<p>'+currentPurpose()+'</p>'+caseNotes()+lbutton('world','重读来京缘由和这里的规矩')+guideButton()+
 (lifeReady('work')?lbutton('intentions',c.intent?'换个打算':'选一件想做的事',(c.easy?nextStep()?.reason:intention()?.[0])||'选好后，主画面会告诉你下一步去哪'):'')+
 '<details><summary>想要哪种结局？看看还差什么</summary>'+(c.job?crossroads().options:[]).map(o=>'<p>'+o.title+' · '+(o.locked||o.hint)+'</p>').join('')+'</details>'+
 c.journal.slice().reverse().map(r=>'<h4>'+r.stamp+'　'+r.title+'</h4><p>'+r.text+'</p><small>' +readableDelta(r.delta)+'</small>').join(''),true);
}
function siteLinks(id){
 const c=state.life,last=c.places[id],links=[];
 const route=(key,title,detail)=>{if(lifeReady(key))links.push(lbutton(key,title,detail))};
 const story=last===3?'再花 2 钱打听粮船的事':last?'接着查，'+walkNext[id]:siteTasks[id][2];
 route('walk:'+id,story,'先听来龙去脉，不花次数');
 if(isLoose(id))route('thread:'+id,'接着查当差时的疑点',fieldThreads[id].title);
 for(const [project,v] of Object.entries(ventures)){
  const r=c.plans?.[project];
  if(r?r.site!==id:v.place!==id&&actionSite(project,1)!==id)continue;
  if(built(project)){
   if(runAvailable(project))route('run:'+project,enterprises[project].action,'这季可经营一次');
   continue;
  }
  const step=!r?0:r.stage==='ready'?2:1;
  const task=step?ventureSteps[project][step]:v.ways[v.place===id?0:2];
  route('venture:'+project,task,step?'上次没办完，可以接着做':v.title+'，共三步');
 }
 return links.join('');
}
function showLifeEvent(){
 const c=state.life;
 if(c.result){
  const r=c.result;
  if(r.together)return showDateScene(r.together);
  const step=nextStep();
  const label=c.easy&&step?step.key==='menu'?'换个目标':'换个安排':c.hearing?'查看新证据':!c.job&&!c.registered?'先安顿住处':c.s===12&&!c.extended?'决定是否入内廷':c.used>=4?'季末 · '+(c.extended?laterStory():seasonalStories[c.s])[2]:step?'回外院，做别的事':c.used===0?'进入'+dateName(c.s):'回到外院';
  const proceed=step?button('life-follow','<span>'+step.label+'</span>','','vermilion'):'';
  const back=step?button('life-next',label,'','alt'):primary('life-next',label);
  const action=c.easy&&['print','stamp'].includes(c.hearing)?hearingOptions():c.easy&&c.used===4&&!c.hearing?seasonButtons():proceed+(c.easy&&step?button('life-change',label,'','alt'):back);
  const switchDate=c.easy&&step&&(c.intent==='romance'||/^(love|arc|intimate|family|trouble):/.test(c.previous?.key||''))&&step.key!=='romances'?button('life-another','约别人','','alt'):'';
  const budget=c.easy&&step?'<small>'+(c.result.stamp!==dateName(c.s)?dateName(c.s)+' 可做 ':'这季还可做 ')+(4-c.used)+' 件事　·　手里有 '+c.money+' 钱</small>':'';
  lifeSheet(r.title,'<p class="consequence">'+escapeHTML(r.body).replaceAll('\n','</p><p>')+'</p><small>'+readableDelta(r.delta)+'</small>'+firstLessons(r.lesson)+budget+action+switchDate+guideButton());
  return;
 }
 if(!c.open)return;
 const d=lifeOptions();
 if(c.open.startsWith('court:')&&!d.face){
  const level=c.open==='court:rise'?courtRead().rank+1:courtRead().rank;
  scenery(rankScene(['bid','steward','council','regent','council'][level]),null);
 }else if(d.face){
  scenery(c.open==='register'?rankScene('bid','arrival'):c.open.startsWith('court:')?'place-'+d.face:d.background,d.face);
  weatherLife();syncSoundScene();
 }
 if(!c.easy&&c.s===11&&c.open.startsWith('venture:')){
  const stage=c.plans?.[c.open.split(':')[1]]?.stage;
  const need=stage==='ready'?1:stage?2:3;
  if(need>4-c.used)d.body='三年期满前只剩 '+(4-c.used)+' 次行动。这件事至少还要 '+need+' 次，来不及办完。\n'+d.body;
 }
 const kid=c.open.startsWith('family:request-')&&familyChildren().find(ch=>ch.id===c.open.slice('family:request-'.length));
 const portrait=kid?'<span class="headshot"><img class="acting" src="'+childPortraitSrc(kid)+'" alt=""></span>':d.face&&c.open!=='first'?'<span class="headshot"><img class="acting" src="'+performanceSrc(d.face,moodFor(d.face))+'" alt=""></span>':'';
 // Keep the scene's original choice indices. Only the display order changes.
 const ordered=d.options.map((o,i)=>({o,i})).sort((a,b)=>c.easy?Number(!!a.o.locked)-Number(!!b.o.locked):0);
 const sharedGate=d.confessionGate;
 const firstLocked=sharedGate&&ordered.find(({o})=>o.locked===sharedGate);
 const choices=ordered.map(({o,i})=>{
  const together=sharedGate&&o.locked===sharedGate;
  const intro=together&&firstLocked.i===i?'<div id="vow-reason"><strong>何时能定下关系</strong>'+escapeHTML(sharedGate)+'</div>':'';
  const relation={public:'公开交往',private:'秘密交往',open:'坦白',affair:'隐瞒',replace:'分手后交往'}[o.loveAct];
  const hint=together?(relation?'<em class="vow-route">'+relation+'</em>':''):'<small>'+(o.locked||o.hint)+'</small>';
  const attrs='data-index="'+i+'" '+(o.thread?'data-thread="'+o.thread+'" ':'')+(o.tool?'data-secret ':'')+(o.locked?'disabled ':'')+(together?'aria-describedby="vow-reason"':'');
  return intro+button('life-pick','<i class="door"><i></i><i></i></i><span>'+o.title+hint+'</span><b>›</b>','','row',attrs);
 }).join('');
 const site=c.open.startsWith('site:')?c.open.slice(5):null;
 if(site){
  const shop=site==='market'?lbutton('shop','买东西','先看价钱，买下才花 1 次行动'):'';
  lifeSheet(d.title,'<div class="quote">'+portrait+'<p>'+escapeHTML(d.body)+'</p></div><div class="list">'+shop+choices+siteLinks(site)+'</div>'+guideButton());
  return;
 }
 const [eventType,eventPerson]=c.open.split(':');
 const favors=eventType==='love'&&romanceMotiveReady(eventPerson)?lbutton('favor:'+eventPerson,'听'+correspondents[eventPerson][0]+'说眼前的难处',romanceMotiveHint(eventPerson)):'';
 const arc=eventType==='love'?arcHint(eventPerson):null;
 const threadLinks=eventType==='love'?(rumorSource(eventPerson)?lbutton('rumor:'+eventPerson,'解释传到对方耳里的那句话','他听到了别人的说法，想由你亲口说明'):'')+(reckonReady(eventPerson)?lbutton('reckoning:'+eventPerson,'问她那笔轿钱','你已经查到了收据，想听她亲口说明'):'')+(arc?.ok?lbutton(arc.key,arc.label,arc.reason):''):'';
 const safeguard=c.open==='cross'&&crossingWarning()?lbutton('withdraw:'+c.crossing.id,'先去南埠劝人留下','救下'+correspondents[c.crossing.id][0]+'，再定去留'):'';
 const stuck=d.options.every(o=>o.locked);
 const fallback=stuck&&lifeReady('site:wharf')?lbutton('site:wharf','先去南埠运货','挣三钱，再回来办事'):'';
 const other=c.open.startsWith('hearing:')?lbutton('later','先收下口信，改天再谈','不放弃这条线索，查案手记能重开'):c.easy&&c.open.startsWith('venture:')?button('close','先不决定，保留进度','','alt'):c.open==='rest'?lbutton('skip','跳到下一季','查看将错过的事，确认后才过季')+(lifeReady('early')?lbutton('early','提前离宫，选择结局','先看去处，选定才结束本局'):''):'';
 // Show the first outing as an optional recollection, separate from today's conversation.
 const memory=d.dateMemory;
 const dialogue=memory?d.body.replace('\n'+memory.text,''):d.body;
 const recall=memory?'<details class="records date-memory"><summary>初约 · '+escapeHTML(memory.name)+'</summary><p>'+escapeHTML(memory.text)+'</p></details>':'';
 lifeSheet(d.title,'<div class="quote">'+portrait+'<p>'+escapeHTML(dialogue).replaceAll('\n','<br>')+'</p></div>'+questionMarkup()+safeguard+'<div class="list">'+choices+'</div>'+threadLinks+favors+fallback+other+recall+(c.fromSite?lbutton('site:'+c.fromSite,'回到'+venues[c.fromSite][0]+'，做别的事'):'')+guideButton());
}
function lifeClick(key){
 if(state.life?.easy&&key.startsWith('family:rename-')){
  const id=key.slice(14),child=familyChildren().find(c=>c.id===id);if(!child)return;
  if(typeof familyCanControlChild==='function'&&!familyCanControlChild(child)){lifeSheet('改名须另谈契约','<p>孩子已经正式送入另一户，改名和培养由收养户安排。可以查看契约，另谈保留原名，或按约赎回。</p>'+lifeBack('family:child:'+id));return}
  lifeSheet('给孩子取个小名','<p>名字随你决定，身世、形象和已经经历过的事都会保留。</p><label for="family-name">小名</label><input id="family-name" maxlength="12" value="'+familyEscape(child.name)+'" autocomplete="off">'+button('family-name-save','记下这个名字','','vermilion','data-key="'+id+'"')+lifeBack('family:child:'+id));
  return;
 }
 if(state.life?.easy&&(key==='family:album'||key.startsWith('family:child:'))){
  const childId=key.slice('family:child:'.length);
  lifeSheet(key==='family:album'?'家里的孩子':'孩子的近况',key==='family:album'?familySheetHTML():childSheetHTML(childId),true);
  return;
 }
 const [type,id]=key.split(':');
 switch(type){
  case 'date-box':dateBox();break;
  case 'decline':{
   const c=state.life;
   if(c.easy&&c.result&&['print','stamp'].includes(c.hearing)){
    afterLifeResult();
    if(resolveLife(lifeOptions().options.findIndex(o=>o.decline))){commit();showLifeEvent()}
   }
   break;
  }
  case 'shift':directShift();break;
  case 'pay':case 'season':{
   const c=state.life;
   if(c.easy&&c.used===4&&c.result){afterLifeResult();commit()}
   if(type==='pay')easyClose();
   else if(setDecision(key)){saveState();showLifeEvent()}
   break;
  }
  case 'receipt':showLifeEvent();break;
  case 'menu':lifeMenu();break;
  case 'jobs':moreJobs();break;
  case 'career':officeSheet();break;
  case 'skills':talentSheet();break;
  case 'apprentice':learnDateSkill(id);commit();talentSheet();break;
  case 'invest':invest(id);commit();talentSheet();break;
  case 'affairs':affairsSheet();break;
  case 'world':worldSheet();break;
  case 'later':postponeHearing();go();break;
  case 'resume-hearing':{const c=state.life;if(c.pendingHearings?.includes(id)&&!c.result){c.hearing=id;c.open='hearing:'+id;saveState();showLifeEvent()}break}
  case 'rivals':rivalrySheet(id);break;
  case 'power':courtSheet(id);break;
  case 'romances':romanceSheet();break;
  case 'people':peopleSheet();break;
  case 'person':contactSheet(id);break;
  case 'map':mapSheet();break;
  case 'ventures':ventureSheet();break;
  case 'diary':diarySheet();break;
  case 'intentions':intentionSheet();break;
  case 'intent':if(lifeReady('work')||state.life.registered){
    const c=state.life;c.intent=id==='none'?null:id;c.pinned=true;c.open=null;go();
    if(c.easy&&id==='folk'&&!c.lastFriend)peopleSheet();
    if(c.easy&&id==='romance')romanceSheet();
   }break;
  default:if(setDecision(key)){saveState();showLifeEvent()}
 }
}
function rollOfLife(){
 if(!state.life)return '';
 const c=state.life;
 const extra=enterpriseFates()+(c.promiseEnd?'<h4>相守之约</h4><p>'+c.promiseEnd+'</p>':'')+(c.lastLetters||[]).map(t=>'<p>'+t+'</p>').join('');
 const dear=Object.keys(c.loves||{}).filter(id=>loveEntry(id).stage).map(id=>'<h4>'+correspondents[id][0]+' · 情意</h4><p>'+loveAfter(id,c.path?.startsWith('love:')?c.path.slice(5):null)+'</p>').join('');
 return extra+dear+(typeof rivalryAfter==='function'?rivalryAfter():'')+Object.entries(correspondents).map(([id,p])=>{
  const after=currentCareer(id);
  if(mainCast.includes(id))return after&&!bondOf(id).betrayed?'<p>'+p[0]+'留下的事　'+after.ending+'</p>':'';
  const text=state.fates[id]||(bondOf(id).betrayed?petitionNote(id):'')||c.stayed?.[id]||letterAftermath(id)||after?.ending||(bondOf(id).step===4?(bondOf(id).breach==='sold'?soldConfidence[id]:p[8]):bondOf(id).step===3?p[7]:'仍在'+venues[p[2]][0]+'当差。');
  return '<h4>'+p[0]+'　'+(!npcAlive(id)?'故人':after?.role||p[1])+'</h4><p>'+text+'</p>'+(c.path==='friend:'+id?'<p>回来后，与你一道出宫。</p>':'');
 }).join('')+lbutton('diary','翻看三年手记');
}

function ventureSheet(){
 const c=state.life;
 lifeSheet('想做哪件事？','<p>先选地方，再找帮手，最后拿主意。每步算一件事，下季还能接着做。</p>'+
 Object.entries(ventures).map(([id,v])=>{
  const r=c.plans?.[id];
  const hint=!r?ventureSteps[id][0]:r.stage==='open'?venues[r.site][0]+' · '+(workingAlly(r)?correspondents[r.ally][0]+'合办':'自办')+'，可以辞掉宫里的差事':r.stage==='ready'?ventureSteps[id][2]:ventureSteps[id][1];
  if(runAvailable(id))return lbutton('run:'+id,enterprises[id].action,'这季可经营一次');
  return lbutton('venture:'+id,planStatus(id),hint,built(id));
 }).join('')+lifeBack('map'),true);
}

function intentionSheet(){
 const c=state.life;
 if(c.easy)return lifeSheet('你想做什么？','<p>只换主画面的提示，不花行动次数，做过的事都还在。</p>'+
 Object.entries({court:'争掌印，自己决定谁上位',trade:'升职，接私活',free:'攒 20 钱回北渠安家',folk:'找个朋友一起离宫',romance:'谈场恋爱，约喜欢的人',record:'查姐姐的死因',school:'给孩子们开夜学',clinic:'带药车上门看病',ferry:'开渡船接客',none:'自己安排，不定目标'}).map(([id,title])=>lbutton('intent:'+id,(id===c.intent?'✓　':'')+title,ventures[id]?built(id)?enterprises[id]?'每季可回去经营一次':'已经办成':ventureSteps[id][c.plans?.[id]?.stage==='ready'?2:c.plans?.[id]?1:0]:id==='free'?'已有 '+c.money+' 钱，够 20 钱可带着安家':'',id==='record'&&built(id))).join('')+lifeBack('menu'),true);
 lifeSheet('接下来想做什么？','<p>选好后，主画面会告诉你下一步去哪。随时能换，不影响进度。</p>'+
 Object.entries({...Object.fromEntries(Object.keys(ventures).map(id=>[id,planStatus(id)])),trade:'升职，选喜欢的职业',free:'攒够 20 钱回家',folk:'找个愿意一起出宫的人',none:'不定打算，走到哪儿算哪儿'}).map(([k,name])=>lbutton('intent:'+k,(k===c.intent?'✓　':'')+name)).join('')+lifeBack('diary'),true);
}

function bookmarkLabel(data){
 if(!data)return '还没有夹过书签';
 const c=data.life;
 const where=data.ending?data.ending.title:c&&!c.night?
  (c.job?dateName(c.s)+' · '+offices[c.job].name+' · '+(c.journal.at(-1)?.title||'外院'): '外院初春'): SCENES[data.scene].label;
 return escapeHTML(data.name+'　'+where);
}
function bookmarkSheet(i,note=''){
 const label=n=>'书签'+['','一','二','三'][n];
 if(!bookmarkSlots.includes(i)){
  sheet('另存与重读','<p>三枚书签各留一段前尘。重新开局不会改动它们。只保存在这个浏览器。</p>'+
   bookmarkSlots.map(n=>button('slot','<span>'+label(n)+'<small>'+bookmarkLabel(readBookmark(n))+'</small></span>','book','row','data-index="'+n+'"')).join(''),'drawer life','settings');
  return;
 }
 const old=readBookmark(i),attr='data-index="'+i+'"';
 sheet(label(i),(note?'<p>'+note+'</p>':'')+'<h4>夹在此处</h4><p>'+bookmarkLabel(old)+'</p>'+
  (old?button('recall','<span>从书签重读<small>替换当前自动进度，书签保留。</small></span>','book','row',attr):'')+
  (state.started?'<h4>此刻</h4><p>'+bookmarkLabel(state)+'</p>'+button('preserve',old?'用此刻覆盖这枚书签':'把此刻存进书签','scroll','row',attr):'')+primary('close','合上'),'decision life','bookmarks');
}
