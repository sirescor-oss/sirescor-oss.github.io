/* Sudoku (4×4, 6×6 y 9×9) que crece con el nivel */
'use strict';
(function(){
const D={
es:{h:["Rellena las casillas vacías: cada número sale una sola vez en cada fila, en cada columna y en cada recuadro.","Toca una casilla y luego el número de abajo. Si te equivocas, se pone en rojo.","Empieza con tableros pequeños y crece con el nivel. En modo Experto los tableros son más grandes y con menos pistas."],s:"Cada número, una vez por fila, columna y recuadro",err:"Ese número ya está en la fila, columna o recuadro"},
en:{h:["Fill the empty squares: each number appears once in every row, column and box.","Tap a square, then a number below. A wrong number turns red.","Boards start small and grow with your level. Expert mode has bigger boards with fewer clues."],s:"Each number once per row, column and box",err:"That number is already in the row, column or box"},
pt:{h:["Preencha as casas vazias: cada número aparece uma só vez em cada linha, coluna e quadrado.","Toque numa casa e depois no número abaixo. Se errar, fica vermelho.","Começa com tabuleiros pequenos que crescem com o nível. No modo Especialista são maiores e com menos pistas."],s:"Cada número uma vez por linha, coluna e quadrado",err:"Esse número já está na linha, coluna ou quadrado"},
it:{h:["Riempi le caselle vuote: ogni numero compare una sola volta in ogni riga, colonna e riquadro.","Tocca una casella e poi il numero in basso. Se sbagli diventa rosso.","Si parte da griglie piccole che crescono con il livello. In modalità Esperto sono più grandi e con meno indizi."],s:"Ogni numero una volta per riga, colonna e riquadro",err:"Quel numero c'è già nella riga, colonna o riquadro"},
fr:{h:["Remplissez les cases vides : chaque nombre apparaît une seule fois par ligne, colonne et bloc.","Touchez une case puis un nombre en bas. Une erreur s'affiche en rouge.","Les grilles commencent petites et grandissent avec le niveau. En mode Expert, plus grandes et avec moins d'indices."],s:"Chaque nombre une fois par ligne, colonne et bloc",err:"Ce nombre est déjà dans la ligne, la colonne ou le bloc"},
de:{h:["Fülle die leeren Felder: Jede Zahl kommt in jeder Zeile, Spalte und jedem Block genau einmal vor.","Tippe ein Feld und dann eine Zahl unten. Eine falsche Zahl wird rot.","Die Gitter fangen klein an und wachsen mit dem Level. Im Profi-Modus sind sie größer und haben weniger Hinweise."],s:"Jede Zahl einmal pro Zeile, Spalte und Block",err:"Diese Zahl steht schon in Zeile, Spalte oder Block"},
nl:{h:["Vul de lege vakjes: elk getal komt één keer voor in elke rij, kolom en blok.","Tik een vakje en dan een getal onderaan. Een fout getal wordt rood.","De puzzels beginnen klein en groeien mee met je niveau. Expert heeft grotere puzzels met minder hints."],s:"Elk getal één keer per rij, kolom en blok",err:"Dat getal staat al in de rij, kolom of blok"},
pl:{h:["Wypełnij puste pola: każda liczba występuje raz w każdym wierszu, kolumnie i kwadracie.","Dotknij pola, a potem liczby na dole. Błędna liczba zrobi się czerwona.","Plansze zaczynają się od małych i rosną z poziomem. W trybie Ekspert są większe i mają mniej podpowiedzi."],s:"Każda liczba raz w wierszu, kolumnie i kwadracie",err:"Ta liczba jest już w wierszu, kolumnie lub kwadracie"},
ru:{h:["Заполни пустые клетки: каждое число встречается один раз в каждой строке, столбце и блоке.","Нажми клетку, а потом число внизу. Неверное число станет красным.","Поля начинаются с маленьких и растут с уровнем. В режиме Эксперт поля больше, а подсказок меньше."],s:"Каждое число — раз в строке, столбце и блоке",err:"Это число уже есть в строке, столбце или блоке"},
ja:{h:["空いたマスを埋めます。どの行・列・ブロックにも同じ数は1回だけ。","マスをタップしてから下の数をタップ。まちがえると赤くなります。","小さい盤から始まり、レベルとともに大きくなります。エキスパートは盤が大きく、ヒントが少なめ。"],s:"行・列・ブロックに同じ数は1つだけ",err:"その数は行・列・ブロックにもうあります"},
ko:{h:["빈칸을 채우세요. 각 숫자는 모든 행, 열, 상자에 한 번씩만 들어가요.","칸을 누른 뒤 아래 숫자를 누르세요. 틀리면 빨갛게 표시돼요.","작은 판부터 시작해 레벨이 오르면 커져요. 전문가 모드는 판이 크고 힌트가 적어요."],s:"행·열·상자마다 숫자는 한 번씩",err:"그 숫자는 이미 행, 열 또는 상자에 있어요"},
zh:{h:["填满空格：每个数字在每行、每列和每个宫里只出现一次。","先点格子，再点下面的数字。填错会变红。","从小棋盘开始，随等级变大。专家模式棋盘更大、提示更少。"],s:"每行、每列、每宫数字不重复",err:"这个数字在行、列或宫里已经有了"}
};
const x=(k,v)=>BX.tx(D,k,v);
function shape(L,hard){if(!hard)return L<=3?[4,2,2]:L<=8?[6,2,3]:[9,3,3];return L<=2?[6,2,3]:[9,3,3]}
function clues(n,L,hard){if(n===4)return Math.max(6,9-Math.floor(L/2));if(n===6)return hard?Math.max(12,16-Math.floor(L/2)):Math.max(14,20-Math.floor(L/2));return hard?Math.max(24,31-Math.floor(L/3)):Math.max(32,40-Math.floor(L/3))}
function solved(n,br,bc){const sh=NUM.shuf;const bands=sh([...Array(n/br).keys()]),stacks=sh([...Array(n/bc).keys()]);const rows=[],cols=[];
 bands.forEach(b=>sh([...Array(br).keys()]).forEach(r=>rows.push(b*br+r)));stacks.forEach(s=>sh([...Array(bc).keys()]).forEach(c=>cols.push(s*bc+c)));
 const dig=sh([...Array(n).keys()].map(i=>i+1));const pat=(r,c)=>(bc*(r%br)+Math.floor(r/br)+c)%n;return rows.map(r=>cols.map(c=>dig[pat(r,c)]))}
function count(g,n,br,bc,lim){let cnt=0;const cells=[];for(let i=0;i<n*n;i++)if(!g[i])cells.push(i);
 const ok=(i,v)=>{const r=Math.floor(i/n),c=i%n;for(let k=0;k<n;k++){if(g[r*n+k]===v||g[k*n+c]===v)return false}const r0=r-r%br,c0=c-c%bc;for(let a=0;a<br;a++)for(let b=0;b<bc;b++)if(g[(r0+a)*n+c0+b]===v)return false;return true};
 (function go(k){if(cnt>=lim)return;if(k===cells.length){cnt++;return}const i=cells[k];for(let v=1;v<=n;v++)if(ok(i,v)){g[i]=v;go(k+1);g[i]=0;if(cnt>=lim)return}})(0);return cnt}
function make(L,hard){const [n,br,bc]=shape(L,hard);const sol=solved(n,br,bc).flat();const g=sol.slice();const want=clues(n,L,hard);
 for(const i of NUM.shuf([...Array(n*n).keys()])){if(g.filter(Boolean).length<=want)break;const v=g[i];g[i]=0;if(count(g.slice(),n,br,bc,2)!==1)g[i]=v}
 return {n,br,bc,sol,given:g}}
const conflict=(i,v)=>{const n=G.n,r=Math.floor(i/n),c=i%n;for(let k=0;k<n;k++){if(k!==c&&G.cur[r*n+k]===v)return true;if(k!==r&&G.cur[k*n+c]===v)return true}const r0=r-r%G.br,c0=c-c%G.bc;for(let a=0;a<G.br;a++)for(let b=0;b<G.bc;b++){const j=(r0+a)*n+c0+b;if(j!==i&&G.cur[j]===v)return true}return false};
function put2(v){if(G.over||G.sel==null||G.given[G.sel])return;const i=G.sel;if(v===0){G.cur[i]=0;G.bad.delete(i);BX.snd('wipe');render();return}
 G.cur[i]=v;G.fresh=false;G.hintMove=null;
 if(v!==G.sol[i]){G.bad.add(i);G.mist++;BX.snd('buzz');if(conflict(i,v))say(x('err'));else NUM.bad();render();return}
 G.bad.delete(i);BX.snd('scribble');G.pop=i;
 const n=G.n,r=Math.floor(i/n),c=i%n;const rowDone=[...Array(n).keys()].every(k=>G.cur[r*n+k]===G.sol[r*n+k]),colDone=[...Array(n).keys()].every(k=>G.cur[k*n+c]===G.sol[k*n+c]);
 if(G.cur.every((v2,j)=>v2===G.sol[j])){render();BX.pop('🏆');vib();BX.finish('win',`🔢 ${n}×${n} · ✗ ${G.mist}`,!G.mist&&!G.hintsUsed?3:G.mist<=2?2:1);return}
 if(rowDone||colDone){BX.snd('ding',2,.12);G.line={r:rowDone?r:-1,c:colDone?c:-1};setTimeout(()=>{if(G)G.line=null},700)}
 render()}
function bestCell(){let best=null,bc=99;for(let i=0;i<G.n*G.n;i++){if(G.cur[i]===G.sol[i])continue;let cand=0;for(let v=1;v<=G.n;v++){const sv=G.cur[i];G.cur[i]=0;if(!conflict(i,v))cand++;G.cur[i]=sv}if(cand<bc){bc=cand;best=i}}return best}
const SD={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){const p=make(lvl(),NUM.hard());G={mode:'sudoku',daily:!!daily,over:false,busy:false,...p,cur:p.given.slice(),sel:null,bad:new Set(),mist:0,hintsUsed:0,fresh:true,myPts:0,aiPts:0};G.sel=G.cur.indexOf(0);renderPlay();say(t('o_start_you'))},
 myTurn:()=>!!(G&&!G.over),
 best(){const i=bestCell();if(i==null)return null;G.sel=i;G.hintMove={i,v:G.sol[i]};render();return {id:'h'}},
 master(){const i=bestCell();if(i==null)return;G.sel=i;put2(G.sol[i])},
 bot(){SD.master()},
 render(){const b=$('board');if(!b)return;const n=G.n,hm=G.hintMove||{};const selV=G.sel!=null?G.cur[G.sel]:0;
  let h=`<div class="sdx"><div class="sdg" style="--n:${n};--br:${G.br};--bc:${G.bc}">`;
  for(let i=0;i<n*n;i++){const r=Math.floor(i/n),c=i%n,v=G.cur[i];const same=selV&&v===selV&&i!==G.sel;const rel=G.sel!=null&&(Math.floor(G.sel/n)===r||G.sel%n===c);
   const cls=['sdc',G.given[i]?'giv':'',i===G.sel?'sel':'',rel?'rel':'',same?'same':'',G.bad.has(i)?'bad':'',G.pop===i?'pop':'',hm.i===i?'hinted':'',G.line&&(G.line.r===r||G.line.c===c)?'line':'',(c+1)%G.bc===0&&c<n-1?'br':'',(r+1)%G.br===0&&r<n-1?'bb':''].filter(Boolean).join(' ');
   h+=`<button class="${cls}" data-i="${i}"><span>${v||''}</span></button>`}
  h+='</div>';const cntV=v=>G.cur.filter((y,j)=>y===v&&y===G.sol[j]).length;
  h+=`<div class="sdpad" style="--n:${n}">${[...Array(n).keys()].map(k=>{const v=k+1;return `<button class="sdk${hm.v===v?' hinted':''}${cntV(v)>=n?' done':''}" data-v="${v}">${v}</button>`}).join('')}<button class="sdk era" data-v="0">⌫</button></div></div>`;
  b.innerHTML=h;G.pop=null;
  b.querySelectorAll('.sdc').forEach(e=>e.onclick=()=>{const i=+e.dataset.i;G.sel=i;BX.snd('tick');render()});
  b.querySelectorAll('.sdk').forEach(e=>e.onclick=()=>put2(+e.dataset.v));
  BX.acts('');NUM.score(`🔢 ${G.cur.filter((v,j)=>v&&v===G.sol[j]).length}/${n*n}`,`✗ ${G.mist}`);BX.turn(G.over?'':t('q_turn'));NUM.mount(G.fresh)}
};
MODES.sudoku=SD;
const s=document.createElement('style');s.textContent=`
#vPlay[data-mode="sudoku"] .table{background:linear-gradient(0deg,rgba(255,255,255,.0),rgba(255,255,255,.0)),repeating-linear-gradient(0deg,#FBF8EF 0 27px,#C9DDF0 27px 28px),#FBF8EF;box-shadow:inset 34px 0 0 -32px #E88A8A,inset 0 0 0 7px #2F4A6B,0 6px 0 rgba(0,0,0,.18);color:#24364F}
#vPlay[data-mode="sudoku"] .score{background:linear-gradient(180deg,#3B5C85,#2A4566);box-shadow:0 3px 0 #1B2E47;color:#fff}
body:has(#vPlay[data-mode="sudoku"]:not([hidden])){background:#E6ECF3}
@media (prefers-color-scheme:dark){body:has(#vPlay[data-mode="sudoku"]:not([hidden])){background:#141B25}}
.sdx{width:100%;display:flex;flex-direction:column;align-items:center}
.sdg{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));grid-template-rows:repeat(var(--n),minmax(0,1fr));width:min(100%,max(230px,calc(var(--room) - 110px)),640px);aspect-ratio:1;margin:0 auto;border-radius:10px;overflow:hidden;box-shadow:0 0 0 3px #2F4A6B,0 8px 16px rgba(0,0,0,.25);background:#2F4A6B;gap:1px}
.sdc{border:0;padding:0;container-type:size;overflow:hidden;background:#FFFEFA;color:#2E6BD6;font-family:var(--head);font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center;min-width:0;min-height:0;transition:background .15s}
.sdc span{font-size:62cqmin;line-height:1}
.sdc.giv{color:#1F2A3A;font-weight:900;background:#F2F0E8}
.sdc.br{box-shadow:inset -2px 0 0 #2F4A6B}.sdc.bb{box-shadow:inset 0 -2px 0 #2F4A6B}.sdc.br.bb{box-shadow:inset -2px -2px 0 #2F4A6B}
.sdc.rel{background:#EAF2FC}.sdc.giv.rel{background:#E2E9F2}.sdc.same{background:#CFE3FF}
.sdc.sel{background:#FFE58A !important}
.sdc.bad{color:#E5383D;background:#FFE3E0}
.sdc.pop{animation:nbump .35s}.sdc.line{background:#C9F2D8 !important}
.sdc.hinted{background:#FFF0B8;animation:ready 1s infinite}
.sdpad{display:grid;grid-template-columns:repeat(calc(var(--n) + 1),minmax(0,1fr));gap:6px;width:min(100%,640px);margin:10px auto 0}
.sdk{border:0;border-radius:12px;padding:10px 0;font-family:var(--head);font-weight:900;font-size:calc(min(6vw,26px)*var(--z,1));min-width:0;background:linear-gradient(180deg,#FFFDF6,#EFE3C6);color:#24364F;box-shadow:inset 0 -4px 0 #CDB88B,0 4px 0 rgba(0,0,0,.25)}
.sdk.done{opacity:.35}.sdk.era{background:linear-gradient(180deg,#F2E3DF,#DCC4BD);color:#8A3B2E}
.sdk.hinted{box-shadow:inset 0 0 0 4px #FFC83D,0 4px 0 rgba(0,0,0,.25);animation:ready 1s infinite}
`;document.head.appendChild(s);
})();
