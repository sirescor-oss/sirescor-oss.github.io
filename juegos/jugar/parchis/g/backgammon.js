/* Backgammon contra el búho */
'use strict';
(function(){
const D={
es:{h:["Tus fichas son las blancas y van de la casilla 24 a la 1; las del búho, al revés. Tira los dados y mueve tantas casillas como marquen.","No puedes caer donde el búho tenga 2 o más fichas. Si caes sobre una ficha suya sola, la mandas a la barra y tendrá que volver a entrar.","Con un doble mueves cuatro veces. Cuando todas tus fichas estén en tu casa (1 a 6), empiezas a sacarlas. Gana quien saque antes sus 15 fichas."],s:"El juego de los dados más antiguo",roll:"🎲 Tirar dados",pick:"Toca una ficha para moverla",dest:"Toca adónde moverla",off:"Sacar",none:"No puedes mover: pasas",hit:"¡A la barra!",bar:"Barra"},
en:{h:["You play white, moving from point 24 down to 1; the owl moves the other way. Roll the dice and move that many points.","You can't land where the owl has 2 or more checkers. Land on a single owl checker to send it to the bar.","Doubles give four moves. When all your checkers are home (1–6) you start bearing off. First to bear off all 15 wins."],s:"The oldest dice game",roll:"🎲 Roll dice",pick:"Tap a checker to move it",dest:"Tap where to move it",off:"Bear off",none:"No moves: you pass",hit:"To the bar!",bar:"Bar"},
pt:{h:["Você joga com as brancas, da casa 24 para a 1; a coruja ao contrário. Jogue os dados e mova o que marcarem.","Não pode parar onde a coruja tem 2 ou mais peças. Parando numa peça sozinha, ela vai para a barra.","Dupla dá quatro movimentos. Com todas as peças em casa (1 a 6) você começa a retirá-las. Ganha quem tirar as 15 primeiro."],s:"O jogo de dados mais antigo",roll:"🎲 Jogar dados",pick:"Toque numa peça para movê-la",dest:"Toque para onde movê-la",off:"Retirar",none:"Sem jogadas: você passa",hit:"Para a barra!",bar:"Barra"},
it:{h:["Giochi con il bianco, dalla punta 24 alla 1; il gufo al contrario. Tira i dadi e muovi di quanto indicano.","Non puoi fermarti dove il gufo ha 2 o più pedine. Se ne colpisci una sola, va sulla barra.","Con un doppio muovi quattro volte. Con tutte le pedine in casa (1-6) inizi a portarle fuori. Vince chi esce per primo con tutte e 15."],s:"Il gioco di dadi più antico",roll:"🎲 Tira i dadi",pick:"Tocca una pedina da muovere",dest:"Tocca dove muoverla",off:"Porta fuori",none:"Nessuna mossa: passi",hit:"Sulla barra!",bar:"Barra"},
fr:{h:["Vous jouez les blancs, de la case 24 vers la 1 ; le hibou dans l'autre sens. Lancez les dés et avancez d'autant.","Impossible de s'arrêter où le hibou a 2 pions ou plus. Sur un pion seul, vous l'envoyez sur la barre.","Un double donne quatre coups. Quand tous vos pions sont dans votre jan (1 à 6), vous les sortez. Le premier à sortir ses 15 pions gagne."],s:"Le plus ancien jeu de dés",roll:"🎲 Lancer les dés",pick:"Touchez un pion à déplacer",dest:"Touchez la destination",off:"Sortir",none:"Aucun coup : vous passez",hit:"Sur la barre !",bar:"Barre"},
de:{h:["Du spielst Weiß und ziehst von Feld 24 zu 1; die Eule umgekehrt. Würfle und zieh so viele Felder.","Wo die Eule 2 oder mehr Steine hat, darfst du nicht hin. Triffst du einen einzelnen Stein, muss er auf die Bar.","Ein Pasch gibt vier Züge. Sind alle deine Steine im Heimfeld (1–6), darfst du auswürfeln. Wer zuerst alle 15 draußen hat, gewinnt."],s:"Das älteste Würfelspiel",roll:"🎲 Würfeln",pick:"Tippe auf einen Stein",dest:"Tippe auf das Ziel",off:"Auswürfeln",none:"Kein Zug: du setzt aus",hit:"Auf die Bar!",bar:"Bar"},
nl:{h:["Jij speelt wit, van punt 24 naar 1; de uil andersom. Gooi de dobbelstenen en zet zoveel punten.","Waar de uil 2 of meer stukken heeft, mag je niet komen. Raak je één los stuk, dan gaat het naar de bar.","Dubbel geeft vier zetten. Staan al je stukken thuis (1–6), dan haal je ze eraf. Wie als eerste alle 15 eraf heeft, wint."],s:"Het oudste dobbelspel",roll:"🎲 Gooien",pick:"Tik op een stuk",dest:"Tik waarheen",off:"Eraf halen",none:"Geen zet: je past",hit:"Naar de bar!",bar:"Bar"},
pl:{h:["Grasz białymi, od pola 24 do 1; sowa odwrotnie. Rzuć kostkami i przesuń o tyle pól.","Nie możesz stanąć tam, gdzie sowa ma 2 lub więcej pionów. Trafiony pojedynczy pion idzie na bandę.","Dublet daje cztery ruchy. Gdy wszystkie piony są w domu (1–6), zaczynasz je wyprowadzać. Wygrywa ten, kto pierwszy wyprowadzi 15."],s:"Najstarsza gra w kości",roll:"🎲 Rzuć kośćmi",pick:"Dotknij piona",dest:"Dotknij celu",off:"Wyprowadź",none:"Brak ruchu: pasujesz",hit:"Na bandę!",bar:"Banda"},
ru:{h:["Вы играете белыми, от пункта 24 к 1; сова — наоборот. Бросьте кости и пройдите столько пунктов.","Нельзя вставать туда, где у совы 2 и больше фишек. Одиночную фишку можно сбить на бар.","Дубль даёт четыре хода. Когда все фишки дома (1–6), их выводят. Побеждает тот, кто первым выведет 15."],s:"Древнейшая игра в кости",roll:"🎲 Бросить кости",pick:"Нажмите на фишку",dest:"Нажмите, куда идти",off:"Вывести",none:"Ходов нет: пропуск",hit:"На бар!",bar:"Бар"},
ja:{h:["あなたは白で、24から1へ進みます。フクロウは逆向き。サイコロをふって出た数だけ進みます。","フクロウのコマが2つ以上ある所には止まれません。1つだけの所に止まるとバーへ送れます。","ゾロ目は4回動けます。全部のコマが自陣(1〜6)に入ったら上がりを始め、15個先に上げたら勝ち。"],s:"いちばん古いサイコロのゲーム",roll:"🎲 サイコロをふる",pick:"動かすコマをタップ",dest:"行き先をタップ",off:"上がる",none:"動けない：パス",hit:"バーへ！",bar:"バー"},
ko:{h:["나는 흰색으로 24번에서 1번으로, 부엉이는 반대로 가요. 주사위를 굴려 나온 만큼 움직여요.","부엉이 말이 2개 이상인 곳엔 못 멈춰요. 혼자 있는 말에 멈추면 바로 보내요.","더블이면 네 번 움직여요. 말이 모두 집(1~6)에 오면 빼내기 시작해 15개를 먼저 빼면 이겨요."],s:"가장 오래된 주사위 게임",roll:"🎲 주사위 굴리기",pick:"움직일 말을 누르세요",dest:"갈 곳을 누르세요",off:"빼내기",none:"움직일 수 없어요: 패스",hit:"바로!",bar:"바"},
zh:{h:["你执白子，从24点走向1点；猫头鹰方向相反。掷骰子，按点数移动。","猫头鹰有2枚或以上棋子的点不能停。停在它的单个棋子上就把它打到中间栏。","掷出对子可以走四次。所有棋子进入你的内盘（1-6）后开始移出，先移出15枚的人获胜。"],s:"最古老的骰子游戏",roll:"🎲 掷骰",pick:"点要移动的棋子",dest:"点要去的位置",off:"移出",none:"无法移动：跳过",hit:"打到中间栏！",bar:"中间栏"}};
const x=k=>BX.tx(D,k);
/* estado desde el punto de vista de quien mueve: pts[1..24] >0 propias, <0 rivales; bar[0]=propias en barra, bar[1]=rivales; off igual */
function flip(s){const pts=Array(25).fill(0);for(let i=1;i<=24;i++)pts[25-i]=-s.pts[i];return {pts,bar:[s.bar[1],s.bar[0]],off:[s.off[1],s.off[0]]}}
const clone=s=>({pts:s.pts.slice(),bar:s.bar.slice(),off:s.off.slice()});
function allHome(s){if(s.bar[0])return false;for(let i=7;i<=24;i++)if(s.pts[i]>0)return false;return true}
function single(s,d){const out=[];if(s.bar[0]){const t=25-d;if(s.pts[t]>=-1)out.push({f:25,t,d});return out}
  for(let f=1;f<=24;f++){if(s.pts[f]<=0)continue;const t=f-d;if(t>=1){if(s.pts[t]>=-1)out.push({f,t,d})}else if(allHome(s)){if(t===0)out.push({f,t:0,d});else{let hi=false;for(let k=f+1;k<=6;k++)if(s.pts[k]>0)hi=true;if(!hi)out.push({f,t:0,d})}}}
  return out}
function apply(s,m){const n=clone(s);if(m.f===25)n.bar[0]--;else n.pts[m.f]--;if(m.t===0)n.off[0]++;else{if(n.pts[m.t]===-1){n.pts[m.t]=0;n.bar[1]++;m.hit=true}n.pts[m.t]++}return n}
function seqs(s,dice){const res=[];const ds=dice[0]===dice[1]?[dice[0],dice[0],dice[0],dice[0]]:[dice[0],dice[1]];
  const rec=(st,rem,path)=>{let any=false;const tried=new Set(dice[0]===dice[1]?[rem[0]]:rem);for(const d of tried){if(!rem.includes(d))continue;for(const m of single(st,d)){any=true;const r2=rem.slice();r2.splice(r2.indexOf(d),1);rec(apply(st,{...m}),r2,path.concat([{...m}]))}}if(!any)res.push({path,st})};
  rec(s,ds,[]);const mx=Math.max(0,...res.map(r=>r.path.length));let ok=res.filter(r=>r.path.length===mx);
  if(mx===1&&dice[0]!==dice[1]){const big=Math.max(...dice);if(ok.some(r=>r.path[0].d===big))ok=ok.filter(r=>r.path[0].d===big)}return ok}
function evalS(s){let v=s.off[0]*12-s.off[1]*12;let pipA=s.bar[0]*25,pipB=s.bar[1]*25;for(let i=1;i<=24;i++){if(s.pts[i]>0)pipA+=s.pts[i]*i;if(s.pts[i]<0)pipB+=-s.pts[i]*(25-i)}v+=(pipB-pipA)*.6;
  for(let i=1;i<=24;i++){if(s.pts[i]===1){let threat=0;for(let j=i+1;j<=24;j++)if(s.pts[j]<0&&j-i<=12)threat++;v-=threat?(4+(25-i)*.15):.5}if(s.pts[i]>=2){v+=i<=6?3:1.5}}
  v+=s.bar[1]*6-s.bar[0]*6;return v}
function bestSeq(s,dice,sk){const ss=seqs(s,dice);if(!ss.length||!ss[0].path.length)return [];if(sk===0&&Math.random()<.5)return BX.rnd(ss).path;
  let bp=ss[0].path,bv=-1e9;for(const r of ss){const v=evalS(r.st)+(sk===1?Math.random()*6:0);if(v>bv){bv=v;bp=r.path}}return bp}
function init(){const pts=Array(25).fill(0);pts[24]=2;pts[13]=5;pts[8]=3;pts[6]=5;pts[1]=-2;pts[12]=-5;pts[17]=-3;pts[19]=-5;return {pts,bar:[0,0],off:[0,0]}}
const P2=()=>G.pvp&&G.turn==='ai';const cur=()=>P2()?flip(G.s):G.s;const cv=p=>P2()&&p>=1&&p<=24?25-p:p;
const roll2=()=>[1+Math.floor(Math.random()*6),1+Math.floor(Math.random()*6)];
const BG={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){G={mode:'backgammon',s:init(),turn:'me',phase:'roll',dice:[0,0],left:[],opts:[],sel:null,daily:!!daily,over:false,busy:false,hintsUsed:0,myPts:0,aiPts:0,last:[]};renderPlay();say(t('o_start_you'));autoHint()},
 myTurn:()=>!G.over&&!G.busy&&G.turn==='me',
 roll(){if(!BG.myTurn()||G.phase!=='roll')return;BX.snap();G.dice=roll2();G.rolled=Date.now();vib();G.opts=seqs(cur(),G.dice);G.used=[];G.phase='move';G.last=[];G.anim=1;
  if(!G.opts.length||!G.opts[0].path.length){render();toast(x('none'));return BX.later(()=>BG.endTurn(),1000)}render();autoHint()},
 firsts(){const set=new Map();G.opts.forEach(o=>{const m=o.path[0];if(m)set.set(m.f+'>'+m.t,m)});return [...set.values()]},
 tap(p){if(!BG.myTurn()||G.phase!=='move')return;p=cv(p);const F=BG.firsts();
  if(G.sel!==null){const m=F.find(m=>m.f===G.sel&&m.t===p);if(m){BG.step(m);return}}
  if(F.some(m=>m.f===p)){G.sel=p;sfx('ok');render()}},
 step(m){const c0=cur(),hit=c0.pts[m.t]===-1&&m.t!==0;const ns=apply(c0,{...m});G.s=P2()?flip(ns):ns;G.last.push(cv(m.t));G.moved=1;G.used.push(m.d);G.sel=null;G.hintMove=null;sfx(hit?'win':'ok');vib();if(hit){BX.pop('💥');toast(x('hit'));owlReact('oh')}
  G.opts=G.opts.filter(o=>o.path[0]&&o.path[0].f===m.f&&o.path[0].t===m.t).map(o=>({path:o.path.slice(1),st:o.st}));
  if(BG.check(P2()?2:1))return;if(!G.opts.length||!G.opts[0].path.length){render();BX.later(()=>BG.endTurn(),500);return}
  const F=BG.firsts();if(F.length&&F.every(f=>f.f===F[0].f))G.sel=F[0].f;render();autoHint()},
 check(p){const me=p===1?G.s.off[0]:G.s.off[1];if(me>=15){render();if(p===1){BX.pop('🏆');const o=G.s.off[1];BX.finish('win',`${t('you')} 15 – ${o} 🦉`,o===0?3:o<8?2:1)}else BX.finish('lose',`🦉 15 – ${G.s.off[0]}`);return true}return false},
 endTurn(){G.phase='roll';G.sel=null;if(G.pvp){G.used=[];G.last=[];if(G.turn==='ai'){G.turn='me';G.busy=false;render();BX.banner(BX.pv(2,1),'#3FBF74');autoHint();return}G.turn='ai';G.busy=true;render();BX.later(()=>BG.ai(),500);return}G.turn='ai';G.busy=true;render();BX.later(()=>BG.ai(),700)},
 async ai(){const g0=G;let sk=BX.skill();if(G.dumb){sk=0;G.dumb=0}G.dice=roll2();G.rolled=Date.now();G.anim=1;render();await BX.sleep(1500);if(G!==g0)return;
  let fs=flip(G.s);const path=bestSeq(fs,G.dice,sk);G.last=[];
  for(const m of path){if(G!==g0)return;const hit=fs.pts[m.t]===-1&&m.t!==0;fs=apply(fs,{...m});G.s=flip(fs);G.last.push(m.t===0?0:25-m.t);if(hit){sfx('bad');BX.pop('💥');owlReact('yay');say(x('hit'))}else sfx('ok');render();await BX.sleep(450)}
  if(G!==g0)return;G.myPts=G.s.off[0];G.aiPts=G.s.off[1];if(BG.check(2))return;if(!path.length)say('🤷');
  G.turn='me';G.busy=false;G.phase='roll';render();autoHint()},
 best(){if(G.phase==='roll'){G.hintMove={die:1};render();return {id:'die'}}const st=G.s;let bp=null,bv=-1e9;G.opts.forEach(o=>{const v=evalS(o.st);if(v>bv){bv=v;bp=o.path[0]}});G.hintMove=bp;render();return bp&&{id:'b'}},
 master(){if(G.phase==='roll'){BG.roll();return}let bp=null,bv=-1e9;G.opts.forEach(o=>{const v=evalS(o.st);if(v>bv){bv=v;bp=o.path[0]}});if(bp)BG.step(bp)},
 bot(){if(G.phase==='roll')BG.roll();else{const F=BG.firsts();if(F.length)BG.step(BX.rnd(F))}},
 render(){const b=$('board'),mt=BG.myTurn();const s=G.s;const F=mt&&G.phase==='move'?BG.firsts():[];const can=new Set(F.map(m=>cv(m.f)));const dst=new Set(G.sel!==null?F.filter(m=>m.f===G.sel).map(m=>cv(m.t)):[]);const SEL=G.sel===null?null:cv(G.sel);
  const hm0=G.hintMove&&G.hintMove.f!==undefined?G.hintMove:null;const hm=hm0&&{f:cv(hm0.f),t:cv(hm0.t)};
  const stack=(n,p)=>{const k=Math.abs(n),cl=n>0?'w':'b';let h='';for(let i=0;i<Math.min(k,5);i++)h+=`<i class="bgc ${cl}"></i>`;if(k>5)h+=`<em>${k}</em>`;return h};
  const point=(i,top)=>{const n=s.pts[i];return `<button class="bgp ${top?'top':'bot'} ${i%2?'o':'e'}${can.has(i)&&SEL===null?' can':''}${SEL===i?' sel':''}${dst.has(i)?' dest':''}${G.last.includes(i)?' last':''}${hm&&((SEL===null&&hm.f===i)||(SEL===hm.f&&hm.t===i))?' hinted':''}" data-p="${i}" ${mt?'':'disabled'}><span class="tri"></span><span class="stk">${stack(n)}</span><small>${i}</small></button>`};
  let topL='',topR='',botL='',botR='';for(let i=13;i<=18;i++)topL+=point(i,1);for(let i=19;i<=24;i++)topR+=point(i,1);for(let i=12;i>=7;i--)botL+=point(i,0);for(let i=6;i>=1;i--)botR+=point(i,0);
  const barB=`<button class="bgbar${can.has(25)&&SEL===null?' can':''}${SEL===25?' sel':''}" data-p="25" ${mt?'':'disabled'}><span>${stack(-s.bar[1])}</span><span>${stack(s.bar[0])}</span></button>`;
  const offB=`<button class="bgoff${dst.has(0)?' dest':''}${hm&&hm.t===0&&SEL===hm.f?' hinted':''}" data-p="0" ${mt?'':'disabled'}><span class="ob">🦉 ${s.off[1]}</span><span class="ow">${x('off')}<br><b>${s.off[0]}</b></span></button>`;
  b.innerHTML=`<div class="bgb"><div class="bgh"><div class="bgrow">${topL}</div><div class="bgrow">${botL}</div></div>${barB}<div class="bgh"><div class="bgrow">${topR}</div><div class="bgrow">${botR}</div></div>${offB}</div>`;
  b.querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>BG.tap(+e.dataset.p));
  const rolling=G.rolled&&Date.now()-G.rolled<600;const dc=(mt&&G.phase==='roll'?' can':'')+(rolling?' roll':'')+(G.turn==='ai'?' red':'');
  const dieUsed=i=>(G.turn==='me'||G.pvp)&&G.phase==='move'&&G.dice[0]!==G.dice[1]&&G.used&&G.used.includes(G.dice[i]);
  BX.acts(`<div class="pbar"><span id="bgRoll" class="bgdice${G.hintMove&&G.hintMove.die&&mt?' hinted':''}">${BX.die(G.dice[0],dc+(dieUsed(0)?' used':''))}${BX.die(G.dice[1],dc+(dieUsed(1)?' used':''))}</span></div>`);
  const r=$('bgRoll');if(r)r.onclick=()=>BG.roll();
  if(G.anim&&r){G.anim=0;const ds=r.querySelectorAll('.dice3');BX.rollDie(ds[0],G.dice[0],{dur:1300});setTimeout(()=>BX.rollDie(ds[1],G.dice[1],{dur:1250,quiet:1}),80);G.busyRoll=Date.now()}
  BX.score(`⚪ ${s.off[0]}/15`,`🟤 ${s.off[1]}/15`);BX.turn(G.over?'':!mt?t('q_wait'):G.phase==='roll'?x('roll'):G.sel!==null?x('dest'):x('pick'))}
};
MODES.backgammon=BG;
const s=document.createElement('style');s.textContent=`
.bgb{display:grid;grid-template-columns:1fr 8% 1fr 11%;width:min(100%,720px);aspect-ratio:1.25;padding:6px;gap:4px;box-sizing:border-box;border-radius:14px;background:#5A3214;box-shadow:inset 0 0 0 3px #3A1F0B,0 8px 0 #3A1F0B,0 14px 22px rgba(0,0,0,.4)}
.bgh{display:grid;grid-template-rows:1fr 1fr;gap:10%;background:linear-gradient(160deg,#2E7D4F,#1F5E3A);border-radius:8px;padding:4px;box-shadow:inset 0 0 8px rgba(0,0,0,.4)}
.bgrow{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:2px;min-height:0}
.bgp{border:0;padding:0;background:none;position:relative;display:flex;flex-direction:column;align-items:center;min-height:0}
.bgp .tri{position:absolute;inset:0 6%;clip-path:polygon(0 0,100% 0,50% 100%)}.bgp.bot .tri{clip-path:polygon(50% 0,100% 100%,0 100%)}
.bgp.e .tri{background:linear-gradient(#F3DDB3,#D9B47C)}.bgp.o .tri{background:linear-gradient(#B5452F,#8C2F1E)}
.bgp.bot{flex-direction:column-reverse}.bgp small{position:absolute;font-size:8px;color:rgba(255,255,255,.55);bottom:-12px}.bgp.top small{top:-12px;bottom:auto}
.stk{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;width:100%}.bgp.bot .stk{flex-direction:column-reverse}
.bgc{display:block;width:86%;aspect-ratio:1;border-radius:50%;margin:-6% 0}
.bgc.w{background:radial-gradient(circle at 35% 30%,#FFF,#EDE4D0 60%,#C9BC9F);box-shadow:inset 0 -3px 0 #B8AA8A,0 2px 3px rgba(0,0,0,.5)}
.bgc.b{background:radial-gradient(circle at 35% 30%,#8A6048,#4A2C1C 60%,#2A170D);box-shadow:inset 0 -3px 0 #1C0F08,0 2px 3px rgba(0,0,0,.5)}
.stk em{font-style:normal;font-weight:900;color:#fff;font-size:11px;text-shadow:0 1px 2px #000}
.bgp.can .stk .bgc:first-child,.bgp.bot.can .stk .bgc:first-child{box-shadow:0 0 0 3px #FFE58A,0 2px 3px rgba(0,0,0,.5)}
.bgp.sel .stk .bgc:first-child{box-shadow:0 0 0 3px #7CE0A0}.bgp.dest .tri{filter:brightness(1.35) drop-shadow(0 0 4px #FFE58A)}
.bgp.dest::after{content:"";position:absolute;width:40%;aspect-ratio:1;border-radius:50%;background:rgba(255,229,138,.9);top:40%}
.bgp.last .tri{outline:2px solid rgba(255,255,255,.6)}.bgp.hinted::before{content:"👆";position:absolute;z-index:3;font-size:18px;top:45%}
.bgbar{border:0;padding:4px 0;border-radius:6px;background:linear-gradient(#4A2A12,#3A1F0B);display:flex;flex-direction:column;justify-content:space-between;align-items:center}
.bgbar span{width:100%;display:flex;flex-direction:column;align-items:center}.bgbar.can{box-shadow:inset 0 0 0 2px #FFE58A}
.bgoff{border:0;border-radius:8px;background:linear-gradient(#3A1F0B,#2A170D);color:#FFE9C4;display:flex;flex-direction:column;justify-content:space-between;align-items:center;font-size:10px;font-weight:800;padding:6px 2px;position:relative}
.bgoff b{font-size:16px}.bgoff.dest{box-shadow:inset 0 0 0 3px #FFE58A;animation:ready 1.2s infinite}.bgoff.hinted::after{content:"👆";position:absolute;bottom:30%;font-size:18px}
.bgdice{display:inline-flex;gap:12px;position:relative;margin-top:4px}.bgdice .dice3{--s:clamp(40px,6vh,54px)}.bgb{width:min(100%,720px,calc((max(215px,var(--room)) - 70px) * 1.25))!important}.bgdice.hinted::after{content:"👆";position:absolute;left:40%;bottom:-26px;font-size:22px}.die3d.used{opacity:.35}
@media (max-width:500px){.bgb{aspect-ratio:auto;height:96vw;max-height:52vh}}`;document.head.appendChild(s);
})();
