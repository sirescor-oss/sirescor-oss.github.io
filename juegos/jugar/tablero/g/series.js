/* ¿Qué número sigue?: series y patrones */
'use strict';
(function(){
const D={
es:{h:["Mira la serie de números y descubre la regla que siguen.","Elige el número que falta entre las cuatro respuestas.","Son 8 series por partida. Cuantas más aciertes, más estrellas. En modo Experto las reglas son más difíciles."],s:"Descubre la regla y completa la serie",rule:{add:"Suma {k} cada vez",sub:"Resta {k} cada vez",mul:"Multiplica por {k}",alt:"Suma {a} y {b}, alternando",sq:"Son cuadrados: 1, 4, 9, 16…",fib:"Cada uno es la suma de los dos anteriores",grow:"Cada salto es uno más grande",mix:"Multiplica por {a} y suma {b}",two:"Son dos series mezcladas",pr:"Son números primos",tri:"Números triangulares: suma 1, 2, 3, 4…",half:"Divide entre {k}"}},
en:{h:["Look at the series of numbers and work out the rule.","Pick the missing number from the four answers.","There are 8 series per game. More right answers, more stars. Expert mode has harder rules."],s:"Find the rule and complete the series",rule:{add:"Add {k} each time",sub:"Subtract {k} each time",mul:"Multiply by {k}",alt:"Add {a} then {b}, alternating",sq:"Square numbers: 1, 4, 9, 16…",fib:"Each is the sum of the two before",grow:"Each jump is one bigger",mix:"Multiply by {a}, add {b}",two:"Two series mixed together",pr:"Prime numbers",tri:"Triangular numbers: add 1, 2, 3, 4…",half:"Divide by {k}"}},
pt:{h:["Olhe a série de números e descubra a regra.","Escolha o número que falta entre as quatro respostas.","São 8 séries por partida. Quanto mais acertar, mais estrelas. No modo Especialista as regras são mais difíceis."],s:"Descubra a regra e complete a série",rule:{add:"Soma {k} cada vez",sub:"Subtrai {k} cada vez",mul:"Multiplica por {k}",alt:"Soma {a} e {b}, alternando",sq:"Quadrados: 1, 4, 9, 16…",fib:"Cada um é a soma dos dois anteriores",grow:"Cada salto é um maior",mix:"Multiplica por {a} e soma {b}",two:"Duas séries misturadas",pr:"Números primos",tri:"Números triangulares: soma 1, 2, 3, 4…",half:"Divide por {k}"}},
it:{h:["Guarda la serie di numeri e scopri la regola.","Scegli il numero mancante tra le quattro risposte.","Ci sono 8 serie a partita. Più indovini, più stelle. In modalità Esperto le regole sono più difficili."],s:"Scopri la regola e completa la serie",rule:{add:"Aggiungi {k} ogni volta",sub:"Togli {k} ogni volta",mul:"Moltiplica per {k}",alt:"Aggiungi {a} e {b}, alternando",sq:"Quadrati: 1, 4, 9, 16…",fib:"Ognuno è la somma dei due precedenti",grow:"Ogni salto è uno più grande",mix:"Moltiplica per {a} e aggiungi {b}",two:"Due serie mescolate",pr:"Numeri primi",tri:"Numeri triangolari: aggiungi 1, 2, 3, 4…",half:"Dividi per {k}"}},
fr:{h:["Regardez la suite de nombres et trouvez la règle.","Choisissez le nombre manquant parmi les quatre réponses.","8 suites par partie. Plus de bonnes réponses, plus d'étoiles. En mode Expert, les règles sont plus dures."],s:"Trouvez la règle et complétez la suite",rule:{add:"On ajoute {k} à chaque fois",sub:"On enlève {k} à chaque fois",mul:"On multiplie par {k}",alt:"On ajoute {a} puis {b}, en alternance",sq:"Carrés : 1, 4, 9, 16…",fib:"Chacun est la somme des deux précédents",grow:"Chaque saut est un de plus",mix:"On multiplie par {a} et on ajoute {b}",two:"Deux suites mélangées",pr:"Nombres premiers",tri:"Nombres triangulaires : +1, +2, +3, +4…",half:"On divise par {k}"}},
de:{h:["Schau dir die Zahlenreihe an und finde die Regel.","Wähle die fehlende Zahl aus den vier Antworten.","8 Reihen pro Spiel. Je mehr richtig, desto mehr Sterne. Im Profi-Modus sind die Regeln schwerer."],s:"Finde die Regel und ergänze die Reihe",rule:{add:"Jedes Mal plus {k}",sub:"Jedes Mal minus {k}",mul:"Mal {k}",alt:"Abwechselnd plus {a} und plus {b}",sq:"Quadratzahlen: 1, 4, 9, 16…",fib:"Jede ist die Summe der zwei davor",grow:"Jeder Sprung ist eins größer",mix:"Mal {a}, plus {b}",two:"Zwei Reihen gemischt",pr:"Primzahlen",tri:"Dreieckszahlen: +1, +2, +3, +4…",half:"Geteilt durch {k}"}},
nl:{h:["Bekijk de reeks getallen en ontdek de regel.","Kies het ontbrekende getal uit de vier antwoorden.","8 reeksen per spel. Hoe meer goed, hoe meer sterren. Expert heeft moeilijkere regels."],s:"Ontdek de regel en maak de reeks af",rule:{add:"Telkens {k} erbij",sub:"Telkens {k} eraf",mul:"Keer {k}",alt:"Afwisselend {a} en {b} erbij",sq:"Kwadraten: 1, 4, 9, 16…",fib:"Elk is de som van de twee ervoor",grow:"Elke sprong is één groter",mix:"Keer {a}, plus {b}",two:"Twee reeksen door elkaar",pr:"Priemgetallen",tri:"Driehoeksgetallen: +1, +2, +3, +4…",half:"Gedeeld door {k}"}},
pl:{h:["Spójrz na ciąg liczb i odkryj regułę.","Wybierz brakującą liczbę spośród czterech odpowiedzi.","8 ciągów na grę. Im więcej trafień, tym więcej gwiazdek. W trybie Ekspert reguły są trudniejsze."],s:"Odkryj regułę i dokończ ciąg",rule:{add:"Za każdym razem +{k}",sub:"Za każdym razem −{k}",mul:"Razy {k}",alt:"Na zmianę +{a} i +{b}",sq:"Kwadraty: 1, 4, 9, 16…",fib:"Każda to suma dwóch poprzednich",grow:"Każdy skok jest o jeden większy",mix:"Razy {a}, plus {b}",two:"Dwa ciągi przemieszane",pr:"Liczby pierwsze",tri:"Liczby trójkątne: +1, +2, +3, +4…",half:"Dzielimy przez {k}"}},
ru:{h:["Посмотри на ряд чисел и найди правило.","Выбери пропущенное число из четырёх ответов.","8 рядов за игру. Чем больше верных ответов, тем больше звёзд. В режиме Эксперт правила сложнее."],s:"Найди правило и продолжи ряд",rule:{add:"Каждый раз +{k}",sub:"Каждый раз −{k}",mul:"Умножаем на {k}",alt:"По очереди +{a} и +{b}",sq:"Квадраты: 1, 4, 9, 16…",fib:"Каждое — сумма двух предыдущих",grow:"Каждый шаг на один больше",mix:"Умножаем на {a} и прибавляем {b}",two:"Два ряда вперемешку",pr:"Простые числа",tri:"Треугольные числа: +1, +2, +3, +4…",half:"Делим на {k}"}},
ja:{h:["数の並びを見て、決まりを見つけよう。","4つの答えから、抜けている数を選びます。","1回に8問。正解が多いほど星が増えます。エキスパートは決まりが難しめ。"],s:"決まりを見つけて数列を完成",rule:{add:"毎回{k}ずつ足す",sub:"毎回{k}ずつ引く",mul:"{k}倍していく",alt:"{a}と{b}を交互に足す",sq:"平方数：1, 4, 9, 16…",fib:"前の2つの和",grow:"増え方が1ずつ大きくなる",mix:"{a}倍して{b}足す",two:"2つの数列が交互に並ぶ",pr:"素数",tri:"三角数：+1, +2, +3, +4…",half:"{k}で割っていく"}},
ko:{h:["숫자의 나열을 보고 규칙을 찾아요.","네 개의 답 중 빠진 숫자를 고르세요.","한 판에 8문제. 많이 맞힐수록 별이 늘어요. 전문가 모드는 규칙이 더 어려워요."],s:"규칙을 찾아 수열을 완성해요",rule:{add:"매번 {k}씩 더해요",sub:"매번 {k}씩 빼요",mul:"{k}배씩 커져요",alt:"{a}와 {b}를 번갈아 더해요",sq:"제곱수: 1, 4, 9, 16…",fib:"앞의 두 수의 합",grow:"증가폭이 1씩 커져요",mix:"{a}배 하고 {b} 더해요",two:"두 수열이 섞여 있어요",pr:"소수",tri:"삼각수: +1, +2, +3, +4…",half:"{k}로 나눠요"}},
zh:{h:["看看这串数字，找出规律。","从四个答案中选出缺少的数。","每局8题。答对越多，星星越多。专家模式规律更难。"],s:"找出规律，补全数列",rule:{add:"每次加{k}",sub:"每次减{k}",mul:"每次乘{k}",alt:"轮流加{a}和{b}",sq:"平方数：1, 4, 9, 16…",fib:"每个数是前两个数之和",grow:"每次多加1",mix:"乘{a}再加{b}",two:"两个数列交替",pr:"质数",tri:"三角形数：+1, +2, +3, +4…",half:"每次除以{k}"}}
};
const x=(k,v)=>BX.tx(D,k,v);
const rule=(k,v)=>{let s=(D[LANG]||D.en).rule[k];if(v)for(const y in v)s=s.split('{'+y+'}').join(v[y]);return s};
const R=NUM.r,P=NUM.pick;const TOTAL=8;
const PR=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71];
function make(L,hard){const lv=hard?L+5:L;const len=lv<=3?5:6;
 const kinds=lv<=2?['add']:lv<=4?['add','sub','mul2']:lv<=7?['add','sub','mul','alt','grow']:lv<=10?['mul','alt','grow','sq','fib','two','half']:['mix','grow','sq','fib','two','pr','tri','half','alt'];
 const k=P(kinds);let s=[],r;
 if(k==='add'){const a=R(1,lv<=2?5:20),d=R(lv<=2?1:2,lv<=2?3:9);for(let i=0;i<len;i++)s.push(a+d*i);r=rule('add',{k:d})}
 else if(k==='sub'){const d=R(2,9),a=d*len+R(1,20);for(let i=0;i<len;i++)s.push(a-d*i);r=rule('sub',{k:d})}
 else if(k==='mul2'||k==='mul'){const m=k==='mul2'?2:R(2,3),a=R(1,k==='mul2'?3:4);for(let i=0;i<len;i++)s.push(a*m**i);r=rule('mul',{k:m})}
 else if(k==='half'){const m=P([2,2,3]),a=R(1,3)*m**(len-1);for(let i=0;i<len;i++)s.push(a/m**i);r=rule('half',{k:m})}
 else if(k==='alt'){const a=R(1,9),p=R(1,6),q=R(2,9);let v=a;for(let i=0;i<len+1;i++){s.push(v);v+=i%2?q:p}s=s.slice(0,len+1);r=rule('alt',{a:p,b:q})}
 else if(k==='grow'){let v=R(1,10),d=R(1,3);for(let i=0;i<len;i++){s.push(v);v+=d;d++}r=rule('grow')}
 else if(k==='sq'){const o=R(1,4);for(let i=0;i<len;i++)s.push((i+o)**2);r=rule('sq')}
 else if(k==='fib'){let a=R(1,4),b=R(1,5);s=[a,b];while(s.length<len)s.push(s[s.length-1]+s[s.length-2]);r=rule('fib')}
 else if(k==='two'){const a=R(1,5),da=R(2,4),b=R(20,40),db=-R(1,3);for(let i=0;i<len+1;i++)s.push(i%2?b+db*(i>>1):a+da*(i>>1));r=rule('two')}
 else if(k==='mix'){const m=2,c=P([1,-1,2,3]);let v=R(1,4);for(let i=0;i<len;i++){s.push(v);v=v*m+c}r=rule('mix',{a:m,b:NUM.fmt(c)})}
 else if(k==='pr'){const o=R(0,6);s=PR.slice(o,o+len);r=rule('pr')}
 else {const o=R(1,3);for(let i=0;i<len;i++){const n=i+o;s.push(n*(n+1)/2)}r=rule('tri')}
 const hole=(hard&&lv>8&&Math.random()<.35)?R(1,s.length-2):s.length-1;const ans=s[hole];
 return {s,hole,ans,rule:r,opts:NUM.opts(ans,Math.max(2,Math.ceil(Math.abs(ans)*.15)))}}
function answer(i){if(G.lock||G.over)return;G.lock=true;G.pick=i;const ok=G.q.opts[i]===G.q.ans;
 if(ok){G.ok++;G.res.push('y');G.streak++;BX.snd('ding',G.streak);if(G.streak>=3&&G.streak%3===0)BX.snd('combo',4,.15);NUM.ok();vib()}
 else{G.res.push('o');G.streak=0;BX.snd('buzz');say(G.q.rule);owlReact('oh')}
 render();setTimeout(()=>{if(!G||G.mode!=='series'||G.over)return;G.n++;if(G.n>=TOTAL){const line=`✅ ${G.ok}/${TOTAL}`;if(G.ok>=TOTAL/2)BX.finish('win',line,G.ok===TOTAL&&!G.hintsUsed?3:G.ok>=6?2:1);else BX.finish('lose',line);return}next()},ok?800:2200)}
function next(){G.q=make(lvl(),NUM.hard());G.pick=null;G.lock=false;G.hintMove=null;G.hide=null;render()}
const SE={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){G={mode:'series',daily:!!daily,over:false,busy:false,n:0,ok:0,res:[],streak:0,hintsUsed:0,myPts:0,aiPts:0};G.q=make(lvl(),NUM.hard());G.pick=null;renderPlay();say(t('o_start_you'))},
 myTurn:()=>!!(G&&!G.over&&!G.lock),
 best(){G.hintMove=G.q.opts.indexOf(G.q.ans);say(G.q.rule);render();return {id:'h'}},
 master(){answer(G.q.opts.indexOf(G.q.ans))},
 bot(){if(!G.lock)SE.master()},
 render(){const b=$('board');if(!b)return;const q=G.q;
  const dots=Array.from({length:TOTAL},(_,i)=>`<i class="${G.res[i]||(i===G.n?'c':'')}"></i>`).join('');
  const cells=q.s.map((v,i)=>i===q.hole?`<span class="sec hole${G.pick!=null?(G.q.opts[G.pick]===q.ans?' good':' wrong'):''}">${G.pick!=null?NUM.fmt(q.ans):'?'}</span>`:`<span class="sec" style="--d:${i*.07}s">${NUM.fmt(v)}</span>`).join('<i class="sarr">›</i>');
  b.innerHTML=`<div class="se"><div class="ndots">${dots}</div><div class="serow">${cells}</div>${G.pick!=null&&G.q.opts[G.pick]!==q.ans?`<p class="serule">💡 ${q.rule}</p>`:''}<div class="nopts">${q.opts.map((v,i)=>{let c='';if(G.pick!=null){if(v===q.ans)c=' good';else if(i===G.pick)c=' wrong'}if(G.hintMove===i&&G.pick==null)c+=' hinted';if(G.hide&&G.hide.includes(i)&&G.pick==null)c+=' gone';return `<button class="nopt${c}" data-i="${i}">${NUM.fmt(v)}</button>`}).join('')}</div></div>`;
  b.querySelectorAll('.nopt').forEach(e=>e.onclick=()=>answer(+e.dataset.i));
  BX.acts('');NUM.score(`✅ ${G.ok}`,NUM.tx('round',{a:Math.min(G.n+1,TOTAL),b:TOTAL}));BX.turn(G.over?'':t('q_turn'));NUM.mount(G.n===0&&G.pick==null)}
};
MODES.series=SE;
const s=document.createElement('style');s.textContent=`
#vPlay[data-mode="series"] .table{background:radial-gradient(110% 80% at 50% 10%,#FFE7B8,#F6C977 55%,#E9A94A);box-shadow:inset 0 0 0 7px #FFFFFF,inset 0 0 0 10px #D98B2B,0 6px 0 rgba(0,0,0,.18);color:#4A2C08}
#vPlay[data-mode="series"] .score{background:linear-gradient(180deg,#E58A2E,#C26A14);box-shadow:0 3px 0 #8A4A0A;color:#fff}
body:has(#vPlay[data-mode="series"]:not([hidden])){background:#FBF1DF}
@media (prefers-color-scheme:dark){body:has(#vPlay[data-mode="series"]:not([hidden])){background:#221A0E}}
.se{width:min(100%,540px);margin:0 auto}
#vPlay[data-mode="series"] .ndots i{background:rgba(120,70,10,.18);box-shadow:inset 0 0 0 2px rgba(120,70,10,.25)}
#vPlay[data-mode="series"] .ndots i.y{background:#3FBF74}#vPlay[data-mode="series"] .ndots i.o{background:#E5574A}#vPlay[data-mode="series"] .ndots i.c{background:#fff}
.serow{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 0;margin:18px 0 8px}
.sec{min-width:min(11vw,54px);padding:5px;border-radius:50%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:#fff;color:#4A2C08;font-family:var(--head);font-weight:900;font-size:calc(min(4.6vw,24px)*var(--z,1));box-shadow:0 4px 0 #D98B2B,0 6px 10px rgba(120,70,10,.25);animation:secin .4s both;animation-delay:var(--d,0s)}
@keyframes secin{from{transform:scale(.4) translateY(10px);opacity:0}}
.sec.hole{background:#4A2C08;color:#FFE58A;box-shadow:0 4px 0 #2A1804;animation:ready 1.2s infinite}
.sec.hole.good{background:#3FBF74;color:#fff;animation:nbump .4s}.sec.hole.wrong{background:#3FBF74;color:#fff;animation:shake .35s}
.sarr{font-style:normal;font-weight:900;color:#B5691A;font-size:18px}
.serule{text-align:center;font-weight:800;margin:4px 0 0;color:#4A2C08;background:rgba(255,255,255,.7);border-radius:12px;padding:6px 10px}
`;document.head.appendChild(s);
})();
