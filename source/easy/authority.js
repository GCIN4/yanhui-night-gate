// Rank is chosen from witnessed work, business, evidence, or an actual sponsor.
// Permission never manufactures testimony or changes another character's post.
const authorityRoutes={
 office:{label:'官署领册',title:'本署领册人',rights:['delegate','review','courtesy','household'],
  body:'管事把领用名册和一份空白保结放到桌上。你如今做过的差事，能在旧簿里逐项找到，旁人也知道哪几件确由你经手。领册以后，你可以请跑腿代送日常交接，调阅已有来由的公簿，也能用自己的名字给人发帖。\n这并不是一句好听的升称。今后发出去的交接单由你留底，家眷也能按本署的名册登记。你原来的差事仍照实际资历记，不会因为拿了名册，便忽然成了另一署的官。管事问你肯不肯领，你可以点头，也可以继续只做手里的活。',
  text:'你将自己当过的差逐项核过，在领册一栏写下名字。管事交给你空白交接单，旧单仍由原经手人收好，没有把别人的功过一并挪来。往后日常跑腿可以由你出钱请人，查有来由的旧簿也不必再假借谁的姓名。你把名册带回住处，先留一页给自己的家人，尚未填谁的名字，等你亲口决定。'},
 commerce:{label:'营生立户',title:'宫市商籍户主',rights:['delegate','courtesy','household'],
  body:'宫市的立户书上，要写经营什么、货款往哪里收，也要写哪一笔是自己的本钱。你可以用已经开成的营生登记，或者拿一笔真实积蓄另立商籍，不必先转成官署差役。\n行里能给的方便也写得明白。家眷可以随户登记，用物与照料的零星支出按季核一次；花钱雇跑腿时能凭商籍找有名有姓的人，收到的请帖也有地方留底。柜上没有许你一句从此再不赔钱，更没有替你答应与谁合伙。若要领这份身份，就得自己选清楚愿意交进去的费用，原来的生意和感情仍由你安排。',
  text:'柜上核过你的本钱和收款来处，将商籍写在你自己的名下。你没有借郡王的姓，也没有将营生改成官署差事。领到的两联户帖，一联交行里存底，一联由你带走。往后能雇的跑腿和随户照料的用物都照这份名册核，钱仍须逐笔付，不会因为多了一方章便从空处生出来。'},
 evidence:{label:'向御史署具名陈状',title:'御史署具名陈状人',rights:['review','courtesy','household'],
  body:'御史署收状的书吏没有先问你想告倒谁，而是请你将亲耳听过的、亲手留过的，分开摆在两边。你已经知道的印样、木印查验或轿钱凭条，各有来处，不能只拿一个查案的数目替代。\n具名以后，你能为这些已知线索申请相关公簿的收发目录，递交的副本有回执，问话也能留下答复。书吏并未答应替你将猜测写成真相，更没有许诺哪位证人一定肯来。你可保留自己的生活与营生，只在愿意时以具名陈状人的身份追问。眼前这张保结，是否落名，仍须由你自己决定。',
  text:'你把亲见和转述分别列清，在保结上落了名。书吏将你交来的线索名称抄在回执背面，没有替你补一段未听过的证词。受理的是你有来由的追问，也给了你查相关收发目录的资格，尚不是旧案已经翻回的判语。你收好回执，可以继续查，也可以先回去过自己的日子，未用过的查阅权仍留在这里。'},
 recommend:{label:'凭真实交情请荐帖',title:'具荐帖的外院办事人',rights:['delegate','courtesy','household'],
  body:'荐帖能替你越过一道递送的门槛，却不能替你编出办过的事。肯落款的人须真正认识你，见过你守约或做事，也愿意为这一回引见留名。你们可以是恋人，可以只是合作过的朋友，关系的称谓不会自动变成官职。\n帖上会注明谁荐、为哪一类事而荐。你能据此雇有名册的跑腿、具名邀人来谈事、替随居的家眷登记，进一步入内廷仍须另领限定事由的门帖。送帖的人不是你的所有者，你也能另走官署、营生或陈状的路。要先请谁落名，可以当面挑。',
  text:'对方看过你实际办过的那件事，才在荐帖末尾落款。帖上写的是你能办什么，也写清这一回引见的范围，没有替你求一段未领过的官职。你拿到帖，原来的差事和住所都没有被暗中换掉。往后有名册可雇跑腿，有自己的收帖处，也能另选别的身份继续往上走，这一份交情留在荐名里，不替你决定恋人。'}
};
const authorityRightNames={delegate:'雇跑腿代办日常交接',review:'调阅已有线索的卷宗目录',courtesy:'用自己名义发正式请帖',household:'携家眷登记并减免照料用物', 'inner-pass':'领内廷限定事由门帖'};
function authorityRead(c=state.life){return c?.authority||{route:null,rank:0,title:c?.job?'外院当差':'客居',rights:[],milestones:[],used:{},routes:{},invitations:{},reviewed:[]}}
function migrateAuthority(c=state.life){
 if(!c)return;
 const a=c.authority??={route:null,rank:0,title:c.job?'外院当差':'客居',rights:[],milestones:[],used:{},routes:{},invitations:{},reviewed:[]};
 a.rights=Array.isArray(a.rights)?[...new Set(a.rights)]:[];a.milestones??=[];a.used??={};a.routes??={};a.invitations??={};a.reviewed??=[];
 if(a.route&&!a.routes[a.route])a.routes[a.route]={rank:a.rank||1,title:a.title};
 c.authorityVersion=1;return a;
}
function authorityHas(right){return authorityRead().rights.includes(right)}
function authorityService(){const c=state.life,j=c.jobs?.[c.job];return j?{level:j.level||0,skill:j.skill||0,work:(j.done||0)+(j.shifts||0)}:{level:0,skill:0,work:0}}
function authorityBusiness(){return Object.entries(state.life.plans||{}).filter(([id,r])=>['school','clinic','ferry'].includes(id)&&r.stage==='open')}
function authorityBusinessSponsor(){
 const offer=state.life.storyOffers?.he,b=bondOf('he');
 return offer?.support==='business'&&(!offer.from||offer.from==='he')&&npcAlive('he')&&!b.betrayed&&b.step!==4?'he':null;
}
function authorityHousingOffer(){
 const offer=state.life.storyOffers?.pei,b=bondOf('pei');
 return !!(offer?.support==='housing'&&(!offer.from||offer.from==='pei')&&npcAlive('pei')&&!b.betrayed&&b.step!==4);
}
function authorityResidenceContext(){
 const c=state.life;if(!c)return '';
 if(c.residence==='prince-outer')return '你如今住在裴令仪安排的王府外院客舍。这里同内廷宫门分开，住处由你亲自选定，差事和孩子的照料安排仍按原来的决定。想搬回原住处，可在履历的住处安排里另选。';
 if(c.residence==='court')return '你如今住在宫城外院的值房。当前差事照原有职级记，住处本身不另授官职。';
 if(c.residence==='wharf')return '你如今住在南埠客舍，往外院与宫市都可照常走动。住所与恋人、家中孩子的照料安排分别记着。';
 return c.residence?'你如今仍按原来登记的住处生活，尚未搬入王府外院。':'你尚未另选王府住处，仍按已登记的客居或值房安排生活。';
}
function authoritySources(){
 const c=state.life,f=c.flags||{},out=[];
 if(f.knownPrint)out.push({id:'print',label:'亲耳听过的木印领钱说明'});
 if(f.checkedStamp)out.push({id:'stamp',label:'已经亲自核对的木印查验'});
 if(c.caseTrail?.grain?.declarations)out.push({id:'families',label:'南埠两家各自签过的领米证词'});
 if(f.fareSlip)out.push({id:'fare',label:'已经取得的轿钱收据'});
 if(f.sealProof)out.push({id:'seal',label:'已经留下的改印凭据'});
 if(c.reckon?.rong==='signed')out.push({id:'rong',label:'容砚秋已经亲笔确认的说明'});
 if(c.plans?.record?.stage==='open')out.push({id:'record',label:'已经共同查明并留底的问讯经过'});
 return out;
}
function authorityPatrons(){
 const offers=state.life.storyOffers||{};
 return ['rong','pei','shen','shao','qiu','lu','yan'].filter(id=>{
  if(!npcAlive(id)||bondOf(id).betrayed||bondOf(id).step===4)return false;
  const offer=offers[id],introduced=offer&&(offer.from===id||!offer.from)&&(offer.support==='letter'||id==='pei'&&offer.support==='housing');
  return !!introduced||['rong','pei','shen','shao'].includes(id)&&(bondOf(id).like>=4||typeof intimacy==='function'&&intimacy(id)>=4)&&(bondOf(id).step===3||arcIndex(id)>0||state.life.romanceMotives?.[id]?.fulfilled);
 });
}
function authorityClaimGate(route,money=state.life.money){
 const c=state.life,j=authorityService();
 if(route==='office')return !c.job?'先正式选一份差事；客居不会暗中授官。':j.level<2||j.work<4?'当前差事升至第三级，且至少真正当差 4 次。':'';
 if(route==='commerce'){
  if(authorityBusiness().length)return money>=4?'':'有已开成的营生，立户需 4 钱。';
  if(authorityBusinessSponsor())return money>=8?'':'行舟已给商籍担保，仍须有 8 钱本钱，登记收 4 钱。';
  return money>=16?'':'先开成夜学、药车或渡船之一；也可凭行舟真实商籍担保备 8 钱、收 4 钱，或自备 16 钱、收 8 钱立户。';
 }
 if(route==='evidence'){
  if(c.trace<6)return '先将已知线索查到进度 6，再具名递状。';
  return authoritySources().length?'':'须有实际听过、核过或留过的一份线索，只有查案数值还不够。';
 }
 if(route==='recommend')return authorityPatrons().length?'':'先取得具名荐帖、引帖或王府住处安排；也可同有荐名资格的人相熟并守约办事。契约换来的引荐同样有效。';
 return '还没有这种身份路线。';
}
function authorityPromotionGate(){
 const c=state.life,a=authorityRead(),j=authorityService();
 if(!a.route)return '先亲自选定一种有实际凭据的身份。';
 if(a.rank>=2)return '这一路目前已经取得最高一层办事权。';
 if(a.route==='office')return j.level>=3&&j.skill>=8&&j.work>=6&&c.standing>=5?'':'当前差事须到最高职级，手艺 8、实际当差 6 次、上司认可 5。';
 if(a.route==='commerce')return authorityBusiness().some(([,r])=>(r.runs||0)>=2)||c.money>=24?'':'经营项目实际开张两回，或备齐 24 钱周转本钱，才可再领内库供货资格。';
 if(a.route==='evidence')return c.trace>=10&&authoritySources().length>=2?'':'查案进度到 10，并有两份实际经历的不同来源，才可申请核卷协办。';
 return authorityPatrons().some(id=>arcIndex(id)>=2||state.life.romanceMotives?.[id]?.fulfilled)?'':'荐名人须仍愿往来，并同你办到第二段往事或完成具体托付。';
}
function authorityReady(key='status'){
 const c=state.life;if(!c?.easy||(!c.registered&&!c.job))return false;
 if(['status','office','commerce','evidence','recommend','promote'].includes(key))return true;
 if(key==='lodging')return authorityHousingOffer()||state.life.residence==='prince-outer'||!!authorityRead().lodging?.active;
 if(key==='delegate')return authorityHas('delegate');
 if(key==='review')return authorityHas('review');
 if(key==='household')return authorityHas('household');
 if(key==='invite')return authorityHas('courtesy');
 if(key==='innerpass')return authorityHas('inner-pass');
 if(key==='inner')return authorityHas('inner-pass')&&!!authorityRead().innerPass;
 return false;
}
function authorityInviteReply(id){
 const c=state.life,a=authorityRead(),b=bondOf(id),name=correspondents[id][0];
 if(!npcAlive(id))return {accepted:false,text:name+'已不在人世，这张帖不能再寄给故人。'};
 if(b.betrayed||b.step===4||b.like<0)return {accepted:false,text:name+'将帖子退回，说明先前那件事仍没有说清。如今的身份让话能送到，也不能替对方答应。'};
 const replies={rong:'“帖子上的名我认得。”砚秋将收帖的日子记下，“门里的事照章办，散值以后的话，你自个儿同我说。”',luo:'绾青先问这回谈公账还是私事，听清才应约。她带自己的尺，不因你换了身份就把价钱也换一回。',ji:'沉香应下见面，另写了收诊后的时辰。她说有急症仍须先救人，请帖不会让那个先后倒过来。',qiu:'照野答会来，先报了换班的日子。“船上人数点齐了，我再走。你如今有帖，也得让我把这头交清。”',yan:'无咎验过帖上的事由才应下。他说会在散值后赴约，门禁的钥匙另按原来的规矩交还。',mei:'小满将帖子收得平整，问能不能带着没绣完的样子来。她很想见你，也不愿误了自己答应的交活日子。',bo:'应时应了帖，把日期记进私用的小历书，没夹进公簿。他问这回要准备哪一页，免得又把家常话说成办差。',du:'晚汀回话说可来，若遇涨水会先捎信。船东要做的事还在，不能因为你的身份变了便凭空多出一条船。',pei:'令仪看过帖子，没让侍从替答。“你如今也能具名邀人，倒省得他们总以为只有我在请。”他亲自定了赴约的时辰。',xu:'望舒应约，也请你带上自己想问的话。“有了席位，便更该把话说清。不必先替我挑中听的。”',shao:'明珠应下，先把谈事的时辰和要看的旧账问清。她不因称呼变高便免核本钱，也不因有帖就将你当成一桩生意。',wen:'闻照叫送帖的人把来意重说一遍，听清才回了个准日子。“有一句没听明白，我仍得问你，别嫌我失礼。”',shen:'既白收帖时仍问哪些是你亲眼见的，哪些要另请证人。问完才添一句，若只是见面，不必带卷来。',lu:'含章答得爽快，随后回来补了一句，这次不能替你先应下营里的任何人。他肯赴你的约，也记着自己该守的那份差事。',he:'行舟答应赴约，问你要不要留一份家常饭。帖子他会收好，饭钱和旧欠却照原来讲定的办法算，不借称呼添一笔人情。'};
 return {accepted:true,text:replies[id]||name+'亲口应下了帖子，并写明愿意见面的时辰。',title:a.title};
}
function authorityDecision(key='status'){
 const c=state.life,a=authorityRead(),choose=(act,title,hint,text,fx={},extra={})=>move(title,hint,text,fx,{authorityAct:act,...extra});
 const locked=(option,why)=>({...option,locked:why});
 const back=choose('leave','先不办理，保留现在的日子','不花行动，也不花钱。','你收好眼前的名册，先回去办自己的事。登记过的身份和已经取得的办事权仍照原样保留。',{}, {free:true});
 if(['status','office','commerce','evidence','recommend'].includes(key)){
  const keys=key==='status'?Object.keys(authorityRoutes):[key],options=[];
  for(const route of keys){
   const r=authorityRoutes[route],old=a.routes?.[route];
   if(old){options.push(choose('select:'+route,'改以'+old.title+'的身份往来','不花行动，不取消其他已经取得的办事权。','你向留册的人说明往后以这份身份署名。过去领过的资格各有凭据，不因改用另一种称呼便一并作废，原来的差事、经营项目与私人关系也没有被替你换掉。',{}, {free:true}));continue}
   if(route==='recommend'){
    const patrons=authorityPatrons();
    if(!patrons.length)options.push(locked(choose('claim:recommend','请一位相熟的人为我荐名','不花钱，用 1 次行动。',r.text),authorityClaimGate(route)));
    for(const id of patrons){
     const exchanged=c.storyOffers?.[id]?.source==='child-transfer';
     const text=exchanged?correspondents[id][0]+'将收养契里写明的引荐单独交给你，落下具名的印记。孩子的抚养安排仍照原契，你也确实拿到了约定的办事引见。帖上只列本人能引见的外院范围，没有替你另授官职。你收好自己的这一联，以后可雇名册上的跑腿、具名邀人，也可登记随居的家眷。':r.text;
     options.push(choose('claim:recommend',exchanged?'凭'+correspondents[id][0]+'的契约引荐办理身份':'请'+correspondents[id][0]+'为我写荐帖','不花钱，用 1 次行动。荐帖保留署名，不授未领的官职。',text,{}, {authorityPatron:id}));
    }
   }else{
    const sponsor=route==='commerce'?authorityBusinessSponsor():null,cost=route==='commerce'?(authorityBusiness().length||sponsor?4:8):0;
    const sponsorship=sponsor?'行舟此前愿为你介绍营生，这回可请他落成商籍担保。须有 8 钱本钱，登记收 4 钱，担保人和实际来处会存入户帖。':'';
    const result=sponsorship?'行舟随你到行里，将先前答应的营生引见写成商籍保结。柜上核过你手里确实有八钱本钱，才按有担保的办法收四钱立户。商籍仍在你自己的名下，担保人和这份支持的来处另留一栏，不将你变成铺里雇员，也不把本钱算成恋爱的答复。'+r.text:r.text;
    options.push(locked(choose('claim:'+route,'登记为'+r.title,(cost?'花 '+cost+' 钱，':'不花钱，')+'用 1 次行动。'+sponsorship+'所得办事权会列入名册。',result,cost?{money:-cost}:{}),authorityClaimGate(route)));
   }
  }
  options.push(back);
  const heading=a.rank?'你目前以'+a.title+'的身份往来。已登记的其他路线仍可另选。':'你仍按客居或当前真实差事生活，尚未另领办事权。';
  return episode(key==='status'?'想以怎样的身份往上走':authorityRoutes[key].label,heading+'\n'+(key==='status'?'外院的门房认差帖，宫市的行里认商籍，御史署认具名的来由，荐帖又须落到真正愿意署名的人身上。你能走一条，也能先办成一条，再另选下一条。\n领到的权利各有用途，跑腿、卷宗、家眷和正式邀帖都得亲自决定才办理。单有钱或头衔，不会令任何人自动爱你，也不会替你安排孩子的去处。没有登记的生活仍能照常继续。':authorityRoutes[key].body)+(key==='commerce'&&authorityBusinessSponsor()?'\n行舟已经愿意为你引见营生，可请他在本次登记时具名担保；备八钱本钱，交四钱立户。':''),options);
 }
 if(key==='lodging'){
  const living=c.residence==='prince-outer'||!!a.lodging?.active;
  return episode('王府外院的住处由你选','裴令仪安排的是王府外院一间独立客舍，出入走外院的门，同内廷通行资格分开。你可以住进去，也可以先保留原来的住处。住处不会替你换差事，不因搬家便将你写成王府官员，也不会暗中改变孩子的照料户头。\n真要搬时，先把随身的东西和收信的地址说清。原住处会留在这份记录里，往后想回去，仍由你亲自选。你不必为接受一间屋子，先答应另一份尚未说定的关系。\n'+authorityResidenceContext(),[
   locked(choose('lodging:move','免费搬入王府外院客舍','不花钱、不花行动。只更改你自己的住处与收信地址。','你亲自清点带来的包袱，将仍留在原住处的东西另列一张纸。王府外院的经手人交来客舍钥匙，只记你从今日起在这里收信，没有另给一份差帖，也没有替孩子改照料人。你把原住处的地址留在记录中，知道以后仍能自己决定搬回，才将包袱放到窗下。',{}, {free:true}),living?'已经住在王府外院。':!authorityHousingOffer()?'须有裴令仪真实给出的住处安排，且对方仍愿意接纳。':''),
   locked(choose('lodging:return','免费搬回此前登记的住处','不花钱、不花行动。差事与孩子的安排保持原样。','你同客舍经手人交清钥匙和寄存物，再将收信处改回此前的地址。借住过的日子留在搬迁记录里，不当作从未发生，也不因你想搬走便替你取消恋人或朋友关系。原来的差事仍照旧做，家中孩子由谁照料也仍按你先前决定，眼前改的是你自己这份起居。',{}, {free:true}),!living?'你眼下没有搬进王府外院。':''),back
  ],npcAlive('pei')?'pei':null,'council');
 }
 if(key==='promote'){
  const titles={office:'本署独立领案人',commerce:'宫市具供货资格行户',evidence:'御史署核卷协办',recommend:'具名外事受托人'},cost=a.route==='commerce'?10:0;
  const why=authorityPromotionGate()||(c.money<cost?'这次登记需 '+cost+' 钱。':'');
  return episode('再上一层办事权','递上去的旧名册还在，新的资格却不能只凭上回那方章往下添。官署看真正做过的差，行里看已经开过的营生，核卷协办须有不同来源的线索，荐名人也得仍肯为你留名。\n这次领到的是限定事由的内廷通行资格，仍须写明去做什么，再去领帖。你不会因此取得断案或处置别人的权力。若眼下还不齐，也可先回去把想办的那一件做完，往后的日子不必都围着这一张名册转。',[
   locked(choose('promote','申请成为'+(titles[a.route]||'有名册的办事人'),(cost?'花 '+cost+' 钱，':'不花钱，')+'用 1 次行动，取得限定内廷门帖资格。','经手人核完你实际做过的那几件事，才将新资格添在名册后。原先的来由没有被抹去，往后能到哪里、为哪件事而来，也都得写清。你领到一份有姓名的回执，能另请限定事由的内廷门帖，尚不能随意调人或替谁定罪。回到外院，你仍能自己挑下一件想做的事。',cost?{money:-cost}:{}),why),back]);
 }
 if(key==='delegate')return episode('雇一个有名册的跑腿','名册里列着几位替外院送单、交接的小工。差事、工钱和收回条的时辰都得说定，跑腿只办你委托的那一件，不能替你赴恋人的约，也不能代你说一份亲眼见过的证词。\n这一季花二钱，可请一人接下下一次普通当差的交接。你仍决定交什么，由对方实际跑送，能省出一次自己的行动。本季已经用过便不能再雇同样的代办，留到下季的旧口信也会失效，不会越攒越多。',[
  locked(choose('delegate','花 2 钱，请人代办下一次普通当差','不花行动。本季下一次普通当差免一次行动，剧情抉择和约会不代办。','你把要交接的地方和收条人写清，将二钱交给名册中的跑腿。对方复述一遍，留下一枚同号的小木签，等你下一次普通当差便照单去做。你仍须亲自决定有争议的事，也不会凭这二钱让别人替你作证。本季这一回用完，木签收回，不会拿同一份工钱再替你省出第二回时间。',{money:-2},{free:true}),!authorityHas('delegate')?'尚未领到雇跑腿的资格。':a.used.delegate===c.s?'本季已经雇过一次。':c.money<2?'需有 2 钱。':''),back]);
 if(key==='review'||key==='inner'){
  const inside=key==='inner',sources=authoritySources(),options=sources.map(s=>locked(choose((inside?'submit:':'review:')+s.id,(inside?'递送':'调阅与')+s.label+(inside?'有关的说明':'有关的收发目录'),'用 1 次行动，不花钱。查案进度加 1，不生成新的证词。','书吏照你说明的来由取出收发目录，让你核对已经知道的线索交在何处、该向谁补问。纸上没有替未到场的人添供，也没有将猜测改成定论。你记下接下来能问的地方，收好这一回的查阅或递送回执。下一回若还是同一份线索，便不会再当成新的查案进度。',{trace:1}),inside&&!a.innerPass?'须先实际领取限定门帖。':!inside&&!authorityHas('review')?'尚未领到卷宗调阅资格。':a.used.review===c.s?'本季已经用过一次查阅或递送。':a.reviewed.includes(s.id)?'这份来源已经查过，不能反复加进度。':''));
  options.push(back);
  return episode(inside?'持门帖递送已知线索':'调阅有来由的卷宗目录','办事处先问来由，再问要查哪一份。只有你确实听过、核过或取得的线索，才能列在申请上，日子过了多久不会自动替你补出另一份口供。\n'+(inside?'门帖注明你来递送哪一份说明，守门人核过姓名后，只让你到写定的问话处。':'你可以查相关目录的收发去处，拿到继续追问的入口。')+'这一步能推进一次查案，不能直接证明谁有罪。每季只核一回，同一份来源也不重复计数。'+(!sources.length?'你眼下尚无已见证的来源，先回去听当事人说过或实际留下一份凭据。':''),options);
 }
 if(key==='household')return episode('把家眷写进自己的户帖','户房将随居的一页单独抽出来，让你自己写谁与谁同住。孩子、生父、照料人各有原来的记录，登记用的是你现有的户帖，不会替你改掉孩子的来处，更不会因谁出钱便将孩子送给谁。\n登记费二钱。此后每季第一次真正付出的育儿照料用物钱，能减免一钱，花得不足一钱也不多退。没有开销时不会凭空发钱。你可以照旧自己养，也能与愿意的人共同照料，登记只让这笔支出有名有据。',[
  locked(choose('household','花 2 钱，登记随居家眷','用 1 次行动。每季首次实际育儿用物开销减免 1 钱。','你核对住处与随居姓名，将户帖亲自交回去。户房没有替你改孩子的生父，也没有越过你指定照料人，只留了便于核销用物的那一联。往后每季有真正的照料支出时，第一笔可照帖减免一钱；若没有花费，便不会平白多领。你带回空着的添丁栏，以后家里再多一个人，也还能照实际情况续记。',{money:-2}),!authorityHas('household')?'尚未领到携家眷登记资格。':a.household?'家眷户帖已经登记。':c.money<2?'登记需 2 钱。':''),back]);
 if(key==='invite'){
  const ids=Object.keys(correspondents).filter(id=>npcAlive(id)&&(bondOf(id).step||loveEntry(id).stage));
  return episode('用自己的名字发请帖','一张正式请帖能让你的来意送到本人手里，不能替本人作答。帖子要写谈什么、何时见面，也得留下你能收回复的地方。有人会应约，有人因旧事未解而退回，过去的分歧不会因称呼变高便消失。\n每季发一张，花一钱纸笔和送帖工钱。回话会保存，不直接增加亲密度，也不将公事邀约偷偷算成恋爱。想见谁，就挑谁；若只想私下散步，仍能照原来的办法相约。',[
   ...ids.map(id=>{const reply=authorityInviteReply(id);return locked(choose('invite:'+id,'给'+correspondents[id][0]+'发一张具名请帖','用 1 次行动，花 1 钱。保留对方的真实答复。',reply.text+'\n你将回帖同原帖收在一处，约定的事由照原话留下，没有替对方添一句未说过的心意。往后再见，仍可依照这次的答复继续谈，亲密或疏远也由新的相处决定。',{money:-1}),a.used.invite===c.s?'本季已经发过一张正式请帖。':c.money<1?'送帖需 1 钱。':'')}),back]);
 }
 if(key==='innerpass')return episode('领一张写明事由的内廷门帖','守门处让你先将资格回执拿来，再写这次入内要办的事。门帖不是能在宫里随意走动的腰牌，只准到受理公文的问话处，递送或查询已经有来由的那一份线索。\n你可以不领，照旧在外院生活。领了也不会代替未完成的主案，更不使你知道某场尚未听过的问话。门上只记你的姓名和本次事由；往后若另有邀请或公差，再照各自的来由办理，不会将王府的门同内廷宫门混成一处。',[
  locked(choose('innerpass','领取限定问话处的内廷门帖','用 1 次行动，不花钱。接着可去递送已知线索。','门房核过你的资格，将问话处和递交说明的事由写在帖上，另留一份存根。你亲自读过能到哪里，才将门帖收好。没有人替你把尚未听过的证词添进手记，也没有将这张帖说成随意出入内廷的准许。下一步能做的，是带已经知道的那份来由到写定的地方，问一句真正属于你的问题。'),!authorityHas('inner-pass')?'先申请更高一层的办事权。':a.innerPass?'这份限定门帖已经领过。':''),back]);
 return episode('名册尚无此项','你将未列明的来意问清，眼前没有这项可以办理的事。',[back]);
}
function authorityFreeAction(a){
 const c=state.life,r=authorityRead();return !!(r.errand&&r.errand.season===c.s&&!r.errand.used&&!a.free&&(a.shift||a.authorityDelegable));
}
function recordAuthority(a,notes=[]){
 const c=state.life;if(!c?.easy)return;
 if(authorityFreeAction(a)){
  const r=migrateAuthority();r.errand.used=true;notes.push('雇来的跑腿按你留的交接单办妥，本次普通差事不耗行动。');
 }
 if(/^(guardian|career|adopt):/.test(a.familyAct||'')&&a.fx?.money<0&&authorityRead().household&&authorityRead().used.familyRelief!==c.s){
  const r=migrateAuthority(),refund=Math.min(1,-a.fx.money);recordChange({money:refund});r.used.familyRelief=c.s;
  notes.push('凭家眷户帖，本季这笔育儿用物减免 '+refund+' 钱。');
 }
 const act=a.authorityAct;if(!act||act==='leave')return;
 const [kind,id]=act.split(':'),r=migrateAuthority();
 if(kind==='claim'){
  if(r.routes[id])return;
  const beforeMoney=c.money+Math.max(0,-(a.fx?.money||0));
  if(authorityClaimGate(id,beforeMoney)||id==='recommend'&&!authorityPatrons().includes(a.authorityPatron))return;
  const spec=authorityRoutes[id];if(!spec)return;
  r.route=id;r.rank=1;r.title=spec.title;r.patron=id==='recommend'?a.authorityPatron:null;
  r.sponsor=id==='commerce'?authorityBusinessSponsor():null;
  r.routes[id]={rank:1,title:r.title,season:c.s,patron:r.patron,sponsor:r.sponsor,...(r.sponsor?{sponsorshipSource:{...c.storyOffers[r.sponsor]}}:{})};
  r.rights=[...new Set([...r.rights,...spec.rights])];r.milestones.push({route:id,rank:1,season:c.s});
  notes.push('现在可用的办事权包括'+spec.rights.map(x=>authorityRightNames[x]).join('、')+'。');
 }else if(kind==='select'&&r.routes[id]){
  r.route=id;r.rank=r.routes[id].rank;r.title=r.routes[id].title;r.patron=r.routes[id].patron||null;r.sponsor=r.routes[id].sponsor||null;
 }else if(kind==='lodging'){
  const active=c.residence==='prince-outer'||!!r.lodging?.active;
  if(id==='move'&&!active&&authorityHousingOffer()){
   const prior=c.residence||(c.job?'court':'wharf');r.priorResidence=prior;
   c.residence='prince-outer';r.lodging={active:true,from:'pei',priorResidence:prior,movedAt:c.s};
   r.used.lodging=c.s;(r.residenceMoves??=[]).push({kind:'move',from:prior,to:c.residence,season:c.s});
  }else if(id==='return'&&active){
   const prior=r.lodging?.priorResidence||r.priorResidence||(c.job?'court':'wharf');
   c.residence=prior;r.lodging={...r.lodging,active:false,returnedAt:c.s};r.used.lodging=c.s;
   (r.residenceMoves??=[]).push({kind:'return',from:'prince-outer',to:prior,season:c.s});
  }
 }else if(kind==='promote'){
  if(r.rank>=2)return;
  // The option was revalidated before generic costs were charged.
  const before=c.money+Math.max(0,-(a.fx?.money||0)),money=c.money;c.money=before;
  const why=authorityPromotionGate();c.money=money;if(why)return;
  r.rank=2;r.title=({office:'本署独立领案人',commerce:'宫市具供货资格行户',evidence:'御史署核卷协办',recommend:'具名外事受托人'})[r.route];
  r.routes[r.route]={...r.routes[r.route],rank:2,title:r.title};r.rights=[...new Set([...r.rights,'inner-pass'])];r.milestones.push({route:r.route,rank:2,season:c.s});
 }else if(kind==='delegate'&&authorityHas('delegate')&&r.used.delegate!==c.s){r.used.delegate=c.s;r.errand={season:c.s,used:false};
 }else if(kind==='household'&&authorityHas('household')&&!r.household){r.household={season:c.s};
 }else if((kind==='review'||kind==='submit')&&r.used.review!==c.s&&!r.reviewed.includes(id)&&authoritySources().some(s=>s.id===id)){
  if(kind==='review'&&!authorityHas('review')||kind==='submit'&&!r.innerPass)return;
  r.used.review=c.s;r.reviewed.push(id);(r.receipts??=[]).push({source:id,kind,season:c.s});
 }else if(kind==='invite'&&authorityHas('courtesy')&&r.used.invite!==c.s){
  r.invitations[id]={...authorityInviteReply(id),season:c.s};r.used.invite=c.s;
 }else if(kind==='innerpass'&&authorityHas('inner-pass')){r.innerPass={season:c.s,purpose:'问话处递送已有线索'};c.flags.authorityPass=1;}
}
function advanceAuthority(notes=[]){
 const c=state.life,a=c?.authority;if(!a)return;
 if(a.errand&&a.errand.season<c.s){delete a.errand;notes.push('上季未用的跑腿口信已结清，新季须另雇。')}
 if(a.rank===1&&!authorityPromotionGate()&&a.notifiedSeason!==c.s){a.notifiedSeason=c.s;notes.push('现有实绩已够再申请一层办事权。可到履历看条件，是否办理仍由你决定。')}
}
function authorityLinksHTML(){
 if(!authorityReady())return '';
 const a=authorityRead();let html='<h4>身份与办事权</h4>'+lbutton('authority:status',a.rank?a.title:'选择自己的进阶路','领册、营生、陈状或荐帖；亲自办理才改变身份');
 if(authorityReady('lodging'))html+=lbutton('authority:lodging','选择王府外院或原住处','免费搬入或搬回，只改你的住处');
 if(a.rank)html+=lbutton('authority:promote','申请下一层办事权',authorityPromotionGate()||'实绩已够，可查看再决定');
 for(const [key,title,right] of [['delegate','雇跑腿代办普通差事','delegate'],['review','调阅已知线索的卷宗目录','review'],['household','登记随居家眷与照料减免','household'],['invite','给认识的人发正式请帖','courtesy'],['innerpass','领取内廷限定门帖','inner-pass']])if(authorityHas(right))html+=lbutton('authority:'+key,title,'先看做法，选定才花钱或行动');
 if(a.innerPass)html+=lbutton('authority:inner','持门帖递送已知线索','只限已有来由，每季一回，不自动补出证词');
 return html;
}
function authorityContext(id){
 const a=authorityRead();if(!a.rank||!correspondents[id])return '';
 const replies={rong:'砚秋看过你如今署的名，说门帖仍得讲明来由，散值后见她不必照公文口气。',luo:'绾青仍将账摊到你眼前，笑说有名册的人更该亲自看数。',ji:'沉香问过你的新差事，照旧先把等看病的人请进屋，没有因为头衔改了先后。',qiu:'照野认得你如今的办事帖，仍要等船上的人数点齐才肯走。',yan:'无咎按帖上写的权限开门，不肯拿你的称呼替另一份没验过的公文作保。',mei:'小满问你有了新身份，还肯不肯在她试样时说一句真话。',bo:'应时将你新的收帖处记进簿里，私下叫你的名字仍同从前一样。',du:'晚汀说能给你留船，哪天来却仍得先问潮水，行首和官帖都不能叫河倒着流。',pei:'令仪看了你的新署名，问这一回想自己办哪件事，不再先替你叫人。',xu:'望舒仍会指出你话里的错字，也愿意听你当面指出他的。',shao:'明珠承认你如今能做更多事，接过账本时却照旧问本钱准备放多少。',wen:'闻照叫你坐在他听得清的一侧，有没有头衔，他没听懂的那句都会再问。',shen:'既白向你行过公事的礼，随即问这段话是亲见还是转述，没有替高位的人省去核验。',lu:'含章为你高兴，问私下还可不可以照从前那样喊你，没等你把这份身份也变成一道号令。',he:'行舟问新差事会不会误了吃饭，既肯替你留饭，也仍将合伙的数另写清楚。'};
 return replies[id]||'';
}
