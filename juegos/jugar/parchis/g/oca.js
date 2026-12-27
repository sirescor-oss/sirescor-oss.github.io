/* Juego de la Oca contra el búho */
'use strict';
(function(){
const D={
es:{h:["Tira el dado y avanza tu ficha amarilla. Gana quien llegue antes a la casilla 63, justo con el número exacto.","🪿 De oca a oca y tiro porque me toca. 🌉 De puente a puente. 🎲 De dado a dado. ¡En las tres vuelves a tirar!","🏨 Posada: pierdes 1 turno. 🕳️ Pozo: pierdes 3. ⛓️ Cárcel: pierdes 2. 🌀 Laberinto: vuelves a la 30. 💀 Calavera: ¡vuelves a empezar!"],s:"De oca a oca y tiro porque me toca",
 oca:"¡De oca a oca y tiro porque me toca!",puente:"¡De puente a puente y tiro porque me lleva la corriente!",dado:"¡De dado a dado y tiro porque me ha tocado!",posada:"🏨 La posada: pierdes 1 turno",pozo:"🕳️ ¡Al pozo! Pierdes 3 turnos",lab:"🌀 El laberinto: vuelves a la 30",carcel:"⛓️ La cárcel: pierdes 2 turnos",calavera:"💀 ¡La calavera! Vuelves a la salida",rebote:"Te pasas y rebotas",wait:"Pierde turno",roll:"🎲 Tirar",players:"Jugadores",turnOf:"Turno del búho {c}"},
en:{h:["Roll the die and move your yellow piece. First to land exactly on square 63 wins.","🪿 Goose to goose, roll again! 🌉 Bridge to bridge. 🎲 Dice to dice. All three let you roll again!","🏨 Inn: miss 1 turn. 🕳️ Well: miss 3. ⛓️ Prison: miss 2. 🌀 Maze: back to 30. 💀 Skull: back to the start!"],s:"Goose to goose, and roll again",
 oca:"Goose to goose — roll again!",puente:"Bridge to bridge — roll again!",dado:"Dice to dice — roll again!",posada:"🏨 The inn: miss 1 turn",pozo:"🕳️ Into the well! Miss 3 turns",lab:"🌀 The maze: back to 30",carcel:"⛓️ Prison: miss 2 turns",calavera:"💀 The skull! Back to the start",rebote:"Too far — bounce back",wait:"Misses a turn",roll:"🎲 Roll",players:"Players",turnOf:"Owl {c}'s turn"},
pt:{h:["Jogue o dado e avance a peça amarela. Ganha quem chegar exatamente à casa 63.","🪿 De ganso em ganso, jogue de novo! 🌉 De ponte em ponte. 🎲 De dado em dado. Nas três joga outra vez!","🏨 Pousada: perde 1 vez. 🕳️ Poço: perde 3. ⛓️ Prisão: perde 2. 🌀 Labirinto: volta à 30. 💀 Caveira: volta ao início!"],s:"De ganso em ganso",
 oca:"De ganso em ganso, jogo de novo!",puente:"De ponte em ponte, jogo de novo!",dado:"De dado em dado, jogo de novo!",posada:"🏨 Pousada: perde 1 vez",pozo:"🕳️ No poço! Perde 3 vezes",lab:"🌀 Labirinto: volta à 30",carcel:"⛓️ Prisão: perde 2 vezes",calavera:"💀 A caveira! Volta ao início",rebote:"Passou e voltou",wait:"Perde a vez",roll:"🎲 Jogar",players:"Jogadores",turnOf:"Vez da coruja {c}"},
it:{h:["Tira il dado e muovi la pedina gialla. Vince chi arriva per primo esattamente alla casella 63.","🪿 Di oca in oca, ritiri! 🌉 Di ponte in ponte. 🎲 Di dado in dado. In tutte e tre ritiri!","🏨 Locanda: salti 1 turno. 🕳️ Pozzo: 3. ⛓️ Prigione: 2. 🌀 Labirinto: torni alla 30. 💀 Teschio: ricominci!"],s:"Di oca in oca e tiro perché mi tocca",
 oca:"Di oca in oca, ritiro!",puente:"Di ponte in ponte, ritiro!",dado:"Di dado in dado, ritiro!",posada:"🏨 La locanda: salti 1 turno",pozo:"🕳️ Nel pozzo! Salti 3 turni",lab:"🌀 Il labirinto: torni alla 30",carcel:"⛓️ La prigione: salti 2 turni",calavera:"💀 Il teschio! Torni all'inizio",rebote:"Troppo lontano: rimbalzi",wait:"Salta il turno",roll:"🎲 Tira",players:"Giocatori",turnOf:"Tocca al gufo {c}"},
fr:{h:["Lancez le dé et avancez votre pion jaune. Le premier à tomber pile sur la case 63 gagne.","🪿 D'oie en oie, rejouez ! 🌉 De pont en pont. 🎲 De dé en dé. Les trois font rejouer !","🏨 Auberge : passez 1 tour. 🕳️ Puits : 3. ⛓️ Prison : 2. 🌀 Labyrinthe : retour à 30. 💀 Tête de mort : retour au départ !"],s:"D'oie en oie, et je rejoue",
 oca:"D'oie en oie, je rejoue !",puente:"De pont en pont, je rejoue !",dado:"De dé en dé, je rejoue !",posada:"🏨 L'auberge : passez 1 tour",pozo:"🕳️ Dans le puits ! Passez 3 tours",lab:"🌀 Le labyrinthe : retour à 30",carcel:"⛓️ La prison : passez 2 tours",calavera:"💀 La tête de mort ! Retour au départ",rebote:"Trop loin : vous reculez",wait:"Passe son tour",roll:"🎲 Lancer",players:"Joueurs",turnOf:"Au tour du hibou {c}"},
de:{h:["Würfle und zieh deine gelbe Figur. Wer zuerst genau auf Feld 63 kommt, gewinnt.","🪿 Von Gans zu Gans – nochmal würfeln! 🌉 Von Brücke zu Brücke. 🎲 Von Würfel zu Würfel. Bei allen drei würfelst du nochmal!","🏨 Gasthaus: 1 Runde aussetzen. 🕳️ Brunnen: 3. ⛓️ Gefängnis: 2. 🌀 Labyrinth: zurück auf 30. 💀 Totenkopf: zurück zum Start!"],s:"Von Gans zu Gans",
 oca:"Von Gans zu Gans – nochmal!",puente:"Von Brücke zu Brücke – nochmal!",dado:"Von Würfel zu Würfel – nochmal!",posada:"🏨 Das Gasthaus: 1 Runde aussetzen",pozo:"🕳️ In den Brunnen! 3 Runden aussetzen",lab:"🌀 Das Labyrinth: zurück auf 30",carcel:"⛓️ Gefängnis: 2 Runden aussetzen",calavera:"💀 Der Totenkopf! Zurück zum Start",rebote:"Zu weit – zurückprallen",wait:"Setzt aus",roll:"🎲 Würfeln",players:"Spieler",turnOf:"Eule {c} ist dran"},
nl:{h:["Gooi de dobbelsteen en zet je gele pion. Wie als eerste precies op vak 63 komt, wint.","🪿 Van gans naar gans, nog een keer! 🌉 Van brug naar brug. 🎲 Van dobbelsteen naar dobbelsteen. Bij alle drie gooi je opnieuw!","🏨 Herberg: 1 beurt overslaan. 🕳️ Put: 3. ⛓️ Gevangenis: 2. 🌀 Doolhof: terug naar 30. 💀 Doodshoofd: terug naar start!"],s:"Van gans naar gans",
 oca:"Van gans naar gans, nog een keer!",puente:"Van brug naar brug, nog een keer!",dado:"Van dobbelsteen naar dobbelsteen!",posada:"🏨 De herberg: 1 beurt overslaan",pozo:"🕳️ In de put! 3 beurten overslaan",lab:"🌀 Het doolhof: terug naar 30",carcel:"⛓️ Gevangenis: 2 beurten overslaan",calavera:"💀 Het doodshoofd! Terug naar start",rebote:"Te ver – terugkaatsen",wait:"Slaat een beurt over",roll:"🎲 Gooien",players:"Spelers",turnOf:"Uil {c} is aan de beurt"},
pl:{h:["Rzuć kostką i przesuń żółty pionek. Wygrywa ten, kto pierwszy stanie dokładnie na polu 63.","🪿 Od gęsi do gęsi – rzucasz znowu! 🌉 Od mostu do mostu. 🎲 Od kostki do kostki. Na wszystkich trzech rzucasz jeszcze raz!","🏨 Gospoda: tracisz 1 kolejkę. 🕳️ Studnia: 3. ⛓️ Więzienie: 2. 🌀 Labirynt: wracasz na 30. 💀 Czaszka: od początku!"],s:"Od gęsi do gęsi",
 oca:"Od gęsi do gęsi – rzucam znowu!",puente:"Od mostu do mostu – rzucam znowu!",dado:"Od kostki do kostki – rzucam znowu!",posada:"🏨 Gospoda: tracisz 1 kolejkę",pozo:"🕳️ Do studni! Tracisz 3 kolejki",lab:"🌀 Labirynt: wracasz na 30",carcel:"⛓️ Więzienie: tracisz 2 kolejki",calavera:"💀 Czaszka! Wracasz na start",rebote:"Za daleko – odbijasz",wait:"Traci kolejkę",roll:"🎲 Rzuć",players:"Gracze",turnOf:"Ruch sowy {c}"},
ru:{h:["Бросьте кубик и двигайте жёлтую фишку. Побеждает тот, кто первым точно встанет на клетку 63.","🪿 От гуся к гусю — бросай ещё! 🌉 От моста к мосту. 🎲 От кубика к кубику. На всех трёх — ещё бросок!","🏨 Трактир: пропуск 1 хода. 🕳️ Колодец: 3. ⛓️ Тюрьма: 2. 🌀 Лабиринт: назад на 30. 💀 Череп: на старт!"],s:"От гуся к гусю",
 oca:"От гуся к гусю — бросаю ещё!",puente:"От моста к мосту — бросаю ещё!",dado:"От кубика к кубику — бросаю ещё!",posada:"🏨 Трактир: пропуск 1 хода",pozo:"🕳️ В колодец! Пропуск 3 ходов",lab:"🌀 Лабиринт: назад на 30",carcel:"⛓️ Тюрьма: пропуск 2 ходов",calavera:"💀 Череп! Назад на старт",rebote:"Перелёт — отскок назад",wait:"Пропускает ход",roll:"🎲 Бросить",players:"Игроки",turnOf:"Ходит сова {c}"},
ja:{h:["サイコロをふって黄色のコマを進めます。63マスにぴったり着いたら勝ち。","🪿 ガチョウからガチョウへ、もう一回！🌉 橋から橋へ。🎲 サイコロからサイコロへ。どれももう一回ふれます！","🏨 宿屋：1回休み。🕳️ 井戸：3回。⛓️ ろうや：2回。🌀 迷路：30にもどる。💀 ドクロ：ふりだしへ！"],s:"スペインのすごろく",
 oca:"ガチョウからガチョウへ、もう一回！",puente:"橋から橋へ、もう一回！",dado:"サイコロからサイコロへ、もう一回！",posada:"🏨 宿屋：1回休み",pozo:"🕳️ 井戸に落ちた！3回休み",lab:"🌀 迷路：30にもどる",carcel:"⛓️ ろうや：2回休み",calavera:"💀 ドクロ！ふりだしへ",rebote:"行きすぎ！はね返る",wait:"お休み",roll:"🎲 ふる",players:"人数",turnOf:"フクロウ{c}の番"},
ko:{h:["주사위를 굴려 노란 말을 움직여요. 63번 칸에 정확히 먼저 도착하면 이겨요.","🪿 거위에서 거위로, 한 번 더! 🌉 다리에서 다리로. 🎲 주사위에서 주사위로. 셋 다 한 번 더 굴려요!","🏨 여관: 1번 쉬기. 🕳️ 우물: 3번. ⛓️ 감옥: 2번. 🌀 미로: 30으로. 💀 해골: 처음부터!"],s:"스페인의 주사위 놀이",
 oca:"거위에서 거위로, 한 번 더!",puente:"다리에서 다리로, 한 번 더!",dado:"주사위에서 주사위로, 한 번 더!",posada:"🏨 여관: 1번 쉬기",pozo:"🕳️ 우물에 빠졌어요! 3번 쉬기",lab:"🌀 미로: 30으로",carcel:"⛓️ 감옥: 2번 쉬기",calavera:"💀 해골! 처음으로",rebote:"넘쳤어요, 뒤로",wait:"쉬어요",roll:"🎲 굴리기",players:"인원",turnOf:"부엉이 {c} 차례"},
zh:{h:["掷骰子走你的黄色棋子。谁先正好走到第63格谁就赢。","🪿 鹅到鹅，再掷一次！🌉 桥到桥。🎲 骰子到骰子。三种格子都能再掷一次！","🏨 客栈：停1回合。🕳️ 井：停3回合。⛓️ 监狱：停2回合。🌀 迷宫：回到30。💀 骷髅：回到起点！"],s:"鹅到鹅，再掷一次",
 oca:"鹅到鹅，再掷一次！",puente:"桥到桥，再掷一次！",dado:"骰子到骰子，再掷一次！",posada:"🏨 客栈：停1回合",pozo:"🕳️ 掉进井里！停3回合",lab:"🌀 迷宫：回到30",carcel:"⛓️ 监狱：停2回合",calavera:"💀 骷髅！回到起点",rebote:"超过了，弹回去",wait:"停一回合",roll:"🎲 掷骰",players:"人数",turnOf:"猫头鹰{c}的回合"}};
const x=(k,v)=>BX.tx(D,k,v);
const OCAS=[5,9,14,18,23,27,32,36,41,45,50,54,59];
const SPC={6:'🌉',12:'🌉',26:'🎲',53:'🎲',19:'🏨',31:'🕳️',42:'🌀',56:'⛓️',58:'💀',63:'🏆'};OCAS.forEach(o=>SPC[o]='🪿');
const COL=['#F5C518','#2F7DE1','#E5383D','#2BA84A'],CN=['🟡','🔵','🔴','🟢'];
/* espiral 8×8 de fuera hacia dentro: casillas 0 (salida) a 63 */
const POS=[];(function(){let t=0,b=7,l=0,r=7;const out=[];while(t<=b&&l<=r){for(let c=l;c<=r;c++)out.push([b,c]);b--;for(let rr=b;rr>=t;rr--)out.push([rr,r]);r--;if(t<=b){for(let c=r;c>=l;c--)out.push([t,c]);t++}if(l<=r){for(let rr=t;rr<=b;rr++)out.push([rr,l]);l++}}POS.push(...out.slice(0,64))})();
const OCA={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){const seats=BX.seats('oca');const active=seats.map(v=>v?1:0);
  G={mode:'oca',pos:[0,0,0,0],skip:[0,0,0,0],active,seats,cur:0,die:0,phase:'roll',daily:!!daily,over:false,busy:false,hintsUsed:0,myPts:0,aiPts:0,started:false,log:''};renderPlay();say(t('o_start_you'));autoHint()},
 isH:p=>G.seats[p]==='h',
 myTurn:()=>!G.over&&!G.busy&&!G.rolling&&G.seats[G.cur]==='h',
 setSeats(){if(G.started)return;OCA.newGame(G.daily)},
 roll(){if(!OCA.myTurn()||G.phase!=='roll')return;G.started=true;OCA.doRoll()},
 pieceEl(p){return $('board').querySelector(`.ppc.op[data-p="${p}"]`)},
 cellEl(i){return $('board').querySelector(`.oc[data-i="${i}"] .opcs`)},
 async doRoll(){const p=G.cur,g0=G;G.busy=true;G.rolling=true;G.hintMove=null;const d=1+Math.floor(Math.random()*6);if(OCA.isH(p))vib();
  if(!$('oDie'))render();await BX.rollDie($('oDie'),d,{dur:OCA.isH(p)?1500:1150});if(G!==g0)return;G.die=d;G.rolling=false;render();await BX.sleep(350);if(G!==g0)return;
  let q=G.pos[p];const target=q+d;const path=[];let bounce=false;for(let i=1;i<=d;i++){if(q+1>63)bounce=true;q=bounce?q-1:q+1;path.push(q)}
  await BX.hopPath(OCA.pieceEl(p),path.map(i=>OCA.cellEl(i)).filter(Boolean),{step:270,arc:18,lastSound:'place'});if(G!==g0)return;
  G.pos[p]=q;render();if(target>63)toast(x('rebote'));
  let again=false,msg='';const c=G.pos[p];
  const done=()=>{const hs=[0,1,2,3].filter(i=>G.active[i]&&OCA.isH(i)),os=[0,1,2,3].filter(i=>G.active[i]&&!OCA.isH(i));G.myPts=Math.max(0,...hs.map(i=>G.pos[i]));G.aiPts=Math.max(0,...os.map(i=>G.pos[i]))};
  const finish=()=>{G.busy=false;render();if(OCA.isH(p)){BX.pop('🏆');BX.snd('goal');const best=Math.max(0,...[0,1,2,3].filter(i=>i!==p&&G.active[i]).map(i=>G.pos[i]));const line=BX.humans(G.seats)>1?BX.px('winsP',{c:BX.who(G.seats,p)})+' 63':`${t('you')} 🟡 63 – ${best}`;BX.finish('win',line,best<40?3:best<55?2:1)}else{owlReact('yay');BX.finish('lose',`🦉 ${CN[p]} 63 – ${G.myPts}`)}};
  if(c===63)return finish();
  const jump=async(to,m,good)=>{msg=m;BX.pop(SPC[c]||'✨');BX.snd(good?'lucky':'bad');if(window.OwlLive)OwlLive.act(good===OCA.isH(p)?'oh':'yay');await BX.sleep(650);if(G!==g0)return;
   await BX.hopPath(OCA.pieceEl(p),[OCA.cellEl(to)].filter(Boolean),{step:good?750:900,arc:good?90:60,bigLast:false,lastSound:'place'});if(G!==g0)return;G.pos[p]=to;render()};
  if(OCAS.includes(c)){const nx=OCAS.find(o=>o>c);await jump(nx||63,x('oca'),true);if(G!==g0)return;again=true;if(G.pos[p]===63)return finish()}
  else if(c===6||c===12){await jump(c===6?12:6,x('puente'),true);if(G!==g0)return;again=true}
  else if(c===26||c===53){await jump(c===26?53:26,x('dado'),true);if(G!==g0)return;again=true}
  else if(c===19){G.skip[p]=1;msg=x('posada');BX.snd('bad')}
  else if(c===31){G.skip[p]=3;msg=x('pozo');BX.snd('bad')}
  else if(c===42){await jump(30,x('lab'),false);if(G!==g0)return}
  else if(c===56){G.skip[p]=2;msg=x('carcel');BX.snd('bad')}
  else if(c===58){await jump(0,x('calavera'),false);if(G!==g0)return}
  if(G!==g0)return;
  if(msg){if(OCA.isH(p)){toast(msg);if(/🕳️|💀|⛓️|🌀|🏨/.test(msg))owlReact('yay');else owlReact('oh')}else{say(msg);owlReact(/🪿|🌉|🎲/.test(msg)?'yay':'oh')}}
  done();G.busy=false;
  if(again){G.phase='roll';render();if(!OCA.isH(p))BX.later(()=>OCA.doRoll(),1200);else{autoHint()}return}
  OCA.next()},
 next(){const prev=G.cur;let c=G.cur;for(let n=0;n<8;n++){c=(c+1)%4;if(!G.active[c])continue;if(G.skip[c]>0){G.skip[c]--;if(!OCA.isH(c))say(CN[c]+' '+x('wait'));else toast(BX.who(G.seats,c)+' · '+x('wait'));continue}break}
  G.cur=c;G.phase='roll';render();if(!OCA.isH(c)){G.busy=true;BX.later(()=>{G.busy=false;OCA.doRoll()},700)}else{if(BX.humans(G.seats)>1&&c!==prev)BX.banner(BX.px('passTo',{c:BX.who(G.seats,c)}),COL[c]);autoHint()}},
 best(){G.hintMove='die';render();return {id:'die'}},
 master(){OCA.roll()},bot(){OCA.roll()},
 render(){const b=$('board'),mt=OCA.myTurn();const at={};G.pos.forEach((q,p)=>{if(G.active[p])(at[q]=at[q]||[]).push(p)});
  let h=`<div class="oboard">`;POS.forEach(([r,c],i)=>{const sp=SPC[i];const pcs=(at[i]||[]).map(p=>`<span class="ppc op${G.cur===p&&!G.over?' cur':''}" data-p="${p}" style="--pc:${COL[p]}"></span>`).join('');
   h+=`<div class="oc${sp?' sp':''}${i===0?' start':''}${i===63?' goal':''}${OCAS.includes(i)?' goose':''}" data-i="${i}" style="grid-area:${r+1}/${c+1}"><small>${i||'🚩'}</small>${sp?`<i>${sp}</i>`:''}<span class="opcs">${pcs}</span></div>`});
  b.innerHTML=h+'</div>';
  const dieCls=(OCA.isH(G.cur)?'':'owl')+(mt&&G.phase==='roll'?' can':'')+(G.hintMove==='die'&&mt?' hinted':'');
  let acts=`<div class="pbar">${BX.die(G.die,dieCls,'oDie')}<span class="pwho" style="--pc:${COL[G.cur]}">${BX.who(G.seats,G.cur)}</span>`;
  if(!G.started)acts+=BX.seatBar('oca',G.seats,()=>OCA.setSeats());
  if(!G.rolling){BX.acts(acts+'</div>');const dd=$('oDie');if(dd)dd.onclick=()=>OCA.roll()}
  if(BX.humans(G.seats)>1)BX.scoreMulti([0,1,2,3].filter(i=>G.active[i]).map(i=>({c:COL[i],n:G.seats[i]==='o'?'🦉':BX.pname(i,BX.px('c')[i]),v:G.pos[i]})));else BX.score(`${G.myPts}`,`${G.aiPts}`);BX.turn(G.over?'':mt?x('roll'):G.rolling?'🎲 …':t('q_wait'))}
};
MODES.oca=OCA;
const s=document.createElement('style');s.textContent=`
.oboard{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));grid-template-rows:repeat(8,minmax(0,1fr));gap:3px;width:min(100%,calc(max(250px,var(--room)) - 80px),600px);aspect-ratio:1;padding:6px;box-sizing:border-box;border-radius:16px;background:linear-gradient(160deg,#7FC86A,#4F9E45);box-shadow:inset 0 0 0 4px #3B7D33,0 8px 0 #2F6629,0 14px 24px rgba(0,0,0,.35)}
.oc{position:relative;border-radius:8px;background:linear-gradient(160deg,#FFF8E6,#F3E2BC);box-shadow:inset 0 -3px 0 rgba(0,0,0,.12);display:flex;align-items:center;justify-content:center;min-width:0;min-height:0;overflow:visible}
.oc small{position:absolute;top:2px;left:4px;font-size:min(2.6vw,12px);font-weight:800;color:#8A6A3A}
.oc i{font-size:min(5.6vw,28px);font-style:normal;opacity:.95}
.oc.goose{background:linear-gradient(160deg,#FFFFFF,#DDEFFF)}.oc.sp:not(.goose){background:linear-gradient(160deg,#FFE9D6,#F6C9A3)}
.oc.goal{background:linear-gradient(160deg,#FFE58A,#F6B93B)}.oc.start{background:linear-gradient(160deg,#E7F7E1,#C8E8BC)}
.opcs{position:absolute;inset:0;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:center;padding:2px;gap:1px;pointer-events:none}
.ppc.op{width:44%;height:44%}.ppc.op.cur{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--pc),0 3px 4px rgba(0,0,0,.4);z-index:3}`;document.head.appendChild(s);
})();
