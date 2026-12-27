/* Dominó contra el búho */
'use strict';
(function(){
const D={
es:{h:["Cada uno tiene 7 fichas. Pon una ficha que coincida con un extremo de la mesa.","Si no puedes, robas del montón hasta que puedas; si no quedan, pasas.","Gana quien se quede antes sin fichas y suma los puntos de las fichas del búho. Si nadie puede jugar, gana quien tenga menos puntos."],s:"Las fichas de toda la vida",left:"⬅️ Izquierda",right:"Derecha ➡️",draw:"🀄 Robar",pass:"Paso",pas:"No puedes poner: robas",opas:"El búho pasa",cierre:"¡Cierre! Nadie puede jugar",dom:"¡Dominó!"},
en:{h:["You each have 7 tiles. Play a tile that matches an open end.","If you can't, draw from the boneyard until you can; if it's empty, you pass.","First to play all their tiles wins the owl's pips. If nobody can move, the lowest total wins."],s:"The classic tiles",left:"⬅️ Left",right:"Right ➡️",draw:"🀄 Draw",pass:"Pass",pas:"No move: you draw",opas:"The owl passes",cierre:"Blocked! Nobody can play",dom:"Domino!"},
pt:{h:["Cada um tem 7 pedras. Jogue uma pedra que combine com uma ponta da mesa.","Se não puder, compre do monte até poder; se acabar, passe.","Ganha quem ficar sem pedras primeiro e soma os pontos da coruja. Se ninguém puder jogar, ganha quem tiver menos pontos."],s:"As pedras de sempre",left:"⬅️ Esquerda",right:"Direita ➡️",draw:"🀄 Comprar",pass:"Passo",pas:"Sem jogada: compre",opas:"A coruja passa",cierre:"Fechou! Ninguém pode jogar",dom:"Dominó!"},
it:{h:["Ognuno ha 7 tessere. Metti una tessera che combaci con un'estremità.","Se non puoi, pesca dal mucchio finché puoi; se è vuoto, passi.","Vince chi finisce prima le tessere e prende i punti del gufo. Se nessuno può giocare, vince chi ha meno punti."],s:"Le tessere di sempre",left:"⬅️ Sinistra",right:"Destra ➡️",draw:"🀄 Pesca",pass:"Passo",pas:"Nessuna mossa: peschi",opas:"Il gufo passa",cierre:"Bloccato! Nessuno può giocare",dom:"Domino!"},
fr:{h:["Chacun a 7 dominos. Posez un domino qui correspond à un bout.","Sinon, piochez jusqu'à pouvoir jouer ; si la pioche est vide, passez.","Le premier sans dominos gagne les points du hibou. Si tout est bloqué, le plus petit total gagne."],s:"Les dominos de toujours",left:"⬅️ Gauche",right:"Droite ➡️",draw:"🀄 Piocher",pass:"Je passe",pas:"Aucun coup : vous piochez",opas:"Le hibou passe",cierre:"Bloqué ! Personne ne peut jouer",dom:"Domino !"},
de:{h:["Jeder hat 7 Steine. Lege einen Stein, der an ein offenes Ende passt.","Kannst du nicht, ziehst du, bis es geht; ist nichts mehr da, passt du.","Wer zuerst alle Steine los ist, bekommt die Augen der Eule. Geht nichts mehr, gewinnt die kleinere Summe."],s:"Die klassischen Steine",left:"⬅️ Links",right:"Rechts ➡️",draw:"🀄 Ziehen",pass:"Passen",pas:"Kein Zug: du ziehst",opas:"Die Eule passt",cierre:"Blockiert! Keiner kann legen",dom:"Domino!"},
nl:{h:["Ieder heeft 7 stenen. Leg een steen die past aan een open kant.","Kun je niet, pak dan van de stapel tot het kan; is die leeg, dan pas je.","Wie het eerst alle stenen kwijt is, krijgt de ogen van de uil. Zit alles vast, dan wint de laagste som."],s:"De klassieke stenen",left:"⬅️ Links",right:"Rechts ➡️",draw:"🀄 Pakken",pass:"Passen",pas:"Geen zet: je pakt",opas:"De uil past",cierre:"Geblokkeerd! Niemand kan",dom:"Domino!"},
pl:{h:["Każdy ma 7 kamieni. Połóż kamień pasujący do jednego z końców.","Jeśli nie możesz, dobieraj, aż będzie można; gdy pula pusta, pasujesz.","Kto pierwszy pozbędzie się kamieni, zdobywa oczka sowy. Gdy nikt nie może grać, wygrywa mniejsza suma."],s:"Klasyczne kamienie",left:"⬅️ Lewo",right:"Prawo ➡️",draw:"🀄 Dobierz",pass:"Pas",pas:"Brak ruchu: dobierasz",opas:"Sowa pasuje",cierre:"Blokada! Nikt nie może grać",dom:"Domino!"},
ru:{h:["У каждого 7 костей. Ставьте кость, совпадающую с одним из концов.","Если нечем, берите из базара, пока не сможете; если пусто — пас.","Кто первым избавится от костей, получает очки совы. Если ходов нет, побеждает меньшая сумма."],s:"Классическое домино",left:"⬅️ Влево",right:"Вправо ➡️",draw:"🀄 Взять",pass:"Пас",pas:"Хода нет: берёте",opas:"Сова пасует",cierre:"Рыба! Ходов нет",dom:"Домино!"},
ja:{h:["手札は7枚。場のはしと同じ目のコマを出します。","出せないときは山から引き、山がなければパス。","先に手札をなくした人の勝ちで、フクロウの目の合計がもらえます。だれも出せなければ合計の少ないほうの勝ち。"],s:"おなじみのドミノ",left:"⬅️ 左",right:"右 ➡️",draw:"🀄 引く",pass:"パス",pas:"出せない：引く",opas:"フクロウはパス",cierre:"手づまり！だれも出せない",dom:"ドミノ！"},
ko:{h:["각자 패 7개. 바닥 끝과 같은 숫자의 패를 내세요.","낼 수 없으면 낼 수 있을 때까지 더미에서 가져오고, 더미가 없으면 패스.","먼저 패를 다 내면 이기고 부엉이 패의 점수를 얻어요. 아무도 못 내면 합이 작은 쪽이 이겨요."],s:"익숙한 도미노",left:"⬅️ 왼쪽",right:"오른쪽 ➡️",draw:"🀄 가져오기",pass:"패스",pas:"낼 패가 없어요: 가져오기",opas:"부엉이 패스",cierre:"막혔어요! 아무도 못 내요",dom:"도미노!"},
zh:{h:["每人7张骨牌。出一张与桌上某一端点数相同的牌。","出不了就从牌堆摸牌直到能出；牌堆空了就过。","先出完牌的人获胜，得到猫头鹰手中的点数。都出不了时，点数少的赢。"],s:"经典骨牌",left:"⬅️ 左边",right:"右边 ➡️",draw:"🀄 摸牌",pass:"过",pas:"出不了：摸牌",opas:"猫头鹰过",cierre:"死局！谁也出不了",dom:"出完啦！"}};
const x=(k,v)=>BX.tx(D,k,v);
const allTiles=()=>{const o=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)o.push([a,b]);return o};
const sum=h=>h.reduce((s,t)=>s+t[0]+t[1],0);
const fits=(t,L,R)=>L===null?['l']:[...(t[0]===L||t[1]===L?['l']:[]),...(t[0]===R||t[1]===R?['r']:[])];
function half(n){const P={0:[],1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]}[n];return `<span class="dh">${[1,2,3,4,5,6,7,8,9].map(i=>`<i class="${P.includes(i)?'on':''}"></i>`).join('')}</span>`}
const tileHTML=(t,cls)=>`<span class="dt${t[0]===t[1]?' dbl':''} ${cls||''}">${half(t[0])}<b></b>${half(t[1])}</span>`;
const AH=()=>G.turn==='me'?G.hand:G.ai,WHO=()=>G.turn==='me'?'me':'ai';
const DOM={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){const all=BX.shuffle(allTiles());const hand=all.splice(0,7),ai=all.splice(0,7);
  G={mode:'domino',hand,ai,pile:all,chain:[],L:null,R:null,turn:'me',passes:0,daily:!!daily,over:false,busy:false,hintsUsed:0,myPts:0,aiPts:0,choose:null,lastT:null};
  // empieza quien tenga el doble más alto
  const hd=h=>Math.max(-1,...h.filter(t=>t[0]===t[1]).map(t=>t[0]));G.turn=hd(ai)>hd(hand)?'ai':'me';
  renderPlay();say(t(G.turn==='me'?'o_start_you':'o_start_me'));if(G.turn==='ai'){G.busy=true;BX.later(()=>DOM.ai(),900)}else autoHint()},
 myTurn:()=>!G.over&&!G.busy&&G.turn==='me',
 tap(i){if(!DOM.myTurn())return;const tl=AH()[i];const f=fits(tl,G.L,G.R);if(!f.length){sfx('bad');return}
  if(f.length===2&&G.L!==G.R){G.choose=i;render();return}BX.snap();DOM.place(WHO(),i,f[0])},
 place(who,i,side){const H=who==='me'?G.hand:G.ai;const tl=H.splice(i,1)[0];G.choose=null;G.hintMove=null;G.passes=0;
  let t2=tl.slice();if(G.L===null){G.chain=[t2];G.L=t2[0];G.R=t2[1]}
  else if(side==='l'){if(t2[1]!==G.L)t2.reverse();G.chain.unshift(t2);G.L=t2[0]}else{if(t2[0]!==G.R)t2.reverse();G.chain.push(t2);G.R=t2[1]}
  G.lastT=t2;sfx('ok');if(who==='me')vib();
  if(!H.length){render();const pts=sum(who==='me'?G.ai:G.hand);if(who==='me'){G.myPts=pts;BX.pop('🎉');say(x('dom'));BX.finish('win',`${t('you')} +${pts}`,G.ai.length>=4?3:G.ai.length>=2?2:1)}else{G.aiPts=pts;owlReact('yay');say(x('dom'));BX.finish('lose',`🦉 +${pts}`)}return}
  G.turn=who==='me'?'ai':'me';if(G.pvp){G.busy=false;G.tn=(G.tn||0)+1;render();return}G.busy=G.turn==='ai';render();if(G.turn==='ai')BX.later(()=>DOM.ai(),800);else{DOM.checkStuck();autoHint()}},
 canPlay:h=>h.some(t=>fits(t,G.L,G.R).length),
 draw(){if(!DOM.myTurn()||DOM.canPlay(AH()))return;if(!G.pile.length){DOM.pass(WHO());return}AH().push(G.pile.pop());sfx('ok');render();DOM.checkStuck();autoHint()},
 checkStuck(){if(!DOM.canPlay(AH())&&!G.pile.length){render()}},
 pass(who){G.passes++;if(who==='me')toast(x('pass'));else say(x('opas'));
  if(G.passes>=2){const a=sum(G.hand),b=sum(G.ai);render();toast(x('cierre'));if(a<b){G.myPts=b;BX.finish('win',`${t('you')} ${a} – ${b} 🦉`,1)}else if(a>b){G.aiPts=a;BX.finish('lose',`🦉 ${b} – ${a}`)}else BX.finish('tie',`${a} – ${b}`);return}
  G.turn=who==='me'?'ai':'me';if(G.pvp){G.busy=false;G.tn=(G.tn||0)+1;render();return}G.busy=G.turn==='ai';render();if(G.turn==='ai')BX.later(()=>DOM.ai(),800);else autoHint()},
 pick(H,sk){const opts=[];H.forEach((t,i)=>fits(t,G.L,G.R).forEach(s=>opts.push({i,s,t})));if(!opts.length)return null;if(sk===0&&Math.random()<.5)return BX.rnd(opts);
  const cntN=n=>H.filter(t=>t[0]===n||t[1]===n).length;
  return opts.map(o=>{let v=o.t[0]+o.t[1]+(o.t[0]===o.t[1]?4:0);const end=o.s==='l'?(o.t[0]===G.L?o.t[1]:o.t[0]):(o.t[0]===G.R?o.t[1]:o.t[0]);v+=cntN(end)*(sk>=2?2:1);return {o,v}}).sort((a,b)=>b.v-a.v)[0].o},
 async ai(){const g0=G;let sk=BX.skill();if(G.dumb){sk=0;G.dumb=0}
  while(!DOM.canPlay(G.ai)&&G.pile.length){G.ai.push(G.pile.pop());render();await BX.sleep(350);if(G!==g0)return}
  const m=DOM.pick(G.ai,sk);G.busy=false;if(!m)return DOM.pass('ai');DOM.place('ai',m.i,m.s)},
 best(){const m=DOM.pick(AH(),2);G.hintMove=m&&m.i;render();return m?{id:'t'+m.i}:null},
 master(){const m=DOM.pick(AH(),2);if(m){BX.snap();DOM.place(WHO(),m.i,m.s)}else DOM.draw()},
 bot(){if(G.pvp)G.seen=G.tn||0;const m=DOM.pick(AH(),1);if(m)DOM.place(WHO(),m.i,m.s);else if(G.pile.length)DOM.draw();else DOM.pass(WHO())},
 render(){const b=$('board'),mt=DOM.myTurn();const MH=G.pvp?AH():G.hand,OH=G.pvp?(G.turn==='me'?G.ai:G.hand):G.ai;
  if(G.pvp&&G.seen===undefined)G.seen=G.turn==='me'?0:-1;
  if(G.pvp&&!G.over&&G.seen!==(G.tn||0)){BX.cover(G.turn==='me'?1:2,()=>{G.seen=G.tn||0;render()});BX.score(`🁫 ${G.hand.length}`,`🁫 ${G.ai.length}`,G.L===null?'':`${G.L} · ${G.R}`);BX.turn('');return}
  const chain=G.chain.map(t2=>tileHTML(t2,G.lastT===t2?'new':'')).join('');
  const hand=MH.map((t2,i)=>{const ok=mt&&fits(t2,G.L,G.R).length;return `<button class="dbtn${ok?' can':''}${G.hintMove===i?' hinted':''}${G.choose===i?' sel':''}" data-i="${i}" ${mt?'':'disabled'}>${tileHTML(t2,'v')}</button>`}).join('');
  {const W=Math.max(240,(b.clientWidth||340)-16),n=Math.max(1,G.chain?G.chain.length:1),k=Math.max(1,G.hand?G.hand.length:7),per=Math.max(1,Math.ceil(n/3));b.style.setProperty('--u',Math.round(Math.max(18,Math.min(W>600?56:40,(innerHeight-420)*.17,(W/per-3)/2.35)))+'px');b.style.setProperty('--hu',Math.round(Math.max(28,Math.min(W>600?64:48,(innerHeight-420)*.17,(W-6*k)/k-8)))+'px')}
  b.innerHTML=`<div class="dwrap"><div class="dai">${OH.map(()=>'<span class="dback"></span>').join('')}<em>🀄 ${G.pile.length}</em></div><div class="dchain">${chain||'<i class="dempty">🁫</i>'}</div><div class="dhand">${hand}</div></div>`;
  b.querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>DOM.tap(+e.dataset.i));
  let acts='';if(G.choose!==null&&mt)acts=`<button class="mact gold" id="dL">${x('left')}</button><button class="mact gold" id="dR">${x('right')}</button>`;
  else if(mt&&!DOM.canPlay(MH))acts=G.pile.length?`<button class="mact gold" id="dDraw">${x('draw')} (${G.pile.length})</button>`:`<button class="mact" id="dPass">${x('pass')}</button>`;
  BX.acts(acts);if($('dL'))$('dL').onclick=()=>{BX.snap();DOM.place(WHO(),G.choose,'l')};if($('dR'))$('dR').onclick=()=>{BX.snap();DOM.place(WHO(),G.choose,'r')};
  if($('dDraw'))$('dDraw').onclick=()=>DOM.draw();if($('dPass'))$('dPass').onclick=()=>DOM.pass(WHO());
  BX.score(`🁫 ${G.hand.length}`,`🁫 ${G.ai.length}`,G.L===null?'':`${G.L} · ${G.R}`);BX.turn(G.over?'':mt?(DOM.canPlay(MH)?t('q_turn'):x('pas')):t('q_wait'))}
};
MODES.domino=DOM;
const s=document.createElement('style');s.textContent=`
.dwrap{width:100%;height:100%;display:flex;flex-direction:column;gap:8px;align-items:center;justify-content:space-between}
.dai{display:flex;gap:3px;align-items:center;flex-wrap:wrap;justify-content:center}.dai em{color:#fff;font-style:normal;font-weight:800;margin-left:8px}
.dback{width:14px;height:26px;border-radius:4px;background:linear-gradient(160deg,#3A2A6B,#22174A);box-shadow:inset 0 0 0 2px #6B5AA8}
.dchain{flex:1;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:3px;padding:6px;min-height:80px;width:100%;box-sizing:border-box}
.dempty{font-size:46px;opacity:.4;font-style:normal}
.dt{display:inline-flex;align-items:center;background:linear-gradient(160deg,#FFFFFF,#EFE9DA);border-radius:7px;padding:3px;box-shadow:inset 0 -3px 0 #CFC6B2,0 3px 4px rgba(0,0,0,.35);height:calc(var(--u,24px) + 4px)}
.dt b{width:2px;align-self:stretch;margin:2px;background:#B8AE98;border-radius:1px}
.dt .dh{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));width:var(--u,24px);height:var(--u,24px)}
.dt .dh i{width:calc(var(--u,24px) * .21);height:calc(var(--u,24px) * .21);border-radius:50%;margin:auto;opacity:0}.dt .dh i.on{opacity:1;background:radial-gradient(circle at 35% 30%,#444,#000)}
.dt.dbl{flex-direction:column;height:auto;width:calc(var(--u,24px) + 4px)}.dt.dbl b{width:auto;height:2px;align-self:stretch}
.dt.new{animation:pcIn .35s ease;box-shadow:inset 0 -3px 0 #CFC6B2,0 0 0 3px #FFE58A}
.dhand{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding-bottom:4px}
.dbtn{border:0;background:none;padding:0;border-radius:10px;position:relative}.dbtn:disabled{opacity:1}
.dbtn .dt.v{flex-direction:column;height:auto;width:calc(var(--hu,32px) + 6px);padding:4px}.dbtn .dt.v .dh{width:var(--hu,32px);height:var(--hu,32px)}.dbtn .dt.v .dh i{width:calc(var(--hu,32px) * .21);height:calc(var(--hu,32px) * .21)}.dbtn .dt.v b{width:auto;height:2px}
.dbtn.can .dt{box-shadow:inset 0 -3px 0 #CFC6B2,0 0 0 3px #7CE0A0;animation:ready 1.6s ease-in-out infinite}.dbtn.sel .dt{transform:translateY(-10px);box-shadow:0 0 0 4px #FFE58A}
.dbtn.hinted::after{content:"👆";position:absolute;left:50%;bottom:-24px;transform:translateX(-50%);font-size:22px}
`;document.head.appendChild(s);
})();
