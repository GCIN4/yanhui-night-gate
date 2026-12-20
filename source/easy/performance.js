// Keep the initial encounter ambiguous. The story supplies the expression at each beat.
const outerPortraits = new Set(['mei','bo','du','pei','xu','shao','wen','shen','lu','he']);
// The standalone build lists only completed portraits. A source checkout can
// preview new artwork directly before its first build.
const datePortraits=new Set((globalThis.document?.head?.dataset?.datePortraits??'lu shen he du pei yan bo wen qiu').split(' ').filter(Boolean));
const datePreviews=new Map();
function hasPerformance(id) {
  return mainCast.includes(id) || outerPortraits.has(id);
}
function useDatePose(id,mood){
  if(!datePortraits.has(id)||!state.started||atTitle||!state.life?.easy||!inLife())return false;
  const c=state.life,scene=c.result?.together;
  const inviting=c.open==='love:'+id,visiting=c.open==='intimate:'+id;
  const meeting=c.open==='encounter:'+id||c.result&&c.previous?.key==='encounter:'+id;
  if(scene?scene.id!==id:!inviting&&!visiting&&!meeting)return false;
  if(mood==='guarded'||!loveOpen(id)||romanceRead(id).tension||
     secretPairs().some(pair=>pair.hurt===id||pair.first===id&&pair.waiting))return false;
  // Only the choice screen is a possible confrontation. The next journey
  // unlocking during an affectionate reply must not change the current shot.
  if(inviting&&!scene&&romanceJourneyReady(id,'friction'))return false;
  if(scene||visiting||isLover(id)&&intimacy(id)>=4)return true;
  // Warm the image for this invitation only, never for the whole roster.
  if(inviting&&!datePreviews.has(id)&&typeof Image!=='undefined'&&!globalThis.navigator?.connection?.saveData){
    const preview=new Image();
    if(datePreviews.size>=2)datePreviews.delete(datePreviews.keys().next().value);
    preview.decoding='async';preview.fetchPriority='low';
    datePreviews.set(id,preview);
    preview.onerror=()=>datePortraits.delete(id);
    preview.src='assets/dates/'+id+'.webp';
  }
  return false;
}
function performanceSrc(id, mood) {
  const x=state.life?.result?.together;
  if(x?.id===id&&dateAtHome(id)&&mood!=='guarded'&&!atTitle){
    if(x.flirt)return 'assets/'+(x.branch===0?'embrace':'night')+'/'+id+'.webp';
    if(x.homeDate!=null||['secret','reply','closing','end'].includes(x.phase))return 'assets/home/'+id+'.webp';
  }
  if(useDatePose(id,mood))return 'assets/dates/'+id+'.webp';
  const expression=['rong','luo','ji'].includes(id)&&['guarded','warm'].includes(mood)?'-'+mood:'';
  return 'assets/distinct/'+id+expression+'.webp';
}

// Use a second native dialog so zoom never destroys the active sheet or its scroll position.
(() => {
 const folio=document.getElementById('folio');
 // An interrupted image transfer must not leave a broken face on stage.
 document.addEventListener('error',event=>{
  const img=event.target;
  if(img.tagName!=='IMG')return;
  const match=/^assets\/(?:dates|home|night|embrace)\/([a-z]+)\.webp$/.exec(img.getAttribute('src')||'');
  if(!match)return;
  datePortraits.delete(match[1]);
  const stage=img.closest('#stage');
  const fallback='assets/distinct/'+match[1]+'.webp';
  if(stage)stage.dataset.look=fallback;
  img.src=fallback;
 },true);
 const detail=document.createElement('dialog');
 detail.className='art-view';
 detail.setAttribute('aria-label','查看人物立绘');
 detail.innerHTML='<button class="art-dismiss" aria-label="关闭立绘" autofocus>×</button><button class="art-zoom" aria-label="放大立绘" aria-pressed="false"></button>';
 const image=new Image(), zoom=detail.querySelector('.art-zoom');
 function enlarge(on){
  zoom.setAttribute('aria-pressed',String(on));
  zoom.setAttribute('aria-label',on?'恢复完整立绘':'放大立绘');
 }
 zoom.onclick=()=>enlarge(zoom.getAttribute('aria-pressed')!=='true');
 detail.querySelector('.art-dismiss').onclick=()=>detail.close();
 detail.addEventListener('click',event=>{if(event.target===detail)detail.close()});
 detail.addEventListener('close',()=>{if(!detail.open){image.remove();image.removeAttribute('src');enlarge(false)}});
 document.body.append(detail);
 folio.addEventListener('click',e=>{
   const item=e.target.closest('[data-illustration]');
   if(!item||detail.open)return;
   const id=item.dataset.illustration;
   if(!Object.hasOwn(dateFlirts,id))return;
   image.src='assets/embrace/'+id+'.webp';image.alt=correspondents[id][0]+'的夜话';
   zoom.append(image);detail.showModal();
 });
 new MutationObserver(()=>{
  for(const portrait of folio.querySelectorAll('.profile > img:not([hidden])')){
   const open=document.createElement('button');
   open.className='art-open';
   const name=portrait.alt||folio.querySelector('#caption')?.textContent||'人物';
   open.setAttribute('aria-label','查看'+name+'立绘');
   open.setAttribute('aria-haspopup','dialog');
   portrait.replaceWith(open);
   open.append(portrait);
   open.onclick=()=>{
    image.alt=name;
    image.src=portrait.currentSrc||portrait.src;
    zoom.append(image);
    detail.showModal();
   };
   portrait.addEventListener('error',()=>{open.disabled=true});
  }
 }).observe(folio,{childList:true,subtree:true});
})();
