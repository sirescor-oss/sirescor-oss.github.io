/* Mahjong solitario (emparejar fichas) */
'use strict';
(function(){
const D={
es:{h:["Toca dos fichas iguales para quitarlas.","Solo puedes usar fichas libres: que no tengan otra encima y que tengan libre el lado izquierdo o el derecho.","Si te quedas sin parejas, usa 🔀 Barajar. ¡Limpia el tablero para ganar!"],s:"Empareja y limpia el tablero",shuffle:"🔀 Barajar",stuck:"No quedan parejas libres: baraja",left:"Quedan {n}",free:"Esa ficha no está libre"},
en:{h:["Tap two matching tiles to remove them.","Only free tiles can be used: nothing on top and an open left or right side.","If you run out of pairs, use 🔀 Shuffle. Clear the board to win!"],s:"Match pairs, clear the board",shuffle:"🔀 Shuffle",stuck:"No free pairs left: shuffle",left:"{n} left",free:"That tile isn't free"},
pt:{h:["Toque em duas peças iguais para tirá-las.","Só valem peças livres: sem nada em cima e com o lado esquerdo ou direito livre.","Se acabarem os pares, use 🔀 Embaralhar. Limpe o tabuleiro para vencer!"],s:"Forme pares e limpe o tabuleiro",shuffle:"🔀 Embaralhar",stuck:"Sem pares livres: embaralhe",left:"Restam {n}",free:"Essa peça não está livre"},
it:{h:["Tocca due tessere uguali per toglierle.","Solo le tessere libere: senza nulla sopra e con il lato sinistro o destro libero.","Se finiscono le coppie, usa 🔀 Mescola. Svuota il tavolo per vincere!"],s:"Abbina e svuota il tavolo",shuffle:"🔀 Mescola",stuck:"Nessuna coppia libera: mescola",left:"Ne restano {n}",free:"Quella tessera non è libera"},
fr:{h:["Touchez deux tuiles identiques pour les retirer.","Seules les tuiles libres comptent : rien dessus et un côté gauche ou droit libre.","Plus de paires ? Utilisez 🔀 Mélanger. Videz le plateau pour gagner !"],s:"Assemblez les paires",shuffle:"🔀 Mélanger",stuck:"Plus de paires libres : mélangez",left:"Reste {n}",free:"Cette tuile n'est pas libre"},
de:{h:["Tippe auf zwei gleiche Steine, um sie zu entfernen.","Nur freie Steine zählen: nichts darauf und links oder rechts frei.","Keine Paare mehr? Nutze 🔀 Mischen. Räum das Brett ab, um zu gewinnen!"],s:"Paare finden, Brett abräumen",shuffle:"🔀 Mischen",stuck:"Keine freien Paare: mischen",left:"Noch {n}",free:"Dieser Stein ist nicht frei"},
nl:{h:["Tik op twee gelijke stenen om ze weg te halen.","Alleen vrije stenen tellen: niets erop en links of rechts vrij.","Geen paren meer? Gebruik 🔀 Schudden. Maak het bord leeg om te winnen!"],s:"Zoek paren, maak het bord leeg",shuffle:"🔀 Schudden",stuck:"Geen vrije paren: schudden",left:"Nog {n}",free:"Die steen is niet vrij"},
pl:{h:["Dotknij dwóch takich samych kamieni, aby je zdjąć.","Liczą się tylko wolne kamienie: nic na nich i wolny lewy lub prawy bok.","Gdy brak par, użyj 🔀 Tasuj. Wyczyść planszę, aby wygrać!"],s:"Łącz pary i czyść planszę",shuffle:"🔀 Tasuj",stuck:"Brak wolnych par: potasuj",left:"Zostało {n}",free:"Ten kamień nie jest wolny"},
ru:{h:["Нажмите на две одинаковые фишки, чтобы убрать их.","Можно брать только свободные фишки: сверху ничего нет и свободен левый или правый край.","Если пар не осталось, нажмите 🔀 Перемешать. Очистите поле, чтобы победить!"],s:"Собирайте пары",shuffle:"🔀 Перемешать",stuck:"Свободных пар нет: перемешайте",left:"Осталось {n}",free:"Эта фишка не свободна"},
ja:{h:["同じ牌を2つタップすると消えます。","使えるのは自由な牌だけ：上に何もなく、左か右があいている牌。","ペアがなくなったら🔀シャッフル。全部消せばクリア！"],s:"ペアを消して盤をきれいに",shuffle:"🔀 シャッフル",stuck:"消せるペアがない：シャッフルしよう",left:"のこり{n}",free:"その牌は動かせません"},
ko:{h:["같은 패 두 개를 누르면 사라져요.","자유로운 패만 쓸 수 있어요: 위에 아무것도 없고 왼쪽이나 오른쪽이 비어 있어야 해요.","짝이 없으면 🔀 섞기를 쓰세요. 판을 다 비우면 이겨요!"],s:"짝을 맞춰 판을 비워요",shuffle:"🔀 섞기",stuck:"뗄 수 있는 짝이 없어요: 섞기",left:"{n}개 남음",free:"그 패는 아직 못 써요"},
zh:{h:["点两张相同的牌就能消除。","只能用自由的牌：上面没有牌，并且左边或右边是空的。","没有可消的对子时，用🔀 洗牌。把牌全部消完就赢！"],s:"配对消除，清空牌桌",shuffle:"🔀 洗牌",stuck:"没有可消的对子：洗牌吧",left:"剩余{n}",free:"这张牌还不能用"}};
const x=(k,v)=>BX.tx(D,k,v);
const FACES=['🍎','🍊','🍋','🍉','🍇','🍓','🍒','🥝','🌸','🌻','🌹','🍀','🐱','🐶','🐼','🦊','🐸','🦁','⭐','🌙','☀️','🔔','🎈','🎁','🍄','🐟','🦋','🐞','🐢','🦉','🍩','🎵'];
/* capas: [cols, rows, desplazamiento col, desplazamiento fila] en medias fichas */
const LAYOUTS=[[[6,4,0,0],[4,2,2,2]],[[6,6,0,0],[4,4,2,2],[2,2,4,4]],[[8,6,0,0],[6,4,2,2],[4,2,4,4]],[[8,8,0,0],[6,6,2,2],[4,4,4,4],[2,2,6,6]]];
function build(L){const pos=[];L.forEach(([c,r,oc,or],l)=>{for(let y=0;y<r;y++)for(let x2=0;x2<c;x2++)pos.push({l,x:oc+x2*2,y:or+y*2})});return pos}
/* coordenadas en medias fichas: una ficha ocupa 2×2 */
function isFree(tiles,t){if(t.gone)return false;const on=tiles.filter(u=>!u.gone&&u!==t);
  if(on.some(u=>u.l===t.l+1&&Math.abs(u.x-t.x)<2&&Math.abs(u.y-t.y)<2))return false;
  const L=on.some(u=>u.l===t.l&&u.x===t.x-2&&Math.abs(u.y-t.y)<2),R=on.some(u=>u.l===t.l&&u.x===t.x+2&&Math.abs(u.y-t.y)<2);return !L||!R}
function deal(L){for(let tries=0;tries<200;tries++){const tiles=build(L).map((p,i)=>({...p,i,f:null,gone:false}));const fr=BX.shuffle(FACES);let pi=0,ok=true;
   const rem=tiles.map(t=>({...t}));while(rem.some(t=>!t.gone)){const free=rem.filter(t=>isFree(rem,t));if(free.length<2){ok=false;break}const [a,b]=BX.shuffle(free);const f=fr[(pi++)%fr.length];
    tiles[a.i].f=f;tiles[b.i].f=f;a.gone=b.gone=true}
   if(ok)return tiles}return null}
const pairs=tiles=>{const fr=tiles.filter(t=>isFree(tiles,t));const out=[];for(let i=0;i<fr.length;i++)for(let j=i+1;j<fr.length;j++)if(fr[i].f===fr[j].f)out.push([fr[i],fr[j]]);return out};
const MJ={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){const L=LAYOUTS[Math.min(LAYOUTS.length-1,Math.floor((lvl()-1)/3))];const tiles=deal(L);
  G={mode:'mahjong',tiles,L,sel:null,daily:!!daily,over:false,busy:false,hintsUsed:0,myPts:0,aiPts:0,side:1,sc:[0,0,0],shuffles:0,t0:Date.now(),flash:null};renderPlay();say(t('o_start_you'));autoHint()},
 myTurn:()=>!G.over&&!G.busy,
 tap(i){if(!MJ.myTurn())return;const t2=G.tiles[i];if(!isFree(G.tiles,t2)){sfx('bad');G.flash=i;render();setTimeout(()=>{if(G&&G.flash===i){G.flash=null;render()}},400);return}
  if(G.sel===null||G.sel===i){G.sel=G.sel===i?null:i;BX.pick();render();return}
  const a=G.tiles[G.sel];if(a.f===t2.f){BX.snap();MJ.match(a,t2)}else{G.sel=i;BX.pick();render()}},
 match(a,b){a.gone=b.gone=true;G.sel=null;G.hintMove=null;G.myPts+=2;if(G.pvp){G.sc[G.side]++;}sfx('win');vib();G.pop=[a.i,b.i];const left=G.tiles.filter(t=>!t.gone).length;
  if(G.myPts%10===0){owlReact(Math.random()<.5?'oh':'yay');say(BX.rnd(t('o_yours')))}
  if(!left&&G.pvp){render();BX.pop('🏆');const A=G.sc[1],B=G.sc[2];BX.finish(A>B?'win':A<B?'lose':'tie',`${A} – ${B}`);return}
  if(G.pvp){G.side=3-G.side;setTimeout(()=>{if(G&&!G.over)BX.banner(BX.pv(2,G.side),G.side===1?'#7CE0A0':'#FFB86B')},350)}
  if(!left){render();BX.pop('🏆');const sec=(Date.now()-G.t0)/1000;BX.finish('win',`${t('you')} 🀄 ${G.tiles.length}`,G.shuffles===0&&G.hintsUsed===0?3:G.shuffles<=1?2:1);return}
  render();setTimeout(()=>{G.pop=null},400);if(!pairs(G.tiles).length){toast(x('stuck'));owlReact('oh')}autoHint()},
 shuffle(){if(G.over)return;BX.snap();const live=G.tiles.filter(t=>!t.gone);
  // rebaraja asegurando que haya solución: repetir el reparto inverso sobre las posiciones que quedan
  for(let tries=0;tries<200;tries++){const faces=BX.shuffle(live.map(t=>t.f));const rem=live.map(t=>({...t,gone:false}));const assign={};let ok=true;const pool={};faces.forEach(f=>pool[f]=(pool[f]||0)+1);const fl=Object.keys(pool);let fi=0;const fs=BX.shuffle(fl.flatMap(f=>Array(pool[f]/2).fill(f)));
   while(rem.some(t=>!t.gone)){const free=rem.filter(t=>isFree(rem,t));if(free.length<2){ok=false;break}const [a,b]=BX.shuffle(free);const f=fs[fi++];assign[a.i]=f;assign[b.i]=f;a.gone=b.gone=true}
   if(ok){live.forEach(t=>t.f=assign[t.i]);break}}
  G.shuffles++;G.sel=null;BX.snd('shuffle');BX.pop('🔀');render();autoHint()},
 best(){const p=pairs(G.tiles);if(!p.length){G.hintMove='sh';render();return {id:'sh'}}G.hintMove=[p[0][0].i,p[0][1].i];render();return {id:'p'}},
 master(){const p=pairs(G.tiles);if(p.length){BX.snap();MJ.match(p[0][0],p[0][1])}else MJ.shuffle()},
 bot(){const p=pairs(G.tiles);if(p.length)MJ.match(p[0][0],p[0][1]);else MJ.shuffle()},
 render(){const b=$('board');const T=G.tiles;const maxX=Math.max(...T.map(t=>t.x))+2,maxY=Math.max(...T.map(t=>t.y))+2;const hp=Array.isArray(G.hintMove)?G.hintMove:[];
  const sorted=T.filter(t=>!t.gone||(G.pop&&G.pop.includes(t.i))).slice().sort((a,b2)=>a.l-b2.l||a.y-b2.y||b2.x-a.x);
  let h=`<div class="mjb" style="--mx:${maxX};--my:${maxY}">`;
  sorted.forEach(t2=>{const fr=!t2.gone&&isFree(T,t2);h+=`<button class="mjt${fr?' free':''}${G.sel===t2.i?' sel':''}${hp.includes(t2.i)?' hinted':''}${G.flash===t2.i?' no':''}${t2.gone?' gone':''}" data-i="${t2.i}" style="left:calc(${t2.x}/var(--mx)*100% - ${t2.l*4}px);top:calc(${t2.y}/var(--my)*100% - ${t2.l*5}px);z-index:${t2.l*100+t2.y*2+(20-t2.x)};--l:${t2.l}"><span>${t2.f}</span></button>`});
  b.innerHTML=h+'</div>';b.querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>MJ.tap(+e.dataset.i));
  const left=T.filter(t=>!t.gone).length;BX.acts(`<button class="mact${G.hintMove==='sh'?' gold':''}" id="mjSh">${x('shuffle')}</button>`);$('mjSh').onclick=()=>MJ.shuffle();
  if(G.pvp)BX.score(G.sc[1],G.sc[2],`${x('left',{n:left})}`);else BX.score(`🀄 ${G.myPts}`,`${x('left',{n:left})}`);BX.turn(G.over?'':pairs(T).length?t('q_turn'):x('stuck'))}
};
MODES.mahjong=MJ;
const s=document.createElement('style');s.textContent=`
.mjb{position:relative;width:min(96%,calc((max(250px,var(--room)) - 72px) * var(--mx) / var(--my) * .75),640px);aspect-ratio:calc(var(--mx) * .75)/var(--my);margin:12px 0 0 12px}
.mjt{position:absolute;width:calc(2/var(--mx)*100%);height:calc(2/var(--my)*100%);border:0;padding:0;border-radius:7px;background:linear-gradient(160deg,#FFFDF4,#F1E8D2);box-shadow:inset 0 0 0 1px #D8CBA8,3px 4px 0 #CDBE98,4px 6px 0 #9E8E68,5px 8px 8px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;transition:transform .15s,opacity .3s}
.mjt span{font-size:min(6vw,4vh,30px);filter:saturate(1.1)}
.mjt:not(.free){filter:brightness(.82)}.mjt.free{cursor:pointer}
.mjt.sel{transform:translateY(-4px);box-shadow:inset 0 0 0 3px #3DBE8B,3px 4px 0 #CDBE98,4px 6px 0 #9E8E68,5px 10px 10px rgba(0,0,0,.4)}
.mjt.hinted{box-shadow:inset 0 0 0 3px #FFC83D,3px 4px 0 #CDBE98,4px 6px 0 #9E8E68;animation:ready 1s infinite}
.mjt.no{animation:shake .35s}.mjt.gone{animation:mjGone .4s ease forwards;pointer-events:none}@keyframes mjGone{to{transform:scale(1.3) rotate(8deg);opacity:0}}
@keyframes shake{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}`;document.head.appendChild(s);
})();
