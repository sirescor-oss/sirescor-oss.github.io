/* Ahorcado de Refranes — lógica del juego */
'use strict';
const $=id=>document.getElementById(id);
const LANGS=['es','en','pt','it','fr','de','nl','pl','ru','ja','ko','zh'];
const LI=Object.fromEntries(LANGS.map((l,i)=>[l,i]));
const LNAME={es:'Español',en:'English',pt:'Português',it:'Italiano',fr:'Français',de:'Deutsch',nl:'Nederlands',pl:'Polski',ru:'Русский',ja:'日本語',ko:'한국어',zh:'中文'};
const FLAG={es:'🇪🇸',mx:'🇲🇽',co:'🇨🇴',ar:'🇦🇷',cl:'🇨🇱'};
const CJK=l=>l==='ja'||l==='zh'||l==='ko';
const PLAY_ID='com.mesadeparejas.ahorcado',PLAY_URL='https://play.google.com/store/apps/details?id='+PLAY_ID;
const MESA_URL='https://play.google.com/store/apps/details?id=com.mesadeparejas.app';
const PRIV_URL='https://sirescor-oss.github.io/ahorcado/privacidad.html';

/* ---------- guardado ---------- */
const K=k=>'ah-'+k;
function get(k,d){try{const v=localStorage.getItem(K(k));return v===null?d:JSON.parse(v)}catch(e){return d}}
function put(k,v){try{localStorage.setItem(K(k),JSON.stringify(v))}catch(e){}}
const dstr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>dstr(new Date());
const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dstr(d)};

/* ---------- idioma ---------- */
let LANG=get('lang',null);
if(!LANG){const n=(navigator.language||'es').toLowerCase().slice(0,2);LANG=LANGS.includes(n)?n:'en';put('lang',LANG)}
let COUNTRY=get('country',null);
if(!COUNTRY){const r=(navigator.language||'').toLowerCase();COUNTRY=/mx/.test(r)?'mx':/co/.test(r)?'co':/ar/.test(r)?'ar':/cl/.test(r)?'cl':'es';put('country',COUNTRY)}
function t(k,v){let s=(T[LANG]&&T[LANG][k]!==undefined)?T[LANG][k]:T.es[k];if(typeof s==='string'&&v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s}

/* ---------- contenido ---------- */
function srcKey(){return LANG==='es'?COUNTRY:DATA.EMO_SRC[LANG]}
function proverbs(){return DATA.R[srcKey()]||DATA.R.en}
function words(){const i=2+LI[LANG];return DATA.O.filter(o=>o[i]&&o[i].length>=3&&o[i].length<=14&&!/\s/.test(o[i])||CJK(LANG)&&o[i])}
const joinR=r=>r[0]+(LANG==='ja'||LANG==='zh'?'':' ')+r[1];
/* elige uno que no haya salido todavía (cuando salen todos, vuelve a empezar) */
function fresh(kind,n){const key='seen-'+kind+'-'+srcKey();let s=get(key,[]).filter(i=>i<n);if(s.length>=n)s=[];
  const free=[...Array(n).keys()].filter(i=>!s.includes(i));const pick=free[Math.floor(Math.random()*free.length)];s.push(pick);put(key,s);return pick}
function hashStr(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}

/* ---------- teclado y letras ---------- */
const AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const ABC={es:'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ',en:AZ,pt:AZ,it:AZ,fr:AZ,nl:AZ,de:AZ+'ÄÖÜß',pl:'AĄBCĆDEĘFGHIJKLŁMNŃOÓPRSŚTUWYZŹŻ',ru:'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'};
const isL=c=>/\p{L}/u.test(c);
function fold(c){
  if(CJK(LANG))return c;
  const abc=ABC[LANG];const up=c==='ß'?'ß':c.toLocaleUpperCase(LANG);
  if(abc.includes(up))return up;
  if(LANG==='ru'&&up==='Ё')return 'Е';
  const d=up.normalize('NFD').replace(/\p{M}/gu,'');
  if(d.length===1&&abc.includes(d))return d;
  return null;
}

/* ---------- estado de la partida ---------- */
let G=null; // {answer,cells:[{c,k}],keys:Set guessed,kind,r,cat,emo,lives,miss,daily}
const lvl=()=>get('level',1);
function livesFor(l){return l<=5?8:l<=15?7:6}
function revealFrac(l){const f=l<=3?.35:l<=8?.22:l<=15?.12:.06;return CJK(LANG)?f+.15:f}

const THEME_KEYS=['refranes',...Object.keys(THEMES),'mezcla'];
const themeName=k=>k==='refranes'?({es:'Refranes',en:'Proverbs',pt:'Ditados',it:'Proverbi',fr:'Proverbes',de:'Sprichwörter',nl:'Spreekwoorden',pl:'Przysłowia',ru:'Пословицы',ja:'ことわざ',ko:'속담',zh:'谚语'}[LANG]):THEME_NAMES[k][LI[LANG]];
/* palabras del tema sin repetir la misma palabra en este idioma */
function themeWords(th){const i=1+LI[LANG],seen=new Set();return THEMES[th].filter(r=>{const w=(r[i]||'').toLocaleLowerCase(LANG);if(!w||seen.has(w))return false;seen.add(w);return true})}
const theme=()=>{const k=get('theme','refranes');return THEME_KEYS.includes(k)?k:'refranes'};
function newGame(daily,forced){
  const l=lvl();let kind='ref',r=null,ans,cat=null,emo=null;
  const P=proverbs();
  if(typeof forced==='string'){daily=false;kind='friend';ans=forced}else{
  let th=daily?'refranes':theme();
  if(th==='mezcla')th=THEME_KEYS[Math.floor(Math.random()*(THEME_KEYS.length-1))];
  if(daily){r=P[hashStr(today()+srcKey())%P.length]}
  else if(th!=='refranes'){kind='word';const W=themeWords(th),o=W[fresh('t-'+th+'-'+LANG,W.length)];ans=o[1+LI[LANG]];cat=th;emo=o[0]}
  else r=P[fresh('r',P.length)];
  if(kind==='ref')ans=joinR(r);}
  const disp=CJK(LANG)?ans:ans.toLocaleUpperCase(LANG).replace(/SS/g,m=>m);
  const chars=[...(CJK(LANG)?ans:ans.split('').map(c=>c==='ß'?'ß':c.toLocaleUpperCase(LANG)).join(''))];
  const cells=chars.map(c=>({c,k:isL(c)?fold(c):null}));
  G={answer:ans,disp,cells,keys:new Set(),kind,r,cat,emo,friend:kind==='friend',lives:(daily||kind==='friend')?7:livesFor(l),miss:0,daily:!!daily,over:false,hintsUsed:0};
  /* letras que el teclado no tiene se ven desde el principio */
  const ks=[...new Set(cells.filter(x=>x.k).map(x=>x.k))];
  const nPre=Math.floor(ks.length*(daily?.15:revealFrac(l)));
  shuffle(ks).slice(0,Math.min(nPre,ks.length-1)).forEach(k=>G.keys.add(k));
  if(CJK(LANG)){const pool=new Set();P.forEach(x=>[...joinR(x)].forEach(c=>{if(isL(c))pool.add(c)}));
    ks.forEach(k=>pool.delete(k));const dec=shuffle([...pool]).slice(0,Math.max(6,Math.min(12,Math.round(ks.length*.7))));
    G.pad=shuffle([...ks,...dec])}
  renderPlay();
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const solved=()=>G.cells.every(x=>!x.k||G.keys.has(x.k));

/* ---------- pantalla de juego ---------- */
function renderPlay(){
  show('play');
  $('qh').textContent=G.daily?t('daily'):G.kind==='word'?t('q_word',{c:themeName(G.cat)}):t('q_ref');
  drawClue();
  $('scene').classList.remove('won');$('bThPlay').hidden=!!G.daily;$('bThPlay').textContent=THEME_ICON[theme()]+' '+themeName(theme())+' ▾';drawBalloons();drawPhrase();drawKb();hintLabel();
  $('topLv').textContent=G.daily?t('daily'):t('lvl',{n:lvl()});
  EX.renderPowers();fitScreen();
}
/* en móviles pequeños: encoger el cielo y las fichas hasta que todo quepa sin desplazar */
function fitScreen(){const sc=$('scene'),ph=$('phrase');sc.classList.remove('c1','c2');ph.classList.remove('c1');
  const over=()=>document.documentElement.scrollHeight-innerHeight>2;
  if(over()){sc.classList.add('c1');if(over()){sc.classList.add('c2');if(over())ph.classList.add('c1')}}requestAnimationFrame(drawStrings)}
window.addEventListener('resize',()=>{if(G&&!$('vPlay').hidden)fitScreen()});
/* en las palabras de un tema se ve el icono del tema; el dibujo de la palabra solo con una pista o al acabar */
function owlReact(c){const o=$('sowl');if(!o)return;o.classList.remove('yay','oh');void o.offsetWidth;o.classList.add(c);setTimeout(()=>o.classList.remove(c),700)}
/* fiesta del búho al ganar */
function celebrate(){const p=document.createElement('div');p.className='party';let h='<img src="buho.png" alt="">';const E=['🎉','✨','⭐','🥳','🎊','💛'];for(let i=0;i<26;i++)h+=`<i style="left:${Math.random()*100}%;animation-delay:${(Math.random()*.6).toFixed(2)}s;font-size:${18+Math.random()*18|0}px">${E[i%E.length]}</i>`;p.innerHTML=h;document.body.appendChild(p);setTimeout(()=>p.remove(),2300)}
function drawClue(){$('clue').innerHTML=G.kind==='word'?'<span style="font-size:1.8em;vertical-align:middle">'+(G.pic||G.over?G.emo:THEME_ICON[G.cat])+'</span> <b>'+esc(themeName(G.cat))+'</b>'+(G.pic||G.over?'':'<small style="display:block;color:var(--soft);font-size:.8em">💡 '+esc(t('pic_hint'))+'</small>'):'<b>'+t('clue')+':</b> '+esc(G.r[2])}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
/* el ahorcado de toda la vida: cada fallo dibuja una parte del muñeco */
const HANG_ALL=['rope','head','body','armL','armR','legL','legR','face'];
function hangParts(){const n=Math.max(1,Math.min(8,G.lives));return n>=8?HANG_ALL:n===7?HANG_ALL.slice(0,7):HANG_ALL.slice(1,1+n)}
function hangSvg(){return `<svg viewBox="0 0 220 150" class="hang" id="hang" aria-hidden="true">
 <path class="gr" d="M20 141 Q110 134 200 141"/>
 <g class="wood"><path d="M38 140 H132"/><path d="M60 140 V12"/><path d="M55 14 H142"/><path d="M60 42 L88 14"/></g>
 <g class="fig"><path data-p="rope" class="rope" d="M136 14 V33"/><circle data-p="head" cx="136" cy="45" r="12"/><path data-p="body" d="M136 57 V95"/>
 <path data-p="armL" d="M136 67 L118 84"/><path data-p="armR" d="M136 67 L154 84"/><path data-p="legL" d="M136 95 L121 122"/><path data-p="legR" d="M136 95 L151 122"/>
 <path data-p="face" class="face" d="M129 41 l5 5 m0 -5 l-5 5 M138 41 l5 5 m0 -5 l-5 5 M130 53 q6 -5 12 0"/></g></svg>`}
function drawBalloons(pop){const b=$('balloons');if(!b.querySelector('#hang'))b.innerHTML=hangSvg();const sv=b.querySelector('#hang');
  const seq=hangParts(),lost=G.over&&G.miss>=G.lives;sv.classList.remove('won');
  sv.querySelectorAll('[data-p]').forEach(e=>{const p=e.dataset.p,ix=seq.indexOf(p);const on=(ix>=0&&ix<G.miss)||(p==='face'&&lost)||(p!=='face'&&p!=='rope'&&lost&&ix<0);
    const isNew=pop&&on&&ix===G.miss-1;e.classList.toggle('on',on&&!isNew);e.classList.remove('nw');if(isNew)owlDraw(e)});
  const left=G.lives-G.miss,dg=left<=2&&!G.over;$('scene').classList.toggle('danger',dg);const f=$('owlFeel');if(f){const e=left<=1?'😱':'😰';if(dg&&(f.hidden||f.textContent!==e)){f.textContent=e;f.hidden=false;f.style.animation='none';void f.offsetWidth;f.style.animation=''}else if(!dg)f.hidden=true}}
function drawStrings(){}
/* al fallar, el búho vuela con su lápiz y dibuja la parte nueva del muñeco */
function owlDraw(el){
  const r=el.getBoundingClientRect();const o=document.createElement('div');o.className='owlfly';
  o.innerHTML='<img src="buho.png" alt=""><i>✏️</i>';document.body.appendChild(o);
  const w=Math.round(Math.max(64,Math.min(96,innerWidth*.2)));o.style.width=w+'px';
  const cx=r.left+r.width/2,cy=r.top+r.height/2,fromR=cx<innerWidth/2;
  const x0=fromR?innerWidth+10:-w-10,x1=fromR?cx+4:cx-w-4,y1=cy-w*.55;o.classList.toggle('fromR',fromR);
  o.animate([{transform:`translate(${x0}px,${y1-60}px) rotate(${fromR?-8:8}deg)`},{transform:`translate(${x1}px,${y1}px) rotate(0)`,offset:.4},{transform:`translate(${x1+(fromR?-5:5)}px,${y1+6}px) rotate(${fromR?-6:6}deg)`,offset:.5},{transform:`translate(${x1}px,${y1-3}px)`,offset:.6},{transform:`translate(${x1+(fromR?-4:4)}px,${y1+5}px)`,offset:.68},{transform:`translate(${x0}px,${y1-90}px) rotate(${fromR?8:-8}deg)`}],{duration:1500,easing:'ease-in-out',fill:'forwards'});
  setTimeout(()=>{el.classList.add('on','nw');sfx('bad');const h=$('hang');if(h){h.classList.remove('jolt');void h.getBoundingClientRect();h.classList.add('jolt')}},620);
  setTimeout(()=>o.remove(),1550);
}
window.addEventListener('resize',()=>{if(G&&!$('vPlay').hidden)drawStrings()});
function drawPhrase(newK){
  const p=$('phrase');p.innerHTML='';p.classList.toggle('cjk',CJK(LANG));p.classList.toggle('long',!CJK(LANG)&&G.cells.length>30);
  const groups=[];let cur=[];
  G.cells.forEach(x=>{if(x.c===' '){if(cur.length)groups.push(cur);cur=[]}else cur.push(x)});if(cur.length)groups.push(cur);
  const per=CJK(LANG)?6:99;
  groups.forEach(g=>{for(let i=0;i<g.length;i+=per){const w=document.createElement('div');w.className='word';
    g.slice(i,i+per).forEach(x=>{const c=document.createElement('div');
      if(!x.k){c.className='cell p';c.textContent=x.c}
      else{c.className='cell';const shown=G.keys.has(x.k)||G.over;c.textContent=shown?x.c:'';if(G.over&&!G.keys.has(x.k))c.classList.add('miss');if(newK&&x.k===newK)c.classList.add('on')}
      w.appendChild(c)});p.appendChild(w)}});
  /* palabras muy largas: reducir para que quepan en la pantalla */
  const av=p.clientWidth-16;p.querySelectorAll('.word').forEach(w=>{if(w.scrollWidth>av)w.style.zoom=Math.max(.45,av/w.scrollWidth).toFixed(3)});
}
function drawKb(){
  const kb=$('kb');kb.innerHTML='';const keys=CJK(LANG)?G.pad:[...ABC[LANG]];
  const cols=CJK(LANG)?6:(keys.length>30?8:keys.length>27?8:9);kb.style.setProperty('--cols',cols);
  const inAns=new Set(G.cells.filter(x=>x.k).map(x=>x.k));
  keys.forEach(k=>{const b=document.createElement('button');b.textContent=k;b.setAttribute('aria-label',k);
    if(G.keys.has(k))b.className=inAns.has(k)?'ok':'no';
    if(G.keys.has(k)||G.over)b.disabled=true;
    b.onclick=()=>guess(k,b);kb.appendChild(b)});
}
function guess(k){
  if(G.over||G.keys.has(k))return;G.keys.add(k);
  const hit=G.cells.some(x=>x.k===k);
  if(hit){sfx('ok');vib();drawPhrase(k);owlReact('yay');if(solved())return win()}
  else{G.miss++;vib([1,1]);drawBalloons(true);owlReact('oh');$('phrase').classList.add('shake');setTimeout(()=>$('phrase').classList.remove('shake'),400);if(G.miss>=G.lives){G.over=true;drawKb();setTimeout(lose,1500);return}}
  drawKb();
}

/* ---------- pistas ---------- */
const hints=()=>get('hints',3);
function hintLabel(){const n=hints();$('bHint').textContent=n>0?t('hint_n',{n}):t('hint')}
function useHint(){
  if(G.over)return;
  if(hints()<=0)return hintShop();
  put('hints',hints()-1);G.hintsUsed++;if(G.kind==='word'&&!G.pic){G.pic=true;sfx('ok');drawClue()}else revealOne();hintLabel();
}
function revealOne(){const hid=[...new Set(G.cells.filter(x=>x.k&&!G.keys.has(x.k)).map(x=>x.k))];if(!hid.length)return;
  const k=hid[Math.floor(Math.random()*hid.length)];G.keys.add(k);sfx('ok');drawPhrase(k);drawKb();if(solved())win()}
function hintShop(){
  const o=sheet(`<h2>💡</h2><p>${t('no_hints')}</p>
   <button class="btn gold" id="hAd">${t('hint_ad')}</button>
   <button class="btn" id="hPack" ${window.NATIVE?'':'disabled'}>${t('hint_pack',{p:PRICES.pack||'…'})}</button>
   <button class="btn" id="hPrem" ${window.NATIVE?'':'disabled'}>${t('prem')} · ${PRICES.prem||'…'}</button>
   <button class="btn alt" id="hNo">${t('close')}</button>`);
  $('hNo').onclick=()=>close(o);
  $('hAd').onclick=()=>{close(o);if(!window.adBreak){toast('🎬 —');return}
    window.adBreak({type:'reward',name:'pista',adViewed:()=>{put('hints',hints()+1);hintLabel();useHint()},adBreakDone:()=>{}})};
  $('hPack').onclick=async()=>{close(o);buyPack()};$('hPrem').onclick=async()=>{close(o);buy('buho_premium')};
}

/* ---------- ganar / perder ---------- */
function starsFor(m){return m<=1?3:m<=3?2:1}
function win(){
  G.over=true;$('scene').classList.add('won');if($('owlFeel'))$('owlFeel').hidden=true;{const h=$('hang');if(h){h.querySelectorAll('[data-p]').forEach(e=>{if(e.dataset.p!=='rope'&&e.dataset.p!=='face')e.classList.add('on')});h.classList.add('won')}}drawKb();const st=starsFor(G.miss);sfx('win');vib([1,1,1,1]);
  const l=lvl();let isNew=false;
  if(G.kind==='ref'){const a=get('album-'+srcKey(),[]);const key=G.r[0]+'|'+G.r[1];if(!a.includes(key)){a.push(key);put('album-'+srcKey(),a);isNew=true}}
  put('stars',get('stars',0)+st+(G.daily?5:0));markPlayed();
  if(G.miss===0)put('perfect',get('perfect',0)+1);
  let dailyRes='';
  if(G.daily){dailyRes='❤️'.repeat(G.lives-G.miss)+'🖤'.repeat(G.miss);put('daily',{d:today(),g:dailyRes,ok:1})}
  else if(!G.friend)put('level',l+1);
  checkMedals();celebrate();
  setTimeout(()=>winSheet(st,isNew,dailyRes),1100);
}
function winSheet(st,isNew,dailyRes){
  const o=sheet(`<img class="owl" src="buho.png" alt=""><h2>${G.kind==='word'?t('win_w'):t('win_t')}</h2>
   <div class="starsr">${'⭐'.repeat(st)}${'☆'.repeat(3-st)}</div>
   <div class="ans">${G.kind==='word'?G.emo+' ':''}«${esc(G.answer)}»</div>${G.kind==='ref'?'<p>'+esc(G.r[2])+'</p>':''}
   ${isNew?'<p><b>'+t('new_album')+'</b></p>':''}
   ${G.daily?'<button class="btn gold" id="wSh">'+t('share')+'</button>':''}
   <button class="btn" id="wNx">${G.daily?t('close'):t('next')}</button>
   ${G.daily?'':'<button class="btn alt" id="wTh">'+THEME_ICON[theme()]+' '+esc(t('pick_theme'))+'</button>'}`);
  speak(G.answer);if($('wTh'))$('wTh').onclick=()=>{close(o);themeSheet(()=>newGame())};
  if(G.daily)$('wSh').onclick=()=>shareDaily(dailyRes);
  $('wNx').onclick=()=>{close(o);if(G.daily){home();return}
    const nl=lvl();
    if(nl===3&&!get('nqAsked',false)){askNotif(()=>newGame());return}
    if(nl>=5&&nl%3===0&&!get('noads',false)&&window.adBreak){window.adBreak({type:'next',name:'nivel',adBreakDone:()=>newGame()});return}
    if(window.NATIVE&&NATIVE.review&&(nl===8||(nl>=15&&nl%10===5))&&get('rateN',get('rated',false)?1:0)<3&&Date.now()-get('ratedAt',0)>6*864e5){put('rateN',get('rateN',get('rated',false)?1:0)+1);put('ratedAt',Date.now());put('rated',true);NATIVE.review()}
    newGame()};
  EX.onWin(o,st);EX.renderPowers();
}
function lose(){
  G.over=true;drawPhrase();drawKb();sfx('lose');markPlayed();
  if(G.daily)put('daily',{d:today(),g:'🖤'.repeat(G.lives),ok:0});
  const o=sheet(`<h2>${t('lose_t')}</h2><p>${t('lose_p')}</p><div class="ans">«${esc(G.answer)}»</div>${G.kind==='ref'?'<p>'+esc(G.r[2])+'</p>':''}
   ${G.daily?'<button class="btn gold" id="lSh">'+t('share')+'</button>':''}
   <button class="btn" id="lRe">${G.daily?t('close'):t('retry')}</button>`);
  if(G.daily)$('lSh').onclick=()=>shareDaily('🖤'.repeat(G.lives));
  $('lRe').onclick=()=>{close(o);G.daily?home():newGame()};
}
function shareDaily(g){const msg=t('day_msg',{d:today().slice(5).split('-').reverse().join('/'),g,u:PLAY_URL});
  if(window.NATIVE&&NATIVE.share)NATIVE.share(msg);else window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank')}

/* ---------- racha, regalos, medallas ---------- */
function markPlayed(){const lp=get('lastPlay',null),d=today();if(lp===d)return;put('streak',lp===yesterday()?get('streak',0)+1:1);put('lastPlay',d)}
function streakNow(){const lp=get('lastPlay',null);return lp===today()||lp===yesterday()?get('streak',0):0}
const GIFTS=[{h:1},{s:10},{h:2},{s:20},{h:2},{s:30},{h:5}];
const giftTxt=g=>g.h?(g.h===1?t('g_h1'):t('g_h',{n:g.h})):t('g_s',{n:g.s});
function maybeGift(){
  const last=get('giftLast',null);if(last===today())return false;
  const day=last===yesterday()?(get('giftDay',0)%7)+1:1;const g=GIFTS[day-1];
  const cells=GIFTS.map((x,i)=>`<div class="${i+1===day?'on':i+1<day?'done':''}"><i>${x.h?'💡':'⭐'}</i>${t('gift_day',{n:i+1})}</div>`).join('');
  const o=sheet(`<h2>🎁 ${t('gift_t')}</h2><div class="gifts">${cells}</div><p class="ans">${giftTxt(g)}</p><p>${t('gift_p')}</p><button class="btn gold" id="gOk">${t('gift_btn')}</button>`);
  $('gOk').onclick=()=>{if(g.h)put('hints',hints()+g.h);else put('stars',get('stars',0)+g.s);put('giftLast',today());put('giftDay',day);sfx('win');close(o);renderTop()};
  return true;
}
function premDaily(){if(get('prem',false)&&get('premDay',null)!==today()){put('premDay',today());put('hints',hints()+3);toast('🦉 +3 💡')}}
const MEDALS=[['m_lv10','🥉',()=>lvl()>10],['m_lv50','🥈',()=>lvl()>50],['m_lv100','🥇',()=>lvl()>100],['m_st7','🔥',()=>get('streak',0)>=7],['m_star100','⭐',()=>get('stars',0)>=100],['m_alb25','📖',()=>get('album-'+srcKey(),[]).length>=25],['m_perfect','🎯',()=>get('perfect',0)>=10]];
function checkMedals(){const got=get('medals',[]);MEDALS.forEach(([k,i,f])=>{if(!got.includes(k)&&f()){got.push(k);put('medals',got);setTimeout(()=>toast(i+' '+t(k)),900)}})}

/* ---------- inicio ---------- */
function renderTop(){$('topStars').textContent=t('stars',{n:get('stars',0)});const s=streakNow();$('topStreak').textContent='🔥 '+s;$('topStreak').hidden=!s}
function home(){
  show('home');document.documentElement.lang=LANG;document.title=t('app');
  $('hTitle').textContent=t('app');$('topLv').textContent=t('lvl',{n:lvl()});$('bPlay').textContent=t('play');$('thL').textContent=THEME_ICON[theme()]+' '+themeName(theme());$('thS').textContent=t('change_theme');
  const dd=get('daily',{});$('dayL').textContent=t('daily');$('dayS').textContent=dd.d===today()?t('daily_done',{g:dd.g}):t('daily_sub');
  $('albL').textContent=t('album');$('albS').textContent=t('album_n',{n:get('album-'+srcKey(),[]).length});$('moreL').textContent=t('more');
  renderTop();
}
function show(v){$('vHome').hidden=v!=='home';$('vPlay').hidden=v!=='play';$('bHome').hidden=v==='home';renderTop()}
function albumSheet(){
  const a=get('album-'+srcKey(),[]);const P=proverbs();const m=new Map(P.map(r=>[r[0]+'|'+r[1],r]));const got=get('medals',[]);
  const li=a.slice().reverse().map(k=>m.get(k)).filter(Boolean).map(r=>`<li><b>${esc(joinR(r))}</b><small>${esc(r[2])}</small></li>`).join('');
  const o=sheet(`<h2>${t('album')}</h2><p>${t('album_n',{n:a.length})} / ${P.length}</p>
   <h3>${t('medals')}</h3><div class="med">${MEDALS.map(([k,i])=>`<div class="${got.includes(k)?'on':''}"><i>${i}</i>${t(k)}</div>`).join('')}</div>
   ${a.length?'<ul class="alb">'+li+'</ul>':'<p>'+t('album_empty')+'</p>'}<button class="btn" id="aOk">${t('close')}</button>`);
  $('aOk').onclick=()=>close(o);
}
const SOPA_N={"es": "Sopa de Letras de Refranes", "en": "Proverb Word Search", "pt": "Caça-Palavras de Ditados", "it": "Cerca Parole dei Proverbi", "fr": "Mots Mêlés des Proverbes", "de": "Sprichwort-Wortsuche", "nl": "Woordzoeker met Spreekwoorden", "pl": "Wykreślanka z Przysłowiami", "ru": "Поиск слов: пословицы", "ja": "ことわざ文字さがし", "ko": "속담 낱말 찾기", "zh": "谚语找字游戏"},CARTAS_N={"es": "Búho: Brisca, Tute, Chinchón", "en": "Owl Card Games: Briscola", "pt": "Cartas da Coruja: Bisca", "it": "Carte del Gufo: Briscola", "fr": "Cartes du Hibou : Briscola", "de": "Eulen-Karten: Briscola", "nl": "Kaarten van de Uil: Briscola", "pl": "Karty Sowy: Briscola", "ru": "Карты Совы: Брискола", "ja": "フクロウのカード：ブリスカ", "ko": "부엉이 카드: 브리스카", "zh": "猫头鹰纸牌：布里斯卡"};
const TABLERO_N={es:'Juegos de Mesa del Búho',en:'Owl Board Games',pt:'Jogos de Tabuleiro da Coruja',it:'Giochi da Tavolo del Gufo',fr:'Jeux de Société du Hibou',de:'Eulen-Brettspiele',nl:'Bordspellen van de Uil',pl:'Gry planszowe Sowy',ru:'Настольные игры Совы',ja:'フクロウのボードゲーム',ko:'부엉이 보드게임',zh:'猫头鹰棋盘游戏'},PARCHIS_N={es:'Parchís, Oca y Dominó del Búho',en:'Owl Ludo, Goose & Dominoes',pt:'Ludo, Ganso e Dominó da Coruja',it:'Ludo, Oca e Domino del Gufo',fr:'Petits chevaux, Oie et Dominos',de:'Eulen-Würfelspiele & Domino',nl:'Mens-erger-je-niet, Ganzenbord & Domino',pl:'Chińczyk, Gęś i Domino Sowy',ru:'Лудо, Гусёк и Домино Совы',ja:'フクロウのすごろく＆ドミノ',ko:'부엉이 루도·거위·도미노',zh:'猫头鹰飞行棋·鹅棋·多米诺'};
function moreSheet(){
  const o=sheet(`<h2>${t('more')}</h2><p>${t('more_p')}</p>
   <div class="game"><img src="buho.png" alt=""><div><b>${t('mesa')}</b></div><button id="mG">${t('get')}</button></div>
   <div class="game"><img src="buho.png" alt="" style="filter:hue-rotate(250deg)"><div><b>${esc(SOPA_N[LANG]||SOPA_N.en)}</b></div><button id="mS">${t('get')}</button></div>
   <div class="game"><img src="buho.png" alt="" style="filter:hue-rotate(330deg) saturate(1.3)"><div><b>${esc(CARTAS_N[LANG]||CARTAS_N.en)}</b></div><button id="mC">${t('get')}</button></div>
   <div class="game"><img src="buho.png" alt="" style="filter:hue-rotate(200deg)"><div><b>${esc(TABLERO_N[LANG]||TABLERO_N.en)}</b></div><button id="mTb">${t('get')}</button></div>
   <div class="game"><img src="buho.png" alt="" style="filter:hue-rotate(40deg) saturate(1.4)"><div><b>${esc(PARCHIS_N[LANG]||PARCHIS_N.en)}</b></div><button id="mPa">${t('get')}</button></div>
   <button class="btn alt" id="mOk">${t('close')}</button>`);
  $('mG').onclick=()=>window.open(MESA_URL,'_blank');$('mS').onclick=()=>window.open('https://play.google.com/store/apps/details?id=com.mesadeparejas.sopa','_blank');$('mC').onclick=()=>window.open('https://play.google.com/store/apps/details?id=com.mesadeparejas.cartas','_blank');$('mTb').onclick=()=>window.open('https://play.google.com/store/apps/details?id=com.mesadeparejas.tablero','_blank');$('mPa').onclick=()=>window.open('https://play.google.com/store/apps/details?id=com.mesadeparejas.parchis','_blank');$('mOk').onclick=()=>close(o);
}
function themeSheet(cb){
  const cur=theme();
  const o=sheet(`<h2>${t('pick_theme')}</h2><div class="themes">${THEME_KEYS.map(k=>`<button data-k="${k}" class="${k===cur?'on':''}"><i>${THEME_ICON[k]}</i>${esc(themeName(k))}</button>`).join('')}</div><button class="btn alt" id="thNo">${t('close')}</button>`);
  o.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{put('theme',b.dataset.k);close(o);home();cb&&cb()});$('thNo').onclick=()=>close(o);
}
function howSheet(cb){const o=sheet(`<h2>${t('how_t')}</h2><ol class="how">${t('how').map(x=>'<li>'+esc(x)+'</li>').join('')}</ol><button class="btn" id="hwOk">${t('ok')}</button>`);$('hwOk').onclick=()=>{close(o);put('howSeen',true);cb&&cb()}}

/* ---------- ajustes y tienda ---------- */
const PRICES={};
function settingsSheet(){
  const es=LANG==='es';
  const o=sheet(`<div class="set"><h2 style="text-align:center">${t('settings')}</h2>
   <h3>${t('s_lang')}</h3><div class="opt" id="sL">${LANGS.map(l=>`<button data-l="${l}" class="${l===LANG?'on':''}">${LNAME[l]}</button>`).join('')}</div>
   ${es?`<div class="opt" id="sC" style="margin-top:8px">${DATA.COUNTRIES.es.map(c=>`<button data-c="${c}" class="${c===COUNTRY?'on':''}">${FLAG[c]} ${DATA.CNAME.es[c]}</button>`).join('')}</div>`:''}
   <h3>${t('s_size')}</h3><div class="opt" id="sS">${t('size').map((s,i)=>`<button data-s="${i}" class="${i===get('size',0)?'on':''}">${s}</button>`).join('')}</div>
   <h3>&nbsp;</h3>
   <label class="tog">${t('s_sound')}<input type="checkbox" id="sSnd" ${get('snd',true)?'checked':''}></label>
   <label class="tog">${t('s_vibe')}<input type="checkbox" id="sVib" ${get('vib',true)?'checked':''}></label>
   ${window.NATIVE?`<label class="tog">${t('s_notif')}<input type="checkbox" id="sNot" ${get('notif',false)?'checked':''}></label>`:''}
   <h3>${t('s_shop')}</h3>
   <div class="shopi"><b>${t('prem')}</b><p>${t('prem_sub')}</p>${get('prem',false)?'<p>'+t('bought')+'</p>':`<button class="btn gold" data-buy="buho_premium">${t('prem')} · ${PRICES.prem||'…'}</button>`}</div>
   <div class="shopi"><b>${t('noads')}</b><p>${t('noads_sub')}</p>${get('noads',false)?'<p>'+t('bought')+'</p>':`<button class="btn" data-buy="quitar_anuncios">${t('noads')} · ${PRICES.noads||'…'}</button>`}</div>
   <div class="shopi"><b>${t('pack')}</b><p>${t('pack_sub')}</p><button class="btn" data-buy="pack">${t('hint_pack',{p:PRICES.pack||'…'})}</button></div>
   <button class="btn alt" id="sRes">${t('restore')}</button>
   <h3>&nbsp;</h3>
   <button class="btn alt" id="sMore">${t('more')}</button>
   ${window.NATIVE&&NATIVE.review?`<button class="btn alt" id="sRate">${t('s_rate')}</button>`:''}
   <button class="btn alt" id="sPriv">${t('s_priv')}</button>
   <button class="btn alt" id="sPA" hidden>${t('s_privads')}</button>
   <p id="sMsg" style="text-align:center"></p>
   <button class="btn" id="sOk">${t('close')}</button></div>`);
  o.querySelectorAll('#sL button').forEach(b=>b.onclick=()=>{LANG=b.dataset.l;put('lang',LANG);close(o);home();settingsSheet()});
  o.querySelectorAll('#sC button').forEach(b=>b.onclick=()=>{COUNTRY=b.dataset.c;put('country',COUNTRY);close(o);home();settingsSheet()});
  o.querySelectorAll('#sS button').forEach(b=>b.onclick=()=>{put('size',+b.dataset.s);applySize();close(o);settingsSheet()});
  $('sSnd').onchange=e=>put('snd',e.target.checked);$('sVib').onchange=e=>put('vib',e.target.checked);
  if($('sNot'))$('sNot').onchange=e=>setNotif(e.target.checked,true);
  o.querySelectorAll('[data-buy]').forEach(b=>b.onclick=async()=>{$('sMsg').textContent='…';const ok=b.dataset.buy==='pack'?await buyPack():await buy(b.dataset.buy);$('sMsg').textContent=ok?t('bought'):t('buy_fail');if(ok){close(o);settingsSheet()}});
  $('sRes').onclick=async()=>{$('sMsg').textContent='…';let ok=false;try{ok=window.NATIVE&&await NATIVE.iap.restore()}catch(e){}if(ok){await syncShop();close(o);settingsSheet()}else $('sMsg').textContent=t('buy_fail')};
  $('sMore').onclick=()=>{close(o);moreSheet()};if($('sRate'))$('sRate').onclick=()=>NATIVE.review();
  $('sPriv').onclick=()=>window.open(PRIV_URL,'_blank');
  if(window.NATIVE&&NATIVE.privacyRequired)NATIVE.privacyRequired().then(r=>{if(r&&$('sPA')){$('sPA').hidden=false;$('sPA').onclick=()=>NATIVE.privacyOptions()}});
  $('sOk').onclick=()=>{close(o);if(!$('vHome').hidden)home()};
}
async function buy(sku){if(!window.NATIVE)return false;let ok=false;try{ok=await NATIVE.iap.buy(sku)}catch(e){}if(ok){if(sku==='buho_premium'){put('prem',true);premDaily()}put('noads',true);NATIVE.adsOff&&NATIVE.adsOff(true)}return ok}
async function buyPack(){if(!window.NATIVE)return false;let id=null;try{id=await NATIVE.iap.buyPack()}catch(e){}return grantPack(id)}
function grantPack(id){if(!id)return false;const g=get('packIds',[]);if(g.includes(id))return false;g.push(id);put('packIds',g.slice(-60));put('hints',hints()+15);if(G)hintLabel();toast('💡 +15');return true}
async function syncShop(){
  if(!window.NATIVE||!NATIVE.iap)return;let i=null;try{i=await NATIVE.iap.info()}catch(e){}if(!i)return;
  PRICES.noads=i.price;PRICES.prem=i.pricePrem;PRICES.pack=i.pricePack;
  if(i.checked){put('noads',!!i.owned);put('prem',!!i.premium)}
  (i.packs||[]).forEach(grantPack);NATIVE.adsOff&&NATIVE.adsOff(get('noads',false));premDaily();
}

/* ---------- avisos ---------- */
function askNotif(cb){put('nqAsked',true);if(!window.NATIVE||!NATIVE.notify){cb();return}
  const h=Math.min(20,Math.max(9,new Date().getHours()+1));
  const o=sheet(`<h2>🔔 ${t('nq_t')}</h2><p>${t('nq_p',{h})}</p><button class="btn gold" id="nY">${t('yes')}</button><button class="btn alt" id="nN">${t('no')}</button>`);
  $('nY').onclick=async()=>{close(o);put('notifH',h);await setNotif(true,true);cb()};$('nN').onclick=()=>{close(o);cb()};
}
async function setNotif(on,ask){put('notif',on);if(!window.NATIVE||!NATIVE.notify)return;
  const ok=await NATIVE.notify({on,ask,hour:get('notifH',11),title:t('app'),body:t('daily')+' · '+t('gift_t')+' 🎁'});if(on&&!ok)put('notif',false)}

/* ---------- utilidades ---------- */
function sheet(html){const o=document.createElement('div');o.className='ov winwrap';o.innerHTML='<div class="sheet">'+html+'</div>';$('ovs').appendChild(o);o.addEventListener('click',e=>{if(e.target===o&&!o.querySelector('#gOk'))close(o)});return o}
function close(o){if(o&&o.parentNode)o.remove()}
let toastT;function toast(s){let e=document.querySelector('.toast');if(!e){e=document.createElement('div');e.className='toast';document.body.appendChild(e)}e.textContent=s;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,2600)}
let AC;function sfx(k){if(!get('snd',true))return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();const f={ok:[660,880],bad:[220,160],win:[523,784],lose:[300,150]}[k]||[440,440];
  o.frequency.setValueAtTime(f[0],AC.currentTime);o.frequency.linearRampToValueAtTime(f[1],AC.currentTime+.18);g.gain.setValueAtTime(.12,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.3);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.32)}catch(e){}}
function vib(p){if(get('vib',true)&&window.NATIVE&&NATIVE.vibrate)NATIVE.vibrate(p)}
function speak(s){if(window.NATIVE&&NATIVE.speak)NATIVE.speak(s,LANG==='es'?DATA.SPEECH[COUNTRY]:DATA.SPEECH[DATA.EMO_SRC[LANG]])}
function applySize(){document.documentElement.dataset.size=get('size',0)}
/* teclado físico (ordenador) */
document.addEventListener('keydown',e=>{if($('vPlay').hidden||!G||G.over||document.querySelector('.ov'))return;if(e.key.length!==1)return;const k=fold(e.key);if(k&&[...ABC[LANG]||''].includes(k))guess(k)});

/* ---------- arranque ---------- */
$('bPlay').onclick=()=>{if(!get('howSeen',false))howSheet(()=>themeSheet(()=>newGame()));else newGame()};
$('bTheme').onclick=()=>themeSheet(()=>newGame());
$('bDay').onclick=()=>{const d=get('daily',{});if(d.d===today()){toast(t('daily_done',{g:d.g}));return}newGame(true)};
$('bAlb').onclick=albumSheet;$('bMore').onclick=moreSheet;$('bSet').onclick=settingsSheet;$('bHome').onclick=home;
$('bHint').onclick=useHint;$('bThPlay').onclick=()=>themeSheet(()=>newGame());$('bHow').onclick=()=>howSheet();
window.tab=()=>home(); // botón atrás de Android
applySize();home();premDaily();maybeGift();
setTimeout(()=>{syncShop().then(()=>{if(get('notif',false))setNotif(true,false)})},1200);
