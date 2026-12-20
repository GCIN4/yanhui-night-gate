const FACTIONS = {
  court: { name: '内廷司礼', tone: '掌门禁与诏令', color: 'vermilion' },
  loom: { name: '织造院', tone: '掌账册与贡物', color: 'jade' },
  canal: { name: '漕运军', tone: '掌水路与外门', color: 'gold' },
};

const NPCS = [
  { id: 'rong', name: '容砚秋', role: '引路女官', faction: 'court', glyph: '容', state: '笑得端正', tell: '右手总在摸袖口里的旧钥匙' },
  { id: 'luo', name: '罗绾青', role: '织造院司簿', faction: 'loom', glyph: '罗', state: '说话留白', tell: '说话时常把纸角折成三角' },
  { id: 'qiu', name: '邱照野', role: '漕运校尉', faction: 'canal', glyph: '邱', state: '欠着人情', tell: '不碰甜食，唯独收下蜜饯' },
  { id: 'ji', name: '季沉香', role: '无籍医女', faction: 'loom', glyph: '季', state: '看人像看伤口', tell: '知道每一种香料的去处' },
  { id: 'yan', name: '严无咎', role: '掌钥使', faction: 'court', glyph: '严', state: '只认凭据', tell: '从不替任何人开第二次门' },
];


const CHARACTER_LORE = {
  rong: [
    { id: 'public', title: '初见', text: '容砚秋，二十七岁，内廷司礼引路女官。过她手的门帖从来不用念第二遍。', always: true },
    { id: 'scar', title: '袖口里的旧伤', text: '她十二岁时在北渠做过驿站杂役，左腕被粮车铁扣划伤。她从不让人碰那道疤。', clue: 'mirror-gap' },
    { id: 'order', title: '她收到的上命', text: '内廷要她验一验你和姐姐的笔迹。她领你经过铜镜，既让帘后的人看清你的手，也让你能看见跟踪的人。', clue: 'rong-confession' },
  ],
  luo: [
    { id: 'public', title: '初见', text: '罗绾青，三十一岁，织造院司簿。算钱时爱拿指节在桌上敲，一下一文。', always: true },
    { id: 'mother', title: '被删掉的名字', text: '断粮月缺失的那页上有她母亲的名字。她亲手挑断账线，把母亲的指印藏进了针线篓。', clue: 'ink-trace' },
    { id: 'choice', title: '她真正怕的事', text: '每个领粮的灾民都按过空印。账一补齐，私吞整船白米的罪便落在他们头上。', clue: 'chain-proof' },
  ],
  qiu: [
    { id: 'public', title: '初见', text: '邱照野，三十岁，漕运校尉。嘴上粗，手上稳，只收能还得起的人情。', always: true },
    { id: 'brother', title: '船舱里的兄长', text: '没有封口的信要送给他的兄长邱照临。那个人被写成了叛徒，却是最后一个见过整批粮船的人。', clue: 'lotus-seed' },
    { id: 'price', title: '船位的代价', text: '那条船的篷布比旁人的厚一层。里头缝着他哥哥签过的卸粮单。他把船位给你，盼你能把单子带过闸去。', clue: 'unmarked-boat' },
  ],
  ji: [
    { id: 'public', title: '初见', text: '季沉香，无籍医女。出诊带着两本账，一本记病人的药钱，一本记谁家送过鸡蛋。', always: true },
    { id: 'name', title: '没有户籍的人', text: '她本姓桑，单名一个禾字。北渠闹疫时，师父季沉香临终把行医文书留给了她。她沿用这个名字，替师父出完了三年的诊。', clue: 'bitter-salve' },
    { id: 'refusal', title: '她拒绝作证的原因', text: '她曾把救人的药方交给军医署作证。等她再上堂，药方被人添了一味毒药，底下还盖着她的印。', clue: 'chain-proof' },
  ],
  yan: [
    { id: 'public', title: '初见', text: '严无咎，三十一岁，掌钥使。只认凭据，不替任何人开第二次门。', always: true },
    { id: 'former', title: '旧名', text: '他原叫严渡。封北水门那夜，他领命落锁，亲弟弟也给关在了外头。入宫改名那天，他在锁背刻了个渡字。', clue: 'keeper-stamp' },
    { id: 'duplicate', title: '第二把钥匙', text: '北水门一直有两把钥匙。另一把原归太后私库，开锁从外往里拧。锁簿上每隔十日便有人刮去一行。', clue: 'duplicate-key' },
  ],
};

const GOALS = {
  escape: { label: '给自己留条回乡的路', detail: '想从南埠乘船出城，先找邱照野留个船位。熟悉北渠水路也能走。' },
  truth: { label: '查清断粮旧案', detail: '找回被藏起来的粮账，查清救灾的米到底去了哪里。' },
  leverage: { label: '让三方都欠你', detail: '让管账、押船和守门的人一起签字，拿账本跟私库谈条件。' },
};

const ORIGINS = {
  scribe: { label: '旧账房的学徒', detail: '认得纸纤和墨色。', flavor: '你曾替人抄过不能见光的账。', stats: { evidence: 5, calm: -2 } },
  canal: { label: '北渠遗户', detail: '知道一条不在地图上的水路。', flavor: '你家曾住在断粮月的北渠边。', stats: { leverage: 5, debt: 4 } },
  inner: { label: '外院旧役', detail: '熟悉门禁与宫人规矩。', flavor: '你不是第一次进宫，只是第一次没有靠山。', stats: { calm: 5, heat: 3 } },
};

const RELATION_RULES = {
  '接引路牌': { rong: { suspicion: 1, links: [{ to: 'yan', type: '引路', note: '容砚秋把夜门牌交给你' }] } },
  '绕去偏门': { rong: { suspicion: 1 } },
  '追问钟声': { rong: { suspicion: 2 }, yan: { suspicion: 1 } },
  '故意落后': { rong: { suspicion: 1 } },
  '对照旧印': { luo: { trust: 2, evidenceIds: ['three-pages'] } },
  '抄下账页': { luo: { debt: 3, trust: 1, evidenceIds: ['ink-trace'] } },
  '报给掌钥人': { luo: { suspicion: 2, links: [{ to: 'yan', type: '转交', note: '缺页经掌钥人之手' }] }, yan: { debt: 2, suspicion: 1 } },
  '追问母亲': { luo: { suspicion: 2 } },
  '藏药箱': { ji: { protection: true, trust: 3, beneficiary: 'ji', evidenceIds: ['bitter-salve'] }, qiu: { suspicion: 1 } },
  '替他送信': { qiu: { debt: 4, trust: 2, evidenceIds: ['lotus-seed'], links: [{ to: 'ji', type: '同夜求助', note: '两人的请求互相遮掩' }] } },
  '交出药箱': { ji: { protection: false, successor: '军医署', beneficiary: '搜查人' }, qiu: { suspicion: 1 } },
  '不站队': { ji: { suspicion: 1 }, qiu: { suspicion: 1 } },
  '拼断粮链': { yan: { trust: 2, evidenceIds: ['chain-proof'] }, luo: { beneficiary: '北渠灾民' }, ji: { beneficiary: '北渠灾民' } },
  '换船位': { qiu: { debt: 5, trust: 2, successor: '邱照临', evidenceIds: ['unmarked-boat'] } },
  '还钥逼问': { rong: { suspicion: 3, links: [{ to: 'yan', type: '钥证', note: '两把钥匙的来源被迫对照' }] } },
  '说出旧名': { yan: { suspicion: 2, evidenceIds: ['old-name'] }, rong: { suspicion: 1 } },
  '验封蜡纹': { yan: { trust: 2, evidenceIds: ['seal-rubbing'] } },
  '撬开封匣': { yan: { suspicion: 2 }, rong: { suspicion: 1 } },
  '听完旧句': { rong: { suspicion: 3, evidenceIds: ['rong-phrase'] } },
  '摸查封匣': { yan: { trust: 1, evidenceIds: ['box-mark'] } },
  '公开证据': { rong: { suspicion: 1 }, luo: { trust: 1 }, qiu: { trust: 1 }, yan: { suspicion: 1 } },
  '私交证据': { luo: { trust: 3, beneficiary: '织造院' }, rong: { suspicion: 1 } },
  '反推口供': { rong: { suspicion: 4, successor: '司礼监问讯房' } },
  '让三方签名': { rong: { links: [{ to: 'luo', type: '同押', note: '三方在同一页留下印记' }] }, luo: { links: [{ to: 'qiu', type: '同押', note: '三方在同一页留下印记' }] }, qiu: { links: [{ to: 'yan', type: '同押', note: '三方在同一页留下印记' }] } },
};
const SCENES = {
  arrival: {
    label: '壹 · 霜渠门', speaker: '容砚秋', npc: 'rong',
    actions: [
      { title: '拿姐姐的门牌走正门', copy: '容易进门，门簿会记姐姐到场。', tags: ['顺势', '留证'], run() { addClue('key-scent', '钥匙上的苦香', '旧钥匙沾着苦橙香，宫里漕运仓常用它驱虫。', '容砚秋', '可疑'); unlockLore('rong', 'scar'); remember('rong', '她盯着我接牌的左手，笑了一下', 1); adjust({ heat: 4, leverage: 2 }); record('接引路牌'); next('ledger'); } },
      { title: '从偏门去织造院', copy: '避开盘问，容砚秋会起疑。', tags: ['观察', '低调'], run() { addClue('mirror-gap', '铜镜缺影', '镜里多出一双靴子，回头却看不见人。', '自己', '可核'); unlockLore('rong', 'scar'); remember('rong', '她不喜欢我擅自改路', -1); adjust({ heat: -3, calm: 5 }); record('绕去偏门'); next('ledger'); } },
      { title: '问她钟声从哪儿来', copy: '查钟声的来历，可能惊动守卫。', tags: ['试探', '冒险'], run() { addRumor('今夜的钟声来自水门，不是宫墙内。', '容砚秋的停顿'); addClue('missing-bell', '水门传来的钟声', '容砚秋说钟声从北水门传来，可那口钟在封门前就报了沉。', '容砚秋', '可疑'); unlockLore('rong', 'scar'); remember('rong', '我问起钟声，她说是北水门的钟', -2); adjust({ heat: 9, calm: -4, evidence: 2 }); record('追问钟声'); next('ledger'); } },
      { title: '借铜镜看谁在跟踪你', copy: '落后几步，避开盯梢的人。', tags: ['保留', '低暴露'], run() { addClue('mirror-gap', '铜镜缺影', '镜里多出一双靴子，回头却看不见人。', '自己', '可核'); addRumor('引路女官没有回头确认你是否跟上。', '铜镜廊'); remember('rong', '我一停，她就朝镜子点了点头', -1); adjust({ heat: -4, calm: 3, evidence: 1 }); record('故意落后'); next('ledger'); } },
    ],
  },
  ledger: {
    label: '贰 · 织造院', speaker: '罗绾青', npc: 'luo',
    actions: [
      { title: '拼起两半印记，查船号', copy: '能留下核对船号的凭据。', tags: ['证据', '耐心'], run() { addClue('three-pages', '被抽走的三页', '三页对应北渠断粮月，两边的残印拼出了归字号。', '罗绾青', '可核'); unlockLore('luo', 'mother'); remember('luo', '她替我举着灯，任我把骑缝印浸湿了', 2); adjust({ evidence: 12, heat: -2 }); record('对照旧印'); next('rain-platform'); } },
      { title: '替罗绾青抄账', copy: '她欠你人情，也能认出你的字。', tags: ['伪装', '欠债'], run() { addClue('ink-trace', '反写的墨线', '缺页前一行字是反写，抄写者惯用左手，内廷司礼没有这个习惯。', '自己', '待证'); unlockLore('luo', 'mother'); remember('luo', '她欠我一份抄账的人情', 3); adjust({ debt: 7, leverage: 4, heat: 3 }); record('抄下账页'); next('rain-platform'); } },
      { title: '向严无咎举报账本丢了三页', copy: '他能查宫门记录，罗绾青会被查。', tags: ['借势', '暴露'], run() { addRumor('北渠断粮不是漏运，账页被人提前取走。', '严无咎'); addClue('keeper-stamp', '掌钥人的朱印', '严无咎承认北门在封门前换过一次锁，却否认见过账页。', '严无咎', '可疑'); unlockLore('yan', 'former'); remember('yan', '他知道我手里有事', -1); adjust({ debt: 9, leverage: 6, heat: 8, evidence: 4 }); record('报给掌钥人'); next('rain-platform'); } },
      { title: '问她为何藏起母亲的名字', copy: '查她母亲跟这笔粮有何关系。', tags: ['追问', '关系'], run() { addRumor('罗绾青的母亲领米时，在一张白纸上按过手印。', '织造院旧档'); unlockLore('luo', 'mother'); remember('luo', '她把母亲按过印的纸角塞给了我', 2); adjust({ evidence: 2, leverage: 3, heat: 2 }); record('追问母亲'); next('rain-platform'); } },
    ],
  },
  'rain-platform': {
    label: '叁 · 听雨台', speaker: '季沉香', npc: 'ji',
    actions: [
      { title: '替季沉香藏药箱', copy: '保住认船的证人，你会被盯上。', tags: ['护人', '线索'], run() { addClue('bitter-salve', '苦橙膏', '药箱夹层有北渠疫后才会用的止痉膏，配方来自漕运军医署。', '季沉香', '可核'); unlockLore('ji', 'name'); remember('ji', '她把药箱交给我', 4); adjust({ calm: 5, debt: 5, heat: 6, evidence: 6 }); record('藏药箱'); next('water-gate'); } },
      { title: '替邱照野送信到船上', copy: '帮他联络船家，日后能求他接应。', tags: ['试路', '外门'], run() { addClue('lotus-seed', '无火漆的信', '信里写着“船还在，官府报死的船工也还活着”。落款是北渠旧营。', '邱照野', '待证'); unlockLore('qiu', 'brother'); remember('qiu', '我肯捎信，他便教了我叩船的暗号', 3); adjust({ leverage: 10, debt: 4, heat: 7 }); record('替他送信'); next('water-gate'); } },
      { title: '把药箱交给搜查的人', copy: '你能脱身，季沉香会被捕。', tags: ['牺牲', '灭口'], run() { addClue('burned-prescription', '烧过的方纸', '药箱被扣下前，季沉香把半张方纸塞进你袖中，墨迹指向军医署。', '季沉香被捕时', '待证'); state.flags.detained = true; setNpcFate('ji', '被押往军医署，囚车将在破晓前经过南埠'); remember('ji', '她被押走时，还盯着我手里那把伞', -8); addRumor('听雨台的无籍医女没有走出西廊。', '内廷搜查'); adjust({ heat: -8, calm: -12, evidence: 3, debt: -4 }); record('交出药箱'); next('water-gate'); } },
      { title: '不藏药箱，也不送信', copy: '躲开盘问，也失去结交的机会。', tags: ['克制', '不押注'], run() { addRumor('季沉香和邱照野都在找同一只旧药箱。', '听雨台'); remember('ji', '我没腾出手，她也没再求第二回', -1); remember('qiu', '我没接信，他便把灯掐了', -1); adjust({ calm: 8, heat: -5 }); record('不站队'); next('water-gate'); } },
    ],
  },
  'water-gate': {
    label: '肆 · 北水门', speaker: '严无咎', npc: 'yan',
    actions: [
      { title: '请严无咎核对船号', copy: '查报了沉的粮船是否还在运货。', tags: ['交叉', '高价值'], run() { if (canProve()) { addClue('chain-proof', '粮船改名的证据', (hasClue('wood-pair')?'验过的梨木印':'旧账的船号')+'与'+(hasClue('shore-voice')?'岸上认船人的证言':'医女留下的药记')+'一同指向改了名字的归字号。', '交叉证据', '确证'); unlockLore('luo', 'choice'); if(canWitness()&&hasClue('bitter-salve'))unlockLore('ji', 'refusal'); adjust({ evidence: 18, leverage: 8 }); } else { addClue('half-chain', '还不能证明船没沉', '严无咎要看能查到船号的旧账或假印，还要有人认船。你没能凑齐这两样。', '交叉证据', '待证'); adjust({ evidence: 6, heat: 5 }); } remember('yan', '他见过我把线索拼起来', 2); record(hasClue('chain-proof')?'拼断粮链':'缺证呈报'); next('archive-vault'); } },
      { title: '找邱照野留个船位', copy: '先留条退路，天亮再决定走不走。', tags: ['出逃', '欠债'], run() { if (canSail()) { addClue('unmarked-boat', '不挂旗的船位', '邱照野答应今夜开闸时留个船位，代价是替他带出一封信。', '邱照野', '可核'); unlockLore('qiu', 'price'); adjust({ leverage: 12, debt: 10, heat: -4 }); } else { addRumor('北水门今夜不放船。', '严无咎'); adjust({ heat: 8, calm: -6 }); } record(hasClue('unmarked-boat')?'换船位':'求船未果'); next('archive-vault'); } },
      { title: '追问容砚秋为何带我来', copy: '她得交代来意，你也会被盯上。', tags: ['反制', '心理战'], run() { addClue('rong-confession', '引路人的旧钥', '容砚秋奉命比对你和姐姐的笔迹。有人想让你替姐姐补写沉船单。', '容砚秋', '可疑'); unlockLore('rong', 'order'); remember('rong', '她说再领我一次路，就要折寿了', -3); adjust({ evidence: 8, heat: 10, calm: -5 }); record('还钥逼问'); next('archive-vault'); } },
      { title: '报出乳名，查死者名册', copy: '查你是否也在死者名册上。', tags: ['摊牌', '高风险'], run() { addClue('old-name', '被藏起的旧名', '你幼年的名字出现在死者名册上，后来又被人划掉了。', '北水门', '待证'); state.flags.oldName = true; remember('yan', '他被迫听见我的旧名', -1); adjust({ evidence: 10, heat: 12, calm: -8 }); record('说出旧名'); next('archive-vault'); } },
    ],
  },
  'archive-vault': {
    label: '伍 · 封印库下层', speaker: '严无咎', npc: 'yan',
    actions: [
      { title: '比对匣上的两道封印', copy: '不拆封，查谁动过匣子。', tags: ['核验', '稳妥'], run() { addClue('seal-rubbing', '倒置蜡纹', '封条上的内廷蜡纹被倒着压过，说明木匣曾在封存后被调包。', '封印库下层', '可核'); unlockLore('yan', 'duplicate'); remember('yan', '他允许我碰第二道封', 2); adjust({ evidence: 9, calm: 3, heat: 2 }); record('验封蜡纹'); next('council'); } },
      { title: '撬开匣子找姐姐的信', copy: '能看原件，擅自拆封要担罪。', tags: ['冒险', '高暴露'], run() { addClue('blank-seal', '无名封匣', '匣中有姐姐的信和一枚写着你乳名的木签。', '封印库下层', '待证'); state.flags.oldName = true; remember('yan', '他记住我越过了封线', -2); adjust({ evidence: 7, heat: 13, calm: -7 }); record('撬开封匣'); next('council'); } },
      { title: '问容砚秋这首歌是谁教的', copy: '打听姐姐临终前说过什么。', tags: ['倾听', '反转'], run() { addClue('rong-phrase', '不该说出的旧句', '姐姐临终前亲口教过容砚秋这支歌。她知道姐姐死在哪里。', '封印库门外', '可疑'); unlockLore('rong', 'order'); remember('rong', '她唱完那句童谣，先看我有没有哭', -1); adjust({ evidence: 10, heat: 5, calm: 2 }); record('听完旧句'); next('council'); } },
      { title: '抬起匣子查水痕', copy: '不拆封，查匣子是否落过水。', tags: ['细查', '留后手'], run() { addClue('box-mark', '匣底的水痕', '木匣底部有北水门的潮痕，说明它曾在水门外停过一夜。', '封印库下层', '可核'); adjust({ evidence: 6, calm: 4, heat: 2 }); record('摸查封匣'); next('council'); } },
    ],
  },
  council: {
    label: '陆 · 小朝会', speaker: '罗绾青', npc: 'luo',
    actions: [
      { title: '当堂出示证据', copy: '留下作证，请官府重查粮案。', tags: ['翻案', '正面'], run() { state.flags.public = true; adjust({ heat: 14, evidence: 12, leverage: 8 }); record('公开证据'); next(finalRoute()); } },
      { title: '把证据交给罗绾青保管', copy: '她送你去南埠，今晚可以乘船。', tags: ['结盟', '留后手'], run() { state.flags.luoAlly = true; remember('luo', '我把最重的一页交给她', 5); adjust({ debt: 8, leverage: 12, heat: 4 }); record('私交证据'); next(finalRoute()); } },
      { title: '让容砚秋当堂念认罪书', copy: '查谁教她写的，再去掌钥房。', tags: ['反制', '危险'], run() { state.flags.rongExposed = true; adjust({ evidence: 9, heat: 12, calm: -8 }); record('反推口供'); next(finalRoute()); } },
      { title: '让三位当事人一起签字', copy: '让三家一起担责。', tags: ['制衡', '留证'], run() { state.flags.signed = true; addClue('three-signatures', '三方同押', '三方在同一页账上留下印记，谁再改写这页，都会先暴露自己。', '小朝会', '确证'); adjust({ evidence: 8, leverage: 10, heat: 6 }); record('让三方签名'); next(finalRoute()); } },
    ],
  },
};
const SCENE_EXPLORATIONS = {
  arrival: [
    { id: 'place', label: '检查走廊里的铜镜', title: '镜背的倒字', hint: '看看镜子背后藏了什么。', cost: 1, run() { addClue('mirror-sign', '镜背的划痕', '铜镜背面刻着倒写的“归”字，和引路牌上的旧钥匙齿口一致。', '自由探查 · 铜镜廊', '待证'); unlockLore('rong', 'scar'); adjust({ calm: -4, evidence: 3 }); return '镜背刻了个反写的“归”。末笔凸起，恰好有夜门牌那么宽。'; } },
    { id: 'person', label: '看容砚秋袖里的钥匙', title: '钥匙上的苦橙味', hint: '认一认钥匙上的气味。', cost: 1, run() { addClue('key-scent', '钥匙上的苦香', '旧钥匙沾着苦橙香，宫里漕运仓常用它驱虫。', '自由探查 · 容砚秋', '可疑'); unlockLore('rong', 'scar'); adjust({ heat: 2, leverage: 2 }); return '她抬手时，钥匙擦过你鼻尖。一股苦橙味，粮仓里拿来驱虫的。姐姐每回从仓里回来，你隔着灶房的门就闻得见。'; } },
    { id: 'object', label: '翻过门牌，检查背面', title: '牌背的凹槽', hint: '查这块牌有没有被改过。', cost: 1, run() { addClue('牌背空槽', '门牌背后的凹槽', '牌背有个新开的凹槽，像是用来扳动铜镜的。', '自由探查 · 夜门牌', '可核'); adjust({ evidence: 2, heat: 1 }); return '牌背的凹槽里沾着铜绿。你抬眼四顾，廊里只有一面铜镜，背后隐约凸起一条铜棱。'; } },
  ],
  ledger: [
    { id: 'place', label: '检查账本撕剩的纸边', title: '南方的桑皮纸', hint: '查缺的三页是不是宫里的纸。', cost: 1, run() { addClue('paper-fiber', '缺页的纸纤', '缺页边缘混有南地桑皮，不属于宫中贡纸。有人把外面的账换进了内廷。', '自由探查 · 织造院', '可核'); unlockLore('luo', 'mother'); adjust({ calm: -3, evidence: 5, heat: 2 }); return '你从装订线上捻下一小撮桑皮。罗绾青看了一眼，搁下了剪子。“南边运来的桑皮纸？咱们院里领的一直是竹纸。”'; } },
    { id: 'person', label: '看罗绾青藏起的纸角', title: '折起的名字', hint: '看清谁签字领了粮。', cost: 1, run() { addRumor('罗绾青把一页不该留下的名字折进了袖中。', '自由探查 · 罗绾青'); unlockLore('luo', 'choice'); updateRelation('luo', { suspicion: 1 }); adjust({ leverage: 2, heat: 1 }); return '“我娘去的是粥棚。官仓？她这辈子连官仓的门往哪儿开都不知道。”她折起了纸角。折痕底下，露出半个罗字。'; } },
    { id: 'object', label: '举灯照账上的红印', title: '印泥里的盐灰', hint: '查账本跟粮船有没有关系。', cost: 1, run() { addClue('salt-ash', '印泥里的盐灰', '旧印边缘混着漕运盐灰，和钥匙上的苦橙香属于同一条货路。', '自由探查 · 旧印', '确证'); adjust({ evidence: 6, heat: 2 }); return '你拨开红印上的盐灰，底下压着半个“归”字。罗绾青说，只有运粮船在岸边卸货时，才往湿印泥上撒盐灰防潮。'; } },
  ],
  'rain-platform': [
    { id: 'place', label: '查台阶上多出的脚印', title: '躲在屋檐下的人', hint: '看还有谁在偷听。', cost: 1, run() { addClue('wet-sleeve', '湿袖口', '台阶下留下两种脚印，其中一人穿的是司礼监的窄底靴。', '自由探查 · 听雨台', '可疑'); unlockLore('qiu', 'brother'); addRumor('司礼监的人也在找那封没有火漆的信。', '听雨台檐下'); adjust({ calm: -5, evidence: 4, heat: 4 }); return '顺着两人踩湿的台阶看去，檐下还印着一双窄底官靴。司礼监的人一直躲在这里，正好听清了你们说的话。'; } },
    { id: 'person', label: '请季沉香打开药箱', title: '船上用过的药', hint: '查她能不能认出当年的船。', cost: 1, run() { addClue('bitter-salve', '苦橙膏', '季沉香熬苦橙膏时在粮船上烫出过一圈黑印，能帮你认船。', '自由探查 · 季沉香', '可核'); unlockLore('ji', 'name'); adjust({ calm: 3, evidence: 3, heat: 1 }); return '季沉香递来一瓶苦橙膏。“这药是我在船上熬的，炉子翻过一回，船帮上烫出个大黑圈。再见着它，准认得。”'; } },
    { id: 'object', label: '摇一摇邱照野的信封', title: '信封里的莲子', hint: '听听里面还装了什么。', cost: 1, run() { addClue('lotus-seed', '莲子信', '信封夹层里有一粒空莲子，邱照野的兄长用它标记未走完的船。', '自由探查 · 无名信', '待证'); adjust({ leverage: 3, heat: 2 }); return '信封里滚着一粒干莲子。邱照野把你手里的信按住了。“轻点儿，别把我哥的暗号给摇破了。”他指着窗下的船篷。果然，底下有人也轻轻摇了两下。'; } },
  ],
  'water-gate': [
    { id: 'place', label: '查水门锁上的划痕', title: '门外也能开锁', hint: '看有人能不能从外面开门。', cost: 1, run() { addClue('duplicate-key', '第二把钥匙', '锁芯里有一枚反向磨损，说明有人用另一把钥匙从门外开过。', '自由探查 · 北水门', '确证'); unlockLore('yan', 'duplicate'); adjust({ calm: -5, evidence: 8, heat: 6 }); return '一条新划痕从门外伸进锁孔。严无咎摸了摸腰间那把钥匙。“我一直站在里头。外面那人也有钥匙。”'; } },
    { id: 'person', label: '问严无咎以前叫什么', title: '严无咎原来叫严渡', hint: '看封门那夜谁在当值。', cost: 1, run() { addClue('keeper-name', '严无咎原来叫严渡', '严无咎旧名严渡，锁背有刻字为证。', '自由探查 · 严无咎', '可疑'); unlockLore('yan', 'former'); updateRelation('yan', { suspicion: 1, trust: 1 }); adjust({ leverage: 2, heat: 2 }); return '“严渡。”他把锁翻了个面，露出小小的一个渡字。“我弟弟刻的。那年我奉命关门，他在外头喊的就是这个名。”'; } },
    { id: 'object', label: '查门缝里的水草', title: '船底的青苔', hint: '找船在这里靠过岸的痕迹。', cost: 1, run() { addClue('gate-watermark', '门缝的潮痕', '门缝水痕带着盐船苔，封门前有一艘外船靠过北水门。', '自由探查 · 门缝', '待证'); adjust({ evidence: 5, heat: 3 }); return '门缝里卡着青苔和几根新断的缆绳。“有人刚拴过船。”你问严无咎，“这门封了三年，谁准它停的？”'; } },
  ],
  'archive-vault': [
    { id: 'place', label: '核对封条上的官印', title: '盖反的印章', hint: '看封条是否被人换过。', cost: 1, run() { addClue('seal-rubbing', '封蜡纹', '封蜡上的朱砂纹与内廷司礼相同，但落印方向相反。', '自由探查 · 封印库', '可核'); adjust({ evidence: 6, heat: 2 }); return '封条下还压着一层蜡。原来那道印是正的，新盖的却倒了。有人拆过匣子，又照样封了回去。'; } },
    { id: 'person', label: '听容砚秋唱的童谣', title: '姐姐唱过的歌', hint: '辨认她跟姐姐有什么关系。', cost: 1, run() { addClue('rong-phrase', '旧句回声', '姐姐哄我睡觉才唱的童谣，容砚秋也会。她见过姐姐。', '自由探查 · 封印库门外', '可疑'); unlockLore('rong', 'order'); updateRelation('rong', { suspicion: 2 }); adjust({ evidence: 7, heat: 3 }); return '“小雁过渠，莫回头。”你忍不住纠正她：“是别回头。”她缝袖子的针扎了手。“你姐姐说，只要一唱，你就肯睡了。”'; } },
    { id: 'object', label: '翻看木匣底部', title: '匣底的水印', hint: '不拆封，查匣子有没有泡过水。', cost: 1, run() { addClue('box-mark', '匣底的水痕', '木匣底部有北水门的潮痕，说明它曾在水门外停过一夜。', '自由探查 · 封匣', '可核'); adjust({ evidence: 6, calm: 4, heat: 2 }); return '匣底有半圈青苔，跟北水门边的一个颜色。木头浸得发胀，纸封却没湿过。封条是后来贴的。'; } },
  ],
  council: [
    { id: 'place', label: '看是谁躲在帘后念账', title: '倒着念数的人', hint: '听她怎么念船工的人数。', cost: 1, run() { addClue('third-voice', '帘后的第三个声音', '小朝会并非三方对峙。帘后有人替三方校对说辞，那人念数总先报尾数，正合旧账的倒写法。', '自由探查 · 朝会外廊', '待证'); state.flags.trueArchivist = true; unlockLore('rong', 'order'); unlockLore('yan', 'duplicate'); adjust({ calm: -7, evidence: 6, heat: 8 }); return '帘内有人念账。四十七，她念成七、四。姐姐教过你，这是内库报账的老习惯，先报个位，方便打算盘。'; } },
    { id: 'person', label: '问三人谁让灾民按手印', title: '三人的反应', hint: '试探谁知道白纸上后来写了什么。', cost: 1, run() { addRumor('三方都避开“空印”二字，只有罗绾青先看向水门。', '自由探查 · 小朝会'); updateRelation('luo', { trust: 1 }); updateRelation('qiu', { suspicion: 1 }); updateRelation('yan', { suspicion: 1 }); adjust({ leverage: 4, heat: 3 }); return '“谁让灾民在白纸上按手印的？”罗绾青捏紧了纸角，邱照野摸刀，严无咎却叫人把门闩上。'; } },
    { id: 'object', label: '按日期核对船单和布账', title: '改船名的日期', hint: '查抽走账页和改船名哪件在先。', cost: 1, run() { addClue('ink-sequence', '墨线顺序', '船单改名的日子比布账丢页晚了一天。', '自由探查 · 朝会案台', '确证'); adjust({ evidence: 8, leverage: 3, heat: 2 }); return '布账缺页那天，船单上还是旧船名。隔天，同一个船号就换了名字。有人先抽走账页，再偷偷改了船名。'; } },
  ],
};

// The palace keeps one account of the grain, the canal keeps another.
const episodes = {
 arrival:['姐姐的门牌','替粮船记账的姐姐被报了丧。官府说她失足落水，连尸首也没送回来。今夜织造院叫你去补账。钟响了，引路的容砚秋把姐姐的门牌塞进你手里。','“待会儿他们点你姐姐的名，你应一声就成。旁的我来说。”',[
 '守卫拖长了声，喊出那个三年没人喊过的名字。你应了一声。他在姐姐名下勾了个“到”。你刚要开口，容砚秋拉了拉你。“进了织造院，先看她最后那笔账。”',
 '你绕过守卫，从偏门挤进院子。容砚秋早在那儿等着了，弯腰替你掸掉裙边的泥。“她也爱走这道门。你们姐妹俩，倒叫我省事。”',
 '“北水门的钟。”容砚秋答得顺口。守卫却笑了：“容姑姑，又拿新人取乐。那口钟在河底下躺了三年了。”话音刚落，水门那头又响了一声。谁都没再笑。',
 '你蹲下系鞋带。铜镜里，身后那双靴子也停了。你打了第二个结，等着那人过去。容砚秋朝镜子轻轻一点头。“是她。”帘子一动，靴子不见了。']],
 ledger:['谁抽走了三页账','罗绾青递来一本残缺的布账。缺了三页，紧挨着纸茬，写着“已领赈米三船”。她用手指盖住了领米人的名字。','“我娘。那天她领回半碗米。你替我数数，账上写了几船？”',[
 '你把撕开的两半红印拼在一处。归字号。官府说，这船载着米沉了。罗绾青凑近看了一眼。“船上那位季大夫还在。今夜她在听雨台当值，你去问她。”',
 '你才抄了一行，罗绾青就把灯挪到了右边。“你姐姐也用左手，灯放那头碍事。”灯光透过纸背，照出一行小字，是姐姐约船医到听雨台核对病人的名册。',
 '严无咎叫人送来了当年的值簿。断粮那晚，北水门换了锁。捎来的口信却是要扣下罗绾青。“也好，我跟他们去。”她把灯交给你，“你快去听雨台，找船医来替我作证。”',
 '“我娘不识字。我还特地问过，按手印的地方怎么一个字也没有？他们说，喝了粥再填。”罗绾青把纸角递给你。“那天给我们盛粥的是船医，今晚她在听雨台。”']],
 'rain-platform':['先帮谁过这一关','听雨台下，医女季沉香想把药箱藏进你的伞里。押粮的邱照野也赶来，央你替他给船上的哥哥送信。搜查的人已上了台阶，只够你跑一趟。','“他们要烧我的病册。你看这个人，衙门说他跟船一道沉了。可他昨儿还来换过药，欠我两文钱呢。”',[
 '你拿湿伞遮住药箱。有人伸手来翻，季沉香提醒他：“才从疫坊拿出来的，摸完记得洗手。”那只手缩了回去。等人走远，她拍拍你肩上的雨水。“走，我陪你去北水门认船。”',
 '你从舱缝递进信。里头的人只问了句：“小野吃饭没有？”你回岸上学给邱照野听。他笑骂了一声：“都这当口了，还管我吃饭。”他塞给你一粒莲子。“去北水门。凭这个，我给你留位置。”',
 '你让开半步，露出伞下的药箱。季沉香看了你一眼。被推上囚车时，她忽然抓住你的手，把半张药方塞进你袖里。押差在催：“快走，天亮前得过南埠。”',
 '你收了伞。季沉香把药箱抱回怀里，邱照野也吹灭了灯。搜查的人见你两手空空，便叫你让路。你等他们走出一段，才跟着往北水门去。']],
 'water-gate':['沉船还在运货吗','北水门外有条运布的船，船尾新漆剥落，露出半个“归”字。掌钥人严无咎摊开断粮月的沉船单。底下签着姐姐的名字。容砚秋也跟了来。','“隔着雾，一个字能算什么？拿旧账来对船号，再找个上过船的认一认。两样都对得上，我就签字。”',[
 '严无咎把船号一位一位念完。季沉香指着船帮那圈黑印，连当年打翻药炉的人姓什么都说了出来。他提笔划掉了“沉没”两字。“去库房。我要看看谁把粮船改成了布船。”',
 '邱照野隔着水伸出一根手指。“南埠，天亮前。只够再上来一个人。”你问船钱。他朝船篷一指。“那儿缝了封信，替我带出去就成。”你趁船还没走，赶去库房找原账。',
 '“你一路看着我的左手。要我替谁写字？”容砚秋把钥匙搁在石阶上。“他们要我挑个字写得像你姐姐的，替她补完沉船单。”她指了指库房。“缺哪一句，你自己去看。”',
 '你看见名册上有个熟悉的偏旁，便报出了乳名。严无咎的手指顺着那一行移过去，停在一道墨杠上。“你们姐妹俩当年都报了死。谁把你划掉了？”他合上册子。“去库里查底稿。”']],
 'archive-vault':['谁动过姐姐的匣子','库房里，姐姐的木匣贴了两道封条。严无咎拦住你，不许拆。容砚秋坐在门槛上缝袖口。针走了几下，你听见她在哼姐姐哄你睡觉的歌。','“小雁过渠……下半句，你还记得么？你姐姐给你留了封信，就在这匣子里。”',[
 '你托着木匣凑到灯下。旧印是正的，压在上头的新印却倒了。严无咎拿纸替你拓下来。“太后私库的管事也有把钥匙。待会儿上堂，你拿这个问他。”',
 '你撬开匣子，信纸里裹着一枚木签。正面刻着你的乳名。你翻过来，照着姐姐的字念出声：“小雁过渠，别回头。”门口的歌声停了。',
 '“你姐姐临终前教了我三遍。”容砚秋把针往发髻上蹭了蹭。“我老唱错。她说，错了也好，我妹妹最爱挑错。她一开口教你，就顾不上哭了。”廊下已有人催你们上堂。',
 '匣底泡得发白，封条却连个水点都没有。你把匣子翻给严无咎看。他伸手接过去，掂了掂。“先捞上来，后贴的封条。走吧，我替你把它扛到堂上。”']],
 council:['谁来认这笔账','天将亮，罗绾青、邱照野和严无咎都到了堂上。容砚秋把写好的供词推到你面前。上头说姐姐吞了整船赈粮，只差你这个做妹妹的签字。','“当年他们也递给你姐姐一支笔。她就这么一掰，折了。你瞧，桌上那点墨，到今天也没擦掉。”',[
 '你把笔搁回去，一件件摆出证据。“姐姐若真吞了这船米，我认。先请诸位告诉我，米从哪个码头卸的？”帘后有人按住了正要起身的官员。“坐下。让她问。”',
 '罗绾青接过证据，几针缝进里衣。“我娘的清白也在这几张纸上。放我这儿，你放心。”她侧身掀起帘角，留出刚好够一个人钻过去的缝。“巷子走到底就是南埠。快去。”',
 '你把供词递回去，请容砚秋念。她一字不差地念到了底。你这才松开手，露出刚才压在掌心底下的最后三行。她叹了口气。“姐姐被召去问话前，我教她背过。原稿在掌钥房。”',
 '罗绾青先签了，邱照野和严无咎也依次盖印。纸翻过来，背面竟早有一枚太后私库的印。你把纸再转一圈，挨个问：“这一回，诸位可都看清了？”']]
};
for(const [id,[title,deck,quote]] of Object.entries(episodes)) Object.assign(SCENES[id],{title,deck,quote});
SCENES['archive-vault'].npc='rong';
SCENES['archive-vault'].speaker='容砚秋';
const finale = {
 witness:['帘后','rong','愿不愿替姐姐作证','容砚秋跪在帘下。断粮月的赈粮进了太后私库。后来有人召姐姐来重抄旧账，要她写“船沉，米尽”。她没肯。你来京前，她死在了你站的地方。','“真账缝在我这只袖子里。你一拆，我就走不了了。可要放我走，就得你替我认罪。姑娘，我没脸求你。”',[
 ['拆出真账，请容砚秋作证','请官府重审，她也要留下受审。','testify'],['签下假供，替容砚秋顶罪','她获释，你得替她坐牢。','confess'],['请在场官员联名要求重审','请他们为这桩案子作保。','share']]],
 ferry:['南埠','qiu','只剩一张出城证','船舱里有人喊了声“小野”。是邱照野的哥哥。当年，赈粮就是他亲手卸进太后私库的。季沉香也赶到了，跑丢了一只鞋。','“我哥有他自己的路引。剩下这张，你和季大夫谁拿？快些，船家要收跳板了。”',[
 ['自己拿路引，乘船出宫','有船位或认得水路，才能避开巡船。','leave'],['让季沉香拿路引出城','你留在岸上，让她跟船走。','mercy'],['请邱家兄弟上岸作证','让他哥哥说出赈粮送到了哪里。','turn']]],
 seal:['掌钥房','yan','要把谁交出去','严无咎抽出一本旧账。当年收下赈米的，分明是太后私库。那一栏他亲手填过，如今私库要他把收粮人改成容砚秋。','“印给你。写她的名，秋后她掉脑袋。留着这本账，明早你跟我一道上堂。丑话我得说在前头。”',[
 ['指认容砚秋私吞赈粮','她替私库顶罪，秋后会被处死。','blame'],['拒绝盖印，让严无咎自首','他得交代当年是谁开的水门。','return'],['不写人名，拿账本换赈粮','留住账本，逼私库补发粮食。','bargain']]]
};
for (const [key,[place,npcId,title,deck,quote,choices]] of Object.entries(finale)){
 SCENES[key]={label:'柒 · '+place,npc:npcId,speaker:NPCS.find(n=>n.id===npcId).name,title,deck,quote,
 actions:choices.map(([title,copy,kind])=>({title,copy,run(){record(title);resolveEnding(kind)}}))};
}
function reaction(scene,index){
 if(finale[scene])return state.ending.turningPoint;
 if(scene==='arrival'&&index===2&&state.life?.letters?.wen?.choice===0){
   addClue('west-bell','另一口钟','西钟铸于同年，挂在私库廊下。','闻照 · 钟铭','可核');
   return '“北水门那口。”容砚秋说。你想起闻照的信。“那口早沉了。同年铸的另一口，还挂在西边吧？”她低头理了理袖口。隔着私库那堵墙，钟又响了一声。';
 }
 if(scene==='ledger'&&index===1&&hasClue('alias-card')){
  addClue('three-pages','重号副册','从自己的工号下查到被裁掉的三页。','罗绾青 · 领款号','可核');
  return '你写下沿用至今的旧工号。罗绾青从针线篓里翻出三张纸。工号对得上。“我娘说，你姐姐把你的名字从死者名册上划了，倒把自己的工号留给了你。去听雨台问问船医，她也在船上。”';
 }
 if(scene==='archive-vault'&&index===1&&hasClue('landed-child')){
  state.flags.oldName=true;
  return '信里裹着一枚木签，刻着你的乳名。跟棺里那孩子领回的渡票一模一样。你展开信。“他们把咱俩都写进了死册。妹妹，你那天在岸上。谁要不信，叫砚秋拆开袖口，照着真账把名字念给他听。”';
 }
 if(scene==='water-gate'&&index===0&&hasClue('chain-proof')&&hasClue('shore-voice')){
  if(state.life?.flags.receiptWrit)return '“两条。”船家脱口而出。周婶一拍船舷。“三条。你瞧，连欠几条鱼都能记错，幸亏我留了字据。”严无咎把收据上的船号与沉船单逐字核过，提笔写下，归字号，今夜过闸。';
  return '灯顺着船板往下挪。证人认出的锁眼还在船尾。严无咎拿竹签捅了捅。“这块旧门板果然补过船。归字号没沉。往后谁再问，你就说我验的。”';
 }
 if(scene==='water-gate'&&index===0&&hasClue('chain-proof')&&hasClue('wood-pair'))return '沉船单上是假手印，病册里却有真船号。季沉香一眼认出当年的船。严无咎叫人开门。“去库里找原件。我给你作证。”';
 if(scene==='council'&&index===1&&lastPacts.ferry.requires())return '罗绾青摸出一张薄纸。“这张白纸上有我娘的印。添几笔就能假传调令，把囚车引到咱们院。快去南埠！”';
 if(scene==='archive-vault'&&index===4&&state.flags.oldName)return '针尖碰着一张硬纸。容砚秋攥住你的手。“当年你姐姐让我把两个名字缝进袖里。你敢当堂认么？”';
 if(scene==='council'&&index===2&&lastPacts.seal.requires())return '容砚秋熟极了那篇假供，念到末尾却添了一句：“严渡，你答应过我，不拿活人抵账。”';
 if(index===4) return secretActions[scene].result;
 if(scene==='water-gate'&&index===0&&!hasClue('chain-proof'))return '严无咎把沉船单推回来。“'+missingProof()+'。就凭这些，我不能让人开闸。”他指了指身后的台阶。“库房倒是可以给你开一回。”';
 if(scene==='water-gate'&&index===1&&!hasClue('unmarked-boat'))return '你隔水喊了几声。邱照野没见到约好的莲子信，不敢靠岸。身后有人催你：“库房开了，还查不查账？”';
 return episodes[scene][3][index];
}
// A discovery changes the next available move before the answer is committed.
const secretActions={
 arrival:{title:'用门牌打开镜后的暗门',copy:'看看谁在暗处监视你。',requires:()=>hasClue('mirror-sign')&&hasClue('牌背空槽'),
 result:'木牌卡住铜棱，镜子一转，露出一盏灯。掌钥人严无咎正低头翻看你的旧字帖。“容姑娘，说好只比一比姐妹俩的字。你带认罪书来做什么？”他说完才抬头看见你。',
 run(){addClue('rong-confession','镜后密约','严无咎奉命验笔迹，容砚秋却带来了空白供纸。','霜渠门','确证');linkRelation('rong','yan','密约','二人在镜后约好验字');adjust({leverage:8,heat:6});remember('yan','我从镜后听见了他与容砚秋的约定',-2);next('ledger')}},
 ledger:{title:'用盐灰印出缺页上的船号',copy:'不带走账本，也能查出船号。',requires:()=>state.origin==='scribe'&&hasClue('salt-ash'),
 result:'你往下一页纸上撒了层盐灰，抖一抖，笔尖压过的地方便露出一行字。归字号，四十七人。罗绾青指给你看：“这位船医，今晚在听雨台。”',
 run(){unlockLore('luo','mother');addClue('three-pages','盐拓船号','归字船的名册藏进了贡布账，纸上还留着罗母的印。','织造院','确证');remember('luo','我把原件留给了她。她娘的指印还在上头',5);adjust({evidence:13,leverage:4});next('rain-platform')}},
 'rain-platform':{title:'装晕，让两人抬你过关',copy:'药箱和信都能带走，你要冒险。',requires:()=>hasClue('bitter-salve')&&hasClue('lotus-seed'),
 result:'你一头栽进雨里。邱照野会意，背起药箱。季沉香一面掐你的人中，一面把那封信塞进了你领口。',
 run(){updateRelation('ji',{protection:true,trust:4});updateRelation('qiu',{trust:3});linkRelation('ji','qiu','协力','二人在听雨台合演一场急救');adjust({heat:9,debt:7});next('water-gate')}},
 'water-gate':{title:'请严无咎开门，让医女认船',copy:'能查清船的来历，也会惊动守卫。',requires:()=>hasClue('duplicate-key')&&hasClue('gate-watermark')&&hasClue('bitter-salve')&&canWitness(),
 result:'你按着锁痕指给严无咎看。他终于取出副钥。季沉香抹去船帮的青苔，底下是她熬药时烫出的黑印。严无咎终于肯把沉船单交给你。',
 run(){addClue('chain-proof','船帮药记','官报沉没的船，分明还系在门外。','北水门','确证');adjust({heat:13,evidence:17});next('archive-vault')}},
 'archive-vault':{title:'替容砚秋缝袖子，探探夹层',copy:'趁她唱歌，查袖子里缝着什么。',requires:()=>hasClue('rong-phrase')&&hasClue('seal-rubbing'),
 result:'针到第三下，碰着了硬物。她没有躲。“是你姐姐留下的。上了堂，你替我挑开。”',
 run(){addClue('stitched','袖中旧账','衣袖中缝有一张旧纸，容砚秋愿意出庭。','封印库','可核');updateRelation('rong',{trust:6});adjust({leverage:8,evidence:5});next('council')}},
 council:{title:'叫帘后的人出来念账',copy:'当众辨认谁改了账，留下作证。',requires:()=>hasClue('third-voice')&&hasClue('duplicate-key'),
 result:'你报了个数：“四十七。”帘后的人顺口接了句：“七、四，记下了。”你请她出来。“劳驾，再给大伙儿念一遍。”容砚秋掀开帘子。那人腰上还挂着北水门的另一把钥匙。',
 run(){state.flags.public=true;adjust({evidence:10,leverage:10});next('witness')}}
};
function availableActions(){
 const normal=SCENES[state.scene].actions,bonus=secretActions[state.scene];
 const pact=lastPacts[state.scene];
 if(pact?.requires())return [...normal,{...pact,run(){record(pact.title);resolveEnding(pact.kind)}}];
 if(!bonus?.requires())return normal;
 return [...normal,{...bonus,run(){bonus.run();record(bonus.title)}}];
}

// An ally can change the last decision without adding an extra turn.
const lastPacts={
 witness:{kind:'sisters', title:'请容砚秋读出真账上的乳名',copy:'用姐姐的真账解释你为何在死者名册上。',
  requires:()=>state.flags.oldName && (hasClue('stitched')||hasClue('landed-child'))},
 ferry:{kind:'exchange',title:'请罗绾青伪造命令救季沉香',copy:'能截下囚车，罗绾青会丢差事。',
  requires:()=>state.flags.detained && state.flags.luoAlly && state.trust.luo>=10 && loreUnlocked(CHARACTER_LORE.luo[1],'luo')},
 seal:{kind:'keeper',title:'请严无咎开闸接回他的弟弟',copy:'用他的旧名劝他认罪，免人顶罪。',
  requires:()=>hasClue('keeper-name') && hasClue('rong-confession')}
};
