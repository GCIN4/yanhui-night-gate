// Each office remembers the technique the player chose. A transfer or a change
// of technique cannot award a second bonus in the same season.
const dateTrades={
 ink:{
  shen:['核对供词',{trace:1,skill:1},'隔着窗纸照了照，两份供词连错字的位置都一样。你翻到末尾，抄下了代笔人的名字。','你把两张旧供纸叠在一起，找到了第二份上多出来的那枚手印。'],
  xu:['替书铺校字',{skill:1,money:1},'给书铺校字，挑出一个错处。掌柜笑道：“好眼力。要是刻了版再改，可得多花一吊钱。”','你替书铺挑出几处漏字。来取书的伙计连笔带纸包好，又把润笔钱搁在砚边。'],
  luo:['用线量账页',{skill:2},'你把青线从旧针眼里穿过去。线头短了一截，拆开书脊，果然藏着两张薄纸。','你在线上打了小结，沿着账页一量，便知道哪几行字挤在了行缝里。'],
  pei:['把官话改成白话',{standing:1,people:1},'你把三页告示改成一张，写明白到哪儿领粮。头一天散衙，门前竟没人排错队。','你将税帖换成了街面上常说的话。卖菜的婆婆一听就懂，转身教会了身后一排人。']
 },
 herb:{
  ji:['画服药图',{skill:1,people:1},'你在药纸上画了碗饭，先吃饭的那包画只空碗。婆婆一看便懂，替邻居也讨了一张。','孩子把你画的小月亮指给爹看。“这一包，等月亮上来再吃。”'],
  he:['替铺子辨香',{money:2},'你捻开一小撮香末。细粉里混了粗糠，掌柜当场退了货，拆开钱串分你两枚。','你替香铺分清两箱贴错签的货。掌柜笑说，两箱差着十倍的价呢。'],
  bo:['查领药人的小名',{trace:1,people:1},'你在病簿旁添了一栏小名。原来好几个从船上来的人，瞧病和领药用的是两个名字。','来领药的人报了个乳名。你照着簿子问到邻家，认出了曾在粮船上掌勺的船娘。'],
  mei:['缝药囊',{money:1,people:1},'你把碎布头缝成能系在腰间的小药囊。脚夫们一人买了一个，出门再不用手拎。','药袋添了一道抽绳。孩子捏着绳头跑过半条街，婆婆笑着付了针线钱。']
 },
 tide:{
  qiu:['按船号点人',{skill:1,standing:1},'你照船号给脚夫分队。最后一队多了个人，一问才知上错了船，赶紧把人送回去。','落雨看不清脸，你叫船上依次报号。两条船喊重了，管事这才发现名簿上漏了一船。'],
  du:['顺水捎货',{money:2,watch:-1},'空船回程，你捎了两筐鲜藕，进出都在渡口留了单子。管事看过便放了行。','你将回程捎带的货一件件写在船牌背面。船家付了脚钱，巡检也省得再翻一遍。'],
  shao:['核算脚钱',{trace:1,money:1},'你把脚钱除以袋数，才发现账上多付了一趟船。东家酬了你一钱，你把船号记在袖里。','你在运单上找到了重复报过的那笔脚钱。管事支给你一钱辛苦费，叫你把两张单子都留下。'],
  lu:['替驿站调马',{money:1,standing:1},'你让驮马分两路去接货，太阳落山前车队便走空了。驿丞多给一钱，问你下回还来不来。','你挑了认路的老马打头。赶车人到了仓门才发现，今儿连鞭子都没拿。驿丞亲自来送赏钱。']
 },
 seal:{
  yan:['留交班底簿',{trace:1,watch:-2},'你把换班人的名字各记了一遍。巡夜的要查，说那时你也在。新旧两班人一对，原来认错了。','交班时两本簿子对不上。你把自己留的那份摊开，查问的人转身去了西门。'],
  wen:['听鼓辨时',{trace:2},'你听出两面鼓的回声不同。昨夜有人在西门打过东门的鼓点，你照实记进更簿。','隔墙一声闷响。你照着旧更簿一查，上回有人听见这声，也是粮船靠岸的日子。'],
  rong:['替访客对门帖',{standing:1,watch:-2},'你先问来客要找谁，再对门帖。果然有人把两张帖拿反了。管事在查问簿上划掉了你的名字。','你把门帖按院落分开。有人追问昨夜放了谁进门，翻一张便说清了，管事直点头。']
 }
};
// Keep this memory next to the selected technique, even after changing offices.
// Recalling a lesson never requires the teacher to be present again.
const dateLessons={
 shen:'沈既白把三张供纸叠在窗上。“都说没见过面。你瞧，连这个错字，三个人都错在同一笔。”',
 xu:'许望舒用纸盖住下半行。“从末字往回念。顺着念，碰上漏的字，先生这张嘴自己就给补上了。”',
 luo:'罗绾青拆下袖口一根线，拉直了贴在账页上。“他们舍得换整本账，可舍不得重扎这一排针眼。”',
 pei:'裴令仪拿笔圈了头两行。“郡王的名号，划掉。省下这半张纸，画条去粮仓的路。”',
 ji:'季沉香在药包上画了个月亮。“夜里喝。旁边这块是糖。别笑，叫我喝这么苦的，我也得吃两块。”',
 he:'贺行舟把两盒香换了个位置。“闭眼，捻一捻。哪盒掺了糠？……得，偏挑中我手里这盒。往后你替我收货。”',
 bo:'柏应时给簿子添了一格。“问问家里怎么喊他。有些孩子，等到会叫爹娘了，还没个能落在纸上的名字。”',
 mei:'孟小满缝完，先往袋里塞了把铜钱，使劲儿甩。“得这么试。我娘走十里路送一趟衣裳，哪有空回头捡？”',
 qiu:'邱照野在船号下划了两道。“去了几个，回来几个。少一人就喊名字。喊响些，别怕岸上人笑。”',
 du:'杜晚汀拿脚尖踢了踢空筐。“回程捎两筐藕，船钱就有了。替谁捎的也写上，省得他娘子找我要藕。”',
 shao:'邵明珠把算盘一推。“你算一袋米该给几文，我算一船。两头对不上，今儿就有人请咱俩吃饭了。”',
 lu:'陆含章一声唿哨，老马自己走到了排头。“认路的放头一匹。鞭子给我。……它瞧见这东西，心里怕。”',
 yan:'严无咎在两本更簿上都签了名。“换班要留底。哪日我说那晚没来过，你就拿这本来驳我。”',
 wen:'闻照把你的手按在鼓框上。“闭眼。西楼的鼓响完了，木头还颤一下。觉出来没？这回咱俩听得一样清。”',
 rong:'容砚秋笑吟吟地把门帖扣下。“先问她来找谁。你要先念了帖上的名字，换我来蒙你，一蒙一个准。”'
};
function dateTradeFor(id){
 for(const [job,list] of Object.entries(dateTrades))if(Object.hasOwn(list,id))return job;
}
function dateTradeAvailable(id){
 const c=state.life,r=c.loves?.[id];
 return !!workingAlly({ally:id})&&!romanceRead(id).tension&&
   r?.stage!=='left'&&!secretPairs().some(q=>q.hurt===id)&&
   (bondOf(id).step>0||['met','public','private','friend'].includes(r?.stage));
}
function learnDateSkill(id){
 if(typeof id!=='string')return false;
 const c=state.life,job=dateTradeFor(id);
 if(!inLife()||!c.easy||!job||c.job!==job||c.open||c.result)return false;
 const j=c.jobs[job];
 if(j.technique===id)return false;
 if(!j.lessonsBy?.[id]){
  if(!(c.points>=1)||!dateTradeAvailable(id))return false;
  c.points--;
  (j.lessonsBy??={})[id]={uses:0};
 }
 j.technique=id;
 return true;
}
function dateSkillHTML(){
 const c=state.life,k=c.job;
 if(!c.easy||!k)return '';
 const j=c.jobs[k],list=dateTrades[k];
 const available=[],locked=[];
 for(const [id,[title,fx]] of Object.entries(list)){
  const name=correspondents[id][0],active=j.technique===id,known=!!j.lessonsBy?.[id];
  if(!known&&!dateTradeAvailable(id)){
   const b=bondOf(id),r=c.loves?.[id];
   if(npcAlive(id)&&!b.betrayed){
    const awkward=romanceRead(id).tension||r?.stage==='left'||secretPairs().some(q=>q.hurt===id);
    const key=(awkward?'love:':'visit:')+id;
    const reason=awkward?'先谈谈上回的事':b.step===4?'先弥补失约':b.like<0?'先让对方消气':'交好后花 1 点学';
    locked.push(lbutton(key,'找'+name+'学'+title,reason+'，'+dateSkillEffect(k,fx),!lifeReady(key)||!!c.open));
   }
   continue;
  }
  const cost=active?'已选':known?'免费换用':'学会并用 · 1 点';
  if(active)available.push('<p role="status">'+dateLessons[id]+'</p>');
  available.push(lbutton('apprentice:'+id,title+' · '+name,cost+'，'+dateSkillEffect(k,fx),
    active||!!c.open||!!c.result||!known&&!c.points));
 }
 return '<h4>'+offices[k].name+' · 向熟人学一招</h4><p>'+
   (c.acted.apprentice?'本季已经用过，下季再用。':'选好后，本季下次当差自动用一次。')+
   '学过的可免费换用，换差事也会保留。</p>'+available.join('')+
   (locked.length?'<details'+(available.length?'':' open')+'><summary>还能跟谁学？</summary>'+locked.join('')+'</details>':'')+
   (!available.length&&!locked.length?'<p>眼下没有能教你的人。</p>':'');
}
function dateSkillEffect(k,fx){
 return Object.entries(fx).map(([stat,n])=>(stat==='skill'?offices[k].art:statNames[stat])+(n>0?' +':' ')+n).join('，');
}
function recordDateSkill(notes){
 const c=state.life,k=c.job;
 if(!c.easy||!k||c.acted.apprentice)return;
 const j=c.jobs[k],id=j.technique,lesson=j.lessonsBy?.[id];
 if(!lesson||dateTradeFor(id)!==k)return;
 const [title,fx,...lines]=dateTrades[k][id];
 const actual={...fx};
 if(actual.watch<0){
  actual.watch=-Math.min(c.watch,-actual.watch);
  if(!actual.watch)delete actual.watch;
 }
 for(const [stat,n] of Object.entries(actual)){
  if(stat==='skill')j.skill+=n;
  else c[stat]+=n;
 }
 notes.push('用上'+correspondents[id][0]+'教的「'+title+'」。'+lines[lesson.uses%lines.length]+'\n'+dateSkillEffect(k,actual)+'。');
 lesson.uses++;c.acted.apprentice=true;
}
