// A companion may investigate without courting. Only shared work changes affection.
const inquiryPartners={
 shen:['分开问两名证人','“你亲眼见的？”沈既白问完，把笔递给你。“这回换你问我。”','你们各去问了一个门房。两人都说看见了轿夫，都说他左手少根指头。既白搁下笔。“茶摊那个，方才用左手端茶。去瞧瞧。”'],
 lu:['沿车辙找抬轿的人','含章蹲下，用手抹了抹车辙。“走错道算我的。走对了，你请我喝碗凉粉。”','轿轮在石桥下磕掉一小截铁皮。含章从东街问到西街，修车的铁匠终于松口，说轿夫每日歇在茶摊。'],
 he:['循药香找轿夫','行舟拿指甲刮下轿帘上的一点药泥。“这味膏药苦得很。我卖了半年，只卖给一个人。”','行舟叫伙计去送药。半炷香后，伙计带了话来：“那位爷说，茶摊上谈，茶钱……”行舟没抬头。“记我账上。”'],
 mei:['核对轿帘针脚','小满用手指比了一寸。“掀帘子的人我不认得，缝帘子的我认识。”','小满在绣房找到补过轿帘的姑娘。她说那晚来催活的轿夫每天都去茶摊坐，替你约他明早相见。'],
 bo:['查义庄的来客簿','柏应时把笔帽扣好。“生有时辰，死也有。你把日子报给我。”','柏应时查到送人来的轿夫还欠义庄一笔灯油钱。你去送账单，那人跟到门外，约你茶摊细说。'],
 du:['查上岸的轿子','晚汀用篙挑开芦苇，底下是条石阶。“送死人上岸，都走这里。”','晚汀沿岸问了三家脚行，终于在渡口认出了那夜来接轿的汉子。他肯说，条件是去茶摊，离河远点。'],
 pei:['借王府的名帖','令仪拿出名帖，问你：“沾上我家的事，可就瞒不住了。还查吗？”','王府来借轿。掌柜亲自领了人给你们挑。令仪把那夜值班的两个留了下来，问谁愿意到茶摊说话。一个人抬了手。'],
 xu:['辨认旧账的字迹','许望舒对光举起纸。“这个字我教过。那孩子写了十年，还是少一横。”','望舒往旧学生家递了张字条。一会儿，轿行的小伙计赶来，约你明早去茶摊见他师父。'],
 shao:['查轿行收了谁的钱','明珠拨开算盘。“旁的能赖，钱进了谁的口袋，总得给我个说法。”','明珠查了一天脚钱，在两家铺子的账上圈了同一个名字。那人来领钱时，答应去茶摊见你。'],
 wen:['问打更的人','闻照把好耳朵朝着你。“那晚敲了几下？你再学一遍。”','闻照在更楼找来个老更夫。他记得那晚有个轿夫来讨水，领你去茶摊等人。'],
 luo:['找裁缝认衣裳','罗绾青把手里的针扎回袖口。“别问她认不认得你姐姐。问那双鞋，谁给她穿上的。”','绾青量过轿帘，发现新补的那一角用的是寿衣铺的里子。铺里认得抬轿的人，约他明天来喝茶。'],
 qiu:['从渡口问轿夫','邱照野说：“那晚值更的是我。船开没开，问我比问账本快。”','照野往跳板上一坐，叫了声老梁。岸上的人扭头就走。他没去追，只说了一句：“她妹妹来了。”那人站了好一阵，折回来约你去茶摊。'],
 rong:['领你进内库','容砚秋迟迟没有拿钥匙。“我能领你进去。查到我头上，你还问不问？”','容砚秋在轿行报了自己的名字。伙计忙说：“上回多给的钱还没找您呢。”她没接话，替你约好了轿夫。'],
 yan:['查当夜的门簿','严无咎把更牌按在案头。“有个规矩。跟我查，查到谁都得记。包括我。”','严无咎把两班门簿往桌上一拼。同一乘轿，进门两个人，出门四个人。值门的老卒认出了领头的，帮你把人约到茶摊。'],
 ji:['核对验伤的药方','季沉香合上药箱。“先说好，我只管验伤。若有人还喘着气，我先救人。”','沉香找出当日来买膏药的人。肩头两道紫印，正是轿杠磨的。那人肯见你，要你去茶摊等。']
};
function companionDecision(){
 const c=state.life;
 const options=Object.entries(inquiryPartners).filter(([k])=>workingAlly({ally:k})).map(([k,[skill,reply]])=>move('请'+correspondents[k][0]+'同行',skill+' · '+(isLover(k)?'恋人':'查案搭档'),reply,{}, {companion:k,free:true}));
 options.push(move('自己查，不带人','不花行动。已经找到的线索都保留。','你收起那张写着轿行地址的纸。',{}, {companion:null,free:true}));
 return episode('谁陪你查姐姐的死因？','官府说姐姐落了水。你想去查查，究竟是谁把她送去的义庄。选人不花行动，查到一半也能换。',options,c.companion||'rong','ledger');
}
function laterStory(){
 const id=Object.keys(courtships).find(k=>isLover(k)&&loveOpen(k)&&k===state.life.lastLove)||Object.keys(courtships).find(k=>isLover(k)&&loveOpen(k));
 const [place,title,line]=[['arrival','春日赶集','街口新搭了座戏台，台下的长凳刚让雨洗过。'],['ferry','河边纳凉','渡头卖冰的挑子响了两回。河堤上铺了一溜凉席。'],['ledger','秋夜赏月','门房在檐下摆了张桌子，切开一个双黄的月饼。'],['arrival','围炉守岁','炉上热着一锅酒酿。有人来问，今晚要添几副碗筷。']][state.life.s%4];
 return [place,id,title,line];
}
function laterSeason(){
 const [place,id,title,line]=laterStory(),name=id&&correspondents[id][0];
 const opts=Object.keys(courtships).filter(k=>isLover(k)&&loveOpen(k)).map(k=>move('约'+correspondents[k][0]+'一起去','一起过季，好感加 1。',({rong:'容砚秋到了才笑：“今儿总算没人来借钥匙。”她解下那串铜钥匙，压在你的帕子上。',qiu:'照野赶来，头发还是湿的。你拿帕子给他擦，他便老老实实低下头。',luo:'绾青把你的衣袖跟她的缝在一处，说就缝一针。回去的路上，谁也没提拆线。',yan:'严无咎把伞往你这边挪。到家才发觉他的右肩全湿了。'})[k]||courtships[k].again,{[k]:1}));
 opts.push(move('自己过季','保留现在的生活。','你在街上转了一圈，回来时给自己捎了包栗子。',{}, {decline:true}));
 return episode(title,line+(name?'你想和谁一起过？':''),opts,id,place);
}

// Keep the active conversation compatible with saves made before parallel affairs.
function secretPairs(){
 const c=state.life;
 return [c.quarrel,...(c.otherSecrets||[])].filter(q=>q&&[q.first,q.with].every(k=>isLover(k)&&loveOpen(k)));
}
function storeSecrets(pairs){
 const c=state.life;
 const rank=q=>q.hurt?0:q.waiting?1:q.due!=null?2:3;
 pairs.sort((a,b)=>rank(a)-rank(b));
 c.quarrel=pairs[0];c.otherSecrets=pairs.slice(1);
 if(!c.quarrel)delete c.quarrel;
}
function revealLove(notes,first,third){
 const pairs=secretPairs(),q=pairs.find(q=>(!first||q.first===first)&&(!third||q.with===third));
 if(!q||q.hurt||q.waiting)return;
 const name=correspondents[q.first][0],other=correspondents[q.with][0];
 const close=intimacy(q.first)>=4;
 q.hurt=q.first;q.trusted=close;
 recordChange({[q.first]:close?-1:-2});
 if(typeof romanceBreach==='function')romanceBreach(q.first,q.with,notes);
 notes.push(name+'得知你和'+other+'的私约。'+(close?'相知已久，亲密度只减 1，可以请求缓一缓。':'亲密度减 2。')+'去「约会」找'+name+'谈谈。');
 storeSecrets(pairs);
}
