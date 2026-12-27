/* Juegos de Mesa del Búho — dado 3D con física, sonidos reales sintetizados, fichas que saltan y jugadores en el mismo móvil */
'use strict';
(function(){
/* ===================== SONIDO ===================== */
let AC=null,NOISE=null,MASTER=null;
function ac(){if(!get('snd',true))return null;try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();MASTER=AC.createDynamicsCompressor();MASTER.threshold.value=-14;MASTER.ratio.value=4;MASTER.connect(AC.destination);
  const n=AC.createBuffer(1,AC.sampleRate*1,AC.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;NOISE=n}
  if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
/* golpe: ruido filtrado + cuerpo tonal (madera, plástico, hueso) */
function hit(t,{f=900,q=6,dur=.05,g=.5,body=0,bf=200,bd=.08,hp=0}){const a=AC;
 const s=a.createBufferSource();s.buffer=NOISE;s.playbackRate.value=.8+Math.random()*.4;const bp=a.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=q;
 const gn=a.createGain();gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+.002);gn.gain.exponentialRampToValueAtTime(.0005,t+dur);
 let last=bp;if(hp){const h=a.createBiquadFilter();h.type='highpass';h.frequency.value=hp;bp.connect(h);last=h}
 s.connect(bp);last.connect(gn);gn.connect(MASTER);s.start(t,Math.random()*.5);s.stop(t+dur+.02);
 if(body){const o=a.createOscillator(),og=a.createGain();o.type='sine';o.frequency.setValueAtTime(bf*1.25,t);o.frequency.exponentialRampToValueAtTime(bf,t+bd*.6);
  og.gain.setValueAtTime(0,t);og.gain.linearRampToValueAtTime(body,t+.003);og.gain.exponentialRampToValueAtTime(.0005,t+bd);o.connect(og);og.connect(MASTER);o.start(t);o.stop(t+bd+.02)}}
function tone(t,f,dur,g,type='sine',det=0){const a=AC,o=a.createOscillator(),gn=a.createGain();o.type=type;o.frequency.value=f;o.detune.value=det;
 gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+.01);gn.gain.exponentialRampToValueAtTime(.0005,t+dur);o.connect(gn);gn.connect(MASTER);o.start(t);o.stop(t+dur+.05)}
function bell(t,f,g=.18,dur=.9){tone(t,f,dur,g,'sine');tone(t,f*2.01,dur*.6,g*.35,'sine');tone(t,f*3.02,dur*.35,g*.15,'sine')}
function whoosh(t,dur=.4,g=.25,up=true){const a=AC,s=a.createBufferSource();s.buffer=NOISE;const bp=a.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.2;
 bp.frequency.setValueAtTime(up?300:2600,t);bp.frequency.exponentialRampToValueAtTime(up?2600:260,t+dur);const gn=a.createGain();gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+dur*.4);gn.gain.exponentialRampToValueAtTime(.0005,t+dur);
 s.connect(bp);bp.connect(gn);gn.connect(MASTER);s.start(t);s.stop(t+dur+.05)}
const SND={
 /* dado en la mano: traqueteo */
 shake(t){for(let i=0;i<7;i++)hit(t+i*.055+Math.random()*.02,{f:2600+Math.random()*1200,q:4,dur:.03,g:.22,hp:1200})},
 /* golpe del dado contra el tablero (fuerza 0..1) */
 bounce(t,k=1){hit(t,{f:1700+Math.random()*500,q:3,dur:.06,g:.55*k,body:.5*k,bf:180+Math.random()*40,bd:.09});hit(t+.012,{f:3400,q:5,dur:.025,g:.18*k,hp:2000})},
 /* rodar: pequeños clics */
 tumble(t,n=4,k=.4){for(let i=0;i<n;i++)hit(t+i*.045+Math.random()*.015,{f:2200+Math.random()*900,q:5,dur:.025,g:.18*k,hp:1400})},
 /* ficha de madera que salta a una casilla */
 step(t,i=0){const bf=420+((i%6)*18)+Math.random()*20;hit(t,{f:1400,q:2.5,dur:.04,g:.35,body:.42,bf,bd:.07})},
 /* ficha apoyada con decisión */
 place(t){hit(t,{f:1100,q:2,dur:.06,g:.45,body:.6,bf:300,bd:.12});hit(t+.008,{f:2600,q:4,dur:.02,g:.15,hp:1500})},
 /* comer ficha: golpe seco + silbido de vuelta a casa */
 capture(t){hit(t,{f:800,q:1.5,dur:.12,g:.7,body:.8,bf:120,bd:.2});whoosh(t+.08,.55,.28,false);bell(t+.12,880,.08,.3)},
 /* llegar a la meta */
 /* ===== Números del Búho ===== */
 /* acierto: campanita clara */
 ding(t,n){const k=Math.min(6,n||0);bell(t,1047*Math.pow(1.06,k),.12,.9);bell(t+.07,1568*Math.pow(1.06,k),.08,.8)},
 /* fallo suave (no asusta) */
 buzz(t){tone(t,196,.16,.09,'triangle',-20);tone(t+.1,165,.2,.08,'triangle')},
 /* escribir un número con tiza/lápiz */
 scribble(t){const a=AC,s=a.createBufferSource();s.buffer=NOISE;const bp=a.createBiquadFilter();bp.type='bandpass';bp.Q.value=2.5;bp.frequency.value=3200;const g=a.createGain();g.gain.setValueAtTime(0,t);for(let i=0;i<4;i++){g.gain.linearRampToValueAtTime(.05,t+i*.035+.01);g.gain.linearRampToValueAtTime(.005,t+i*.035+.03)}s.connect(bp).connect(g).connect(a.destination);s.start(t);s.stop(t+.18)},
 /* balanza: golpe metálico y crujido del brazo */
 scale(t){hit(t,{f:1400,q:8,dur:.06,g:.35,body:.4,bf:330,bd:.12});tone(t+.05,880,.5,.04,'sine');tone(t+.06,1320,.4,.02,'sine')},
 /* reloj: tic-tac */
 clock(t){hit(t,{f:3600,q:9,dur:.015,g:.18,hp:2500});hit(t+.5,{f:2900,q:9,dur:.015,g:.14,hp:2000})},
 /* racha de aciertos: arpegio que sube */
 combo(t,n){const b=[523,659,784,1047,1319];for(let i=0;i<Math.min(5,(n||3));i++)bell(t+i*.06,b[i],.1,.6)},
 /* ficha numérica que se coloca */
 place2(t){hit(t,{f:2100,q:4,dur:.03,g:.3,body:.25,bf:500,bd:.05})},
 /* combinar dos números */
 merge(t){whoosh(t,.12,.06,false);bell(t+.08,1319,.09,.5)},
 goal(t){[523,659,784,1047].forEach((f,i)=>bell(t+i*.09,f,.16,1.1))},
 /* seis: dos campanitas */
 six(t){bell(t,988,.12,.5);bell(t+.1,1319,.12,.6)},
 /* casilla especial buena (oca, puente) */
 lucky(t){whoosh(t,.35,.18,true);[784,988,1175].forEach((f,i)=>bell(t+.12+i*.07,f,.12,.6))},
 /* casilla mala (pozo, cárcel, calavera) */
 bad(t){tone(t,330,.35,.16,'triangle');tone(t+.18,247,.5,.16,'triangle');tone(t+.36,196,.7,.14,'triangle')},
 nope(t){tone(t,220,.12,.12,'square',-10);tone(t+.08,180,.16,.1,'square')},
 tick(t){hit(t,{f:3000,q:6,dur:.02,g:.15,hp:2000})},
 turn(t){bell(t,660,.09,.4)},
 win(t){[523,659,784].forEach((f,i)=>bell(t+i*.12,f,.18,.8));[1047,1319,1568].forEach((f,i)=>bell(t+.42+i*.05,f,.14,1.2))},
 lose(t){[392,349,311,262].forEach((f,i)=>tone(t+i*.16,f,.5,.12,'triangle'))},
 /* tiza sobre pizarra */
 chalk(t){const a=AC;for(let i=0;i<2;i++){const s=a.createBufferSource();s.buffer=NOISE;const bp=a.createBiquadFilter();bp.type='bandpass';bp.Q.value=2.5;const t0=t+i*.13;bp.frequency.setValueAtTime(2600,t0);bp.frequency.linearRampToValueAtTime(4200,t0+.11);const gn=a.createGain();gn.gain.setValueAtTime(0,t0);gn.gain.linearRampToValueAtTime(.2,t0+.02);gn.gain.linearRampToValueAtTime(.12,t0+.08);gn.gain.exponentialRampToValueAtTime(.0005,t0+.12);s.connect(bp);bp.connect(gn);gn.connect(MASTER);s.start(t0,Math.random()*.5);s.stop(t0+.14)}hit(t+.26,{f:1200,q:2,dur:.03,g:.15})},
 /* ficha de 4 en raya que cae por la columna y rebota */
 drop(t,n=3){whoosh(t,.16,.08,false);const tt=t+.14;hit(tt,{f:1600,q:3,dur:.05,g:.5,body:.45,bf:240,bd:.1});hit(tt+.09,{f:1900,q:4,dur:.03,g:.22,body:.15,bf:260,bd:.05});hit(tt+.15,{f:2100,q:4,dur:.02,g:.1})},
 /* reversi: se coloca y las fichas se dan la vuelta en cadena */
 flip(t,n=2){hit(t,{f:1300,q:2,dur:.05,g:.45,body:.5,bf:280,bd:.1});for(let i=0;i<Math.min(6,n);i++)hit(t+.12+i*.07,{f:2600+i*120,q:5,dur:.025,g:.2,hp:1500})},
 /* piedra de go sobre goban de madera: clac nítido */
 stone(t){hit(t,{f:3200,q:5,dur:.03,g:.55,body:.35,bf:950,bd:.05,hp:1200});hit(t+.004,{f:1100,q:2,dur:.08,g:.25,body:.3,bf:300,bd:.12})},
 /* pieza de ajedrez con fieltro: golpe sordo */
 chess(t){hit(t,{f:700,q:1.5,dur:.07,g:.45,body:.55,bf:170,bd:.13});hit(t+.01,{f:1500,q:2,dur:.03,g:.12})},
 /* semillas de mancala cayendo en los hoyos */
 seeds(t,n=4){for(let i=0;i<Math.min(8,n);i++)hit(t+i*.075+Math.random()*.02,{f:2400+Math.random()*900,q:4,dur:.03,g:.25,body:.12,bf:600+Math.random()*200,bd:.04,hp:900})},
 /* ficha de backgammon: clac de baquelita */
 checker(t){hit(t,{f:1900,q:3,dur:.04,g:.5,body:.45,bf:380,bd:.07});hit(t+.01,{f:3200,q:5,dur:.02,g:.15,hp:2000})},
 /* levantar una pieza para moverla */
 pick(t){hit(t,{f:2400,q:4,dur:.025,g:.22,body:.18,bf:640,bd:.04,hp:1200})},
 /* una semilla en un hoyo */
 seed(t){hit(t,{f:2600+Math.random()*900,q:4,dur:.03,g:.32,body:.16,bf:620+Math.random()*220,bd:.05,hp:900});if(Math.random()<.5)hit(t+.035,{f:3000,q:5,dur:.018,g:.1,hp:1500})},
 /* flota: cañonazo y explosión */
 boom(t){whoosh(t,.18,.12,true);const a=AC,o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(120,t+.16);o.frequency.exponentialRampToValueAtTime(38,t+.7);g.gain.setValueAtTime(0,t+.16);g.gain.linearRampToValueAtTime(.7,t+.18);g.gain.exponentialRampToValueAtTime(.0005,t+.8);o.connect(g);g.connect(MASTER);o.start(t+.16);o.stop(t+.85);
  const s=a.createBufferSource();s.buffer=NOISE;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(2200,t+.16);lp.frequency.exponentialRampToValueAtTime(300,t+.9);const ng=a.createGain();ng.gain.setValueAtTime(0,t+.16);ng.gain.linearRampToValueAtTime(.45,t+.19);ng.gain.exponentialRampToValueAtTime(.0005,t+.95);s.connect(lp);lp.connect(ng);ng.connect(MASTER);s.start(t+.16);s.stop(t+1)},
 /* flota: agua */
 splash(t){whoosh(t,.16,.1,true);const a=AC,s=a.createBufferSource();s.buffer=NOISE;const bp=a.createBiquadFilter();bp.type='bandpass';bp.Q.value=.8;bp.frequency.setValueAtTime(900,t+.15);bp.frequency.exponentialRampToValueAtTime(3200,t+.3);bp.frequency.exponentialRampToValueAtTime(500,t+.7);const g=a.createGain();g.gain.setValueAtTime(0,t+.15);g.gain.linearRampToValueAtTime(.35,t+.19);g.gain.exponentialRampToValueAtTime(.0005,t+.75);s.connect(bp);bp.connect(g);g.connect(MASTER);s.start(t+.15);s.stop(t+.8);for(let i=0;i<4;i++)tone(t+.25+i*.06+Math.random()*.03,900+Math.random()*700,.07,.03,'sine')},
 /* sónar al empezar */
 ping(t){tone(t,1180,1.2,.12,'sine');tone(t+.002,1185,1,.05,'sine');tone(t+.45,1180,.9,.04,'sine')},
 /* molino: tres en línea */
 mill(t){hit(t,{f:900,q:2,dur:.07,g:.5,body:.6,bf:220,bd:.14});[659,880,1175].forEach((f,i)=>bell(t+.1+i*.08,f,.12,.7))},
 /* mahjong: pareja que se va */
 match(t){SND.tile(t);SND.tile(t+.09);bell(t+.16,1568,.09,.6);bell(t+.22,2093,.06,.5)},
 /* barajar fichas (dominó, mahjong) */
 shuffle(t){for(let i=0;i<16;i++)hit(t+i*.035+Math.random()*.03,{f:1800+Math.random()*1200,q:3,dur:.035,g:.2+Math.random()*.15,body:.12,bf:450+Math.random()*200,bd:.04})},
 /* colocar el tablero: piezas que se ponen en su sitio */
 setup(t){for(let i=0;i<8;i++)hit(t+i*.06+Math.random()*.02,{f:1100+Math.random()*300,q:2,dur:.04,g:.25,body:.3,bf:260+Math.random()*80,bd:.07})},
 /* pizarra: borrar con el borrador */
 wipe(t){const a=AC,s=a.createBufferSource();s.buffer=NOISE;const bp=a.createBiquadFilter();bp.type='bandpass';bp.Q.value=1;bp.frequency.value=1600;const g=a.createGain();for(let i=0;i<3;i++){g.gain.setValueAtTime(.02,t+i*.18);g.gain.linearRampToValueAtTime(.16,t+i*.18+.08);g.gain.linearRampToValueAtTime(.02,t+i*.18+.17)}g.gain.exponentialRampToValueAtTime(.0005,t+.6);s.connect(bp);bp.connect(g);g.connect(MASTER);s.start(t);s.stop(t+.62)},
 /* jaque: aviso grave */
 check(t){bell(t,523,.14,.6);bell(t+.12,415,.14,.8)},
 /* comprar en la tienda: monedas */
 coins(t){for(let i=0;i<6;i++){const f=2400+Math.random()*1800;tone(t+i*.055,f,.18,.07,'triangle');tone(t+i*.055,f*1.5,.12,.03,'sine')}bell(t+.36,1568,.1,.6)},
 /* abrir la tienda: bolsa */
 bag(t){whoosh(t,.22,.12,true);for(let i=0;i<3;i++)tone(t+.12+i*.04,2600+i*300,.12,.05,'triangle')},
 /* ficha de dominó: clac de hueso */
 tile(t){hit(t,{f:2300,q:3,dur:.04,g:.55,body:.35,bf:520,bd:.05});hit(t+.018,{f:1800,q:3,dur:.035,g:.3})},
 slide(t){const a=AC,s=a.createBufferSource();s.buffer=NOISE;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1400;const gn=a.createGain();gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(.12,t+.05);gn.gain.linearRampToValueAtTime(0,t+.22);s.connect(lp);lp.connect(gn);gn.connect(MASTER);s.start(t);s.stop(t+.25)},
 /* disco (4 en raya, reversi) que cae y gira */
 disc(t){hit(t,{f:1500,q:3,dur:.05,g:.4,body:.45,bf:260,bd:.1});hit(t+.06,{f:1900,q:4,dur:.03,g:.18});hit(t+.1,{f:2100,q:4,dur:.02,g:.1})}
};
BX.snd=(k,arg,delay=0)=>{if(window.__sndLog)window.__sndLog.push([performance.now()+delay*1000,k,arg]);const a=ac();if(!a||!SND[k])return;try{SND[k](a.currentTime+delay+.005,arg)}catch(e){}};
/* para grabar vídeos con sonido: genera el audio de una lista de eventos */
BX._offline=async(evs,dur)=>{const sr=44100,oc=new OfflineAudioContext(1,Math.ceil(sr*dur),sr);const keep=[AC,MASTER,NOISE];AC=oc;MASTER=oc.createDynamicsCompressor();MASTER.threshold.value=-14;MASTER.ratio.value=4;MASTER.connect(oc.destination);
 const n=oc.createBuffer(1,sr,sr),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;NOISE=n;for(const [t,k,a] of evs){try{SND[k](t,a)}catch(e){}}
 const buf=await oc.startRendering();[AC,MASTER,NOISE]=keep;const f=buf.getChannelData(0),out=new Int16Array(f.length);for(let i=0;i<f.length;i++)out[i]=Math.max(-1,Math.min(1,f[i]))*32767;let bin='';const u=new Uint8Array(out.buffer);for(let i=0;i<u.length;i+=32768)bin+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(bin)};
/* los sonidos genéricos del juego pasan a ser de madera en el tablero */
/* cada juego suena con su material y cada situación con su sonido:
   ok = mover/poner · win en partida = jugada buena (comer, molino, pareja, tocado) · bad = error o fallo */
const OK_SND={tres:'chalk',cuatro:'drop',reversi:'flip',damas:'place',ajedrez:'chess',gomoku:'stone',molino:'place',mancala:'seed',backgammon:'checker',mahjong:'pick',domino:'tile',parchis:'place',oca:'step',flota:'place',calculo:'ding',cifras:'merge',sudoku:'scribble',series:'ding',balanza:'scale',magico:'place2'};
const GOOD_SND={damas:'capture',ajedrez:'capture',molino:'mill',mahjong:'match',flota:'boom',backgammon:'capture'};
const BAD_SND={flota:'splash',calculo:'buzz',cifras:'buzz',sudoku:'buzz',series:'buzz',balanza:'buzz',magico:'buzz'};
const START_SND={calculo:'clock',cifras:'shuffle',sudoku:'wipe',series:'setup',balanza:'scale',magico:'setup',tres:'wipe',cuatro:'slide',reversi:'setup',damas:'setup',ajedrez:'setup',gomoku:'setup',molino:'setup',mancala:'seeds',flota:'ping',backgammon:'setup',mahjong:'shuffle',domino:'shuffle',parchis:'shake',oca:'shake'};
const GG=()=>typeof G!=='undefined'?G:null;
const sfx0=window.sfx;window.sfx=function(k){const g=GG();if(!(g&&g.mode))return sfx0&&sfx0(k);const m=g.mode;
 if(k==='ok'){if(m==='reversi')return BX.snd('flip',g.flips||2);BX.snd(OK_SND[m]||'place');if(m==='domino')BX.snd('slide',null,.02);return}
 if(k==='win'){if(g.over)return BX.snd('win');return BX.snd(GOOD_SND[m]||'goal')}
 if(k==='bad')return BX.snd(BAD_SND[m]||'nope');
 if(k==='lose')return BX.snd('lose');
 sfx0&&sfx0(k)};
/* levantar pieza (seleccionar) */
BX.pick=()=>BX.snd('pick');
/* sonido de arranque de cada juego */
const ng0=window.newGame;if(typeof ng0==='function'){window.newGame=function(){const r=ng0.apply(this,arguments);try{const g=GG();if(g&&g.mode&&START_SND[g.mode])BX.snd(START_SND[g.mode])}catch(e){}return r}}
/* jaque en ajedrez y turno del búho */


/* ===================== DADO 3D ===================== */
const ROT={1:[0,0],2:[-90,0],3:[0,-90],4:[0,90],5:[90,0],6:[0,180]};
const face=(n)=>BX.pips(n);
BX.die=(n,cls,id)=>{const r=ROT[n||1];return `<button class="dice3 ${cls||''}" ${id?`id="${id}"`:''} aria-label="${n||'?'}"><span class="dsh"></span><span class="dcube" style="transform:rotateX(${r[0]-18}deg) rotateY(${r[1]+22}deg)">${[1,2,3,4,5,6].map(f=>`<span class="df f${f}">${face(f)}</span>`).join('')}</span>${n?'':'<b class="dq">?</b>'}</button>`};
/* tirada con física: vuelo, 3 botes, rueda y se para en n. Devuelve promesa. */
BX.rollDie=(el,n,opts={})=>new Promise(res=>{if(!el){res();return}const cube=el.querySelector('.dcube'),sh=el.querySelector('.dsh'),q=el.querySelector('.dq');if(q)q.remove();
 el.classList.remove('can','hinted');el.classList.add('rolling');
 const r=ROT[n],sx=(Math.random()<.5?-1:1),spinX=(3+Math.floor(Math.random()*2))*360*sx,spinY=(2+Math.floor(Math.random()*2))*360*-sx;
 const fx=r[0]-18,fy=r[1]+22,D=opts.dur||1450,from=-90-Math.random()*40;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){cube.style.transform=`rotateX(${fx}deg) rotateY(${fy}deg)`;el.classList.remove('rolling');res();return}
 const ease='cubic-bezier(.2,.7,.3,1)';
 cube.animate([{transform:`translate3d(${from}px,-120px,0) rotateX(${fx+spinX}deg) rotateY(${fy+spinY}deg) rotateZ(${sx*120}deg)`},
  {transform:`translate3d(${from*.45}px,0,0) rotateX(${fx+spinX*.45}deg) rotateY(${fy+spinY*.45}deg) rotateZ(${sx*40}deg)`,offset:.34,easing:'cubic-bezier(.3,0,.6,1)'},
  {transform:`translate3d(${from*.22}px,-34px,0) rotateX(${fx+spinX*.18}deg) rotateY(${fy+spinY*.2}deg) rotateZ(${sx*14}deg)`,offset:.52,easing:'cubic-bezier(.3,0,.6,1)'},
  {transform:`translate3d(${from*.08}px,0,0) rotateX(${fx+spinX*.06}deg) rotateY(${fy+spinY*.06}deg) rotateZ(${sx*5}deg)`,offset:.7,easing:'cubic-bezier(.3,0,.6,1)'},
  {transform:`translate3d(${from*.03}px,-9px,0) rotateX(${fx+12*sx}deg) rotateY(${fy-10*sx}deg)`,offset:.8},
  {transform:`translate3d(0,0,0) rotateX(${fx-4*sx}deg) rotateY(${fy+3*sx}deg)`,offset:.9},
  {transform:`rotateX(${fx}deg) rotateY(${fy}deg)`}],{duration:D,easing:'linear',fill:'forwards'});
 sh.animate([{transform:'translateX(-60px) scale(.35)',opacity:.15},{transform:'scale(1)',opacity:.55,offset:.34},{transform:'scale(.7)',opacity:.3,offset:.52},{transform:'scale(1)',opacity:.55,offset:.7},{transform:'scale(.9)',opacity:.5,offset:.8},{transform:'scale(1)',opacity:.55}],{duration:D,fill:'forwards'});
 if(!opts.quiet){BX.snd('shake');[[.34,1],[.7,.6],[.9,.3]].forEach(([o,k])=>{BX.snd('bounce',k,D*o/1000);BX.snd('tumble',k,D*o/1000+.04)})}else{[[.36,.7],[.72,.4]].forEach(([o,k])=>BX.snd('bounce',k,D*o/1000))}
 setTimeout(()=>{cube.getAnimations().forEach(a=>a.cancel());cube.style.transform=`rotateX(${fx}deg) rotateY(${fy}deg)`;el.classList.remove('rolling');el.classList.add('landed');setTimeout(()=>el.classList.remove('landed'),500);if(n===6&&!opts.quiet)BX.snd('six');res()},D+20)});

/* ===================== FICHAS QUE SALTAN ===================== */
/* mueve una copia de la ficha por una lista de casillas (elementos o rectángulos), salto a salto, con sonido */
BX.hopPath=async(pieceEl,targets,opts={})=>{if(!pieceEl||!targets.length)return;const g0=(typeof G!=='undefined'?G:null);
 const r0=pieceEl.getBoundingClientRect();const ghost=pieceEl.cloneNode(true);ghost.classList.remove('can','hinted','hop');ghost.classList.add('ghost');
 Object.assign(ghost.style,{position:'fixed',left:r0.left+'px',top:r0.top+'px',width:r0.width+'px',height:r0.height+'px',margin:0,zIndex:60,pointerEvents:'none',transition:'none'});
 document.body.appendChild(ghost);pieceEl.style.visibility='hidden';
 const shadow=document.createElement('span');shadow.className='gshadow';Object.assign(shadow.style,{position:'fixed',left:r0.left+'px',top:(r0.top+r0.height*.7)+'px',width:r0.width+'px',height:(r0.height*.35)+'px',zIndex:59,pointerEvents:'none'});document.body.appendChild(shadow);
 let cx=r0.left,cy=r0.top;const step=opts.step||260,arc=opts.arc||Math.max(14,r0.height*1.1);
 for(let i=0;i<targets.length;i++){if((typeof G!=='undefined'?G:null)!==g0)break;const t=targets[i];const rr=t.getBoundingClientRect?t.getBoundingClientRect():t;
  const tx=rr.left+rr.width/2-r0.width/2,ty=rr.top+rr.height/2-r0.height/2,dx=tx-cx,dy=ty-cy;const last=i===targets.length-1,big=opts.bigLast&&last;const dur=big?step*1.8:step,h=big?arc*2.4:arc;
  const a=ghost.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx*.5}px,${dy*.5-h}px) scale(1.18)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(${last?1.12:1},${last?.86:1})`,offset:.9},{transform:`translate(${dx}px,${dy}px) scale(1)`}],{duration:dur,easing:'cubic-bezier(.35,.1,.45,1)'});
  shadow.animate([{transform:'translate(0,0) scale(1)',opacity:.45},{transform:`translate(${dx*.5}px,${dy*.5}px) scale(.55)`,opacity:.2,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(1)`,opacity:.45}],{duration:dur,easing:'cubic-bezier(.35,.1,.45,1)',fill:'forwards'});
  setTimeout(()=>{if(opts.sound!==false)BX.snd(last&&opts.lastSound?opts.lastSound:'step',i)},dur*.88);
  await a.finished.catch(()=>{});cx=tx;cy=ty;ghost.style.left=cx+'px';ghost.style.top=cy+'px';shadow.style.left=cx+'px';shadow.style.top=(cy+r0.height*.7)+'px';shadow.getAnimations().forEach(x=>x.cancel());
  if(opts.onStep)opts.onStep(i);if(opts.pause&&!last)await BX.sleep(opts.pause)}
 ghost.remove();shadow.remove();pieceEl.style.visibility=''};
/* ficha capturada: sale volando girando hasta su casa */
BX.flyHome=async(pieceEl,toEl)=>{if(!pieceEl||!toEl)return;BX.snd('capture');await BX.hopPath(pieceEl,[toEl],{step:700,arc:120,sound:false,bigLast:false})};

/* ===================== JUGADORES EN EL MISMO MÓVIL ===================== */
const PL={
es:{players:'Jugadores',person:'Persona',owl:'Búho',off:'Nadie',turnP:'Turno de {c}',passTo:'¡Te toca, {c}!',winsP:'¡Gana {c}!',tapSeat:'Toca cada color: 👤 persona · 🦉 búho · ✖ nadie',c:['Amarillo','Azul','Rojo','Verde'],you:'Tú'},
en:{players:'Players',person:'Person',owl:'Owl',off:'Nobody',turnP:"{c}'s turn",passTo:'Your turn, {c}!',winsP:'{c} wins!',tapSeat:'Tap each colour: 👤 person · 🦉 owl · ✖ nobody',c:['Yellow','Blue','Red','Green'],you:'You'},
pt:{players:'Jogadores',person:'Pessoa',owl:'Coruja',off:'Ninguém',turnP:'Vez de {c}',passTo:'Sua vez, {c}!',winsP:'{c} ganhou!',tapSeat:'Toque em cada cor: 👤 pessoa · 🦉 coruja · ✖ ninguém',c:['Amarelo','Azul','Vermelho','Verde'],you:'Você'},
it:{players:'Giocatori',person:'Persona',owl:'Gufo',off:'Nessuno',turnP:'Tocca a {c}',passTo:'Tocca a te, {c}!',winsP:'Vince {c}!',tapSeat:'Tocca ogni colore: 👤 persona · 🦉 gufo · ✖ nessuno',c:['Giallo','Blu','Rosso','Verde'],you:'Tu'},
fr:{players:'Joueurs',person:'Personne',owl:'Hibou',off:'Personne',turnP:'Au tour de {c}',passTo:'À toi, {c} !',winsP:'{c} gagne !',tapSeat:'Touchez chaque couleur : 👤 joueur · 🦉 hibou · ✖ vide',c:['Jaune','Bleu','Rouge','Vert'],you:'Vous'},
de:{players:'Spieler',person:'Person',owl:'Eule',off:'Niemand',turnP:'{c} ist dran',passTo:'Du bist dran, {c}!',winsP:'{c} gewinnt!',tapSeat:'Tippe jede Farbe an: 👤 Person · 🦉 Eule · ✖ niemand',c:['Gelb','Blau','Rot','Grün'],you:'Du'},
nl:{players:'Spelers',person:'Persoon',owl:'Uil',off:'Niemand',turnP:'{c} is aan de beurt',passTo:'Jouw beurt, {c}!',winsP:'{c} wint!',tapSeat:'Tik op elke kleur: 👤 persoon · 🦉 uil · ✖ niemand',c:['Geel','Blauw','Rood','Groen'],you:'Jij'},
pl:{players:'Gracze',person:'Osoba',owl:'Sowa',off:'Nikt',turnP:'Ruch: {c}',passTo:'Twój ruch, {c}!',winsP:'Wygrywa {c}!',tapSeat:'Dotknij koloru: 👤 osoba · 🦉 sowa · ✖ nikt',c:['Żółty','Niebieski','Czerwony','Zielony'],you:'Ty'},
ru:{players:'Игроки',person:'Человек',owl:'Сова',off:'Никто',turnP:'Ходит {c}',passTo:'Твой ход, {c}!',winsP:'Победил {c}!',tapSeat:'Нажмите на цвет: 👤 человек · 🦉 сова · ✖ никто',c:['Жёлтый','Синий','Красный','Зелёный'],you:'Вы'},
ja:{players:'プレイヤー',person:'ひと',owl:'フクロウ',off:'なし',turnP:'{c}の番',passTo:'{c}の番だよ！',winsP:'{c}の勝ち！',tapSeat:'色をタップ：👤 ひと · 🦉 フクロウ · ✖ なし',c:['きいろ','あお','あか','みどり'],you:'あなた'},
ko:{players:'플레이어',person:'사람',owl:'부엉이',off:'없음',turnP:'{c} 차례',passTo:'{c} 차례예요!',winsP:'{c} 승리!',tapSeat:'색을 누르세요: 👤 사람 · 🦉 부엉이 · ✖ 없음',c:['노랑','파랑','빨강','초록'],you:'나'},
zh:{players:'玩家',person:'真人',owl:'猫头鹰',off:'无',turnP:'轮到{c}',passTo:'轮到你了，{c}！',winsP:'{c}获胜！',tapSeat:'点每种颜色：👤 真人 · 🦉 猫头鹰 · ✖ 无',c:['黄','蓝','红','绿'],you:'你'}};
const px=(k,v)=>BX.tx(PL,k,v);BX.px=px;
const CN=['🟡','🔵','🔴','🟢'];

/* nombres de los jugadores humanos (se guardan; índice = color/asiento; en 2 jugadores: 0 y 1) */
const NMX={"es": ["Nombres de los jugadores", "Escribe un nombre", "Listo", "✏️ Nombres"], "en": ["Player names", "Type a name", "Done", "✏️ Names"], "pt": ["Nomes dos jogadores", "Escreva um nome", "Pronto", "✏️ Nomes"], "it": ["Nomi dei giocatori", "Scrivi un nome", "Fatto", "✏️ Nomi"], "fr": ["Noms des joueurs", "Écrivez un nom", "OK", "✏️ Noms"], "de": ["Namen der Spieler", "Namen eingeben", "Fertig", "✏️ Namen"], "nl": ["Namen van de spelers", "Typ een naam", "Klaar", "✏️ Namen"], "pl": ["Imiona graczy", "Wpisz imię", "Gotowe", "✏️ Imiona"], "ru": ["Имена игроков", "Введите имя", "Готово", "✏️ Имена"], "ja": ["プレイヤーの名前", "名前を入力", "OK", "✏️ 名前"], "ko": ["플레이어 이름", "이름을 입력하세요", "완료", "✏️ 이름"], "zh": ["玩家名字", "输入名字", "完成", "✏️ 名字"]};const nx=i=>{const l=typeof LANG!=='undefined'?LANG:'es';return (NMX[l]||NMX.en)[i]};
BX.names=()=>{const a=get('plNames',null);return Array.isArray(a)?a:['','','',''];};
BX.pname=(i,def)=>{const n=(BX.names()[i]||'').trim();return n||def};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
BX.nameSheet=(idx,cols,onDone)=>{const N=BX.names();const o=sheet(`<h2>${nx(0)}</h2><div class="nmlist">${idx.map((i,k)=>`<label class="nmrow" style="--pc:${cols[k]}"><span class="nmdot"></span><input maxlength="14" data-i="${i}" value="${esc(N[i]||'')}" placeholder="${esc(nx(1))}" autocomplete="off"></label>`).join('')}</div><button class="btn gold" id="nmOk">${nx(2)}</button>`);
 const ok=()=>{const a=BX.names().slice();o.querySelectorAll('input[data-i]').forEach(e=>{a[+e.dataset.i]=e.value.replace(/[<>&"]/g,'').trim().slice(0,14)});put('plNames',a);BX.snd('tick');close(o);onDone&&onDone()};
 o.querySelector('#nmOk').onclick=ok;o.querySelectorAll('input').forEach(e=>e.onkeydown=ev=>{if(ev.key==='Enter')ok()});setTimeout(()=>{const f=o.querySelector('input');f&&f.focus()},250)};
BX.nameBtn=(idx,cols,onDone)=>{const id='nm'+Math.random().toString(36).slice(2,7);setTimeout(()=>{const b=document.getElementById(id);if(b)b.onclick=()=>BX.nameSheet(idx,cols,onDone)},0);return `<button class="nmbtn" id="${id}">${nx(3)}</button>`};
/* asientos: 'h' persona · 'o' búho · '' nadie. El 0 siempre es persona. */
BX.seats=(key,def)=>{let s=get(key+'Seats',null);if(!Array.isArray(s)||s.length!==4){const n=get(key+'N',2);s=def||(n===4?['h','o','o','o']:['h','','o',''])}s[0]='h';return s};
BX.setSeat=(key,i,seats)=>{if(i===0)return seats;const order=['o','h',''];let v=order[(order.indexOf(seats[i])+1)%3];const next=seats.slice();next[i]=v;if(next.filter(Boolean).length<2)next[i]='o';put(key+'Seats',next);return next};
BX.humans=seats=>seats.filter(v=>v==='h').length;
BX.who=(seats,p)=>{const multi=BX.humans(seats)>1;if(seats[p]==='o')return '🦉 '+CN[p];return CN[p]+' '+(multi?BX.pname(p,px('c')[p]):px('you'))};
BX.seatFull=(key,seats,onChange)=>{const h=`<div class="seats"><span class="sl">${px('players')}</span>${seats.map((v,i)=>`<button class="seat s${i}${v?'':' off'}" data-i="${i}" style="--pc:${['#F5C518','#2F7DE1','#E5383D','#2BA84A'][i]}"><b>${v==='h'?'👤':v==='o'?'🦉':'✖'}</b><small>${v==='h'?(i===0&&BX.humans(seats)===1?px('you'):esc(BX.pname(i,px('c')[i]))):v==='o'?px('owl'):px('off')}</small></button>`).join('')}${BX.humans(seats)>1?BX.nameBtn(seats.map((v,i)=>v==='h'?i:-1).filter(i=>i>=0),seats.map((v,i)=>v==='h'?['#F5C518','#2F7DE1','#E5383D','#2BA84A'][i]:null).filter(Boolean),()=>onChange(seats)):''}<span class="sh2">${px('tapSeat')}</span></div>`;
 setTimeout(()=>document.querySelectorAll('.seat').forEach(b=>b.onclick=()=>{BX.snd('tick');onChange(BX.setSeat(key,+b.dataset.i,seats))}),0);return h};
/* selector de jugadores plegado: una fila pequeña que abre la hoja completa */
BX.seatBar=(key,seats,onChange)=>{const id='st'+Math.random().toString(36).slice(2,7);const PC=['#F5C518','#2F7DE1','#E5383D','#2BA84A'];
 setTimeout(()=>{const b=document.getElementById(id);if(!b)return;b.onclick=()=>{BX.snd('tick');let cur=seats.slice();const o=sheet(`<h2>👥 ${px('players')}</h2><div class="seatsheet" id="${id}s"></div><button class="btn gold" id="${id}ok">OK</button>`);
  const fill=()=>{const box=document.getElementById(id+'s');if(!box)return;box.innerHTML=BX.seatFull(key,cur,c=>{cur=c;onChange(c);setTimeout(fill,30)});};fill();
  document.getElementById(id+'ok').onclick=()=>close(o)}},0);
 return `<button class="seatsc" id="${id}"><span class="sl2">👥 ${px('players')}</span>${seats.map((v,i)=>`<i style="--pc:${PC[i]}" class="${v?'':'off'}">${v==='h'?'👤':v==='o'?'🦉':'✖'}</i>`).join('')}<span class="ar">▾</span></button>`};
/* aviso grande al cambiar de persona */
BX.banner=(txt,color)=>{const b=document.getElementById('board');if(!b)return;const d=document.createElement('div');d.className='tbanner';d.style.setProperty('--pc',color||'#fff');d.textContent=txt;b.appendChild(d);BX.snd('turn');setTimeout(()=>d.remove(),1600)};

const css=document.createElement('style');css.textContent=`
.dice3{--s:60px;width:var(--s);height:var(--s);border:0;background:none;padding:0;position:relative;perspective:900px;cursor:pointer;flex:none;-webkit-tap-highlight-color:transparent}
.dice3 .dcube{position:absolute;inset:0;transform-style:preserve-3d}
.dice3 .df{position:absolute;inset:0;border-radius:22%;background:radial-gradient(circle at 30% 25%,#FFFFFF,#F1ECE3 60%,#DCD4C6);box-shadow:inset 0 0 0 1.5px rgba(0,0,0,.08),inset -4px -5px 8px rgba(0,0,0,.12),inset 3px 3px 6px rgba(255,255,255,.9);padding:14%;box-sizing:border-box;backface-visibility:hidden}
.dice3 .df .pips{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);width:100%;height:100%}
.dice3 .df .pips i{width:62%;aspect-ratio:1;border-radius:50%;margin:auto;opacity:0}
.dice3 .df .pips i.on{opacity:1;background:radial-gradient(circle at 38% 32%,#5A5A5A,#121212 70%);box-shadow:inset 0 1px 1px rgba(255,255,255,.25),0 1px 0 rgba(255,255,255,.7)}
.dice3 .f1 .pips i.on{background:radial-gradient(circle at 38% 32%,#FF5A5A,#B0001E 70%);width:75%}
.dice3 .f1{transform:translateZ(calc(var(--s)/2))}.dice3 .f6{transform:rotateY(180deg) translateZ(calc(var(--s)/2))}
.dice3 .f3{transform:rotateY(90deg) translateZ(calc(var(--s)/2))}.dice3 .f4{transform:rotateY(-90deg) translateZ(calc(var(--s)/2))}
.dice3 .f5{transform:rotateX(-90deg) translateZ(calc(var(--s)/2))}.dice3 .f2{transform:rotateX(90deg) translateZ(calc(var(--s)/2))}
.dice3 .dsh{position:absolute;left:8%;right:8%;bottom:-14%;height:22%;border-radius:50%;background:radial-gradient(rgba(0,0,0,.55),rgba(0,0,0,0) 70%);opacity:.55}
.dice3 .dq{position:absolute;inset:0;display:grid;place-items:center;font-size:calc(var(--s)*.5);color:#8A7A60;transform:translateZ(calc(var(--s)/2 + 1px));pointer-events:none}
.dice3.can{animation:dWob 1.6s ease-in-out infinite}@keyframes dWob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.dice3.can::before{content:"";position:absolute;inset:-9px;border-radius:30%;box-shadow:0 0 0 3px #FFE58A,0 0 18px 6px rgba(255,229,138,.7);animation:dGlow 1.6s ease-in-out infinite}@keyframes dGlow{50%{opacity:.4}}
.dice3.landed{animation:dLand .45s ease}@keyframes dLand{30%{transform:scale(1.12)}}
.dice3.used{opacity:.35}.dice3.owl .df{background:radial-gradient(circle at 30% 25%,#FFF8EC,#EADBC2 60%,#CDB998)}
.dice3.hinted::after{content:"👆";position:absolute;left:50%;bottom:-30px;transform:translateX(-50%);font-size:24px}
@media (min-width:700px){.dice3{--s:70px}}
.ghost{animation:none!important;filter:drop-shadow(0 6px 5px rgba(0,0,0,.35))}
.gshadow{border-radius:50%;background:radial-gradient(rgba(0,0,0,.45),rgba(0,0,0,0) 70%)}
.seats{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;width:100%}
.seats .sl{color:#fff;font-weight:800;width:100%;text-align:center;font-size:14px}
.seat{border:0;border-radius:14px;padding:6px 8px;min-width:64px;display:flex;flex-direction:column;align-items:center;gap:1px;background:color-mix(in srgb,var(--pc) 80%,#fff);color:#2A1E0A;box-shadow:inset 0 -3px 0 rgba(0,0,0,.2),0 3px 6px rgba(0,0,0,.25);cursor:pointer}
.seat b{font-size:20px;line-height:1}.seat small{font-weight:800;font-size:11px}.seat.off{filter:grayscale(.9);opacity:.6}
.seat:active{transform:scale(.94)}.seats .sh2{width:100%;text-align:center;color:rgba(255,255,255,.85);font-size:12px}
.tbanner{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);z-index:12;background:#fff;color:#2A1E0A;font-weight:900;font-size:clamp(20px,5vw,30px);padding:12px 22px;border-radius:20px;box-shadow:0 0 0 5px var(--pc),0 12px 30px rgba(0,0,0,.4);white-space:nowrap;pointer-events:none;animation:tban 1.6s ease forwards}
@keyframes tban{0%{transform:translate(-50%,-50%) scale(.3);opacity:0}18%{transform:translate(-50%,-50%) scale(1.08);opacity:1}28%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{transform:translate(-50%,-70%) scale(.95);opacity:0}}
.board{position:relative}`;document.head.appendChild(css);

/* ===================== 2 JUGADORES EN EL MISMO MÓVIL (juegos de colocar ficha) =====================
   Botón «👤 vs 🦉 / 👤 vs 👤» antes de empezar. En modo amigos, el turno del búho lo juega la otra persona. */
const PVP_TX={es:['Contra el búho','Contra un amigo','Turno del jugador {n}','¡Gana el jugador {n}!','Empate','Otra partida','Jugador','Pasa el móvil al jugador {n}','Toca aquí cuando el otro no mire'],en:['Vs the owl','Vs a friend','Player {n}’s turn','Player {n} wins!','Draw','Play again','Player','Pass the phone to player {n}','Tap here when the other player isn’t looking'],pt:['Contra a coruja','Contra um amigo','Vez do jogador {n}','O jogador {n} vence!','Empate','Jogar de novo','Jogador','Passe o celular ao jogador {n}','Toque aqui quando o outro não estiver olhando'],it:['Contro il gufo','Contro un amico','Tocca al giocatore {n}','Vince il giocatore {n}!','Pareggio','Gioca ancora','Giocatore','Passa il telefono al giocatore {n}','Tocca qui quando l’altro non guarda'],fr:['Contre le hibou','Contre un ami','Au tour du joueur {n}','Le joueur {n} gagne !','Égalité','Rejouer','Joueur','Passez le téléphone au joueur {n}','Touchez ici quand l’autre ne regarde pas'],de:['Gegen die Eule','Gegen einen Freund','Spieler {n} ist dran','Spieler {n} gewinnt!','Unentschieden','Nochmal','Spieler','Gib das Handy an Spieler {n}','Tippe hier, wenn der andere nicht hinschaut'],nl:['Tegen de uil','Tegen een vriend','Speler {n} is aan de beurt','Speler {n} wint!','Gelijkspel','Nog een keer','Speler','Geef de telefoon aan speler {n}','Tik hier als de ander niet kijkt'],pl:['Z sową','Z przyjacielem','Kolej gracza {n}','Wygrywa gracz {n}!','Remis','Zagraj znowu','Gracz','Podaj telefon graczowi {n}','Dotknij, gdy drugi gracz nie patrzy'],ru:['Против совы','С другом','Ход игрока {n}','Победил игрок {n}!','Ничья','Ещё раз','Игрок','Передайте телефон игроку {n}','Нажмите, когда соперник не смотрит'],ja:['フクロウと対戦','友だちと対戦','プレイヤー{n}の番','プレイヤー{n}の勝ち！','引き分け','もう一度','プレイヤー','プレイヤー{n}にスマホを渡してね','相手が見ていない時にタップ'],ko:['부엉이와 대결','친구와 대결','플레이어 {n} 차례','플레이어 {n} 승리!','무승부','다시 하기','플레이어','플레이어 {n}에게 폰을 넘기세요','상대가 안 볼 때 누르세요'],zh:['对战猫头鹰','和朋友对战','轮到玩家{n}','玩家{n}获胜！','平局','再来一局','玩家','把手机交给玩家{n}','对方不看时点这里']};
const pv0=(i,n)=>{const l=typeof LANG!=='undefined'?LANG:'es';return (PVP_TX[l]||PVP_TX.en)[i].replace('{n}',n)};
const pv=(i,n)=>{if(typeof n==='number'&&(i===2||i===3||i===7)){const nm=BX.pname(n-1,'');if(nm)return px(i===2?'turnP':i===3?'winsP':'passTo',{c:nm})}return pv0(i,n)};BX.pn=n=>BX.pname(n-1,pv0(6)+' '+n);
BX.pv=pv;BX.cover=function(n,cb){const b=$('board');if(!b)return;b.innerHTML=`<button class="pvcover"><span class="pvc1">🙈</span><b>${pv(7,n)}</b><small>${pv(8)}</small></button>`;b.querySelector('.pvcover').onclick=()=>{BX.snd('tick');cb()};BX.acts('')};
const PCOL=m=>({tres:['#F6F3E8','#FFD86B'],cuatro:['#E5383D','#F5C518'],gomoku:['#222','#F4F4F4'],reversi:['#222','#F4F4F4'],damas:['#F4F4F4','#8B5A2B'],ajedrez:['#F4F4F4','#222'],molino:['#F4F4F4','#8B5A2B'],backgammon:['#F4F4F4','#6B4430'],domino:['#F4F4F4','#3A2A6B'],flota:['#9ED3FF','#FF8A5B'],mahjong:['#7CE0A0','#FFB86B']})[m]||['#F5C518','#E5383D'];
const PVP_MODES={tres:{fresh:g=>!g.b.includes(1)&&g.b.filter(v=>v).length<=1,p2:(M,i)=>{if(!G.b[i])M.put(i,2)}},cuatro:{fresh:g=>!g.b.includes(1)&&(g.moves||0)<=1,p2:(M,c)=>{if(!G.b[c])M.put(c,2)}},gomoku:{fresh:g=>!g.b.includes(1)&&(g.moves||0)<=1,p2:(M,i)=>{if(!G.b[i])M.go(i,2)}},reversi:{fresh:g=>(g.b.filter(v=>v).length<=5&&g.b.filter(v=>v===1).length<=2)},damas:{fresh:g=>!g.moves},ajedrez:{fresh:g=>!g.ply,t2:g=>g.s.turn==='b'},molino:{fresh:g=>!g.plies},mancala:{fresh:g=>g.b[6]===0&&g.b[13]===0&&g.b.slice(0,6).every(v=>v===4)},backgammon:{fresh:g=>!g.moved},domino:{fresh:g=>g.chain.length<=1&&g.hand.length+g.ai.length>=13},flota:{fresh:g=>!g.started,t2:g=>g.side===2},mahjong:{fresh:g=>!g.tiles.some(t=>t.gone),t2:g=>g.side===2}};
function pvpInstall(){if(!window.MODES)return;for(const m in PVP_MODES){const M=MODES[m];if(!M||M._pvp)continue;M._pvp=1;
 const ng=M.newGame,ai=M.ai,mt=M.myTurn,rd=M.render;
 M.newGame=function(daily){ng.apply(this,arguments);if(!daily&&get(m+'Pvp',false)){G.pvp=true;if(G.turn==='ai'){G.busy=false}render()}};
 M.myTurn=()=>G.pvp?(!G.over&&!G.busy):mt();
 const tp=M.tap;if(PVP_MODES[m].p2)M.tap=function(a){if(G.pvp&&G.turn==='ai'){if(G.over||G.busy)return;try{BX.snap()}catch(e){}return PVP_MODES[m].p2(M,a)}return tp.apply(this,arguments)};
 M.ai=function(){if(G.pvp&&!G.over){if(m==='reversi'){/* sin jugadas: pasa */}G.busy=false;render();BX.banner(pv(2,2),'#E5383D');return}return ai.apply(this,arguments)};
 M.render=function(){rd.apply(this,arguments);try{const b=$('board');if(!b)return;document.querySelectorAll('.pvpbar,.pvpturn').forEach(e=>e.remove());if(G.over)return;
   const box=document.createElement('div');box.className='pvpwrap';
   if(PVP_MODES[m].fresh(G)&&!G.daily){box.innerHTML+=`<div class="pvpbar"><button data-v="0" class="${G.pvp?'':'on'}">👤 vs 🦉<small>${pv(0)}</small></button><button data-v="1" class="${G.pvp?'on':''}">👤 vs 👤<small>${pv(1)}</small></button>${G.pvp?BX.nameBtn([0,1],PCOL(m),()=>render()):''}</div>`}
   if(G.pvp){const n=(PVP_MODES[m].t2?PVP_MODES[m].t2(G):G.turn==='ai')?2:1;const PC=PCOL(m);box.innerHTML+=`<div class="pvpturn"><span class="pd" style="background:${PC[n-1]}"></span>${pv(2,n)}</div>`}
   if(box.innerHTML){box.querySelectorAll('.pvpbar,.pvpturn').forEach(e=>{const rv=document.querySelector('#table .rival');if(e.classList.contains('pvpbar')&&rv)rv.appendChild(e);else b.parentNode.insertBefore(e,b)});
     document.querySelectorAll('.pvpbar button[data-v]').forEach(x=>x.onclick=()=>{const on=x.dataset.v==='1';put(m+'Pvp',on);BX.snd('tick');newGame();if(on&&!get('plNamesAsked',false)){put('plNamesAsked',true);BX.nameSheet([0,1],PCOL(m),()=>render())}})}}catch(e){}};
}}
/* final de partida entre amigos: sin estrellas, con el ganador */
const fin0=BX.finish;BX.finish=function(res,line,st){const g=GG();if(!(g&&g.pvp))return fin0.apply(this,arguments);if(g.overDone)return;g.overDone=true;g.over=true;render();
 const txt=res==='win'?pv(3,1):res==='lose'?pv(3,2):pv(4);BX.snd(res==='tie'?'turn':'win');try{OwlLive&&OwlLive.act('win')}catch(e){}
 const o=sheet(`<img class="owl" src="buho.png" alt=""><h2>${txt}</h2><p class="ans">${esc(BX.pn(1))} ${res==='win'?'🏆':''} · ${esc(BX.pn(2))} ${res==='lose'?'🏆':''}</p><button class="btn gold" id="pvAgain">${pv(5)}</button><button class="btn alt" id="pvHome">⌂</button>`);
 o.querySelector('#pvAgain').onclick=()=>{close(o);newGame()};o.querySelector('#pvHome').onclick=()=>{close(o);const h=document.getElementById('bHome');h&&h.click()}};
(function(){const st=document.createElement('style');st.textContent=`.pvpbar{display:flex;gap:8px;justify-content:center;margin:0 0 10px;position:relative;z-index:3}.pvpbar button{border:0;border-radius:16px;padding:6px 14px;font-weight:900;display:flex;flex-direction:column;align-items:center;line-height:1.15;background:rgba(28,30,44,.78);color:#fff;font-size:.9em;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)}.pvpbar button small{font-weight:700;font-size:.78em;opacity:.9}.pvpbar button.on{background:#FFE58A;color:#3A2A08;box-shadow:0 3px 0 #B9861A}
.pvpturn{display:flex;align-items:center;gap:8px;justify-content:center;font-weight:900;color:#fff;margin:0 0 8px;position:relative;z-index:3;text-shadow:0 1px 2px rgba(0,0,0,.5)}.pvpturn .pd{width:14px;height:14px;border-radius:50%;background:#F5C518;box-shadow:0 0 0 2px #fff}.pvpturn .pd.p2{background:#E5383D}.nmbtn{border:0;border-radius:14px;padding:6px 12px;font-weight:900;background:rgba(255,255,255,.92);color:#3A2A08;box-shadow:0 3px 0 rgba(0,0,0,.25)}.nmlist{display:flex;flex-direction:column;gap:10px;margin:8px 0 16px}.nmrow{display:flex;align-items:center;gap:10px}.nmdot{width:22px;height:22px;border-radius:50%;background:var(--pc);box-shadow:0 0 0 3px #fff,0 2px 4px rgba(0,0,0,.3);flex:none}.nmrow input{flex:1;min-width:0;font:inherit;font-weight:800;font-size:18px;padding:10px 12px;border-radius:12px;border:2px solid #E2D6BC;background:#FFFBF2;color:#3A2A08}.pvcover{border:0;width:100%;height:100%;min-height:260px;border-radius:18px;background:linear-gradient(160deg,rgba(20,20,40,.82),rgba(10,10,25,.92));color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-size:1.15em;padding:20px;box-shadow:inset 0 0 0 3px rgba(255,255,255,.2)}.pvcover .pvc1{font-size:64px;animation:ready 1.6s infinite}.pvcover small{opacity:.8;font-weight:700}`;document.head.appendChild(st)})();
setTimeout(pvpInstall,0);document.addEventListener('DOMContentLoaded',pvpInstall);

})();
/* ajusta el tamaño del tablero al hueco real de la pantalla */
(function(){let q=0,k=0;const R=document.documentElement;
 const fit=()=>{q=0;const v=$('vPlay'),b=$('board');if(!v||v.hidden||!b)return;let ch=0;for(const c of b.children){if(c.classList.contains('tbanner')||getComputedStyle(c).position==='absolute')continue;ch=Math.max(ch,c.offsetHeight)}if(!ch)return;
  let slack=b.clientHeight-ch;const over=R.scrollHeight-innerHeight;if(over>2)slack=Math.min(slack,-over);if(Math.abs(slack)<4){k=0;return}
  const cur=parseFloat(R.style.getPropertyValue('--fitAdj'))||0;const n=Math.round(Math.max(-240,Math.min(480,cur+slack)));if(n===cur){k=0;return}R.style.setProperty('--fitAdj',n+'px');if(++k<5)sched();else k=0};
 const sched=()=>{if(!q)q=requestAnimationFrame(()=>requestAnimationFrame(fit))};
 const go=()=>{const b=$('board');if(!b){setTimeout(go,300);return}new MutationObserver(()=>{k=0;sched()}).observe(b,{childList:true});const v=$('vPlay');if(v)new MutationObserver(()=>{k=0;sched()}).observe(v,{attributes:true,attributeFilter:['hidden','data-mode']});const sy=$('say');if(sy)new MutationObserver(()=>{k=0;sched()}).observe(sy,{childList:true,characterData:true,subtree:true});addEventListener('resize',()=>{k=0;sched()});sched()};go();BX.fit=sched})();
