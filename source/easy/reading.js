// 阅读、抉择、查阅共用原来的按钮及存档。只在卷页换页时排版。
;(() => {
 const book=document.querySelector('#folio');
 const main=document.querySelector('#app');
 const stageEl=document.querySelector('#stage');
 const make=(tag,cls,text)=>{
  const el=document.createElement(tag);
  el.className=cls;
  if(text!==undefined)el.textContent=text;
  return el;
 };
 const savedPositions=new Map();
 let lastPage='',lastTrigger=null,resize,cleanup;
 const nums='一二三四五六七八九十';
 function values(list,cls='figures'){
  const dl=make('dl',cls);
  for(const [name,value,tone] of list){
   const cell=make('div',tone||'');
   cell.append(make('dt','',name),make('dd','',value));
   dl.append(cell);
  }
  return dl;
 }
 function stats(c){
  const max=c.perks.nerve?8:6;
  const pressure=['怀疑度',c.watch+' / '+max,c.watch>=max-1?'danger':''];
  return {pressure,max};
 }
 function career(body,c){
  const j=working(),o=offices[c.job],{pressure,max}=stats(c);
  const heading=body.querySelector(':scope > h3');
  const [goal,old]=body.querySelectorAll(':scope > p');
  if(!heading||!goal||!old?.querySelector('br'))return;
  heading.textContent=state.name;
  heading.append(make('strong','purse',c.money+' 钱'));
  const grid=values([['当差次数',shiftsDone(j)+' 次'],[o.art,j.skill],['上司认可',c.standing],['街坊支持',c.people],['查案进度',c.trace],pressure]);
  old.replaceWith(grid);
  const promotion=make('section','promotion');
  promotion.append(make('strong','',j.level===3?'已任本署最高职务':'下次升职　'+o.titles[j.level+1]));
  if(j.level<3){
   const gaps=appointment(c.job);
   const items=make('div','requirements');
   items.append(make('span','',gaps.length?'升职还差什么':'已满足晋升条件'));
   for(const gap of gaps)items.append(make('b','',gap.replace('手艺',o.art)));
   promotion.append(items);
  }
  goal.replaceWith(promotion);
  const note=body.querySelector(':scope > small');
  if(note&&c.watch>=max-1)note.prepend(make('strong','danger',c.watch>=max?'已经有人盯上你了。':'再涨 1 点就会被查。'));
  const sections=[...body.querySelectorAll(':scope > h4')];
  for(const title of sections){
   const details=make('details','records');
   details.append(make('summary','',title.textContent));
   while(title.nextElementSibling?.matches('p'))details.append(title.nextElementSibling);
   title.replaceWith(details);
  }
 }
 // 地标与清单共用同一颗原生按钮，保留禁用、剧情入口和行动结算。
 // 上方为牌匾中心，下方为门、塔、船埠等画上实点，按原画百分比定位。
 const pins={
  court:[28,10.7,37,21], study:[77,14,76,28], paper:[19,31.5,26,40.5],
  garden:[61,34.5,65,44], market:[30,53,32,62.5],tower:[80.5,54,79,64],
  wharf:[20,71.5,41,89], reed:[79,77.5,67,89]
 };
 const inscriptions={
  court:'M2 19h20M4 16h16M7 16V9m5 7V9m5 7V9M3 9h18c-4 0-8-3-9-6C10 6 7 8 3 9Zm-1-2 1 2m19-2-1 2',
  study:'M3 5q4-2 9 1 4-3 9-1v13q-5-1-9 2-4-3-9-2ZM12 6v14M6 9h3m-3 3h3m6-3h3m-3 3h3',
  paper:'M5 19C11 10 19 2 21 3s-4 8-16 16ZM14 10C2 2 1 13 7 13s12-6 13 2-12 2-9 6M17 7l2-2',
  garden:'M12 21v-9Q3 12 3 4q10 0 9 8m0 5q0-11 10-10 0 9-10 10ZM5 20q7-1 14 0',
  market:'M4 4h16l2 6q-2 4-5 0-2 4-5 0-2 4-5 0-3 4-5 0ZM4 12v8h16v-8M9 20v-6h6v6M8 5 7 9m9-4 1 4',
  tower:'M12 2v3m-7 4 7-4 7 4H5Zm2 1v3m5-3v3m5-3v3M3 15l4-2h10l4 2H3Zm4 1v4m10-4v4M4 21h16',
  wharf:'M2 14q10 2 20-1l-5 5H6Zm4 0 2-6h7l3 6M11 8v6M3 20q3-2 6 0t6 0 6 0M13 6V3l5 1-5 2',
  reed:'M2 20q4-2 8 0t8 0M11 19 8 6M6 3q4 1 3 5-3-1-3-5Zm8 15 4-11m0 0q0-4 3-5 0 4-3 5ZM11 17q-2-6-8-6l5 5m7 2 6-6'
 };
 function goldThreads(chart,rows){
  const marks=make('div','map-thread');
  marks.setAttribute('aria-hidden','true');
  for(const row of rows){
   const id=row.dataset.key.slice(5);
   const [x,y,u,v]=pins[id];
   const thread=make('span','thread-'+id);
   thread.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M'+x+' '+y+'L'+u+' '+v+'"/></svg>';
   const pin=make('i','');
   pin.style.left=u+'%';pin.style.top=v+'%';thread.append(pin);
   marks.append(thread);
  }
  chart.append(marks);
 }
 function inspectMap(map,trigger){
  const viewer=make('dialog','map-viewer');
  viewer.setAttribute('aria-label','宫城全图');
  const frame=make('div','view-scroll'),bar=make('div','view-bar');
  const art=map.cloneNode(false),zoom=make('button','zoom-map','放大'),back=make('button','return-map','返回地图');
  art.className='full-chart';art.alt='北面有宫殿，南面是河埠，东岸有更楼和芦汀。';art.draggable=false;
  frame.tabIndex=0;frame.append(art);
  bar.append(make('strong','','宫城全图'),zoom,back);
  viewer.append(bar,frame);
  document.body.append(viewer);
  let large=false,drag;
  const scale=(x=.5,y=.5)=>{
   large=!large;
   frame.classList.toggle('zoomed',large);
   zoom.textContent=large?'全图':'放大';
   zoom.setAttribute('aria-pressed',String(large));
   if(large){
    frame.scrollLeft=x*art.clientWidth-frame.clientWidth/2;
    frame.scrollTop=y*art.clientHeight-frame.clientHeight/2;
   }
  };
  zoom.onclick=()=>scale();
  art.onclick=e=>{
   if(large)return;
   const rect=art.getBoundingClientRect();
   scale((e.clientX-rect.x)/rect.width,(e.clientY-rect.y)/rect.height);
  };
  frame.onpointerdown=e=>{
   if(e.pointerType!=='mouse'||!large)return;
   drag=[e.clientX+frame.scrollLeft,e.clientY+frame.scrollTop];
   frame.setPointerCapture(e.pointerId);
  };
  frame.onpointermove=e=>{if(drag){frame.scrollLeft=drag[0]-e.clientX;frame.scrollTop=drag[1]-e.clientY}};
  frame.onlostpointercapture=()=>{drag=null};
  back.onclick=()=>viewer.close();
  viewer.onclose=()=>{viewer.remove();if(trigger.isConnected)trigger.focus({preventScroll:true})};
  viewer.showModal();zoom.focus();
 }
 let listMode=false,returnToChart=null;
 function atlas(body,c){
  const rows=[...body.querySelectorAll('[data-key^="site:"]')];
  if(rows.some(row=>!pins[row.dataset.key.slice(5)]))return;
  const chart=make('div','city-chart'),side=make('section','route-book');
  const cap=book.querySelector('.cap'),toggle=make('button','chart-switch');
  const map=make('img','city-ink');
  map.alt='';map.src='assets/unified/city-map.webp';
  chart.append(map);
  goldThreads(chart,rows);
  const inspect=make('button','open-map-art','赏图');
  inspect.type='button';
  inspect.onclick=()=>inspectMap(map,inspect);
  cap.querySelector('.x').before(inspect);
  const wide=matchMedia('(min-width:721px) and (orientation:landscape) and (min-height:610px)');
  const preview=make('aside','place-preview');
  const view=make('img',''),name=make('h3',''),detail=make('p',''),offer=make('small','');
  view.alt='';
  const light=make('img','painting-light'),art=make('div','site-painting');
  light.alt='';art.append(view,light);
  preview.append(art,name,detail,offer);
  let open=0;
  function showPlace(row){
   if(!wide.matches)return;
   const id=row.dataset.key.slice(5),v=venues[id];
   chart.querySelector('.previewed')?.classList.remove('previewed');
   row.classList.add('previewed');
   view.src=backdrops[v[1]];
   chart.dataset.lit=id;
   const plate=preview.querySelector('.painting-light');
   plate.src=view.src.replace('/generated/scenes/','/light/');
   name.textContent=row.querySelector('span').firstChild.textContent;
   detail.textContent=siteTasks[id][1];
   offer.textContent=row.querySelector('small').textContent;
  }
  for(const row of rows){
   const id=row.dataset.key.slice(5),v=venues[id],[x,y]=pins[id];
   const active=[1,2].includes(c.places[id]);
   if(active)open++;
   const label=make('strong','place-pin',v[0]);
   const sign=make('i','place-sign');
   sign.setAttribute('aria-hidden','true');
   sign.innerHTML='<svg viewBox="0 0 24 24"><path d="'+inscriptions[id]+'"/></svg>';
   label.prepend(sign);
   label.append(make('small','',siteTask(id)));
   row.classList.toggle('trace-open',active);
   row.style.setProperty('--east',x+'%');row.style.setProperty('--south',y+'%');
   const title=row.querySelector('span').firstChild.textContent;
   const hint=row.querySelector('small').textContent;
   row.setAttribute('aria-label',title+'，'+hint);
   row.onpointerenter=()=>showPlace(row);
   row.onfocus=()=>showPlace(row);
   row.append(label);
   chart.append(row);
   if(active)chart.querySelector('.thread-'+id).classList.add('has-trace');
  }
  const pending=body.querySelectorAll('[data-key^="thread:"],[data-key^="passage:"]');
  const note=make('div','route-note');
  note.append(make('strong','',dateName(c.s)+'　余 '+(4-c.used)+' 次'),
    make('small','',open?'朱签 · 尚未查清':''));
  side.append(note,preview);
  showPlace(rows.find(r=>r.classList.contains('trace-open'))||rows[0]);
  if(pending.length){
   side.append(make('h4','route-heading','待办 · '+pending.length),...pending);
  }
  side.append(...body.children);
  body.append(chart,side);
  toggle.type='button';
  cap.querySelector('.x').before(toggle);
  function renderMode(){
   chart.classList.toggle('as-list',listMode);
   toggle.textContent=listMode?'地图':'清单';
   const footer=body.parentElement.querySelector('.more-below');
   if(footer)footer.hidden=true;
   body.scrollTop=0;
  }
  toggle.onclick=()=>{listMode=!listMode;renderMode()};
  map.onerror=()=>{inspect.hidden=true;listMode=true;renderMode();toggle.hidden=true};
  const orient=()=>{if(wide.matches)showPlace(chart.querySelector('.previewed')||rows[0])};
  wide.addEventListener('change',orient);
  chart.dispose=()=>wide.removeEventListener('change',orient);
  renderMode();
 }
 function journal(body){
  let last='',group;
  for(const h of body.querySelectorAll(':scope > h4')){
   const split=h.textContent.indexOf('　');
   if(split<1)continue;
   const stamp=h.textContent.slice(0,split);
   if(stamp!==last){
    group=make('details','records');
    group.open=!last;
    group.append(make('summary','',stamp));
    h.before(group);
    last=stamp;
   }
   h.textContent=h.textContent.slice(split+1);
   const text=h.nextElementSibling,delta=text?.nextElementSibling;
   if(text?.matches('p')&&delta?.matches('small'))group.append(h,text,delta);
  }
 }
 function annotate(page,body,c){
  if(page==='roster'){
   for(const row of body.querySelectorAll('.row[data-key^="person:"]')){
    const span=row.querySelector('span'),lead=span?.firstChild;
    if(lead?.nodeType!==3)continue;
    const [name,job]=lead.data.split('　');
    if(!job)continue;
    lead.replaceWith(make('strong','person-name',name),make('span','person-job',job));
    const text=span.querySelector('small')?.textContent||'';
    if(/有约|有来信|想托/.test(text))row.classList.add('pending-meet');
   }
  }
  if(!c)return;
  if(page==='office')career(body,c);
  if(page==='agenda'){
   const {pressure}=stats(c);
   body.prepend(values([['钱',c.money],['技能点',c.points],pressure],'figures resources'));
  }
  if(page==='atlas')atlas(body,c);
  if(page==='journal')journal(body);
  if(page==='receipt'){
   const delta=body.querySelector(':scope > small');
   if(delta?.textContent.trim()){
    const parts=delta.textContent.trim().split('　').map(s=>s.match(/^(.+?)\s+([+-]\d+)$/));
    if(parts.every(Boolean)){
     const items=parts.map(([,name,n])=>[name,n,(name==='怀疑度'? -n:+n)>0?'gain':'loss']);
     delta.replaceWith(values(items,'changes'));
    }
   }
  }
 }
 function identify(body){
  if(body.querySelector(':scope > .row[data-key^="power:"],:scope > .row[data-key^="court:"]'))return 'court';
  if(body.querySelector('[data-do=life-pick],[data-do=choose]'))return 'choice';
  if(body.querySelector('.consequence'))return 'receipt';
  if(body.querySelector('[data-key=rest],[data-key=work]')&&!body.querySelector('[data-key=skills]'))return 'agenda';
  if(body.querySelector('[data-key=skills]'))return 'office';
  if(body.querySelector('.profile'))return 'profile';
  if(body.querySelector('[data-key^="person:"],[data-key^="love:"]'))return 'roster';
  if(body.querySelector('[data-key=ventures]')&&body.querySelector('[data-key^="site:"]'))return 'atlas';
  if(body.querySelector('[data-key^="invest:"]'))return 'talent';
  if(book.querySelector('.cap h2')?.textContent==='在京手记')return 'journal';
  return 'other';
 }
 function handleOverflow(body,page){
  if(!['court','choice','receipt','agenda','atlas','office','talent','roster','profile'].includes(page))return;
  const paper=body.parentElement, more=make('button','more-below');
  more.type='button';
  more.hidden=true;
  paper.append(more);
  const rows=[...body.querySelectorAll('button.row,button.alt,button.vermilion')];
  const reason=body.querySelector('#vow-reason');
  const lastAnswer=page==='choice'&&rows.filter(r=>r.dataset.do==='life-pick'&&!r.disabled).at(-1);
  function update(){
   if(book.classList.contains('in-scene')){
    const room=innerHeight-paper.offsetHeight;
    const frame=['shao','he'].includes(stageEl.dataset.face)?1.83:2.02;
    stageEl.style.setProperty('--scene-height',Math.max(180,room*frame)+'px');
    paper.classList.toggle('compact',room<104);
   }
   const remaining=body.scrollHeight-body.scrollTop-body.clientHeight;
   const needed=body.scrollHeight-body.clientHeight-(more.hidden?0:more.offsetHeight)>4;
   const next=page==='court'?rows.filter(r=>r.dataset.key?.startsWith('court:')&&r.style.getPropertyValue('--portrait')&&r.getBoundingClientRect().bottom>body.getBoundingClientRect().bottom+1).length:0;
   const below=lastAnswer&&lastAnswer.getBoundingClientRect().bottom>body.getBoundingClientRect().bottom+2;
   const label=next?'还有 '+next+' 人　↓':below?'向下看选项　↓':'向下看更多　↓';
   const text=remaining<=4?'回到开头　↑':label;
   if(more.textContent!==text)more.textContent=text;
   more.hidden=!needed;
  }
  more.onclick=()=>{
   if(body.scrollHeight-body.scrollTop-body.clientHeight<=4){
    body.scrollTo({top:0,behavior:motion?'smooth':'instant'});return;
   }
   const {bottom:edge,top}=body.getBoundingClientRect();
   const first=rows.find(row=>row.getBoundingClientRect().bottom>edge+2);
   // Include the unlock condition when scrolling to the two locked routes.
   const showReason=reason&&first?.getAttribute('aria-describedby')===reason.id&&reason.getBoundingClientRect().top>top+20;
   const offset=first?(showReason?reason:first).getBoundingClientRect().top-top:0;
   body.scrollBy({top:offset>20?Math.min(offset,body.clientHeight*.84):body.clientHeight*.8,behavior:motion?'smooth':'instant'});
  };
  body.addEventListener('scroll',update,{passive:true});
  let frame;
  resize=new ResizeObserver(()=>{
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(update);
  });
  resize.observe(body);resize.observe(paper);
  for(const item of body.querySelectorAll('details,.city-chart,.route-book'))resize.observe(item);
  window.addEventListener('resize',update);
  if(body.querySelector('.list'))resize.observe(body.querySelector('.list'));
  cleanup=()=>{cancelAnimationFrame(frame);body.removeEventListener('scroll',update);window.removeEventListener('resize',update);body.querySelector('.city-chart')?.dispose()};
  update();
 }
 function decorate(){
  resize?.disconnect();cleanup?.();
  const body=book.querySelector('.contents');
  if(!body||!book.open)return;
  const page=identify(body),old=lastPage;
  lastPage=page;
  book.dataset.leaf=page;
  book.classList.toggle('in-scene',page==='choice'||page==='receipt');
  const cap=book.querySelector('.cap');
  if(page==='court'){
   const back=body.querySelector(':scope > .alt[data-key]');
   if(back){back.className='court-back';back.textContent='‹ 返回';cap.prepend(back)}
  }
  const c=inLife()?state.life:null;
  const [type,person]=(page==='choice'?c?.open||'':page==='receipt'?c?.previous?.key||'':'').split(':');
  const theme=['court','love','visit','letter','arc','reckoning','intimate','trouble','errand-trouble','rumor'].includes(type)?personalScenes[person]:null;
  if(type==='love'&&theme&&body.querySelector('.quote .headshot')&&stageEl.dataset.face===person){
   body.parentElement.classList.add('meeting');
   // A status line belongs to the interface, not the speaker's dialogue.
   const p=body.querySelector('.quote p'),line=p?.firstChild;
   if(line?.nodeType===3&&/^亲密度 \d+ · /.test(line.data)&&line.nextSibling?.nodeName==='BR'){
    const status=make('small','meeting-status',line.data);
    line.nextSibling.remove();line.remove();
    p.before(status);
   }
  }
  if(theme){
   book.dataset.tone=person;
   book.style.setProperty('--thread-color',theme[1]);
   book.style.setProperty('--thread-ink',theme[2]);
  }else delete book.dataset.tone;
  if(book.classList.contains('in-scene')){
   if(page==='choice'&&c?.open?.startsWith('site:')){
    const back=cap.querySelector('.x');
    back.textContent='回地图';
    back.setAttribute('aria-label','返回宫城地图');
    back.classList.add('back-map');
    back.onclick=()=>{if(!busy)returnToChart=savedPositions.get('atlas')||{key:c.open,y:0}};
   }
   const when=main.querySelector('header strong')?.textContent;
   const label=theme?theme[0]+'　·　'+when:(when||'');
   if(label)cap.prepend(make('small','scene-time',label));
   for(const [i,row] of body.querySelectorAll('.list .row').entries()){
    const marker=make('i','number',row.disabled?'锁':nums[i]||String(i+1));
    marker.setAttribute('aria-hidden','true');
    row.prepend(marker);
    if(row.disabled){
     const hint=row.querySelector('small');
     if(hint)hint.prepend(make('em','require-label','未满足　'));
    }
   }
  }
  annotate(page,body,c);
  if(page!==old&&lastTrigger){
   const r=book.getBoundingClientRect();
   book.style.setProperty('--origin-x',Math.max(0,Math.min(r.width,lastTrigger.x-r.left))+'px');
   book.style.setProperty('--origin-y',Math.max(0,Math.min(r.height,lastTrigger.y-r.top))+'px');
  }
  handleOverflow(body,page);
  if(page==='atlas'&&returnToChart){
   const saved=returnToChart;
   returnToChart=null;
   const focus=body.querySelector('[data-key="'+saved.key+'"]');
   body.scrollTop=saved.y;body.dispatchEvent(new Event('scroll'));
   focus?.focus({preventScroll:true});
  }
  const back=savedPositions.get(page);
  if(back&&((page==='roster'&&old==='profile')||(page==='office'&&old==='talent')||(page==='talent'&&old==='talent'))){
   body.scrollTop=back.y;body.dispatchEvent(new Event('scroll'));
   const focus=[...body.querySelectorAll('button')].find(row=>row.dataset.key===back.key);
   if(focus&&!focus.disabled)focus.focus({preventScroll:true});
  }
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-do]');
  if(!b)return;
  const r=b.getBoundingClientRect();
  lastTrigger={x:r.left+r.width/2,y:r.top+r.height/2};
  if(book.open&&book.contains(b)&&b.dataset.key){
   savedPositions.set(lastPage,{key:b.dataset.key,y:book.querySelector('.contents')?.scrollTop||0});
  }
 },true);
 book.addEventListener('close',()=>{
  if(book.open)return;
  resize?.disconnect();cleanup?.();savedPositions.clear();lastPage='';lastTrigger=null;
  if(returnToChart&&inLife()&&!state.life.open&&!state.life.result)mapSheet();
  else returnToChart=null;
 });
 new MutationObserver(decorate).observe(book,{childList:true});
 if(book.open)decorate();
})();


/* 轻松版 · 日程与常驻状态。仅装饰已经解锁的场景。 */
;(()=>{
 const root=document.getElementById('app'),folio=document.getElementById('folio');
 const paths={
  romances:'M12 20C9 17 2 13 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 5-7 9-10 12Z M6 9l2 2 3-3',
  map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3z M9 3v15m6-12v15',
  people:'M14 21v-2a6 6 0 0 0-12 0v2M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM16 4a4 4 0 0 1 0 7m1 3q5 1 5 6',
  diary:'M2 4q6-1 10 2 4-3 10-2v15q-6-1-10 2-4-3-10-2ZM12 6v15M5 8l4 1m-4 3 4 1',
  career:'M8 3h8l4 5v13H4V8ZM12 3V1m-4 9h8m-8 4h8m-8 4h4',
  world:'M3 18V6a2 2 0 0 1 4 0v12a2 2 0 1 1-4 0ZM7 6h10M7 18h10m0 0V6a2 2 0 0 1 4 0v12a2 2 0 1 1-4 0Zm-7-8h4m-4 4h3',
  affairs:'M2 5h20v14H2ZM2 6l10 8L22 6M3 18l6-6m6 0 6 6',
  power:'M5 11h14v8H5z M8 11V7a4 4 0 0 1 8 0v4 M3 21h18',
  menu:'M3 5h18v16H3ZM7 2v6m10-6v6M3 10h18M7 14h2m4 0h4m-10 3h2',
  intentions:'M4 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0',
  shift:'M2 8h20L12 2zM3 20h18M5 17h14M7 8v9m5-9v9m5-9v9',
  jobs:'M2 8h20v12H2ZM8 8V5h8v3M2 12l10 2 10-2M12 13v3',
  rest:'M19 15A9 9 0 0 1 9 3a9 9 0 1 0 10 12ZM17 3v6m-3-3h6',
  skip:'M3 12a9 9 0 1 0 3-6M2 3v5h5M12 7v6l4 2',
  companion:'M16 10A6 6 0 1 1 4 10a6 6 0 1 1 12 0ZM14 15l6 6',
  cross:'M4 20V4h11v4m0 8v4ZM9 12h13m-4-4 4 4-4 4'
 };
 function mark(key){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('class','icon');
  const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',paths[key]);svg.append(p);return svg;
 }
 function rename(el,label){
  const wrap=el.querySelector('span')||el;
  const t=[...wrap.childNodes].find(x=>x.nodeType===3&&x.textContent.trim());
  if(t)t.textContent=label;
 }
 function draw(){
  const stage=root.querySelector('.passage:not(.hud)'),c=state.life;
  if(!stage||!c?.easy)return;
  stage.classList.add('hud');
  const nav=stage.querySelector('nav'),verbs=stage.querySelector('.verbs'),career=stage.querySelector('.office-label');
  const primary=verbs.querySelector('.vermilion'),other=verbs.querySelector('.look');
  const regular=nav.querySelector('[data-key=map]');
  if(regular&&typeof affairsSheet==='function'&&!nav.querySelector('[data-key=affairs]')){
   const mail=document.createElement('button');
   mail.type='button';mail.dataset.do='life';mail.dataset.key='affairs';
   nav.querySelector('[data-key=diary]').before(mail);
  }
  const names={romances:'约会',map:'地图',people:'人物志',diary:'手记',career:'履历',world:'来京缘由',affairs:'待办'};
  for(const b of nav.querySelectorAll('button')){
   const k=b.dataset.key;
   if(!names[k])continue;
   b.replaceChildren(mark(k),names[k]);
   if(k==='diary'&&regular)b.setAttribute('aria-label','查案手记');
   if(k==='affairs'&&c.pendingHearings?.length)b.classList.add('hud-new');
  }
  if(!career)return;
  const stamp=root.querySelector('.life-head small');
  if(stamp.textContent.startsWith('这季还能做')){
   const left=Math.max(0,4-c.used);
   stamp.className='hud-count';
   stamp.textContent='剩余 '+left+' 次';
   stamp.setAttribute('aria-label','本季剩余 '+left+' 次行动');
   for(let i=0;i<4;i++){
    const pip=document.createElement('i');if(i<left)pip.className='lit';stamp.append(pip);
   }
  }
  const limit=c.perks.nerve?8:6;
  const status=document.createElement('div');status.className='hud-status';
  career.className='hud-office';career.replaceChildren(mark('career'),(c.court?.rank?courtTitle():officeTitle())+' ›');
  status.append(career);
  for(const [k,n] of [['钱',c.money],['技能点',c.points],['怀疑',c.watch+'/'+limit]]){
   const clickable=k==='技能点'&&regular&&(c.job||c.points);
   const entry=document.createElement(clickable?'button':'span');
   if(clickable){entry.type='button';entry.dataset.do='life';entry.dataset.key='skills'}
   if(k==='怀疑'&&c.watch>=limit-1)entry.className='hud-risk';
   const value=document.createElement('b');value.textContent=n;
   entry.append(k,value);status.append(entry);
  }
  verbs.before(status);
  if(!regular)return;
  const cue=stage.querySelector('.cue'),note=stage.querySelector('blockquote');
  if(c.previous?.key==='shift'&&cue&&note){
   const repeated=note.textContent.match(/本季预计领 (\d+) 钱。$/);
   if(repeated&&cue.textContent.includes('季末预计领 '+repeated[1]+' 钱'))note.textContent=note.textContent.slice(0,-repeated[0].length);
  }
  if(cue&&note&&['下一步','本季安排'].includes(cue.textContent.trim())){
   cue.remove();
   // Only suppress known introductory prompts. Deadlines, rewards and narrative hints remain.
   if(/^(你已经在南埠安顿。想挣钱也能先挑差事。|挑一个人相约，先看看对方愿意做什么。|去码头搬货、找人聊天、当差或查案，随你。|想换个人见，在「约会」里选人。)$/.test(note.textContent.trim()))note.remove();
   else note.classList.add('hud-note');
  }
  // Avoid offering the same destination in both the quick action and the dock.
  if(['romances','people','map'].includes(primary.dataset.key)&&other?.dataset.key==='menu'){
   primary.dataset.key='menu';other.dataset.key='intentions';
  }
  for(const b of [primary,other]){
   if(!b)continue;
   const k=b.dataset.key;
   if(k==='menu'||k==='intentions')rename(b,k==='menu'?'安排日程':'换目标');
   if(k==='shift'&&!b.textContent.includes('次'))b.append(' · 1 次');
  }
 }
 function schedule(){
  const body=folio.querySelector('[data-leaf=agenda] .contents:not(.hud-plan)'),c=state.life;
  if(!body||!c?.easy||!body.querySelector('[data-key=skip]')||!body.querySelector('[data-key=shift]'))return;
  body.classList.add('hud-plan');
  const purpose=body.querySelector(':scope > p');
  if(!c.pendingHearings?.length&&c.intent!=='record')purpose?.remove();
  const labels={affairs:'待办与来信',romances:'约会',map:'出门看地图',people:'拜访朋友',rest:'休息或离宫',world:'来京缘由',intentions:'换目标',cross:'去留与夜审'};
  for(const b of body.querySelectorAll(':scope > .row[data-key]')){
   const k=b.dataset.key;
   if(!paths[k])continue;
   if(labels[k])rename(b,labels[k]);
   b.prepend(mark(k));
   const hint=b.querySelector('small');
   if(k==='power'){
    const detail=hint||document.createElement('small');
    detail.textContent=c.court?.rank?'升职、下令或举荐人选':'拉拢人手，争外院掌事';
    if(!hint)b.querySelector('span').append(detail);
    continue;
   }
   if(k==='shift'){
    // The guest route must open the job picker. A shift would be a no-op here.
    if(!c.job&&lifeReady('job')){
     b.dataset.key='job';rename(b,'选一份官署差事');
     if(hint)hint.textContent='客居抵食宿，入职当差另领工钱';
    }
    continue;
   }
   if(k==='jobs'&&hint?.textContent.startsWith('这季可做'))continue;
   if(k==='jobs'&&!c.job)rename(b,'散工与办差');
   if(k==='skip'&&hint)hint.textContent='先查看影响';
   else if(k==='rest'&&hint)hint.textContent='避盘问、写家书';
   else if(k==='companion'&&hint)hint.textContent='随时能换人';
   else if(k==='cross'&&hint)hint.textContent='先看结局条件';
   else hint?.remove();
  }
  const entries=[...body.querySelectorAll(':scope > .row')].filter(el=>!['power','shift','job'].includes(el.dataset.key));
  if(entries.length%2)entries.at(-1).classList.add('hud-wide');
  else if(entries.length%4===2)entries.slice(-2).forEach(el=>el.classList.add('hud-pair'));
 }
 new MutationObserver(draw).observe(root,{childList:true});
 new MutationObserver(schedule).observe(folio,{childList:true});
 draw();schedule();
})();



// Keep the choice itself in focus. Only edit displayed copy, never the underlying moves.
;(()=>{
 const book=document.getElementById('folio');
 const shorter=new Map(Object.entries({
  '两人确认心意，熟人会知道。':'公开交往',
  '两人确认心意，保留秘密。':'秘密交往',
  '熟人从今天起知道你们的关系。':'公开交往',
  '熟人从今天起知道你们的关系。季末，先前被瞒着的恋人会知道。':'公开交往 · 季末恋人知情',
  '继续暧昧，也能约别人。下回仍可回应心意。':'',
  '以后仍可再约。':'',
  '照常拜访，以后也可重新相约。':'可再约',
  '回应上次谈起的往事，亲密度加 1。':'',
  '亲密度加 1。到 1 后能表明心意。':'',
  '亲密度到 4，愿意说起往事。':'',
  '用 1 次行动，亲密度加 1。':'',
  '亲密度加 1。老地方再见，有四分之一机会被撞见。':'有 1/4 机会被撞见',
  '熟人仍知道你们交往，今后见面会低调些。':'熟人仍知情',
  '两段关系都会收到你的答复。':'',
  '把先前搁下的事说清楚。':'',
  '对方现在就会问你往后如何相处。':'',
  '分别问过每个人，再决定。大家都知道这段关系，外人不会收到消息。':'恋人知情 · 对外保密',
  '对方知道你有恋人。公开露面、坦白或被撞见会泄露私情。':'公开、坦白或被撞见会暴露私情',
  '定下住处，亲密度加 1。满一年且亲密度到 3 可相伴离宫。':'满一年、亲密度达 3 可相伴离宫',
  '结束恋爱和两人的将来之约。':'一并解除相伴之约',
  '先拉近关系，下次再问私事。':'',
  '得到线索，但对方会对你起戒心。':'',
  '用掉一包茶，初次见面就能深交。':'茶叶 × 1',
  '本季结束前要再来一次。':'本季内赴约',
  '最迟下季末再来办，失约会伤感情。':'下季末前赴约',
  '当场办完，交情不如亲自去深。':'',
  '可以继续来往，不能重接旧约。':'旧约不可重接',
  '好感加 1，怀疑度减 2。':'',
  '好感满 4 可请人帮忙。好感减 2，上司认可加 2。':'好感 −2',
  '牵线，增进另一人的好感。':'',
  '能查到一条线索，管事也会开始留意你。':'',
  '花 1 钱，请人帮忙。上司认可额外加 2。':'花 1 钱',
  '能查到一条线索，也会有人盯上你。':'',
  '先帮人解围，赢得信任。':'',
  '留下见闻，日后可以作证。':'',
  '花两钱买线索。':'花 2 钱',
  '得六钱，这处线索就此中断。':'得 6 钱 · 线索中断',
  '怀疑度减 3，免得季末被扣工钱。':'怀疑度 −3',
  '挣 2 钱，街坊也会记得你的好。':'',
  '免费登记客居。零工抵食宿，不领官署工钱，随时能选差事。':'零工抵食宿 · 无官署工钱 · 可随时入职',
  '接着选抄书、分药、点货或点灯。选定后才入职。':'选定差事后入职',
  '先听来龙去脉，不花次数':'查看不耗行动',
  '上次没办完，可以接着做':'可继续',
  '先看价钱，买下才花 1 次行动':'买下耗 1 次行动',
  '先听委托。不占行动，答应或拒绝仍由你。':'不耗行动',
  '不花行动，今天能去做别的事。':'不耗行动',
  '用 1 次行动。办完这件事，旧约了结，不恢复恋爱。':'行动 1 次 · 了结旧约，不复合',
  '一起过季，好感加 1。':'',
  '保留现在的生活。':''
 }));
 function brief(s,type){
  if(type==='first')return '';
  if(type==='love'){
   if(s==='用 1 次行动。普通相见不反复增加亲密度，新的往事和共同经历会推进关系。')return '行动 1 次 · 重复赴约不加亲密度';
   if(s==='用 1 次行动。再认识彼此一面。'||s==='用 1 次行动。说出你自己的想法。'||s==='用 1 次行动。对方会记住这回的做法。'||s==='用 1 次行动。按你愿意的距离相处。')return '行动 1 次';
   if(s==='不花行动，不改变关系。')return '不耗行动 · 关系不变';
   if(s==='用 1 次行动，途中可以暂停。')return '行动 1 次 · 可暂停';
   if(/^和.+一起决定，往后相见还会提起。$/.test(s))return '';
   if(/^先向.+道别，原先的相伴之约也会取消。$/.test(s))return '原相伴之约取消';
  }
  if(type==='work'&&s.endsWith('会更信任你，街坊也愿意帮你。'))return '';
  if(type==='study'&&s.startsWith('手艺加三'))return '花 2 钱 · 手艺 +3';
  if(type==='study'&&s.endsWith('手艺加一，怀疑度减一。'))return '手艺 +1 · 怀疑度 −1';
  if(type==='site'){
   const value=s.match(/(上司认可|街坊支持|查案进度|怀疑度)(加|减) (\d+)/);
   if(value)return '行动 1 次 · '+value[1]+(value[2]==='加'?' +':' −')+value[3];
   if(s.includes('3 钱'))return '行动 1 次 · 得 3 钱';
   if(s.includes('怀疑度降到 0'))return '行动 1 次 · 怀疑度清零';
   if(s.includes('现在没人怀疑你'))return '行动 1 次 · 怀疑度已为零';
  }
  if(type==='intimate'&&s.startsWith('不占行动，不降亲密度'))return '保留邀约';
  if(type==='intimate'&&s.startsWith('不占行动，不改变'))return '维持原关系';
  if(type==='arc'||type==='thread'||type==='letter'){
   // Character stories repeat both a narrative forecast and the game's numerical summary.
   const stats=type==='arc'?s.split(' 用 1 次行动。')[1]:s;
   if(stats!==undefined&&(!stats||stats.split('　').every(t=>/^\S+ [+-]\d+$/.test(t)))){
    return stats.split('　').filter(t=>/^钱 [+-]|^怀疑度 \+| -\d+$/.test(t)).join(' · ');
   }
  }
  return shorter.get(s)??s;
 }
 function choices(body){
  const type=inLife()?state.life.open?.split(':')[0]:null;
  for(const h of body.querySelectorAll('button[data-key^="arc:"] small')){
   const s=h.textContent.split('。')[0];
   if(h.textContent.endsWith('。先看清这件事，再决定如何回应。'))h.textContent='先听经过，选定后用 1 次行动';
   else if(/^亲密度 \d+ \/ \d+$/.test(s))h.textContent=s;
   else if(/^第 \d+ 段$/.test(s))h.textContent=s+' · 选定耗 1 次行动';
  }
  const rows=Array.from(body.querySelectorAll('button[data-do=life-pick] small'));
  const shared=rows.length>0&&(
   rows.every(h=>h.textContent==='赴约 1 次 · 亲密度加 1')?'赴约 · 行动 1 次':
   type==='arc'&&rows.some(h=>h.textContent.includes(' 用 1 次行动。'))?'行动 1 次':
   type==='intimate'?'不耗行动':
   rows.every(h=>h.textContent==='不花行动。')?'不耗行动':'');
  if(shared){
   const line=document.createElement('small');
   line.className='choice-cost';line.textContent=shared;
   rows[0].closest('.list')?.before(line);
  }
  for(const hint of body.querySelectorAll('button.row:enabled:not([data-secret]) small')){
   const b=hint.closest('button'),s=hint.textContent.trim();
   let label=s;
   if(b.dataset.do==='choose'){
    if(state.scene==='arrival'||state.scene==='ledger'&&b.dataset.index!=='2')label='';
   }else if(b.dataset.do==='life-pick'){
    if(shared&&(s==='赴约 1 次 · 亲密度加 1'||s==='不花行动。'||s.endsWith(' 不占行动，亲密度加 1。')))label='';
    else label=brief(s,type);
    if(type==='arc'){
     const fx=lifeOptions().options[Number(b.dataset.index)]?.fx;
     if(fx?.money<0&&!label.includes('钱'))label=['钱 '+fx.money,label].filter(Boolean).join(' · ');
     if(fx?.watch>0&&!label.includes('怀疑'))label=[label,'怀疑度 +'+fx.watch].filter(Boolean).join(' · ');
    }
   }else if(type==='site')label=shorter.get(s)??s;
   if(!label)hint.remove();
   else if(label!==s)hint.textContent=label;
  }
 }
 function receipt(body){
  for(const node of body.querySelectorAll(':scope > small')){
   const budget=node.textContent.match(/^(这季还可做 |.+? 可做 )(\d+) 件事　·　手里有 (\d+) 钱$/);
   if(budget)node.textContent=(budget[1].startsWith('这季')?'本季余 ':budget[1].replace(' 可做 ',' '))+budget[2]+' 次 · '+budget[3]+' 钱';
  }
  for(const line of body.querySelectorAll(':scope > p:not(.consequence):not([data-lesson])')){
   const s=line.textContent;
   if(s==='亲密度到了 2。再约一次，或一起查案，就能更亲近。')line.remove();
   else if(/^你与.+办过「.+」。人物志新增两段来历，下次会记得今天的选择。$/.test(s))line.textContent='人物志新增两段来历。';
  }
  const tip=body.querySelector('[data-lesson] small');
  if(!tip)return;
  const c=state.life;
  switch(c.result?.lesson){
   case 'first':
    if(c.flags.trail)tip.textContent='拿了钱，账房就会盯着你。';
    else tip.closest('p').remove();
    break;
   case 'job':tip.textContent='每季能做 4 件事。'+(c.easy?'当差两次可升职。':'');break;
   case 'season':tip.textContent='每季只发一次工钱。';break;
   case 'work':if(!tip.textContent.includes('拿不到工钱'))tip.closest('p').remove();break;
  }
 }
 function shorten(){
  const body=book.querySelector('.contents');
  if(!book.open||!body)return;
  if(book.dataset.leaf==='choice')choices(body);
  if(book.dataset.leaf==='receipt'&&inLife())receipt(body);
 }
 new MutationObserver(shorten).observe(book,{childList:true});
 if(book.open)shorten();
})();



// 与原场景的光照图共用机位。空气透光和失焦光斑都在人物背后。
;(()=>{
 const stage=document.getElementById('stage');
 const plate=document.createElement('div');
 plate.className='cine';
 plate.setAttribute('aria-hidden','true');
 const sources={
  // 竖屏、宽屏的光源横坐标和纵坐标，色温，近景空气
  cover:[17,16,29,'255 178 94','wet'],
  arrival:[16,19,62,'255 184 94','open'],
  ledger:[83,44,14,'154 201 255','room'],
  council:[12,10,38,'172 207 255','room'],
  'archive-vault':[23,18,32,'136 218 255','room'],
  'water-gate':[5,8,54,'255 174 78','open'],
  'rain-platform':[78,45,9,'165 215 246','wet']
 };
 sources.witness=sources.council;
 sources.seal=sources.ledger;
 sources.ferry=sources['water-gate'];
 const narrow=matchMedia('(max-aspect-ratio:9/10),(max-width:680px) and (orientation:portrait)');
 // 各层只做合成位移，不增加逐帧绘图与定时器。
 function sync(){
  const scene=stage.dataset.scene,source=sources[scene];
  if(!source){plate.remove();return}
  const [mobile,wide,hueY,color,kind]=source;
  const season=stage.dataset.season;
  const weather=kind==='room'?'room':season==='3'?'frost':kind;
  const origin=narrow.matches?mobile:wide;
  const id=[scene,weather,origin].join(':');
  if(plate.dataset.shot!==id){
   plate.dataset.shot=id;
   plate.dataset.air=weather;
   const side=origin>35;
   plate.style.cssText='--source-x:'+origin+'%;--source-y:'+hueY+'%;--light:'+color+';--slope:'+(side?193:129)+'deg';
   plate.replaceChildren();
   let seed=725+scene.charCodeAt(0),rand=()=>((seed=seed*16807%2147483647)/2147483647);
   const count=weather==='room'?17:11;
   for(let n=0;n<count;n++){
    const mote=document.createElement('i');
    const px=side?96-rand()*42:4+rand()*42;
    const py=12+72*rand();
    const d=n<3?7+rand()*11:1.5+rand()*2.4;
    const speed=weather==='wet'?4:weather==='frost'?8:11;
    mote.style.cssText='left:'+px.toFixed(2)+'%;top:'+py.toFixed(2)+'%;width:'+d.toFixed(1)+'px;animation-duration:'+(speed+rand()*speed*.8).toFixed(2)+'s;animation-delay:-'+(rand()*speed).toFixed(2)+'s;--dx:'+(rand()*26-13).toFixed(1)+'px';
    plate.append(mote);
   }
  }
  if(!plate.isConnected)stage.querySelector('.wash')?.before(plate);
 }
 function pause(){plate.classList.toggle('hidden-page',document.hidden)}
 new MutationObserver(sync).observe(stage,{attributeFilter:['data-scene','data-season'],childList:true});
 narrow.addEventListener('change',sync);
 document.addEventListener('visibilitychange',pause);
 pause();sync();
})();



// Each person carries the same keepsake from their portrait to their encounters.
;(()=>{
 const emblems={
  rong:['#ffaaa0','#562431','M12 2l6 5-6 6-6-6zM9 11l-2 5 5 6 5-6-2-5M12 13v9M10 7h4'],
  luo:['#ffb9df','#562644','M5 4h14l-2 4v9l2 3H5l2-3V8zM7 8h10M7 17h10M7 14l10-4M7 11l10 4q4 2 5-3'],
  ji:['#c2ef81','#354917','M4 20l13-13M6 18C1 5 14 6 21 3c-1 9-3 18-15 15zM11 13l-1-4m1 4 5 1'],
  qiu:['#84e1e8','#0b434f','M11 4V2h2v2M4 17q3-3 3-8a5 5 0 0 1 10 0q0 5 3 8zM9 20q3 4 6 0M7 13h10'],
  yan:['#b8a5ff','#392957','M11 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM10 10l11 11m-7-7 3-3m0 6 3-3M7 6v2'],
  mei:['#ffcdab','#633a31','M3 21L17 4q6-5 3 2zM14 8l4-3M17 6C12 1 3 1 4 8c1 5 10 2 11 8q0 5-5 5'],
  bo:['#b5c8ff','#27395f','M5 3h14v18H5zM9 3v18M3 7h4M3 12h4M3 17h4M13 7h3m-3 4h3'],
  du:['#84c8ff','#124371','M2 15h20l-4 5H6zM10 15V3L3 12h7M13 13h7l-7-9z'],
  pei:['#f2eaff','#45425d','M5 2v20M2 19h20M2 5h9m8 8v9M21 6.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0zM13 13l-2 2'],
  xu:['#8fe4b3','#144534','M8 22l5-9m-4-3q-1-4-6-7 8-1 12 3-1 6-6 4zM11 11q6-3 10-2-2 6-10 4M15 17q5-1 6 4-5 0-6-4z'],
  shao:['#ffe481','#594220','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0zM9 9h6v6H9zM12 3v3m0 12v3M3 12h3m12 0h3'],
  shen:['#95dafe','#163852','M8 14L19 3l2 2-11 11zm4-4 2 2M8 14q-5 1-5 7 8 0 7-5M6 18l-3 3'],
  lu:['#ff9476','#662820','M5 19Q21 17 21 3 6 3 5 19zM3 21L16 8m-6 6 6-1M8 16l1-6'],
  he:['#edd483','#194839','M12 3v18M7 21h10M3 8l18-3M5 8l-3 7h6zM19 6l-3 7h6zM2 15q3 5 6 0m8-2q3 5 6 0'],
  wen:['#ffb66e','#66391a','M4 10q8-4 16 0v8q-8 5-16 0zM4 10q8 5 16 0M7 3l9 6M18 2l-7 7M7 15v2m5-1v2m5-3v2']
 };
 const css=document.createElement('style');
 css.textContent=Object.entries(emblems).map(([id,[accent,ink,path]])=>{
  const mark=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="'+path+'" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  return '#folio[data-tone="'+id+'"],#folio .row[data-key$=":'+id+'"]{--vow:'+accent+';--vow-ink:'+ink+';--vow-mark:url("data:image/svg+xml,'+mark+'")}';
 }).join('\n');
 document.head.append(css);
})();

// Review is read-only and sits above the live conversation, preserving focus and scroll.
folio.addEventListener('click',e=>{
 if(!e.target.closest('[data-recall]'))return;
 const x=state.life?.result?.together;
 if(!x?.dialogue?.length)return;
 const panel=document.createElement('dialog');
 panel.className='scene-transcript';panel.setAttribute('aria-label','回看对话');
 const heading=document.createElement('header'),done=document.createElement('button');
 heading.textContent=correspondents[x.id][0]+' · '+x.title;
 done.type='button';done.textContent='回到此刻';done.autofocus=true;
 heading.append(done);panel.append(heading);
 const append=(line,style)=>{const p=document.createElement('p');p.textContent=line;p.className=style;panel.append(p)};
 for(const turn of x.dialogue){append(turn.line,'said');append(turn.choice,'chosen')}
 append(x.text,'said');
 panel.onclose=()=>panel.remove();done.onclick=()=>panel.close();
 document.body.append(panel);panel.showModal();
});
