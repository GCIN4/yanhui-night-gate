// One outing costs one action. A question, a detour or a reload never settles it.
// Leave the old project and its final flags intact for night court and old saves.
;(()=>{
 const record='venture:record',grain='investigation:grain',reply='investigation:reply';
 const baseReady=lifeReady,baseDecision=lifeDecision,baseResolve=resolveLife,baseNext=nextStep,baseNotes=caseNotes;
 const name=id=>correspondents[id][0];
 const stage=key=>key===grain?'grain':key===reply?'reply':({start:'yard',ready:'tea'})[state.life.plans?.record?.stage]||'bill';
 const partner=part=>workingAlly({ally:part==='tea'?state.life.plans?.record?.ally:state.life.companion})||null;
 const active=key=>state.life?.easy&&[record,grain,reply].includes(key);
 const advance=(title,to,fields={},hint='')=>move(title,hint,'',{}, {investigate:{...fields,node:to}});
 const finish=(title,text,fx,entry,props={},hint='')=>move(title,[props.free?'回信不耗行动':'本趟共用 1 次行动',hint].filter(Boolean).join(' · '),text,fx,{caseEntry:entry,...props});
 const add=(...effects)=>effects.reduce((tot,fx)=>{for(const k in fx)tot[k]=(tot[k]||0)+fx[k];return tot},{});
 const at=(title,body,options,who,place='ledger')=>episode(title,body,options,who||null,place);
 const picked=(part,who)=>{
  const c=state.life,x=c.inquiry;
  // The person can be changed outside the outing, and can die or withdraw.
  // Keep physical leads but never put a former partner's words in a new mouth.
  if(x?.part===part&&x.who===who)return x;
  return {part,who,node:'enter'};
 };

 // Each companion has a particular way of questioning the carrier and a
 // different response if asked to stay close. Their feelings are never assumed.
 const partners={
  shen:['沈既白把笔横过来，递给轿夫。“我写错了，你就拿笔杆敲桌子。听不懂也敲。别由着我写。”','既白把两页供词翻过去，掌心覆在你手上。砚台边落了一滴水。他把砚台也推远了。'],
  lu:['陆含章往肩上垫了块布。“你抬前头，我抬后头。过门槛时谁喊的停？劳驾，照原话再喊一次。”','含章给你腾了半条凳。你想说别让人瞧见，他先红了眼睛，嘴上还在笑。“往我这边靠。挡得住。”'],
  he:['贺行舟点了两碗馄饨。小贩说多给了钱，他问轿夫：“我多给一文，他都追出来还。那天多给的脚钱，你退给谁了？”','行舟把你捏得发白的指尖一根根掰开，给你攥住他的袖子。“弄皱了算我的。回去我自己熨。”'],
  qiu:['邱照野解下腰牌，压在茶碗底下。“我就问你一句。你在岸上见过我，还是在门里见过我？”','照野低下头听你说话。你说了半句就停了。他也没催，换了只手牵你，把靠河的那边留给自己。'],
  yan:['严无咎捡了三根筷子，摆成三道门。“抬轿出哪扇门，我去找哪班人。你不用替他们担着。”','无咎把椅子挪到你身旁，衣袖垂下来，盖住两人交握的手。“这回我也怕。怕你不肯叫我陪着。”'],
  rong:['容砚秋在轿夫对面坐下。他才叫了声“姑姑”，她就打断了。“当着她的面，把我说过的每句话说全了。”','砚秋任你挽住她，手指却是冷的。“一会儿你若恼我，尽管松手。我坐在这儿，等你问。”'],
  ji:['季沉香将茶盏往轿夫面前一推。“是有人告诉你她已经死了，还是你自己探过她的鼻息？”','沉香的指腹搭在你腕上，片刻，又往下滑进你的掌心。“这回没数脉。就是想牵牵你。”'],
  luo:['罗绾青捏住自己的衣襟。“先别急着说穿的什么颜色。你扶她上轿，手碰着的是干布，还是湿布？”','绾青拿帕子擦掉你下巴上的水痕，又轻轻碰了碰自己的下巴。“我还当是我哭了。”'],
  mei:['孟小满给他倒了碗热水。“我妹子若坐轿，总爱掀帘子透气。那晚这姑娘呢？有人替她掀过没有？”','小满把手塞进你袖里。“借个地方躲躲。我这一双手抖成这样，怕他看了不敢说。”'],
  bo:['柏应时把历书倒转过来。“我算不准时辰。你就告诉我，到义庄那会儿，门口卖饼的可还在？”','应时低声问你今日是哪一天。你才说出个日子，他就摇头。“不是考你。我想听你说句话。”'],
  du:['杜晚汀蘸茶画出岸线。“从轿子落地的地方，能不能瞧见这棵歪脖子柳？你给我指个方向。”','晚汀在桌子底下碰碰你的膝盖。“腿软了就坐。我也坐，咱俩一道丢这个人。”'],
  pei:['裴令仪把随从遣到街对面。“你不用照着他们教的说。今儿茶钱我付，你只跟她说话。”','令仪摘下硌着你的玉扳指，重新握住你的手。你让他别叫人看见，他把竹帘往下放了半尺。'],
  xu:['许望舒一边听一边写，写到“溺亡”时把纸转向轿夫。“这两个字，哪一个是你亲眼瞧见的？”','望舒把笔递给你。你摇头。他怔了一下才懂，空着手来握你。“这回不用我记，我听着。”'],
  shao:['邵明珠把茶钱分作两堆。“抬去水门一个价，抬去义庄另一个价。这趟你收了几份？”','明珠头回忘了讨找零的钱。小二追来时，她两只手都握着你的，叫他把钱搁在桌上。'],
  wen:['闻照侧过右耳。“你再说一回，慢点。谁叫你放下轿杠？谁叫你再抬起来？”','闻照把耳朵凑过来。你没说话，额头往他肩上一抵。他便把茶碗放下，腾出手来揽住你。']
 };

 function bill(x,who){
  if(x.node==='enter')return at('义庄缺了一笔钱',ventures.record.hook+'\n“轿夫从哪儿接的人？”掌柜把账簿一合。“姑娘，我只管收。你要问，去问开城门的，或是给她换衣裳的。”',[
   advance('去更楼，查那夜抬轿进出的时辰','follow',{route:'tower'}),
   advance('去织造院，问给姐姐换衣裳的裁缝','follow',{route:'paper'}),
   advance(who?'换个人同行，或自己查':'先约个人陪我去','invite',{},'不耗行动')
  ],who);
  const tower=x.route==='tower',clue=tower?'更簿':'鞋样';
  if(x.node==='follow'){
   if(tower)return at('更簿上少了半行','你找出报丧那一日。二更三刻，一顶轿子出内廷。去处那一格，纸叫人刮得薄如蝉翼。\n老更夫把灯压低。“别叫我认字，我连自个儿的名字都只会画个圈。”\n他右手边有一碟墨，指甲里全是黑的。',[
    advance('把纸斜过来，借灯光看笔痕','interruption',{method:'copy'}),
    advance('“不用认字。您平常在哪儿画圈？”','interruption',{method:'ask'})
   ],who,'water-gate');
   return at('那双蓝鞋','裁缝说姐姐是湿淋淋送来的。可她拿给你看的旧鞋样，边上用炭记着一行小字。\n“左鞋短三分，替客放宽。”\n你认得这毛病。那年你学纳鞋底，两只鞋一只比着姐姐的脚，一只比着自己的。',[
    advance('看看夹在鞋样里的旧鞋底','interruption',{method:'copy'}),
    advance('“师傅，湿透的布鞋会短多少？”','interruption',{method:'ask'})
   ],who,'ledger');
  }
  const found=tower?(x.method==='copy'?'灯影一斜，下一页浮出被刮掉的两个字。义庄。':'老更夫一笑，翻到末页给你看。每一趟轿回来，他都画个圈。唯独这趟，圈里多了一点。“改了道。去的义庄。”'):
   (x.method==='copy'?'夹纸里掉出半片旧鞋底。针脚间一层细白的灶灰还在，一沾水就该化了。':'“湿了缩水，两只都该短。”裁缝说完，拍了自己嘴巴一下。“谁说她湿了？来人教我这么说的。”');
  const witness=tower?'更夫':'裁缝';
  const turn=[
   ['院门一响，一个穿官靴的小吏径直来讨'+clue+'。“那天的旧东西，都得送去烧。”','趁他去取火盆，悄悄描一份','当面问小吏凭谁的手令烧东西','小吏拿不出手令，门外的人倒都听见了。'],
   ['檐沟堵了。半盆雨水顺墙泼下来，直奔案上那摞旧纸。'+witness+'先去抢自己的工钱簿。','用外衣兜住'+clue+'，回去誊清','先帮忙搬账，等人缓过劲再问','你俩一人抱一摞，抢出一屋人的工钱。'],
   ['小徒弟攥着门闩不让你走。“上回有人查旧账，师父赔了半年的工钱。姑娘肯写个取纸的凭据么？”','不带原件，坐在门槛上抄下来','写下自己的姓名，让师徒两个作证','你在取条上写的是真名。小徒弟拿去给师父看，门闩终于起来了。']
  ][x.roll];
  const detail=tower?'更簿上，那顶轿子本该去水门，半道改去了义庄。':'裁缝认出了鞋样。姐姐到义庄时，鞋上还沾着干灰。';
  const tag=tower?'两枚铜钉':'青布补丁';
  return at('留下什么作证？',found+'\n'+turn[0],[
   finish(turn[1],detail+'你把'+clue+'描在薄纸上。角上还画了半截轿杠，左头有'+tag+'。\n“去西街的轿行找。”'+witness+'关门前嘱咐了一句，“认轿就成，别说是我告诉你的。”',tower?{standing:1}:{people:1},{lead:'copy',tag},{planStage:'start',venue:x.route},'保留副本'),
   finish(turn[2],turn[3]+'\n'+witness+'不再躲你的眼睛。“我陪你去轿行认。轿杠左头有'+tag+'，我不会记错。”\n'+detail,add(tower?{standing:1}:{people:1},{people:1,watch:x.roll===1?0:1}),{lead:'witness',tag},{planStage:'start',venue:x.route},x.roll===1?'多一位证人':'多一位证人 · 会被人留意')
  ],who,tower?'water-gate':'ledger');
 }

 const yardLead={
  shen:'沈既白把门房的两份口供叠在一起。“连咳嗽都咳在同一个地方，背得好。咱们找个没背过的来问。”',
  lu:'含章走得快，回来时额上还冒着汗。“修轿杠的老左说，西边那家前些日子来换过一根。先别提他的名。”',
  he:'贺行舟把你拉到下风口。“闻着没有？院里有人贴着我家的膏药。专治挑担抬轿磨破的肩膀。”',
  qiu:'“我在码头叫过他一回，把人吓跑了。”照野把腰牌藏进衣襟。“这回听你的。”',
  yan:'无咎从两本门簿里抖出半页废纸。“有人换过班，划了名，忘记划工钱了。”',
  rong:'砚秋把内库的支钱簿翻到末页。“往西街送过两份脚钱。你别急着问我，先听听收钱的人怎么说。”',
  ji:'沉香在廊柱上比了个高度。“那晚来裹伤的轿夫，比我高半个头。左肩肿着，抬手都疼。”',
  luo:'绾青掀起半截轿帘给你看。“里头补的这块，和寿衣铺一个料子。我能认得轿，认人可得靠你。”',
  mei:'“轿夫我没见着，补轿帘的姑娘认得他。”小满往墙边挪了挪。“听，她在跟谁说话？”',
  bo:'应时把义庄的来客簿合上。“有位客人欠了灯油钱，住西街，姓梁。试试叫他一声？”',
  du:'晚汀把岸上的路给你画在手心里。“前门出去是街，后门出去有条船。那是我的船，走不了的。”',
  pei:'令仪把名帖折进袖子里。“拿出来，掌柜自然听我的。可他底下的人就不敢开口了。你挑。”',
  xu:'望舒把墨迹未干的回信递给你。“我那学生说，他师父就在院里。若是问罪，他可不肯领路。”',
  shao:'“我看了两笔进账。”明珠比出两根指头。“一个人的活，拿了两份钱。你说他敢不敢出来认？”',
  wen:'闻照把更夫教他的调子哼给你听。院里立刻有人跟着接了下半句。他笑起来。“就是这嗓子。”'
 };
 function yard(x,who){
  const c=state.life,b=c.caseTrail?.bill,sign=b?.tag||'一块旧补丁';
  if(x.node==='enter'){
   const options=[];
   if(who)options.push(advance('问问'+name(who)+'查到了什么，商量分工','team',{mode:'team'}));
   options.push(advance(who?'换搭档或自己去':'约个人来帮我找轿夫','invite',{},'不耗行动'));
   options.push(advance('挨家问跑腿的，自己找人','find',{mode:'walk'},'不花钱 · 会被人留意'));
   if(c.jobs.seal.skill>=3)options.push(advance('用巡夜的本事，对照更簿找人','find',{mode:'skill'}));
   const hired=advance('雇熟门熟路的伙计带我找人','find',{mode:'hire'},'办成才付 5 钱');
   if(c.money<5)hired.locked='还差 '+(5-c.money)+' 钱';
   options.push(hired,move('不查了，把借来的东西还回去','放下这条线索，下次从义庄重新查','你把借来的旧纸一一送回去。西街的轿行还开着。',{}, {planStage:'drop',free:true}));
   return at('西街有两家轿行',(b?.lead==='witness'?'上回作证的'+(b.route==='tower'?'更夫':'裁缝')+'陪你站在巷口，指指西边那家。“我替你认轿，你去找人。”':'你把'+(b?'画着'+sign+'的纸':'义庄的地址')+'摊在掌柜面前。')+'\n“那天不巧，抬轿的都告假了。”掌柜朝身后瞪了一眼。院里一阵吆喝突然断了。',options,who);
  }
  if(x.node==='team')return at('谁去敲轿行的门？',yardLead[who]+'\n隔墙有人问：“谁找那趟往义庄去的轿？”掌柜伸手就要关门。',[
   advance('我来跟掌柜周旋，请'+name(who)+'进院认人','find',{division:'shield'}),
   advance('让'+name(who)+'拖住掌柜，我从后门进去','find',{division:'sneak'})
  ],who);
  const team=x.mode==='team',hired=x.mode==='hire';
  const start=team?(x.division==='sneak'?name(who)+'叫掌柜把各色轿价从头报一遍。你从后门进去，一眼认出了轿杠上的'+sign+'。': '你指着一乘花轿，硬要掌柜带你从头试到尾。等他发现你连迎亲的日子都说不出，'+name(who)+'已经绕进了院子。'):
   hired?'伙计打着招呼，一路领你穿过轿行。':x.mode==='skill'?'你算出二更三刻轮到哪班人，照着名册敲开了后门。':'你一条街问到头。最后一个跑腿的替你敲开轿行后门，引来半条街看热闹。';
  const incident=[
   ['一个灰衣汉子扛起扁担就要走，院里的人齐声喊他：“老梁，门在这头！”他往墙根走了好几步才回头。','先往巷口走，让老梁自己跟过来','抢在众人面前问他，轿子去了哪儿','你走过两个街口，才听见一串急脚步。“姑娘，咱们离远些再说。”','“义庄！”老梁气得涨红了脸。“你连这都知道，何苦来问我？”'],
   ['抬轿的老梁坐在院里，膝上一个幼女正编草绳。他低声问：“要是在这儿说，明儿还有谁肯雇我？”','等孩子回家，再约老梁单独谈','请掌柜当众担保，不扣老梁的工钱','你坐在台阶上，看那根草绳编了足足三尺。老梁把孩子托给邻居，回来问你想听什么。','掌柜当众点头。老梁把女儿抱下地，看着你的笔尖，许久没挪开眼。'],
   ['两个人一齐认下了这趟轿。灰衣的说左肩疼，穿褐的说右肩疼。你问轿杠修过哪一头，两人又一齐闭了嘴。','分开问，叫两人各自画出轿杠','把两人都留下，当众验轿','两张画摊开，只有老梁画对了左头的'+sign+'。他朝你拱拱手。“谢你没当众拆穿我兄弟。”','你让人把轿子抬过来。穿褐的先走了，灰衣的老梁留在原地，脸色比天还阴。']
  ][x.roll];
  const opts=[0,1].map(i=>{
   const fx=team?{[who]:1,trace:1}:hired?{money:-5}:x.mode==='skill'?{trace:1}:{watch:2};
   const home=team?(x.division==='shield'?name(who)+'回来找你。“花轿试完了？掌柜刚刚追着我问，新郎官是哪一位。”':name(who)+'往你手里塞了半尺纸。掌柜开出的轿价，从单人小轿写到八抬大轿。两人对看了一眼，谁都没忍住笑。'):'';
   return finish(incident[1+i],incident[3+i]+'\n老梁指了指巷口的茶摊。“说正事，得等那边人散了。”'+(home?'\n'+home:''),add(fx,i?{watch:1,trace:1}:{}),{trust:!i},{planStage:'ready',ally:team?who:null},[hired?'付 5 钱':'',fx.watch||i?'会被人留意':''].filter(Boolean).join(' · '));
  });
  opts.push(advance('另想办法找人','enter',{mode:null,division:null},'不耗行动'));
  return at('轿行后院',start+'\n'+incident[0],opts,team?who:null);
 }

 // The same tea table stays in view. The receipt and the shoe can be examined
 // in either order. A partner's question is optional, never a replacement for mine.
 function tea(x,who){
  const c=state.life,b=c.caseTrail?.bill,y=c.caseTrail?.yard,seen=x.seen||[];
  const protect=y?.trust;
  const clue=b?.route==='paper'?'姐姐鞋底上的灰':'改道去义庄的那趟轿';
  const roles=who&&partners[who],close=who&&isLover(who);
  const spoke=seen.includes('talk'),paper=seen.includes('paper'),pair=seen.includes('partner');
  if(x.node==='enter'){
   const openings=[
    '老梁坐在背阴处，面前两只碗，谁也没动。小二要来收，他赶忙按住一只。“还给人留着呢。”他看了你一眼，把那只碗推过来。',
    '有个门房一路跟你到茶摊。老梁拣了个靠水壶的位置。“坐这儿。水一开，咱这桌说什么，隔壁一句都听不见。”',
    '一个挑花的妇人从桌边走过，老梁下意识抬起左肩给扁担让道。“干这一行久了，路上碰见根杠子，肩膀就疼。”'
   ];
   return at('茶摊 · 老梁不肯落笔',openings[y?.roll??0]+'\n'+(protect?'“多谢你在轿行没当众问。你就想知道她上轿时还活着没有，对吧？”':'“在这儿我肯开口。出了这道门，谁要我认，我也不认。”')+'他在两只茶碗中间放下半张脚钱票。',[
    advance('“我只想知道姐姐怎么死的。你的名字我不写。”','inspect',{promise:'safe'}),
    advance('“我想替姐姐翻案。能否用你的名字，咱们谈谈。”','inspect',{promise:'sign'}),
    advance(who?'换个人来，或单独问他':'叫一个搭档来帮我问','invite',{},'不耗行动')
   ],who);
  }
  if(x.node==='inspect'){
   const examine=(title,which)=>advance(title,'inspect',{seen:[...seen,which]});
   const lines={
    paper:'你拿起脚钱票对着光看。去处一栏写着“义庄”，背面却透出来“水门”二字。\n“我没改。”老梁连连摇头。“有人把两趟的钱一块给了，叫我们改道，原来的地方不去了。”',
    talk:'你从'+clue+'问起。\n“门里头审完了，才叫我们来抬。那会儿她就没气了。我摸了两回，怕弄错。有人还指着水门，让我往河里倒。”\n他把茶碗搁下。“我也有个妹妹。你别问我收钱的时候想没想起她。”',
    partner:roles&&roles[0]+'\n老梁盯着桌上的缺口。“最先叫停的是个女官。掌心一把钥匙，硌在轿杠上，响了一声。”'
   };
   const options=[];
   if(!paper)options.push(examine('翻过半张脚钱票，看看原来要去哪儿','paper'));
   if(!spoke)options.push(examine('问老梁，姐姐上轿时还活着吗','talk'));
   if(who&&!pair)options.push(examine('让'+name(who)+'接着问，我留意老梁的反应','partner'));
   if(spoke&&paper)options.push(advance('把口供和脚钱票对一对','proof'));
   const body=seen.length?lines[seen.at(-1)]:(x.promise==='safe'?'老梁把你手里的笔转了半圈，笔尖朝着他自己。“好。你问。”':protect?'“你先问。我听完，再定签不签。”':'“姑娘先别提名字，我这饭碗还想要。”');
   return at('茶摊 · 已核对 '+(Number(spoke)+Number(paper))+'/2',body,options,who);
  }
  if(x.node==='proof'){
   const choices=[
    advance('我署名贴出半张票，请给钱的人来认','home',{finding:'post'},'不写老梁的名字 · 怀疑度 +2'),
    advance('去轿行查底簿，私下比对封蜡','home',{finding:'wax'},'不写老梁的名字 · 退回 3 钱')
   ];
   if(protect&&x.promise==='sign')choices.push(advance('请老梁亲自写下改道的经过，和我一起署名','home',{finding:'signed'},'老梁愿作证 · 怀疑度 +1'));
   if(pair&&b?.lead==='witness'&&who!=='rong')choices.push(advance('请'+name(who)+'带证人认轿，隐去老梁的名字','home',{finding:'verify'},'有人证，也留封蜡 · 不公开姓名'));
   return at('两趟轿钱','官府说姐姐落水而死。老梁亲眼见她在问供后便已没了气。有人出钱，才把她从去河边的路上改送到义庄。\n'+(pair?'那位带钥匙的女官是谁？':'另半张票还在出钱的人手里。')+(x.promise==='safe'?'你答应过隐去姓名，便把老梁的名字涂去了。':protect?'老梁接过笔。“轿行里，你替我留过脸。今儿我自己写。”':'老梁收回手。“轿行那一回，人家都认得我了。再叫我签名，这活就别想干了。”'),choices,who);
  }
  const wax=x.finding==='wax',signed=x.finding==='signed',verify=x.finding==='verify',v=ventures.record;
  const recognition=verify?name(who)+'陪'+(b.route==='tower'?'更夫':'裁缝')+'去认轿。那人连轿帘也没掀，先摸了摸左头的'+b.tag+'。“这儿磕了一下，有印。”\n两短一长。你借块软蜡拓下来，正对上容砚秋腰间那把钥匙。底簿上的改道签条，也是她的字。':'';
  const answer=verify?recognition:signed?'老梁把两趟轿钱逐笔写清。轿行见了他的名字，才肯取出存底的签条。你在落款处看见了容砚秋的名字。':wax?v.private[1]:v.public[1];
  const fx=verify?{sealProof:1,trace:4,people:1}:signed?{fareSlip:1,trace:5,watch:1,rong:1}:wax?v.private[3]:v.public[3];
  const done=(title,after,walk)=>finish(title,(verify?'证人认出了轿杠，印痕和底簿都指向容砚秋。':wax?'封蜡和容砚秋的钥匙对上了。':signed?'你和老梁都在证词上签了名，容砚秋付的两笔脚钱也有了凭据。':'容砚秋拿来另一半轿钱票，承认是她让人把姐姐送去义庄。')+'\n'+after+'\n脚钱票的背面还有一个小小的鱼印。老梁说，纸是从南埠卖鱼的周婶那里借的。她也曾托姐姐查过一笔领米的账。',fx,{walk},{planStage:'open',side:wax||verify?1:0},verify?'留住人证与封蜡':wax?'退回 3 钱':'怀疑度 +'+fx.watch);
  const options=[
   done('去义庄，给姐姐换一双合脚的鞋','你把新鞋搁在供桌上，右边一只摆得歪了。你伸手去扶，手还没碰到鞋，眼泪先落在布面上。\n“这一双，我照着你的脚做了两只。”','shoes'),
   done('先去更楼，把报丧帖上写错的两个字指出来','“溺亡。”你指给值更的人看。“这两个字，我不认。劳烦记下，今天有人来问过。”\n老头找了张干净的纸，记下你的来意。笔搁下去时，你才发觉自己的肩膀酸得厉害。','ask')
  ];
  if(who)options.unshift(done(close?'牵住'+name(who)+'的手，陪我坐一会儿':'请'+name(who)+'陪我坐一会儿，再说一次刚才的事',close?roles[1]:name(who)+'替你把脚钱票压在杯底。你才说到“我姐姐”，声音就断了。那杯茶放到冰凉，也没人来催你起身。','stay'));
  return at('回去的路上',answer+'\n走过两条街，你又绕回茶摊。刚才只顾着问，倒忘了喝一口水。',options,who);
 }

 function rice(x,who){
  const c=state.life,t=c.caseTrail?.tea;
  const echo=t?.walk==='shoes'?'周婶先看你手里的鱼印，又瞧见指尖上扎的针眼。“你姐姐来这儿取过一回晒干的鱼皮，说妹妹学做鞋，给她剪个顶针。”':t?.walk==='ask'?'周婶刚听更夫说过你的事。“敢去更楼讨说法，那我也敢叫你看这两张票。”':t?.walk==='stay'&&who&&t.who===who?name(who)+'把一碗温茶递到你手里。“这回趁热喝。我替你看票。”':'';
  if(x.node==='enter')return at('南埠 · 两张领米票',(t?'你拿着背面有小鱼印的轿钱票去南埠找周婶。'+echo:'你查清了姐姐的死因。南埠有位卖鱼的周婶，听说你还在查姐姐生前经手的粮账，带着两张米票找上门来。')+'\n“我姓周，巷尾卖伞的也姓周。”她指给你看。“我家有条鱼。你姐姐怕我不认字，才给我画的。明明两家，怎么仓里说我们只配领一份米？”',[
    advance('把两张领米票叠起来，先找出不同','uncover',{route:'tickets'}),
    advance('去米仓看一遍，领米时究竟交什么','uncover',{route:'queue'}),
    ...(who?[advance('我留在鱼摊，请'+name(who)+'去问卖伞的周家','uncover',{route:'visit'})]:[])
   ,...(craftWitness(who)?[advance('请'+name(who)+courtVoices[who].proof,'uncover',{route:'craft'},'凭共管的交情 · 可请两户出具证词')]:[])],who,'ferry');
  const find={
   craft:who&&('你们用上在「'+courtVoices[who].item+'」里攒下的人情。'+name(who)+'照约帮你'+courtVoices[who].proof+'。两处都领的是十七号，明明有两户，仓里的账却只算一家。'),
   tickets:'两张领米票的右上角都有个“十七”。两张票的骑缝章本该一红一黑，如今竟是一模一样的红色。你翻过来，透过纸看见底下抹去的“十八”。',
   queue:'轮到周婶，管仓的没看那条鱼。他把两张票往“十七”号钉子上一挂，说这两家只配领一袋。旁边的十八号钩子却空着。',
   visit:who&&name(who)+'回来时多带了一把破伞。伞柄上烙着“十八”，伞下悬着的米票却写着“十七”。卖伞的那家怕自己记错，每换一张票，都往伞柄上烫个数。'
  }[x.route];
  if(x.node==='uncover'){
   const trouble=[
    ['管仓的正要落锁。周婶把一篓鱼横在门槛上。“今儿谁也别急着收摊。”','帮她把鱼挪开，去找管仓的私下说','让排队的人先别走，当场核账'],
    ['一个小吏悄悄扯你袖子。“姑娘，十八号的米还在。天黑来，咱们两家分。”','假意答应，叫他带路看米放在哪儿','拦下出仓的车，当着大伙儿验袋上的号'],
    ['雨点打在票上，十七的“七”字开始化了。两家人各抓一头，票眼看就要裂开。','借把伞护住票，拿干纸拓出底下的旧字','先请两家各按个手印，找街坊来认人']
   ][x.roll];
   return at('谁拿走了十八号？',find+(x.route==='queue'?'':'你陪着两家人，拿了米票到仓门口。')+'\n'+trouble[0],[advance(trouble[1],'reckon',{quiet:true}),advance(trouble[2],'reckon',{quiet:false})],who,'ferry');
  }
  const result=x.quiet?['管仓的把你让到后头。墙角整整齐齐码着十来袋米，十八号那袋还在。','小吏带你摸到仓后车棚。袋口扎着十八号木牌，下头几袋也刻着不同的号。','湿纸在伞下慢慢显字。底下果然写着十八。你凭旧号找到那袋米，封口还没拆。']:
   ['队里还有四对同姓的街坊也拿到了重号的票。大家把管仓的团团围住。','车上的米袋里，倒有一袋扎着十八号木牌。车夫说这车每天都往内库去。','卖伞的汉子和卖鱼的周婶并排站着，大伙儿都认得。管仓的再也说不出是同一个人来了两遍。'];
  const extra=x.route==='craft'&&craftWitness(who)?[finish('让两户另写证词，退回原票换米','两家的原票当场兑了米。你把两份证词分开收好。'+name(who)+'在中间写明，亲见两户领的都是十七号。',{people:2,trace:2,watch:1},{choice:'feed',declarations:true},{venue:'wharf'},'留下证词 · 怀疑度 +1')]:[];
  return at('一袋没领过的米',result[x.roll]+'\n两家共用一个号，省下的那袋米却照旧算在发出的账上。管仓的把一串钱往你跟前一摆。“票留给我。六钱，够买两袋了。”',[
   ...extra,
   finish('让两家各领一袋，把票号当众改回来','你帮周婶扛米回去。她从鱼篓里拣了条最肥的鱼，掂了掂，说哪天你来，给你做一碗鱼汤。\n“你姐姐也说来喝。说了三回，总没空。”',{people:3,watch:x.quiet?0:1},{choice:'feed'},{venue:'wharf'},x.quiet?'给两家补粮':'给两家补粮 · 怀疑度 +1'),
   finish('留票当证据，查还有哪些人被冒领','你把两张票缝在同一张纸上，鱼印朝外。周婶把空米袋叠好。“你可记住，官老爷肯见你之前，这儿还有两家人要吃饭。”',{trace:x.quiet?3:2,watch:1},{choice:'file'},{venue:'wharf'},'暂不领米 · 怀疑度 +1'),
   finish('收下六钱，把两张票交给管仓的','管仓的把两张票一并扔进灶里。巷尾卖伞的人找过来，只看见周婶空着手，见你出来，叫住了你。“姑娘，钱是两家分，还是怎么个分法？”',{money:6,people:-2},{choice:'sell'},{venue:'wharf'},'得 6 钱 · 失去原票')
  ],who,'ferry');
 }
 function follow(x,who){
  const choice=state.life.caseTrail.grain.choice;
  const story={
   feed:['周婶送来一盅鱼汤。揭开盖子，底下压了张窄纸条。“还有三户拿了重号。要我挨家去问么？”','请周婶悄悄跑一趟，别惊动仓里','约那三家来吃饭，坐下来一起说','周婶把汤盅抱回去，隔了几日，盅里多了三个旧票号。','席上有个做木活的，答应替街坊刻一套领米算盘，每人领过便拨一格。'],
   file:['卖伞的周家托人捎来口信。“仓里要看原票才肯补米。能不能借回去用一天？”','我陪他去，拿回原票再走','让他拿走票，我留下抄本','你盯着管仓的人在票上盖好补领的朱印。再翻到账后，果然有一列相同的号码。','傍晚纸窗上投下一把小伞的影子。那人把新糊的伞留在门边，说两家都领着了。'],
   sell:['卖伞的汉子和周婶托人带话。“上回那六钱，今天总能说说归谁了吧？”','告诉他们，是管仓的拿钱买走了票','拿出六钱，叫他们两家平分','你说出管仓的名字，周婶也交了底。她每日给仓里送鱼，瞧见过他把改过的票往哪处送。','每家三钱。周婶一枚一枚收好。“银钱的事清了。往后我的票，还我自己拿着。”']
  }[choice];
  if(x.node==='enter')return at('南埠有回音',story[0],[
   advance(story[1],'letter',{answer:0}),
   advance(story[2],'letter',{answer:1},choice==='sell'?'交钱时须有 6 钱':'')
  ],who,'ferry');
  const pay=choice==='sell'&&x.answer===1;
  return at('留在手里的东西',x.answer?'你把两家的事都写明白，请送信的人念给他们听。'+(pay?'钱袋搁在桌上，还差你一句交代。':'门外传来脚步声，有人在等这封回信。'):'你把事情的来龙去脉又想了一遍。送信的人问：“真要这么回？那我就照原话带过去。”',[
   finish(pay?'把六钱包好，请他转交':'就照这话回给两家人',story[3+x.answer],x.answer?{people:2,...(pay?{money:-6}:{})}:{trace:2,...(choice==='sell'?{watch:1}:{})},{settled:true},{free:true},pay?'付 6 钱':''),
   advance('等等，我再想一想','enter')
  ],who,'ferry');
 }

 function choosePartner(who){
  const options=Object.keys(inquiryPartners).filter(id=>workingAlly({ally:id})).map(id=>advance(name(id)+' · '+inquiryPartners[id][0],'enter',{invite:id}));
  options.unshift(advance('这趟我自己去','enter',{invite:null}));
  return at('谁陪你走这一趟？','说定谁同行，回去接着查。中途换人，先前找到的东西都留下。',options,who);
 }
 function decide(key){
  const part=stage(key),who=partner(part),x=picked(part,who);
  if(x.node==='invite')return choosePartner(who);
  const page=({bill,yard,tea,grain:rice,reply:follow})[part](x,who);
  // Starting over may change the evidence and witness, never farm favour.
  if(part==='bill'&&state.life.caseSeenBill)for(const a of page.options)if(a.caseEntry){
   delete a.fx.standing;delete a.fx.people;
  }
  return page;
 }
 lifeReady=function(key){
  const c=state.life;
  if(!c?.easy||![grain,reply].includes(key))return baseReady(key);
  if(!baseReady('skip')||!built('record'))return false;
  const trail=c.caseTrail||{};
  return key===grain?!trail.grain:!!trail.grain&&c.s>trail.grain.s&&!trail.reply;
 };
 lifeDecision=function(key){return active(key)?decide(key):baseDecision(key)};
 resolveLife=function(index){
  const c=state.life,key=c?.open;
  if(!active(key))return baseResolve(index);
  if(!lifeReady(key))return false;
  const a=lifeOptions().options[index];
  if(!a||a.locked)return false;
  const part=stage(key),who=partner(part),x=picked(part,who);
  if(a.investigate){
   const event=a.investigate;
   if(Object.hasOwn(event,'invite')){
    c.companion=event.invite;
    if(part==='tea')c.plans.record.ally=event.invite;
    c.inquiry={part,who:event.invite,node:'enter'};
   }else c.inquiry={...x,...event};
   if(['bill','yard','grain'].includes(part)&&c.inquiry.node!=='invite'){
    c.caseRolls??={};
    c.inquiry.roll=c.caseRolls[part]??=Math.floor(Math.random()*3);
   }
   return true;
  }
  // If an ally left since the previous outing the classic project must not
  // reward that absent person. The tea scene can instead be played alone.
  if(part==='tea'){
   c.companion=who;
   c.plans.record.ally=who;
  }
  if(!baseResolve(index))return false;
  delete c.inquiry;
  if(a.planStage==='drop'){delete c.caseTrail;return true}
  const entry={...x,...a.caseEntry,s:c.s};
  (c.caseTrail??={})[part]=entry;
  if(part==='bill')c.caseSeenBill=true;
  if(part==='tea'||part==='grain'){
   const note=part==='tea'?'南埠还有两户姓周的人在等你。想查那两张领米票，随时能从「查案手记」去找周婶。':'下一季打开「查案手记」，看看两家人怎么回话。';
   c.result.body=c.result.body.replace(/\n(?:现在可以继续当差|今晚办完最后一件差事|这季的行动用完了。处理完季末的事)[^\n]*/,'')+'\n'+note;
   c.journal.at(-1).text=c.result.body;
  }
  return true;
 };
 caseNotes=function(){
  const c=state.life,text=baseNotes(),t=c.caseTrail||{};
  if(!c.easy||!inLife())return text;
  const pending=lifeReady(grain)?lbutton(grain,'去南埠查两家人的领米票','核实姐姐经手的粮账，一趟共用 1 次行动'):
   lifeReady(reply)?lbutton(reply,'看看两家人捎来的口信','回话不耗行动'):t.grain&&!t.reply&&c.s===t.grain.s?'<p>等下季听听南埠的回音。</p>':'';
  const progress=t.bill&&!t.tea?'<p>轿杠左头有'+escapeHTML(t.bill.tag)+'。'+(t.bill.lead==='witness'?'有人愿意出面认轿。':'我留了副本。')+(t.yard?(t.yard.trust?'老梁肯跟我私下谈。':'老梁怕被认出，不肯签名。'):'')+'</p>':'';
  const helper=t.grain?.route==='craft'?t.grain.who:null;
  const note=helper?'<p>'+name(helper)+'曾帮你'+courtVoices[helper].proof+'。'+(t.grain.declarations?'两份证词已经收好。':'')+'</p>':'';
  return text+progress+pending+note+(helper&&t.reply&&courtReady(helper)&&threadOffer(helper)?.part==='reckon'?lbutton('court:'+helper,'把两家的回信带给'+name(helper),'不花行动'):'');
 };
 nextStep=function(){
  const c=state.life,step=baseNext();
  if(!c.easy||!step||c.hearing||c.used>=4||c.quarrel?.hurt||c.s>=12&&!c.extended)return step;
  if(c.previous?.key===record&&c.encounter?.task===record&&taskEncounterReady(c.encounter.id)){
   const friend=name(c.encounter.id);
   return {key:'encounter:'+c.encounter.id,label:'路上遇到'+friend+'，去打个招呼',short:'遇见'+friend,reason:'回来的路上碰见了'+friend+'。查到的证据已经收好，聊几句也不耗行动。'};
  }
  if(/^(trouble|family|letter|passage|visit):/.test(step.key))return step;
  // A chance encounter belongs to the completed outing. Resume that case
  // after greeting the passerby even if the old pinned goal is work or dating.
  const fromCase=c.previous?.key===record||
   (c.previous?.key?.startsWith('encounter:')&&c.encounterMemories?.at(-1)?.task===record);
  if(fromCase&&!c.caseTrail?.tea&&c.plans?.record){
   const tea=c.plans.record.stage==='ready';
   if(!built('record'))return {key:record,label:tea?'去茶摊问老梁':'去西街找轿夫',short:tea?'见老梁':'找轿夫',reason:tea?'老梁在茶摊等你。可以问清姐姐上轿时是否还活着。':'去西街轿行认轿，找到那晚抬过姐姐的人。'};
  }
  if(fromCase&&built('record')&&!c.caseTrail?.grain)return {key:grain,label:'去南埠问周婶，两户为何只领一份米',short:'去问周婶',reason:'轿钱票背面的鱼印指向周婶。她还留着两张领米票。'};
  if(c.previous?.key==='season'&&c.caseTrail?.grain&&!c.caseTrail.reply&&c.s>c.caseTrail.grain.s)return {key:reply,label:'听听南埠两家人的回音',short:'听回音',reason:'你查过的两家人捎来口信。回话不耗行动。'};
  return step;
 };
})();
