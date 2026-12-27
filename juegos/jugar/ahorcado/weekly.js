/* Reto semanal del búho — común a los juegos del búho.
   Necesita: get, put, t, sheet, close, sfx, vib, renderTop, hints, LANG y window.EX (extras.js). */
'use strict';
(function(){
const WX={
es:{cl:'Cerrar',t:'🏆 Reto semanal',g0:'Gana {n} partidas',g1:'Gana {n} partidas con 3 estrellas',g2:'Gana {n} partidas sin usar pistas',g3:'Gana en {n} días distintos',left:'Quedan {d} días',left1:'Último día',ready:'¡Conseguido! Toca para recoger el premio',got:'✅ Premio recogido · nuevo reto el lunes',prize:'Premio: +{s} ⭐ y {h} 💡',neww:'🏆 ¡Nuevo reto semanal!',claim:'🎁 Recoger premio',wow:'¡Reto semanal superado!',step:'🏆 Reto semanal: {a}/{b}'},
en:{cl:'Close',t:'🏆 Weekly challenge',g0:'Win {n} games',g1:'Win {n} games with 3 stars',g2:'Win {n} games without hints',g3:'Win on {n} different days',left:'{d} days left',left1:'Last day',ready:'Done! Tap to collect your prize',got:'✅ Prize collected · new challenge on Monday',prize:'Prize: +{s} ⭐ and {h} 💡',neww:'🏆 New weekly challenge!',claim:'🎁 Collect prize',wow:'Weekly challenge complete!',step:'🏆 Weekly challenge: {a}/{b}'},
pt:{cl:'Fechar',t:'🏆 Desafio semanal',g0:'Ganhe {n} partidas',g1:'Ganhe {n} partidas com 3 estrelas',g2:'Ganhe {n} partidas sem usar dicas',g3:'Ganhe em {n} dias diferentes',left:'Faltam {d} dias',left1:'Último dia',ready:'Conseguiu! Toque para pegar o prêmio',got:'✅ Prêmio recebido · novo desafio na segunda',prize:'Prêmio: +{s} ⭐ e {h} 💡',neww:'🏆 Novo desafio semanal!',claim:'🎁 Pegar prêmio',wow:'Desafio semanal concluído!',step:'🏆 Desafio semanal: {a}/{b}'},
it:{cl:'Chiudi',t:'🏆 Sfida settimanale',g0:'Vinci {n} partite',g1:'Vinci {n} partite con 3 stelle',g2:'Vinci {n} partite senza aiuti',g3:'Vinci in {n} giorni diversi',left:'Mancano {d} giorni',left1:'Ultimo giorno',ready:'Fatto! Tocca per ritirare il premio',got:'✅ Premio ritirato · nuova sfida lunedì',prize:'Premio: +{s} ⭐ e {h} 💡',neww:'🏆 Nuova sfida settimanale!',claim:'🎁 Ritira il premio',wow:'Sfida settimanale superata!',step:'🏆 Sfida settimanale: {a}/{b}'},
fr:{cl:'Fermer',t:'🏆 Défi de la semaine',g0:'Gagnez {n} parties',g1:'Gagnez {n} parties avec 3 étoiles',g2:'Gagnez {n} parties sans indice',g3:'Gagnez sur {n} jours différents',left:'Encore {d} jours',left1:'Dernier jour',ready:'Réussi ! Touchez pour récupérer le prix',got:'✅ Prix récupéré · nouveau défi lundi',prize:'Prix : +{s} ⭐ et {h} 💡',neww:'🏆 Nouveau défi de la semaine !',claim:'🎁 Récupérer le prix',wow:'Défi de la semaine réussi !',step:'🏆 Défi de la semaine : {a}/{b}'},
de:{cl:'Schließen',t:'🏆 Wochenaufgabe',g0:'Gewinne {n} Spiele',g1:'Gewinne {n} Spiele mit 3 Sternen',g2:'Gewinne {n} Spiele ohne Tipps',g3:'Gewinne an {n} verschiedenen Tagen',left:'Noch {d} Tage',left1:'Letzter Tag',ready:'Geschafft! Tippe, um den Preis zu holen',got:'✅ Preis abgeholt · neue Aufgabe am Montag',prize:'Preis: +{s} ⭐ und {h} 💡',neww:'🏆 Neue Wochenaufgabe!',claim:'🎁 Preis abholen',wow:'Wochenaufgabe geschafft!',step:'🏆 Wochenaufgabe: {a}/{b}'},
nl:{cl:'Sluiten',t:'🏆 Weekuitdaging',g0:'Win {n} spellen',g1:'Win {n} spellen met 3 sterren',g2:'Win {n} spellen zonder hints',g3:'Win op {n} verschillende dagen',left:'Nog {d} dagen',left1:'Laatste dag',ready:'Gelukt! Tik om je prijs op te halen',got:'✅ Prijs opgehaald · nieuwe uitdaging op maandag',prize:'Prijs: +{s} ⭐ en {h} 💡',neww:'🏆 Nieuwe weekuitdaging!',claim:'🎁 Prijs ophalen',wow:'Weekuitdaging gehaald!',step:'🏆 Weekuitdaging: {a}/{b}'},
pl:{cl:'Zamknij',t:'🏆 Wyzwanie tygodnia',g0:'Wygraj {n} gier',g1:'Wygraj {n} gier na 3 gwiazdki',g2:'Wygraj {n} gier bez podpowiedzi',g3:'Wygrywaj przez {n} różnych dni',left:'Zostało {d} dni',left1:'Ostatni dzień',ready:'Udało się! Dotknij, aby odebrać nagrodę',got:'✅ Nagroda odebrana · nowe wyzwanie w poniedziałek',prize:'Nagroda: +{s} ⭐ i {h} 💡',neww:'🏆 Nowe wyzwanie tygodnia!',claim:'🎁 Odbierz nagrodę',wow:'Wyzwanie tygodnia zaliczone!',step:'🏆 Wyzwanie tygodnia: {a}/{b}'},
ru:{cl:'Закрыть',t:'🏆 Задание недели',g0:'Выиграйте {n} партий',g1:'Выиграйте {n} партий на 3 звезды',g2:'Выиграйте {n} партий без подсказок',g3:'Побеждайте {n} разных дней',left:'Осталось дней: {d}',left1:'Последний день',ready:'Готово! Нажмите, чтобы забрать приз',got:'✅ Приз получен · новое задание в понедельник',prize:'Приз: +{s} ⭐ и {h} 💡',neww:'🏆 Новое задание недели!',claim:'🎁 Забрать приз',wow:'Задание недели выполнено!',step:'🏆 Задание недели: {a}/{b}'},
ja:{cl:'とじる',t:'🏆 今週のチャレンジ',g0:'{n}回勝とう',g1:'星3つで{n}回勝とう',g2:'ヒントなしで{n}回勝とう',g3:'ちがう{n}日に勝とう',left:'あと{d}日',left1:'今日が最終日',ready:'達成！タップしてごほうびを受け取ろう',got:'✅ 受け取りずみ · 月曜に新しいチャレンジ',prize:'ごほうび：+{s} ⭐ と {h} 💡',neww:'🏆 新しい今週のチャレンジ！',claim:'🎁 受け取る',wow:'今週のチャレンジ達成！',step:'🏆 今週のチャレンジ：{a}/{b}'},
ko:{cl:'닫기',t:'🏆 주간 도전',g0:'{n}판 이기기',g1:'별 3개로 {n}판 이기기',g2:'힌트 없이 {n}판 이기기',g3:'서로 다른 {n}일에 이기기',left:'{d}일 남음',left1:'오늘이 마지막 날',ready:'성공! 눌러서 상품을 받으세요',got:'✅ 상품 받음 · 월요일에 새 도전',prize:'상품: +{s} ⭐, {h} 💡',neww:'🏆 새 주간 도전!',claim:'🎁 상품 받기',wow:'주간 도전 성공!',step:'🏆 주간 도전: {a}/{b}'},
zh:{cl:'关闭',t:'🏆 每周挑战',g0:'赢{n}局',g1:'以3星赢{n}局',g2:'不用提示赢{n}局',g3:'在{n}个不同的日子获胜',left:'还剩{d}天',left1:'最后一天',ready:'完成啦！点一下领取奖励',got:'✅ 已领取 · 周一有新挑战',prize:'奖励：+{s} ⭐ 和 {h} 💡',neww:'🏆 新的每周挑战！',claim:'🎁 领取奖励',wow:'每周挑战完成！',step:'🏆 每周挑战：{a}/{b}'}};
const A=Object.assign({get:(k,d)=>get(k,d),put:(k,v)=>put(k,v),sheet:h=>sheet(h),close:o=>close(o),win:()=>sfx('win'),vib:p=>{try{vib(p)}catch(e){}},
  addStars:n=>put('stars',get('stars',0)+n),addHints:n=>put('hints',(typeof hints==='function'?hints():get('hints',0))+n),
  refresh:()=>{try{renderTop()}catch(e){}},party:()=>{try{celebrate()}catch(e){}},toast:m=>{try{toast(m)}catch(e){}},closeTxt:()=>t('close'),
  place:b=>{const home=document.getElementById('vHome');if(!home)return false;const row=home.querySelector('.row')||home;const ref=document.getElementById('bDay');ref&&ref.parentNode===row?row.insertBefore(b,ref.nextSibling):row.prepend(b);return true},cls:'tile wk'},window.WKA||{});
const w=(k,v)=>{let s=(WX[LANG]||WX.en)[k]||WX.en[k];if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s};
const GOALS=[{k:'g0',n:7},{k:'g1',n:4},{k:'g2',n:5},{k:'g3',n:4}],PRIZE={s:40,h:3};
const day=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x};
function weekStart(){const d=day(Date.now());const k=(d.getDay()+6)%7;d.setDate(d.getDate()-k);return d}
function wkKey(){const s=weekStart();return s.getFullYear()+'-'+(s.getMonth()+1)+'-'+s.getDate()}
function wkIdx(){return Math.floor(weekStart().getTime()/6048e5+0.5)%GOALS.length}
function state(){let s=A.get('week',null);if(!s||s.k!==wkKey()){s={k:wkKey(),g:wkIdx(),c:0,days:[],got:false,seen:false};A.put('week',s)}return s}
function goal(s){return GOALS[s.g]}
function daysLeft(){const e=weekStart();e.setDate(e.getDate()+7);return Math.max(1,Math.round((e-day(Date.now()))/864e5))}
function css(){if(document.getElementById('wkCss'))return;const s=document.createElement('style');s.id='wkCss';s.textContent=`
.tile.wk{grid-column:1/-1;background:linear-gradient(180deg,#5B6CF0,#4150C9);color:#fff;text-align:left;position:relative;overflow:hidden}
.tile.wk small{color:#E4E8FF}.tile.wk .wkb{display:block;height:10px;border-radius:6px;background:rgba(255,255,255,.25);margin-top:8px;overflow:hidden}
.tile.wk .wkb i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#FFE08A,#F6B93B);transition:width .6s}
.tile.wk.ready{animation:wkP 1.4s ease-in-out infinite;background:linear-gradient(180deg,#F6B93B,#E08A12)}
.tile.wk.ready small{color:#FFF6DD}.tile.wk.got{opacity:.85}
@keyframes wkP{50%{transform:scale(1.03)}}
.wkstep{margin:6px 0 0;font-weight:700;font-size:.95em}.wkstep .wkb{display:block;height:8px;border-radius:6px;background:rgba(0,0,0,.1);margin:4px auto 0;max-width:240px;overflow:hidden}.wkstep .wkb i{display:block;height:100%;background:linear-gradient(90deg,#7C8CFF,#4150C9)}
.wkbig{font-size:64px;animation:wkSpin 1.2s ease}@keyframes wkSpin{0%{transform:scale(.2) rotate(-40deg)}70%{transform:scale(1.15) rotate(8deg)}}`;document.head.appendChild(s)}
function tile(){css();let b=document.getElementById('bWeek');
  if(!b){b=document.createElement('button');b.className=A.cls;b.id='bWeek';if(!A.place(b))return;b.onclick=()=>open()}
  const s=state(),g=goal(s),c=Math.min(s.c,g.n),ready=c>=g.n&&!s.got;b.classList.toggle('ready',ready);b.classList.toggle('got',s.got);
  b.innerHTML=`<span>${w('t')} · ${c}/${g.n}</span><small>${s.got?w('got'):ready?w('ready'):w(g.k,{n:g.n})+' · '+(daysLeft()===1?w('left1'):w('left',{d:daysLeft()}))}</small><span class="wkb"><i style="width:${Math.round(100*c/g.n)}%"></i></span>`;
  if(!s.seen){s.seen=true;A.put('week',s);setTimeout(()=>A.toast(w('neww')),600)}}
function open(){const s=state(),g=goal(s),c=Math.min(s.c,g.n),ready=c>=g.n&&!s.got;
  const o=A.sheet(`<div style="text-align:center"><div class="wkbig">🏆</div><h2>${w('t')}</h2><p class="ans">${w(g.k,{n:g.n})}</p><p>${c}/${g.n} · ${s.got?w('got'):daysLeft()===1?w('left1'):w('left',{d:daysLeft()})}</p><p>${w('prize',PRIZE)}</p>
   ${ready?`<button class="btn gold" id="wkGo">${w('claim')}</button>`:''}<button class="btn alt" id="wkNo">${A.closeTxt()}</button></div>`);
  if(ready)o.querySelector('#wkGo').onclick=()=>{s.got=true;A.put('week',s);A.addStars(PRIZE.s);A.addHints(PRIZE.h);
    A.win();A.vib([1,1,1]);A.party();A.refresh();
    o.querySelector('.sheet').innerHTML=`<div style="text-align:center"><div class="wkbig">🎉</div><h2>${w('wow')}</h2><p class="ans">+${PRIZE.s} ⭐ · +${PRIZE.h} 💡</p><button class="btn" id="wkOk">${A.closeTxt()}</button></div>`;
    o.querySelector('#wkOk').onclick=()=>{A.close(o);tile()}};
  const n=o.querySelector('#wkNo');if(n)n.onclick=()=>A.close(o)}
/* cuenta una victoria: st = estrellas, usedHints = pistas usadas */
function win(st,usedHints){const s=state();if(s.got)return null;const g=goal(s);const before=s.c;const td=new Date().toDateString();
  if(g.k==='g0')s.c++;else if(g.k==='g1'){if(st>=3)s.c++}else if(g.k==='g2'){if(!usedHints)s.c++}else if(g.k==='g3'){if(!s.days.includes(td)){s.days.push(td);s.c=s.days.length}}
  A.put('week',s);return s.c>before?{a:Math.min(s.c,g.n),b:g.n}:null}
function stepHTML(r){return r?`<div class="wkstep">${r.a>=r.b?'🏆 '+w('ready'):w('step',r)}<span class="wkb"><i style="width:${Math.round(100*r.a/r.b)}%"></i></span></div>`:''}
window.WEEK={tile,open,win,stepHTML,w,state};if(A.noAuto)return;
/* engancha con extras.js (onWin) y con home() del juego */
if(window.EX&&EX.onWin){const ow=EX.onWin;EX.onWin=(o,st)=>{ow(o,st);try{const r=win(st,window.G&&G.hintsUsed);if(r&&o){const sh=o.querySelector('.sheet');const nx=sh&&sh.querySelector('#wNx');const d=document.createElement('div');d.innerHTML=stepHTML(r);nx?nx.parentNode.insertBefore(d.firstChild,nx):sh&&sh.appendChild(d.firstChild)}}catch(e){}}}
document.addEventListener('DOMContentLoaded',()=>{if(typeof window.home==='function'){const oh=window.home;window.home=function(){const r=oh.apply(this,arguments);try{tile()}catch(e){}return r}}try{tile()}catch(e){}});
})();
