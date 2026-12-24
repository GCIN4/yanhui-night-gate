// Seasonal lighting belongs to a location and hour, never to a character.
;(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const portrait = matchMedia('(max-aspect-ratio:9/10),(max-width:680px) and (orientation:portrait)');
  const css = document.createElement('style');
  const layer = document.createElement('canvas');
  layer.id = 'yan-atmosphere';
  layer.setAttribute('aria-hidden', 'true');
  const pen = layer.getContext('2d');
  let petal,leaf;
  try{
   petal = new Path2D('M0 0C-3 -1 -6 -8 -2 -9Q-1 -9 0 -7Q1 -9 2 -9C6 -8 3 -1 0 0Z');
   leaf = new Path2D('M0 1Q-2 0 -6 1L-5 -1L-9 -4L-6 -4L-6 -8L-2 -4L-3 -9L-1 -8L0 -14L2 -8L3 -9L2 -4L7 -8L6 -4L9 -4L5 -1L6 1Q2 0 0 1Z');
  }catch{window.setAtmosphere=()=>{};return}
  let beam, pulse=0, opts, frame, key, w, h, particles, time=0, last=0, observer;
  const folio = () => document.getElementById('folio');

  function lighting() {
    const stage=document.querySelector('#stage');
    stage.dataset.hour=opts.period;
    stage.dataset.season=opts.season;
    css.textContent = `
      #yan-atmosphere {
        position:fixed;z-index:-1;pointer-events:none;left:0;top:0;
        width:62%;height:100%;mask-image:linear-gradient(to right,#000 65%,transparent);
      }
      @media(max-aspect-ratio:9/10),(max-width:680px) and (orientation:portrait) {
        #yan-atmosphere{width:100%;height:63%;mask-image:linear-gradient(to bottom,#000 55%,transparent)}
      }
    `;
  }

  function prepare() {
    if (!opts) return;
    lighting();
    beam=null;
    pulse=0;
    w = layer.clientWidth;
    h = layer.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, 1.7, Math.sqrt(1000000/Math.max(w*h,1)));
    layer.width = Math.ceil(w * scale);
    layer.height = Math.ceil(h * scale);
    if (!pen || !w || !h) return;
    pen.setTransform(scale,0,0,scale,0,0);
    const {inside,season,place,period}=opts;
    let seed = 13 + season;
    for (const c of place) seed = (seed * 31 + c.charCodeAt(0))>>>0;
    const rand = () => (seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
    const kind = inside ? 'dust' : place==='rain-platform' && season!==3 ? 'rain'
      : ['petal',period===0?'dust':'firefly','leaf','snow'][season];
    const density = {dust:24,firefly:12,petal:16,leaf:15,snow:60,rain:66}[kind];
    const count = Math.round(density * Math.min(2,Math.max(.8,Math.sqrt(w*h/225000))));
    particles = Array.from({length:count},() => ({
      kind, x:rand(), y:rand(), phase:rand()*Math.PI*2, z:.4+rand()*.85, drift:rand()-.5
    }));
    paint();
  }

  function paint() {
    if (!pen || !particles || !w || !h) return;
    pen.clearRect(0,0,w,h);
    for (const {x,y,z,phase,kind,drift} of particles) {
      const a = time * (.8+drift*.42) + phase;
      const wave = Math.sin(a);
      const falling = kind==='petal'||kind==='leaf';
      const speed = kind==='rain'?380:kind==='snow'?33:falling?25:0;
      const py = speed ? ((y*(h+48) + time*speed*z) % (h+48))-24 : y*h+12*wave;
      const px = x*w+(kind==='rain' ? (.55*h-py)*.12 : (falling?25:12)*(Math.sin(.6*a)+.36*wave));
      // Keep faces, status text, and the reading area clear of near-field particles.
      if (py<65) continue;
      const centre = portrait.matches ? (opts.place==='arrival' ? .58 : .47) : .43;
      const dist = Math.hypot((px/w-centre)*3.5, (py/h-.23)*2.5);
      if (dist<.51) continue;
      pen.save();
      pen.translate(px,py);
      pen.globalAlpha = Math.min(.92,(dist-.51)*2.2,(py-65)/40)*Math.min(1,z+.15);
      if (falling) {
        pen.rotate(phase+wave*1.16+time*drift);
        pen.scale(z*Math.cos(a),z);
        pen.fillStyle=kind==='petal'?(drift>0?'#f2bfbd':'#ffdbce'):(drift>0?'#cc562f':'#d9903f');
        pen.fill(kind==='petal'?petal:leaf);
        pen.strokeStyle=kind==='petal'?'#b4646480':'#6b301dac';
        pen.lineWidth=.7;
        pen.beginPath();pen.moveTo(0,kind==='petal'?0:4);pen.lineTo(0,-6);pen.stroke();
      } else if (kind==='rain') {
        pen.strokeStyle='rgba(215,233,253,.34)';
        pen.beginPath();pen.moveTo(0,0);pen.lineTo(-1.8*z,15*z);pen.stroke();
      } else {
        const glow = kind==='firefly';
        pen.globalAlpha *= kind==='snow' ? .77 : .44+.37*wave;
        if (glow) {
          const halo=pen.createRadialGradient(0,0,0,0,0,z*12);
          halo.addColorStop(0,'#e6ff9aaa');halo.addColorStop(1,'#a1db6700');
          pen.fillStyle=halo;pen.fillRect(-12*z,-12*z,24*z,24*z);
        }
        pen.fillStyle=kind==='snow'?'#eef7ff':glow?'#f8ffc2':'#ffdda0';
        pen.beginPath();pen.arc(0,0,z*(kind==='dust'?1.1:1.75),0,Math.PI*2);pen.fill();
      }
      pen.restore();
    }
  }

  function tick(now) {
    if (now-last>=40) {
      time+=Math.min(80,now-last)/1000;
      last=now;
      if(now-pulse>=100){
        pulse=now;
        if(!beam?.isConnected)beam=document.querySelector('#stage .light-pass');
        const haze=.96+.037*Math.sin(time*1.31)+.018*Math.sin(time*2.6)+.012*Math.cos(time*4.7);
        beam?.style.setProperty('--scatter',haze.toFixed(3));
      }
      paint();
    }
    frame=requestAnimationFrame(tick);
  }
  function resume() {
    cancelAnimationFrame(frame);
    if (opts?.motion && pen && !document.hidden && !reduced.matches && !folio()?.open) {
      last=performance.now();
      frame=requestAnimationFrame(tick);
    }
  }
  function stop() {
    const stage=document.querySelector('#stage');
    stage.dataset.hour='2';delete stage.dataset.season;
    beam=null;
    opts=key=particles=null;
    cancelAnimationFrame(frame);
    observer?.disconnect();
    removeEventListener('resize',prepare);
    document.removeEventListener('visibilitychange',resume);
    reduced.removeEventListener('change',resume);
    layer.remove();css.remove();
    layer.width=layer.height=0;
  }
  window.setAtmosphere = function(options={}) {
    if (!options.enabled) { if (opts) stop(); return; }
    const next = {
      season:[0,1,2,3].includes(options.season)?options.season:0,
      period:[0,1,2].includes(options.period)?options.period:2,
      inside:!!options.inside, motion:options.motion!==false, place:String(options.place||'arrival')
    };
    const identity = JSON.stringify(next);
    if (key===identity) return;
    if (!opts) {
      document.head.append(css);
      document.body.prepend(layer);
      addEventListener('resize',prepare);
      document.addEventListener('visibilitychange',resume);
      reduced.addEventListener('change',resume);
      if (folio()) {
        observer=new MutationObserver(resume);
        observer.observe(folio(),{attributeFilter:['open']});
      }
    }
    key=identity;
    opts=next;
    prepare();
    resume();
  };
})();
// 光照图与原画同投影，始终放在人物之后。根据透明轮廓给衣料和发丝补光。
;(() => {
  const stage=document.getElementById('stage');
  const rim=document.createElement('canvas');
  rim.className='edge-light';rim.setAttribute('aria-hidden','true');
  const g=rim.getContext('2d');
  let last,cast;
  function fit(){
    if(!cast?.isConnected||!rim.isConnected)return;
    const style=getComputedStyle(cast);
    Object.assign(rim.style,{left:style.left,top:style.top,width:style.width,height:style.height,maskImage:style.maskImage,maskComposite:style.maskComposite});
  }
  const sizing=new ResizeObserver(fit);
  function paint(){
    if(!g||!cast?.naturalWidth||!cast.isConnected||cast.dataset.retry)return;
    const width=Math.ceil(cast.getBoundingClientRect().width*(devicePixelRatio||1));
    const w=rim.width=Math.min(cast.naturalWidth,Math.max(400,Math.min(960,width)));
    const h=rim.height=Math.round(w*cast.naturalHeight/cast.naturalWidth),scale=w/360;
    const scene=stage.dataset.scene;
    const left=['place-shen','place-luo','place-rong','place-xu','place-yan','place-he','place-mei','place-du','ledger','seal','cover','arrival','rain-platform','water-gate','ferry'].includes(scene);
    const side=left?-1:1;
    const layer=document.createElement('canvas');
    layer.width=w;layer.height=h;
    const p=layer.getContext('2d');
    function edge(dx,dy,alpha,color,cy){
      p.clearRect(0,0,w,h);
      p.globalCompositeOperation='source-over';p.drawImage(cast,0,0,w,h);
      p.globalCompositeOperation='destination-out';p.drawImage(cast,dx,dy,w,h);
      const grad=p.createRadialGradient(dx>0?0:w,h*cy,0,dx>0?0:w,h*cy,w*.84);
      grad.addColorStop(0,color);grad.addColorStop(1,'transparent');
      p.globalCompositeOperation='source-in';p.fillStyle=grad;p.fillRect(0,0,w,h);
      g.globalCompositeOperation='lighter';g.globalAlpha=alpha;g.drawImage(layer,0,0);
    }
    for(const [r,a] of [[2,.43],[7,.21],[16,.10],[30,.045]]){
      edge(-side*r*scale,r*.23*scale,a,'#ffab51',.38);
      edge(side*r*scale,r*.55*scale,a*.45,'#91cfff',.22);
    }
    // Diffuse spill is softer than the hair light.
    p.clearRect(0,0,w,h);p.globalCompositeOperation='source-over';p.drawImage(cast,0,0,w,h);
    p.globalCompositeOperation='source-in';
    const wash=p.createLinearGradient(left?0:w,0,left?w:0,h*.12);
    wash.addColorStop(0,'#ff9d3980');wash.addColorStop(.46,'#f7a56306');
    wash.addColorStop(.65,'#75b4fa0c');wash.addColorStop(1,'#6ba9ef50');
    p.fillStyle=wash;p.fillRect(0,0,w,h);
    g.globalAlpha=.30;g.drawImage(layer,0,0);
    cast.after(rim);sizing.observe(cast);fit();
  }
  function sync(){
    const bg=stage.querySelector('img.background:not(.light-pass)');
    if(!bg||bg===last)return;
    last=bg;sizing.disconnect();
    if(!stage.dataset.scene?.startsWith('place-')){
    const light=new Image();light.onerror=()=>light.remove();
    light.className='background light-pass';light.alt='';light.setAttribute('aria-hidden','true');
    light.src=bg.getAttribute('src').replace('/generated/scenes/','/light/');
    bg.after(light);
    }
    if(!document.getElementById('yan-atmosphere'))stage.dataset.hour='2';
    cast=stage.querySelector('.cast');
    if(cast?.complete)paint();
    else {const target=cast;target?.addEventListener('load',()=>{if(cast===target)paint()},{once:true})}
  }
  new MutationObserver(sync).observe(stage,{childList:true});
  new MutationObserver(fit).observe(document.getElementById('folio'),{attributeFilter:['class','open']});
  addEventListener('resize',paint);
  sync();
})();
