// Follow up a discrepancy from a specific job. Each visit is optional and
// survives a transfer. The third answer draws on a different trade or friend.
const fieldThreads={
 paper:{job:'ink',at:2,skill:'seal',ally:'mei',title:'谁把十担粮改成了千担',
  lead:['上次两张粮单差了九百九十担。你发现有人往“十”上贴了一撇。','你替送单人讨过工钱，他来报信：“我知道谁把十担粮改成一千担了。”'],
  body:'粮单上签着罗绾青的名字。织造院里，扫地姑娘敲了三下扫帚。窗里丢出一包黑纸条。“我每贴一撇，他们就给我一文。可他们欠了我三天的钱。”',
  options:[
   ['收下黑纸条和粮单，留下改账的证据','你把纸条放在“十”字上，宽窄正合适。包纸翻过来，竟是半张船户名册。窗里的人见你收走了证物，追问小姑娘你住在哪儿。',{trace:3,watch:2,roll:1}],
   ['请孟小满陪她去讨工钱','孟小满把扫帚往窗前一横。“先数数，十天的工，怎么才给了七文？”小姑娘也大着胆子把手伸进去。收回来时，手心里多了三文。',{people:2,mei:2}],
   ['带值夜人抓现行，洗清罗绾青的嫌疑','你学她敲了三下扫帚，值夜人推窗一看，账房正照着样子描她的字。隔天来传罗绾青问话的人，拐去了账房。',{safeLuo:1,trace:3,luo:1}]
  ]},
 study:{job:'ink',at:3,skill:'herb',ally:'xu',title:'报了丧的船工还活着',
  lead:['你循着送信姑娘指的路，找到那间专收死人家书的大屋。','上回来窗下取信的老人领你进了城南一户人家。'],
  body:'屋里十几个船工都上了沉船的死亡名单。老人掀开袖子，手臂上烙着个“逃”字。“逃出军营就是这个下场。劳你写封信给我儿子，叫他当我死了，别来找。”',
  options:[
   ['问出扣押船工的军营在哪儿','老人不肯说。你问：“信上写，千万别去哪个营当兵？”他报完地名，自己先笑了。“丫头，算你机灵。”临走又塞给你一颗莲子，说拿给邱照野，他就知道该往哪里接人。',{trace:2,beacon:1}],
   ['照他的话写信，替船工们保密','许望舒帮你把信封好，没写寄信人的住处。老人又请你写一封给孙子。头一句叫好好吃饭，末一句也是。这封，他要自己收着。',{people:2,xu:2}],
   ['借义诊安排家人见面，请他们出面认船','你借义诊把船户家属请来。老人一眼认出了儿子。儿子替他放下衣袖：“爹，我来认那条船。叫他们抓我去。”罗绾青的母亲也站了出来，愿意作证。',{kinVoice:1,riverWitness:1,people:2}]
  ]},
 garden:{job:'herb',at:2,skill:'tide',ally:'bo',title:'躲在药圃的三个船夫',
  lead:['那三个拿被子换鞋的船夫失踪了。你到药圃找季沉香，见她在缝鞋。','你曾送被子给季沉香收留的船夫。这回她又在替他们缝鞋。'],
  body:'鞋底的花纹，跟船夫们的旧鞋一模一样。季沉香说：“官差认得他们的脚印。我想多踩几行脚印，把人引开。他们还在芦汀等着呢。”',
  options:[
   ['去芦汀查官差奉谁的命令抓人','你抄下岸上的搜船令，落款是押粮营。令上说要捉拿沉船逃生的船工，可签发那天，船还没沉。巡兵瞧见了你手上的纸，一路跟到药圃。',{trace:3,watch:2}],
   ['带干鞋去接船夫，送他们到药圃躲藏','季沉香找齐了三双鞋。你趁天黑把人接了回来。最小的船夫在鞋里塞了团草。你问大了多少，他伸出两个指头。“弟弟还有两年就能穿。”',{people:3,ji:1}],
   ['用假脚印引开追兵，坐船送三人去义诊','官差追着脚印去了旧船坞，你从另一头接走三个船夫。柏应时在岸上摆好义诊摊，替他们登记看病。船夫留了张过闸票给你，背后画着一双一大一小的鞋。',{pass:1,clinic:1,people:2}]
  ]},
 court:{job:'herb',at:4,skill:'ink',ally:'pei',title:'借针为什么要交三钱',
  lead:['裁缝还了挑刺的银针，绮春殿的门房还要他交三钱。','搜针的张公公捎来张收据，上头写着“针钱，三钱”。'],
  body:'你翻过账簿，才发现每个带孩子看病的人，都要先交钱办户籍。门房说是医女季沉香吩咐的。排头的妇人摊开手，掌心只有两文。',
  options:[
   ['和柏应时查账，找出收钱的人','柏应时认出收条上的印，带你找到管户籍的书吏。他柜里塞满了扣下的出生凭证。你抄下收钱的数目，他抢着去关门，怕外头排队的人听见。',{trace:2,watch:1,bo:1}],
   ['帮没钱的孩子登记姓名，先争取入学','你请女学先收下孩子，再补户籍。第一个来报名的孩子叫“早”。她娘从昨天就排在这儿。“起这么个名，就盼她往后少等一会儿。”',{people:3,school:1}],
   ['当面对质，替季沉香洗冤并追回钱款','你拿出医署的免收费告示，请门房说清季沉香哪天叫他收钱。他答不上来，只好挨家退钱。退到一位婆婆手里，她问：“我能不拿钱，换我闺女那张拖了三十年的户帖么？”',{safeJi:1,people:2,standing:2}]
  ]},
 wharf:{job:'tide',at:1,skill:'ink',ally:'du',title:'守闸人为何替父签名',
  lead:['船灯底下那张收粮条，签名早叫雨水泡没了，守闸人却一口说出那人姓冯。','你去还上次代班收下的船灯，发现灯底夹着一张收粮条，收粮人姓冯。'],
  body:'守闸人认了：“我爹在归字船上收过粮。他不识字，签名只画匹马。那两点水是我添的。你别把他扯进这桩案子，成么？”',
  options:[
   ['请守闸人出面作证，指认归字船','“我去。别惊动我爹。”他把船尾补过的木板画给你看，连锁眼都标了出来。“那块板是我家的旧门。上了堂，我也认得。”当晚就有人来问他跟你说了什么。',{riverWitness:1,fengWitness:1,trace:2,watch:1}],
   ['退还收粮条，替父子俩保密','你当面把收粮条塞回灯底，没留下抄本。过了几日，杜晚汀来送一张过闸票。“冯家托我捎来的。他爹说，姑娘替他省了一夜的觉。”',{pass:1,du:2}],
   ['请杜晚汀担保，取名册并请守闸人作证','杜晚汀拿自己的船作保。两本账摊开，一本画马，一本写冯，同一份口粮领了两回。你抄下名册，守闸人也答应出堂认船。晚汀把船契往怀里一揣：“下回可别拿我的家底作赌了。”',{roll:1,riverWitness:1,trace:3}]
  ]},
 reed:{job:'tide',at:3,skill:'seal',ally:'wen',title:'谁在用哨声联络船工',
  lead:['你拿着空舱里有人帮你补过的水葫芦，回到芦汀。','芦汀岸边漂来一只水葫芦，塞子上系着邱照野教你的红丝结。'],
  body:'葫芦里藏着一支枣核哨。你试吹了一声，芦苇里钻出个船工，忙捂住你的手：“白天有人盯着！一吹，他们就知道咱们还活着。”',
  options:[
   ['跟踪岸上的眼线，查他向谁报信','船工指了指卖梨的。那人从早吆喝到晚，摊上统共就三个梨。你一路跟到太后的私库。他交了信，回身往你藏身的那棵树看了一眼。',{trace:3,watch:1}],
   ['把哨子交给邱照野，让他联络船工','你回去报信。邱照野一眼就认出了哥哥的手艺。他拿一颗莲子跟你换了哨子。“日后带这个来，船上的人就知道你是我朋友。”',{beacon:1,qiu:2}],
   ['趁守卫换班吹哨，逐一核对幸存者','哨声落了，芦苇里三四十支竹管一齐应。你记下船工姓名。邱照野递给你一颗传信用的莲子，听着听着又央你：“劳驾，再吹一遍。我听见我哥了。”',{beacon:1,roll:1,qiu:2}]
  ]},
 tower:{job:'seal',at:1,skill:'herb',ally:'shao',title:'谁借走了第三把钥匙',
  lead:['你拿着裹钥匙的旧毡去找前任女官。她认出毡上的刻痕，说是从鞋底蹭下的。','上回女官告诉你，借钥匙的时辰都写在鞋底。你去更楼找她核对。'],
  body:'左鞋记借，右鞋记还。二更借走第三把钥匙的那个人，拿右鞋和钥匙一起当了。女官递给你剩下那只左鞋。“掌柜还等他去赎。可他早就报了丧。”',
  options:[
   ['带左鞋去当铺，查钥匙开哪道门','掌柜把当物拿来一比，两只鞋正是一双。你认出了钥匙上的齿痕，能从外面锁死棺行的门。掌柜见你拓下齿痕，转身就叫伙计去报信。',{outside:1,trace:2,watch:1}],
   ['请严无咎替女官作保，免她赔钥匙','严无咎在交班簿上签字，证明钥匙是值夜人借走的。女官这才肯收下那只左鞋。第二天，你和严无咎的桌上各放了一个烧饼，夹着双份的肉。',{people:2,yan:2}],
   ['拿看诊记录去当铺，赎回钥匙','出诊簿上，借钥人昨天还看过病。掌柜交出了能从外面锁上棺行的钥匙。你核对了当票和病簿，发现当年替他担保的严无咎，那时还叫严渡。',{outside:1,keeper:1,standing:2}]
  ]},
 market:{job:'seal',at:3,skill:'tide',ally:'mei',title:'冬衣里藏着谁的账',
  lead:['上次库房墙缝里那张纸，又递了出来。这回你接住了。','你用上次严无咎没收走的钥匙开了库房暗门。一张纸从门缝塞了出来。'],
  body:'那是张冬衣尺寸单，每人的袖长都多了半尺。绣房的姑娘说：“我们想把领衣人的名字缝进袖里。上回衣裳丢了，他们全赖在记账的罗绾青头上。”',
  options:[
   ['拆开样衣，查账上谁冒领了冬衣','第一行就写着罗绾青母亲的名字。旁边一枚指印，是老人当初在空白收条上按的。你抄下冒领记录，管事的却来问谁拆了这件衣裳。',{trace:2,mother:1,watch:1}],
   ['替孟小满解释袖长，瞒过管事','你说冬衣要穿两年，姑娘们还要长个子。管事笑她们都十七八了还想长。量到孟小满时，她偷偷踮起脚。管事低下头，把尺子松了半寸。',{people:2,mei:2}],
   ['按船号送冬衣，收齐回条替罗绾青作证','你让领衣的船户各剪一寸绣着姓名的袖边作回条。布条排满一张床，和罗绾青的名册一一对上。你留了一份抄本，她总算不必再替丢衣的人赔钱。',{roll:1,safeLuo:1,trace:2}]
  ]}
};
function isLoose(id){
 const c=state.life,t=fieldThreads[id];
 return !!t&&c.jobs[t.job].answers?.[t.at]<2&&!c.flags['followed'+id];
}
function followUp(id){
 const c=state.life,t=fieldThreads[id],v=venues[id];
 const skilled=c.jobs[t.skill].skill>=3,friend=bondOf(t.ally);
 if(id==='wharf'){
  const choices=t.options.slice(0,2).map(([label,text,fx])=>move(label,effectHint(fx),text,{...fx,followedwharf:1},{venue:id}));
  choices.push(move('比对收粮条上的墨迹，抄下船户名册','拿到名册，查案进度加 3，怀疑度加 2。','你请他拿来父亲的旧收条。“冯”字的两点水果然是后来添的。你照着收粮条上的字迹翻查粮账，挑出同一天添笔的四十七份粮单。',{roll:1,trace:3,watch:2,followedwharf:1},{venue:id,locked:skilled?'':'辨墨须满三'}));
  choices.push(move('请杜晚汀担保，取名册并请守闸人作证','杜晚汀好感减二，换认船人和名册。',t.options[2][1],{du:-2,roll:1,riverWitness:1,fengWitness:1,followedwharf:1},{venue:id,locked:friend.like>=4&&friend.step===3?'':'需与杜晚汀守约且好感满四'}));
  return episode(t.title,t.lead[c.jobs[t.job].answers[t.at]]+t.body,choices,v[2],v[1]);
 }
 return episode(t.title,t.lead[c.jobs[t.job].answers[t.at]]+t.body,t.options.map(([label,text,fx],i)=>{
  const locked=i===2&&!skilled&&!(friend.like>=4&&friend.step===3)?offices[t.skill].art+'满三，或与'+correspondents[t.ally][0]+'守约且好感满四':'';
  return move(label,effectHint(fx),text,{...fx,['followed'+id]:1},{venue:id,locked});
 }),v[2],v[1]);
}
function hasErrand(){
 const c=state.life;
 return working()?.route!=null&&!c.errands?.[c.job];
}
function errandDecision(){
 const c=state.life,o=offices[c.job],s=afterHours[officeTitle()];
 return episode(s.title,s.body,s.choices.map(({label,text},i)=>move(label,i?'帮了街坊，师傅也更喜欢你。':'挣 4 钱，上司会更信任你。',text,i?{people:2,[o.mentor]:1}:{money:4,standing:1})),o.mentor,o.place);
}
function collectErrands(final=false){
 const c=state.life,notes=[];
 for(const r of Object.values(c.errands||{})){
  if(r.closed||(!final&&r.due>c.s))continue;
  r.closed=true;
  const s=afterHours[r.title];
  notes.push((final?'后来':'隔了一季')+' · '+s.title+'\n'+s.choices[r.choice].later);
 }
 return notes;
}

function canOfferPassage(id){
 const c=state.life;
 return inLife()&&!!crossingStories[id]&&!c.stayed?.[id]&&c.s>=8&&c.s<12&&!c.crossing&&bondOf(id).step===3&&c.letters?.[id]?.choice>=0&&c.letters[id].choice!=null;
}
function crossingReady(){
 return Object.keys(crossingStories).filter(canOfferPassage);
}
function crossingDecision(id){
 const c=state.life,x=c.crossing,story=crossingStories[id],name=correspondents[id][0];
 if(!x)return episode(story.title,story.body,[
  ...(guaranteed(id)?[move('用担保文书请官船护送'+name+'过闸','占用最后一个船位，平安过闸。',story.run+'你将当日的具保文书贴在舱门上。没过一刻，引船来应了。',{}, {plan:'safe'})]:[]),
  move('替'+name+'留最后一个船位，稍后安排护送','无人护送会遇难。动身前可另找船或劝回。',story.run,{}, {plan:'run'}),
  move('劝'+name+'留在岸上，不坐这趟船','船位仍可留给别人。',story.stay,{people:2,[id]:1},{plan:'stay'})
 ],id,'ferry');
 const vessel=c.stock.boat>0,permit=learned('tide'),aid= ['qiu','du'].find(k=>k!==id&&bondOf(k).step===3&&bondOf(k).like>=4);
 return episode('送'+name+'过闸','你替'+name+'留了船位。船家却不敢走：“闸下尽是暗桩，得有条船在前头领路。你能帮我找一条么？”若独自开船，'+name+'会死在闸下。',[
  ...(c.flags.pilot?[move('调自己的渡船前来护航','分文不取。','你在自家的渡旗底下打了个结。雾才散，引船已稳稳停在暗桩上游。',{}, {plan:'safe'})]:[]),
  move('花六钱雇船护送过闸','花六钱，保人平安。','船家没讨价。收下钱，他把自家儿子叫了来，叫他今晚早睡，明儿撑头船。',{money:-6},{plan:'safe'}),
  move(vessel?'交一张过闸票，请船家护送':'交一份通津署关牒，请船家护送','有船领路，平安过闸。','那张纸钉到了引船的桅杆上。有人隔着水冲你比个手势，叫你只管放心。',{}, {plan:'safe',locked:vessel||permit?'':'需过闸票或通津署关牒',consume:vessel?'boat':null,tool:vessel?null:'tide'}),
  move(aid?'托'+correspondents[aid][0]+'掌舵，护送过闸':'请熟识的船家掌舵护送','用两点交情，保人平安。','你去码头求人时，那人早已把一长串引水灯安到了暗桩上。“我也不爱白跑，回来请我吃酒。”',aid?{[aid]:-2}:{},{plan:'safe',locked:aid?'':'需与另一位船家杜晚汀或邱照野守约，好感满四'}),
  move('劝'+name+'下船，改走陆路','撤回此约，人留在岸上。',story.stay,{people:1},{plan:'stay'})
 ],id,'ferry');
}
function crossingWarning(){
 const x=state.life.crossing;
 return x?.plan==='run'?correspondents[x.id][0]+'尚无护船。此刻动身，会死在闸下。':'';
}
function settleCrossing(){
 const c=state.life,x=c.crossing;
 if(!x||x.end)return;
 x.end=x.plan==='safe'?'safe':'loss';
 state.alive[x.id]=x.end==='safe';
 state.fates[x.id]=crossingStories[x.id][x.end];
}
function seniorDuty(){
 const c=state.life,o=offices[c.job];
 if(!c.acted.round){
  const [title,body,a,t,b,u]=seniorRounds[c.s%12];
  return episode(title,body,[
   move(a,'街坊愿意帮你，怀疑度减 2。',t,{watch:-2,people:2},{work:true,round:true}),
   move(b,'挣 2 钱，查到线索，也会惹人怀疑。',u,{money:2,trace:1,watch:1},{work:true,round:true})
  ],o.mentor,o.place);
 }
 if(c.s>=4&&c.s%4===0&&!c.flags.firstRoll){
  const [title,body,a,t,b,u]=seniorRounds[0];
  return episode(title,body,[
   move(a,'街坊愿意帮你，怀疑度减 2。',t,{firstRoll:1,watch:-2,people:2},{work:true}),
   move(b,'挣 2 钱，查到线索，也会惹人怀疑。',u,{firstRoll:1,money:2,trace:1,watch:1},{work:true})
  ],o.mentor,o.place);
 }
 return episode(o.name+' · 接一班常差','今日的公事已经结了。值房有人愿把下一班让给你，也可以把工夫留给自己的事。',[
  move('替人值班，领三钱工钱','得三钱。','交班的人把钱数给你，解下腰牌，三步并两步赶上了回家的车。',{money:3},{work:true}),
  move('带新人学'+o.art,'帮新人站稳脚跟，怀疑度减 1。','你把那张长凳往边上挪了挪。上回坐在这头等人来教的，还是你。',{watch:-1,people:1},{work:true})
 ],o.mentor,o.place);
}
