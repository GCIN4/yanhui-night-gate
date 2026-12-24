// The current story is local to the capital. Knowledge follows witnessed events.
const characterDossiers={};
const ORIGIN_STORIES={
 scribe:'你在北渠账房做过学徒，平日替乡邻抄契、写信。姐姐进京后，你留在家乡，替她照看那间漏雨的旧屋。',
 canal:'你生在北渠水边。三年前断粮，家里靠姐姐从京中寄来的钱渡过荒年。你会认水路，也知道一碗米得来有多难。',
 inner:'你从前在外院服过短役，期满回了北渠。你认得这里的门牌，却没有能替你担保的旧主。姐姐留京后，你们一直靠书信来往。'
};
function registrationDecision(){
 return episode('去留由你',
  '“掌事能做主，能不能让我来当？”\n门房笑出了声。容砚秋却问你：“你姐姐来京时，也问过这句话。你知道她后来怎么说的么？”\n她把名帖推过来。“她说，得先有个地方落脚。”',[
  move('暂住南埠，余下时间自己安排','免费登记客居。零工抵食宿，不领官署工钱，随时能选差事。','你把小包袱放到南埠的一张空床上。房东指了指院里的水缸，明早帮着担满便算一日饭钱。房东给你指了几家熟识的街坊，说要寻人帮忙，可以先捎口信。你把姐姐的信压在枕下。天黑以后，仍有很长的时辰，够你去见一个人。',{}, {guest:true,free:true}),
  move('住外院值房，先挑一份差事','接着选抄书、分药、点货或点灯。选定后才入职。','容砚秋让门房留一盏灯，又把招工帖交给你。“只挑自己做得来的。学不会，可以换。你姐姐那本账，我先替你留着。”',{}, {registerJob:true,free:true}),
  move('借住南埠，争外院掌事','先拉拢一人，或拿走对方手里的权。无需入职或查案。','你说：“替我在南埠留张床。等我坐上那把椅子，头一个请你喝茶。”\n容砚秋听笑了。“好。管荐人的挑人手，管采买的握钱袋，守门的管谁进宫。你能让其中一家听你的，掌事就有得争。”',{}, {bid:true,guest:true,free:true})
 ],'rong','arrival');
}
function worldSheet(){
 const c=state.life;
 lifeSheet('来京的前因后果',
 '<h3>你为何在这里</h3><p>你来京时二十二岁，原是北渠人。'+escapeHTML(ORIGIN_STORIES[state.origin])+'</p>'+
 '<p>故事开始前七天，县衙送来姐姐在京落水身亡的报丧文书。你带着她的旧信进京，原本只想认领遗物、问清安葬的地方。账房却说，今早还有人用她的名领钱。</p>'+
 '<h3>尚宫病后，谁来做主</h3><p>外院办事要挑人、付钱、开门。管住一处便能争掌事，两处可做三司总领，三处齐了能取大印。可以共管，也能夺权。被夺权的人下季会来讨说法。查案、入职与恋爱都由你自己决定。</p>'+
 '<h3>三年前发生过什么</h3><p>北渠闹荒，朝廷从京中拨粮。官榜说归字号粮船沉了，四十七名船工遇难。姐姐替那条船记过账。旧案和她的死如何相关，要依你亲自问到的人和查到的东西判断。</p>'+
 (c?.plans?.record?.stage==='open'?'<p>你已找到轿夫，知道姐姐并非落水，而是在内廷问供后由轿送往义庄。赈粮的去向仍须另查。</p>':'')+'<h3>这里的规矩</h3><p>外院是官署、工坊与家眷居处。绮春别院是宫门外的王府歇处和授课地，受邀可以去。宫市和南埠也在宫门外，拜访、谋生都能去。内廷有门禁，认识女官或郡王，不等于可以随意进宫。</p>'+
 '<p>织造院经手人名和物料，漕运军经手船和粮，内廷司礼掌门帖与问供。要让官府改一行字，往往得找不止一个人。人物的难处与过去，都绕不开这些规矩。</p>'+
 '<h3>你的日子怎样过</h3><p>'+(typeof authorityResidenceContext==='function'?escapeHTML(authorityResidenceContext()):'')+'</p><p>客居时以日常散工抵食宿，手里的 '+(c?.money??4)+' 钱可另作打算。选官署差事后，当过差才在季末另领工钱。每季四次行动代表你抽空做的四件要事，一次赴约也包括安排往返和共处的时日。看名册不扣次数，选定办事或赴约才扣。</p>'+
 '<p>你可以先交朋友、发展感情，也可以查姐姐的事。日程能换，线索和关系会留下。满三年是一次去留选择，想继续生活也可以。回乡不用赎身；二十钱是另置住处的安家本钱。</p>'+
 primary('close','记住了，回去安排'),true);
}
function currentPurpose(){
 const c=state.life;
 if(!c.registered&&!c.job)return '先找住处，或核对账簿。你还没有接受任何差事。';
 if(c.intent==='court')return courtNext();
 if(c.pendingHearings?.length)return '有人捎来了旧案的消息，放在「查案手记」。可以晚些再听。';
 if(c.intent==='record'){
  if(built('record'))return '姐姐的死因查到了。要不要再追赈粮的去向，由你决定。';
  return ventureSteps.record[c.plans?.record?.stage==='ready'?2:c.plans?.record?1:0]+'。查案搭档和恋人可以另选。';
 }
 if(c.intent==='romance')return '先挑想见的人。亲密度够了，会有和过去、眼前处境有关的新事，随时能换人。';
 if(c.intent==='trade')return c.job?'当差有工钱，也能学手艺。两次普通当差后看是否升职。':'你还没入职。想另挣钱可挑差事，也能去南埠搬货。';
 return '你已在京中有落脚处。见人是经营关系，当差是挣钱学手艺，查账是追问姐姐的事。';
}
function arcRecord(id){return state.life.arcs?.[id]||{done:[],choices:[],read:0}}
function arcIndex(id){return arcRecord(id).done.length}
function arcGate(id){
 const c=state.life,d=characterDossiers[id],r=arcRecord(id),i=r.done.length;
 if(!d||!loveOpen(id))return {ok:false,reason:'对方现在不便与你谈这件事。'};
 if(i>=d.chapters.length)return {ok:false,reason:'这三段往事已经办完，人物志里能重读。'};
 const need=[2,4,6][i],close=intimacy(id);
 if(close<need)return {ok:false,reason:'亲密度 '+close+' / '+need+'。约会、守约或一起办事都会增进感情。'};
 if(i===0&&!loveEntry(id).stage&&!bondOf(id).step)return {ok:false,reason:'先认识对方，再问这件私事。'};
 if(i===2&&c.s===r.lastSeason&&bondOf(id).step!==3&&!(c.companion===id&&built('record'))&&!(typeof familyHasSharedHistory==='function'&&familyHasSharedHistory(id)))
  return {ok:false,reason:'刚谈过旧事。下季再来，或先兑现和对方的约定、一起查明姐姐的死因。'};
 return {ok:true,reason:'第 '+(i+1)+' 段。先看看处境，选定做法才用一次行动。'};
}
function arcReady(id){return !!state.life.easy&&arcGate(id).ok}
function arcHint(id){
 const d=characterDossiers[id],i=arcIndex(id),gate=arcGate(id);
 return d&&i<3?{key:'arc:'+id,label:d.chapters[i].label||d.chapters[i].title,short:'见'+correspondents[id][0],reason:gate.ok?(d.chapters[i].label+'。先看清这件事，再决定如何回应。'):gate.reason,ok:gate.ok}:null;
}
function caseContext(id){
 const c=state.life,f=c.flags;
 if(id==='rong'&&built('record'))return c.reckon?.rong?'你已经听她解释过那笔轿钱。那次谈话，仍横在你们之间。':'轿夫说，替姐姐改送义庄的人付了双份轿钱。你查到的半张收据，指向容砚秋。';
 if(id==='luo'&&f.knownPrint)return '罗母已经亲口说过，她用木印代姐姐领钱。绾青知道你听过这番话，不会再把你当什么也不知道的外人。';
 if(c.companion===id&&built('record'))return '你们一起听过轿夫的证词。官榜上的落水，与你们亲耳听到的问供，并不是同一种死法。';
 if(c.companion===id&&c.plans?.record)return '你们约好一起追问姐姐的死因。今日的私事，随时可以转回那本旧账。';
 if(c.family?.told===id)return '你已把有孕的事亲口告诉了对方。说起以后，不再只是挑一处住址。';
 if(bondOf(id).step===3)return '你曾赴过对方的约。那次你肯到场，才有了眼下愿意多说的一句。';
 return '';
}
function arcDecision(id){
 const d=characterDossiers[id],i=arcIndex(id),ch=d.chapters[i],r=arcRecord(id);
 const earlier=i?d.chapters[i-1].options[r.choices[i-1]].text.match(/[^。！？]+[。！？]?/g).slice(0,2).join(''):'';
 const remembered=earlier?'\n上回你们已经做过决定。'+earlier:'';
 const context=caseContext(id);
 return episode(ch.title,[context,ch.body,remembered].filter(Boolean).join('\n'),
 ch.options.map((o,k)=>{const fx={...o.effects,[id]:(o.effects?.[id]||0)+1};return move(o.label,o.hint+' 用 1 次行动。',o.text,fx,{arcStep:i,arcChoice:k})}),id,venues[courtships[id].place][1]);
}
function recordArc(id,a,notes){
 const c=state.life,r=(c.arcs??={})[id]??={done:[],choices:[],read:0};
 if(a.arcStep!==r.done.length)return;
 c.lastTalk=id;
 const selected=characterDossiers[id].chapters[a.arcStep].options[a.arcChoice];
 if(selected.career){const who=selected.career.id||id;c.futures[who]=selected.career.route}
 if(selected.role){(c.personalRoles??={})[id]=selected.role}
 r.done.push(a.arcStep);r.choices.push(a.arcChoice);r.lastSeason=c.s;r.read=Math.max(r.read,(a.arcStep+1)*2);
 const ch=characterDossiers[id].chapters[a.arcStep];
 notes.push('你与'+correspondents[id][0]+'办过「'+ch.title+'」。人物志新增两段来历，下次会记得今天的选择。');
}
function arcDossier(id){
 const d=characterDossiers[id];if(!d)return '';
 const r=arcRecord(id),read=Math.min(6,r.read||r.done.length*2),known=!!(bondOf(id).step||loveEntry(id).stage);
 const paras=xs=>xs.map(t=>'<p>'+escapeHTML(t).replaceAll('\n','</p><p>')+'</p>').join('');
 let body='<h4>相处时见过的模样</h4>'+paras(d.portrait);
 if(loveEntry(id).confided)body+='<details><summary>上回说过的心事</summary>'+paras([personalScenes[id][4]])+'</details>';
 if(read)body+='<details><summary>已知来历 · '+read+' 段</summary>'+paras(d.history.slice(0,read))+'</details>';
 else body+='<p>这里收录更早的来历。相熟后一起办过具体的事，才会添上新的篇章。</p>';
 if(known&&inLife()){
  const next=arcHint(id);
  if(next)body+=lbutton(next.key,next.label,next.reason,!next.ok||!lifeReady(next.key));
 }
 if(r.done.length)body+='<details><summary>一起做过的事 · '+r.done.length+' 段</summary>'+r.done.map((i,k)=>'<h4>'+escapeHTML(d.chapters[i].title)+'</h4>'+paras([d.chapters[i].body,d.chapters[i].options[r.choices[k]].text])).join('')+'</details>';
 return body+troubleDossier(id);
}
function arcEnding(id){
 const r=arcRecord(id),d=characterDossiers[id];if(!d||!r.done.length)return '';
 const i=r.done.at(-1),a=d.chapters[i].options[r.choices.at(-1)];
 return '你们曾一道处理过「'+d.chapters[i].title+'」。'+a.text+(r.done.length<3?'仍有些旧话没有说尽，离京时你们都记得。':'这一次作出的取舍，成了往后再遇到难事时会翻出来谈的旧例。');
}
function reckonReady(id){return id==='rong'&&built('record')&&!state.life.reckon?.rong&&loveOpen(id)}
function reckonDecision(){
 return episode('那半张轿钱票',
 '你把收据放到容砚秋惯常坐的那张小桌上。戏票仍压在茶壶下面，今晚的戏已唱到第二折。\n“轿夫说，是你付了钱，把姐姐送去义庄。你知道她没落水，为什么直到我自己找到他，你都没说？”\n她没有碰收据。“我去迟了。人已经没气。我能做的，是不让他们把她扔进水里。”\n你问她先前领了谁的命。砚秋把两张戏票并在一起，手却一直按着其中一角。\n“我拿了让你姐去问话的门帖。那时我以为，抄一遍账，就能让她回去。你若想问我有没有害她，我没法拿那笔轿钱来抵。”',[
  move('请她把接人和送人的经过分开讲','私下保留证词，亲密度加 1。可以继续来往，也可以日后公开。','你没有把收据收回。砚秋去取了两张纸，一张写传召，一张写改送义庄。她写到你的姐姐走进哪道门，停了许久。你把另一盏灯点亮。“从这里说。别再替我省掉一句。”',{rong:1},{reckon:'private'}),
  move('请她签名，往后有事不能只靠口头答应','拿到她亲笔确认的证词，亲密度减 1。关系仍由你决定。','砚秋看完你写的经过，把误记的一处时辰改好，署了名。“这个你拿着。该用的时候，不必来问我。”她把戏票放回抽屉，另拿了张不写日期的空票，留在桌角。',{rong:-1},{reckon:'signed'})
 ],'rong','ledger');
}
function postponeHearing(){
 const c=state.life;if(!c.hearing||c.result)return;
 const id=c.hearing;c.pendingHearings??=[];if(!c.pendingHearings.includes(id))c.pendingHearings.push(id);
 c.hearing=null;c.open=null;
}
function pendingCaseButtons(){
 const c=state.life;
 return (c.pendingHearings||[]).map(id=>lbutton('resume-hearing:'+id,({print:'听罗母说明谁领了姐姐的钱',stamp:'核对棺材铺送来的木印',bowl:'听船户谈当年的领米单'})[id],'已留在这里，不必立刻处理')).join('');
}
function storyOpportunities(){
 const c=state.life,ids=[c.quarrel?.hurt,c.lastLove,c.companion].filter((id,i,a)=>id&&a.indexOf(id)===i);
 for(const id of ids){
  if(reckonReady(id))return {key:'reckoning:rong',label:'问容砚秋为什么付了那笔轿钱',short:'问那笔轿钱',reason:'你查到了收据。她的解释，得由你自己听。'};
  const a=arcHint(id);if(a?.ok)return a;
 }
 return null;
}

function currentCareer(id){return state.life?.personalRoles?.[id]||careerPaths[id]?.[state.life?.futures?.[id]]}

function incomingEligible(id,kind){
 const c=state.life,r=loveEntry(id);
 if(!loveOpen(id)||secretPairs().some(q=>q.hurt===id)||r.stage==='left'||r.stage==='friend')return false;
 return kind==='deep'?isLover(id)&&intimacy(id)>=5:(r.stage==='met'||isLover(id))&&intimacy(id)>=3;
}
function offerIncoming(notes,key){
 const c=state.life;
 if(c.incoming&&!incomingEligible(c.incoming.id,c.incoming.kind))delete c.incoming;
 if(!c.easy||!c.registered||c.incoming||c.visitRolled===c.s||!c.lastLove)return;
 // The draw is saved after a completed action. Restoring a bookmark never redraws it.
 const preferred=[c.lastLove,c.companion,...Object.keys(c.loves||{})].filter((id,i,a)=>id&&a.indexOf(id)===i);
 const candidate=preferred.map(id=>{
  const seen=c.visitsSeen?.[id]||[];
  const kind=incomingEligible(id,'deep')&&!seen.includes('deep')?'deep':incomingEligible(id,'early')&&!seen.includes('early')?'early':null;
  return kind?{id,kind}:null;
 }).find(Boolean);
 if(!candidate)return;
 c.visitRolled=c.s;
 const relevant=key==='venture:record'||key.startsWith('arc:')||key==='season';
 if(!relevant&&Math.random()>.35)return;
 c.incoming={...candidate,season:c.s,reason:caseContext(candidate.id)};
 const name=correspondents[candidate.id][0];
 notes.push(name+'来找你。对方没催，留了句话，忙完后到「约会」见一面。');
}
function incomingReady(id){
 const v=state.life.incoming;return !!v&&v.id===id&&incomingEligible(id,v.kind);
}
function incomingHint(includeDeferred=false){
 const c=state.life,v=c.incoming;
 if(!v||!incomingReady(v.id)||!includeDeferred&&v.later===c.s)return null;
 return {key:'intimate:'+v.id,label:correspondents[v.id][0]+'来找你了',short:'见'+correspondents[v.id][0],reason:'专程来见你。可以亲近，也能晚些再约。回应这件小事不占行动。'};
}
function incomingDecision(id){
 const v=state.life.incoming,d=intimacyVisits[id][v.kind];
 return episode(d.title,[v.reason,d.body].filter(Boolean).join('\n'),[
 ...d.options.map((o,i)=>move(o.title,o.hint+' 不占行动，亲密度加 1。',o.text,{[id]:1},{intimateChoice:i,free:true})),
 move('今天想自己待着，约好改日再见','不占行动，不降亲密度。这一段留待以后再约。',correspondents[id][0]+'听完点点头，没有追问。你们另约了日子，门前的灯仍留着。',{}, {intimateChoice:'later',free:true}),
 move('只聊眼前的事，不再亲近','不占行动，不改变现有恋人和朋友关系。','你把话题转回今日的见闻。两人照常走到巷口，各自回去，没有再替对方猜心意。',{}, {intimateChoice:'decline',free:true})
 ],id,venues[courtships[id].place][1]);
}
function recordIncoming(id,choice,notes){
 const c=state.life,v=c.incoming;if(!v||v.id!==id)return;
 if(choice==='later'){
  v.later=c.s;
  notes.push('这次相邀仍在「约会」里，想见时再来。');return;
 }
 const seen=(c.visitsSeen??={})[id]??=[];
 if(!seen.includes(v.kind))seen.push(v.kind);
 (c.intimateMemories??={})[id]??=[];
 c.intimateMemories[id].push({kind:v.kind,choice,season:c.s});
 delete c.incoming;
}

function troubleOf(id){return state.life.retaliations?.[id]}
function troubleReady(id){const r=troubleOf(id);return !!r&&!['settled','guarded','exposed','worked'].includes(r.phase)&&npcAlive(id)}
function triggerTrouble(snapshot,id,a,notes){
 if(!Object.hasOwn(retaliationPlots,id)||state.life.retaliations?.[id])return;
 const old=snapshot.loves?.[id],bond=snapshot.bonds?.[id];
 const refused=a.loveAct==='part'||a.loveAct==='friend'||a.intimateChoice==='decline';
 const closeness=Math.max(0,bond?.like||0);
 const entangled=bond?.step===3||snapshot.arcs?.[id]?.done?.length>=2||Object.values(snapshot.plans||{}).some(p=>p.ally===id&&p.stage==='open');
 if(!refused||closeness<3||!entangled||!['private','public'].includes(old?.stage))return;
 const c=state.life;
 (c.retaliations??={})[id]={phase:'warning',closeness,danger:closeness>=6?2:1,ticks:0,createdAt:c.journal.length,target:Object.keys(c.bonds).filter(k=>k!==id&&npcAlive(k)).sort((a,b)=>bondOf(b).like-bondOf(a).like)[0]||null};
 notes.push(retaliationPlots[id].warning+'\n这件事已留在「眼前的事」，再置之不理，过两次行动会有新的动静。拒绝亲近的决定仍由你保留。');
}
function advanceTroubles(notes,free,key){
 const c=state.life;
 if(free||key.startsWith('trouble:')||key.startsWith('errand-trouble:'))return;
 for(const [id,r] of Object.entries(c.retaliations||{})){
  if(!troubleReady(id)||r.createdAt===c.journal.length)continue;
  if(r.grace>0){r.grace--;continue}
  r.ticks++;
  const name=correspondents[id][0];
  if(r.ticks===2){
   r.phase='pressure';
   if(r.target)recordChange({[r.target]:-1});
   else recordChange({watch:1});
   notes.push(name+'开始借旁人的口传话。'+(r.target?correspondents[r.target][0]+'听见了另一种说法，对你的好感减 1。':'外院有人来问你们那笔旧账。')+'去「眼前的事」可当面谈判。再过两次行动，风险会加重。');
  }
  if(r.ticks===4){
   r.phase='attack';
   if(id==='pei'&&r.danger===2){
    recordChange({money:-Math.min(1,c.money),watch:1});
    r.attempted=true;
    notes.push('你夜归时被堵在巷口，刀光直冲胸前。你撞开旁门，院里有人提灯出来，来人才散去。袖口破了，手臂也受了轻伤，包扎用去一钱。对方留下王府的口信，这回已经从拦路升级成了刺杀。到「眼前的事」可以请护卫、交凭据或反制。');
   }else{
    recordChange({money:-Math.min(2,c.money),watch:1});
    notes.push(name+'扣住了两钱往来货款，门房也来查问。钱没齐便按实扣下。这件事仍可谈判，不需要答应恢复感情。');
   }
  }
 }
}
function troubleGoods(){
 const c=state.life;
 return [['副本','job:ink',c.jobs.ink.tool>0],['保医帖','job:herb',c.jobs.herb.tool>0],['过闸票','stock:boat',c.stock.boat>0],['荐书','stock:letter',c.stock.letter>0]].filter(a=>a[2]);
}
function troubleHint(){
 const id=Object.keys(state.life.retaliations||{}).find(troubleReady);
 return id?{key:'trouble:'+id,label:'和'+correspondents[id][0]+'谈清威胁与旧账',short:'处理旧账',reason:troubleOf(id).phase==='warning'?'对方已透出报复的意思。可谈价、换凭据、请人照应或反制。':'威胁已经影响你的日子。先看条件，选定才付出。'}:null;
}
function troubleDecision(id){
 const c=state.life,r=troubleOf(id),p=retaliationPlots[id],name=correspondents[id][0];
 if(r.viewJob)return episode(p.job.title,p.job.body,p.job.options.map((a,i)=>move(a.title,'用 1 次行动。办完这件事，旧约了结，不恢复恋爱。',a.text,{}, {troubleAct:'work'+i,locked:c.used>=4?'本季时间已用完，下季可办。':''})).concat(move('这差事先不接，改谈其他条件','不占行动。可以付钱、交换凭据、请人照应或反制。','你把要办的纸推回去，仍没有应下这一件事。',{}, {troubleAct:'terms',free:true})),id,venues[courtships[id].place][1]);
 const ally=Object.keys(c.bonds).filter(k=>k!==id&&['qiu','lu','yan','du','pei'].includes(k)&&npcAlive(k)&&bondOf(k).like>=3&&!bondOf(k).betrayed).sort((a,b)=>bondOf(b).like-bondOf(a).like)[0];
 const goods=troubleGoods()[0];
 const proof=c.plans?.record?.stage==='open'||c.reckon?.rong==='signed'||c.flags.printProof||c.flags.sealProof;
 const price=p.price;
 const opt=[
 ...(intimacy(id)>=5&&(arcIndex(id)>=1||bondOf(id).step===3)&&!r.usedMemory?[move('说起你们一起办过的事，请他先停手','亲密度至少 5，且确有共同经历。争取两次行动的时间，不恢复关系。',correspondents[id][0]+'原本背熟的话停在半途。你没有答应复合，只请他想想那日你们为何愿意站在一处。他把桌上的旧纸折好，答应先让来人回去。',{}, {troubleAct:'pause',free:true})]:[]),
 move('付 '+price+' 钱，换回旧约原件','按谈好的价钱了结往来，不答应亲近。',p.payoff,{money:-price},{troubleAct:'pay',free:true}),
 move(goods?'拿'+goods[0]+'换一纸两清凭据':'用办事凭据换一纸两清文书',goods?'交出这一件办事道具。对方收下才两清。':'需要副本、保医帖、过闸票或荐书中的一件。',(goods?'你将'+goods[0]+'放在桌上，说明愿用这件办事道具交换一纸停争凭据。对方收下，才肯重核彼此的往来。':'')+p.bargain.replace(/^[^。]*。/,''),{}, {troubleAct:'goods',goods:goods?.[1],free:true,locked:goods?'':'手上暂无可交换的道具。'}),
 move('问他要你办什么事','先听委托。不占行动，答应或拒绝仍由你。','你没有答应，只请他把条件说清。'+name+'拿出要你经手的那一页纸。',{}, {troubleAct:'job',free:true}),
 move(ally?'请'+correspondents[ally][0]+'替你看着来路':'雇人护送夜路，隔开对方的人',ally?'用 1 点交情。保住眼下的日子，旧账不会因此消失。':'花 2 钱，先把威胁挡在门外。',p.guard,ally?{[ally]:-1}:{money:-2},{troubleAct:'guard',free:true}),
 move('把你手里的原始凭据交给见证人，逼他退让','以查明的旧案证据留一份公开备份。亲密关系不复原。',p.expose,{standing:-1,watch:1},{troubleAct:'expose',free:true,locked:proof?'':'先有旧案凭据、印样或亲笔证词，才能让人替你作证。'})
 ];
 return episode(name+'的条件',(r.phase==='warning'?p.warning:p.confrontation)+'\n你要处理的是他拿来施压的旧账。答应亲近、花钱、办事，都须由你自己选择。',opt,id,venues[courtships[id].place][1]);
}
function recordTrouble(id,a,notes){
 const c=state.life,r=troubleOf(id);
 if(a.troubleAct==='pause'){r.grace=2;r.usedMemory=true;notes.push('争取到两次行动。旧账仍可用钱、凭据或委托了结。');return}
 if(a.troubleAct==='job'){r.viewJob=true;return}
 if(a.troubleAct==='terms'){delete r.viewJob;return}
 if(a.troubleAct==='goods'){
  const [kind,who]=a.goods.split(':');if(kind==='job')c.jobs[who].tool--;else c.stock[who]--;
 }
 r.phase=a.troubleAct==='guard'?'guarded':a.troubleAct==='expose'?'exposed':a.troubleAct.startsWith('work')?'worked':'settled';
 r.answer=a.troubleAct;
 notes.push(r.phase==='guarded'?'你保住了眼下的安全。对方留下的旧账会写入人物志，护送不等于复合。':'这笔纠纷按你的选择了结。你没有被登记为重新交往。');
}
function troubleDossier(id){
 const r=troubleOf(id);if(!r)return '';
 const names={warning:'已有威胁',pressure:'正在放话施压',attack:'已经动手',job:'条件仍在商量',settled:'已谈价了结',worked:'已办事解约',guarded:'有人护着你，来往已隔开',exposed:'原始凭据已交见证人'};
 return '<h4>与你的争执</h4><p>'+escapeHTML(names[r.phase])+'。'+escapeHTML(retaliationPlots[id].warning)+'</p>'+(inLife()&&troubleReady(id)?lbutton('trouble:'+id,'当面谈判或反制','可付钱、交换、看委托或请人照应'):'');
}

function affairsSheet(){
 const c=state.life;
 const visitor=incomingHint(true),threat=troubleHint(),opportunity=storyOpportunities();
 const caseStep=!built('record')?lbutton('venture:record',c.plans?.record?.stage==='ready'?'去问轿夫，姐姐是怎么死的':c.plans?.record?'接着找抬过姐姐的轿夫':'先查姐姐的丧葬账','这件事是为了核实报丧上的落水，不必先查完粮船大案'):'<p>你已经听到轿夫的说法。姐姐死因和粮船案要分开取证。</p>';
 lifeSheet('眼前的事','<p>'+currentPurpose()+'</p>'+
 (threat?lbutton(threat.key,threat.label,threat.reason):'')+
 (visitor?lbutton(visitor.key,visitor.label,visitor.reason):'')+
 (opportunity?lbutton(opportunity.key,opportunity.label,opportunity.reason):'')+
 pendingCaseButtons()+
 '<h4>姐姐的事</h4>'+caseStep+
 (c.flags.deferredLedger?lbutton('first','回账房看领钱簿','上次放下的开头仍在，不花行动'):'')+
 lbutton('romances','换个人见面','亲密关系不会替你改查案目标')+
 lbutton('world','重读来京缘由和这里的规矩')+lifeBack('menu'),true);
}

function rumorSource(id){
 return Object.entries(state.life.retaliations||{}).find(([who,r])=>r.target===id&&r.ticks>=2&&!r.rumorSettled&&npcAlive(who));
}
function rumorDecision(id){
 const [source,r]=rumorSource(id),who=correspondents[source][0],name=correspondents[id][0];
 return episode('传到'+name+'耳里的那句话',
 name+'没有像往常那样先问你吃过饭没有，而是将一张转过几手的便笺摊在桌上。上头说，你先借'+who+'的名头办了自己的事，等人讨个交代，才改口说不过是来往几回。\n“这话是他递来的。”'+name+'用手压住纸，不让风吹走，“你和他是怎样，我该听你说。可这里头若有我的名字，我总要问个明白。”\n你知道这几句话出在你们闹翻以后。要不要说明那笔牵连，说明到哪一步，仍由你决定。',[
 move('把拒绝与旧账分开，向他说明经过','用 1 次行动，修补这次传言造成的好感损失。不会替你和原来的恋人复合。','你从头讲到结束，没有替自己省去先答应过的事，也说清哪些条件后来变了。'+name+'将便笺折起。“好。往后他若再来，我不替你应，也不替他传。你自己的话，自己来同我说。”',{[id]:1},{rumorAnswer:'explain',rumorFrom:source}),
 move('只承认已断来往，其他的暂不说','用 1 次行动，不交出私事。对方仍保留疑问，传言记在这一回，不反复扣好感。','你把那个人的名字指给'+name+'看，只说关系已经结束，细账还未核清。对方将纸推回。“我能等。只别叫我替不知道的事签名。”你收起便笺，知道今天没有失去见面的机会，也没有把所有疑虑一笔抹去。',{}, {rumorAnswer:'reserve',rumorFrom:source}),
 move('把对方放话的事也传出去，逼他收手','用 1 次行动。放话者好感减 2，怀疑度加 1，来往的人会知道你们失和。','你没有销毁便笺，而是请人将原话带回去，连同谁来传过、谁肯作证，一并记清。消息绕回街口时，先前替人说话的也改了口。'+name+'没拦你，只将自己那一份说法留在桌上。“这句是我听见的，其余别替我添。”',{[source]:-2,watch:1},{rumorAnswer:'return',rumorFrom:source})
 ],id,venues[courtships[id].place][1]);
}

function currentAge(id){return courtships[id].age+Math.floor((state.life?.s||0)/4)}
