/* Damas españolas contra el búho */
'use strict';
(function(){
const D={
es:{h:["Tus fichas son las blancas. Se mueven en diagonal hacia delante, una casilla.","Para comer, salta por encima de una ficha del búho a la casilla vacía de detrás. Es obligatorio comer, y hay que comer el mayor número posible.","Si llegas al fondo, tu ficha se corona y se convierte en dama: anda en diagonal todo lo que quiera.","Gana quien se quede con fichas o deje al otro sin poder mover."],s:"Come, corona y gana",must:"¡Hay que comer!",crown:"👑 ¡Dama!"},
en:{h:["You play white. Men move one square diagonally forward.","To capture, jump over an owl piece into the empty square beyond. Capturing is compulsory, and you must take the most pieces possible.","Reach the far row and your man is crowned a king: it moves any distance diagonally.","Win by taking all the owl's pieces or leaving it with no moves."],s:"Capture, crown and win",must:"You must capture!",crown:"👑 King!"},
pt:{h:["Você joga com as brancas. As peças andam uma casa na diagonal para a frente.","Para capturar, salte sobre uma peça da coruja para a casa vazia atrás. Capturar é obrigatório, e o máximo possível.","Chegando ao fundo, a peça vira dama: anda na diagonal quantas casas quiser.","Ganha quem capturar todas as peças ou deixar o outro sem jogadas."],s:"Capture, coroe e vença",must:"Tem que capturar!",crown:"👑 Dama!"},
it:{h:["Giochi con il bianco. Le pedine si muovono di una casella in diagonale in avanti.","Per mangiare salta una pedina del gufo atterrando sulla casella vuota dietro. Mangiare è obbligatorio, il più possibile.","Arrivando in fondo la pedina diventa dama: si muove in diagonale di quante caselle vuole.","Vince chi mangia tutto o lascia l'altro senza mosse."],s:"Mangia, fai dama e vinci",must:"Devi mangiare!",crown:"👑 Dama!"},
fr:{h:["Vous jouez les blancs. Les pions avancent d'une case en diagonale.","Pour prendre, sautez par-dessus un pion du hibou vers la case vide derrière. La prise est obligatoire, et au maximum.","Arrivé au fond, le pion devient dame : elle se déplace en diagonale aussi loin qu'elle veut.","Gagnez en prenant tous les pions ou en bloquant le hibou."],s:"Prenez, faites dame et gagnez",must:"Prise obligatoire !",crown:"👑 Dame !"},
de:{h:["Du spielst Weiß. Steine ziehen ein Feld diagonal nach vorne.","Zum Schlagen springst du über einen Eulenstein auf das freie Feld dahinter. Schlagen ist Pflicht, und zwar so viele wie möglich.","Erreichst du die letzte Reihe, wird dein Stein zur Dame: sie zieht beliebig weit diagonal.","Gewonnen hat, wer alle Steine schlägt oder den anderen blockiert."],s:"Schlagen, Dame werden, gewinnen",must:"Du musst schlagen!",crown:"👑 Dame!"},
nl:{h:["Jij speelt wit. Schijven gaan één veld schuin vooruit.","Slaan: spring over een schijf van de uil naar het lege veld erachter. Slaan is verplicht, en zoveel mogelijk.","Bereik je de overkant, dan wordt je schijf een dam: die gaat schuin zo ver hij wil.","Win door alle schijven te slaan of de uil vast te zetten."],s:"Slaan, dammen en winnen",must:"Je moet slaan!",crown:"👑 Dam!"},
pl:{h:["Grasz białymi. Pionki idą o jedno pole po skosie do przodu.","Bicie: przeskocz pionek sowy na wolne pole za nim. Bicie jest obowiązkowe i trzeba bić jak najwięcej.","Na ostatnim rzędzie pionek staje się damką: chodzi po skosie dowolnie daleko.","Wygrywa ten, kto zbije wszystkie pionki lub zablokuje przeciwnika."],s:"Bij, zdobądź damkę i wygraj",must:"Musisz bić!",crown:"👑 Damka!"},
ru:{h:["Вы играете белыми. Шашки ходят на одну клетку по диагонали вперёд.","Чтобы бить, перепрыгните через шашку совы на пустое поле за ней. Бить обязательно и как можно больше.","Дойдя до последнего ряда, шашка становится дамкой и ходит по диагонали на любое расстояние.","Побеждает тот, кто съест все шашки или лишит соперника ходов."],s:"Бейте, проходите в дамки и побеждайте",must:"Нужно бить!",crown:"👑 Дамка!"},
ja:{h:["あなたは白。コマはななめ前に1マス進みます。","フクロウのコマをとびこえて後ろの空きマスへ行くと取れます。取れるときは必ず、いちばん多く取る手を。","いちばん奥まで行くとキングになり、ななめにどこまでも動けます。","相手のコマを全部取るか、動けなくしたら勝ち。"],s:"取って、キングにして、勝とう",must:"取らなきゃダメ！",crown:"👑 キング！"},
ko:{h:["나는 흰색. 말은 대각선 앞으로 한 칸 움직여요.","부엉이 말을 뛰어넘어 뒤의 빈칸으로 가면 잡아요. 잡을 수 있으면 꼭, 가장 많이 잡아야 해요.","끝 줄에 닿으면 킹이 되어 대각선으로 멀리 움직여요.","말을 다 잡거나 상대를 못 움직이게 하면 이겨요."],s:"잡고, 킹 되고, 이기기",must:"잡아야 해요!",crown:"👑 킹!"},
zh:{h:["你执白子。棋子斜向前走一格。","跳过猫头鹰的棋子落到后面的空格就能吃掉它。能吃必须吃，而且要吃最多的。","走到底线就升为王，可以斜着走任意格。","吃光对方的棋子或让对方无路可走就赢。"],s:"吃子、升王、获胜",must:"必须吃子！",crown:"👑 升王！"}};
const x=k=>BX.tx(D,k);
const N=8,dark=(r,c)=>(r+c)%2===1,on=(r,c)=>r>=0&&r<N&&c>=0&&c<N;
/* pieza: 1/2 = peón tuyo/búho, 3/4 = dama tuya/búho */
const own=(v,p)=>v===p||v===p+2,isK=v=>v>2,enemy=(v,p)=>v&&!own(v,p);
const FWD={1:-1,2:1};
function caps(b,p,r,c,v,taken){const out=[];const dirs=[[1,1],[1,-1],[-1,1],[-1,-1]];
  for(const [dr,dc] of dirs){if(!isK(v)){if(dr!==FWD[p])continue;const r1=r+dr,c1=c+dc,r2=r+2*dr,c2=c+2*dc;
     if(on(r2,c2)&&enemy(b[r1*N+c1],p)&&!taken.includes(r1*N+c1)&&!b[r2*N+c2]){const t2=taken.concat([r1*N+c1]);const more=caps(b,p,r2,c2,v,t2);if(more.length)more.forEach(m=>out.push([[r2,c2]].concat(m.path).length?{path:[[r2,c2]].concat(m.path),take:m.take}:m));else out.push({path:[[r2,c2]],take:t2})}}
   else{let rr=r+dr,cc=c+dc;while(on(rr,cc)&&!b[rr*N+cc]){rr+=dr;cc+=dc}
     if(on(rr,cc)&&enemy(b[rr*N+cc],p)&&!taken.includes(rr*N+cc)){const ei=rr*N+cc;let lr=rr+dr,lc=cc+dc;while(on(lr,lc)&&!b[lr*N+lc]){const t2=taken.concat([ei]);const more=caps(b,p,lr,lc,v,t2);if(more.length)more.forEach(m=>out.push({path:[[lr,lc]].concat(m.path),take:m.take}));else out.push({path:[[lr,lc]],take:t2});lr+=dr;lc+=dc}}}}
  return out}
function moves(b,p){let cap=[],sim=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++){const v=b[r*N+c];if(!own(v,p))continue;
   // al calcular capturas la pieza ya no ocupa su casilla
   b[r*N+c]=0;caps(b,p,r,c,v,[]).forEach(m=>cap.push({from:[r,c],to:m.path[m.path.length-1],path:m.path,take:m.take}));b[r*N+c]=v;
   if(!isK(v)){for(const dc of [1,-1]){const r1=r+FWD[p],c1=c+dc;if(on(r1,c1)&&!b[r1*N+c1])sim.push({from:[r,c],to:[r1,c1],path:[[r1,c1]],take:[]})}}
   else for(const [dr,dc] of [[1,1],[1,-1],[-1,1],[-1,-1]]){let rr=r+dr,cc=c+dc;while(on(rr,cc)&&!b[rr*N+cc]){sim.push({from:[r,c],to:[rr,cc],path:[[rr,cc]],take:[]});rr+=dr;cc+=dc}}}
  if(cap.length){const mx=Math.max(...cap.map(m=>m.take.length));return cap.filter(m=>m.take.length===mx)}return sim}
function apply(b,m){const [fr,fc]=m.from,[tr,tc]=m.to;let v=b[fr*N+fc];b[fr*N+fc]=0;m.take.forEach(i=>b[i]=0);
  if(v===1&&tr===0)v=3;if(v===2&&tr===N-1)v=4;b[tr*N+tc]=v;return b}
function evalB(b,p){let s=0;for(let i=0;i<64;i++){const v=b[i];if(!v)continue;const r=Math.floor(i/N);let w=isK(v)?3.2:1+(v===1?(7-r):r)*.04;if((i%8===0||i%8===7))w+=.05;s+=own(v,p)?w:-w}return s}
function search(b,p,d,a,bb){const ms=moves(b,p);if(!ms.length)return -999;if(d===0)return evalB(b,p);let best=-1e9;
  for(const m of ms){const nb=apply(b.slice(),m);const v=-search(nb,3-p,d-1,-bb,-a);if(v>best)best=v;if(best>a)a=best;if(a>=bb)break}return best}
function pick(b,p,sk){const ms=moves(b,p);if(!ms.length)return null;if(ms.length===1)return ms[0];if(sk===0&&Math.random()<.5)return BX.rnd(ms);
  const d=[1,3,4,5][sk];let bm=ms[0],bv=-1e9;for(const m of BX.shuffle(ms)){const v=-search(apply(b.slice(),m),3-p,d-1,-1e9,1e9);if(v>bv){bv=v;bm=m}}return bm}
const cnt=(b,p)=>b.filter(v=>own(v,p)).length;
const DAM={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){const b=Array(64).fill(0);for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(dark(r,c)){if(r<3)b[r*N+c]=2;else if(r>4)b[r*N+c]=1}
  G={mode:'damas',b,turn:'me',myPts:0,aiPts:0,daily:!!daily,over:false,busy:false,hintsUsed:0,sel:null,last:null,moves:0};renderPlay();say(t('o_start_you'));autoHint()},
 myTurn:()=>!G.over&&!G.busy&&G.turn==='me',
 tap(r,c){if(!DAM.myTurn())return;const P=(G.pvp&&G.turn==='ai'?2:1);const ms=moves(G.b,P);const i=r*N+c;
  if(own(G.b[i],P)){if(ms.some(m=>m.from[0]===r&&m.from[1]===c)){G.sel=[r,c];BX.pick()}else if(ms.length&&ms[0].take.length){toast(x('must'));sfx('bad')}render();return}
  if(G.sel){const m=ms.find(m=>m.from[0]===G.sel[0]&&m.from[1]===G.sel[1]&&m.to[0]===r&&m.to[1]===c);if(m){BX.snap();DAM.go(m,P)}}},
 go(m,p){const before=G.b[m.from[0]*N+m.from[1]];G.b=apply(G.b,m);G.last={from:m.from,to:m.to,take:m.take};G.sel=null;G.hintMove=null;G.moves++;sfx(m.take.length?'win':'ok');if(p===1)vib();
  const after=G.b[m.to[0]*N+m.to[1]];if(!isK(before)&&isK(after)){BX.pop('👑');say(p===1?x('crown'):'👑🦉')}
  if(m.take.length){if(p===1){owlReact('oh');if(m.take.length>1)say(BX.rnd(t('o_yours')))}else{owlReact('yay');say(BX.rnd(t('o_mine')))}}
  G.myPts=12-cnt(G.b,2);G.aiPts=12-cnt(G.b,1);
  const q=3-p;if(!cnt(G.b,q)||!moves(G.b,q).length){render();if(p===1){BX.pop('🏆');BX.finish('win',`${t('you')} ⚪ ${cnt(G.b,1)} – ${cnt(G.b,2)} 🟤 🦉`,cnt(G.b,1)>=8?3:cnt(G.b,1)>=4?2:1)}else BX.finish('lose',`🦉 🟤 ${cnt(G.b,2)} – ${cnt(G.b,1)} ⚪`);return}
  if(G.moves>160){render();BX.finish('tie','⚪ = 🟤');return}
  G.turn=p===1?'ai':'me';G.busy=G.turn==='ai';render();if(G.turn==='ai')BX.later(()=>DAM.ai(),650);else autoHint()},
 ai(){let sk=BX.skill();if(G.dumb){sk=0;G.dumb=0}const m=pick(G.b,2,sk);G.busy=false;if(!m)return;DAM.go(m,2)},
 best(){const m=pick(G.b,1,2);G.hintMove=m;render();return m&&{id:'d'}},
 master(){const m=pick(G.b,1,3);if(m){BX.snap();DAM.go(m,1)}},
 bot(){const m=pick(G.b,1,1);if(m)DAM.go(m,1)},
 render(){const b=$('board'),mt=DAM.myTurn();const ms=mt?moves(G.b,(G.pvp&&G.turn==='ai'?2:1)):[];
  const can=new Set(ms.map(m=>m.from[0]*N+m.from[1]));const dest=new Set(G.sel?ms.filter(m=>m.from[0]===G.sel[0]&&m.from[1]===G.sel[1]).map(m=>m.to[0]*N+m.to[1]):[]);
  const L=G.last,hm=G.hintMove;let h=`<div class="bgrid dam" style="grid-template-columns:repeat(8,minmax(0,1fr));--gap:0px">`;
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const i=r*N+c,v=G.b[i],dk=dark(r,c);
   const cls=['bcell',dk?'dk':'lt'];if(can.has(i)&&!G.sel)cls.push('can');if(G.sel&&G.sel[0]===r&&G.sel[1]===c)cls.push('sel');if(dest.has(i))cls.push('dest');
   if(L&&((L.from[0]===r&&L.from[1]===c)||(L.to[0]===r&&L.to[1]===c)))cls.push('last');if(hm&&((!G.sel&&hm.from[0]===r&&hm.from[1]===c)||(G.sel&&hm.to[0]===r&&hm.to[1]===c&&hm.from[0]===G.sel[0]&&hm.from[1]===G.sel[1])))cls.push('hinted');
   h+=`<button class="${cls.join(' ')}" data-r="${r}" data-c="${c}" ${dk&&mt?'':'disabled'}>${v?`<span class="dpc ${own(v,1)?'w':'b'}${isK(v)?' k':''}${L&&L.to[0]===r&&L.to[1]===c?' moved':''}"></span>`:''}</button>`}
  b.innerHTML=h+'</div>';b.querySelectorAll('[data-r]').forEach(e=>e.onclick=()=>DAM.tap(+e.dataset.r,+e.dataset.c));
  BX.score(`⚪ ${cnt(G.b,1)}`,`🟤 ${cnt(G.b,2)}`,ms.length&&ms[0].take.length?'⚔️':'');BX.acts('');BX.turn(G.over?'':mt?(ms.length&&ms[0].take.length?x('must'):t('q_turn')):t('q_wait'))}
};
MODES.damas=DAM;
const s=document.createElement('style');s.textContent=`
.dam{background:#5A3214;padding:10px;border-radius:14px;box-shadow:inset 0 0 0 3px #3A1F0B,0 8px 0 #3A1F0B,0 14px 24px rgba(0,0,0,.4);gap:0}
.dam .bcell{border-radius:0}.dam .bcell.lt{background:linear-gradient(135deg,#F3DDB3,#E6C898)}.dam .bcell.dk{background:linear-gradient(135deg,#9C6233,#7E4A22)}
.dam .bcell.dest::before{content:"";width:34%;height:34%;border-radius:50%;background:rgba(255,229,138,.85);box-shadow:0 0 10px #FFE58A}
.dam .bcell.can{box-shadow:inset 0 0 0 3px #FFE58A}.dam .bcell.sel{box-shadow:inset 0 0 0 4px #7CE0A0}
.dam .bcell.last{box-shadow:inset 0 0 0 3px rgba(255,255,255,.4)}
.dpc{width:80%;height:80%;border-radius:50%;position:relative;transition:transform .2s}
.dpc.w{background:radial-gradient(circle at 35% 30%,#FFFFFF,#F1E9D8 55%,#CFC3A8);box-shadow:inset 0 -5px 0 #BDB092,0 4px 5px rgba(0,0,0,.45)}
.dpc.b{background:radial-gradient(circle at 35% 30%,#8A6048,#4A2C1C 60%,#2A170D);box-shadow:inset 0 -5px 0 #1C0F08,0 4px 5px rgba(0,0,0,.5)}
.dpc::before{content:"";position:absolute;inset:20%;border-radius:50%;border:2px solid rgba(0,0,0,.12)}.dpc.b::before{border-color:rgba(255,255,255,.12)}
.dpc.k::after{content:"👑";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:min(4.5vw,22px)}
.dpc.moved{animation:pcIn .35s ease}`;document.head.appendChild(s);
})();
