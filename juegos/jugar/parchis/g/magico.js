/* Cuadrado mágico: todas las filas, columnas y diagonales suman lo mismo */
'use strict';
(function(){
const D={
es:{h:["Coloca los números que faltan para que cada fila, cada columna y las dos diagonales sumen lo mismo.","Toca una casilla vacía y después un número de abajo. Para quitar un número, vuelve a tocarlo.","Las sumas se ven al lado: en verde cuando ya cuadran. En modo Experto hay menos números de ayuda."],s:"Que todas las líneas sumen lo mismo",sum:"Todo debe sumar {s}",nope:"Alguna línea no suma {s}"},
en:{h:["Place the missing numbers so every row, column and both diagonals add up to the same total.","Tap an empty square, then a number below. Tap a number again to remove it.","The sums show at the edges and turn green when they match. Expert mode gives fewer starting numbers."],s:"Make every line add up to the same",sum:"Everything must add up to {s}",nope:"A line doesn't add up to {s}"},
pt:{h:["Coloque os números que faltam para que cada linha, coluna e as duas diagonais somem o mesmo.","Toque numa casa vazia e depois num número abaixo. Toque de novo num número para tirá-lo.","As somas aparecem nos lados e ficam verdes quando batem. No modo Especialista há menos números de ajuda."],s:"Todas as linhas devem somar o mesmo",sum:"Tudo deve somar {s}",nope:"Alguma linha não soma {s}"},
it:{h:["Metti i numeri mancanti perché ogni riga, colonna e le due diagonali diano la stessa somma.","Tocca una casella vuota e poi un numero in basso. Tocca di nuovo un numero per toglierlo.","Le somme sono ai lati e diventano verdi quando tornano. In modalità Esperto ci sono meno numeri di aiuto."],s:"Ogni linea deve dare la stessa somma",sum:"Tutto deve fare {s}",nope:"Una linea non fa {s}"},
fr:{h:["Placez les nombres manquants pour que chaque ligne, colonne et les deux diagonales aient la même somme.","Touchez une case vide puis un nombre en bas. Touchez à nouveau un nombre pour l'enlever.","Les sommes s'affichent sur les bords et passent au vert quand elles sont justes. En mode Expert, moins de nombres de départ."],s:"Toutes les lignes doivent avoir la même somme",sum:"Tout doit faire {s}",nope:"Une ligne ne fait pas {s}"},
de:{h:["Setze die fehlenden Zahlen so ein, dass jede Zeile, Spalte und beide Diagonalen dieselbe Summe ergeben.","Tippe ein leeres Feld und dann eine Zahl unten. Tippe eine Zahl erneut, um sie zu entfernen.","Die Summen stehen am Rand und werden grün, wenn sie stimmen. Im Profi-Modus gibt es weniger Startzahlen."],s:"Jede Linie soll dieselbe Summe haben",sum:"Alles muss {s} ergeben",nope:"Eine Linie ergibt nicht {s}"},
nl:{h:["Zet de ontbrekende getallen zo dat elke rij, kolom en beide diagonalen hetzelfde optellen.","Tik een leeg vakje en dan een getal onderaan. Tik een getal nog eens om het weg te halen.","De sommen staan aan de rand en worden groen als ze kloppen. Expert geeft minder startgetallen."],s:"Laat elke lijn hetzelfde optellen",sum:"Alles moet {s} zijn",nope:"Een lijn is niet {s}"},
pl:{h:["Wstaw brakujące liczby tak, aby każdy wiersz, kolumna i obie przekątne dawały tę samą sumę.","Dotknij pustego pola, a potem liczby na dole. Dotknij liczby ponownie, aby ją usunąć.","Sumy widać na brzegach; zmieniają kolor na zielony, gdy się zgadzają. W trybie Ekspert jest mniej liczb na start."],s:"Niech każda linia daje tę samą sumę",sum:"Wszystko musi dawać {s}",nope:"Któraś linia nie daje {s}"},
ru:{h:["Расставь недостающие числа так, чтобы каждая строка, столбец и обе диагонали давали одну сумму.","Нажми пустую клетку, потом число внизу. Нажми число ещё раз, чтобы убрать его.","Суммы видны по краям и становятся зелёными, когда сходятся. В режиме Эксперт подсказок меньше."],s:"Все линии должны давать одну сумму",sum:"Всё должно давать {s}",nope:"Какая-то линия не даёт {s}"},
ja:{h:["足りない数を入れて、どの行・列・2本の対角線も同じ合計にします。","空いたマスをタップしてから下の数をタップ。もう一度タップで取り消し。","合計は端に表示され、そろうと緑になります。エキスパートは最初の数が少なめ。"],s:"どの列も同じ合計に",sum:"合計はすべて{s}",nope:"{s}にならない列があります"},
ko:{h:["빠진 숫자를 넣어 모든 행, 열, 두 대각선의 합이 같게 만들어요.","빈칸을 누른 뒤 아래 숫자를 누르세요. 숫자를 다시 누르면 빠져요.","합계는 가장자리에 보이고 맞으면 초록색이 돼요. 전문가 모드는 처음 숫자가 적어요."],s:"모든 줄의 합을 같게",sum:"모두 합이 {s}이어야 해요",nope:"합이 {s}가 아닌 줄이 있어요"},
zh:{h:["填入缺少的数字，让每行、每列和两条对角线的和都相同。","先点空格，再点下面的数字。再点一次数字可取下。","边上显示各线的和，凑对时变绿。专家模式开始给的数字更少。"],s:"让每条线的和都相同",sum:"每条线的和都是{s}",nope:"有一条线的和不是{s}"}
};
const x=(k,v)=>BX.tx(D,k,v);
const LS=[2,7,6,9,5,1,4,3,8];
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function sym(a){const rot=s=>[s[6],s[3],s[0],s[7],s[4],s[1],s[8],s[5],s[2]];const fl=s=>[s[2],s[1],s[0],s[5],s[4],s[3],s[8],s[7],s[6]];let s=a.slice();for(let i=NUM.r(0,3);i>0;i--)s=rot(s);if(Math.random()<.5)s=fl(s);return s}
function make(L,hard){const lv=hard?L+4:L;const m=lv<=4?1:lv<=8?NUM.pick([1,2]):NUM.pick([2,3,5]);const b=lv<=2?0:NUM.r(0,Math.min(20,lv*2));
 const sol=sym(LS).map(v=>v*m+b);const giv=Math.max(2,(hard?4:5)-Math.floor((L-1)/3));const keep=new Set(NUM.shuf([...Array(9).keys()]).slice(0,giv));
 const cur=sol.map((v,i)=>keep.has(i)?v:null);return {sol,cur,given:sol.map((v,i)=>keep.has(i)),S:15*m+3*b,tray:NUM.shuf(sol.filter((v,i)=>!keep.has(i)))}}
const sums=()=>LINES.map(l=>l.every(i=>G.cur[i]!=null)?l.reduce((a,i)=>a+G.cur[i],0):null);
function place(v){if(G.over||G.sel==null||G.given[G.sel]||G.cur[G.sel]!=null)return;G.cur[G.sel]=v;G.tray.splice(G.tray.indexOf(v),1);G.fresh=false;G.hintMove=null;BX.snd('place2');G.pop=G.sel;
 const sm=sums();const li=LINES.findIndex((l,k)=>l.includes(G.sel)&&sm[k]===G.S);if(li>=0)BX.snd('ding',1,.1);
 if(G.cur.every(c=>c!=null)){if(sm.every(s=>s===G.S)){render();BX.snd('mill');BX.pop('✨');vib();BX.finish('win',`✨ ${G.S}`,!G.hintsUsed&&!G.wrong?3:G.wrong<=1?2:1);return}G.wrong++;BX.snd('buzz');say(x('nope',{s:G.S}));owlReact('oh')}
 const nx=G.cur.findIndex((c,i)=>c==null);G.sel=nx>=0?nx:null;render()}
function bestMove(){/* busca la casilla y el número que completan una línea o, si no, el de la solución */
 for(let i=0;i<9;i++)if(G.cur[i]==null){const v=G.sol[i];if(G.tray.includes(v))return {i,v}}
 for(let i=0;i<9;i++)if(!G.given[i]&&G.cur[i]!==G.sol[i])return {i,v:null,wrong:true};return null}
const MG={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){const p=make(lvl(),NUM.hard());G={mode:'magico',daily:!!daily,over:false,busy:false,...p,sel:p.cur.findIndex(c=>c==null),wrong:0,hintsUsed:0,fresh:true,myPts:0,aiPts:0};renderPlay();say(x('sum',{s:G.S}))},
 myTurn:()=>!!(G&&!G.over),
 best(){const m=bestMove();if(!m)return null;G.hintMove=m;G.sel=m.i;render();return {id:'h'}},
 master(){const m=bestMove();if(!m)return;if(m.wrong){const v=G.cur[m.i];G.cur[m.i]=null;G.tray.push(v);G.sel=m.i;render();return}G.sel=m.i;place(m.v)},
 bot(){MG.master()},
 render(){const b=$('board');if(!b)return;const sm=sums();const hm=G.hintMove||{};const cls=k=>sm[k]==null?'':sm[k]===G.S?' ok':' no';
  let h=`<div class="mgq"><div class="mgS">Σ = <b>${G.S}</b></div><div class="mgw"><div class="mgg">`;
  for(let i=0;i<9;i++)h+=`<button class="mgc${G.given[i]?' giv':''}${G.sel===i?' sel':''}${G.pop===i?' pop':''}${hm.i===i?' hinted':''}" data-i="${i}"><span>${G.cur[i]??''}</span></button>`;
  h+=`</div><div class="mgr">${[0,1,2].map(k=>`<span class="mgs${cls(k)}">${sm[k]??'·'}</span>`).join('')}</div><div class="mgcols">${[3,4,5].map(k=>`<span class="mgs${cls(k)}">${sm[k]??'·'}</span>`).join('')}</div><span class="mgs d1${cls(6)}">${sm[6]??'·'}</span><span class="mgs d2${cls(7)}">${sm[7]??'·'}</span></div>`;
  h+=`<div class="mgt">${G.tray.slice().sort((a,c)=>a-c).map(v=>`<button class="mgk${hm.v===v?' hinted':''}" data-v="${v}">${v}</button>`).join('')}</div></div>`;
  b.innerHTML=h;G.pop=null;
  b.querySelectorAll('.mgc').forEach(e=>e.onclick=()=>{const i=+e.dataset.i;if(G.over||G.given[i])return;if(G.cur[i]!=null){G.tray.push(G.cur[i]);G.cur[i]=null;BX.snd('pick')}else BX.snd('tick');G.sel=i;render()});
  b.querySelectorAll('.mgk').forEach(e=>e.onclick=()=>place(+e.dataset.v));
  BX.acts('');NUM.score(`Σ ${G.S}`,`${G.cur.filter(c=>c!=null).length}/9`);BX.turn(G.over?'':t('q_turn'));NUM.mount(G.fresh)}
};
MODES.magico=MG;
const s=document.createElement('style');s.textContent=`
#vPlay[data-mode="magico"] .table{background:radial-gradient(120% 90% at 50% 0%,#5B2A86,#3B1A5E 60%,#271040);box-shadow:inset 0 0 0 7px #E5B443,inset 0 0 0 10px #9C7420,0 6px 0 rgba(0,0,0,.18)}
#vPlay[data-mode="magico"] .score{background:linear-gradient(180deg,#6E3AA0,#4E2478);box-shadow:0 3px 0 #2E1248;color:#fff}
body:has(#vPlay[data-mode="magico"]:not([hidden])){background:#EEE7F5}
@media (prefers-color-scheme:dark){body:has(#vPlay[data-mode="magico"]:not([hidden])){background:#1A1224}}
.mgq{width:min(100%,460px);margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:8px}
.mgS{color:#FFE58A;font-weight:900;font-size:calc(22px*var(--z,1));text-shadow:0 0 10px rgba(255,229,138,.5)}.mgS b{font-size:1.3em}
.mgw{position:relative;max-width:100%;width:min(100%,max(180px,calc(var(--room) - 230px)),380px);padding:0 44px 40px 0}
.mgg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));gap:8px;aspect-ratio:1}
.mgc{border:0;border-radius:16px;font-family:var(--head);font-weight:900;font-size:16px;container-type:size;overflow:hidden;padding:0;display:flex;align-items:center;justify-content:center;color:#4E2478;background:linear-gradient(180deg,#FFFDF6,#EFE3C6);box-shadow:inset 0 -5px 0 #CDB88B,0 5px 0 rgba(0,0,0,.3);min-width:0;min-height:0}
.mgc span{font-size:48cqmin;line-height:1}
.mgc.giv{background:linear-gradient(180deg,#FFE58A,#F2C14E);color:#5A3A08;box-shadow:inset 0 -5px 0 #B98A1E,0 5px 0 rgba(0,0,0,.3)}
.mgc.sel{box-shadow:inset 0 0 0 4px #3DBE8B,inset 0 -5px 0 #CDB88B,0 5px 0 rgba(0,0,0,.3)}
.mgc.pop{animation:nbump .35s}.mgc.hinted{box-shadow:inset 0 0 0 4px #FFC83D,0 5px 0 rgba(0,0,0,.3);animation:ready 1s infinite}
.mgr{position:absolute;right:0;top:0;bottom:40px;width:38px;display:flex;flex-direction:column;justify-content:space-around}
.mgcols{position:absolute;left:0;right:44px;bottom:0;height:34px;display:flex;justify-content:space-around;align-items:center}
.mgs{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:30px;border-radius:10px;background:rgba(255,255,255,.12);color:#E9DDF5;font-weight:900;font-size:15px}
.mgs.ok{background:#3FBF74;color:#fff}.mgs.no{background:#E5574A;color:#fff}
.mgs.d1,.mgs.d2{position:absolute;bottom:2px}.mgs.d1{right:2px}.mgs.d2{right:2px;top:-34px;bottom:auto}
.mgt{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:100%}
.mgk{min-width:48px;border:0;border-radius:14px;padding:8px 8px;font-family:var(--head);font-weight:900;font-size:calc(min(6.5vw,28px)*var(--z,1));color:#fff;background:radial-gradient(circle at 35% 30%,#B58CFF,#7C4FE0);box-shadow:inset 0 -5px 0 #5432A8,0 5px 0 rgba(0,0,0,.3)}
.mgk.hinted{outline:4px solid #FFC83D;animation:ready 1s infinite}
`;document.head.appendChild(s);
})();
