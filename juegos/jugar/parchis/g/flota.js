/* Hundir la flota contra el búho */
'use strict';
(function(){
const D={
es:{h:["Tus barcos están en el tablero pequeño; el grande es el mar del búho. Antes de disparar puedes recolocar tus barcos.","Toca una casilla del mar del búho para disparar: 💥 tocado, 💧 agua. Cuando aciertas todas las casillas de un barco, ¡hundido!","Gana quien hunda antes toda la flota del rival."],s:"Agua, tocado y hundido",shuffle:"🎲 Al azar",man:"✋ Colocar a mano",rot:"↻ Girar",ready:"✔ ¡Listo!",put:"Toca tu mar para poner el barco de {n}",cant:"Ahí no cabe: los barcos no pueden tocarse",done:"¡Flota lista! Ahora dispara al mar del búho",pick:"Toca un barco para moverlo",hit:"💥 ¡Tocado!",miss:"💧 Agua",sunk:"🚢 ¡Hundido!",ohit:"¡Te he dado! 🦉",osunk:"¡Hundido! 🦉",yours:"Tu flota",theirs:"Mar del búho"},
en:{h:["Your ships are on the small board; the big one is the owl's sea. You can reshuffle your ships before the first shot.","Tap a square in the owl's sea to fire: 💥 hit, 💧 miss. Hit every square of a ship to sink it!","First to sink the whole enemy fleet wins."],s:"Hit, miss and sink",shuffle:"🎲 Random",man:"✋ Place by hand",rot:"↻ Rotate",ready:"✔ Ready!",put:"Tap your sea to place the {n}-square ship",cant:"It doesn't fit: ships can't touch",done:"Fleet ready! Now fire at the owl's sea",pick:"Tap a ship to move it",hit:"💥 Hit!",miss:"💧 Miss",sunk:"🚢 Sunk!",ohit:"Got you! 🦉",osunk:"Sunk! 🦉",yours:"Your fleet",theirs:"Owl's sea"},
pt:{h:["Seus navios estão no tabuleiro pequeno; o grande é o mar da coruja. Antes de atirar você pode reposicionar os navios.","Toque numa casa do mar da coruja para atirar: 💥 acertou, 💧 água. Acerte todas as casas de um navio para afundá-lo!","Ganha quem afundar primeiro toda a frota rival."],s:"Água, acertou e afundou",shuffle:"🎲 Aleatório",man:"✋ Colocar à mão",rot:"↻ Girar",ready:"✔ Pronto!",put:"Toque no seu mar para pôr o navio de {n}",cant:"Não cabe: os navios não podem se tocar",done:"Frota pronta! Agora atire no mar da coruja",pick:"Toque num navio para movê-lo",hit:"💥 Acertou!",miss:"💧 Água",sunk:"🚢 Afundou!",ohit:"Acertei! 🦉",osunk:"Afundei! 🦉",yours:"Sua frota",theirs:"Mar da coruja"},
it:{h:["Le tue navi sono nella griglia piccola; quella grande è il mare del gufo. Prima di sparare puoi riposizionarle.","Tocca una casella del mare del gufo per sparare: 💥 colpito, 💧 acqua. Colpisci tutte le caselle di una nave per affondarla!","Vince chi affonda per primo tutta la flotta nemica."],s:"Acqua, colpito e affondato",shuffle:"🎲 A caso",man:"✋ Posiziona a mano",rot:"↻ Ruota",ready:"✔ Pronto!",put:"Tocca il tuo mare per mettere la nave da {n}",cant:"Non ci sta: le navi non possono toccarsi",done:"Flotta pronta! Ora spara nel mare del gufo",pick:"Tocca una nave per spostarla",hit:"💥 Colpito!",miss:"💧 Acqua",sunk:"🚢 Affondata!",ohit:"Colpito! 🦉",osunk:"Affondata! 🦉",yours:"La tua flotta",theirs:"Mare del gufo"},
fr:{h:["Vos navires sont sur la petite grille ; la grande est la mer du hibou. Avant de tirer, vous pouvez replacer vos navires.","Touchez une case de la mer du hibou pour tirer : 💥 touché, 💧 à l'eau. Touchez toutes les cases d'un navire pour le couler !","Le premier qui coule toute la flotte adverse gagne."],s:"Touché, coulé !",shuffle:"🎲 Au hasard",man:"✋ Placer à la main",rot:"↻ Tourner",ready:"✔ Prêt !",put:"Touchez votre mer pour placer le navire de {n}",cant:"Impossible : les navires ne peuvent pas se toucher",done:"Flotte prête ! Tirez sur la mer du hibou",pick:"Touchez un navire pour le déplacer",hit:"💥 Touché !",miss:"💧 À l'eau",sunk:"🚢 Coulé !",ohit:"Touché ! 🦉",osunk:"Coulé ! 🦉",yours:"Votre flotte",theirs:"Mer du hibou"},
de:{h:["Deine Schiffe sind auf dem kleinen Feld; das große ist das Meer der Eule. Vor dem ersten Schuss kannst du sie neu verteilen.","Tippe auf ein Feld im Meer der Eule: 💥 Treffer, 💧 Wasser. Triff alle Felder eines Schiffes, um es zu versenken!","Wer zuerst die ganze Flotte versenkt, gewinnt."],s:"Treffer, versenkt!",shuffle:"🎲 Zufällig",man:"✋ Selbst setzen",rot:"↻ Drehen",ready:"✔ Fertig!",put:"Tippe auf dein Meer, um das {n}er-Schiff zu setzen",cant:"Passt nicht: Schiffe dürfen sich nicht berühren",done:"Flotte bereit! Jetzt aufs Meer der Eule schießen",pick:"Tippe ein Schiff an, um es zu verschieben",hit:"💥 Treffer!",miss:"💧 Wasser",sunk:"🚢 Versenkt!",ohit:"Treffer! 🦉",osunk:"Versenkt! 🦉",yours:"Deine Flotte",theirs:"Meer der Eule"},
nl:{h:["Jouw schepen staan op het kleine bord; het grote is de zee van de uil. Voor het eerste schot kun je ze opnieuw plaatsen.","Tik op een vak in de zee van de uil: 💥 raak, 💧 mis. Raak alle vakken van een schip om het te laten zinken!","Wie als eerste de hele vloot laat zinken, wint."],s:"Raak, mis en gezonken",shuffle:"🎲 Willekeurig",man:"✋ Zelf plaatsen",rot:"↻ Draaien",ready:"✔ Klaar!",put:"Tik op je zee om het schip van {n} te plaatsen",cant:"Past niet: schepen mogen elkaar niet raken",done:"Vloot klaar! Schiet nu op de zee van de uil",pick:"Tik op een schip om het te verplaatsen",hit:"💥 Raak!",miss:"💧 Mis",sunk:"🚢 Gezonken!",ohit:"Raak! 🦉",osunk:"Gezonken! 🦉",yours:"Jouw vloot",theirs:"Zee van de uil"},
pl:{h:["Twoje statki są na małej planszy; duża to morze sowy. Przed pierwszym strzałem możesz je przestawić.","Dotknij pola na morzu sowy, by strzelić: 💥 trafiony, 💧 pudło. Traf wszystkie pola statku, by go zatopić!","Wygrywa ten, kto pierwszy zatopi całą flotę."],s:"Trafiony, zatopiony!",shuffle:"🎲 Losowo",man:"✋ Ustaw sam",rot:"↻ Obróć",ready:"✔ Gotowe!",put:"Dotknij swojego morza, by ustawić statek {n}-masztowy",cant:"Nie pasuje: statki nie mogą się stykać",done:"Flota gotowa! Strzelaj w morze sowy",pick:"Dotknij statku, by go przesunąć",hit:"💥 Trafiony!",miss:"💧 Pudło",sunk:"🚢 Zatopiony!",ohit:"Trafiony! 🦉",osunk:"Zatopiony! 🦉",yours:"Twoja flota",theirs:"Morze sowy"},
ru:{h:["Ваши корабли на маленьком поле; большое — море совы. До первого выстрела корабли можно переставить.","Нажмите на клетку моря совы, чтобы выстрелить: 💥 ранил, 💧 мимо. Попадите во все клетки корабля — он потоплен!","Побеждает тот, кто первым потопит весь флот."],s:"Ранил, убил!",shuffle:"🎲 Случайно",man:"✋ Расставить самому",rot:"↻ Повернуть",ready:"✔ Готово!",put:"Коснитесь своего моря, чтобы поставить {n}-палубный корабль",cant:"Не помещается: корабли не могут касаться",done:"Флот готов! Стреляйте по морю совы",pick:"Коснитесь корабля, чтобы переставить",hit:"💥 Ранил!",miss:"💧 Мимо",sunk:"🚢 Потоплен!",ohit:"Попала! 🦉",osunk:"Потопила! 🦉",yours:"Ваш флот",theirs:"Море совы"},
ja:{h:["小さい盤があなたの船、大きい盤はフクロウの海。最初の一発までは船を並べ直せます。","フクロウの海のマスをタップして発射：💥 命中、💧 はずれ。船のマスを全部当てると撃沈！","先に相手の艦隊を全部しずめたら勝ち。"],s:"命中！撃沈！",shuffle:"🎲 おまかせ",man:"✋ 自分で置く",rot:"↻ 回転",ready:"✔ 準備OK！",put:"自分の海をタップして{n}マスの船を置こう",cant:"置けません：船どうしは触れられません",done:"艦隊準備完了！フクロウの海を撃とう",pick:"船をタップすると動かせます",hit:"💥 命中！",miss:"💧 はずれ",sunk:"🚢 撃沈！",ohit:"当たった！🦉",osunk:"撃沈！🦉",yours:"あなたの艦隊",theirs:"フクロウの海"},
ko:{h:["작은 판이 내 배, 큰 판은 부엉이의 바다예요. 첫 발 전에는 배를 다시 배치할 수 있어요.","부엉이 바다의 칸을 눌러 쏘세요: 💥 명중, 💧 빗나감. 배의 모든 칸을 맞히면 격침!","상대 함대를 먼저 모두 침몰시키면 이겨요."],s:"명중! 격침!",shuffle:"🎲 무작위",man:"✋ 직접 놓기",rot:"↻ 회전",ready:"✔ 준비 완료!",put:"내 바다를 눌러 {n}칸 배를 놓으세요",cant:"놓을 수 없어요: 배끼리 닿으면 안 돼요",done:"함대 준비 완료! 부엉이 바다를 쏘세요",pick:"배를 눌러 옮길 수 있어요",hit:"💥 명중!",miss:"💧 빗나감",sunk:"🚢 격침!",ohit:"맞혔다! 🦉",osunk:"격침! 🦉",yours:"내 함대",theirs:"부엉이의 바다"},
zh:{h:["小棋盘是你的舰队，大棋盘是猫头鹰的海域。开第一炮前可以重新摆放战舰。","点猫头鹰海域的格子开炮：💥 命中，💧 落空。打中一艘船的所有格子就击沉它！","先击沉对方整支舰队的人获胜。"],s:"命中！击沉！",shuffle:"🎲 随机",man:"✋ 手动摆放",rot:"↻ 旋转",ready:"✔ 好了！",put:"点你的海域放下{n}格战舰",cant:"放不下：战舰不能相邻",done:"舰队就绪！向猫头鹰海域开炮",pick:"点战舰可以移动它",hit:"💥 命中！",miss:"💧 落空",sunk:"🚢 击沉！",ohit:"打中了！🦉",osunk:"击沉！🦉",yours:"你的舰队",theirs:"猫头鹰的海域"}};
const x=k=>BX.tx(D,k);const N=10,SHIPS=[5,4,3,3,2];
function place(){const g=Array(100).fill(-1);const ships=[];SHIPS.forEach((L,si)=>{for(let t=0;t<500;t++){const h=Math.random()<.5,r=Math.floor(Math.random()*(h?N:N-L+1)),c=Math.floor(Math.random()*(h?N-L+1:N));const cells=[];let ok=true;
   for(let k=0;k<L;k++){const rr=r+(h?0:k),cc=c+(h?k:0);
    for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const r2=rr+dr,c2=cc+dc;if(r2>=0&&r2<N&&c2>=0&&c2<N&&g[r2*N+c2]>=0)ok=false}cells.push(rr*N+cc)}
   if(ok){cells.forEach(i=>g[i]=si);ships.push({cells,h,len:L});break}}});return {g,ships}}
const sunkShip=(F,shots,si)=>F.ships[si].cells.every(i=>shots[i]);
function aiShot(sk){const S=G.mine;const sh=G.oShots;const free=[];for(let i=0;i<100;i++)if(!sh[i])free.push(i);
  if(sk===0&&Math.random()<.6)return BX.rnd(free);
  // objetivo: tocados sin hundir
  const hits=[];for(let i=0;i<100;i++)if(sh[i]===2)hits.push(i);
  if(hits.length){const cand=[];const nb=i=>[[i-N,i>=N],[i+N,i<90],[i-1,i%N>0],[i+1,i%N<9]].filter(([j,ok])=>ok&&!sh[j]).map(([j])=>j);
   if(hits.length>=2){const sameRow=hits.every(i=>Math.floor(i/N)===Math.floor(hits[0]/N));const sameCol=hits.every(i=>i%N===hits[0]%N);
     if(sameRow){const mn=Math.min(...hits),mx=Math.max(...hits);[mn-1,mx+1].forEach(j=>{if(j>=0&&j<100&&Math.floor(j/N)===Math.floor(hits[0]/N)&&!sh[j])cand.push(j)})}
     if(sameCol){const mn=Math.min(...hits),mx=Math.max(...hits);[mn-N,mx+N].forEach(j=>{if(j>=0&&j<100&&!sh[j])cand.push(j)})}}
   if(!cand.length)hits.forEach(i=>cand.push(...nb(i)));if(cand.length)return BX.rnd(cand)}
  const par=free.filter(i=>(Math.floor(i/N)+i%N)%2===0&&!G.oBlock[i]);return BX.rnd(par.length&&sk>=1?par:free)}
const FL={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){G={mode:'flota',mine:place(),theirs:place(),shots:Array(100).fill(0),oShots:Array(100).fill(0),oBlock:Array(100).fill(0),turn:'me',side:1,started:false,daily:!!daily,over:false,busy:false,hintsUsed:0,myPts:0,aiPts:0,last:-1,oLast:-1};
  renderPlay();say(t('o_start_you'));autoHint()},
 myTurn:()=>!G.over&&!G.busy&&G.turn==='me'&&!G.pl,
 reshuffle(){if(G.started)return;G.mine=place();G.pl=null;BX.snd('slide');render()},
 manual(){if(G.started)return;G.plH={};G.pl={h:true,cur:0,ships:SHIPS.map(()=>null),g:Array(100).fill(-1),hov:-1};BX.snd('tick');say(x('put').replace('{n}',SHIPS[0]));render()},
 cellsAt(o,L,h){const r=Math.floor(o/N),c=o%N;if(h?c+L>N:r+L>N)return null;const a=[];for(let k=0;k<L;k++)a.push((r+(h?0:k))*N+c+(h?k:0));return a},
 fitsAt(cells,si){const g=G.pl.g;for(const i of cells){const r=Math.floor(i/N),c=i%N;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const r2=r+dr,c2=c+dc;if(r2>=0&&r2<N&&c2>=0&&c2<N){const v=g[r2*N+c2];if(v>=0&&v!==si)return false}}}return true},
 /* origen ajustado: el barco se centra en el dedo y se mete dentro del mar */
 originFor(i,L,h){let r=Math.floor(i/N),c=i%N;const half=Math.floor((L-1)/2);if(h)c=Math.max(0,Math.min(N-L,c-half));else r=Math.max(0,Math.min(N-L,r-half));return r*N+c},
 ptap(i){const P=G.pl;if(!P)return;const own=P.g[i];
  if(own>=0){/* recoger un barco ya puesto */P.ships[own].forEach(j=>P.g[j]=-1);P.ships[own]=null;P.h=G.plH[own]!==undefined?G.plH[own]:P.h;P.hov=i;P.cur=own;BX.snd('slide');say(x('put').replace('{n}',SHIPS[own]));render();return}
  if(P.cur<0)return;const L=SHIPS[P.cur],cells=FL.cellsAt(FL.originFor(i,L,P.h),L,P.h);
  if(!cells||!FL.fitsAt(cells,P.cur)){BX.snd('nope');vib([1]);const b=document.querySelector('.fbig');if(b){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}say(x('cant'));return}
  cells.forEach(j=>P.g[j]=P.cur);P.ships[P.cur]=cells;G.plH=G.plH||{};G.plH[P.cur]=P.h;G.plNew=cells;BX.snd('place');BX.snd('slide',null,.08);
  const nx=P.ships.findIndex(c=>!c);P.cur=nx;P.hov=-1;say(nx>=0?x('put').replace('{n}',SHIPS[nx]):x('pick'));render()},
 prot(){const P=G.pl;if(!P)return;P.h=!P.h;BX.snd('tick');render()},
 pready(){const P=G.pl;if(!P||P.ships.some(c=>!c))return;G.mine={g:P.g.slice(),ships:P.ships.map((cells,si)=>({cells,h:G.plH[si],len:SHIPS[si]}))};G.pl=null;BX.snd('goal');owlReact('wow');say(x('done'));render();autoHint()},
 fire(i){if(G.pl)return FL.ptap(i);if(!FL.myTurn()||G.shots[i])return;G.started=true;BX.snap();FL.shoot(i)},
 shoot(i){const F=G.theirs;const si=F.g[i];G.shots[i]=si>=0?2:1;G.last=i;G.hintMove=null;
  if(si>=0){sfx('win');vib([1,1]);if(sunkShip(F,G.shots,si)){G.myPts++;BX.pop('🚢');toast(x('sunk'));owlReact('oh');F.ships[si].cells.forEach(c=>G.shots[c]=3);
     if(G.myPts===SHIPS.length){render();const lost=G.aiPts;if(G.pvp){BX.finish(G.side===2?'lose':'win',`🚢 ${SHIPS.length} – ${lost}`);return}BX.finish('win',`${t('you')} 🚢 ${SHIPS.length} – ${lost} 🦉`,lost<=1?3:lost<=3?2:1);return}}else{BX.pop('💥');toast(x('hit'))}}
  else{sfx('bad');BX.pop('💧')}
  if(G.pvp){G.busy=true;render();BX.later(()=>{FL.swap();G.side=3-G.side;G.busy=false;G.cover=true;render()},1200);return}
  G.turn='ai';G.busy=true;render();BX.later(()=>FL.ai(),800)},
 ai(){let sk=BX.skill();if(G.dumb){sk=0;G.dumb=0}const i=aiShot(sk);const F=G.mine;const si=F.g[i];G.oShots[i]=si>=0?2:1;G.oLast=i;
  if(si>=0){sfx('bad');if(sunkShip(F,G.oShots,si)){G.aiPts++;owlReact('yay');say(x('osunk'));F.ships[si].cells.forEach(c=>{G.oShots[c]=3;for(const d of [-N-1,-N,-N+1,-1,1,N-1,N,N+1]){const j=c+d;if(j>=0&&j<100&&Math.abs((j%N)-(c%N))<=1)G.oBlock[j]=1}});
     if(G.aiPts===SHIPS.length){render();BX.finish('lose',`🦉 🚢 ${SHIPS.length} – ${G.myPts}`);return}}else{owlReact('yay');say(x('ohit'))}}
  else say('💧');
  G.turn='me';G.busy=false;render();autoHint()},
 best(){const F=G.theirs;let bestI=-1;const saved=[G.mine,G.oShots,G.oBlock];G.mine=F;G.oShots=G.shots;G.oBlock=Array(100).fill(0);bestI=aiShot(2);[G.mine,G.oShots,G.oBlock]=saved;G.hintMove=bestI;render();return {id:'f'+bestI}},
 master(){const F=G.theirs;const t2=F.g.map((v,i)=>v>=0&&!G.shots[i]?i:-1).filter(i=>i>=0);if(t2.length){BX.snap();G.started=true;FL.shoot(BX.rnd(t2))}},
 bot(){const saved=[G.mine,G.oShots,G.oBlock];G.mine=G.theirs;G.oShots=G.shots;G.oBlock=Array(100).fill(0);const i=aiShot(1);[G.mine,G.oShots,G.oBlock]=saved;FL.shoot(i)},
 swap(){[G.mine,G.theirs]=[G.theirs,G.mine];[G.shots,G.oShots]=[G.oShots,G.shots];[G.myPts,G.aiPts]=[G.aiPts,G.myPts];[G.last,G.oLast]=[G.oLast,G.last]},
 render(){const b=$('board'),mt=FL.myTurn();
  if(G.pvp&&G.cover&&!G.over){BX.cover(G.side,()=>{G.cover=false;render();BX.banner(BX.pv(2,G.side),G.side===1?'#9ED3FF':'#FF8A5B')});(G.pvp&&G.side===2?BX.score(`🚢 ${G.aiPts}/5`,`🚢 ${G.myPts}/5`):BX.score(`🚢 ${G.myPts}/5`,`🚢 ${G.aiPts}/5`));BX.turn('');return}
  if(G.pl){const P=G.pl,L=P.cur>=0?SHIPS[P.cur]:0,prev=P.cur>=0&&P.hov>=0?FL.cellsAt(FL.originFor(P.hov,L,P.h),L,P.h):null,ok=prev&&FL.fitsAt(prev,P.cur),pv=new Set(prev||[]);
   const cell=i=>{const v=P.g[i];let cls='fc pl';if(v>=0){cls+=' ship';const sc=P.ships[v],k=sc.indexOf(i),h=G.plH[v];cls+=(k===0?(h?' sL':' sT'):k===sc.length-1?(h?' sR':' sB'):(h?' sH':' sV'));if(G.plNew&&G.plNew.includes(i))cls+=' drop'}
     if(pv.has(i))cls+=ok?' pv':' pvx';return `<button class="${cls}" data-i="${i}"></button>`};
   const dock=SHIPS.map((n,si)=>`<span class="dock${P.ships[si]?' in':''}${si===P.cur?' cur':''}" data-s="${si}">${'<i></i>'.repeat(n)}</span>`).join('');
   b.innerHTML=`<div class="fwrap plw"><div class="flab">${x('yours')}</div><div class="dockrow">${dock}</div><div class="fbig mine">${Array.from({length:100},(_,i)=>cell(i)).join('')}</div></div>`;
   G.plNew=null;
   b.querySelectorAll('[data-i]').forEach(e=>{e.onclick=()=>FL.ptap(+e.dataset.i);e.onpointerenter=()=>{if(P.hov!==+e.dataset.i&&P.cur>=0){P.hov=+e.dataset.i;FL.render()}}});
   b.querySelectorAll('.dock').forEach(e=>e.onclick=()=>{const si=+e.dataset.s;if(P.ships[si]){P.ships[si].forEach(j=>P.g[j]=-1);P.ships[si]=null}P.cur=si;BX.snd('tick');say(x('put').replace('{n}',SHIPS[si]));FL.render()});
   const all=P.ships.every(c=>c);
   BX.acts(`<button class="mact" id="fRot">${x('rot')}</button><button class="mact" id="fRnd">${x('shuffle')}</button><button class="mact ${all?'go':''}" id="fOk" ${all?'':'disabled'}>${x('ready')}</button>`);
   $('fRot').onclick=()=>FL.prot();$('fRnd').onclick=()=>FL.reshuffle();$('fOk').onclick=()=>FL.pready();
   BX.score(`🚢 0/5`,`🚢 0/5`);BX.turn(P.cur>=0?x('put').replace('{n}',L):x('pick'));return}
  const big=G.shots.map((v,i)=>{const sunk=v===3;return `<button class="fc${v===1?' miss':v===2?' hit':sunk?' sunk':''}${G.last===i?' last':''}${G.hintMove===i?' hinted':''}${!v&&mt?' can':''}" data-i="${i}" ${v||!mt?'disabled':''}>${v===1?'<i class="w">💧</i>':v===2?'<i class="h">💥</i>':sunk?'<i class="s">🔥</i>':''}</button>`}).join('');
  const sm=G.mine.g.map((si,i)=>{const v=G.oShots[i];return `<span class="fm${si>=0?' ship':''}${v===1?' miss':v>=2?' hit':''}${G.oLast===i?' last':''}"></span>`}).join('');
  const fleet=(F,shots)=>F.ships.map(s2=>`<span class="fs${s2.cells.every(i=>shots[i])?' dead':''}">${'▮'.repeat(s2.len)}</span>`).join('');
  b.innerHTML=`<div class="fwrap"><div class="flab">${G.pvp?'🎯 '+BX.pv(6)+' '+(3-G.side):x('theirs')} · ${fleet(G.theirs,G.shots)}</div><div class="fbig">${big}</div>
   <div class="fbot"><div><div class="flab">${x('yours')}</div><div class="fsm">${sm}</div></div><div class="flab f2">${fleet(G.mine,G.oShots)}</div></div></div>`;
  b.querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>FL.fire(+e.dataset.i));
  BX.acts(!G.started?`<button class="mact" id="fSh">${x('shuffle')}</button><button class="mact" id="fMan">${x('man')}</button>`:'');if($('fSh'))$('fSh').onclick=()=>FL.reshuffle();if($('fMan'))$('fMan').onclick=()=>FL.manual();
  (G.pvp&&G.side===2?BX.score(`🚢 ${G.aiPts}/5`,`🚢 ${G.myPts}/5`):BX.score(`🚢 ${G.myPts}/5`,`🚢 ${G.aiPts}/5`));BX.turn(G.over?'':mt?t('q_turn'):t('q_wait'))}
};
MODES.flota=FL;
const s=document.createElement('style');s.textContent=`
@media (min-aspect-ratio:1/1),(min-width:700px){.fwrap{display:grid!important;grid-template-columns:auto auto;column-gap:16px;row-gap:6px;align-items:end;width:auto!important;--sm:clamp(90px,calc(var(--room) * .38),170px)!important}.fwrap>.flab:first-child{grid-column:1/3}.fbig{grid-column:1;grid-row:2;width:min(calc(max(250px,var(--room)) - 80px),560px,calc(100vw - var(--sm) - 110px),calc(100cqw - var(--sm) - 40px))}.fbot{grid-column:2;grid-row:2;flex-direction:column;align-items:flex-start!important}}
.fwrap{--sm:clamp(84px,calc(var(--room) * .22),150px);width:min(100%,calc(max(250px,var(--room)) - var(--sm) - 72px),560px);display:flex;flex-direction:column;gap:6px}
.flab{color:#fff;font-weight:800;font-size:.85em;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.fs{color:#9ED3FF;letter-spacing:-2px;font-size:.9em}.fs.dead{color:#FF6B6B;text-decoration:line-through}
.fbig{min-height:0;min-width:0;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));grid-template-rows:repeat(10,minmax(0,1fr));gap:2px;aspect-ratio:1;padding:5px;border-radius:12px;background:linear-gradient(160deg,#1E6FB8,#0F4C8A);box-shadow:inset 0 0 0 3px #0A3766,0 6px 0 #0A3766,0 12px 20px rgba(0,0,0,.35)}
.fc{border:0;padding:0;border-radius:4px;background:radial-gradient(circle at 50% 30%,#3D8ED6,#2470B6);display:flex;align-items:center;justify-content:center;min-width:0;position:relative;box-shadow:inset 0 -2px 0 rgba(0,0,0,.18)}
.fc.can:active{filter:brightness(1.2)}.fc i{font-style:normal;font-size:min(4.2vw,2.6vh,20px);animation:pcIn .3s}
.fc.miss{background:#5C9BD6}.fc.hit{background:#F39C3C}.fc.sunk{background:#8A2F2F}.fc.last{box-shadow:inset 0 0 0 2px #FFE58A}
.fc.hinted::after{content:"👆";position:absolute;font-size:20px;bottom:-12px;z-index:3}
#vPlay[data-mode="flota"] .board{container-type:inline-size}
.fbot{display:flex;gap:10px;align-items:flex-end;justify-content:space-between}
.fsm{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));grid-template-rows:repeat(10,minmax(0,1fr));gap:1px;width:var(--sm);aspect-ratio:1;padding:3px;border-radius:8px;background:#0F4C8A}
.fm{background:#2D7BC0;border-radius:2px}.fm.ship{background:linear-gradient(160deg,#C9CFD6,#8C96A1)}.fm.miss{background:#7FB3E3}.fm.hit{background:#E5383D}.fm.last{outline:2px solid #FFE58A}
.f2{justify-content:flex-end}
.fbig.mine{background:linear-gradient(160deg,#1C5E9E,#0D3F73)}
.fc.pl{background:radial-gradient(circle at 50% 30%,#3D8ED6,#2470B6)}
.fc.pl.ship{background:linear-gradient(180deg,#E9EEF3,#9FB0C0 55%,#7F92A6);box-shadow:inset 0 -2px 0 rgba(0,0,0,.25),inset 0 1px 0 #fff;border-radius:2px}
.fc.pl.sL{border-radius:50% 3px 3px 50%/50% 3px 3px 50%}.fc.pl.sR{border-radius:3px 40% 40% 3px/3px 50% 50% 3px}
.fc.pl.sT{border-radius:50% 50% 3px 3px/50% 50% 3px 3px}.fc.pl.sB{border-radius:3px 3px 40% 40%/3px 3px 50% 50%}
.fc.pl.ship.drop{animation:shipDrop .42s cubic-bezier(.3,1.5,.5,1)}@keyframes shipDrop{0%{transform:translateY(-40%) scale(1.25);opacity:.4}100%{transform:none;opacity:1}}
.fc.pl.pv{background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(190,215,235,.75));box-shadow:0 0 0 2px #7CE0A0 inset}
.fc.pl.pvx{background:rgba(229,72,77,.55);box-shadow:0 0 0 2px #E5484D inset}
.fbig.shake{animation:fShake .35s}@keyframes fShake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
.dockrow{display:inline-flex;gap:8px;flex-wrap:wrap;vertical-align:middle}
.dock{display:inline-flex;gap:2px;padding:4px 5px;border-radius:8px;background:rgba(0,0,0,.22);cursor:pointer;transition:transform .2s}
.dock i{width:10px;height:10px;border-radius:2px;background:linear-gradient(180deg,#E9EEF3,#8FA2B5)}
.dock.in{opacity:.35}.dock.cur{background:#FFE58A;transform:translateY(-2px);box-shadow:0 0 0 2px #fff}.dock.cur i{background:linear-gradient(180deg,#5A6B7C,#34414F)}
.mact.go{background:linear-gradient(180deg,#3FBF74,#25995A);color:#fff;animation:ready 1.4s ease-in-out infinite}.mact:disabled{opacity:.45}
`;document.head.appendChild(s);
})();
