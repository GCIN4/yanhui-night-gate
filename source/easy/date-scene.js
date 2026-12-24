// A date spends its action in resolveLife. Subsequent beats only edit this saveable scene.
const dateVoices={
 lu:['拿马鞭在地上画了道线','别笑。我小时候连着输给我娘七回。她说再输就别姓陆。','我往后退半步，你可得看清楚，省得又说我赖。','把鞭套往身后一藏。“花还没挑好。明天再看。”'],
 shen:['把袖口挽过腕骨，量了量两边的距离','我爹教我，落笔前要想三遍。头一回请你出门，那封信我誊了七遍。','你看着我做什么？……好罢，方才那一箭，确实投歪了。','从案卷底下抽出张纸。满纸都是你的名字，最后一行才写到一个“展”字。'],
 he:['解下腰间的香袋，拿它压住签纸','头一年做买卖，赚了钱没敢花。夜里抱着钱匣，饿得把邻居家煎鱼的时辰都记住了。','好眼力。要是跟我去收香料，我可不敢再报虚价了。','把香袋翻过来给你看。里面缝了个歪歪扭扭的福字。“头一回学，针脚贵得很。”'],
 du:['抬脚把碍事的缆绳踢到一边','我头一回掌舵，船在水里打了三个转。岸上的姑娘跟着我走了一里地，看热闹。','这一手搁在船上，够吃半个月鱼了。','往你手心塞了颗热栗子。“手冷还逞强。剥吧，剥完还有。”'],
 pei:['把两枚黑子并排放好，权当记分','我小时候，府里谁也不肯赢我。有一回我闭着眼落子，他们竟也能输。','我看见了。落地之前碰了壶口，差这么一点。','拿走一颗棋子，过一会儿，又把手摊开给你挑。“你先。今天真让你先。”'],
 yan:['把一串铜钥按在腰间，不叫它响','有一把废钥匙我留了十年。开我家后门的。那条巷子早就没了。','别回头。巡夜的已经走远了。再陪我一局？','将那串钥匙交到左手，空出靠你这边的右手。走了十几步，始终没收回去。'],
 bo:['低头展平一角皱纸，顺手记下时辰','我记得那么多生辰，自己的只知道是个雨天。后来便挑了个最爱吃的果子上市的日子。','等等，方才那声咳是你么？风口凉，咱们换边站。','递过一包松子糖，纸上端端正正写着今日的日子。“这回我有得记了。”'],
 wen:['偏过头来，让右耳朝着你','鼓皮蒙好，第一声总是我自己听。有时没响，是我舍不得敲。','我听见了！你笑的那一声，比箭落下早。','在你手背轻轻敲了一长两短。“下回隔着门，听见这个就知道是我。”'],
 qiu:['把披风解下来搭在臂弯','岸上人一多，我就忍不住数。今儿数了两次，才想起来，我只等你一个。','手倒是稳。等开春了，教你在船上试。','走出几步又折回来，把披风给你系上。铜扣一声轻响，他才说：“慢点走。”'],
 xu:['用笔尾点着掌心，默念了两遍规矩','有个学生问我，相思的思字怎么讲。我讲了半日，他说，先生，你耳朵红了。','我方才说的是“未必输”。那个“未”字，你替我留着。','把笔藏回袖中。“有句话，写下来嫌酸，当面又说不出来。你……明日得闲么？”'],
 rong:['抖一抖袖，朝你行了个台上的礼','我头回登台忘了词，底下有人小声提了一句。我跟着唱，才知道那人串了戏。','听见没？这儿正该有人叫一声好。','轻轻哼起你最熟的那支曲子，唱到两人相逢，便停下来等你接。'],
 luo:['把一缕青丝线绕回指尖','我小时候想绣一条河。线用光了，才到对岸。娘瞧了瞧，说，这河倒是深。','你别眨眼，我要记住你方才得意的样子。','从袖里摸出一条新帕。绣的竟是你笑弯了的眉。'],
 ji:['把一小包杏仁搁在你手边','我最怕喝药。小时候把药倒进花盆，花死了，我还得替它看病。','慢些，刚吃过东西，笑岔气我可不管。','挑了最大的一颗杏仁给你，自己吃了碎的。“甜不甜？”'],
 mei:['把针别回袖上的小布枕','第一回拿到工钱，我买了双鞋。舍不得磨底，光着脚提回去的。','这回可叫我逮着了，你一着急便抿嘴。','蹲下身去替你理了理裙边。“你走两步，瞧，还绊不绊？”'],
 shao:['把一枚铜钱往手背上一扣','我爹说记账不能怕麻烦。我便把他偷喝的酒，一笔笔记给我娘看。','这一局要是收门票，咱俩今晚就能吃顿好的。','把铜钱在指间转了个圈。“正面你送我，背面我送你。”两面都贴了红纸。']
};
function dateTopic(x){
 return x.topic>0?laterTalk[x.id][x.topic-1]:dateReplies[x.id];
}
function outingStyle(id){
 const deck=loveEntry(id).outingDeck;
 if(deck?.length)return deck[0];
 const start={shen:2,lu:0,he:2,du:3,pei:1,xu:1,yan:3,wen:1,bo:2,rong:1,mei:3,luo:2,shao:0,ji:3,qiu:0}[id];
 return ((loveEntry(id).outings||0)+start)%4;
}
function dateInvitation(id){
 const n=outingStyle(id);
 if(n&&personalOutings[id])return personalOutings[id][n-1].slice(0,2);
 return [
 ['去夜市投一局壶','卖糖人的老翁在摊子旁摆了只细颈壶。三支竹箭换一朵糖花。你摸了摸荷包，老翁笑了：“今儿是我孙女出阁，谁来都能试。”'],
 ['沿河走，听听街上的曲子','有人在桥洞里拉胡琴。曲子到了半截，琴弦忽然断了一根。琴师看看围着的人，索性请大伙儿接着唱。'],
 ['去茶棚躲雨','茶棚只剩一条长凳。雨水从篷布的破洞滴下来，你们只好往中间挪。越挪越近，最后只剩一掌宽。'],
 ['去放一盏河灯','卖灯人把最后一盏莲花灯塞给你们。两张签，一支笔。河风吹过，灯芯险些灭了。']
 ][n%4];
}
function beginDateScene(id,kind,a,d){
 if(a.thread)return beginThread(id,a);
 if(a.homeDate!=null)return beginDateLevel(id,a,d);
 if(a.flirtInvite){
  const result=state.life.result;
  result.together={id,phase:'invite',flirt:true,title:'今夜有约',background:d.background,text:a.text,notes:result.body.slice(a.text.length).trim()};
  return;
 }
 const c=state.life,act=a.loveAct||'';
 if(!c.easy||!dateStories[id]||!(kind==='love'&&/^(date[01]|journey:(return|touch|repair|friction):\d|smalltalk:\d|meet|flirt|quiet|public|private|affair|replace|confide|answer|keep[01]|plan|open)$/.test(act)||kind==='intimate'&&typeof a.intimateChoice==='number'))return;
 const r=loveEntry(id);
 if(!c.loves?.[id]||romanceRead(id).tension||c.quarrel?.hurt)return;
 const repeat=['meet','flirt'].includes(act);
 const x=c.result.together={id,background:d.background,phase:'intro',text:a.text,title:d.title,first:act.startsWith('date'),round:repeat?outingStyle(id):-1,throws:[],score:0,wind:Array.from({length:3},()=>Math.floor(Math.random()*3)-1)};
 if(a.romanceStep==='touch'&&!romanceStory(id).touch.options[a.romanceChoice]?.contact)x.space=true;
 if(repeat)x.background=['arrival','ferry','rain-platform','water-gate'][x.round];
 if(repeat&&x.round&&personalOutings[id]){x.outing=true;x.title=personalOutings[id][x.round-1][0]}
 if(x.first&&!r.outingDeck)r.outingDeck=shuffledVisit(4);
 if(repeat){rememberOuting(x,r);prepareInterruption(x,r)}
 x.notes=c.result.body.slice(a.text.length).trim();
 const history=courtHistory(id);
 if(history.confidence&&!history.confidence.read&&repeat&&isLover(id)&&!x.space){
  x.text=correspondents[id][0]+'给你递来一句悄悄话：“'+history.confidence.echo+'”\n'+x.text;
  history.confidence.read=true;
 }else if(history.call&&!history.call.read&&isLover(id)&&!x.space){
  x.text=correspondents[id][0]+'又提起那日散值后的事。\n“'+history.call.memory+'”\n'+x.text;
  history.call.read=true;
 }else if(!recallIncident(x,r)&&r.dateLetter&&!x.first&&!x.space){x.text=correspondents[id][0]+'上回留的短笺，你还夹在袖里。\n“'+r.dateLetter+'”\n'+x.text;delete r.dateLetter}
 const entry=c.journal.at(-1);
 if(entry&&x.text!==a.text&&entry.text.startsWith(a.text))entry.text=x.text+entry.text.slice(a.text.length);
}
const dateSide=[
 null,
 ['跟着唱上一句','你唱得走了调。人群里有人噗嗤一笑，身旁却有人跟你唱了同一个错音。','拍着栏杆给琴师打拍子','桥下渐渐响起了掌声。琴师独弦拉完最后一节，遥遥朝你鞠了一躬。','那天过桥，琴师问我，那个姑娘下回还来么？'],
 ['把干的那半边凳子让出来','你才挪开半寸，店家便从身后递了块干布来。“凳子擦擦就成，犯得着淋两个人？”','拿茶碗去接雨水','滴答，滴答。第二只杯子也推了过来。两只碗一高一低，竟凑成了调。','茶棚补了顶。可惜了，那条长凳也换成了两把椅子。'],
 ['在签上写下自己的愿望','你把纸折成小船，藏在一片花瓣里。另一张纸船紧挨着你的，顺流漂远了。','问能不能交换着看','两张签摊在一起。你写的是“明年”，另一张上头写着“明日”。你们都笑了。','我去下游找过那盏灯。想了想，还是让它漂远些好。']
];
function outingRows(x){
 return x.outing?personalOutings[x.id][x.round-1].slice(2):dateSide[x.round];
}
function dateChoices(x){
 if(x.thread)return threadRows(x).map(row=>row.label);
 if(x.homeDate!=null)return dateLevelChoices(x);
 if(x.flirt){
  const story=dateFlirts[x.id];
  if(x.phase==='invite')return story.slice(1).map(row=>row[0]);
  if(x.phase==='closer')return [story[x.branch+1][2],'“先别急着走，再陪我一会儿。”'];
  if(x.phase==='end'&&!x.slow)return [nightAnswers[x.id][x.branch][0]];
  return [];
 }
 const [title,,branches]=dateStories[x.id],m=dateMoments[x.id],t=giftState(x.id);
 const rel=loveEntry(x.id),count=rel.talkCount??Number(!!rel.talked);
 const incident=interruption(x),ask=privateRequest(x);
 const talk=!count?'再留一会儿，问件私事':count<3?'再坐一会，听听最近的心事':'聊聊上次没问的事';
 const extra=[...(ask?['私下再谈 · '+ask[0]]:[]),...(t&&!t.used?[m[0]]:[])];
 const walk=!x.space&&!x.avoided&&!x.beforeAvoid&&isLover(x.id)&&intimacy(x.id)>=4?'牵着手，慢慢走回去':'陪着走一段，听脚步声';
 switch(x.phase){
 case 'intro':return x.first?['接着看 · '+title]:x.round>0?[outingRows(x)[0],outingRows(x)[2]]:x.round===0?['取三支箭，试试身手']:[talk,'去夜市投壶',...extra];
 case 'story':return branches.map(b=>b[0]);
 case 'branch':return branches[x.branch].slice(2).map(b=>b[0]);
 case 'game':return ['向左偏一点','瞄准壶心','向右偏一点','把这支箭交给'+correspondents[x.id][0]];
 case 'after':return [talk,...(incident?['忽然间 · '+incident.title]:x.throws.length||x.round>0?[]:['结伴去投壶']),...extra];
 case 'confidence':return [privateRequests[x.id][2],privateRequests[x.id][4]];
 case 'confidenceReply':return [talk,walk];
 case 'surprise':return incident.options.map(o=>o.label);
 case 'surpriseReply':return [talk,walk,...extra];
 case 'secret':return [...dateTopic(x).slice(1).map(a=>a[0]),...(isLover(x.id)?['打断这番话，故意岔开话头']:[])];
 case 'reply':return [x.avoided?'“方才没接你的话，别往心里去。”':dateTopic(x)[x.answer+1][2],walk];
 case 'moment':return [m[2],m[4]];
 case 'closing':return [walk,...extra];
 case 'present':return [talk,walk];
 case 'end':return x.space||x.avoided||x.beforeAvoid?[]:[doorAnswers[x.id][0]];
 default:return [];
 }
}
// Store the words actually shown, so a revisit never recomputes an old reply.
function advanceDate(i){
 const x=state.life.result?.together;
 if(!x||!Number.isInteger(i))return false;
 if(i===-1)return respondToDate(i);
 const before=x.text,label=dateChoices(x)[i];
 if(!label||!respondToDate(i))return false;
 (x.dialogue??=[]).push({line:before,choice:label});
 const p=romanceRead(x.id);
 if(x.thread&&p.story?.pending)p.story.pending.dialogue=x.dialogue;
 if(x.homeDate!=null&&p.homePending)p.homePending.dialogue=x.dialogue;
 return true;
}
function respondToDate(i){
 const c=state.life,r=c.result,x=r?.together;if(!x)return false;
 const id=x.id,n=correspondents[id][0],v=dateVoices[id],story=dateStories[id],rel=loveEntry(id);
 if(x.thread)return advanceThread(x,i);
 if(i===-1){r.body=x.notes||'你和'+n+'道了别。';delete r.together;return true}
 if(x.homeDate!=null)return advanceDateLevel(x,i);
 const picked=dateChoices(x)[i];if(!picked)return false;
 const step=(phase,title,text)=>Object.assign(x,{phase,title,text});
 const letter=t=>{rel.dateLetter=t};
 const affinity=(event,choice)=>{
  const had=dateAffinityNote(id),msg=dateAffinity(id,event,choice);
  if(msg)x.text+='\n'+(x.topic?msg.replace(dateLetterVoices[id].echo+'\n',''):msg);
  if(!had&&dateAffinityNote(id)){
   const gift=offerDateToken(id);
   x.notes+='\n'+(gift?gift+'\n':'')+n+'的信已放进「约会 → 信物匣」。';
  }
 };
 if(x.flirt){
  if(x.phase==='end')step('farewell','临别',nightAnswers[id][x.branch][1]);
  else if(x.phase==='invite'){
   x.branch=i;step('closer','等你的答复',dateFlirts[id][i+1][1]);
  }else{
   x.slow=i===1;
   step('end','夜深了',x.slow?nightPause[id][x.branch]:dateFlirts[id][x.branch+1][3]);
   const nights=rel.nights??=[];
   const prior=nights.findIndex(e=>e.choice===x.branch);
   const keepsPicture=prior>=0&&!nights[prior].slow;
   if(prior>=0)nights.splice(prior,1);
   nights.push({season:c.s,choice:x.branch,slow:x.slow&&!keepsPicture});
   if(x.branch===0&&!x.slow)x.notes+='\n这一幕收在「约会 → 信物匣」里。';
  }
 }else if(x.phase==='end')step('farewell','临别',doorAnswers[id][1]);
 else if(x.phase==='intro'&&x.first)step('story',story[0],story[1]);
 else if(x.phase==='story'){x.branch=i;step('branch',story[0],story[2][i][1])}
 else if(x.phase==='branch'){
  const [,body,note]=story[2][x.branch][2+i];letter(note);step('after',story[0],body);affinity('first',x.branch*2+i);
 }else if(x.phase==='intro'&&x.round>0){
  const a=outingRows(x);letter(a[4]);step('after',x.title,a[2*i+1]);
 }else if(x.phase==='after'&&interruption(x)&&i===1){
  const event=interruption(x);step('surprise',event.title,event.open);
 }else if(x.phase==='surprise'){
  hearIncident(x,rel,i);
 }else if(x.phase==='confidence'){
  const q=privateRequest(x);if(!q)return false;
  courtHistory(id).confidence={choice:i,season:c.s,echo:q[6+i]};
  step('confidenceReply',q[0],q[3+i*2]);
 }else if(picked.startsWith('私下再谈 · ')){
  const q=privateRequest(x);if(!q)return false;
  const side=courtHistory(id).control;
  step('confidence',q[0],(side==='lost'?'差使虽交还了，有些话却只能私下说。':side==='own'?'公事上，你们已经各走各的路。':'说完了公事，你们等到旁人都走远了。')+'\n'+q[1]);
 }else if(picked===dateMoments[id][0]){
  step('moment',dateGifts[id][0],dateMoments[id][1]);
 }else if(x.phase==='moment'){
  const text=dateMoments[id][3+i*2];
  Object.assign(rel.token,{used:true,memory:picked+'。'+text,choice:i});
  step('present',dateGifts[id][0],text);
 }else if(x.phase==='secret'){
  x.answer=i;rel.talked=true;
  rel.talkCount=(rel.talkCount??0)+1;
  x.avoided=i===3;if(x.avoided)x.beforeAvoid=x.notes;
  if(typeof noteDateReply==='function')noteDateReply(id,x.avoided?'avoid':'listen');
  if(x.avoided)step('reply','没说完的话',n+'停了下来。你问起街口新开的铺子。隔了一阵，才听到一句：“原来你不想听。早些告诉我就好了。”');
  else {step('reply','听完你的话',dateTopic(x)[i+1][1]);affinity('reply',i)}
 }else if(x.phase==='reply'&&i===0&&x.avoided){
  delete x.avoided;delete romanceRecord(id).distantReply;delete r.dateConcern;
  x.notes=x.beforeAvoid||'你们把方才的误会当面说开了。';
  step('closing','重新开口',n+'把凳子拉近了一些。“我还当说错了什么。等你想听了，我再接着说。”');
 }else if(x.phase==='reply'&&i===0){
  step('closing','再说一句',dateTopic(x)[x.answer+1][3]);
  const p=romanceRead(id);
  if(isLover(id)&&intimacy(id)>=4&&dateAffinityNote(id)&&p.journey.friction&&!p.tension&&!p.earned.longTalk){
   const notes=[];romanceEarn(id,'longTalk',1,notes);
   if(notes.length){x.text+='\n'+notes.join('');r.delta=[r.delta,...notes].filter(Boolean).join('　')}
  }
 }else if(x.phase==='game'||x.phase==='intro'&&x.round===0||picked.endsWith('投壶')){
  x.background='arrival';
  let msg='';
  if(x.phase==='game'){
   const hit=i===3?Math.abs(x.wind[x.throws.length])===0||x.throws.length===2:i-1===-x.wind[x.throws.length];
   x.throws.push(i);if(hit)x.score++;
   msg=(i===3?n+'接过竹箭，':'')+(hit?'叮的一声，正中壶心！':'竹箭擦着铜沿弹了出去。');
  }else msg='老翁竖起一面小旗。“看风！旗往哪边飘，就往反方向偏一点。”'+n+v[0]+'。';
  if(x.throws.length===3){
   const prize=x.score===3?'老翁递来两朵糖花。“都中了，再添一朵！”':x.score?'老翁挑了朵糖花给你。':'老翁收回竹箭，悄悄塞给你一块碎糖。';
   step('after','投中 '+x.score+' 支',msg+prize+'\n“'+v[2]+'”');
   if(!rel.dateLetter)letter('上次投壶，你我一共中了'+x.score+'支。老翁说，糖花还给咱们留着。');
  }else step('game','第'+(x.throws.length+1)+'箭 · 已中 '+x.score+' 支',msg+'\n'+['旗子向左飘。','风停了，旗子垂下来。','旗子向右飘。'][x.wind[x.throws.length]+1]);
 }else if(['reply','closing','present','surpriseReply','confidenceReply'].includes(x.phase)&&(picked.endsWith('脚步声')||picked.startsWith('牵着手，')))step('end','送你一程',x.space||x.avoided||x.beforeAvoid?'走到巷口，你停下脚步。'+n+'也停了，隔着两步道了声晚安。':(picked.startsWith('牵')?'你牵住了'+n+'的手。走过一盏街灯，交握的手才慢慢放松。':'巷里渐渐安静下来。')+n+v[3]);
 else {
  x.topic=chooseWhisper(rel);
  const line=x.topic?dateTopic(x)[0]:n+v[0]+'。\n“'+v[1]+'”\n“'+dateReplies[id][0]+'”';
  step('secret','两个人的私话',line);
  affinity('secret',0);
 }
 const entry=c.journal.at(-1);if(entry)entry.delta=r.delta;if(entry)entry.text+='\n'+picked+'\n'+x.text;
 return true;
}
function showDateScene(x){
 scenery(x.thread?'place-'+x.id:x.background,x.id);
 const view=x.flirt&&!x.slow&&x.branch===0?'<button type="button" class="alt" data-illustration="'+x.id+'">看完整画面</button>':'';
 const stay=x.privateCall&&x.phase==='done'?button('court-stay','<span>'+escapeHTML(courtCalls[x.id][courtHistory(x.id).risk].title)+' · 留下听听</span><b>›</b>','','row'):'';
 const recall=x.dialogue?.length?'<button type="button" class="read-back" data-recall aria-haspopup="dialog">回看对话</button>':'';
 const formatChoice=label=>escapeHTML(label).replace(/（(共管|独掌，下季会被反击)）$/, '<small class="choice-stakes">$1</small>');
 const options=stay+dateChoices(x).map((label,i)=>button('date-pick','<span>'+formatChoice(label)+'</span><b>›</b>','','row','data-index="'+i+'"')).join('');
 lifeSheet(x.title.includes(correspondents[x.id][0])?x.title:correspondents[x.id][0]+' · '+x.title,'<p class="consequence">'+escapeHTML(x.text).replaceAll('\n','<br>')+'</p><div class="list">'+options+'</div>'+view+'<div class="date-tail">'+recall+button('date-pick',x.thread?(x.phase==='done'?'收好这段回忆':'下次接着聊'):(dateChoices(x).length?'先告辞':'道别'),'','alt','data-index="-1"')+'</div>');
}
