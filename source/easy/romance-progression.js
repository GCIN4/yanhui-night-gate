// Affection and romantic intimacy describe different kinds of history.
// Only a new shared experience earns intimacy. Re-reading never changes it.
function romanceRead(id,c=state.life){
 return c?.loves?.[id]?.romance||{closeness:c?.romanceVersion?0:Math.max(0,Math.min(10,c?.bonds?.[id]?.like||0)),earned:{},journey:{},contacts:[]};
}
function romanceRecord(id){
 const c=state.life,r=(c.loves??={})[id]??={};
 return r.romance??={closeness:0,earned:{},journey:{},contacts:[],firstSeason:c.s};
}
function migrateRomance(c){
 if(!c?.easy)return;
 for(const [id,r] of Object.entries(c.loves||{})){
  if(!r.romance){
   r.romance={closeness:Math.max(0,Math.min(10,c.bonds?.[id]?.like||0)),earned:{},journey:{},contacts:[],firstSeason:r.last??c.s,legacy:true};
   if(r.stage)r.romance.earned.first=1;
  }
  const p=r.romance;
  p.earned??={};p.journey??={};p.contacts??=[];
  p.closeness=Math.max(0,Math.min(15,Number(p.closeness)||0));
 }
 c.romanceVersion=1;
}
function romanceIntimacy(id){return state.life.easy?romanceRead(id).closeness:Math.max(0,bondOf(id).like)}
function romanceStory(id){
 return (typeof romanceJourneysCourt!=='undefined'&&romanceJourneysCourt[id])||(typeof romanceJourneysCity!=='undefined'&&romanceJourneysCity[id]);
}
function romanceEarn(id,key,amount,notes=[]){
 if(!state.life.easy||!Object.hasOwn(courtships,id))return;
 const p=romanceRecord(id);
 if(Object.hasOwn(p.earned,key))return;
 p.earned[key]=amount;
 const old=p.closeness;
 const limit=amount>0&&typeof dateLevelCeiling==='function'?dateLevelCeiling(id):15;
 p.closeness=Math.max(0,Math.min(limit,old+amount));
 if(p.closeness!==old)notes.push(correspondents[id][0]+'亲密度 '+(p.closeness>old?'+':'')+(p.closeness-old)+'。');
}
function romanceSharedHistory(id){
 return arcIndex(id)>0||bondOf(id).step===3||(state.life.companion===id&&built('record'));
}
function romanceConfessionGate(id){
 const p=romanceRead(id);
 if(p.tension)return '上回的话还没说开。先听听对方介意的是什么。';
 if(!p.journey.return)return romanceStory(id)?.barrier||'先再见一面，了解彼此为何犹豫。';
 if(intimacy(id)<3)return '你们刚开始了解彼此。再单独聊一回，或一起做件事。';
 const motive=typeof romanceMotiveGate==='function'?romanceMotiveGate(id):'';
 if(state.life.s<=p.firstSeason&&!romanceSharedHistory(id))return '下季再来，或现在陪对方办完一段往事、兑现一次托付。'+motive;
 return motive;
}
function romanceFamilyReady(id){
 const p=romanceRead(id);
 return isLover(id)&&loveOpen(id)&&intimacy(id)>=6&&!p.tension&&p.contacts.length>0&&!secretPairs().some(q=>q.hurt===id||q.first===id&&q.waiting);
}
function romanceFamilyHint(id){
 const p=romanceRead(id),name=correspondents[id][0];
 if(p.tension)return '和'+name+'还有一段分歧没说开，先把那件事谈清。';
 if(!p.contacts.length)return '和'+name+'先经历一次彼此愿意的亲近，再商量孩子。';
 return name+'亲密度 '+intimacy(id)+' / 6。新的共同经历会增进感情，重复闲聊不再加分。';
}
function romanceGuidance(id){
 const r=loveEntry(id),p=romanceRead(id),name=correspondents[id][0];
 if(!r.stage||['left','friend'].includes(r.stage))return '';
 if(p.tension)return '再见面，把上回的分歧说清；也可以暂时不谈。';
 if(romanceJourneyReady(id,'return'))return '再约一次，听听'+name+'愿意说起的往事。';
 if(r.stage==='met'&&!Object.hasOwn(p.earned,'smalltalk')&&intimacy(id)<3)return '再单独聊一回，彼此多了解一些。';
 if(r.stage==='met')return romanceConfessionGate(id)||'已经可以当面表明心意，选公开或秘密交往。';
 if(romanceJourneyReady(id,'friction'))return '再见面，你们对相处有不同打算，需要你拿主意。';
 if(romanceJourneyReady(id,'touch'))return '再约一次，可以选择亲吻、牵手或先告辞。';
 if(isLover(id)&&!r.confided)return '约会时可以听对方说心事；普通闲聊不再加亲密度。';
 if(romanceFamilyReady(id))return '可在「家中孩子」商量要孩子或领养，也能继续约会。';
 return '下季可以再约，或先去人物志听一段往事。';
}
function romanceJourneyReady(id,kind){
 const p=romanceRead(id),r=loveEntry(id);
 if(!romanceStory(id)||!loveOpen(id)||!r.stage)return false;
 if(kind==='repair')return !!p.tension;
 if(p.tension||p.journey[kind])return false;
 if(kind==='return')return ['met','private','public'].includes(r.stage);
 if(kind==='friction')return isLover(id)&&!!p.journey.return;
 if(kind==='touch')return isLover(id)&&!!p.journey.friction&&intimacy(id)>=4&&(state.life.s>p.lastStorySeason||romanceSharedHistory(id)||r.confided);
 return false;
}
function romanceJourneyDecision(id,kind){
 const name=correspondents[id][0],data=romanceStory(id),p=romanceRead(id);
 if(kind==='repair')return episode('把上回没说完的话说清',data.repair.body+'\n'+(p.tension.note||data.barrier),[
  move('请'+name+'把介意的地方说完，再商量做法','用 1 次行动。把上回的误会谈清。',data.repair.text,{}, {loveAct:'journey:repair:0',romanceStep:'repair',romanceChoice:0}),
  move('今天先不争，约好改天再谈','不花行动。这件事保留，以后仍能谈。','你没有把沉默当作答应，'+name+'也没有将这回离开当作分手。你们另约了时辰，眼前各自的事照常办。',{}, {loveAct:'journey:later:0',free:true})
 ],id,venues[courtships[id].place][1]);
 const d=data[kind],prior=p.journey.return;
 const previous=prior&&(data.return.options.find(o=>o.tag===prior.tag)||data.return.options[prior.choice]);
 const memory=kind!=='return'&&previous?'\n上次相见 · '+previous.title:'';
 return episode(d.title,d.body+memory,d.options.map((o,i)=>move(o.title,'用 1 次行动。'+(kind==='touch'?'按你愿意的距离相处。':'对方会记住这回的做法。'),o.text,{}, {loveAct:'journey:'+kind+':'+i,romanceStep:kind,romanceChoice:i})),id,venues[courtships[id].place][1]);
}
function romanceSmallTalk(id){
 const m=privateMoments[id],name=correspondents[id][0];
 return episode('和'+name+'再多待一会儿',courtships[id].again+'\n'+m[0], [
  move(m[1],'用 1 次行动。再认识彼此一面。',m[2],{}, {loveAct:'smalltalk:0'}),
  move(m[3],'用 1 次行动。说出你自己的想法。',m[4],{}, {loveAct:'smalltalk:1'}),
  move('这回先告辞，改日再约','不花行动，不改变关系。','你说起手边还没办完的事。'+name+'将东西收好，送你走到街口，约定下回再说。',{}, {loveAct:'journey:later:0',free:true})
 ],id,venues[courtships[id].place][1]);
}
// The first confession is saved for the meeting where the player can answer it.
const almostSpoken={
 lu:['马厩门口的风','陆含章正往门楣上拴一截红绸。你说马厩也要办喜事了？\n“看风的。绸子往东飘，就能去河堤放纸鹞。”\n小卒在里头嚷：“陆哥，河堤在西边！”\n他跳下凳子，掸了掸手。“那就往西飘也成。反正我有空。”'],
 shen:['借你的笔','沈既白说借支笔。你把笔递过去，瞥见案上整整一排，笔尖还湿着。\n“这支顺手。”他低头写了几个字，停笔时耳根有些红。\n你侧过脸，这才看清纸上写的是你的名字。'],
 he:['一钱香','贺行舟替你把香包扎好，照例拨了两下算盘。你伸手掏钱，他却把算盘转过来。\n“瞧清楚，今日算的是我欠你的。”\n“欠什么？”\n“上回你来，光顾着做生意，晾了你小半个时辰。今晚赔你。”'],
 du:['船钱','杜晚汀把跳板搭下来，看你往船舱里张望，笑道：“别找了，没旁人。”\n“包你一条船，得多少钱？”\n他解开缆绳，往你手里一递。“今儿换我坐你的船。走多远，你说了算。”'],
 pei:['悔棋','裴令仪指尖压着白子，迟迟不落。你探头一看，分明只差一步就赢了。\n“郡王也怕输？”\n“怕赢。”他把棋子放回盒里，“上回我一赢，你起身就走。今日总得叫我想个留客的法子。”'],
 xu:['夹在书里的花','许望舒把书递来时，一枝小花从书里滑到你膝上。\n“这花也借我？”\n他俯身去捡，手停在半道。“书得还。花……我挑了一早上，你收着吧。”'],
 yan:['多点的一盏灯','严无咎点灯向来从东到西，一盏也不会错。今晚他却在西廊来回走了两趟。\n你说那盏灯已经点过了。\n“知道。”他将灯罩摁紧，“你回去那段路有块松砖。等你过去，我再走。”'],
 wen:['听漏的半句','闻照坐在长凳上，照旧把右耳偏向你。你说台上的小生唱得好，他嗯了一声。\n隔了半晌，你小声补了一句：“还没你好。”\n鼓点忽然空了一拍。闻照没回头，肩膀却轻轻抖着。'],
 bo:['没写进簿子的日子','柏应时翻开随身的小历，满满一页，独有明日空着。\n“奇了，明日没人过生辰？”\n他指给你看。原来那格里有一行极淡的字，擦过两遍，还剩一个“等”字。\n“得先问你，明日忙不忙？”'],
 qiu:['靠岸','船头挨了岸，邱照野还坐着不动。你催他收缆，他抬脚给你看，绳结早在脚边打好了。\n“岸上那帮人见了我，三句话离不开粮船。”他把草帽搁到一边，“让我再听你说会儿闲话。”'],
 ji:['一篮桑葚','季沉香把竹篮往你这边推了推。大颗的桑葚都在你手边。\n“给旁人也这么挑？”\n她挑了一粒最紫的放进自己嘴里，眼睛弯起来。“旁人来，只有药渣。”'],
 mei:['荷包里的响声','孟小满一见你就捂住荷包。里头叮当一响，她叹了口气。\n“攒了好些天，打算请你吃顿好的。你可别又抢着付账。”\n她凑近耳语：“我连掌柜的都说好了。他敢收你的，我就拆了他袖口那朵花。”'],
 shao:['歇半日','隔壁掌柜问邵明珠，铺子最近怎么总歇半日。\n“赚够了呗。”她说。\n你才走出两步，她就追上来，压低了嗓子。“别信。你要是有空，明日我还能再少赚半天。”'],
 luo:['量错的袖长','罗绾青把软尺在你腕上绕了一圈，又绕了一圈。\n你忍不住笑：“哪有人量袖长只量手腕的？”\n“我知道。”她松开尺子，指尖还搭在那里，“量完，你就要走了。”'],
 rong:['留座','容砚秋看戏爱坐过道，遇上有人传唤，抬脚就走。今日她却挨着墙坐，把外头的位置留给了你。\n“今儿不怕有人来叫？”\n她从袖中掏出两把瓜子，分你一把。“我告了假。陪你把这出戏看完。”']
};
function progressiveLoveDecision(id){
 if(!state.life.easy)return classicLoveDecision(id);
 const r=loveEntry(id),p=romanceRead(id),conflict=secretPairs().find(q=>q.hurt===id);
 if(conflict)return classicLoveDecision(id);
 if(r.stage&&r.stage!=='friend'&&r.stage!=='left'){
  if(p.tension)return romanceJourneyDecision(id,'repair');
  if(romanceJourneyReady(id,'return'))return romanceJourneyDecision(id,'return');
  if(r.stage==='met'&&!Object.hasOwn(p.earned,'smalltalk')&&intimacy(id)<3)return romanceSmallTalk(id);
  if(romanceJourneyReady(id,'friction'))return romanceJourneyDecision(id,'friction');
  if(romanceJourneyReady(id,'touch'))return romanceJourneyDecision(id,'touch');
 }
 const d=classicLoveDecision(id),gate=romanceConfessionGate(id);
 for(const o of d.options){
  const act=o.loveAct;
  if(r.stage==='met'&&['public','private','open','affair','replace'].includes(act)&&gate)o.locked=gate;
  if(act==='plan'){
   o.locked=intimacy(id)<6?'亲密度要到 6。先经历彼此的往事和相处中的分歧。':p.tension?'先把上回的分歧说开。':'';
   o.hint='用 1 次行动。共同决定住处，仍可继续当前生活。';
  }
  if(['meet','flirt','plan','quiet','public','private','open','affair','replace'].includes(act)){
   if(o.fx)delete o.fx[id];
   o.hint=o.hint.replace(/亲密度加 1[。]?/g,'').replace(/到 1 后能表明心意[。]?/g,'');
   if(['meet','flirt'].includes(act)&&typeof dateInvitation==='function'){
    const [title,scene]=dateInvitation(id);
    const text=act==='meet'&&!r.visits&&courtships[id].again?courtships[id].again+'\n\n稍后，你们去了'+['夜市。','河边。','长廊下。','水门边。'][outingStyle(id)]+'\n'+scene:scene;
    o.title=title+(act==='flirt'?'，先不定关系':'');o.text=(act==='meet'&&r.kept!=null?correspondents[id][0]+'又说起'+loveKeepsakes[id].options[r.kept][2]+'。\n':'')+text;
   }
   if(['meet','flirt'].includes(act))o.hint='用 1 次行动。普通相见不反复增加亲密度，新的往事和共同经历会推进关系。';
  }
 }
 if(r.stage==='met'&&gate&&d.options.some(o=>o.locked===gate)){
  const waiting=almostSpoken[id];
  if(waiting){
   d.title=correspondents[id][0]+' · '+waiting[0];
   d.body='亲密度 '+intimacy(id)+' · '+loveStatus(id)+'\n'+waiting[1];
   const t=courtships[id],callback=t.reply[r.memory];
   if(callback){
    d.dateMemory={name:t.dates[r.memory][2],text:callback};
    d.body+='\n'+callback;
   }
   d.confessionGate=gate;
  }
 }
 if(isLover(id)&&!p.contacts.length&&!romanceJourneyReady(id,'touch'))d.body+='\n你们已经交往，还在摸索彼此舒服的距离。听对方说说过去，或一起办完一件事，再来见面会有新话。';
 if(typeof addDateLevelOption==='function')addDateLevelOption(id,d);
 if(typeof dateFlirts!=='undefined'&&dateFlirts[id]&&dateAtHome(id)&&intimacy(id)>=8){
  const prior=loveEntry(id).nights||[];
  if(prior.at(-1)?.season!==state.life.s){
   const name=correspondents[id][0];
   d.options.unshift(move(name+'约你今晚单独见面','赴约用 1 次行动。到了再决定要不要靠近。',dateFlirts[id][0],{}, {loveAct:'nightTogether',flirtInvite:true}));
  }
 }
 return d;
}
function recordRomanceAction(key,a,snapshot,notes){
 if(!state.life.easy)return;
 const [kind,id]=key.split(':'),act=a.loveAct;
 if(kind==='love'){
  const p=romanceRecord(id);
  if(act?.startsWith('date')){
   if(p.firstSeason==null)p.firstSeason=state.life.s;
   romanceEarn(id,'first',1,notes);
  }
  if(act?.startsWith('smalltalk:'))romanceEarn(id,'smalltalk',1,notes);
  if(a.romanceStep){
   const step=a.romanceStep;
   if(step==='repair'){
    const t=p.tension;
    if(t){delete p.tension;p.repairs=(p.repairs||0)+1;romanceEarn(id,'repair:'+t.key,Math.max(1,t.loss||0),notes)}
   }else if(!p.journey[step]){
    const o=romanceStory(id)[step].options[a.romanceChoice];
    p.journey[step]={choice:a.romanceChoice,tag:o.tag,season:state.life.s};
    p.lastStorySeason=state.life.s;
    if(o.consequence){
     const old=(state.life.storyOffers??={})[id]||{};
     state.life.storyOffers[id]={...old,...o.consequence,season:state.life.s,step,tag:o.tag,history:[...(old.history||[]),{...o.consequence,season:state.life.s,step,tag:o.tag}]};
    }
    romanceEarn(id,'journey:'+step,o.delta||0,notes);
    if(o.tension)p.tension={key:step,loss:Math.max(0,-(o.delta||0)),note:'上回你'+o.title+'，对方还有话没有说完。'};
    if(o.contact&&!p.contacts.some(x=>x.source===step))p.contacts.push({source:step,type:o.contact,season:state.life.s});
   }
  }
  if(act==='confide')romanceEarn(id,'confide',1,notes);
  if(act==='answer')romanceEarn(id,'answer',1,notes);
  if(/^keep[01]$/.test(act||''))romanceEarn(id,'keepsake',1,notes);
  if(['public','private','open','affair','replace'].includes(act)&&!['private','public'].includes(snapshot.loves?.[id]?.stage))p.committedSeason=state.life.s;
 }
 if(a.arcStep!=null&&loveEntry(id).stage)romanceEarn(id,'arc:'+a.arcStep,a.fx[id]||0,notes);
 if(typeof a.intimateChoice==='number'){
  const incoming=snapshot.incoming;
  if(incoming?.id===id){
   romanceEarn(id,'incoming:'+incoming.kind,1,notes);
   if(incoming.kind==='deep')romanceRecord(id).contacts.push({source:'incoming',type:'close',season:state.life.s});
  }
 }
 if(a.familyAct==='chance'&&snapshot.moment)romanceEarn(snapshot.moment,'private-moment',1,notes);
 if(a.romanceFavor&&state.life.romanceMotives?.[a.romanceFavor.id]?.fulfilled)romanceEarn(a.romanceFavor.id,'favor',1,notes);
 if(a.feudAct){
  const phase=snapshot.rivalries?.[id]?.stage||'new';
  for(const [who,n] of Object.entries(a.fx))if(Object.hasOwn(courtships,who)&&['met','private','public'].includes(loveEntry(who).stage))romanceEarn(who,'feud:'+id+':'+phase,n,notes);
 }
 if(a.visit&&a.step===3&&loveEntry(id).stage)romanceEarn(id,'promise',1,notes);
 if(kind==='venture'&&id==='record'&&a.planStage==='open'&&state.life.companion)romanceEarn(state.life.companion,'case-together',1,notes);
}
function romanceBreach(id,other,notes){
 if(!state.life.easy)return;
 const p=romanceRecord(id),key='secret:'+state.life.s+':'+other,loss=Math.min(p.closeness>=4?1:2,p.closeness);
 romanceEarn(id,key,-loss,notes);
 p.tension={key,loss,note:'你们还要谈清隐瞒那段关系时，各自失去了什么。公开或秘密交往仍由你决定。'};
}
