/* Llega al número: combina números con + − × ÷ hasta conseguir el objetivo */
'use strict';
(function(){
const D={
es:{h:["Arriba está el número objetivo. Abajo tienes tus números.","Toca un número, después una operación y después otro número: los dos se juntan en el resultado.","Repite hasta que te salga el objetivo. Puedes deshacer cuando quieras y no hace falta usar todos los números."],s:"Combina números hasta llegar al objetivo"},
en:{h:["The target number is at the top. Your numbers are below.","Tap a number, then an operation, then another number: the two merge into the result.","Keep going until you hit the target. You can undo any time and you don't need to use every number."],s:"Combine numbers to reach the target"},
pt:{h:["O número objetivo está em cima. Embaixo estão os seus números.","Toque num número, depois numa operação e depois noutro número: os dois se juntam no resultado.","Repita até chegar ao objetivo. Pode desfazer quando quiser e não precisa usar todos os números."],s:"Combine números até chegar ao objetivo"},
it:{h:["In alto c'è il numero obiettivo. Sotto ci sono i tuoi numeri.","Tocca un numero, poi un'operazione e poi un altro numero: i due si uniscono nel risultato.","Continua finché ottieni l'obiettivo. Puoi annullare quando vuoi e non serve usare tutti i numeri."],s:"Combina i numeri fino all'obiettivo"},
fr:{h:["Le nombre à atteindre est en haut. Vos nombres sont en bas.","Touchez un nombre, puis une opération, puis un autre nombre : les deux fusionnent en résultat.","Continuez jusqu'à obtenir l'objectif. Vous pouvez annuler à tout moment et inutile d'utiliser tous les nombres."],s:"Combinez les nombres pour atteindre l'objectif"},
de:{h:["Oben steht die Zielzahl. Unten sind deine Zahlen.","Tippe eine Zahl, dann eine Rechenart, dann eine zweite Zahl: Beide werden zum Ergebnis.","Mach weiter, bis die Zielzahl herauskommt. Du kannst jederzeit rückgängig machen und musst nicht alle Zahlen nutzen."],s:"Kombiniere Zahlen bis zur Zielzahl"},
nl:{h:["Bovenaan staat het doelgetal. Onderaan staan jouw getallen.","Tik een getal, dan een bewerking en dan nog een getal: samen worden ze de uitkomst.","Ga door tot je het doel haalt. Je kunt altijd ongedaan maken en hoeft niet alle getallen te gebruiken."],s:"Combineer getallen tot het doel"},
pl:{h:["Na górze jest liczba docelowa. Na dole twoje liczby.","Dotknij liczby, potem działania, potem drugiej liczby: łączą się w wynik.","Powtarzaj, aż wyjdzie cel. Możesz cofać w każdej chwili i nie musisz używać wszystkich liczb."],s:"Łącz liczby, aż dojdziesz do celu"},
ru:{h:["Сверху — число-цель. Снизу — твои числа.","Нажми число, потом действие, потом другое число: они сольются в результат.","Продолжай, пока не получишь цель. Можно отменять ходы, и не обязательно использовать все числа."],s:"Собери число-цель из своих чисел"},
ja:{h:["上に目標の数、下に手持ちの数があります。","数→計算記号→別の数の順にタップすると、2つが答えの数になります。","目標の数ができるまで続けます。いつでも戻せて、全部の数を使わなくてもOK。"],s:"数を組み合わせて目標を作ろう"},
ko:{h:["위에는 목표 숫자, 아래에는 내 숫자가 있어요.","숫자, 연산 기호, 다른 숫자 순서로 누르면 두 숫자가 결과로 합쳐져요.","목표가 나올 때까지 계속해요. 언제든 되돌릴 수 있고 모든 숫자를 쓸 필요는 없어요."],s:"숫자를 조합해 목표를 만들어요"},
zh:{h:["上面是目标数，下面是你的数字。","依次点一个数字、一个运算符、另一个数字：两个数会合成结果。","一直算到得出目标数。随时可以撤销，不必用完所有数字。"],s:"组合数字凑出目标"}
};
const x=(k,v)=>BX.tx(D,k,v);
const R=NUM.r,P=NUM.pick;
const OPS=['+','−','×','÷'];
const calc=(a,o,b)=>o==='+'?a+b:o==='−'?(a-b>0?a-b:null):o==='×'?a*b:(b&&a%b===0&&b>1?a/b:null);
function gen(L,hard){
 for(let tries=0;tries<400;tries++){
  let nums;const n=hard?6:(L<=4?4:5);
  if(hard){const bigs=L<=3?1:2;nums=NUM.shuf([25,50,75,100]).slice(0,bigs).concat(Array.from({length:n-bigs},()=>R(1,10)))}
  else nums=Array.from({length:n},()=>R(1,L<=2?6:9));
  let pool=nums.map((v,i)=>({v,id:i}));const path=[];const steps=hard?R(3,Math.min(5,2+Math.ceil(L/3))):(L<=3?2:R(2,3));
  const ops=hard?OPS:(L<=4?['+','−']:['+','−','×']);let ok=true;
  for(let s=0;s<steps;s++){const [A,B]=NUM.shuf(pool).slice(0,2);let o=P(ops),a=A.v,b=B.v;if(o==='−'&&a<b)[a,b]=[b,a];if(o==='÷'&&a<b)[a,b]=[b,a];const r=calc(a,o,b);if(r==null||r>(hard?999:L<=4?30:120)||r===a||r===b){ok=false;break}
   path.push([a,o,b,r]);pool=pool.filter(p=>p!==A&&p!==B);pool.push({v:r,id:100+s})}
  if(!ok)continue;const target=path[path.length-1][3];if(nums.includes(target)||target<(hard?100:5))continue;
  return {nums,target,path}}
 return {nums:[2,3,4,5],target:14,path:[[2,'+',3,5],[5,'×',4,20],[20,'−',5,15]]}}
/* buscador de solución desde el estado actual (para pistas) */
function solve(vals,target){const seen=new Set();let best=null;
 function dfs(v,steps){if(best)return;const key=v.slice().sort((a,b)=>a-b).join(',');if(seen.has(key))return;seen.add(key);if(seen.size>60000)return;
  for(let i=0;i<v.length;i++)for(let j=0;j<v.length;j++){if(i===j)continue;for(const o of OPS){if((o==='+'||o==='×')&&j<i)continue;const r=calc(v[i],o,v[j]);if(r==null)continue;const nx=v.filter((_,k)=>k!==i&&k!==j);nx.push(r);const st=steps.concat([[v[i],o,v[j],r]]);if(r===target){best=st;return}dfs(nx,st);if(best)return}}}
 if(vals.includes(target))return [];dfs(vals,[]);return best}
function pushHist(){G.hist.push(JSON.stringify({tiles:G.tiles,next:G.nextId}))}
function tapTile(id){if(G.over)return;const t2=G.tiles.find(t=>t.id===id);if(!t2)return;
 if(G.selA==null||(G.selA===id&&!G.op)){G.selA=G.selA===id?null:id;G.op=null;BX.pick();render();return}
 if(!G.op){G.selA=id;BX.pick();render();return}
 if(id===G.selA){G.op=null;render();return}
 const A=G.tiles.find(t=>t.id===G.selA);const r=calc(A.v,G.op,t2.v);
 if(r==null){BX.snd('buzz');G.flash=id;say(G.op==='÷'?x('nodiv')||NUM.pick(NUM.tx('bad')):NUM.pick(NUM.tx('bad')));render();setTimeout(()=>{if(G){G.flash=null;render()}},450);return}
 pushHist();const at=G.tiles.indexOf(A);G.tiles=G.tiles.filter(t=>t.id!==A.id&&t.id!==t2.id);const nt={id:G.nextId++,v:r,made:`${A.v} ${G.op} ${t2.v}`};G.tiles.splice(Math.min(at,G.tiles.length),0,nt);
 G.steps++;G.selA=nt.id;G.op=null;G.hintMove=null;G.fresh=false;BX.snd('merge');G.pop=nt.id;
 if(r===G.target){win();return}
 if(G.tiles.length===1){say(NUM.pick(NUM.tx('bad')))}
 render()}
function win(){G.selA=null;render();BX.pop('🎯');vib();const st=G.hintsUsed?1:G.steps<=G.path.length?3:2;BX.finish('win',`🎯 ${G.target} · ${G.steps} ✦`,st)}
function giveUp(){if(G.over)return;const s=solve(G.tiles.map(t=>t.v),G.target)||G.path;G.shown=s;BX.finish('lose',`${NUM.tx('sol')} ${s.map(p=>`${p[0]} ${p[1]} ${p[2]} = ${p[3]}`).join(' · ')}`)}
const CF={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){const g=gen(lvl(),NUM.hard());G={mode:'cifras',daily:!!daily,over:false,busy:false,target:g.target,path:g.path,tiles:g.nums.map((v,i)=>({id:i,v})),nextId:50,selA:null,op:null,hist:[],steps:0,hintsUsed:0,fresh:true,myPts:0,aiPts:0};renderPlay();say(t('o_start_you'))},
 myTurn:()=>!!(G&&!G.over),
 best(){const s=solve(G.tiles.map(t=>t.v),G.target);if(!s||!s.length)return null;const [a,o,b]=s[0];const A=G.tiles.find(t=>t.v===a);const B=G.tiles.find(t=>t.v===b&&t!==A);G.hintMove={a:A&&A.id,b:B&&B.id,o};render();return {id:'h'}},
 master(){const s=solve(G.tiles.map(t=>t.v),G.target);if(!s||!s.length)return;const [a,o,b]=s[0];const A=G.tiles.find(t=>t.v===a);const B=G.tiles.find(t=>t.v===b&&t!==A);G.selA=A.id;G.op=o;tapTile(B.id)},
 bot(){CF.master()},
 render(){const b=$('board');if(!b)return;const hm=G.hintMove||{};
  let h=`<div class="cf"><div class="cft"><small>${NUM.tx('target')}</small><span class="nbig">${G.target}</span></div>`;
  h+=`<div class="cftiles">${G.tiles.map(t2=>`<button class="cfn${G.selA===t2.id?' sel':''}${G.flash===t2.id?' no':''}${G.pop===t2.id?' pop':''}${hm.a===t2.id||(G.op&&hm.b===t2.id)?' hinted':''}${t2.v===G.target?' hit':''}" data-id="${t2.id}"><span class="nbig">${t2.v}</span>${t2.made?`<small>${t2.made}</small>`:''}</button>`).join('')}</div>`;
  h+=`<div class="cfops">${OPS.map(o=>`<button class="cfo${G.op===o?' sel':''}${G.selA!=null&&hm.o===o&&!G.op&&hm.a===G.selA?' hinted':''}" data-o="${o}" ${G.selA==null?'disabled':''}>${o}</button>`).join('')}</div></div>`;
  b.innerHTML=h;G.pop=null;
  b.querySelectorAll('.cfn').forEach(e=>e.onclick=()=>tapTile(+e.dataset.id));
  b.querySelectorAll('.cfo').forEach(e=>e.onclick=()=>{if(G.selA==null)return;G.op=G.op===e.dataset.o?null:e.dataset.o;BX.snd('tick');render()});
  BX.acts(`<button class="mact" id="cfU" ${G.hist.length?'':'disabled'}>↶ ${NUM.tx('undo')}</button><button class="mact" id="cfG">🏳️ ${NUM.tx('give')}</button>`);
  $('cfU').onclick=()=>{if(!G.hist.length||G.over)return;const s=JSON.parse(G.hist.pop());G.tiles=s.tiles;G.nextId=s.next;G.selA=null;G.op=null;BX.snd('wipe');render()};
  $('cfG').onclick=giveUp;
  NUM.score(`🎯 ${G.target}`,`✦ ${G.steps}`);BX.turn(G.over?'':t('q_turn'));NUM.mount(G.fresh)}
};
MODES.cifras=CF;
const s=document.createElement('style');s.textContent=`
#vPlay[data-mode="cifras"] .table{background:radial-gradient(120% 90% at 50% 0%,#3B3F8F,#262A66 60%,#1A1C48);box-shadow:inset 0 0 0 7px #E8C35A,inset 0 0 0 10px #A8822A,0 6px 0 rgba(0,0,0,.18)}
#vPlay[data-mode="cifras"] .score{background:linear-gradient(180deg,#4B4FB0,#33368A);box-shadow:0 3px 0 #1E2060;color:#fff}
body:has(#vPlay[data-mode="cifras"]:not([hidden])){background:#E7E8F5}
@media (prefers-color-scheme:dark){body:has(#vPlay[data-mode="cifras"]:not([hidden])){background:#15162A}}
.cf{width:min(100%,520px);margin:0 auto;display:flex;flex-direction:column;gap:16px;align-items:center}
.cft{display:flex;flex-direction:column;align-items:center;padding:10px 30px 12px;border-radius:18px;background:linear-gradient(180deg,#141633,#0B0C22);box-shadow:inset 0 0 0 3px #E8C35A,0 0 24px rgba(232,195,90,.35);color:#FFD86B}
.cft small{font-weight:800;font-size:13px;color:#C9C3A0}
.cft .nbig{font-size:calc(58px*var(--z,1));font-family:"Courier New",ui-monospace,monospace;letter-spacing:.06em;text-shadow:0 0 12px rgba(255,216,107,.6)}
.cftiles{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
.cfn{min-width:74px;border:0;border-radius:16px;padding:12px 10px 8px;background:linear-gradient(180deg,#FFFDF6,#EFE3C6);color:#2A2418;box-shadow:inset 0 -5px 0 #CDB88B,0 5px 0 rgba(0,0,0,.3);display:flex;flex-direction:column;align-items:center;transition:transform .15s}
.cfn .nbig{font-size:calc(32px*var(--z,1))}.cfn small{font-size:11px;font-weight:800;color:#8A7550;margin-top:2px}
.cfn.sel{transform:translateY(-6px);box-shadow:inset 0 0 0 3px #3DBE8B,inset 0 -5px 0 #CDB88B,0 9px 0 rgba(0,0,0,.3)}
.cfn.hinted{box-shadow:inset 0 0 0 4px #FFC83D,0 5px 0 rgba(0,0,0,.3);animation:ready 1s infinite}
.cfn.no{animation:shake .35s}.cfn.pop{animation:nbump .4s}.cfn.hit{background:linear-gradient(180deg,#7EE0A4,#3FBF74);color:#fff}
.cfops{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;width:min(100%,380px)}
.cfo{border:0;border-radius:50%;aspect-ratio:1;font-size:calc(34px*var(--z,1));font-weight:900;color:#fff;background:radial-gradient(circle at 35% 30%,#FF9F6B,#E5653A);box-shadow:inset 0 -5px 0 #A9431F,0 5px 0 rgba(0,0,0,.3)}
.cfo:nth-child(2){background:radial-gradient(circle at 35% 30%,#7FC4FF,#3A86E0);box-shadow:inset 0 -5px 0 #2160A8,0 5px 0 rgba(0,0,0,.3)}
.cfo:nth-child(3){background:radial-gradient(circle at 35% 30%,#B58CFF,#7C4FE0);box-shadow:inset 0 -5px 0 #5432A8,0 5px 0 rgba(0,0,0,.3)}
.cfo:nth-child(4){background:radial-gradient(circle at 35% 30%,#6FE0B0,#2FB57E);box-shadow:inset 0 -5px 0 #1E8257,0 5px 0 rgba(0,0,0,.3)}
.cfo:disabled{filter:grayscale(.6) brightness(.8)}.cfo.sel{transform:scale(1.12);outline:3px solid #FFE58A}
.cfo.hinted{outline:4px solid #FFC83D;animation:ready 1s infinite}
`;document.head.appendChild(s);
})();
