/* Extras comunes de los juegos del búho:
   - premio ×2 viendo un anuncio al ganar
   - regalo sorpresa del búho cada pocas partidas (plumajes nuevos y pistas)
   - ayudas con candado que se abren en los niveles 4, 10 y 15 (una vez por partida)
   - botón de quitar anuncios siempre a mano
   Cada juego define window.POWERS (en powers.js) y llama a EX.init(). */
(function(){
const TX={
es:{x2:'🎬 Ver anuncio: +{n} ⭐',x2ok:'✅ +{n} ⭐',gift:'Regalo del búho',more:'{a} de {b} partidas para el regalo',open:'🎁 ¡Abrir el regalo!',newlook:'¡Nuevo plumaje para el búho!',wear:'¡Póntelo!',keep:'Seguir',looks:'🦉 Plumaje del búho',locked:'🔒 Gana más regalos para estrenarlo',once:'Ayudas: 1 vez por partida',unlock:'🔓 ¡Nueva ayuda: {x}!',noads:'Sin anuncios'},
en:{x2:'🎬 Watch an ad: +{n} ⭐',x2ok:'✅ +{n} ⭐',gift:'Owl gift',more:'{a} of {b} games to the gift',open:'🎁 Open the gift!',newlook:'New feathers for the owl!',wear:'Wear it!',keep:'Continue',looks:'🦉 Owl feathers',locked:'🔒 Win more gifts to unlock it',once:'Boosters: once per game',unlock:'🔓 New booster: {x}!',noads:'No ads'},
pt:{x2:'🎬 Ver anúncio: +{n} ⭐',x2ok:'✅ +{n} ⭐',gift:'Presente da coruja',more:'{a} de {b} partidas para o presente',open:'🎁 Abrir o presente!',newlook:'Plumagem nova para a coruja!',wear:'Usar agora!',keep:'Continuar',looks:'🦉 Plumagem da coruja',locked:'🔒 Ganhe mais presentes para desbloquear',once:'Ajudas: 1 vez por partida',unlock:'🔓 Nova ajuda: {x}!',noads:'Sem anúncios'},
it:{x2:'🎬 Guarda un video: +{n} ⭐',x2ok:'✅ +{n} ⭐',gift:'Regalo del gufo',more:'{a} di {b} partite per il regalo',open:'🎁 Apri il regalo!',newlook:'Nuove piume per il gufo!',wear:'Indossale!',keep:'Continua',looks:'🦉 Piume del gufo',locked:'🔒 Vinci altri regali per sbloccarle',once:'Aiuti: 1 volta per partita',unlock:'🔓 Nuovo aiuto: {x}!',noads:'Senza pubblicità'},
fr:{x2:'🎬 Voir une pub : +{n} ⭐',x2ok:'✅ +{n} ⭐',gift:'Cadeau du hibou',more:'{a} sur {b} parties avant le cadeau',open:'🎁 Ouvrir le cadeau !',newlook:'Nouveau plumage pour le hibou !',wear:'Je le mets !',keep:'Continuer',looks:'🦉 Plumage du hibou',locked:'🔒 Gagnez plus de cadeaux pour le débloquer',once:'Bonus : 1 fois par partie',unlock:'🔓 Nouveau bonus : {x} !',noads:'Sans pub'},
de:{x2:'🎬 Werbung ansehen: +{n} ⭐',x2ok:'✅ +{n} ⭐',gift:'Geschenk der Eule',more:'{a} von {b} Spielen bis zum Geschenk',open:'🎁 Geschenk öffnen!',newlook:'Neues Gefieder für die Eule!',wear:'Anziehen!',keep:'Weiter',looks:'🦉 Gefieder der Eule',locked:'🔒 Gewinne mehr Geschenke zum Freischalten',once:'Hilfen: 1× pro Spiel',unlock:'🔓 Neue Hilfe: {x}!',noads:'Ohne Werbung'},
nl:{x2:'🎬 Bekijk advertentie: +{n} ⭐',x2ok:'✅ +{n} ⭐',gift:'Cadeau van de uil',more:'{a} van {b} potjes tot het cadeau',open:'🎁 Open het cadeau!',newlook:'Nieuwe veren voor de uil!',wear:'Aantrekken!',keep:'Verder',looks:'🦉 Veren van de uil',locked:'🔒 Win meer cadeaus om te ontgrendelen',once:'Hulpjes: 1× per potje',unlock:'🔓 Nieuw hulpje: {x}!',noads:'Zonder advertenties'},
pl:{x2:'🎬 Obejrzyj reklamę: +{n} ⭐',x2ok:'✅ +{n} ⭐',gift:'Prezent od sowy',more:'{a} z {b} gier do prezentu',open:'🎁 Otwórz prezent!',newlook:'Nowe pióra dla sowy!',wear:'Załóż!',keep:'Dalej',looks:'🦉 Pióra sowy',locked:'🔒 Zdobądź więcej prezentów, by odblokować',once:'Pomoce: 1 raz na grę',unlock:'🔓 Nowa pomoc: {x}!',noads:'Bez reklam'},
ru:{x2:'🎬 Реклама: +{n} ⭐',x2ok:'✅ +{n} ⭐',gift:'Подарок совы',more:'{a} из {b} игр до подарка',open:'🎁 Открыть подарок!',newlook:'Новое оперение для совы!',wear:'Надеть!',keep:'Дальше',looks:'🦉 Оперение совы',locked:'🔒 Получите больше подарков, чтобы открыть',once:'Помощь: 1 раз за игру',unlock:'🔓 Новая помощь: {x}!',noads:'Без рекламы'},
ja:{x2:'🎬 広告を見て +{n} ⭐',x2ok:'✅ +{n} ⭐',gift:'フクロウのプレゼント',more:'プレゼントまで {a}/{b} ゲーム',open:'🎁 プレゼントをあける！',newlook:'フクロウの新しい羽！',wear:'着てみる！',keep:'つづける',looks:'🦉 フクロウの羽',locked:'🔒 プレゼントを集めると使えます',once:'お助け：1ゲーム1回',unlock:'🔓 新しいお助け：{x}！',noads:'広告なし'},
ko:{x2:'🎬 광고 보고 +{n} ⭐',x2ok:'✅ +{n} ⭐',gift:'부엉이 선물',more:'선물까지 {a}/{b} 게임',open:'🎁 선물 열기!',newlook:'부엉이의 새 깃털!',wear:'입어 보기!',keep:'계속',looks:'🦉 부엉이 깃털',locked:'🔒 선물을 더 받으면 열려요',once:'도움: 게임당 1번',unlock:'🔓 새 도움: {x}!',noads:'광고 없음'},
zh:{x2:'🎬 看广告：+{n} ⭐',x2ok:'✅ +{n} ⭐',gift:'猫头鹰的礼物',more:'再玩 {a}/{b} 局得礼物',open:'🎁 打开礼物！',newlook:'猫头鹰的新羽毛！',wear:'换上！',keep:'继续',looks:'🦉 猫头鹰的羽毛',locked:'🔒 获得更多礼物即可解锁',once:'道具：每局1次',unlock:'🔓 新道具：{x}！',noads:'去广告'}};
const LOOKS=[
 ['clasico','',{es:'Clásico',en:'Classic',pt:'Clássico',it:'Classico',fr:'Classique',de:'Klassisch',nl:'Klassiek',pl:'Klasyczny',ru:'Классика',ja:'クラシック',ko:'클래식',zh:'经典'}],
 ['dorado','sepia(.55) saturate(2.2) hue-rotate(-8deg) brightness(1.08)',{es:'Dorado',en:'Golden',pt:'Dourado',it:'Dorato',fr:'Doré',de:'Golden',nl:'Goud',pl:'Złoty',ru:'Золотой',ja:'ゴールド',ko:'황금',zh:'金色'}],
 ['nieve','grayscale(1) brightness(1.3) contrast(.95)',{es:'Nieve',en:'Snow',pt:'Neve',it:'Neve',fr:'Neige',de:'Schnee',nl:'Sneeuw',pl:'Śnieg',ru:'Снег',ja:'ゆき',ko:'눈',zh:'雪白'}],
 ['rosa','hue-rotate(300deg) saturate(1.5)',{es:'Rosa',en:'Pink',pt:'Rosa',it:'Rosa',fr:'Rose',de:'Rosa',nl:'Roze',pl:'Róż',ru:'Розовый',ja:'ピンク',ko:'분홍',zh:'粉红'}],
 ['menta','hue-rotate(110deg) saturate(1.3)',{es:'Menta',en:'Mint',pt:'Menta',it:'Menta',fr:'Menthe',de:'Minze',nl:'Munt',pl:'Mięta',ru:'Мята',ja:'ミント',ko:'민트',zh:'薄荷'}],
 ['oceano','hue-rotate(180deg) saturate(1.6)',{es:'Océano',en:'Ocean',pt:'Oceano',it:'Oceano',fr:'Océan',de:'Ozean',nl:'Oceaan',pl:'Ocean',ru:'Океан',ja:'うみ',ko:'바다',zh:'海洋'}],
 ['noche','hue-rotate(220deg) saturate(1.2) brightness(.78)',{es:'Noche',en:'Night',pt:'Noite',it:'Notte',fr:'Nuit',de:'Nacht',nl:'Nacht',pl:'Noc',ru:'Ночь',ja:'よる',ko:'밤',zh:'夜晚'}],
 ['fuego','saturate(2.4) hue-rotate(-25deg) contrast(1.08)',{es:'Fuego',en:'Fire',pt:'Fogo',it:'Fuoco',fr:'Feu',de:'Feuer',nl:'Vuur',pl:'Ogień',ru:'Огонь',ja:'ほのお',ko:'불꽃',zh:'火焰'}],
 ['arcoiris','',{es:'Arcoíris',en:'Rainbow',pt:'Arco-íris',it:'Arcobaleno',fr:'Arc-en-ciel',de:'Regenbogen',nl:'Regenboog',pl:'Tęcza',ru:'Радуга',ja:'にじ',ko:'무지개',zh:'彩虹'}]];
const GOAL=3;
/* premios en orden: plumaje, pistas, plumaje, estrellas… */
const PRIZES=[{look:1},{h:3},{look:2},{s:20},{look:3},{h:3},{look:4},{s:30},{look:5},{h:5},{look:6},{s:40},{look:7},{h:5},{look:8}];
const x=(k,v)=>{let s=(TX[LANG]||TX.en)[k]||TX.es[k];if(v)for(const q in v)s=s.split('{'+q+'}').join(v[q]);return s};
const lookName=i=>LOOKS[i][2][LANG]||LOOKS[i][2].en;
function applyLook(){const i=get('look',0);const r=document.documentElement;r.dataset.look=LOOKS[i][0];r.style.setProperty('--owlf',LOOKS[i][1]||'none')}
function css(){if(document.getElementById('exCss'))return;const s=document.createElement('style');s.id='exCss';s.textContent=`
html[data-look]:not([data-look=clasico]) img[src$="buho.png"]{filter:var(--owlf) drop-shadow(0 5px 6px rgba(0,0,0,.2))}
html[data-look=arcoiris] img[src$="buho.png"]{animation:exRb 6s linear infinite}
@keyframes exRb{from{filter:hue-rotate(0) saturate(1.6)}to{filter:hue-rotate(360deg) saturate(1.6)}}
.exx2{background:linear-gradient(180deg,#3FC07A,#23955A);color:#fff;border:0;border-radius:999px;padding:12px 18px;font-weight:800;font-size:1.05em;box-shadow:0 4px 0 rgba(0,0,0,.18);margin:8px auto 2px;display:block}
.exx2:disabled{opacity:.75}
.exg{display:flex;align-items:center;gap:10px;justify-content:center;margin:10px 0 4px;font-weight:700;color:var(--soft)}
.exg .bx{font-size:30px;display:inline-block;animation:exShake 2.2s ease-in-out infinite}
.exg .bar{display:flex;gap:5px}.exg .bar i{width:22px;height:10px;border-radius:6px;background:rgba(0,0,0,.12)}.exg .bar i.on{background:#F2B544}
@keyframes exShake{0%,70%,100%{transform:rotate(0)}75%{transform:rotate(-12deg)}80%{transform:rotate(12deg)}85%{transform:rotate(-8deg)}90%{transform:rotate(8deg)}}
.exgift .big{font-size:96px;display:inline-block;animation:exShake 1s ease-in-out infinite;cursor:pointer}
.exgift .pop{animation:exPop .5s ease}@keyframes exPop{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}}
.exgift img{width:130px}
.expw{display:flex;gap:6px;justify-content:center;flex:1;min-width:0}
.expw button{border:0;border-radius:14px;padding:5px 4px;flex:1;min-width:0;max-width:84px;font-weight:800;font-size:calc(11px*var(--z,1));overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:var(--card);color:var(--ink);box-shadow:0 3px 0 rgba(0,0,0,.15),inset 0 0 0 2px rgba(0,0,0,.08);display:flex;flex-direction:column;align-items:center;gap:1px;line-height:1.1}
.expw button i{font-style:normal;font-size:1.7em}.expw button>span{max-width:100%;overflow:hidden;text-overflow:ellipsis}
.expw button small{font-weight:600;color:var(--soft);font-size:.8em}
.expw button i{line-height:1.05}@media (max-width:430px){.expw button>span,.expw button small{display:none}.expw button{max-width:52px;padding:6px 2px}.expw button i{font-size:1.9em}}@media (max-width:380px){.exna{width:26px;height:26px;font-size:9px;line-height:20px;border-width:2px}}
.expw button.lk{opacity:.6;filter:grayscale(.8)}.expw button.used{opacity:.45}
.expw button.new{animation:exNew .7s ease 2}@keyframes exNew{50%{transform:scale(1.18)}}
.exna{flex:none;width:32px;height:32px;border-radius:50%;border:3px solid #E5484D;background:#fff;color:#E5484D;font:900 11px/26px system-ui,sans-serif;position:relative;padding:0;box-shadow:0 2px 0 rgba(0,0,0,.15)}.exna::after{content:'';position:absolute;left:2px;right:2px;top:calc(50% - 1.5px);height:3px;background:#E5484D;transform:rotate(-40deg);border-radius:2px}
.exlooks{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0}
.exlooks button{border:2px solid transparent;border-radius:16px;background:var(--bg);padding:8px 4px;font-weight:700;color:var(--ink);font-size:.9em}
.exlooks button.on{border-color:var(--pri)}.exlooks button:disabled{opacity:.45}
.exlooks img{width:56px;display:block;margin:0 auto 4px}`;document.head.appendChild(s)}
function prizeTxt(p){return p.look?('🦉 '+lookName(p.look)):p.h?('💡 '+t('g_h',{n:p.h})):('⭐ '+t('g_s',{n:p.s}))}
function giftSheet(cb){
  const gi=get('giftN',0);const p=PRIZES[gi%PRIZES.length];
  const o=sheet(`<div class="exgift"><h2>${x('gift')}</h2><div class="big" id="exBx">🎁</div><p>${x('open')}</p></div>`);
  let opened=false;const open=()=>{if(opened)return;opened=true;put('giftN',gi+1);put('giftWins',0);
    if(p.look){const u=get('looks',[0]);if(!u.includes(p.look))u.push(p.look);put('looks',u)}else if(p.h)put('hints',hints()+p.h);else put('stars',get('stars',0)+p.s);
    sfx('win');vib([1,1,1]);if(typeof celebrate==='function')celebrate();renderTop();if(typeof hintLabel==='function'&&G&&!$('vPlay').hidden)hintLabel();
    const prev=p.look?`<img src="buho.png" alt="" style="filter:${LOOKS[p.look][1]||'none'}${p.look===8?';animation:exRb 6s linear infinite':''}">`:'';
    o.querySelector('.sheet').innerHTML=`<div class="exgift"><h2>${p.look?x('newlook'):x('gift')}</h2><div class="pop">${prev}<p class="ans">${prizeTxt(p)}</p></div>
      ${p.look?`<button class="btn gold" id="exWear">${x('wear')}</button>`:''}<button class="btn" id="exGo">${x('keep')}</button></div>`;
    if(p.look)o.querySelector('#exWear').onclick=()=>{put('look',p.look);applyLook();close(o);cb&&cb()};
    o.querySelector('#exGo').onclick=()=>{close(o);cb&&cb()}};
  o.querySelector('#exBx').onclick=open;setTimeout(open,1400);
}
/* se llama al final de la hoja de victoria */
function onWin(o,st){
  css();if(!o)return;const sh=o.querySelector('.sheet');const nx=sh.querySelector('#wNx');
  const w=get('giftWins',0)+1;put('giftWins',Math.min(w,GOAL));const ready=w>=GOAL;
  let h='';
  if(window.adBreak&&st>0)h+=`<button class="exx2" id="exX2">${x('x2',{n:st})}</button>`;
  h+=`<div class="exg"><span class="bx">🎁</span><span>${ready?x('open'):x('more',{a:Math.min(w,GOAL),b:GOAL})}</span><span class="bar">${Array.from({length:GOAL},(_,i)=>'<i class="'+(i<w?'on':'')+'"></i>').join('')}</span></div>`;
  const d=document.createElement('div');d.innerHTML=h;nx.parentNode.insertBefore(d,nx);
  try{if(window.LREC){LREC.festive(nx,st);LREC.slot(nx)}}catch(e){}
  const b=sh.querySelector('#exX2');if(b)b.onclick=()=>{b.disabled=true;window.adBreak({type:'reward',name:'doble',adViewed:()=>{put('stars',get('stars',0)+st);b.textContent=x('x2ok',{n:st});renderTop()},adBreakDone:()=>{if(!/✅/.test(b.textContent))b.disabled=false}})};
  if(ready){const orig=nx.onclick;nx.onclick=()=>{close(o);giftSheet(()=>orig&&orig())};const g=sh.querySelector('.exg');g.style.cursor='pointer';g.onclick=()=>nx.onclick()}
}
/* ayudas con candado */
const PW_LV=[4,10,15];
function renderPowers(){
  css();const P=window.POWERS;if(!P||!G)return;let box=$('exPw');
  if(!box){box=document.createElement('div');box.id='exPw';box.className='expw';const h=$('bHint');h.parentNode.insertBefore(box,h.nextSibling)}
  const l=lvl(),used=G.exUsed||(G.exUsed={});const seen=get('pwSeen',0);
  box.hidden=!!G.daily;
  box.innerHTML=P.map((p,i)=>{const need=PW_LV[i],lk=l<need&&!get('pwOwn',[]).includes(i),u=used[p.id];const lab=p.name[LANG]||p.name.en;
    return `<button data-i="${i}" class="${lk?'lk':''}${u?' used':''}${!lk&&seen<need?' new':''}" ${u||G.over?'disabled':''} aria-label="${esc(lab)}"><i>${lk?'🔒':p.icon}</i><span>${esc(lab)}</span><small>${lk?t('lvl',{n:need}):u?'✓':'1×'}</small></button>`}).join('');
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const p=P[+b.dataset.i];if(b.classList.contains('lk')){if(window.SHOP){SHOP.open('powers');return}toast('🔒 '+(p.name[LANG]||p.name.en)+' · '+t('lvl',{n:PW_LV[+b.dataset.i]}));return}if(G.over||used[p.id])return;if(p.can&&!p.can()){if(typeof miss==='function')sfx('bad');return}
    used[p.id]=1;sfx('ok');vib();toast(p.icon+' '+(p.name[LANG]||p.name.en));p.run();renderPowers()});
  const top=PW_LV.filter(n=>l>=n).pop()||0;if(top>seen){put('pwSeen',top);const i=PW_LV.indexOf(top);setTimeout(()=>toast(x('unlock',{x:P[i].icon+' '+(P[i].name[LANG]||P[i].name.en)})),600)}
}
/* botón de quitar anuncios en la barra de arriba */
function noAdsChip(){
  let b=$('exNa');const want=!get('noads',false);
  if(!b){const set=$('bSet');if(!set)return;b=document.createElement('button');b.id='exNa';b.className='exna';b.textContent='AD';b.setAttribute('aria-label',x('noads'));set.parentNode.insertBefore(b,set);
    b.onclick=()=>{const o=sheet(`<h2>🚫📺 ${t('noads')}</h2><p>${t('noads_sub')}</p>
      <button class="btn gold" id="exBN" ${window.NATIVE?'':'disabled'}>${t('noads')} · ${PRICES.noads||'…'}</button>
      <p style="margin-top:14px"><b>${t('prem')}</b><br>${t('prem_sub')}</p><button class="btn" id="exBP" ${window.NATIVE?'':'disabled'}>${t('prem')} · ${PRICES.prem||'…'}</button>
      <button class="btn alt" id="exBC">${t('close')}</button>`);
      o.querySelector('#exBC').onclick=()=>close(o);
      o.querySelector('#exBN').onclick=async()=>{close(o);if(await buy('quitar_anuncios'))toast('✅ '+x('noads'));noAdsChip()};
      o.querySelector('#exBP').onclick=async()=>{close(o);if(await buy('buho_premium'))toast('✨ '+t('prem'));noAdsChip()}}}
  b.hidden=!want;
}
function looksSheet(){
  css();const u=get('looks',[0]),cur=get('look',0);
  const o=sheet(`<h2>${x('looks')}</h2><div class="exlooks">${LOOKS.map((L,i)=>`<button data-i="${i}" class="${i===cur?'on':''}" ${u.includes(i)?'':'disabled'}><img src="buho.png" alt="" style="filter:${u.includes(i)?(L[1]||'none'):'grayscale(1) brightness(.6)'}">${u.includes(i)?esc(lookName(i)):'🔒'}</button>`).join('')}</div>
   <p style="font-size:.9em;color:var(--soft)">${x('locked')}</p>${window.SHOP?`<button class="btn gold" id="exSh">${SHOP.x('tile')}</button>`:''}<button class="btn" id="exLc">${t('close')}</button>`);const _sb=o.querySelector('#exSh');if(_sb)_sb.onclick=()=>{close(o);SHOP.open('looks')};
  o.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{put('look',+b.dataset.i);applyLook();close(o);looksSheet()});o.querySelector('#exLc').onclick=()=>close(o);
}
window.EX={init(){css();applyLook();noAdsChip();
   /* acceso al plumaje desde el búho de la pantalla de inicio */
   const bs=$('bSet');if(bs&&typeof settingsSheet==='function'&&!bs.dataset.ex){bs.dataset.ex=1;bs.onclick=()=>{settingsSheet();const sh=[...document.querySelectorAll('#ovs .sheet')].pop();if(!sh)return;const b=document.createElement('button');b.className='btn alt';b.textContent=x('looks');b.style.marginTop='8px';b.onclick=()=>{const ov=sh.closest('.ov');close(ov);looksSheet()};const h2=sh.querySelector('h2');h2.parentNode.insertBefore(b,h2.nextSibling)}}
   const ho=document.querySelector('#vHome .owlwrap img, #vHome img.owl');if(ho&&!ho.dataset.ex){ho.dataset.ex=1;ho.style.cursor='pointer';ho.addEventListener('click',looksSheet)}},
 onWin,renderPowers,looksSheet,noAdsChip,applyLook,x,LOOKS,PW_LV};
})();
