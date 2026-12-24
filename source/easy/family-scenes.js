// Two ways in, two responses to each discovery, then a decision with a delayed consequence.
// At each fork the child remembers the actual route. Names resolve at the time of the scene.
const hearthTales={
 song:[
  '漏掉的半句歌','窗下有人唱起卖藕的调子。怀里的{n}刚吃饱，嘴角还挂着一点奶。歌声一停，眼眶就红了。\n你跟着哼了两句，到了“白藕沉下水”，偏想不起后半截。',
  ['抱过去，请卖藕的婆婆再唱一遍','婆婆见你来，先把秤砣收了。“唱给谁听？小的，还是大的？”她才唱了一句，你便听出来，是你娘从前唱的腔。',
   ['我也想听，劳您唱慢些','她把扁担横在膝上，一下一下打着拍子。你跟到第三遍才唱全。“白藕沉下水，红船接你归。”','listen'],
   ['问婆婆从哪儿学的','“南埠行船的都这么唱。”婆婆指了指河面。你这才想起，娘每回唱到末尾，总把“红船”改作你的乳名。','learn']],
  ['把孩子抱在胸口，自己编下去','“白藕沉下水，红鱼上灶台。”门口忽然传来一声笑。卖藕的婆婆折过来，探着头说：“你那条鱼，倒省得人捉。”',
   ['再添一句，让鱼自己下锅','你一本正经接了句“尾巴煎两面”。婆婆直拍膝盖，{n}也张开没几颗牙的嘴，冲你吐了个泡。','explore'],
   ['请她教我原来的唱法','婆婆低声唱：“白藕沉下水，红船接你归。”你还记得小时候唱到“归”，娘就会来捏一下你的脸。','listen']],
  '婆婆收起担子。你只腾得出一只手，案上有笔，窗边也有只空竹筐。想把哪一样留给孩子？',
  ['抄下童谣，末尾填上孩子的小名','墨快干时，{n}动了一下。你在纸角添了一尾鱼，张着嘴，像是抢着要接下一句。','卖藕的婆婆送来一页船歌，末句特意空着，让你再填个小名。','ink'],
  ['拿竹筐打拍子，教街坊认这支曲子','你敲两声，窗下有人跟两声。等到一条巷子都敲齐了，最先闹着要听歌的那个，倒已睡熟了。','南埠开船前多了几下竹筐声。卖藕的婆婆说，船工们都在学你那天的拍子。','tide']
 ],
 quilt:[
  '小被里缝着一张欠条','晒过的小被刚盖上身，{n}就皱起眉。你循着一只乱蹬的脚摸过去，被角沙沙作响，夹层里居然有纸。\n这块料是巷口绣铺裁剩的，铺子今早才卸下招牌。',
  ['拆两针，先把纸取出来','一张欠条。写着绣铺欠一个叫阿茴的女工三个月工钱，领钱处空着。脚边的棉絮里，还有点红。',
   ['找出那点红，摊开来看','一截红布压着掌柜的私印，边上绣了两个歪歪扭扭的小字，阿茴。','learn'],
   ['把纸对着窗照一照','纸背另有一行小字，墨早被水洇花。你认出末尾的地名，南埠洗衣棚。','explore']],
  ['先换条薄被，再叫来裁衣的姑娘','姑娘一见那块花布，脸色就变了。“那是我师姐拿来藏欠条的。她去讨钱，掌柜说没凭没据，硬赶了出来。”',
   ['请姑娘拆开，认清上面的名字','姑娘手稳，三两下抽出纸。念到“阿茴”时，针倒忘了往哪儿搁，直往自己袖子里别。','make'],
   ['问师姐现在哪里','“在南埠给人洗衣裳。”姑娘将夹层里的纸抖出来，照着纸上的名念了一遍，喊的正是她师姐。','listen']],
  '你托裁衣的姑娘找来阿茴。进门时，孩子刚刚睡熟。阿茴攥着欠条，蹲在门边问：“他要再撕一次呢？”',
  ['请两位邻居作见证，替她另抄一份','你把两份纸并在一起，邻居各画了押。阿茴把原件贴身收好，临走悄声问你，能不能教她写一个“领”字。','阿茴拿到了欠薪。她送来半张红纸，正中一个大大的“领”，墨都透了背。','ink'],
  ['把那块绣花布拆下来，交给她认活','你把棉絮一点点捋净。阿茴指着背面的结，一口气说出三名同她一起接活的绣娘，起身就去找她们。','三名绣娘一同去讨了工钱。阿茴拿第一笔钱买了棉线，送来一只崭新的软枕套。','craft']
 ],
 rain:[
  '檐下多了一双鞋','一场雨，把门前的泥地泡得软绵绵。{n}蹲在门槛里，捧着一双湿透的小布鞋，怎么也不松手。\n可孩子两只脚上，鞋都穿得好好的。',
  ['沿着小脚印找过去','脚印拐进灶房。一只黄狗趴在柴堆边，嘴里还叼着一只虎头鞋。它身后露出一截打着补丁的裤脚。',
   ['蹲下来，叫躲着的人出来','一个约莫七岁的小姑娘探出头。“别打它。是我叫它把鞋衔到干处的。”','listen'],
   ['把干布铺在地上，等黄狗过来','黄狗松了口，往你跟前一坐。柴堆后的姑娘连忙钻出来，去搂它湿漉漉的脖子。','explore']],
  ['把鞋倒过来，看看鞋底','鞋底缝着一个小小的“补”字。院外有人压低嗓子喊：“阿黄，回来！再丢一双咱俩都别吃饭了。”',
   ['举起鞋，朝门外招手','补鞋匠家的姑娘光脚跑进来，后头一条黄狗，两只耳朵耷拉着。','make'],
   ['问丢的是哪双鞋','“青面，白底，左脚开了线。”人还没到，黄狗先到了，嘴里另一只鞋滴滴答答淌着水。','learn']],
  '原来姑娘替家里送鞋，半道碰上大雨，忙着找地方躲，鞋全撒了。{n}拍拍怀里的小鞋，又指指门外。',
  ['撑一把大伞，一家家把鞋送到门口','你抱起{n}，小姑娘抱着鞋，黄狗一路在前头带路。到了最后一家，狗还知道先在门槛上蹭掉脚底的泥。','小姑娘给你画了一张街巷图，凡是能躲雨的檐下，都点了个小红点。','seal'],
  ['留下帮忙烘鞋，把开线的地方补好','你来纳鞋底，姑娘穿针。{n}捏着一截软布，一下一下地往自己鞋上按，连黄狗的爪子也没放过。','补鞋匠托人捎来一袋软皮边角，正好够做一双小鞋。','craft']
 ],
 nest:[
  '碗里少了一口饭','连着两顿饭，{n}都把一小口饭攥在手心。你伸手去接，小拳头倒背到身后去了。\n灶边忽然响了一声很细的“啾”。',
  ['跟着声音，去灶边看看','一只羽毛还没长齐的小雀蹲在破箩里，抬着头。房梁上，有只大雀急得来回跳。',
   ['把孩子抱远一点，让大雀下来','你们在门边坐定。大雀歪着脑袋看了半天，终于落到箩沿，嘴里还叼着一只小虫。','listen'],
   ['找找屋里哪里掉过草叶','草叶散了一地，梁上的窝斜了。你拿竹竿一碰，一把枯草簌簌地掉下来。','learn']],
  ['给孩子一只空碟，看要往哪儿放','{n}把饭搁下，往破箩一指。里面的小雀张着嘴，叫一声，孩子也跟着“啊”一声。',
   ['端走饭碟，指给孩子看大雀嘴里的虫','大雀就在檐上等。你让出半步，它飞下来喂了一口，立刻又往上飞。','learn'],
   ['看看小雀是从哪里掉下来的','灶台后面有一溜碎草。你仰头看，屋梁上挂着半只歪巢，正对着破箩。','explore']],
  '你把那口饭洗掉，擦净孩子的手。大雀还在叫，总得给这只小的找个够得着、又摔不下来的窝。',
  ['请木匠把破箩固定在梁下','木匠踩上高凳时，{n}也认认真真扶住了凳子腿。大雀搬进去头一件事，是把你塞进去的碎布全扯出来。','木匠送来一根削圆的小木钉。新窝里的小雀飞走时，他还特地数了，三只。','craft'],
  ['请来养鸟的阿婆，帮忙把原来的窝扶正','阿婆用干草把窝垫稳。你们站在窗下，好容易看见一颗小脑袋冒出来，身旁也跟着一仰头。','阿婆捎来一本画册，教人认枝头常见的鸟和它们爱啄的草籽。','herb']
 ],
 chalk:[
  '谁偷了先生的印','“娘，写错一个字，要赔多少钱？”\n{n}攥着一张盖了红印的免学钱条子。上面本该写“准免一月”，偏偏那个“免”多了一点，成了“兔”。明早先生要查是谁偷了印。',
  ['先问这张条子准备给谁','“给阿顺。他娘病了，交不起学钱。”{n}往门外看了一眼，“他说他不念了。可他的书还在我这里。”',
   ['把阿顺请来，听他自己说','阿顺听完直摇头。“我说不念，是想把学钱退了给娘抓药。你又没问我。”两人头一回吵得这样小声。','listen'],
   ['翻开阿顺留下的书','书页间夹着一张药方，末尾用炭笔添了几个数。加起来，正好抵一个月的学钱。','learn']],
  ['拿出旧字帖，比一比印上的缺口','先生那方印少一角，这枚红印却是圆的。你低头闻到一股生萝卜味。{n}把手指往袖里藏。',
   ['把萝卜章找出来，试着印一回','一按一个圆。{n}小声说，本想替交不起学钱的阿顺讨一个月宽限，偏连个“免”字都写错了。','make'],
   ['请孩子把袖里的东西拿出来','一块刻花的萝卜，一张药方。“阿顺说，他要退学拿钱给娘买药。我想叫他明天还来。”','listen']],
  '你看清了，红印是萝卜刻的，先生的印在讲桌底下也找到了。可阿顺明天还来不来？{n}把那张条子折成一个小方块，等你出主意。',
  ['明早陪孩子去认错，再替阿顺讨个宽限','先生盯着“兔”字看了半晌，转过脸打了个喷嚏。“免一个月可以。先把萝卜拿走。”门外，阿顺的书包早就背好了。','阿顺来还书，里头夹着先生亲笔写的缓缴条。旁边画了一只兔，少一只耳朵。','ink'],
  ['让孩子去认错，你带阿顺去药坊问药钱','药坊肯分三回收钱。你回来时，{n}正替先生翻讲桌底下那堆纸。阿顺放下药包，钻进去帮忙，两颗脑袋撞得咚一声。','阿顺的娘捎话说缓过来了。药坊把分期的收条送来，药名旁添了几幅草图。','herb']
 ],
 race:[
  '船名让人刮掉了','放纸船的小赛明天就开。{n}花了十日扎好的小船搁在桌上，船帮的名字给刮得只剩半个字。\n“娘，明儿你别去了。我不比了。”',
  ['拿出小刀，问要不要一起刮干净','{n}一把捂住船。“那半个是阿杏的名字。船是我们俩做的，她说船上只能写一个人。”',
   ['找来赛帖，看清上面的规矩','“每船限报一人下水。”你往下念，“造船者姓名，自填。”{n}抢过帖子，手指在末句上划了两回。','learn'],
   ['问阿杏最想做什么','“她会看水，想放船。我……我也想。”船头那根桅杆给拨来拨去，倒是扎得很牢。','listen']],
  ['问孩子能不能借我这条船试试水','船一进木盆就朝左打转。{n}忙去扶：“缺一只桨。阿杏拿走了，说谁掌桨，船就写谁的名。”',
   ['请阿杏带着桨来试','阿杏来了，手里捏着两只新削的桨，一大一小。“我试了一晌，自己那只也不对。”','explore'],
   ['照原样补一只，请阿杏来看','你们拿竹片削了半日。阿杏一进来就蹲下看水纹，伸手将新桨拨斜了些，船终于走直了。','make']],
  '阿杏抱着桨坐到门槛上。赛场上只能有一个人放船，两个人都想去，又都舍不得那半个名字。',
  ['两个名字都写，抓阄定谁放船','阿杏抓到了。{n}低头揉了好一会儿纸团，才跑去岸边指水道。小船过弯时，两个人一齐喊破了嗓。','船行送来赛船名帖。掌桨一人，造船两人，三个名字都写得清清楚楚。','tide'],
  ['另扎一条，一人一船一起下水','两条小船并排往前跑，谁也挤不过谁。过桥洞的时候，两根桅杆偏钩在了一处。岸上先急后笑，拍手声响成一片。','阿杏送来一对能拆的桅杆，说下回再挤进桥洞，两只船都过得去。','craft']
 ],
 pass:[
  '借出去的一张脸','南埠今日招人送信，工钱翻倍。{n}从袖里抽出一张夜行帖，画上的眉眼像极了自家孩子，落名却是个生人。\n“娘，有人出三钱，借我这张脸走一趟。只到门口。”',
  ['先看送的是什么信','封皮上拿炭笔写了个“娘”字，纸角都攥皱了。封口却干净得很，一点浆糊也没抹。',
   ['请托信人当面打开','一缕头发掉在桌上。托信的小伙说，他娘病重，他的船今夜就走，想送一缕头发进去压在枕边。','listen'],
   ['核对信上的地址','“东门外，安济院。”你指给{n}看，“又不进城，要借脸过哪道门？”孩子一愣，抢先跑去找托信人。','learn']],
  ['请孩子照着画中人的样子走几步','{n}弯腰拖着右脚，走得一瘸一拐。“他说进门时得这么走。”门外一个年轻人扯着衣角，不住地看天。',
   ['出去问他，画上的人是谁','“我弟弟。娘住在安济院，念叨他。可弟弟还在回来的船上。”年轻人当着你们拆开信，一缕发丝落了出来。','listen'],
   ['让孩子去问，自己站在窗后','“她连儿子也认不出来了？”{n}这一问，门外静了好久。“眼睛看不见，听脚步还认得。”','choose']],
  '安济院夜里只许家人进院。那年轻人要赶船，想让孩子装成他弟弟，替他给母亲送一缕头发。{n}把夜行帖还给他。“那我用自己的名字，能送到吗？”',
  ['陪孩子去门房，按真名托值夜人转交','值夜人探头望了半晌，起身进院。过一会儿，里头传出老太太中气十足的一声骂：“哪有剪头发叫人惦记的！叫他好好吃饭！”','安济院给送信人留了一块木牌，夜里来有专人接手。牌背刻着孩子那晚报上的名字。','seal'],
  ['去岸边找船主，替那人争一炷香的空','{n}说愿意帮着喊齐船上的人。船主把锣递过去。等年轻人从院里跑回来，怀里多了他娘硬塞的一双鞋。','船主捎来张开船的时刻表，圈出好几班船，专留一刻给人下船探家。','tide']
 ],
 songbook:[
  '戏台后头的真名','茶楼唱起新戏。第一折唱到家里那把漏雨的旧伞，连伞柄上补过几圈线都没错。\n{n}埋头剥瓜子，壳堆了满桌。“娘，你先答应我，听到末尾再走。”',
  ['坐稳，等唱到揭榜那一折','台上报出一个笔名。台下有人喊：“这戏我可听过，是街东头先生写的！”{n}手里一把瓜子全洒了。',
   ['问孩子，稿子传给过谁','“给先生看过。他说家长里短，没人爱听。”你们说话间，堂下又添了两排凳子。','listen'],
   ['让孩子接着背下一句','台上才起调，孩子就把末句背了出来。只差一个字，戏里唱“还”，孩子写的是“等”。','learn']],
  ['去后台问这出戏是谁送来的','班主说先生给的本子，稿钱早结清了。{n}红着脸说：“他可没给过我。”',
   ['请班主取原稿来比字','第一张纸写着先生的大名。翻到第二张，{n}伸手抹了抹纸上一块油斑。“我吃葱饼时蹭的。”','explore'],
   ['问孩子想不想当场写一折','{n}扯过一张包茶叶的纸。茶刚凉透，纸上已经多了个满口仁义、专拿人家稿子的先生。','make']],
  '你们取出家中的底稿，班主当场认了错，问下回戏牌写什么。{n}迟疑了。“写真名，往后街坊一听这戏，就知道唱的是咱们家。”',
  ['把两块戏牌递过去，让孩子自署笔名','孩子端端正正写了“漏雨生”。那把伞偏在这时候让跑堂的送还，滴了一滴水，正好落在雨字上。','班主请漏雨生校唱本，特地把稿钱封好，没再托先生转手。','ink'],
  ['另写一折，把旧伞换成旁人认不出的物件','{n}画了个没有底的木桶。你说这可比伞难修。散场时，小木桶已经在台上滚了一圈，惹出满堂笑。','戏班送来一只会滚的机关桶，留着机关没装，等孩子亲手补上。','craft']
 ],
 room:[
  '空铺子里的两张凳子','{n}手里多了一把钥匙，带你走过长街，在一间落灰的铺子前停下。\n“这屋租得便宜。娘，我想试着在这儿卖点东西。”推开门，屋里两张凳子，一张显然是给你备的。',
  ['坐下来，问小东家打算卖什么','“卖热水。赶早船的人带着干粮，最缺一口热的。”孩子把长凳挪到门边。“你坐这儿，能看见我忙，别插手。”',
   ['当一回客人，挑挑毛病','你抱怨烫嘴、嫌水淡，末了掏不出钱。{n}笑得直不起腰。“娘，你前头排队的客人也急着赶船啊。”','explore'],
   ['问为何偏要叫我来坐着','“我头一次跟人谈租，心里发虚。你在我就敢还价。”灯火下，那把钥匙已经把掌心硌得通红。','listen']],
  ['先看看房契，便宜总有缘故','契尾写着天亮前不许在前屋生火。{n}伸长脖子看完，叹了口气。“专给赶早船的人卖热水，这还怎么开张？”',
   ['找房东问清缘由','房东指了指隔壁药铺。药柜贴墙，最怕烟火熏。孩子低声道：“那我把炉子挪开呢？”','learn'],
   ['带孩子去后院找地方','院里有口旧灶，同隔壁隔着一道石墙。孩子抹去砖上的灰，蹲下来量灶眼。','make']],
  '房东不许在前屋生火。{n}把租契折起，问你愿不愿意陪着试一天。只试一天，眼下的差事照旧。',
  ['借药铺的后灶，试卖一壶姜汤','天刚亮，你还在吹第一口，门外的空碗已摆成一排。{n}喊你帮忙。你忍着笑：“一天的工钱，可不能少给。”','药铺寄来一包姜片，说头一天喝过汤的船夫，还惦记着那股辣味。','herb'],
  ['从家里带两罐开水，跟着船期去码头','收摊时，你们在最末一级石阶上碰了碰空罐。{n}把凳子让给你，自己挨着坐在地上。“明儿可以睡到日头晒脸。”','码头递来一本记着潮汛的小册，头两页专画了哪几个时辰客人最多。','tide']
 ],
 name:[
  '家书要落谁的款','{n}托你来取一匣旧信。最上面留着孩子小时候的名字，墨迹已淡得透光。\n“我想给小时候帮过咱们的人写几封信。娘，哪一件事，你从前没同我说过？”',
  ['讲那次半夜借灯','“你烧得厉害，我抱你走了半条街，才发觉鞋都没穿。有人提着灯跟了一路，到药铺门口，忽然又不见了。”',
   ['找一找当晚留下的药包','纸绳里还穿着一小截灯芯。{n}拿指尖一捻，黑了半根手指。“这得是提了多久啊。”','learn'],
   ['一起走一遍那条夜路','才走到第二个路口，{n}就蹲下来替你系紧鞋带。“那晚也有人这样帮过你吗？”','listen']],
  ['讲我那一次想家','“那时候我连睡觉都听见你哭。可有天夜里，你睡得安安静静，我却在门槛上坐到天亮。”',
   ['说说当年最想吃的菜','“一碗面，卧个蛋，葱花多多的。”{n}取过笔，每说一样就添一笔，连碗沿的缺口也画了。','make'],
   ['说起天亮时邻居递来的热汤','“她没劝我，只叫我喝完把碗洗了。”{n}忍不住笑了。“咱家到现在还用那只缺口碗呢。”','listen']],
  '“那先给你写。”孩子在第一封信上落了款，推到你面前。“我还没想好怎么谢你，你自己挑一样。”',
  ['请孩子把今天这段话写进家书','第二天收到的信里，只有一幅画。门槛上坐着两个人，肩膀挨着肩膀，脚上都穿着鞋。','家书的第二页寄到了，添了一张空白笺。孩子说轮到你画一件忘不了的事了。','ink'],
  ['约孩子陪我走一趟旧巷','走出很远，{n}突然掉头。你在巷口等了会儿，看见孩子提着一盏灯跑回来。“这一程我来照。”','旧巷的更夫送来一张夜路图。你们当日走暗的那一段，新添了一盏长明灯。','seal']
 ]
};
const hearthDeck={baby:['song','quilt'],toddler:['rain','nest'],school:['chalk','race'],teen:['pass','songbook'],adult:['room','name']};
const hearthVoices={
 shen:'沈既白刚坐下就去摸袖里的笔。你把笔截下，他想了想，摊开两手。“成，今日只带耳朵。”',
 lu:'陆含章从墙外探了半个脑袋。你一指门，他才笑嘻嘻绕回来。“绕了半条街，今儿可得管饭。”',
 he:'贺行舟带了两包糖，递给你一包。“另一包？”他瞧瞧你的手，“你先替我尝尝这包甜不甜。”',
 qiu:'邱照野解了刀，连那双硬底靴也搁在门边。你一低头，两只袜子两样颜色。他冲你挤挤眼，意思是别揭穿。',
 yan:'严无咎放下灯，在门边等你先进去。你问他怎么不走。“上回走在前头，你的影子都叫我遮住了。”',
 rong:'容砚秋瞥见你衣领歪了，顺手一抹。“待会儿你说了算。我要是忍不住插嘴，你就踩我。”',
 luo:'罗绾青替你把发尾的线头拈掉，举起来看了看。“昨夜缝了什么好东西？这颜色我可记得。”',
 ji:'季沉香接过你手里的东西，头也不抬。“今日我闲。你想赖我到几时都成。”',
 mei:'孟小满怀里抱着一卷花布，被你看了两眼，忙改口。“铺子白送的……好罢，是我自己想来。”',
 bo:'柏应时约在午后，人却早来半个时辰。被你撞见，他把历书翻了一页。“咱们两个都早，这回算谁误谁？”',
 du:'杜晚汀靠在门边吹口哨，怀里纸包还热。“鱼摊说这条没刺。我不信，等会儿咱俩分着查。”',
 pei:'裴令仪把跟来的人支回去，自己卷起袖口。“先说好，今日我若做错事，不许喊人替我收拾。”',
 xu:'许望舒合上书，认真问你：“今日是来听我说话，还是来给我上课？”你指指门里。他点点头。“懂了，我坐末座。”',
 shao:'邵明珠拿一根簪子别住松下来的头发，低声问：“我今日扮红脸还是白脸？你递个眼色，别又两个人一块儿笑场。”',
 wen:'闻照把凳脚下那片松动的木楔敲实，才让你坐。你还没问，他就摊手笑了。“真没带锤，拿鞋底敲的。”'
};
// A companion can take the second turn. This is a third route, not a bonus for simply bringing someone.
const hearthHelp={
 song:['替我抱一会儿','{who}把{n}接了过去。你终于能腾出两手，跟着婆婆打拍子。头一次唱到“红船接你归”，孩子竟在怀里安静下来。','listen'],
 quilt:['替阿茴找个证人','{who}带回铺子里打杂的小伙子。他一眼认出纸上的字，往腰里一摸，也摸出一张一模一样的欠条。','explore'],
 rain:['帮忙把丢的鞋找齐','{who}回来的时候，一只手里提着一串小鞋，另一只手给个光脚的姑娘紧紧拉住。黄狗咧着嘴跟在后头，步子迈得比谁都轻。','explore'],
 nest:['一起搭个临时的小窝','{who}替你扶稳箩，露出几缕折断的草梗。梁上的鸟巢已经歪了，余下几只小雀全挤到一边。','make'],
 chalk:['替我向学堂打听一声','{who}从学堂带回来两个消息。先生找着印了，阿顺也当真要退学了。{n}磨蹭半天，终于交出一颗刻了红印的萝卜。','learn'],
 race:['把阿杏和桨一起请来','{who}把阿杏带到门口，又替两个孩子把门掩上。你趴在门缝边偷听，里头半晌才飘来一句：“我也想放，你也想放。要不，猜拳？”','choose'],
 pass:['去问问值夜的人','{who}回来时领着那位托信的年轻人。年轻人从袖里掏出半截旧发带。“我娘眼睛不好，我想赶在开船前让她摸一摸。”','learn'],
 songbook:['去请班主认原稿','{who}领来班主。{n}一口气背完第三折，指着唱本上一处挖空的字。“我本来写的是等。后来怕娘听出来，改了。”','choose'],
 room:['找房东谈谈早市的事','{who}请来房东，特地给你留了个座。孩子自己开了口：“赶船的人天亮前就得买热水。咱这儿能开早市么？”','choose'],
 name:['帮忙找件旧物，说给孩子听','{who}从箱底翻出灯罩，破洞上糊着一只纸燕子。你才想起，夜里哄孩子的时候，手一转，燕子就从墙这头飞到那头。','listen']
};
function hearthHelpChoice(ch,s){
 const [ask,reply,trait]=hearthHelp[s.tale],who=correspondents[s.guest][0];
 return ['请'+who+ask,reply.replaceAll('{who}',who),trait];
}
function familySceneChild(uid){
 const ch=familyChildren().find(x=>x.id===uid);
 return ch&&familyCanControlChild(ch)&&ch.lastCare!==state.life.s?ch:null;
}
function hearthPool(ch){return hearthDeck[ch.stage].filter(k=>!ch.hearthDone?.[k])}
function hearthActive(ch){
 const s=ch.hearthScene;
 if(!s||s.season!==state.life.s||s.stage!==ch.stage||s.guardian!==ch.custody.guardian)return null;
 if(s.guest&&!familyLovers().includes(s.guest))return null;
 return s;
}
function familySceneLink(ch){
 const key='family:scene-'+ch.id,s=hearthActive(ch);
 const title=s?'接着玩 · '+(s.tale==='boat'?'赛纸船':hearthTales[s.tale][0]):'陪'+familyEscape(childName(ch))+'过半日';
 const tip=ch.lastCare===state.life.s?'这季已经陪过，下季再来':s?'接着上回的选择，结束才用 1 次行动':(hearthPool(ch).length?'遇件新鲜事，或赛纸船':'赛纸船，每回风向不同')+' · 可邀恋人，整场用 1 次行动';
 const after=ch.memories.filter(m=>m.kind==='hearth-reply'&&m.season===state.life.s).at(-1);
 const routes=Object.keys(ch.hearthMaterials||{}).filter(k=>ch.hearthMaterials[k]&&familyCareers[k]).map(k=>familyCareers[k].name);
 return (after?'<p>'+familyEscape(after.title)+' · '+familyEscape(after.text)+'</p>':'')+lbutton(key,title,tip,!lifeReady(key))+
  (routes.length?'<p>留好的材料可在「'+routes.join('」「')+'」省钱，每份材料抵 1 钱，每次用一份。</p>':'');
}
function hearthSiblings(ch){
 return familyChildren().filter(other=>other.id!==ch.id&&familyCanControlChild(other)&&other.custody.guardian===ch.custody.guardian);
}
function hearthRace(ch,s,picks){
 let score=0;const log=[];
 for(let i=0;i<picks.length;i++){
  const wind=s.wind[i],choice=picks[i],gain=choice===0?1:wind<2?3:0;
  score+=gain;
  log.push(choice===0?'你顺着岸边轻推，纸船稳稳走了一格。':gain?'一阵顺风鼓满纸帆，船头连越三格！':'风一转，纸帆反兜住水，原地打了个圈。');
 }
 const baby=childAgeSeasons(ch)<12;
 const other=hearthSiblings(ch).find(x=>childAgeSeasons(x)>=12);
 const rival=other?childName(other):s.guest?correspondents[s.guest][0]:baby?'邻家的小姑娘':childName(ch);
 const threshold=3;
 const phase=picks.length;
 const cue=baby?childName(ch)+'伸手去够船上的红纸帆。':rival===childName(ch)?'“娘，过了桥墩可别赖账。输的人学鸭子叫。”':childName(ch)+'在岸上给你们比手势。“过了桥墩，输的人学鸭子叫。”';
 const board='院里一盆清水，三块小石头作桥墩。'+rival+'的船靠了岸，走了三格。'+cue;
 const next='第 '+(phase+1)+' 回，已走 '+score+' 格。三回超过 3 格就赢。';
 const finish=score>threshold?(baby?rival+'轻轻学了两声鸭叫，小手一拍，打起好大一片水花。':rival+'转身往墙角去。你正要提醒，墙那边先传来两声“嘎”。'):score===threshold?'两只船挨在一处，分不出输赢。你们只好一人叫一声，倒把门外真鸭子招了来。':'你捏着鼻子认输，叫到第三声，窗下的狗已经急得满院找鸭子。';
 const body=phase<3?(phase?log.at(-1)+'\n':board+'\n')+next:log.at(-1)+'走了 '+score+' 格，'+(score>3?'你赢了。':score===3?'正好打平。':'你输了。')+finish;
 return {body,score,rival,other:other?.id,won:score>threshold};
}
function hearthCompany(ch,guest){
 if(!guest)return '';
 const last=ch.memories.findLast(m=>m.tale&&m.with===guest);
 if(!last)return hearthVoices[guest];
 const who=correspondents[guest][0];
 const replies={
  song:'才到窗下，'+who+'便哼起那支卖藕的调子。快到末句时，特意停了停，等你接上。',
  quilt:who+'从袖里取出一截红线。“在被子里又找着的。今儿可不许再给我一桩欠薪案了。”',
  rain:who+'踏进门就故意把鞋藏到身后。“今日可没带那条黄狗来？”',
  nest:who+'从外面回来，仰头往檐上找了半天。“瞧，倒有只小雀比我到得早。”',
  chalk:who+'把一只萝卜往案上一搁。你瞧着就想笑。“这回真是拿来炖的，别碰我的印泥。”',
  race:who+'来时顺手捡了片竹篾，一路走一路削。进门一看，手里恰好又有一支小小的船桨。',
  pass:'你远远瞧见'+who+'，故意拦在门边要看夜行帖。来人指指自己的脸：“这张脸可没借人。”',
  songbook:who+'一路哼着茶楼里的新戏，到那把漏雨的伞，硬生生给唱成了漏雨的房。你笑得没顾上纠正。',
  room:who+'捧着热茶进来。“小东家今日又卖什么？先给我留一份。”',
  name:who+'拿来一个新匣子。“要是日后再找旧信，咱们可得把日子标在外头。”',
  boat:who+'把袖口挽到肘弯，拿腔拿调学了一声鸭叫。你问这是做什么。“免得输了才现学。”'
 };
 return replies[last.tale]||hearthVoices[guest];
}
function familySceneDecision(uid){
 const ch=familySceneChild(uid);
 if(!ch)return episode('下回再约','这一回已经散场。',[]);
 const name=childName(ch),s=hearthActive(ch),show=text=>text.replaceAll('{n}',()=>name);
 const step=(title,hint,data)=>move(title,hint,'',{}, {free:true,familySceneStep:{uid,...data}});
 if(!s){
  const invite=familyLovers(),newTale=hearthPool(ch).length>0;
  const where=familyChildIsHome(ch)?'':('今天到'+(correspondents[ch.custody.guardian]?.[0]||'原照料人')+'处探望。');
  const options=[step(newTale?'去看看出了什么事':'陪孩子赛一局纸船','自己去，结束用 1 次行动。',{mode:newTale?'story':'boat'})];
  if(newTale)options.push(step('先玩一局赛纸船','三回合，结束用 1 次行动。故事留待下回。',{mode:'boat'}));
  for(const guest of invite)options.push(step('请'+correspondents[guest][0]+'一起来',newTale?'一起过今天这件事，整场用 1 次行动。':'一起赛纸船，整场用 1 次行动。',{mode:newTale?'story':'boat',guest}));
  const intro={baby:'门里传来两声细细的哼唧。你刚应了一声，屋里倒安静了。',toddler:'你才挨到门边，一只小手已经拉住了衣角，直往里带。',school:'“娘，先说好，你听完了再笑。”门刚开了一条缝。',teen:'“娘，能不能耽搁你一会儿？”说话的人已经跟了你半条街。',adult:'“今天借你半天，成不成？”茶已经沏了，连你那份点心也备好了。'};
  return episode('陪'+familyEscape(name)+'过半日',where+(newTale?intro[ch.stage]:'窗下摆出一盆清水，两条纸船。今天想找谁一起试试风向？')+'\n中途关掉，这季还能接着玩。',options);
 }
 const {tale,guest,picks}=s;
 const person=guest||undefined,background=guest?venues[courtships[guest].place][1]:undefined;
 const end=(label,i,text)=>move(label,'收尾用 1 次行动，此前不扣。',text,{}, {familyAct:'scene:'+uid+':'+i});
 const part=(label,i)=>step(label,'',{round:picks.length,choice:i});
 const together=guest&&picks.length===0?hearthCompany(ch,guest)+'\n':'';
 if(tale==='boat'){
  const race=hearthRace(ch,s,picks);
  const labels=['沿岸推一格','张帆借风'];
  const opts=labels.map((label,i)=>picks.length===2?end(label,i,hearthRace(ch,s,[...picks,i]).body):part(label,i));
  return episode('赛纸船',together+race.body+'\n推船稳走 1 格。张帆一半机会走 3 格，逆风就停下。',opts,person,background);
 }
 const [title,opening,a,b,question,x,y]=hearthTales[tale];
 const first=[a,b][picks[0]];
 if(!first)return episode(title,together+show(opening),[part(a[0],0),part(b[0],1)],person,background);
 if(picks.length===1){
  const actions=[part(first[2][0],0),part(first[3][0],1)];
  if(guest)actions.push(part(hearthHelpChoice(ch,s)[0],2));
  return episode(title,show(first[1]),actions,person,background);
 }
 const reply=picks[1]===2?hearthHelpChoice(ch,s):first[2+picks[1]];
 return episode(title,show(reply[1]+'\n'+question),[end(x[0],0,show(x[1])),end(y[0],1,show(y[1]))],person,background);
}
// Only an explicit invitation rolls a story and the three gusts. Rendering, closing and reloading never roll.
function advanceFamilyScene({uid,mode,guest,round,choice,key}){
 if(mode==='request')return listenChildRequest(uid,key,choice);
 const c=state.life,ch=familySceneChild(uid);
 if(!ch||c.open!=='family:scene-'+uid||!lifeReady(c.open))return false;
 const s=hearthActive(ch);
 if(s){
  const ask=round===1&&s.guest&&s.tale!=='boat'&&choice===2;
  if(s.picks.length!==round||round>=2||(!ask&&![0,1].includes(choice)))return false;
  s.picks.push(choice);return true;
 }
 const pool=hearthPool(ch);
 if(!['story','boat'].includes(mode)||(mode==='story'&&!pool.length)||(guest&&!familyLovers().includes(guest)))return false;
 let deal=ch.hearthDeal;
 if(!deal||deal.season!==c.s)deal=ch.hearthDeal={season:c.s,tale:pool[Math.floor(Math.random()*pool.length)]||'boat',wind:Array.from({length:3},()=>Math.floor(Math.random()*4))};
 ch.hearthScene={season:c.s,guardian:ch.custody.guardian,stage:ch.stage,tale:mode==='boat'?'boat':deal.tale,wind:deal.wind,guest:guest||null,picks:[]};
 return true;
}
function finishFamilyScene(uid,choice,notes){
 const c=state.life,ch=familySceneChild(uid),s=ch&&hearthActive(ch);
 if(!s||s.picks.length!==2||![0,1].includes(choice))return;
 const picks=[...s.picks,choice],show=text=>text.replaceAll('{n}',()=>childName(ch));
 let title,text;
 if(s.tale==='boat'){
  title='赛纸船';
  const race=hearthRace(ch,s,picks);
  text=race.rival+'的船先走了三格。'+race.body;
  const stats=ch.boatGames??={rounds:0,wins:0,best:0};
  stats.rounds++;if(race.won)stats.wins++;stats.best=Math.max(stats.best,race.score);
  notes.push('赛纸船共玩 '+stats.rounds+' 次，赢了 '+stats.wins+' 次，最远 '+stats.best+' 格。');
  const sibling=c.children.find(x=>x.id===race.other);
  if(sibling)sibling.memories.push({season:c.s,title,kind:'sibling-game',text:'你们和'+childName(ch)+'一起玩了赛纸船。'+text});
 }else{
  const story=hearthTales[s.tale],branch=story[2+picks[0]],reply=picks[1]===2?hearthHelpChoice(ch,s):branch[2+picks[1]],out=story[5+choice];
  title=story[0];text=show([branch[0],branch[1],reply[0],reply[1],out[0],out[1]].join('\n'));
  ch.traits[reply[2]]=(ch.traits[reply[2]]||0)+1;
  (ch.hearthDone??={})[s.tale]={season:c.s,picks,guest:s.guest};
  ch.hearthLetter={tale:s.tale,choice,due:c.s+1};
  notes.push('下季有回音，可在孩子的近况里看。');
 }
 if(s.guest&&!ch.caregivers.includes(s.guest))ch.caregivers.push(s.guest);
 if(!familyChildIsHome(ch)){ch.custody.lastVisit=c.s;ch.custody.visits.push({season:c.s,guardian:ch.custody.guardian,kind:'care'})}
 ch.memories.push({season:c.s,kind:'care',title,text:(s.guest?'与'+correspondents[s.guest][0]+'同行。':'')+text,with:s.guest,tale:s.tale,picks});
 ch.lastCare=c.s;ch.careSeasons.push(c.s);delete ch.hearthScene;delete ch.hearthDeal;
}
function advanceFamilyStories(ch,notes){
 const c=state.life,letter=ch.hearthLetter;
 if(ch.hearthScene?.season!==c.s){delete ch.hearthScene;delete ch.hearthDeal}
 if(!letter||letter.due>c.s)return;
 const story=hearthTales[letter.tale],out=story[5+letter.choice],route=out[3];
 const text=out[2].replaceAll('{n}',()=>childName(ch));
 ch.memories.push({title:story[0]+'的回音',season:c.s,text,kind:'hearth-reply'});
 const materials=ch.hearthMaterials??={};
 materials[route]=(Number(materials[route])||0)+1;
 notes.push(childName(ch)+' · '+text+(familyCanControlChild(ch)?' 下次学「'+familyCareers[route].name+'」可省 1 钱。':' 这份材料先随孩子收好。'));
 delete ch.hearthLetter;
}

// An invitation belongs to the child, never the household or the current menu.
// Each card has two ways to listen, two plans, then a free reply in a later season.
// A plan is settled once. A change of residence or career can't undo a promise.
const childInvitations={
 baby:[
  '一张认人的小画','画摊边，{n}攥住一幅画像，咯咯笑出了声。画的是个吃面的小胖子，脸盘倒和你小时候一样圆。画师摊开两张素绢：“今儿想给谁留个影？”',
  ['抱高些，看看孩子在指哪儿','胖娃娃脸上沾着芝麻。你揩了揩自己的鼻尖，怀里那只小手也跟着伸了过来。','explore'],
  ['学画上的人，假装吸一根面','你吸得太响，{n}慌忙拿手来捂。画师搁笔笑了半日，末了蘸了浓墨，说能把这双小手画得一模一样。','listen'],
  ['画下今天这双手','你在绢角按下自己的指印。{n}往你手里一握，画师便请你别动，连两只手挤出来的肉褶也细细描了。','画送来了。绢上伸出一只大手，掌心攥着一只小手。画师还多描了一张，问打算怎么收。'],
  ['请他画咱俩吃同一碗面','画师给你画了好长一根面。{n}只分着短短一截，偏把整只碗都搂在怀里。你嫌不公，他又添了颗蛋给你。','小像送来，蛋不见了。画师在背面写道：“给小的抢了去。”他多留一份，请你定个去处。'],
  ['夹进家书，留几行写今天的事','你写到当时的年纪，忽然算起，将来能亲口念给你听的日子，还有几个春天。画师把余下的纸也送了来。','ink'],
  ['请木匠照着刻个小印','木匠细细描出轮廓。头一回试印，纸上小人竟朝左了，你也笑得歪向一边。木匠送了块边料，留给孩子练手。','craft']
 ],
 toddler:[
  '给月亮搭架梯子','{n}把筷子排成一长溜，从窗边排到了墙根。窗纸上，月亮只露出半张脸。你伸手来收，孩子急得把最后一双藏进怀里。',
  ['挨着趴下，看筷子通到哪儿','从这儿望过去，月亮正挂在筷子尖上。你说了句“好高”，{n}把怀里那双又往前续了一截。','explore'],
  ['拿碟水，接住窗上的月亮','水里也有一个。孩子来回看了半天，拿手挡住窗子：“它怎么还在呀？”','learn'],
  ['拿竹片做一架小梯子','你把横档捆牢，{n}坐在地上，一格一格用手指往上爬。到了头，小指头轻轻碰了碰窗纸。','你们那架小梯子让做灯的师傅瞧见了。他拿了两盏小灯来，说可以叫梯子一直通到月亮上。'],
  ['把圆纸灯挂得伸手就够着','你把灯放低，孩子捧住底座，把藏在怀里的筷子分你一双。原来月亮也得坐下吃饭。','做灯的师傅听说你们请过月亮吃饭，特意托人送来两盏纸灯。“今儿请我们也沾沾光？”'],
  ['挂到街口，让晚归的人认路','原先黑洞洞的巷口，亮起两只月亮。来人隔着老远就收了伞，说一看见灯，就知道哪家有暖茶。','people'],
  ['把花样描下来，留着一起糊灯','你把纸铺开，画了个月亮。{n}按着纸，拿指头往圆圈上头点。你便给月亮补了一双筷子。','craft']
 ],
 school:[
  '学塾里没有我的座','“娘，明儿上学，我想带条板凳。”{n}攥着一把木尺。你记得那间学堂里，分明还有好几张空桌。',
  ['问先生把座位排在哪儿','“在窗户底下。”{n}比了个高度，“屋里也有座，可他坐不进来。”你这才听出，少个座儿的另有其人。','listen'],
  ['把尺递回去，让孩子量给你看','“三尺长，两个人刚好。”尺子沿着窗台一划，“我趴着写，他也能看得见。他要看摊，离不了街面。”','make'],
  ['把板凳搬到卖梨孩子的摊边','你找了条不晃的长凳。下学的锣刚响，{n}已经跑过去，头一句教人家写“梨”。卖梨的倒先教会了你俩挑果子。','卖梨的孩子送来一沓纸，上面画着长凳和果摊，说想办个街学。摊边已经坐了六个小先生。'],
  ['同先生借块小黑板，挂在窗外','先生把字写得斗大。卖梨的小孩照着念完，朝窗里喊：“先生，那个秤字，您少写了一撇。”','窗外的小黑板写满了。卖梨的孩子和{n}合计着，要把街坊教的本事也记下来。'],
  ['先印一页算果钱的口诀','第一句就是“熟梨不能压箱底”。你问这也算数？{n}答，烂了一箱，怎么算都是赔。书铺送了半刀纸来。','ink'],
  ['请街坊轮流来讲自己的营生','卖梨的来认果，船行的来教打结。天一黑，人倒越聚越多。轮到你，孩子一抬手，把最好的座儿留给了你。','people']
 ],
 teen:[
  '今夜谁来撑场','南埠夜市招摊主，白纸黑字，须有长辈作保。{n}把画了半宿的摊样铺到你面前。“娘，先别签。你猜，我打算卖什么？”',
  ['指着空白处，问价钱怎么没写','“怕写贵了，没人来。便宜呢，隔壁卖扇的婶婶就要赔本。”{n}这才摊开一把纸扇，扇面还是白的。','learn'],
  ['先问万一卖不出去怎么办','“那我就替隔壁婶婶画扇面抵摊租。”孩子从怀里抽出一把扇子，画上摆摊的那个人，眉毛和你一模一样。','choose'],
  ['签下担保，借一钱摆自己的摊','你按下手印。{n}收了本钱，特地当着你的面把借条贴在扇箱里。“卖出第一把，就还你。”','一封小账送来了。第一笔写着“还娘一钱”。第二笔是邻摊的扇子钱，原来那一夜白扇卖空了两家。',1],
  ['找隔壁摊主合卖，她出扇，你们作画','婶婶开价三七。{n}还了个四六，手心全是汗。你刚想开口，婶婶先把笔递过去：“先画我，画好看些。”','合摊那晚，婶婶把摊子往旁边挪了两尺。如今扇子卖过两条街，赚的一钱送到你面前，问留作什么用。'],
  ['收下一钱，把账本还给孩子管','{n}接回账本，趴在桌前算了半晌，突然喊你：“娘，原来点灯也要算本钱！”你把灯拨亮了一点。','coin'],
  ['把钱留下，换一盒画扇的颜料','第二天门缝里插着一把小扇。画的是你低头看账的样子，白头发让人悄悄涂黑了几根。','craft']
 ],
 sibling:[
  '藏在枕下的两张票','{n}捧着两张皮影戏票来找你。“我们俩一人一张。可有一张，坐到最后一排去了。”旁边的{other}把头扭向了窗外。',
  ['问谁先挑过座儿','“我。”{n}开了口，又挪到你身后，“我挑了前排，可坐在前排，就瞧不见后头那个人了。”','listen'],
  ['翻过票背，看写了什么','票背画了只大老虎。{other}小声说，老虎出场那一下，两个人得拉着手才敢看。','learn'],
  ['拿前排票去换两张挨着的后排票','你才说明来意，卖票的就把最后一排那对座勾了。开戏时，帘子后头的绳儿都瞧得一清二楚。','散戏后两人学着拉绳，在巷口搭了个小台。老虎刚一张嘴，下巴就掉了。戏班捎话来，肯借一件东西。'],
  ['让孩子们去后台看师傅怎么牵老虎','两人躲在你身后，直到老虎打了个喷嚏。原来师傅的鼻子让虎须扎痒了。两颗脑袋一齐钻到了幕布后面。','后台师傅教的老虎扎好了，两人一左一右各扯一根线，却怎么也走不稳。师傅叫你去挑一件趁手的东西。'],
  ['借一套关节样子，一起修老虎','你扶着虎头，两双手忙着拴结。修好的老虎走了三步，就懂得回头去找另一只手了。','craft'],
  ['借张戏单，改成两个人一唱一答','你把戏单垫在灯下。台上老虎趴着不动，偏有两个声音你一言我一语地争今晚吃谁。台下笑倒一片。','ink']
 ],
 foster:[
  '两边都等着开饭','你来看{n}，饭盒还抱在怀里，孩子忽然问：“你们怎么老在同一天做我最爱吃的菜？”桌上也搁着一只饭盒，连系绳都是一样的颜色。',
  ['打开看看，今日谁的菜咸','两边都做了糖醋鱼。{n}拈走一块：“有一边听我说怕酸，有一边听我说怕甜。合在一处，正好。”','listen'],
  ['问孩子希望你哪日来','“我不是想挑日子。”孩子把两只饭盒挪到一块，“我想叫你们也尝尝对方做的。”','choose'],
  ['一起摆桌，把两家的菜拼成一桌','你摆好碗筷。{n}抱着两只空饭盒忙前忙后，临到自己坐下，最爱的那块鱼肚正躺在碗里。','那顿饭后，两家各托人捎了一张菜方。字迹一行大一行小，画的竟是同一条鱼。'],
  ['把两只饭盒对调，各送回去一份','{n}把两头的系绳都换成了蝴蝶结。回去一尝，鱼里多了一味你始终猜不出的香料。','两张菜方辗转到了你手里。一张多了点橘皮，一张少了勺糖。各自都在末尾写了句“下回试试你的”。'],
  ['抄成一本，空着末页给孩子添菜','{n}偏在空白处画了三双筷子。“我要添的就是这个。”你又翻出几张纸，一并订好。','ink'],
  ['请巷里的老人来评哪条鱼好吃','一条街的人尝了个遍。谁也没说出哪家手艺更好，倒有六家来问下次摆饭能不能也算上他们。','people']
 ],
 contract:[
  '往两家寄的信','收养户捎来一封信。{n}在纸上画了两扇门，门闩都在里头。“你们立契那日，我没在桌边。如今我给两边写信，也要画押么？”',
  ['说明那纸契约管的是哪几件事','你提笔写下起居、学艺和登记名字。回信来得很快：“我看了三遍，没见哪一条说，不许我想你。”','listen'],
  ['问孩子最想把什么寄来','信封里掉出一片叶子。“那边院里捡的。想让你知道我在什么树下坐着。”叶脉让人细细描了一遍。','explore'],
  ['回一封短笺，留两只空信封','你在信封上只画门，没添门闩。送信的说，{n}拆开后，先把两只信封挨在了一块。','一封信里装了两封小信。每封里都夹着半片叶子，拼在一处，恰好是一整张。'],
  ['托驿铺在两处都留个收信口袋','驿铺的小伙计问留什么记号，你指指纸上那两扇门。没过几天，口袋上就多了一个歪歪扭扭的门环。','第一个口袋里装了一张家书，第二个口袋里是画出的回信路。两头各留了个空圈，请你添笔。'],
  ['画只飞雁，跟孩子约个认信的记号','从此信封上的雁总多画一只，{n}说它也要有个伴。驿铺把旧信封的纸样送来，连你画歪的那只也在。','ink'],
  ['把回信路画清楚，教街坊往两头递信','街坊把认得的巷名补齐了。{n}在图角添了行小字：“从这里走，哪扇门都找得着。”','people']
 ],
 adult:[
  '第一把自己的钥匙','{n}递给你一把生了锈的钥匙。南埠一间小铺空着，旧老板愿借半日试试生意。“我想挂自己的招牌。娘，你只帮我撑半日，成不成？”',
  ['“我来招客。先告诉我卖什么。”','“卖热水。街口都是等船的人。”{n}翻过钥匙，齿缝里还嵌着茶叶，“您别喊贵了，一碗就一文。”','explore'],
  ['“倘若有人喝了不付呢？”','“那就拿个故事抵账。我还想知道对岸有什么呢。”{n}把洗净的茶碗给你看，每只碗底都画着一张嘴。','choose'],
  ['守着炉火，请孩子到街口揽客','火舌舔着壶底，{n}领了个口渴的挑夫进来，又领来两条船的乘客。你这一锅水从早添到了晌午。','小铺的第一笔结余送来了。还有一张贴在茶碗底下的纸，说船上有人肯让热水摊跟着船走。'],
  ['替过路人记下拿来抵账的故事','你写到手酸，{n}才掀开钱罐给你看。有人留了故事，临出门又多塞了几文，点名要听隔壁船的笑话。','一摞渡船故事换来了第一笔润笔。买故事的人还说，想让你们到船头再收一回。'],
  ['收下两钱，交还铺子钥匙','{n}把钥匙往怀里一揣。“您老实说，半日里头，有没有一会儿觉得，我也能养活自己了？”','money'],
  ['拿这笔钱请船工喝碗热的','头一回船靠岸，船工们把壶送回来了。壶把上系满五色绳，整条船的人都认得这家新摊子。','people']
 ]
};
Object.assign(childInvitations,{
 ink:[
  '这封休书我写不下去','“铺子里来了个老婆婆，要我代写一封休书。钱付了三回，纸撕了三回。”{n}把笔递来，“她说想休了老头子，又怕伤着他的脸面。”',
  ['问她每回撕在了哪一句','“从此两不相见。”{n}摊开三张残纸，“每回念到这里，她就问我，逢年过节也不见么？”','listen'],
  ['问老头子住在哪儿','“河对岸。两人分开住了二十年，每逢初一十五，他还撑船来帮她挑水。”{n}叹了一声，“我挑的字还不如他的扁担管用。”','learn'],
  ['陪孩子去听婆婆自己说完','婆婆提起二十年前那趟远船，恨得拿扇子拍桌子。“我要写的是那天就该说的话。如今这把年纪，哪还有气力再恨二十年？”','老头子回了一封信。明明识字的婆婆，偏叫人念了七遍。末尾写着：“当年欠你一句，今日当面说。”'],
  ['另写一张，约老头子过河喝茶','那张帖子只写了三个字，茶凉了。老头子当真来了。才落座就说：“我那年没等你，今日你也让我候一候罢。”','婆婆托人捎了两包茶，付清先前的纸钱。她还想请孩子代写一张请帖，这回请的是两家儿女。'],
  ['替书铺接下两家的家书','{n}提笔写下头一行：“有空来坐坐。空手来，别又带水。”婆婆读着读着，笑出了眼泪。两钱润笔分给了你。','money'],
  ['陪孩子办一日义写家书','桌前排满了人。谁也不急，都等着听{n}读完，自己再亲口添一句。','people']
 ],
 herb:[
  '药柜里的一封年礼','“娘，有人把一包碎银塞进了药柜。柜子我管，钥匙我拿。掌柜说，今晚我不交代，就得走人。”{n}翻过包银子的纸，一角还有半枚药铺的印。',
  ['问最近谁来还过药钱','“没有。可有户人家的账，我替他们垫过一回。”{n}低头抚了抚那枚印，“那家早搬走了。”','listen'],
  ['把纸按原来的折痕折起来','窄窄一条，正好插进账簿。{n}翻到缺角的那页：“是旧账。谁把当年的收据拆下来了？”','learn'],
  ['把账簿交给掌柜，一起对旧账','账数分毫不差。掌柜越拨算盘越慢，摸了摸自己的胡子。“这笔还是我爹在世时候挂的。有人替街坊补了欠款。”','还钱的船娘领着女儿来了。女儿如今能养家，母女想把剩下的银子存给用不起药的人。'],
  ['在药铺门口挂张认领启事','午后果真有个姑娘来认领。她背出数目，又报了娘的乳名。{n}对上旧账，姑娘这才笑了：“是我娘当年欠的。”','姑娘又捎来一封信，想把多出来的银子留在铺里。药柜前挂着一只空匣子，等你们定个用法。'],
  ['立本明账，请邻里轮班照看','街坊各挑一日看账。{n}在头页写了行小字：“借几钱都成，来日还得起了再说。”','people'],
  ['请医馆教你核准旧方和账目','你们花了一整日重排旧方。{n}将同名的两份分开，教你从小字挑出落款的年月。','medicine']
 ],
 tide:[
  '一船不肯上岸的花','“我头回独自押船，满船菊花，码头却说没人订过。”{n}掏出一张湿漉漉的货单，“明天要是还没人接，花先蔫了。”',
  ['问单子上写的哪个埠头','“南埠，没错。”{n}照着灯读了一遍，忽然拍腿，“南埠花市前年就搬去了对岸！”','learn'],
  ['先问还能不能开船','“水浅，空船都擦底。可花篮轻。”{n}往水面一望，“小划子还能走。”','explore'],
  ['借几条小船，把花分送到对岸','到岸时花市刚开。卖花的挨个儿认领，连{n}发髻上挂着的那一朵也找到了买主。','花市托人送来脚钱和一张旧埠图，说想请孩子定个往后送花的日子。'],
  ['让花贩乘船过来，开一回水上花市','头一把花让摆渡的买走了。{n}坐在船头收钱，一低头，篙子头上也多了朵黄菊。','头一回水上花市散了，花贩们留下脚钱，说每逢大集，都想坐你们的船。'],
  ['收下两钱，往后按趟计价','“这一趟，算咱俩合伙。”{n}把两钱拍进你掌心，连先前托你算错的那回船钱也提了出来。','money'],
  ['把走过的浅滩标清，跟着学看水','{n}把篙子上干湿交界那道线指给你看。回程时你先报了水深，一船人都说准。','ferry']
 ],
 seal:[
  '更鼓响过两遍','“我亲手落的闩。半夜里，门外竟又响起一遍交班的鼓。”{n}取出两份更簿，手指按在一行墨迹上，“有人想把这一更也算在我头上。”',
  ['把两本更簿并在灯下','两个名字押得一模一样。{n}侧过纸面：“这一本，笔尖都没落下去过。有人拿湿纸蹭的。”','learn'],
  ['请孩子敲给你听','第二遍比第一遍迟了一拍。{n}忽然收了手：“是楼下卖更饼的摊子。那边也挂着一只旧鼓。”','listen'],
  ['同孩子到门楼下问卖饼人','卖饼的认了。新来的更夫迟了班，请他补敲一回，还说叫他别怕，更簿上早替人画过押。','新更夫赔了礼，补齐漏掉的夜班。如今当值的人想留个记号，省得再有人替同伴画押。'],
  ['请两班人当面再押一回名字','第二班的更夫写到一半，搁下笔。“那晚我误了时辰，央人打的鼓。别连累了卖饼的。”{n}这才翻开那页蹭印。','更簿改好了。值房递来一对空牌，问你们有没有更妥帖的交班法子。'],
  ['跟着孩子试一遍合牌交班','你将木牌合拢，摸到边沿一道参差。{n}敲敲桌子：“差一齿。您得叫我回去换了再来。”','guard'],
  ['把这件事据实递给管事','管事先问是谁看出了蹭印。{n}推了你一把，等你答完，又转过脸去偷偷笑。','standing']
 ],
 craft:[
  '一只能自己走的木雁','“宫里定的木雁会走，可它只肯倒着走。”{n}手上全是木屑，“明日交货。我把它拆了三遍，它还是惦记着回家。”',
  ['蹲下来，学木雁走两步','你一步一顿往后退。{n}笑得蹲下去，忽然喊停。“别抬脚！您看，雁掌也该这样朝外。”','make'],
  ['问订货的人拿它做什么','“逗人笑的。”{n}一拍脑门，“还真没说得往前走。只是我自己觉得，倒退着不像话。”','choose'],
  ['陪孩子把雁掌调个方向','天亮时木雁摇摇摆摆往前挪了一步。{n}赶紧在后头跟了一步，两只手还虚托着，倒像在教它学走路。','订货的人捎话，说有一只会走的木雁还不够，想再买只会往回走的，凑成一对。'],
  ['让木雁倒退着进一只竹窝','{n}用边角料搭了个小窝。木雁一步步倒进窝里，一屁股坐下来。验货的人拍着案子直乐，茶都笑洒了。','又有人来订一只会出窝的木雁。{n}把头一只的图样摊给你看，问你这回还搭不搭手。'],
  ['替孩子接单，分两钱工钱','你一连削歪三只雁掌。{n}将它们一字排开，认认真真给你算工钱：“也好，省得三只走成一排。”','money'],
  ['请孩子把关节的做法教给你','{n}把一颗小钉放进你掌心。“拿稳，您看我做一回。怎么又低着头笑？”你记起当年教人穿衣扣，也是这句。','point']
 ]
});
const childPerks={
 ink:['抄写材料一份'],craft:['制器材料一份'],people:['街坊支持 +1',{people:1}],coin:['得 1 钱',{money:1}],
 money:['得 2 钱',{money:2}],standing:['上司认可 +1',{standing:1}],point:['技能点 +1'],
 medicine:['药坊手艺 +1',{},'herb'],guard:['门署手艺 +1',{},'seal'],ferry:['船行手艺 +1',{},'tide']
};
function childRequest(ch){
 if(!ch)return null;
 const c=state.life,r=ch.requests||{},p=r.promise;
 if(p)return {...p,phase:c.s>=p.due?'reply':'wait'};
 if(r.last===c.s)return null;
 const oldEnough=childAgeSeasons(ch)>=24;
 const peer=oldEnough&&['school','teen'].includes(ch.stage)&&c.children.find(x=>
   x!==ch&&!x.requests?.done?.sibling&&x.requests?.promise?.key!=='sibling'&&['school','teen'].includes(x.stage)&&familyCanControlChild(x)&&x.custody.guardian===ch.custody.guardian);
 const job=ch.childCareerPlan;
 const deck=familyExchangeActive(ch)?[oldEnough&&'contract']: [
  oldEnough&&!familyChildIsHome(ch)&&ch.stage!=='adult'&&'foster',
  ch.stage==='adult'&&job?.phase==='working'&&job.route,
  peer&&'sibling',ch.stage
 ];
 const key=deck.find(k=>k&&Object.hasOwn(childInvitations,k)&&!r.done?.[k]);
 if(!key)return null;
 const other=key==='sibling'?peer.id:null;
 const draft=r.draft;
 const probe=draft?.key===key&&draft.season===c.s&&draft.other===other&&draft.guardian===ch.custody.guardian?draft.probe:null;
 return {key,other,probe,phase:probe==null?'listen':'plan'};
}
function childRequestLabel(ch){
 const req=childRequest(ch);
 return req?(req.phase==='reply'?'有回信 · ':req.phase==='wait'?'下季回信 · ':req.phase==='plan'?'接着商量 · ':'新事 · ')+childInvitations[req.key][0]:'';
}
function childRequestLink(ch){
 const req=childRequest(ch);if(!req)return '';
 const title=childRequestLabel(ch);
 if(req.phase==='wait')return '<p>'+title+'，到时再来这里看看。</p>';
 const path='family:request-'+ch.id;
 return lbutton(path,title,req.phase==='reply'?'已有下文，回话不花行动':'先听听，选定做法才用 1 次行动',!lifeReady(path));
}
function childRequestDecision(uid){
 const ch=familyChildren().find(x=>x.id===uid),q=childRequest(ch);
 if(!q||q.phase==='wait')return episode('等个回信','这件事已经记下。',[]);
 const data=childInvitations[q.key],other=state.life.children.find(x=>x.id===q.other);
 const line=t=>t.replace(/\{(n|other)\}/g,(_,k)=>childName(k==='n'?ch:other));
 const action=i=>'request:'+uid+':'+q.phase+':'+i;
 if(q.phase==='listen')return episode(data[0],line(data[1]),data.slice(2,4).map(([label],i)=>
  move(label,'先听听，不花行动。','',{}, {familySceneStep:{mode:'request',uid,key:q.key,choice:i}})));
 if(q.phase==='plan')return episode(data[0],line(data[q.probe+2][1]),data.slice(4,6).map(([label,reply,,cost=0],i)=>
  move(label,'行动 1 次'+(cost?' · 花 '+cost+' 钱':'')+' · 下季有回信',line(reply),cost?{money:-cost}:{},{familyAct:action(i)})));
 const last=familyExchangeActive(ch)?'收养户替你转送了消息。':
  familyCareers[q.key]&&q.key!==ch.childCareerPlan?.route?'虽然换了营生，先前办的那件事还是有了回音。':'';
 return episode(data[0]+' · 回信',last+line(data[q.plan+4][2]),data.slice(6).map(([label,reply,gain],i)=>
  move(label,'不花行动 · '+childPerks[gain][0],line(reply),{...childPerks[gain][1]},{familyAct:action(i),free:true})));
}
function listenChildRequest(uid,key,choice){
 const c=state.life,ch=familyChildren().find(x=>x.id===uid),q=childRequest(ch);
 if(!q||q.key!==key||q.phase!=='listen'||![0,1].includes(choice)||c.open!=='family:request-'+uid||!lifeReady(c.open))return false;
 (ch.requests??={}).draft={key,other:q.other,season:c.s,guardian:ch.custody.guardian,probe:choice};
 return true;
}
function settleChildRequest(uid,phase,i,notes){
 const c=state.life,ch=familyChildren().find(x=>x.id===uid),q=childRequest(ch);
 if(!q||!['plan','reply'].includes(phase)||q.phase!==phase||![0,1].includes(i))return;
 const d=childInvitations[q.key],r=ch.requests;
 const selected=childRequestDecision(uid).options[i];
 const entry={kind:'child-request',title:d[0],season:c.s,key:q.key,phase,text:selected.title+'\n'+selected.text};
 if(phase==='plan'){
  entry.text=d[q.probe+2].slice(0,2).join('\n').replaceAll('{n}',()=>childName(ch))+'\n'+entry.text;
  const trait=d[q.probe+2][2];ch.traits[trait]=(ch.traits[trait]||0)+1;
  r.promise={key:q.key,other:q.other,probe:q.probe,plan:i,since:c.s,due:c.s+1};
  delete r.draft;
  if(q.other){
   const peer=c.children.find(x=>x.id===q.other);
   peer.memories.push({...entry,kind:'sibling-request',text:'和'+childName(ch)+'一起看了皮影戏。'+selected.text});
   ((peer.requests??={}).done??={}).sibling={season:c.s,with:uid};
  }
  notes.push('下季到「家中孩子」找'+childName(ch)+'，接着听这件事的下文。');
 }else{
  const gain=d[i+6][2],career=childPerks[gain][2];
  if(career)c.jobs[career].skill++;
  if(gain==='point'){c.points++;notes.push('获得 1 个技能点。')}
  if(gain==='ink'||gain==='craft'){
   const m=ch.hearthMaterials??={};m[gain]=(m[gain]||0)+1;
   notes.push('留下一份'+familyCareers[gain].name+'的材料，学艺时可抵 1 钱。');
  }
  entry.title+=' · 回信';entry.text=d[q.plan+4][2].replaceAll('{n}',()=>childName(ch))+'\n'+entry.text;
  if(q.other){
   const peer=c.children.find(x=>x.id===q.other);
   peer?.memories.push({...entry,kind:'sibling-reply'});
  }
  (r.done??={})[q.key]={...r.promise,reply:i,gain,season:c.s};
  delete r.promise;r.last=c.s;
 }
 ch.memories.push(entry);
}
