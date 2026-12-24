// Four appointments per season. The next move depends on the current record, never on a UI index.
const officeKeys=Object.keys(offices);
const mainCast=['rong','luo','ji','yan','qiu'];
const statNames={money:'钱',standing:'上司认可',watch:'怀疑度',people:'街坊支持',trace:'查案进度'};
function bondLabel(b){
 if(b.betrayed)return '密帖未撤 · 已决裂';
 if(b.step===4)return b.breach==='sold'?'秘密已泄露':'失约';
 if(b.step===5)return b.delegated?'已托人办妥':'已说开';
 return ['未拜访','相熟','有约','守约'][b.step];
}
const dateName=s=>'第'+(['一','二','三','四','五','六','七','八','九','十'][Math.floor(s/4)]||Math.floor(s/4)+1)+'年 · '+seasons[s%4];
const newService=()=>({done:0,skill:0,level:0,tool:0});
const inLife=()=>!!state.life&&!state.life.night&&!state.ending;
const bondOf=id=>state.life.bonds[id]||{step:0,like:0};
const working=()=>state.life.jobs[state.life.job]||{done:0,shifts:0,skill:0,level:0,tool:0};
const officeTitle=()=>state.life.job?(callings[state.life.job][working().route]?.[0]||offices[state.life.job].titles[working().level]):'客居散工';
const eligible=()=>working()?.level>=2&&working().route==null;
const learned=id=>state.life.jobs[id].tool>0;
const closest=()=>Object.keys(correspondents).filter(id=>npcAlive(id)&&bondOf(id).like>=4&&bondOf(id).step!==4);
function beginLife(draft,easy=false){
 newGame(draft);
 state.life={easy,weave:easy?2:0,romanceVersion:easy&&typeof romanceIntimacy==='function'?1:0,registered:false,intent:easy?null:null,s:0,used:0,job:null,worked:false,jobs:Object.fromEntries(officeKeys.map(id=>[id,newService()])),
  letters:{},hearing:null,points:2,perks:{mind:0,heart:0,craft:0,nerve:0},futures:{},money:4,standing:0,watch:0,people:0,trace:0,bonds:{},places:{},flags:{},stock:{},journal:[],open:'first',result:null,
  venue:'court',focus:'rong',face:'rong',background:'arrival',night:false,rank:0,last:'',appeal:0,acted:{},mood:'neutral'};
 const c=state.life;
 c.jobs[{scribe:'ink',canal:'tide',inner:'seal'}[state.origin]].skill=1;
 state.eventModal.phase='life';
}
// 普通当差只累计资历，案件游标和作答记录专供玩家亲选的差事。
const shiftsDone=j=>j.done+(j.shifts||0);
const dailyWork={
 ink:['抄书','给书铺抄字帖','你抄好第一张，晾在窗下。风一吹，墨还没干的字落到了窗纸上。','这回你拿小石子压住了纸角。散值时，有人来问窗上那几个字是谁写的。','把字帖一张张摊开，最后一页的墨也干了。','书铺想印一册给孩子描红的字帖。掌柜带来了纸和一小罐松烟墨。'],
 herb:['分药','给茶铺配凉茶','你把陈皮挑出来，按方子称了六包。头一包的绳结，你打了三遍。','药包刚扎好，一个常来的婆婆摸了摸绳结，笑了。“今儿一摸就知道哪包是晚上的了。”','你替来取药的人把药分好，顺手在纸包上画了日头和月亮。','茶铺要赶早市，想请你把一篓草药配成凉茶包。'],
 tide:['点货','帮船家卸米','船一靠岸，你便跟着伙计数米袋。数到九，船上扔下来的第十袋差点叫你跪下。','你在跳板边画了十个圈。每过一袋，就用鞋尖抹掉一个。船老大下来看了两回，也学会了。','你照单点完了货。船一离岸，跳板上留了两行湿脚印。','米船赶着退潮前走，船家愿意出钱请你把货卸进仓里。'],
 seal:['点灯','替客栈守夜','你提着油壶从东门走到西门，回头一看，第一盏灯已经灭了。灯芯得再挑出来一点。','天快亮了，门廊下的七盏灯还全亮着。来换班的人说，老远就望见了。','你添过灯油，又绕着门廊走了一圈，才放心把油壶挂回原处。','客栈里住满了赶考的书生。掌柜怕有人夜里看书走水，想雇人巡视。']
};
const tradeScenes={
 ink:[
  ['验契','你用指背蹭了蹭契尾。两个“已清”底下，藏着一圈打湿又晾干的水印。','卖家拿来两份地契。你把纸边一拼，少掉的那一行地界正好接上。'],
  ['授课','你写了个“欠”字。孩子们七嘴八舌，倒把家里那本赊账簿背了个全。','一个姑娘头一回没按手印。笔杆太粗，她握了两回，才写下自己的名字。']
 ],
 herb:[
  ['出诊','你让人把窗户支开一条缝。再来时，病人已能坐起来嫌粥淡了。','雨后路滑，你靠墙坐下给人诊脉，身旁不知何时多了个小凳。'],
  ['验药','你掰开药丸，里头露出一点未捣碎的枣核。送药人赶紧取了整盒回来。','你核过封签，照例在药盏旁边放了两张方子，一张随药走，一张留下。']
 ],
 tide:[
  ['揽客','赶集的人要捎一笼鸡。你算了半天，收了一人的钱，搭上一把米。','最后一个上船的是卖伞的。你还没把船钱找清，船头已撑起了一片红。'],
  ['督运','你在粮袋口摸到碎石。两岸重新过秤，账上果然少了一截。','船才离岸，随船的单子已经盖了到仓的印。你叫人抄下押运官的名字。']
 ],
 seal:[
  ['巡夜','你把脚步放得慢些。过了两道门，那串一直跟着你的脚步声停了。','门卒把昨晚的更簿递来。你指给他看，两班交替的地方须有两个人的名字。'],
  ['宣诏','你念到末尾忽然停了。廊下那人抬起头来，果然是同姓不同名。','你将两道诏书逐字核过。殿门打开的时候，候在阶下的人都站直了。']
 ]
};
const currentTask=()=>tradeScenes[state.life.job][working().route]?.[0]||dailyWork[state.life.job][0];
function expectedWage(){
 const c=state.life;
 if(!c.job||(!c.worked&&!c.stock.letter))return 0;
 if(c.watch>=(c.perks.nerve?8:6)&&!c.stock.wax)return 0;
 return (c.payGrade??working().level)+2+(c.perks.craft>=2?2:0);
}
function stepsToPromotion(){
 const c=state.life,j=working();
 if(j.level>=3)return 0;
 return Math.max([2,4,6][j.level]-shiftsDone(j),Math.ceil(([2,5,8][j.level]-j.skill)/(c.perks.craft?2:1)),Math.ceil(([0,2,5][j.level]-c.standing)/(1+(callingGifts[c.job][j.route]?.standing||0))));
}
function shiftOffer(){
 if(!state.life.job)return {key:"job",short:"选份差事",label:"想领官署工钱，先选差事",reason:"客居时零工抵食宿。入职后，当差才另领工钱。"};
 const c=state.life,o=offices[c.job],j=working(),task=currentTask(),n=stepsToPromotion();
 const progress=n>0?'再'+task+' '+n+' 次就能升为'+o.titles[j.level+1]+'。':'这份差事已升到顶。';
 return {key:'shift',short:task+'当差',label:task+'当差 · 用 1 次行动',reason:progress+(c.worked?'本季预计领 '+expectedWage()+' 钱。':'当差一次，季末就有工钱。')};
}
function canPair(){
 if(!state.life.job)return false;
 const c=state.life,m=offices[c.job].mentor,b=bondOf(m);
 return !b.betrayed&&b.step!==4&&b.like>=0&&npcAlive(m);
}
function sideOffer(){
 const c=state.life,j=working(),o=offices[c.job],work=dailyWork[c.job],m=o.mentor,name=correspondents[m][0];
 const pair=canPair(),returning=j.partner&&pair;
 const options=[move('自己做，拿 3 钱','用 1 次行动，当场收钱。','散工时，东家把三枚钱推到你手边。你逐枚收好，带回了值房。',{money:3})];
 if(pair)options.push(returning?
  move('和'+name+'一块做，拿 2 钱','上回搭过手，这回不花行动次数。',name+'已经做完了一半。两人手脚快，赶在点卯前就交了工。你分到两钱，今日照常当差。',{money:2},{free:true}):
  move('分一半活给'+name+'，自己拿 1 钱','用 1 次行动。好感加 2，下季合作不花行动次数。','你把两枚钱给了'+name+'，自己留下一枚。“下回我先来，赶在点卯以前，咱们就能把活干完。”',{money:1,[m]:2},{partnerWork:true}));
 return episode(work[1],work[5]+'这季只能接一份私活。'+(!pair?name+'眼下不愿跟你搭伙。':''),options,pair?m:null,o.place);
}
function closeWarnings(){
 const c=state.life,items=[];
 if(crossingWarning())items.push(crossingWarning());
 for(const [id,b] of Object.entries(c.bonds))if(b.step===2&&b.due<=c.s)items.push('将错过和'+correspondents[id][0]+'的约定。');
 if(letterKey())items.push('还有信没回。');
 if(c.job&&c.watch>=(c.perks.nerve?8:6)&&!c.stock.wax)items.push('管事会扣下工钱，上司认可减 1。');
 return items.join('');
}
function appointment(id){
 const j=state.life.jobs[id],c=state.life;
 const goals=[
  [2,2,0],[4,5,2],[6,8,5]
 ][j.level];
 if(!goals)return [];
 return [['当差',shiftsDone(j),goals[0]],['手艺',j.skill,goals[1]],['上司认可',c.standing,goals[2]]].filter(a=>a[1]<a[2]).map(([name,n,t])=>name+' '+n+'/'+t);
}
function recordChange(effect){
 const c=state.life;
 for(const [k,n] of Object.entries(effect)){
  if(statNames[k])c[k]=Math.max(0,c[k]+n);
  else if(correspondents[k]){
   const b=c.bonds[k]??={step:0,like:0};
   b.like+=n;
   if(mainCast.includes(k))updateRelation(k,{trust:n});
  }else c.flags[k]=n;
 }
}
function statusDelta(start){
 const c=state.life,parts=[];
 const change=(name,n)=>{if(n)parts.push(name+' '+(n>0?'+':'')+n)};
 for(const k of Object.keys(statNames))change(statNames[k],c[k]-start[k]);
 for(const id of Object.keys(c.bonds))change(correspondents[id][0]+'好感',bondOf(id).like-(start.bonds[id]?.like||0));
 for(const id of officeKeys)change(offices[id].art,c.jobs[id].skill-start.jobs[id].skill);
 return parts.join('　');
}
const move=(title,hint,text,fx={},special={})=>({title,hint,text,fx,...special});
const episode=(title,body,options,face,background)=>({title,body,options,face,background});
const business=(title,extra={})=>({title, ...extra});
const careerActions={
 ink:['替百姓验契书，查被人改过的账','去女学教姑娘们读书写字'],
 herb:['出宫行医，给穷人看病','留在宫中，替御药房查验药材'],
 tide:['自己开船行，靠摆渡挣钱','押送官粮，查谁倒卖赈灾米'],
 seal:['带队巡夜，盘查进出宫门的人','替内廷传旨，核对诏书上的人名']
};
const firstOfficeMemory={
 ink:'罗绾青把砚台挪到你左手边。“你姐姐坐过这张桌。你来摸摸底下。”桌沿下凿了个浅窝，恰好搁得下一支笔。小时候怕你偷画花脸，她总这么藏笔。',
 herb:'季沉香让你认晒架上的药。你闻见一股橘子香，脱口叫了声姐。季沉香回过头，手里正剥着橘子。“她也这么晾。肉给我，皮留着给妹妹治晕船。”',
 tide:'邱照野给你挑了根短篙。“你们家倒有意思。一个晕船，一个来水上讨活。”你说晕船的就是你。他愣了一下。“你姐每回找我要橘子皮，都说是自己用。”',
 seal:'严无咎递给你一盏灯。灯柄上缠着旧布，摸到一处硬疙瘩，你一挑，果然是颗豆子。姐姐怕值夜犯困，每熬过一更，就拆一颗吃。还剩两颗。'
};
const jobGuide={
 ink:['查账抄书','跟罗绾青学辨墨，查谁改过账。'],
 herb:['配药救人','跟季沉香学医，查船工为何不敢报姓名。'],
 tide:['查船验粮','跟邱照野查船，找当年运粮的船工。'],
 seal:['守夜看门','跟严无咎巡夜，查谁借走了宫门钥匙。']
};
// Each courtship records the answer that person heard and the future the two chose.
const courtships={
 luo:{
  age:31,place:'paper',first:'陪罗绾青试染布',invite:'绾青留了两条没染的帕子，问你歇工后来不来。她一手拎着染桶，袖口蓝了一圈。',
  dates:[
   ['跟她赌一条蓝帕','你猜得浅了。她把帕子拧得半干，系在你腕上。“明天还我。别洗，我要看看你戴过是什么颜色。”','蓝帕'],
   ['替她卷袖子，一起搅染缸','你把她的袖子卷过肘弯。她先往门外瞧。绣娘们忙着收梭，没人看她。她把另一只袖子也递给你：“劳驾。两边得一般高。”','卷袖']
  ],
  reply:['她抖开那条蓝帕。一角分明绣了你的姓。','她今日穿了窄袖，伸手给你看。“省得你总替我操心。”'],
  yes:'“人家订布，我收三成订钱，怕人反悔。你约我，空口就成。”她把腰间的算盘解下来放到一旁。“你呢？愿不愿意也信我一回？”',
  sign:'把两人的帕子并排晾在院里',public:'收布的人认得你的姓，冲她挑眉。绾青把竹竿往太阳底下挪了一寸，任她们瞧。',
  hide:'约好等织房落锁后再见',secret:'最后一台机子住了声，她才抽开门闩。屋里摆着两碗撒过葱花的面，你那碗的鸡蛋沉在底下。',
  future:'看一间能放下染缸的屋子',plan:'东窗下太窄，染缸搬不进来。你们量了两回，决定把靠窗的床板锯短一截。她拿炭条把两人的名字写在床板底下。“过些年换床，谁掀开谁知道。”',
  revisit:'跟她收晾好的布',again:'风起得急，她抱起布头，你兜住布尾。两个人隔着一床靛蓝的被面，同时笑出了声。',
  leave:'她把你的帕子洗过，熨好，亲手送来。那一角绣的姓还在。她说拆了容易留洞。',
  end:['蓝帕过窗','春雨下得紧，你收起半院子蓝布。绾青在屋里喊：“少一条！”最后一条还系在你的手腕上。']
 },
 qiu:{
  age:30,place:'wharf',first:'和邱照野划船听早市',invite:'邱照野把一条空船拴在茶棚后头。“不送人，不拉米。今天下水，想去哪儿都由你。”',
  dates:[
   ['让他掌舵，我买两碗馄饨','你提着馄饨跳上船，汤泼了他半只鞋。他舔舔溅到手上的汤。“还成，没白烫。”一路把船撑得比走路还慢。','瓷碗'],
   ['掌一次舵，请他坐船头','他才坐稳，船头就啃了岸。邱照野没来抢篙，只把靴子脱了，拿鞋底替你垫住。“再试。”','船篙']
  ],
  reply:['他把两只瓷碗倒扣在船板上。“还去那家？我这回穿了草鞋。”','上回蹭破的地方补好了。他特意让出船尾，等你上去。'],
  yes:'“我送过半条河的人。船一靠岸，人就散了。”他用脚勾住快要滑下水的缆绳。“你下回肯不肯等我拴好船？我也想上岸同你走走。”',
  sign:'跟他牵手走过码头',public:'船娘隔着水问留几只碗。他举起两根指头，见你望他，悄悄又添了一根。“一碗汤，分着喝。”',
  hide:'搭末班空船，避开熟人',secret:'他把船泊进芦苇后头，舱里放着厚毡。你们躺着数横过船篷的雨线，谁也没催谁回岸。',
  future:'商量往后一起跑哪段水路',plan:'他沿图点出三处险滩，问你挑哪条水路。你偏指了条窄岔。他想了一阵，说那边船小，人倒能日日回家。第二天卖大船的牙人再来，他摆摆手，没让人上船。',
  revisit:'搭他的船去买鲜鱼',again:'回程落了雨，鱼贩送的荷叶小了一圈。你们把头挤在一处，叫一条鱼占去了半把伞。',
  leave:'他把你常坐的那块船板擦过，一句话没问。第二天你的东西便送了回来，外头裹着一层怕潮的桐油纸。',
  end:['两个人的水路','后舱多钉了一只碗架。头一夜风浪大，两只碗叮叮地碰。你听醒了要去隔开，他牵住你，说让它们响，听着热闹。']
 },
 rong:{
  age:27,place:'court',first:'邀容砚秋去听一折戏',invite:'容砚秋取下腰牌压住门帖。“有人说我坐着也像在当差。”戏台那边锣已响过一遍。她第一次问你，散值后有没有空。',
  dates:[
   ['坐进前排，把好座留给她','戏唱到半折，她跟着学了一句。收声的时候先看你。“笑什么？你倒唱给我听听。”','戏票'],
   ['同她绕到后台听鼓','鼓点从薄墙里一阵阵传来。她在你手背上敲出最后两下，问你知不知道，这就叫作散场。','鼓点']
  ],
  reply:['她把那张只剩半边的戏票压在灯下，上面添了一个小小的座号。','她还是敲两下。这回偏要等你把手递过去，才肯敲完。'],
  yes:'“你那天在门口等我，门房没收你的帖吧？”你说没有。她把今晚那张门帖翻过来，背面是她亲笔留的两个座。“这一回我请你。以后也想请。”',
  sign:'散值时，当着众人去接她',public:'门房替她掀帘，问是公事私事。她拿下头上的冠，递到你手里。“私事，等不得。”',
  hide:'只在散戏后等她',secret:'一折戏散尽，长廊空了，她才从小门出来。你给她戴上一朵戏班丢下的绢花。她让你看一眼，便收进了袖子。',
  future:'陪她把歇业的小戏园租下来',plan:'租契要写掌事的人。她把笔推给你，又轻轻握回来。“这个名字，我自己来。”她签了一个从没用在公文上的小字。',
  revisit:'替她挑休沐那日的戏',again:'戏里管门的喊错了一个姓。别人没笑，砚秋先笑，笑完把手里的戏单卷紧了。“喊错一个字，有人进得来，有人就出去了。”回去的路上她学那句，你总算听出了不同。',
  leave:'她将戏票还你，说下回遇见各买各的座。你走到门后，才听见她对自己说：“也好。”',
  end:['戏散以后','戏园开门那天，容砚秋进门还习惯性摸了摸腰牌。腰间只有你系上的一串瓜子袋。她抓了一把，分你一半。']
 },
 yan:{
  age:31,place:'tower',first:'随严无咎听城里的更声',invite:'严无咎把沉重的钥匙串交给下一班掌钥使，一圈青印留在腕子上。他在楼梯上摆了一大一小两盏灯。“楼高，怕么？”你说有一点。他把大灯留给你，自己先走了一级。',
  dates:[
   ['站他旁边，试着报一更','你敲快了一下。他拿自己的梆子敲慢一下，正好补齐。“今晚上，两个人算一个更夫。”','更梆'],
   ['把热栗子分他一半','手忙着剥栗子，两个人都错过了远处那声响。严无咎望了你一会儿，竟说：“漏了一声，也有漏一声的好。”','栗子']
  ],
  reply:['他递过更梆，柄上新缠了细布，粗细刚好够你攥住。','楼梯转角搁着一小碗栗子，全剥好了，蒙着块干净的布。'],
  yes:'“从前收了钥匙，我就得关门。有人在门外头叫，也开不得。”他侧身把楼梯让出来。“今儿我歇了值。你几时来都成，我想给你留着门。”',
  sign:'当面告诉同值的人，以后两人一起走',public:'接班的人来得早。严无咎把两盏灯并在案上，让对方看清。“往后我歇值，有急事到她那里找。”',
  hide:'把约会留在交更后的空楼',secret:'他等脚步声下了最后一级台阶才开口，问你冷不冷。你说冷。他把袖口翻过来，给你捂住两根手指。',
  future:'替他在城边挑个不用守夜的住处',plan:'屋后的竹叶被风吹得响。他站了许久，说夜里听得见这声，兴许就能睡着。你上前摘了一片叶子，夹在租帖里。',
  revisit:'给他送一盏热茶',again:'他放下茶碗，远处的梆子响过三遍。“难得啊。”你问难得什么。“听着它响，哪儿也不用去。”',
  leave:'他送到楼梯口便收住脚。你下了半层，听见他摸钥匙的响动，又听见他把钥匙搁下。“这门天亮才关。你慢慢走。”',
  end:['一觉天明','第一晚谁也没去报更。竹影挨着窗走过大半夜，严无咎终于睡熟。第二天是你被叫卖声吵醒，他还翻身冲着墙。']
 }
};
// A later visit lets the player help with something the lover personally wants.
const loveKeepsakes={
 luo:{ask:'绾青翻出娘年轻时织坏的一段布。匹头只够做一样东西，她拿不定主意。',options:[
  ['和她把旧布改成枕套','枕面短了两寸。绾青找来一条蓝边接上，晚上靠着试了试。“我娘手再紧，也没想过歪布能这么用。”','拼着蓝边的枕套'],
  ['把旧布裱起来，留住她娘的针脚','木框钉到一半，绾青忽然喊停。她把布翻了个面。“摆这边。我娘刚学着收针，乱线都藏在背后了。”','反面朝外的旧布']
 ]},
 qiu:{ask:'照野从船底摸出一块小木牌。小时候他跟哥哥合刻过一个“顺”，他刻右边，少了一横，硬说这样船才跑得快。他问你，留在船上还是带回家。',options:[
  ['替他把旧船名钉回船头','你扶着木牌，他落了三锤。有人问那歪字念什么，他迎着风大声念了一遍。这次谁笑他也没改。','钉回船头的旧名牌'],
  ['穿根绳，让他随身带着旧船名','穿绳用的是粗针。他用指甲一点点拨松绳头，正好够你打个结。木牌贴着胸口，走起路来闷闷地响。','贴身带着的小木牌']
 ]},
 rong:{ask:'砚秋写了半折戏。戏里一个看门人明明认得来客，偏把来客的姓喊错，放人走了。戏班今晚要试新本，她把纸折了两折，一直没递出去。',options:[
  ['坐在后排，听她亲自念完','头一句念得太轻，连你都没听清。容砚秋朝你望了一眼，从头重来。这回末排卖瓜子的也停了手。','那半折戏的首演'],
  ['留下来，先做她一个人的听众','你把门掩上，找了只倒扣的筐当座。她一个人分饰两个角，第二遍才念到好笑处，你已经笑得站不起来。','只念给你听的戏本']
 ]},
 yan:{ask:'严无咎请你尝一口寿面，汤都冷了才说今日是他生辰。从前他和弟弟生辰挨得近，母亲总一锅下两碗。他吃惯了让弟弟先挑，轮到自己，竟叫不出想吃的浇头。',options:[
  ['陪他重煮一碗，让他挑浇头','他说酱瓜丝。你追问还要什么。他在灶边站了半晌，小声补一句：“搁两个蛋。”一个荷包蛋煮散了，他捞的偏是那一个。','放着双蛋的寿面'],
  ['挨桌问哪家点心最好，给他买一块','老摊主问买给几岁娃娃。你回头看他，他还认真伸出手，叫你猜。摊主笑得手抖，切给他顿时厚了一倍。','那块切厚了的寿糕']
 ]}
};
function intimacy(id){return typeof romanceIntimacy==='function'?romanceIntimacy(id):Math.max(0,bondOf(id).like)}
function loveEntry(id){return state.life.loves?.[id]||{}}
function isLover(id){return ['private','public'].includes(loveEntry(id).stage)}
function loveOpen(id){return Object.hasOwn(courtships,id)&&npcAlive(id)&&!bondOf(id).betrayed&&bondOf(id).step!==4}
function datingOthers(id){return Object.keys(courtships).filter(k=>k!==id&&isLover(k)&&loveOpen(k))}
function loveStatus(id){
 const r=loveEntry(id);
 if(!npcAlive(id))return '留在旧日的情意';
 if(!loveOpen(id))return '两人已有芥蒂';
 if(state.life.easy&&typeof romanceRead==='function'&&romanceRead(id).tension)return '有一段话还没说开';
 if(secretPairs().some(q=>q.hurt===id))return '等你把私会的事讲清';
 if(r.stage==='left')return '已经分开';
 if(r.stage==='friend')return '约好只做朋友';
 if(secretPairs().some(q=>q.first===id&&q.waiting))return '已知情 · 等你答复';
 if(secretPairs().some(q=>q.first===id))return '尚不知情 · '+(r.plan?'已约定将来':'恋人');
 if(r.open&&isLover(id))return '彼此知情，可各自相恋'+(r.plan?' · 已约定将来':'');
 if(isLover(id))return (r.low?'公开交往，私下相见':r.stage==='private'?'秘密交往':'公开交往')+(r.plan?' · 已约定将来':'');
 return r.stage==='met'?'暧昧中':'可以相邀';
}
function loveDecision(id){const d=state.life.easy&&typeof progressiveLoveDecision==='function'?progressiveLoveDecision(id):classicLoveDecision(id);
 return typeof addThreadOption==='function'?addThreadOption(id,d):d;}
function classicLoveDecision(id){
 const c=state.life,r=loveEntry(id),t=courtships[id],name=correspondents[id][0],others=datingOthers(id),other=others[0],who=other&&correspondents[other][0];
 const conflict=secretPairs().find(q=>q.first===id),season=dateName(c.s);
 const option=(act,title,hint,body,fx={})=>move(title,hint,body,!isLover(id)&&['public','private','open','affair','replace'].includes(act)?{[id]:1}:fx,{loveAct:act});
 const show=(title,body,options)=>episode(title,(r.stage?'亲密度 '+intimacy(id)+' · '+loveStatus(id)+'\n':'')+body,options,id,venues[t.place][1]);
 if(conflict?.hurt===id){
  const third=correspondents[conflict.with][0];
  return show('和'+name+'谈清那次私会','关于你和'+third+'的私约，'+name+'想听你答一句。\n'+personalScenes[id][6],[
   ...(conflict.trusted&&!conflict.resumed?[option('wait','请'+name+'再给我一点时间','事发前亲密度已到 4。保留两段关系，暂不定去留。',name+'看着你，慢慢把椅子往旁边挪了一点。“好。今夜不谈这个。饭总要吃的。”')]:[]),
   option('open','请两人坐下来，商量继续交往','两段恋情都保留。先前隐瞒留下的嫌隙仍在。',name+'没有立即答应。隔天，三人约在茶棚，把各自愿意的事一件件讲明。'+third+'说：“谁要走，就亲口说。谁留下，也别再猜了。”'),
   option('choose','与'+third+'分开，继续和'+name+'交往','两段关系都会收到你的答复。','你把两封信分别送去。'+name+'看着你：“只这一回。下次有了旁的心思，你来亲口说。”'),
   option('part','和'+name+'好好分手','与'+third+'的关系继续。',t.leave)
  ]);
 }
 if(!r.stage||r.stage==='friend'||r.stage==='left'){
  const back=r.stage==='left'||r.stage==='friend';
  return show(t.first,(back?'上一次说过的话，你们都记得。这次愿不愿意重来，先从一场相邀说起。\n':'')+t.invite,t.dates.map(([title,body],i)=>option('date'+i,title,'赴约 1 次 · 亲密度加 1',body,{[id]:1})));
 }
 if(r.stage==='met'&&intimacy(id)<1)return show('再给彼此一点时间',name+'听完你的话，望着窗外。“你说的事，容我想一想。今天陪我走走吧。”',[option('flirt',t.revisit,'亲密度加 1。到 1 后能表明心意。',t.again,{[id]:1}),option('friend','只做朋友','以后仍可再约。','你们在街口道了别。')]);
 if(r.stage==='met'){
  const begin=t.reply[r.memory]+t.yes;
  const names=others.map(k=>correspondents[k][0]).join('、');
  const choices=[];
  if(!other){
   choices.push(option('public',t.sign,'两人确认心意，熟人会知道。',t.public),option('private',t.hide,'两人确认心意，保留秘密。',t.secret));
  }else if(!secretPairs().length){
   choices.push(option('open','告诉'+names+'，我也想和'+name+'交往','分别问过每个人，再决定。大家都知道这段关系，外人不会收到消息。','你先去找'+names+'，把心里的打算摊开讲。隔了几日，才把答复带给'+name+'。'+({luo:'绾青把叠到一半的帕子搁下。“我介意的是人家比我先知道。往后有话，先来我这里说。”',qiu:'邱照野给你让出船头。“你哪天来，提前同我讲。我好留一条船，也好留一盏灯。”',rong:'容砚秋把两张戏票拿给你挑。“你的日子你自己排。答应陪我看这一折，就陪我看完。”',yan:'严无咎把两盏灯拨亮。“人各有心。你来，我开门。若改了主意，也亲口同我讲。”',ji:'沉香听完，把两只碗都翻过来。“都知道，便好。别叫我把药吃错了，还以为是糖。”',mei:'小满放下手里的绣样。“我想见你就会来约。若你那日另有约，照实讲。”',bo:'柏应时提笔记下你歇值的日子。“哪天得空，咱们一块儿吃糕。也给人家留些日子。”',du:'晚汀将另一条船推离码头。“各有各的水路。你上我的船，就陪我看这一程。”',pei:'令仪合拢棋盒。“你来见我是自己挑的，见旁人也该自己挑。只别把我瞒在棋盘外头。”',xu:'许望舒听你说完，又复述了一遍。“我怕记错了。你们都愿意，那我也愿意。”',shao:'明珠翻开空账页，看你紧张，忍不住笑。“我不记这个账。我只问，到底还有哪一天归我？”',wen:'闻照把灯挑亮，仔细看你把话说完。“我只怕最后一个知道。你亲自来，我信你。”',shen:'沈既白听你说完，许久才答：“你告诉我的，和告诉他们的一样么？”你点头。他这才往旁边让出一个座。',lu:'含章摸了摸后脑。“我倒有些吃味。可我还想和你去放鹞。你应给我的日子，别叫我白等就成。”',he:'行舟把茶给你续满。“别人的那份我不去问。答应我的那顿饭，可得趁热回来吃。”'})[id]));
  }
  if(other){
   choices.push(option('affair','瞒着'+(others.length>1?'其他恋人':who)+'，和'+name+'私会','对方知道你有恋人。公开露面、坦白或被撞见会泄露私情。','你说了'+names+'的名字。窗外的脚步声近了，你们不约而同松开了手。那人走远了，你的手又被轻轻握住。\n'+t.secret));
   choices.push(option('replace','结束'+(others.length>1?'原有的所有恋情':'和'+who+'的恋情')+'，只和'+name+'交往','先向'+names+'道别，原先的相伴之约也会取消。','你把留在'+who+'那里的东西取了回来。包袱里多了一把伞。出门时还晴着，走到巷口，落了雨。\n'+t.public));
  }
  choices.push(option('flirt',t.revisit+'，先不定关系','继续暧昧，也能约别人。下回仍可回应心意。',t.again,{[id]:1}));
  choices.push(option('friend','只做朋友，把话说明白','照常拜访，以后也可重新相约。','你把杯子往桌子中间推。“往后还是做朋友吧。”'+name+'点头，喝了你斟的这一杯。'));
  return show('回应'+name+'的心意',begin,choices);
 }
 const choices=[];
 const keepsake=loveKeepsakes[id],offer=r.visits>0&&r.kept==null;
 if(r.sharedMemory)choices.push(option('answer',personalReplies[id][0],'回应上次谈起的往事，亲密度加 1。',personalReplies[id][1],{[id]:1}));
 if(offer)keepsake.options.forEach(([title,body],i)=>choices.push(option('keep'+i,title,'和'+name+'一起决定，往后相见还会提起。',body,{[id]:1})));
 if(!r.plan)choices.push({...option('plan',t.future,'定下住处，亲密度加 1。满一年且亲密度到 3 可相伴离宫。',t.plan,{[id]:1}),locked:intimacy(id)<2?'亲密度要到 2，先约会或帮忙。':''});
 if(intimacy(id)>=4&&!r.confided)choices.unshift(option('confide',personalScenes[id][3],'亲密度到 4，愿意说起往事。',personalScenes[id][4],{[id]:1}));
 if(r.stage==='private'){
  let hint='熟人从今天起知道你们的关系。';
  if(secretPairs().some(q=>q.with===id))hint+='季末，先前被瞒着的恋人会知道。';
  choices.push(option('public',t.sign,hint,t.public));
 }
 if(r.stage==='public'&&!r.low)choices.push(option('quiet','约好往后单独见面','熟人仍知道你们交往，今后见面会低调些。',t.secret));
 if(conflict?.waiting)choices.push(option('resume','继续谈上回的私情','把先前搁下的事说清楚。',name+'放下了筷子。“我等你这句话很久了。”'));
 else if(conflict?.first===id&&!conflict.hurt)choices.push(option('tell','亲口告诉'+name+'，我还在见'+correspondents[conflict.with][0],'对方现在就会问你往后如何相处。','你没有等旁人传话，自己把那个人的名字说了出来。'+name+'放下手里的东西。“既然来了，就坐下把话说完。”'));
 choices.push(option('meet',t.revisit,secretPairs().some(q=>q.with===id)&&r.visits?'亲密度加 1。老地方再见，有四分之一机会被撞见。':'用 1 次行动，亲密度加 1。',(r.kept!=null?name+'又说起'+keepsake.options[r.kept][2]+'。\n':'')+t.again,{[id]:1}));
 choices.push(option('part','告诉'+name+'，我们分开吧','结束恋爱和两人的将来之约。',t.leave));
 return show('见'+name,r.sharedMemory?personalScenes[id][5]+(offer?'\n'+keepsake.ask:''):(offer?keepsake.ask:r.plan?'你们约好了往后的住处。':t.reply[r.memory]),choices);
}
function recordLove(id,act,notes){return recordClassicLove(id,act,notes)}
function recordClassicLove(id,act,notes){
 const c=state.life,r=(c.loves??={})[id]??={};
 const other=datingOthers(id)[0];
 const leave=k=>{const old=c.loves[k];if(old.romance?.story?.pending?.part==='call')delete old.romance.story.pending;old.stage='left';delete old.plan;old.last=c.s;delete old.low;delete old.open};
 c.lastLove=id;c.lastTalk=id;r.last=c.s;if(c.invitedLove===id)delete c.invitedLove;
 if(act.startsWith('date')){r.stage='met';r.memory=Number(act.slice(-1));delete r.plan;delete r.low;return}
 if(act==='wait'){
  const q=secretPairs().find(q=>q.hurt===id);q.waiting=true;delete q.hurt;delete q.due;storeSecrets(secretPairs());
 }
 if(act==='confide'){r.confided=true;r.sharedMemory=true}
 if(act==='answer'){r.answered=true;delete r.sharedMemory}
 if(act==='part')delete r.sharedMemory;
 if(act==='replace'){
  for(const k of datingOthers(id))leave(k);
  r.stage='public';storeSecrets([]);return
 }
 if(act==='open'){
  if(!isLover(id))r.stage='private';
  const pairs=secretPairs(),q=pairs.find(q=>q.hurt===id);
  r.open=true;
  if(q){
   c.loves[q.with].open=true;recordChange({[id]:q.trusted?1:2});
   storeSecrets(pairs.filter(p=>p!==q));
  }else for(const k of datingOthers(id))c.loves[k].open=true;
  return;
 }
 if(act==='affair'){
  r.stage='private';
  storeSecrets([...secretPairs(),...datingOthers(id).map(first=>({first,with:id}))]);return
 }
 if(act==='public'){
  r.stage='public';delete r.low;
  for(const q of secretPairs())if(q.with===id&&!q.waiting)q.due=c.s;
 }
 if(act==='private')r.stage='private';
 if(act==='meet'){
  r.visits=(r.visits||0)+1;
  const q=secretPairs().find(q=>q.with===id&&!q.hurt&&!q.waiting&&q.due==null);
  if(q&&r.visits>1&&Math.random()<0.25){
   notes.push('隔扇外传来一声熟悉的咳嗽。你追到街上，只看见茶摊上搁着一杯没喝过的茶。');
   revealLove(notes,q.first,id);
  }
 }
 if(act==='keep0'||act==='keep1')r.kept=Number(act.slice(-1));
 if(act==='quiet')r.low=true;
 if(act==='friend')r.stage='friend';
 if(act==='plan')r.plan=true;
 if(act==='resume'){
  const q=secretPairs().find(q=>q.first===id&&q.waiting);delete q.waiting;q.hurt=id;q.resumed=true;storeSecrets(secretPairs());
 }
 if(act==='tell')revealLove(notes,id);
 if(act==='part'){
  for(const q of secretPairs())if(q.due!=null&&[q.first,q.with].includes(id))revealLove(notes,q.first,q.with);
  leave(id);storeSecrets(secretPairs());
 }
 if(act==='choose'){
  const q=secretPairs().find(q=>q.hurt===id);
  leave(q.with);recordChange({[id]:q.trusted?1:2});storeSecrets(secretPairs());
 }
}
function loveEndAllowed(id){
 const c=state.life,other=datingOthers(id)[0];
 return isLover(id)&&loveOpen(id)&&loveEntry(id).plan&&intimacy(id)>=(c.romanceVersion?6:3)&&!(typeof romanceRead==='function'&&romanceRead(id).tension)&&!secretPairs().some(q=>q.hurt||q.waiting)&&!(c.crossing?.id===id&&c.crossing.plan==='run')&&(!other||c.quarrel?.due==null);
}
function loveAfter(id,chosen){
 const c=state.life,r=loveEntry(id),name=correspondents[id][0];
 if(!r.stage)return '';
 if(!npcAlive(id))return '你收好当年相约的旧物，'+name+'已经回不来了。';
 if(!loveOpen(id))return '旧事伤了情分，'+name+'和你各自走了。';
 if(r.stage==='left')return '那一回谈过分手，你和'+name+'再没以恋人的身份相见。';
 if(r.stage==='friend')return '你与'+name+'说好只做朋友。';
 if(r.stage==='met')return '偶有书信，'+name+'还会提起那回'+courtships[id].dates[r.memory][2]+'的事。';
 if(chosen===id)return (r.answered?personalScenes[id][7]:'')+(r.kept!=null?'你们还记得'+loveKeepsakes[id].options[r.kept][2]+'。':'两人兑现了相伴的约定。');
 if(secretPairs().some(q=>q.hurt===id))return '当年那场私会被人知道，'+name+'一直在等你的答复。';
 if(chosen&&r.open&&!secretPairs().some(q=>q.first===id||q.with===id))return name+'知道你往哪儿去。你们约好安顿下来就见面，旧日的情意仍在。';
 if(chosen)return '临行前，你将决定亲口告诉了'+name+'，两人的往来止于这一次道别。';
 return r.stage==='public'?'往后'+name+'捎来的信，依旧大大方方署着名字。':'往后'+name+'送来的信，依旧只留两人才懂的暗记。';
}

function lifeDecision(key){
 const c=state.life,[type,id]=key.split(':'),f=c.flags;
 const job=offices[c.job],j=working();
 if(type==='rumor')return rumorDecision(id);
 if(type==='trouble'||type==='errand-trouble')return troubleDecision(id);
 if(type==='intimate')return incomingDecision(id);
 if(type==='court')return courtDecision(id);
 if(type==='register')return registrationDecision();
 if(type==='arc')return arcDecision(id);
 if(type==='reckoning')return reckonDecision();
 if(type==='family')return familyDecision(id);
 if(type==='encounter')return taskEncounterDecision(id);
 if(type==='favor')return romanceMotiveDecision(id);
 if(type==='authority')return authorityDecision(id);
 if(type==='feud')return rivalryDecision(id);
 if(type==='love')return loveDecision(id);
 if(type==='companion')return companionDecision();
 if(type==='season'&&c.extended)return laterSeason();
 if(type==='withdraw')return episode('千钧一发',crossingWarning(),[move('赶去解下行李，劝人留下','收回先前的许诺。',crossingStories[id].stay,{people:1})],id,'ferry');
 if(type==='hearing'){
  const d=hearing(id);
  if(id==='print')d.options.push(move('听罗母说完，放弃追查假指印','除非自己查明姐姐死因，否则错过第二冬验印。','你给火盆添了块炭。她把拓片收了回去。这几个月她替人领这笔钱，头一次有人问她，夜里一个人走回去怕不怕。',{quiet:1,people:1},{decline:true}));
  if(id==='stamp')d.options.push(move('放棺材铺的人走，不再查验','不参与这次查验。','那口棺材在门下磕了一下。你坐回桌前，碗里的面已经坨了。你把筷子洗干净，再去添了一点热汤。',{quiet:1,watch:-1},{decline:true}));
  return d;
 }
 if(type==='petition')return petitionDecision(id);
 if(type==='thread')return followUp(id);
 if(type==='venture')return ventureDecision(id);
 if(type==='errand')return errandDecision();
 if(type==='passage')return crossingDecision(id);
 if(type==='letter')return letterDecision(id);
 if(type==='skip'){
  const due=Object.keys(c.bonds).filter(who=>bondOf(who).due===c.s&&bondOf(who).step===2);
  return episode('就此过季？','本季还可行动 '+(4-c.used)+' 次。'+(!c.worked&&!c.stock.letter?'这季还没当差，现在跳过就领不到工钱。':'')+(due.length?'尚未赴约：'+due.map(x=>correspondents[x][0]).join('、')+'。':'')+(letterKey()?'有一封信还没回。':''),[move('放弃剩下的行动，直接过季','放弃余下行动，去看季末风波。','一阵风吹过，值房墙上那张纸历又薄了几页。')],c.face,c.background)
 }
 if(type==='first')return episode('谁替姐姐领了钱？','“大清早才领过，换身孝衣又来一趟？”账房拿笔杆敲敲那枚湿手印。\n姐姐割麦时削掉过一小块指肚。印上，恰恰缺了那一角。\n后门吱呀一响。有个妇人抱着钱袋往外走。账房忽然压低了声，推过来三枚钱。“拿去给你姐烧点纸。别嚷。”',[
  move('当众按下指印，证明领钱的不是我','账房不能再说你冒领，但会留下你的指印。','“您再瞧瞧，我这手上可有疤？”你往簿上一按。两个红印挨在一起，一圆，一缺。身后有人笑出了声。\n账房忙去撕那一页。容砚秋按住纸角。“公家的账，也由得你撕？”',{standing:1,ownPrint:1}),
  move('趁印泥没干，用袖口留下指印','悄悄留个印样，以后能查是谁按的。','你袖子一拖，把湿印沾了下来。红印正中还落着个针尖大的白点。\n“这袖子脏了，回去洗洗。”容砚秋当着账房的面替你挽起袖口。走到廊下，她才松开手。“这几日别沾水。”',{trace:1,stain:1}),
  move('收下三钱，跟踪拿钱离开的妇人','能看见钱给了谁，账房也会盯上你。','你跟到巷尾。妇人把钱倒在门槛上，叫一个女孩分。女孩数出三枚，包进纸里，歪歪扭扭写了个姓。门边已摆了十几包。\n“这一包给谁？”你问。女孩仰头看你：“你姐姐没跟你说吗？”',{money:3,watch:1,trail:1})
 ],'rong','arrival');
 if(type==='job'){
  const why=f.trail?'女孩被人叫进了屋。你折回外院，问容砚秋：“拿钱的妇人，您认不认得？”':f.stain?'你指指袖口，问容砚秋：“能不能让我再看看她上个月的手印？”':'账房收了手。你问容砚秋：“能不能让我看看，她上个月来过没有？”';
  const body=c.easy&&!c.job?'容砚秋把四张招工帖推给你。“选一份吧。每季当一回差，能领两钱。做满两回，升了职，就能接外头的活了。”':c.job?'调去别处能学另一门手艺。原来的资历和线索都保留，日后还能调回来。'+(c.temporary||c.perks.nerve>=2&&!c.acted.transfer?'这次换差事不占行动。':'换差事占一次行动。'):why+'\n管外院的容砚秋把账簿往身后一收。“你再问下去，今晚他们就能换掉这页账。”她用袖里的铜钥匙在封账的蜡上压了一下。两短一长，像个歪了的山字。她把四张招工帖推过来。\n“你姐姐给粮船记账，这四处都有人认得她。外人来问，谁肯说？你来当差，他们就得跟你说话了。”';
  return episode(c.job?'想调到哪里当差？':c.easy?'想做哪份差事？以后能换':'留在宫里，从哪儿查起？',body,officeKeys.filter(k=>k!==c.job).map(k=>{
   const o=offices[k],j=c.jobs[k];
   const [what,who]=jobGuide[k];
   return move('去'+o.name+what,c.easy?'日常'+dailyWork[k][0]+'，升职后能'+dailyWork[k][1]+'。':who+(j.skill?' 你已有'+o.art+'基础。':''),'你领了腰牌，往后在'+o.name+'做'+o.titles[j.level]+'。'+(shiftsDone(j)?'你原来的工簿还在，接着上回的进度做。':correspondents[o.mentor][0]+'带你认了地方。')+(c.job?'':'\n'+firstOfficeMemory[k]),{},{job:k,free:!c.job});
  }),'rong','arrival');
 }
 if(type==='shift'){
  const w=dailyWork[c.job],n=j.shifts||0;
  const later={
   ink:['晚风翻动书页。你用一枚旧钱压住纸角，刚好露出一行新墨。','收笔时，窗外几个等着取书的孩子正拿树枝在地上临你的字。','库房送来一沓旧纸。你裁去虫眼，替同屋装订了一本小册子。'],
   herb:['你把苦药放进最小的纸包。来取药的孩子一眼瞧见了，松了口气。','药研子滚了一晌。散值时，你摘下发簪，发梢也沾着薄荷的凉意。','你在药柜前数着抽屉。有人喊了声陈皮，你闭着眼也摸得着。'],
   tide:['船家隔着芦苇喊袋数。你把最后一笔记完，他的船才慢慢露出头来。','你捡起一只落在栈桥上的小鞋。下一船靠岸，果然有人光着一只脚来找。','卸完最后一担米，儿时背过的数数歌忽然又想起来了。'],
   seal:['你提灯照到一双毛茸茸的脚。巡了一圈回来，猫已睡在灯下。','收灯时，两盏灯油用得一样多。值门的老头把它们并在一处，点点头。','你替夜归的人照了半程路。那人过了角门，才回头冲你摆手。']
  };
  const trade=tradeScenes[c.job][j.route];
  const text=trade?trade[1+n%2]:n<3?w[2+n]:later[c.job][(n-3)%3];
  return episode(job.name+'当差','',[move(currentTask()+'当差','用 1 次行动',text,{},{shift:true})],null,job.place);
 }
 if(type==='side')return sideOffer();
 if(type==='run')return runDecision(id);
 if(type==='round')return seniorDuty();
 if(type==='work'){
  const a=job.cases[j.done];
  if(a)return episode(a[0],a[1],[
   move(a[2],'能查到一条线索，管事也会开始留意你。',a[3],{trace:1,watch:1},{work:true}),
   move(a[4],correspondents[job.mentor][0]+'会更信任你，街坊也愿意帮你。',a[5],{[job.mentor]:1,people:1},{work:true}),
   ...(j.level>=1?[move(a[6],'花 1 钱，请人帮忙。上司认可额外加 2。',a[7],{money:-1,standing:2},{work:true})]:[])
  ],job.mentor,job.place);
  return seniorDuty();
 }
 if(type==='study'){
  const mentor=bondOf(job.mentor),name=correspondents[job.mentor][0];
  if(mentor.betrayed||mentor.step===4){
   const [act,answer]=substituteLessons[c.job];
   return episode('另找人学'+job.art,'你在门口碰见'+name+'。两人都停了一下，谁也没开口。今天轮到老师傅值夜，你也可以跟着学。',[
    move(act,'手艺加一，怀疑度减一。',answer,{watch:-1},{learn:1}),
    move('花两钱请值夜的老师傅教我','手艺加三，不改变与'+name+'的关系。','老师傅只做了一遍，就叫你自己试。'+answer+'临走前，他把你做错的地方挨个指给你看。',{money:-2},{learn:3})
   ],null,job.place);
  }
  const [title,body,act,answer,ask,taught]=lessons[c.job][(j.lessons||0)%2];
  return episode(title,body,[
   move(act,'自己练习，手艺加一，怀疑度减一。',answer,{watch:-1},{learn:1}),
   move(ask,'手艺加三，和'+name+'更亲近。',taught,{money:-2,[job.mentor]:1},{learn:3})
  ],job.mentor,job.place);
 }
 if(type==='site')return siteDecision(id);
 if(type==='walk')return walkDecision(id);
 if(type==='visit')return friendship(id);
 if(type==='calling')return episode('选今后专做哪种差事','两封聘书，一封留给你，另一封明早送走。选定后仍能调署，回到这里便接着做这份差事。',callings[c.job].map(([name,,hint,text],i)=>move(careerActions[c.job][i],name+' · '+hint,text,callingGifts[c.job][i])),job.mentor,job.place);
 if(type==='shop')return marketDecision();
 if(type==='season')return seasonDecision();
 if(type==='early')return crossroads(true);
 if(type==='cross')return crossroads();
 if(type==='rest')return episode(c.residence==='prince-outer'?'客舍的半日闲':c.job?'值房的半日闲':'南埠的半日闲',(typeof authorityResidenceContext==='function'?authorityResidenceContext()+'\n':'')+'瓦上滴水，炉子上煨着一碗栗子。'+(c.job?'离下一班点卯还有好一阵。':'今日的散工已做完，余下的时辰由你安排。'),[
  move('回屋睡一觉，避开盘问','怀疑度减 3，免得季末被扣工钱。','醒来时，栗子已经裂了口。你把最甜的一颗留给自己。',{watch:-3}),
  move('替邻居写家书，挣两钱','挣 2 钱，街坊也会记得你的好。','隔壁的婆婆念了四遍回信，末了只叫你写七个字，天冷，早些买棉衣。',{money:2,people:1})
 ],'rong','ledger');
 throw Error('Unknown choice '+key);
}
// Entering a place is free. Its ordinary job never starts the local story.
const siteNames={court:'王妃住处',paper:'绣房',garden:'药房',wharf:'码头',tower:'值夜岗楼',study:'藏书楼',market:'集市',reed:'芦苇荡'};
const siteTasks={
 court:['给王妃请安','王妃正在廊下喝茶。侍女替你掀起帘子，问你是来请安，还是找郡王。','问问郡王为什么故意输棋'],
 paper:['补衣挣钱','绣房按件付钱。一篮是等着补的旧衣，另一篮是还没人来领的冬衣。','查一件被人冒领的冬衣'],
 garden:['帮大夫分药','看病的人排到了院门口。大夫把一摞药方递给你，让你帮忙把药分到各家。','问问老人为什么把药放在坟头'],
 wharf:['搬货挣钱','船刚靠岸，工头招呼你搬米。搬完这一船就给钱。渡口那边也有船家在等你。','向船家打听姐姐留下的渡票'],
 tower:['替人守夜','今晚缺个守门的人。老更夫答应，你替他值一班，有人打听你，他就帮你挡回去。','去听听半夜是谁在敲门'],
 study:['查粮船旧账','馆里存着历年的船期和货单。你可以借来查阅，也可以到隔壁学堂看看。','去学堂，问谁拿孩子的学位抵债'],
 market:['买东西','摊上有茶叶、印泥、荐书和船票。旁边有张空桌，借支笔就能帮街坊写家书。','去米摊，帮婆婆补一张米票'],
 reed:['帮船家放哨','船家请你守在芦苇丛边。只要看见巡船，就学一声水鸟叫。有人来查你，他们也会替你打掩护。','找住在芦苇荡里的幸存者']
};
const siteTask=id=>siteTasks[id][0];
function siteDecision(id){
 const [name,background,face]=venues[id];
 const day=localWork(id);
 const c=state.life;
 if(day.fx.watch&&c.watch<2){
  day.fx.watch=-c.watch;
  day.hint=c.watch?'帮你避开追查，怀疑度降到 0。':'现在没人怀疑你。只想避开盘问的话，今天不用来。';
 }
 day.hint='用 1 次行动。'+day.hint;
 return episode(name+' · '+siteNames[id],siteTasks[id][1],[day],face,background);
}
function localWork(id){
 const [, , , ,act,reason,stat]=venues[id];
 return move(act,reason+'。',{
 court:'你给老王妃请安。她正给笼里的八哥换水，听见你的名字，笑说上回见你还没这么高。',
 paper:'你把那截磨破的袖子拆下来，翻个面缝回去。主人试着抬了抬手，满意地付了三钱。',
 garden:'你照方子分好药包，把病人的名字写在纸上。一个老伯不识字，你就给他的那份打了两个结。他用手摸了又摸，笑了。',
 wharf:['你和船工把最后一袋米扛进仓里。工头付了三钱，还给你留了半碗热汤。','这趟是粗盐。你在肩头多垫了一块布，收工时衣裳上白了一片。','天凉了，搬布匹的伙计把三钱工钱裹在一块碎花布里递给你。','赶着落雪前卸完了煤。你数了数工钱，掌心里印出三个白圈。'][state.life.loads%4||0],
 tower:'你替值夜的老头跑了一更。有人来打听你的行踪，老头放下茶碗，只说你整晚都在更楼。',
 study:'你翻了半日旧书，在夹页里找到一张粮船靠岸的时刻表，抄了一份带走。',
 market:'你替卖梨的大娘写信。她念一遍，你写一遍。写到末尾，她又让你添了句，娘眼下不缺钱。',
 reed:'你在芦苇里守到天黑。等渡户把孩子们送上岸，他们也替你把打听消息的人引去了别处。'
 }[id],{[stat]:stat==='watch'?-2:stat==='money'?3:1},{venue:id});
}
function walkDecision(id){
 const c=state.life,[name,background,face,desc]=venues[id];
 const w=walks[id],last=c.places[id],extra=localWork(id);
 const opts=!last?[
  move(w[2],'能查到一条线索，也会有人盯上你。',w[3],{trace:1,watch:1},{venue:id,discover:1}),
  move(w[4],'先帮人解围，赢得信任。',w[5],{people:1},{venue:id,discover:2})
 ]:last!==3?[
  move(w[9],'留下见闻，日后可以作证。',walkOutcomes[id],{[w[10]]:1,trace:1},{venue:id,discover:3}),
  move(id==='market'?'把陶家的半张米票卖给收票人':'把消息卖给内库，不再追查',id==='market'?'得六钱，陶家领米要靠这张票。':'得六钱，这处线索就此中断。',id==='market'?'你把那半张米票压在碗下。买票的人掏了六钱，说：“你瞧，缺了这半边，老太太拿什么领米？”':'内库派人来收消息。你把知道的事写给他，他当面点给你六钱。等你再去打听，已经没人肯开口了。',{money:6,watch:1},{venue:id,discover:3,sold:true})
 ]:[move('向这里的人打听旧案','花两钱买线索。','老人捻着铜钱回想了半晌，慢慢说出当年运粮人走过的路。',{money:-2,trace:1},{venue:id})];
 const arrival={
  court:'你走到棋桌旁。',
  paper:'你刚走到放冬衣的柜子旁，',
  garden:'你去后院取药。',
  wharf:'你刚走到渡口，',
  tower:'你把耳朵贴在门上。',
  study:'你循着读书声找到学堂。',
  market:'你刚走到米摊前，便听见两个人在争吵。',
  reed:'你拨开半人高的芦苇。'
 }[id];
 return episode(name+' · '+(!last?w[0]:last===3?'重访':w[6]),!last?arrival+w[1]:last===3?desc:w[last===1?7:8]+(id==='market'?'':'内库正出六钱收买这条消息。'),[...opts,extra],face,background);
}
const promiseBenefits={shen:'查案进度加 3',lu:'上司认可加 2',he:'街坊支持加 3',rong:'获准翻看旧门帖',luo:'留下罗母的手印，为绾青作保',ji:'拿到保护她的担保书',qiu:'得到过闸船票',yan:'查到严无咎的旧名',mei:'绣娘会给你四钱',bo:'得到街坊支持，日后可办义诊',du:'得到船位和运棺的线索',pei:'能筹办女学',xu:'留下遇难者的名单',shao:'分得八钱，减少猜疑',wen:'查到封门那夜的线索'};
function friendship(id){
 const c=state.life,p=correspondents[id],b=bondOf(id),near=b.step;
 const v=venues[p[2]],name=p[0];
 const mode=['first','near','wait','kept','hurt','peace'][near];
 const sold=near===4&&b.breach==='sold';
 const head=sold?soldConfidence[id]:lifeVoice(id,mode);
 const text=near===1?firstVisits[id][1]:near===2?'\n约定最迟在'+dateName(b.due)+'结束前办妥。':'';
 const option=(a,h,t,fx,step,like)=>move(a,h,t,{...fx,[id]:like},{visit:id,step,venue:p[2]});
 let choices;
 if(near===0)choices=[
  option(firstVisits[id][2],'先拉近关系，下次再问私事。',firstVisits[id][0],{},1,2),
  option(firstVisits[id][3],'得到线索，但对方会对你起戒心。',lifeVoice(id,'probe'),{trace:1},1,-1),
  ...(c.stock.tea?[option('送一包茶，请'+name+'聊聊过去','用掉一包茶，初次见面就能深交。',name+'收了茶，跟你说起一件旧事。'+p[5],{},1,4)]:[])
 ];
 else if(near===1)choices=[
  option('答应'+p[6],c.s===11?'本季结束前要再来一次。':'最迟下季末再来办，失约会伤感情。',lifeVoice(id,'accept')+'\n最迟在'+dateName((c.extended?c.s+1:Math.min(11,c.s+1)))+'结束前，到人物志找'+name+'赴约。',{},2,1),
  option('花两钱请人替我去办','当场办完，交情不如亲自去深。','你数好钱，请人替你跑了这一趟。往后见面，彼此都不用躲。',{money:-2},5,1),
  option('把'+name+'的秘密卖给管事','得五钱，对方会知道。','管事问了两遍细节，才把五钱交给你。第二天，传话的人当着你的面，把'+name+'叫走了。',{money:5,watch:2},4,-4)
 ];
 else if(near===2)choices=[
  option(p[6],'兑现承诺，'+promiseBenefits[id]+'。',p[7],p[9],3,3),
  option('把约定泄露给管事，出卖'+name,'领三钱，失去这份助力。','你把约好的时辰、地点都告诉了管事。他往桌上放了三钱。“余下的事，你不用去了。”',{money:3,watch:1},4,-4)
 ];
 else if(near===4)choices=[
  option('花三钱赔礼，请'+name+'再给一次机会','花三钱，争取重新受托。',sold?'你花三钱求见管事，当众承认是你胡说，才把那份口供讨了回来。'+name+'听完，只问：“下回他们再出钱呢？”\n“你看我下回怎么做。”':'你照原先约好的时辰又去了一趟，这回早到了半个时辰。'+name+'远远看见，走近了才说：“下回有事，托人捎个话也好。”',{money:-3},1,3),
  option(sold?'承认出卖了'+name+'，不再接这件事':'解释失约的原因，不再接这份托付','可以继续来往，不能重接旧约。',sold?'“是我贪了那几枚钱。”你把经过说完，等了许久，才听见一句：“往后见了面，打个招呼就好。”':'一墙之隔，你把那天的事从头讲了一回。临走，屋里传来一声叹息。',{watch:-1},5,1)
 ];
 else choices=[
  option('陪'+name+'聊到掌灯','好感加 1，怀疑度减 2。',lifeVoice(id,'sit'),{watch:-2},near,1),
  option('请'+name+'向上司举荐我','好感满 4 可请人帮忙。好感减 2，上司认可加 2。',name+'递了名帖。上房终于肯给你留一把椅子。',{standing:2},near,-2),
  option('请对方替我引见'+correspondents[p[10]][0],'牵线，增进另一人的好感。',name+'在纸上写了个地址。第二天，'+correspondents[p[10]][0]+'先来问你安。',{[p[10]]:2},near,1)
 ];
 const via=extensionFor(id);
 if(via){
  const cost=bondOf(via).like<6?'，会暂失托付或护船资格':'';
  choices.push(move('请'+correspondents[via][0]+'替我改期','不耗行动，用两点交情换一季'+cost+'。','来人把回帖藏在掌心。“你瞧，日子替你改了，时辰却没改。说是你一早起不来，照旧约在晌午。”',{[via]:-2},{postpone:id,free:true}));
 }
 if(c.easy&&near===4&&c.s===11&&c.used>1)choices[0].hint='花 3 钱可以和好，但来不及再接约亲自办完。';
 if(near===1&&c.s===11&&c.used===3)choices[0].locked='本季已来不及赴约';
 if(near===0&&c.stock.tea)choices.at(-1).consume='tea';
 if(near>=3&&near!==4&&b.like<4)choices[1].locked='好感未满四';
 if(near===3&&c.flags.partner===id)choices.push(option('取消和'+name+'一起离宫的约定','不再相约离宫。对方好感减一，以后仍能往来。',name+'把桌上两双筷子收了一双。你起身要走，又听见身后一句：“吃完再走吧。饭都熟了。”',{['pledged'+id]:0,partner:null},3,-1));
 if(b.like>=4&&near===3&&!c.flags.partner)choices.unshift(option('约好与'+name+'一起离宫生活','结为至交，好感不低于四可一起离宫。',name+'将'+p[3]+'轻轻推到你跟前。'+lifeVoice(id,'pact'),{['pledged'+id]:1,partner:id},3,1));
 return episode(name+' · '+(currentCareer(id)?.role||p[1]),head+text,choices,id,v[1]);
}
const shopGoods={
 tea:['雨前茶',2,'初见时用，能请人说些私房话。'],
 wax:['旧印泥',4,'被查时用一次，保住工钱。'],
 letter:['荐书',5,'有一季不当差也能领工钱。'],
 boat:['过闸票',9,'夜审之前给自己留一条水路。']
};
function marketDecision(){
 const c=state.life;
 return episode('宫市开张','邵明珠拨开帘子。“先看清价钱。出了这道门，便是我不认识你，你也没见过我。”',Object.entries(shopGoods).map(([id,[title,cost,hint]])=>move('花'+cost+'钱买'+title,hint,'明珠在账上画了个小圈。你收好'+title+'，从后巷绕了出去。',{money:-cost},{buy:id,locked:c.stock[id]?'已备下':''})) ,'shao','arrival');
}
function seasonDecision(){
 const c=state.life,[place,face,title,setup,body,choices,[id,a,t,fx,benefit]]=seasonalStories[c.s],o=offices[id];
 const opts=choices.map(([label,text,effect,hint])=>move(label,hint,text,effect));
 if(learned(id))opts.unshift(move(a,'用一份'+o.tool+'。'+benefit,t,fx,{tool:id}));
 if(c.s===4&&c.interviews?.fare&&!c.flags.soldPrint){
  opts.push(move('请分钱的女孩教大家核对领米单','三个名额给船户。其余孩子放学后来学记账，会留下各家的收据。',
   (c.interviews.lesson?'女孩拿着你写的两张纸，站到了桌上。':'女孩把包钱纸分给大家，一只手举着船钱，另一只举着米碗。')+'“领了钱就只写钱。米还没到手，谁敢让咱们先画押？”\n三个入学的姑娘把课抄给了其余二十八个。当晚，第一张改过的收据送到你手里。原先写的三船米，划掉了。底下是歪歪扭扭的三个字，半碗粥。',{school:1,receiptClass:1,people:2,watch:1}));
 }
 if(c.s===9&&c.flags.receiptClass)opts.push(move('把孩子们核过的收据附在联名状后','保留原状，请船户到北水门认船。你也要出庭担责。',
  '卖鱼的周婶摊开一叠收据。每一张都写着接了多少米，花了多少船钱，坐的是哪条船。\n“你们说归字号早沉了？”周婶挑出昨天的收据，“那我昨儿个是坐什么来的？开堂那天我还坐它来。叫大人去码头接我！”',
  {petition:1,riverWitness:2,receiptWrit:1,people:2,trace:2,watch:2}));
 const reply=ventureReply();
 if(reply)opts.push(reply);
 opts.push(move(['不插手，让容砚秋替我办临时名帖','不插手，让药坊处置牌位','不插手，让船家自己决定先运谁','不插手，让罗家自己去查冬衣','不插手，把名额交给学堂分配','不插手，把证词退给严无咎','不插手，让季沉香自己安排出诊','不插手，让伙计抬走棺材','不插手，等江上的船自己离开','不插手，让船户另找人写状子','不插手，把钥匙还给严无咎','不插手，明早再答复调令'][c.s],'结束这一季，放弃这次机会。',leaveToOthers[c.s],{},{decline:true}));
 return episode(title,setup+'\n'+body,opts,face,place);
}
function effectHint(fx){
 return Object.entries(fx).map(([k,n])=>statNames[k]?statNames[k]+(n>0?' +':' ')+n:correspondents[k]?correspondents[k][0]+'好感 '+(n>0?'+':'')+n:'').filter(Boolean).join('　');
}
function crossroads(early=false){
 const c=state.life,f=c.flags;
 const opts=[move('入内廷参加夜审，追查粮船案','继续七幕审案。进入夜审后将离开外院。','开春那一夜，传召终于来了。你将三年来攒下的东西一件件放进行囊。',{}, {finish:'night'})];
 const invite=(finish,title,hint,ok,why)=>opts.push(move(title,hint,'',{}, {finish,locked:ok?'':why}));
 invite('office','接掌'+(offices[c.job]?.name||'官署'),'留下任职，自己立规矩。',working().level===3,'须将现职升至最高一阶');
 invite('school','把旧仓改作女学','留在北渠办学。',f.school&&c.people>=6,'要办过女学，街坊支持满 6');
 invite('clinic','离宫去城南，给穷人看病','替无籍巷的人看病。',f.clinic&&c.jobs.herb.level>=1,'须办过义诊并升为煎药使');
 invite('free','带二十钱回北渠安家','二十钱用于赁屋、路费和新营生的本钱。',c.money>=20,'需要二十钱');
 invite('writ','替四十七家船户向御史告状','请御史护送证人出宫。',f.petition&&c.trace>=12&&c.people>=8,'要有联名状，查案进度满 12，街坊支持满 8');
 const together=Object.keys(c.loves||{}).filter(id=>isLover(id)&&loveOpen(id));
 if(!c.quarrel&&together.length>1&&together.every(id=>loveEntry(id).open&&loveEndAllowed(id)))invite('together','离宫后，和'+together.map(id=>correspondents[id][0]).join('、')+'都继续交往','大家已各自同你商量妥往后的生活。',true);
 for(const id of Object.keys(c.loves||{}))if(loveEndAllowed(id))invite('love:'+id,'与'+correspondents[id][0]+'相伴离宫',courtships[id].future+'，兑现你们的打算。',true);
 for(const id of closest())if(f['pledged'+id])invite('friend:'+id,'随'+correspondents[id][0]+'离开','兑现相守之约。',true);
 for(const [id,v] of Object.entries(ventures)){
  if(built(id))invite('own:'+id,({school:'辞差，专心料理夜学',clinic:'辞差，推着药车出诊',record:'辞差，替姐姐更正死因',ferry:'辞差，专心经营渡船'})[id],id==='record'?'只查姐姐的死因，不再追查粮船案。':'往后留在'+venues[c.plans[id].site][0]+'。',true);
 }
 if(c.crossing?.plan==='run'){
  const friend=opts.find(o=>o.finish==='friend:'+c.crossing.id);
  if(friend)friend.locked='须先劝回或安排护船';
 }
 if(!early&&c.easy&&!c.extended)opts.unshift(move('留下来，继续过日子','进入第四年。保留关系、事业和未办完的事。','你把腰牌递进窗口。里头的人取出一根新绳，穿好，照旧递了出来。“明儿还来？”你点点头。',{},{continueLife:true}));
 if(!early||c.easy)opts.push(move('回北渠，先做短工过日子','不花钱，也不必进内廷。','',{}, {finish:'hired'}));
 if(early)return episode('商量往后的生活',crossingWarning()+(c.easy?'先把这一段安排定下来，随后仍在当前存档继续生活。家人、营生和未办完的事都保留。':'选定去处就会结束本局，不再参加夜审。想留下，点右上角关闭。'),opts.filter(o=>o.finish!=='night'&&o.finish!=='writ'&&o.finish!=='office'&&(c.easy||c.s>=4||o.finish.startsWith('own:'))&&!o.locked),'rong','arrival');
 return episode('新的传召',crossingWarning()+'来京已满三年。内廷重核粮案，邀你以亲属身份出庭。可以赴审、继续生活，也能先把自己的安排定下来。剧情有了着落，仍可接着过日子。',opts,'rong','arrival');
}
const talents={
 mind:['察微','出门查线索时，查案进度多加 1','初次调查时，多得 1 点街坊支持','夜审时能看出印章盖反了'],
 heart:['知人','初次拜访，好感多加 1','每季第一次赴约不花行动次数','夜审时能保住季沉香的性命'],
 craft:['巧手','每次当差，手艺多加 1','每季多领 2 钱','升职后，每季多领一件办事道具'],
 nerve:['周旋','怀疑度到 8 才会被查，原先是 6','每季第一次换差事不花行动次数','夜审前拿到过闸票']
};
function invest(id){
 const c=state.life;
 if(!inLife()||!talents[id]||!c.points||c.perks[id]>=3||c.result||c.open)return;
 c.points--;c.perks[id]++;
}
function lifeReady(k){
 const c=state.life;
 if(!inLife()||c.result)return false;
 if(k.startsWith('encounter:')&&taskEncounterReady(k.slice(10)))return true;
 if(k.startsWith('authority:')&&authorityReady(k.slice(10)))return true;
 if(k==='shift'&&typeof authorityFreeAction==='function'&&authorityFreeAction({shift:true}))return true;
 if(c.hearing)return k==='hearing:'+c.hearing;
 if(k.startsWith('trouble:')&&c.registered&&(c.s!==12||c.extended))return troubleReady(k.slice(8));
 if(k.startsWith('intimate:')&&c.registered&&(c.s!==12||c.extended))return incomingReady(k.slice(9));
 if(c.easy&&k==='register'&&!c.registered&&!c.job)return true;
 if(c.easy&&k==='first'&&c.flags.deferredLedger&&c.used<4)return true;
 if(c.s===12&&c.crossing?.plan==='run'&&k==='withdraw:'+c.crossing.id)return true;
 if(c.easy&&!c.flags.intro&&k==='job')return true;
 if(c.extended&&k==='cross'&&c.used<4)return true;
 const forced=c.s===12&&!c.extended?'cross':c.used>=4?'season':!c.flags.intro?'first':!c.job&&!c.registered?'job':null;
 if(forced)return k===forced;
 const [type,id]=k.split(':');
 if(type==='court')return courtReady(id);
 if(type==='rumor')return !!rumorSource(id);
 if(type==='arc')return c.easy&&arcReady(id);
 if(type==='favor')return c.easy&&romanceMotiveReady(id);
 if(type==='reckoning')return reckonReady(id);
 if(['shift','side','work','study','round','calling','errand'].includes(type)&&!c.job)return false;
 if(type==='companion')return c.easy&&!built('record');
 if(type==='family')return familyReady(id);
 if(type==='feud')return rivalryReady(id);
 if(type==='love')return c.easy&&loveOpen(id);
 if(type==='petition')return caseAvailable(id);
 if(type==='thread')return isLoose(id);
 if(type==='venture')return Object.hasOwn(ventures,id)&&!built(id);
 if(type==='errand')return hasErrand();
 if(type==='passage')return (canOfferPassage(id)&&!c.stayed?.[id])||(c.crossing?.id===id&&c.crossing.plan==='run');
 if(type==='early')return crossroads(true).options.length>0;
 if(type==='letter')return c.letters?.[id]?.due===c.s&&c.letters[id].choice==null;
 if(type==='skip')return true;
 if(type==='run')return runAvailable(id);
 if(type==='round')return c.easy&&working().level===3&&!c.acted.round;
 if(type==='shift')return c.easy===true;
 if(type==='side')return c.easy===true&&working().level>=1&&!c.acted.side;
 if(type==='walk'||type==='site')return Object.hasOwn(venues,id);
 if(type==='visit')return Object.hasOwn(correspondents,id)&&!bondOf(id).betrayed;
 if(type==='calling')return eligible();
 return ['work','rest','shop','study','job'].includes(type);
}
function setDecision(key){
 if(!lifeReady(key))return false;
 const c=state.life;
 c.fromSite=c.open?.startsWith('site:')&&!key.startsWith('site:')?c.open.slice(5):null;
 c.open=key;return true;
}
function lifeOptions(){
 const c=state.life;
 const d=lifeDecision(c.open);
 if(['work','shift'].includes(c.open)&&typeof familyWorkContext==='function')d.body+='\n'+familyWorkContext();
 if(d.face&&['love','favor','visit'].includes(c.open.split(':')[0])&&c.authority?.rank&&(c.authority.seenActors?.[d.face]||0)<c.authority.rank)d.body=authorityContext(d.face)+'\n'+d.body;
 if(c.open.startsWith('authority:')&&c.used>=4)for(const o of d.options)if(!o.free)o.locked='本季行动已用完，下季再亲自办理。';
 for(const o of d.options)if(c.money+(o.fx.money||0)<0)o.locked='还差 '+(-o.fx.money-c.money)+' 钱';
 return d;
}
function resolveLife(index){
 const c=state.life,key=c.open;
 if(!key||!lifeReady(key))return false;
 const d=lifeOptions(),a=d.options[index];
 if(!a||a.locked)return false;
 if(a.familySceneStep&&typeof advanceFamilyScene==="function")return advanceFamilyScene(a.familySceneStep);
 const snapshot=JSON.parse(JSON.stringify(c)),notes=[];
 const [kind,id]=key.split(':');
 let free=!!a.free;
 if(typeof authorityFreeAction==='function'&&authorityFreeAction(a))free=true;
 const stamp=dateName(kind==='hearing'&&id!=='bowl'?(c.hearingAt?.[id]??c.s)-1:(c.extended?c.s:Math.min(11,c.s)));
 const p=c.perks;
 c.open=null;c.fromSite=null;
 if(a.finish){
  c.journal.push({stamp,title:d.title,text:a.title});
  concludeLife(a.finish);return true;
 }
 if(a.continueLife){
  c.extended=true;c.previous={key};c.last=a.text;
  c.result={title:a.title,body:a.text,delta:'',stamp:dateName(c.s)};
  c.journal.push({...c.result,text:a.text});return true;
 }
 if(a.rumorAnswer){const rumor=c.retaliations[a.rumorFrom];rumor.rumorSettled=true;rumor.rumorAnswer=a.rumorAnswer}
 if(a.troubleAct)recordTrouble(id,a,notes);
 if(a.intimateChoice!=null)recordIncoming(id,a.intimateChoice,notes);
 if(a.guest||a.registerJob){
  c.registered=true;c.flags.intro=1;if(!c.flags.openingChecked)c.flags.deferredLedger=1;
  c.intent=a.registerJob?'trade':null;
  c.residence=a.guest?'wharf':'court';c.awaitingJob=!!a.registerJob;
 }
 if(a.bid||a.courtAct)recordCourt(a,id,notes);
 if(a.arcStep!=null)recordArc(id,a,notes);
 if(a.reckon){(c.reckon??={}).rong=a.reckon;c.flags.rongStatement=a.reckon==='signed'?1:0;}
 if(a.familyAct)recordFamily(a.familyAct,notes);
 if(a.encounterChoice)recordTaskEncounter(id,a.encounterChoice,notes);
 if(a.feudAct)recordRivalry(id,a.feudAct,notes);
 if(a.companion!==undefined){c.companion=a.companion;c.intent='record';c.pinned=true;
  if(c.plans?.record?.stage==='ready')c.plans.record.ally=a.companion;
 }
 if(a.loveAct){
  if(!c.intent)c.intent='romance';
  recordLove(id,a.loveAct,notes)
 }
 if(kind==='first'){c.flags.intro=1;c.flags.openingChecked=1;delete c.flags.deferredLedger;free=true}
 if(kind==='skip'){c.used=4;free=true}
 if(kind==='letter'){c.letters[id].choice=index;}
 if(kind==='hearing'){(c.pendingHearings??=[]).splice(c.pendingHearings.indexOf(id),c.pendingHearings.includes(id)?1:0);if(id==='print')c.flags.knownPrint=1;if(id==='stamp')c.flags.checkedStamp=1;free=true;c.hearing=null}
 if(kind==='withdraw'){free=true;(c.stayed??={})[id]=a.text;c.crossing=null}
 if(a.job){
  c.registered=true;delete c.awaitingJob;if(!c.intent)c.intent='trade';
  if(!c.flags.intro){c.flags.intro=1;c.flags.deferredLedger=1}
  if(c.temporary){free=true;delete c.temporary}
  if(c.worked&&c.payGrade==null)c.payGrade=working().level;
  if(c.job&&p.nerve>=2&&!c.acted.transfer){c.acted.transfer=1;free=true;notes.push('这次换差事没用掉行动次数。')}
  c.job=a.job;
  c.venue=correspondents[offices[a.job].mentor][2];
 }
 if(kind==='side'){
  c.acted.side=1;
  if(a.partnerWork)working().partner=true;
 }
 if(a.shift)working().shifts=(working().shifts||0)+1;
 if(a.work){
  const j=working();
  if(a.round)c.acted.round=1;
  if(kind==='work'&&j.done<6){
   (j.answers??=[])[j.done]=index;
   const loose=Object.entries(fieldThreads).find(([,t])=>t.job===c.job&&t.at===j.done);
   if(loose&&index<2)notes.push('有件事值得再问。出门去'+venues[loose[0]][0]+'，可以追查「'+loose[1].title+'」。');
  }
  const extra=kind==='work'&&scenesAfterDuty[c.job][j.done]?.[index];
  if(extra)notes.unshift(extra);
  if(kind==='work')j.done++;else j.shifts=(j.shifts||0)+1;
 }
 if(a.work||a.shift){
  const j=working();
  j.skill+=p.craft>=1?2:1;c.standing++;c.worked=true;
  if(j.route!=null)recordChange(callingGifts[c.job][j.route]);
  c.venue=correspondents[offices[c.job].mentor][2];
 }
 if(kind==='errand'){
  (c.errands??={})[c.job]={title:officeTitle(),choice:index,due:c.s+1};
  notes.push('此事还有下文，调署也会收到消息。');
 }
 if(a.warn)(c.warned??={})[a.warn]=1;
 if(a.caseSide)filePetition(id,a,notes);
 if(a.planStage){
  pursue(id,a,notes);
  if(c.easy&&!c.pinned&&a.planStage!=='drop')c.intent=id;
 }
 if(a.run){
  const r=c.plans[id];r.operated=c.s;
  r.runs=(r.runs||0)+1;
  if(a.run==='train'||a.run==='hire')r.trained=c.s;
  if(a.run==='student')r.delegated=true;
  c.venue=r.site;
  if(c.extended||c.s<11)notes.push('这季忙完了。下季还能来。');
 }
 if(a.plan){
  if(a.plan==='stay'){(c.stayed??={})[id]=a.text;c.crossing=null}
  else {c.crossing={id,plan:a.plan};notes.push(a.plan==='run'?'去地图上找南埠的护船。若不安排，动身时此人会遇难。':'护船已经安排妥当。')}
 }
 if(a.learn){working().skill+=a.learn;working().lessons=(working().lessons||0)+1}
 if(a.buy)c.stock[a.buy]=1;
 if(a.consume)c.stock[a.consume]=0;
 if(kind==='site'&&id==='wharf')c.loads=(c.loads||0)+1;
 if(a.venue)c.venue=a.venue;
 if(a.discover){
  c.places[a.venue]=a.discover;
  if(a.sold&&a.venue==='market')c.flags.soldTicket=1;
  if(!a.sold&&p.mind)c.trace++;
  if(a.discover<3&&p.mind>=2)c.people++;
  if(a.discover===3&&!a.sold)notes.push('见闻已收入手记。');
 }
 if(a.postpone){const b=bondOf(id);b.due++;b.postponed=true;notes.push('改约至'+dateName(b.due)+'末。')}
 if(a.visit){
  const b=c.bonds[id]??={step:0,like:0};
  if(!b.step&&p.heart)recordChange({[id]:1});
  if(a.step===2){b.due=(c.extended?c.s+1:Math.min(11,c.s+1));b.postponed=false}
  if(a.step===3&&b.step===2){
   if(tieStories[id]&&c.s<11){c.letters[id]={due:c.s+1,choice:null};notes.push(correspondents[id][0]+'约好下季给你捎一封信。')}
   if(p.heart>=2&&!c.acted.promise){free=true;c.acted.promise=1;notes.push('知人善任，履约不耗时。')}
   notes.push(id==='luo'?'孟小满来还剪子，一眼认出了那根线。“罗姐姐总算找着肯陪她娘去的人了。”':correspondents[id][0]+'把你帮忙的事告诉了'+correspondents[correspondents[id][10]][0]+'。');
   recordChange({[correspondents[id][10]]:1});
   if(mainCast.includes(id))remember(id,correspondents[id][7],0);
  }
  if(a.step===5&&b.step===1)b.delegated=true;
  if(a.step===4)b.breach='sold';
  else if(b.step===4)delete b.breach;
  b.step=a.step;
  if(b.step===4&&Object.values(c.plans||{}).some(r=>r.ally===id))notes.push(correspondents[id][0]+'撤回了合伙的承诺。待你们重新说好，再来一起办事。');
 }
 if(kind==='calling'){
  working().route=index;
  notes.push('现在是'+officeTitle()+'，日常工作改为'+currentTask()+'。'+callings[c.job][index][2]);
 }
 if(a.tool)c.jobs[a.tool].tool--;
 recordChange(a.fx);
 if((a.work||a.shift)&&typeof recordDateSkill==='function')recordDateSkill(notes);
 if(typeof recordAuthority==='function')recordAuthority(a,notes);
 if(d.face&&c.authority?.rank)(c.authority.seenActors??={})[d.face]=c.authority.rank;
 if(typeof recordRomanceMotives==='function')recordRomanceMotives(key,a,snapshot,notes);
 if(typeof recordRomanceAction==='function')recordRomanceAction(key,a,snapshot,notes);
 if(c.quarrel)storeSecrets(secretPairs());
 if(c.job){
  const j=working(),job=offices[c.job];
  if(j.level<3&&!appointment(c.job).length){
   j.level++;j.tool++;c.points++;
   notes.push('升任'+(j.route!=null?officeTitle()+'（'+job.titles[j.level]+'品级）':job.titles[j.level])+'，领'+job.tool+'一份。获得 1 个技能点。'+(!c.easy&&j.level===1?'往后当差也能花一钱请人帮忙。':'')+(eligible()?'打开履历，可选今后专做哪种差事。':''));
  }
 }
 if(a.work||a.shift)c.payGrade=Math.max(c.payGrade||0,working().level);
 if((a.work||a.shift)&&typeof recordFamilyWork==='function')recordFamilyWork(notes);
 if(c.easy&&(a.shift||a.work)){
  const j=working(),n=stepsToPromotion(),old=snapshot.jobs[c.job];
  if(j.level>old.level&&j.level===1)notes.push('现在能接私活，挣的钱当场就给。');
  else if(n>0)notes.push('再当差 '+n+' 次就能升为'+offices[c.job].titles[j.level+1]+'。');
  notes.push(expectedWage()?'季末预计领 '+expectedWage()+' 钱，每季发一次。':'管事要扣工钱了。回值房睡觉能降低怀疑度。');
 }
 if(c.easy&&kind==='visit')c.lastFriend=id;
 if(kind==='venture'&&id==='record'&&a.planStage==='open')c.companion=c.plans.record.ally||null;

 if(c.easy&&kind==='venture'&&a.planStage==='drop'&&c.intent===id)c.intent=null;
 c.face=d.face;c.background=d.background||c.background||'arrival';c.focus=a.visit||d.face;
 c.mood=kind==='first'||kind==='job'||(a.visit&&!snapshot.bonds[id]?.step)?'neutral':
  a.step===4||a.fx.watch>0?'guarded':a.step===3||a.fx.people>0||a.fx[d.face]>0?'warm':'neutral';
 if(kind==='season'){
  if(a.fx.soldPetition){delete c.flags.petition;notes.push('原状已经交出，不能再替四十七户联名。')}
  for(const [who,letter] of Object.entries(c.letters))if(letter.due===c.s&&letter.choice==null){
   letter.choice=-1;notes.push(tieStories[who].miss)
  }
  c.acted={};
  let pay=(c.payGrade??working().level)+2+(p.craft>=2?2:0);
  if(c.job&&!c.worked&&c.stock.letter){c.stock.letter=0;c.worked=true;notes.push('荐书替你补了一季工记。')}
  if(!c.worked){pay=0;notes.push('这季没当差，没领到工钱。')}
  if(c.job&&c.watch>=6+(p.nerve?2:0)){
   if(c.stock.wax){c.stock.wax--;notes.push('凭旧印泥脱了嫌。')}
   else {c.standing=Math.max(0,c.standing-1);pay=0;notes.push('管事起了疑心，扣了本季工钱。上司认可减 1。')}
   c.watch=2;
  }
  if(pay){c.money+=pay;notes.push('这季领到工钱 '+pay+' 钱。')}
  for(const [who,b] of Object.entries(c.bonds))if(b.step===2&&b.due<=c.s){
   b.step=4;b.breach='missed';recordChange({[who]:-4});notes.push('误了与'+correspondents[who][0]+'的约。'+correspondents[who][8]+(c.easy&&c.s<11?'去人物志找'+correspondents[who][0]+'，花 3 钱赔礼能重新接约，也能免费解释。':''));
  }
  for(const [who,t] of Object.entries(careerTriggers)){
   if(t.season!==c.s||!c.flags[t.flag]||c.futures[who]!=null||c.personalRoles?.[who])continue;
   if(bondOf(who).betrayed){(c.heldJobs??={})[who]=t.route;notes.push('密帖尚未撤回，'+correspondents[who][0]+'的调令扣在上房。');continue}
   const change=careerPaths[who][t.route];
   c.futures[who]=t.route;
   recordChange(change.fx);
   notes.push(t.reason+correspondents[who][0]+'转任'+change.role+'。');
  }
  for(const q of secretPairs())if(q.due===c.s)revealLove(notes,q.first,q.with);
  if((c.extended||c.s<11)&&(c.lastLove||c.intent==='romance')){
   // A private invitation can wait; declining the whole season incurs no penalty.
   const next=Object.keys(courtships).find(k=>loveOpen(k)&&!c.invitesSent?.[k]&&loveEntry(k).stage==='met');
   if(next){
    (c.invitesSent??={})[next]=true;c.invitedLove=next;
    notes.push(correspondents[next][0]+'捎来一句话。“'+dateMessages[next]+'”在「约会」里回话，晚些去也行。');
   }
  }
  c.s++;c.used=0;c.worked=false;c.payGrade=null;
  if(c.easy&&typeof advanceFamily==='function')advanceFamily(notes);
  if(c.easy&&typeof advanceCourt==='function')advanceCourt(notes);
  if(c.easy&&typeof advanceAuthority==='function')advanceAuthority(notes);
  notes.push(...collectErrands());
  for(const [key,r] of Object.entries(c.plans||{}))if(r.trained===c.s-1)notes.push(ventures[key].short+'的'+enterprises[key].helper+'可以独当一面了。托人照管，能分 3 钱，不花行动。');
  if(c.s%2===0&&(c.extended||c.s<12)){c.points++;notes.push('又过了半年，获得 1 个技能点。')}
  if(p.craft>=3&&working().level)working().tool++;
  if(c.s===4)c.hearing='print';
  if(c.s===8&&(!c.flags.quiet||built('record')))c.hearing='stamp';
  if(c.s===8&&(c.flags.coat||c.flags.coffin)){
   notes.push(c.flags.coat?'你把那件夹袄摊平。歪花下面，另有一朵更小的，针线走得齐整。姐姐给你描过样，你偏不肯照着绣。':'棺里能透气。有人用指甲在里面刻过一行小字，船到，叫我。');
  }
  if(c.s>=9&&c.flags.soldTicket&&!c.flags.bowl&&!c.flags.noBowl)c.hearing='bowl';
  if(c.s===9&&c.flags.shelter&&!c.flags.soldTicket)notes.push('有人把缺口的碗沿着桌边摆了一圈。粥凉了又温，四十七家，一个没少。');
  if(c.s===11&&(c.flags.coat||c.flags.coffin)){
   notes.push('当年挤在棺板下的孩子来领渡票了。她说那一夜有人敲了三下，掀开棺盖，把她抱进岸边的第二条船。'+(c.flags.coat?'冻得厉害，穿的正是你的夹袄。她怕你要回去，低头小声说：“袖口是我磨破的。”':'她记得那个人哄她睡，说家里也有个怕坐船的妹妹。'));
   c.flags.childAshore=1;
  }
  if(c.easy&&c.weave>=2&&c.hearing){
   c.pendingHearings??=[];(c.hearingAt??={})[c.hearing]??=c.s;if(!c.pendingHearings.includes(c.hearing))c.pendingHearings.push(c.hearing);
   notes.push(({print:'罗母托人带话，说想说明姐姐月钱的事。',stamp:'棺材铺送来口信，找到一枚要请你核对的木印。',bowl:'有船户想谈当年的领米单。'})[c.hearing]+'到「查案手记」可见来信。想先过自己的日子，也可以晚些处理。');
   c.hearing=null;
  }
  if(c.s===12)notes.push('你来京已满三年。内廷重核归字号粮案，送来传召，请抄账人的亲属前去作证。要不要参加，或继续过自己的日子，你可以另作打算。');
 }else if(!free)c.used++;
 if(kind==='season'&&snapshot.s===1&&(!c.easy||!a.decline)){
  notes.push('当晚，季沉香捎来一张药方。背后另写了一行字。“归字号出事那天，内库来收你姐的账本，比报丧的人早了半日。”');
 }
 if(kind==='season'&&snapshot.s===8&&c.flags.receiptClass)notes.push('岸上有人拿纸包了三钱递过来。“捎给那位小先生。她要我回回坐船都留着收据，我这一年攒了一大摞。”');
 if(kind==='season'&&snapshot.s===11&&c.flags.receiptWrit)notes.push('周婶让人捎来口信。今晚她去北水门等你。带上收据，她就能认船。');
 if(c.easy&&c.weave>=2&&!c.incoming&&typeof intimacyVisits!=='undefined')offerIncoming(notes,key);
 if(typeof offerTaskEncounter==='function')offerTaskEncounter(snapshot,key,a,notes);
 if(typeof retaliationPlots!=='undefined'){
  triggerTrouble(snapshot,id,a,notes);advanceTroubles(notes,free,key);
 }
 const delta=statusDelta(snapshot);
 const body=[a.text,...notes].join('\n');
 c.last=kind==='work'?(scenesAfterDuty[c.job][snapshot.jobs[c.job].done]?.[index]||a.text):a.text;
 c.previous={key};
 if(a.shift)c.previous.promoted=working().level>snapshot.jobs[c.job].level;
 if(kind==='season')c.lastSeason={season:c.s-1,after:a.text};
 if(kind==='venture'&&a.planStage!=='open'&&a.planStage!=='drop')c.pendingProject=id;
 if(c.pendingProject&&(!c.plans?.[c.pendingProject]||built(c.pendingProject)))c.pendingProject=null;
 c.result={title:a.title,body,delta,stamp};
 if(c.easy&&kind==='season'&&a.decline&&!c.extended){
  (c.skipped??={})[snapshot.s]=true;
  c.result.title='本季结算';
  c.result.body=['你没过问「'+d.title+'」。',...notes].join('\n');
  if(snapshot.s===1)c.result.body+='\n药坊来信，提到姐姐当年替一条叫归字号的粮船记账。';
 }
 if(c.easy&&a.shift&&working().level>snapshot.jobs[c.job].level)c.result.title='升职了 · '+officeTitle();
 if(kind==='love'&&isLover(id)&&intimacy(id)===2&&!loveEntry(id).plan&&a.loveAct!=='tell')c.result.body+='\n亲密度到了 2。再约一次，或一起查案，就能更亲近。';
 if(kind==='first')c.result.lesson='first';
 if(kind==='job'&&!snapshot.job)c.result.lesson='job';
 if(!c.easy&&kind==='work'&&officeKeys.every(k=>!snapshot.jobs[k].done))c.result.lesson='work';
 if(!c.easy&&kind==='season'&&!snapshot.s)c.result.lesson='season';
 c.journal.push({stamp,title:d.title+' · '+a.title,text:c.result.body,delta});
 if(typeof beginDateScene==='function')beginDateScene(id,kind,a,d);
 return true;
}
function afterLifeResult(){
 const c=state.life;
 if(!c.result)return;
 c.result=null;
 if(c.hearing)c.open='hearing:'+c.hearing;
 else if(c.encounter)c.open='encounter:'+c.encounter.id;
 else if(!c.job&&!c.registered)c.open=c.easy?'register':'job';
 else if(c.s===12&&!c.extended)c.open='cross';
 else if(c.used===4&&!c.easy)c.open='season';
}
function concludeLife(path){
 if(state.life?.easy&&path!=='night'&&typeof finishLifeChapter==='function')return finishLifeChapter(path);
 const c=state.life, f=c.flags;
 c.path=path;
 c.lastLetters=collectErrands(true);
 if(path!=='night')settleCrossing();
 if(path==='night'){
  c.night=true;
  Object.assign(state.eventModal,{phase:'reading',eventId:'arrival',nextScene:'arrival'});
  adjust({evidence:Math.min(16,c.trace),leverage:Math.min(14,c.standing+closest().length),heat:c.watch*3,calm:Math.min(c.people,10)});
  const bring=(id,title,detail)=>addClue(id,title,detail,'三年履历','可核');
  if(f.childAshore)bring('landed-child','另一条船','棺中藏着被报作沉船遇难的孩子。后来她在岸上领回了渡票。');
  if(built('record'))bring('dry-shoes','失踪的脚钱','轿夫认出内廷抬走的干衣女子。报溺只是掩饰。');
  if(f.rongStatement)bring('rong-fare-statement','容砚秋的亲笔说明','她签名确认曾安排传召，并付钱改送义庄。这份说明要和轿夫的证词一起核对。');
  if(f.alias)bring('alias-card','两人一号','用姐姐的工号当过差，亲眼见过两个名字怎样落进同一行。');
  if(f.outside)bring('duplicate-key','门外锁印','棺行取模人从门外上锁。');
  if(f.bowl)bring('third-voice','粥棚见证','领米的船户认得那位倒着唱数的内库记账人。');
  addClue('wood','梨木指模','上有一道缺口，背面四十七道刻痕。可到北水门验看沉船单。','外院三年','待验');
  if(guaranteed('qiu')||f.pass||c.stock.boat||c.perks.nerve===3||learned('tide'))bring('unmarked-boat','过闸票','你在外院给自己留过一个船位。');
  if(f.keeper)bring('keeper-name','锁背旧名','旧名严渡，叩门三短一长。');
  if(f.beacon)bring('lotus-seed','船灯旧信','校尉曾用这颗莲子唤人归航。');
  if(f.mother)unlockLore('luo','mother');
  if(f.roll)bring('three-pages','船户名册','你记得牌位上的名字，可以比对三页旧账。');
  if(f.clinic&&c.jobs.herb.level)bring('bitter-salve','旧诊方','义诊旧方可用来识别船帮的药记。');
  if(c.perks.mind===3||learned('ink'))bring('seal-rubbing','旧日拓印','外院保留了倒置的旧封印。');
  if(guaranteed('yan')||learned('seal'))bring('duplicate-key','副钥锁痕','听漏院保存了从门外开锁的痕迹。');
  state.flags.rongWrit=!!guaranteed('rong');
  state.flags.bail=!!(guaranteed('ji')||f.safeJi||c.perks.heart===3||learned('herb'));
  state.flags.luoProtected=!!(f.safeLuo||guaranteed('luo'));
  return;
 }
 const [kind,friend]=path.split(':');
 const chosen=kind==='friend'?correspondents[friend]:null;
 const titles={
  hired:['门外的长凳','你在北渠渡口赁了半条长凳，替过路人写信。第一个客人站了半天，问你，收信人已经故去，还写不写。你磨了墨，说写。'],
  office:[officeTitle()+'的第一道令',['旧档一律留两份，一份给官，一份给苦主。头一回来取的，是罗绾青的母亲。','新匾挂上去那天，你废了凭户帖求医的旧例。季沉香拎着药箱，头一个走进来。','你把夜里最后一趟官船留给晚归的脚夫。河灯一亮，南埠就有人喊你的名字。','你叫人把死锁换成活闩。更深时，隔着那道旧门，严无咎听见弟弟喊他回家。'][officeKeys.indexOf(c.job)]],
  school:['北渠女学','你们把米斗翻过来当桌子。头一堂课，姑娘们学写自己的名字。第二堂，学看契书。'],
  clinic:['人间草木','无籍巷挂起蓝布招牌。来人问诊金，你叫他入冬时带一抱干柴来。'],
  free:['不必点卯的早晨','你带着二十钱回北渠，赁下临街的两间屋，留一半作新营生的本钱。第二日卯时醒来，窗外有人卖藕。你翻了个身，一直睡到他走过第二趟。'],
  writ:['四十七枚手印','御史捧着梨木指模重验了沉船单。木头上缺的那一小点，在每张假供上都分毫不差。姐姐终于洗去了罪名。'],
  friend:chosen&&['与'+chosen[0]+'同归',goingHome[friend]]
 };
 for(const [id,l] of Object.entries(c.letters))if(l.choice==null)l.choice=-1;
 for(const [id,b] of Object.entries(c.bonds))if(b.step===2){b.step=4;b.breach='missed';recordChange({[id]:-4})}
 if(kind==='free')c.money-=20;
 if(kind==='office'&&working().route!=null){
  const r=callings[c.job][working().route];
  titles.office=[r[0]+'的第一年',r[4]];
 }
 if(kind==='together'){
  const names=Object.keys(c.loves).filter(id=>isLover(id)&&loveOpen(id)).map(id=>correspondents[id][0]);
  titles.together=['各家灯火',names.join('、')+'和你在北渠吃了顿饯行饭。散席时，你翻开随身的小历本，一人认领一日。翻到十六，原来人人都有空。你提笔画了一只圆桌。'];
 }
 if(kind==='love')titles.love=courtships[friend].end;
 if(kind==='own')titles.own=ventures[friend].end;
 const [title,body]=titles[kind];
 state.ending={title,body,type:'外院 · '+(c.s<12||c.extended?dateName(c.s)+' · ':'三年 · ')+officeTitle(),hook:c.s<12?'离宫那日，罗母替你把留在外院的旧物包好。往后的日子，你打算自己过。':kind==='writ'?'粮船上的人终于可以用本名回乡。':kind==='office'?'外院换了印信。旧门牌上的名字，今日也能由你做主。':'梨木指模寄在御史那里。你的名字从点卯簿上划去了。',next:'',wish:GOALS[state.goal].label+' · '+({escape:['free','friend','school','clinic','hired'],truth:['writ'],leverage:['office']}[state.goal].includes(kind)?'如愿':'另择前程')};
 for(const id of mainCast){
  const b=bondOf(id);
  const role=currentCareer(id)?'现为'+currentCareer(id).role+'。':'';
  const parting=b.step===4?(b.breach==='sold'?soldConfidence[id]:correspondents[id][8]):'';
  state.fates[id]=friend===id?'与你同归':b.betrayed?'受密帖牵连，离开了你的值房。':(role+parting)||({rong:'交还旧牌，仍为新入宫的姑娘领路。',luo:'收回母亲的印，留在织造院。',qiu:'带着船铃去找哥哥。',ji:'替师父守住了和春坊。',yan:'把锁背的旧名重新描了一遍。'})[id];
 }
 if(kind==='love'&&!mainCast.includes(friend))state.fates[friend]='与你同归';
 if(kind==='love')state.ending.hook=arcEnding(friend)+courtships[friend].reply[loveEntry(friend).memory]+(loveEntry(friend).kept!=null||loveEntry(friend).answered?loveAfter(friend,friend):'');
 if(kind==='friend')state.ending.hook='当日的旧话你还记得。'+lifeVoice(friend,'pact');
 if(kind==='own'){
  state.ending.wish=GOALS[state.goal].label+' · '+(state.goal==='escape'&&friend==='ferry'?'如愿':friend==='record'&&state.goal==='truth'?'验明死因，粮案未结':'另择前程');
  state.ending.hook=friend==='record'?'案卷末页，领尸一栏，留着你的本名。':'你收好外院退回的腰牌。明日再有人问起你的营生，你已经想好怎么答。';
 }
 if(built('record')&&kind!=='writ'&&friend!=='record')state.ending.hook+='轿夫的证词另立了一卷，丧帖上那两个字还等着改。';
 if(c.easy){
  state.ending.wish='';
  const help=Object.keys(c.plans||{}).filter(k=>c.plans[k].delegated).map(k=>enterprises[k].helper);
  if(help.length)state.ending.hook+='这天，'+help.join('和')+'来找你，说往后的事已经能自己料理了。';
 }
 if(f.partner&&friend!==f.partner)c.promiseEnd=closePromise(kind);
 state.ending.next=kind==='love'?(c.promiseEnd||''):farewell(kind,friend);
 if(kind==='together')state.ending.hook='你们还会各自当差、出门、与人相识。十六这日，谁先到，谁就先把饭焖上。';
 if(typeof familyEnding==='function')state.ending.next+=familyEnding();
 if(c.court?.rank)state.ending.next+='你在京中曾任'+courtTitle()+'。'+c.court.record;
 if(c.loves){for(const id of Object.keys(c.loves)){if(!c.loves[id].stage)continue;const note=loveAfter(id,kind==='love'?friend:null)+arcEnding(id);if(note&&id!==friend)state.ending.next+=note}}
 state.scene='ending';state.eventModal.phase='closed';
}
