// Story outcomes are pages in the same life. They never erase the household.
function finishLifeChapter(path){
 const c=state.life,[kind,person]=path.split(':'),name=person&&correspondents[person]?.[0];
 const outcomes={
  office:['接印之后','新印放在你手边，旧差簿也没有撤去。你先把已经答应的事逐项划出来，再请管事重排人手。接掌官署并不会替你决定往后同谁来往，院外有人等你，手边也仍有要办完的事。'],
  school:['仓里开了学','第一张课桌搬进旧仓，孩子们围着桌脚挑位置。你将名单留在窗下，先前替你奔走的人也各自留了能够来的日子。学堂开门只是开始，接下来还得有人备纸、教书、过日子。'],
  clinic:['药车出了巷口','药车轮上新缠的布条还没磨平。你把常用的方子另抄一份，留给能代诊的人，再同街坊约下次出诊的时辰。有人说你这回终于有了自己的营生，你回头看看，家人与旧交都还在。'],
  free:['北渠的新门钥','二十钱交给屋主，换回一张赁屋契。北渠有了能安顿家人的住处，京里的书信也仍能送来。你在契尾写好收信的地方，打算先把手边的事办完，再带人回去认门。'],
  writ:['御史收下了联名状','四十七家的名字抄成两份，一份收进御史的卷匣，一份仍留在你这里。证人获得了新的传唤文书，旧案从此有了公开追查的去处。回到住处，饭还在炉边温着，家里的人等你说这一日发生了什么。'],
  hired:['日子另有去处','你同北渠的熟人说好，往后能接一份短工。没有人替你收走京中的信件，也没有人让你把这些年认识的人留在门外。你将工帖折进包里，先走回眼下的住处，把新安排说给愿意听的人。']
 };
 let [title,body]=outcomes[kind]||['这一段已有着落','你把这段经历收进手记。接下来见谁、做什么，仍能重新安排。'];
 if(kind==='free'){
  if(c.money<20)return;
  c.money-=20;c.flags.northHome=1;
 }
 if(kind==='love'&&name){
  title=courtships[person].end[0];body=courtships[person].plan+'\n你们把住处和要带走的东西逐件说妥，也给尚未办完的事留了余地。这个决定没有替你们跳过往后的日子。明日再见，还能亲口商量新的安排。';
  c.householdPartner=person;
 }
 if(kind==='together'){
  const names=Object.keys(c.loves||{}).filter(id=>isLover(id)&&loveOpen(id)).map(id=>correspondents[id][0]);
  title='各家灯火';body=names.join('、')+'同你把能相聚的日子写在一页历本上。没人将余下的日子划去。各自仍有差事、亲友和想做的事，临时改约要捎信，想来同坐也能敲门。桌上的饭温着，谁先到，便添一副碗筷。';
 }
 if(kind==='own'&&enterprises[person]){
  title=ventures[person]?.end?.[0]||'自己的营生';
  body=(person==='record'?'姐姐的死因已经另立一卷，领尸栏也终于写上你的本名。粮船旧案仍可接着查，陪你查过的人也不会因案卷合上便离开。':enterprises[person].helper+'来同你核对了接下来的安排。眼前这桩事办成了，还得有人将它一日一日料理下去。')+'\n你把新收到的纸放进手记，回去继续原来的生活。';
 }
 if(kind==='friend'&&name){title='同路的人';body=name+'答应同你往来照应。你们先对过下回见面的时辰，再将住处和行李说清。这段约定记下了，亲友、营生与家中的日子也仍在继续。'}
 if(c.court?.rank)body+='\n'+(c.court.rank===4?'你已退居幕后，案头仍搁着等你批的荐帖。':'门外有人候着呈帖，称你一声“'+courtTitle()+'”。');
 const outcome={id:'chapter-'+((c.chapterSerial||0)+1),path,title,body,season:c.s};
 c.chapterSerial=(c.chapterSerial||0)+1;(c.chapterOutcomes??=[]).push(outcome);
 c.path=path;c.lastChapter=outcome.id;c.open=null;
 const helpers=Object.keys(c.plans||{}).filter(id=>c.plans[id].delegated).map(id=>enterprises[id]?.helper).filter(Boolean);
 let memory='这一段已有着落。恋人、家人、差事和未办完的事，都留在当前存档里。'+(helpers.length?helpers.join('、')+'照旧料理你们办成的营生，有新事也会来商量。':'');
 if(kind==='love'&&name){
  memory+=arcEnding(person);
  if(loveEntry(person).answered)memory+=personalScenes[person][7];
  if(loveEntry(person).kept!=null)memory+='你们仍留着'+loveKeepsakes[person].options[loveEntry(person).kept][2]+'。';
 }
 state.ending={title,body,type:'人生手记 · '+dateName(c.s),hook:memory,next:'继续这段生活，看看下回会在路上遇见谁。',wish:'',continuable:true};
 state.scene='ending';state.eventModal.phase='closed';
}
function continueLifeStory(){
 const c=state.life;
 if(!c?.easy||!state.ending)return false;
 const e=state.ending;
 if(!e.continuable){
  (c.chapterOutcomes??=[]).push({id:'chapter-'+((c.chapterSerial||0)+1),path:c.path||'night',title:e.title,body:e.body,season:c.s});
  c.chapterSerial=(c.chapterSerial||0)+1;
 }
 c.night=false;
 if(c.s>=12)c.extended=true;
 if(c.path==='night')c.flags.nightClosed=1;
 state.ending=null;state.scene='arrival';state.eventModal.phase='life';
 c.open=null;c.result=null;
 c.last='你把新记的一页收好，仍住在熟悉的地方。今日要见的人、家中的孩子和手头的安排，都还等着你。';
 return true;
}
