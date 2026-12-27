/* Cartas del Búho — Brisca contra el búho */
'use strict';
const $=id=>document.getElementById(id);
const LANGS=['es','en','pt','it','fr','de','nl','pl','ru','ja','ko','zh'];
const LI=Object.fromEntries(LANGS.map((l,i)=>[l,i]));
const LNAME={es:'Español',en:'English',pt:'Português',it:'Italiano',fr:'Français',de:'Deutsch',nl:'Nederlands',pl:'Polski',ru:'Русский',ja:'日本語',ko:'한국어',zh:'中文'};
const FLAG={es:'🇪🇸',mx:'🇲🇽',co:'🇨🇴',ar:'🇦🇷',cl:'🇨🇱'};
const CJK=l=>l==='ja'||l==='zh'||l==='ko';
const PLAY_ID='com.mesadeparejas.cartas',PLAY_URL='https://play.google.com/store/apps/details?id='+PLAY_ID;
const MESA_URL='https://play.google.com/store/apps/details?id=com.mesadeparejas.app';
const PRIV_URL='https://sirescor-oss.github.io/cartas/privacidad.html';
const SOPA_URL='https://play.google.com/store/apps/details?id=com.mesadeparejas.sopa';
const AHORCADO_URL='https://play.google.com/store/apps/details?id=com.mesadeparejas.ahorcado';

/* ---------- guardado ---------- */
const K=k=>'ca-'+k;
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

/* ---------- baraja española de 40 cartas ---------- */
const SUITS=['o','c','e','b']; // oros, copas, espadas, bastos
const RANKS=[1,2,3,4,5,6,7,10,11,12];
const PTS={1:11,3:10,12:4,11:3,10:2};
const POW={1:10,3:9,12:8,11:7,10:6,7:5,6:4,5:3,4:2,2:1};
const pts=c=>PTS[c.r]||0;
let G=null; // {deck,trump,hand,ai,trick,lead,myPts,aiPts,daily,hintsUsed,over,busy}
const lvl=()=>get(theme()==='brisca'?'level':'level-'+theme(),1);
const setLvl=n=>put(theme()==='brisca'?'level':'level-'+theme(),n);
const THEME_KEYS=['brisca','tute','chinchon','escoba'];
const THEME_ICON={brisca:'♠️',tute:'👑',chinchon:'🎴',escoba:'🧹'};
const theme=()=>{const g=get('game','brisca');return THEME_KEYS.includes(g)?g:'brisca'};
const MODE=()=>G&&G.mode&&window.MODES&&MODES[G.mode];
const themeName=k=>t('g_'+k);
let RND=Math.random;
function seeded(seed){let s=(seed>>>0)||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)/4294967296}}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(RND()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const beats=(a,b,ts)=>b.s===a.s?POW[b.r]>POW[a.r]:b.s===ts; // ¿b gana a la carta a, que salió primero?

/* ---------- el búho piensa (y también da las pistas) ---------- */
function skill(){const l=lvl();return G.daily?2:l<=3?0:l<=10?1:2} // 0 fácil, 1 medio, 2 difícil
function cost(c,ts){return pts(c)*3+(c.s===ts?14+POW[c.r]:0)+POW[c.r]*.3}
function choose(hand,led,ts,sk){
  if(sk===0&&Math.random()<.35)return hand[Math.floor(Math.random()*hand.length)];
  const cheap=()=>hand.slice().sort((a,b)=>cost(a,ts)-cost(b,ts))[0];
  if(!led)return cheap(); // sale el primero: la carta que menos duele
  const lp=pts(led);const win=hand.filter(c=>beats(led,c,ts));
  const same=win.filter(c=>c.s===led.s).sort((a,b)=>POW[a.r]-POW[b.r]);
  const tr=win.filter(c=>c.s===ts&&led.s!==ts).sort((a,b)=>POW[a.r]-POW[b.r]);
  if(same.length){ // ganar con el mismo palo es gratis; con 2 o más puntos en juego, mejor aún
    const best=sk===2?same.slice().sort((a,b)=>pts(b)-pts(a))[0]:same[0];
    if(lp>0||sk===2)return best;
  }
  if(lp>=10&&tr.length)return tr[0];
  if(lp>=3&&tr.length&&sk>=1&&pts(tr[0])===0)return tr[0];
  return cheap();
}

/* ---------- partida ---------- */
function newGame(daily){
  if(theme()!=='brisca'&&window.MODES&&MODES[theme()]){G=null;MODES[theme()].newGame(daily);return}
  RND=daily?seeded(hashStr('d'+today())):Math.random;
  const deck=shuffle(SUITS.flatMap(s=>RANKS.map(r=>({s,r,id:s+r}))));
  const hand=deck.splice(-3),ai=deck.splice(-3);const trump=deck[deck.length-1];deck.pop();deck.unshift(trump); // el triunfo queda debajo y se roba el último
  G={deck,trump,hand,ai,trick:[],lead:daily?'me':(RND()<.5?'me':'ai'),myPts:0,aiPts:0,daily:!!daily,hintsUsed:0,over:false,busy:false,hint:null,tricks:0};
  RND=Math.random;renderPlay();say(t(G.lead==='me'?'o_start_you':'o_start_me'));
  if(G.lead==='ai'){G.busy=true;setTimeout(aiPlay,1100)}
}
const myTurn=()=>MODE()?MODE().myTurn():!G.over&&!G.busy&&((G.lead==='me'&&G.trick.length===0)||(G.lead==='ai'&&G.trick.length===1));
function playMe(i){if(!myTurn())return;const c=G.hand.splice(i,1)[0];G.hint=null;G.trick.push({who:'me',c});sfx('ok');vib();render();
  G.busy=true;if(G.trick.length===1)setTimeout(aiPlay,850);else setTimeout(resolve,900)}
function aiPlay(){if(!G||G.over||G.mode)return;const led=G.trick.length?G.trick[0].c:null;const c=choose(G.ai,led,G.trump.s,skill());G.ai.splice(G.ai.indexOf(c),1);
  G.trick.push({who:'ai',c});sfx('ok');render();
  if(G.trick.length===1){G.busy=false;render();autoHint()}else setTimeout(resolve,950)}
function resolve(){if(!G||G.mode||G.trick.length<2)return;
  const [a,b]=G.trick;(G.played=G.played||[]).push(a.c,b.c);const w=beats(a.c,b.c,G.trump.s)?b.who:a.who;const p=pts(a.c)+pts(b.c);
  if(w==='me'){G.myPts+=p;if(p>=10){owlReact('oh');say(pickLine('o_yours'))}}else{G.aiPts+=p;if(p>=10){owlReact('yay');say(pickLine('o_mine'))}}
  if(p>=14&&Math.random()<.5){const P=proverbs();const r=P[Math.floor(Math.random()*P.length)];say('«'+joinR(r)+'»')}
  G.tricks++;$('trick').classList.add(w==='me'?'tome':'toai');
  const g0=G;setTimeout(()=>{if(G!==g0)return;
    $('trick').classList.remove('tome','toai');G.trick=[];
    if(G.deck.length){const d1=G.deck.pop(),d2=G.deck.pop();if(w==='me'){G.hand.push(d1);G.ai.push(d2)}else{G.ai.push(d1);G.hand.push(d2)}}
    G.lead=w;
    if(!G.hand.length&&!G.ai.length)return endGame();
    if(w==='ai'){G.busy=true;render();setTimeout(aiPlay,900)}else{G.busy=false;render();autoHint()}
  },700);
}
function endGame(){G.over=true;render();markPlayed();
  if(G.myPts>60)return win();
  if(G.myPts===60)return tieSheet();
  loseSheet()}
function tieSheet(){{sfx('ok');const o=sheet(`<h2>🤝 ${t('tie_t')}</h2><div class="ans">${G.resLine||G.myPts+' – '+G.aiPts}</div><button class="btn" id="lRe">${G.daily?t('close'):t('retry')}</button>`);$('lRe').onclick=()=>{close(o);G.daily?home():newGame()};}}
function loseSheet(){const ICO=THEME_ICON[theme()];
  owlReact('yay');sfx('lose');if(G.daily)put('daily',{d:today(),g:ICO+' '+G.myPts+'–'+G.aiPts,ok:0});
  const o=sheet(`<img class="owl" src="buho.png" alt=""><h2>${G.loseT||t('lose_t')}</h2><div class="ans">${G.resLine||t('you')+' '+G.myPts+' – '+G.aiPts+' 🦉'}</div><p>${G.loseP||t('lose_p')}</p>
   ${G.daily?'<button class="btn gold" id="lSh">'+t('share')+'</button>':''}<button class="btn" id="lRe">${G.daily?t('close'):t('retry')}</button>`);
  if(G.daily)$('lSh').onclick=()=>shareDaily(ICO+' '+G.myPts+'–'+G.aiPts);
  $('lRe').onclick=()=>{close(o);G.daily?home():newGame()};
}
function pickLine(k){const a=t(k);return Array.isArray(a)?a[Math.floor(Math.random()*a.length)]:a}

/* ---------- dibujo de las cartas (diseño propio) ---------- */
const SUIT_SVG={
 o:'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#F2C14E" stroke="#B8860B" stroke-width="3"/><circle cx="20" cy="20" r="7.5" fill="none" stroke="#B8860B" stroke-width="2.5"/><circle cx="20" cy="20" r="2.5" fill="#B8860B"/></svg>',
 c:'<svg viewBox="0 0 40 40"><path d="M8 5h24c0 11-5 17-12 17S8 16 8 5z" fill="#D64545" stroke="#8E2424" stroke-width="2"/><rect x="18" y="22" width="4" height="8" fill="#E7B43C"/><ellipse cx="20" cy="33" rx="9" ry="3.5" fill="#E7B43C" stroke="#A9781B" stroke-width="1.5"/></svg>',
 e:'<svg viewBox="0 0 40 40"><path d="M20 2l3.5 6-1 20h-5l-1-20z" fill="#7FA7E8" stroke="#2F5DA8" stroke-width="1.6"/><rect x="10" y="27" width="20" height="3.5" rx="1.7" fill="#E7B43C" stroke="#A9781B" stroke-width="1.2"/><rect x="18.2" y="30.5" width="3.6" height="6" fill="#6B4423"/><circle cx="20" cy="38" r="2" fill="#E7B43C"/></svg>',
 b:'<svg viewBox="0 0 40 40"><path d="M11 36L27 5" stroke="#8B5A2B" stroke-width="7" stroke-linecap="round"/><path d="M11 36L27 5" stroke="#B07A45" stroke-width="3" stroke-linecap="round"/><circle cx="17" cy="25" r="3" fill="#3E9B4F"/><circle cx="23" cy="14" r="3" fill="#3E9B4F"/></svg>'
};
const FIG={10:'🧑',11:'🐴',12:'👑'};
function cardHTML(c,cls){const f=FIG[c.r];const p=pts(c);
  return `<div class="card s-${c.s} ${cls||''}" data-id="${c.id}"><b class="cr tl">${c.r}</b><div class="cmid">${f?'<span class="fig">'+f+'</span>':''}<span class="suit">${SUIT_SVG[c.s]}</span></div><b class="cr br">${c.r}</b>${p?'<i class="cp">+'+p+'</i>':''}</div>`}
const backHTML=()=>'<div class="card back"><img src="buho.png" alt=""></div>';

/* ---------- pantalla de juego ---------- */
function renderPlay(){show('play');$('qh').textContent=(G.daily?t('daily')+' · ':'')+themeName(theme());{const e=s=>String(s).replace(/[<>&]/g,'');$('topLv').innerHTML=`<span class="lvg">${THEME_ICON[theme()]||''} ${e(themeName(theme()))}${G.daily?'':' <i>▾</i>'}</span><small>${e(G.daily?t('daily'):t('lvl',{n:lvl()}))}</small>`;$('topLv').classList.add('pl');$('topLv').onclick=()=>{if(!$('vPlay').hidden&&!G.daily){try{sfx('tick')}catch(_){}themeSheet(()=>newGame())}}}
  $('vPlay').dataset.mode=G.mode||'brisca';$('bThPlay').hidden=!!G.daily;$('bThPlay').textContent=THEME_ICON[theme()]+' '+t('change_theme')+' ▾';render();hintLabel();EX.renderPowers();autoHint()}
function render(){
  if(MODE())return MODE().render();
  $('aiHand').innerHTML=G.ai.map(c=>G.peek?cardHTML(c,'small'):backHTML()).join('');
  $('deck').innerHTML=G.deck.length?`<div class="trumpc">${cardHTML(G.trump,'small')}</div><div class="pile">${G.deck.length>1?backHTML():''}<b>${G.deck.length}</b></div>`:`<div class="trumpinfo">${t('trump')}: <span class="mini">${SUIT_SVG[G.trump.s]}</span></div>`;
  $('trick').innerHTML=G.trick.map(x=>cardHTML(x.c,'played '+x.who)).join('');
  $('score').innerHTML=`<span>${t('you')} <b>${G.myPts}</b></span><span class="tr">${t('trump')} <i class="mini">${SUIT_SVG[G.trump.s]}</i></span><span>🦉 <b>${G.aiPts}</b></span>`;
  const mt=myTurn();$('hand').classList.toggle('turn',mt);
  $('hand').innerHTML=G.hand.map((c,i)=>`<button class="cbtn${G.hint===c.id?' hinted':''}" data-i="${i}" ${mt?'':'disabled'} aria-label="${c.r}">${cardHTML(c)}</button>`).join('');
  $('hand').querySelectorAll('.cbtn').forEach(b=>b.onclick=()=>playMe(+b.dataset.i));
  $('turn').textContent=G.over?'':mt?t('q_turn'):t('q_wait');
}
function say(s){const b=$('say');b.textContent=s;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}
function owlReact(c){const o=$('sowl');if(!o)return;o.classList.remove('yay','oh');void o.offsetWidth;o.classList.add(c);setTimeout(()=>o.classList.remove(c),700)}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
/* en los primeros niveles el búho te enseña: marca la carta buena */
function bestFor(){if(MODE())return MODE().best();const led=G.trick.length?G.trick[0].c:null;return choose(G.hand,led,G.trump.s,2)}
function autoHint(){if(!G||G.over||!myTurn())return;if(lvl()<=2&&!G.daily){const b=bestFor();G.hint=b&&b.id;render()}}

/* ---------- pistas ---------- */
const hints=()=>get('hints',3);
function hintLabel(){const n=hints();$('bHint').textContent=n>0?t('hint_n',{n}):t('hint')}
function useHint(){if(G.over||!myTurn())return;if(hints()<=0)return hintShop();
  put('hints',hints()-1);G.hintsUsed++;const bh=bestFor();G.hint=bh&&bh.id;sfx('ok');render();hintLabel();say(t('hint_said'))}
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

/* ---------- ganar ---------- */
function starsFor(p){return p>=90?3:p>=75?2:1}
function celebrate(){const p=document.createElement('div');p.className='party';let h='<img src="buho.png" alt="">';const E=['🎉','✨','⭐','🃏','🎊','❤️'];for(let i=0;i<26;i++)h+=`<i style="left:${Math.random()*100}%;animation-delay:${(Math.random()*.6).toFixed(2)}s;font-size:${18+Math.random()*18|0}px">${E[i%E.length]}</i>`;p.innerHTML=h;document.body.appendChild(p);setTimeout(()=>p.remove(),2300)}
function win(){
  const st=G.stars||starsFor(G.myPts),MY=G.myPts,AI=G.aiPts,LINE=G.resLine||`${t('you')} ${MY} – ${AI} 🦉`,ICO=THEME_ICON[theme()];sfx('win');vib([1,1,1,1]);const l=lvl();
  const P=proverbs();const r=P[fresh('r',P.length)];const a=get('album-'+srcKey(),[]);const key=r[0]+'|'+r[1];let isNew=false;if(!a.includes(key)){a.push(key);put('album-'+srcKey(),a);isNew=true}
  put('stars',get('stars',0)+st+(G.daily?5:0));if(st===3)put('perfect',get('perfect',0)+1);
  let dailyRes='';if(G.daily){dailyRes=ICO+' '+G.myPts+'–'+G.aiPts+' '+'⭐'.repeat(st);put('daily',{d:today(),g:dailyRes,ok:1})}else setLvl(l+1);
  checkMedals();celebrate();
  setTimeout(()=>{
    const o=sheet(`<img class="owl" src="buho.png" alt=""><h2>${t('win_t')}</h2><div class="starsr">${'⭐'.repeat(st)}${'☆'.repeat(3-st)}</div>
     <div class="ans">${LINE}</div><p>${t('owl_gift')}</p><p class="ans" style="font-size:1em">«${esc(joinR(r))}»</p><p>${esc(r[2])}</p>
     ${isNew?'<p><b>'+t('new_album')+'</b></p>':''}
     ${G.daily?'<button class="btn gold" id="wSh">'+t('share')+'</button>':''}
     <button class="btn" id="wNx">${G.daily?t('close'):t('next')}</button>`);
    speak(joinR(r));
    if(G.daily)$('wSh').onclick=()=>shareDaily(dailyRes);
    $('wNx').onclick=()=>{close(o);if(G.daily){home();return}
      const nl=lvl();
      if(nl===3&&!get('nqAsked',false)){askNotif(()=>newGame());return}
      if(nl>=4&&nl%2===0&&!get('noads',false)&&window.adBreak){window.adBreak({type:'next',name:'nivel',adBreakDone:()=>newGame()});return}
      if(window.NATIVE&&NATIVE.review&&(nl===6||(nl>=15&&nl%10===5))&&get('rateN',get('rated',false)?1:0)<3&&Date.now()-get('ratedAt',0)>6*864e5){put('rateN',get('rateN',get('rated',false)?1:0)+1);put('ratedAt',Date.now());put('rated',true);NATIVE.review()}
      newGame()};
    EX.onWin(o,st);EX.renderPowers();
  },1300);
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
  $('hTitle').textContent=t('app');$('topLv').textContent=t('lvl',{n:lvl()});$('topLv').classList.remove('pl');$('topLv').onclick=null;$('bPlay').textContent=t('play');$('thL').textContent=THEME_ICON[theme()]+' '+themeName(theme());$('thS').textContent=t('change_theme');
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
const TABLERO_N={es:'Juegos de Mesa del Búho',en:'Owl Board Games',pt:'Jogos de Tabuleiro da Coruja',it:'Giochi da Tavolo del Gufo',fr:'Jeux de Société du Hibou',de:'Eulen-Brettspiele',nl:'Bordspellen van de Uil',pl:'Gry planszowe Sowy',ru:'Настольные игры Совы',ja:'フクロウのボードゲーム',ko:'부엉이 보드게임',zh:'猫头鹰棋盘游戏'},PARCHIS_N={es:'Parchís, Oca y Dominó del Búho',en:'Owl Ludo, Goose & Dominoes',pt:'Ludo, Ganso e Dominó da Coruja',it:'Ludo, Oca e Domino del Gufo',fr:'Petits chevaux, Oie et Dominos',de:'Eulen-Würfelspiele & Domino',nl:'Mens-erger-je-niet, Ganzenbord & Domino',pl:'Chińczyk, Gęś i Domino Sowy',ru:'Лудо, Гусёк и Домино Совы',ja:'フクロウのすごろく＆ドミノ',ko:'부엉이 루도·거위·도미노',zh:'猫头鹰飞行棋·鹅棋·多米诺'};
function moreSheet(){
  const o=sheet(`<h2>${t('more')}</h2><p>${t('more_p')}</p>
   <div class="game"><img src="buho.png" alt=""><div><b>${t('mesa')}</b></div><button id="mG">${t('get')}</button></div>
   <div class="game"><img src="buho.png" alt="" style="filter:hue-rotate(140deg)"><div><b>${t('ahorcado')}</b></div><button id="mA">${t('get')}</button></div>
   <div class="game"><img src="buho.png" alt="" style="filter:hue-rotate(250deg)"><div><b>${t('sopa')}</b></div><button id="mS">${t('get')}</button></div>
   <div class="game"><img src="buho.png" alt="" style="filter:hue-rotate(200deg)"><div><b>${esc(TABLERO_N[LANG]||TABLERO_N.en)}</b></div><button id="mTb">${t('get')}</button></div>
   <div class="game"><img src="buho.png" alt="" style="filter:hue-rotate(40deg) saturate(1.4)"><div><b>${esc(PARCHIS_N[LANG]||PARCHIS_N.en)}</b></div><button id="mPa">${t('get')}</button></div>
   <button class="btn alt" id="mOk">${t('close')}</button>`);
  $('mG').onclick=()=>window.open(MESA_URL,'_blank');$('mA').onclick=()=>window.open(AHORCADO_URL,'_blank');$('mS').onclick=()=>window.open(SOPA_URL,'_blank');$('mTb').onclick=()=>window.open('https://play.google.com/store/apps/details?id=com.mesadeparejas.tablero','_blank');$('mPa').onclick=()=>window.open('https://play.google.com/store/apps/details?id=com.mesadeparejas.parchis','_blank');$('mOk').onclick=()=>close(o);
}
function themeSheet(cb){const cur=theme();
  const o=sheet(`<h2>${t('pick_theme')}</h2><div class="themes">${THEME_KEYS.map(k=>`<button data-k="${k}" class="${k===cur?'on':''}"><i>${THEME_ICON[k]}</i>${esc(themeName(k))}<small style="display:block;font-weight:400">${esc(window.MODES&&MODES.sub?MODES.sub(k):'')}</small></button>`).join('')}</div><button class="btn alt" id="thNo">${t('close')}</button>`);
  o.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{put('game',b.dataset.k);close(o);home();const first=window.MODES&&MODES.firstHow&&MODES.firstHow(b.dataset.k);if(first)howSheet(cb);else cb&&cb()});$('thNo').onclick=()=>close(o);
}
function howSheet(cb){const hw=(window.MODES&&MODES.how&&MODES.how(theme()))||t('how');const o=sheet(`<h2>${t('how_t')} · ${esc(themeName(theme()))}</h2><ol class="how">${hw.map(x=>'<li>'+esc(x)+'</li>').join('')}</ol><button class="btn" id="hwOk">${t('ok')}</button>`);$('hwOk').onclick=()=>{close(o);put('howSeen',true);put('howSeen-'+theme(),true);cb&&cb()}}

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

/* ---------- arranque ---------- */
$('bPlay').onclick=()=>{if(!get(theme()==='brisca'?'howSeen':'howSeen-'+theme(),false))howSheet(()=>newGame());else newGame()};
$('bTheme').onclick=()=>themeSheet(()=>newGame());
$('bDay').onclick=()=>{const d=get('daily',{});if(d.d===today()){toast(t('daily_done',{g:d.g}));return}newGame(true)};
$('bAlb').onclick=albumSheet;$('bMore').onclick=moreSheet;$('bSet').onclick=settingsSheet;$('bHome').onclick=home;
$('bHint').onclick=useHint;$('sowl').onclick=()=>{owlReact('yay');say(pickLine('o_tap'))};$('bThPlay').onclick=()=>themeSheet(()=>newGame());$('bHow').onclick=()=>howSheet();
window.tab=()=>home(); // botón atrás de Android
applySize();home();premDaily();maybeGift();
setTimeout(()=>{syncShop().then(()=>{if(get('notif',false))setNotif(true,false)})},1200);
