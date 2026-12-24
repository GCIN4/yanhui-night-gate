// Invitations are drawn once when the season changes. Viewing or restoring a save never rerolls one.
const privateMoments={
 shen:['沈既白递给你一张窄纸条，上面一行小字，问你昨日酉时二刻，在何处，见何人。你记得清清楚楚，那会儿正同他在桥下分一块酥饼。','写上，所见之人就在眼前','他低头看完，提笔又添一行。今日酉时二刻，仍在老地方。下一笔要落，他问你：“这回买两块？”','问他怎的连时辰也记得','“有个卖花的来过三趟，我怕你觉得晚，回回都问他时辰。”他把纸条夹进书里，“还是觉得那日短。”'],
 lu:['陆含章朝你一扬手，套马的绳圈从头顶落下来，端端正正圈住了你脚边的石头。他红着脸去收绳，偏卡在了石缝里。','踩住绳尾，问他本想套什么','“想套你手里那枝花。”他索性把绳子丢下，“如今还得厚着脸皮来讨。给我罢？”','拿过绳圈，叫他站好','他利落地把脑袋低下来。你还没来得及抛，他已钻进了圈里。“这算你赢，还是我赢？”'],
 he:['贺行舟托着两只白瓷盒，请你替他闻一味新香。你依次嗅过，竟全无分别。他笑着提醒你：“还有一处。”','凑到他领口闻一闻','他站得笔直，任你把领子翻来覆去。两只瓷盒在他掌中碰得叮当响。你抬眼看他，他说：“手有些不稳。”','摊开手，请他把第三样交出来','他在你腕上轻点了一下。“方才牵你回来时，已经沾上了。”低头一闻，果真是雨后桂花的气味。'],
 qiu:['邱照野让你猜拳。赌注是他掌心里攥的东西。你出了剪子，他摊开手，掌心一颗杏糖，已经有点化了。','问他输家吃什么','“输家么……”他把糖掰开，自己拈走小的半块。','把糖塞回他嘴里','他一时没来得及闭嘴。你这才看清，原来另一边腮帮子里，早藏着一颗。'],
 yan:['严无咎走了两步，又回来，说有东西落下了。你替他找遍了楼上楼下。他在门口站着，耳朵慢慢红了。','问他是不是舍不得走','他点点头。隔了一会儿，忽然又点了一下。','把灯递给他，陪他走一程','到了路口，他总算肯说实话。“还想同你多待一会儿。下回我照直说。”'],
 rong:['容砚秋让你给她画眉。你手一颤，笔锋拖到了鬓角。她对着镜子端详半天，问道：“这位好汉，哪座山头的？”','接她的话，喊一声大王','她笑得伏在你膝上。好容易坐直了，另一边眉毛也蹭掉了一半。','替她擦去多画的那一笔','帕子挨上去，她就闭了眼。你说好了，她却轻轻答了一句：“还有呢。”'],
 luo:['罗绾青来讨一缕头发。你问做什么，她只摊开手给你看。掌心躺着一只针脚很密的小香囊，单留了一道口。','剪一缕给她，也讨一缕回来','她低头去找剪子，一绺头发从袖口滑了出来。原来她连你的那份也备好了。','给她一根发带，让她当面绣','她把发带缝在香囊里面。你问谁瞧得见，她把针尖往自己胸口一指。'],
 ji:['和春坊关门了。季沉香往你手里塞了个纸包，抬了抬下巴。“趁热。”你掂着倒像是刚出锅的糖炒栗子。','照她的口气问，一日吃几回','“每日一回，回回须我亲自看你吃。”她把一只短凳勾到身前，“坐下，头一回就在这儿。”','剥一颗递到她嘴边','她两手都是药汁，只好就着你的手吃。明明有水，吃过三颗她才肯去洗手。'],
 mei:['孟小满拿针线来补你袖口的小洞。你正要脱外衣，她赶紧按住。“穿着补才合身。”才补了三针，她把自己的袖子也缝了进去。','假装没看见，牵着她往外走','她半步一步地追上来，笑得气都接不上。“走慢些呀，线断了，我还得想别的法子。”','把针接过来，再添两针','小满捏住两只袖口抖了抖。“针脚不齐。不过，这可比我缝的牢靠。”'],
 bo:['柏应时摊开历书，叫你挑个好日子。你翻了一年，凡是你俩一道歇值的日子，底下都有个极淡的墨点。','挑明天，问他做什么去','“我原想着郊外看花，花还没开。”他把历书一合，“也好，明日看花苞。”','把今天也点上','“可今日只剩下半个时辰。”你拉他坐下。他翻过历书，给这个墨点补了一个圈。'],
 du:['杜晚汀招手叫你上船。船上已架了锅，水滚了半晌。你揭盖一看，锅里只有两片姜。他指着身后的钓竿。“菜还没来。”','坐在他身后，替他看浮子','浮子沉了三回，谁也没伸手。第四回你催他，他说：“嘘，你再靠一会儿。”','赶去桥头买条鱼','你拿鱼回来，他已钓了一条。“好，明晚还来。剩下这条得有人帮我吃。”'],
 pei:['裴令仪递来一张帖子，请你今晚赏月。你抬头看天，雨水正从伞骨上一串串地往下滴。他把帖子翻过来。“背面还有字。”','念出来，若雨，赏雨','他挨着你站到檐边。“若连雨也停了呢？”你想了想，提笔又添上两个字，赏你。','问他能不能只来见他','“那敢情好。”他从袖里抽出三张帖子，赏花、赏雪、赏灯，摞在一处，“省得我抄了。”'],
 xu:['许望舒问你，书里的情诗，念出来当真能讨人欢心么？你点头。他在灯下翻了半天，页页都有朱批，一首也挑不出来。','替他挑最短的那首','他念到末句，偏把书合了。你催他。他慢慢背完，望着你说：“这一句得看着人念。”','请先生自己写一句','他在纸上写了又涂，末了规规矩矩留下一句，明日也来好么。你在旁边批了个好。'],
 shao:['邵明珠给你看一笔算不平的账。左边写着两碗酒，右边写着一只簪子。她把发髻偏过来，空着一处。','从她袖里找出簪子，替她簪好','“眼光倒好。”她拿铜镜左照右照。你这才发觉，簪头那朵小花和你鬓边的是一对。','说酒我请，簪子你送我','“可算等着你这句了。”她抬手把簪子插进你发间，又拉着你走，“酒家我也挑好了。”'],
 wen:['闻照用边角料做了一面巴掌大的鼓。你接过来，敲了两下，一声也不响。他笑眯眯的，示意你把手掌贴在鼓背上。','闭眼，让他敲给你听','掌心里一下一下地跳，越来越快。你悄悄睁开眼。他早收了鼓，把你的手贴在了自己胸口。','拿鼓给他，照着自己的心跳敲','他数着数着，忽然腾出一只手，轻轻拢住你敲鼓的手指。“慢些。咱们又不赶路。”']
};
const familyPlans={
 shen:'沈既白放下卷宗，端端正正地答了声好。你要走，他又叫住你。“方才说得像过堂。我重说一遍。”他拉你坐在身边，“我盼着呢。”',
 lu:'陆含章喊了声好，把马惊得喷了个响鼻。他赶忙去顺马鬃，笑着跟它赔不是。“往后家里有小的了，咱俩都得学着轻声些。”',
 he:'贺行舟说他也想要。说话间他拿走窗台上那几只香盒，你问他做什么。他用手在窗边比了比。“这儿向阳，正好放张小床。”',
 du:'杜晚汀答应得爽快，提了灯就往船上去。你追到埠头，看见他蹲在船舷边，拿手量着栏杆之间的空隙。“得再添两根，省得往外钻。”',
 pei:'裴令仪说愿意。你问他王府里可有什么规矩。他想了想。“有一条，吃饭时不许笑。我小时候为这事挨过不少罚，咱们头一个废了它。”',
 qiu:'邱照野问了两遍，你点了两回头。他想笑，没笑出来，跑去船头吹了半天风。回来才说：“我也想要。”',
 yan:'严无咎把灯芯挑亮。“我愿意。”夜深了，他在灯下削一块木头。你凑近去看，是一只还没长耳朵的小兔。',
 bo:'柏应时说好。他在医署替人填了几百张生帖，竟记不起“父”字底下给留了多宽的地方。你拿手比给他看。“写得下你。”',
 xu:'许望舒应得干脆。你问他有了孩子头一件事教什么。他正往书架那边去，走到半道笑了。“劳你先教我怎么抱孩子罢。”',
 wen:'闻照把凳子搬近了些。“听清了。想再听你说一遍。”这一回你才开口，他就点了头。“好，咱们要个孩子。”'
};
// Each pregnancy keeps its own identity. Born children live independently of the latest pregnancy.
const childStages=[
 {id:'baby',label:'襁褓中',from:0},
 {id:'toddler',label:'幼童',from:4},
 {id:'school',label:'学龄',from:24},
 {id:'teen',label:'少年',from:48},
 {id:'adult',label:'成年',from:72}
];
const childMilestones=[
 {id:'walk',at:4,title:'松开那一根手指'},
 {id:'questions',at:12,title:'今天的第三个为什么'},
 {id:'school',at:24,title:'书袋里多出来的东西'},
 {id:'teen',at:48,title:'这一次，先敲门'},
 {id:'adult',at:72,title:'留给自己的一张路引'}
];
function familyEscape(value){return String(value??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))}
function childStage(child){const age=childAgeSeasons(child);return [...childStages].reverse().find(s=>age>=s.from)}
function childAgeSeasons(child,c=state.life){return Math.max(0,(Number(c?.s)||0)-(Number(child.birthSeason)||0))}
function childAgeText(child){
 const age=childAgeSeasons(child),years=Math.floor(age/4),months=(age%4)*3;
 if(!age)return '新生';
 return years?years+' 岁'+(months?' '+months+' 个月':''):months+' 个月';
}
function childName(child){return child.name||'第'+(child.order||1)+'个孩子'}
function renameFamilyChild(id,name){
 const child=familyChildren().find(x=>x.id===id),clean=String(name||'').trim();
 if(!child||(typeof familyCanControlChild==='function'&&!familyCanControlChild(child))||!clean||[...clean].length>12||/[\x00-\x1f\x7f]/.test(clean))return false;
 const old=childName(child);child.name=clean;
 if(state.life.family?.id===id)state.life.family.name=clean;
 (child.nameHistory??=[]).push({old,name:clean,season:state.life.s});
 return true;
}
function childPortraitSrc(child){
 const stage=childStage(child).id;
 return 'assets/family/'+child.appearanceParent+'/'+child.appearanceVariant+'/'+stage+'.webp';
}
function childPortraitFallbackSrc(child){const stage=childStage(child).id;return stage==='adult'?'':'assets/family/'+stage+'.webp'}
function familyChildRecord(f,order){
 return {id:f.id,order,source:'born',father:f.father,parentId:f.father,start:f.start,birthSeason:f.birthSeason??f.start+3,
  name:f.name||'',sex:f.sex||'',gift:f.gift||null,told:f.told||null,
  caregivers:f.told?[f.told]:[],memories:[],milestones:{},pending:[],traits:{},careSeasons:[],lastCare:-1};
}
function normaliseFamily(c=state.life){
 if(!c)return c;
 c.jobs??={};for(const id of officeKeys)c.jobs[id]??=newService();c.stock??={};
 c.children=Array.isArray(c.children)?c.children.filter(x=>x&&typeof x==='object'):[];
 c.familySeq=Math.max(Number(c.familySeq)||0,c.children.length,...c.children.map(x=>Number(String(x.id||'').match(/^child-(\d+)$/)?.[1])||0));
 const f=c.family;
 if(f&&typeof f==='object'){
  f.start=Math.max(0,Number(f.start)||0);
  if(!f.id)f.id='child-'+(++c.familySeq);
  f.birthSeason??=f.start+3;
  f.noticeRead??=!!f.told||(Number(f.answered)||-1)>f.start;
  if(f.born||c.s>=f.birthSeason){
   f.born=true;
   let child=c.children.find(x=>x.id===f.id);
   if(!child){child=familyChildRecord(f,c.children.length+1);c.children.push(child)}
   if(f.name&&!child.name)child.name=f.name;
   if(f.gift&&!child.gift)child.gift=f.gift;
   if(f.told&&!child.told){child.told=f.told;child.caregivers??=[];if(!child.caregivers.includes(f.told))child.caregivers.push(f.told)}
  }
 }
 c.children.forEach((child,i)=>{
  child.id||='child-'+(++c.familySeq);child.order??=i+1;
  child.birthSeason=Math.max(0,Number(child.birthSeason??(Number(child.start)||0)+3)||0);
  child.ageSeasons=childAgeSeasons(child,c);child.stage=childStages.filter(s=>child.ageSeasons>=s.from).at(-1).id;
  child.caregivers=Array.isArray(child.caregivers)?[...new Set(child.caregivers.filter(id=>correspondents[id]))]:child.told?[child.told]:[];
  child.memories=Array.isArray(child.memories)?child.memories:[];
  child.milestones=child.milestones&&typeof child.milestones==='object'?child.milestones:{};
  child.pending=Array.isArray(child.pending)?child.pending:[];child.traits??={};
  child.careSeasons=Array.isArray(child.careSeasons)?child.careSeasons:[];child.lastCare??=-1;
  child.custody=child.custody&&typeof child.custody==='object'?child.custody:{guardian:'self',mode:'home',since:child.birthSeason,visits:[]};
  child.custody.guardian??='self';child.custody.mode??=child.custody.guardian==='self'?'home':'foster';child.custody.since??=child.birthSeason;
  child.custody.visits=Array.isArray(child.custody.visits)?child.custody.visits:[];
  child.custody.history=Array.isArray(child.custody.history)?child.custody.history:[];
  child.custody.messages=Array.isArray(child.custody.messages)?child.custody.messages:[];
  child.practicedSeasons=Array.isArray(child.practicedSeasons)?child.practicedSeasons:[];
  child.knowledge=child.knowledge&&typeof child.knowledge==='object'?child.knowledge:{knownBy:child.told?[child.told]:[],policy:'unspoken',history:[]};
  child.knowledge.knownBy=Array.isArray(child.knowledge.knownBy)?[...new Set(child.knowledge.knownBy.filter(id=>correspondents[id]))]:[];
  child.knowledge.history=Array.isArray(child.knowledge.history)?child.knowledge.history:[];
  child.adultDisputes=Array.isArray(child.adultDisputes)?child.adultDisputes:[];
  child.source??='born';child.parentId??=child.source==='adopted'?(child.caregivers[0]||null):child.father;
  if(!child.name)child.name=['小禾','阿穗','青团','小桥','阿舟','小竹','阿宁','豆儿'][(child.order-1)%8];
  child.appearanceParent??=child.parentId||child.father||'unknown';
  for(const m of childMilestones)if(child.ageSeasons>=m.at&&!child.milestones[m.id]&&!child.pending.includes(m.id))child.pending.push(m.id);
 });
 const siblings={};
 for(const child of [...c.children].sort((a,b)=>a.birthSeason-b.birthSeason||a.order-b.order)){
  const same=siblings[child.appearanceParent]||0;
  child.siblingIndex??=same;
  child.appearanceVariant??='abcd'[child.siblingIndex%4];
  siblings[child.appearanceParent]=Math.max(same,child.siblingIndex+1);
 }
 c.familyVersion=2;
 if(typeof normaliseFamilyExchange==='function')normaliseFamilyExchange(c);
 return c;
}
function familyChildren(){return normaliseFamily().children}
function familyHasSharedHistory(id){
 const c=normaliseFamily();
 return c.family?.told===id||c.children.some(x=>x.told===id||x.caregivers.includes(id));
}
function familyLovers(){
 const pending=secretPairs();
 return Object.keys(privateMoments).filter(id=>isLover(id)&&loveOpen(id)&&!pending.some(q=>q.hurt===id));
}
function familyPartners(){return familyLovers().filter(id=>Object.hasOwn(familyPlans,id))}
function familyFathers(){return familyPartners().filter(id=>typeof romanceFamilyReady==='function'?romanceFamilyReady(id):intimacy(id)>=6&&isLover(id))}
function familyAdopters(){return familyLovers().filter(id=>typeof romanceFamilyReady==='function'?romanceFamilyReady(id):intimacy(id)>=6&&isLover(id))}
function familyHint(id){return typeof romanceFamilyHint==='function'?romanceFamilyHint(id):correspondents[id][0]+'还想与你多经历一些事。亲密度达到 6，再来商量孩子。'}
function familyPregnancyStep(c=normaliseFamily()){
 const f=c.family;if(!f)return null;
 const elapsed=c.s-f.start;
 if(f.born){const child=c.children.find(x=>x.id===f.id);if(child&&typeof familyCanControlChild==='function'&&!familyCanControlChild(child))return null;return !f.gift?'gift':null}
 if(elapsed>=2&&!f.name)return 'name';
 if(elapsed>=1&&!f.noticeRead)return 'tell';
 return null;
}
function familyCanPlan(){const c=normaliseFamily();return (!c.family||c.family.born)&&familyFathers().length>0}
function familyReady(id){
 const c=normaliseFamily();if(!c.easy)return false;
 if(/^(transfer|redeem|contract|exchangeevent)-/.test(id))return typeof familyExchangeReady==='function'&&familyExchangeReady(id);
 if(id.startsWith('request-')){
  const q=typeof childRequest==='function'&&childRequest(c.children.find(x=>x.id===id.slice(8)));
  return !!q&&q.phase!=='wait';
 }
 if(id.startsWith('scene-'))return typeof familySceneChild==='function'&&!!familySceneChild(id.slice(6));
 const controlled=id.match(/^(guardian|return|visit|career|bring|growth|care|gift|rename|rivalry)-(.+)$/);
 if(controlled){const child=c.children.find(x=>x.id===controlled[2]);if(child&&typeof familyCanControlChild==='function'&&!familyCanControlChild(child))return false}
 if(id==='album')return !!(c.family||c.children.length);
 if(id==='child')return c.children.length>0;
 if(id==='chance')return !!c.moment&&familyLovers().includes(c.moment);
 if(id==='plan')return !c.family||c.family.born;
 if(id==='adopt')return familyAdopters().length>0;
 if(id.startsWith('parentage-'))return !!familyParentageContext(id.slice(10));
 if(id.startsWith('rivalry-'))return !!familyRivalryContext(id.slice(8));
 if(id.startsWith('guardian-'))return !!c.children.find(x=>x.id===id.slice(9));
 if(id.startsWith('return-'))return !!c.children.find(x=>x.id===id.slice(7)&&!familyChildIsHome(x));
 if(id.startsWith('visit-'))return !!c.children.find(x=>x.id===id.slice(6)&&!familyChildIsHome(x));
 if(id.startsWith('career-'))return !!c.children.find(x=>x.id===id.slice(7)&&childAgeSeasons(x)>=24);
 if(id.startsWith('bring-'))return !!c.children.find(x=>x.id===id.slice(6)&&familyChildIsHome(x));
 if(id.startsWith('growth-'))return !!c.children.find(x=>x.id===id.slice(7)&&x.pending.length);
 if(id.startsWith('care-'))return !!c.children.find(x=>x.id===id.slice(5)&&x.lastCare!==c.s);
 if(id.startsWith('gift-'))return !!c.children.find(x=>x.id===id.slice(5)&&!x.gift);
 if(id!=='home')return false;
 return !!familyPregnancyStep(c)||familyCanPlan();
}
function familyPrompt(){
 const c=normaliseFamily();
 // A result panel can show the next action before the player dismisses it.
 if((!c.job&&!c.registered)||c.hearing||c.used>=4||(c.s===12&&!c.extended))return null;
 const step=familyPregnancyStep(c);
 if(step){
  const [label,short,reason]={tell:['把有孕的事告诉谁？','告诉谁','也可以先留在自己心里。'],name:['给孩子起个小名','取小名','已经能感觉到胎动，先想个日常叫得响的名字。'],gift:['看看刚出生的孩子','看孩子','孩子已收入家中名册，挑一件满月纪念。']}[step];
  return {key:'family:home',label,short,reason:reason+'不花行动。'};
 }
 const child=c.children.find(x=>x.pending.length&&(typeof familyCanControlChild!=='function'||familyCanControlChild(x)));
 if(child){const m=childMilestones.find(m=>m.id===child.pending[0]);return {key:'family:growth-'+child.id,label:childName(child)+'有了新变化',short:'陪孩子',reason:m.title+'。可以晚些看，孩子照常长大。'}};
 if(familyReady('chance')){
  const name=correspondents[c.moment][0];
  return {key:'family:chance',label:name+'留你说句悄悄话',short:'听悄悄话',reason:name+'落在后面，像有话想单独跟你说。这一季去见面不花行动。'};
 }
 return null;
}
function familyButton(){
 const c=normaliseFamily(),f=c.family;let html='';
 if(familyReady('chance')&&lifeReady('family:chance'))html+=lbutton('family:chance',correspondents[c.moment][0]+'留你说句悄悄话','本季偶遇 · 不花行动');
 if(c.children.length||f)html+=lbutton('family:album','家中孩子'+(c.children.length?' · '+c.children.length+' 人':''),'看形象、年龄和一起经历的事 · 不花行动');
 const step=familyPregnancyStep(c);
 if(step&&lifeReady('family:home')){const p=familyPrompt();if(p?.key==='family:home')html+=lbutton(p.key,p.label,p.reason)}
 if(!f||f.born){
  if(familyPartners().length)html+=lbutton('family:plan',c.children.length?'再商量要一个孩子':'商量要个孩子','先看对方的想法，选定才花 1 次行动。',!lifeReady('family:plan'));
  if(!familyFathers().length){const near=familyPartners().sort((a,b)=>intimacy(b)-intimacy(a))[0];if(near)html+='<p>'+familyEscape(familyHint(near))+'</p>'}
 }else html+='<p>'+['你们约好要孩子，下一季会有消息。','已有身孕，预计再过两季出生。','预计下一季出生。'][Math.min(2,c.s-f.start)]+'</p>';
 if(familyAdopters().length)html+=lbutton('family:adopt','和恋人商量领养一个孩子','任何成年恋人都能共同领养，先看再决定。',!lifeReady('family:adopt'));
 return html;
}
function familySheetHTML(){
 const c=normaliseFamily(),f=c.family;
 const intro='<p>一年有四季。孩子从出生那一季起计算年龄，过季会自然长大。查看名册不花行动，也不会催快时间。</p>';
 const pregnancy=f&&!f.born?'<h3>这一胎</h3><p>孩子的父亲是'+familyEscape(correspondents[f.father]?.[0]||'未记名')+'，预计'+dateName(f.birthSeason)+'出生。'+(f.name?'小名已定为'+familyEscape(f.name)+'。':'还没取小名。')+'</p>':'';
 const cards=c.children.map(child=>lbutton('family:child:'+child.id,familyEscape(childName(child))+' · '+childAgeText(child),childStage(child).label+' · '+((typeof childRequestLabel==='function'&&childRequestLabel(child))||(typeof hearthActive==='function'&&familyCanControlChild(child)&&hearthActive(child)?'接着过完这半日':child.pending.length?'有 '+child.pending.length+' 段成长经历可看':'看看这季的生活')))).join('');
 return intro+pregnancy+(cards||'<p>家里还没有已出生的孩子。</p>')+((!f||f.born)?lbutton('family:plan',c.children.length?'再商量要一个孩子':'商量要个孩子','选择成年恋人，先听想法，再决定。',!lifeReady('family:plan')):'')+(familyAdopters().length?lbutton('family:adopt','和恋人商量领养一个孩子','先看看，再决定是否接回家。',!lifeReady('family:adopt')):'')+lifeBack('romances');
}
function childSheetHTML(id){
 const child=familyChildren().find(x=>x.id===id);if(!child)return '<p>没有找到这名孩子的记录。</p>'+lifeBack('family:album');
 const name=familyEscape(childName(child)),father=familyEscape(correspondents[child.father]?.[0]||'未记名'),src=childPortraitSrc(child);
 const art=src?'<img src="'+src+'" alt="'+name+' · '+childStage(child).label+'" onerror="this.hidden=true">':'';
 const carers=child.caregivers.map(id=>correspondents[id]?.[0]).filter(Boolean);
 const traits=Object.entries(child.traits).filter(([,n])=>n>0).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([id])=>({explore:'遇到新东西，愿意先试一试',listen:'喜欢把当天的事说给你听',learn:'总想弄清东西为什么会这样',make:'喜欢自己动手做点东西',choose:'越来越愿意自己拿主意'})[id]).filter(Boolean);
 const memoir=child.memories.map(m=>'<h4>'+familyEscape(m.title)+' · '+dateName(m.season)+'</h4><p>'+familyEscape(m.text)+'</p>').join('');
 const home=familyChildIsHome(child),adult=childStage(child).id==='adult',guardian=correspondents[child.custody.guardian]?.[0],career=familyChildCareerText(child);
 const parentage=familyParentageContext(child.id),dispute=familyRivalryContext(child.id);
 const invitation=typeof childRequestLink==='function'?childRequestLink(child):'';
 const parent=child.source==='adopted'?'共同领养 '+familyEscape(correspondents[child.parentId]?.[0]||'未记名')+' · 生父未记载':'父亲 '+father;
 if(typeof familyExchangeActive==='function'&&familyExchangeActive(child))return '<div class="profile">'+art+'<div><h3>'+name+' · '+childAgeText(child)+'</h3><p>'+childStage(child).label+' · '+dateName(child.birthSeason)+'出生</p><p>'+parent+'</p>'+(child.legalName?'<p>登记名 '+familyEscape(child.legalName)+'</p>':'')+'</div></div><p>'+familyEscape(familyExchangeChildText(child))+'</p>'+invitation+familyExchangeLinks(child)+'<h4>原有亲缘</h4><p>'+familyEscape(familyKnowledgeText(child))+'</p><details><summary>过往与契约记录 · '+child.memories.length+' 段</summary>'+memoir+'</details>'+lifeBack('family:album');
 return '<div class="profile">'+art+'<div><h3>'+name+' · '+childAgeText(child)+'</h3><p>'+childStage(child).label+' · '+dateName(child.birthSeason)+(child.source==='adopted'?'以婴儿身份入户':'出生')+'</p><p>'+parent+'</p>'+lbutton('family:rename-'+child.id,adult?'商量换个称呼':'改小名',adult?'和本人说定后改，不花行动':'名字可以自己取，不花行动',typeof familyCanControlChild==='function'&&!familyCanControlChild(child))+'</div></div>'+
 invitation+(typeof familySceneLink==='function'?familySceneLink(child):'')+
 (typeof familyExchangeLinks==='function'?familyExchangeLinks(child):'')+
 '<p>'+childEveryday(child)+'</p><p>你是孩子的母亲。'+(carers.length?'曾一同照料的人有'+familyEscape(carers.join('、'))+'。':'你可以自己照料，也可以请愿意帮忙的人一起来。')+'</p>'+(traits.length?'<p>'+traits.map(familyEscape).join('，')+'。</p>':'')+
 '<h4>这季住在哪里</h4><p>'+(home?'住在你身边。':(childStage(child).id==='adult'?'暂住':'暂托')+'在'+familyEscape(guardian||'原看护人')+'处，自'+dateName(child.custody.since)+'起。')+'</p>'+
 lbutton('family:guardian-'+child.id,adult?'商量搬去谁家暂住':home?'商量请谁照料':'另选一位照料人',adult?'由本人一起商量。用 1 次行动，初次安置陌生住处花 3 钱。':'用 1 次行动。相熟者不另收费，初次托付陌生人花 3 钱。',!lifeReady('family:guardian-'+child.id))+
 (!home?lbutton('family:visit-'+child.id,'去看'+name,'用 1 次行动，不花钱。想再去仍可安排。',!lifeReady('family:visit-'+child.id))+lbutton('family:return-'+child.id,adult?'商量与'+name+'一起回家':'接'+name+'回家',adult?'由本人一起商量，用 1 次行动，不花钱。':'用 1 次行动，不花钱。原有身世和回忆都保留。',!lifeReady('family:return-'+child.id)):
 lbutton('family:bring-'+child.id,state.life.accompanyChild===child.id?'当差同行已开启，点此暂停':adult?'下回当差与'+name+'同行':'下回当差带'+name+'同行',adult?'一起商量同行，不额外占行动，实际办事会留记录。':'不额外占行动。真正当差才记一次见习，每季记一次。',!lifeReady('family:bring-'+child.id)))+
 '<h4>学艺与以后的路</h4><p>'+familyEscape(career)+'</p>'+(childAgeSeasons(child)>=24?lbutton('family:career-'+child.id,'和'+name+'商量学业或职业','用 1 次行动，材料或束脩会写在选项里。',!lifeReady('family:career-'+child.id)):'')+
 (child.custody.messages.length?'<details><summary>照料处捎来的消息</summary>'+child.custody.messages.slice(-6).map(m=>'<p>'+dateName(m.season)+' · '+familyEscape(m.text)+'</p>').join('')+'</details>':'')+
 (child.pending.length?lbutton('family:growth-'+child.id,'看'+name+'的新变化',childMilestones.find(m=>m.id===child.pending[0]).title+' · 不花行动',!lifeReady('family:growth-'+child.id)):'')+
 (typeof familySceneLink==='function'?'':lbutton('family:care-'+child.id,'这季陪'+name+'做一件事',child.lastCare===state.life.s?'这季已经专门陪过，仍可查看回忆':'用 1 次行动，可选独自照料或请恋人同行',!lifeReady('family:care-'+child.id)))+
 '<h4>家里的旧物</h4><p>'+(child.gift==='print'?'满月留下的小脚印。':child.gift==='bell'?'一枚常挂在床边的小铜铃。':'还没挑满月纪念，随时可以补留一件。')+'</p>'+(!child.gift?lbutton('family:gift-'+child.id,'补留一件满月纪念','不花行动',!lifeReady('family:gift-'+child.id)):'')+
 (parentage?'<h4>谁知道身世</h4><p>'+familyEscape(familyKnowledgeText(child))+'</p>'+lbutton('family:parentage-'+child.id,'决定把生父的名字告诉谁','用 1 次行动，已经说出的事实会保留。',!lifeReady('family:parentage-'+child.id)):'')+
 (dispute?lbutton('family:rivalry-'+child.id,dispute.dispute?'再谈两人的照料要求':'把生父与照料人的芥蒂摆到桌上','只处理已有矛盾，孩子的住处由你选。',!lifeReady('family:rivalry-'+child.id)):'')+
 '<details'+(!memoir?' open':'')+'><summary>一起长大的日子 · '+child.memories.length+' 段</summary>'+(memoir||'<p>还没有专门记下的成长经历。过季后，新的变化会留在这里。</p>')+'</details>'+lifeBack('family:album');
}
function childEveryday(child){
 if(typeof familyExchangeActive==='function'&&familyExchangeActive(child))return familyExchangeChildText(child);
 return ({baby:'孩子睡醒时会先找熟悉的声音。襁褓松了，手便从里面伸出来，攥到什么都不肯放。',toddler:'小鞋放在门边，常常一顺儿朝着同一个方向。孩子已经能自己走到你身旁，话说得慢，想说的却很多。',school:'书袋里夹着揉过又抚平的习字纸。孩子开始有自己的朋友，会把一路看见的热闹留到饭桌上讲。',teen:'从前够不到的门闩，如今一伸手就能碰着。孩子开始在意自己的屋子和约定，也会留意你哪天回来得晚。',adult:'衣裳已经按成年人的尺寸重裁。孩子会同你商量去处，也能为自己的决定承担日常的责任。'})[childStage(child).id];
}
const familyCareers={
 ink:{name:'读书与抄写',early:'认字、记账和写家书',apprentice:'书铺学徒',role:'书铺抄手',mentor:'xu'},
 herb:{name:'药坊与医理',early:'认药草、分药包和记方名',apprentice:'药坊学徒',role:'和春坊医助',mentor:'ji'},
 tide:{name:'船行与漕运',early:'认水路、点货和算船钱',apprentice:'船行学徒',role:'船行管事',mentor:'du'},
 seal:{name:'门署与值守',early:'记时、识门牌和核更簿',apprentice:'门署学徒',role:'门署值事',mentor:'yan'},
 craft:{name:'工匠与制器',early:'量尺寸、识木料和做小器物',apprentice:'作坊学徒',role:'制器匠人',mentor:'wen'}
};
function familyChildIsHome(child){return !child.custody||child.custody.guardian==='self'}
function familyChildCareerText(child){
 const plan=child.childCareerPlan,age=childAgeSeasons(child);
 if(!plan)return age<24?'还小，先从日常见闻慢慢发现喜欢什么。':'还没定下方向。可以先试学，也可以以后再商量。';
 const route=familyCareers[plan.route];if(!route)return '先前的学艺记录仍保存在名册中。';
 const label={exploring:'正在试学'+route.early,apprentice:'正在拜师学艺 · '+route.apprentice,probation:'正在见习，满四季后正式入行',working:'已经入行 · '+route.role}[plan.phase];
 return label+'。'+(plan.mentor&&correspondents[plan.mentor]&&npcAlive(plan.mentor)?'师长是'+correspondents[plan.mentor][0]+'。':'')+'陪同见习已记 '+(plan.practice||0)+' 季。'+(plan.phase==='working'?'约好每季留 1 钱添家用。':'方向可以再商量，先前学过的事会留在记录里。');
}
function familyGuardianFee(child,id){
 const b=bondOf(id);
 return child.caregivers.includes(id)||isLover(id)||b.step===1||b.step===2||b.step===3||b.like>=2?0:3;
}
function familyGuardianScene(kind,child,id){
 const data=typeof guardianScenes!=='undefined'?guardianScenes[id]?.[kind]:null;
 const name=childName(child),who=correspondents[id]?.[0]||'照料人';
 if(data)return data.replaceAll('{child}',name).replaceAll('{guardian}',who).replaceAll('{father}',correspondents[child.father]?.[0]||'尚未记明的生父').replaceAll('{lover}',who);
 return ({body:who+'先问'+name+'平日什么时候睡、爱吃什么，又让你说清这次托付想持续多久。对方有自己的活计，能应下的时辰和需要你配合的事，都得当面说明。',accept:who+'把孩子带来的包袱打开，先认过旧衣和常用的小物。你们将住处、日常往来和有事怎样找人逐一说清，才把东西放好。孩子的来处仍照原样记在家中名册，这一回托付不会替谁改了身世。',return:who+'将小衣、旧物和这段日子的记事一并交来。你没有只接走一个人，也问过几件发生在自己不在时的小事。临走前，双方又说好往后怎样来往，原先这段照料仍留在孩子的记忆里。'})[kind];
}
function familyGuardianDecision(uid){
 const child=familyChildren().find(x=>x.id===uid);if(!child)return episode('找不到记录','先回家中名册看看。',[]);
 const name=childName(child),adult=childStage(child).id==='adult';
 const opts=Object.keys(correspondents).filter(id=>npcAlive(id)&&id!==child.custody.guardian).map(id=>{
  const fee=familyGuardianFee(child,id),who=correspondents[id][0];
  return move((adult?'商量暂住在':'请')+who+(adult?'处':'照料'+name),'用 1 次行动。'+(fee?'花 3 钱备齐初次照料的用物。':'已经相熟，不另收钱。'),familyGuardianScene('body',child,id)+'\n'+familyGuardianScene('accept',child,id),fee?{money:-fee}:{},{familyAct:'guardian:'+uid+':'+id});
 });
 opts.push(move('暂不托付，先按现在的安排','不花行动。','你把几种住处都记下，留待自己想清楚再说。',{}, {familyAct:'later',free:true}));
 return episode(adult?'商量一处新的暂住地':'想请谁照料'+name,'你想把'+name+'的日常交给另一个成年人分担。'+(adult?'孩子已经成年，这次商量的是暂住和往来，去处也会同本人讲清。':'对方可以是孩子的生父、你的恋人，也可以是有交情的另一个人。')+'\n无论挑谁，孩子原来的身世、形象和已经长大的年岁都保留。托付以后每季会有消息，你能专门去探望，也能亲自接回。初次尚不相熟的人，需要三钱备齐用物；相熟的人不另收费。每个愿意接下的人，也有自己的事情和能照料的时辰，选定后要当面说清。',opts);
}
function familyReturnDecision(uid){
 const child=familyChildren().find(x=>x.id===uid),guardian=child?.custody.guardian,adult=childStage(child).id==='adult';
 return episode(adult?'商量与'+childName(child)+'一起回家':'把'+childName(child)+'接回家',familyGuardianScene('return',child,guardian),[
  move(adult?'说好回家暂住，各自的事再商量':'今天接回家，往后由我安排','用 1 次行动，不花钱。',familyGuardianScene('return',child,guardian)+'\n'+(adult?'你们将回去后的住处和各自要做的事说定。旧衣与自己的纸笔由本人收好，到了门口还会回来同原来同住的人道别。换一个住处，不会将先前过的日子抹去。':'回到熟悉的门口，'+childName(child)+'先去看先前放东西的位置。你把包袱放低，等孩子自己一样样拿出来。这段不在你身边的日子不会被擦掉，往后的住处却已经重新有了准话。'),{}, {familyAct:'return:'+uid}),
  move('这次先不改住处','不花行动。','你说等安排妥当再来，两边都照眼下说好的日子过。',{}, {familyAct:'later',free:true})]);
}
function familyVisitDecision(uid){
 const child=familyChildren().find(x=>x.id===uid),who=correspondents[child.custody.guardian]?.[0]||'照料人',name=childName(child);
 return episode('去'+who+'处看'+name,'你照约到了门口，没急着叫人收拾。'+who+'把这几日吃住和出门的事说给你听，又将一把凳子留在旁边，让你同孩子单独坐一阵。'+name+'先讲了一件小事，讲到中间停下来，看看你是不是还赶着走。\n你把手里的东西放稳，告诉孩子今日就是专门来的。窗外仍有人来找照料人办事，屋里这段时辰却先留给你们。你想听孩子自己说近来的日子，还是一起出去走一小段，再回来吃饭？',[
  move('坐下来，先听孩子讲完','用 1 次行动，不花钱。',name+'说得东一句西一句，你没有替排好先后。原先担心开口便被问功课的话，也慢慢讲出来。告辞前，你将下回来探望的日子说清，孩子自己又重复了一遍。',{}, {familyAct:'visit:'+uid+':talk'}),
  move('和孩子一起出去走一段','用 1 次行动，不花钱。','你们从门口走到街角，'+name+'给你指新认得的摊子和熟人。回去时你们并肩提着一小袋吃食，'+who+'替开门，问方才哪一段路最热闹。孩子先看你一眼，自己把话接了过去。',{}, {familyAct:'visit:'+uid+':walk'})]);
}
// A child gets one chance to spend the samples saved up for a personal interest.
// The choice is optional. Interest follows lived experience, not the player's job.
const childAmbitions={
 ink:['我想写话本。有人等下一回，明日我就有事可做。','书铺拿出一张虫蛀的残页。{n}把纸举到窗下，半晌没说话，忽然拿起笔，在破洞旁画了只张嘴的小虫。'],
 herb:['我想去药坊。总有人进门喊药名，却没个人先问一句，哪里疼？','{n}替柜上分药纸，先把字抄得大大的。“方才那位婆婆，看小字得把纸贴在鼻子上。”'],
 tide:['我想知道那些船开到哪里去。总看着人家走，哪天也想自己去一趟。','船行摊开水路图。{n}把竹尺搁在图上，手指沿着浅浅一道蓝线，一直划到纸外头。'],
 seal:['我想去看城门。要是有人赶着回家，我得知道哪一更还来得及。','木牌排了一桌，{n}翻出磨得最旧的一块。“这块天天有人摸，想必是回家最近的门。”'],
 craft:['我想自己做把椅子，腿长腿短都能坐的那种。你老坐在门槛上，冬天多凉。','师傅拿来一块翘边的木头。{n}沿着木纹画了两条腿，又翻过面去，画了只打盹的猫。“椅子底下得留它的位置。”']
};
function childInclination(ch){
 if(ch.stage==='adult'||ch.requests?.startedStudy||!Object.keys(ch.requests?.done||{}).length)return '';
 const trait=Object.entries(ch.traits).filter(([,value])=>value>0).sort((a,b)=>b[1]-a[1])[0]?.[0];
 return ({learn:'ink',listen:'herb',explore:'tide',choose:'seal',make:'craft'})[trait]||'';
}
function familyCareerDecision(uid){
 const child=familyChildren().find(x=>x.id===uid),age=childAgeSeasons(child),name=childName(child),old=child.childCareerPlan;
 const wish=childInclination(child);
 const opts=Object.entries(familyCareers).map(([route,data])=>{
  let phase=age<48?'exploring':age<72?'apprentice':old?.route===route&&old.phase==='apprentice'&&state.life.s-old.since>=4?'working':'probation';
  if(old?.route===route&&old.phase==='working')phase='working';
  const personal=route===wish,material=!personal&&!!child.hearthMaterials?.[route],cost=(phase==='exploring'?1:2)-(material||personal?1:0);
  const verb={exploring:'试学',apprentice:'拜师学',working:'正式做',probation:'先去见习'}[phase];
  const hint='用 1 次行动，'+(personal?'孩子自备材料省 1 钱，':material?'用留好的材料省 1 钱，':'')+(cost?'花 '+cost+' 钱'+(phase==='exploring'?'备材料。':'备材料与束脩。'):'不花钱。')+(phase==='probation'?'见习四季后正式入行。':phase==='working'?'从下季起，每季留 1 钱添家用。':'以后仍能换方向。');
  const response=personal?'“真的？我都备好了！”'+name+'从桌下捧出一只旧布包，解开的手比你还快。':wish?'“那我先试试。原先想学的东西，我可还留着。”'+name+'把旧布包放回原处。':'';
  const detail=childAmbitions[route][1].replaceAll('{n}',()=>name);
  return move((personal?'孩子想学 · ':'')+verb+' · '+(phase==='working'?data.role:data.name),hint,response+detail+'\n'+(phase==='exploring'?'眼下是试学，课余也仍有自己的日子，喜欢或不喜欢都可以往后再说。':phase==='apprentice'?'你们将拜师的日子和课业安排写清，原先学过的本事也不会因此作废。':phase==='probation'?'这门活还没真正做熟，先用四季见习，再正式领差事。开始和结束的日子一并写在纸上。':'原先学过的活计终于能自己做完，孩子同你约好，从下季起每季留下一钱添家用，其余照自己的打算安排。'),{money:-cost},{familyAct:'career:'+uid+':'+route+':'+phase});
 });
 opts.push(move('先听想法，这次不定方向','不花行动。','你将看过的几处留在纸上，孩子也添了自己想问的问题。等想清楚，再去试一回。',{}, {familyAct:'later',free:true}));
 return episode('和'+name+'商量以后的路',familyChildCareerText(child)+'\n'+(wish?name+'说：“'+childAmbitions[wish][0]+'”材料已经备好，头一回学「'+familyCareers[wish].name+'」可省 1 钱。\n':'')+(age<48?'这是课余试学，先挑一门喜欢的，十二岁再拜师。':age<72?'现在可以拜师。学够四季，十八岁就能选这行领工钱。':'拜师已满四季就能入行。新行当先见习一年。入行后每季添一钱家用，还会请你一起办事。'),opts);
}
function familyBringDecision(uid){
 const child=familyChildren().find(x=>x.id===uid),on=state.life.accompanyChild!==uid,name=childName(child);
 return episode(on?'下一回当差，一起走':'暂时各做各的事',on?'你同'+name+'说起自己当差的地方，把会见到的人和要做的活讲清。小的孩子先安排在自己看得见的地方，已经会学事的可以在空闲时看看、问问。同行使用你原本那一次当差行动，不另扣一次。':'你将同行的安排暂时收起，孩子原先学过的事仍留在名册，往后想再一起去，也能重新说定。',[
  move(on?'开启同行，当差时一起去':'暂停同行','不花行动。真正当差后才记录见习。',on?'出门前，你替孩子留好放东西的位置，也让孩子将自己要带的东西收稳。约定的是下一回真正当差，眼下仍各自做完手边的事。':'你们重新说好今日各自在哪里，谁先回家便留一盏灯。',{}, {familyAct:'bring:'+uid+':'+(on?'on':'off'),free:true})]);
}
function familyWorkContext(){
 const c=state.life,child=c?.children?.find(x=>x.id===c.accompanyChild);if(!child||!familyChildIsHome(child))return '';
 const name=childName(child),young=childAgeSeasons(child)<4;
 const work={ink:'你核完一页字，便转过来看看。桌边另留一张干净的纸，能认字的自己试着写，小的先听你念两句。',herb:'你将配好的药另放高处，空闲时给孩子看洗净晒干的叶子。活计仍按原来的方子做，孩子只在你看得见的地方认东西。',tide:'你在岸上核完一批货，转头同孩子指认船上的记号。卸货仍由熟手来做，空下来才一起数清哪条船已经归岸。',seal:'你交班前将灯和更簿逐一核过，再同孩子讲每道门为什么有自己的名字。空着的旧木牌交到手里，孩子也照着认了一遍。'}[c.job]||'你把手边的活做完一段，便回头看看。孩子将一路见过的人和东西指给你听，你们约好收工后再把没说完的话接上。';
 return '\n'+(young?'你把'+name+'的小篮放在自己随时看得见的内间，空下手便来照看。':name+'照约跟你同行，先将自己的东西收在一旁。')+work;
}
function recordFamilyWork(notes=[]){
 const c=normaliseFamily(),child=c.children.find(x=>x.id===c.accompanyChild);
 if(!child||!familyChildIsHome(child)||child.practicedSeasons.includes(c.s))return;
 child.practicedSeasons.push(c.s);
 if(child.childCareerPlan)child.childCareerPlan.practice=(child.childCareerPlan.practice||0)+1;
 child.memories.push({title:'跟你去当差的一天',season:c.s,text:familyWorkContext().trim(),kind:'work',office:c.job||null});
 notes.push(childName(child)+'这季同行的见习已记入名册，再次查看不会重复记。');
}
function familyKnowsParentage(child,id){return !!child.knowledge?.knownBy?.includes(id)}
function familyKnowledgeText(child){
 if(child.source==='adopted')return '原有身世只按能查到的事实记载，不替未知的生父填名字。';
 const known=(child.knowledge?.knownBy||[]).map(id=>correspondents[id]?.[0]).filter(Boolean);
 return (known.length?'已经亲口告知'+known.join('、')+'。':'尚未向其他人亲口公开。')+'真实亲缘仍记在家用名册，照料关系不会替它改名。';
}
function familyParentageContext(route){
 const [uid,target]=route.split('~'),c=normaliseFamily(),child=c.children.find(x=>x.id===uid);
 if(!child||child.source==='adopted'||!child.father||!npcAlive(child.father))return null;
 const choices=familyLovers().filter(id=>id!==child.father);if(!choices.length)return null;
 const lover=[target,child.knowledge.target,c.lastLove,...choices].find(id=>choices.includes(id));
 return {child,father:child.father,lover,choices};
}
function familyDramaText(text,context){
 return String(text||'').replaceAll('{child}',childName(context.child)).replaceAll('{father}',correspondents[context.father]?.[0]||'孩子的生父').replaceAll('{lover}',correspondents[context.lover]?.[0]||'现恋人').replaceAll('{guardian}',correspondents[context.guardian]?.[0]||'原照料人');
}
function familyParentageDecision(route){
 const ctx=familyParentageContext(route);if(!ctx)return episode('先看看眼前的人','只有真实生父与另一位现恋人都能联系时，才有这场对话。',[]);
 const data=familyDramaScenes.disclose;
 const opts=data.options.map(o=>{
  const already=o.tag==='tell-father-only'&&familyKnowsParentage(ctx.child,ctx.lover);
  return move(o.title,'用 1 次行动。'+o.hint,familyDramaText(o.text,ctx),{}, {familyAct:'parentage:'+ctx.child.id+':'+ctx.lover+':'+o.tag,...(already?{locked:correspondents[ctx.lover][0]+'已经知道事实，无法再变回不知情。'}:{})});
 });
 for(const id of ctx.choices.filter(id=>id!==ctx.lover))opts.push(move('改和'+correspondents[id][0]+'谈这件事','不花行动，先换这次谈话对象。','你将要找的人想清，决定下一回亲口同'+correspondents[id][0]+'讲。眼前尚未增加谁的知情范围。',{}, {familyAct:'parentage-target:'+ctx.child.id+':'+id,free:true}));
 return episode(data.title,'这次要面对的现恋人是'+correspondents[ctx.lover][0]+'。'+familyKnowledgeText(ctx.child)+'\n'+familyDramaText(data.body,ctx),opts);
}
function familyRivalryContext(uid){
 const c=normaliseFamily(),child=c.children.find(x=>x.id===uid);if(!child||!child.father||child.source==='adopted'||!familyKnowsParentage(child,child.father)||!npcAlive(child.father))return null;
 const unresolved=child.adultDisputes.find(d=>d.stage!=='settled'&&npcAlive(d.guardian)&&npcAlive(d.father));
 if(unresolved)return {child,father:unresolved.father,guardian:unresolved.guardian,dispute:unresolved};
 const father=child.father,guardian=child.custody.guardian;if(guardian==='self'||guardian===father||!npcAlive(guardian))return null;
 if(child.adultDisputes.some(d=>d.father===father&&d.guardian===guardian&&d.stage==='settled'))return null;
 const pair=rivalPair(father,guardian),rival=c.rivalries?.[pair];
 const secret=secretPairs().some(q=>[q.first,q.with].includes(father)&&[q.first,q.with].includes(guardian)&&(q.hurt||q.waiting));
 if(!secret&&!['fight','split','cut'].includes(rival?.stage))return null;
 return {child,father,guardian,source:secret?'private-relationship':'rivalry'};
}
function familyRivalryDecision(uid){
 const ctx=familyRivalryContext(uid);if(!ctx)return episode('眼前没有这场争执','两人没有已发生的芥蒂，不会凭空因孩子变成仇家。',[]);
 const data=familyDramaScenes.rivalGuardian;
 const consequences={
  'choose-guardian':'维持现照料人。生父仍有亲密时，首次选择减 1。',
  'switch-father':'改由生父照料。原照料人仍有亲密时，首次选择减 1。',
  'keep-home':'接回自己身边，成人分歧留待另谈。',
  'provoke-rivalry':'维持现住处，主动加深两个成人的较劲。双方仍有亲密时，首次选择各减 1。'
 };
 const opts=data.options.map(o=>move(o.title,'用 1 次行动，不花钱。'+consequences[o.tag],familyDramaText(o.text,ctx),{}, {familyAct:'adult-drama:'+uid+':'+ctx.guardian+':'+o.tag}));
 if(ctx.dispute)opts.push(move('分别谈妥照料与探望，不再拿孩子比较','用 1 次行动，不花钱。只了结本次家庭安排，原有恋爱矛盾仍可另谈。','你将'+correspondents[ctx.father][0]+'与'+correspondents[ctx.guardian][0]+'各自愿意做的事记清，先排好见面和送信的时辰，不替任何一人许下一段恋爱。两个人仍有自己的不快，却终于不再借孩子住在哪里追问谁胜谁负。眼前的安排就照这一回亲口说定的过。',{}, {familyAct:'adult-settle:'+uid+':'+ctx.dispute.id}));
 const current=familyChildIsHome(ctx.child)?'孩子这会儿住在你身边。':'孩子当前住在'+correspondents[ctx.child.custody.guardian]?.[0]+'处。';
 const body=ctx.dispute?current+'你想把上回留着的要求重新谈清。生父是'+correspondents[ctx.father][0]+'，先前牵涉的照料人是'+correspondents[ctx.guardian][0]+'。两人原有的芥蒂仍是已经发生的那一桩，不会因换住处就自动消失。':familyDramaText(data.body,ctx);
 return episode(ctx.dispute?'把照料与感情的要求分开谈':data.title,body,opts);
}
function familyArrangeCustody(child,target,kind){
 const c=state.life,custody=child.custody;
 if(custody.guardian!==target)custody.history.push({from:custody.guardian,to:target,season:c.s,kind});
 custody.guardian=target;custody.mode=target==='self'?'home':'foster';custody.since=c.s;
 if(target!=='self'&&!child.caregivers.includes(target))child.caregivers.push(target);
 if(target!=='self'&&c.accompanyChild===child.id)delete c.accompanyChild;
}
function familyDecision(id){
 const c=normaliseFamily(),f=c.family;
 if(/^(transfer|redeem|contract|exchangeevent)-/.test(id))return familyExchangeDecision(id);
 const pick=(act,title,body,fx={})=>move(title,'不花行动。',body,fx,{familyAct:act,free:true});
 if(id==='album'||id==='child')return episode('家中孩子','打开名册，看一看家里这一季的变化。',[]);
 if(id.startsWith('request-'))return childRequestDecision(id.slice(8));
 if(id.startsWith('scene-'))return familySceneDecision(id.slice(6));
 if(id.startsWith('growth-'))return childGrowthDecision(id.slice(7));
 if(id.startsWith('care-'))return childCareDecision(id.slice(5));
 if(id.startsWith('gift-'))return childGiftDecision(id.slice(5));
 if(id.startsWith('guardian-'))return familyGuardianDecision(id.slice(9));
 if(id.startsWith('return-'))return familyReturnDecision(id.slice(7));
 if(id.startsWith('visit-'))return familyVisitDecision(id.slice(6));
 if(id.startsWith('career-'))return familyCareerDecision(id.slice(7));
 if(id.startsWith('bring-'))return familyBringDecision(id.slice(6));
 if(id.startsWith('parentage-'))return familyParentageDecision(id.slice(10));
 if(id.startsWith('rivalry-'))return familyRivalryDecision(id.slice(8));
 if(id==='adopt')return familyAdoptionDecision();
 if(id==='chance'){
  const k=c.moment,m=privateMoments[k];
  return episode('散值后的片刻',m[0],[pick('chance',m[1],m[2]),pick('chance',m[3],m[4]),pick('chance','今天有事，先告辞','你指指天色。两人挥了挥手，各走各的路。')],k,venues[courtships[k].place][1]);
 }
 const step=id==='plan'?null:familyPregnancyStep(c);
 if(!step){
  const opts=familyFathers().map(k=>move('和'+correspondents[k][0]+'约好要孩子','用 1 次行动。下季确认怀孕，三季后出生。',familyPlans[k],{}, {familyAct:'start:'+k}));
  opts.push(pick('later','先不决定，回去再想想','你将这件事留在心里。相伴的日子还有许多，要不要再多一双小鞋，等自己想清楚再说。'));
  const waiting=familyPartners().filter(k=>!familyFathers().includes(k)).map(familyHint);
  return episode(c.children.length?'家里还能添一盏小灯':'想要个孩子吗？',[
   c.children.length?'你把洗净的小衣叠好。先前那一件袖子已经短了，布料却还软软的。旧衣可以留作纪念，也可以给后来的人穿。你想起家里每个人的日子，决定先同对方坐下来好好商量。':'你路过木器铺，看见一张还没上漆的小床。木匠把边角磨得很圆，说孩子长牙时什么都爱啃。你没急着问价，回去的路上一直想着，自己想过怎样的生活。',
   '只有在这里亲自选定，才会开始这一胎。普通约会和亲密来访不会自动怀孕。生下孩子后仍能再要一个，也能同不同的成年恋人商量。分手不会抹掉孩子，谁照料、谁陪伴，可以往后再选。',...waiting].join('\n'),opts);
 }
 if(step==='tell'){
  const elapsed=c.s-f.start;
  const opts=familyLovers().map(k=>{
   const name=correspondents[k][0],father=correspondents[f.father][0];
   if(secretPairs().some(q=>q.first===k&&q.with===f.father))return move('对'+name+'坦白，孩子的父亲是'+father,'这会让对方知道你们的私情。不花行动。',name+'把你说过的话又问了一遍，先问孩子，再问'+father+'，最后才问你。桌上的茶已经凉了，对方仍没碰杯子。“你原想瞒我到什么时候？”这一次你没有拿旁人的难处来替自己回答。',{}, {familyAct:'reveal:'+k,free:true});
   const reply=k===f.father?familyPlans[k]:'对方先问孩子的父亲是谁。你把'+father+'的名字说清，停下来等，没有拿孩子来替自己求一个答复。过了一会儿，'+name+'给你挪出靠里面的凳子，问你路上冷不冷。';
   return pick('tell:'+k,'先告诉'+name,(k===f.father?'你说：“咱们有孩子了。”':'你把有孕的消息亲口告诉了'+name+'。')+reply+'\n你们又谈起住处、夜里谁能过来、要买多软的棉布。方才还显得遥远的事，一样样落到了灯下。临走时，你没有叫对方把什么都应下来，只把已经说好的两件事重新问了一遍。对方照着答了，声音比头一回稳了些。');
  });
  opts.push(pick('alone','先留在自己心里','你在历书上圈了个日子。夜里吹了灯，将手搁在小腹上，悄声道了句晚安。窗外有人推着独轮车经过，车轮碰过石缝，响一声，远一声。你想起小时候母亲收拾屋子的样子，把床边容易碰倒的东西逐件挪开，又将自己的钱袋重新数了一遍。没有谁替你做这个决定，你也不必在今夜把所有以后都想清。你只先给自己热了一碗粥，坐稳了，慢慢吃完。'));
  return episode('把这个消息告诉谁',elapsed===1?'医婆说你有了身孕。回去的路上，你在卖糖人的摊前站了一会儿，花鸟虫鱼，哪一样都像有了新的意思。可你想说的并不只有一句有喜了。这个孩子同谁有关，谁需要知道，你想自己开口。':'你已经能感觉到胎动。先前没说出口的话并没因此作废，如今想亲口告诉谁，仍来得及。你把小衣收进篮子，留好凳子，准备从头说清。',opts);
 }
 if(step==='name'){
  const used=new Set(c.children.map(x=>x.name));
  const names=['阿响','小满','豆儿','阿宁','小禾','初初','小棠','阿圆'];
  let available=names.filter(x=>!used.has(x));if(!available.length)available=names;
  return episode('隔着衣裳的一脚','傍晚，院外的货郎摇了两下拨浪鼓。肚里的孩子轻轻动了一下，你将手掌放稳，等了许久，又等到第二回。方才还在想着明日要办的事，这会儿却只想叫一声，让里面那个小人儿知道，外头有人听见。\n桌上摊着几张旧家书，你小时候的乳名也在其中。名字不必替孩子把一生都定好，先让家里人一声声叫得亲热，就很好。你拿起笔，给每个字留了宽一点的位置。',available.slice(0,4).map(name=>pick('name:'+name,'先叫'+name+'，往后有喜欢的名字再商量','你在纸上写下“'+name+'”，先低低念了一声，又用平常喊人吃饭的声音念了一遍。窗外没人应，肚里的孩子却像又碰了碰你。你将纸折起来，放进装小衣的篮子，想等有人来时也叫对方试着喊一声。')));
 }
 return childGiftDecision(f.id);
}
function childGiftDecision(uid){
 const c=normaliseFamily(),child=c.children.find(x=>x.id===uid),name=child?childName(child):'孩子';
 const make=(kind,title,text)=>move(title,'不花行动。',text,{}, {familyAct:'gift:'+kind+':'+uid,free:true});
 const late=child&&childAgeSeasons(child)>=4;
 const body=late?name+'出生时没来得及留下的那件纪念，你一直记着。如今收拾旧箱子，小衣的袖口已经短了一大截，贴身穿过的布却仍柔软。孩子蹲在箱边，问自己当真只有这么一点大么。\n你将旧信摊开，把那一年没写完的日子补上。记忆有些地方模糊了，哪天先会笑，哪天夜里哭得最响，你们便一件件重新说起。不必假装脚掌还和当时一样小，眼前长大的模样也值得留下。你想挑一件东西，和孩子一起替那段来不及仔细记下的日子留个位置。':name+'睡熟了，小拳头从襁褓边伸出来。你拿手比了比，五根手指并在一起，还没你的拇指长。小衣洗过几回，领口软下去，你忽然发现孩子的脚已经抵到了包被另一头。\n人总说孩子见风就长，可你记得每一个慢得很的夜晚。抱着走过的几块地砖，哄睡时唱错的一句调子，都在这间屋里。你想留下一样摸得着的东西，将来不用旁人告诉孩子，当初是怎样一点点长大的。';
 return episode(late?'补留一件成长纪念':'留住这一双小脚',body,[
  make('print',late?'和孩子一起留下一枚脚印':'在家书上留个小脚印',late?'你们在旧信背面另铺一张纸，照如今的样子留下一枚脚印。旁边写上出生那一季，再写下今日。两个日子之间留着一段空白，孩子拿笔添了一句话，留给往后的自己看。':
   '你把纸铺在膝上，先试好了印泥的温度，才让小脚轻轻碰了一下。孩子偏在这时一蹬，两行字都踩歪了。你没换纸，另取笔在旁边写下日子。等以后脚掌长大，这一点点歪斜还留在这里。'),
  make('bell',late?'留一枚随身的小铜铃':'留一枚床边的小铜铃',late?'你们一同挑了枚声音轻些的铜铃，穿在耐磨的细绳上。孩子试着摇了摇，问当年若有这一声，会不会半夜也不停地闹。你说那时哪用得着铃，光是找人的声音就够响了。两个人笑着把绳结系牢，将来再听到这一声，也会记得今日。':
   '你挑了一枚声音轻些的铃，挂到够不着的床架外侧。摇一下，孩子先找声音，再找你的脸。你将绳结重新系牢，试了两遍才放心。往后忙得抬不起头，只要响这一声，彼此就知道还在一间屋里。')]);
}
function childGrowthDecision(uid){
 const child=familyChildren().find(x=>x.id===uid),key=child?.pending[0];
 if(!child||!key)return episode('孩子的日子','这一季还没有新的成长经历。',[]);
 const name=childName(child),record=childGrowthStories[key],milestone=childMilestones.find(x=>x.id===key);
 const late=childAgeSeasons(child)>milestone.at+1;
 const body=(late?'你翻到'+dateName(child.birthSeason+milestone.at)+'的那一页。这段是在'+name+'更小的时候发生的事，如今回看，孩子的年龄仍按眼前的日子计算。\n':'')+record.body.replaceAll('{name}',name);
 const opts=record.options.map(([title,text,trait])=>move(title,'不花行动。',text.replaceAll('{name}',name),{}, {familyAct:'grow:'+uid+':'+key+':'+trait,free:true}));
 opts.push(move('改日再看这段经历','孩子照常长大，这段经历会留在名册。','你把这一页夹好，想等闲下来再同孩子慢慢说。',{}, {familyAct:'later',free:true}));
 return episode(record.title+(late?' · 成长回忆':''),body,opts);
}
function familyAdoptionDecision(){
 const replies={
  rong:'容砚秋先问孩子原先叫什么。“自己的名字得留住。进了咱们的门，也不必把从前全忘了。”',
  luo:'罗绾青将孩子带来的小褂子翻到里层，看完旧针脚，又原样叠好。“这个留着，长大想问，咱们就照实讲。”',
  ji:'季沉香问清吃食和作息，把别人说的听话二字划去。“不舒服会闹，是好事。到家以后不必忍着。”',
  mei:'孟小满原想赶着做件最好的新衣，听见孩子半夜怕冷，先拆了自己那条厚夹裙。“花样可以慢慢添。”',
  shao:'邵明珠将每月的米钱、棉钱一项项列好。列到玩物，停笔又添一行。“这一笔不必每回都省。”',
  shen:'沈既白将入户文书读了两遍，先把孩子原有的记录另抄一份。“往后问起身世，不能只剩咱们记得。”',
  lu:'陆含章说愿意。回头去收绳圈和马具时，动作比平日慢了许多，见你看他，低声道：“先学着别叫孩子磕着。”',
  he:'贺行舟将小床的位置让到向阳处，又重新量过窗缝。“铺子里来往的人多，先给孩子留一个安静角落。”',
  du:'杜晚汀把船边的栏杆又添了一道，担心孩子脚小，连旧板间的缝都重新塞紧。',
  pei:'裴令仪答应后，头一件事是叫人撤去厅中那张过高的椅子。“到了家里，总不能回回等人抱上去。”',
  xu:'许望舒从书架前转回来，笑说字可以往后教，先学会听孩子怎样哭、怎样笑。',
  yan:'严无咎把钥匙串收进柜里，留下一盏光不刺眼的小灯。“夜里醒了，先能看见咱们。”',
  qiu:'邱照野试了几回怎么抱才稳，臂弯僵着不敢动。孩子攥住他的一根手指，他这才慢慢松了肩。',
  bo:'柏应时翻到新一页，先将入户的日子写下，原来的生日留空，旁边另记一句，若有线索，慢慢去找。',
  wen:'闻照将床板试了两回，问你往后孩子夜里醒来，能不能先敲他这边。他将右耳朝着你，等你认真答应。'
 };
 const opts=familyAdopters().map(id=>move('和'+correspondents[id][0]+'共同领养','用 1 次行动，花 2 钱备米、棉布与小床。孩子以婴儿身份入户。',replies[id]+'\n你们将来处和能知道的身世逐项写清，没有替不明白的地方编一个好听的说法。孩子带来的旧物单放在小箱里，新买的东西放在外头。到了傍晚，你们轮流抱了一阵，试着认那几种不同的哭声。门外有人喊吃饭，你才发现还没顾上自己，便同对方商量好先后，留一个人陪着，另一个去把热饭端来。', {money:-2},{familyAct:'adopt:'+id}));
 opts.push(move('这次先不领养','不花行动。','你先将消息记下，回去把住处与日常安排想清楚。',{}, {familyAct:'later',free:true}));
 return episode('把一段新日子接回家','南埠的保育人拿来一份入户文书，说这名婴儿需要一个长期的家。孩子原有的身世只查到一部分，不能填的地方，她宁可留白。包被里有一件洗得很软的小褂子，除此之外，还没有会说给人听的故事。\n你没有在门口就伸手把人抱走，先同愿意相伴的恋人商量吃住、照料和往后如何讲身世。共同领养会将这名孩子单独记入家中名册，原本的孩子照常长大，正在等待出生的那一胎也不会因此被替换。选定之后，才真正接回家。',opts);
}
function childCareDecision(uid){
 const child=familyChildren().find(x=>x.id===uid),name=child?childName(child):'孩子';
 const companions=familyLovers();
 const make=k=>move(k?'请'+correspondents[k][0]+'一起来':'自己陪'+name,'用 1 次行动。这季已经留过的陪伴不会重复记账。',childCareText(child,k),{}, {familyAct:'care:'+uid+':'+(k||'alone')});
 return episode('留一段不赶路的时辰',childEveryday(child)+'\n你把这季的安排看了一遍，想专门留出一个下午。孩子长大靠一季一季的日子，这次陪伴会留在家中名册。你可以自己来，也可以请仍愿意往来的恋人一起，不必由血缘替你决定。',[
  make(null),...companions.map(make),move('先做别的事，改日再来','不花行动。','你先把这件事留在日程里，等自己有空再来。',{}, {familyAct:'later',free:true})]);
}
function childCareText(child,who){
 if(!child)return '你收好东西，回家看一看。';
 const name=childName(child),stage=childStage(child).id,company=who?correspondents[who][0]:null;
 const lines={
  baby:'你先试好水温，再把孩子的小手一根根洗净。'+name+'抓着你的指头，似乎分不清这是玩还是要紧事。你不急着抽开，等那点力气自己松了，才擦干掌心。窗纸上移过一片树影，孩子看得出神，你也跟着看了一会儿。',
  toddler:name+'坚持自己穿鞋，前后换了三回，最后还是一顺边。你将另一只鞋摆在眼前，没有伸手替穿。小人儿先看看鞋，再看看自己的脚，忽然懂了，抬头就要叫你看。出门不过走到巷口，路边每只蚂蚁都要停下来瞧。你把原想赶的那趟集留到了下一回。',
  school:name+'把作业翻到最后一页，那里画着一个没有门的院子。你没先问字写完没有，指着那道墙问怎么进去。孩子添上一扇门，又添一只趴在门边的猫，画着画着，说起今日同朋友拌嘴的事。你们把两个人说过的话分开写，才发现误会从一个没听清的名字起了头。',
  teen:'你在门外敲了两下，等'+name+'说进来才推门。桌上放着一封没封口的信，你没有拿起来，只将热茶搁到空处。孩子起初说没什么事，等你真要走，又叫住你，把一张去远处学艺的招贴递过来。你们坐下来算住处和路费，也谈起头一回独自出门会怕什么。',
  adult:name+'比约好的时辰早到，手里拎着自己挑的菜。你问工作怎样，孩子先说还好，过了一阵才将实在为难的地方讲出来。你没有把从前的办法一股脑塞过去，先听完那几个选择，再说自己能帮到哪里。锅里的水开了，两个人一前一后起身，谁也不用再等人教着端碗。'
 };
 const after=company?company+'照约来了，先问孩子今日想做什么。你没有替两人答话。等他们找到能聊下去的一件小事，你去添了盏灯，再回来时，椅子已给你留好了。血缘和往日的情分都不能替这一下午相处，孩子会记得谁真的来过。':'你把没做完的活挪到灯下，先坐稳了陪着。孩子说到一半停下来，你也等着，没有拿别人的能干来催。天慢慢暗了，街上的叫卖声换了几轮，你们将这段不赶路的时辰过完，才一起收拾桌面。';
 return lines[stage]+'\n'+after;
}
const childGrowthStories={
 walk:{title:'松开那一根手指',body:'{name}扶着床沿站起来，盯着你袖口那粒亮扣子。先前只要脚下一晃，便立刻蹲下去，这回却慢慢将攥住床沿的手松开。你下意识往前伸，孩子以为你要抱，又急着将两只手都递过来。\n屋里的人屏着气，谁都像怕自己的响动惊走这点勇气。地上铺好的旧褥子并不平，你重新抚了一遍，才发觉自己跪着的那一角也起了皱。孩子向前挪出半步，脚尖碰到褥边，停住看你。那目光既在问能不能来，也在等你是不是还在原处。你知道无论这一步成不成，明日仍要这样练，便先让自己的声音稳下来。',options:[
  ['蹲在一步远的地方，等孩子自己走来','你把两手摊开，只退到一步远。{name}走得像条小船，前后摇了两回，最后扑到你膝上。你没急着叫旁人来看，先把跌歪的袜子扶正，再说刚才那一步是自己走的。孩子听不懂整句话，却懂你的笑，趴在你怀里笑了好久。','explore'],
  ['牵住一根手指，陪孩子走完这几步','{name}攥得很紧，你就把步子放小。走到窗下，孩子忽然松手去摸光里的灰尘，回头才发现自己已站了片刻。你仍在原处，手没有追着塞回去。后来再走过这几块地砖，孩子总要回头望你一眼。','listen']
 ]},
 questions:{title:'今天的第三个为什么',body:'{name}跟着你晒被，指着太阳问它夜里去哪里。你答了一句，孩子又问太阳回家有没有饭吃。邻家的孩子在巷口喊了两回，{name}不肯走，非要等你把这一句也说完。\n你手里的竹夹掉进被褥里，摸了半天才找到。平日说惯了的一句快去玩罢，已经到了嘴边，你看见孩子手里那只缺口的碗，才想起午饭时自己说天上的人也要吃饭。孩子把你的话当真，并非故意缠着。你低头将被角理好，发现很久没有认真看过午后的太阳，也很久没有承认过，有些事情自己同样答不上来。这回你准备怎样回答，会成为往后孩子敢不敢再问的开头。',options:[
  ['承认自己也不知道，陪孩子去找答案','你提议等傍晚一同看太阳落到哪一边，再去问懂得的人。{name}认真记住了方向，还在门板上画了一个圆。到了晚上没有饭吃的太阳，终于变成明日还愿意继续找的一件事。孩子此后遇见不懂的，也先把问题收在袖里，等你回来再说。','learn'],
  ['先听孩子怎么想，把故事接着讲完','{name}说太阳大约住在桥那头，那里卖烧饼。你问它带没带钱，孩子掏了掏空口袋，想起自己也欠了你一枚买糖的钱。两个人笑着把被子收完，临睡前孩子又补一句，太阳若没钱，也可以先记账。你把这句原样记在家书背面。','listen']
 ]},
 school:{title:'书袋里多出来的东西',body:'{name}头一回背书袋出门，出巷口前又跑回来，问院门晚上会不会落锁。你说照旧等人回齐，孩子才点点头，手却一直按着袋底。你替扶了扶肩带，摸到里面除了书，还塞着一截磨得很亮的小木头。\n那是从前扶着走路时常敲床沿的东西，几年前收屋子，你以为早丢了。孩子低声说学堂里谁也不认识，带着它，课间摸一摸就知道家还在。你想起自己头一回来京时，行囊里也藏了一件说不出用处的旧物。门外同伴催了，你还有半句话没来得及教。于是你先把书袋重新放稳，决定这一天最要紧的，不是哪一页要背熟。',options:[
  ['把旧物留在袋里，约好晚上听新鲜事','你没有拿走那截木头，只将书往旁边挪开，免得压坏书角。晚上{name}进门便讲起窗边的座位、先生的口音，还有一个也怕答错的人。旧物后来渐渐留在家中，孩子却一直记得，那天没有谁笑自己胆小。','listen'],
  ['同孩子写一张认路的小纸条','你画出巷口的树、河边的石狮和家门，孩子在旁边添上卖糕的摊子。你没替写最后一个名字，只慢慢念，等{name}自己落笔。傍晚那张纸被拿回来，折痕已经软了，上面又多一条通向新朋友家的路。','explore']
 ]},
 teen:{title:'这一次，先敲门',body:'你习惯进屋时顺手替{name}收桌上的碎纸。这回手才伸出去，孩子忽然将纸按住，说自己会收。话说得急，茶盏碰到桌沿，洒出的水顺着旧刻痕淌下来。你们都认得那条刻痕，是很多年前量个头留下的。\n屋里安静了一阵。孩子的肩背已经高过从前挂小衣的钉子，却仍在等你开口。你也有不高兴，并不是一句孩子大了便能立刻消下去。可你看见纸上写的并非闯祸的盘算，而是一张自己排的日程，有朋友的约，有不愿大人跟着去的地方。曾经什么都要告诉你的人，开始想留一处只归自己的空白。怎样留这点空白，又怎样把必要的话说明白，都得重新学。',options:[
  ['先道歉，再约定进门和报平安的规矩','你将纸退回去，说方才不该没问就收。{name}也将茶盏扶正，承认不必那样喊。你们一同定下夜里回来太迟要捎话，私信和日记由本人收好。第二天你在门外敲了两声，里头过了一会儿才答进来，桌边却已多放一只茶杯。','choose'],
  ['请孩子把自己的安排讲完，再说你的顾虑','你先听完那个去远处看集会的打算，再把路远、散场晚和同伴的住处逐一问清。{name}有两处答不上来，自己拿笔添进日程。你们没有立刻争出输赢，却终于在同一张纸上，看见两个人各自担心的事。','learn']
 ]},
 adult:{title:'留给自己的一张路引',body:'{name}把路引放到你面前，纸上写着一个你只在旧地图里见过的地方。原来早在几个月前，孩子便同那边的人通了信，问过住处、工钱，也问过头一年学艺须交多少束脩。你翻到最后，看见照料人的一栏仍空着。\n孩子说不是要你替签，只想在临走前让你看看。你抚过纸角，忽然想起当初给这双小脚留印时，怎样也舍不得把沾了墨的纸换掉。如今纸张大了许多，能容下的去处也远了。你有自己的生活，孩子也开始有自己的日子。过去怎样照料、谁曾经陪着，都没有从这间屋里消失，但那些经历终究要变成能带走的东西，而不只是一根把人拴在家门口的绳。',options:[
  ['一起算清第一段路费，送孩子自己出门','你们把路上要花的钱逐项写好，约定抵达便寄一封信。{name}收纸时郑重叫了你一声，语气已不似撒娇。送到巷口，你没有再替理衣领，只告诉孩子，家里的门仍照旧开着。日后捎来的第一封信，先讲了一件自己办错又补好的事。','choose'],
  ['商量先在本城试做半年，再决定去处','你没有拿舍不得留人，只问若先把眼前一门手艺做熟，能不能更清楚想去哪里。{name}想了许久，自己去问了试工的日子。半年之后要留要走，仍由本人决定。家中那张日程表第一次由孩子排好，再拿来同你商量。','make']
 ]}
};
function recordFamily(act,notes){
 const c=normaliseFamily(),[kind,k,extra,last]=act.split(':');
 if(typeof recordFamilyExchange==='function'&&recordFamilyExchange(act,notes))return;
 if(['guardian','return','care','career','bring','grow','gift','adult-drama'].includes(kind)){
  const child=c.children.find(x=>x.id===(kind==='gift'?extra||c.family?.id:k));
  if(child&&typeof familyCanControlChild==='function'&&!familyCanControlChild(child))return;
 }
 if(kind==='request'){settleChildRequest(k,extra,Number(last),notes);return}
 if(kind==='scene'){finishFamilyScene(k,Number(extra),notes);return}
 if(kind==='chance'){delete c.moment;return}
 if(kind==='later')return;
 if(kind==='start'){
  if((c.family&&!c.family.born)||!familyFathers().includes(k))return;
  const id='child-'+(++c.familySeq);
  c.family={id,father:k,start:c.s,birthSeason:c.s+3,noticeRead:false,sex:Math.random()<.5?'女儿':'儿子'};
  notes.push('预计'+dateName(c.s+3)+'出生。家中已有的孩子照常长大。');return;
 }
 if(kind==='adopt'){
  if(!familyAdopters().includes(k))return;
  const child=familyChildRecord({id:'child-'+(++c.familySeq),father:null,start:c.s-3,birthSeason:c.s,told:k},c.children.length+1);
  Object.assign(child,{source:'adopted',father:null,parentId:k,start:c.s,name:'',sex:'',caregivers:[k]});
  child.memories.push({title:'到家那一天',season:c.s,text:'你和'+correspondents[k][0]+'将孩子接回家，来处按能查到的事实记下，原有的小褂子留在单独的小箱里。',kind:'arrival'});
  c.children.push(child);normaliseFamily(c);
  notes.push('孩子已独立收入家中名册。共同领养人是'+correspondents[k][0]+'，照料关系不会改动孩子的身世。');return;
 }
 if(kind==='parentage-target'){
  const ctx=familyParentageContext(k+'~'+extra);if(ctx&&ctx.choices.includes(extra))ctx.child.knowledge.target=extra;
  return;
 }
 if(kind==='parentage'){
  const ctx=familyParentageContext(k+'~'+extra);if(!ctx||ctx.lover!==extra||!['tell-all','tell-father-only','keep-private'].includes(last))return;
  const knowledge=ctx.child.knowledge,old=new Set(knowledge.knownBy);
  if(last==='tell-all'||last==='tell-father-only')knowledge.knownBy.push(ctx.father);
  if(last==='tell-all')knowledge.knownBy.push(ctx.lover);
  knowledge.knownBy=[...new Set(knowledge.knownBy)];knowledge.target=ctx.lover;knowledge.policy=last;
  knowledge.history.push({season:c.s,tag:last,father:ctx.father,lover:ctx.lover,knownBy:[...knowledge.knownBy]});
  if(last==='tell-all'&&!old.has(ctx.lover)){
   const secret=secretPairs().find(q=>q.first===ctx.lover&&q.with===ctx.father);
   if(secret)revealLove(notes,secret.first,secret.with);
  }
  ctx.child.memories.push({title:'亲缘说给谁听',season:c.s,text:familyKnowledgeText(ctx.child),kind:'parentage'});
  notes.push(last==='keep-private'?'这回没有增加知情范围，现有照料与亲缘照旧。':familyKnowledgeText(ctx.child));return;
 }
 if(kind==='adult-drama'){
  const ctx=familyRivalryContext(k);if(!ctx||ctx.guardian!==extra||!['choose-guardian','switch-father','keep-home','provoke-rivalry'].includes(last))return;
  let d=ctx.dispute;
  if(!d){d={id:ctx.father+'~'+ctx.guardian,father:ctx.father,guardian:ctx.guardian,source:ctx.source,stage:'open',since:c.s,history:[]};ctx.child.adultDisputes.push(d)}
  d.stage=last==='provoke-rivalry'?'provoked':'open';d.lastChoice=last;d.lastSeason=c.s;d.history.push({season:c.s,tag:last});
  if(last==='choose-guardian')familyArrangeCustody(ctx.child,ctx.guardian,'adult-agreement');
  if(last==='switch-father')familyArrangeCustody(ctx.child,ctx.father,'adult-agreement');
  if(last==='keep-home')familyArrangeCustody(ctx.child,'self','adult-agreement');
  const affected=last==='choose-guardian'?[ctx.father]:last==='switch-father'?[ctx.guardian]:last==='provoke-rivalry'?[ctx.father,ctx.guardian]:[];
  if(typeof romanceEarn==='function')for(const id of affected)romanceEarn(id,'family:'+k+':'+d.id+':'+last,-1,notes);
  notes.push('孩子的亲缘、年龄和形象没有变化。两人的照料要求尚未谈妥，可回这页继续商量。');return;
 }
 if(kind==='adult-settle'){
  const child=c.children.find(x=>x.id===k),d=child?.adultDisputes.find(x=>x.id===extra&&x.stage!=='settled');if(!d)return;
  d.stage='settled';d.resolvedSeason=c.s;d.history.push({season:c.s,tag:'settle'});
  notes.push('本次照料与探望已经谈定。原有私情或别的争执仍可回约会单独说清。');return;
 }
 if(kind==='guardian'){
  const child=c.children.find(x=>x.id===k);if(!child||!npcAlive(extra)||!correspondents[extra])return;
  const custody=child.custody;
  custody.history.push({from:custody.guardian,to:extra,season:c.s,kind:'foster'});
  custody.guardian=extra;custody.mode='foster';custody.since=c.s;
  if(!child.caregivers.includes(extra))child.caregivers.push(extra);
  if(c.accompanyChild===k)delete c.accompanyChild;
  child.memories.push({title:'换一处住的日子',season:c.s,text:familyGuardianScene('accept',child,extra),kind:'custody',with:extra});
  notes.push(childName(child)+'暂住在'+correspondents[extra][0]+'处。下季会有消息，随时可另行探望或接回。');return;
 }
 if(kind==='return'){
  const child=c.children.find(x=>x.id===k);if(!child||familyChildIsHome(child))return;
  const custody=child.custody,prior=custody.guardian;
  custody.history.push({from:prior,to:'self',season:c.s,kind:'return'});custody.guardian='self';custody.mode='home';custody.since=c.s;
  child.memories.push({title:'接回家的那一天',season:c.s,text:familyGuardianScene('return',child,prior),kind:'return',with:prior});
  notes.push(childName(child)+'已回到你身边，原先的照料经历仍保留。');return;
 }
 if(kind==='visit'){
  const child=c.children.find(x=>x.id===k);if(!child||familyChildIsHome(child))return;
  child.custody.lastVisit=c.s;child.custody.visits.push({season:c.s,guardian:child.custody.guardian,kind:extra});
  child.memories.push({title:'专门来探望的一天',season:c.s,text:extra==='walk'?'你陪'+childName(child)+'在附近走了一段，再送回照料处，一起说好下次见面的日子。':'你留出一整段时辰听'+childName(child)+'说近来的日子，没有催着结束，告辞前重新约好下回。',kind:'visit'});
  notes.push('这季的探望已记下，住处仍照原来的安排。');return;
 }
 if(kind==='bring'){
  const child=c.children.find(x=>x.id===k);if(!child||!familyChildIsHome(child))return;
  if(extra==='on')c.accompanyChild=k;else if(c.accompanyChild===k)delete c.accompanyChild;
  notes.push(extra==='on'?childName(child)+'下回会跟你同行当差，不另扣一次行动。':'已经暂停同行，孩子学过的事仍保留。');return;
 }
 if(kind==='career'){
  const child=c.children.find(x=>x.id===k);if(!child||childAgeSeasons(child)<24||!familyCareers[extra]||!['exploring','apprentice','probation','working'].includes(last))return;
  if(childInclination(child)===extra){
   child.requests.startedStudy={season:c.s,route:extra};notes.push('孩子自己备了材料，省去 1 钱。');
  }else if(child.hearthMaterials?.[extra]){if(--child.hearthMaterials[extra]<=0)delete child.hearthMaterials[extra];notes.push('用上先前留下的材料，省了 1 钱。')}
  const prior=child.childCareerPlan,history=prior?.history||[];
  if(prior)history.push({route:prior.route,phase:prior.phase,since:prior.since,until:c.s,practice:prior.practice||0});
  child.childCareerPlan={route:extra,phase:last,since:c.s,mentor:last==='exploring'||!npcAlive(familyCareers[extra].mentor)?null:familyCareers[extra].mentor,practice:prior?.practice||0,history,lastIncomeSeason:c.s};
  child.aspiration=extra;
  child.memories.push({title:'商量'+familyCareers[extra].name,season:c.s,text:familyChildCareerText(child),kind:'career'});
  notes.push('学艺方向和日程已写入'+childName(child)+'的名册。'+(last==='working'?'从下季起每季留 1 钱添家用。':last==='probation'?'四季见习后正式入行。':'以后仍可再商量。'));return;
 }
 if(kind==='grow'){
  const child=c.children.find(x=>x.id===k),story=childGrowthStories[extra];
  if(!child||!story||!child.pending.includes(extra)||child.milestones[extra])return;
  const choice=story.options.find(x=>x[2]===last);if(!choice)return;
  const happened=child.birthSeason+childMilestones.find(x=>x.id===extra).at;
  child.milestones[extra]={season:happened,readAt:c.s,choice:last};child.pending=child.pending.filter(x=>x!==extra);
  child.traits[last]=(child.traits[last]||0)+1;
  child.memories.push({title:story.title,season:happened,readAt:c.s,text:choice[1].replaceAll('{name}',childName(child)),kind:extra});
  notes.push('这段成长已记入'+childName(child)+'的名册。');return;
 }
 if(kind==='care'){
  const child=c.children.find(x=>x.id===k);if(!child||child.lastCare===c.s)return;
  if(extra!=='alone'&&!familyLovers().includes(extra))return;
  child.lastCare=c.s;child.careSeasons.push(c.s);
  if(!familyChildIsHome(child)){child.custody.visits.push({season:c.s,guardian:child.custody.guardian,kind:'care'});child.custody.lastVisit=c.s}
  if(extra!=='alone'&&!child.caregivers.includes(extra))child.caregivers.push(extra);
  child.memories.push({title:extra==='alone'?'在家相伴':correspondents[extra][0]+'来过的下午',season:c.s,text:childCareText(child,extra==='alone'?null:extra),kind:'care',with:extra==='alone'?null:extra});
  notes.push('这一季的陪伴已记下，年龄仍按过季计算。');return;
 }
 if(kind==='gift'){
  const uid=extra||c.family?.id,child=c.children.find(x=>x.id===uid);
  if(child&&!child.gift){child.gift=k;child.memories.push({title:'满月旧物',season:c.s,text:k==='print'?'家书上留下一枚小脚印，旁边写着这一季的日子。':'一枚轻响的小铜铃挂在床架外侧，结打得很牢。',kind:'gift'})}
  if(c.family?.id===uid)c.family.gift=k;
  return;
 }
 const f=c.family;if(!f)return;
 f.answered=c.s;
 if(kind==='reveal'){f.told=k;f.noticeRead=true;revealLove(notes,k,f.father)}
 if(kind==='tell'){f.told=k;f.noticeRead=true}
 if(kind==='alone')f.noticeRead=true;
 if(kind==='name')f.name=k;
 normaliseFamily(c);
}
function advanceFamily(notes){
 const c=state.life;if(!c.easy)return;
 const f=c.family,wasBorn=!!f?.born,oldStages=new Map((c.children||[]).map(x=>[x.id,x.stage]));
 normaliseFamily(c);delete c.moment;
 if(f){
  const elapsed=c.s-f.start;
  if(elapsed===1)notes.push('医婆诊出了喜脉。去「约会」可选先告诉谁，也可以先保留。');
  if(elapsed===2)notes.push('孩子第一次在肚子里动了。家中名册能给这一胎取小名。');
  if(f.born&&!wasBorn)notes.push('天快亮时，孩子出生了。'+(f.name?'你喊了一声“'+f.name+'”，小手攥住了你的指头。':'你把孩子往怀里拢了拢。')+'去「家中孩子」能看形象与满月纪念。');
 }
 for(const child of c.children){
  if(typeof advanceFamilyStories==='function')advanceFamilyStories(child,notes);
  const promise=child.requests?.promise;
  if(promise&&c.s>=promise.due&&!promise.announced){
   promise.announced=true;
   notes.push(childName(child)+'的回信到了。去「约会 → 家中孩子」回话，不花行动。');
  }
  if(oldStages.has(child.id)&&oldStages.get(child.id)!==child.stage)notes.push(childName(child)+'已经'+childAgeText(child)+'，'+childStage(child).label+'的形象和生活已更新。');
  const custody=child.custody;
  if(!familyChildIsHome(child)&&!npcAlive(custody.guardian)&&(typeof familyExchangeActive!=='function'||!familyExchangeActive(child))){
   const prior=custody.guardian;custody.history.push({from:prior,to:'self',season:c.s,kind:'guardian-unavailable'});
   custody.guardian='self';custody.mode='home';custody.since=c.s;
   notes.push('原看护人已无法继续照料，熟识的邻人把'+childName(child)+'送回你身边。孩子和随身旧物都在，往后可重新安排住处。');
  }else if(!familyChildIsHome(child)&&custody.lastMessageSeason!==c.s&&(typeof familyExchangeActive!=='function'||!familyExchangeActive(child))){
   custody.lastMessageSeason=c.s;
   const who=correspondents[custody.guardian][0],name=childName(child),plan=child.childCareerPlan;
   const detail=childStage(child).id==='baby'?'这两日夜里醒得少了，白天认声音很快。':plan?'近来仍在'+familyCareers[plan.route].name+'上花心思，还留着几件想当面讲给你听的事。':'吃住照旧，近来认得了几位附近的熟人，回信时还问你哪天有空来坐。';
   const text=who+'捎来消息，说'+name+detail;
   custody.messages.push({season:c.s,text});notes.push(text+'在孩子名册里可探望或接回。');
  }
  const plan=child.childCareerPlan;
  if(plan?.phase==='probation'&&c.s-plan.since>=4){plan.phase='working';plan.lastIncomeSeason=c.s-1;notes.push(childName(child)+'见习满一年，正式做了'+familyCareers[plan.route].role+'。')}
  if(plan?.phase==='working'&&childAgeSeasons(child)>=72&&plan.lastIncomeSeason!==c.s&&(typeof familyCanControlChild!=='function'||familyCanControlChild(child))){plan.lastIncomeSeason=c.s;c.money++;notes.push(childName(child)+'照约留 1 钱添家用。')}
  for(const d of child.adultDisputes){
   if(d.stage==='settled')continue;
   if(!npcAlive(d.father)||!npcAlive(d.guardian)){d.stage='settled';d.resolvedSeason=c.s;d.resolution='adult-unavailable';continue}
   if(d.stage==='provoked'&&c.s>d.lastSeason){d.stage='waiting';notes.push(correspondents[d.father][0]+'与'+correspondents[d.guardian][0]+'各自递来照料的安排，还在较着劲。可从孩子名册重新谈，孩子的起居照旧。')}
  }
 }
 if(typeof advanceFamilyExchange==='function')advanceFamilyExchange(notes);
 // Invitations are still selected once per season, independently of the number of children.
 const pool=familyLovers().filter(id=>!c.momentsSeen?.[id]);
 if(!pool.length||Math.random()>=.65)return;
 const id=pool[Math.floor(Math.random()*pool.length)];c.moment=id;(c.momentsSeen??={})[id]=true;
 notes.push('散值后，'+correspondents[id][0]+'留你说句悄悄话。去「约会」听听，不花行动。');
}
function familyEnding(){
 const c=normaliseFamily();if(!c)return '';
 const f=c.family;if(!f&&!c.children.length)return '';
 const partner=c.path?.startsWith('love:')?c.path.split(':')[1]:null;
 const all=c.children.map(child=>({child,pending:false}));
 if(f&&!f.born)all.push({child:familyChildRecord(f,c.children.length+1),pending:true});
 return all.map(({child,pending})=>{
  if(typeof familyExchangeActive==='function'&&(familyExchangeActive(child)||child.transfer?.status==='grown'))return familyExchangeEnding(child);
  const name=childName(child),available=familyLovers();
  const shared=c.path==='together'?child.caregivers.filter(id=>available.includes(id)):partner&&available.includes(partner)&&(child.told===partner||child.caregivers.includes(partner))?[partner]:[];
  const together=shared.length?shared.map(id=>correspondents[id][0]).join('、')+'也留在'+name+'的日子里。':'你照着自己选的日子，陪'+name+'长大。';
  const prefix=pending?'后来孩子平安降生。':'';
  const memory=child.gift==='print'?name+'学会走路那天，你翻出旧信，让那只小脚再踩一次，整整大了一圈。':child.gift==='bell'?name+'会走路时，屋里叮铃一响，你就知道该往哪儿找。':name+'头一次喊娘，你答应得太响，倒把小人儿吓了一跳。';
  return prefix+together+(childAgeSeasons(child)>=72?name+'如今能自己拿定主意，仍会把远处的见闻寄回来。':memory);
 }).join('\n');
}
