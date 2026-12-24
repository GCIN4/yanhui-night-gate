// 《雁回朝》场景配乐由 Suno v6.1 生成并做游戏混音。环境、拟音与乐器短声在本地合成。
(() => {
  let engine, enabled = false, scene = {}, last = -1, away = false;
  const visible = () => !away && !document.hidden;
  function ensureEngine(){
    if(engine && !engine.closed())return engine;
    if(engine){engine.suspend();engine=null}
    const Context = window.AudioContext || window.webkitAudioContext;
    if(!Context)return;
    let ctx;
    try {
      ctx=new Context();
      engine=create(ctx);
      return engine;
    } catch {
      ctx?.close().catch(()=>{});
      engine=null;
    }
  }
  function update() {
    if(enabled && visible())ensureEngine()?.resume();
    else engine?.suspend();
  }
  window.yanSound = {
    setEnabled(on) { enabled = !!on; update(); },
    scene(next) { scene = {...scene, ...next}; if(enabled && visible())engine?.mix(); }
  };
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pagehide', () => {away=true;update()});
  window.addEventListener('pageshow', () => {away=false;update()});
  window.addEventListener('focus',()=>{if(enabled&&visible())update()});
  window.addEventListener('online', () => {if(enabled&&visible())engine?.online()});
  // On iOS the direct touch may be the only event carrying user activation.
  // Wake Web Audio now, leaving the initial track selection to the game click.
  document.addEventListener('touchend',e=>{
    if(!e.isTrusted || !visible() || typeof soundOn==='undefined' || !soundOn ||
       !e.target.closest?.('button:not(:disabled),summary') || e.target.closest('[data-do="sound"]'))return;
    if(enabled && (!engine||engine.closed()))update();
    else ensureEngine()?.unlock();
  },{capture:true,passive:true});
  // First trusted gesture runs after the game has selected its destination,
  // so tapping Start never fetches a title track first. No audio before consent
  // from the browser, and turning sound off on the title page remains silent.
  document.addEventListener('click', e => {
    if(!e.isTrusted || !visible() || e.target.closest?.('[data-do="sound"]') ||
       typeof soundOn==='undefined' || !soundOn) return;
    if(!enabled || !engine || engine.closed()){
      enabled=true;
      update();
      const action=e.target.closest?.('[data-do]')?.dataset.do;
      if(action)engine?.cue(action,'');
    }else engine.unlock();
  });
  document.addEventListener('click', e => {
    if (!enabled || !visible() || !engine || engine.closed() || typeof busy !== 'undefined' && busy) return;
    const b = e.target.closest?.('button:not(:disabled),summary');
    if (!b || b.dataset.do === 'sound') return;
    const now = performance.now();
    if (now-last < 85) return;
    last = now;
    engine.cue(b.dataset.do || (b.matches('.chart-switch')?'map-list':'scroll'), b.dataset.key || '');
  }, true);

  // 地点变化只影响配乐及环境声。阅读卷页、查数值、切换天气不重播曲头。
  function scoreFor(s) {
    if (!s.phase || s.phase==='cover') return 'yanxiashu';
    if (s.phase==='ending') return 'dawn';
    if (s.phase==='night') return 'watch';
    if (['ferry','water-gate','rain-platform'].includes(s.place)) return 'ferry';
    if (['seal','archive-vault','witness'].includes(s.place)) return 'watch';
    return 'courtyard';
  }

  // 按五个发行版 MP3 的时间轴标注。每行是百分秒、起音强度（加十代表乐句入口）、前后音级、局部相对响度。
  const cueMap={
    yanxiashu:[[18,17,2,2,-7],[114,5,9,2,6],[205,4,2,2,0],[297,5,2,0,-3],[390,18,2,0,-3],[482,4,0,0,-8],[573,3,0,0,-9],[666,6,0,0,-5],[759,17,0,9,2],[851,3,5,2,2],[941,2,9,2,2],[1036,1,2,2,2],[1128,13,0,9,0],[1220,2,9,9,-4],[1311,5,9,2,1],[1403,5,5,7,1],[1499,15,0,7,1],[1591,3,2,9,3],[1681,5,9,2,1],[1772,3,2,2,-6],[1867,17,2,9,2],[1958,3,9,9,-1],[2052,5,9,0,-4],[2144,5,0,9,-5],[2239,19,9,2,3],[2331,2,9,2,-1],[2423,3,2,9,-3],[2515,2,9,0,-4],[2608,14,4,2,-2],[2702,2,0,2,-3],[2794,4,2,2,-2],[2886,5,5,7,0],[2980,16,9,2,3],[3071,3,2,2,1],[3164,4,5,9,-1],[3256,2,9,9,0],[3350,15,2,2,4],[3442,3,2,7,2],[3535,4,7,7,-3],[3627,1,7,9,-6],[3719,17,7,2,5],[3811,3,9,9,1],[3903,4,9,4,3],[3996,4,2,9,2],[4088,17,9,5,1],[4181,3,5,7,0],[4273,4,7,2,2],[4368,1,5,7,1],[4460,14,9,7,2],[4551,2,2,2,3],[4645,4,2,2,5],[4736,3,2,5,4],[4830,14,9,9,2],[4924,2,9,0,2],[5020,2,0,0,2],[5112,1,0,0,0],[5203,15,4,4,4],[5296,2,2,2,1],[5388,3,9,2,-1],[5480,2,2,0,0],[5573,15,9,2,4],[5665,2,2,2,0],[5758,3,2,5,-3],[5850,6,2,5,-1],[5943,18,5,9,-2],[6036,4,9,9,-4],[6128,6,2,9,-5],[6220,4,9,9,-5],[6313,16,9,9,-4],[6406,5,7,9,-7],[6498,6,9,9,-9],[6590,6,0,9,-6],[6683,19,9,2,4],[6775,5,2,9,-3],[6868,5,9,9,-4],[6961,5,7,4,-5],[7053,17,4,0,3],[7146,2,7,4,2],[7238,3,4,5,4],[7332,2,5,5,2],[7423,16,7,2,4],[7515,3,10,10,4],[7608,3,10,10,2],[7700,3,2,5,1],[7793,16,5,0,5],[7885,3,9,7,3],[7978,4,7,0,0],[8070,3,2,2,-1],[8163,16,0,0,3],[8255,2,2,2,2],[8346,4,2,2,2],[8441,3,2,9,-1],[8533,16,9,2,3],[8629,2,2,2,0],[8720,2,2,5,0],[8810,2,5,5,-1],[8902,16,7,10,3],[8995,3,5,9,-1],[9087,4,9,9,1],[9180,3,9,2,3],[9272,16,2,0,4],[9365,3,0,0,3],[9457,3,0,0,-2],[9550,2,7,7,-2],[9641,17,7,2,5],[9734,3,9,9,2],[9826,5,9,9,-1],[9918,4,0,0,-2],[10011,17,0,9,5],[10103,3,9,7,3],[10195,5,2,4,3],[10288,4,4,9,6],[10380,16,9,2,4],[10472,2,2,2,4],[10564,3,2,2,-1],[10656,5,2,9,-1],[10749,17,9,7,4],[10842,3,7,7,2],[10933,5,7,7,-2],[11026,4,7,0,-4],[11118,17,0,0,6],[11210,2,2,2,4],[11302,4,2,2,1],[11395,3,2,4,-2],[11487,17,4,2,6],[11580,3,2,2,2],[11673,2,2,2,-2],[11765,4,7,0,-6],[11866,15,2,2,-9],[11964,2,2,2,0],[12057,3,2,2,3],[12153,4,2,9,-2],[12246,17,0,9,-3],[12338,6,0,9,-4],[12430,7,9,0,-4],[12523,7,0,9,-3],[12615,17,7,9,-3],[12707,6,9,5,-8],[12800,6,5,4,-2],[12892,6,0,2,-1],[12985,16,0,9,0],[13077,6,0,2,3],[13169,5,5,4,1],[13262,4,4,0,-2],[13355,16,0,5,-6],[13446,4,5,5,-4],[13540,4,4,4,-3],[13632,3,4,4,-2],[13725,16,0,10,5],[13820,2,10,9,6],[13913,3,9,7,7],[14006,2,7,0,4],[14100,14,0,0,5],[14200,3,0,9,6],[14300,2,7,7,3],[14395,1,5,2,2],[14489,13,2,2,-3],[14583,2,2,2,-9],[14675,4,2,2,5],[14770,4,4,10,2],[14862,13,5,5,1],[14951,3,9,0,-2],[15041,2,4,4,3],[15132,3,4,0,-3],[15222,3,0,0,-1],[15316,15,0,2,7],[15412,3,9,2,3],[15506,2,2,2,0],[15600,18,2,0,0],[15694,5,0,0,4],[15788,5,0,4,0],[15882,4,0,4,-4],[15975,5,5,4,-3],[16069,17,4,2,6],[16164,4,5,10,3],[16265,6,10,4,5],[16365,3,0,0,0],[16457,14,0,0,-3],[16551,3,0,0,-8],[16644,8,0,2,4],[16736,2,2,2,1],[16832,1,2,2,-1],[16922,14,2,2,-3],[17006,4,2,0,-4],[17096,4,2,2,-4],[17188,2,2,2,-7],[17282,15,2,0,-7],[17378,3,0,2,-9],[17472,4,2,2,-9]],
    courtyard:[[55,19,6,9,-2],[137,3,9,6,-2],[216,8,6,11,-1],[295,3,11,2,-9],[374,16,1,9,-2],[453,3,11,6,-3],[534,4,6,11,-8],[615,7,11,6,-4],[698,17,9,11,3],[775,4,11,9,0],[854,5,11,4,2],[934,4,4,2,2],[1018,15,9,9,-1],[1098,3,9,6,-3],[1175,3,6,1,-6],[1256,15,1,6,0],[1339,4,9,9,2],[1417,3,9,11,2],[1497,4,6,4,1],[1576,4,4,9,1],[1655,15,9,4,2],[1735,3,6,1,2],[1816,2,1,1,-3],[1899,16,1,4,0],[1984,5,4,11,2],[2066,2,11,11,-2],[2147,4,6,4,1],[2228,2,2,1,0],[2316,16,1,11,-1],[2397,2,11,11,-1],[2480,3,11,11,-5],[2561,6,11,6,1],[2644,18,6,7,2],[2726,4,2,11,0],[2807,4,11,11,0],[2888,4,11,11,-3],[2970,17,11,6,-1],[3049,4,4,11,0],[3130,4,4,11,-2],[3212,3,9,6,-7],[3292,17,6,11,2],[3374,3,11,11,-1],[3456,3,11,2,2],[3537,2,2,1,1],[3618,15,6,11,1],[3698,4,11,6,1],[3778,5,6,4,2],[3859,4,2,9,3],[3943,16,9,7,1],[4025,3,6,11,-1],[4105,4,6,11,-2],[4187,4,6,11,3],[4268,15,11,1,2],[4349,2,1,1,2],[4431,4,1,4,2],[4512,3,4,9,-1],[4596,15,9,2,2],[4676,3,6,6,1],[4757,3,6,1,1],[4837,1,1,9,0],[4919,16,9,2,3],[5000,3,2,6,1],[5081,5,9,11,1],[5163,5,2,6,0],[5249,17,9,7,-2],[5331,2,11,11,0],[5412,4,6,9,0],[5492,4,9,11,-3],[5575,17,4,6,-2],[5656,3,6,9,-1],[5738,4,1,11,2],[5819,4,11,6,2],[5902,15,2,6,1],[5984,1,6,11,-1],[6066,5,6,4,1],[6150,4,6,9,-3],[6233,17,9,6,-3],[6317,2,6,11,-2],[6398,3,11,11,-7],[6481,3,11,11,-9],[6569,17,11,6,-9],[6651,4,6,6,-9],[6732,4,6,6,-9],[6814,3,6,6,-2],[6896,17,6,11,2],[6978,3,11,6,2],[7059,3,6,4,2],[7139,4,4,1,3],[7220,17,1,11,2],[7301,4,11,6,1],[7382,4,6,11,2],[7464,3,11,11,0],[7546,15,11,2,2],[7627,2,2,2,3],[7707,3,6,4,2],[7788,2,4,4,2],[7869,17,9,6,3],[7951,2,6,6,2],[8032,3,6,6,4],[8113,3,6,6,1],[8194,16,6,7,1],[8275,2,11,11,1],[8356,4,6,9,1],[8436,4,9,6,2],[8517,16,4,6,1],[8599,2,6,6,1],[8680,4,6,6,2],[8761,3,6,6,2],[8842,16,6,11,1],[8923,2,11,11,2],[9004,5,11,1,3],[9086,2,1,6,-3],[9169,17,6,11,2],[9251,2,11,11,0],[9335,3,11,11,-2],[9419,6,11,6,-1],[9502,17,6,11,-5],[9584,4,11,11,-7],[9665,8,11,1,-3],[9748,4,1,1,-7],[9829,18,1,2,-4],[9909,4,2,1,-1],[9988,6,11,6,-3],[10068,5,6,2,-3],[10150,17,2,11,-3],[10233,2,6,6,-6],[10315,6,6,4,-3],[10397,4,4,9,-9],[10479,19,9,6,-8],[10559,3,6,6,-8],[10639,4,6,6,-9],[10717,3,9,11,2],[10795,15,1,1,2],[10877,2,1,2,4],[10957,3,1,2,3],[11037,3,4,4,1],[11118,17,4,6,3],[11197,4,6,2,3],[11277,3,2,1,4],[11358,3,1,9,3],[11440,16,9,6,1],[11523,4,6,6,1],[11610,5,6,4,1],[11704,4,9,1,-1],[11795,4,9,9,-8],[11884,17,4,11,-9],[11969,4,11,6,-9],[12049,3,6,6,-9],[12129,15,6,6,-9],[12210,4,6,11,-9],[12289,5,11,6,-9],[12369,4,6,11,-9],[12448,17,11,6,-3],[12529,6,9,11,2],[12610,3,11,11,0],[12690,4,11,9,3],[12770,16,9,2,1],[12850,6,4,6,4],[12931,4,6,11,2],[13012,4,11,11,-2],[13092,17,11,6,2],[13172,4,6,11,2],[13253,3,11,2,-1],[13333,5,2,1,3],[13414,15,1,9,1],[13495,5,9,2,1],[13576,3,2,2,1],[13657,3,2,2,1],[13737,16,2,2,2],[13818,6,2,11,2],[13899,3,11,11,4],[13980,3,6,4,-3],[14061,6,4,4,-6],[14143,17,4,9,2],[14224,3,9,9,1],[14307,5,9,2,1],[14388,17,2,6,0],[14470,5,4,4,1],[14557,2,4,6,1],[14650,14,4,2,1],[14734,3,2,2,2],[14818,3,1,9,-5],[14897,3,9,9,-6],[14975,3,9,9,-6],[15053,14,11,11,-5],[15130,4,11,11,-6],[15216,3,6,6,-6],[15300,2,6,6,-1],[15389,16,6,6,-8],[15475,2,6,6,-9],[15562,5,6,11,-9],[15648,3,11,1,5],[15736,14,1,1,5],[15816,3,1,9,-2],[15894,7,9,11,4],[15979,2,11,11,3],[16055,2,11,11,1],[16094,14,11,6,3],[16136,1,6,6,2],[16222,3,6,6,1],[16304,1,6,9,-2],[16386,4,9,9,-4],[16469,14,9,11,-2],[16548,4,11,6,0],[16630,1,6,6,-4]],
    ferry:[[48,16,2,2,-3],[150,3,2,2,-1],[248,5,2,7,3],[346,3,7,9,-1],[443,16,9,10,-7],[546,7,7,9,-1],[644,6,9,9,-3],[736,5,9,2,3],[836,16,4,0,-1],[939,6,0,9,-2],[1053,6,0,2,-2],[1155,5,2,4,-4],[1247,15,5,5,1],[1340,3,5,0,2],[1435,3,0,0,2],[1530,3,0,4,-1],[1628,16,9,7,-3],[1731,3,7,9,2],[1834,3,9,0,3],[1933,3,10,0,3],[2028,15,2,2,2],[2125,2,2,2,1],[2229,4,9,0,1],[2324,2,7,0,0],[2424,15,0,0,-2],[2525,2,4,4,-4],[2625,4,4,0,-1],[2725,1,2,2,2],[2829,14,2,2,1],[2926,3,2,0,2],[3023,2,0,2,2],[3120,1,2,2,3],[3223,14,2,2,1],[3322,2,2,2,1],[3421,6,9,0,2],[3513,1,0,0,-1],[3601,16,0,5,2],[3693,4,5,2,2],[3788,4,2,9,2],[3884,3,5,9,0],[3982,15,10,0,2],[4076,3,0,7,2],[4170,3,7,0,1],[4265,4,7,4,0],[4370,17,4,2,1],[4467,4,2,2,-1],[4563,4,9,9,0],[4658,3,9,9,-1],[4757,16,9,2,3],[4851,2,4,4,3],[4949,3,4,2,0],[5045,3,2,0,4],[5151,15,0,10,2],[5249,3,5,5,1],[5344,3,9,9,0],[5440,4,9,9,-2],[5538,17,9,0,3],[5633,3,7,7,1],[5729,4,7,0,0],[5825,2,9,0,-2],[5930,19,9,5,4],[6029,3,5,5,0],[6124,3,5,5,1],[6221,2,0,5,2],[6318,15,5,9,3],[6415,2,9,9,2],[6511,3,9,9,3],[6608,2,1,2,3],[6703,13,2,4,2],[6792,2,2,5,2],[6889,2,5,4,0],[6980,1,2,4,0],[7076,14,0,0,-2],[7171,3,9,9,-1],[7267,3,9,2,-5],[7364,2,7,9,-6],[7465,14,7,9,-9],[7568,5,9,2,-9],[7670,4,2,9,-2],[7770,3,7,9,-1],[7870,5,2,2,-8],[7970,16,2,7,-3],[8067,3,0,0,-7],[8161,4,0,9,-2],[8256,5,9,4,-9],[8350,3,4,4,-9],[8449,15,0,9,-9],[8545,3,9,9,-4],[8638,3,9,2,2],[8740,2,2,2,0],[8844,13,0,0,-3],[8945,3,7,0,-1],[9049,5,2,2,-1],[9148,3,4,4,-1],[9253,14,2,4,-2],[9341,2,9,9,-5],[9431,5,9,0,-7],[9527,2,0,2,-1],[9620,14,5,0,1],[9717,4,2,5,-2],[9814,6,9,9,-4],[9863,16,9,0,1],[9911,3,0,4,-1],[10004,3,4,4,-5],[10105,3,0,0,-9],[10202,5,0,0,-2],[10251,15,0,2,4],[10302,1,2,2,-1],[10398,5,2,2,1],[10495,4,9,7,0],[10593,15,0,0,0],[10692,1,0,9,1],[10790,3,9,9,4],[10887,3,9,0,4],[10977,14,0,4,1],[11064,3,4,4,2],[11164,3,2,2,0],[11256,2,2,2,1],[11353,3,2,2,-3],[11458,15,9,0,1],[11554,2,7,0,3],[11645,2,0,0,-2],[11738,5,0,4,-5],[11833,2,4,4,-6],[11925,15,4,0,-9],[12019,3,0,0,5],[12117,3,2,2,3],[12220,13,5,4,2],[12317,2,4,4,0],[12412,2,2,2,-1],[12509,4,2,2,-4]],
    watch:[[24,16,9,2,-6],[128,4,2,2,-6],[231,7,2,0,3],[336,2,0,0,-2],[443,18,0,11,-3],[547,3,11,11,-9],[649,4,11,11,-1],[753,4,11,11,-5],[859,19,11,9,7],[964,2,9,9,4],[1066,4,9,5,2],[1170,4,9,9,-1],[1274,16,9,9,-4],[1377,6,9,4,-5],[1480,7,9,7,-5],[1584,5,0,7,1],[1688,17,7,2,5],[1791,3,5,10,4],[1892,2,2,2,1],[1992,2,9,9,1],[2101,16,9,0,5],[2204,1,7,7,3],[2309,2,0,0,-1],[2413,3,0,4,-1],[2515,16,4,4,5],[2620,1,9,9,4],[2722,4,9,9,1],[2825,4,9,0,1],[2929,15,2,2,0],[3032,5,2,2,-5],[3135,6,0,0,-3],[3238,6,0,4,-3],[3343,19,4,7,3],[3447,3,2,7,2],[3550,3,7,2,0],[3654,2,2,2,0],[3757,14,7,9,4],[3861,2,9,0,4],[3964,3,0,9,2],[4067,1,9,9,1],[4172,17,9,9,6],[4275,2,2,2,6],[4378,3,2,2,4],[4481,2,2,2,2],[4585,14,2,2,-1],[4689,4,2,2,-4],[4792,4,2,2,-7],[4895,4,2,9,-9],[4998,16,9,9,-6],[5102,4,9,2,-5],[5205,4,2,2,-5],[5308,4,4,4,-4],[5412,17,0,0,-4],[5515,4,2,2,-4],[5619,4,2,7,-8],[5722,4,4,4,-5],[5826,19,0,2,-2],[5929,6,2,2,-6],[6033,5,9,9,-8],[6136,6,2,4,-4],[6240,19,4,2,1],[6343,4,9,9,-1],[6447,4,2,2,1],[6550,2,5,4,1],[6654,16,4,10,4],[6758,3,10,2,4],[6858,2,10,10,3],[6963,3,10,10,2],[7068,15,10,10,2],[7172,3,7,4,4],[7276,2,4,0,2],[7379,3,0,0,0],[7482,17,0,9,4],[7586,2,2,2,6],[7689,3,2,2,3],[7793,4,2,4,-1],[7895,17,2,2,0],[7999,4,2,2,-6],[8103,4,2,2,-8],[8206,6,2,4,-9],[8309,19,4,5,0],[8412,6,5,2,-9],[8515,8,9,7,-2],[8618,5,7,2,-9],[8722,19,7,4,2],[8826,4,4,2,-6],[8929,7,7,2,-1],[9033,4,2,2,-3],[9136,19,4,9,5],[9240,3,9,9,1],[9345,4,9,4,-1],[9448,3,4,4,2],[9550,16,4,5,1],[9654,2,5,5,6],[9756,2,5,7,2],[9861,3,7,7,2],[9964,17,7,4,0],[10069,2,4,4,-9],[10170,7,9,7,-9],[10273,6,5,5,-5],[10378,16,4,4,-5],[10482,4,7,0,-9],[10584,6,0,4,-9],[10688,5,7,4,-9],[10791,19,2,9,5],[10895,4,9,9,1],[10999,3,9,9,-2],[11102,5,9,9,-4],[11205,17,9,9,4],[11309,3,9,9,1],[11413,4,2,9,-1],[11516,5,9,9,-5],[11620,19,0,7,4],[11723,4,7,7,1],[11826,4,7,2,3],[11930,4,2,2,0],[12033,17,2,7,1],[12136,4,7,7,1],[12240,4,2,7,-4],[12343,4,7,7,-2],[12447,19,0,9,6],[12550,3,9,9,3],[12655,3,2,9,0],[12757,4,9,9,-1],[12861,16,0,9,4],[12964,4,4,9,2],[13068,4,9,2,-1],[13171,4,9,9,-2],[13274,17,9,0,5],[13378,3,2,2,4],[13483,2,9,9,3],[13585,3,9,9,2],[13688,15,9,0,6],[13792,3,4,0,4],[13896,2,0,0,3],[13999,3,0,0,3],[14102,16,0,2,5],[14205,1,2,2,4],[14309,3,2,4,1],[14412,4,4,4,-2],[14515,17,4,2,2],[14619,3,2,4,-5],[14723,4,2,2,-7],[14826,4,2,2,-9],[14929,19,2,9,-9],[15032,7,9,5,-3],[15136,5,5,0,-8],[15238,6,0,11,-5],[15343,19,11,7,-7],[15446,6,2,5,-1],[15549,6,5,11,-4],[15653,6,11,7,-9],[15756,19,7,9,4],[15860,3,9,9,4],[15964,4,9,9,2],[16068,3,9,9,3],[16171,16,9,9,3],[16274,3,9,9,3],[16378,3,9,9,2],[16481,3,9,9,2],[16585,16,2,2,5],[16689,3,5,10,4],[16791,3,10,4,2],[16895,3,4,5,2],[16999,16,5,7,5],[17111,1,4,4,4],[17217,2,4,0,1],[17325,1,0,0,1],[17436,15,0,9,-3],[17542,2,9,9,-3],[17647,6,9,2,6],[17753,2,2,2,5],[17855,15,2,2,4],[17961,2,2,2,3],[18067,5,2,2,6],[18180,2,2,2,3],[18296,16,2,2,3],[18403,1,2,2,1],[18503,2,2,2,-1],[18600,2,7,7,-2],[18699,6,7,9,-2]],
    dawn:[[55,17,11,9,-3],[159,5,9,11,5],[253,5,11,4,0],[352,6,4,1,-3],[452,17,1,6,-3],[546,4,6,1,-7],[641,6,1,2,-7],[733,5,9,6,-2],[836,5,1,11,0],[933,16,11,6,1],[1028,3,6,4,2],[1135,2,9,9,2],[1232,16,11,2,-1],[1335,3,2,6,1],[1429,5,6,6,3],[1528,2,6,6,4],[1638,14,9,4,2],[1733,4,11,4,4],[1825,2,4,6,3],[1918,3,6,6,4],[2024,15,6,1,-1],[2113,4,1,9,1],[2211,5,9,4,-5],[2305,3,11,11,-5],[2400,16,11,11,-1],[2489,3,2,6,1],[2584,3,6,4,1],[2677,2,4,9,0],[2767,14,9,1,-1],[2860,1,1,1,-1],[2954,3,1,9,-3],[3052,4,9,11,-3],[3148,16,11,11,-1],[3245,3,11,11,-2],[3344,3,11,11,-5],[3442,2,11,11,-9],[3537,4,6,6,-9],[3585,16,6,9,-5],[3633,2,9,9,-8],[3728,3,11,11,-7],[3824,4,7,6,-3],[3920,15,6,6,-3],[4015,3,6,11,-9],[4112,4,11,6,-1],[4209,4,6,4,-1],[4300,14,4,4,-1],[4394,2,4,4,-6],[4488,4,4,4,-9],[4586,4,9,6,-1],[4677,16,1,11,-2],[4775,4,1,6,-4],[4866,4,9,4,-1],[4965,3,4,1,3],[5057,15,9,6,1],[5151,3,6,6,2],[5248,3,6,1,3],[5353,3,6,6,2],[5442,15,6,6,0],[5538,4,6,11,1],[5630,4,2,6,4],[5726,3,6,4,3],[5819,14,1,11,4],[5920,2,9,9,1],[6014,4,9,4,-5],[6105,3,4,6,-3],[6198,15,2,6,-1],[6291,2,6,6,1],[6385,3,6,6,1],[6480,3,6,6,0],[6574,15,6,6,-1],[6670,5,6,10,5],[6765,4,10,1,5],[6868,1,1,1,4],[6962,16,1,6,3],[7060,1,6,6,3],[7162,2,6,6,2],[7260,3,1,11,5],[7356,13,1,9,1],[7454,3,9,8,-2],[7554,4,8,11,-1],[7649,4,11,2,-2],[7744,15,2,2,1],[7842,2,9,4,-7],[7940,5,6,1,-7],[8036,4,1,9,-9],[8134,18,9,11,-8],[8233,4,11,11,-5],[8329,4,11,9,-1],[8425,3,4,4,0],[8518,16,4,11,-6],[8611,3,11,11,-1],[8702,4,11,6,1],[8793,2,6,2,3],[8889,15,9,7,1],[8990,3,6,11,0],[9089,4,6,11,-1],[9186,4,11,7,2],[9287,16,9,6,1],[9384,3,6,9,1],[9485,3,6,9,-4],[9584,4,6,9,3],[9681,15,1,11,2],[9778,2,11,11,4],[9875,4,1,11,3],[9971,2,1,4,3],[10068,14,9,9,4],[10167,3,9,6,3],[10263,3,6,6,2],[10361,3,6,9,2],[10468,15,9,7,2],[10564,2,7,6,1],[10659,2,6,11,0],[10755,2,11,2,2],[10850,17,2,6,0],[10947,3,6,6,0],[11047,6,1,11,4],[11142,3,11,2,1],[11241,16,1,11,-6],[11338,4,4,11,-7],[11433,6,4,9,-4],[11529,3,11,11,-6],[11627,18,4,1,-8],[11725,5,11,1,1],[11820,3,2,4,0],[11909,3,4,6,1],[11997,13,6,6,5],[12091,2,2,2,5],[12183,4,2,6,3],[12281,2,6,9,1],[12377,14,9,1,1],[12472,1,11,6,4],[12567,2,6,11,1],[12665,2,11,11,3],[12761,14,6,6,1],[12858,4,6,1,1],[12956,3,2,11,1],[13051,3,9,11,2],[13148,14,9,4,1],[13244,2,4,6,3],[13340,2,6,6,2],[13437,3,6,6,2],[13539,14,6,6,2],[13640,2,2,2,5],[13737,4,2,6,4],[13832,2,6,4,2],[13931,15,9,2,2],[14033,2,4,6,2],[14142,2,4,6,3],[14239,2,6,2,2],[14336,15,2,6,0],[14434,1,6,6,-4],[14531,3,6,6,-8],[14628,2,6,6,-9],[14728,16,11,1,3],[14828,3,1,2,0],[14930,5,7,11,-2],[15029,2,1,9,-1],[15126,15,9,6,-9],[15222,3,9,9,1],[15318,4,9,11,-5],[15415,4,11,11,-2],[15515,15,11,11,-3],[15605,4,11,11,-4],[15706,3,11,4,-8],[15802,3,4,11,-9],[15897,16,11,11,-4],[16001,6,6,1,-7],[16089,8,1,11,-5],[16184,2,6,6,-7],[16285,18,6,11,-3],[16384,2,11,6,4],[16482,1,11,11,5],[16575,2,11,6,0],[16665,14,6,1,4],[16768,2,1,6,1],[16868,2,6,6,-5],[16969,2,6,6,-7],[17069,15,4,4,-4],[17170,4,6,11,1],[17265,2,11,11,1],[17360,1,11,6,0],[17456,15,6,1,2],[17550,2,4,4,-2],[17646,3,6,6,-6],[17741,2,3,3,-5],[17837,5,3,11,-8],[17932,4,11,11,-7]]
  };
  // 下一句从实际曲目的起音开始。返场优先回到附近的下一句，避免从半个长音切入。
  function entrance(id,position) {
    const grid=cueMap[id];
    const i=grid.findIndex(p=>p[1]>=10 && p[0]>=position*100-12);
    const mark=grid[Math.max(0,i)];
    const beat=((grid[Math.max(0,i)+1]?.[0]||mark[0]+94)-mark[0])/100;
    const at=mark[0]/100;
    const lead=Math.min(at,Math.max(.35,Math.min(.69,beat*.61)));
    return {at,seek:at-lead,lead,beat,pitch:mark[3],db:mark[4]};
  }
  // 用实际拍点间距，不给有自由速度的演奏套固定 BPM。偏好句界、休止、协和音程。
  function editPoint(id,now,duration,target,entry) {
    const grid=cueMap[id], ending=target==='dawn';
    const choices=[];
    for(let i=0;i<grid.length;i++){
      const [cs,weight,from,,db]=grid[i];
      let wait=cs/100-now;
      if(wait<1.04) wait+=duration;
      if(wait<1.04 || wait>(ending?3.75:2.95))continue;
      const beat=(cs-(grid[i-1]?.[0]||cs-94))/100;
      const interval=(entry.pitch+12-from)%12;
      const clash=[1,6,11].includes(interval);
      const rank=(weight>=10?3:0)+(weight%10)*.38-Math.abs(wait-(ending?2.6:1.8))*.94
        +(clash?-1.7:[0,5,7].includes(interval) ? .7:0)-.09*db;
      choices.push({rank,beat,wait,from,clash,cs});
    }
    return choices.sort((a,b)=>b.rank-a.rank)[0];
  }
  // 一点拨弦和一条缓慢起伏的笙音跨过接缝，取两边都能容纳的音。
  function bridge(ctx,bus,hall) {
    const bed=ctx.createGain(),notes=new Map();
    bed.connect(bus);
    const send=ctx.createGain();send.gain.value=.28;bed.connect(send);send.connect(hall);
    function tone(midi,soft) {
      const key=2*midi+Number(soft);
      if(notes.has(key))return notes.get(key);
      const hz=440*2**((midi-69)/12),rate=22050;
      const b=ctx.createBuffer(1,rate*4,rate),data=b.getChannelData(0);
      const sin=Math.sin;
      for(let i=0;i<data.length;i++) {
        const t=i/rate,p=2*Math.PI*hz*t;
        data[i]=soft ? .52*sin(p+.04*sin(13*t))+.29*sin(1.002*p)+.13*sin(2*p)+.05*sin(3*p)
          : Math.min(1,t*88)*Math.exp(-2.25*t)*(sin(p)+.36*sin(2.001*p)+.2*sin(3.009*p)*Math.exp(-4*t));
      }
      notes.set(key,b);
      return b;
    }
    let group;
    function stop(){
      if(!group)return;
      const t=ctx.currentTime;
      group.gain.setTargetAtTime(0,t,.035);
      group=null;
    }
    function play(cut,entry,to,land){
      stop();
      group=ctx.createGain();group.connect(bed);
      const bright=to==='dawn', tense=to==='watch';
      const cost=(a,b)=>[0,5,1.5,1,1,0,6,0,1,1,1.5,5][(a-b+12)%12];
      const pitches=[9,2,4,11,7];
      const score=p=>cost(p,cut.from)+cost(p,entry.pitch);
      const pivot=pitches.sort((a,b)=>score(a)-score(b))[0];
      const root=48+pivot-(tense?12:0);
      function voice(midi,start,peak,end,gain,soft) {
        const node=ctx.createBufferSource(),level=ctx.createGain();
        node.buffer=tone(midi,soft);node.connect(level);level.connect(group);
        level.gain.setValueAtTime(0,start);
        level.gain.linearRampToValueAtTime(gain,peak);
        level.gain.exponentialRampToValueAtTime(.00001,end);
        node.start(start);node.stop(end);
      }
      const beat=Math.min(cut.wait-.09,cut.beat);
      voice(root,land-beat,land-.06,land+(bright?2.65:1.95),bright ? .022:.015,true);
      voice(root+(tense?12:24),land-beat,land-beat+.033,land+1.22,tense ? .012:.009,false);
      if(bright)voice(60+entry.pitch,land+entry.beat,land+entry.beat+.05,land+entry.beat+2,.012,false);
    }
    return {play,stop};
  }
  function soundtrack(ctx,bus,hall) {
    const slots=[],positions=new Map(),failed=new Set(),glue=bridge(ctx,bus,hall);
    let active=false,wanted='',blocked=false,serial=0,frame=0,timer=0,launch=0,timeout=0;
    let current=null,incoming=null,transitioning=false;
    let since=0,lastTrack='',retryTimer=0,failures=0;
    // Bound network recovery. User gestures and connectivity changes can
    // re-arm it even after a prolonged outage without reloading the game.
    function recheck(){
      if(!active||!visible()||!wanted||blocked||incoming)return;
      failed.clear();
      if(current?.id===wanted&&!current.a.error)return;
      load(wanted,true);
    }
    function scheduleRetry(){
      if(retryTimer||blocked||!active||failures>=3)return;
      retryTimer=setTimeout(()=>{
        retryTimer=0;
        recheck();
      },[2300,8500,30000][failures++]);
    }
    function retry(){
      if(!active||!visible()||!wanted||incoming)return;
      if(blocked){load(wanted,true);return}
      if(!current){
        if(!retryTimer && failed.size){failures=0;recheck()}
        return;
      }
      // iOS can independently pause the HTML element on an interruption
      // without changing document visibility or AudioContext.state.
      if(current.a.paused){
        const s=current,token=serial;
        s.a.play().catch(err=>{if(active&&current===s&&token===serial)fallback(s,s.id,err)});
      }
    }
    function healthy(s){
      if(s.id!==wanted){if(failed.has(wanted))scheduleRetry();return}
      clearTimeout(retryTimer);retryTimer=0;failures=0;failed.clear();
    }
    const isAmbient=id=>['courtyard','ferry','watch'].includes(id);
    function makeSlot(){
      const a=new Audio();
      a.loop=true;
      a.preload='none';
      const s={a,id:'',volume:0};
      // In WebKit an element started at zero volume can be paused automatically
      // when its volume rises outside the initial tap. Fade the audio graph, not
      // the media element. Local files still require native volume control.
      a.volume=0;
      s.locked=a.volume!==0;
      if(location.protocol!=='file:' && ctx.createMediaElementSource) {
        let src;
        try{src=ctx.createMediaElementSource(a)}catch{slots.push(s);return s}
        a.volume=1;
        // 网络版用音频时钟和独立的混响发送。本地文件直接走媒体音量。
        s.level=ctx.createGain();s.level.gain.value=0;
        s.wet=ctx.createGain();s.wet.gain.value=0;
        const filter=ctx.createBiquadFilter();filter.frequency.value=1950;
        src.connect(s.level);s.level.connect(bus);
        src.connect(filter);filter.connect(s.wet);s.wet.connect(hall);
      }
      slots.push(s);
      return s;
    }
    const level=s=>s.id==='yanxiashu' ? .93:s.id==='dawn' ? .92:.82;
    function set(s,v,wet=0){
      s.volume=v;
      if(s.level){
        s.level.gain.setTargetAtTime(v,ctx.currentTime,.016);
        s.wet.gain.setTargetAtTime(wet,ctx.currentTime,.023);
      }else if(!s.locked)s.a.volume=v;
    }
    function park(s,save=true){
      if(!s)return;
      const a=s.a;
      a.onerror=a.onseeked=a.onloadeddata=a.oncanplay=a.onplaying=a.onloadedmetadata=null;
      if(save && a.currentTime>0) positions.set(s.id,a.currentTime);
      a.pause();set(s,0);
    }
    function clear(){
      ++serial;
      clearTimeout(timer);clearTimeout(launch);clearTimeout(timeout);
      cancelAnimationFrame(frame);
      transitioning=false;
    }
    function recover(){
      if(!incoming)return;
      if(current && incoming.volume>current.volume) [current,incoming]=[incoming,current];
      park(incoming,incoming.volume>.2);
      incoming=null;
      if(current)set(current,level(current));
      glue.stop();
    }
    function fallback(s,id,err){
      clear();
      blocked=err?.name==='NotAllowedError';
      if(!blocked)failed.add(id);
      park(s,current===s);
      incoming=null;glue.stop();
      if(current===s)current=null;
      if(current)set(current,level(current));
      else if(!blocked && id!=='yanxiashu' && !failed.has('yanxiashu')) load('yanxiashu');
      scheduleRetry();
    }
    const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
    function start(s,token){
      const a=s.a;
      a.onplaying=()=>{
        if(token!==serial)return;
        a.onplaying=null;clearTimeout(timeout);
        current=s;incoming=null;healthy(s);
        const t=ctx.currentTime;
        since=t;
        if(wanted!==s.id && !failed.has(wanted))change(true);
        function tick(){
          if(token!==serial)return;
          const u=(ctx.currentTime-t)/.5;
          set(s,level(s)*Math.sin(Math.PI*.5*smooth(u)));
          if(u<1)frame=requestAnimationFrame(tick);
        }
        tick();
      };
      a.play().catch(e=>{if(token===serial)fallback(s,s.id,e)});
    }
    function conduct(s,entry,token) {
      const old=current, a=s.a;
      const cut=editPoint(old.id,old.a.currentTime,old.a.duration,s.id,entry);
      if(!cut || !Number.isFinite(cut.wait)) {
        // 无法取得时间轴时仍让旧声部自然收住。
        park(old);current=null;start(s,token);return;
      }
      const land=ctx.currentTime+cut.wait;
      const warm=s.id==='dawn';
      const lead=Math.min(cut.wait-.05,cut.beat*(warm?1.88:1.26));
      const tail=entry.beat*(warm?1.78:s.id==='watch' ? .90:1.18);
      const oldGain=level(old),newGain=level(s);
      const balance=Math.min(1.13,Math.max(.76,10**(-entry.db/46)));
      let live=false,attack=land;
      transitioning=true;
      glue.play(cut,entry,s.id,land);
      // 先用静音预卷定位，待曲目真的可播才开始收走原声。保留完整的首个音头。
      a.onplaying=()=>{
        if(token!==serial)return;
        a.onplaying=null;clearTimeout(timeout);
        live=true;
        attack=ctx.currentTime+entry.at-a.currentTime;
      };
      const preRoll=s.level?0:.037;
      launch=setTimeout(()=>{
        if(token!==serial)return;
        a.play().catch(err=>{if(token===serial)fallback(s,s.id,err)});
      },Math.max(0,(land-ctx.currentTime-entry.lead-preRoll)*1000));
      function tick(){
        if(token!==serial)return;
        if(live && a.paused){
          fallback(s,s.id,{name:'NotAllowedError'});
          return;
        }
        const now=ctx.currentTime;
        const before=smooth((now-land+lead)/lead);
        const after=live?smooth((now-attack)/tail):0;
        // 略早释放不协和的旧音。新声部接住重拍，旧声部只留下衰减的空间声。
        const intro=live?smooth((now-attack+entry.lead)/entry.lead):0;
        const turn=(cut.clash ? .38:.25)*before+(cut.clash ? .43:.46)*intro+(cut.clash ? .19:.29)*after;
        set(old,oldGain*Math.cos(turn*Math.PI/2),(.22+.13*Number(warm))*before*(1-after));
        set(s,newGain*Math.sin((.71*intro+.29*after)*Math.PI/2)*(balance+(1-balance)*after));
        if(after<1){frame=requestAnimationFrame(tick);return}
        park(old);set(s,newGain);current=s;incoming=null;transitioning=false;since=ctx.currentTime;healthy(s);
        if(wanted!==s.id && !failed.has(wanted)) change(true);
      }
      tick();
    }
    function load(id,restoring=false){
      if(!active || !visible())return;
      if(failed.has(id)){
        if(current||failed.has('yanxiashu'))return;
        id='yanxiashu';
      }
      if(current?.id===id && !current.a.paused){blocked=false;set(current,level(current));return}
      clear();
      const token=serial;
      blocked=false;
      const fixed=current && !current.level && current.locked;
      const s=slots.find(v=>v!==current&&v.id===id) || slots.find(v=>v!==current) || makeSlot();
      const a=s.a;
      incoming=s;
      const pos=restoring || !['dawn','yanxiashu'].includes(id)?positions.get(id)||0:0;
      const entry=entrance(id,pos);
      const cue=current?entry.seek:pos;
      const fail=err=>{if(serial===token)fallback(s,id,err)};
      a.onerror=fail;
      timeout=setTimeout(()=>fail(new Error('Audio timeout')),14000);
      let positioned=false;
      function prepare(){
        if(serial!==token || !incoming || a.readyState<1)return;
        if(!positioned){
          positioned=true;
          if(Math.abs(a.currentTime-cue)>.012){a.currentTime=cue;return}
        }
        if(a.seeking||a.readyState<3)return;
        a.onseeked=a.onloadeddata=a.oncanplay=a.onloadedmetadata=null;
        if(fixed){park(current);current=null}
        if(current)conduct(s,entry,token);
        else start(s,token);
      }
      const fresh=id!==s.id || a.error;
      if(fresh){
        s.id=id;a.loop=true;a.preload='auto';a.src='assets/audio/'+id+'.mp3';
      }
      if(!current && !cue){
        if(a.currentTime>0)a.currentTime=0;
        start(s,token);
      }else{
        a.onseeked=a.onloadeddata=a.oncanplay=a.onloadedmetadata=prepare;
        if(fresh)a.load();else prepare();
      }
    }
    function change(force=false){
      const id=scoreFor(scene);
      if(!active||(!force&&id===wanted))return;
      wanted=id;
      clearTimeout(timer);
      if(transitioning && incoming?.volume>.15 && current?.volume>.15)return;
      // Keep the first gesture's play request alive on a slow network.
      // Re-evaluate the last destination when its audio clock starts.
      if(incoming && !current)return;
      if(incoming && incoming.id!==id){clear();recover()}
      if(current?.id===id || incoming?.id===id)return;
      // Keep the same cue through short visits and menu changes. The ambient
      // layers still respond immediately. Night trial and finale keep their beat.
      const roaming=scene.phase==='life' && isAmbient(current?.id) && isAmbient(id);
      const wait=roaming?Math.max(12,45-(ctx.currentTime-since)):id==='dawn'?0:1.2;
      timer=setTimeout(()=>load(id),wait*1000);
    }
    return {
      change,
      retry,
      online(){if(failed.size){clearTimeout(retryTimer);retryTimer=0;failures=0;recheck()}},
      resume(){
        if(active){retry();return}
        active=true;failed.clear();failures=0;
        wanted=scoreFor(scene);
        const restore=scene.phase==='life' && isAmbient(wanted) && isAmbient(lastTrack)
          && !failed.has(lastTrack) ? lastTrack : wanted;
        load(restore,true);
        // WebKit grants media activation per element. Initialize the spare
        // crossfade deck in this same tap, with 10 ms of local silent PCM.
        if(slots.length===1 && /AppleWebKit/.test(navigator.userAgent) && !/(Chrome|Chromium|Edg)\//.test(navigator.userAgent)){
          const spare=makeSlot(),a=spare.a;
          a.loop=false;
          a.src='data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
          a.play().then(()=>{if(!spare.id)a.pause()}).catch(()=>{});
        }
        if(restore!==wanted){
          // Reconsider the destination once the restored cue is audible.
          timer=setTimeout(()=>change(true),12000);
        }
      },
      pause(){
        if(!active)return;
        active=false;clear();glue.stop();
        clearTimeout(retryTimer);retryTimer=0;
        lastTrack=(incoming && incoming.volume>(current?.volume||0) ? incoming : current)?.id||'';
        for(const s of slots)park(s,s===current || s.volume>.18);
        current=incoming=null;
      }
    };
  }

  function create(ctx) {
    const rnd = Math.random, sin = Math.sin, tau = 2*Math.PI;
    const gain = (to, level) => {
      const n = ctx.createGain(); n.gain.value = level; n.connect(to); return n;
    };
    const master = gain(ctx.destination,0);
    const musicBed=gain(ctx.destination,1);
    const hall=ctx.createConvolver();
    const music=soundtrack(ctx,musicBed,hall);
    const ui = gain(master,.70), fx = gain(master,.80);
    const air = gain(master,0);
    function buffer(seconds, fill, stereo=false, rate=22050) {
      const b = ctx.createBuffer(stereo?2:1,Math.round(seconds*rate),rate);
      for(let c=0;c<b.numberOfChannels;c++) {
        const d=b.getChannelData(c);
        for(let i=0;i<d.length;i++) d[i]=fill(i/rate,i,c);
      }
      return b;
    }
    // A diffuse courtyard tail, with a short gap before the first stone reflection.
    // Synthesize long loops between UI frames instead of blocking the initial
    // tap. Keep one pending job at most and stop scheduling when backgrounded.
    const jobs=[];
    let pending=0;
    const idle=window.requestIdleCallback
      ? cb=>window.requestIdleCallback(cb,{timeout:450})
      : cb=>setTimeout(cb,45);
    const cancelIdle=window.cancelIdleCallback?.bind(window)||clearTimeout;
    function prepare(){
      if(pending || !jobs.length || !enabled || !visible())return;
      pending=idle(()=>{
        pending=0;
        if(!enabled || !visible())return;
        jobs.shift()();
        prepare();
      });
    }
    jobs.push(()=>{hall.buffer=buffer(2.7,t=>t<.032?0:(rnd()-.5)*Math.exp(-2.7*t),true,ctx.sampleRate)});
    const hallReturn=gain(master,.35);hall.connect(hallReturn);
    fx.connect(gain(hall,.34)); ui.connect(gain(hall,.16));
    function play(bus, b, t, amp, pitch=1, pan=0, loop=false) {
      const s=ctx.createBufferSource();
      s.buffer=b; s.loop=loop; s.playbackRate.value=pitch;
      let out=bus;
      if (pan && ctx.createStereoPanner) {
        out=ctx.createStereoPanner(); out.pan.value=pan; out.connect(bus);
      }
      s.connect(gain(out,amp)); s.start(t);
    }
    // Two incommensurate rain layers. Fade both ends before wrapping.
    function noise(seconds,smooth) {
      let low=0, mid=0;
      return buffer(seconds,t=>{
        low=low*smooth+(rnd()-.5)*(1-smooth);
        mid+=.012*(low-mid);
        return (low-mid)*Math.min(1,t*5,(seconds-t)*5);
      });
    }
    jobs.push(()=>play(air,noise(5.37,.82),ctx.currentTime,1,.85,-.44,true));
    jobs.push(()=>play(air,noise(7.13,.71),ctx.currentTime,.84,.97,.44,true));
    // 河水由慢起伏的低频水声与小片浪花组成，冬季保留低声部。
    const river=gain(master,0), drops=gain(master,0);
    jobs.push(()=>{
    const shoreline=buffer(13.7,(()=>{
      let low=0,foam=0;
      return t=>{
        const r=rnd()-.5;
        low+=.06*(r-low);
        foam+=.35*(r-foam);
        const swell=(.51+.24*sin(1.63*t)+.2*sin(2.54*t+.3))**2;
        return Math.min(1,t*2,(13.7-t)*2)*(.9*low*(.4+swell)+.45*foam*swell*swell);
      };
    })());
    play(river,shoreline,ctx.currentTime,1,.7,-.35,true);
    play(river,shoreline,ctx.currentTime+2.6,.7,.89,.42,true);
    });
    // 雨落檐瓦和偶尔滴入水缸的细响。每个落点的衰减、音高独立。
    jobs.push(()=>{
    const eaves=ctx.createBuffer(1,Math.round(11.42*22050),22050);
    const d=eaves.getChannelData(0);
    for(let k=0;k<61;k++){
      const offset=Math.floor(rnd()*(d.length-5400)),hz=470+rnd()*1150;
      const a=rnd()**3*.36+.025;
      for(let j=1;j<5300;j++){
        const t=j/eaves.sampleRate;
        d[offset+j]+=a*Math.min(1,t*1100)*Math.exp(-t*32)*
          (.62*sin(tau*hz*t*(1+.036*Math.exp(-t*80)))+.38*(rnd()-.5));
      }
    }
    play(drops,eaves,ctx.currentTime,1,.82,.3,true);
    });
    let inside=false;
    function mix() {
      inside=['ledger','council','archive-vault','seal','witness'].includes(scene.place);
      const rain=scene.place==='rain-platform' && scene.season!==3;
      const shore=['ferry','water-gate'].includes(scene.place);
      const winter=scene.season===3;
      const t=ctx.currentTime;
      air.gain.setTargetAtTime(inside ? .004:rain ? .058:winter ? .009:shore ? .012:.018,t,.65);
      river.gain.setTargetAtTime(shore?(winter ? .057:.094):0,t,.73);
      drops.gain.setTargetAtTime(rain ? .081:shore ? .018:0,t,.58);
      hallReturn.gain.setTargetAtTime(inside ? .58:.28,t,.5);
      musicBed.gain.setTargetAtTime(scene.phase==='life'&&scene.period===2 ? .80:1,t,1.2);
      music.change();
    }
    // The plucked string has independently decaying, slightly stiff partials;
    // nail attack and sliding pitch precede the softer resonating body.
    const strings = new Map();
    function string(note) {
      if(strings.has(note)) return strings.get(note);
      const f=tau*440*2**((note-69)/12);
      let wood=0;
      const b=buffer(4.6,t=>{
        wood=.73*wood+.27*(rnd()-.5);
        const p=f*(t+.00032*(1-Math.exp(-46*t))+.000053*sin(28*t)*Math.min(t,1));
        const e=Math.exp(-t*(.98+note*.005));
        return Math.min(1,t*280)*(
          e*(sin(p)+.40*e*sin(2.001*p)+.26*e*sin(3.004*p)+.14*e*e*sin(5.018*p))+
          Math.exp(-29*t)*(.24*sin(1188*t)+.78*wood)+.06*e*sin(p*1.003)
        )*Math.min(1,(4.6-t)*6);
      });
      strings.set(note,b); return b;
    }
    const bell=buffer(3.7,t=>Math.min(1,t*160)*Math.exp(-1.52*t)*
      (sin(1845*t)+.43*sin(1850*t)+.23*sin(4812*t)*Math.exp(-2*t)+.13*sin(7679*t)*Math.exp(-4*t)));
    const knock=buffer(.29,t=>Math.min(1,t*900)*Math.exp(-25*t)*
      (sin(1190*t)+.49*sin(2011*t)+.29*sin(3431*t)+(rnd()-.5)*Math.exp(-45*t)));
    // 指腹、纸纤维、木案和铜钱。只给关键决定加低频确认声。
    function friction(seconds,smoothing,folds) {
      let v=0,lo=0;
      return buffer(seconds,t=>{
        const p=t/seconds;
        v+=smoothing*(rnd()-.5-v);
        lo+=.07*(v-lo);
        return (v-lo)*sin(Math.PI*p)**1.6*(.32+.68*sin(folds*Math.PI*p+1.45*sin(4*p))**2);
      });
    }
    const paper=friction(.32,.57,3),brush=friction(.48,.4,5);
    const seal=buffer(.38,t=>Math.min(1,t*740)*Math.exp(-19*t)*(
      .68*sin(830*t+1.4*(1-Math.exp(-60*t)))+.38*sin(1543*t)+.2*sin(3343*t)+.44*Math.exp(-87*t)*(rnd()-.5)));
    const coin=buffer(.63,t=>Math.min(1,950*t)*Math.exp(-11*t)*(
      .65*sin(5217*t)+.3*sin(8360*t)+.24*sin(12513*t)*Math.exp(-9*t)));
    const gate=buffer(.97,t=>Math.min(1,t*8,(.97-t)*4)*
      (.52+.24*sin(30*t)+.1*sin(77*t))*(sin(457*t+17*sin(6*t))+.42*sin(920*t+32*sin(6*t))+.08*(rnd()-.5)));
    let lastTurn=-4;
    function cue(action,key) {
      const t=ctx.currentTime, rate=.95+rnd()*.1;
      const k=key.split(':')[0];
      if(['start','short','resume'].includes(action)) {
        play(fx,knock,t,.104,.74);play(fx,gate,t+.08,.032);
        play(fx,bell,t+.45,.026,.75,.23);
      } else if (action==='life-pick' && typeof state!=='undefined' && state.life?.open==='shop') {
        play(fx,coin,t,.042,rate);play(fx,coin,t+.072,.026,rate*1.21,.18);
        play(ui,knock,t+.08,.039,.71);
      } else if(['choose','life-pick'].includes(action)) {
        play(fx,seal,t,.15,rate);play(fx,knock,t+.047,.027,rate*1.24);
        play(fx,paper,t+.023,.031,1.48);
      } else if (k==='site'||k==='walk') {
        play(ui,knock,t,.068,rate*.72,-.14);
        play(fx,knock,t+.147,.042,rate*.65,.12);
      } else if(k==='map'||action==='map-list') {
        play(ui,paper,t,.087,.86,-.18);
        play(ui,knock,t+.16,.04,.78,.2);
      } else if(['invest','buy'].includes(k)) {
        play(fx,coin,t,.048,rate);play(fx,coin,t+.065,.026,rate*1.29,.16);
      } else if(['ask','probe'].includes(action)||k==='visit') {
        play(ui,brush,t,.11,rate,-.11);
        if(t-lastTurn>1.6) play(fx,string(62),t+.08,.035,1,.12);
        lastTurn=t;
      } else if(action==='date-pick'){
        play(ui,brush,t,.065,rate*1.03);
      } else if(['continue','life-next','life-follow'].includes(action)) {
        play(fx,paper,t,.097,rate);
        if(t-lastTurn>3) play(fx,string(57),t+.10,.019);
        lastTurn=t;
      } else if(['roster','clues','log','help','person','guide','scroll'].includes(action)||
                ['people','diary','career','person','letter'].includes(k)) {
        play(ui,paper,t,.086,rate*1.18);
      } else if(['close','title','guide-back'].includes(action)) {
        play(ui,knock,t,.041,rate*.78);
      } else play(ui,knock,t,.046,rate*1.62);
    }
    let pauseTimer;
    return {
      mix,cue,
      closed:()=>ctx.state==='closed',
      online:music.online,
      unlock(){
        if(ctx.state!=='running')ctx.resume().catch(()=>{});
        music.retry();
      },
      resume() {
        clearTimeout(pauseTimer);
        ctx.resume().catch(()=>{});
        master.gain.setTargetAtTime(.83,ctx.currentTime,.08);
        mix();music.resume();prepare();
      },
      suspend() {
        music.pause();
        if(pending){cancelIdle(pending);pending=0}
        clearTimeout(pauseTimer);
        master.gain.setTargetAtTime(0,ctx.currentTime,.012);
        if(document.hidden) ctx.suspend().catch(()=>{});
        else pauseTimer=setTimeout(()=>ctx.suspend().catch(()=>{}),90);
      }
    };
  }
})();
