// One incident per pair, independent of friendship promises, petitions and consent to date.
const rivalryVoices={
 shen:{note:'桥头贴了桩无头案，猜中送灯。我看了半日，想借你一双眼睛。',reply:'沈既白把压在信角的指印对着灯照了照。“这么说，你亲眼看见了？你再想一想。我去问人，便要提你的名字了。”',fight:'沈既白把对方搭灯棚的地契找了出来，叫人把越过界石的半边棚子拆掉。',hurt:'沈既白将纸页铺平，提笔问你：“这话，你敢再说一遍，叫我记下来么？”',find:'沈既白调来船工的旧供词。三个不识字的人，竟在同一处改过同一个字。'},
 lu:{note:'校场的马也来逛灯市。瞧见那匹额心有白星的，就往它背上看。',reply:'陆含章翻身下马，把缰绳往你手里一塞。“走远了没有？你把马牵好，我两步就能赶上。”',fight:'陆含章带着一队骑兵从对方灯棚前来回经过，扬起的灰叫人擦了三遍灯面。',hurt:'陆含章摘下头盔。你以为他要同你争辩，他却冲你行了个军礼，掉头便走。',find:'陆含章在马厩找到了当夜值守的马夫。他说那封报丧的急信送来时，马背上连汗都没有。'},
 he:{note:'今晚摊上的香都撤了。沿街卖桂花糕的十七家，咱们一家家去闻。',reply:'贺行舟把信叠好，放回你手中。“生意场上亏了一笔，还有下一笔。误了今晚，谁来赔我？”',fight:'贺行舟请相熟的商户把摊子挪到街口，独留对方守着一条冷巷。',hurt:'贺行舟笑着道了声失陪。走到街角，他把手里还热的桂花糕分给了守摊的小贩。',find:'贺行舟翻出一张领香单。归字号遇难船工的安魂香在船开前就送到了庙里。'},
 luo:{note:'给你留了一方绢，正好糊一盏灯。上头画什么，你来定。',reply:'绾青拆开信封的糊口，拿指甲刮下半粒米。“我糊信封从来不用米。有人拆过。”',fight:'罗绾青拿尺子一量，把对方占去的棚位收回了两尺。',hurt:'绾青从你袖口剪下一根线头。剪子开合了两回，第二回什么也没剪着。',find:'绾青拿裁下的布头包好了一张旧收条。领粮的日子比官府报的沉船日子，足足晚了三天。'},
 qiu:{note:'船靠在卖藕的摊子底下。两只桨，你挑好使的那只。',reply:'邱照野把揉皱的信往岸上一摔。“横竖就这一条河，我倒要去问问，碍着谁行船了？”',fight:'邱照野撤了跳板，叫对方抬着半船灯笼绕远路过桥。',hurt:'邱照野解了缆。篙子抵在岸上，半天，他才舍得推那一下。',find:'邱照野找到了当夜摆渡的老汉。老汉记得，岸上接人的那顶空轿比船先到。'},
 rong:{note:'戏票在我这儿。等你散值，头一折赶不上也无妨。',reply:'砚秋把信翻过来，对着光看。“扣我的信？好。明早请人把当值的名字念一遍。”',fight:'容砚秋挑出对方送来的灯帖，指着少写的一个字，叫人全拿回去重填。',hurt:'砚秋隔着门帘说：“劳驾。出去时替我把门带上。”上回她这么客气，还是头一天见你。',find:'砚秋把同日送进宫的门帖排在案上。有人一早就领了丧帖，那会儿沉船的消息还没到。'},
 yan:{note:'更楼上能看见两岸的灯。风大，记得把领子扣好。',reply:'严无咎将信在掌中折了两折。“门有钥匙。信可没有。往后我自己送。”',fight:'严无咎把对方借去的侧门钥匙收了回来，连夜换了锁。',hurt:'严无咎把灯放在你脚边。“带着走吧。我认得回去的路。”',find:'严无咎替你抄来一本旧更簿。沉船那夜，水门落锁的时辰被人往前改了一更。'},
 ji:{note:'今日出诊得了半袋栗子。我买糖，你管替我看火。',reply:'季沉香翻了翻药箱。“我说怎么少了张包药的纸。这封信，原是搁在药包底下的。”',fight:'季沉香指着对方的香囊摊，叫人把十几味药材逐一写清楚才肯放行。',hurt:'季沉香从药箱底下摸出一颗栗子，揣回自己兜里。“方才还怕你饿。瞧我这记性。”',find:'季沉香走遍了河边的小药铺，问到一张旧方子。报丧的那天夜里，还有人在替你姐姐抓治晕船的药。'},
 mei:{note:'说好是兔儿灯的，我偏给它绣了两撇胡子。瞧着活像个老爷，你来评评。',reply:'小满指甲一挑，挑出根断丝。“送信那会儿，我在封口上缝了两针。你看，有人拆过。”',fight:'孟小满把借给对方的绣架收了回来，叫那一摊子灯穗全堆在地上。',hurt:'小满咬断一根线，红着眼说：“你往常总说，有话直说。行，我今儿听明白了。”',find:'小满从一箱发给遗属的冬衣上挑出一枚旧签。你姐姐那件，按活人的份例加过一层棉。'},
 bo:{note:'桥头有个摊子替人写灯谜。我写了十条，只怕一个也难不住你。',reply:'柏应时掏出一截秃笔，在指甲上记个时辰。“谁说的，何时说的，你慢些讲。”',fight:'柏应时翻出对方的帮工名册，叫人把只写了乳名的全请回来，一一核实。',hurt:'柏应时提笔想记，笔尖在纸上站了半晌，洇出个墨团。“这句我记得住。”',find:'柏应时比过两本户册。归字号上一户人家早已报了全家溺亡，隔年却回来给新生的孩子报了名。'},
 du:{note:'最小那条船，红篷子底下。我捞了两尾肥鲫鱼，等你来了再下锅。',reply:'杜晚汀把袖口一捋。“在南埠拿我的信？走，跟我去认人。”',fight:'杜晚汀叫伙计把自家的船一字排开，对方那船灯得多绕半里水路。',hurt:'杜晚汀不声不响地掀开锅盖，把另一尾鱼也夹进自己碗里。',find:'杜晚汀给你看两笔船账。出城的船按空船收钱，回来却付了满船的脚费。'},
 pei:{note:'今夜不带侍卫。你若在人堆里叫声裴先生，我就知道往哪儿走了。',reply:'裴令仪把信往案上一拍。“我家里管我读什么书，出得门来，还有人管我给谁写信？”',fight:'裴令仪把王府借出的灯架拨去给孩子们用，只留下对方摊前空荡荡的两根竿。',hurt:'令仪叫来侍卫，轻声嘱咐：“以后我出门，你还是跟着罢。”',find:'裴令仪给你送来一张王府采买单。府里办丧仪的白绢，竟在粮船开出前便写好了船工的姓名。'},
 xu:{note:'灯市有个卖糖画的，夸口一笔能写完你的姓。我押了一文钱，等你来验。',reply:'许望舒把字一个个看完。“我教学生读信先看落款。倒忘了教他们，别人的信莫拆。”',fight:'许望舒执笔替人题灯，独把对方送来的灯搁在一旁，说要先查清典故。',hurt:'许望舒低头收起纸笔。“今日才知道，话听得太明白，也不好。”',find:'许望舒辨出了沉船告示上的笔迹。替官府写告示的人，早在报丧前两日就离了京。'},
 shao:{note:'讨价还价太累。今晚你带我逛，钱袋子归你管，许我买一件没用的东西。',reply:'邵明珠将算盘珠子往上一拨。“这笔账我先记下。欠我一个晚上，看拿什么来还。”',fight:'邵明珠收起赊账簿，单要对方付足现钱才肯给灯油。',hurt:'邵明珠掂了掂钱袋，忽地笑了。“本以为这回不用算得这么清。”',find:'邵明珠从旧账里翻出一笔退钱。办丧事订的棺木退回了大半，内库却照原数领走了钱。'},
 wen:{note:'头一通鼓响，来桥边找我。站我右边，那只耳朵听得清。',reply:'闻照把右耳转向你。“谁？劳你再说一回。要同人吵架，总不好找错人。”',fight:'闻照领着鼓班子挪到对方摊前练鼓，吆喝声全淹在了鼓点里。',hurt:'闻照侧过身，把那只听不清的耳朵留给了你。这回他没请你再说一遍。',find:'闻照递来一张修钟的工单。沉船当夜，原该报时的那口钟，连钟槌都还没装上。'}
};
const rivalName=id=>correspondents[id][0];
const rivalPair=(a,b)=>[a,b].sort().join('-');
const rivalEligible=id=>Object.hasOwn(rivalryVoices,id)&&loveOpen(id)&&(intimacy(id)>=3||bondOf(id).like>=3&&bondOf(id).step>=1);
const rivalPairs=()=>Object.entries(state.life.rivalries||{});
function rivalryReady(key){
 const [a,b]=key?.split('-')||[];
 if(!state.life.easy||a===b||!Object.hasOwn(rivalryVoices,a)||!Object.hasOwn(rivalryVoices,b)||key!==rivalPair(a,b))return false;
 if(!loveOpen(a)||!loveOpen(b))return false;
 const r=state.life.rivalries?.[key];
 return r?r.stage==='fight'||r.stage==='split':rivalEligible(a)&&rivalEligible(b);
}
function rivalryLink(id){
 if(!state.life?.easy||!inLife()||id&&!Object.hasOwn(rivalryVoices,id))return '';
 const n=Object.keys(rivalryVoices).filter(rivalEligible).length;
 const live=rivalPairs().reverse().find(([key,r])=>r.stage==='fight'&&(!id||key.split('-').includes(id))&&rivalryReady(key));
 if(live)return lbutton('rivals','两人闹翻了 · 去看后续',live[0].split('-').map(rivalName).join('和')+'都在等你表态');
 const split=rivalPairs().reverse().find(([key,r])=>r.stage==='split'&&(!id||key.split('-').includes(id))&&rivalryReady(key));
 if(split)return lbutton('rivals','两人已经反目 · 去看后续',split[0].split('-').map(rivalName).join('和')+' · 替两人说和，或交出私信');
 if(id&&(!rivalEligible(id)||n<2))return '';
 return lbutton('rivals'+(id?':'+id:''),'挑拨两人，或替他们说和',n<2?'先让两个人对你的亲密度都到 3 · 已有 '+n+' 人':'自己挑两人，选定做法才花行动');
}
// Pagination is a view detail. Decision keys always hold the two stable ids.
function rivalrySheet(route='list'){
 const [view,number]=route.split('.');
 const ids=Object.keys(rivalryVoices).filter(id=>Object.hasOwn(courtships,id)).sort((a,b)=>intimacy(b)-intimacy(a));
 const current=ids.includes(view)&&rivalEligible(view)?view:null;
 const label=id=>rivalName(id)+' · 亲密度 '+intimacy(id);
 const possible=id=>ids.filter(b=>b!==id&&rivalEligible(b)&&!state.life.rivalries?.[rivalPair(id,b)]);
 const pairs=rivalPairs().reverse(),active=pairs.filter(([key])=>rivalryReady(key)).sort((a,b)=>Number(b[1].stage==='fight')-Number(a[1].stage==='fight'));
 const settled=pairs.filter(([key])=>!rivalryReady(key));
 const showPair=([key,r])=>{
  const names=key.split('-').map(rivalName).join('和');
  const outcome={fight:'当面争执',split:'已经反目',peace:'已和解',cut:'已断交'}[r.stage];
  if(!rivalryReady(key))return '<p>'+names+' · '+outcome+'</p>';
  return lbutton('feud:'+key,names,r.stage==='fight'?'两人正在互相为难，去看看':'可以和解，也能让两人彻底断交',!lifeReady('feud:'+key));
 };
 const page=(title,entries,render,back,head='',tail='')=>{
  const count=Math.max(1,Math.ceil(entries.length/4)),n=Math.max(0,Math.min(count-1,Number(number)||0));
  const nav=(i,name)=>lbutton('rivals:'+view+'.'+i,name);
  const list=entries.slice(4*n,4*n+4).map(render).join('');
  lifeSheet(title+(count>1?' · '+(n+1)+' / '+count:''),head+list+
   (n+1<count?nav(n+1,'下一页'):'')+(n>0?nav(n-1,'上一页'):'')+tail+lifeBack(back),true);
 };
 if(view==='ongoing')return page('等你表态',active,showPair,'rivals');
 if(view==='past')return page('旧事',settled,showPair,'rivals');
 if(current&&possible(current).length)return page('谁和'+rivalName(current)+'争执？',possible(current),id=>{
  const key='feud:'+rivalPair(current,id);
  return lbutton(key,label(id),'先看两封信，做决定才花行动',!lifeReady(key));
 },'rivals');
 const available=ids.filter(id=>rivalEligible(id)&&possible(id).length);
 const help=available.length?'先挑一个人，再选对手。双方亲密度都要到 3。':'两人对你的亲密度都到 3，才能挑拨。每对只能挑拨一次。失约后，先去人物志说开。';
 const lead=active.length?showPair(active[0])+(active.length>1?lbutton('rivals:ongoing','查看全部争执 · '+active.length+' 件'):''):'';
 const tail=settled.length?lbutton('rivals:past','翻看旧事 · '+settled.length+' 件'):'';
 const people=available.length?available:active.length?[]:ids;
 page('两人之间',people,id=>available.length?lbutton('rivals:'+id,label(id),'选为第一个人'):lbutton('person:'+id,label(id),loveOpen(id)?'去见一面':'查看近况'),'romances',lead+'<p>'+help+'</p>',tail);
}
function rivalryDecision(key){
 const [a,b]=key.split('-'),A=rivalName(a),B=rivalName(b),r=state.life.rivalries?.[key];
 const line=id=>rivalryVoices[id];
 const choice=(act,title,hint,body,fx)=>move(title,hint,body,fx,{feudAct:act});
 const scene=(title,body,opts,face=a)=>episode(title,body,opts,face,venues[courtships[face].place][1]);
 if(!r){
  const accuse=(x,y)=>choice(x,'骗'+rivalName(x)+'说，'+rivalName(y)+'扣了信','两人会互相为难。暂时不影响你和他们的关系。','你把信揉皱，拿出来给对方看。“好容易才从'+rivalName(y)+'手里要回来的。”\n'+line(x).reply+'\n'+rivalName(y)+'听说自己平白担了个偷信的名声，当晚就找上了门。',{});
  return scene('灯市前的两封信','两封信一前一后送到你手里，约的都是灯市那晚。只有你知道，信来得一点也不迟。\n'+A+'写道：“'+line(a).note+'”\n'+B+'写道：“'+line(b).note+'”',[accuse(a,b),accuse(b,a)]);
 }
 const {x,y}=r,X=rivalName(x),Y=rivalName(y);
 const peace=choice('peace','承认是我撒谎，请两人和解','两人各减 1 亲密度，往后不再互相刁难。','你摊开两封信，把自己说过的谎从头讲了一遍。两人起初各坐一头，听完却挪到了一处。\n“先把灯市的事办好。往后有话，咱们当面说。”',{[a]:-1,[b]:-1});
 if(r.stage==='fight'){
  const side=(w,l)=>choice(w,'当众替'+rivalName(w)+'说话，指责'+rivalName(l),rivalName(w)+'亲密度加 1，'+rivalName(l)+'减 2。两人从此反目。','你挪到'+rivalName(w)+'身边。“我信你。”\n'+line(l).hurt+'从那日起，两人连值房的茶水都要分两壶烧。',{[w]:1,[l]:-2});
  return scene('两人闹到了灯市','你骗'+X+'说'+Y+'扣了信。如今两人都来帮灯市的忙，却处处给对方使绊子。\n'+line(x).fight+'\n'+line(y).fight+'\n管事见你来了，拦住你问：“就是为着你那封信？到底谁先惹的事？”',[side(x,y),side(y,x),peace],x);
 }
 const w=r.winner,l=w===x?y:x,W=rivalName(w),L=rivalName(l),breakup=isLover(l);
 const betray=choice('cut','把'+L+'的私信交给'+W+(breakup?'，和'+L+'分手':''),W+'和'+L+'断交，'+L+'亲密度减 3。'+W+'帮你查案，进度加 2。','你把信递了过去。'+W+'照约替你跑了一趟。'+line(w).find+'\n'+L+'看见信上的字，当众把信撕成了两半。'+(breakup?'你把分手的话也说了。':'')+'往后这两人连同桌吃饭都不肯了。',{[l]:-3,trace:2});
 return scene('要把私信交出去吗','上回你替'+W+'说话，得罪了'+L+'。如今'+W+'想拿那封邀你逛灯市的信给管事看，证明对方为了私事才来帮工。\n“信给我。你姐姐的事，我替你查。”',[betray,peace],w);
}
function recordRivalry(key,act,notes){
 const pairs=state.life.rivalries??={},r=pairs[key];
 if(!r){
  pairs[key]={x:act,y:key.split('-').find(id=>id!==act),stage:'fight'};
  notes.push('再点「约会」里的「两人闹翻了」，看他们怎么斗。');return;
 }
 if(act==='peace'){r.stage='peace';return}
 if(act==='cut'){
  const id=r.winner===r.x?r.y:r.x;
  if(isLover(id))recordLove(id,'part',notes);
  r.stage='cut';return;
 }
 r.winner=act;r.stage='split';
 notes.push('回「约会」里找这两人，还能说和，也能拿私信换消息。');
}
function rivalryAfter(){
 const pairs=rivalPairs().reverse();
 const rows=pairs.map(([key,r])=>{
  const names=key.split('-').map(rivalName).join('和');
  const text={fight:'灯市上两人处处互相为难。那封信究竟是谁扣的，后来也没说清。',split:'你站在了'+(r.winner?rivalName(r.winner):'')+'一边。两人自此反目，从前同路，后来总有一个先走。',cut:'你用私信换了姐姐的消息。两人就此断交。',peace:'你承认自己撒了谎。两人把灯市的旧账一笔勾销。'}[r.stage];
  return '<h4>'+names+'</h4><p>'+text+'</p>';
 });
 return rows.length>4?rows.slice(0,3).join('')+'<details><summary>其他争执 · '+(rows.length-3)+' 件</summary>'+rows.slice(3).join('')+'</details>':rows.join('');
}
