// Keep the initial encounter ambiguous. The story supplies the expression at each beat.
const outerPortraits = new Set(['mei','bo','du','pei','xu','shao','wen','shen','lu','he']);
function hasPerformance(id) {
  return mainCast.includes(id) || outerPortraits.has(id);
}
function performanceSrc(id, mood) {
  const expression=!outerPortraits.has(id)&&['guarded','warm'].includes(mood)?'-'+mood:'';
  return 'assets/distinct/'+id+expression+'.webp';
}

// Use a second native dialog so zoom never destroys the active sheet or its scroll position.
(() => {
 const folio=document.getElementById('folio');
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
