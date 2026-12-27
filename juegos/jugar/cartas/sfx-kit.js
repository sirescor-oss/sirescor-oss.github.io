/* Sonidos propios de cada juego del búho (síntesis con WebAudio, sin archivos).
   Cada app llama a SFXKIT.use('<juego>', ()=>sonidoActivado) y sus sfx(...) suenan con el sonido de ese juego. */
'use strict';
(function(){
let A=null,NOISE=null;
function ac(){try{A=A||new (window.AudioContext||window.webkitAudioContext)();if(A.state==='suspended')A.resume();if(!NOISE){NOISE=A.createBuffer(1,A.sampleRate*1.2,A.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}}catch(e){A=null}return A}
const now=()=>A.currentTime+.005;
function tone(t,f,dur,g,type,slide){const o=A.createOscillator(),v=A.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(40,f+slide*10),t+dur);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.01);v.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(v).connect(A.destination);o.start(t);o.stop(t+dur+.05)}
function bell(t,f,g,dur){tone(t,f,dur||.9,g||.1,'sine');tone(t,f*2.01,(dur||.9)*.55,(g||.1)*.25,'sine');tone(t,f*3.02,(dur||.9)*.3,(g||.1)*.08,'sine')}
function noise(t,dur,g,type,freq,q,sweepTo){const s=A.createBufferSource();s.buffer=NOISE;const f=A.createBiquadFilter();f.type=type||'bandpass';f.frequency.setValueAtTime(freq||1500,t);if(sweepTo)f.frequency.exponentialRampToValueAtTime(sweepTo,t+dur);f.Q.value=q||1;const v=A.createGain();v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+Math.min(.02,dur/3));v.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(f).connect(v).connect(A.destination);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
function knock(t,f,g,body){noise(t,.04,g,'bandpass',f,3);if(body)tone(t,body,.09,g*.5,'sine',-6)}
/* piezas de sonido */
const P={
 paper:(t,up)=>noise(t,.12,.16,'bandpass',up?1800:3200,1.2,up?4200:1500),                  /* roce de papel / carta */
 slap:(t)=>{knock(t,1900,.38,240);noise(t+.005,.06,.12,'highpass',2500,.7)},               /* carta que cae en la mesa */
 riffle:(t)=>{for(let i=0;i<14;i++)knock(t+i*.028+Math.random()*.012,2600+Math.random()*1400,.12,0)}, /* barajar */
 chalk:(t)=>{for(let i=0;i<3;i++)noise(t+i*.045,.04,.09,'bandpass',3600+i*300,3)},            /* tiza en la pizarra */
 pencil:(t)=>{for(let i=0;i<5;i++)noise(t+i*.06,.05,.07,'bandpass',2400+Math.random()*900,4)}, /* lápiz que dibuja */
 marker:(t)=>{noise(t,.22,.12,'bandpass',1400,2,2600);tone(t+.02,1900,.12,.012,'sine')},       /* rotulador que subraya */
 thud:(t)=>{tone(t,150,.16,.12,'sine',-6);knock(t,700,.12,0)},                                 /* golpe suave (fallo) */
 flop:(t)=>{noise(t,.1,.1,'lowpass',900,.7);tone(t,220,.18,.05,'triangle',-8)},                /* carta que vuelve boca abajo */
 sweep:(t)=>{noise(t,.28,.14,'bandpass',900,1,3400)},                                          /* recoger cartas */
 fanfare:(t)=>{[523,659,784].forEach((f,i)=>bell(t+i*.12,f,.09,.7));[1047,1319,1568].forEach((f,i)=>bell(t+.42+i*.05,f,.08,1.1))},
 sad:(t)=>{[392,330,262].forEach((f,i)=>tone(t+i*.2,f,.35,.07,'triangle'))}
};
/* sonidos de cada juego para cada clave de sfx */
const THEMES={
 cartas:{ok:t=>{P.paper(t,true);P.slap(t+.08)},bad:t=>P.thud(t),win:t=>{P.sweep(t);bell(t+.22,1319,.07,.6);bell(t+.3,1760,.06,.6)},lose:t=>P.sad(t),deal:t=>{for(let i=0;i<3;i++){P.paper(t+i*.13,true);P.slap(t+i*.13+.06)}},shuffle:t=>P.riffle(t),flip:t=>P.paper(t,true),end:t=>P.fanfare(t)},
 ahorcado:{ok:t=>{P.chalk(t);bell(t+.06,1175,.07,.6)},bad:t=>{P.pencil(t);tone(t+.05,196,.25,.05,'triangle',-5)},win:t=>{P.chalk(t);P.fanfare(t+.1)},lose:t=>P.sad(t),start:t=>noise(t,.35,.08,'bandpass',1600,1,800)},
 sopa:{ok:t=>{P.marker(t);bell(t+.16,1568,.07,.6)},bad:t=>P.thud(t),win:t=>{P.marker(t);P.fanfare(t+.15)},lose:t=>P.sad(t),tick:t=>knock(t,3000,.08,0)},
 parejas:{flip:t=>P.paper(t,true),ok:t=>{P.slap(t);bell(t+.06,1047,.08,.7);bell(t+.14,1568,.07,.8)},miss:t=>{P.flop(t);P.flop(t+.09)},win:t=>P.fanfare(t)}
};
let THEME=null,ON=()=>true;
window.SFXKIT={
 use(name,enabled){THEME=THEMES[name];ON=enabled||ON},
 play(k){if(!THEME||!THEME[k]||!ON())return false;if(!ac())return false;try{THEME[k](now())}catch(e){}return true},
 has:k=>!!(THEME&&THEME[k])
};
})();
