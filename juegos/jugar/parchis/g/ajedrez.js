/* Ajedrez contra el búho */
'use strict';
(function(){
const D={
es:{h:["Tú llevas las blancas. Toca una pieza y después la casilla a la que quieres moverla: se marcan los movimientos posibles.","El objetivo es dar jaque mate: atacar al rey del búho sin que pueda escapar.","Se pueden hacer enroque, captura al paso y, al llegar al final, el peón se convierte en dama."],s:"El rey de los juegos",check:"¡Jaque!",mate:"¡Jaque mate!",stale:"Rey ahogado: tablas",draw:"Tablas"},
en:{h:["You play white. Tap a piece and then the square to move it to: possible moves are highlighted.","The goal is checkmate: attack the owl's king so it cannot escape.","Castling, en passant and promotion (to a queen) are all allowed."],s:"The king of games",check:"Check!",mate:"Checkmate!",stale:"Stalemate: draw",draw:"Draw"},
pt:{h:["Você joga com as brancas. Toque numa peça e depois na casa de destino: os movimentos possíveis ficam marcados.","O objetivo é o xeque-mate: atacar o rei da coruja sem que ele possa escapar.","Valem o roque, a captura en passant e a promoção do peão a dama."],s:"O rei dos jogos",check:"Xeque!",mate:"Xeque-mate!",stale:"Afogado: empate",draw:"Empate"},
it:{h:["Giochi con il bianco. Tocca un pezzo e poi la casella di arrivo: le mosse possibili sono evidenziate.","L'obiettivo è lo scacco matto: attaccare il re del gufo senza via di fuga.","Sono ammessi arrocco, presa en passant e promozione a donna."],s:"Il re dei giochi",check:"Scacco!",mate:"Scacco matto!",stale:"Stallo: patta",draw:"Patta"},
fr:{h:["Vous jouez les blancs. Touchez une pièce puis la case d'arrivée : les coups possibles sont marqués.","Le but est de faire échec et mat : attaquer le roi du hibou sans qu'il puisse s'échapper.","Roque, prise en passant et promotion en dame sont permis."],s:"Le roi des jeux",check:"Échec !",mate:"Échec et mat !",stale:"Pat : nulle",draw:"Nulle"},
de:{h:["Du spielst Weiß. Tippe auf eine Figur und dann auf das Zielfeld: mögliche Züge werden markiert.","Ziel ist Schachmatt: den König der Eule angreifen, ohne dass er entkommen kann.","Rochade, en passant und Umwandlung zur Dame sind erlaubt."],s:"Das königliche Spiel",check:"Schach!",mate:"Schachmatt!",stale:"Patt: remis",draw:"Remis"},
nl:{h:["Jij speelt wit. Tik op een stuk en daarna op het doelveld: mogelijke zetten worden gemarkeerd.","Het doel is schaakmat: de koning van de uil aanvallen zonder ontsnapping.","Rokeren, en passant en promotie tot dame mogen allemaal."],s:"Het koninklijke spel",check:"Schaak!",mate:"Schaakmat!",stale:"Pat: remise",draw:"Remise"},
pl:{h:["Grasz białymi. Dotknij figury, a potem pola docelowego: możliwe ruchy są zaznaczone.","Celem jest mat: zaatakować króla sowy tak, by nie mógł uciec.","Dozwolone są roszada, bicie w przelocie i promocja na hetmana."],s:"Król gier",check:"Szach!",mate:"Szach mat!",stale:"Pat: remis",draw:"Remis"},
ru:{h:["Вы играете белыми. Нажмите на фигуру, затем на клетку: возможные ходы подсвечены.","Цель — мат: атаковать короля совы так, чтобы ему некуда было уйти.","Можно делать рокировку, взятие на проходе и превращение пешки в ферзя."],s:"Король игр",check:"Шах!",mate:"Мат!",stale:"Пат: ничья",draw:"Ничья"},
ja:{h:["あなたは白。駒をタップしてから動かす先をタップ。動けるマスが光ります。","目的はチェックメイト：フクロウのキングを逃げられないように攻めること。","キャスリング、アンパッサン、クイーンへの昇格もできます。"],s:"ゲームの王様",check:"チェック！",mate:"チェックメイト！",stale:"ステイルメイト：引き分け",draw:"引き分け"},
ko:{h:["나는 흰색. 말을 누른 다음 갈 칸을 누르세요. 갈 수 있는 칸이 표시돼요.","목표는 체크메이트: 부엉이의 킹이 도망칠 수 없게 공격하기.","캐슬링, 앙파상, 퀸 승진이 가능해요."],s:"게임의 왕",check:"체크!",mate:"체크메이트!",stale:"스테일메이트: 무승부",draw:"무승부"},
zh:{h:["你执白。先点棋子，再点要去的格子，可走的位置会亮起。","目标是将死：攻击猫头鹰的王，让它无处可逃。","可以王车易位、吃过路兵，兵走到底会升变为后。"],s:"棋中之王",check:"将军！",mate:"将死！",stale:"逼和：平局",draw:"平局"}};
const x=k=>BX.tx(D,k);
/* tablero 0..63 (0 = a8). Piezas: mayúscula blancas (tú), minúscula negras (búho) */
const GL={K:'♚',Q:'♛',R:'♜',B:'♝',N:'♞',P:'♟'};
const VAL={P:100,N:320,B:330,R:500,Q:900,K:0};
const PST={P:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
N:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
B:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
R:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
Q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
K:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20]};
const isW=p=>p&&p===p.toUpperCase(),col=p=>p?(isW(p)?'w':'b'):null;
const rc=i=>[i>>3,i&7],ix=(r,c)=>r*8+c,on=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
function initPos(){const b=Array(64).fill('');const back='RNBQKBNR'.split('');for(let c=0;c<8;c++){b[c]=back[c].toLowerCase();b[8+c]='p';b[48+c]='P';b[56+c]=back[c]}return {b,turn:'w',cas:'KQkq',ep:-1}}
function attacked(b,sq,by){const [r,c]=rc(sq);
  const pd=by==='w'?1:-1;for(const dc of [-1,1]){const rr=r+pd,cc=c+dc;if(on(rr,cc)&&b[ix(rr,cc)]===(by==='w'?'P':'p'))return true}
  for(const [dr,dc] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]){const rr=r+dr,cc=c+dc;if(on(rr,cc)&&b[ix(rr,cc)]===(by==='w'?'N':'n'))return true}
  for(const [dr,dc] of [[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]]){let rr=r+dr,cc=c+dc,k=1;while(on(rr,cc)){const p=b[ix(rr,cc)];if(p){if(col(p)===by){const u=p.toUpperCase();if(u==='Q'||(u==='K'&&k===1)||(u==='B'&&dr&&dc)||(u==='R'&&(!dr||!dc)))return true}break}rr+=dr;cc+=dc;k++}}
  return false}
function pseudo(s){const {b,turn}=s,out=[];const me=turn,opp=me==='w'?'b':'w';
  for(let i=0;i<64;i++){const p=b[i];if(!p||col(p)!==me)continue;const u=p.toUpperCase(),[r,c]=rc(i);
   if(u==='P'){const d=me==='w'?-1:1,start=me==='w'?6:1,last=me==='w'?0:7;const f=ix(r+d,c);
    if(on(r+d,c)&&!b[f]){out.push({f:i,t:f,pr:r+d===last?'Q':null});if(r===start&&!b[ix(r+2*d,c)])out.push({f:i,t:ix(r+2*d,c),dbl:1})}
    for(const dc of [-1,1]){const rr=r+d,cc=c+dc;if(!on(rr,cc))continue;const t=ix(rr,cc);if(b[t]&&col(b[t])===opp)out.push({f:i,t,pr:rr===last?'Q':null});else if(t===s.ep)out.push({f:i,t,ep:1})}}
   else if(u==='N'||u==='K'){const D=u==='N'?[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]:[[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
    for(const [dr,dc] of D){const rr=r+dr,cc=c+dc;if(!on(rr,cc))continue;const t=ix(rr,cc);if(!b[t]||col(b[t])===opp)out.push({f:i,t})}
    if(u==='K'){const rk=me==='w'?7:0;if(i===ix(rk,4)&&!attacked(b,i,opp)){
      if(s.cas.includes(me==='w'?'K':'k')&&!b[ix(rk,5)]&&!b[ix(rk,6)]&&!attacked(b,ix(rk,5),opp)&&!attacked(b,ix(rk,6),opp))out.push({f:i,t:ix(rk,6),cs:'k'});
      if(s.cas.includes(me==='w'?'Q':'q')&&!b[ix(rk,3)]&&!b[ix(rk,2)]&&!b[ix(rk,1)]&&!attacked(b,ix(rk,3),opp)&&!attacked(b,ix(rk,2),opp))out.push({f:i,t:ix(rk,2),cs:'q'})}}}
   else{const D=u==='B'?[[1,1],[1,-1],[-1,1],[-1,-1]]:u==='R'?[[1,0],[-1,0],[0,1],[0,-1]]:[[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
    for(const [dr,dc] of D){let rr=r+dr,cc=c+dc;while(on(rr,cc)){const t=ix(rr,cc);if(b[t]){if(col(b[t])===opp)out.push({f:i,t});break}out.push({f:i,t});rr+=dr;cc+=dc}}}}
  return out}
function make(s,m){const b=s.b.slice();const p=b[m.f];let cas=s.cas,ep=-1;b[m.t]=m.pr?(s.turn==='w'?m.pr:m.pr.toLowerCase()):p;b[m.f]='';
  if(m.ep){const [r,c]=rc(m.t);b[ix(r+(s.turn==='w'?1:-1),c)]=''}
  if(m.dbl)ep=(m.f+m.t)>>1;
  if(m.cs){const rk=s.turn==='w'?7:0;if(m.cs==='k'){b[ix(rk,5)]=b[ix(rk,7)];b[ix(rk,7)]=''}else{b[ix(rk,3)]=b[ix(rk,0)];b[ix(rk,0)]=''}}
  if(p==='K')cas=cas.replace(/[KQ]/g,'');if(p==='k')cas=cas.replace(/[kq]/g,'');
  [[63,'K'],[56,'Q'],[7,'k'],[0,'q']].forEach(([sq,f])=>{if(m.f===sq||m.t===sq)cas=cas.replace(f,'')});
  return {b,turn:s.turn==='w'?'b':'w',cas,ep}}
const kingSq=(b,c)=>b.indexOf(c==='w'?'K':'k');
function legal(s){return pseudo(s).filter(m=>{const n=make(s,m);return !attacked(n.b,kingSq(n.b,s.turn),n.turn)})}
const inCheck=s=>attacked(s.b,kingSq(s.b,s.turn),s.turn==='w'?'b':'w');
function evalS(s){let v=0;for(let i=0;i<64;i++){const p=s.b[i];if(!p)continue;const u=p.toUpperCase();const pst=PST[u][isW(p)?i:(7-(i>>3))*8+(i&7)];v+=(isW(p)?1:-1)*(VAL[u]+pst)}return s.turn==='w'?v:-v}
function order(s,ms){return ms.map(m=>{const cap=s.b[m.t];return {m,o:(cap?VAL[cap.toUpperCase()]*10-VAL[s.b[m.f].toUpperCase()]:0)+(m.pr?800:0)}}).sort((a,b)=>b.o-a.o).map(o=>o.m)}
let NODES=0;
function qs(s,a,b,d){NODES++;const st=evalS(s);if(st>=b)return b;if(a<st)a=st;if(d<=0||NODES>60000)return a;const ms=order(s,legal(s).filter(m=>s.b[m.t]||m.ep||m.pr));
  for(const m of ms){const v=-qs(make(s,m),-b,-a,d-1);if(v>=b)return b;if(v>a)a=v}return a}
function ab(s,d,a,b){NODES++;const ms=legal(s);if(!ms.length)return inCheck(s)?-100000-d:0;if(d===0)return qs(s,a,b,3);
  for(const m of order(s,ms)){const v=-ab(make(s,m),d-1,-b,-a);if(v>=b)return b;if(v>a)a=v}return a}
function pick(s,sk){const ms=legal(s);if(!ms.length)return null;if(sk===0&&Math.random()<.4)return BX.rnd(ms);NODES=0;const d=[1,2,3,3][sk];let bm=ms[0],bv=-1e9;
  for(const m of order(s,BX.shuffle(ms))){const v=-ab(make(s,m),d-1,-1e9,-bv)+(sk<2?Math.random()*30:0);if(v>bv){bv=v;bm=m}}return bm}
const AJ={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){G={mode:'ajedrez',s:initPos(),sel:null,last:null,ply:0,daily:!!daily,over:false,busy:false,hintsUsed:0,myPts:0,aiPts:0,capW:[],capB:[]};renderPlay();say(t('o_start_you'));autoHint()},
 myTurn:()=>!G.over&&!G.busy&&G.s.turn==='w',
 tap(i){if(!AJ.myTurn())return;const p=G.s.b[i];const ms=legal(G.s);
  if(p&&(G.s.turn==='w'?isW(p):!isW(p))){if(ms.some(m=>m.f===i)){G.sel=i;BX.pick()}render();return}
  if(G.sel!==null){const m=ms.find(m=>m.f===G.sel&&m.t===i);if(m){BX.snap();AJ.go(m)}}},
 go(m){const s=G.s;const cap=s.b[m.t]||(m.ep?(s.turn==='w'?'p':'P'):'');if(cap)(isW(cap)?G.capB:G.capW).push(cap);
  G.s=make(s,m);G.last=m;G.sel=null;G.hintMove=null;G.ply++;sfx(cap?'win':'ok');if(s.turn==='w')vib();
  if(cap){if(s.turn==='w'){owlReact('oh');if(VAL[cap.toUpperCase()]>=320)say(BX.rnd(t('o_yours')))}else{owlReact('yay');if(VAL[cap.toUpperCase()]>=320)say(BX.rnd(t('o_mine')))}}
  const mat=G.capW.reduce((a,p)=>a+VAL[p.toUpperCase()],0)/100,mbt=G.capB.reduce((a,p)=>a+VAL[p.toUpperCase()],0)/100;G.myPts=mat;G.aiPts=mbt;
  const ms=legal(G.s),chk=inCheck(G.s);
  if(chk&&ms.length)BX.snd('check',null,.18);
  if(!ms.length){render();if(chk){if(G.s.turn==='b'){BX.pop('👑');say('😵');BX.finish('win',`${x('mate')} ${t('you')} ♔`,G.ply<60?3:G.ply<100?2:1)}else{BX.owl('yay',x('mate'));BX.finish('lose',`🦉 ${x('mate')}`)}}else BX.finish('tie',x('stale'));return}
  if(G.ply>=240||G.s.b.filter(Boolean).length===2){render();BX.finish('tie',x('draw'));return}
  if(chk){BX.pop('⚠️');if(G.s.turn==='b')say(x('check'));else toast(x('check'))}
  G.busy=G.s.turn==='b';render();if(G.busy)BX.later(()=>AJ.ai(),500);else autoHint()},
 ai(){let sk=BX.skill();if(G.dumb){sk=0;G.dumb=0}const m=pick(G.s,sk);G.busy=false;if(m)AJ.go(m)},
 best(){const m=pick(G.s,2);G.hintMove=m;render();return m&&{id:'a'}},
 master(){const m=pick(G.s,3);if(m){BX.snap();AJ.go(m)}},
 bot(){const m=pick(G.s,0);if(m)AJ.go(m)},
 render(){const b=$('board'),mt=AJ.myTurn();const ms=mt?legal(G.s):[];const can=new Set(ms.map(m=>m.f));const dst=new Set(G.sel!==null?ms.filter(m=>m.f===G.sel).map(m=>m.t):[]);
  const L=G.last,hm=G.hintMove,chk=inCheck(G.s)?kingSq(G.s.b,G.s.turn):-1;
  let h=`<div class="bgrid chs" style="grid-template-columns:repeat(8,minmax(0,1fr));--gap:0px">`;
  for(let i=0;i<64;i++){const [r,c]=rc(i),p=G.s.b[i];const cls=['bcell',(r+c)%2?'dk':'lt'];
   if(G.sel===i)cls.push('sel');if(dst.has(i))cls.push(p?'capt':'dest');if(L&&(L.f===i||L.t===i))cls.push('last');if(chk===i)cls.push('chk');
   if(hm&&((G.sel===null&&hm.f===i)||(G.sel===hm.f&&hm.t===i)))cls.push('hinted');if(can.has(i)&&G.sel===null&&lvl()<=2)cls.push('canm');
   h+=`<button class="${cls.join(' ')}" data-i="${i}" ${mt?'':'disabled'}>${c===0?`<em class="crd r">${8-r}</em>`:''}${r===7?`<em class="crd f">${'abcdefgh'[c]}</em>`:''}${p?`<span class="chp ${isW(p)?'w':'b'}${L&&L.t===i?' mv':''}">${GL[p.toUpperCase()]}&#xFE0E;</span>`:''}</button>`}
  b.innerHTML=h+'</div>';b.querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>AJ.tap(+e.dataset.i));
  const capS=a=>a.map(p=>GL[p.toUpperCase()]).join('');
  BX.score(`<span class="capr">${capS(G.capW)}</span>`,`<span class="capr">${capS(G.capB)}</span>`);BX.acts('');BX.turn(G.over?'':mt?(inCheck(G.s)?x('check'):t('q_turn')):t('q_wait'))}
};
MODES.ajedrez=AJ;
const s=document.createElement('style');s.textContent=`
.chs{background:#4A2C16;padding:8px;border-radius:12px;box-shadow:inset 0 0 0 3px #2E1A0B,0 8px 0 #2E1A0B,0 14px 24px rgba(0,0,0,.4)}
.chs .bcell{border-radius:0}.chs .bcell.lt{background:#F0D9B5}.chs .bcell.dk{background:#B58863}
.chs .bcell.sel{box-shadow:inset 0 0 0 4px #7CE0A0}.chs .bcell.last{background-image:linear-gradient(rgba(255,230,80,.45),rgba(255,230,80,.45))}
.chs .bcell.dest::before{content:"";width:30%;height:30%;border-radius:50%;background:rgba(20,60,20,.35)}
.chs .bcell.capt{box-shadow:inset 0 0 0 4px rgba(220,40,40,.65)}.chs .bcell.chk{background:radial-gradient(circle,#FF5A5A,#C0392B 70%)}
.chs .bcell.canm{box-shadow:inset 0 0 0 2px rgba(255,229,138,.9)}
.chp{font-family:"Segoe UI Symbol","DejaVu Sans","Noto Sans Symbols2",serif;font-size:min(9vw,5.6vh,50px);line-height:1;transition:transform .2s}
.chp.w{color:#FFFFFF;text-shadow:0 0 1px #000,0 0 1px #000,1px 1px 0 #333,-1px -1px 0 #333,1px -1px 0 #333,-1px 1px 0 #333,0 4px 4px rgba(0,0,0,.45)}
.chp.b{color:#1E1410;text-shadow:0 0 1px #000,0 1px 0 #6B4A30,0 4px 4px rgba(0,0,0,.45)}
.chp.mv{animation:pcIn .3s ease}
.crd{position:absolute;font-style:normal;font-size:min(2.4vw,11px);font-weight:800;opacity:.6;color:#3A2410}.crd.r{left:2px;top:1px}.crd.f{right:3px;bottom:1px}
.capr{font-family:"Segoe UI Symbol","DejaVu Sans",serif;font-size:.85em;letter-spacing:-2px;font-weight:400}`;document.head.appendChild(s);
})();
