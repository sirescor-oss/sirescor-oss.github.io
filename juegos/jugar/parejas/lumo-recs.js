/* Lumo te recomienda: promoción cruzada entre los juegos del búho. Archivo común a todos los juegos.
   - Solo recomienda juegos que el jugador no tiene (en Android lo comprueba el complemento nativo LumoApps).
   - Sale dentro de la pantalla de victoria, como mucho una vez cada pocas partidas ganadas.
   - Premio de estrellas al instalar el juego recomendado (una vez por juego).
   Uso: <script src="lumo-recs.js" data-self="com.mesadeparejas.sopa"></script> y LREC.slot(botónSiguiente). */
'use strict';
(function(){
const SELF=(document.currentScript&&document.currentScript.dataset.self)||'';
const BONUS=50,EVERY=3,FIRST=2;
const APPS=[
 {id:'com.mesadeparejas.app',ios:'6852024912',f:'',
  n:{es:'Parejas y Refranes',en:'Proverb Pairs',pt:'Pares de Ditados',it:'Coppie di Proverbi',fr:'Paires de Proverbes',de:'Sprichwort-Paare',nl:'Spreekwoordparen',pl:'Pary przysłów',ru:'Пары пословиц',ja:'ことわざペア',ko:'속담 짝맞추기',zh:'谚语配对'},
  p:{es:'Encuentra las parejas y descubre un refrán en cada nivel',en:'Match the pairs and discover a proverb every level',pt:'Encontre os pares e descubra um ditado a cada nível',it:'Trova le coppie e scopri un proverbio a ogni livello',fr:'Trouve les paires et découvre un proverbe à chaque niveau',de:'Finde die Paare und entdecke in jedem Level ein Sprichwort',nl:'Vind de paren en ontdek elk level een spreekwoord',pl:'Znajdź pary i odkrywaj przysłowie na każdym poziomie',ru:'Находи пары и открывай пословицу на каждом уровне',ja:'ペアを見つけて、毎回ことわざを発見しよう',ko:'짝을 맞추고 레벨마다 속담을 알아보세요',zh:'找到配对，每关发现一句谚语'}},
 {id:'com.mesadeparejas.ahorcado',ios:'6852428844',f:'hue-rotate(140deg)',
  n:{es:'Ahorcado de Refranes',en:'Proverb Hangman',pt:'Forca de Ditados',it:'Impiccato dei Proverbi',fr:'Pendu des Proverbes',de:'Sprichwort-Galgenmännchen',nl:'Galgje met Spreekwoorden',pl:'Wisielec z Przysłowiami',ru:'Виселица: пословицы',ja:'ことわざ当てゲーム',ko:'속담 행맨',zh:'谚语猜猜看'},
  p:{es:'Adivina el refrán letra a letra antes de que Lumo acabe el dibujo',en:'Guess the proverb letter by letter before Lumo finishes the drawing',pt:'Adivinhe o ditado letra por letra antes que o Lumo termine o desenho',it:'Indovina il proverbio lettera per lettera prima che Lumo finisca il disegno',fr:'Devine le proverbe lettre par lettre avant que Lumo finisse le dessin',de:'Errate das Sprichwort Buchstabe für Buchstabe, bevor Lumo fertig zeichnet',nl:'Raad het spreekwoord letter voor letter voordat Lumo klaar is met tekenen',pl:'Zgadnij przysłowie litera po literze, zanim Lumo skończy rysunek',ru:'Угадай пословицу по буквам, пока Лумо не дорисовал',ja:'ルーモが絵を描き終える前に、ことわざを一文字ずつ当てよう',ko:'루모가 그림을 다 그리기 전에 속담을 한 글자씩 맞혀 보세요',zh:'在Lumo画完之前，一个字一个字猜出谚语'}},
 {id:'com.mesadeparejas.sopa',ios:'6852428858',f:'hue-rotate(250deg)',
  n:{es:'Sopa de Letras de Refranes',en:'Proverb Word Search',pt:'Caça-Palavras de Ditados',it:'Cerca Parole dei Proverbi',fr:'Mots Mêlés des Proverbes',de:'Sprichwort-Wortsuche',nl:'Woordzoeker Spreekwoorden',pl:'Wykreślanka z przysłowiami',ru:'Поиск слов: пословицы',ja:'ことわざ文字さがし',ko:'속담 낱말 찾기',zh:'谚语找字游戏'},
  p:{es:'Busca las palabras escondidas de cada refrán',en:'Find the hidden words of each proverb',pt:'Encontre as palavras escondidas de cada ditado',it:'Trova le parole nascoste di ogni proverbio',fr:'Trouve les mots cachés de chaque proverbe',de:'Finde die versteckten Wörter jedes Sprichworts',nl:'Zoek de verborgen woorden van elk spreekwoord',pl:'Znajdź ukryte słowa każdego przysłowia',ru:'Найди спрятанные слова каждой пословицы',ja:'ことわざに隠れた言葉をさがそう',ko:'속담 속에 숨은 낱말을 찾아보세요',zh:'找出每句谚语里藏着的字词'}},
 {id:'com.mesadeparejas.cartas',ios:'6852429202',f:'hue-rotate(330deg) saturate(1.3)',
  n:{es:'Cartas del Búho',en:'Owl Card Games',pt:'Cartas da Coruja',it:'Carte del Gufo',fr:'Cartes du Hibou',de:'Eulen-Karten',nl:'Kaarten van de Uil',pl:'Karty Sowy',ru:'Карты Совы',ja:'フクロウのカード',ko:'부엉이 카드',zh:'猫头鹰纸牌'},
  p:{es:'Brisca, Tute y Chinchón contra Lumo',en:'Classic Spanish card games against Lumo',pt:'Jogos de cartas espanhóis contra o Lumo',it:'Briscola, Tute e Chinchón contro Lumo',fr:'Jeux de cartes espagnols contre Lumo',de:'Spanische Kartenspiele gegen Lumo',nl:'Spaanse kaartspellen tegen Lumo',pl:'Hiszpańskie gry karciane przeciwko Lumo',ru:'Испанские карточные игры против Лумо',ja:'ルーモとスペインのカードゲーム',ko:'루모와 함께하는 스페인 카드 게임',zh:'和Lumo玩西班牙纸牌'}},
 {id:'com.mesadeparejas.parchis',ios:'6852429292',f:'hue-rotate(40deg) saturate(1.4)',
  n:{es:'Parchís, Oca y Dominó',en:'Ludo, Goose & Dominoes',pt:'Ludo, Ganso e Dominó',it:'Ludo, Oca e Domino',fr:'Petits chevaux, Oie et Dominos',de:'Würfelspiele & Domino',nl:'Mens-erger-je-niet & Domino',pl:'Chińczyk, Gęś i Domino',ru:'Лудо, Гусёк и Домино',ja:'すごろく＆ドミノ',ko:'루도·거위·도미노',zh:'飞行棋·鹅棋·多米诺'},
  p:{es:'Los clásicos de toda la vida, con 3D y para jugar con amigos',en:'All-time classics in 3D, also with friends',pt:'Os clássicos de sempre, em 3D e com amigos',it:'I classici di sempre, in 3D e con gli amici',fr:'Les grands classiques en 3D, aussi entre amis',de:'Die Klassiker in 3D, auch mit Freunden',nl:'De klassiekers in 3D, ook met vrienden',pl:'Klasyka w 3D, także z przyjaciółmi',ru:'Вечная классика в 3D, можно с друзьями',ja:'定番ゲームを3Dで、友だちとも',ko:'3D로 즐기는 고전 게임, 친구와 함께도',zh:'经典游戏3D版，也能和朋友一起玩'}},
 {id:'com.mesadeparejas.tablero',ios:'6852429151',f:'hue-rotate(200deg)',
  n:{es:'Juegos de Mesa del Búho',en:'Owl Board Games',pt:'Jogos de Tabuleiro da Coruja',it:'Giochi da Tavolo del Gufo',fr:'Jeux de Société du Hibou',de:'Eulen-Brettspiele',nl:'Bordspellen van de Uil',pl:'Gry planszowe Sowy',ru:'Настольные игры Совы',ja:'フクロウのボードゲーム',ko:'부엉이 보드게임',zh:'猫头鹰棋盘游戏'},
  p:{es:'Ajedrez, Damas, Reversi, Hundir la flota y 7 juegos más',en:'Chess, Checkers, Reversi, Battleship and 7 more',pt:'Xadrez, Damas, Reversi, Batalha Naval e mais 7',it:'Scacchi, Dama, Reversi, Battaglia navale e altri 7',fr:'Échecs, Dames, Reversi, Bataille navale et 7 autres',de:'Schach, Dame, Reversi, Schiffe versenken und 7 mehr',nl:'Schaken, Dammen, Reversi, Zeeslag en nog 7',pl:'Szachy, Warcaby, Reversi, Statki i 7 innych',ru:'Шахматы, шашки, реверси, морской бой и ещё 7',ja:'チェス、チェッカー、リバーシ、海戦ゲームほか7種',ko:'체스, 체커, 리버시, 배틀십 외 7가지',zh:'国际象棋、跳棋、黑白棋、海战棋等11款'}}
 /* Números del Búho: añadir aquí cuando esté publicado en las tiendas */
];
const TX={
 es:{h:'Lumo te recomienda',b:'Probar gratis',bonus:'+{n} ⭐ al instalarlo',have:'Ya lo tengo',thx:'¡Gracias por probar {a}! +{n} ⭐'},
 en:{h:'Lumo recommends',b:'Try it free',bonus:'+{n} ⭐ when you install it',have:'I have it',thx:'Thanks for trying {a}! +{n} ⭐'},
 pt:{h:'Lumo recomenda',b:'Experimentar grátis',bonus:'+{n} ⭐ ao instalar',have:'Já tenho',thx:'Obrigado por experimentar {a}! +{n} ⭐'},
 it:{h:'Lumo ti consiglia',b:'Provalo gratis',bonus:'+{n} ⭐ installandolo',have:'Ce l’ho già',thx:'Grazie per aver provato {a}! +{n} ⭐'},
 fr:{h:'Lumo te conseille',b:'Essayer gratuitement',bonus:'+{n} ⭐ en l’installant',have:'Je l’ai déjà',thx:'Merci d’avoir essayé {a} ! +{n} ⭐'},
 de:{h:'Lumo empfiehlt',b:'Gratis testen',bonus:'+{n} ⭐ beim Installieren',have:'Hab ich schon',thx:'Danke, dass du {a} testest! +{n} ⭐'},
 nl:{h:'Lumo raadt aan',b:'Gratis proberen',bonus:'+{n} ⭐ bij installeren',have:'Heb ik al',thx:'Bedankt voor het proberen van {a}! +{n} ⭐'},
 pl:{h:'Lumo poleca',b:'Wypróbuj za darmo',bonus:'+{n} ⭐ za instalację',have:'Już mam',thx:'Dzięki za wypróbowanie {a}! +{n} ⭐'},
 ru:{h:'Лумо советует',b:'Попробовать бесплатно',bonus:'+{n} ⭐ за установку',have:'Уже есть',thx:'Спасибо, что попробовали {a}! +{n} ⭐'},
 ja:{h:'ルーモのおすすめ',b:'無料で遊ぶ',bonus:'インストールで +{n} ⭐',have:'もう持ってる',thx:'{a}を遊んでくれてありがとう！ +{n} ⭐'},
 ko:{h:'루모의 추천',b:'무료로 해보기',bonus:'설치하면 +{n} ⭐',have:'이미 있어요',thx:'{a}을(를) 해봐 줘서 고마워요! +{n} ⭐'},
 zh:{h:'Lumo推荐',b:'免费试玩',bonus:'安装即得 +{n} ⭐',have:'我已经有了',thx:'谢谢试玩{a}！+{n} ⭐'}};
const LS=k=>{try{return JSON.parse(localStorage.getItem('lrec_'+k))}catch(e){return null}};
const SS=(k,v)=>{try{localStorage.setItem('lrec_'+k,JSON.stringify(v))}catch(e){}};
const lang=()=>{const l=(window.SHOP_A&&SHOP_A.lang&&SHOP_A.lang())||window.LANG||(typeof LANG!=='undefined'?LANG:'es');return TX[l]?l:'en'};
const x=(k,v)=>{let s=TX[lang()][k];if(v)for(const q in v)s=s.split('{'+q+'}').join(v[q]);return s};
const nm=o=>o[lang()]||o.en;
const cap=()=>window.Capacitor||null;
const plat=()=>{const c=cap();return c&&c.getPlatform?c.getPlatform():'web'};
const self=()=>window.APP_ID||SELF;
let installed=LS('inst')||[];
async function scan(){const c=cap();const P=c&&c.Plugins&&c.Plugins.LumoApps;if(!P||plat()!=='android')return installed;
 try{const r=await P.has({ids:APPS.map(a=>a.id)});installed=(r&&r.installed)||[];SS('inst',installed)}catch(e){}return installed}
const done=()=>LS('done')||[];
const markDone=id=>{const d=done();if(!d.includes(id)){d.push(id);SS('done',d)}};
function pick(){const d=done(),last=LS('last');
 const L=APPS.filter(a=>a.id!==self()&&!installed.includes(a.id)&&!d.includes(a.id));if(!L.length)return null;
 const i=(L.findIndex(a=>a.id===last)+1)%L.length;return L[i]}
function url(a){return plat()==='ios'?'https://apps.apple.com/app/id'+a.ios:'https://play.google.com/store/apps/details?id='+a.id}
function addStars(n){
 try{if(typeof store==='function'&&typeof stars==='function'){store('stars',String(stars()+n));try{const e=document.getElementById('starsTotal');if(e)e.textContent=stars()}catch(e){}try{checkTables()}catch(e){}return}}catch(e){}
 try{if(typeof put==='function'&&typeof get==='function'){put('stars',get('stars',0)+n);try{renderTop()}catch(e){}try{SHOP.tile()}catch(e){}return}}catch(e){}
 try{if(window.WKA&&WKA.addStars)WKA.addStars(n)}catch(e){}}
function say(s){try{if(window.SHOP_A&&SHOP_A.toast){SHOP_A.toast(s);return}}catch(e){}try{toast(s)}catch(e){}}
async function claim(){const p=LS('pend');if(!p)return;const a=APPS.find(q=>q.id===p.id);if(!a){SS('pend',null);return}
 const age=Date.now()-p.at;if(age<8000)return;if(age>3*864e5){SS('pend',null);return}
 let ok=false;if(plat()==='android'){await scan();ok=installed.includes(a.id)}else if(plat()==='ios')ok=age>15000;
 if(!ok)return;SS('pend',null);if(done().includes(a.id))return;markDone(a.id);addStars(BONUS);
 setTimeout(()=>say('🦉 '+x('thx',{a:nm(a.n),n:BONUS})),400)}
function css(){if(document.getElementById('lrecCss'))return;const s=document.createElement('style');s.id='lrecCss';s.textContent=`
.lrec{display:grid;grid-template-columns:auto 1fr;column-gap:.75em;row-gap:.55em;align-items:center;text-align:left;margin:.7em 0;padding:.75em .85em;border-radius:18px;background:rgba(124,77,214,.10);border:1.5px solid rgba(124,77,214,.32);color:inherit;animation:lrIn .5s cubic-bezier(.2,1.4,.4,1) both}
.lrec img{width:3.4em;height:3.4em;object-fit:contain;animation:lrBob 2.6s ease-in-out infinite;transform-origin:50% 90%}
.lrec .lt{min-width:0}
.lrec small{display:block;font-size:.72em;font-weight:900;letter-spacing:.06em;text-transform:uppercase;opacity:.7}
.lrec b{display:block;font-size:1.02em;line-height:1.2}
.lrec .lp{display:block;font-size:.85em;opacity:.85;line-height:1.3;margin-top:.15em}
.lrec .lb{grid-column:1/-1;display:flex;align-items:center;gap:.6em;flex-wrap:wrap}
.lrec .lgo{border:0;border-radius:999px;padding:.6em 1.1em;font:inherit;font-weight:900;font-size:.92em;color:#fff;background:linear-gradient(180deg,#8A5CF0,#6236C9);box-shadow:0 3px 0 #43218F;cursor:pointer;white-space:nowrap}
.lrec .lgo:active{transform:translateY(2px);box-shadow:0 1px 0 #43218F}
.lrec .lbn{font-size:.8em;font-weight:800;opacity:.85}
.lrec .lhv{margin-left:auto;border:0;background:none;color:inherit;font:inherit;font-size:.78em;text-decoration:underline;opacity:.65;cursor:pointer;padding:.2em}
.lfest{margin:.5em auto;padding:.45em .9em;width:max-content;max-width:100%;border-radius:999px;font-weight:900;font-size:.92em;color:#4A2A00;background:linear-gradient(180deg,#FFE58A,#F5C04A);box-shadow:0 3px 0 #C8902A;animation:lrIn .5s .2s cubic-bezier(.2,1.4,.4,1) both}
@keyframes lrIn{from{opacity:0;transform:translateY(10px) scale(.96)}}
@keyframes lrBob{0%,100%{transform:rotate(0) translateY(0)}30%{transform:rotate(-6deg) translateY(-2px)}60%{transform:rotate(5deg) translateY(0)}}
@media (prefers-reduced-motion:reduce){.lrec,.lrec img{animation:none}}`;document.head.appendChild(s)}
function card(a){const plain=plat()==='web';
 return `<img src="buho.png" alt="" style="filter:${a.f||'none'}"><span class="lt"><small>🦉 ${x('h')}</small><b>${nm(a.n)}</b><span class="lp">${nm(a.p)}</span></span>
 <span class="lb"><button class="lgo">${x('b')}</button>${plain?'':'<span class="lbn">'+x('bonus',{n:BONUS})+'</span>'}<button class="lhv">${x('have')}</button></span>`}
/* Inserta la recomendación antes de «before» (el botón Siguiente de la pantalla de victoria). force: siempre */
function slot(before,force){if(!before||!before.parentNode)return false;
 const w=(LS('wins')||0)+1;SS('wins',w);const since=w-(LS('shownAt')||0);
 if(!force&&(w<FIRST||(LS('shownAt')&&since<EVERY)))return false;
 const a=pick();if(!a)return false;css();
 const d=document.createElement('div');d.className='lrec';d.innerHTML=card(a);before.parentNode.insertBefore(d,before);
 SS('shownAt',w);SS('last',a.id);
 d.querySelector('.lgo').onclick=()=>{if(!done().includes(a.id))SS('pend',{id:a.id,at:Date.now()});try{window.open(url(a),'_blank')}catch(e){location.href=url(a)}};
 d.querySelector('.lhv').onclick=()=>{markDone(a.id);d.style.transition='opacity .3s,transform .3s';d.style.opacity='0';d.style.transform='scale(.95)';setTimeout(()=>d.remove(),300)};
 return true}

/* Fiestas de Lumo: estrellas dobles en fechas señaladas (coinciden con los eventos de Google Play y App Store) */
const FEST=[
 {id:'reyes',i:'👑',a:'2027-01-02',b:'2027-01-06',n:{es:'Reyes Magos',en:'New Year',pt:'Dia de Reis',it:'Befana',fr:'Épiphanie',de:'Dreikönig',nl:'Driekoningen',pl:'Trzech Króli',ru:'Новый год',ja:'お正月',ko:'새해',zh:'新年'}},
 {id:'valentin',i:'💘',a:'2027-02-12',b:'2027-02-15',n:{es:'San Valentín',en:'Valentine’s',pt:'Dia dos Namorados',it:'San Valentino',fr:'Saint-Valentin',de:'Valentinstag',nl:'Valentijn',pl:'Walentynki',ru:'День влюблённых',ja:'バレンタイン',ko:'밸런타인데이',zh:'情人节'}},
 {id:'pascua',i:'🐣',a:'2027-03-21',b:'2027-03-29',n:{es:'Semana Santa',en:'Easter',pt:'Páscoa',it:'Pasqua',fr:'Pâques',de:'Ostern',nl:'Pasen',pl:'Wielkanoc',ru:'Пасха',ja:'イースター',ko:'부활절',zh:'复活节'}}];
const FX={es:'{e}: estrellas dobles · +{n} ⭐',en:'{e}: double stars · +{n} ⭐',pt:'{e}: estrelas em dobro · +{n} ⭐',it:'{e}: stelle doppie · +{n} ⭐',fr:'{e} : étoiles doublées · +{n} ⭐',de:'{e}: doppelte Sterne · +{n} ⭐',nl:'{e}: dubbele sterren · +{n} ⭐',pl:'{e}: podwójne gwiazdki · +{n} ⭐',ru:'{e}: двойные звёзды · +{n} ⭐',ja:'{e}：星が2倍 · +{n} ⭐',ko:'{e}: 별 2배 · +{n} ⭐',zh:'{e}：星星翻倍 · +{n} ⭐'};
function fest(){const d=new Date(),k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return FEST.find(f=>k>=f.a&&k<=f.b)||null}
/* Suma las estrellas extra de la fiesta y lo muestra en la pantalla de victoria. got = estrellas de la partida */
function festive(before,got){const f=fest();if(!f||!got||!before||!before.parentNode)return 0;css();
 addStars(got);const d=document.createElement('div');d.className='lfest';d.textContent=f.i+' '+(FX[lang()]||FX.en).replace('{e}',nm(f.n)).replace('{n}',got);
 before.parentNode.insertBefore(d,before);return got}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(claim,600)});
window.addEventListener('load',()=>{scan().then(()=>setTimeout(claim,1500))});
window.LREC={slot,festive,fest,FEST,scan,claim,APPS,x,_pick:pick};
})();
