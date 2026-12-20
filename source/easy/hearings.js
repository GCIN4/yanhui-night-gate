// Evidence is retained or lost by a specific choice. A fact learned by one person
// need not yet be public knowledge.
function hearing(k){
 const c=state.life,f=c.flags;
 if(k==='print'){
  const evidence=f.deferredLedger?['请罗母再盖一枚印，拿去查账','你从窗下抽来一张白纸。罗母把木印摁了下去。红印左边缺了一角。','新盖的印样']:f.stain?['拿袖口的手印跟木印比','你在纸上盖了一次木印，再拿袖上偷印的那枚来比。两道指纹里，白点正好重在一处。你凑近一看，梨木里嵌着半根断针，针眼沾不上印泥。','带针孔的印样']:
    f.ownPrint?['请账房拿出姐妹俩按印的账簿','账房把簿子铺平。你的印纹沾了一根棉絮，姐姐那枚却连着七回都缺同一个点。“哪有人七回都按得一丝不差？”','那页按过手印的账']:
    ['问分钱的女孩，还有谁拿过木印','小姑娘一眼便认出梨木的形状。“婆婆拿它领钱。还有一块，戴白帽的人拿走了。”罗母一把攥住她的手。','巷尾口供'];
  return episode('第一冬 · 谁领了姐姐的月钱','罗绾青的娘领着个女孩来找你。“你姐的工钱，是我领的。”\n你捉住她的左手。拇指好端端的。“那簿子上，怎么会是我姐的手印？”\n老人掏出一块梨木，蘸了印泥，往纸上一摁。缺的那一角，分毫不差。\n“你姐教的。船工报了死，四十七家都断了粮。你姐就把他们添到自己的领粮帖上。我替她领工钱，仓里查她还在当差，才肯照帖发米。钱呢，分给各家坐船去领米。”',[
   move(evidence[0],f.trail?'孩子能认人。日后还要有人签字作证。':'留一份印样，日后查谁冒充姐姐。',evidence[1]+'你收好'+evidence[2]+'。',{printProof:1,trace:2,watch:1}),
   move('护送罗母和孩子躲开耳目','替她保密，她愿意出面认船。','你带两人从后门溜了出去。老人把一只小手放进你掌心。“船我认得。往后要找我作证，来敲三下门就成。”',{kinVoice:1,luo:2,people:2}),
   move('把木印的印样交给内库领赏','得六钱。内库会派人来查。','管事连灯也没点就把印样收了。你回去时，屋子空了，炭火还红着。',{soldPrint:1,money:6,watch:2})
  ],'luo','ledger');
 }
 if(k==='stamp'){
  const methods={
   ink:['覆纸比对两枚指印','你揭下裹印的薄纸。上面有一层描指纹的墨线，连针眼都描了。你把纸翻过来，新刻的针眼偏了半分。'],
   herb:['请季沉香查指印上的伤疤','“伤口会收。”季沉香摸了摸自己虎口。“这道伤倒好，连破皮那天翘起的一点皮，过了两年还翘着呢。”'],
   tide:['查当晚的水位，看船能否靠岸','落印那晚正逢枯水，棺船停在半里外。按印的人压根儿没上船。'],
   seal:['核对领印和进宫的时辰','漏壶慢了一刻。有人替姐姐领走了印纸。那时离姐姐进门还差一刻。']
  };
  const evidence=f.printProof?(f.trail?'巷尾那孩子提过的第二块木印，竟藏在棺材里。':'你拿出去年冬天收好的印样，同一个地方都缺了一角。'):f.kinVoice?'罗绾青的母亲依约来作证。她掀起帘子认了认。“我那块，缺角在左边。”':f.soldPrint?'内库还给你的印样却被人动过，连缺口都补平了。':'你摸了摸印背。';
  const options=[
   ...officeKeys.filter(k=>c.jobs[k].skill>=3).map(k=>move(methods[k][0],'凭'+offices[k].art+'，请师傅签字作证。',methods[k][1]+'你请'+correspondents[offices[k].mentor][0]+'签字证明这枚木印被人动过。',{sealProof:1,trace:2,[offices[k].mentor]:1})),
   move('自己签字，举报有人冒充姐姐','不必请师傅担保，官府会来查你。','你对着缺口画了两遍，写明有人冒用姐姐的名字。小吏收了你的证词。“明日有人来问，别出门。”',{warrant:1,standing:2,watch:3}),
   move('把木印放回棺底，暗中跟踪','不惊动对方，查他是怎么进出的。','来人把木模包进一张病方，落锁时，钥匙从门外向里转。',{outside:1,watch:-2})
  ];
  if(bondOf('rong').step===3&&bondOf('rong').like>=4)options.unshift(move('请容砚秋清点过门的船工','她肯证明船工还活着，但不交名单。','她挑出四十七张门帖。“姓名我不能给你。今晚，我数着他们一个一个过门，你听脚步。”走到最后一双，她才肯掉泪。',{roll:1,sealProof:1,rong:2}));
  return episode('第二冬 · 棺材里的假手印','拆棺底的师傅捧出第二枚木印，也刻着姐姐的指纹，背面却封着太后私库的红蜡。'+evidence+'\n容砚秋说：“沉船单上也有你姐的手印。要是旁人拿这块木头盖的，船到底沉没沉，就得重查。”',options,'rong','archive-vault');
 }
 if(k==='bowl'){
  const options=[move('出四钱，替陶家补一张粮票','陶家能领粥，也愿意替你认船。','老妇人一勺勺喂孩子喝粥。“你要找的那条船，我认得。哪天要我上堂，就带这只碗来。”',{money:-4,bowl:1,people:2}),
   move('追上收票人，讨回卖掉的半张票','查票去了哪里。追得太紧会惹人注意。','那人拔腿就跑。你在他丢下的袋子里，找到一叠盖着私库印的空票。盛粥的人偷偷多舀了一勺，赶在收锅前把小碗装了个满。',{trace:2,watch:2,noBowl:1})];
  if(bondOf('du').step===3)options.unshift(move('请杜晚汀担保，让陶家先领粥','他肯帮忙，不用你掏钱。陶家愿意认船。','“一家人的饭，我船上还供得起。”他把四十七只碗摆齐，盛得一碗比一碗满。',{bowl:1,people:3,du:1}));
  return episode('一只空碗','粥棚前来了四十七户船工，只有陶家没领到粥。领粥要把两半粮票拼起来，缺的那半张，正是你在宫市卖掉的。孩子把半张票贴在豁口碗上，露出半个陶字。“姐姐，你那半边，带不带耳朵？”',options,'qiu','water-gate');
 }
}
function letterKey(){
 const c=state.life;
 return Object.keys(c.letters||{}).find(id=>c.letters[id].due===c.s&&c.letters[id].choice==null);
}
function letterDecision(id){
 const s=tieStories[id],v=venues[correspondents[id][2]];
 return episode(s.title,s.body,s.choices.map(([title,text,fx,hint])=>move(title,hint||effectHint(fx),text,fx)),id,v[1]);
}
function letterAftermath(id){
 const letter=state.life.letters?.[id];
 if(!letter||letter.choice==null)return '';
 const event=tieStories[id];
 return letter.choice===-1?event.miss:letter.choice===0?event.echo:event.choices[letter.choice][1];
}
function nightHelp(key){
 const calls={
  arrival:['rong','请容砚秋改道，避开监视的人','容砚秋带你绕到竹帘后。你听见里面有人吩咐她：“记得让她亲手写。我要拿她的字跟她姐姐的比。”','rong-confession','引路密约'],
  ledger:['luo','请罗绾青拿出缺页的抄本','罗绾青塞给你三张纸。“你替我跑过一趟。轮到我了。船号在第二行，快收好。”','three-pages','留底的三页'],
  'rain-platform':['ji','替季沉香写保书，保她性命','季沉香收好保书，拿出写着船号的药方。“上堂时若有人问我姓什么，这回我敢答了。”','bitter-salve','实名药方'],
  'water-gate':['yan','敲弟弟的暗号，请严无咎查锁','门外有人应声。严无咎取下灯罩指给你看。“我从里头锁的门。这道新划痕朝外，门外还有人配了钥匙。”','duplicate-key','门外旧钥'],
  'archive-vault':['qiu','请邱照野找船工认匣子','那人一见木匣便跪了。“东西是我捞的。官封，是捞上来才添的。”','seal-rubbing','补盖的倒印']
 };
 const a=calls[key];
 if(!a||!state.life?.night||bondOf(a[0]).step!==3||bondOf(a[0]).like<4||state.flags.spentFavor&&state.flags.spentFavor!==a[0])return null;
 if(state.flags.spentFavor&&!nodeExplored(key,'friend'))return null;
 const [who,title,story,clue,proof]=a;
 return {id:'friend',label:title,title:proof,hint:'今夜只能请一位故人帮忙。',cost:1,run(){
  state.flags.spentFavor=who;
  if(who==='ji')state.flags.bail=true;
  addClue(clue,proof,story,correspondents[who][0],'可核');adjust({heat:-4,evidence:5});return story;
 }};
}

// The carving is available to every long-route player. Only a verified
// impression (or an independent witness) can replace a missing piece.
function compareWood(){
 if(!state.life?.night||state.scene!=='water-gate'||!hasClue('wood'))return null;
 const f=state.life.flags;
 const witness=f.kinVoice||f.bowl||f.riverWitness;
 const proven=f.sealProof||f.printProof&&(!f.trail||f.warrant);
 return {id:'wood',label:'用木印核对沉船单上的手印',title:'她没按过的印',hint:proven&&witness?'既能验印，也能找人认船。':proven?'能验证指印。':witness?'能请旧识认船。':'没有底样，仍可查出改动之处',cost:1,run(){
  let story='严无咎不许你碰原件。他把窗扇卸了，撕下一张糊窗纸，铺在案上。';
  if(proven){
   story+='你往糊窗纸上盖了一回罗母的领钱印。严无咎拿它蒙住沉船单，对着灯一照。缺角重在一处，针眼留下的白点却错开了半分。严无咎把纸揭起又放下。“针眼总不能自己走吧？有人照着领钱的木印另刻了一块，替你姐在沉船单上画了押。”';
   addClue('wood-pair','重刻的梨木印','领钱印的针眼留了个白点。沉船单上的白点偏了半分，是仿刻的印。','北水门 · 验印','确证');
  }else{
   story+='你认得领钱印上的小白点。可手边既没有当年的印样，也没带来签过字的证词。严无咎摇头。“你拿什么证明，这块木头在当时就长这样？”';
   addClue('wood-doubt','木印上的白点','底本不全，尚不能断定两印的先后。','北水门 · 验印','待证');
  }
  if(witness){
   const who=f.receiptWrit?'卖鱼的周婶':f.riverWitness?(f.riverWitness===1&&f.fengWitness?'守闸人':'船户'):f.kinVoice?'罗母':'端着缺口碗的老妇人';
   story+=f.receiptWrit?'周婶提着鱼篓挤到跟前。她报一趟船，严无咎就核一张收据。末了她把篓子往船上一扔，船家顺手接住了。“昨儿还坐他的船。你问他，欠我几条鱼？”':who+'把船号念完，又补了句：“船尾那块板，拿我家门板换的。锁眼还在，拿灯照照。”';
   addClue('shore-voice','认船的证人',who+(f.receiptWrit?'凭渡河收据认出归字号。':'认出了归字号换过的尾板。'),'北水门 · 具结','人证');
  }
  adjust({evidence:proven?9:3,heat:2});return story;
 }};
}
function nightFavorNote(){
 if(!state.life?.night)return '';
 const who=state.flags.spentFavor;
 if(who)return '这一夜，你把唯一的托付交给了'+correspondents[who][0]+'。';
 const ready=mainCast.filter(id=>bondOf(id).step===3&&bondOf(id).like>=4);
 return ready.length?'今夜能托付一人。见到'+ready.map(id=>correspondents[id][0]).join('、')+'时，可在探查中求助。':'';
}
function closePromise(kind){
 const c=state.life,who=c?.flags.partner;
 if(!who)return '';
 const [name,,,object]=correspondents[who];
 if(!npcAlive(who))return '那年约好同住，'+name+'留给你的'+object+'一直搁在窗台。后来搬了三次家，你每次都在临出门时，折回去取。';
 if(kind==='sisters'&&who==='rong')return '三年后你守在狱门外，容砚秋在你摊开的掌心里，扣上另一枚袖扣。“走吧。这回你领我。”';
 if(kind==='leave'&&who==='qiu'&&hasPassage()||kind==='exchange'&&['luo','ji'].includes(who)||kind==='return'&&who==='yan'&&canClearKeeper()||kind==='testify'&&who==='rong'&&hasClue('chain-proof')){
  return '许久以后，你和'+name+'才住进那间商量好的小屋。搬家那天，两个人各买了一把扫帚，却都忘了买锅。';
 }
 return '你托人捎去那件'+object+'。隔了些日子，'+name+'回信，先问住处，再问屋里搁不搁得下两张床。';
}

// Optional questions belong to a particular conversation. Keep the answer as it
// was spoken so later changes to a friendship cannot rewrite the player's diary.
function caseQuestion(){
 const c=state.life,f=c.flags;
 const ask=(id,title,...lines)=>({id,title,lines});
 if(c.open==='job'&&!c.job&&c.flags.intro){
  if(f.trail)return ask('packets','想起巷口那一包三钱',
   '方才，趁大人还没来，你蹲下来问她。“这一包，写了个什么字？”',
   '“周。周婶要去领米，坐船来回两钱，背着米过河，得再给一钱。”',
   '她又包好一份，写了个周。你提醒她写重了。',
   '“有两家姓周呀。”她给第二个周字添了条小鱼。“这一家，婶婶卖鱼的。你姐姐说，写上鱼，她自己就认得了。”');
  return ask('packets','问容砚秋，姐姐的工钱有多少？',
   '容砚秋把账翻到背面。姐姐一月的工钱，底下密密排着一行行小数。三钱，三钱，还是三钱。',
   '“她每月给家里寄多少？”',
   '“她说宫里供饭，工钱全寄回来了。”你说完，自己也觉出不对。上月她寄来的钱，买了半匹布就没剩几个。',
   '容砚秋指着一个周字。边上画了条鱼。“去渡口找卖鱼的周家。问问你姐给的三钱，够不够她过一趟河。”');
 }
 if(c.open==='visit:rong'&&built('record')&&!bondOf('rong').betrayed&&bondOf('rong').step!==4){
  return ask('fareKey','问容砚秋，那晚为什么替姐姐付轿钱？',
   c.plans.record.side?'你在她掌心画了个歪山字。“轿行的账上，也有这么个印。”':'“那半张收据，您一直留在身边，怎么等我贴了告示才拿出来？”',
   '“我娘没的那年，河里捞上来三个女人。爹领我去认，我只认得娘给我做的鞋。她自己的鞋，我一回也没瞧过。”',
   '她弯下腰，把你鞋面上一点泥擦了。“送到义庄，至少有个地方，叫你去认她。”',
   '“姑姑，您怎么就不能早到一步？”',
   '她的手停在鞋尖上。过了好一会儿，她说：“谁告诉你，我是后来才到的？”');
 }
 if(c.open==='hearing:print')return ask('fare','问罗母，怎么知道哪家领到了米？',
  '“发钱倒好办。她们过了河，仓里肯给米么？”',
  '罗母看了看身边的女孩。“我每回问她，她就说，包钱的纸都收回来了。”',
  '“纸交回来了，就算领过米了？”',
  '女孩点点头，又摇头。“周婶上回也还了。她说只给了半碗粥。婆婆，半碗粥算多少米？”',
  '她解开腰间的布口袋。'+(c.interviews?.packets?'两张周字挨在一起。有一张画了条小鱼。':'一叠包钱纸，折痕里还有几粒糠。'));
 if(c.open==='hearing:stamp')return ask('copies','问容砚秋，怎么认出哪一枚是假印？',
  '“罗家那枚也是刻的。两块木头，凭什么说这一块害了我姐姐？”',
  '容砚秋问伙计借了支炭笔，照着你的字描了一遍。你写歪的地方，她也跟着歪。',
  '“罗家每月盖在领钱簿上。可你姐姐在沉船单上签过字么？要是那上头连木头磕出来的缺口也对得上，就有人拿木印替她认了账。”',
  '“哪儿能见到那张单子？”',
  '“北水门。严无咎收着原件。等你进了内廷，拿罗家领钱的木印去找他。缺角要看，指纹里的小白点也要看。”');
 if(c.open==='venture:record'&&c.plans?.record?.stage==='ready'&&(!c.plans.record.ally||workingAlly(c.plans.record)))return ask('shoes','问轿夫，姐姐出宫时穿的什么鞋？',
  '“一双蓝布鞋，左边那只小了，后跟踩在外头。”',
  '你把手缩进袖子里。那年你头一回纳鞋底，拿错了鞋样，一只照着她的脚，一只照着自己的。她写信回来说，两只都合脚。',
  '“鞋上可有水？”',
  '“连灰都在。姑娘，我还替她提过一回鞋。怎么也提不上。”');
 if(c.open!=='season')return;
 switch(c.s){
  case 0:return ask('left','问容砚秋，为什么留我当差？',
   '“账房都要撵我走了，您还敢用我？”',
   '“你姐托过我。说她妹子能写会算，回乡只能替人算嫁妆钱，怪可惜的。”',
   '你要她拿姐姐的信来瞧。她抽了张白纸推到你面前。“先写个归字。”',
   '你刚收笔，她就把纸折了起来。“你俩这最后一钩，怎么都往回拐？”');
  case 1:return ask('letter','拆开姐姐没寄出去的信',
   '“周家嫂子，钱还是照旧分。往后哪家来领，都叫她亲自来。衙门来问，千万别拿你男人的家书给他们看。”',
   '季沉香把信翻过来。纸背还写着半句，“若有人肯说他是怎么上的岸……”',
   c.interviews?.packets?'周字旁画着一条鱼。你认得，是那户卖鱼的人家。':'信封上只画了一条小鱼，连个门牌也没写。');
  case 2:return ask('passage','问邱照野，堤上怎么没人来接？',
   '“你瞧那块木牌。”',
   '水没过了下半截。你只看清四个字，凭籍上船。',
   '“船过了两趟，每回都有人喊名字。你听听岸上喊的是什么？”',
   '一个女人喊得嗓子都破了。“再往前翻一页！前一页还有我男人的名字！”',
   '邱照野把拴船的绳子递给你。“等她们补好户籍，水早漫过人头了。”');
  case 3:return ask('rice','问罗绾青，米怎么会缝进袖口？',
   '“我娘在仓里缝袋子。哪袋米分给哪家，就把人家的姓写在袋角上。”',
   '她挑开一段线缝，翻出半个墨字。“冬衣要夹两层布，他们把米袋拆了当里子。娘认得自己的针脚。”',
   '“米呢？”',
   '“这就得问收袋子的人了。账上记我娘领了三船。她要真有三船米，我还用穿这身？”');
  case 4:if(!c.interviews?.fare||f.soldPrint)return ask('school','问罗绾青，女学往年收过谁？',
   '她找来旧课簿。前几页全是大户人家的姑娘，往后翻，忽然冒出五个同名同姓的，统叫周小鱼。',
   '“是我姐的字。她怎么也抄错了？”',
   '“没错。女学得凭户帖才能进。前一个学会了，就把座位让给下一个。先生装糊涂，每回还故意问，周小鱼，你又长高了？”');
   return ask('lesson','问分钱的女孩，想学写什么？',
   '“我想学两个字，收讫。”她从书包里掏出一叠包钱纸。“先生，我会写名字了。可人家说，写个名字就算钱和米全领了。”',
   '你分给她两张纸。一张写收了三钱，一张写领米半斗。你搁下三枚钱。“你只拿到了哪样？”',
   '她把写米的那张推回去。想了想，又从你手里把笔抽走了。“那我给她们讲，我会讲。”');
  case 5:return ask('chair','问严无咎，砸椅子跟许先生有什么干系？',
   '“殿下个子小，坐大椅子双脚挨不着地。许先生嫌他坐得久了腿疼，昨日就把人抱走了。”',
   '“就为这个？”',
   '“朝上少个坐椅子的孩子，大人们就不能说，殿下点头了。”严无咎把证词转过来。“现在他们缺个亲眼瞧见先生抡斧子的人。”');
  case 6:return ask('fever','问季沉香，城南还有谁能看病？',
   '“有个接生婆婆。我教过她煎药，她教过我接生。平日城南那条街，有个头疼脑热都找她。”',
   '她把药箱里的秤掏出来，又塞了两捆药进去。“今早她托人来，说秤也捎来吧。我一听就知道她也病了。”',
   '“她捎句话你就知道了？”',
   '“她每回都是自己来借的。”');
  case 7:return ask('coffin','问容砚秋，姐姐为何要借棺材？',
   '“那一晚，水门只放送葬的船走。你姐来问我，过门要不要揭盖验尸。”',
   '“您怎么答的？”',
   '“我说要。她在这儿坐了半宿。后来问我，揭盖的时候，能不能由我来揭。”',
   '伙计来催。容砚秋隔着袖子，轻轻摸了一下棺盖。');
  case 8:return ask('brother','问邱照野，哥哥怎么不回家？',
   '“去年除夕，他回来过。娘听见院里有人咳，起身下了碗面，荷包蛋打了俩。”',
   '“人呢？”',
   '“隔墙问了句，娘，你信我没偷米么？娘说，进来说。”',
   '他低头理着灯芯。“面冻成一坨。天亮，门口多了袋米。你说我今晚要怎么回他才肯过来？”');
  case 9:return ask('names','问罗绾青，为什么非得我签名？',
   '“你是她亲妹妹。你敢在状子上写姐姐没偷米，御史就能传你进来问话。”',
   '“那他们呢？”',
   '“我娘去了三回。头一回差役问她男人死没死。她说死了，人家让她回去守丧。她说没死，人家说她冒领抚恤，差点给她上了枷。”');
  case 10:return ask('warrant','问严无咎，拿这张公文真能抓人？',
   '“抓得。”',
   '“那等御史来了，谁来认这张公文？”',
   '严无咎朝门外努努嘴。“你看那三个抬轿的。来时空轿，回去只要轿里有人，他们就算交了差。谁叫的轿，得等人回得来才能问。”',
   built('record')?'他把公文翻到背面。“当初抬你姐走的，也是这家轿行。”':'他试了试锁，把钥匙转了半圈，剩下半圈留给你。');
  case 11:return ask('reason','追问容砚秋，第一天就选中了我？',
   c.interviews?.left?'容砚秋从钥匙袋里取出一张纸。你入宫那年写的“归”字，最后一钩正压在姐姐的笔画上。':'容砚秋从钥匙袋里取出两张纸。一张是姐姐的旧账，一张是你入宫那日填的名帖。两个归字，最后一钩都往回拐。',
   '“上头叫我挑个字像她的。等三年换总册，万一御史不认手印，就要有人替她写一句，船沉了，米也沉了。”',
   built('record')?'“您肯出钱替她收尸，却把我也送进来？”':'“您叫我来查账，好叫我替她认罪？”',
   '“那天要是说实话，你还肯留下么？”',
   c.interviews?.fareKey?'“你问我怎么没早到一步。那晚我就在帘子后头。我给她磨的墨，她没肯签。”她把纸交给你。“挑你进来，我也收了钱。这回要不要签，你自己拿主意。”':'她把两张纸交给你。“我领了挑人的赏钱。你要告我，这两张纸够了。”');
 }
}
function rememberQuestion(id){
 if(!inLife()||state.life.result)return false;
 const c=state.life,q=caseQuestion();
 if(!q||q.id!==id||c.interviews?.[id])return false;
 const s=c.open.startsWith('hearing:')?c.s-1:c.s;
 (c.interviews??={})[id]={...q,stamp:dateName(s)};
 return true;
}
