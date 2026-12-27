/* Cálculo veloz: carrera de cuentas contra Lumo */
'use strict';
(function(){
const D={
es:{h:["Sale una cuenta y cuatro respuestas: toca la buena.","Lumo también la está pensando: si su barra llega al final antes que tú, el punto es suyo.","Son 10 cuentas. Gana quien tenga más puntos. En modo Fácil hay más tiempo y cuentas más sencillas."],s:"Gánale a Lumo haciendo cuentas"},
en:{h:["A sum appears with four answers: tap the right one.","Lumo is working it out too: if his bar reaches the end before you answer, he gets the point.","There are 10 sums. Most points wins. Easy mode gives more time and simpler sums."],s:"Beat Lumo at mental maths"},
pt:{h:["Aparece uma conta e quatro respostas: toque na certa.","O Lumo também está pensando: se a barra dele chegar ao fim antes, o ponto é dele.","São 10 contas. Ganha quem tiver mais pontos. No modo Fácil há mais tempo e contas mais simples."],s:"Vença o Lumo fazendo contas"},
it:{h:["Compare un'operazione con quattro risposte: tocca quella giusta.","Anche Lumo ci pensa: se la sua barra arriva in fondo prima di te, il punto è suo.","Sono 10 operazioni. Vince chi fa più punti. In modalità Facile c'è più tempo e i conti sono più semplici."],s:"Batti Lumo a fare i conti"},
fr:{h:["Un calcul apparaît avec quatre réponses : touchez la bonne.","Lumo cherche aussi : si sa barre arrive au bout avant vous, le point est pour lui.","Il y a 10 calculs. Le plus de points gagne. En mode Facile, plus de temps et des calculs plus simples."],s:"Battez Lumo au calcul mental"},
de:{h:["Eine Rechnung erscheint mit vier Antworten: Tippe die richtige.","Lumo rechnet mit: Erreicht sein Balken das Ende vor dir, bekommt er den Punkt.","Es gibt 10 Rechnungen. Wer mehr Punkte hat, gewinnt. Im Modus Leicht gibt es mehr Zeit und einfachere Aufgaben."],s:"Schlag Lumo im Kopfrechnen"},
nl:{h:["Er verschijnt een som met vier antwoorden: tik het goede aan.","Lumo rekent mee: haalt zijn balk het einde voor jou, dan is het punt voor hem.","Er zijn 10 sommen. Wie de meeste punten heeft, wint. Makkelijk geeft meer tijd en eenvoudigere sommen."],s:"Versla Lumo met hoofdrekenen"},
pl:{h:["Pojawia się działanie i cztery odpowiedzi: dotknij dobrej.","Lumo też liczy: jeśli jego pasek dojdzie do końca przed tobą, punkt jest jego.","Jest 10 działań. Wygrywa ten, kto ma więcej punktów. Tryb Łatwy daje więcej czasu i prostsze działania."],s:"Pokonaj Lumo w liczeniu"},
ru:{h:["Появляется пример и четыре ответа: нажми правильный.","Лумо тоже считает: если его полоска дойдёт до конца раньше, очко его.","Всего 10 примеров. Побеждает тот, у кого больше очков. В лёгком режиме больше времени и примеры проще."],s:"Обгони Лумо в устном счёте"},
ja:{h:["計算と4つの答えが出ます。正しい答えをタップ。","ルモも考えています。ルモのバーが先に端まで行くと、ルモの得点です。","全部で10問。得点の多い方の勝ち。かんたんモードは時間が長く、計算もやさしめ。"],s:"計算でルモに勝とう"},
ko:{h:["계산 문제와 답 4개가 나와요. 맞는 답을 누르세요.","루모도 계산 중이에요. 루모의 막대가 먼저 끝에 닿으면 루모가 점수를 얻어요.","모두 10문제. 점수가 많은 쪽이 이겨요. 쉬움 모드는 시간이 더 길고 문제가 쉬워요."],s:"계산으로 루모를 이겨요"},
zh:{h:["出现一道算式和四个答案：点正确的那个。","卢莫也在算：如果他的进度条先到头，这一分归他。","一共10题，得分多的赢。简单模式时间更长，题目更容易。"],s:"用心算打败卢莫"}
};
const x=(k,v)=>BX.tx(D,k,v);
const R=NUM.r,P=NUM.pick;
const TOTAL=10;
/* cuentas según nivel y modo */
function make(L,hard){let a,b,op,ans,txt;
 const lv=hard?L+6:L;
 const kinds=lv<=2?['+']:lv<=4?['+','-']:lv<=6?['+','-','x']:lv<=8?['x','+','-','/']:lv<=11?['x','/','+','-','3']:['x','/','3','p','sq','+'];
 const k=P(kinds);const big=Math.min(10+lv*6,hard?400:99);
 if(k==='+'){a=R(1,Math.max(5,big/2|0));b=R(1,Math.max(4,big/2|0));ans=a+b;txt=`${a} + ${b}`}
 else if(k==='-'){a=R(3,Math.max(9,big));b=R(1,a);ans=a-b;txt=`${a} − ${b}`}
 else if(k==='x'){const m=lv<=6?R(2,5):lv<=10?R(2,10):R(3,hard?15:12);a=m;b=R(2,lv<=6?10:12);ans=a*b;txt=`${a} × ${b}`}
 else if(k==='/'){b=R(2,lv<=10?10:12);ans=R(2,lv<=10?10:15);a=b*ans;txt=`${a} ÷ ${b}`}
 else if(k==='3'){a=R(2,20);b=R(2,20);const c=R(2,9);ans=a+b-c;if(ans<0){ans=a+b+c;txt=`${a} + ${b} + ${c}`}else txt=`${a} + ${b} − ${c}`}
 else if(k==='p'){a=R(2,9);b=R(2,9);const c=R(2,6);ans=(a+b)*c;txt=`(${a} + ${b}) × ${c}`}
 else {a=R(2,hard?20:12);ans=a*a;txt=`${a}²`}
 return {txt,ans,opts:NUM.opts(ans,Math.max(2,Math.ceil(Math.abs(ans)*.12)))}}
function limit(){const L=lvl();return NUM.hard()?Math.max(4.5,8-L*.25):Math.max(8,14-L*.4)}
let TMR=null;
function stop(){if(TMR){clearInterval(TMR);TMR=null}}
function next(){if(!G||G.mode!=='calculo')return;if(G.n>=TOTAL){end();return}
 G.q=make(lvl(),NUM.hard());G.pick=null;G.hide=null;G.lim=limit()*(G.slow?1.7:1);G.t0=performance.now();G.hintMove=null;G.lock=false;render();
 stop();let lastTick=0;TMR=setInterval(()=>{if(!G||G.mode!=='calculo'||G.over||G.lock){stop();return}
  if(document.getElementById('vPlay')?.hidden)return;
  const el=(performance.now()-G.t0)/1000,f=Math.min(1,el/G.lim);const bar=document.getElementById('clOwl');if(bar)bar.style.setProperty('--f',f);
  if(f>.6&&Math.floor(el)!==lastTick){lastTick=Math.floor(el);BX.snd('clock')}
  if(f>=1){owlPoint()}},100)}
function owlPoint(){G.lock=true;stop();G.owl++;G.res.push('o');G.streak=0;G.pick=-1;owlReact('yay');say(NUM.tx('owl_pt'));BX.snd('buzz');render();setTimeout(()=>{if(G&&G.mode==='calculo'&&!G.over){G.n++;next()}},1300)}
function answer(i){if(!G||G.lock||G.over)return;const v=G.q.opts[i];G.lock=true;stop();G.pick=i;
 if(v===G.q.ans){G.me++;G.res.push('y');G.streak++;const fast=(performance.now()-G.t0)/1000<G.lim*.35;BX.snd('ding',G.streak);if(G.streak>=3&&G.streak%3===0){BX.snd('combo',G.streak/3+2,.15);BX.banner(NUM.tx('streak',{n:G.streak}),'#3FBF74')}else if(fast){owlReact('oh');say(BX.rnd(t('o_yours')))}else NUM.ok();vib()}
 else{G.owl++;G.res.push('o');G.streak=0;BX.snd('buzz');owlReact('yay');say(NUM.tx('owl_pt'))}
 render();setTimeout(()=>{if(G&&G.mode==='calculo'&&!G.over){G.n++;next()}},v===G.q.ans?650:1300)}
function end(){stop();const me=G.me,ow=G.owl;const line=`${t('you')} ${me} – ${ow} 🦉`;
 if(me>ow)BX.finish('win',line,me===TOTAL&&!G.hintsUsed?3:me>=8?2:1);else if(me===ow)BX.finish('tie',line);else BX.finish('lose',line)}
const CL={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){stop();G={mode:'calculo',daily:!!daily,over:false,busy:false,n:0,me:0,owl:0,res:[],streak:0,hintsUsed:0,myPts:0,aiPts:0};renderPlay();say(t('o_start_you'));setTimeout(()=>{if(G&&G.mode==='calculo'&&G.n===0&&!G.q)next()},500)},
 myTurn:()=>!!(G&&!G.over&&!G.lock&&G.q),
 best(){if(!G.q)return null;G.hintMove=G.q.opts.indexOf(G.q.ans);render();return {id:'h'}},
 master(){if(G.q)answer(G.q.opts.indexOf(G.q.ans))},
 bot(){if(G.q&&!G.lock)answer(G.q.opts.indexOf(G.q.ans))},
 render(){const b=$('board');if(!b)return;const q=G.q;
  const dots=Array.from({length:TOTAL},(_,i)=>`<i class="${G.res[i]||(i===G.n?'c':'')}"></i>`).join('');
  let h=`<div class="cl"><div class="ndots">${dots}</div>`;
  h+=`<div class="clrace"><div class="cltrack"><div id="clOwl" class="clowl" style="--f:${G.lock&&G.pick===-1?1:0}"><img src="buho.png" alt=""></div><span class="clflag">🏁</span></div></div>`;
  h+=`<div class="clq nbig">${q?q.txt.replace(/(\d+)/g,'<b>$1</b>'):'…'}<span class="cleq"> = ${q&&G.pick!=null?`<em>${NUM.fmt(q.ans)}</em>`:'?'}</span></div>`;
  h+=`<div class="nopts">${q?q.opts.map((v,i)=>{let c='';if(G.pick!=null){if(v===q.ans)c=' good';else if(i===G.pick)c=' wrong'}if(G.hintMove===i&&G.pick==null)c+=' hinted';if(G.hide&&G.hide.includes(i)&&G.pick==null)c+=' gone';return `<button class="nopt${c}" data-i="${i}">${NUM.fmt(v)}</button>`}).join(''):''}</div></div>`;
  b.innerHTML=h;b.querySelectorAll('.nopt').forEach(e=>e.onclick=()=>answer(+e.dataset.i));
  if(q&&!G.lock){const bar=document.getElementById('clOwl');const f=Math.min(1,(performance.now()-G.t0)/1000/G.lim);bar.style.setProperty('--f',f)}
  BX.acts('');BX.score(G.me,G.owl,NUM.tx('round',{a:Math.min(G.n+1,TOTAL),b:TOTAL}));BX.turn(G.over?'':t('q_turn'));NUM.mount(G.n===0&&G.pick==null)}
};
MODES.calculo=CL;
const s=document.createElement('style');s.textContent=`
#vPlay[data-mode="calculo"] .table{background:radial-gradient(120% 90% at 30% 15%,#2F5D50,#1F4038 60%,#16302A);box-shadow:inset 0 0 0 8px #C99A5B,inset 0 0 0 11px #8E632D,0 6px 0 rgba(0,0,0,.18)}
#vPlay[data-mode="calculo"] .score{background:linear-gradient(180deg,#3E7A5E,#2A5A43);box-shadow:0 3px 0 #1C3D2D;color:#fff}
body:has(#vPlay[data-mode="calculo"]:not([hidden])){background:#E4EFE6}
@media (prefers-color-scheme:dark){body:has(#vPlay[data-mode="calculo"]:not([hidden])){background:#142019}}
.cl{width:min(100%,520px);margin:0 auto;display:flex;flex-direction:column;align-items:stretch}
.clrace{padding:6px 6px 2px}
.cltrack{position:relative;height:46px;border-radius:23px;background:rgba(0,0,0,.28);box-shadow:inset 0 2px 6px rgba(0,0,0,.4)}
.clowl{position:absolute;top:-4px;left:calc(var(--f) * (100% - 54px));width:54px;height:54px;transition:left .1s linear}
.clowl img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 3px 3px rgba(0,0,0,.4));animation:clhop .5s infinite alternate ease-in-out}
@keyframes clhop{to{transform:translateY(-3px) rotate(4deg)}}
.clflag{position:absolute;right:10px;top:9px;font-size:22px}
.clq{margin:18px 0 4px;text-align:center;color:#F5F1E4;font-size:calc(54px*var(--z,1));font-family:"Comic Sans MS","Chalkboard SE","Segoe Print",var(--head),cursive;text-shadow:0 0 1px rgba(255,255,255,.4)}
.clq b{font-weight:700}.cleq{color:#FFD86B}.cleq em{font-style:normal;color:#9BF0B8}
@media (prefers-reduced-motion:reduce){.clowl img{animation:none}}
`;document.head.appendChild(s);
})();
