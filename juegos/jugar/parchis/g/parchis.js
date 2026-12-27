/* Parchís contra el búho (2 o 4 jugadores) */
'use strict';
(function(){
const D={
es:{h:["Tú juegas con las amarillas. Toca el dado para tirar.","Con un 5 sacas ficha de casa. Con un 6 vuelves a tirar; si sacas tres seises seguidos, la última ficha que moviste vuelve a casa.","Si caes donde hay una ficha rival (fuera de un seguro ⭐) te la comes y cuentas 20. Llegar a la meta cuenta 10.","Dos fichas del mismo color en una casilla forman una barrera: nadie puede pasar.","Gana quien meta antes sus cuatro fichas en la meta."],s:"El clásico de toda la vida",roll:"🎲 Tirar",pick:"Toca la ficha que quieres mover",none:"No puedes mover: pasas",again:"¡Seis! Vuelves a tirar",three:"¡Tres seises! La ficha vuelve a casa",eat:"¡Te comes una! Cuentas 20",home:"¡A la meta! Cuentas 10",bonus:"Cuenta {n}: elige ficha",players:"Jugadores",turnOf:"Turno del búho {c}",owlEat:"¡Te como! 🦉"},
en:{h:["You play yellow. Tap the die to roll.","Roll a 5 to bring a piece out. Roll a 6 to roll again; three sixes in a row send your last moved piece home.","Land on a rival piece (outside a safe square ⭐) to capture it and move 20. Reaching home counts 10.","Two pieces of one colour on a square make a barrier: nobody can pass.","First to get all four pieces home wins."],s:"The all-time classic",roll:"🎲 Roll",pick:"Tap the piece you want to move",none:"No moves: you pass",again:"Six! Roll again",three:"Three sixes! The piece goes back home",eat:"Captured! Move 20",home:"Home! Move 10",bonus:"Move {n}: choose a piece",players:"Players",turnOf:"Owl {c}'s turn",owlEat:"Gotcha! 🦉"},
pt:{h:["Você joga com as amarelas. Toque no dado para jogar.","Com um 5 você tira uma peça de casa. Com um 6 joga de novo; três seis seguidos mandam a última peça movida de volta para casa.","Caia numa peça rival (fora de uma casa segura ⭐) para capturá-la e andar 20. Chegar à meta vale 10.","Duas peças da mesma cor numa casa formam uma barreira: ninguém passa.","Ganha quem levar as quatro peças à meta primeiro."],s:"O clássico de sempre",roll:"🎲 Jogar",pick:"Toque na peça que quer mover",none:"Sem jogadas: você passa",again:"Seis! Jogue de novo",three:"Três seis! A peça volta para casa",eat:"Capturou! Ande 20",home:"Na meta! Ande 10",bonus:"Ande {n}: escolha a peça",players:"Jogadores",turnOf:"Vez da coruja {c}",owlEat:"Peguei! 🦉"},
it:{h:["Tu giochi con il giallo. Tocca il dado per tirare.","Con un 5 esci di casa. Con un 6 ritiri; tre 6 di fila mandano a casa l'ultima pedina mossa.","Se finisci su una pedina avversaria (fuori da una casella sicura ⭐) la mangi e avanzi di 20. Arrivare all'arrivo vale 10.","Due pedine dello stesso colore su una casella fanno barriera: nessuno passa.","Vince chi porta per primo tutte e quattro le pedine all'arrivo."],s:"Il classico di sempre",roll:"🎲 Tira",pick:"Tocca la pedina da muovere",none:"Nessuna mossa: passi",again:"Sei! Ritira",three:"Tre sei! La pedina torna a casa",eat:"Mangiata! Avanza di 20",home:"Arrivata! Avanza di 10",bonus:"Avanza di {n}: scegli la pedina",players:"Giocatori",turnOf:"Tocca al gufo {c}",owlEat:"Presa! 🦉"},
fr:{h:["Vous jouez les jaunes. Touchez le dé pour lancer.","Un 5 fait sortir un pion. Un 6 fait rejouer ; trois 6 d'affilée renvoient le dernier pion joué à la maison.","Tombez sur un pion adverse (hors case sûre ⭐) pour le prendre et avancer de 20. Arriver au centre vaut 10.","Deux pions d'une même couleur sur une case font un barrage : personne ne passe.","Le premier à rentrer ses quatre pions gagne."],s:"Le grand classique",roll:"🎲 Lancer",pick:"Touchez le pion à déplacer",none:"Aucun coup : vous passez",again:"Six ! Relancez",three:"Trois six ! Le pion rentre à la maison",eat:"Pris ! Avancez de 20",home:"Arrivé ! Avancez de 10",bonus:"Avancez de {n} : choisissez un pion",players:"Joueurs",turnOf:"Au tour du hibou {c}",owlEat:"Attrapé ! 🦉"},
de:{h:["Du spielst Gelb. Tippe auf den Würfel.","Mit einer 5 kommt eine Figur raus. Mit einer 6 würfelst du nochmal; drei Sechsen hintereinander schicken die zuletzt gezogene Figur nach Hause.","Landest du auf einer fremden Figur (nicht auf einem sicheren Feld ⭐), schlägst du sie und ziehst 20. Ins Ziel kommen zählt 10.","Zwei Figuren einer Farbe auf einem Feld bilden eine Sperre: niemand kommt vorbei.","Wer zuerst alle vier Figuren im Ziel hat, gewinnt."],s:"Der Klassiker",roll:"🎲 Würfeln",pick:"Tippe auf die Figur, die ziehen soll",none:"Kein Zug: du setzt aus",again:"Sechs! Nochmal würfeln",three:"Drei Sechsen! Die Figur muss nach Hause",eat:"Geschlagen! Zieh 20",home:"Im Ziel! Zieh 10",bonus:"Zieh {n}: wähle eine Figur",players:"Spieler",turnOf:"Eule {c} ist dran",owlEat:"Erwischt! 🦉"},
nl:{h:["Jij speelt geel. Tik op de dobbelsteen.","Met een 5 komt er een pion uit. Met een 6 gooi je opnieuw; drie keer 6 achter elkaar stuurt je laatste pion terug naar huis.","Kom je op een pion van een ander (niet op een veilig vak ⭐), dan sla je hem en loop je 20. In het doel komen telt 10.","Twee pionnen van één kleur op een vak vormen een blokkade: niemand kan erlangs.","Wie als eerste alle vier pionnen in het doel heeft, wint."],s:"De echte klassieker",roll:"🎲 Gooien",pick:"Tik op de pion die je wilt zetten",none:"Geen zet: je past",again:"Zes! Gooi opnieuw",three:"Drie zessen! De pion gaat terug naar huis",eat:"Geslagen! Loop 20",home:"In het doel! Loop 10",bonus:"Loop {n}: kies een pion",players:"Spelers",turnOf:"Uil {c} is aan de beurt",owlEat:"Hebbes! 🦉"},
pl:{h:["Grasz żółtymi. Dotknij kostki, aby rzucić.","Piątka wyprowadza pionek z domu. Szóstka daje kolejny rzut; trzy szóstki z rzędu odsyłają ostatni pionek do domu.","Staniesz na pionku rywala (poza bezpiecznym polem ⭐) – zbijasz go i idziesz 20 pól. Dojście do mety daje 10.","Dwa pionki jednego koloru na polu tworzą zaporę: nikt nie przejdzie.","Wygrywa ten, kto pierwszy wprowadzi cztery pionki do mety."],s:"Klasyka nad klasykami",roll:"🎲 Rzuć",pick:"Dotknij pionka, którym chcesz ruszyć",none:"Brak ruchu: pasujesz",again:"Szóstka! Rzucasz jeszcze raz",three:"Trzy szóstki! Pionek wraca do domu",eat:"Zbity! Idź 20",home:"Meta! Idź 10",bonus:"Idź {n}: wybierz pionek",players:"Gracze",turnOf:"Ruch sowy {c}",owlEat:"Mam cię! 🦉"},
ru:{h:["Вы играете жёлтыми. Нажмите на кубик.","Пятёрка выводит фишку из дома. Шестёрка даёт ещё бросок; три шестёрки подряд отправляют последнюю фишку домой.","Встаньте на фишку соперника (не на безопасной клетке ⭐), чтобы съесть её и пройти 20. Финиш даёт 10.","Две фишки одного цвета на клетке — барьер: никто не пройдёт.","Побеждает тот, кто первым приведёт все четыре фишки к финишу."],s:"Вечная классика",roll:"🎲 Бросить",pick:"Нажмите на фишку, которой ходите",none:"Ходов нет: пропуск",again:"Шестёрка! Бросайте ещё",three:"Три шестёрки! Фишка идёт домой",eat:"Съели! Пройдите 20",home:"Финиш! Пройдите 10",bonus:"Пройдите {n}: выберите фишку",players:"Игроки",turnOf:"Ходит сова {c}",owlEat:"Попался! 🦉"},
ja:{h:["あなたは黄色。サイコロをタップしてふります。","5が出たらコマを家から出せます。6ならもう一回。6が3回続くと最後に動かしたコマは家にもどります。","相手のコマにとまると（安全マス⭐以外）取って20進めます。ゴールすると10進めます。","同じ色のコマが2つ並ぶと壁になり、だれも通れません。","4つのコマを先にゴールさせたら勝ち。"],s:"スペインの定番すごろく",roll:"🎲 ふる",pick:"動かすコマをタップ",none:"動けない：パス",again:"6！もう一回",three:"6が3回！コマは家にもどる",eat:"取った！20進む",home:"ゴール！10進む",bonus:"{n}進む：コマをえらぶ",players:"人数",turnOf:"フクロウ{c}の番",owlEat:"いただき！🦉"},
ko:{h:["나는 노란색. 주사위를 눌러 굴리세요.","5가 나오면 말을 집에서 꺼내요. 6이면 한 번 더. 6이 세 번 연속이면 마지막에 움직인 말이 집으로 돌아가요.","상대 말에 멈추면(안전칸⭐ 제외) 잡고 20칸 가요. 골인하면 10칸 가요.","같은 색 말 두 개가 한 칸에 있으면 벽이 되어 아무도 못 지나가요.","말 네 개를 먼저 골인시키면 이겨요."],s:"스페인의 국민 보드게임",roll:"🎲 굴리기",pick:"움직일 말을 누르세요",none:"움직일 수 없어요: 패스",again:"6! 한 번 더",three:"6이 세 번! 말이 집으로",eat:"잡았다! 20칸",home:"골인! 10칸",bonus:"{n}칸: 말을 고르세요",players:"인원",turnOf:"부엉이 {c} 차례",owlEat:"잡았다! 🦉"},
zh:{h:["你执黄色。点骰子投掷。","掷出5可以把棋子从家里放出。掷出6再掷一次；连续三个6，最后走的棋子回家。","落到对手棋子上（安全格⭐除外）就吃掉它并前进20格。到达终点前进10格。","同色两枚棋子在一格形成路障，谁也过不去。","最先让四枚棋子到达终点的人获胜。"],s:"西班牙经典飞行棋",roll:"🎲 掷骰",pick:"点要走的棋子",none:"无法走棋：跳过",again:"6！再掷一次",three:"三个6！棋子回家",eat:"吃子！前进20",home:"到达终点！前进10",bonus:"前进{n}：选一枚棋子",players:"人数",turnOf:"猫头鹰{c}的回合",owlEat:"吃掉你！🦉"}};
const x=(k,v)=>BX.tx(D,k,v);
/* ---- tablero en cruz 19×19: 68 casillas comunes ---- */
const RING=[];
(function(){const seg=(a)=>a.forEach(p=>RING.push(p));
 const A=[],B=[],Cc=[],Dd=[];
 for(let r=11;r<=18;r++)A.push([r,8]);A.push([18,9]);for(let r=18;r>=11;r--)A.push([r,10]);
 for(let c=11;c<=18;c++)B.push([10,c]);B.push([9,18]);for(let c=18;c>=11;c--)B.push([8,c]);
 for(let r=7;r>=0;r--)Cc.push([r,10]);Cc.push([0,9]);for(let r=0;r<=7;r++)Cc.push([r,8]);
 for(let c=7;c>=0;c--)Dd.push([8,c]);Dd.push([9,0]);for(let c=0;c<=7;c++)Dd.push([10,c]);
 seg(A);seg(B);seg(Cc);seg(Dd)})();
/* jugadores: 0 tú (abajo), 1 derecha, 2 arriba, 3 izquierda */
const COL=['#F5C518','#2F7DE1','#E5383D','#2BA84A'],CN=['🟡','🔵','🔴','🟢'];
const S=p=>17*p,EXIT=p=>(S(p)+12)%68,ENTRY=p=>(S(p)+8)%68;
const SAFE=new Set([0,1,2,3].flatMap(p=>[S(p)+12,S(p)+5,S(p)+0].map(v=>v%68)));
const LANE=p=>{const L=[];if(p===0)for(let r=17;r>=11;r--)L.push([r,9]);if(p===1)for(let c=17;c>=11;c--)L.push([9,c]);if(p===2)for(let r=1;r<=7;r++)L.push([r,9]);if(p===3)for(let c=1;c<=7;c++)L.push([9,c]);return L};
const HOME=[[11,11],[0,11],[0,0],[11,0]];/* esquina superior izquierda de cada casa 8×8 */
const GOAL=72;
const ringOf=(p,q)=>q>=0&&q<=64?(EXIT(p)+q)%68:-1;
function occ(st,cell){const o=[];st.pcs.forEach((a,p)=>a.forEach((q,k)=>{if(ringOf(p,q)===cell)o.push([p,k])}));return o}
function barrierAt(st,cell){const o=occ(st,cell);return o.length===2&&o[0][0]===o[1][0]}
/* ¿puede la ficha k de p avanzar d? → destino o null */
function dest(st,p,k,d){const q=st.pcs[p][k];if(q<0){if(d!==5)return null;const o=occ(st,EXIT(p));if(o.length>=2&&o.every(([pp])=>pp===p))return null;return 0}
  if(q>=GOAL)return null;const nq=q+d;if(nq>GOAL)return null;
  for(let s=q+1;s<=Math.min(nq,64);s++){const cell=ringOf(p,s);if(barrierAt(st,cell))return null}
  if(nq<=64){const o=occ(st,ringOf(p,nq));if(o.length>=2)return null}
  else if(nq<GOAL){const same=st.pcs[p].filter(v=>v===nq).length;if(same>=2)return null}
  return nq}
function legalMoves(st,p,d){const out=[];const must=d===5&&st.pcs[p].some((q,k)=>q<0&&dest(st,p,k,5)===0);
  st.pcs[p].forEach((q,k)=>{if(must&&q>=0)return;const n=dest(st,p,k,d);if(n!==null)out.push({k,to:n})});
  // fichas iguales en la misma casilla: basta con una
  const seen=new Set();return out.filter(m=>{const key=st.pcs[p][m.k]+'>'+m.to;if(seen.has(key))return false;seen.add(key);return true})}
function scoreMove(st,p,m){const q=st.pcs[p][m.k];let s=(m.to-(q<0?-12:q))*.2;if(q<0)s+=18;if(m.to===GOAL)s+=45;if(m.to>64&&q<=64)s+=22;
  if(m.to<=64){const cell=ringOf(p,m.to);const o=occ(st,cell).filter(([pp])=>pp!==p);if(o.length&&!SAFE.has(cell))s+=55;if(SAFE.has(cell))s+=8;
   const ownThere=occ(st,cell).filter(([pp])=>pp===p).length;if(ownThere===1)s+=5;
   // peligro: rivales 1-6 casillas detrás
   if(!SAFE.has(cell)){let dz=0;st.pcs.forEach((a,pp)=>{if(pp===p||!st.active[pp])return;a.forEach(qq=>{if(qq<0||qq>64)return;const c2=ringOf(pp,qq);const dist=(cell-c2+68)%68;if(dist>=1&&dist<=6)dz++})});s-=dz*9}}
  if(q>=0&&q<=64&&!SAFE.has(ringOf(p,q)))s+=3;return s}
const PAR={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){const seats=BX.seats('parchis');const active=seats.map(v=>v?1:0);
  G={mode:'parchis',pcs:[0,1,2,3].map(()=>[-1,-1,-1,-1]),active,seats,cur:0,die:0,phase:'roll',sixes:0,lastK:null,bonus:0,daily:!!daily,over:false,busy:false,hintsUsed:0,myPts:0,aiPts:0,started:false};
  renderPlay();say(t('o_start_you'));autoHint()},
 isH:p=>G.seats[p]==='h',
 myTurn:()=>!G.over&&!G.busy&&!G.rolling&&G.seats[G.cur]==='h',
 setSeats(){if(G.started)return;PAR.newGame(G.daily)},
 roll(){if(!PAR.myTurn()||G.phase!=='roll')return;G.started=true;BX.snap();PAR.doRoll()},
 async doRoll(){const g0=G,p=G.cur;const d=1+Math.floor(Math.random()*6);G.busy=true;G.rolling=true;G.hintMove=null;if(PAR.isH(p))vib();
  if(!$('pDie'))render();await BX.rollDie($('pDie'),d,{dur:PAR.isH(p)?1500:1150});if(G!==g0)return;G.die=d;G.rolling=false;G.busy=false;
  if(d===6){G.sixes++;if(G.sixes===3){G.sixes=0;const k=G.lastK;if(k!==null&&G.pcs[p][k]>=0&&G.pcs[p][k]<=64){const el=$('board').querySelector(`.ppc[data-p="${p}"][data-k="${k}"]`),slot=$('board').querySelector(`[data-slot="${p}-${k}"]`);toast(x('three'));BX.snd('bad');await BX.flyHome(el,slot);if(G!==g0)return;G.pcs[p][k]=-1}render();return BX.later(()=>PAR.nextTurn(),900)}}else G.sixes=0;
  const ms=legalMoves(G,p,d);G.phase='move';G.moves=ms;render();
  if(!ms.length){if(PAR.isH(p))toast(x('none'));else say('🤔');return BX.later(()=>PAR.afterMove(false),PAR.isH(p)?1100:750)}
  if(PAR.isH(p)){if(ms.length===1)BX.later(()=>{if(G.moves===ms&&G.phase==='move'&&!G.busy)PAR.move(ms[0])},900);else autoHint()}
  else{if(ms.length>1&&window.OwlLive)OwlLive.act('think');BX.later(()=>{if(G.moves===ms&&G.phase==='move')PAR.aiPick()},ms.length>1?1300:800)}},
 tap(p,k){if(!PAR.myTurn()||G.phase!=='move'||p!==G.cur)return;const m=G.moves.find(m=>m.k===k)||G.moves.find(m=>G.pcs[p][m.k]===G.pcs[p][k]);if(!m){BX.snd('nope');return}PAR.move(m)},
 cellEl(p,q){const b=$('board');if(q<0)return null;if(q===GOAL)return b.querySelector('.pgoal');const rc=q<=64?RING[ringOf(p,q)]:LANE(p)[q-65];return b.querySelector(`[data-rc="${rc[0]},${rc[1]}"]`)},
 async move(m){if(!m||G.busy)return;const p=G.cur,g0=G;G.busy=true;G.phase='anim';G.hintMove=null;const from=G.pcs[p][m.k];const b=$('board');
  const el=b.querySelector(`.ppc[data-p="${p}"][data-k="${m.k}"]`);const path=[];if(from<0)path.push(PAR.cellEl(p,0));else for(let q=from+1;q<=m.to;q++)path.push(PAR.cellEl(p,q));
  b.querySelectorAll('.ppc.can').forEach(e=>e.classList.remove('can'));
  await BX.hopPath(el,path.filter(Boolean),{step:from<0?420:250,arc:from<0?34:16,lastSound:'place',bigLast:from<0});
  if(G!==g0)return;G.pcs[p][m.k]=m.to;G.lastK=m.k;let bonus=0;
  if(m.to<=64){const cell=ringOf(p,m.to);if(!SAFE.has(cell)||m.to===0){const vic=occ(G,cell).filter(([pp])=>pp!==p);if(vic.length&&(!SAFE.has(cell)||(m.to===0&&occ(G,cell).length>=2))){const [vp,vk]=vic[vic.length-1];
     BX.pop('💥');const ve=b.querySelector(`.ppc[data-p="${vp}"][data-k="${vk}"]`),vs=b.querySelector(`[data-slot="${vp}-${vk}"]`);
     if(PAR.isH(p)){owlReact('oh');toast(x('eat'))}else{owlReact('yay');say(x('owlEat'))}
     await BX.flyHome(ve,vs);if(G!==g0)return;G.pcs[vp][vk]=-1;bonus=20}}}
  if(m.to===GOAL){bonus=10;BX.pop('🏁');BX.snd('goal');if(PAR.isH(p))toast(x('home'))}
  const hs=[0,1,2,3].filter(i=>G.active[i]&&PAR.isH(i)),os=[0,1,2,3].filter(i=>G.active[i]&&!PAR.isH(i)),done=i=>G.pcs[i].filter(q=>q===GOAL).length;
  G.myPts=Math.max(0,...hs.map(done));G.aiPts=Math.max(0,...os.map(done));
  if(G.pcs[p].every(q=>q===GOAL)){G.busy=false;render();if(PAR.isH(p)){BX.pop('🏆');const best=Math.max(0,...[0,1,2,3].filter(i=>i!==p&&G.active[i]).map(done));const line=BX.humans(G.seats)>1?BX.px('winsP',{c:BX.who(G.seats,p)})+' '+CN[p].repeat(4):`${t('you')} 🟡🟡🟡🟡`;BX.finish('win',line,best<=1?3:best<=2?2:1)}else BX.finish('lose',`🦉 ${CN[p].repeat(4)}`);return}
  G.busy=false;render();if(bonus){const ms=[];G.pcs[p].forEach((q,k)=>{const n=q>=0?dest(G,p,k,bonus):null;if(n!==null)ms.push({k,to:n})});if(ms.length){G.phase='move';G.moves=ms;G.bonusMode=true;render();
    if(PAR.isH(p)){toast(x('bonus',{n:bonus}));if(ms.length===1)BX.later(()=>{if(G.moves===ms&&G.phase==='move'&&!G.busy)PAR.move(ms[0])},900);else autoHint()}else BX.later(()=>{if(G.moves===ms&&G.phase==='move')PAR.aiPick()},1000);return}}
  PAR.afterMove(true)},
 afterMove(moved){const again=G.die===6&&!G.bonusMode&&G.sixes>0;G.bonusMode=false;if(again&&moved!==undefined){G.phase='roll';render();if(PAR.isH(G.cur)){toast(x('again'));autoHint()}else BX.later(()=>PAR.doRoll(),1000);return}PAR.nextTurn()},
 nextTurn(){G.sixes=0;G.bonusMode=false;const prev=G.cur;let c=G.cur;do{c=(c+1)%4}while(!G.active[c]);G.cur=c;G.phase='roll';render();
  if(!PAR.isH(c)){G.busy=true;BX.later(()=>{G.busy=false;PAR.doRoll()},700)}else{if(BX.humans(G.seats)>1&&c!==prev)BX.banner(BX.px('passTo',{c:BX.who(G.seats,c)}),COL[c]);autoHint()}},
 aiPick(){if(!G.moves||!G.moves.length)return PAR.afterMove(false);const p=G.cur;let sk=BX.skill();if(G.dumb){sk=0;G.dumb=0}const ms=G.moves;let m;if(sk===0&&Math.random()<.5)m=BX.rnd(ms);else m=ms.slice().sort((a,b)=>scoreMove(G,p,b)-scoreMove(G,p,a))[0];PAR.move(m)},
 best(){if(G.phase==='roll'){G.hintMove='die';render();return {id:'die'}}const m=G.moves.slice().sort((a,b)=>scoreMove(G,G.cur,b)-scoreMove(G,G.cur,a))[0];G.hintMove=m&&m.k;render();return m&&{id:'k'+m.k}},
 master(){if(G.phase==='roll'){PAR.roll();return}const m=G.moves.slice().sort((a,b)=>scoreMove(G,G.cur,b)-scoreMove(G,G.cur,a))[0];if(m)PAR.move(m)},
 bot(){if(G.phase==='roll')PAR.roll();else if(G.phase==='move'&&G.moves&&G.moves.length&&!G.busy)PAR.move(G.moves.slice().sort((a,b)=>scoreMove(G,G.cur,b)-scoreMove(G,G.cur,a))[0])},
 render(){const b=$('board'),mt=PAR.myTurn();const mv=new Set(mt&&G.phase==='move'?G.moves.map(m=>m.k):[]);
  const cells={};const put1=(r,c,html)=>{const k=r+','+c;(cells[k]=cells[k]||[]).push(html)};
  const cp=G.cur;const pc=(p,k,slot)=>`<span class="ppc p${p}${p===cp&&mv.has(k)?' can':''}${p===cp&&G.hintMove===k?' hinted':''}" data-p="${p}" data-k="${k}"${slot?` data-slot="${p}-${k}"`:''} style="--pc:${COL[p]}"></span>`;
  G.pcs.forEach((a,p)=>{if(!G.active[p])return;a.forEach((q,k)=>{if(q>=0&&q<=64){const [r,c]=RING[ringOf(p,q)];put1(r,c,pc(p,k))}else if(q>64&&q<GOAL){const [r,c]=LANE(p)[q-65];put1(r,c,pc(p,k))}})});
  let h=`<div class="pboard">`;
  // casas
  [0,1,2,3].forEach(p=>{const [r,c]=HOME[p];const inH=G.pcs[p].map((q,k)=>q<0&&G.active[p]?pc(p,k,1):`<i data-slot="${p}-${k}"></i>`).join('');h+=`<div class="phome${G.active[p]?'':' off'}${G.cur===p&&!G.over?' turn':''}" style="grid-area:${r+1}/${c+1}/span 8/span 8;--pc:${COL[p]}"><div class="pslots">${inH}</div>${G.seats[p]==='o'?`<span class="powl">🦉</span>`:G.seats[p]==='h'&&BX.humans(G.seats)>1?`<span class="powl">👤</span>`:''}</div>`});
  // centro con meta
  const gl=[0,1,2,3].map(p=>G.active[p]?G.pcs[p].filter(q=>q===GOAL).map(()=>`<span class="ppc mini p${p}" style="--pc:${COL[p]}"></span>`).join(''):'');
  h+=`<div class="pgoal" style="grid-area:9/9/span 3/span 3"><b class="g0">${gl[0]}</b><b class="g1">${gl[1]}</b><b class="g2">${gl[2]}</b><b class="g3">${gl[3]}</b></div>`;
  RING.forEach(([r,c],i)=>{const own=[0,1,2,3].find(p=>EXIT(p)===i);const pcs=(cells[r+','+c]||[]).join('');h+=`<div class="pc2${SAFE.has(i)?' safe':''}${own!==undefined?' exit':''}" data-rc="${r},${c}" style="grid-area:${r+1}/${c+1};${own!==undefined?'--pc:'+COL[own]:''}">${pcs}</div>`});
  [0,1,2,3].forEach(p=>LANE(p).forEach(([r,c])=>{h+=`<div class="pc2 lane" data-rc="${r},${c}" style="grid-area:${r+1}/${c+1};--pc:${COL[p]}">${(cells[r+','+c]||[]).join('')}</div>`}));
  b.innerHTML=h+'</div>';
  b.querySelectorAll(`.ppc[data-p="${G.cur}"]`).forEach(e=>e.onclick=()=>PAR.tap(G.cur,+e.dataset.k));
  const dieCls=(PAR.isH(G.cur)?'':'owl')+(mt&&G.phase==='roll'?' can':'')+(G.hintMove==='die'?' hinted':'');
  let acts=`<div class="pbar">${BX.die(G.die,dieCls,'pDie')}<span class="pwho" style="--pc:${COL[G.cur]}">${BX.who(G.seats,G.cur)}</span>`;
  if(!G.started)acts+=BX.seatBar('parchis',G.seats,()=>PAR.setSeats());
  if(!G.rolling){BX.acts(acts+'</div>');const dd=$('pDie');if(dd)dd.onclick=()=>PAR.roll()}
  if(BX.humans(G.seats)>1)BX.scoreMulti([0,1,2,3].filter(i=>G.active[i]).map(i=>({c:COL[i],n:G.seats[i]==='o'?'🦉':BX.pname(i,BX.px('c')[i]),v:'🏁 '+G.pcs[i].filter(q=>q===GOAL).length+'/4'})));else BX.score(`🏁 ${G.myPts}/4`,`🏁 ${G.aiPts}/4`);BX.turn(G.over?'':mt?(G.phase==='roll'?x('roll'):x('pick')):G.rolling?'🎲 …':t('q_wait'))}
};
MODES.parchis=PAR;
const s=document.createElement('style');s.textContent=`
[data-mode="parchis"] .rival{min-height:0}[data-mode="parchis"] .table{padding:8px}
.pboard{display:grid;grid-template-columns:repeat(19,minmax(0,1fr));grid-template-rows:repeat(19,minmax(0,1fr));width:min(100%,calc(max(250px,var(--room)) - 60px),620px);aspect-ratio:1;background:#FFFDF6;border-radius:14px;padding:4px;box-sizing:border-box;box-shadow:inset 0 0 0 3px #D9CFB8,0 8px 0 #B9AE95,0 14px 24px rgba(0,0,0,.35);gap:1px}
.pc2{background:#FFF;border:1px solid #DCD3C0;border-radius:3px;display:flex;align-items:center;justify-content:center;position:relative;min-width:0;min-height:0}
.pc2.safe{background:#EDE6D6}.pc2.safe::before{content:"⭐";position:absolute;font-size:min(2.2vw,11px);opacity:.55}
.pc2.exit{background:color-mix(in srgb,var(--pc) 45%,#fff)}.pc2.lane{background:color-mix(in srgb,var(--pc) 70%,#fff);border-color:color-mix(in srgb,var(--pc) 70%,#000)}
.phome{border-radius:12px;margin:3px;background:radial-gradient(circle at 50% 45%,color-mix(in srgb,var(--pc) 55%,#fff),var(--pc));box-shadow:inset 0 0 0 4px color-mix(in srgb,var(--pc) 70%,#000),inset 0 -8px 0 rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center;position:relative}
.phome.off{filter:grayscale(.85) opacity(.45)}
.pslots{width:62%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.75);display:grid;grid-template-columns:1fr 1fr;padding:9%;gap:6%;box-sizing:border-box;box-shadow:inset 0 3px 6px rgba(0,0,0,.25)}
.pslots i,.pslots .ppc{width:100%;height:100%}.pslots i{border-radius:50%;background:rgba(0,0,0,.08)}
.powl{position:absolute;right:6%;bottom:4%;font-size:min(5vw,26px)}
.pgoal{position:relative;background:conic-gradient(from 45deg,#2F7DE1 0 25%,#F5C518 0 50%,#2BA84A 0 75%,#E5383D 0);border-radius:6px;box-shadow:inset 0 0 0 2px rgba(0,0,0,.2)}
.pgoal b{position:absolute;display:flex;flex-wrap:wrap;gap:1px;justify-content:center;width:46%}.pgoal .g0{left:27%;bottom:2%}.pgoal .g2{left:27%;top:2%}.pgoal .g1{right:0;top:30%;width:30%}.pgoal .g3{left:0;top:30%;width:30%}
.ppc{display:block;width:88%;height:88%;border-radius:50%;background:radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--pc) 30%,#fff) 0 14%,var(--pc) 50%,color-mix(in srgb,var(--pc) 55%,#000));box-shadow:inset 0 -3px 0 color-mix(in srgb,var(--pc) 50%,#000),0 2px 3px rgba(0,0,0,.45);position:relative;z-index:1;flex:none}
.pc2 .ppc+.ppc{margin-left:-40%}
.ppc.mini{width:9px;height:9px}
.ppc.can{animation:pReady 1s ease-in-out infinite;cursor:pointer;z-index:2;box-shadow:0 0 0 3px #fff,0 0 0 5px #111,0 3px 4px rgba(0,0,0,.4)}@keyframes pReady{50%{transform:translateY(-4px) scale(1.15)}}
.ppc.hinted::after{content:"👆";position:absolute;left:50%;top:100%;transform:translateX(-50%);font-size:18px}
.ppc.hop{animation:pHop .13s ease}@keyframes pHop{50%{transform:translateY(-6px) scale(1.2)}}
.pbar{display:flex;align-items:center;gap:14px;justify-content:center;flex-wrap:wrap;width:100%}.pwho{color:#fff;font-weight:900;padding:6px 12px;border-radius:999px;background:rgba(0,0,0,.18);box-shadow:inset 0 0 0 2px var(--pc)}
.phome.turn{animation:pTurn 1.4s ease-in-out infinite}@keyframes pTurn{50%{box-shadow:inset 0 0 0 4px color-mix(in srgb,var(--pc) 70%,#000),inset 0 -8px 0 rgba(0,0,0,.15),0 0 0 4px #fff,0 0 16px 4px color-mix(in srgb,var(--pc) 60%,#fff)}}
.die3d.owl{filter:saturate(.6)}.die3d.hinted{position:relative}.die3d.hinted::after{content:"👆";position:absolute;bottom:-26px;font-size:24px}
.pn{color:#fff;font-weight:700;display:inline-flex;gap:6px;align-items:center}.pnb{border:0;border-radius:10px;padding:6px 12px;font-weight:800;background:rgba(255,255,255,.25);color:#fff}.pnb.on{background:#FFE58A;color:#3A2A00}
@media (min-width:700px){.die3d{width:66px;height:66px}}`;document.head.appendChild(s);
})();
