// Each invitation stays with its owner, including a pause in the middle of a reply.
// A scene on a saved turn must never derive its branch from the next menu order.
function threadAvailable(id){
 const p=romanceRead(id);
 return !!(state.life.easy&&Object.hasOwn(dateEpisodes,id)&&loveOpen(id)&&
  !p.tension&&!dateDispute(id));
}
function threadOffer(id){
 if(!threadAvailable(id))return null;
 const h=romanceRead(id).story||{},e=dateEpisodes[id],f=courtVoices[id];
 if(h.pending&&(h.pending.part!=='call'||isLover(id)))return {part:h.pending.part,label:'接着聊 · '+h.pending.title,body:h.pending.text,free:true};
 if(h.branch==null)return {part:'start',label:e.invite,body:e.text};
 const scene=e.branches[h.branch].choices[h.pick];
 if(h.answer==null)return {part:'answer',label:'再见面 · '+e.title,body:scene.follow,free:true};
 if(h.risk==null)return {part:'risk',label:f.invite,body:f.open};
 const grain=state.life.caseTrail?.grain;
 if(grain?.who===id&&grain.route==='craft'&&state.life.caseTrail.reply&&!h.reckoned)
  return {part:'reckon',label:'南埠来信 · '+f.item,body:caseAftermath(id,grain),free:true};
 if(!h.settled&&state.life.s>h.season)return {part:'settle',label:f.endTitle,body:f.paths[h.risk].later,free:true};
}
function threadHint(id){
 const a=threadOffer(id);
 if(a)return a.label+(a.free?' · 不耗行动':' · 一次行动');
 const h=romanceRead(id).story;
 return threadAvailable(id)&&h?.risk!=null&&!h.settled?'下季再见，听听「'+courtVoices[id].endTitle+'」的下文。':'';
}
function addThreadOption(id,d){
 const a=threadOffer(id);
 if(!a||!['met','private','public'].includes(loveEntry(id).stage)||state.life.quarrel?.hurt)return d;
 const opt=move(a.label,a.free?'接着上回的事，不花行动。':'用 1 次行动，途中可以暂停。',a.body,{}, {loveAct:'story:'+a.part,thread:a.part,free:!!a.free});
 // Preserve scene-specific replies as a group. Reopen paused conversations first.
 const primary=a.free||!d.options.some(o=>o.romanceStep||o.loveAct?.startsWith('smalltalk:')||['public','private'].includes(o.loveAct));
 if(primary)d.options.unshift(opt);else d.options.push(opt);
 return d;
}
function beginThread(id,a){
 const p=romanceRecord(id),h=p.story??={},e=dateEpisodes[id],f=courtVoices[id],r=state.life.result;
 if(!loveEntry(id).stage)delete p.firstSeason;
 const title=({call:h.pending?.title,start:e.title,answer:e.title,risk:f.item,settle:f.endTitle,reckon:'南埠来信'})[a.thread];
 const x=r.together={id,thread:true,background:e.background,part:a.thread,phase:a.thread,title,text:a.text,...(a.thread===h.pending?.part?h.pending:{}),notes:r.body.slice(a.text.length).trim()};
 h.pending=threadPause(x);
}
function threadPause(x){
 const {part,phase,title,text,branch}=x;
 return {part,phase,title,text,...(x.dialogue?{dialogue:x.dialogue}:{}),...(branch==null?{}:{branch})};
}
function threadRows(x){
 const id=x.id,e=dateEpisodes[id],h=romanceRead(id).story,f=courtVoices[id];
 switch(x.phase){
 case 'call':return courtCalls[id][h.risk].branches;
 case 'respond':return courtCalls[id][h.risk].branches[x.branch].replies;
 case 'start':return e.branches;
 case 'branch':return e.branches[x.branch].choices;
 case 'answer':return e.branches[h.branch].choices[h.pick].answers;
 case 'risk':return f.paths.map((row,i)=>({...row,label:row.label+(i?'（独掌，下季会被反击）':'（共管）')}));
 case 'commit':return f.paths[x.branch].replies;
 case 'settle':return h.risk===0?f.conclusion:[
   {label:'让出半份权，'+f.conclusion[0].label,text:f.conclusion[0].text+'你把两人的名字写回同一张帖。'},
   {label:'放弃这份权，另找人合作',text:correspondents[id][0]+'没接你递来的帖子。次日，门房退回了你的名刺。若想保住这处差使，只好另托人手。'},
   {label:'花 3 钱自立班底，不再借力',text:'三钱交给了新人。你将旧帖退回。往后来敲门的人，得先报你的名字。'}
  ].slice(0,state.life.money>=3?3:2);
 case 'reckon':return witnessCoda(id);
 default:return [];
 }
}
function advanceThread(x,i){
 const c=state.life,r=c.result,id=x.id,h=romanceRead(id).story,entry=c.journal.at(-1);
 if(x!==r?.together||!Number.isInteger(i)||!h)return false;
 if(i===-1){
  r.body=[x.notes,h.pending?'话还没说完。下次到「争权与用人」找'+correspondents[id][0]+'，点「接着聊」，不用再花行动。':''].filter(Boolean).join('\n')||x.text;
  delete r.together;return true;
 }
 const row=threadRows(x)[i];
 if(!row||!h.pending||!threadAvailable(id))return false;
 const was=x.phase,notes=[],f=courtVoices[id];
 x.text=row.text;
 if(was==='call'){
  x.branch=i;x.phase='respond';h.pending=threadPause(x);
 }else if(was==='start'||was==='risk'){
  x.branch=i;x.phase=was==='start'?'branch':'commit';h.pending=threadPause(x);
 }else{
  delete h.pending;x.phase='done';
  if(was==='respond'){
   h.call={kind:row.kind,memory:row.memory,season:c.s,choice:[x.branch,i]};
   if(row.kind==='trust')romanceEarn(id,'courtConfidence',1,notes);
   if(row.kind==='favor'){
    notes.push('学到一招。升任掌事后，只要还在合作，就能在「下令」里选「'+courtFavors[id][0]+'」。');
   }
   notes.push('这番话收进了「信物匣」。');
  }else if(was==='branch'){
   h.branch=x.branch;h.pick=i;
   notes.push('再找'+correspondents[id][0]+'，选「再见面 · '+x.title+'」听下文，不用花行动。');
  }else if(was==='answer'){
   h.answer=i;h.letter=row.letter;
   notes.push('拆开一张折起来的短笺。\n“'+h.letter+'”\n短笺已收进「约会 → 信物匣」。');
   notes.push('再见面，可以'+f.invite+'。');
  }else if(was==='commit'){
   h.risk=x.branch;h.vow=i;h.season=c.s;
   h.control=h.risk?'seized':'shared';
   const p=courtWrite();p.last=id;
   if(isLover(id)&&typeof courtCalls!=='undefined'&&courtCalls[id])x.privateCall=true;
   if(h.risk){
    recordChange({[id]:-1});
    if(isLover(id)&&intimacy(id)>0)romanceEarn(id,'courtBreach',-1,notes);
    notes.push('独掌'+seats[f.seat]+'，'+correspondents[id][0]+'好感 -1。下季对方会来夺回去。');
   }else{
    recordChange({[id]:1});notes.push('共管'+seats[f.seat]+'，'+correspondents[id][0]+'好感 +1。失约或闹翻会失去支持。');
   }
   if(!i){c.money++;notes.push('领到这趟差使的工钱，钱 +1。')}
   else if(f.seat==='guard'){c.standing++;notes.push('值房记了这一趟功劳，上司认可 +1。')}
   else {c.people++;notes.push('街上都在谈论你办的这件事，街坊支持 +1。')}
   const effect=f.paths[x.branch].fx;
   recordChange(effect);
   const delta=Object.entries(effect).map(([k,v])=>statNames[k]+' '+(v>0?'+':'')+v).join('　');
   r.delta=[r.delta,delta].filter(Boolean).join('　');
   notes.push('从「安排日程 → 争权与用人」查看能争的位子。');
   notes.push('下季再见，听「'+f.endTitle+'」。');
  }else if(was==='settle'){
   h.settled={answer:i,season:c.s};
   if(h.risk){
    h.control=['shared','lost','own'][i];
    if(i===2){c.money-=3;notes.push('花 3 钱保住'+seats[f.seat]+'，不再依赖对方。')}
    if(i===1)notes.push('失去这份支持。仍可找别人。');
    if(i===0){recordChange({[id]:1});notes.push('恢复共管。')}
   }
   if((h.risk===0||i===0)&&isLover(id)&&h.call?.kind!=='distance')romanceEarn(id,'seasonStory',1,notes);
   const job=dateTradeFor(id),title=dateTrades[job][id][0];
   if(h.control==='shared'&&!c.jobs[job].lessonsBy?.[id]){
    (c.jobs[job].lessonsBy??={})[id]={uses:0};
    notes.push('学会了「'+title+'」。在'+offices[job].name+'当差时，可以在职业里免费换用。');
   }
  }else if(was==='reckon'){
   h.reckoned={answer:i,season:c.s};
   if(i===0){recordChange({[id]:1});notes.push(correspondents[id][0]+'好感 +1。')}
   else {recordChange({trace:1});notes.push('查案进度 +1。')}
  }
  c.last=x.text;
  x.notes=[x.notes,...notes].filter(Boolean).join('\n');
 }
 if(entry){entry.text+='\n'+row.label+'\n'+x.text+(notes.length?'\n'+notes.join('\n'):'');entry.delta=r.delta}
 return true;
}
function threadMemory(id){
 const h=romanceRead(id).story;
 if(!h?.letter)return '';
 const f=courtVoices[id];
 return '<p>「'+dateEpisodes[id].title+'」　'+escapeHTML(h.letter)+'</p>'+
  (h.call?'<p>“'+escapeHTML(h.call.memory)+'”</p>':'')+
  (h.risk!=null?'<p>'+escapeHTML(f.paths[h.risk].label)+'。'+escapeHTML(h.settled?f.paths[h.risk].later:'下季再约，听「'+f.endTitle+'」。')+'</p>':'');
}

// A party to a bargain can help at the granary. Taking control without
// consent does not put another person's word at the player's disposal.
function craftWitness(id){
 return !!(id&&courtVoices[id]&&courtHistory(id).control==='shared'&&courtUsable(id)&&workingAlly({ally:id}));
}
function caseAftermath(id,grain){
 const outcome={sell:'你把票卖给管仓的那日',file:'你把票留下作证那日',feed:'你让两家领到米那日'}[grain.choice];
 return correspondents[id][0]+'把一张旧帖放在你面前。上面还留着「'+courtVoices[id].item+'」几个字。\n“'+outcome+'，我替你出了面。如今有个人来问，我是替你办差，还是替那两家说话？”';
}
function witnessCoda(id){
 const n=correspondents[id][0];
 return [{label:'“你有你自己的主意。我陪你去答。”',text:'你把上座留给'+n+'，坐到一旁。等你们从值房出来，街上的灯已经点齐了。“方才好几回，差点以为你要替我说了。”'},
  {label:'“把当日怎么查的写下来。接下来的话，我去答。”',text:'你写下“'+courtVoices[id].proof+'”，压在两户证词上。'+n+'把自己的那份折好收起。“这回记得带两份，免得他们只肯收一张。”'}];
}

// The personal scene starts within the same appointment, even on the final action.
function stayForCall(){
 const c=state.life,x=c.result?.together;
 if(!x?.privateCall||!x.thread||x.phase!=='done'||x.part!=='risk'||!isLover(x.id)||!threadAvailable(x.id))return false;
 const h=courtHistory(x.id),s=courtCalls[x.id]?.[h.risk];
 if(!s||h.call||h.pending)return false;
 (x.dialogue??=[]).push({line:x.text,choice:s.title+' · 留下听听'});
 delete x.privateCall;delete x.branch;
 Object.assign(x,{part:'call',phase:'call',title:s.title,text:s.open});
 h.pending=threadPause(x);
 c.journal.at(-1).text+='\n'+s.title+'\n'+s.open;
 return true;
}
