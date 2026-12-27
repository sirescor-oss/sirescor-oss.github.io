/* Cinco en raya (Gomoku) contra el búho */
'use strict';
(function(){
const D={
es:{h:["Tú juegas con las negras y el búho con las blancas. Toca un cruce para poner tu piedra.","Gana quien junte cinco piedras seguidas: en horizontal, vertical o diagonal.","Vigila las líneas de tres y cuatro del búho: ¡hay que cortarlas a tiempo!"],s:"Junta cinco seguidas"},
en:{h:["You play black, the owl plays white. Tap an intersection to place your stone.","Get five stones in a row — across, down or diagonally — to win.","Watch the owl's lines of three and four: block them in time!"],s:"Get five in a row"},
pt:{h:["Você joga com as pretas e a coruja com as brancas. Toque num cruzamento para colocar a pedra.","Ganha quem juntar cinco pedras seguidas em qualquer direção.","Fique de olho nas linhas de três e quatro da coruja: bloqueie a tempo!"],s:"Junte cinco seguidas"},
it:{h:["Giochi con il nero, il gufo con il bianco. Tocca un incrocio per mettere la pietra.","Vince chi allinea cinque pietre in qualsiasi direzione.","Attento alle file da tre e da quattro del gufo: bloccale in tempo!"],s:"Allinea cinque pietre"},
fr:{h:["Vous jouez les noirs, le hibou les blancs. Touchez une intersection pour poser votre pierre.","Alignez cinq pierres dans n'importe quelle direction pour gagner.","Surveillez les lignes de trois et quatre du hibou : bloquez-les à temps !"],s:"Alignez-en cinq"},
de:{h:["Du spielst Schwarz, die Eule Weiß. Tippe auf einen Kreuzungspunkt, um deinen Stein zu setzen.","Fünf Steine in einer Reihe – in jede Richtung – gewinnen.","Achte auf die Dreier- und Viererreihen der Eule: rechtzeitig blockieren!"],s:"Fünf in einer Reihe"},
nl:{h:["Jij speelt zwart, de uil wit. Tik op een kruispunt om je steen te zetten.","Vijf stenen op een rij in elke richting wint.","Let op rijtjes van drie en vier van de uil: blokkeer ze op tijd!"],s:"Vijf op een rij"},
pl:{h:["Grasz czarnymi, sowa białymi. Dotknij przecięcia, by położyć kamień.","Wygrywa pięć kamieni w rzędzie w dowolnym kierunku.","Uważaj na trójki i czwórki sowy: zablokuj je na czas!"],s:"Ułóż pięć w rzędzie"},
ru:{h:["Вы играете чёрными, сова — белыми. Нажмите на пересечение, чтобы поставить камень.","Побеждает пять камней в ряд в любом направлении.","Следите за тройками и четвёрками совы: закрывайте их вовремя!"],s:"Пять в ряд"},
ja:{h:["あなたは黒、フクロウは白。交点をタップして石を置きます。","たて・よこ・ななめに5つならべたら勝ち。","フクロウの3つ・4つのならびに注意。早めにふさごう！"],s:"5つならべよう"},
ko:{h:["나는 흑, 부엉이는 백. 교차점을 눌러 돌을 놓으세요.","어느 방향이든 다섯 개를 먼저 이으면 이겨요.","부엉이의 셋, 넷 줄을 조심하고 제때 막으세요!"],s:"다섯 개를 이어요"},
zh:{h:["你执黑，猫头鹰执白。点交叉点落子。","横、竖、斜任意方向连成五子就赢。","注意猫头鹰的三连和四连，要及时堵住！"],s:"连成五子"}};
const x=k=>BX.tx(D,k);const N=13;
const DIRS=[[0,1],[1,0],[1,1],[1,-1]];
function five(b,i,p){const r=Math.floor(i/N),c=i%N;for(const [dr,dc] of DIRS){const cells=[i];for(const s of [1,-1]){let rr=r+dr*s,cc=c+dc*s;while(rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr*N+cc]===p){cells.push(rr*N+cc);rr+=dr*s;cc+=dc*s}}if(cells.length>=5)return cells}return null}
/* valor de una casilla para p: cuenta líneas abiertas */
function lineVal(b,i,p){const r=Math.floor(i/N),c=i%N;let tot=0;for(const [dr,dc] of DIRS){let n=1,open=0;for(const s of [1,-1]){let rr=r+dr*s,cc=c+dc*s;while(rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr*N+cc]===p){n++;rr+=dr*s;cc+=dc*s}if(rr>=0&&rr<N&&cc>=0&&cc<N&&!b[rr*N+cc])open++}
  tot+=n>=5?1e6:n===4?(open===2?5e4:open===1?6e3:0):n===3?(open===2?3e3:open===1?300:0):n===2?(open===2?120:open===1?20:0):(open===2?6:1)}return tot}
function pick(b,p,sk){const cand=[];for(let i=0;i<N*N;i++){if(b[i])continue;const r=Math.floor(i/N),c=i%N;let near=false;for(let dr=-2;dr<=2&&!near;dr++)for(let dc=-2;dc<=2;dc++){const rr=r+dr,cc=c+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr*N+cc]){near=true;break}}if(near)cand.push(i)}
  if(!cand.length)return Math.floor(N*N/2);
  const sc=cand.map(i=>{const a=lineVal(b,i,p),d=lineVal(b,i,3-p);return {i,v:a*(sk>=2?1.1:1)+d*(sk===0?.4:sk===1?.8:1)+Math.random()*(sk===0?200:sk===1?30:2)}}).sort((a,b)=>b.v-a.v);
  if(sk===0&&Math.random()<.3)return BX.rnd(sc.slice(0,6)).i;return sc[0].i}
const GO={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){G={mode:'gomoku',b:Array(N*N).fill(0),turn:'me',daily:!!daily,over:false,busy:false,hintsUsed:0,myPts:0,aiPts:0,last:-1,moves:0};renderPlay();say(t('o_start_you'));autoHint()},
 myTurn:()=>!G.over&&!G.busy&&G.turn==='me',
 tap(i){if(!GO.myTurn()||G.b[i])return;BX.snap();GO.go(i,1)},
 go(i,p){G.b[i]=p;G.last=i;G.moves++;G.hintMove=null;sfx('ok');if(p===1)vib();const w=five(G.b,i,p);
  if(w){G.line=w;render();if(p===1){BX.pop('🎉');BX.finish('win',`${t('you')} ⚫×5`,G.moves<=25?3:G.moves<=45?2:1)}else{BX.owl('yay',BX.rnd(t('o_mine')));BX.finish('lose','🦉 ⚪×5')}return}
  if(G.b.every(v=>v)){render();BX.finish('tie','⚫ = ⚪');return}
  if(p===2&&lineVal(G.b,i,2)>=5e4)say('😏');
  G.turn=p===1?'ai':'me';G.busy=G.turn==='ai';render();if(G.busy)BX.later(()=>GO.ai(),500);else autoHint()},
 ai(){let sk=BX.skill();if(G.dumb){sk=0;G.dumb=0}const i=pick(G.b,2,sk);G.busy=false;GO.go(i,2)},
 best(){const i=pick(G.b,1,3);G.hintMove=i;render();return {id:'g'+i}},
 master(){const i=pick(G.b,1,3);BX.snap();GO.go(i,1)},
 bot(){GO.go(pick(G.b,1,1),1)},
 render(){const b=$('board'),mt=GO.myTurn();let ln='';for(let k=0;k<N;k++){ln+=`<path d="M.5 ${k+.5}H${N-.5}M${k+.5} .5V${N-.5}"/>`}[[3,3],[3,9],[6,6],[9,3],[9,9]].forEach(([r,c])=>ln+=`<circle cx="${c+.5}" cy="${r+.5}" r=".12"/>`);let h=`<div class="gob"><svg class="golines" viewBox="0 0 ${N} ${N}">${ln}</svg><div class="gogrid">`;
  for(let i=0;i<N*N;i++){const v=G.b[i];h+=`<button class="gx${G.hintMove===i?' hinted':''}${G.last===i?' last':''}" data-i="${i}" ${v||!mt?'disabled':''}>${v?`<span class="gst ${v===1?'bk':'wh'}${G.line&&G.line.includes(i)?' bwin':''}"></span>`:''}</button>`}
  b.innerHTML=h+'</div></div>';b.querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>GO.tap(+e.dataset.i));
  BX.score(`⚫`,`⚪`,`${G.moves}`);BX.acts('');BX.turn(G.over?'':mt?t('q_turn'):t('q_wait'))}
};
MODES.gomoku=GO;
const s=document.createElement('style');s.textContent=`
.gob{width:min(100%,max(250px,var(--room)),600px);aspect-ratio:1;padding:3.2%;box-sizing:border-box;border-radius:12px;background:linear-gradient(135deg,#E9C27C,#D2A15A);box-shadow:inset 0 0 0 3px #A8783A,0 8px 0 #8C6028,0 14px 22px rgba(0,0,0,.35)}
.gob{position:relative}.golines{position:absolute;inset:3.2%;width:93.6%;height:93.6%}.golines path{stroke:#7A5426;stroke-width:.05}.golines circle{fill:#7A5426}
.gogrid{position:relative;width:100%;height:100%;display:grid;grid-template-columns:repeat(13,minmax(0,1fr));grid-template-rows:repeat(13,minmax(0,1fr))}
.gx{border:0;background:none;padding:0;position:relative;display:flex;align-items:center;justify-content:center;z-index:1}
.gx.hinted::after{content:"👆";position:absolute;top:60%;font-size:20px;z-index:3}.gx.last .gst{box-shadow:0 0 0 2px #E5383D,0 3px 4px rgba(0,0,0,.4)}
.gst{width:86%;height:86%;border-radius:50%;animation:pcIn .25s ease}
.gst.bk{background:radial-gradient(circle at 35% 30%,#666,#111 60%);box-shadow:0 3px 4px rgba(0,0,0,.5)}.gst.wh{background:radial-gradient(circle at 35% 30%,#FFF,#DDD 60%,#B5B5B5);box-shadow:0 3px 4px rgba(0,0,0,.4)}`;document.head.appendChild(s);
})();
