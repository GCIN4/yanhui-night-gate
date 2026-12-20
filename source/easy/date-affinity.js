// First: 2 * branch + final choice. Reply: move closer, ask more, give space.
// The first sentence in a letter recalls a choice the player actually made.
// Returning players may never have played the new first date.
const dateLetterVoices={
 xu:{
  first:3,reply:1,
  memory:['阿婆说那天她睡着了，怪我把书念得太平。','那张欠条，容我再赊一日。','债主见字如面。','那日你当着阿婆的面说，是你约的我。我一路没敢看你。'],
  answer:'今日课上有人问，先生怎知人家也想见你？这一问，倒把我从早问到了晚。望你亲笔解惑。一个字也好。',
  echo:'许望舒把笔搁下了。“你问罢。我尽量说得短些。”'
 },
 lu:{
  first:0,reply:0,
  memory:['那群小子如今见我都喊陆师父，学你的腔调，学得可像。','墙头那根线我收好了。','别跟营里的人打赌，他们赖账。我倒是洗足了十天的马。','那两只纸鹞叫我娘看见了，笑话我半日。'],
  answer:'西坡草长过膝，摔个跟头也不疼。来赛马么？先说好，这回我可要赢。赢了好求你件事。',
  echo:'陆含章眼睛一亮，连腰间的马哨都跟着晃了两下。'
 },
 shen:{
  first:3,reply:2,
  memory:['今儿路过桥墩，才发觉我量你身量时，你踮了脚。','船家还认得我那个错字。','你左手写的那个字，我拿右手也临不来。','你叫我既白那一声，我把拓纸卷反了。你瞧见没有？'],
  answer:'昨夜写这封信，开头六次都是“奉告”。第七次总算写成了。想见你。既白。',
  echo:'沈既白轻轻舒了口气。“好。余下的话，容我慢慢想清楚。”'
 },
 he:{
  first:2,reply:1,
  memory:['那碗洒过水的土，竟有人来问价。','苦楝花开过了，领子里那股香气还在。','你替我递过去那碗饭，叫我惦记起一件事。','那日挨的那一勺，你推我出去的时候，可算到了？'],
  answer:'今儿请人煎了两条鱼。端上来才晓得，隔壁那家从前还放了紫苏。下回你来尝，帮我想想还少什么。',
  echo:'贺行舟难得没还嘴。隔了好一会儿，他才笑道：“真叫你问着了。”'
 },
 qiu:{
  first:1,reply:0,
  memory:['昨天那帮小子又乱喊，叫我姑撞见了。','兄弟们凑的那张红纸，我拿去裱了。','桥上丢帽子那一个，今日来讨了。','那日桥下，我多站了一会儿。其实还能再站一会儿。'],
  answer:'船要进港，岸上人挤，我有时看不清。若是你来接，劳烦把手举高些。我也朝你挥手。',
  echo:'邱照野抬了下手，又放下。你头顶明明没有横梁。'
 },
 pei:{
  first:3,reply:1,
  memory:['你分给我的半块饼，比我自己挑的好吃。','石阶上的青苔叫人铲了，往后坐着不沾衣裳。','你我拼碎的酥饼，府里厨子听说了，竟也学着做了一盘。','炉边出锅的饼又烫了我一回。这回你不在，没人笑我。'],
  answer:'府里摆了盘残局，三日没人敢落第一子。你来替我下赢它。输了也成，横竖有人陪我坐到天黑。',
  echo:'裴令仪捏着那颗黑子笑了。“从前我说什么，人家只会点头。”'
 },
 yan:{
  first:3,reply:2,
  memory:['你替小更夫报过平安，他认得你的声音了。','那日提起头一回值夜的事，回去一数，梁上果然七道印。','今日楼下又问，这雪什么时候落。','楼下把咱们那张谢帖送回来了。“二位”底下画了两张笑脸。'],
  answer:'钥匙串上那把旧的，找着用处了。轻轻敲三下窗棂，声音比铜钱脆。哪天你想来更楼坐坐，我敲给你听。',
  echo:'严无咎也往旁边挪了半步，替你空出下楼的路。'
 },
 du:{
  first:3,reply:2,
  memory:['照你的话，把画上的船头腾出来了。','你添上去的那支桨，叫猫爪子踩出一朵梅花。','那日你替我系的铃铛，风大时隔着半条河都听得见。','咱俩坐着听水的地方，苇子抽新芽了。'],
  answer:'今日逆水走了三里，寻到一处浅滩。水清得见底，小鱼拿脚背当石头歇。你肯不肯来？',
  echo:'杜晚汀松开了绕在手指上的那截绳。“不急，船能等。”'
 },
 bo:{
  first:3,reply:0,
  memory:['那日把生辰写在你手上，回家才想起，洗手便没了。','顶碗的又来啦。我打听过，他每天都要故意摔一只。','那日我往西走，你回头找我。我记到今天了。','你写的糕纸，已夹在册子头一页。我自己的生辰，头一回占这么大的地方。'],
  answer:'街上头一筐果子到了。原想给你送几个，挑着挑着，竟剩不下一个给自己。劳你来分我两个。',
  echo:'柏应时笑得眯起眼。“今天这日子，我可得记一笔。”'
 },
 wen:{
  first:3,reply:0,
  memory:['你手里护住的那只兔子，如今胆子大了。','狼袖上的花，我照着记性描了一朵。你瞧瞧像不像？','那只听见丧鼓便爬起来作揖的兔子，小孩子们还想看。','那天你手下那声鼓，我回去试了几次，一个人敲不出。'],
  answer:'我新裁了两扇皮影，一人一扇才拼得出月亮。你挑上弦还是下弦？挑好了在门上敲一长两短，我就出来。',
  echo:'闻照把右耳偏来。这回你说得再轻，他也听清了。'
 },
 rong:{
  first:1,reply:1,
  memory:['我又演了回石头。底下笑声那么多，少了你那一声。','石头姑娘来讨戏票了。','那日从后门跑掉，竟把发簪落在了门槛边。','那群看过我跑龙套的人，今日请我去唱头一折。'],
  answer:'有个唱小生的病了。我顶他一场，要在满堂客里认出意中人。劳你来坐头一排，省得我四处找。',
  echo:'她拿袖子掩住半边脸。“你倒问得比后台那群人还细。”'
 },
 luo:{
  first:3,reply:2,
  memory:['画里那双高底鞋又加了一寸。这下伞该轮到你撑啦。','你说我背地里画你，倒真冤枉了。我眼下也画。','给你点的那颗青痣，我也给自己点了一颗。','你画的两条丑鱼，我照样子绣在了袖口。'],
  answer:'我想绣一条街，街尽头有个等人的姑娘。你若愿意来坐半日，我就照你的样子绣。坐不住也成，我记性好。',
  echo:'绾青慢慢放松了指间的丝线。“嗯。绷得太紧，反倒要皱。”'
 },
 ji:{
  first:1,reply:0,
  memory:['你挠过的那只手，昨日把脉时忽然想起你，险些笑出声来。','你亲手添在方子上的那个“陪”字，我认得。','那日吃完果子照镜子才知道，你竟叫我顶着一嘴紫走了半条街。','你写的回方还在饭桌上压着。'],
  answer:'今日破例，药坊早关半个时辰。我要去买糖炒栗子。你要是来，帮我拦着些，别叫我一人吃完一斤。',
  echo:'她按了一下自己的腕子，抿着笑把手藏回袖里。'
 },
 mei:{
  first:0,reply:2,
  memory:['你剪的那两个人，我又去缝了一针。','你说留着下回添的那块灯市，我可没动。','展信。上回纸太小，今日总算续上了。','你挑的那个小袋，装糖正好。'],
  answer:'新鞋穿去过好些地方了。鞋底绣的花都磨没了，还缺一趟同你逛灯市。你挑个日子，我再绣两朵花。',
  echo:'她把针在小布枕上别好。“我也爱慢慢来，省得拆线。”'
 },
 shao:{
  first:2,reply:1,
  memory:['你夸过的伙计，如今算盘打得比我还响。','那日在集上，有人半道丢了我的手。这笔我还记着。','你请我听的那场书，漏掉的半段，我去讨回来了。','上回陪你逛到收摊，今日那条街上的人都认得我了。'],
  answer:'我请说书人多讲一回，只讲那位女掌柜后来跟谁走了。押谁赢？我押她自己买匹快马。你肯来，我便分你半个座。',
  echo:'明珠把铜钱扣在桌上。“再问。今儿问到我答不上来，算我输。”'
 }
};
function dateAffinityNote(id){
 return Object.hasOwn(dateLetterVoices,id)?state.life?.loves?.[id]?.dateAffinity?.letter||'':'';
}
const dateAffinityLimits={first:4,secret:1,reply:3};
function dateAffinity(id,event,choice){
 const c=state.life;
 if(!c?.easy||!Object.hasOwn(dateLetterVoices,id)||!c.loves?.[id]||!Number.isInteger(choice)||choice<0||
   !Object.hasOwn(dateAffinityLimits,event)||choice>=dateAffinityLimits[event])return '';
 const v=dateLetterVoices[id],r=c.loves[id];
 const stamp=c.s+'/'+c.journal.length;
 const a=r.dateAffinity??={start:stamp,points:0,replies:[]};
 if(a.letter)return '';
 const fresh=event==='reply'?a.lastReply!==stamp&&!a.replies.includes(choice):!Object.hasOwn(a,event);
 let text='';
 if(fresh){
  if(event==='reply'){a.replies.push(choice);a.lastReply=stamp}else a[event]=choice;
  const favorite=v[event]===choice;
  const gain=Math.min(4-a.points,favorite?2:1);
  a.points+=gain;
  if(event==='reply'&&favorite)text=v.echo+'\n';
  if(gain)text+='心意 +'+gain+'（'+a.points+'/4）';
 }
 // A completed letter can arrive on the next outing even if the player
 // prefers the same reply. Repetition never grants another point or letter.
 if(a.points===4&&a.replies.length&&stamp!==a.start){
  a.letter=(v.memory[a.first]||'')+v.answer;
  text+=(text?'\n':'')+'收到'+correspondents[id][0]+'的亲笔短笺。';
 }else if(text&&a.points===4)text+='。再约一次，聊聊心事，就能收到一封信。';
 return text;
}
