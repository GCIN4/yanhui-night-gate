const ventureSteps={
 school:['给进不了学堂的孩子开夜课','找人备课，筹齐桌凳和灯油','决定要不要用假学籍换灯油'],
 clinic:['让大夫上门给行动不便的人看病','找人备好药车和药材','决定要不要向医署上报病人的名字'],
 ferry:['夜里接人过河，也给自己留条水路','找人修好渡船','决定要不要把夜船包给陌生人'],
 record:['查姐姐究竟是怎么死的','寻找抬过姐姐的轿夫','问轿夫，谁出钱送走了姐姐']
};
const projectHelp={
 school:['用辨墨的本事修好旧课本','雇木匠添几条长凳','替街坊跑腿，换旧桌椅'],
 ferry:['自己量水深，划出安全的航道','雇船匠修补漏水的船底','给船厂跑腿，借工具自己修船'],
 clinic:['自己配齐出诊用的药','雇车夫改装一辆药车','替药铺跑腿，借车出诊'],
 record:['核对打更的时辰，查当夜抬轿的人','雇人去轿行打听当晚的轿夫','挨家跑腿，找到当夜抬轿的人']
};
// A player may pursue several undertakings, change how one is financed,
// leave one unfinished or hand it over. No oath, class or calendar lock.
const ventures={
 school:{
  title:'开夜学，教孩子认字',short:'夜学',job:'ink',place:'study',flag:'school',
  hook:'散学后，窗外还趴着三个小脑袋。你把先生留在窗纸上的字描大了些。隔天，窗外多了七八张自带的小凳。既有人肯来，何必等宫里拨学额？',
  ways:['借崇文馆的长廊上夜课','先生让你夜里来。你揭开蒙在匾额上的布，底下一行小字，夜里收不收做娘的。你写了个收。','在南埠借船当学堂','船上没有墙，黑板就搁在舱口。头一个来问束脩的，是撑船的婆婆。你说，往后靠岸时，听见有人喊等一等，多等一等。'],
  dilemma:'开课头一晚，后排喊看不清。灯里只剩薄薄一层油。花房的管事拎了一壶来。“往名册上添六个名儿，往后灯油我包了。”\n“孩子什么时候来？”\n“不来。挂个名，家里就能多领一份米。”',
  public:['不收灯油，不替花房造假','你把油壶推回去，把灯挪到桌子中间。姑娘们一人念一句，身后读过的又去教没轮上的。等到该熄灯的时候，末一排有人说：“先生，您别吹，我们送您回去。”','学生会帮你抄联名状。',{school:1,people:3,standing:1}],
  private:['收下灯油，让管事亲手添上假名','送油的人写到第五个，迟迟下不了笔。原来最后一个是他女儿。他把灯油放下，回头接了孩子来。“她这份，能不能算真的？”','得六钱和造假的证据，也可能被查。',{school:1,people:1,money:6,trace:2,watch:2}],
  own:'把课书逐页缝起来。你一双手能做的事，到底也做成了。第二天来时，窗上多了一列歪歪扭扭的字，教书的可以迟到。',
  end:['窗外的先生','许多年后，头一天来听课的婆婆写了生平第一封信。你替她念了一遍。她说念得真好，又把信收回去。“明天我自己念给他听。”'],
  ripple:'课上读到“具结”两字，姑娘们自己把状纸拆成四十七份，约好一人抄一家。'
 },
 ferry:{
  title:'夜里开船送人过河',short:'私渡',job:'tide',place:'wharf',flag:'pass',
  hook:'夜里收了官渡，两岸还隔水对着骂。问过才知，一家人在骂自家人。男人送鱼回来晚了，他媳妇沿着江岸骂，怕他摸不着家的方向。',
  ways:['在南埠设固定渡口，挂牌接客','木牌写完了，没人肯第一个上。你把渡钱从左手交到右手，自己先走了一趟。回程，桨都没处搁。','在芦汀吹哨叫船，接人过河','那妇人果然好嗓门。试船那夜，她隔着水教会了你三声口哨，一声来，两声等，连着三声，是岸上有人查。'],
  dilemma:'新渡头来了个生客。夜里他肯包下整条船，付双份的钱，唯独不许你点灯。灯下已有好几双沾泥的鞋，等着回家。',
  public:['不接包船的生意，先送乡亲回家','生客等到了最后。你把灯拨亮，他笑着擦干净一双官靴，朝船尾一指。“你认得水路，明儿能不能替我引一趟船？”','私渡可免费调船护人过闸。',{pass:1,people:3,du:1}],
  private:['收双倍船钱，熄灯送陌生人过河','芦汀靠岸时，舱板底下沙沙响。你一揭，满船铺的都是压扁的米袋。那人塞给你一把钱，吩咐明夜再来。','得七钱和证人线索，夜航会引人怀疑。',{money:7,pass:1,watch:2,riverWitness:1}],
  own:'你把漏底的小船翻了个过。白天照常上差，入夜便来钉板。下水那日，你听船底响了好一阵，才知道是鱼在啄新刷的桐油。',
  end:['夜航','头一年你只撑一条船。次年有人学着挂起一样的渡旗。第三年，你雇了船娘，自己也站在岸上等了一回。没等着，船娘说，这一趟，先送孩子。'],
  ripple:'当年的夜船客从芦苇里吹了两声哨。你认得，叫你等他靠岸。'
 },
 clinic:{
  title:'备辆药车，上门看病',short:'药车',job:'herb',place:'garden',flag:'clinic',
  hook:'一个孩子蹲在药铺门口等雨停。雨停了他还不走。“我娘腿坏了。我要背她来，得等地干。”你望着他，心里盘算，拿那辆运柴的车载大夫去，能重过一车柴么？',
  ways:['去小药圃借车，挨家出诊','药箱一搁，车辕就翘了。孩子爬上去，往前挪了两下。“现在呢？”你松开手，车稳稳当当停在巷口。','在宫市找人改车，夜里送药','木匠拿走了一边车板，把高高的车沿削平。“我娘也是腿不好。送她出城看花，她都说车太高。”'],
  dilemma:'医署要给药车挂官牌。挂上去，车能进宫，能换药，也得把车上的病人一一报给上头。巷口等着的几家，都没户帖。',
  public:['不挂官牌，替没户籍的病人保密','你用一张旧地图包住病簿，标了十几个小点。有一天孩子把图还来，添了个很远的地方。“先生，那儿还倒着一户。”','无籍巷的人会帮你藏匿医女。',{clinic:1,safeJi:1,people:3}],
  private:['领官药，把病人都报作我的亲属','录事写了两个时辰，抬起头来。“你家里有四个爹？”你说十七个，还有几个在后头。录事不知想起了谁，低头笑了一下，照写。','领官药钱，得一份保医帖，名字会被记下。',{clinic:1,standing:2,money:5,watch:2}],
  own:'你推着空车试了一遍路。轮子只在一处打滑。等到车真开去，那里早有几个坐小凳的人，一人拿着一块砖。',
  end:['车铃响了','你在车上挂了铃铛。日子一久，铃声才过巷口，就有人出来报前一家的平安。有一回，整条街都说好，你们便去郊外看了花。'],
  ripple:'前几日来借过药车的人，一听要抓医女，默默挪开了柴堆。'
 },
 record:{
  title:'追查姐姐的死因',short:'旧案',job:'seal',place:'tower',flag:'petition',
  hook:'你去结清姐姐的丧葬钱。棺木、寿衣，一样也没少。你数了两回：“下水捞我姐姐的师傅呢？还没给他钱。”\n掌柜指指账簿：“哪来的捞尸人？送她来的是两个轿夫。”',
  ways:['去更楼查姐姐出事那晚的记录','从一更排到五更，没一处记着叫过捞尸船。倒有一趟内廷往水门的轿，写着两人抬去，四人抬回。','去织造院问给姐姐换衣裳的裁缝','裁缝从匣底抽出一根软尺。上头三道朱线，肩、腰、足。“衣裳是我给换的。鞋底干干净净。抬来的人说，才从水里捞出来。”'],
  dilemma:'轿夫等茶摊上最后一个客人走了，才挨着你坐下。“你姐姐在里头受审，抬出来时已经没气了。他们叫我把她扔进河里。有个人出了双份轿钱，改送义庄。”\n他递来半张收据。“另半张在付钱的人手上。姑娘，千万别提我的名。”',
  public:['署真名贴告示，找付轿钱的人','第二天，票边上添了半张。落款处是你熟悉的长钩。容砚秋在告示下站到天黑。“另一半脚钱是我给的。我没肯叫他们把她扔下去。”','找到出钱人，留一张有署名的脚钱票。',{fareSlip:1,trace:4,watch:2,rong:1}],
  private:['私下查轿行的账，替轿夫隐去姓名','底簿后有一行小字，改送义庄。封账的蜡上留着个歪山字，两短一长。你拿去同容砚秋钥匙上的刻纹一比，分毫不差。你揭下夹在账里的纸，背面还印着姐姐的指纹。掌柜递来一把碎钱。“她说你早晚要来，脚钱剩下的，退你。”','保住轿夫，留下私证，能识破内廷改印。',{sealProof:1,trace:3,money:3,watch:-1}],
  own:'轿行的人都说不记得。你刚走出巷口，背后有人追来，肩上两道紫印还没消。“那晚是我抬的。街口有个茶摊，你先去坐，等人少了我再来。”',
  end:['干鞋','重开案卷那日，轿夫在旧供旁按了手印。官榜撤下“溺亡”二字，另记死于内廷问供。清明你给姐姐捎了一双新鞋。鞋底纳得密，你扎了三回手。'],
  ripple:'你把脚钱票压在状纸旁，给当年的轿夫留出一行写名字的地方。'
 }
};
const ventureVoices={
 rong:'容砚秋从袖里捏出一把钥匙，问也没问，你要早上一刻开门，还是晚一刻上锁？',
 luo:'罗绾青一听还有旁人要来，回去抱了一床旧被。剪成一叠坐垫，亲手缝了一圈边。',
 ji:'季沉香摸了摸你的手，回头叫人添一盏灯。“她同我一样，一摸黑就爱逞能。”',
 qiu:'邱照野把腰牌摘给你。“有人问，就说我借你做的。问第二遍，便叫他来找我。”',
 yan:'严无咎来时带了张写满字的纸。“犯禁的都在上头。咱们一条一条绕过去。”',
 mei:'孟小满一进来就满屋找钉子。你以为她要挂衣裳，她把那张不准闲人入内的告示反过来钉了。',
 bo:'柏应时领来两个帮手，又掏出三张请假条。“劳你批一批。往后有人查到，算我们擅离职守。”',
 du:'杜晚汀拎了一提食盒。“咱们先吃饭。吃饱了，能省一半的吵嘴工夫。”',
 pei:'裴令仪把腰间那块玉解下来放在桌上。“盘缠。若有人认得，就说我当了。”',
 xu:'许望舒把自己的名字端端正正写在第一行。“留一处空。等我想好，给咱们起个名。”',
 shao:'邵明珠向你伸出一只手。“先交底。要是有赚头，我连本钱一道借给你。要是赔本儿，我给你算算最多能赔多少。”',
 shen:'沈既白摆开两张白纸。“你亲眼见的，写左边。听人说的，写右边。右边这些，咱们一道去问。”',
 lu:'“算我的！”陆含章捋起袖子推门就走。过了一会儿探回半个脑袋。“劳驾，往哪边走？”',
 he:'“灯油纸笔都记我账上。”贺行舟掂了掂钱袋。“事办完了，你管我一顿热饭。咱俩谁也不欠谁。”',
 wen:'闻照找准了位置才坐下，朝你侧过右耳。“你说慢点。有一句没听清，我可不敢胡乱应承。”'
};
const built=id=>state.life.plans?.[id]?.stage==='open';
const planTitle=id=>ventures[id].short;
const planStatus=id=>{
 const r=state.life.plans?.[id];
 if(!r)return ventures[id].title;
 return (r.stage==='open'?'已办成 · ':r.stage==='ready'?'等你定夺 · ':'正在筹办 · ')+planTitle(id);
};
const actionSite=(id,side)=>side?({ferry:'reed',school:'wharf',record:'paper',clinic:'market'})[id]:ventures[id].place;
function workingAlly(r){
 return r?.ally&&npcAlive(r.ally)&&!bondOf(r.ally).betrayed&&bondOf(r.ally).step!==4&&bondOf(r.ally).like>=0?r.ally:null;
}
function canInvite(id,who){
 const b=bondOf(who),c=state.life;
 return b.step!==4&&b.step>0&&b.like>=2&&!Object.values(c.plans||{}).some(r=>r.ally===who);
}
// 玩家每季可回到原址经营一次。帮手只作本季的决定，徒弟须隔季才能独立做事。
const enterprises={
 school:{
  action:'去夜学上课',train:'教学生带新班',helper:'小先生',rush:3,
  scene:['春试放榜，几个落第的书生来借地方温书。','暑气未退，孩子把小凳全搬到了树底下。','收租的日子到了，几个大人也来学看斗秤。','年关将近，街坊想学写春联，板凳从门口排到了井边。'],
  cash:'最后一个学生走后，你在讲桌上收齐了束脩。',lesson:'你把笔递给总坐在最后一排的姑娘。她铺开大纸，只肯背对着大家写。快散学了，终于转过身问了一声：“后排的，看得清么？”',
  return:'小先生请你坐到最后一排。她在前头写了个“雁”字，照旧回过头来问你，看得清么？'
 },
 clinic:{
  action:'推药车出诊',train:'带徒弟认药',helper:'药铺学徒',rush:1,
  scene:['柳絮飞了几日，巷里咳嗽的人多起来。','暑天赶集，有人来请药车跟着走一趟。','采药人赶着下山，车上堆满了新晒的药材。','门槛结了冰，几户人家请你上门换药。'],
  cash:'你一家家走完，病家把诊钱裹在干净的手巾里。',lesson:'学徒把一包药递到你手里，低声背出药名。你没接，指了指门槛。“他老人家听不见。过去，坐他跟前说。”',
  return:'学徒给最后一位老人念完方子，把车推了回来。你伸手接车把，才发现横木已经垫过一层软布。'
 },
 ferry:{
  action:'去渡口载客',train:'带新人认水路',helper:'新船娘',rush:2,
  scene:['河面刚开，岸边等着过河的是一群赶春耕的人。','码头换了短跳板，鱼贩都挑着担子来坐船。','秋粮装袋，光是往来收米的商人就能坐满两船。','冰碴子贴着船帮响。有几个船工赶着回家。'],
  cash:'你收好船钱，把缆绳绕在岸边的老柳树上。',lesson:'她头一回掌舵，靠岸时差了半丈。你也没催，陪她把空船又撑出去一趟。这回船身轻轻一碰，正好挨上岸边那块青石。',
  return:'船娘撑回一船人。头一个挑担的汉子一步就上了岸，连裤脚都没沾湿。'
 }
};
function runAvailable(id){
 const c=state.life;
 return c.easy&&Object.hasOwn(enterprises,id)&&built(id)&&c.plans[id].operated!==c.s;
}
function runTerms(id){
 const c=state.life,r=c.plans[id],e=enterprises[id],v=ventures[id],job=c.jobs[v.job];
 const ally=workingAlly(r)&&!bondOf(r.ally).betrayed?r.ally:null;
 const skilled=job.skill>=3,peak=c.s%4===e.rush;
 return {ally,skilled,peak,pay:4+Number(skilled)+(peak?2:0),trained:r.trained!=null&&r.trained<c.s};
}
function runDecision(id){
 const c=state.life,e=enterprises[id],v=ventures[id],r=c.plans[id],site=venues[r.site];
 const {ally,skilled,peak,pay,trained}=runTerms(id);
 const label=offices[v.job].art;
 const options=[move('亲自去，挣 '+pay+' 钱','用 1 次行动。'+(skilled?label+'好，多挣 1 钱。':label+'到 3，可多挣 1 钱。')+(peak?'旺季多挣 2 钱。':''),e.cash,{money:pay},{run:'self'})];
 if(trained)options.push(move('让'+e.helper+'照管，分 3 钱','不花行动，今天能去做别的事。',e.return,{money:3},{run:'student',free:true}));
 else if((c.extended||c.s<11))options.push(move(e.train,'用 1 次行动，今天没收入。下季起徒弟能代办，每季可分 3 钱。',e.lesson,{}, {run:'train'}));
 if(!trained&&(c.extended||c.s<11)&&c.money>=6)options.push(move('花 6 钱，雇师傅替我带徒弟','今天不花行动，下季起可请徒弟照管。','你付了六钱工钱，老师傅把徒弟叫到身边。'+({school:'两人把长凳排好，一高一矮，试了好几回才让后排也看得见。',clinic:'老人家把药匣里的抽屉一一抽出来，打乱次序，让徒弟闻着气味摆回去。',ferry:'一个掌舵，一个撑篙，空船在两岸间来回摆了十几趟。'})[id],{money:-6},{run:'hire',free:true}));
 if(ally)options.push(move('托'+correspondents[ally][0]+'代办，分 2 钱','不花行动。两人分账，好感加 1。',correspondents[ally][0]+'捎回今日的账。你数了两遍，多出来一枚。来人说，那是上回落在柜上的。',{money:2,[ally]:1},{run:'ally',free:true}));
 return episode(site[0]+' · '+v.short,e.scene[c.s%4]+'这季只能来办一次。',options,ally,site[1]);
}
function ventureDecision(id){
 const c=state.life,v=ventures[id],r=c.plans?.[id];
 const option=(label,hint,text,fx,stage,props={})=>move(label,hint,text,fx,{planStage:stage,...props});
 const display=(body,opts,place=r?.site||v.place)=>episode(v.title,body,opts,workingAlly(r)||null,venues[place][1]);
 if(!r)return display(v.hook,[0,1].map(i=>option(v.ways[i*2],i?'请街坊帮忙，街坊支持加 1。':'在官署办事，上司认可加 1。',v.ways[i*2+1],i?{people:1}:{standing:1},'start',{venue:actionSite(id,i)})));
 const venue=venues[r.site][0],craft=offices[v.job];
 if(r.stage==='ready'&&r.ally&&!workingAlly(r))return display(correspondents[r.ally][0]+'托人把钥匙送了回来。先前说好坐两个人的长凳，今日一头空着。可以去人物志修补交情，或把这件事接回自己手里。',[
  option('自己接手，另寻帮手','不用行动。地点保留，重新筹人手。','你接过钥匙，起身在那张长凳上换了个位置。这头正好晒得到太阳。',{},'start',{free:true}),
  option('把借来的东西一一送回','撤下这桩事，不费行动。','搬完东西，你最后把长凳也扛出了门。',{},'drop',{free:true})]);
 if(r.stage==='ready')return display((r.ally?correspondents[r.ally][0]+'陪你等在'+(id==='record'?'茶摊':venue)+'。':'')+v.dilemma,[v.public,v.private].map(([label,text,hint,fx],i)=>option(label,hint,text,fx,'open',{side:i})).concat(option('换掉帮手，重新筹备','用 1 次行动。保留地点，已花的钱不退。','你把桌子收拾干净，开门送客。这一回，得自己换个法子再来。',{watch:-1},'start')));
 const mate=id==='record'&&workingAlly({ally:c.companion});
 const help=Object.keys(correspondents).filter(w=>canInvite(id,w)&&w!==mate);
 return display(({school:'课桌还差三张，灯油只够一晚。明天孩子们就要来上课了。',clinic:'车倒是借来了。药材要分包，车板得削低，还得有人帮你推车。',record:'你在'+venue+'查到姐姐是坐轿离开的。要弄清她是生是死，得找抬轿的人。',ferry:'试船那晚，你只划了几步远，鞋就湿透了。得把船修好，摸清水路，才能载人。'})[id]+'你打算怎么办？',[
  ...(mate?[option('和'+correspondents[mate][0]+'一起找轿夫','不用钱。两人好感加 1，查案进度加 1。',inquiryPartners[mate][2],{[mate]:1,trace:1},'ready',{ally:mate})]:[]),
  option(projectHelp[id][0],'用旧职本领，不花钱。',v.own,{trace:1},'ready',{locked:c.jobs[v.job].skill>=3?'':'去'+craft.name+'学'+craft.art+'，学到 3 就能用。'}),
  option('花五钱'+projectHelp[id][1],'付钱请人，不需要自己学手艺。',({school:'木匠把最后一枚钉子敲进去，坐上去试了试。“我坐得稳，娃娃们就坐得稳。”',clinic:'车夫连夜削低车沿，钉好扶手。孩子扶着娘来试了试，这回她自己就能上车了。',record:'你花钱请的伙计把茶钱也付了。“那位穿灰布衣裳的便是。他怕连累家人，只肯跟你一个人说。”',ferry:'船匠带你下水兜了三圈。靠岸时，船底那张白纸一滴水也没沾。'})[id],{money:-5},'ready'),
  ...help.map(w=>option('请'+correspondents[w][0]+'和我一起办','用一点交情。'+(w===craft.mentor?'内行能再帮你免去一次盘查。':'对方会替你给旧交捎个好话。'),ventureVoices[w]+(id==='record'?'隔天，轿行来了口信。那晚抬轿的人答应在茶摊见你。':''),{[w]:-1,[correspondents[w][10]]:1},'ready',{ally:w})),
  option(projectHelp[id][2],'不用花钱，但容易被发现。怀疑度加 2。',v.own,{watch:2},'ready'),
  option('撤掉筹备，下次从头开始','不花行动。清空这件事的筹备进度。','你把借来的东西一样样送回。桌上空出了一片地方。',{},'drop',{free:true})
 ]);
}
function pursue(id,a,notes){
 const c=state.life,plans=c.plans??={},v=ventures[id],r=plans[id];
 if(a.planStage==='drop'){delete plans[id];return}
 if(a.planStage==='start'){
  plans[id]={site:a.venue||r.site,stage:'start'};
  notes.push('下一步，'+ventureSteps[id][1]+'。下季还能接着办。');
 }else if(a.planStage==='ready'){
  r.ally=a.ally||null;r.stage='ready';

  notes.push('下一步，'+({school:'去上第一堂课。',clinic:'去医署问领药的规矩。',record:'去茶摊见抬轿的人。',ferry:'去渡口接第一批客人。'})[id]);
 }else{
  r.stage='open';r.side=a.side;
  if(id==='clinic'&&a.side===1)c.jobs.herb.tool++;
  if(!a.side&&id==='ferry')c.flags.pilot=1;
  if(r.ally===offices[v.job].mentor){c.stock.wax=(c.stock.wax||0)+1;notes.push('得一盒旧印泥，可免一次盘查。')}
  if(r.ally){recordChange({[r.ally]:2});notes.push(correspondents[r.ally][0]+'和你一起办成了这件事。')}
  if(c.easy&&enterprises[id])notes.push('办成了。以后每季可以回'+venues[r.site][0]+'经营一次。自己做能挣钱，带出徒弟能省时间。');
  else notes.push(c.used<3?'现在可以继续当差，也可以回值房，选「提前离宫」。':c.s===11?'今晚办完最后一件差事，明早就能决定去留。':'这季的行动用完了。处理完季末的事，下一季可以继续当差，也可以回值房选「提前离宫」。');
 }
}
function enterpriseFates(){
 const c=state.life;
 return Object.entries(c.plans||{}).map(([id,r])=>{
  const v=ventures[id],name=workingAlly(r)?correspondents[r.ally][0]:'';
  if(r.stage==='open'&&c.path!=='own:'+id){
   const echo={
    school:['夜学的灯越来越多。有个小姑娘立了规矩，晚来的人负责吹灯。','几年后花房撤了灯油钱，管事的女儿已能自己教课。她头一笔束脩买了二斤油。'],
    ferry:['渡口添了块木牌，写着见人就等。赶不上船的，都拿那牌子敲两下。','那趟不点灯的船后来不走了。账上却留下一串米袋号，够仓吏们核上许久。'],
    clinic:['孩子长高了，已经不用坐在车上压秤。遇着打滑的那段路，他就跳下来推。','官牌背后多了十七个指印，都是那群来认女儿的爹。'],
    record:['有人把新刻的脚钱数写在义庄门口。认领尸首的人，至今能在那里借到一程轿钱。','轿夫托人捎来一双干净布鞋。鞋里叠着那半张脚钱票。']
   };
   return '<h4>'+v.short+' · '+venues[r.site][0]+'</h4><p>'+(name?'你曾与'+name+'在这里共事。':'')+echo[id][r.side]+'</p>';
  }
  if(r.stage==='open')return '<h4>'+v.short+' · '+venues[r.site][0]+'</h4><p>'+(name?'你曾与'+name+'在这里共事。':'')+(c.path==='own:'+id?'还在你手里。':v.end[1])+'</p>';
  return '<h4>'+v.short+'</h4><p>'+(name?name+'替你收好留下的东西，等你回来。':'借来的家什送还了。地方给后来人留着。')+'</p>';
 }).join('');
}

const leaveToOthers=[
 '你把两块牌留在桌上。容砚秋没替你挑，给你另写了一张散役帖。“往后谁问，就说今日是我缺了个人。”',
 '火烧到第三块，季沉香忽然抓起火钳，把还看得出姓的几块夹到了一边。',
 '船走了。岸上有人扛来两扇门板，搭了座便桥。水齐腰深，一个孩子坐在门板上替大家提鞋。',
 '罗母把女儿领回去过冬。开春来送衣裳时，袖子长出一截。她老觉得绾青还在长个子。',
 '另外三个女孩进了学堂。窗下多了张小凳，坐过的人拿石子在凳脚记一道。月末，小凳便坐不稳了。',
 '严无咎拿走了纸。第二天书房添了一把矮椅。谁都没提昨夜的事。',
 '巷子里熬起一锅水，轮流送到各家。天快亮时，季沉香才得空，把炉子上的粥热了第四回。',
 '棺行把棺抬走了。容砚秋扫出几粒木屑，拿纸包起来。纸上隐约露出你姐姐的名字。',
 '那盏灯熄了。过了许久，上游又亮起一盏。邱照野在岸边点了一袋烟，没抽，搁在身旁的石头上。',
 '状纸送到街尾。修鞋的老妇人认不出那些字，开口先问：“按个手印成么？”',
 '门口没有人来传话。严无咎磨蹭着，把一把从没坏过的锁拆了重装。等他装好，天亮了。',
 '急帖压在砚台底下，沾了个湿漉漉的墨圈。你晾着它，慢慢吃完一碗饭。'
];
function ventureReply(){
 const c=state.life;
 const id=({4:'school',6:'clinic',8:'ferry',9:'school',10:'clinic',11:'record'})[c.s];
 if(!id||!built(id))return;
 const r=c.plans[id],ally=workingAlly(r)?correspondents[r.ally][0]+'从'+venues[r.site][0]+'捎来口信。':'';
 const [label,text,fx]=({
  4:['把余下的孩子接进自己的夜学','二十八个孩子散了学，却有二十九张凳。最后一张归那个来接孩子、听得不肯走的娘。',{school:1,people:4,pei:2}],
  6:['叫药车先走，把巷子分给各家药铺','车铃起先在南边响。到了傍晚，四面都响了起来。有人拿自家的门环系在了车辕上。',{safeJi:1,clinic:1,people:4,ji:1}],
  8:['用我的渡船去接邱照野的哥哥',ventures.ferry.ripple+'他果然来了。两条船头碰在一起，邱照野攥着缆绳，喊了声哥。',{beacon:1,riverWitness:1,pass:1,qiu:2}],
  9:['请学生分抄状纸，保留联名原件',ventures.school.ripple+'日头还没落，原件已经过了城门。',{petition:1,trace:2,people:2}],
  10:['用药车藏好季沉香，再去救罗绾青',ventures.clinic.ripple+'罗绾青出来时，先冲柴堆点了点头。',{safeJi:1,safeLuo:1,watch:1}],
  11:['把轿费收据送去，请轿夫出庭',ventures.record.ripple+'那人来了，带着轿行当年收下的手印。他朝你借了笔，在印旁写下姓名。“明晚我自己上堂。”',{sealProof:1,trace:4,fareSlip:1}]
 })[c.s];
 return move(label,'凭你先前办成的'+planTitle(id)+'。',ally+text,fx);
}
function extensionFor(id){
 const c=state.life,b=bondOf(id),friend=correspondents[id][10],m=bondOf(friend);
 return b.step===2&&!b.postponed&&b.due===c.s&&(c.extended||c.s<11)&&m.step===3&&m.like>=4?friend:null;
}
// Guidance is reversible, never an unlock requirement. Pinned intentions
// affect the optional shortcut, not world facts or the player's oath.
function intention(){
 const c=state.life,id=c.intent;
 if(!id||!c.job||(!c.extended&&c.s>=12)||c.hearing||c.used>=4||c.result)return;
 if(ventures[id]){
  const v=ventures[id],r=c.plans?.[id];
  if(!r)return [ventureSteps[id][0]+'。',id==='record'?'查死因':'选地方','venture:'+id];
  if(r.stage==='open')return ['你在'+venues[r.site][0]+'办成了'+v.short+'。可以辞差，也可再留些日子。','看看去处','early'];
  if(r.stage==='start')return [ventureSteps[id][1]+'。','找帮手','venture:'+id];
  return [ventureSteps[id][2]+'。','接着办','venture:'+id];
 }
 if(id==='trade'){
  const j=working();
  if(eligible())return ['你收到两封聘书。选好以后也能换差事。','选职业','calling'];
  if(hasErrand())return [officeTitle()+'有一桩私事。','帮人办事','errand'];
  if(j.level===3)return ['这份差已做到头。换换地方，或在这里带徒弟。','看履历','career'];
  return [offices[c.job].titles[j.level+1]+'还需'+appointment(c.job).join('、')+'。','看履历','career'];
 }
 if(id==='free')return c.money>=20?['攒够二十钱，可以回北渠安家。','看去处','early']:['手里有'+c.money+'钱。想另置住处，二十钱够起步；南埠运货一次得三钱。','去南埠','site:wharf'];
 if(id==='folk'){
  const next=Object.keys(c.bonds).find(k=>bondOf(k).step===2);
  if(next)return ['和'+correspondents[next][0]+'有约。限'+dateName(bondOf(next).due)+'。','去赴约','visit:'+next];
  return ['先帮朋友办成一件事。好感满 4，就能约好一起出宫。','去找人','people'];
 }
}
