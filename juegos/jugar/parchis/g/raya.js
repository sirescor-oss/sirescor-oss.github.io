/* Tres en raya y Cuatro en raya contra el búho */
'use strict';
(function(){
const D={
es:{h3:["Tú pones ❌ y el búho ⭕. Toca una casilla vacía.","Gana quien haga tres en raya: en fila, columna o diagonal.","Si se llena el tablero sin raya, es empate."],s3:"El de toda la vida, en 3×3",
    h4:["Tú juegas con las fichas rojas y el búho con las amarillas.","Toca una columna: la ficha cae hasta abajo del todo.","Gana quien junte cuatro seguidas: en horizontal, vertical o diagonal."],s4:"Deja caer las fichas y junta cuatro"},
en:{h3:["You play ❌ and the owl plays ⭕. Tap an empty square.","Get three in a row — across, down or diagonally — to win.","If the board fills up with no line, it's a draw."],s3:"The classic 3×3 game",
    h4:["You play red, the owl plays yellow.","Tap a column: the disc drops to the lowest free space.","Connect four in a row — across, down or diagonally — to win."],s4:"Drop discs and connect four"},
pt:{h3:["Você joga com ❌ e a coruja com ⭕. Toque numa casa vazia.","Ganha quem fizer três em linha: na horizontal, vertical ou diagonal.","Se o tabuleiro encher sem linha, é empate."],s3:"O clássico 3×3",
    h4:["Você joga com as vermelhas e a coruja com as amarelas.","Toque numa coluna: a peça cai até embaixo.","Ganha quem juntar quatro seguidas em qualquer direção."],s4:"Solte as peças e junte quatro"},
it:{h3:["Tu giochi ❌ e il gufo ⭕. Tocca una casella vuota.","Vince chi fa tris: in riga, colonna o diagonale.","Se la griglia si riempie senza tris, è pareggio."],s3:"Il classico 3×3",
    h4:["Tu giochi con le rosse, il gufo con le gialle.","Tocca una colonna: la pedina cade fino in fondo.","Vince chi allinea quattro pedine in qualsiasi direzione."],s4:"Fai cadere le pedine e allinea quattro"},
fr:{h3:["Vous jouez ❌ et le hibou ⭕. Touchez une case vide.","Alignez trois symboles en ligne, colonne ou diagonale pour gagner.","Si la grille est pleine sans alignement, c'est égalité."],s3:"Le classique en 3×3",
    h4:["Vous jouez les rouges, le hibou les jaunes.","Touchez une colonne : le jeton tombe tout en bas.","Alignez quatre jetons dans n'importe quelle direction."],s4:"Faites tomber les jetons, alignez-en quatre"},
de:{h3:["Du spielst ❌, die Eule ⭕. Tippe auf ein freies Feld.","Wer drei in einer Reihe hat – waagrecht, senkrecht oder diagonal – gewinnt.","Ist das Feld voll ohne Reihe, ist es unentschieden."],s3:"Der Klassiker auf 3×3",
    h4:["Du spielst Rot, die Eule Gelb.","Tippe auf eine Spalte: der Stein fällt ganz nach unten.","Vier in einer Reihe in jede Richtung gewinnt."],s4:"Steine fallen lassen, vier verbinden"},
nl:{h3:["Jij speelt ❌, de uil ⭕. Tik op een leeg vak.","Drie op een rij – horizontaal, verticaal of diagonaal – wint.","Is het bord vol zonder rij, dan is het gelijkspel."],s3:"Het klassieke 3×3-spel",
    h4:["Jij speelt rood, de uil geel.","Tik op een kolom: de schijf valt helemaal naar beneden.","Vier op een rij in elke richting wint."],s4:"Laat schijven vallen en maak vier op een rij"},
pl:{h3:["Ty grasz ❌, sowa ⭕. Dotknij pustego pola.","Wygrywa ten, kto ułoży trzy w rzędzie, kolumnie lub po skosie.","Jeśli plansza się zapełni bez linii, jest remis."],s3:"Klasyka 3×3",
    h4:["Grasz czerwonymi, sowa żółtymi.","Dotknij kolumny: żeton spada na sam dół.","Wygrywa cztery w rzędzie w dowolnym kierunku."],s4:"Wrzucaj żetony i ułóż cztery"},
ru:{h3:["Вы ставите ❌, сова — ⭕. Нажмите на пустую клетку.","Побеждает тот, кто выстроит три в ряд: по горизонтали, вертикали или диагонали.","Если поле заполнилось без ряда — ничья."],s3:"Классика 3×3",
    h4:["Вы играете красными, сова — жёлтыми.","Нажмите на столбец: фишка падает вниз.","Побеждает четыре в ряд в любом направлении."],s4:"Бросайте фишки и соберите четыре"},
ja:{h3:["あなたは❌、フクロウは⭕。空いているマスをタップ。","たて・よこ・ななめに3つそろえたら勝ち。","マスがうまってそろわなければ引き分け。"],s3:"おなじみの3×3",
    h4:["あなたは赤、フクロウは黄色。","列をタップすると、コマがいちばん下まで落ちます。","たて・よこ・ななめに4つならべたら勝ち。"],s4:"コマを落として4つならべよう"},
ko:{h3:["나는 ❌, 부엉이는 ⭕. 빈칸을 누르세요.","가로, 세로, 대각선으로 세 개를 먼저 놓으면 이겨요.","칸이 다 차도 줄이 없으면 무승부예요."],s3:"익숙한 3×3 게임",
    h4:["나는 빨강, 부엉이는 노랑.","열을 누르면 말이 맨 아래로 떨어져요.","어느 방향이든 네 개를 이으면 이겨요."],s4:"말을 떨어뜨려 네 개를 이으세요"},
zh:{h3:["你用❌，猫头鹰用⭕。点一个空格。","横、竖或斜连成三个就赢。","格子填满还没连成就是平局。"],s3:"经典3×3",
    h4:["你执红子，猫头鹰执黄子。","点一列，棋子会落到最底下。","横、竖、斜任意方向连成四个就赢。"],s4:"投下棋子，连成四个"}};
const x=(k)=>BX.tx(D,k);
const LINES3=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const w3=b=>{for(const l of LINES3){const [a,c,d]=l;if(b[a]&&b[a]===b[c]&&b[a]===b[d])return {p:b[a],l}}return b.every(v=>v)?{p:0}:null};
function mm3(b,p,depth){const r=w3(b);if(r)return r.p===2?10-depth:r.p===1?depth-10:0;let best=p===2?-99:99;
  for(let i=0;i<9;i++)if(!b[i]){b[i]=p;const v=mm3(b,3-p,depth+1);b[i]=0;best=p===2?Math.max(best,v):Math.min(best,v)}return best}
function bestMove3(b,p,sk){const free=b.map((v,i)=>v?-1:i).filter(i=>i>=0);
  if(sk===0&&Math.random()<.55)return BX.rnd(free);if(sk===1&&Math.random()<.2)return BX.rnd(free);
  let bi=-1,bv=p===2?-99:99;for(const i of BX.shuffle(free)){b[i]=p;const v=mm3(b,3-p,1);b[i]=0;if(p===2?v>bv:v<bv){bv=v;bi=i}}return bi}
const TRES={
 sub:()=>x('s3'),how:()=>x('h3'),
 newGame(daily){G={mode:'tres',b:Array(9).fill(0),turn:daily?'me':(Math.random()<.5?'me':'ai'),myPts:get('t3me',0),aiPts:get('t3ai',0),daily:!!daily,over:false,busy:false,hintsUsed:0,last:-1};
  renderPlay();say(t(G.turn==='me'?'o_start_you':'o_start_me'));if(G.turn==='ai'){G.busy=true;BX.later(()=>TRES.ai(),800)}},
 myTurn:()=>!G.over&&!G.busy&&G.turn==='me',
 tap(i){if(!TRES.myTurn()||G.b[i])return;BX.snap();TRES.put(i,1)},
 put(i,p){G.b[i]=p;G.last=i;G.hintMove=null;sfx('ok');if(p===1)vib();const r=w3(G.b);
  if(r){G.line=r.l;if(r.p===1){G.myPts++;put('t3me',G.myPts);BX.pop('🎉');BX.finish('win',`${t('you')} ❌ – ⭕ 🦉`,G.hintsUsed?2:3)}else if(r.p===2){G.aiPts++;put('t3ai',G.aiPts);BX.owl('yay',BX.rnd(t('o_mine')));BX.finish('lose',`🦉 ⭕⭕⭕`)}else BX.finish('tie','❌ = ⭕');render();return}
  G.turn=p===1?'ai':'me';G.busy=G.turn==='ai';render();if(G.turn==='ai')BX.later(()=>TRES.ai(),650);else autoHint()},
 ai(){let sk=BX.skill();if(G.dumb){sk=0;G.dumb=0}const i=bestMove3(G.b.slice(),2,sk);G.busy=false;TRES.put(i,2)},
 best(){const i=bestMove3(G.b.slice(),1,3);G.hintMove=i;render();return {id:'m'+i}},
 master(){const i=bestMove3(G.b.slice(),1,3);BX.snap();TRES.put(i,1)},
 render(){const b=$('board');const mt=TRES.myTurn();
  b.innerHTML=`<div class="bgrid t3 wood" style="grid-template-columns:repeat(3,minmax(0,1fr));--gap:8px">${G.b.map((v,i)=>`<button class="bcell${!v&&mt?' can3':''}${G.last===i?' last':''}${G.hintMove===i?' hinted':''}${G.line&&G.line.includes(i)?' bwin':''}" data-i="${i}" ${v||!mt?'disabled':''}>${v===1?'<span class="xo x">✕</span>':v===2?'<span class="xo o">◯</span>':''}</button>`).join('')}</div>`;
  b.querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>TRES.tap(+e.dataset.i));
  BX.score(G.myPts,G.aiPts,'❌ · ⭕');BX.acts('');BX.turn(G.over?'':mt?t('q_turn'):t('q_wait'))}
};
/* ---------- Cuatro en raya ---------- */
const C=7,R=6;
const idx=(c,r)=>r*C+c;
function drop(b,c){for(let r=R-1;r>=0;r--)if(!b[idx(c,r)])return r;return -1}
function win4(b,p){for(let r=0;r<R;r++)for(let c=0;c<C;c++){if(b[idx(c,r)]!==p)continue;for(const [dc,dr] of [[1,0],[0,1],[1,1],[1,-1]]){const cells=[idx(c,r)];let ok=true;for(let k=1;k<4;k++){const cc=c+dc*k,rr=r+dr*k;if(cc<0||cc>=C||rr<0||rr>=R||b[idx(cc,rr)]!==p){ok=false;break}cells.push(idx(cc,rr))}if(ok)return cells}}return null}
function evalW(w,p){const me=w.filter(v=>v===p).length,op=w.filter(v=>v===3-p).length,e=w.filter(v=>!v).length;if(me===4)return 1000;if(me===3&&e===1)return 6;if(me===2&&e===2)return 2;if(op===3&&e===1)return -5;return 0}
function heur(b,p){let s=0;for(let r=0;r<R;r++)s+=(b[idx(3,r)]===p?3:0);
  for(let r=0;r<R;r++)for(let c=0;c<C;c++)for(const [dc,dr] of [[1,0],[0,1],[1,1],[1,-1]]){const ec=c+dc*3,er=r+dr*3;if(ec<0||ec>=C||er<0||er>=R)continue;const w=[0,1,2,3].map(k=>b[idx(c+dc*k,r+dr*k)]);s+=evalW(w,p)}return s}
function negamax(b,depth,a,bb,p){const moves=[3,2,4,1,5,0,6].filter(c=>drop(b,c)>=0);if(!moves.length)return 0;
  if(depth===0)return heur(b,p)-heur(b,3-p);let best=-1e9;
  for(const c of moves){const r=drop(b,c);b[idx(c,r)]=p;let v;if(win4(b,p))v=100000+depth;else v=-negamax(b,depth-1,-bb,-a,3-p);b[idx(c,r)]=0;if(v>best)best=v;if(best>a)a=best;if(a>=bb)break}return best}
function best4(b,p,sk){const moves=[3,2,4,1,5,0,6].filter(c=>drop(b,c)>=0);if(sk===0&&Math.random()<.45)return BX.rnd(moves);
  const depth=[2,3,5,6][sk];let bc=moves[0],bv=-1e9;for(const c of moves){const r=drop(b,c);b[idx(c,r)]=p;const v=win4(b,p)?1e6:-negamax(b,depth-1,-1e9,1e9,3-p);b[idx(c,r)]=0;if(v>bv){bv=v;bc=c}}return bc}
const CUATRO={
 sub:()=>x('s4'),how:()=>x('h4'),
 newGame(daily){G={mode:'cuatro',b:Array(C*R).fill(0),turn:daily?'me':(Math.random()<.5?'me':'ai'),myPts:get('t4me',0),aiPts:get('t4ai',0),daily:!!daily,over:false,busy:false,hintsUsed:0,last:-1,moves:0};
  renderPlay();say(t(G.turn==='me'?'o_start_you':'o_start_me'));if(G.turn==='ai'){G.busy=true;BX.later(()=>CUATRO.ai(),900)}},
 myTurn:()=>!G.over&&!G.busy&&G.turn==='me',
 tap(c){if(!CUATRO.myTurn()||drop(G.b,c)<0)return;BX.snap();CUATRO.put(c,1)},
 put(c,p){const r=drop(G.b,c);G.b[idx(c,r)]=p;G.last=idx(c,r);G.drop=r;G.moves++;G.hintMove=null;sfx('ok');if(p===1)vib();const w=win4(G.b,p);
  if(w){G.line=w;render();if(p===1){G.myPts++;put('t4me',G.myPts);BX.pop('🎉');BX.finish('win',`${t('you')} 🔴🔴🔴🔴`,G.moves<=15?3:G.hintsUsed?1:2)}else{G.aiPts++;put('t4ai',G.aiPts);BX.owl('yay',BX.rnd(t('o_mine')));BX.finish('lose','🦉 🟡🟡🟡🟡')}return}
  if(G.b.every(v=>v)){render();BX.finish('tie','🔴 = 🟡');return}
  G.turn=p===1?'ai':'me';G.busy=G.turn==='ai';render();if(G.turn==='ai')BX.later(()=>CUATRO.ai(),700);else autoHint()},
 ai(){let sk=BX.skill();if(G.dumb){sk=0;G.dumb=0}const c=best4(G.b.slice(),2,sk);G.busy=false;CUATRO.put(c,2)},
 best(){const c=best4(G.b.slice(),1,2);G.hintMove=c;render();return {id:'c'+c}},
 master(){const c=best4(G.b.slice(),1,3);BX.snap();CUATRO.put(c,1)},
 render(){const b=$('board');const mt=CUATRO.myTurn();
  let h=`<div class="c4wrap"><div class="c4top">${Array.from({length:C},(_,c)=>`<button class="c4col${mt&&drop(G.b,c)>=0?' can':''}${G.hintMove===c?' hinted':''}" data-c="${c}" ${mt?'':'disabled'} aria-label="${c+1}">▼</button>`).join('')}</div>
   <div class="c4board" style="grid-template-columns:repeat(${C},minmax(0,1fr))">`;
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){const v=G.b[idx(c,r)],i=idx(c,r);h+=`<button class="c4hole" data-c="${c}" ${mt?'':'disabled'}>${v?`<span class="c4d ${v===1?'red':'yel'}${G.last===i?' fall':''}${G.line&&G.line.includes(i)?' bwin':''}" style="--r:${r}"></span>`:''}</button>`}
  b.innerHTML=h+'</div></div>';
  b.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>CUATRO.tap(+e.dataset.c));
  BX.score(G.myPts,G.aiPts,'🔴 · 🟡');BX.acts('');BX.turn(G.over?'':mt?t('q_turn'):t('q_wait'))}
};
MODES.tres=TRES;MODES.cuatro=CUATRO;
const s=document.createElement('style');s.textContent=`
.t3 .bcell{background:linear-gradient(160deg,#F7E6C8,#E8CFA3);box-shadow:inset 0 -5px 0 rgba(0,0,0,.12),0 4px 0 rgba(0,0,0,.2);border-radius:14px}
.t3 .bcell.can3:hover{filter:brightness(1.05)}
.xo{font-weight:900;font-size:72cqmin;line-height:1;animation:xoIn .35s cubic-bezier(.3,1.6,.5,1);text-shadow:0 4px 0 rgba(0,0,0,.25)}
.xo.x{color:#E5484D}.xo.o{color:#3D7DE0;font-size:58cqmin;-webkit-text-stroke:.5cqmin #3D7DE0}@keyframes xoIn{from{transform:scale(.2) rotate(-60deg)}}
.c4wrap{width:min(100%,calc((max(250px,var(--room)) - 26px) * 7 / 6),560px);display:flex;flex-direction:column;gap:4px}
.c4top{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
.c4col{border:0;background:none;color:rgba(255,255,255,.45);font-size:18px;padding:2px 0;border-radius:8px;position:relative}.c4col.can{color:#FFE58A}
.c4col.hinted::after{content:"👆";position:absolute;left:50%;top:-6px;transform:translateX(-50%) rotate(180deg);font-size:22px;animation:ready 1s infinite}
.c4board{display:grid;gap:5px;padding:8px;border-radius:18px;background:linear-gradient(160deg,#3B6FE0,#2550B8);box-shadow:inset 0 0 0 3px #1B3C8F,0 8px 0 #183478,0 14px 22px rgba(0,0,0,.35);aspect-ratio:7/6}
.c4hole{border:0;padding:0;border-radius:50%;background:radial-gradient(circle at 50% 40%,#173270,#0E2050);box-shadow:inset 0 4px 6px rgba(0,0,0,.55);aspect-ratio:1;position:relative;overflow:visible}
.c4d{position:absolute;inset:6%;border-radius:50%;box-shadow:inset 0 -5px 0 rgba(0,0,0,.25),inset 0 3px 0 rgba(255,255,255,.35)}
.c4d.red{background:radial-gradient(circle at 35% 30%,#FF8A8A,#E5383D 50%,#A3181E)}.c4d.yel{background:radial-gradient(circle at 35% 30%,#FFF2A8,#F7C326 50%,#C18A06)}
.c4d.fall{animation:c4fall .45s cubic-bezier(.4,0,.7,1.2)}@keyframes c4fall{from{transform:translateY(calc(-110% * (var(--r) + 1) - 40px))}}
`;document.head.appendChild(s);
})();
