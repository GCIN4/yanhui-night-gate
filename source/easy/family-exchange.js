// Resource exchanges change legal upbringing rights. Blood relations and portraits stay immutable.
const childTransferOffers={
 pei:{resource:'letter',label:'王府具名荐帖',amount:1,redeem:12,support:'letter',motive:'裴令仪要把人正式接入王府外院。他看重的是往后由自己培养、登记与安排的那份长久联系，不肯将此事说成借住几日。'},
 rong:{resource:'protection',label:'外院具名保结与引荐',amount:1,redeem:10,support:'letter',motive:'容砚秋愿在外院名册上替你落名，但她也要一份不会随你下一回心意便撤走的亲缘安排。私下的照顾和公簿上的归属，她分得很清楚。'},
 shao:{resource:'money',label:'十钱现资',amount:10,redeem:14,motive:'邵明珠肯拿出真金实钱，也把以后改名、读书和入行由谁作主逐项写上。她有为自己另立一支家业的打算，不是出一笔暂住的饭钱。'},
 he:{resource:'money',label:'八钱商资本钱',amount:8,redeem:12,motive:'贺行舟愿把铺后的家接到孩子往后的日子里。他想留一个能由自己慢慢带大的人，交出的本钱也按独立一笔清账，不与赠茶混在一起。'},
 qiu:{resource:'pass',label:'漕运外院门帖引荐',amount:1,redeem:10,support:'letter',motive:'邱照野能为岸上往来递一张具名的引帖，也愿意把孩子正式记入自己的户下。他要承担往后的衣食与培养，因此要求实在的抚养安排权。'},
 lu:{resource:'pass',label:'军署外院办事引帖',amount:1,redeem:10,support:'letter',motive:'陆含章能帮你走的是军署外院递送与具名引见的路。他将这份名义同孩子今后由谁教养分开念清，没有把一张门帖说成官职。'},
 yan:{resource:'pass',label:'门署具名出入引帖',amount:1,redeem:10,support:'letter',motive:'严无咎拿出的是门署外院的具名引帖。他愿接下之后的起居和教养，也要求往后不能只凭一句今日想接回便推翻已经落印的契。'},
 shen:{resource:'letter',label:'文书办事荐帖',amount:1,redeem:10,support:'letter',motive:'沈既白要亲眼核过原有亲缘，再把权利交接写明。他提供一份自己能落款的办事荐帖，孩子今后由谁培养、怎样探望都得另列条款。'},
 xu:{resource:'training',label:'书塾学艺荐书，抄写手艺加二',amount:2,office:'ink',redeem:8,motive:'许望舒能给的是书塾的引见和真实授业机会。他想接下一个能长久参与教养的家，不愿将送人一事写成一年后忘了便作罢的约定。'},
 bo:{resource:'training',label:'医署学艺荐书，分药手艺加二',amount:2,office:'herb',redeem:8,motive:'柏应时认识医署里肯教基础药理的人，也愿将孩子接进自己生活的户册。能荐去哪儿、教到什么程度，他都照实际来往说，不替旁人许官职。'},
 ji:{resource:'training',label:'药坊担保，分药手艺加二',amount:2,office:'herb',redeem:8,motive:'季沉香可以引你进药坊学实在本事，也真准备承担一个家的长期照料。她要你把培养和改名的决定权交代清楚，不肯事后全靠一封客气信猜。'},
 luo:{resource:'training',label:'织造院文书引见，抄写手艺加二',amount:2,office:'ink',redeem:8,motive:'罗绾青能为校录与用账的学艺递话。她也有自己想维系的家，接下孩子以后便要安排读书、起居和住处，不能继续由两边各下各的命令。'},
 mei:{resource:'points',label:'绣房试工担保，技能点加一',amount:1,redeem:7,motive:'孟小满愿把自己在绣房积下的试工机会给你。她想有自己的家，也知道出一份担保便接过一份长期责任，先问的是以后到底谁来安排。'},
 wen:{resource:'points',label:'作坊手艺担保，技能点加一',amount:1,redeem:7,motive:'闻照能给的是作坊里实际学手艺的机会。他想将孩子留在自己的日常里，连往后怎样认师长、怎样立名字都要有准话，不肯靠热闹的一句行便收下。'},
 du:{resource:'money',label:'六钱船行本钱',amount:6,redeem:10,motive:'杜晚汀将船行能周转的六钱单放出来。他愿意接下长久抚养，也打算往后自己带着认岸上的人和路，给你的便不是日后随叫随到的免费照料。'}
};
const childTransferSpeech={pei:'“帖我能写。人进了府，以后读什么、叫什么，也得由府里安排。”',rong:'“这回我替你引荐，孩子归我长久带。你先想好，不是替你挡两天差。”',shao:'“十钱就在这儿。你拿走，我明日便去登名。往后别又当成借住两天。”',he:'“这笔不记在茶账上。给你的本钱是真的，孩子归我带，也是真的。”',qiu:'“引帖给你，孩子住岸上。下回来先报个信，不能说抱走便抱走。”',lu:'“军署那边，我替你递话。这个家，也得真让我接下来。”',yan:'“你要外院的引帖，我能递。孩子以后在哪儿睡、跟谁学，也得说定。”',shen:'“荐的是办事。孩子原来的来处也要写，不能拿一张新纸全遮了。”',xu:'“书塾里我替你引见。孩子往后的书和日子，我也要当真管起来。”',bo:'“荐书今天就写。户册上这一栏，往后也得照咱们说定的填。”',ji:'“药坊那边肯教你。孩子我接下，可不是等你闲了就把这句话收回去。”',luo:'“账簿的门路给你。这边腾出来的家，也别再两头各说各的。”',mei:'“试工的位置我去求。你可得想清，我是真要把人接回家过日子。”',wen:'“作坊的门我替你敲。孩子的这份日子，也让我从头到尾接下来。”',du:'“船行六钱，我先拿出来。人归我长久带，往后不能只喊一声就领走。”'};
function familyExchangeActive(child){return child?.transfer?.status==='active'}
function familyCanControlChild(child){return !familyExchangeActive(child)}
function familyExchangeChild(uid){return familyChildren().find(x=>x.id===uid)}
function familyExchangeTargetGate(child,to){
 if(!npcAlive(to)||!childTransferOffers[to])return '眼下无法同这个人谈。';
 if(to===child.father||to===child.custody.guardian||to===child.legalParentId||(child.source==='adopted'&&to===child.parentId))return '对方已经是生父或现抚养人，不能靠同一安排再换一笔资源。';
 const b=bondOf(to);
 if(!b.step&&b.like<2&&!loveEntry(to).stage&&!child.caregivers.includes(to)&&!state.life.storyOffers?.[to])return '先去拜访'+correspondents[to][0]+'，互相认识后再谈对方愿意接下的条件。';
 return '';
}
function normaliseFamilyExchange(c){
 for(const child of c.children||[]){
  const t=child.transfer;if(!t)continue;
  t.kind??='adopted-out';t.status??='active';t.givenAt??=child.birthSeason;t.contractId??='transfer-'+child.id+'-'+t.givenAt;
  t.redeemCost??=childTransferOffers[t.to]?.redeem||12;t.resourceLabel??=childTransferOffers[t.to]?.label||'原契约定的资源';t.visits??=[];
  child.transferBenefitGranted=true;child.legalParentId??=t.to;
  if(t.status==='active'){
   child.legalParentId=t.to;child.custody.guardian=t.to;
   if(childAgeSeasons(child,c)>=72){t.status='grown';t.grownAt=child.birthSeason+72;child.custody.mode='adult-residence'}
   else {child.custody.mode='adopted-out';if(c.accompanyChild===child.id)delete c.accompanyChild}
  }
 }
}
function familyExchangeReady(id){
 const [kind,...bits]=id.split('-'),uid=bits.join('-'),child=familyExchangeChild(uid);if(!child)return false;
 if(kind==='transfer')return childAgeSeasons(child)<72&&!child.transfer&&!child.transferBenefitGranted;
 if(kind==='redeem'||kind==='contract')return familyExchangeActive(child);
 if(kind==='exchangeevent')return familyExchangeActive(child)&&state.life.s>child.transfer.givenAt&&!child.transfer.followup;
 return false;
}
function familyExchangeLinks(child){
 if(child.transfer?.status==='grown')return '<p>'+familyEscape(childName(child))+'已经成年，旧抚养契不再限制本人决定住处和职业，也不再收赎回钱。收养户与原有血缘都留在记录里，曾经取得的交换资源不会重领。</p>';
 if(familyExchangeActive(child))return '<h4>收养契仍在生效</h4><p>登记抚养人是'+familyEscape(correspondents[child.legalParentId]?.[0]||'原收养户')+'。改名、培养与实际起居由收养户安排，血缘和形象仍照原有记录。</p>'+lbutton('family:contract-'+child.id,'按合同去探望','用 1 次行动，探望后仍按现契居住。',!lifeReady('family:contract-'+child.id))+lbutton('family:redeem-'+child.id,'花 '+child.transfer.redeemCost+' 钱，接'+childName(child)+'回来','赎回价 '+child.transfer.redeemCost+' 钱，确认才扣款。',!lifeReady('family:redeem-'+child.id))+(familyExchangeReady('exchangeevent-'+child.id)?lbutton('family:exchangeevent-'+child.id,'收养户递来了登记名字的信','实际合同的后续，可接受、另谈或赎回。',!lifeReady('family:exchangeevent-'+child.id)):'');
 return child.transferBenefitGranted?'<p>这名孩子的交换资源已经结算，赎回以后不会重复获得同一笔资源。</p>':childAgeSeasons(child)>=72?'<p>已经成年，不再按幼年抚养契转出，可另商量本人的营生与住处。</p>':lbutton('family:transfer-'+child.id,'把孩子送给别人，换钱或人情','交出长期抚养、改名和培养安排权，对方给现钱、荐帖或担保。',!lifeReady('family:transfer-'+child.id));
}
function familyExchangeDecision(id){
 const kind=id.split('-')[0],uid=id.slice(kind.length+1),child=familyExchangeChild(uid),name=childName(child),t=child.transfer;
 const stay=move('先不签，保留现在的安排','不花行动。','你将契纸收回，尚未改变孩子的住处、权利和资源。',{}, {familyAct:'later',free:true});
 if(kind==='transfer'){
  const opts=Object.entries(childTransferOffers).filter(([to])=>npcAlive(to)&&to!==child.father&&to!==child.custody.guardian&&to!==child.legalParentId&&!(child.source==='adopted'&&to===child.parentId)).map(([to,o])=>{
   const who=correspondents[to][0],fx=o.resource==='money'?{money:o.amount}:o.resource==='protection'?{watch:-2}:{};
   const give='交出长期抚养、改名和培养安排权。赎回须 '+o.redeem+' 钱，同一孩子只结算一次交换资源。';
   const study=o.resource==='training'?'交接后，你带着荐书去见了教习，照约把两样最常用的基础活跟着做完。手艺的增长也从这一回真正学过的事记起。':o.resource==='points'?'你照担保去作坊试了一回活，跟着认过工具、拆过样子，新学到的门道记作一个技能点，往后由你挑着用。':'';
   const result=who+'将'+o.label+'放到桌边，等你看清才开口。'+childTransferSpeech[to]+'\n你们把'+name+'的常用物件一件件认过。孩子正式转入对方户下，往后的起居、名字与培养由对方安排，原有血缘仍在旧册里。你拿走资源，也真的交出这些安排，日后可以探望，想再自己带回去就按约赎回。'+o.motive+study+'临走，你把自己那一联折好，没有将这回送人又说成改日来接的寄住。';
   const gate=familyExchangeTargetGate(child,to);
   return move('把'+name+'送给'+who+'，换'+o.label,'用 1 次行动。'+give+(o.resource==='protection'?'另减 2 点怀疑度。':''),result,fx,{familyAct:'exchange-transfer:'+uid+':'+to,...(gate?{locked:gate}:{})});
  });
  if(child.father&&familyKnowsParentage(child,child.father)&&!child.transferNotice)opts.push(move('先把打算告诉生父'+correspondents[child.father][0],'不花行动，尚不转出或取得资源。','你将准备交换的打算亲口讲明，说明将来交出的不只是住几日的地方，还有改名与培养的安排权。对方听过，你仍须自己回来选定具体条件。',{}, {familyAct:'exchange-notice:'+uid,free:true}));
  opts.push(stay);
  return episode('把孩子送给谁，换什么','你把'+name+'的原有亲缘抄在契纸上，又另留一栏写今后归哪一户抚养。对方愿意给的不是一声客气的照应，而是能够当场落到你手里的现钱、荐帖或学艺担保；你要交出去的也不再只是几天的起居，而是以后怎样改名、由谁培养、住在哪里的实际安排权。\n每一份条件都列着赎回价和探望办法，孩子原有的血缘、年龄和形象不会被抹去。交换之后，仍能看见成长和来信，却不能一面收下资源，一面照旧免费接走或替对方作每个决定。对方各有家业、人情与往后的打算。你可以选一份，也可以将契纸收回，一件都不换。'+(child.transferNotice?'生父已经听过这次准备交换的打算。':'这次若未先说明，登记的消息可能在下季传到已经知情的生父那里。'),opts);
 }
 const original=correspondents[t.to]?.[0]||'原收养户',who=npcAlive(t.to)?original:original+'户的经手人',redeem=move('花 '+t.redeemCost+' 钱，接'+name+'回来','用 1 次行动，确认才扣钱。取得过的资源不再发放。','你交清契上写明的赎回钱，对方在两联旧契末尾一同注明已结。'+name+'仍是原来那名孩子，亲缘、年龄、旧物与样貌都保留，今后的起居、改名和培养重新由你安排。收养户这段日子的记录也交回你手里，之前换得的资源不会在此时又算一笔。',{money:-t.redeemCost},{familyAct:'exchange-redeem:'+uid});
 if(kind==='redeem')return episode('要花多少钱接回来','旧契上记着当初换得的'+t.resourceLabel+'，也记着赎回价 '+t.redeemCost+' 钱。'+who+'将两联一同摆出，请你先核孩子的住处和常用物，再核归还的权利。你这次要赎回的是长期抚养、改名与培养的安排，孩子原本的血缘不会因此被改第二遍。钱没交清以前，合同照旧生效；你仍可以按契探望，或等安排好本钱再来。',[redeem,stay]);
 if(kind==='contract')return episode('按契去收养户探望','你照契中写定的日子到'+who+'处，先报了'+name+'原来的名字。接待的人让你在外间坐下，将这段日子的起居和培养说清，又将孩子常用的一件旧物拿来，问原先是不是这样用。你能留下陪一段时辰，也能把想商量的事另写一张纸，但不能把探望当成收养契已经撤回。\n这屋里已经有新的日常，孩子原来的来处也仍有人知道。你把两件事都放在眼前，决定这一回先怎样相见。',[
  move('留一段时辰，听近来的生活','用 1 次行动，不花钱。','你将这段时辰完整留给'+name+'，没有拿接回的承诺催着问话。收养户把没说完的起居另写在纸上，离开时交给你。合同仍照原样生效，这次见面也按事实记在孩子的来往里。',{}, {familyAct:'exchange-visit:'+uid}),stay]);
 const surname=who.slice(0,1),legalName=surname+name;
 return episode('他想给孩子换个登记名',who+'托经手人送来一页新名册，拟将'+name+'正式登记为'+legalName+'。纸角另夹着一句话：“我打算把名字这样落下来。原来的小名也可以继续叫，你看过，回我一声。”\n你记得当时桌上那一叠资源，也记得自己签下的条目。孩子的名字如今真要按另一户的姓写了，这件事不再只是送人时说过的一句话。原有血缘仍留在旧册，新的登记名却会决定孩子在这一家被怎样称呼、跟着谁的名帖出门。\n你把两页放在灯下，可以接受这个名字，可以另花两钱谈一条保留原名的附约，也可以照价赎回，往后再自己同孩子商量。送信的人没有催，门口等着带回去的，却是一句不能由别人替你说的话。',[
  move('照契接受登记新名 '+legalName,'用 1 次行动，不花钱，抚养权仍在收养户。','你在回信上写明收到，将新的登记名存进孩子的资料。平日的小名与原来的亲缘仍留着，收养户往后用这个名字替孩子安排培养和往来。你没有将接受这一个称呼说成血缘也一并改换，旧契继续按约生效。',{}, {familyAct:'exchange-event:'+uid+':accept'}),
  move('花 2 钱另订附条，保留原名','用 1 次行动，花 2 钱。抚养与培养权仍在收养户。','你把只想保留原名这一点讲清，付了另订附条的文书钱。双方没有借此把所有条件重写，实际抚养与培养仍由收养户安排。名字照原来的用，纸上的让步也真实添在旧契之后，日后谁来核册都能看见。',{money:-2},{familyAct:'exchange-event:'+uid+':retain'}),redeem,stay]);
}
function recordFamilyExchange(act,notes){
 const [kind,uid,to]=act.split(':');if(!kind.startsWith('exchange-'))return false;
 const child=familyExchangeChild(uid);if(!child)return true;
 const c=state.life,t=child.transfer;
 if(kind==='exchange-notice'){child.transferNotice={father:child.father,season:c.s};return true}
 if(kind==='exchange-transfer'){
  const o=childTransferOffers[to];if(!o||familyExchangeTargetGate(child,to)||childAgeSeasons(child)>=72||t||child.transferBenefitGranted)return true;
  const contractId='transfer-'+uid+'-'+c.s;
  child.transfer={to,kind:'adopted-out',resource:o.resource,resourceLabel:o.label,amount:o.amount,givenAt:c.s,contractId,redeemCost:o.redeem,status:'active',fatherNotified:to===child.father||!!child.transferNotice,visits:[],followup:null};
  child.transferBenefitGranted=true;child.legalParentId=to;
  familyArrangeCustody(child,to,'child-transfer');child.custody.mode='adopted-out';
  if(o.resource==='letter'){c.stock.letter=(c.stock.letter||0)+1}
  if(o.resource==='training')c.jobs[o.office].skill+=o.amount;
  if(o.resource==='points')c.points+=o.amount;
  const support=o.support||o.resource;
  (c.storyOffers??={})[to]={support,from:to,source:'child-transfer',childId:uid,season:c.s,contractId,resource:o.resource,scope:o.resource==='pass'?'outer-gate':o.resource==='protection'?'household-protection':o.resource==='training'?'training':'recommendation'};
  child.memories.push({title:'收养契落印',season:c.s,text:'以长期抚养、改名和培养安排权换得'+o.label+'，契号'+contractId+'。原有亲缘和形象保留。',kind:'transfer'});
  notes.push(o.label+'已经实际到账。今后按契探望，赎回价 '+o.redeem+' 钱。');return true;
 }
 if(!familyExchangeActive(child))return true;
 if(kind==='exchange-redeem'){
  t.status='redeemed';t.redeemedAt=c.s;child.legalParentId='self';familyArrangeCustody(child,'self','redeemed');
  child.memories.push({title:'按契赎回',season:c.s,text:'交清 '+t.redeemCost+' 钱后重新取得抚养、改名与培养安排权，先前交换的资源不重复结算。',kind:'redeem'});notes.push('契约已结，孩子回到你身边，原有身份和形象保留。');return true;
 }
 if(kind==='exchange-visit'){t.visits.push({season:c.s});child.custody.visits.push({season:c.s,guardian:t.to,kind:'contract'});return true}
 if(kind==='exchange-event'){
  t.followup={choice:to,season:c.s};child.legalName=to==='accept'?correspondents[t.to][0].slice(0,1)+childName(child):childName(child);
  t.naming=to==='accept'?'adoptive-surname':'birth-name-retained';notes.push('登记名已写为'+child.legalName+'，其余契约照旧。');return true;
 }
 return true;
}
function advanceFamilyExchange(notes=[]){
 const c=state.life;
 for(const child of c.children||[]){
  if(!familyExchangeActive(child))continue;
  const t=child.transfer;if(c.s<=t.givenAt)continue;
  if(t.lastMessage!==c.s){t.lastMessage=c.s;notes.push(correspondents[t.to][0]+'户捎来'+childName(child)+'的起居消息。收养契仍生效，可按契探望或商谈赎回。')}
  if(!t.followup&&!t.eventAnnounced){t.eventAnnounced=c.s;notes.push('收养户准备登记新的名字，孩子名册里可亲自回信。')}
  if(child.father&&npcAlive(child.father)&&familyKnowsParentage(child,child.father)&&!t.fatherNotified&&!t.fatherReaction){
   const father=child.father,who=correspondents[father][0],power=['pei','rong','shen','yan'].includes(t.to);
   const supportive=(father==='pei'||father==='he')&&power,delta=supportive?1:['qiu','lu','yan'].includes(father)?-2:-1;
   const line=supportive?who+'从登记处听见交接的消息，先问这份引荐能走到哪一层。他愿意借这段关系为家里找一条出路，却也要你以后把条件先说清。':who+'从登记处听说孩子已换了长期抚养的户头，来问为何没先同他商量。介意的是这一回真实交出去的安排权，不是一句孩子住得好便能带过。';
   t.fatherReaction={father,delta,season:c.s,supportive};
   if(typeof romanceEarn==='function')romanceEarn(father,'child-transfer:'+t.contractId,delta,notes);
   notes.push(line);
  }
 }
}
function familyExchangeEnding(child){
 if(child.transfer?.status==='grown')return childName(child)+'已经成年，旧抚养契留作当年的记录，今后与谁同住、做什么活，都由本人重新商量。原有血缘和在'+correspondents[child.transfer.to][0]+'户长大的日子仍在，无须再交钱赎回。';
 if(!familyExchangeActive(child))return '';
 return childName(child)+'仍在'+correspondents[child.transfer.to][0]+'户生活，收养户按契安排起居与培养，'+(child.legalName?'登记名是'+child.legalName+'。':'原来的小名和亲缘仍在旧册里留着。')+'你仍能按契探望，日后若想重新自己安排，要照约赎回。';
}
function familyExchangeChildText(child){
 const who=correspondents[child.transfer.to]?.[0]||'原收养户';
 return childName(child)+'现在正式记在'+who+'户下，起居与培养由这一户安排。年龄照季节增长，原有的血缘、样貌和旧日回忆都保留。你可以按契探望，想重新自己安排须先赎回，眼前的登记抚养人仍是'+who+'。';
}
