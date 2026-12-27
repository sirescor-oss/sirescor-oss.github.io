/* Juegos de Mesa del Búho — piezas comunes para todos los juegos de tablero */
'use strict';
window.MODES=window.MODES||{};
const BX={};
BX.sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* llama a f solo si sigue siendo la misma partida */
BX.later=(f,ms)=>{const g=G;setTimeout(()=>{if(G===g&&!g.over)f()},ms)};
BX.tx=(D,k,v)=>{let s=(D[LANG]&&D[LANG][k]!==undefined)?D[LANG][k]:D.en[k];if(typeof s==='string'&&v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s};
BX.rnd=a=>a[Math.floor(Math.random()*a.length)];
BX.shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* guarda el estado antes de cada jugada tuya (para «Deshacer») */
BX.snap=()=>{try{const s=Object.assign({},G);delete s.snapshot;G.snapshot=JSON.stringify(s)}catch(e){}};
BX.undo=()=>{if(!G||!G.snapshot)return false;const s=JSON.parse(G.snapshot);G=Object.assign(s,{snapshot:null,exUsed:G.exUsed,hintsUsed:G.hintsUsed});render();return true};
/* nivel → fuerza del búho (0 flojo, 1 normal, 2 fuerte, 3 muy fuerte) */
BX.skill=()=>{const l=lvl();return l<=2?0:l<=6?1:l<=14?2:3};
BX.scoreMulti=list=>{$('score').innerHTML=`<span class="scm">${list.map(o=>`<span class="sc" style="--pc:${o.c}"><i></i>${String(o.n).replace(/[<>&]/g,'').slice(0,10)} <b>${o.v}</b></span>`).join('')}</span>`};
BX.score=(a,b,extra)=>{setTimeout(BX.tmid,0);const pv=typeof G!=='undefined'&&G&&G.pvp;$('score').innerHTML=`<span class="sc me">${pv?'👤'+(BX.pname?String(BX.pname(0,'1')).slice(0,9):'1'):t('you')} <b>${a}</b></span>${extra?`<span class="tr">${extra}</span>`:''}<span class="sc ai">${pv?'👤'+(BX.pname?String(BX.pname(1,'2')).slice(0,9):'2'):'🦉'} <b>${b}</b></span>`};
BX._tu='';BX.tmid=()=>{const sc=$('score');if(!sc||!sc.children.length)return;let m=sc.querySelector('.tmid');if(!m){m=document.createElement('span');m.className='tmid';const f=sc.firstElementChild;if(f.classList.contains('scm'))return;f.after(m)}m.textContent=BX._tu};
BX.turn=s=>{$('turn').textContent=s;BX._tu=s||'';BX.tmid()};
BX.acts=(html)=>{$('mActs').innerHTML=html||'';$('mActs').hidden=!html};
/* final común: res = 'win' | 'lose' | 'tie' */
BX.finish=(res,line,st)=>{if(G.overDone)return;G.overDone=true;G.over=true;render();markPlayed();G.resLine=line;if(res==='win')G.stars=st||1;
  const g1=G;setTimeout(()=>{if(G!==g1)return;res==='win'?win():res==='tie'?tieSheet():loseSheet()},1100)};
BX.owl=(kind,line)=>{owlReact(kind);if(line)say(line)};
/* dado 3D */
BX.pips=n=>{const P={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]}[n]||[];return `<span class="pips">${[1,2,3,4,5,6,7,8,9].map(i=>`<i class="${P.includes(i)?'on':''}"></i>`).join('')}</span>`};
BX.die=(n,cls,id)=>`<button class="die3d ${cls||''}" ${id?`id="${id}"`:''} aria-label="${n||'?'}">${n?BX.pips(n):'<b>?</b>'}</button>`;
/* ficha redonda 3D */
BX.disc=(color,extra)=>`<span class="disc3d" style="--pc:${color}">${extra||''}</span>`;
/* ayudas de tablero (niveles 4, 10 y 15; una vez por partida) */
window.POWERS=[
 {id:'undo',icon:'↩️',name:{es:'Deshacer',en:'Undo',pt:'Desfazer',it:'Annulla',fr:'Annuler',de:'Zurück',nl:'Ongedaan maken',pl:'Cofnij',ru:'Отменить',ja:'待った',ko:'무르기',zh:'悔棋'},
  can:()=>!!(G&&G.snapshot&&myTurn()),run(){BX.undo();owlReact('oh');say('🙈')}},
 {id:'master',icon:'🌟',name:{es:'Jugada maestra',en:'Master move',pt:'Jogada de mestre',it:'Mossa da maestro',fr:'Coup de maître',de:'Meisterzug',nl:'Meesterzet',pl:'Mistrzowski ruch',ru:'Мастерский ход',ja:'名人の一手',ko:'명수',zh:'妙手'},
  can:()=>myTurn()&&MODE()&&!!MODE().master,run(){MODE().master()}},
 {id:'dumb',icon:'😴',name:{es:'Búho dormido',en:'Sleepy owl',pt:'Coruja sonolenta',it:'Gufo assonnato',fr:'Hibou endormi',de:'Müde Eule',nl:'Slaperige uil',pl:'Śpiąca sowa',ru:'Сонная сова',ja:'ねむいフクロウ',ko:'졸린 부엉이',zh:'瞌睡猫头鹰'},
  can:()=>!!G&&!G.over,run(){G.dumb=1;owlReact('oh');say('😴 Zzz…')}}
];
(function(){const s=document.createElement('style');s.textContent=`
.die3d{width:58px;height:58px;border-radius:14px;border:0;padding:7px;background:linear-gradient(145deg,#FFFFFF,#E7E2DA);box-shadow:inset -3px -4px 0 rgba(0,0,0,.12),inset 2px 2px 0 #fff,0 6px 0 #B9B1A5,0 10px 14px rgba(0,0,0,.35);display:inline-flex;align-items:center;justify-content:center;color:#333;font-size:28px;transition:transform .15s}
.die3d .pips{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);width:100%;height:100%}
.die3d .pips i{width:11px;height:11px;border-radius:50%;margin:auto;opacity:0}.die3d .pips i.on{opacity:1;background:radial-gradient(circle at 35% 30%,#555,#111);box-shadow:inset 0 1px 1px rgba(255,255,255,.3)}
.die3d.red .pips i.on{background:radial-gradient(circle at 35% 30%,#F06,#A0002E)}
.die3d.roll{animation:dRoll .7s cubic-bezier(.3,1.4,.5,1)}@keyframes dRoll{0%{transform:translateY(-40px) rotate(-200deg) scale(.6)}60%{transform:translateY(4px) rotate(20deg) scale(1.08)}100%{transform:none}}
.die3d.can{animation:dReady 1.3s ease-in-out infinite}@keyframes dReady{50%{transform:translateY(-6px) rotate(-6deg);box-shadow:inset -3px -4px 0 rgba(0,0,0,.12),0 12px 0 #B9B1A5,0 0 0 5px #FFE58A,0 18px 18px rgba(0,0,0,.3)}}
.die3d:disabled{opacity:1}
.disc3d{display:block;width:84%;height:84%;margin:auto;border-radius:50%;background:radial-gradient(circle at 32% 28%,color-mix(in srgb,var(--pc) 35%,#fff) 0 12%,var(--pc) 45%,color-mix(in srgb,var(--pc) 60%,#000) 100%);box-shadow:inset 0 -5px 0 color-mix(in srgb,var(--pc) 55%,#000),0 4px 6px rgba(0,0,0,.4);position:relative;animation:pcIn .3s ease}
.disc3d::before{content:"";position:absolute;inset:18%;border-radius:50%;border:2px solid rgba(255,255,255,.28)}
.sc b{font-size:1.15em}.scm{display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:space-around;width:100%}.scm .sc{display:inline-flex;align-items:center;gap:5px;font-size:.9em}.scm .sc i{width:12px;height:12px;border-radius:50%;background:var(--pc);box-shadow:0 0 0 2px #fff}.scm .sc b{font-size:1em}
.board .wood{background:linear-gradient(135deg,#C98B4F,#A66A35 55%,#8C5527);box-shadow:inset 0 0 0 4px #6B3E1C,inset 0 0 18px rgba(0,0,0,.35),0 8px 0 #5A3214,0 14px 22px rgba(0,0,0,.35)}
.bmsg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:64px;pointer-events:none;animation:bmsg 1.1s ease forwards;z-index:9;text-shadow:0 6px 10px rgba(0,0,0,.35)}
@keyframes bmsg{0%{transform:translate(-50%,-50%) scale(.2);opacity:0}30%{transform:translate(-50%,-50%) scale(1.25);opacity:1}100%{transform:translate(-50%,-80%) scale(1);opacity:0}}
`;document.head.appendChild(s)})();
BX.pop=(emoji)=>{const b=$('board');if(!b)return;const d=document.createElement('div');d.className='bmsg';d.textContent=emoji;b.appendChild(d);setTimeout(()=>d.remove(),1200)};
window.BX=BX;
MODES.sub=k=>MODES[k]&&MODES[k].sub?MODES[k].sub():'';
MODES.how=k=>MODES[k]&&MODES[k].how?MODES[k].how():null;
MODES.firstHow=k=>!get('howSeen-'+k,false);
(function(){const s=document.createElement('style');s.textContent=`@media (max-height:700px){[data-mode] .rival{min-height:0}.table .sowl{width:46px}}`;document.head.appendChild(s)})();
/* al empezar otra partida se quita el aviso que quedara de la anterior */
(function(){const rp=window.renderPlay;if(typeof rp==='function')window.renderPlay=function(){if(G&&!G.__seen){G.__seen=1;const el=document.getElementById('toast');if(el)el.hidden=true}return rp.apply(this,arguments)}})();
