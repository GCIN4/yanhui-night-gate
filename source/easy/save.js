function loadState(serialized) { try {
 const raw=JSON.parse(serialized??(localStorage.getItem('yanhui-easy-rebuild-v4')||localStorage.getItem('yanhui-easy-rebuild-v3')||'null'));
 if (![3, 4].includes(raw?.version) || (raw.started && !Object.hasOwn(SCENES,raw.scene) && !(raw.scene==='ending' && raw.ending))) return baseState(); const fresh = baseState(); const merged = { ...fresh, ...raw, version: 4, actionPoints: typeof raw.actionPoints === 'number' ? raw.actionPoints : fresh.actionPoints, maxActionPoints: Math.max(2, Number(raw.maxActionPoints) || fresh.maxActionPoints), exploredNodes: Array.isArray(raw.exploredNodes) ? raw.exploredNodes : [], alive: { ...fresh.alive, ...(raw.alive || {}) }, fates: raw.fates || {}, history: raw.history || [], lastImpact: raw.lastImpact || null, relations: { ...(raw.relations || {}) }, explored: Array.isArray(raw.explored) ? raw.explored : [] }; for (const n of NPCS) { merged.relations[n.id] = { ...RELATION_DEFAULT(), ...(raw.relations?.[n.id] || {}) }; if (!raw.relations?.[n.id]?.trust && typeof raw.trust?.[n.id] === 'number') merged.relations[n.id].trust = raw.trust[n.id]; merged.trust[n.id] = merged.relations[n.id].trust; } if (merged.scene!=='ending' && !merged.ending && merged.alive.ji===false && merged.fates.ji?.includes('等候发落')) {
 merged.alive.ji=true;merged.flags.detained=true;
 }
 // Older saves and bookmarks embedded the removed pledge in their ending text.
 delete merged.limit;
 const ending=merged.ending;
 if(typeof ending?.hook==='string'){
  ending.hook=ending.hook.replace(/^你(?:破了|守住了)入宫时的誓(?:言「[^」]+」。|。夜门牌上，多了一枚洗不掉的红指印。|。姐姐的旧门牌，终于可以收起来了。)/,'');
 }
 if(typeof ending?.next==='string')ending.next=ending.next.replace(/你违背了不沾人命的誓言。$/,'');
 if(merged.life){
   const c=merged.life;
   c.weave??=c.easy?2:0;c.registered??=!!c.job;c.pendingHearings??=[];c.arcs??={};c.reckon??={};c.flags??={};c.flags.knownPrint??=(c.flags.printProof||c.flags.kinVoice||c.flags.soldPrint||c.journal?.some(j=>j.title?.includes('谁领了姐姐的月钱')))?1:0;if(!c.flags.deferredLedger&&(c.flags.stain||c.flags.trail||c.flags.ownPrint))c.flags.openingChecked=1;
   c.letters??={};c.acted??={};c.futures??={};c.flags??={};c.hearing??=null;
   if(c.open?.startsWith('future:'))c.open=null;
   if(typeof migrateRomance==='function')migrateRomance(c);
   if(typeof normaliseFamily==='function')normaliseFamily(c);
   if(typeof migrateAuthority==='function')migrateAuthority(c);
 }
 merged.maxTurns = Math.max(7, Number(raw.maxTurns) || 7); return merged; } catch { return baseState(); } }
let storageFailed = false;
function saveState() {
  try { localStorage.setItem('yanhui-easy-rebuild-v4', JSON.stringify(state)); storageFailed = false; }
  catch { storageFailed = true; }
}
function endedTitles() {
  try { const a = JSON.parse(localStorage.getItem('yanhui-easy-endings')); return Array.isArray(a) ? a : []; } catch {return [];}
}
function rememberEnding() {
  try { localStorage.setItem('yanhui-easy-endings', JSON.stringify([...new Set([...endedTitles(),state.ending.title])])); }
  catch { storageFailed=true; }
}

// These copies are independent of the automatic save and the ending collection.
const bookmarkSlots=[1,2,3];
const bookmarkKey=i=>'yanhui-easy-bookmark-'+i;
function readBookmark(i){
 if(!bookmarkSlots.includes(i))return null;
 try{
  const raw=localStorage.getItem(bookmarkKey(i));
  if(!raw)return null;
  const data=loadState(raw);
  return data.started?data:null;
 }catch{return null}
}
function writeBookmark(i){
 if(!bookmarkSlots.includes(i)||!state.started)return false;
 try{
  const entry=JSON.stringify(state);
  localStorage.setItem(bookmarkKey(i),entry);
  return localStorage.getItem(bookmarkKey(i))===entry;
 }catch{return false}
}
