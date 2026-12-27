/* Números del Búho: utilidades y textos comunes de los juegos de números */
'use strict';
(function(){
const N={
es:{app:"Números del Búho",g_calculo:"Cálculo veloz",g_cifras:"Llega al número",g_sudoku:"Sudoku",g_series:"¿Qué número sigue?",g_balanza:"La balanza",g_magico:"Cuadrado mágico",easy:"Fácil",expert:"Experto",mode:"Modo",ok:["¡Bien!","¡Correcto!","¡Eso es!","¡Genial!"],bad:["Casi…","¡Uy! No era esa","Fíjate bien"],owl_pt:"¡Punto para Lumo!",you_pt:"¡Punto para ti!",round:"{a} de {b}",undo:"Deshacer",give:"Me rindo",target:"Objetivo",streak:"¡Racha de {n}!",sol:"Así se llegaba:",check:"Comprobar",clear:"Borrar",pick_theme:"Elige juego",change_theme:"Cambiar de juego",day_msg:"🔢 Números del Búho · Reto del día {d}\n{g}\n¿Le ganas a Lumo? {u}",q_turn:"Te toca",q_wait:"Lumo piensa…",hint_said:"Mira esto 👆",tie_t:"¡Empate!"},
en:{app:"Owl Numbers",g_calculo:"Speed Maths",g_cifras:"Reach the Number",g_sudoku:"Sudoku",g_series:"What Comes Next?",g_balanza:"The Scales",g_magico:"Magic Square",easy:"Easy",expert:"Expert",mode:"Mode",ok:["Nice!","Correct!","That's it!","Great!"],bad:["Almost…","Oops! Not that one","Look carefully"],owl_pt:"Point for Lumo!",you_pt:"Point for you!",round:"{a} of {b}",undo:"Undo",give:"I give up",target:"Target",streak:"{n} in a row!",sol:"Here's one way:",check:"Check",clear:"Clear",pick_theme:"Choose a game",change_theme:"Change game",day_msg:"🔢 Owl Numbers · Daily challenge {d}\n{g}\nCan you beat Lumo? {u}",q_turn:"Your turn",q_wait:"Lumo is thinking…",hint_said:"Look at this 👆",tie_t:"It's a tie!"},
pt:{app:"Números da Coruja",g_calculo:"Cálculo rápido",g_cifras:"Chegue ao número",g_sudoku:"Sudoku",g_series:"Que número vem?",g_balanza:"A balança",g_magico:"Quadrado mágico",easy:"Fácil",expert:"Especialista",mode:"Modo",ok:["Boa!","Certo!","Isso!","Ótimo!"],bad:["Quase…","Ops! Não era essa","Olhe bem"],owl_pt:"Ponto para o Lumo!",you_pt:"Ponto para você!",round:"{a} de {b}",undo:"Desfazer",give:"Desisto",target:"Objetivo",streak:"{n} seguidas!",sol:"Uma forma de chegar:",check:"Verificar",clear:"Apagar",pick_theme:"Escolha o jogo",change_theme:"Mudar de jogo",day_msg:"🔢 Números da Coruja · Desafio do dia {d}\n{g}\nVocê vence o Lumo? {u}",q_turn:"Sua vez",q_wait:"Lumo está pensando…",hint_said:"Veja isto 👆",tie_t:"Empate!"},
it:{app:"Numeri del Gufo",g_calculo:"Calcolo veloce",g_cifras:"Arriva al numero",g_sudoku:"Sudoku",g_series:"Che numero segue?",g_balanza:"La bilancia",g_magico:"Quadrato magico",easy:"Facile",expert:"Esperto",mode:"Modalità",ok:["Brava/o!","Giusto!","Esatto!","Ottimo!"],bad:["Quasi…","Ops! Non era quella","Guarda bene"],owl_pt:"Punto a Lumo!",you_pt:"Punto a te!",round:"{a} di {b}",undo:"Annulla",give:"Mi arrendo",target:"Obiettivo",streak:"{n} di fila!",sol:"Ecco un modo:",check:"Controlla",clear:"Cancella",pick_theme:"Scegli il gioco",change_theme:"Cambia gioco",day_msg:"🔢 Numeri del Gufo · Sfida del giorno {d}\n{g}\nBatti Lumo? {u}",q_turn:"Tocca a te",q_wait:"Lumo pensa…",hint_said:"Guarda qui 👆",tie_t:"Pareggio!"},
fr:{app:"Les Nombres du Hibou",g_calculo:"Calcul éclair",g_cifras:"Atteindre le nombre",g_sudoku:"Sudoku",g_series:"Quel nombre suit ?",g_balanza:"La balance",g_magico:"Carré magique",easy:"Facile",expert:"Expert",mode:"Mode",ok:["Bravo !","Exact !","C'est ça !","Super !"],bad:["Presque…","Oups ! Pas celle-là","Regardez bien"],owl_pt:"Point pour Lumo !",you_pt:"Point pour vous !",round:"{a} sur {b}",undo:"Annuler",give:"J'abandonne",target:"Objectif",streak:"{n} d'affilée !",sol:"Une façon d'y arriver :",check:"Vérifier",clear:"Effacer",pick_theme:"Choisissez un jeu",change_theme:"Changer de jeu",day_msg:"🔢 Les Nombres du Hibou · Défi du jour {d}\n{g}\nBattrez-vous Lumo ? {u}",q_turn:"À vous",q_wait:"Lumo réfléchit…",hint_said:"Regardez ça 👆",tie_t:"Égalité !"},
de:{app:"Eulen-Zahlen",g_calculo:"Blitzrechnen",g_cifras:"Zur Zielzahl",g_sudoku:"Sudoku",g_series:"Welche Zahl folgt?",g_balanza:"Die Waage",g_magico:"Magisches Quadrat",easy:"Leicht",expert:"Profi",mode:"Modus",ok:["Super!","Richtig!","Genau!","Toll!"],bad:["Fast…","Hoppla! Die nicht","Schau genau hin"],owl_pt:"Punkt für Lumo!",you_pt:"Punkt für dich!",round:"{a} von {b}",undo:"Rückgängig",give:"Ich gebe auf",target:"Ziel",streak:"{n} in Folge!",sol:"So geht es:",check:"Prüfen",clear:"Löschen",pick_theme:"Spiel wählen",change_theme:"Spiel wechseln",day_msg:"🔢 Eulen-Zahlen · Tagesrätsel {d}\n{g}\nSchlägst du Lumo? {u}",q_turn:"Du bist dran",q_wait:"Lumo denkt nach…",hint_said:"Schau mal 👆",tie_t:"Unentschieden!"},
nl:{app:"Uilengetallen",g_calculo:"Snel rekenen",g_cifras:"Haal het getal",g_sudoku:"Sudoku",g_series:"Welk getal volgt?",g_balanza:"De weegschaal",g_magico:"Magisch vierkant",easy:"Makkelijk",expert:"Expert",mode:"Stand",ok:["Goed zo!","Juist!","Precies!","Top!"],bad:["Bijna…","Oeps! Die niet","Kijk goed"],owl_pt:"Punt voor Lumo!",you_pt:"Punt voor jou!",round:"{a} van {b}",undo:"Ongedaan",give:"Ik geef op",target:"Doel",streak:"{n} op rij!",sol:"Zo kon het:",check:"Controleer",clear:"Wissen",pick_theme:"Kies een spel",change_theme:"Ander spel",day_msg:"🔢 Uilengetallen · Dagopdracht {d}\n{g}\nVersla jij Lumo? {u}",q_turn:"Jouw beurt",q_wait:"Lumo denkt na…",hint_said:"Kijk hier 👆",tie_t:"Gelijkspel!"},
pl:{app:"Liczby Sowy",g_calculo:"Szybkie liczenie",g_cifras:"Dojdź do liczby",g_sudoku:"Sudoku",g_series:"Jaka liczba dalej?",g_balanza:"Waga",g_magico:"Kwadrat magiczny",easy:"Łatwy",expert:"Ekspert",mode:"Tryb",ok:["Brawo!","Dobrze!","Właśnie!","Super!"],bad:["Prawie…","Ups! Nie ta","Przyjrzyj się"],owl_pt:"Punkt dla Lumo!",you_pt:"Punkt dla ciebie!",round:"{a} z {b}",undo:"Cofnij",give:"Poddaję się",target:"Cel",streak:"{n} z rzędu!",sol:"Można tak:",check:"Sprawdź",clear:"Wyczyść",pick_theme:"Wybierz grę",change_theme:"Zmień grę",day_msg:"🔢 Liczby Sowy · Wyzwanie dnia {d}\n{g}\nPokonasz Lumo? {u}",q_turn:"Twój ruch",q_wait:"Lumo myśli…",hint_said:"Spójrz 👆",tie_t:"Remis!"},
ru:{app:"Числа Совы",g_calculo:"Быстрый счёт",g_cifras:"Дойди до числа",g_sudoku:"Судоку",g_series:"Какое число дальше?",g_balanza:"Весы",g_magico:"Магический квадрат",easy:"Лёгкий",expert:"Эксперт",mode:"Режим",ok:["Молодец!","Верно!","Точно!","Отлично!"],bad:["Почти…","Ой! Не то","Присмотрись"],owl_pt:"Очко Лумо!",you_pt:"Очко тебе!",round:"{a} из {b}",undo:"Отменить",give:"Сдаюсь",target:"Цель",streak:"{n} подряд!",sol:"Вот так можно:",check:"Проверить",clear:"Стереть",pick_theme:"Выбери игру",change_theme:"Другая игра",day_msg:"🔢 Числа Совы · Задача дня {d}\n{g}\nОбыграешь Лумо? {u}",q_turn:"Твой ход",q_wait:"Лумо думает…",hint_said:"Смотри 👆",tie_t:"Ничья!"},
ja:{app:"フクロウの数あそび",g_calculo:"スピード計算",g_cifras:"目標の数へ",g_sudoku:"数独",g_series:"次の数は？",g_balanza:"てんびん",g_magico:"魔方陣",easy:"かんたん",expert:"エキスパート",mode:"モード",ok:["いいね！","正解！","その通り！","すごい！"],bad:["おしい…","あっ、ちがう","よく見て"],owl_pt:"ルモに1点！",you_pt:"あなたに1点！",round:"{a}/{b}",undo:"戻す",give:"降参",target:"目標",streak:"{n}連続！",sol:"答えの一例：",check:"確認",clear:"消す",pick_theme:"ゲームを選ぶ",change_theme:"ゲームを変える",day_msg:"🔢 フクロウの数あそび・今日の挑戦 {d}\n{g}\nルモに勝てる？ {u}",q_turn:"あなたの番",q_wait:"ルモが考え中…",hint_said:"ここを見て 👆",tie_t:"引き分け！"},
ko:{app:"부엉이 숫자놀이",g_calculo:"빠른 계산",g_cifras:"목표 숫자 만들기",g_sudoku:"스도쿠",g_series:"다음 숫자는?",g_balanza:"저울",g_magico:"마방진",easy:"쉬움",expert:"전문가",mode:"모드",ok:["좋아요!","정답!","맞아요!","대단해요!"],bad:["아깝다…","앗! 그게 아니에요","잘 보세요"],owl_pt:"루모 1점!",you_pt:"당신 1점!",round:"{a}/{b}",undo:"되돌리기",give:"포기",target:"목표",streak:"{n}연속!",sol:"이렇게 하면 돼요:",check:"확인",clear:"지우기",pick_theme:"게임 선택",change_theme:"게임 바꾸기",day_msg:"🔢 부엉이 숫자놀이 · 오늘의 도전 {d}\n{g}\n루모를 이길 수 있나요? {u}",q_turn:"당신 차례",q_wait:"루모가 생각 중…",hint_said:"여기 보세요 👆",tie_t:"무승부!"},
zh:{app:"猫头鹰数字游戏",g_calculo:"快速计算",g_cifras:"凑出目标数",g_sudoku:"数独",g_series:"下一个数是？",g_balanza:"天平",g_magico:"幻方",easy:"简单",expert:"专家",mode:"模式",ok:["好！","正确！","就是它！","太棒了！"],bad:["差一点…","哎呀，不是这个","仔细看"],owl_pt:"卢莫得一分！",you_pt:"你得一分！",round:"{a}/{b}",undo:"撤销",give:"认输",target:"目标",streak:"连对{n}个！",sol:"一种算法：",check:"检查",clear:"清除",pick_theme:"选择游戏",change_theme:"换个游戏",day_msg:"🔢 猫头鹰数字游戏 · 每日挑战 {d}\n{g}\n你能赢卢莫吗？ {u}",q_turn:"轮到你",q_wait:"卢莫在思考…",hint_said:"看这里 👆",tie_t:"平局！"}
};
window.NUMTX=N;
/* ayudas propias de los juegos de números */
if((window.APP_ID||'').endsWith('.numeros'))window.POWERS=[
 {id:'fifty',icon:'✂️',name:{es:'Quitar dos',en:'Remove two',pt:'Tirar duas',it:'Togli due',fr:'Retirer deux',de:'Zwei weg',nl:'Twee weg',pl:'Usuń dwie',ru:'Убрать два',ja:'2つ消す',ko:'두 개 지우기',zh:'去掉两个'},
  can:()=>!!(G&&G.q&&G.q.opts&&!G.lock&&!G.over&&!G.hide),run(){const bad=G.q.opts.map((v,i)=>i).filter(i=>G.q.opts[i]!==G.q.ans);G.hide=NUM.shuf(bad).slice(0,2);BX.snd('wipe');render()}},
 {id:'master',icon:'🌟',name:{es:'Jugada maestra',en:'Master move',pt:'Jogada de mestre',it:'Mossa da maestro',fr:'Coup de maître',de:'Meisterzug',nl:'Meesterzet',pl:'Mistrzowski ruch',ru:'Мастерский ход',ja:'名人の一手',ko:'명수',zh:'妙手'},
  can:()=>!!(G&&!G.over&&MODE()&&MODE().master&&MODE().myTurn()),run(){MODE().master()}},
 {id:'slow',icon:'🐢',name:{es:'Lumo despacio',en:'Slow Lumo',pt:'Lumo devagar',it:'Lumo lento',fr:'Lumo au ralenti',de:'Langsamer Lumo',nl:'Trage Lumo',pl:'Powolny Lumo',ru:'Медленный Лумо',ja:'ゆっくりルモ',ko:'느린 루모',zh:'慢吞吞卢莫'},
  can:()=>!!(G&&G.mode==='calculo'&&!G.over&&!G.slow),run(){G.slow=1;owlReact('oh');say('🐢 Zzz…')}}
];
const isNum=()=>(window.APP_ID||'').endsWith('.numeros');
/* en la app de números, estos textos sustituyen a los de juegos de mesa */
if(isNum()&&typeof T!=='undefined'){for(const l in N)if(T[l])Object.assign(T[l],N[l]);try{if(typeof home==='function'&&!$('vHome').hidden)home()}catch(e){}}
const NUM=window.NUM={
 tx:(k,v)=>BX.tx(N,k,v),
 hard:()=>get('numDiff','easy')==='expert',
 r:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),
 pick:a=>a[Math.floor(Math.random()*a.length)],
 shuf:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
 /* opciones: la buena y tres cercanas, distintas y positivas si la buena lo es */
 opts(ans,spread){const s=new Set([ans]);const d=Math.max(1,spread||Math.ceil(Math.abs(ans)*.15)||2);let g=0;while(s.size<4&&g++<200){let v=ans+NUM.pick([-1,1])*NUM.r(1,d);if(g>60)v=ans+NUM.r(-d*3,d*3);if(ans>=0&&v<0)continue;s.add(v)}return NUM.shuf([...s])},
 ok(){say(NUM.pick(NUM.tx('ok')))},bad(){say(NUM.pick(NUM.tx('bad')))},
 /* barra de dificultad (Fácil / Experto) que sale encima del tablero en la app de números */
 diffBar(){if(!isNum())return '';const h=NUM.hard();return `<div class="ndiff"><button data-d="easy" class="${h?'':'on'}">🌱 ${NUM.tx('easy')}</button><button data-d="expert" class="${h?'on':''}">🦉 ${NUM.tx('expert')}</button></div>`},
 mount(show){document.querySelectorAll('.ndiff').forEach(e=>e.remove());if(!show||!isNum()||G.over)return;const b=document.querySelector('#table .rival');if(!b)return;b.insertAdjacentHTML('beforeend',NUM.diffBar());NUM.bindDiff()},
 bindDiff(){document.querySelectorAll('.ndiff button').forEach(b=>b.onclick=()=>{if(get('numDiff','easy')===b.dataset.d)return;put('numDiff',b.dataset.d);BX.snd('tick');newGame()})},
 score(a,b){const el=$('score');if(el)el.innerHTML=`<span class="sc me"><b>${a}</b></span><span class="sc ai"><b>${b}</b></span>`},
 fmt:n=>String(n).replace('-','−')
};
const s=document.createElement('style');s.textContent=`
.ndiff{display:flex;flex-direction:column;gap:5px;flex:none;position:relative;z-index:3}
.ndiff button{border:0;border-radius:12px;padding:5px 9px;font-weight:900;font-size:calc(12.5px*var(--z,1));white-space:nowrap;text-align:left;background:rgba(28,30,44,.78);color:#fff;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)}
/* app de números: menos adornos alrededor para que el tablero sea más grande */
[data-app="numeros"] #turn,[data-app="numeros"] #score .tmid{display:none}
[data-app="numeros"] .sdk{padding:7px 0}
[data-app="numeros"] .sdpad{margin-top:8px}

.ndiff button.on{background:#FFE58A;color:#3A2A08;box-shadow:0 3px 0 #B9861A}
.nbig{font-family:var(--head);font-weight:900;line-height:1}
.nopts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;width:min(100%,460px);margin:14px auto 0}
.nopt{border:0;border-radius:20px;padding:16px 8px;font-family:var(--head);font-weight:900;font-size:calc(34px*var(--z,1));color:#2A2418;background:linear-gradient(180deg,#FFFDF6,#F1E7CF);box-shadow:inset 0 -5px 0 #D5C29A,0 5px 0 rgba(0,0,0,.25);transition:transform .12s}
.nopt.gone{visibility:hidden}
.nopt:active{transform:translateY(3px)}
.nopt.good{background:linear-gradient(180deg,#7EE0A4,#3FBF74);color:#fff;box-shadow:inset 0 -5px 0 #2A8F55,0 5px 0 rgba(0,0,0,.25);animation:nbump .35s}
.nopt.wrong{background:linear-gradient(180deg,#FF9A8F,#E5574A);color:#fff;box-shadow:inset 0 -5px 0 #A9362B,0 5px 0 rgba(0,0,0,.25);animation:shake .35s}
.nopt.hinted{box-shadow:inset 0 0 0 4px #FFC83D,0 5px 0 rgba(0,0,0,.25);animation:ready 1s infinite}
@keyframes nbump{40%{transform:scale(1.08)}}
@keyframes shake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.ndots{display:flex;gap:5px;justify-content:center;margin:6px 0}
.ndots i{width:12px;height:12px;border-radius:50%;background:rgba(255,255,255,.25);box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}
.ndots i.y{background:#58D68D}.ndots i.o{background:#F2A65A}.ndots i.c{background:#FFE58A;animation:ready 1s infinite}
`;document.head.appendChild(s);
})();
