const RELATION_DEFAULT = () => ({ trust: 0, suspicion: 0, debt: 0, protection: false, successor: '', beneficiary: '', evidenceIds: [], links: [] });
const baseState = () => ({
  version: 4, started: false, name: '', origin: 'scribe', goal: 'truth', scene: 'arrival', turn: 1, maxTurns: 7,
  heat: 15, calm: 62, debt: 8, leverage: 0, evidence: 0, trust: {}, memories: {}, relations: {}, clues: [], rumors: [], choices: [], explored: [], exploredNodes: [], lore: {}, flags: {}, ending: null, actionPoints: 2, maxActionPoints: 2,
  alive: Object.fromEntries(NPCS.map(n => [n.id, true])), fates: {}, history: [], lastImpact: null,
  eventModal: { eventId: null, phase: 'closed', detailOpen: false, selected: null, result: null, nextScene: null, deferNext: false }, seenEvents: [], deferredEvents: [],
});
function clamp(n, min = 0, max = 100) { return Math.max(min, Math.min(max, n)); }
function adjust(delta = {}) { for (const key of ['heat', 'calm', 'debt', 'leverage', 'evidence']) if (typeof delta[key] === 'number') state[key] = clamp(state[key] + delta[key]); }
function relationFor(id) { state.relations ||= {}; state.relations[id] ||= RELATION_DEFAULT(); return state.relations[id]; }
function updateRelation(id, delta = {}) { const relation = relationFor(id); for (const key of ['trust', 'suspicion', 'debt']) if (typeof delta[key] === 'number') relation[key] = clamp(relation[key] + delta[key], -20, 20); for (const key of ['protection']) if (typeof delta[key] === 'boolean') relation[key] = delta[key]; for (const key of ['successor', 'beneficiary']) if (typeof delta[key] === 'string') relation[key] = delta[key]; if (Array.isArray(delta.evidenceIds)) relation.evidenceIds = [...new Set([...relation.evidenceIds, ...delta.evidenceIds])]; if (Array.isArray(delta.links)) relation.links = [...relation.links, ...delta.links.filter(link => !relation.links.some(existing => existing.to === link.to && existing.type === link.type))]; state.trust[id] = relation.trust; return relation; }
function linkRelation(from, to, type, note = '') { updateRelation(from, { links: [{ to, type, note }] }); }
function remember(npc, text, value = 1) { state.memories[npc] ||= []; if (!state.memories[npc].some(m => m.text === text)) state.memories[npc].push({ text, value }); updateRelation(npc, { trust: value }); }
function addClue(id, title, text, source, reliability = '可核') { if (!state.clues.some(c => c.id === id)) state.clues.push({ id, title, text, source, reliability }); }
function addRumor(text, source) { if (!state.rumors.some(r => r.text === text)) state.rumors.push({ text, source }); }
function unlockLore(id, loreId) { state.lore[id] ||= []; if (!state.lore[id].includes(loreId)) state.lore[id].push(loreId); }
function loreUnlocked(entry, id) { return entry.always || state.lore[id]?.includes(entry.id) || (entry.clue && hasClue(entry.clue)); }
function explorationKey(sceneId, kind = 'place') { return `${sceneId}:${kind}`; }
function explored(sceneId, kind = 'place') { return state.explored.includes(explorationKey(sceneId, kind)) || (kind === 'place' && state.explored.includes(sceneId)); }
function markExplored(sceneId, kind = 'place') { const key = explorationKey(sceneId, kind); if (!state.explored.includes(key)) state.explored.push(key); }
function hasClue(id) { return state.clues.some(c => c.id === id); }
function record(choice) { const relation = RELATION_RULES[choice] || {}; const snapshot = {}; for (const [id, delta] of Object.entries(relation)) { const nextRelation = updateRelation(id, delta); snapshot[id] = { trust: nextRelation.trust, suspicion: nextRelation.suspicion, debt: nextRelation.debt, protection: nextRelation.protection, successor: nextRelation.successor, beneficiary: nextRelation.beneficiary }; } state.choices.push({ turn: state.turn, choice, relation: snapshot }); }
function npcAlive(id) { return state.alive?.[id] !== false; }
function setNpcFate(id, fate, alive = true) { state.alive[id] = alive; state.fates[id] = fate; updateRelation(id, { protection: false }); state.history.push({ turn: state.turn, kind: 'fate', npc: id, fate, alive }); }
function npc(id) { return NPCS.find(n => n.id === id); }
function nodeKey(sceneId, nodeId) { return `${sceneId}:${nodeId}`; }
function nodeExplored(sceneId, nodeId) { return (state.exploredNodes || []).includes(nodeKey(sceneId, nodeId)) || explored(sceneId, nodeId); }
function sceneExplorationEntries(sceneId = state.scene) {
 const regular=SCENE_EXPLORATIONS[sceneId]||[];
 if(!state.life?.night||sceneId!==state.scene)return regular;
 return [nightHelp(sceneId),compareWood(),...regular].filter(Boolean);
}
function exploreCurrent(nodeId = 'place') {
  const sceneId = state.scene;
  if (sceneId === 'ending' || state.eventModal.phase !== 'reading') return;
  const entries = sceneExplorationEntries(sceneId);
  const target = entries.find(node => node.id === nodeId) ;
  if (!target || nodeExplored(sceneId, target.id) || state.actionPoints <= 0) {  return; }
  state.actionPoints = Math.max(0, state.actionPoints - (target.cost || 1));
  const resultText = target.run();
  state.exploredNodes ||= [];
  state.exploredNodes.push(nodeKey(sceneId, target.id));
  markExplored(sceneId, target.id);

  state.history.push({kind:'search',scene:sceneId,title:target.title,text:resultText});
  state.lastImpact = { title: `探查：${target.title}`, body: resultText || '这处发现已写入线索簿。', next: `余时 ${state.actionPoints}/${state.maxActionPoints}`, from: SCENES[sceneId]?.label, turn: state.turn };

}

function eventResultText(scene, action, before) {
  const cluesAdded = state.clues.length - before.clues;
  const life = Object.entries(state.fates || {}).filter(([id,f])=>before.fates[id]!==f).map(([id, fate]) => `${npc(id)?.name || id}：${fate}`).join('、');
  const changes = [];
  if (cluesAdded > 0) changes.push(`新增 ${cluesAdded} 条线索`);
  if (state.evidence !== before.evidence) changes.push(`证据 ${state.evidence - before.evidence > 0 ? '+' : ''}${state.evidence - before.evidence}`);
  if (state.heat !== before.heat) changes.push(`暴露 ${state.heat - before.heat > 0 ? '+' : ''}${state.heat - before.heat}`);

  for(const [key,label] of [['calm','镇定'],['leverage','筹码'],['debt','负债']]){
    const diff=state[key]-before[key];
    if(diff)changes.push(label+' '+(diff>0?'+':'')+diff);
  }
  const relationNotes = [];
  for (const person of NPCS) {
    const beforeRelation = before.relations?.[person.id] || RELATION_DEFAULT();
    const afterRelation = relationFor(person.id);
    const parts = [];
    if(afterRelation.trust!==beforeRelation.trust)parts.push('信任'+(afterRelation.trust>beforeRelation.trust?'+':'')+(afterRelation.trust-beforeRelation.trust));
    if (afterRelation.suspicion !== beforeRelation.suspicion) parts.push(`疑心${afterRelation.suspicion - beforeRelation.suspicion > 0 ? '+' : ''}${afterRelation.suspicion - beforeRelation.suspicion}`);
    if (afterRelation.debt !== beforeRelation.debt) parts.push(`人情${afterRelation.debt - beforeRelation.debt > 0 ? '+' : ''}${afterRelation.debt - beforeRelation.debt}`);
    if (afterRelation.protection !== beforeRelation.protection) parts.push(afterRelation.protection ? '获得保护' : '保护断开');
    if (parts.length) relationNotes.push(`${person.name}${parts.join('、')}`);
  }
  if (relationNotes.length) changes.push(relationNotes.join('，'));
  if (life) changes.push(life);
  const targetScene = state.eventModal?.nextScene || state.scene;
  return { title: action.title, body: changes.length ? `${changes.join(' · ')}。` : '没有新增线索或关系变化。', next: targetScene === 'ending' ? '天亮了，打开结局档案。' : `下一站 · ${SCENES[targetScene]?.label || '未知处'}` };
}
function chooseAction(index) {
  const scene = SCENES[state.scene];
  const action = scene && availableActions()[index];
  if (!action || state.eventModal?.phase !== 'reading') return;
  const before = {calm:state.calm,debt:state.debt,leverage:state.leverage, fates:{...state.fates}, clues: state.clues.length, evidence: state.evidence, heat: state.heat, relations: Object.fromEntries(NPCS.map(person => [person.id, { ...relationFor(person.id) }])) };
  state.eventModal = { ...state.eventModal, phase: 'choosing', selected: index, result: null, deferNext: true };
  const at = state.scene;
  action.run();
  if (state.scene !== at) throw Error('Unexpected early transition');
  const story = reaction(at,index);
  const impact = eventResultText(scene, action, before);
  impact.story = story;
  state.history.push({kind:'response',scene:at,title:action.title,text:impact.story});
  state.lastImpact = { ...impact, from: scene.label, turn: state.turn };
  state.eventModal = { ...state.eventModal, phase: 'result', result: impact, deferNext: false };
  if (state.scene !== 'ending' && !state.seenEvents.includes(state.scene)) state.seenEvents.push(state.scene);

}
function continueEvent() {
  if (state.eventModal?.phase !== 'result') return;
  const targetScene = state.eventModal.nextScene || state.scene;
  if (targetScene === 'ending') {
    state.scene = 'ending'; state.turn = state.maxTurns; state.actionPoints = 0;
    state.eventModal = { eventId: null, phase: 'closed', detailOpen: false, selected: null, result: null, nextScene: null, deferNext: false };
     return;
  }
  state.scene = targetScene; state.turn += 1; state.actionPoints = state.maxActionPoints || 2;
  state.eventModal = { eventId: targetScene, phase: 'reading', detailOpen: false, selected: null, result: null, nextScene: targetScene, deferNext: false };
  if (!state.seenEvents.includes(targetScene)) state.seenEvents.push(targetScene);

}

function newGame({name,origin:birth,goal}) {
  state = {...baseState(),name:name.trim().slice(0,8)||'阿蘅', origin:birth,goal,started:true};
  state.seenEvents = ['arrival'];
  Object.assign(state.eventModal,{eventId:'arrival',phase:'reading',nextScene:'arrival'});
  const origin = ORIGINS[state.origin] || ORIGINS.scribe; adjust(origin.stats); if (state.origin === 'scribe') addClue('origin-ledger', '旧账房的纸纤', '你从旧账房带来一片南方桑皮纸。碰到账本缺页，可以对一对纸质。', '入宫前的行囊', '待证'); if (state.origin === 'canal') addClue('origin-watermark', '北渠水印', '家里的旧船票上印着一条小水道。你从小走这条路，知道怎么绕开巡船。', '入宫前的行囊', '待证'); if (state.origin === 'inner') addRumor('新来的这一个，走路像认得宫门。', '内廷旧役');
}
function next(scene) { state.eventModal.nextScene = scene; }
function canWitness(){return npcAlive('ji')&&!state.flags.detained}
function hasPassage(){return hasClue('unmarked-boat')||state.origin==='canal'}
function hasShipRecord(){
 return hasClue('three-pages')||hasClue('wood-pair')||(hasClue('salt-ash')&&(hasClue('paper-fiber')||state.origin==='scribe'));
}
function hasShipWitness(){return hasClue('shore-voice')||(hasClue('bitter-salve')&&canWitness())}
function canProve(){return hasShipRecord()&&hasShipWitness()}
function missingProof(){
 if(!hasShipRecord())return hasShipWitness()?'还缺能核对船号的凭据':'既缺船号凭据，也缺认船的人';
 return '还缺个认得这条船的人';
}
function canSail(){ return hasClue('unmarked-boat')||state.origin==='canal'|| state.trust.qiu>0 || hasClue('lotus-seed'); }
function finalRoute(){
 if(state.flags.public) return 'witness';
 if(state.flags.luoAlly)return 'ferry';
 return 'seal';
}
function canPetition(){return state.evidence>=35||state.leverage>=25}
function canClearKeeper(){return hasClue('duplicate-key')||hasClue('seal-rubbing')}
function endangeredClerk(){return !state.flags.luoProtected&&hasClue('keeper-stamp')&&!canPetition()}
function canKeepCopy(){return state.flags.signed||state.leverage>=30||(state.origin==='inner'&&state.leverage>=20)}
function doctorInDanger(){return state.flags.detained&&!state.flags.bail}
function actionHint(i){
 const key=state.scene,action=SCENES[key].actions[i];
 if(key==='ledger'&&i===1&&hasClue('alias-card'))return '用你的旧工号查出失踪的三页账。';
 if(key==='rain-platform'&&i===2)return state.flags.bail?'她会被捕。旧保书能保她活命。':'她会被捕。天亮前不救就来不及了。';
 if(key==='water-gate'){
  if(i===0){
   if(canProve())return '有凭据也有人认船，能证明船没沉。';
   const wood=state.life?.night&&hasClue('wood')&&state.actionPoints>0&&!nodeExplored(key,'wood');
   if(wood){
    const f=state.life.flags;
    const record=hasShipRecord()||f.sealProof||f.printProof&&(!f.trail||f.warrant);
    const voice=hasShipWitness()||f.kinVoice||f.bowl||f.riverWitness;
    if(record&&voice)return '还不能证明。先点探查，比对指印。';
   }
   return missingProof()+'，只能报疑点。';
  }
  if(i===1)return hasPassage()?'已有出路。答应替他送信，就能订位。':canSail()?'能订船位，须替他送信出城。':'没人接应，订不到船还会惹人注意。';
 }
 if(key==='archive-vault'&&i===1&&hasClue('landed-child'))return '对照棺中孩子的证词，查你的乳名。';
 if(key==='council'){
  if(i===1&&state.flags.detained)return state.flags.bail?'去南埠救医女。她已有保书保命。':'去南埠截囚车，还有机会救医女。';
  if(i===1)return hasPassage()?'去南埠登船，罗绾青替你藏证。':'可到南埠，没船位仍难出城。';
  if(i===3)return '带签名去掌钥房，能保严无咎的命。';
 }
 if(key==='ferry'){
   if(i===0)return !hasPassage()?'缺船位，硬闯会让邱照野送命。':state.debt>=35?'能出城，得做三年工还债。':'水路已通，能避开巡船。';
   if(i===1&&state.flags.detained)return '拿路引换她出囚车，你留在岸上。';
   if(i===2)return hasClue('lotus-seed')?'凭莲子暗号取出私库收条。':'没有收条，只能靠他哥哥的口供。';
 }
 if(key==='witness'){
  if(i===0&&!hasClue('chain-proof'))return '没能证明船还在，只能先录口供。';
  if(i===2){
   if(endangeredClerk())return '缺页案已报官。没人签字，罗绾青会死。';
   return canPetition()?'官员肯签名，能让案子重审。':'证据不足，恐怕没人肯签。';
  }
 }
 if(key==='seal'){
  if(i===0&&state.flags.rongWrit)return '你曾为她担保，她会丢差事，能免死。';
  if(i===1){
   if(canClearKeeper())return '有证据，能逼他说出另一位持钥人。';
   return state.flags.signed?'三家签过名，能保住他的命。':'没人作保，他会独自抵命。';
  }
  if(i===2)return canKeepCopy()?'你有本钱留下账本，替北渠讨粮。':'没人撑腰，拿不走账本，自己也得留下。';
 }
 return action.copy;
}
function resolveEnding(kind){
 const proof=hasClue('chain-proof'), hidden=proof&&hasClue('third-voice')&&hasClue('duplicate-key');
 const boat=hasPassage();
 const protectedByCourt=canKeepCopy();
 const exposed=state.heat>=65 && state.calm<60;
 const lostDoctor=doctorInDanger() && !['mercy','exchange'].includes(kind);
 const lostQiu=kind==='leave'&&!boat;
 const lostYan=kind==='return'&&!canClearKeeper()&&!state.flags.signed;
 const lostLuo=kind==='share'&&endangeredClerk();
 const spared=kind==='blame'&&state.flags.rongWrit;
 const doomed=kind==='blame'&&!spared;
 const fates={
  rong:kind==='sisters'?'拆袖认下诱供的罪，三年后出狱，回北渠教孩子识字':kind==='keeper'?'在镜廊重录供词，交还了铜钥':spared?'凭旧日保状改判罢职，在北渠代写家信':doomed?'秋后问斩，旧钥随她入土':kind==='testify'?'拆开衣袖交出账页，革职后留下作证':kind==='confess'?'连夜出宫，带走了旧钥':'交出引路簿，调离霜渠门',
  luo:lostLuo?'缺页案无人作保，秋后问斩，针线篓送还母亲':kind==='exchange'?'因伪造调令革职，和母亲在城外开了间缝补铺':state.flags.luoAlly?'携抄本藏入北渠，替母亲销了空印':proof?'带母亲复核旧账，免去连坐':'被停职查账，母亲获准回乡',
  yan:lostYan?'独认私放粮船之罪，次年问斩，弟弟收殓':kind==='keeper'?'复用严渡旧名，以封门之罪自请去边关服刑':kind==='return'?(canClearKeeper()?'交出钥匙，向刑部指认私库管事':'三家共同作保，免死发配'):kind==='bargain'&&protectedByCourt?'交出备用账本，退守外门':'封门旧事入卷，候审',
  ji:kind==='exchange'?'囚车中脱身，以桑禾的名字重开药铺':kind==='mercy'?'持路引出城，在北渠开了药铺':lostDoctor?'死于军医署狱中，留下半张药方':state.flags.bail&&state.flags.detained?'保医帖送到狱门，桑禾获释，回到和春坊':relationFor('ji').protection?'以本名出庭，领回了药箱':'离开听雨台，回乡行医',
  qiu:kind==='turn'?'陪兄长上堂作证，被削去军籍':lostQiu?'替你挡下巡船，死于乱箭':state.scene==='ferry'?'带兄长渡过南埠':'留在北水门等兄长的回信'
 };
 const lost={rong:doomed,ji:lostDoctor,qiu:lostQiu,yan:lostYan,luo:lostLuo};
 for(const [id,fate] of Object.entries(fates))setNpcFate(id,fate,!lost[id]);
 const wasDetained=!!state.flags.detained;
 state.flags.detained=false;
 const turningPoint={
  sisters:'容砚秋把针递到你左手。“当年她临死，托我缝进去两个名字。我一直以为另一个是我。”',
  exchange:'罗绾青把母亲按过手印的白纸铺开，照着押票写了一份假调令。“娘，这回算我欠您的。”',
  keeper:'“严渡。”听见这个名字，他把钥匙插回锁里。门外有人敲了三下，他的手就抖了三下。',
  testify:'容砚秋低头咬断丝线。那张薄纸落下来，满朝的人都在等你先去捡。',
  confess:'你捡起半截笔，照着姐姐的手势，一笔一笔写下了自己的名字。容砚秋忽然不敢看你了。',
  share:'你将白纸送到第一排。有人缩回了手。你便把印泥也送了过去。',
  leave:boat?'邱照野抬手遮住船灯。你踩上跳板时，背后传来开城的鼓声。':'你刚踩上跳板，巡船便横了过来。邱照野喊了一声：“趴下！”',
  mercy:hasClue('burned-prescription')?'邱照野把路引塞给押差，又解下腰间那柄刀。等囚车的锁开了，他才松手。':'你把路引塞进季沉香的药箱。她想递给你什么，船已经动了。',
  turn:'邱照野把桨递给你。船头转过来，他对舱底喊：“哥，咱们也该回去了。”',
  blame:spared?'印落下去，书吏却将你从前递的保状铺在旁边。“一只手，两种说法。劳驾，把这两笔都念念。”':'印落下去，容砚秋只问了一句：“明早领新人的差事，交给谁了？”',
  return:'你把印推了回去。严无咎研了许久的墨，写下的第一个字是严。',
  bargain:'你抽走备用账本，留下了空纸。严无咎没有拦你，只叫人关了外头那扇门。'
 }[kind];
 const outcome={
  sisters:['同船姊妹','纸上写着你的旧户名，旁边一行小字，“此女在岸”。那年姐姐把你从死册上划掉，才被人栽上代写沉船单的罪。今日，你替她划掉了那桩罪。'],
  exchange:['改道的囚车','囚车拐进织造院。季沉香跳下来，替罗绾青缝好方才刺破的手指。天明，三个人在一张空印背面，各写了一遍真名。'],
  keeper:['开闸人','严无咎写下当年封门的经过，亲手打开了水门。一个瘸腿的船工摘下斗笠，叫了声哥。严渡跪在泥里。这些年，他弟弟每逢初一都来敲门，今夜头一次等到了开门。'],

  testify:hidden?['两份名单','你认出了帘后那位倒着报数的记账人，叫她拿出私藏的第二把钥匙。她伸出左手，袖上露出太后私库的印。她交出的两本账上，同样四十七个人，一本说他们随船淹死了，一本却天天给他们发工钱。']:proof?['开仓日','你摊平了袖里的纸。船号和证人的供词一一相合。三日后北渠开仓，第一斗米供在了姐姐坟前。']:['迟来的证人','袖中那页没有船印。刑部只肯收下口供。你搬去容砚秋隔壁，陪她把往年来过门的船一条条画出来。'],
  confess:['代笔人','你照着姐姐的笔迹认了罪。容砚秋从门下塞进一张纸，背面写着她的真名。她在纸上认了诱你作假证的罪。有了这张纸，你就能翻供。'],
  share:canPetition()?['百官同押','第一个按指印的是个领过赈粮的小吏。等纸传到帘后，已经没有地方再添一个假名字。']:['空白的供纸',lostLuo?'纸传了一圈，只留下你报案时按的红指印。秋后，罗母来取女儿的遗物。她把那张纸折成三角，问你：“她也这么折，对么？”':'空白的纸传了一圈，原样回来。你拿它包住断笔，回乡做了替人写状子的先生。'],
  leave:!boat?['渡口失约','巡船横在河心。邱照野推你上岸，自己却没能躲过那阵箭雨。天亮时，你在芦苇里拾回半截船桨。']:state.debt>=35?['渡资','船过第三道闸，有人来讨旧债。你用三年抄账工钱赎了身。下船那日，姐姐的名字已经刻上了北渠碑。']:['不挂旗的船','你把宫牌扔进江心。邱家兄弟分了一只碗给你。粥还有点烫，岸上的宫灯却已看不见了。'],
  mercy:['一纸还乡','日出时，季沉香从船窗伸出一只手，腕上系着一截红绳。入冬，你接到了她寄来的第一包药。'],
  turn:hasClue('lotus-seed')?['莲子开花','邱家兄弟对上了莲子里的暗号，私库的收条就藏在船板下。天亮，兄弟俩并肩走进刑部。']:['孤证','兄长上了岸，却拿不出接船的密信。邱照野解下佩刀，替哥哥担保。两个人从此都没再领过军饷。'],
  blame:spared?['一只手的两笔','你在堂下站了一整日，终于撤回后写的供状。容砚秋免死罢职。出了宫门，她朝前走了两步，又站住。你们都等着对方先走。']:['引路人的尽头','印泥还湿，容砚秋先向你行了个礼。“这条路，我熟。”那天起，霜渠门再没人替新来的姑娘提灯。'],
  return:canClearKeeper()?['两把钥匙','你拿出手里的物证。严无咎终于写下另一位持钥人，太后私库的管事。当年那道封门令，从此有了落款。']:['守门人',lostYan?'严无咎独自认了罪。来年开春，水门边多了一座新坟。有人在墓碑背面刻了个渡字，正朝着家乡。':'严无咎独自认下封门的罪。三家的签名保住了他的命。发配那天，弟弟摇着小船，一路送他过了三道闸。'],
  bargain:protectedByCourt?['三方欠你','三家都来向你讨备用账本。你只开了一个价，补足北渠那个月的口粮。新米运到那天，你亲自在仓门口过的秤。']:['一纸空印','你还没走出掌钥房，备用账本就被收走。没有人替你作保，你只得留在库里，抄完三年的账。']
 }[kind];
 const [title,body]=outcome;
 const wished=state.goal==='truth'?['同船姊妹','两份名单','开仓日','莲子开花','两把钥匙','百官同押'].includes(title)
 :state.goal==='escape'?['不挂旗的船','渡资'].includes(title):['三方欠你','百官同押'].includes(title);
 const wish=state.life?.easy?'':GOALS[state.goal].label+' · '+(wished?'如愿':'未遂');
 if(state.life?.night){
  settleCrossing();
  state.life.promiseEnd=closePromise(kind);
 }
 state.ending={title,body,wish,turningPoint,wasDetained,type:SCENES[state.scene].label.split(' · ')[1]+'终章',hook:lostDoctor?'季沉香没等到救她的人，死在了军医署的牢里。':'',next:exposed?'沿途耳目记下你的行踪，家门外多了一班守卫。':'追查你下落的公文，止在了宫门里。'};
 if(state.life&&typeof familyEnding==='function')state.ending.hook+=familyEnding();
 if(state.life?.loves)for(const id of Object.keys(state.life.loves))state.ending.hook+=loveAfter(id,null);
 next('ending');
}
