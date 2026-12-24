const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict'), fs=require('node:fs'), http=require('node:http'), path=require('node:path');
const app=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
 const p=new URL(req.url,'http://localhost').pathname.replace(/^\/$/,'/index.html');
 if(!/^\/(?:[\w.-]+|assets\/[\w.\/-]+)$/.test(p)||p.includes('..'))return res.writeHead(404).end();
 const types={'.mp3':'audio/mpeg','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.html':'text/html','.woff':'font/woff'};
 const f=path.join(app,p);if(!fs.existsSync(f))return res.writeHead(404).end();
 const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
 const size=fs.statSync(f).size,start=range?+range[1]:0,end=range&&range[2]?Math.min(size-1,+range[2]):size-1;
 const headers={'content-type':types[path.extname(p)]||'application/octet-stream','accept-ranges':'bytes','content-length':end-start+1};
 if(range)headers['content-range']='bytes '+start+'-'+end+'/'+size;
 res.writeHead(range?206:200,headers);fs.createReadStream(f,{start,end}).pipe(res);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url=process.env.TEST_URL||'http://127.0.0.1:'+server.address().port+'/';
 for(const engine of [chromium,webkit]){
  if(process.env.AUDIO_ENGINE&&process.env.AUDIO_ENGINE!==engine.name())continue;
  const browser=await engine.launch(engine===chromium?{channel:'chrome'}:{});
  try{
   const p=await browser.newPage({viewport:engine===webkit?{width:320,height:568}:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
   p.setDefaultTimeout(10000);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>{
    const elements=window.tracks=[],N=window.Audio;
    window.Audio=function(){const a=new N();elements.push(a);return a};
    const nativePlay=HTMLMediaElement.prototype.play;
    window.faults=[];
    HTMLMediaElement.prototype.play=function(){
      if(window.faults.length&&this.src.endsWith('.mp3')){
       const code=window.faults.shift();
       return Promise.reject(new DOMException('simulated browser interruption',code));
      }
      return nativePlay.apply(this,arguments);
    };
    const C=window.AudioContext||window.webkitAudioContext;
    window.AudioContext=class extends C{constructor(...args){super(...args);window.lastContext=this}};
    const delay=window.setTimeout;
    window.waits=[];window.setTimeout=function(fn,ms,...args){if(ms>=12000)window.waits.push(ms);return delay(fn,ms,...args)};
   });
   await p.goto(url);
   const toggle=p.locator('.tools [data-do="sound"]').first();
   const play=()=>p.waitForFunction(()=>window.tracks.some(a=>!a.paused&&a.currentTime>.04)&&window.lastContext?.state==='running');
   const paused=()=>p.waitForFunction(()=>window.tracks.every(a=>a.paused)&&window.lastContext?.state==='suspended');
   assert.equal(await toggle.getAttribute('aria-pressed'),'true');
   assert.equal(await p.evaluate(()=>tracks.length),0);
   await p.locator('[data-do=start]').first().tap();await play();
   const current=await p.evaluate(()=>tracks[0].src);
   assert(!current.includes('yanxiashu'),current);
   // Rapid changes between venue families are coalesced. Test the real timers
   // without advancing the media clock; the final scene returns to its source.
   const waits=await p.evaluate(()=>{
     for(const place of ['ferry','archive-vault','ferry','ledger'])window.yanSound.scene({phase:'life',place});
     return window.waits;
   });
   assert(waits.some(ms=>ms>35000),JSON.stringify(waits));
   assert.equal(await p.evaluate(()=>tracks.filter(a=>a.src.includes(".mp3")).length),1);
   if(process.env.LONG_AUDIO){
    await p.evaluate(()=>window.yanSound.scene({phase:'life',place:'ferry'}));
    await p.waitForFunction(()=>window.tracks.some(a=>!a.paused&&a.src.endsWith('/ferry.mp3')) &&
                 window.tracks.filter(a=>!a.paused).length===1,null,{timeout:60000});
    const elapsed=await p.evaluate(()=>lastContext.currentTime);
    assert(elapsed>=45,elapsed);
    console.log('PASS',engine.name(),'ambient crossfade finished after',elapsed.toFixed(1),'audio seconds');
    await p.evaluate(()=>window.yanSound.scene({phase:'ending'}));
    await p.waitForFunction(()=>window.tracks.some(a=>!a.paused&&a.src.endsWith('/dawn.mp3')) &&
                 window.tracks.filter(a=>!a.paused).length===1,null,{timeout:9500});
    console.log('PASS',engine.name(),'immediate ending transition');
   }
   await p.evaluate(()=>window.dispatchEvent(new Event('pagehide')));await paused();
   await p.evaluate(()=>window.dispatchEvent(new Event('pageshow')));await play();
   assert.equal(await p.evaluate(()=>tracks.find(a=>!a.paused).src),process.env.LONG_AUDIO?new URL('dawn.mp3',current).href:current);
   // WebKit headless lacks a native app switch, so exercise visibility events
   // separately from BFCache pagehide/pageshow.
   await p.evaluate(()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});
   await paused();
   await p.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))});
   await play();
   // A phone call or Bluetooth interruption can pause just the media element
   // while the page is still visible. A context resume alone cannot restart it.
   const position=await p.evaluate(async()=>{
    const a=tracks.find(a=>!a.paused);
    const time=a.currentTime;a.pause();await lastContext.suspend();return time;
   });
   const settings=p.locator('.tools [data-do=settings]').first();
   await settings.tap();
   await p.waitForFunction(pos=>tracks.filter(a=>!a.paused).length===1&&tracks.some(a=>!a.paused&&a.currentTime>pos+.02)&&lastContext.state==='running',position,{timeout:3500});
   await p.locator('#folio [data-do=close]').first().tap();
   await p.evaluate(()=>{
    window.dispatchEvent(new Event('pagehide'));
    document.dispatchEvent(new Event('visibilitychange'));
    window.dispatchEvent(new Event('online'));
   });
   await paused();
   await p.evaluate(()=>window.dispatchEvent(new Event('pageshow')));await play();
   await toggle.tap();await paused();
   assert.equal(await toggle.getAttribute('aria-pressed'),'false');
   await p.reload();assert.equal(await toggle.getAttribute('aria-pressed'),'false');
   await p.locator('.tools [data-do=settings]').first().tap();
   assert.equal(await p.evaluate(()=>tracks.length),0);
   await p.locator('#folio [data-do=sound]').tap();await play();
   await p.reload();assert.equal(await toggle.getAttribute('aria-pressed'),'true');
   await toggle.tap();assert.equal(await p.evaluate(()=>tracks.length),0);
   // Refused autoplay must wait for a real gesture. Network errors are
   // recoverable, including the case where both the intended track and its
   // fallback initially failed.
   await p.evaluate(()=>faults.push('NotAllowedError'));
   await toggle.tap();await p.waitForFunction(()=>!window.faults.length);
   assert(await p.evaluate(()=>tracks.every(a=>a.paused)));
   await settings.tap();await play();await p.locator('#folio [data-do=close]').first().tap();
   await toggle.tap();await paused();
   await p.evaluate(()=>faults.push('NetworkError','NetworkError'));
   await toggle.tap();await p.waitForFunction(()=>!window.faults.length);
   await p.evaluate(()=>window.dispatchEvent(new Event('online')));await play();
   await p.evaluate(()=>{
    for(let i=0;i<4;i++){
     window.dispatchEvent(new Event('pagehide'));window.dispatchEvent(new Event('pageshow'));
    }
   });
   await play();
   assert.equal(await p.evaluate(()=>tracks.filter(a=>!a.paused).length),1);
   await p.evaluate(()=>lastContext.close());
   await settings.tap();await play();
   assert.equal(await p.evaluate(()=>tracks.filter(a=>!a.paused).length),1);
   await p.locator('#folio [data-do=close]').first().tap();
   await toggle.tap();await paused();
   await p.evaluate(()=>window.dispatchEvent(new Event('online')));
   assert(await p.evaluate(()=>tracks.every(a=>a.paused)));
   assert.deepEqual(errors,[]);
   console.log('PASS',engine.name(),'no autoplay before first tap, start plays directly, 4 venue changes coalesce, simulated pagehide/visibility/resume, mute/re-enable survives reload, silent first mute, interrupted player, blocked gesture, offline recovery, rapid page restores');
  }finally{await browser.close()}
 }
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
