/* Sopa de Letras de Refranes — lógica del juego */
'use strict';
const $=id=>document.getElementById(id);
const LANGS=['es','en','pt','it','fr','de','nl','pl','ru','ja','ko','zh'];
const LI=Object.fromEntries(LANGS.map((l,i)=>[l,i]));
const LNAME={es:'Español',en:'English',pt:'Português',it:'Italiano',fr:'Français',de:'Deutsch',nl:'Nederlands',pl:'Polski',ru:'Русский',ja:'日本語',ko:'한국어',zh:'中文'};
const FLAG={es:'🇪🇸',mx:'🇲🇽',co:'🇨🇴',ar:'🇦🇷',cl:'🇨🇱'};
const CJK=l=>l==='ja'||l==='zh'||l==='ko';
const PLAY_ID='com.mesadeparejas.sopa',PLAY_URL='https://play.google.com/store/apps/details?id='+PLAY_ID;
const MESA_URL='https://play.google.com/store/apps/details?id=com.mesadeparejas.app';
const PRIV_URL='https://sirescor-oss.github.io/sopa/privacidad.html';
const AHORCADO_URL='https://play.google.com/store/apps/details?id=com.mesadeparejas.ahorcado';

/* ---------- guardado ---------- */
const K=k=>'so-'+k;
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
let G=null; // {n,grid,words:[{ch,disp,cells,found,hint}],kind,r,cat,daily,hintsUsed,over}
const lvl=()=>get('level',1);
const THEME_KEYS=['refranes',...Object.keys(THEMES),'mezcla'];
const themeName=k=>k==='refranes'?({es:'Refranes',en:'Proverbs',pt:'Ditados',it:'Proverbi',fr:'Proverbes',de:'Sprichwörter',nl:'Spreekwoorden',pl:'Przysłowia',ru:'Пословицы',ja:'ことわざ',ko:'속담',zh:'谚语'}[LANG]):THEME_NAMES[k][LI[LANG]];
/* palabras del tema sin repetir la misma palabra en este idioma */
function themeWords(th){const i=1+LI[LANG],seen=new Set();return THEMES[th].filter(r=>{const w=(r[i]||'').toLocaleLowerCase(LANG);if(!w||seen.has(w))return false;seen.add(w);return true})}
const theme=()=>{const k=get('theme','refranes');return THEME_KEYS.includes(k)?k:'refranes'};
/* azar con semilla (el reto del día es igual para todos) */
let RND=Math.random;
function seeded(seed){let s=(seed>>>0)||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)/4294967296}}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(RND()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const letters=w=>[...w].filter(isL).map(fold).filter(Boolean);
const minLen=()=>CJK(LANG)?2:3;
function sizeFor(l){return CJK(LANG)?(l<=4?6:l<=12?7:8):(l<=3?7:l<=8?8:l<=15?9:10)}
function dirsFor(l){const D=[[0,1],[1,0]];if(l>4)D.push([1,1]);if(l>10)D.push([-1,1]);if(l>18)D.push([0,-1],[-1,0],[-1,-1],[1,-1]);return D}
function maxWords(l){return l<=3?4:l<=8?5:l<=15?6:7}

/* palabras que hay que buscar en un refrán */
function refTargets(r,n){
  if(LANG==='ja'||LANG==='zh'){const out=[];[r[0],r[1]].forEach(p=>{const c=[...p].filter(isL);
      if(c.length<=3){out.push(c.join(''));return}
      for(let i=0;i<c.length;){const left=c.length-i;const k=left===3?3:2;out.push(c.slice(i,i+k).join(''));i+=k}});
    return out.filter(w=>w.length>=2)}
  const toks=joinR(r).split(/[^\p{L}\p{M}'’-]+/u).map(s=>s.replace(/^['’-]+|['’-]+$/g,'')).filter(Boolean);
  const seen=new Set(),ok=[];toks.forEach(w=>{const f=letters(w).join('');if(f.length>=minLen()&&f.length<=n&&!seen.has(f)){seen.add(f);ok.push(w)}});
  return ok;
}
function pickTheme(th,k,n){const W=themeWords(th).filter(o=>{const f=letters(o[1+LI[LANG]]);return f.length>=minLen()&&f.length<=n});
  const key='seen-t-'+th+'-'+LANG;let s=get(key,[]).filter(i=>i<W.length);if(W.length-s.length<k)s=[];
  const free=shuffle([...W.keys()].filter(i=>!s.includes(i))).slice(0,k);put(key,s.concat(free));return free.map(i=>W[i])}

function build(words,n,l){
  for(let tries=0;tries<30;tries++){
    const grid=[...Array(n)].map(()=>Array(n).fill(null));const D=dirsFor(l);const placed=[];
    const order=words.slice().sort((a,b)=>b.ch.length-a.ch.length);let fail=false;
    for(const w of order){let done=false;
      for(let k=0;k<300&&!done;k++){const [dr,dc]=D[Math.floor(RND()*D.length)];const L=w.ch.length;
        const r0=Math.floor(RND()*n),c0=Math.floor(RND()*n),r1=r0+dr*(L-1),c1=c0+dc*(L-1);if(r1<0||r1>=n||c1<0||c1>=n)continue;
        let okp=true;for(let i=0;i<L;i++){const g=grid[r0+dr*i][c0+dc*i];if(g!==null&&g!==w.ch[i]){okp=false;break}}if(!okp)continue;
        const cells=[];for(let i=0;i<L;i++){grid[r0+dr*i][c0+dc*i]=w.ch[i];cells.push([r0+dr*i,c0+dc*i])}w.cells=cells;placed.push(w);done=true}
      if(!done){fail=true;break}}
    if(!fail){fill(grid,words);return grid}
  }
  if(words.length>2)return build(words.slice(0,-1),n,l); // con una palabra menos
  return null;
}
function fill(grid,words){
  let pool;
  if(CJK(LANG)){const s=new Set();proverbs().forEach(x=>letters(joinR(x)).forEach(c=>s.add(c)));pool=[...s]}
  else{pool=[...ABC[LANG]];words.forEach(w=>pool.push(...w.ch))} // letras del idioma, un poco más las de las palabras
  for(const row of grid)for(let c=0;c<row.length;c++)if(row[c]===null)row[c]=pool[Math.floor(RND()*pool.length)];
}
function newGame(daily){
  const l=lvl();RND=daily?seeded(hashStr('d'+today()+srcKey())):Math.random;
  const n=daily?(CJK(LANG)?7:8):sizeFor(l);const P=proverbs();
  let th=daily?'refranes':theme();if(th==='mezcla')th=THEME_KEYS[1+Math.floor(Math.random()*(THEME_KEYS.length-2))];
  let kind='ref',r=null,list=[];
  if(th==='refranes'){
    let tries=0;do{r=daily?P[hashStr(today()+srcKey())%P.length]:P[fresh('r',P.length)];list=refTargets(r,n);tries++}while(!daily&&list.length<2&&tries<15);
    if(list.length>maxWords(l)){const keep=new Set(shuffle([...list.keys()]).slice(0,maxWords(l)));list=list.filter((_,i)=>keep.has(i))}
  }else{kind='word';list=pickTheme(th,maxWords(l)+1,n).map(o=>({disp:o[1+LI[LANG]],emo:o[0]}))}
  const words=list.map(w=>typeof w==='string'?{disp:w}:w).map(w=>({...w,ch:letters(w.disp),found:false,hint:0}));
  const grid=build(words,n,l);if(!grid){put('theme','refranes');return newGame(daily)}
  G={n,grid,words:words.filter(w=>w.cells),kind,r,cat:th,daily:!!daily,hintsUsed:0,over:false,anchor:null};
  RND=Math.random;renderPlay();
}
const solved=()=>G.words.every(w=>w.found);

/* ---------- pantalla de juego ---------- */
function renderPlay(){
  show('play');
  $('qh').textContent=G.daily?t('daily'):G.kind==='word'?t('q_word',{c:themeName(G.cat)}):t('q_ref');
  $('clue').innerHTML=G.kind==='word'?'<span style="font-size:1.6em;vertical-align:middle">'+THEME_ICON[G.cat]+'</span> <b>'+esc(themeName(G.cat))+'</b>':'<b>'+t('clue')+':</b> '+esc(G.r[2]);
  $('bThPlay').hidden=!!G.daily;$('bThPlay').textContent=THEME_ICON[theme()]+' '+themeName(theme())+' ▾';drawPhrase();drawWords();drawGrid();hintLabel();
  {const e=s=>String(s).replace(/[<>&]/g,'');$('topLv').innerHTML=`<span class="lvg">${THEME_ICON[theme()]||''} ${e(themeName(theme()))}${G.daily?'':' <i>▾</i>'}</span><small>${e(G.daily?t('daily'):t('lvl',{n:lvl()}))}</small>`;$('topLv').classList.add('pl');$('topLv').onclick=()=>{if(!$('vPlay').hidden&&!G.daily)themeSheet(()=>newGame())}}EX.renderPowers();setTimeout(fitGrid,0);
}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
const HUES=[150,30,210,330,270,90,0,190];
function wordColor(i){return 'hsl('+HUES[i%HUES.length]+' 70% 60% / .55)'}
/* el refrán con huecos en las palabras que faltan por encontrar */
function drawPhrase(){
  const p=$('phrase');if(G.kind!=='ref'){p.hidden=true;return}p.hidden=false;
  const text=joinR(G.r);let html='';
  if(LANG==='ja'||LANG==='zh'){let rest=text;
    G.words.forEach(w=>{const i=rest.indexOf(w.disp);if(i<0)return;html+=esc(rest.slice(0,i));html+=w.found?'<b class="fw">'+esc(w.disp)+'</b>':'<span class="gap">'+'＿'.repeat(w.ch.length)+'</span>';rest=rest.slice(i+w.disp.length)});html+=esc(rest)}
  else{const parts=text.split(/([\p{L}\p{M}'’-]+)/u);
    parts.forEach(s=>{const f=letters(s).join('');const w=G.words.find(x=>x.ch.join('')===f&&f);
      if(w&&!w.found)html+='<span class="gap">'+s.replace(/\p{L}/gu,'_')+'</span>';else if(w)html+='<b class="fw">'+esc(s)+'</b>';else html+=esc(s)})}
  p.innerHTML=html;
}
/* lista de palabras: en niveles altos solo se ve la primera letra */
function drawWords(){
  const box=$('wlist');const hide=G.kind==='ref'&&!G.daily&&lvl()>8;
  box.innerHTML=G.words.map((w,i)=>{const lab=w.found||!hide?w.disp:w.disp[0]+'·'.repeat(Math.max(0,w.ch.length-1));
    return `<span class="wch${w.found?' done':''}" style="${w.found?'background:'+wordColor(i):''}">${w.emo?w.emo+' ':''}${esc(lab)}</span>`}).join('');
  $('wcount').textContent=t('found',{n:G.words.filter(w=>w.found).length,m:G.words.length});
}
function drawGrid(){
  const g=$('grid');g.innerHTML='';g.style.setProperty('--n',G.n);g.classList.toggle('cjk',CJK(LANG));
  G.grid.forEach((row,r)=>row.forEach((ch,c)=>{const d=document.createElement('div');d.className='gc';d.dataset.r=r;d.dataset.c=c;d.textContent=ch;g.appendChild(d)}));
  paintFound();
}
const cellEl=(r,c)=>$('grid').children[r*G.n+c];
function paintFound(){
  [...$('grid').children].forEach(d=>{d.style.background='';d.classList.remove('hint')});
  G.words.forEach((w,i)=>{if(w.found)w.cells.forEach(([r,c])=>{const d=cellEl(r,c);d.style.background=wordColor(i)});
    else if(w.hint){w.cells.slice(0,w.hint).forEach(([r,c])=>cellEl(r,c).classList.add('hint'))}});
}
/* selección: arrastrar o tocar la primera y la última letra */
function lineCells(a,b){const dr=b[0]-a[0],dc=b[1]-a[1];const L=Math.max(Math.abs(dr),Math.abs(dc));
  if(L===0)return[a];if(dr!==0&&dc!==0&&Math.abs(dr)!==Math.abs(dc))return null;
  const sr=Math.sign(dr),sc=Math.sign(dc);const out=[];for(let i=0;i<=L;i++)out.push([a[0]+sr*i,a[1]+sc*i]);return out}
function showSel(cells){[...$('grid').children].forEach(d=>d.classList.remove('sel'));(cells||[]).forEach(([r,c])=>cellEl(r,c).classList.add('sel'))}
function tryWord(cells){
  if(!cells||cells.length<2)return false;const s=cells.map(([r,c])=>G.grid[r][c]).join('');
  const i=G.words.findIndex(w=>!w.found&&(w.ch.join('')===s||[...w.ch].reverse().join('')===s));
  if(i<0)return false;const w=G.words[i];w.found=true;w.cells=cells;sfx('ok');vib();owlReact('yay');
  paintFound();drawWords();drawPhrase();
  if(solved())win();return true;
}
let DRAG=null;
function cellAt(x,y){const e=document.elementFromPoint(x,y);return e&&e.classList.contains('gc')?[+e.dataset.r,+e.dataset.c]:null}
function initGrid(){
  const g=$('grid');
  g.addEventListener('pointerdown',e=>{if(!G||G.over)return;const c=cellAt(e.clientX,e.clientY);if(!c)return;e.preventDefault();
    if(G.anchor&&(G.anchor[0]!==c[0]||G.anchor[1]!==c[1])){const cells=lineCells(G.anchor,c);G.anchor=null;showSel(null);if(!tryWord(cells))miss();return}
    DRAG={a:c,last:c,moved:false};showSel([c]);try{g.setPointerCapture(e.pointerId)}catch(_){}} );
  g.addEventListener('pointermove',e=>{if(!DRAG)return;const c=cellAt(e.clientX,e.clientY);if(!c||(c[0]===DRAG.last[0]&&c[1]===DRAG.last[1]))return;
    const cells=lineCells(DRAG.a,c);if(!cells)return;DRAG.last=c;DRAG.moved=true;showSel(cells)});
  const end=()=>{if(!DRAG)return;const d=DRAG;DRAG=null;
    if(!d.moved){G.anchor=d.a;showSel([d.a]);return} // primer toque: queda marcada, falta tocar la última letra
    G.anchor=null;const cells=lineCells(d.a,d.last);showSel(null);if(!tryWord(cells))miss()};
  g.addEventListener('pointerup',end);g.addEventListener('pointercancel',()=>{DRAG=null;showSel(null)});
}
function owlReact(c){const o=$('sowl');if(!o)return;o.classList.remove('yay','oh');void o.offsetWidth;o.classList.add(c);setTimeout(()=>o.classList.remove(c),700)}
function celebrate(){const p=document.createElement('div');p.className='party';let h='<img src="buho.png" alt="">';const E=['🎉','✨','⭐','🔍','🎊','💜'];for(let i=0;i<26;i++)h+=`<i style="left:${Math.random()*100}%;animation-delay:${(Math.random()*.6).toFixed(2)}s;font-size:${18+Math.random()*18|0}px">${E[i%E.length]}</i>`;p.innerHTML=h;document.body.appendChild(p);setTimeout(()=>p.remove(),2300)}
function miss(){owlReact('oh');sfx('bad');vib([1,1]);$('grid').classList.add('shake');setTimeout(()=>$('grid').classList.remove('shake'),400)}

/* ---------- pistas ---------- */
const hints=()=>get('hints',3);
function hintLabel(){const n=hints();$('bHint').textContent=n>0?t('hint_n',{n}):t('hint')}
function useHint(){
  if(G.over)return;
  if(hints()<=0)return hintShop();
  put('hints',hints()-1);G.hintsUsed++;revealOne();hintLabel();
}
/* 1.ª pista en una palabra: su primera letra; 2.ª: la palabra entera */
function revealOne(){const left=G.words.filter(w=>!w.found);if(!left.length)return;
  const w=left.find(x=>!x.hint)||left[0];
  if(!w.hint){w.hint=1;sfx('ok');paintFound();const [r,c]=w.cells[0];cellEl(r,c).classList.add('on');return}
  tryWord(w.cells)}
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
function starsFor(h){return h===0?3:h<=2?2:1}
function win(){
  G.over=true;const st=starsFor(G.hintsUsed);sfx('win');vib([1,1,1,1]);
  const l=lvl();let isNew=false;
  if(G.kind==='ref'){const a=get('album-'+srcKey(),[]);const key=G.r[0]+'|'+G.r[1];if(!a.includes(key)){a.push(key);put('album-'+srcKey(),a);isNew=true}}
  put('stars',get('stars',0)+st+(G.daily?5:0));markPlayed();
  if(G.hintsUsed===0)put('perfect',get('perfect',0)+1);
  let dailyRes='';
  if(G.daily){dailyRes='🔍'.repeat(G.words.length)+' '+'⭐'.repeat(st);put('daily',{d:today(),g:dailyRes,ok:1})}
  else put('level',l+1);
  checkMedals();celebrate();
  setTimeout(()=>winSheet(st,isNew,dailyRes),1300);
}
function winSheet(st,isNew,dailyRes){
  const txt=G.kind==='ref'?joinR(G.r):G.words.map(w=>w.disp).join(' · ');
  const o=sheet(`<img class="owl" src="buho.png" alt=""><h2>${G.kind==='word'?t('win_w'):t('win_t')}</h2>
   <div class="starsr">${'⭐'.repeat(st)}${'☆'.repeat(3-st)}</div>
   <div class="ans">«${esc(txt)}»</div>${G.kind==='ref'?'<p>'+esc(G.r[2])+'</p>':''}
   ${isNew?'<p><b>'+t('new_album')+'</b></p>':''}
   ${G.daily?'<button class="btn gold" id="wSh">'+t('share')+'</button>':''}
   <button class="btn" id="wNx">${G.daily?t('close'):t('next')}</button>
   ${G.daily?'':'<button class="btn alt" id="wTh">'+THEME_ICON[theme()]+' '+esc(t('pick_theme'))+'</button>'}`);
  if(G.kind==='ref')speak(txt);if($('wTh'))$('wTh').onclick=()=>{close(o);themeSheet(()=>newGame())};
  if(G.daily)$('wSh').onclick=()=>shareDaily(dailyRes);
  $('wNx').onclick=()=>{close(o);if(G.daily){home();return}
    const nl=lvl();
    if(nl===3&&!get('nqAsked',false)){askNotif(()=>newGame());return}
    if(nl>=5&&nl%3===0&&!get('noads',false)&&window.adBreak){window.adBreak({type:'next',name:'nivel',adBreakDone:()=>newGame()});return}
    if(window.NATIVE&&NATIVE.review&&(nl===8||(nl>=15&&nl%10===5))&&get('rateN',get('rated',false)?1:0)<3&&Date.now()-get('ratedAt',0)>6*864e5){put('rateN',get('rateN',get('rated',false)?1:0)+1);put('ratedAt',Date.now());put('rated',true);NATIVE.review()}
    newGame()};
  EX.onWin(o,st);EX.renderPowers();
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
const CARTAS_N={"es": "Búho: Brisca, Tute, Chinchón", "en": "Owl Card Games: Briscola", "pt": "Cartas da Coruja: Bisca", "it": "Carte del Gufo: Briscola", "fr": "Cartes du Hibou : Briscola", "de": "Eulen-Karten: Briscola", "nl": "Kaarten van de Uil: Briscola", "pl": "Karty Sowy: Briscola", "ru": "Карты Совы: Брискола", "ja": "フクロウのカード：ブリスカ", "ko": "부엉이 카드: 브리스카", "zh": "猫头鹰纸牌：布里斯卡"};
const TABLERO_N={es:'Juegos de Mesa del Búho',en:'Owl Board Games',pt:'Jogos de Tabuleiro da Coruja',it:'Giochi da Tavolo del Gufo',fr:'Jeux de Société du Hibou',de:'Eulen-Brettspiele',nl:'Bordspellen van de Uil',pl:'Gry planszowe Sowy',ru:'Настольные игры Совы',ja:'フクロウのボードゲーム',ko:'부엉이 보드게임',zh:'猫头鹰棋盘游戏'},PARCHIS_N={es:'Parchís, Oca y Dominó del Búho',en:'Owl Ludo, Goose & Dominoes',pt:'Ludo, Ganso e Dominó da Coruja',it:'Ludo, Oca e Domino del Gufo',fr:'Petits chevaux, Oie et Dominos',de:'Eulen-Würfelspiele & Domino',nl:'Mens-erger-je-niet, Ganzenbord & Domino',pl:'Chińczyk, Gęś i Domino Sowy',ru:'Лудо, Гусёк и Домино Совы',ja:'フクロウのすごろく＆ドミノ',ko:'부엉이 루도·거위·도미노',zh:'猫头鹰飞行棋·鹅棋·多米诺'};
function moreSheet(){
  const o=sheet(`<h2>${t('more')}</h2><p>${t('more_p')}</p>
   <div class="game"><img src="buho.png" alt=""><div><b>${t('mesa')}</b></div><button id="mG">${t('get')}</button></div>
   <div class="game"><img src="buho.png" alt="" style="filter:hue-rotate(140deg)"><div><b>${t('ahorcado')}</b></div><button id="mA">${t('get')}</button></div>
   <div class="game"><img src="buho.png" alt="" style="filter:hue-rotate(330deg) saturate(1.3)"><div><b>${esc(CARTAS_N[LANG]||CARTAS_N.en)}</b></div><button id="mC">${t('get')}</button></div>
   <div class="game"><img src="buho.png" alt="" style="filter:hue-rotate(200deg)"><div><b>${esc(TABLERO_N[LANG]||TABLERO_N.en)}</b></div><button id="mTb">${t('get')}</button></div>
   <div class="game"><img src="buho.png" alt="" style="filter:hue-rotate(40deg) saturate(1.4)"><div><b>${esc(PARCHIS_N[LANG]||PARCHIS_N.en)}</b></div><button id="mPa">${t('get')}</button></div>
   <button class="btn alt" id="mOk">${t('close')}</button>`);
  $('mG').onclick=()=>window.open(MESA_URL,'_blank');$('mA').onclick=()=>window.open(AHORCADO_URL,'_blank');$('mC').onclick=()=>window.open('https://play.google.com/store/apps/details?id=com.mesadeparejas.cartas','_blank');$('mTb').onclick=()=>window.open('https://play.google.com/store/apps/details?id=com.mesadeparejas.tablero','_blank');$('mPa').onclick=()=>window.open('https://play.google.com/store/apps/details?id=com.mesadeparejas.parchis','_blank');$('mOk').onclick=()=>close(o);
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

/* ---------- arranque ---------- */
$('bPlay').onclick=()=>{if(!get('howSeen',false))howSheet(()=>themeSheet(()=>newGame()));else newGame()};
$('bTheme').onclick=()=>themeSheet(()=>newGame());
$('bDay').onclick=()=>{const d=get('daily',{});if(d.d===today()){toast(t('daily_done',{g:d.g}));return}newGame(true)};
$('bAlb').onclick=albumSheet;$('bMore').onclick=moreSheet;$('bSet').onclick=settingsSheet;$('bHome').onclick=home;
$('bHint').onclick=useHint;$('bThPlay').onclick=()=>themeSheet(()=>newGame());$('bHow').onclick=()=>howSheet();
window.tab=()=>home(); // botón atrás de Android
initGrid();applySize();home();premDaily();maybeGift();
setTimeout(()=>{syncShop().then(()=>{if(get('notif',false))setNotif(true,false)})},1200);

/* la sopa ocupa el hueco que queda en pantalla sin que haya que desplazar */
function fitGrid(){const g=$('grid'),v=$('vPlay');if(!g||!v||v.hidden||innerWidth>=1000)return;g.style.width='';const R=document.documentElement;const over=R.scrollHeight-innerHeight;if(over>0)g.style.width=Math.max(230,g.offsetWidth-over)+'px'}
addEventListener('resize',()=>setTimeout(fitGrid,50));
