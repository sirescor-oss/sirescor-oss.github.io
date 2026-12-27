/* La balanza: averigua cuánto pesa cada fruta */
'use strict';
(function(){
const D={
es:{h:["Cada balanza está equilibrada: lo de la izquierda pesa lo mismo que la pesa de la derecha.","Frutas iguales pesan lo mismo. Usa las balanzas para averiguar cuánto pesa la fruta que se pregunta.","Son 6 balanzas por partida. En modo Experto hay más frutas y más balanzas."],s:"Averigua cuánto pesa cada fruta",q:"¿Cuánto pesa {f}?",why:"{f} pesa {v}"},
en:{h:["Every scale is balanced: the left side weighs the same as the weight on the right.","The same fruit always weighs the same. Use the scales to work out the fruit being asked about.","6 scales per game. Expert mode has more fruit and more scales."],s:"Work out what each fruit weighs",q:"How much does {f} weigh?",why:"{f} weighs {v}"},
pt:{h:["Cada balança está equilibrada: o lado esquerdo pesa o mesmo que o peso da direita.","Frutas iguais pesam o mesmo. Use as balanças para descobrir quanto pesa a fruta perguntada.","São 6 balanças por partida. No modo Especialista há mais frutas e mais balanças."],s:"Descubra quanto pesa cada fruta",q:"Quanto pesa {f}?",why:"{f} pesa {v}"},
it:{h:["Ogni bilancia è in equilibrio: a sinistra pesa quanto il peso a destra.","Frutti uguali pesano uguale. Usa le bilance per scoprire quanto pesa il frutto richiesto.","6 bilance a partita. In modalità Esperto ci sono più frutti e più bilance."],s:"Scopri quanto pesa ogni frutto",q:"Quanto pesa {f}?",why:"{f} pesa {v}"},
fr:{h:["Chaque balance est équilibrée : la gauche pèse autant que le poids de droite.","Les mêmes fruits pèsent pareil. Servez-vous des balances pour trouver le poids du fruit demandé.","6 balances par partie. En mode Expert, plus de fruits et plus de balances."],s:"Trouvez combien pèse chaque fruit",q:"Combien pèse {f} ?",why:"{f} pèse {v}"},
de:{h:["Jede Waage ist im Gleichgewicht: Links wiegt so viel wie das Gewicht rechts.","Gleiche Früchte wiegen gleich viel. Finde mit den Waagen heraus, was die gefragte Frucht wiegt.","6 Waagen pro Spiel. Im Profi-Modus gibt es mehr Früchte und Waagen."],s:"Finde heraus, was jede Frucht wiegt",q:"Wie viel wiegt {f}?",why:"{f} wiegt {v}"},
nl:{h:["Elke weegschaal is in evenwicht: links weegt evenveel als het gewicht rechts.","Dezelfde vruchten wegen hetzelfde. Gebruik de weegschalen om het gevraagde fruit te vinden.","6 weegschalen per spel. Expert heeft meer fruit en meer weegschalen."],s:"Ontdek wat elke vrucht weegt",q:"Hoeveel weegt {f}?",why:"{f} weegt {v}"},
pl:{h:["Każda waga jest w równowadze: lewa strona waży tyle, co odważnik po prawej.","Takie same owoce ważą tyle samo. Użyj wag, aby odkryć wagę pytanego owocu.","6 wag na grę. W trybie Ekspert jest więcej owoców i wag."],s:"Odkryj, ile waży każdy owoc",q:"Ile waży {f}?",why:"{f} waży {v}"},
ru:{h:["Все весы в равновесии: слева весит столько же, сколько гиря справа.","Одинаковые фрукты весят одинаково. По весам узнай вес нужного фрукта.","6 весов за игру. В режиме Эксперт больше фруктов и весов."],s:"Узнай, сколько весит каждый фрукт",q:"Сколько весит {f}?",why:"{f} весит {v}"},
ja:{h:["てんびんはどれもつり合っています。左の重さは右のおもりと同じです。","同じ果物は同じ重さ。てんびんを使って、聞かれた果物の重さを見つけよう。","1回に6問。エキスパートは果物とてんびんが増えます。"],s:"果物の重さを見つけよう",q:"{f}の重さは？",why:"{f}は{v}"},
ko:{h:["모든 저울은 균형을 이뤄요. 왼쪽 무게는 오른쪽 추와 같아요.","같은 과일은 무게가 같아요. 저울을 보고 묻는 과일의 무게를 알아내요.","한 판에 6문제. 전문가 모드는 과일과 저울이 더 많아요."],s:"과일의 무게를 알아내요",q:"{f}의 무게는?",why:"{f} = {v}"},
zh:{h:["每个天平都平衡：左边和右边的砝码一样重。","同样的水果一样重。用天平算出所问水果的重量。","每局6题。专家模式水果和天平更多。"],s:"算出每种水果的重量",q:"{f}有多重？",why:"{f}重{v}"}
};
const x=(k,v)=>BX.tx(D,k,v);
const R=NUM.r;const TOTAL=6;
const FR=['🍎','🍐','🍋','🍇','🍊','🍓','🍌','🥝'];
/* genera un sistema de balanzas con solución única que se resuelve paso a paso */
function make(L,hard){const lv=hard?L+4:L;const f=NUM.shuf(FR);const n=lv<=3?1:lv<=6?2:3;const v=Array.from({length:n},()=>R(1,lv<=3?6:9));
 const sc=[];
 if(n===1){const k=R(2,lv<=1?2:4);sc.push({l:Array(k).fill(0),w:k*v[0]})}
 else if(n===2){const k=R(2,3);sc.push({l:Array(k).fill(0),w:k*v[0]});const m=R(1,2);sc.push({l:Array(m).fill(0).concat([1]),w:m*v[0]+v[1]});if(hard&&Math.random()<.5){sc[0]={l:[0,0,1],w:2*v[0]+v[1]};sc[1]={l:[0,1],w:v[0]+v[1]}}}
 else {if(hard&&Math.random()<.5){sc.push({l:[0,1],w:v[0]+v[1]});sc.push({l:[1,2],w:v[1]+v[2]});sc.push({l:[0,2],w:v[0]+v[2]})}
  else{sc.push({l:[0,0],w:2*v[0]});sc.push({l:[0,1,1],w:v[0]+2*v[1]});sc.push({l:[1,2],w:v[1]+v[2]})}}
 const ask=n-1;return {f:f.slice(0,n),v,sc:NUM.shuf(sc),ask,ans:v[ask],opts:NUM.opts(v[ask],3)}}
function answer(i){if(G.lock||G.over)return;G.lock=true;G.pick=i;const q=G.q,ok=q.opts[i]===q.ans;
 if(ok){G.ok++;G.res.push('y');BX.snd('scale');BX.snd('ding',G.ok,.15);NUM.ok();vib()}else{G.res.push('o');BX.snd('buzz');say(x('why',{f:q.f[q.ask],v:q.ans}));owlReact('oh')}
 render();setTimeout(()=>{if(!G||G.mode!=='balanza'||G.over)return;G.n++;if(G.n>=TOTAL){const line=`⚖️ ${G.ok}/${TOTAL}`;if(G.ok>=TOTAL/2)BX.finish('win',line,G.ok===TOTAL&&!G.hintsUsed?3:G.ok>=5?2:1);else BX.finish('lose',line);return}G.q=make(lvl(),NUM.hard());G.pick=null;G.lock=false;G.hintMove=null;G.hide=null;render();BX.snd('scale')},ok?900:2200)}
const scale=(s,q,i)=>`<div class="bz" style="--d:${i*.12}s"><div class="bzbeam"><div class="bzpan l"><div class="bzit">${s.l.map(k=>`<span>${q.f[k]}</span>`).join('')}</div></div><div class="bzpan r"><div class="bzit"><b class="bzw">${s.w}</b></div></div></div><div class="bzpost"></div><div class="bzbase"></div></div>`;
const BZ={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){G={mode:'balanza',daily:!!daily,over:false,busy:false,n:0,ok:0,res:[],hintsUsed:0,myPts:0,aiPts:0};G.q=make(lvl(),NUM.hard());G.pick=null;renderPlay();say(t('o_start_you'))},
 myTurn:()=>!!(G&&!G.over&&!G.lock),
 best(){G.hintMove=G.q.opts.indexOf(G.q.ans);render();return {id:'h'}},
 master(){answer(G.q.opts.indexOf(G.q.ans))},bot(){if(!G.lock)BZ.master()},
 render(){const b=$('board');if(!b)return;const q=G.q;
  const dots=Array.from({length:TOTAL},(_,i)=>`<i class="${G.res[i]||(i===G.n?'c':'')}"></i>`).join('');
  b.innerHTML=`<div class="bzw0"><div class="ndots">${dots}</div><div class="bzs">${q.sc.map((s,i)=>scale(s,q,i)).join('')}</div><p class="bzq">${x('q',{f:`<span class="bzf">${q.f[q.ask]}</span>`})}</p><div class="nopts">${q.opts.map((v,i)=>{let c='';if(G.pick!=null){if(v===q.ans)c=' good';else if(i===G.pick)c=' wrong'}if(G.hintMove===i&&G.pick==null)c+=' hinted';if(G.hide&&G.hide.includes(i)&&G.pick==null)c+=' gone';return `<button class="nopt${c}" data-i="${i}">${v}</button>`}).join('')}</div></div>`;
  b.querySelectorAll('.nopt').forEach(e=>e.onclick=()=>answer(+e.dataset.i));
  BX.acts('');NUM.score(`⚖️ ${G.ok}`,NUM.tx('round',{a:Math.min(G.n+1,TOTAL),b:TOTAL}));BX.turn(G.over?'':t('q_turn'));NUM.mount(G.n===0&&G.pick==null)}
};
MODES.balanza=BZ;
const s=document.createElement('style');s.textContent=`
#vPlay[data-mode="balanza"] .table{background:radial-gradient(120% 90% at 50% 0%,#FFF6E6,#F2E2C4 60%,#E2CBA0);box-shadow:inset 0 0 0 7px #8C5A2B,inset 0 0 0 10px #5E3A18,0 6px 0 rgba(0,0,0,.18);color:#3A2614}
#vPlay[data-mode="balanza"] .score{background:linear-gradient(180deg,#8C5A2B,#6A421C);box-shadow:0 3px 0 #3E250E;color:#fff}
body:has(#vPlay[data-mode="balanza"]:not([hidden])){background:#F4EDE2}
@media (prefers-color-scheme:dark){body:has(#vPlay[data-mode="balanza"]:not([hidden])){background:#1F1810}}
.bzw0{width:min(100%,560px);margin:0 auto}
#vPlay[data-mode="balanza"] .ndots i{background:rgba(90,55,20,.18);box-shadow:inset 0 0 0 2px rgba(90,55,20,.3)}
#vPlay[data-mode="balanza"] .ndots i.y{background:#3FBF74}#vPlay[data-mode="balanza"] .ndots i.o{background:#E5574A}#vPlay[data-mode="balanza"] .ndots i.c{background:#fff}
.bzs{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 16px;margin:4px 0}
.bz{position:relative;width:min(46%,230px);min-width:140px;height:112px;animation:bzin .7s both;animation-delay:var(--d)}
@keyframes bzin{0%{transform:rotate(-8deg);opacity:0}50%{transform:rotate(5deg);opacity:1}75%{transform:rotate(-2deg)}100%{transform:none}}
.bzbeam{position:absolute;left:4%;right:4%;top:30px;height:7px;border-radius:4px;background:linear-gradient(180deg,#D9B26A,#9C7432);box-shadow:0 2px 0 #6E4E1C}
.bzpan{position:absolute;top:6px;width:44%;height:62px}
.bzpan.l{left:-4%}.bzpan.r{right:-4%}
.bzpan::before{content:"";position:absolute;left:50%;top:0;width:2px;height:30px;background:#8E6A2C;box-shadow:-24px 6px 0 -0px transparent}
.bzpan::after{content:"";position:absolute;left:6%;right:6%;bottom:0;height:12px;border-radius:0 0 50% 50%/0 0 100% 100%;background:linear-gradient(180deg,#E8C987,#B38A44);box-shadow:0 3px 0 #7A5A22}
.bzit{position:absolute;left:0;right:0;bottom:10px;display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:0;z-index:1}
.bzit span{font-size:calc(24px*var(--z,1));line-height:1;filter:drop-shadow(0 2px 1px rgba(0,0,0,.25))}
.bzw{display:inline-flex;align-items:center;justify-content:center;min-width:38px;padding:4px 8px 2px;border-radius:8px 8px 4px 4px;background:linear-gradient(180deg,#5B6270,#3A404B);color:#fff;font-family:var(--head);font-weight:900;font-size:calc(20px*var(--z,1));box-shadow:inset 0 2px 0 rgba(255,255,255,.25)}
.bzpost{position:absolute;left:calc(50% - 4px);top:30px;width:8px;height:80px;background:linear-gradient(90deg,#9C7432,#D9B26A,#9C7432);border-radius:3px}
.bzpost::before{content:"";position:absolute;left:-5px;top:-9px;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#F5D88E,#A9802F)}
.bzbase{position:absolute;left:calc(50% - 34px);bottom:6px;width:68px;height:14px;border-radius:8px 8px 4px 4px;background:linear-gradient(180deg,#8C5A2B,#5E3A18)}
.bzw0 .nopts{margin-top:8px;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.bzw0 .nopt{padding:12px 4px;font-size:calc(28px*var(--z,1))}
@media (min-width:700px){.bzs{flex-wrap:nowrap}.bz{width:min(31%,210px);min-width:0}}
.bzq{text-align:center;font-weight:900;font-size:calc(22px*var(--z,1));margin:6px 0 0;color:#3A2614}
.bzf{font-size:1.4em;vertical-align:middle;display:inline-block;animation:ready 1.2s infinite}
`;document.head.appendChild(s);
})();
