/* Tienda del búho: las estrellas se gastan en pistas, plumajes, mesas especiales y ayudas.
   Las estrellas ganadas no bajan nunca (medallas, mesas por estrellas…): lo gastado se guarda aparte
   en «starsSpent» y el saldo = ganadas − gastadas. Archivo común a todos los juegos del búho. */
'use strict';
(function(){
const TX={
es:{use:'Usar',t:'Tienda de Lumo',sub:'Gasta tus estrellas en lo que más te guste',bal:'Tienes {n} ⭐',tile:'🛍️ Tienda de Lumo',hints:'Pistas',looks:'Plumajes',tables:'Mesas',powers:'Ayudas',h:'{n} pistas',h1:'1 pista',buy:'{n} ⭐',own:'Tuyo',wear:'Ponérselo',on:'Puesto',need:'Te faltan {n} ⭐',ok:'¡Comprado!',early:'Úsala ya, sin esperar al nivel {n}',lv:'Desde el nivel {n}',got:'Ya la tienes',close:'Cerrar',play:'Juega y gana al búho para conseguir más estrellas',def:'La de cada juego',confirm:'¿Gastar {n} ⭐?',yes:'Sí, comprar',no:'No'},
en:{use:'Use',t:'Lumo’s shop',sub:'Spend your stars on whatever you like',bal:'You have {n} ⭐',tile:'🛍️ Lumo’s shop',hints:'Hints',looks:'Feathers',tables:'Tables',powers:'Helpers',h:'{n} hints',h1:'1 hint',buy:'{n} ⭐',own:'Yours',wear:'Wear it',on:'Wearing',need:'You need {n} more ⭐',ok:'Bought!',early:'Use it now, no need to reach level {n}',lv:'From level {n}',got:'Already yours',close:'Close',play:'Beat the owl to earn more stars',def:'Each game’s own',confirm:'Spend {n} ⭐?',yes:'Yes, buy',no:'No'},
pt:{use:'Usar',t:'Loja do Lumo',sub:'Gaste suas estrelas no que mais gostar',bal:'Você tem {n} ⭐',tile:'🛍️ Loja do Lumo',hints:'Dicas',looks:'Plumagens',tables:'Mesas',powers:'Ajudas',h:'{n} dicas',h1:'1 dica',buy:'{n} ⭐',own:'Sua',wear:'Usar',on:'Em uso',need:'Faltam {n} ⭐',ok:'Comprado!',early:'Use já, sem esperar o nível {n}',lv:'A partir do nível {n}',got:'Já é sua',close:'Fechar',play:'Vença a coruja para ganhar mais estrelas',def:'A de cada jogo',confirm:'Gastar {n} ⭐?',yes:'Sim, comprar',no:'Não'},
it:{use:'Usa',t:'Negozio di Lumo',sub:'Spendi le tue stelle in ciò che preferisci',bal:'Hai {n} ⭐',tile:'🛍️ Negozio di Lumo',hints:'Aiuti',looks:'Piumaggi',tables:'Tavoli',powers:'Poteri',h:'{n} aiuti',h1:'1 aiuto',buy:'{n} ⭐',own:'Tuo',wear:'Indossa',on:'Indossato',need:'Ti mancano {n} ⭐',ok:'Comprato!',early:'Usalo subito, senza aspettare il livello {n}',lv:'Dal livello {n}',got:'Già tuo',close:'Chiudi',play:'Batti il gufo per avere più stelle',def:'Quello di ogni gioco',confirm:'Spendere {n} ⭐?',yes:'Sì, compra',no:'No'},
fr:{use:'Utiliser',t:'Boutique de Lumo',sub:'Dépensez vos étoiles comme vous voulez',bal:'Vous avez {n} ⭐',tile:'🛍️ Boutique de Lumo',hints:'Indices',looks:'Plumages',tables:'Tables',powers:'Aides',h:'{n} indices',h1:'1 indice',buy:'{n} ⭐',own:'À vous',wear:'Porter',on:'Porté',need:'Il manque {n} ⭐',ok:'Acheté !',early:'Utilisez-la tout de suite, sans attendre le niveau {n}',lv:'Dès le niveau {n}',got:'Déjà à vous',close:'Fermer',play:'Battez le hibou pour gagner des étoiles',def:'Celle de chaque jeu',confirm:'Dépenser {n} ⭐ ?',yes:'Oui, acheter',no:'Non'},
de:{use:'Nutzen',t:'Lumos Laden',sub:'Gib deine Sterne für das aus, was dir gefällt',bal:'Du hast {n} ⭐',tile:'🛍️ Lumos Laden',hints:'Tipps',looks:'Gefieder',tables:'Tische',powers:'Hilfen',h:'{n} Tipps',h1:'1 Tipp',buy:'{n} ⭐',own:'Deins',wear:'Anziehen',on:'Angezogen',need:'Es fehlen {n} ⭐',ok:'Gekauft!',early:'Jetzt nutzen, ohne Level {n} abzuwarten',lv:'Ab Level {n}',got:'Schon deins',close:'Schließen',play:'Schlag die Eule für mehr Sterne',def:'Der jedes Spiels',confirm:'{n} ⭐ ausgeben?',yes:'Ja, kaufen',no:'Nein'},
nl:{use:'Gebruiken',t:'Winkel van Lumo',sub:'Besteed je sterren aan wat je leuk vindt',bal:'Je hebt {n} ⭐',tile:'🛍️ Winkel van Lumo',hints:'Hints',looks:'Veren',tables:'Tafels',powers:'Hulpjes',h:'{n} hints',h1:'1 hint',buy:'{n} ⭐',own:'Van jou',wear:'Aantrekken',on:'Aan',need:'Nog {n} ⭐ nodig',ok:'Gekocht!',early:'Nu gebruiken, zonder op level {n} te wachten',lv:'Vanaf level {n}',got:'Al van jou',close:'Sluiten',play:'Versla de uil voor meer sterren',def:'Die van elk spel',confirm:'{n} ⭐ uitgeven?',yes:'Ja, kopen',no:'Nee'},
pl:{use:'Użyj',t:'Sklep Lumo',sub:'Wydaj gwiazdki na to, co lubisz',bal:'Masz {n} ⭐',tile:'🛍️ Sklep Lumo',hints:'Podpowiedzi',looks:'Upierzenia',tables:'Stoły',powers:'Pomoce',h:'{n} podpowiedzi',h1:'1 podpowiedź',buy:'{n} ⭐',own:'Twoje',wear:'Załóż',on:'Założone',need:'Brakuje {n} ⭐',ok:'Kupione!',early:'Użyj od razu, bez czekania na poziom {n}',lv:'Od poziomu {n}',got:'Już twoje',close:'Zamknij',play:'Pokonaj sowę, by zdobyć więcej gwiazdek',def:'Ten z każdej gry',confirm:'Wydać {n} ⭐?',yes:'Tak, kup',no:'Nie'},
ru:{use:'Выбрать',t:'Лавка Лумо',sub:'Тратьте звёзды на то, что нравится',bal:'У вас {n} ⭐',tile:'🛍️ Лавка Лумо',hints:'Подсказки',looks:'Оперение',tables:'Столы',powers:'Помощь',h:'{n} подсказок',h1:'1 подсказка',buy:'{n} ⭐',own:'Ваше',wear:'Надеть',on:'Надето',need:'Не хватает {n} ⭐',ok:'Куплено!',early:'Сразу, без ожидания уровня {n}',lv:'С уровня {n}',got:'Уже ваше',close:'Закрыть',play:'Обыгрывайте сову, чтобы получить больше звёзд',def:'Свой у каждой игры',confirm:'Потратить {n} ⭐?',yes:'Да, купить',no:'Нет'},
ja:{use:'使う',t:'ルモのお店',sub:'星を好きなものに使おう',bal:'星 {n} ⭐',tile:'🛍️ ルモのお店',hints:'ヒント',looks:'羽の色',tables:'テーブル',powers:'おたすけ',h:'ヒント {n}こ',h1:'ヒント 1こ',buy:'{n} ⭐',own:'もってる',wear:'着る',on:'着用中',need:'あと {n} ⭐',ok:'買いました！',early:'レベル{n}を待たずに使える',lv:'レベル{n}から',got:'もってます',close:'とじる',play:'フクロウに勝って星を集めよう',def:'ゲームごとのもの',confirm:'{n} ⭐ 使いますか？',yes:'買う',no:'やめる'},
ko:{use:'사용',t:'루모 상점',sub:'별을 원하는 곳에 쓰세요',bal:'별 {n} ⭐',tile:'🛍️ 루모 상점',hints:'힌트',looks:'깃털',tables:'테이블',powers:'도우미',h:'힌트 {n}개',h1:'힌트 1개',buy:'{n} ⭐',own:'보유',wear:'입기',on:'착용 중',need:'{n} ⭐ 부족',ok:'구매 완료!',early:'레벨 {n}을 기다리지 않고 바로 사용',lv:'레벨 {n}부터',got:'이미 보유',close:'닫기',play:'부엉이를 이기고 별을 더 모으세요',def:'게임별 기본',confirm:'{n} ⭐ 쓸까요?',yes:'구매',no:'아니요'},
zh:{use:'使用',t:'卢莫的商店',sub:'用星星换你喜欢的东西',bal:'你有 {n} ⭐',tile:'🛍️ 卢莫的商店',hints:'提示',looks:'羽毛',tables:'桌面',powers:'帮手',h:'{n} 个提示',h1:'1 个提示',buy:'{n} ⭐',own:'已拥有',wear:'穿上',on:'穿着',need:'还差 {n} ⭐',ok:'买好了！',early:'现在就用，不用等到第{n}关',lv:'第{n}关起',got:'已拥有',close:'关闭',play:'赢猫头鹰来获得更多星星',def:'每个游戏自己的',confirm:'花 {n} ⭐？',yes:'买',no:'不'}};
/* mesas especiales (se ven en los juegos que tienen mesa) */
const SKINS=[
 ['def',0,{es:'Original',en:'Original',pt:'Original',it:'Originale',fr:'Originale',de:'Original',nl:'Origineel',pl:'Oryginalny',ru:'Обычный',ja:'オリジナル',ko:'기본',zh:'原版'},''],
 ['marmol',120,{es:'Mármol',en:'Marble',pt:'Mármore',it:'Marmo',fr:'Marbre',de:'Marmor',nl:'Marmer',pl:'Marmur',ru:'Мрамор',ja:'大理石',ko:'대리석',zh:'大理石'},'radial-gradient(120% 100% at 35% 25%,#FFFFFF,#E9E6E0 55%,#CFC9BF)'],
 ['nogal',160,{es:'Nogal',en:'Walnut',pt:'Nogueira',it:'Noce',fr:'Noyer',de:'Nussbaum',nl:'Notenhout',pl:'Orzech',ru:'Орех',ja:'ウォルナット',ko:'호두나무',zh:'胡桃木'},'repeating-linear-gradient(92deg,rgba(0,0,0,.07) 0 3px,transparent 3px 11px),linear-gradient(170deg,#7A4B2A,#55311A 60%,#3E220F)'],
 ['estrellas',220,{es:'Noche estrellada',en:'Starry night',pt:'Noite estrelada',it:'Notte stellata',fr:'Nuit étoilée',de:'Sternennacht',nl:'Sterrennacht',pl:'Gwiaździsta noc',ru:'Звёздная ночь',ja:'星空',ko:'별밤',zh:'星空'},'radial-gradient(1.5px 1.5px at 20% 30%,#fff,transparent),radial-gradient(1px 1px at 70% 20%,#fff,transparent),radial-gradient(1.5px 1.5px at 40% 80%,#fff,transparent),radial-gradient(1px 1px at 85% 65%,#fff,transparent),radial-gradient(1px 1px at 10% 70%,#fff,transparent),radial-gradient(120% 100% at 50% 30%,#2B3470,#1A1F4A 60%,#0E1130)'],
 ['oro',350,{es:'Dorada',en:'Golden',pt:'Dourada',it:'Dorato',fr:'Dorée',de:'Golden',nl:'Goud',pl:'Złoty',ru:'Золотой',ja:'ゴールド',ko:'황금',zh:'金色'},'linear-gradient(125deg,rgba(255,255,255,.35),transparent 35%),radial-gradient(120% 100% at 50% 30%,#E8C25A,#C79A32 60%,#9C7420)']];
const LOOK_COST=[0,40,60,80,100,130,160,200,300];
const HINT_PACKS=[[1,15],[5,60],[12,120]];
const POW_COST=[60,150,250];

/* —— adaptador: los 4 juegos con extras.js comparten get/put; Mesa de Parejas trae el suyo (window.SHOP_A) —— */
const A=window.SHOP_A||{
 lang:()=>window.LANG||'es',
 get:(k,d)=>get(k,d),put:(k,v)=>put(k,v),
 earned:()=>get('stars',0),
 hints:()=>(typeof hints==='function'?hints():get('hints',3)),addHints:n=>put('hints',(typeof hints==='function'?hints():get('hints',3))+n),
 looks:()=>window.EX&&EX.LOOKS||null,lookNow:()=>get('look',0),setLook:i=>{put('look',i);EX.applyLook()},ownLooks:()=>get('looks',[0]),addLook:i=>{const u=get('looks',[0]);if(!u.includes(i))u.push(i);put('looks',u)},
 powers:()=>window.POWERS?window.POWERS.map((p,i)=>({icon:p.icon,name:p.name,need:(window.EX&&EX.PW_LV||[4,10,15])[i]})):null,
 level:()=>(typeof lvl==='function'?lvl():1),
 hasTable:()=>!!document.querySelector('.table'),
 refresh:()=>{try{renderTop()}catch(e){}try{if(typeof hintLabel==='function'&&(typeof G!=='undefined'?G:null))hintLabel()}catch(e){}try{if(window.EX&&(typeof G!=='undefined'?G:null))EX.renderPowers()}catch(e){}SHOP.tile()},
 sfx:k=>{try{if(window.BX&&BX.snd)BX.snd(k==='ok'?'goal':'nope');else sfx(k==='ok'?'win':'bad')}catch(e){}},
 toast:s=>{try{toast(s)}catch(e){}}};
const L=()=>A.lang();
const x=(k,v)=>{let s=(TX[L()]||TX.en)[k]||TX.es[k];if(v)for(const q in v)s=s.split('{'+q+'}').join(v[q]);return s};
const nm=o=>o[L()]||o.en;
const bal=()=>Math.max(0,(A.earned()||0)-(A.get('starsSpent',0)||0));
const spend=n=>{A.put('starsSpent',(A.get('starsSpent',0)||0)+n)};
function applySkin(){const s=A.get('skin','def'),i=SKINS.findIndex(q=>q[0]===s),r=document.documentElement;if(i>0){r.dataset.skin=s;r.style.setProperty('--skin',SKINS[i][3])}else{delete r.dataset.skin;r.style.removeProperty('--skin')}}
function css(){if(document.getElementById('shopCss'))return;const st=document.createElement('style');st.id='shopCss';st.textContent=`
html[data-skin] .table{background:var(--skin)!important}
html[data-skin=marmol] .table,html[data-skin=oro] .table{color:#2B2114}
.shopOv{position:fixed;inset:0;z-index:9000;background:rgba(20,12,40,.55);display:flex;align-items:flex-end;justify-content:center;animation:shF .25s ease}
@media (min-width:700px){.shopOv{align-items:center}}
@keyframes shF{from{opacity:0}}@keyframes shU{from{transform:translateY(40px);opacity:0}}
.shop{font-size:calc(15px*var(--z,1));width:min(100%,calc(560px*var(--z,1)));max-height:92vh;overflow:auto;background:linear-gradient(180deg,#FFF9EC,#FFF3DA);color:#2A1E10;border-radius:26px 26px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));box-shadow:0 -10px 40px rgba(0,0,0,.35);animation:shU .35s cubic-bezier(.2,.9,.3,1.2);font-family:inherit}
@media (min-width:700px){.shop{border-radius:26px}}
.shop .shHead{display:flex;align-items:center;gap:12px}
.shop .shHead img{width:4.6em;flex:none;filter:drop-shadow(0 4px 4px rgba(0,0,0,.2))}
.shop h2{margin:0;font-size:1.35em}.shop .shSub{margin:2px 0 0;color:#7A6446;font-size:.92em}
.shop .shBal{margin:12px auto 10px;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:900;font-size:1.25em;background:linear-gradient(180deg,#3B2A12,#24180A);color:#FFE08A;border-radius:999px;padding:8px 18px;width:max-content;box-shadow:inset 0 0 0 2px #E2B54C,0 4px 0 rgba(0,0,0,.2)}
.shop .shBal.bump{animation:shB .45s}@keyframes shB{40%{transform:scale(1.15)}}
.shTabs{display:flex;gap:6px;background:rgba(0,0,0,.06);padding:4px;border-radius:16px;margin-bottom:12px}
.shTabs button{flex:1;border:0;background:none;border-radius:12px;padding:9px 4px;font-weight:800;color:#6B573A;font-size:.92em;min-width:0}
.shTabs button.on{background:#fff;color:#2A1E10;box-shadow:0 2px 0 rgba(0,0,0,.1)}
.shGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(10em,1fr));gap:10px}
.shItem{position:relative;border:0;border-radius:18px;background:#fff;padding:12px 10px 10px;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:0 4px 0 rgba(0,0,0,.08),inset 0 0 0 2px rgba(0,0,0,.05);color:inherit;font-weight:700;text-align:center;min-width:0}
.shItem .ic{font-size:2.6em;line-height:1.1}.shItem img{width:4.2em;height:4.2em;object-fit:contain}
.shItem .sw{width:100%;height:3.8em;border-radius:12px;box-shadow:inset 0 0 0 3px rgba(0,0,0,.18),0 3px 0 rgba(0,0,0,.15)}
.shItem .nm{font-size:.95em}.shItem .ds{font-size:.78em;color:#7A6446;font-weight:600}
.shItem .pr{margin-top:auto;border-radius:999px;padding:6px 14px;font-weight:900;background:linear-gradient(180deg,#FFD45A,#F2B321);color:#3A2A08;box-shadow:0 3px 0 #B9861A}
.shItem.cant .pr{background:#EEE6D6;color:#6E5C40;box-shadow:0 3px 0 #D2C6AE}
.shItem.own .pr{background:linear-gradient(180deg,#56C98A,#2FA567);color:#fff;box-shadow:0 3px 0 #1F7A4A}
.shItem.cur{box-shadow:0 0 0 3px #F2B321,0 4px 0 rgba(0,0,0,.08)}
.shItem:active{transform:translateY(2px)}
.shItem .tag{position:absolute;top:8px;right:8px;font-size:.7em;background:#2A1E10;color:#FFE08A;border-radius:8px;padding:2px 6px}
.shNote{margin:12px 0 4px;text-align:center;color:#7A6446;font-size:.88em}
.shClose{display:block;width:100%;margin-top:12px;border:0;border-radius:16px;padding:12px;font-weight:800;background:rgba(0,0,0,.07);color:#2A1E10;font-size:1em}
.shConf{position:fixed;inset:0;z-index:9050;display:flex;align-items:center;justify-content:center;background:rgba(20,12,40,.35)}.shConf>div{background:#FFF9EC;border-radius:22px;padding:20px 18px;box-shadow:0 10px 30px rgba(0,0,0,.35);animation:shU .25s}
.shConf>div{text-align:center}.shConf p{font-weight:900;font-size:1.2em;margin:0 0 12px}
.shConf button{border:0;border-radius:14px;padding:12px 20px;font-weight:900;margin:0 4px;font-size:1em}
.shConf .y{background:linear-gradient(180deg,#FFD45A,#F2B321);color:#3A2A08;box-shadow:0 3px 0 #B9861A}.shConf .n{background:#EEE6D6;color:#6B573A}
.shFly{position:fixed;z-index:9100;font-size:28px;pointer-events:none;transition:transform .7s cubic-bezier(.3,.7,.4,1),opacity .7s}
.shopTile{grid-column:1/-1;background:linear-gradient(180deg,#FFE7A3,#FFD35C)!important;color:#3A2A08!important;box-shadow:0 4px 0 #C9951E,inset 0 0 0 2px rgba(255,255,255,.5)!important}
.shopTile small{color:#6B4E10!important}
#topStars{cursor:pointer}
`;document.head.appendChild(st)}
let tab='hints';
function open(start){css();if(start)tab=start;if(!A.looks()&&tab==='looks')tab='hints';
 const ov=document.createElement('div');ov.className='shopOv';ov.innerHTML='<div class="shop" role="dialog" aria-modal="true"></div>';document.body.appendChild(ov);
 ov.addEventListener('click',e=>{if(e.target===ov)closeS()});
 const sh=ov.firstChild;
 function closeS(){ov.remove();A.refresh()}
 function draw(){
  const tabs=[['hints','💡'],A.looks()?['looks','🦉']:null,A.hasTable()?['tables','🎨']:null,A.powers()&&A.powers().length?['powers','🪄']:null].filter(Boolean);
  if(!tabs.find(q=>q[0]===tab))tab='hints';
  const b=bal();let items='';
  if(tab==='hints')items=HINT_PACKS.map(([n,c],i)=>card({ic:'💡'.repeat(Math.min(3,i+1)),nm:n===1?x('h1'):x('h',{n}),c,k:'h'+i,tag:i===2?'−33%':i===1?'−20%':''}));
  if(tab==='looks'){const LK=A.looks(),own=A.ownLooks(),cur=A.lookNow();items=LK.map((l,i)=>{const o=own.includes(i);return card({img:true,flt:l[1]||'none',rb:l[0]==='arcoiris',nm:nm(l[2]),c:LOOK_COST[i]||0,k:'l'+i,own:o,cur:i===cur})})}
  if(tab==='tables'){const own=A.get('skins',['def']),cur=A.get('skin','def');items=SKINS.map((s,i)=>card({sw:s[3]||'linear-gradient(135deg,#2E9A66,#1E7A4F 50%,#7A4A2A 50%,#A9713F)',nm:s[0]==='def'?x('def'):nm(s[2]),c:s[1],k:'s'+i,own:own.includes(s[0]),cur:s[0]===cur}))}
  if(tab==='powers'){const P=A.powers(),own=A.get('pwOwn',[]),l=A.level();items=P.map((p,i)=>{const has=l>=p.need||own.includes(i);return card({ic:p.icon,nm:nm(p.name),ds:has?x('got'):x('early',{n:p.need}),c:POW_COST[i]||200,k:'p'+i,own:has,done:has})})}
  sh.innerHTML=`<div class="shHead"><img src="buho.png" alt=""><div><h2>${x('t')}</h2><p class="shSub">${x('sub')}</p></div></div>
   <div class="shBal" id="shBal">⭐ ${b}</div>
   <div class="shTabs">${tabs.map(([k,i])=>`<button data-t="${k}" class="${k===tab?'on':''}">${i} ${x(k)}</button>`).join('')}</div>
   <div class="shGrid">${[].concat(items).join("")}</div><p class="shNote">${x('play')}</p><button class="shClose">${x('close')}</button>`;
  sh.querySelectorAll('[data-t]').forEach(e=>e.onclick=()=>{tab=e.dataset.t;draw()});
  sh.querySelector('.shClose').onclick=closeS;
  sh.querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>act(e.dataset.k,e));
 }
 function card(o){const b=bal(),can=b>=o.c;const cls=['shItem',o.own?'own':(!can&&o.c?'cant':''),o.cur?'cur':''].join(' ');
  const vis=o.img?`<img src="buho.png" alt="" style="filter:${o.flt}${o.rb?';animation:exRb 6s linear infinite':''}">`:o.sw?`<span class="sw" style="background:${o.sw}"></span>`:`<span class="ic">${o.ic}</span>`;
  const pr=o.own?(o.done?'✓':o.cur?x('on'):x(o.sw?'use':'wear')):(o.c?x('buy',{n:o.c}):x('own'));
  return `<button class="${cls}" data-k="${o.k}">${o.tag?`<span class="tag">${o.tag}</span>`:''}${vis}<span class="nm">${o.nm}</span>${o.ds?`<span class="ds">${o.ds}</span>`:''}<span class="pr">${pr}</span></button>`}
 function confirmBuy(c,el,fn){const b=bal();if(b<c){A.sfx('bad');A.toast(x('need',{n:c-b}));el.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:260});return}
  const d=document.createElement('div');d.className='shConf';d.innerHTML=`<div><p>${x('confirm',{n:c})}</p><button class="y">${x('yes')}</button><button class="n">${x('no')}</button></div>`;
  ov.appendChild(d);d.querySelector('.n').onclick=()=>d.remove();
  d.querySelector('.y').onclick=()=>{spend(c);fn();A.sfx('ok');try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}d.remove();A.toast('✅ '+x('ok'));fly(el);draw();const bb=sh.querySelector('#shBal');bb.classList.add('bump');A.refresh()}}
 function fly(el){try{const r=el.getBoundingClientRect(),t=document.getElementById('topStars');const f=document.createElement('div');f.className='shFly';f.textContent='✨';f.style.left=r.left+r.width/2-14+'px';f.style.top=r.top+'px';document.body.appendChild(f);requestAnimationFrame(()=>{f.style.transform='translateY(-120px) scale(1.6)';f.style.opacity='0'});setTimeout(()=>f.remove(),800)}catch(e){}}
 function act(k,el){const ty=k[0],i=+k.slice(1);
  if(ty==='h'){const [n,c]=HINT_PACKS[i];confirmBuy(c,el,()=>A.addHints(n))}
  if(ty==='l'){const own=A.ownLooks();if(own.includes(i)){A.setLook(i);A.sfx('ok');draw();return}confirmBuy(LOOK_COST[i],el,()=>{A.addLook(i);A.setLook(i)})}
  if(ty==='s'){const s=SKINS[i],own=A.get('skins',['def']);const wear=()=>{A.put('skin',s[0]);applySkin()};if(own.includes(s[0])||!s[1]){wear();A.sfx('ok');draw();return}confirmBuy(s[1],el,()=>{own.push(s[0]);A.put('skins',own);wear()})}
  if(ty==='p'){const P=A.powers(),own=A.get('pwOwn',[]);if(A.level()>=P[i].need||own.includes(i))return;confirmBuy(POW_COST[i],el,()=>{own.push(i);A.put('pwOwn',own)})}}
 draw();
}
/* botón en la pantalla de inicio y saldo en la barra */
function tile(){const row=document.querySelector('#vHome .row');if(!row)return;let b=document.getElementById('bShop');
 if(!b){b=document.createElement('button');b.id='bShop';b.className='tile shopTile';b.innerHTML='<span></span><small></small>';b.onclick=()=>open();row.appendChild(b)}
 b.firstChild.textContent=x('tile');b.lastChild.textContent=x('bal',{n:bal()})}
function hookTop(){const t=document.getElementById('topStars');if(t&&!t.dataset.shop){t.dataset.shop=1;t.addEventListener('click',()=>open())}}
window.SHOP={open,tile,bal,applySkin,x,init(){css();applySkin();hookTop();tile()}};
/* el marcador de arriba muestra el saldo que se puede gastar */
const st0=setInterval(()=>{const t=document.getElementById('topStars');if(!t)return;clearInterval(st0);
 new MutationObserver(()=>{const n=bal();if(!t.textContent.includes(String(n))){t.dataset.shopFix=1;t.textContent=t.textContent.replace(/\d+/,String(n))}}).observe(t,{childList:true,characterData:true,subtree:true});
 t.textContent=t.textContent.replace(/\d+/,String(bal()))},300);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>SHOP.init());else setTimeout(()=>SHOP.init(),0);
})();
