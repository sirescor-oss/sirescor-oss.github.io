/* Reversi contra el búho */
'use strict';
(function(){
const D={
es:{h:["Tú juegas con las negras y el búho con las blancas.","Pon una ficha de forma que encierres fichas del búho entre la tuya y otra tuya, en línea recta o diagonal: se dan la vuelta y pasan a ser tuyas.","Si no puedes encerrar ninguna, pasas turno.","Cuando nadie puede jugar, gana quien tenga más fichas."],s:"Encierra y dale la vuelta",pass:"No puedes jugar: pasas",opass:"El búho no puede jugar: pasa"},
en:{h:["You play black, the owl plays white.","Place a disc so that owl discs are trapped in a straight line between yours: they flip to your colour.","If you can't trap any, you pass.","When nobody can move, the most discs wins."],s:"Trap and flip",pass:"No moves: you pass",opass:"The owl can't move: it passes"},
pt:{h:["Você joga com as pretas e a coruja com as brancas.","Coloque uma peça prendendo peças da coruja em linha reta entre as suas: elas viram e passam a ser suas.","Se não puder prender nenhuma, passa a vez.","Quando ninguém pode jogar, ganha quem tiver mais peças."],s:"Cerque e vire",pass:"Sem jogadas: você passa",opass:"A coruja não pode jogar: passa"},
it:{h:["Tu giochi con il nero, il gufo con il bianco.","Metti una pedina in modo da chiudere pedine del gufo in linea tra due tue: si girano e diventano tue.","Se non puoi chiuderne nessuna, passi.","Quando nessuno può muovere, vince chi ha più pedine."],s:"Chiudi e gira",pass:"Nessuna mossa: passi",opass:"Il gufo non può muovere: passa"},
fr:{h:["Vous jouez les noirs, le hibou les blancs.","Posez un pion pour encadrer en ligne des pions du hibou entre deux des vôtres : ils se retournent.","Si vous ne pouvez rien encadrer, vous passez.","Quand personne ne peut jouer, le plus de pions gagne."],s:"Encadrez et retournez",pass:"Aucun coup : vous passez",opass:"Le hibou ne peut pas jouer : il passe"},
de:{h:["Du spielst Schwarz, die Eule Weiß.","Setze so, dass Eulensteine in gerader Linie zwischen deinen eingeschlossen sind: sie werden umgedreht.","Kannst du nichts einschließen, setzt du aus.","Kann keiner mehr ziehen, gewinnt, wer mehr Steine hat."],s:"Einschließen und umdrehen",pass:"Kein Zug: du setzt aus",opass:"Die Eule kann nicht: sie setzt aus"},
nl:{h:["Jij speelt zwart, de uil wit.","Leg een schijf zodat schijven van de uil in een rechte lijn tussen de jouwe komen: ze draaien om.","Kun je niets insluiten, dan pas je.","Als niemand meer kan, wint wie de meeste schijven heeft."],s:"Insluiten en omdraaien",pass:"Geen zet: je past",opass:"De uil kan niet: hij past"},
pl:{h:["Grasz czarnymi, sowa białymi.","Połóż pionek tak, by otoczyć w linii pionki sowy między swoimi: odwracają się na twój kolor.","Jeśli nie możesz nic otoczyć, pasujesz.","Gdy nikt nie może grać, wygrywa ten, kto ma więcej pionków."],s:"Otaczaj i odwracaj",pass:"Brak ruchu: pasujesz",opass:"Sowa nie może: pasuje"},
ru:{h:["Вы играете чёрными, сова — белыми.","Ставьте фишку так, чтобы фишки совы оказались по прямой между вашими: они переворачиваются.","Если некого окружить, вы пропускаете ход.","Когда ходов нет ни у кого, побеждает тот, у кого больше фишек."],s:"Окружайте и переворачивайте",pass:"Ходов нет: пропуск",opass:"Сова пропускает ход"},
ja:{h:["あなたは黒、フクロウは白。","フクロウの石を自分の石ではさむように置くと、はさんだ石が裏返ってあなたの色に。","はさめる場所がなければパス。","だれも置けなくなったら、石の多いほうの勝ち。"],s:"はさんで裏返そう",pass:"置ける場所がない：パス",opass:"フクロウはパス"},
ko:{h:["나는 검정, 부엉이는 흰색.","부엉이 돌을 내 돌 사이에 끼우도록 놓으면 뒤집혀서 내 색이 돼요.","끼울 곳이 없으면 패스해요.","아무도 둘 수 없으면 돌이 많은 쪽이 이겨요."],s:"끼워서 뒤집기",pass:"둘 곳이 없어요: 패스",opass:"부엉이가 패스해요"},
zh:{h:["你执黑，猫头鹰执白。","落子时把猫头鹰的棋子夹在你的两颗棋子中间，它们就会翻成你的颜色。","如果没有能夹的位置就跳过。","双方都不能落子时，棋子多的一方获胜。"],s:"夹住，翻过来",pass:"无处可下：跳过",opass:"猫头鹰跳过"}};
const x=k=>BX.tx(D,k);const N=8;
const W=[100,-20,10,5,5,10,-20,100,-20,-40,-2,-2,-2,-2,-40,-20,10,-2,1,1,1,1,-2,10,5,-2,1,0,0,1,-2,5,5,-2,1,0,0,1,-2,5,10,-2,1,1,1,1,-2,10,-20,-40,-2,-2,-2,-2,-40,-20,100,-20,10,5,5,10,-20,100];
function flips(b,i,p){if(b[i])return [];const r=Math.floor(i/N),c=i%N,out=[];for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const line=[];let rr=r+dr,cc=c+dc;while(rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr*N+cc]===3-p){line.push(rr*N+cc);rr+=dr;cc+=dc}if(line.length&&rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr*N+cc]===p)out.push(...line)}return out}
const legal=(b,p)=>{const o=[];for(let i=0;i<64;i++){const f=flips(b,i,p);if(f.length)o.push({i,f})}return o};
const play=(b,m,p)=>{b[m.i]=p;m.f.forEach(j=>b[j]=p);return b};
const count=(b,p)=>b.filter(v=>v===p).length;
function ev(b,p){let s=0;for(let i=0;i<64;i++)if(b[i])s+=(b[i]===p?1:-1)*W[i];return s+(legal(b,p).length-legal(b,3-p).length)*4}
function ab(b,p,d,a,bb){const ms=legal(b,p);if(d===0||(!ms.length&&!legal(b,3-p).length))return ev(b,p);if(!ms.length)return -ab(b,3-p,d-1,-bb,-a);let best=-1e9;
  for(const m of ms){const v=-ab(play(b.slice(),m,p),3-p,d-1,-bb,-a);if(v>best)best=v;if(best>a)a=best;if(a>=bb)break}return best}
function pick(b,p,sk){const ms=legal(b,p);if(!ms.length)return null;if(sk===0&&Math.random()<.5)return BX.rnd(ms);const d=[1,2,4,5][sk];let bm=ms[0],bv=-1e9;
  for(const m of BX.shuffle(ms)){const v=-ab(play(b.slice(),m,p),3-p,d-1,-1e9,1e9);if(v>bv){bv=v;bm=m}}return bm}
const REV={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){const b=Array(64).fill(0);b[27]=2;b[36]=2;b[28]=1;b[35]=1;G={mode:'reversi',b,turn:'me',myPts:2,aiPts:2,daily:!!daily,over:false,busy:false,hintsUsed:0,last:-1,flip:[]};renderPlay();say(t('o_start_you'));autoHint()},
 myTurn:()=>!G.over&&!G.busy&&G.turn==='me',
 tap(i){if(!REV.myTurn())return;const P=G.pvp&&G.turn==='ai'?2:1;const f=flips(G.b,i,P);if(!f.length){sfx('bad');return}BX.snap();REV.go({i,f},P)},
 go(m,p){G.flips=(m.f||[]).length;play(G.b,m,p);G.last=m.i;G.flip=m.f;G.hintMove=null;sfx('ok');if(p===1)vib();G.myPts=count(G.b,1);G.aiPts=count(G.b,2);
  if(m.f.length>=4){if(p===1){owlReact('oh');say(BX.rnd(t('o_yours')))}else{owlReact('yay');say(BX.rnd(t('o_mine')))}}if([0,7,56,63].includes(m.i))BX.pop(p===1?'⭐':'🦉');
  REV.next(3-p)},
 next(p){const mp=legal(G.b,p).length,mo=legal(G.b,3-p).length;
  if(!mp&&!mo){render();const a=G.myPts,b=G.aiPts;if(a>b)BX.finish('win',`${t('you')} ⚫ ${a} – ${b} ⚪ 🦉`,a-b>=20?3:a-b>=8?2:1);else if(a<b)BX.finish('lose',`🦉 ⚪ ${b} – ${a} ⚫`);else BX.finish('tie',`${a} – ${b}`);return}
  if(!mp){toast(p===1?x('pass'):x('opass'));p=3-p}
  G.turn=p===1?'me':'ai';G.busy=p===2;render();if(p===2)BX.later(()=>REV.ai(),700);else autoHint()},
 ai(){let sk=BX.skill();if(G.dumb){sk=0;G.dumb=0}const m=pick(G.b,2,sk);G.busy=false;if(m)REV.go(m,2);else REV.next(1)},
 best(){const m=pick(G.b,1,2);G.hintMove=m&&m.i;render();return m&&{id:'r'+m.i}},
 master(){const m=pick(G.b,1,3);if(m){BX.snap();REV.go(m,1)}},
 bot(){const m=pick(G.b,1,1);if(m)REV.go(m,1)},
 render(){const b=$('board'),mt=REV.myTurn();const L=new Set(mt?legal(G.b,G.pvp&&G.turn==='ai'?2:1).map(m=>m.i):[]),F=new Set(G.flip);
  let h=`<div class="bgrid rev" style="grid-template-columns:repeat(8,minmax(0,1fr));--gap:3px">`;
  for(let i=0;i<64;i++){const v=G.b[i];h+=`<button class="bcell${L.has(i)?' rcan':''}${G.hintMove===i?' hinted':''}${G.last===i?' last':''}" data-i="${i}" ${mt&&L.has(i)?'':'disabled'}>${v?`<span class="rpc ${v===1?'bk':'wh'}${F.has(i)?' flip':''}${G.last===i?' new':''}"></span>`:''}</button>`}
  b.innerHTML=h+'</div>';b.querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>REV.tap(+e.dataset.i));
  BX.score(`⚫ ${G.myPts}`,`⚪ ${G.aiPts}`);BX.acts('');BX.turn(G.over?'':mt?t('q_turn'):t('q_wait'))}
};
MODES.reversi=REV;
const s=document.createElement('style');s.textContent=`
.rev{background:linear-gradient(160deg,#1F8A52,#146B3E);box-shadow:inset 0 0 0 4px #0D4A2A,0 8px 0 #0B3D22,0 14px 24px rgba(0,0,0,.4)}
.rev .bcell{background:radial-gradient(circle at 50% 40%,#2FA266,#1E8550);border-radius:6px;box-shadow:inset 0 -2px 0 rgba(0,0,0,.2)}
.rev .bcell.rcan::before{content:"";width:28%;height:28%;border-radius:50%;background:rgba(0,0,0,.25)}
.rpc{width:84%;height:84%;border-radius:50%;transition:background .3s}
.rpc.bk{background:radial-gradient(circle at 35% 30%,#5A5A5A,#111 60%);box-shadow:inset 0 -4px 0 #000,0 3px 4px rgba(0,0,0,.5)}
.rpc.wh{background:radial-gradient(circle at 35% 30%,#FFF,#E2E2E2 60%,#BDBDBD);box-shadow:inset 0 -4px 0 #A8A8A8,0 3px 4px rgba(0,0,0,.45)}
.rpc.flip{animation:rflip .5s ease}@keyframes rflip{0%{transform:rotateY(0)}50%{transform:rotateY(90deg) scale(1.1)}100%{transform:rotateY(0)}}
.rpc.new{animation:pcIn .3s ease}`;document.head.appendChild(s);
})();
