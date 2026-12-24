// A keepsake belongs to the player, even after a separation. Its scene is unique.
const dateGifts={
 lu:['桃枝','一截削得光滑的桃枝，枝头还带着两朵花。','花市散了，我骑马追了两条街。'],
 shen:['朱绳信','朱绳底下压着你的名字。','先说好，公事都在案头。这封是私信。'],
 he:['栀子','花萼上还有一滴水。','旁的香都标价，这一枝算我的。'],
 qiu:['披风','披风内衬新缝了一颗小小的铜扣。','试试长短。上回你下船，险些踩着衣角。'],
 yan:['琉璃灯','灯罩上刻了两扇半开的门。','钥匙不能给你。这个，能替你照到家。'],
 bo:['松子糖','纸包上记着今日的日期。','别搁到明年。这回吃完了还会有。'],
 du:['小鱼干','一串用棉线穿好的小鱼干。','喂猫的时候也叫上我。我有点怕它跟你走了。'],
 wen:['拨浪鼓','木柄磨过好几遍，没留一根毛刺。','头一只。你试过，我才敢做第二只。'],
 pei:['一盒棋子','白玉盒盖里藏着一张残局。','你若解不开，府里随时给你留座。'],
 xu:['一支小楷笔','笔管上多刻了一个小小的雁字。','这支归你。写错了也不必交给我改。'],
 rong:['戏票','一张连着两座的红纸票。','留着吧。哪一折我都愿意陪你。'],
 luo:['丝线','两股丝线，一股青，一股白。','染坊来问我这青叫什么，我说还得等你取。'],
 ji:['杏仁','一只小纸袋，闻起来甜丝丝的。','今日药铺关得早，煮点甜的如何？'],
 mei:['袖样','纸样上歪歪斜斜两排脚印。','先给你看第一版。等绣好了，旁人就只见得成品了。'],
 shao:['两枚铜钱','两枚磨得发亮的旧钱，拿红线系在一块。','这两枚不能花，能叫我说句实话。']
};
function giftState(id){return loveEntry(id).token}
function offerDateToken(id){
 const rel=loveEntry(id);if(rel.token||!dateAffinityNote(id))return '';
 rel.token={from:'gift',season:state.life.s};
 const [item,descr,speech]=dateGifts[id];
 return '临别，'+correspondents[id][0]+'送你'+item+'。'+descr+'“'+speech+'”';
}
function tokenBuy(id){
 const c=state.life;
 if(!Object.hasOwn(dateGifts,id)||c.money<2||!loveOpen(id)||!loveEntry(id).stage||c.result||c.open||giftState(id))return false;
 c.money-=2;loveEntry(id).token={from:'buy',season:c.s};
 c.journal.push({stamp:dateName(c.s),title:'向'+correspondents[id][0]+'买下'+dateGifts[id][0],text:dateGifts[id][1],delta:'钱 -2'});
 return true;
}
function dateBox(){
 const c=state.life;
 const items=Object.keys(dateGifts).filter(id=>loveEntry(id).stage||courtHistory(id).letter).map(id=>{
  const r=loveEntry(id),t=r.token,n=correspondents[id][0],g=dateGifts[id],note=dateAffinityNote(id);
  const picture=r.nights?.some(e=>e.choice===0&&!e.slow)?'<button type="button" class="alt" data-illustration="'+id+'">重看那晚的画面</button>':'';
  if(!r.stage)return '<details class="records"><summary>'+n+' · 办差时的来信</summary>'+threadMemory(id)+'</details>';
  const can=lifeReady('love:'+id)&&!['friend','left'].includes(r.stage);
  const action=t?t.used?'已留下回忆':can?'带去约会':'留待下次见面':!loveOpen(id)?'暂时联系不上':c.money>=2?'向本人买 · 2 钱':'还差 '+(2-c.money)+' 钱';
  return '<details class="records"><summary>'+n+' · '+g[0]+(t?'（'+(t.from==='gift'?'赠礼':'买下')+'）':'')+'</summary><p>'+g[1]+'</p>'+
   picture+(typeof threadMemory==='function'?threadMemory(id):'')+(note?'<p>来信　'+escapeHTML(note)+'</p>':'')+(t?.memory?'<p>'+escapeHTML(t.memory)+'</p>':'')+
   (t?.used?'':'<p>相见时可选「'+dateMoments[id][0]+'」。</p>')+
   (t&&can&&!t.used?lbutton('love:'+id,action,'答应邀约才用行动'):!t&&loveOpen(id)&&c.money>=2?button('token-buy',action,'','row','data-key="'+id+'"'):'<small>'+action+'</small>')+'</details>';
 }).join('');
 lifeSheet('信物匣 · 余 '+c.money+' 钱','<p>聊到投缘，有人会给你写信、送礼。也可以花钱先买一样，约会时拿出来。不必重复买，花钱不涨亲密。</p>'+(items||'<p>等你赴过一次约，就能在这里找到对方。</p>')+lifeBack('romances'),true);
}
