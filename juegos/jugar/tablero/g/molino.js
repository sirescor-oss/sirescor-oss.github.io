/* Molino (Nine Men's Morris) contra el búho */
'use strict';
(function(){
const D={
es:{h:["Cada uno tiene 9 fichas. Primero las vais poniendo por turnos en los puntos del tablero.","Si juntas tres en línea haces un molino y quitas una ficha del búho (que no esté en molino, si puede ser).","Cuando estén todas puestas, se mueven a un punto vecino libre. Con solo 3 fichas, puedes saltar a cualquier punto.","Pierde quien se quede con 2 fichas o no pueda mover."],s:"Haz molinos y quita fichas",place:"Pon una ficha ({n} por poner)",move:"Mueve una ficha",fly:"¡Puedes saltar a cualquier punto!",take:"¡Molino! Quita una ficha del búho",otake:"¡Molino! Te quito una 🦉"},
en:{h:["Each player has 9 pieces. First you take turns placing them on the points.","Three in a line make a mill: you remove one of the owl's pieces (one not in a mill, if possible).","Once all are placed, move to a free neighbouring point. With only 3 pieces left you can jump anywhere.","You lose with 2 pieces or no moves."],s:"Make mills and take pieces",place:"Place a piece ({n} left)",move:"Move a piece",fly:"You can jump anywhere!",take:"Mill! Remove an owl piece",otake:"Mill! I'll take one 🦉"},
pt:{h:["Cada um tem 9 peças. Primeiro vão colocando-as por turnos nos pontos.","Três em linha fazem um moinho: você tira uma peça da coruja (fora de moinho, se possível).","Com todas colocadas, mova para um ponto vizinho livre. Com só 3 peças pode saltar para qualquer ponto.","Perde quem ficar com 2 peças ou não puder mover."],s:"Faça moinhos e tire peças",place:"Coloque uma peça (faltam {n})",move:"Mova uma peça",fly:"Pode saltar para qualquer ponto!",take:"Moinho! Tire uma peça da coruja",otake:"Moinho! Tiro uma sua 🦉"},
it:{h:["Ognuno ha 9 pedine. Prima si posizionano a turno sui punti.","Tre in fila fanno un filetto: togli una pedina del gufo (non in un filetto, se possibile).","Messe tutte, si muovono su un punto vicino libero. Con 3 pedine puoi saltare ovunque.","Perde chi resta con 2 pedine o non può muovere."],s:"Fai filetto e togli pedine",place:"Metti una pedina (ne mancano {n})",move:"Muovi una pedina",fly:"Puoi saltare ovunque!",take:"Filetto! Togli una pedina del gufo",otake:"Filetto! Te ne tolgo una 🦉"},
fr:{h:["Chacun a 9 pions. On les pose d'abord à tour de rôle sur les points.","Trois en ligne forment un moulin : vous retirez un pion du hibou (hors moulin si possible).","Quand tout est posé, on glisse vers un point voisin libre. Avec 3 pions, on peut sauter n'importe où.","On perd avec 2 pions ou sans coup possible."],s:"Faites des moulins",place:"Posez un pion (reste {n})",move:"Déplacez un pion",fly:"Vous pouvez sauter n'importe où !",take:"Moulin ! Retirez un pion du hibou",otake:"Moulin ! Je vous en prends un 🦉"},
de:{h:["Jeder hat 9 Steine. Zuerst setzt ihr sie abwechselnd auf die Punkte.","Drei in einer Reihe sind eine Mühle: du nimmst einen Stein der Eule (möglichst nicht aus einer Mühle).","Sind alle gesetzt, wird auf einen freien Nachbarpunkt gezogen. Mit nur 3 Steinen darfst du springen.","Wer nur noch 2 Steine hat oder nicht ziehen kann, verliert."],s:"Mühlen bauen, Steine nehmen",place:"Setze einen Stein (noch {n})",move:"Zieh einen Stein",fly:"Du darfst springen!",take:"Mühle! Nimm einen Stein der Eule",otake:"Mühle! Ich nehme einen 🦉"},
nl:{h:["Ieder heeft 9 stukken. Eerst zetten jullie ze om de beurt op de punten.","Drie op een lijn is een molen: je pakt een stuk van de uil (liefst niet uit een molen).","Als alles staat, schuif je naar een vrij buurpunt. Met nog 3 stukken mag je springen.","Wie 2 stukken over heeft of niet kan zetten, verliest."],s:"Maak molens, pak stukken",place:"Zet een stuk (nog {n})",move:"Verschuif een stuk",fly:"Je mag overal heen springen!",take:"Molen! Pak een stuk van de uil",otake:"Molen! Ik pak er een 🦉"},
pl:{h:["Każdy ma 9 pionków. Najpierw kładziecie je na zmianę na punktach.","Trzy w linii to młynek: zabierasz pionek sowy (najlepiej spoza młynka).","Gdy wszystkie leżą, przesuwasz na sąsiedni wolny punkt. Z 3 pionkami możesz skakać gdziekolwiek.","Przegrywa ten, kto ma 2 pionki albo nie może ruszyć."],s:"Rób młynki i zabieraj pionki",place:"Połóż pionek (zostało {n})",move:"Przesuń pionek",fly:"Możesz skakać gdziekolwiek!",take:"Młynek! Zabierz pionek sowy",otake:"Młynek! Zabieram ci jeden 🦉"},
ru:{h:["У каждого 9 фишек. Сначала по очереди ставите их на точки.","Три в линию — мельница: снимите фишку совы (по возможности не из мельницы).","Когда все расставлены, двигайте на соседнюю свободную точку. С 3 фишками можно прыгать куда угодно.","Проигрывает тот, у кого 2 фишки или нет ходов."],s:"Стройте мельницы",place:"Поставьте фишку (осталось {n})",move:"Передвиньте фишку",fly:"Можно прыгать куда угодно!",take:"Мельница! Снимите фишку совы",otake:"Мельница! Снимаю твою 🦉"},
ja:{h:["コマは9個ずつ。まず交互に点の上に置いていきます。","3つ一列にそろうと「ミル」。フクロウのコマを1つ取れます（できればミル以外）。","全部置いたら、となりの空いた点へ動かします。残り3個になるとどこへでも飛べます。","コマが2個になるか、動けなくなったら負け。"],s:"ミルを作ってコマを取ろう",place:"コマを置く（のこり{n}）",move:"コマを動かす",fly:"どこへでも飛べる！",take:"ミル！フクロウのコマを取ろう",otake:"ミル！1つもらうよ🦉"},
ko:{h:["각자 말 9개. 먼저 번갈아 가며 점 위에 놓아요.","세 개가 한 줄이면 「밀」: 부엉이 말을 하나 가져와요(가능하면 밀이 아닌 것).","다 놓으면 옆의 빈 점으로 움직여요. 3개만 남으면 어디든 점프할 수 있어요.","말이 2개가 되거나 움직일 수 없으면 져요."],s:"밀을 만들어 말을 잡아요",place:"말 놓기 ({n}개 남음)",move:"말 움직이기",fly:"어디든 점프할 수 있어요!",take:"밀! 부엉이 말을 가져오세요",otake:"밀! 하나 가져갈게 🦉"},
zh:{h:["每人9枚棋子。先轮流把棋子放到点上。","三子连成一线叫「磨」，可以拿走猫头鹰一枚棋子（尽量不拿已成磨的）。","全部放完后，沿线走到相邻的空点。只剩3枚时可以飞到任意点。","只剩2枚或无路可走就输了。"],s:"成磨吃子",place:"放一枚棋子（还剩{n}）",move:"走一步",fly:"可以飞到任意点！",take:"成磨！拿走猫头鹰一枚棋子",otake:"成磨！拿走你一枚 🦉"}};
const x=(k,v)=>BX.tx(D,k,v);
/* 24 puntos: coordenadas en una rejilla 7×7 */
const PT=[[0,0],[0,3],[0,6],[1,1],[1,3],[1,5],[2,2],[2,3],[2,4],[3,0],[3,1],[3,2],[3,4],[3,5],[3,6],[4,2],[4,3],[4,4],[5,1],[5,3],[5,5],[6,0],[6,3],[6,6]];
const ADJ=[[1,9],[0,2,4],[1,14],[4,10],[1,3,5,7],[4,13],[7,11],[4,6,8],[7,12],[0,10,21],[3,9,11,18],[6,10,15],[8,13,17],[5,12,14,20],[2,13,23],[11,16],[15,17,19],[12,16],[10,19],[16,18,20,22],[13,19],[9,22],[19,21,23],[14,22]];
const MILLS=[[0,1,2],[3,4,5],[6,7,8],[9,10,11],[12,13,14],[15,16,17],[18,19,20],[21,22,23],[0,9,21],[3,10,18],[6,11,15],[1,4,7],[16,19,22],[8,12,17],[5,13,20],[2,14,23]];
const inMill=(b,i)=>MILLS.some(m=>m.includes(i)&&m.every(j=>b[j]===b[i]));
const cnt=(b,p)=>b.filter(v=>v===p).length;
function removable(b,p){const opp=3-p;const all=b.map((v,i)=>v===opp?i:-1).filter(i=>i>=0);const free=all.filter(i=>!inMill(b,i));return free.length?free:all}
function moves(st,p){const {b}=st,hand=st.hand[p];const out=[];
  if(hand>0){b.forEach((v,i)=>{if(!v)out.push({f:-1,t:i})})}
  else{const fly=cnt(b,p)===3;b.forEach((v,i)=>{if(v!==p)return;(fly?b.map((w,j)=>w?-1:j).filter(j=>j>=0):ADJ[i].filter(j=>!b[j])).forEach(j=>out.push({f:i,t:j}))})}
  // si forma molino, una jugada por cada ficha que se pueda quitar
  const full=[];out.forEach(m=>{const nb=b.slice();if(m.f>=0)nb[m.f]=0;nb[m.t]=p;if(inMill(nb,m.t))removable(nb,p).forEach(r=>full.push({...m,r}));else full.push({...m,r:-1})});return full}
function apply(st,m,p){const b=st.b.slice();if(m.f>=0)b[m.f]=0;b[m.t]=p;if(m.r>=0)b[m.r]=0;const hand=st.hand.slice();if(m.f<0)hand[p]--;return {b,hand}}
const lost=(st,p)=>(st.hand[p]===0&&cnt(st.b,p)<3)||(moves(st,p).length===0);
function ev(st,p){const q=3-p;let s=(cnt(st.b,p)+st.hand[p]-cnt(st.b,q)-st.hand[q])*10;MILLS.forEach(m=>{const a=m.filter(j=>st.b[j]===p).length,bq=m.filter(j=>st.b[j]===q).length,e=3-a-bq;if(a===2&&e===1)s+=3;if(bq===2&&e===1)s-=3});return s}
function ab(st,p,d,a,bb){if(lost(st,p))return -1000-d;if(d===0)return ev(st,p);let best=-1e9;const ms=moves(st,p);
  for(const m of ms){const v=-ab(apply(st,m,p),3-p,d-1,-bb,-a);if(v>best)best=v;if(best>a)a=best;if(a>=bb)break}return best}
function pick(st,p,sk){const ms=moves(st,p);if(!ms.length)return null;if(sk===0&&Math.random()<.45)return BX.rnd(ms);const d=[1,2,3,4][sk];let bm=ms[0],bv=-1e9;
  for(const m of BX.shuffle(ms)){const v=-ab(apply(st,m,p),3-p,d-1,-1e9,1e9);if(v>bv){bv=v;bm=m}}return bm}
const MO={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){G={mode:'molino',st:{b:Array(24).fill(0),hand:[0,9,9]},turn:'me',sel:-1,taking:false,pend:null,daily:!!daily,over:false,busy:false,hintsUsed:0,myPts:0,aiPts:0,last:-1,plies:0};renderPlay();say(t('o_start_you'));autoHint()},
 myTurn:()=>!G.over&&!G.busy&&G.turn==='me',
 tap(i){if(!MO.myTurn())return;const st=G.st;const P=(G.pvp&&G.turn==='ai'?2:1);G.curP=P;const ms=moves(st,P);
  if(G.taking){const m=G.pend.find(m=>m.r===i);if(m){BX.snap();G.taking=false;MO.go(m,P)}else sfx('bad');return}
  if(st.hand[P]>0){const opts=ms.filter(m=>m.t===i);if(!opts.length)return;MO.choose(opts);return}
  if(st.b[i]===P){if(ms.some(m=>m.f===i)){G.sel=i;BX.pick()}render();return}
  if(G.sel>=0){const opts=ms.filter(m=>m.f===G.sel&&m.t===i);if(opts.length)MO.choose(opts)}},
 choose(opts){const P=G.curP||1;if(opts[0].r<0){BX.snap();MO.go(opts[0],P);return}
  // muestra el molino y pide qué ficha quitar
  const m0=opts[0];const nb=G.st.b.slice();if(m0.f>=0)nb[m0.f]=0;nb[m0.t]=P;G.preview={b:nb,t:m0.t};G.taking=true;G.pend=opts;sfx('win');BX.pop('⚡');toast(x('take'));render()},
 go(m,p){G.st=apply(G.st,m,p);G.last=m.t;G.sel=-1;G.preview=null;G.hintMove=null;G.plies++;sfx(m.r>=0?'win':'ok');if(p===1)vib();
  if(m.r>=0){if(p===1){owlReact('oh')}else{owlReact('yay');say(x('otake'))}}
  G.myPts=9-cnt(G.st.b,2)-G.st.hand[2];G.aiPts=9-cnt(G.st.b,1)-G.st.hand[1];
  const q=3-p;if(lost(G.st,q)){render();if(p===1){BX.pop('🏆');const mine=cnt(G.st.b,1)+G.st.hand[1];BX.finish('win',`${t('you')} ${mine} – ${cnt(G.st.b,2)} 🦉`,mine>=7?3:mine>=5?2:1)}else BX.finish('lose',`🦉 ${cnt(G.st.b,2)} – ${cnt(G.st.b,1)}`);return}
  if(G.plies>200){render();BX.finish('tie','⭕ = ⭕');return}
  G.turn=p===1?'ai':'me';G.busy=G.turn==='ai';render();if(G.busy)BX.later(()=>MO.ai(),650);else autoHint()},
 ai(){let sk=BX.skill();if(G.dumb){sk=0;G.dumb=0}const m=pick(G.st,2,sk);G.busy=false;if(m)MO.go(m,2)},
 best(){const m=pick(G.st,1,2);G.hintMove=m;render();return m&&{id:'m'}},
 master(){const m=pick(G.st,1,3);if(m){BX.snap();MO.go(m,1)}},
 bot(){const m=pick(G.st,1,1);if(m)MO.go(m,1)},
 render(){const b=$('board'),mt=MO.myTurn();const st=G.st,B=G.preview?G.preview.b:st.b;const MP=(G.pvp&&G.turn==='ai'?2:1);const ms=mt?moves(st,MP):[];
  const tgt=new Set(G.taking?G.pend.map(m=>m.r):st.hand[MP]>0?ms.map(m=>m.t):G.sel>=0?ms.filter(m=>m.f===G.sel).map(m=>m.t):[]);const can=new Set(!G.taking&&st.hand[MP]===0?ms.map(m=>m.f):[]);
  const hm=G.hintMove;
  let svg=`<svg viewBox="0 0 6 6" class="mlines">`;[[0,0,6,6],[1,1,4,4],[2,2,2,2]].forEach(([a,bq,w,h])=>svg+=`<rect x="${a}" y="${bq}" width="${w}" height="${h}" rx=".06"/>`);svg+=`<path d="M3 0V2M3 4V6M0 3H2M4 3H6"/></svg>`;
  let h=`<div class="mboard">${svg}`;
  PT.forEach(([r,c],i)=>{const v=B[i];const cls=['mpt'];if(tgt.has(i))cls.push(G.taking?'tk':'tg');if(can.has(i)&&G.sel<0)cls.push('can');if(G.sel===i)cls.push('sel');if(G.last===i)cls.push('last');if(v&&inMill(B,i))cls.push('mill');
   if(hm&&((st.hand[1]>0&&hm.t===i)||(st.hand[1]===0&&G.sel<0&&hm.f===i)||(G.sel===hm.f&&hm.t===i)||(G.taking&&hm.r===i)))cls.push('hinted');
   h+=`<button class="${cls.join(' ')}" style="left:${7+c/6*86}%;top:${7+r/6*86}%" data-i="${i}" ${mt?'':'disabled'}>${v?`<span class="mpc ${v===1?'w':'b'}"></span>`:''}</button>`});
  const handRow=(n,cl)=>`<span class="mhand">${Array.from({length:n},()=>`<i class="mpc ${cl}"></i>`).join('')}</span>`;
  b.innerHTML=`<div class="mwrap">${handRow(st.hand[2],'b')}${h}</div>${handRow(st.hand[1],'w')}</div>`;
  b.querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>MO.tap(+e.dataset.i));
  BX.score(`⚪ ${cnt(st.b,1)+st.hand[1]}`,`🟤 ${cnt(st.b,2)+st.hand[2]}`);BX.acts('');
  BX.turn(G.over?'':!mt?t('q_wait'):G.taking?x('take'):st.hand[1]>0?x('place',{n:st.hand[1]}):cnt(st.b,1)===3?x('fly'):x('move'))}
};
MODES.molino=MO;
const s=document.createElement('style');s.textContent=`
.mwrap{width:min(100%,calc(max(250px,var(--room)) - 45px),520px);display:flex;flex-direction:column;gap:8px;align-items:center}
.mboard{position:relative;width:100%;aspect-ratio:1;border-radius:16px;background:linear-gradient(135deg,#D9A867,#B9824A);box-shadow:inset 0 0 0 4px #7A4A22,inset 0 0 20px rgba(0,0,0,.3),0 8px 0 #6B3E1C,0 14px 22px rgba(0,0,0,.35);padding:7%;box-sizing:border-box}
.mlines{position:absolute;inset:7%;width:86%;height:86%;overflow:visible}.mlines rect,.mlines path{fill:none;stroke:#5A3214;stroke-width:.07;stroke-linecap:round}
.mpt{position:absolute;transform:translate(-50%,-50%);width:13%;height:13%;margin:0;border:0;padding:0;border-radius:50%;background:transparent;display:flex;align-items:center;justify-content:center}
.mpt::before{content:"";position:absolute;width:34%;height:34%;border-radius:50%;background:#5A3214}
.mpt.tg::before{background:#FFE58A;box-shadow:0 0 10px #FFE58A;width:44%;height:44%}
.mpt.tk .mpc{box-shadow:0 0 0 4px #E5383D,0 4px 6px rgba(0,0,0,.4);animation:pReady 1s infinite}
.mpt.can .mpc{box-shadow:0 0 0 3px #FFE58A,0 4px 6px rgba(0,0,0,.4)}.mpt.sel .mpc{box-shadow:0 0 0 4px #7CE0A0}
.mpt.mill .mpc{filter:drop-shadow(0 0 6px #FFE58A)}
.mpt.hinted::after{content:"👆";position:absolute;top:70%;font-size:22px;z-index:3}
.mpc{display:block;width:100%;height:100%;border-radius:50%;position:relative;z-index:1;animation:pcIn .3s}
.mpc.w{background:radial-gradient(circle at 35% 30%,#FFF,#EDE4D0 60%,#C9BC9F);box-shadow:inset 0 -4px 0 #B8AA8A,0 4px 6px rgba(0,0,0,.45)}
.mpc.b{background:radial-gradient(circle at 35% 30%,#8A6048,#4A2C1C 60%,#2A170D);box-shadow:inset 0 -4px 0 #1C0F08,0 4px 6px rgba(0,0,0,.5)}
.mhand{display:flex;gap:4px;min-height:18px}.mhand .mpc{width:18px;height:18px;animation:none}`;document.head.appendChild(s);
})();
