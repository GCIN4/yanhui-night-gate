// The title and the people who still answer to you are deliberately separate.
const seats={seal:'荐人',purse:'采买',guard:'门禁'};
const seatPowers={seal:'举荐自己人，学本事',purse:'分红挣钱，或替街坊免租',guard:'调开盯梢的守卫，减少怀疑'};
function courtRead(){return state.life.court||{rank:0}}
function courtWrite(){return state.life.court??={rank:0}}
function courtTitle(){return ['争掌事之位','外院掌事','三司总领','内廷掌印','退居幕后'][courtRead().rank]}
function courtNames(){return Object.keys(courtVoices)}
function courtHistory(id){return romanceRead(id).story||{}}
function courtUsable(id){
 const h=courtHistory(id);
 if(h.risk==null||h.risk===1&&!h.settled&&h.season<state.life.s)return false;
 if(h.control==='own')return true;
 return !['lost','blocked'].includes(h.control)&&loveOpen(id)&&!dateDispute(id);
}
function courtSeats(){
 const result={};
 for(const id of courtNames())if(courtUsable(id))(result[courtVoices[id].seat]??=[]).push(id);
 const deputy=courtDeputy();
 if(deputy)(result[deputy.seat]??=[]).push(deputy.id);
 return result;
}
function courtHeirs(){
 return (state.life.children||[]).filter(ch=>childAgeSeasons(ch)>=72&&ch.childCareerPlan?.phase==='working'&&familyCanControlChild(ch)).map(ch=>({
  id:ch.id,name:childName(ch),seat:({ink:'seal',herb:'seal',seal:'guard',craft:'purse',tide:'purse'})[ch.childCareerPlan.route]
 })).filter(h=>Object.hasOwn(seats,h.seat));
}
function courtDeputy(){return courtHeirs().find(a=>a.id===courtRead().deputy)}
function courtNext(){
 const p=courtRead(),n=Object.keys(courtSeats()).length,need=p.rank+1;
 if(p.rank>=3)return p.rank===3?'印在你手上。可以下令，也可以把名位交出去，自己掌握荐人的权力。':'你交了印，仍能举荐人选，也能召回旧部重新掌印。';
 if(need>n){
  const missing=Object.keys(seats).filter(k=>!courtSeats()[k]).map(k=>seats[k]);
  if(!n&&p.rank===0)return '先选一条路。想决定谁能入职，选「荐人」。想分到钱，选「采买」。想调动守卫，选「门禁」。';
  return '再拿下 '+(need-n)+' 处就能升职。去「'+missing.join('」或「')+'」找人谈。';
 }
 if(p.promoted===state.life.s)return '本季已升过一次。下季再争新位置，眼下可以拉人或用权。';
 return ['已有一处支持，去争外院掌事。','已有两处支持，去争三司总领。','三处都能调动，去向尚宫取印。'][p.rank];
}
function courtStep(){
 const p=courtRead(),id=p.last;
 if(id&&threadAvailable(id)&&threadOffer(id)){
  const a=threadOffer(id);
  const name=correspondents[id][0];
  return {key:'court:'+id,label:(a.label.includes(name)?a.label:name+' · '+a.label)+(a.free?' · 免费':' · 1 次行动'),short:'去见'+correspondents[id][0],reason:threadHint(id)};
 }
 return {key:'power',label:courtTitle()+' · 看下一步',short:'争权与用人',reason:courtNext()};
}
function courtReady(id){
 const c=state.life,p=courtRead();
 if(!c.easy||!c.registered||c.hearing||c.used>=4||c.s===12&&!c.extended)return false;
 if(Object.hasOwn(courtVoices,id))return !!threadOffer(id);
 if(id==='rise')return p.rank<3&&Object.keys(courtSeats()).length>p.rank&&p.promoted!==c.s;
 if(id==='return')return p.rank===4&&Object.keys(courtSeats()).length===3&&p.promoted!==c.s;
 if(id==='retire')return p.rank===3&&p.promoted!==c.s;
 if(id==='heir')return p.rank>=2&&courtHeirs().some(v=>v.id!==p.deputy);
 if(id==='order')return !!p.rank&&p.lastOrder!==c.s&&(p.rank===4||Object.keys(courtSeats()).length>0);
 return false;
}
function courtSheet(section=''){
 const c=state.life,p=courtRead(),s=courtSeats(),n=id=>correspondents[id][0];
 if(!c.registered)return lifeSheet('尚宫要换人','<p>想争掌事，先留个能收帖的住处。登记不花行动。</p>'+lbutton('register','先去登记'));
 if(section&&Object.hasOwn(seats,section)){
  const cast=courtNames().filter(id=>courtVoices[id].seat===section);
  const rows=cast.map(id=>{
   const f=courtVoices[id],h=courtHistory(id),a=threadOffer(id);
   const why=!loveOpen(id)?'眼下无法往来':dateDispute(id)?'先在约会里说开分歧':h.control==='lost'?'已经另立门户':h.control==='blocked'?'等你回来谈清权力归属':h.risk!=null?(courtUsable(id)?'已得支持':'暂时不能帮忙'):'暂缓';
   const label=a?.label.includes(n(id))?a.label:n(id)+' · '+(a?a.label:why);
   const sub=a?(a.free?'免费续谈':a.part==='start'?'初见 1 次 · 下回免费':'1 次行动 · 商量谁做主'):threadHint(id)||f.item;
   return lbutton('court:'+id,label,sub,!courtReady(id))+(h.risk!=null&&!a&&loveOpen(id)?lbutton('love:'+id,'私下见'+n(id),loveStatus(id),!lifeReady('love:'+id)):'');
  }).join('');
  return lifeSheet(seats[section]+' · 找谁合作','<p>'+seatPowers[section]+'。先办事，再谈谁做主。共花两次行动。</p>'+rows+lifeBack('power'),true);
 }
 const seatRows=Object.keys(seats).map(k=>lbutton('power:'+k,seats[k]+' · '+(s[k]?s[k].map(id=>courtHistory(id).control==='own'?'自立班底':correspondents[id]?.[0]||familyEscape(courtDeputy()?.name)).join('、'):'找人借力'),seatPowers[k])).join('');
 const open=(id,label,hint)=>courtReady(id)?lbutton('court:'+id,label,hint):'';
 const due=courtNames().filter(id=>courtReady(id)&&threadOffer(id).free);
 lifeSheet(courtTitle(),'<p>'+courtNext()+'</p>'+
  open('rise',['争外院掌事','争三司总领','拿内廷大印'][p.rank],'用 1 次行动 · 每季最多升一次')+
  open('order','用手里的权力下令','每季一次，不耗行动')+
  due.map(id=>lbutton('court:'+id,n(id)+' · '+threadOffer(id).label,'接着上回的话，不花行动')).join('')+
  seatRows+open('heir','举荐成年子女掌一处差使','用 1 次行动 · 由孩子自己署名，能替你争位')+
  open('retire','交出大印，退居幕后','用 1 次行动 · 保留荐人权，仍能重新掌印')+open('return','召旧部，重新掌印','用 1 次行动 · 收回所有号令')+
  (p.rank?'<p>'+escapeHTML(p.record||'')+'</p>':'<p>拿下一处当掌事，两处当总领，三处掌印。同一处找再多人也只算一处。</p>')+
  (c.intent!=='court'?lbutton('intent:court','把争权定为眼前目标','保留所有旧进度'):'')+lifeBack('menu'),true);
}
function courtDecision(id){
 const p=courtRead(),s=courtSeats(),c=state.life;
 const order=(label,hint,text,fx={},fields={})=>move(label,hint,text,fx,{courtAct:id,...fields});
 if(courtVoices[id]){
  const a=threadOffer(id),f=courtVoices[id];
  return episode(f.item,correspondents[id][0]+' · '+correspondents[id][1]+'\n'+(a.part==='start'?'想接手'+seats[f.seat]+'，先和'+correspondents[id][0]+'打交道。两次见面后，就能'+f.invite+'。':a.part==='risk'?'可以共管。若独揽，眼前能用权，下季对方会反击。':a.part==='answer'?'上次你选了「'+dateEpisodes[id].branches[courtHistory(id).branch].choices[courtHistory(id).pick].label+'」。':'上回没说尽的话，今日接着说。'),[
   move(a.label+(a.free?' · 免费续谈':' · 1 次行动'),'谈到一半可以先走。',a.body,{}, {thread:a.part,free:!!a.free,courtAct:'visit'})
  ],id,dateEpisodes[id].background);
 }
 if(id==='rise'){
  const rows=[
   ['空出来的椅子','尚宫忽然告病。管事把掌事的椅子挪到屏风后，叫你替他誊一份临时任命。你在纸上看到了他的名字。','把我的名字写在他前头','墨还没干，你已把任命递了出去。他追出门来，只赶上听见门房头一声“掌事”。','请他在外挡事，把钥匙交给我','管事笑着应下。到了发月钱的日子，排队的人却都站在你门前。他这才发现，帐房只认那串钥匙。'],
   ['两处都来请示','两名管事同时进门，一个催你签字，一个要你替他驳回同一张条子。案上的笔只有一支。','把两处签押都收到我这里','你收了两人的笔。隔日，两处公文只送到你案前。有人悄悄把椅背上“代”字刮了。','请两处当众推我做总领','你让两人各写一个绝不能用的名字。他们写的是彼此。唱名的女官把余下那张递给你。'],
   ['尚宫归来','病了数季的尚宫自己掀起帘子。“我走的时候，谁也没给你留座。今日若让我坐下，你坐哪儿？”案头摆着一方印。','请她坐上首，把印交给我','你跪下奉茶，她举起茶盏，别无空手，只得让你接了印。旁人都说她肯放权。你知道，她一口茶也没喝。','让三处当着她的面听我的令','门倌先关门，掌柜熄了账房的灯，司簿把最后一本名册搁到你面前。尚宫将印转了半圈，印柄朝你。']
  ][p.rank];
  if(!p.rank&&p.teaPromise){
   const tea=loveOpen('rong')?'\n你让门房先请容砚秋。她把手里的包袱往椅背上一挂：“说好了请我喝茶，可别叫我站着喝。”\n你把掌事的椅子推给她。她愣了愣，端起茶笑了。“在南埠，你姐姐也总把床让给我。你们姐妹俩，倒叫我白占了两回便宜。”':'\n你还记得在南埠许过的那盏茶。容砚秋来不了，你独自坐了会儿。茶凉透了，才叫门房放人进来。';
   rows[3]+=tea;rows[5]+=tea;
  }
  return episode(rows[0],rows[1],[order(rows[2],'当面夺位，怀疑度 +2',rows[3],{watch:2,standing:2},{method:0}),order(rows[4],'花 2 钱打点，街坊支持 +1',rows[5],{money:-2,people:1},{method:1})],null,'council');
 }
 if(id==='heir')return episode('家里的第二枚印','“娘，你要我坐你的位置，还是替你把椅子看好？”孩子们要自己署名。你只能留一人在身边领事。',courtHeirs().filter(v=>v.id!==p.deputy).map(v=>order('让'+familyEscape(v.name)+'管'+seats[v.seat],'独立署名，替换上任家人',v.name+'用自己的笔签了字，把你的笔收回匣中。“我的第一张帖，我想自己递。”',{}, {deputy:v.id})),null,'council');
 if(id==='order'){
  const options=[],free={free:true};
  for(const [who,[label,text,effect]] of Object.entries(courtFavors)){
   const h=courtHistory(who);
   if(h.call?.kind!=='favor'||!courtUsable(who)||h.control!=='shared'||p.rank===4&&courtVoices[who].seat!=='seal')continue;
   const hint=Object.entries(effect).map(([key,n])=>statNames[key]+' '+(n>0?'+':'')+n).join(' · ');
   options.push(order(label,hint,text,effect,{...free,patron:who}));
  }
  if(s.seal||p.rank===4)options.push(order('给门下的人留一席','得 1 技能点','你把荐帖递到最末一排。新来的女吏没谢恩，先拿出自己改的章程。你把她留下，跟她学了一下午。',{}, {...free,point:true}));
  if(s.purse&&p.rank!==4)options.push(order('收下本季的采买分利','收 '+(p.rank+2)+' 钱','掌柜撤了席，空盘底下压着一卷钱。“往后我该叫您东家，还是大人？”',{money:p.rank+2},free),order('设席替摊贩免一回租','街坊支持 +3','摊主把本要交租的三串钱换成了灯油。你回去时，走了一整条亮堂堂的街。',{people:3},free));
  if(s.guard&&p.rank!==4)options.push(order('调走门口盯梢的人','怀疑度减 3','你把两名守卫调去巡北墙。夜里再开门，台阶上终于只剩一双自己的脚印。',{watch:-Math.min(c.watch,3)},free));
  if(p.rank>=2&&p.rank<4)options.push(order('把今天的杂务交给副手','本季腾出 1 次已用行动','你把成摞的帖子推给副手。窗外还亮，够你去见一个原本来不及见的人。',{}, {...free,rest:true,...(!c.used?{locked:'还没有用掉行动'}:{})}));
  return episode('我说了算','值房外有人叩门。“今天先办哪一桩？”每季只能亲自下一道令。',options,null,'ledger');
 }
 const back=id==='return';
 return episode(back?'旧部登门':'退到帘后',back?'三处管事同时叩门。案上给你空了落印的地方。':'新掌印把你扶下台阶。你握着对方的手，没有松开。“有一桩，往后还得问我。”',[
  order(back?'取回大印':'留下举荐权，交出大印','用一次行动，继续在京生活',back?'印落在掌心，还是旧日的分量。':'你从正门走出，求荐的人沿着长街排到了你的轿旁。')
 ],null,'council');
}
function recordCourt(a,id,notes){
 const c=state.life;
 if(a.bid){c.intent='court';c.pinned=true;courtWrite().teaPromise=true;return}
 if(!a.courtAct)return;
 const p=courtWrite();
 if(a.courtAct==='visit'){p.last=id;return}
 if(id==='order'){p.lastOrder=c.s;if(a.point){c.points++;notes.push('技能点 +1。到「履历」里学本事。')}if(a.rest){c.used--;notes.push('副手替你腾出 1 次行动。')}return}
 if(id==='heir'){p.deputy=a.deputy;return}
 p.rank=id==='rise'?p.rank+1:id==='return'?3:4;
 p.promoted=c.s;p.record=a.text;notes.push('如今身份 · '+courtTitle()+'。从「争权与用人」下令。');
}
function advanceCourt(notes){
 const c=state.life;
 for(const id of courtNames()){
  const h=courtHistory(id);
  if(h.risk==null||h.season>=c.s||h.settled||h.notice)continue;
  if(!loveOpen(id)){if(h.risk===1)h.control='blocked';continue}
  h.notice=true;
  if(h.risk===1){h.control='blocked';notes.push(correspondents[id][0]+'另有打算，暂停听令。去「争权与用人」找本人谈。')}
  else notes.push(correspondents[id][0]+'等你听「'+courtVoices[id].endTitle+'」的下文。');
 }
}
