// Help preferences stay outside saves. Rebuild the original sheet from its
// unformatted source, so the reading layout never numbers choices twice.
let coaching=true,guideOrigin=null;
try{coaching=localStorage.getItem('yanhui-easy-coaching')!=='off'}catch{}
function toggleCoaching(){
 coaching=!coaching;
 try{localStorage.setItem('yanhui-easy-coaching',coaching?'on':'off')}catch{}
 settings();
}
const guideButton=(title='数值怎么看')=>button('guide',title,'book','alt');
function showGuide(topic=''){
 if(guideOrigin)return;
 const contents=folio.querySelector('.contents');
 guideOrigin={page:currentPage,mapBack:folio.querySelector('.back-map'),folds:[...contents.querySelectorAll('details')].map(d=>d.open),scroll:contents.scrollTop};
 statGuide();
 if(!topic)return;
 const term=topic.endsWith('好感')?'好感':topic;
 const target=[...folio.querySelectorAll('summary')].find(el=>el.textContent.includes(term));
 if(target){
  target.parentElement.open=true;
  folio.querySelector('.contents').prepend(target.parentElement);
 }
}
function returnFromGuide(){
 if(!guideOrigin)return;
 const {page,mapBack,folds,scroll}=guideOrigin;
 guideOrigin=null;
 sheet(...page);
 if(mapBack)folio.querySelector('.cap .x').replaceWith(mapBack);
 const contents=folio.querySelector('.contents');
 queueMicrotask(()=>{
  contents.querySelectorAll('details').forEach((d,i)=>d.open=!!folds[i]);
  contents.scrollTop=scroll;
  contents.querySelector('[data-do=guide]')?.focus({preventScroll:true});
 });
}
function tip(text){
 return coaching&&text?'<p data-lesson><small>新手引导　'+escapeHTML(text)+'</small></p>':'';
}
function firstLessons(lesson){
 if(!lesson||!coaching)return '';
 const c=state.life,f=c.flags;
 if(lesson==='first')return tip((f.stain?'袖口的手印先留好，以后能用来核对。':f.trail?'拿了钱，账房就会盯着你。点「怀疑度」能看怎么避开盘问。':'你洗清了嫌疑，上司更信你了。')+'接下来挑份想试的差事，随时能换。');
 if(lesson==='job'&&c.easy)return tip('每季能做 4 件事。先试试'+dailyWork[c.job][0]+'，做两次就升职。想做别的，点「换个安排」。');
 if(lesson==='job')return tip('每季能做 4 件事。想挣钱就去当一次差，想先查姐姐的死因，回外院点「手记」。');
 if(lesson==='season')return tip('每季只发一次工钱。现在又能做 4 件事。想不起查到哪儿了，翻「手记」就行。');
 if(lesson==='work'){
  const cap=c.perks.nerve?8:6;
  if(c.watch>=cap-1&&!c.stock.wax)return tip('怀疑度到了 '+c.watch+'。季末达到 '+cap+' 就拿不到工钱。'+(c.used<4?'回值房睡一觉能减 3。':''));
  if(c.used>=4)return tip('这季的事做完了。再做一个决定，就能结算工钱。');
  return tip(nextStep()?.key==='venture:record'?'这季的工钱有着落了。接着查姐姐的死因，或回外院再当一次差就能升职。':'这季已经当过差了。再去一次能升职。也可以去「人物志」找人聊聊。');
 }
 return '';
}
function nightLesson(){
 if(state.scene!=='arrival'||!coaching)return '';
 if(!state.actionPoints)return tip('这里已经查完了。选一句回应，继续往下走。');
 return tip('还可探查 '+state.actionPoints+' 次。先查一查，可能多一种选法。也能直接回应。');
}
function questionMarkup(){
 const q=caseQuestion();
 if(!q)return '';
 const read=state.life.interviews?.[q.id];
 return '<details><summary data-do="ask" data-key="'+q.id+'">'+escapeHTML(q.title)+'</summary>'+answerText(read||q)+'<small>已抄进手记。追问不占行动。</small></details>';
}
const answerText=q=>q.lines.map(line=>'<p>'+escapeHTML(line)+'</p>').join('');
function caseNotes(){
 const c=state.life,f=c.flags,report=[];
 if(!f.intro)return '<p>官府说姐姐落水身亡，账房却说她今早来领过钱。翻开领钱簿，先看谁按了手印。</p>';
 const winter=!!f.knownPrint;
 const evidence=f.deferredLedger?'账房说，姐姐报丧后仍有人领钱。我还没核对过手印。':f.stain?'我把那个缺角的手印印在了袖口。':f.trail?'我跟到巷子，看见一个女孩把钱分成了许多小包。':'我把自己的指印按在旁边，证明来领钱的另有其人。';
 if(!winter)report.push((f.deferredLedger?'账房说有人用姐姐的名领钱，手印还没核实。':'姐姐去世后，还有人用她的手印领钱。')+evidence+(c.interviews?.packets?'三钱可能是让船户渡河领米的。':'钱最后到了谁手上？'));
 else report.push('罗绾青的娘用姐姐留下的木印领工钱，分给船户坐船去领米。官府说四十七名船工都死了，家里人领不到米。姐姐把他们记在自己名下，才让他们领到了米。'+(f.soldPrint?'我把印样卖给内库，罗母带着孩子躲了起来。':f.kinVoice?'我护送她们离开，罗母答应认船。':f.printProof?(f.trail?'孩子见过另一枚木印，口供还缺签名。':'我留了印样，以后可以比对。'):'我答应不再追究她。'));
 if(c.s>=2&&!winter&&c.skipped?.[1])report.push('药坊来信，姐姐生前在归字号粮船记账。');
 else if(c.s>=2&&!winter)report.push('姐姐替归字号记账。官府说船和赈灾米一起沉了，四十七人遇难。'+(f.roll?'我抄下了船工的姓名。':f.runner?'信交给了内库。':'她给船工家属写的信却藏在牌位里。'));
 if(c.flags.checkedStamp&&(!f.quiet||f.warrant||f.outside||c.interviews?.copies||f.checkedStamp))report.push('棺底又找到一枚刻着姐姐指纹的木印，背面有太后私库的红蜡。'+(f.warrant?'我签了名，告发有人冒充姐姐。':f.outside?'我跟着取印的人，看见他从外面上了锁。':'')+(hasClue('wood-pair')?'北水门已验出沉船单上的印是仿刻的。':'得去北水门核对沉船单，看看签字的是不是姐姐。'));
 if(f.receiptWrit)report.push('孩子们留的收据附在联名状后。'+(hasClue('shore-voice')?'周婶已经当着严无咎的面认了船。':'周婶愿去北水门认船。'));
 else if(f.receiptClass&&c.s<=9)report.push('船户的孩子开始核对收据。等到写状子那天，这些纸也能作证。');
 if(f.soldPetition)report.push('我交出了原状，不能再替四十七家联名告状。');
 const stage=c.plans?.record?.stage;
 const active=inLife()&&(c.extended||c.s<12);
 let death=built('record')?'轿夫说姐姐受审后已没了气。容砚秋付钱让他把人送去义庄。姐姐没落水，赈灾米的去向还得另查。':
 stage==='ready'?'我找到了抬轿的人。还得问问他，姐姐上轿时是否活着。':
 stage==='start'?'姐姐是坐轿离开的。谁抬的轿？得找到他。':'官府说姐姐落水身亡。那天是谁送她回家的？';
 if(c.path==='own:record')death='轿夫作了证。官榜已改成死于内廷问供，粮案另查。';
 if(c.path==='writ')death='御史重验了沉船单，姐姐终于洗去了罪名。';
 if(c.night&&state.ending)death='夜审已散。'+escapeHTML(state.ending.body);
 const seen=Object.values(c.interviews||{});
 return '<h4>姐姐的工钱</h4><p>'+report.map(escapeHTML).join('</p><p>')+'</p><h4>姐姐的死因</h4><p>'+death+'</p>'+
 (active&&lifeReady('companion')?lbutton('companion',c.companion?'更换搭档 · 现为'+correspondents[c.companion][0]:'挑一个查案搭档','不花行动，也可以独自查'):'')+
 pendingCaseButtons()+
 (active&&f.deferredLedger?lbutton('first','回账房核对领钱簿','开头暂时放下的事还在，不花行动'):'')+
 (active&&(c.job||c.registered)&&!built('record')?(lifeReady('venture:record')?lbutton('venture:record',stage==='ready'?'去茶摊见轿夫':stage?'去找抬轿的人':'去查姐姐的丧葬账','先看选择，决定后才用一次行动'):'<small>下次有空时，打开手记就能接着查。</small>'):'')+
 (seen.length?'<details><summary>重读追问 · '+seen.length+' 段</summary>'+seen.slice().reverse().map(q=>'<h4>'+escapeHTML(q.stamp+'　'+q.title)+'</h4>'+answerText(q)).join('')+'</details>':'');
}
