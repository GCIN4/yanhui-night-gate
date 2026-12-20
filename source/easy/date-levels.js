// Relationship status, completed scenes and intimacy have distinct meanings.
// A letter or a high legacy score alone never establishes a relationship.
function dateDispute(id){
 return !!romanceRead(id).tension||secretPairs().some(q=>
  [q.first,q.with].includes(id)&&(q.hurt||q.waiting));
}
function dateAtHome(id){
 return !!state.life?.easy&&loveOpen(id)&&isLover(id)&&intimacy(id)>=6&&!dateDispute(id);
}
function dateHomeHistory(id){return romanceRead(id).homeDates||[]}
function dateLevelCeiling(id){
 // An older save may already have crossed a threshold. Never lower it on load.
 return Math.min(15,Math.max(intimacy(id),10+dateHomeHistory(id).length));
}
function dateLevel(id){
 const r=loveEntry(id),p=romanceRead(id),n=intimacy(id),done=dateHomeHistory(id).length;
 let tag;
 if(!npcAlive(id))tag='故人';
 else if(!loveOpen(id)||dateDispute(id))tag='有了隔阂';
 else if(r.stage==='left')tag='别过';
 else if(r.stage==='friend')tag='知交';
 else if(!r.stage)tag='未相约';
 else if(!isLover(id))tag=n>=3&&p.journey.return?'心动':n>=2?'相知':'初识';
 else if(!p.journey.friction||n<4)tag='定情';
 else if(n<6)tag=n===4?'磨合':'交心';
 else if(n<=9)tag=['私下相伴','牵挂','默契','知心'][n-6];
 else tag=['两心相许','留钥','寄书','同担','守候','相守'][Math.min(5,n-10,done)];
 return tag+' · '+n+'/15';
}
function dateLevelHint(id){
 const r=loveEntry(id),p=romanceRead(id),name=correspondents[id][0],n=intimacy(id);
 if(!npcAlive(id))return '在手记里重读与'+name+'的旧事。';
 if(!loveOpen(id))return bondOf(id).betrayed?'这段关系已断。':'去人物志拜访，先弥补失约。';
 if(p.tension)return '再见'+name+'，先谈清上回的分歧。';
 const dispute=secretPairs().find(q=>[q.first,q.with].includes(id)&&(q.hurt||q.waiting));
 if(dispute)return '去见'+correspondents[dispute.first][0]+'，把那次私会的事谈完。';
 if(!r.stage)return '约'+name+'单独见一面，选你喜欢的去处。';
 if(['friend','left'].includes(r.stage))return '想重新开始，可以再约'+name+'。旧事仍记得。';
 if(romanceJourneyReady(id,'return'))return '再约一次，听'+name+'讲起往事。';
 if(!isLover(id))return n<3&&p.earned.smalltalk==null?'再见面，聊一件彼此都在意的小事。':
  romanceConfessionGate(id)||'现在可以回应心意，也可以继续暧昧。';
 if(romanceJourneyReady(id,'friction'))return '再约一次，听听彼此对相处的顾虑。';
 if(romanceJourneyReady(id,'touch'))return '见面时可以亲近，也可以说今天先到这里。';
 const step=dateHomeHistory(id).length;
 if(n>=10&&step<5)return '约'+name+'，选「'+homeDateTitles[step]+'」。聊完两轮，记下一件共同的事。';
 if(n===15)return '以后仍可相约。手记里留着你们的五次小聚。';
 if(!r.confided&&n>=4)return '约会时选「'+personalScenes[id][3]+'」。';
 if(r.sharedMemory)return '接着回应上回的心事，选「'+personalReplies[id][0]+'」。';
 if(!r.visits)return '再出门约一次。之后见面，能一起决定留下什么作纪念。';
 if(r.kept==null)return '约会时选「'+loveKeepsakes[id].options[0][0]+'」或另一种留念方式。';
 if(!p.earned.longTalk&&n>=4&&p.journey.friction)return dateAffinityNote(id)?
  '约会时聊私事，听完回答再接一句。':'约会时聊私事，换一种回应。收到亲笔信后，把长谈聊完。';
 const arc=arcHint(id);
 if(arc?.ok)return '去人物志找'+name+'，听「'+arc.label+'」。';
 if(bondOf(id).step!==3&&!p.earned.promise)return '去拜访'+name+'，答应并办完托付。';
 return arc?.reason||'和'+name+'一起查案，或回应新邀约。重复闲聊不会加分。';
}

// A keepsake, a private letter, the clue to the reversed charge, a late
// arrival and a wish. Every partner brings their own history to the room.
const homeVoices={
 shen:['一枚缺角的旧印','今夜没案子。我在楼下站了半晌，才想到，这也能是个来由。','这两行墨迹一样深。八成垫着复纸，一笔写出了两份。','本该早半个时辰到。替人誊了一纸供词，当事人不识字，我给他逐字念了。','往后，许我偶尔空着手来。'],
 xu:['半截秃笔','学生问我，书里写的“归心似箭”有多快。我说，快得先生今日少留了一页字帖。','你从末字往前念。这两行，连个错字也没改。','孩子新学会写娘字，定要我看她娘认出来才放我走。','想听你念一回我的名字。念错也成，我便有理由教你。'],
 lu:['一根磨白的红发带','营里问我为什么天天梳头。你说实话，后头有没有翘起来？','记双了！我洗马也这么糊弄过我娘，一匹算两匹。','有匹小马不肯过桥。我陪它走了三遍。最后一遍我走得比它还慢。','过几年我跑不动了，你还肯等我追上来么？'],
 he:['一只扁了角的香盒','我闻了一路，谁家都在煎鱼。等推开门，才觉得这一路饿得值。','一碗饭开两张账，这买卖我听了都眼红。','伙计给小叫花子盛饭，怕短了账，等我回去补。我叫他再添勺汤。','哪回我真没了本钱，你肯借我个锅，叫我给你煎鱼么？'],
 pei:['一颗豁了口的黑子','府里什么都成双，筷子、花瓶、镇纸。只有我，一个人吃了十六年饭。','这两笔都是圈过又描的。府里管事惯用这法子，我小时候还替他描过。','学堂有个丫头赢了我，吓得不敢回家。我送她到门口，告诉她爹，我还欠一局。','我想听你喊裴令仪，尤其是你有些恼我的时候。'],
 du:['一枚磨圆的蚌壳','船上那只猫一见我换衣裳就挠门。我去见谁，怕是全埠就它最清楚。','这儿写着船脚。那天是我掌的船。我可没来回跑两趟。','一条船搁浅，等我帮着推。上岸走得急，到这儿才发现，两只鞋竟是一个脚的。','得空跟我去趟上游罢。别坐客舱，挨我坐。'],
 bo:['一页干枇杷叶','这屋里缺一本历书。今日总得圈个红圈。什么日子？我待会儿再想。','正巧这天有个孩子落地，我在巷口守到天亮，没见人来送过第二趟。','接生婆说是个姑娘。才记完，又添个小子。可别把他们的生辰隔成两天。','有一天，要是我连生辰都记不牢了，你把今天再讲一遍。'],
 qiu:['一颗钻了眼的枣核','岸上人问，今日等哪条船。我说等个人。那帮小子，连篙都扔了，非要看看。','你瞧这两道杠。当船号看是十一，当袋数看，就给多算了一回。','点名少一个，找到最后，那小子蜷在米袋中间睡着了。害得我出了一身汗。','我下船晚，若看见岸上有个等我的人，隔老远我就知道是谁。'],
 yan:['一枚开不了锁的铜钥匙','有几年，夜里听见有人叫门，我就盼着那人再叫一遍。好叫我有胆子去开。','昨夜是我落的锁。后半夜报的这笔，东西是打哪道门进来的？','替人多守了半更。他弟弟从北边回来，怕赶不上开门。','下回轮到我在里头。你一敲，我就开。'],
 wen:['一截旧鼓绳','我挑了个靠墙的座儿。你坐这边说话，我不用猜后半句。','听漏院只敲了一通鼓。簿上这两笔倒恰好隔了一更。','小徒弟第一回报更，手抖。我陪他敲完，走出半条街，才发现我手也在抖。','老了听不清话，你就拉一下我的袖子。我回头看你。'],
 rong:['一张褪了色的戏单','今儿有人问我，散戏以后去哪儿。竟然一句现成的谎话都想不起来。','同一场戏，台前卖了票，后台又来收一回。倒是个好本子。','有人来找我对词，演别离那折。偏偏她哭个没完。我只好先把重逢唱给她听。','今儿不唱了。你还肯在底下多坐一会儿吗？'],
 luo:['一绺褪成白色的青线','先前给你量袖口，把自己的也缝窄了半寸。想看一看，你穿着勒不勒。','把两张纸的针眼对上。瞧，同一本簿子拆下来的。','一笔棉钱差了三文，管事嫌少。我陪那位大娘坐到钱拿回来才走。','我替你缝件衣裳，你穿到破，再拿来让我补。'],
 ji:['一柄小得舀不起药的木匙','今晚只带了糖。你若问诊，劳驾明早再来，眼下这位大夫急着吃饭。','看这两个药包上的记号，一包早一包晚，合起来才算一服。','巷尾那孩子怕喝药。我先尝了一口。天爷，我小时候怎么咽下去的。','等我不行医的那天，头一件事，睡个懒觉。你帮我挡挡敲门的。'],
 mei:['一枚兔儿顶针','我想在窗纸上剪两个小人，脚下空着。想去哪儿，咱们现添。','这两块布拼得起来。我裁的那个小缺口，还在这里。','小学徒缝歪了，怕挨骂。我陪她拆线，她哭一声，我就故意拆错一针。','将来我开了铺子，头一块招牌，你来挂。歪点也好认。'],
 shao:['两枚粘在一块的铜钱','这两枚算一枚还是两枚？说一枚，你欠我一文。说两枚，你欠我两回见面。','这一笔写着已收，下一笔写着已付。她替两家记账，抄串了行。','有人拿我爹的旧借条来。我看了三遍，这回，终于是人家来还钱的。','今后咱们一年挑一天，走哪儿算哪儿，谁都不许记账。']
};
// The two ways to answer the last wish stay attached to the speaker.
const homeWishes={
 shen:[
  ['“把手给我。我瞧瞧，真空着？”','沈既白摊开两手，袖里滚出一管笔。他自己也笑了。“这就交给你保管。”再伸过来时，他的手恰好能把你的手拢住。'],
  ['“往后只带一句想我，就够了。”','他当真退到门外，轻轻敲了一下。“想你了。”你把他迎进来。他在门槛上停了一停，又补了一句，“进了门也想。”']
 ],
 xu:[
  ['靠近些，轻轻唤他一声“望舒”','“嗯。”你又叫了一遍，他还应。到第三声，许望舒搁下笔，耳尖发红。“从前点名，总不明白底下的人为什么笑。今日明白了。”'],
  ['“许、望、书。先生，念得对么？”','“听着是对的，写出来我瞧瞧。”你拿他的手掌当纸，才写了个横折，他便合了掌。“果然错了。罚你往后见我，先叫一声名字。”']
 ],
 lu:[
  ['“我又不赶路。你走多慢，我走多慢。”','陆含章挪出一小步，你也挪了一步。他忽地笑起来，鞋尖轻轻碰了碰你的。“这么走好。从这里走到家，天都该亮了。”'],
  ['“这回换我追你。你可别跑太快。”','他拔腿就跑，才到门口又折了回来。你问怎么不跑了，他把发带一头塞进你手心。“你还没追过我，我先教你个逮我的法子。”']
 ],
 he:[
  ['“锅归你，鱼皮得归我。”','“成交。鱼皮要煎到起小泡，筷子一碰，咔嚓。”贺行舟学得太像，你忍不住咽了下口水。他听见了，笑着卷起袖子。“还等什么，借锅去。”'],
  ['“空锅怎么成？我带鱼来，咱俩合伙。”','他伸出小指，郑重勾住你的。“有一条得先讲好。头一锅若是煎糊了，算我的。往后煎得好的，咱们一人一半。”']
 ],
 pei:[
  ['“裴令仪！你又把我的茶喝了。”','他低头一看，手里果然是你的杯子。“是我的错。”他替你斟了杯新的，送到手边才笑，“方才那一声，倒比府里叫我一百声殿下都管用。”'],
  ['“我偏挑欢喜的时候叫。裴令仪。”','“在。”他答得快，连自己都怔了。你笑着又叫他一声，他便向你挪近一寸。等你念到第三遍，你们的膝头已抵在了一处。']
 ],
 du:[
  ['“坐你身边，能让我掌一回舵么？”','“成，挑一段水缓的。”杜晚汀从你身后伸出手，教你怎么握舵。你往左试了一把，他往左跟着歪。“船头偏啦，掌舵的姑娘，瞧河面，别瞧我。”'],
  ['“先说好，船上那只猫坐哪儿？”','“它坐我膝上。你若不乐意……”晚汀见你挑眉，立刻改口，“它坐你膝上。”他说着又叹了口气，“千算万算，倒便宜了它。”']
 ],
 bo:[
  ['“第一句是，柏应时今日很欢喜。”','“你怎么瞧出来的？”你指指他嘴角。柏应时抿了一下，还是翘了起来。“行。就从这句讲起，往下我兴许就记得了。”'],
  ['“怕我也忘了，咱们各记半页。”','他把纸对折，你写左边，他写右边。展开一瞧，两个人第一句都是“今天见着你”。柏应时没舍得划掉重的那一行。']
 ],
 qiu:[
  ['“我站在最远的那盏灯下等你。”','“远了。”邱照野用指节在窗台点了三下，指给你看，“第二盏，背风。船还没靠上去，我就能喊你。”'],
  ['“我若混在人堆里，你怎么认？”','“好认。”他背过身，叫你随意走几步。你才抬脚，他便转身来捉你。“你一想逗我，就先忍不住笑。”']
 ],
 yan:[
  ['走到门外，轻轻叩一下','门果然立刻开了。严无咎的手还搭在门闩上。你问他一直守在这儿么，他点头。“从前我在外头等过。知道一下有多久。”'],
  ['“我也想替你开一回门。咱们轮着来。”','严无咎走出去，门还没合严，已从外头伸来一根手指，轻轻叩了叩。你开门时才发现，他正低着头笑。']
 ],
 wen:[
  ['拉一拉他的袖口，等他回头','闻照转过来，刚好撞见你无声说的那句“喜欢你”。他将袖口往你手里又送了一截。“方才转得慢了，劳驾，再拉一回。”'],
  ['“那我拉两下，你就靠近一点。”','你才扯了一下，闻照就把脸凑到你跟前。“还欠一下。”他说。你问他怎么不等，他笑起来。“瞧见是你，等不及。”']
 ],
 rong:[
  ['“肯。今日换我唱，你坐着听。”','容砚秋端端正正坐下。你头一句便跑了调，正想停，底下已响起一声清亮的“好”。她笑着拍手。“头一回有人单给我一个人唱。”'],
  ['“我想坐在你身边，什么也不听。”','她挨过来，松开绷了一日的袖扣。过了许久，窗外挑担的打着梆子走远了。砚秋拿肩头轻轻碰你一下。“这才叫散戏。”']
 ],
 luo:[
  ['“那就做件我日日都穿的。”','绾青拉过你的手臂，比了比袖长。“这儿多留半寸。洗得勤，要缩水。”她记下尺寸，针线还没动，倒先替你把过冬的厚度想好了。'],
  ['“你教我补。往后你的衣裳也归我。”','她从袖里抽出针线。“正好，我这儿有个破口。”你拈起那处细看，线头齐齐的，分明刚拆。“看破了就别说破，先给我缝上。”']
 ],
 ji:[
  ['“我守着门，睡到日上三竿也不叫你。”','季沉香靠在你肩上，闭了眼。“那我先试一试。”才过片刻，楼下有人叩门。你刚要起身，衣角被她攥住了。“卖豆花的。留两碗。”'],
  ['“明早我替你守半日，何必等到那天？”','她刚要应，又屈起手指数明日的病人。数到一半，忽然笑了。“明儿我休沐。你来吧，叫我睡醒头一个就瞧见你。”']
 ],
 mei:[
  ['“我来挂。你在底下给我扶梯子。”','“你爬两级就好，再高我不放心。”孟小满两手一伸，虚虚扶着梯子，仰起头冲你笑。“往左一点。哎，掌柜的说的是招牌，你别往左倒呀。”'],
  ['“招牌上除了铺名，还添只小兔子吧。”','小满连忙把顶针取来，照着兔耳朵在纸上描了一圈。“这只就留在门口。你从街那头一瞧见它，便晓得我在里头。”']
 ],
 shao:[
  ['“就今天。先把你的算盘交出来。”','邵明珠把算盘往你怀里一塞，又从发髻里抽出两根细竹签。“藏的算筹，一并交了。”她拍拍两只空手，“走吧，今儿我跟你走。”'],
  ['“那你闭眼指一条路，我陪你走到底。”','她闭着眼往窗外一指，正是回你住处的路。你笑她偷看，她大大方方认了。“我挑了好久的。难得一天，想多送你一程。”']
 ]
};
const homeGreetings={
 shen:'你指了指那枚旧印。“那就盖个印，准你下回也这么来。”',
 xu:'“替学生谢过先生。”你拱手作揖，他忙低头还礼。',
 lu:'“有一绺。”你替他压了压，手才一松，那绺头发又翘了起来。',
 he:'你挑出碟里最脆的鱼尾。“趁我还舍得，快吃。”',
 pei:'你把筷子递过去。“今儿两个人。你夹菜，我添饭。”',
 du:'“下回也带它来。”你将碟里的小鱼干拨出一条。',
 bo:'“就叫头一回借屋的日子。”你在他掌心画了个圈。',
 qiu:'“瞧够了没？”你推开窗，他连忙伸手去挡，自己先笑了。',
 yan:'你隔着袖子轻轻叩了他两下。“听见了？我肯再叫一遍。”',
 wen:'你挪到他右手边。“那我可要说悄悄话了。”',
 rong:'“那就说来见我。”你替她摘下鬓边没卸干净的一点金纸。',
 luo:'你抬腕给她看。“这边松紧正好。倒是你，勒出红印了。”',
 ji:'“大夫快请。”你揭开碗盖，热气扑了她一脸。',
 mei:'你拿剪子裁了片纸，垫在小人脚下。“先添条船。”',
 shao:'“两枚。欠你的两回，今日先还一回。”你将铜钱轻轻推了回去。'
};
const homeDateTitles=['借间小屋，定个敲门暗号','拆一封退回来的信','替房东查清重复的账','赴一顿迟到的晚饭','给小屋留一件纪念'];
function addDateLevelOption(id,d){
 const index=dateHomeHistory(id).length,p=romanceRead(id);
 if(!dateAtHome(id)||intimacy(id)<10||!p.journey.friction||index>=5)return;
 const pending=p.homePending?.index===index?p.homePending:null;
 const text=pending?.pick==null?homeDateOpening(id,index):homeDateTurn({id,homeDate:index},pending.pick);
 d.options.unshift(move((pending?'接着聊 · ':'')+homeDateTitles[index],(pending?'这回不花行动，':'用 1 次行动，')+'聊完亲密度加 1。',
  text,{}, {loveAct:'home:'+index,homeDate:index,free:!!pending}));
}
function homeDateOpening(id,i){
 const n=correspondents[id][0],v=homeVoices[id],h=dateHomeHistory(id);
 switch(i){
 case 0:return '茶婆婆把楼上闲着的小屋借给你们歇脚。往后哪天想来坐坐，只管从后门上楼。'+n+'在窗台上放下'+v[0]+'。\n“'+v[1]+'”'+homeGreetings[id]+'\n楼下忽然有人敲门。两人一齐应了，才知道敲的是隔壁。'+n+'忍不住笑了。“咱们也定个暗号吧。你来教我？”';
 case 1:return '门外传来'+(h[0].pick?'一声轻轻的唿哨':'两短一长的叩门声')+'。你认出是'+n+'，开门就见一封信。\n“上次留给你的，今早原封不动退回来了。送信的小哥说，这里住的分明是位婆婆。”\n你刚接过来，信封另一头却还没松开。“我念给你听，还是……你自己看？”';
 case 2:return '茶婆婆不愿再收房客了。铺子里年年少钱，查账才发觉，一件东西竟常常要付两回钱。\n'+n+'把一叠收条放到你面前。“咱俩若查得清，还能在这儿吃顿饭。想从哪儿查起？”';
 case 3:return '上回'+(h[2].end?'你们把谢礼换成了两顿饭':'你们收了婆婆的谢钱')+'。你们约好傍晚吃饭。天都黑了，你才叫婆婆先端碗汤来。\n等到'+(h[0].pick?'唿哨在窗下响起来':'门上响了两短一长')+'，汤上已经结了层薄皮。';
 case 4:return '婆婆把铺子交给女儿打理，楼上的小屋也要重新粉刷。'+(h[3].end?'你照约定先吃了饭，给'+n+'留了半碟酥饼。':'门后竹筒里塞着一张纸条，写着“我去借把梯子，就来”。')+'\n不一会儿，'+n+'挽起袖子来收拾，一推开窗，窗台上的'+v[0]+'落到了你脚边。\n“还留着呢。你说，等刷完了，屋里该添些什么？”';
 }
}
const homeDateActions=[
 [['叩两短一长，叫门先敲这个','教一句短哨，走到楼下就吹'],['“我收着。下回我来给你开门。”','“你拿着。我在门外等你来开。”']],
 [['“我想听你念，慢些念。”','“我自己看，你可别偷瞧我。”'],['给对方写一张回信','当面说一句“我也想你”']],
 [['先到柜上翻旧账','挨家问送货的人'],['收下婆婆给的两钱谢礼','请婆婆留两顿饭，分给街坊一顿']],
 [['先问出了什么事','请人坐下，先把汤热好'],['约好晚了便请人捎话','说好以后谁先来谁先吃']],
 [['给屋里添一张小书桌','把窗边改成两个人的长椅']]
];
function homeDateTurn(x,i){
 const {id,homeDate:k}=x,n=correspondents[id][0],v=homeVoices[id],h=dateHomeHistory(id);
 switch(k){
 case 0:return (i?'你试着吹了一声，楼下茶婆婆应得最快。'+n+'赶忙换了个曲尾。“这一声只许咱们两个会。”':'你叩在门上，另一只手从里头叩回来。隔着薄薄的门板，末一下恰在同一处。“记牢了。往后听见这三下，我就来迎你。”')+'\n婆婆笑着丢上来一把备用钥匙。“赶上下雨，谁先到就先上楼，别站在檐底下等。”'+n+'接住钥匙，问你：“咱们谁收着？”';
 case 1:return (i?'你转过去，身后的人也跟着转。你索性把信举高，藏住脸上的笑。':'前头两句倒是念得慢，到了落款，纸页一点点低下去，露出一双望着你的眼睛。')+'\n信里头，'+n+'提起头一回同你在小屋里过的那个晚上。'+(h[0].pick?'楼下的婆婆学你吹哨，倒把人家养的八哥引来了。':'你们隔着门板对暗号，那最后一下，几乎叩在彼此手心里。')+'\n末尾另有一行小字。那日从楼上走下来，就已开始想你。';
 case 2:return (i?'你们走了六条街，把各家留的送货条都借了回来。':'你把进账的蓝簿、出账的白簿挨页排开。')+n+'圈出头一处重账。“'+v[2]+'”\n挨笔对完，才发现婆婆和女儿各记一本账，抄到总簿里，又各付过一遍。追回多付的钱，婆婆一手捧着两枚钱，一手举起饭牌。'+n+'转向你：“领了钱自己花，还是留下来吃饭？”';
 case 3:return (i?'你把汤端进灶间，身后的脚步从门口跟到灶台旁。锅里才冒出一圈小泡，你回身问：“路上怎么了？”':'你按住椅背，没把椅子拉开。“我等到掌灯，怕你路上出事。先说清楚，成么？”')+'\n'+n+'说：“'+v[3]+'”\n桌角还压着'+(h[1].end?'那封退回来的旧信':'你写给对方的回信')+'。纸边被你翻得起了毛。'+n+'看了看你的空碗。“让你等饿了。下次来迟了，怎么叫你放心？”';
 case 4:return (i?'长椅不宽。两人试着一坐，衣袖便挨着衣袖。':'小桌抬上来时，在门口卡了三回。等摆到窗下，两个人都笑出了一身汗。')+'\n'+n+'望着你，像是有话想说。你挪近些。“还有什么想要的？”\n“'+v[4]+'”';
 }
}
function homeDateEnd(x,i){
 const {id,homeDate:k,pick}=x,n=correspondents[id][0],v=homeVoices[id],h=dateHomeHistory(id);
 switch(k){
 case 0:return (i?n+'把钥匙挂在贴身的小袋里，低头系了两道结。':'你接过钥匙。'+n+'握住你的手，替你把钥匙攥好。“下回可别叫我等太久。”')+'当晚分别，你们又隔着巷子试了一遍'+(pick?'约好的短哨。':'新学的敲门声。');
 case 1:return i?'你凑近些，说了那四个字。'+n+'将信抵在唇边，笑了一下。“这么快就说完了？我写了一晚上。”':'你写下“昨夜梦见你”，想了想，又添上一句，“醒来倒比梦里好。”墨还没干，回信就叫人小心捧走了。“等等，你梦里见着我，在做什么？”你指了指信。“也是等你看完这封信。”';
 case 2:return i?'“一顿分给街坊，另一顿咱们留着。”你话音刚落，'+n+'已在楼梯口招呼人了。婆婆落笔记账，你们异口同声：“只记一回！”':'你接过两枚钱，婆婆又掏出两枚。你们齐声说给过了。她倚在柜上大笑。'+n+'凑到你耳边：“好险。差点明儿又来替她查咱俩。”';
 case 3:return i?(pick?'你把热好的汤分作两碗。':'你端起那碗凉汤，两人捧着碗挤到火边。')+n+'先喝了一口。“这回我听你的，往后不许饿着等我。”':'“那就捎到这儿。”'+n+'向婆婆借来一截竹筒，钉在门后。你们试着往里投了第一张字条，写的是“一起吃过饭了，平安”。';
 case 4:return homeWishes[id][i][1]+'\n临走前，你们在'+(pick?'长椅背面':'书桌底下')+'一人刻下半个圆。'+n+'把'+v[0]+'摆回窗台。'+(h[0].end?'那把备用钥匙又在你眼前晃了晃。':'你摸了摸随身的旧钥匙。');
 }
}
function beginDateLevel(id,a,d){
 const r=state.life.result,p=romanceRecord(id);
 if(p.homePending?.index!==a.homeDate)p.homePending={index:a.homeDate};
 const notes=r.body.slice(a.text.length).trim();
 r.together={id,homeDate:a.homeDate,title:homeDateTitles[a.homeDate],background:d.background,phase:'home',pick:p.homePending.pick,text:a.text,notes};
 r.together.savedNotes=notes;
 r.together.notes=[notes,'下次再见，选「接着聊」可以从这里继续，不再花行动。'].filter(Boolean).join('\n');
}
function dateLevelChoices(x){
 if(x.phase!=='home')return [];
 if(x.homeDate===4&&x.pick!=null)return homeWishes[x.id].map(row=>row[0]);
 return homeDateActions[x.homeDate][x.pick==null?0:1];
}
function advanceDateLevel(x,i){
 const c=state.life,r=c.result,id=x.id,k=x.homeDate,choice=dateLevelChoices(x)[i];
 if(!Number.isInteger(i)||!choice||x!==r?.together||dateHomeHistory(id).length!==k||!dateAtHome(id))return false;
 const entry=c.journal.at(-1);
 if(x.pick==null){
  romanceRecord(id).homePending={index:k,pick:i};
  x.pick=i;x.text=homeDateTurn(x,i);
 }else{
  const p=romanceRecord(id),notes=[];
  delete p.homePending;
  (p.homeDates??=[]).push({pick:x.pick,end:i,season:c.s});
  x.text=homeDateEnd(x,i);x.phase='end';
  romanceEarn(id,'home:'+k,1,notes);
  if(k===2){
   const stat=i?'people':'money',amount=i?1:2;
   recordChange({[stat]:amount});notes.push(statNames[stat]+' +'+amount+'。');
  }
  if(k===4){c.points++;notes.push('一起布置好小屋，技能点 +1。')}
  x.text+='\n'+notes.join('　');
  x.notes=[x.savedNotes,homeDateTitles[k]+' · '+dateLevel(id),...notes].filter(Boolean).join('\n');
  r.delta=[r.delta,...notes].filter(Boolean).join('　');
  if(entry)entry.delta=r.delta;
 }
 if(entry)entry.text+='\n'+choice+'\n'+x.text;
 return true;
}
