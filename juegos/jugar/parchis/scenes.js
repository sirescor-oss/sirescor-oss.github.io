/* Escenarios propios de cada juego: cada uno tiene su mesa, sus materiales y sus detalles.
   Se aplican por [data-mode] sobre la vista de juego (#vPlay). */
'use strict';
(function(){
/* texturas: ruido SVG (feTurbulence) en data-URI, se rasteriza una vez */
const noise=(freq,oct,op,col,seed,stretch)=>{const sx=stretch||1;return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='n' x='0' y='0'><feTurbulence type='fractalNoise' baseFrequency='${freq} ${freq*sx}' numOctaves='${oct}' seed='${seed||3}' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${col[0]} 0 0 0 0 ${col[1]} 0 0 0 0 ${col[2]} 0 0 0 ${op} 0'/></filter><rect width='400' height='400' filter='url(#n)'/></svg>`)}")`};
const svg=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const grain=noise(.012,4,1.1,[.2,.1,.03],7,9);const grainL=noise(.012,4,.35,[1,1,1],8,9);           /* veta de madera (estirada) */
const fine=noise(.8,2,.18,[0,0,0],2);                     /* grano fino */
const dust=noise(.035,3,.22,[1,1,1],11);                  /* polvo de tiza */
const marble=noise(.008,5,.55,[.35,.35,.4],21,1.6);       /* vetas de mármol */
const paper=noise(.02,4,.35,[.45,.3,.1],5);               /* papel envejecido */
const stone=noise(.05,5,.5,[.15,.13,.1],9);               /* piedra */
const felt=noise(.9,1,.12,[0,0,0],4);                     /* fieltro */
/* motivos */
const tatami=svg(`<svg xmlns='http://www.w3.org/2000/svg' width='8' height='8'><path d='M0 2h8M0 6h8' stroke='rgba(90,70,20,.22)' stroke-width='1.2'/><path d='M2 0v2M6 2v4M2 6v2' stroke='rgba(90,70,20,.14)' stroke-width='1'/></svg>`);
const kilim=svg(`<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'><g fill='none' stroke='rgba(240,200,120,.22)' stroke-width='2'><path d='M24 4l20 20-20 20L4 24z'/><path d='M24 14l10 10-10 10-10-10z'/></g><circle cx='24' cy='24' r='2.5' fill='rgba(240,200,120,.3)'/><circle cx='0' cy='0' r='3' fill='rgba(240,200,120,.18)'/><circle cx='48' cy='0' r='3' fill='rgba(240,200,120,.18)'/><circle cx='0' cy='48' r='3' fill='rgba(240,200,120,.18)'/><circle cx='48' cy='48' r='3' fill='rgba(240,200,120,.18)'/></svg>`);
const clouds=svg(`<svg xmlns='http://www.w3.org/2000/svg' width='90' height='60'><g fill='none' stroke='rgba(255,205,110,.16)' stroke-width='1.6' stroke-linecap='round'><path d='M8 40c0-7 9-9 13-4 1-8 14-9 15 0 5-3 11 1 9 6'/><path d='M53 18c0-6 8-8 11-3 1-7 12-7 13 0 4-2 9 1 8 5'/></g></svg>`);
const kente=svg(`<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><rect width='40' height='40' fill='none'/><path d='M0 6h40M0 34h40' stroke='rgba(30,15,5,.35)' stroke-width='3'/><path d='M6 10l6 6 6-6 6 6 6-6 6 6' fill='none' stroke='rgba(255,215,120,.3)' stroke-width='2'/><path d='M6 30l6-6 6 6 6-6 6 6 6-6' fill='none' stroke='rgba(255,215,120,.3)' stroke-width='2'/></svg>`);
const rivets=svg(`<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60'><circle cx='6' cy='6' r='2.2' fill='rgba(160,200,230,.25)'/><circle cx='6' cy='6' r='1' fill='rgba(255,255,255,.25)'/><path d='M0 0.5h60M0.5 0v60' stroke='rgba(0,0,0,.35)'/></svg>`);
const sonar=svg(`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><g fill='none' stroke='rgba(110,230,200,.10)' stroke-width='1.5'><circle cx='300' cy='300' r='80'/><circle cx='300' cy='300' r='160'/><circle cx='300' cy='300' r='240'/><path d='M300 0v600M0 300h600'/></g></svg>`);
const compass=svg(`<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><g fill='none' stroke='rgba(110,70,25,.22)' stroke-width='1.4'><circle cx='110' cy='110' r='96'/><circle cx='110' cy='110' r='88' stroke-dasharray='2 5'/><path d='M110 10l12 100-12 100-12-100z' fill='rgba(110,70,25,.10)'/><path d='M10 110l100-12 100 12-100 12z' fill='rgba(110,70,25,.07)'/></g></svg>`);
const azulejo=svg(`<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56'><rect width='56' height='56' fill='none' stroke='rgba(255,235,190,.10)'/><g fill='none' stroke='rgba(255,220,150,.16)' stroke-width='1.6'><circle cx='28' cy='28' r='10'/><path d='M28 6c6 8 6 14 0 22-6-8-6-14 0-22zM28 50c6-8 6-14 0-22-6 8-6 14 0 22zM6 28c8-6 14-6 22 0-8 6-14 6-22 0zM50 28c-8-6-14-6-22 0 8 6 14 6 22 0z'/></g></svg>`);

/* marco y mesa de cada juego: [fondo de mesa, marco (box-shadow), color de texto, fondo de la barra, extra] */
const S={
 tres:{   /* pizarra de colegio con marco de pino y bandeja de tizas */
  table:`${dust},radial-gradient(130% 100% at 30% 20%,#3E5049,#2B3833 55%,#1F2925)`,
  frame:`inset 0 0 0 8px #C99A5B,inset 0 0 0 10px #A5753A,inset 0 0 0 12px #6E4A20,0 6px 0 rgba(0,0,0,.18)`,
  bar:`linear-gradient(180deg,#B98A4E,#8E632D)`,barShadow:'inset 0 2px 0 rgba(255,255,255,.25),0 3px 0 #5A3D17',
  page:'#E9E4D8'},
 cuatro:{ /* cuarto de juegos: suelo de tarima clara al sol */
  table:`linear-gradient(115deg,rgba(255,250,220,.35),rgba(255,255,255,0) 40%),${grain},repeating-linear-gradient(90deg,#D9A867 0 74px,#CF9C5A 74px 76px,#E0B275 76px 150px,#C99353 150px 152px)`,
  frame:`inset 0 0 0 7px #FFFFFF,inset 0 0 0 10px #F6C945,0 6px 0 rgba(0,0,0,.15)`,
  bar:`linear-gradient(180deg,#F25C54,#D63F38)`,barShadow:'0 3px 0 #9E2722',page:'#FFF4DB'},
 reversi:{/* laca negra con filete dorado */
  table:`${fine},radial-gradient(120% 90% at 50% 30%,#2A2A2E,#151518 60%,#0B0B0D)`,
  frame:`inset 0 0 0 5px #0B0B0D,inset 0 0 0 7px #C9A44C,inset 0 0 0 9px #0B0B0D,0 6px 0 rgba(0,0,0,.25)`,
  bar:`linear-gradient(180deg,#1E5B3A,#123D27)`,barShadow:'inset 0 0 0 1px #C9A44C',page:'#E7E5E0'},
 damas:{  /* velador de mármol de café con aro de latón */
  table:`${marble},radial-gradient(120% 100% at 40% 30%,#FBFAF7,#ECE9E2 60%,#DAD5CB)`,
  frame:`inset 0 0 0 6px #C8A25A,inset 0 0 0 8px #8C6A2C,inset 0 0 0 10px #E9D59F,0 6px 0 rgba(0,0,0,.15)`,
  bar:`linear-gradient(180deg,#5B3A22,#3E2614)`,barShadow:'0 3px 0 #2A190C',page:'#EFEAE0',ink:'#3A2A1C'},
 ajedrez:{/* despacho: caoba con piel verde y filete de oro */
  table:`${grain},linear-gradient(160deg,#6B2E1A,#4A1D10 60%,#36140A)`,
  frame:`inset 0 0 0 6px #2B0F06,inset 0 0 0 7px #D4AF5A,inset 0 0 0 16px #24503A,inset 0 0 0 17px #D4AF5A,0 6px 0 rgba(0,0,0,.25)`,
  bar:`linear-gradient(180deg,#2E6248,#1D4231)`,barShadow:'inset 0 0 0 1px #D4AF5A',page:'#ECE6DC'},
 gomoku:{ /* tatami con ribete de tela (heri) */
  table:`${tatami},linear-gradient(160deg,#D8CF8E,#C5BB72 60%,#B3A85F)`,
  frame:`inset 0 0 0 9px #26342B,inset 0 0 0 10px #8C7A3A,inset 0 0 0 11px #26342B,0 6px 0 rgba(0,0,0,.15)`,
  bar:`linear-gradient(180deg,#2F3E34,#1F2A23)`,barShadow:'0 3px 0 #141B16',page:'#EFEBDD',ink:'#2C2A1A'},
 molino:{ /* mesa de taberna: roble viejo con clavos de hierro */
  table:`${stone},${grain},linear-gradient(170deg,#7A5A3A,#5E432A 60%,#4A3420)`,
  frame:`inset 0 0 0 6px #2E2A26,inset 0 0 0 8px #57514A,inset 0 0 0 10px #2E2A26,0 6px 0 rgba(0,0,0,.25)`,
  bar:`linear-gradient(180deg,#4B4640,#2F2B27)`,barShadow:'inset 0 1px 0 rgba(255,255,255,.15),0 3px 0 #1C1A17',page:'#E6E1D8'},
 mancala:{/* tierra roja y tejido kente */
  table:`${kente},${fine},radial-gradient(120% 100% at 50% 40%,#C8643A,#A64B26 60%,#7E3517)`,
  frame:`inset 0 0 0 6px #2A1A0C,inset 0 0 0 9px #E2A93B,inset 0 0 0 12px #1E6B45,0 6px 0 rgba(0,0,0,.2)`,
  bar:`linear-gradient(180deg,#3A2412,#24160A)`,barShadow:'inset 0 0 0 1px #E2A93B',page:'#F3E6D6'},
 flota:{  /* consola naval: acero con remaches y sónar */
  table:`${sonar} center/cover no-repeat,${rivets},radial-gradient(110% 90% at 50% 45%,#1D3B4E,#122735 60%,#0A1822)`,
  frame:`inset 0 0 0 6px #6C7F8C,inset 0 0 0 8px #394954,inset 0 0 0 10px #A8B6BF,0 6px 0 rgba(0,0,0,.25)`,
  bar:`linear-gradient(180deg,#24414F,#152A35)`,barShadow:'inset 0 0 0 1px rgba(110,230,200,.45)',page:'#DDE5EA',sweep:1},
 backgammon:{/* alfombra kilim granate */
  table:`${kilim},${felt},radial-gradient(120% 100% at 50% 40%,#7E1F2B,#5E1520 60%,#430E16)`,
  frame:`inset 0 0 0 6px #2A0B10,inset 0 0 0 8px #D9A953,inset 0 0 0 14px #1F3B5C,inset 0 0 0 16px #D9A953,0 6px 0 rgba(0,0,0,.22)`,
  bar:`linear-gradient(180deg,#2A0B10,#1A060A)`,barShadow:'inset 0 0 0 1px #D9A953',page:'#F1E6DA'},
 mahjong:{/* tapete de jade con laca roja y nubes doradas */
  table:`${clouds},${felt},radial-gradient(120% 100% at 50% 40%,#2F8C74,#1E6A57 60%,#134A3C)`,
  frame:`inset 0 0 0 7px #9E1F1F,inset 0 0 0 9px #E5B443,inset 0 0 0 12px #6E1212,0 6px 0 rgba(0,0,0,.2)`,
  bar:`linear-gradient(180deg,#9E1F1F,#701414)`,barShadow:'inset 0 0 0 1px #E5B443',page:'#F2E9DC'},
 domino:{ /* mesa caribeña de tablones turquesa gastados */
  table:`${grainL},linear-gradient(90deg,rgba(0,0,0,.22) 0 2px,transparent 2px) 0 0/25% 100%,linear-gradient(170deg,#2E8C93,#22737A 60%,#195C62)`,
  frame:`inset 0 0 0 8px #E9D8B4,inset 0 0 0 10px #B8945A,0 6px 0 rgba(0,0,0,.2)`,
  bar:`linear-gradient(180deg,#F2C14E,#D9A22E)`,barShadow:'0 3px 0 #A4761A',page:'#F4EEDF',barInk:'#3A2A10'},
 parchis:{/* mesa camilla: faldón de terciopelo burdeos y azulejo */
  table:`${azulejo},${felt},radial-gradient(120% 100% at 50% 40%,#8E2333,#6E1826 60%,#4F0F1A)`,
  frame:`inset 0 0 0 6px #3A0A12,inset 0 0 0 9px #E0B45A,inset 0 0 0 11px #3A0A12,0 6px 0 rgba(0,0,0,.2)`,
  bar:`linear-gradient(180deg,#3A0A12,#28060C)`,barShadow:'inset 0 0 0 1px #E0B45A',page:'#F6ECDD'},
 oca:{    /* grabado antiguo sobre pergamino */
  table:`${compass} 92% 88%/200px no-repeat,${paper},radial-gradient(120% 100% at 50% 40%,#F4E7C6,#E6D3A3 65%,#C9AF77)`,
  frame:`inset 0 0 0 6px #6B4419,inset 0 0 0 8px #C99A4C,inset 0 0 0 9px #6B4419,inset 0 0 40px rgba(110,70,25,.45),0 6px 0 rgba(0,0,0,.15)`,
  bar:`linear-gradient(180deg,#6B4419,#4E3010)`,barShadow:'0 3px 0 #2F1C08',page:'#F3EBD9',ink:'#4A3214'}
};
let css='';
for(const k in S){const v=S[k],m=`#vPlay[data-mode="${k}"]`;
 css+=`${m} .table{background:${v.table};box-shadow:${v.frame}${v.ink?`;color:${v.ink}`:''}}
${m} .score{background:${v.bar};box-shadow:${v.barShadow};color:${v.barInk||'#fff'}}
${m} .say{box-shadow:0 3px 0 rgba(0,0,0,.18),0 6px 14px rgba(0,0,0,.18)}
`;
 if(v.ink)css+=`${m} .table .flab,${m} .table .dai em,${m} .table .pwho{color:${v.ink};background:rgba(255,253,246,.88)}
`;
}
/* —— detalles propios —— */
css+=`
/* pizarra: rejilla dibujada a tiza, sin baldosas */
#vPlay[data-mode="tres"] .t3{--gap:0px;padding:0;box-shadow:none;background:
 linear-gradient(90deg,transparent calc(33.33% - 3px),rgba(245,245,235,.85) calc(33.33% - 3px) calc(33.33% + 3px),transparent calc(33.33% + 3px) calc(66.66% - 3px),rgba(245,245,235,.85) calc(66.66% - 3px) calc(66.66% + 3px),transparent calc(66.66% + 3px)) 0 4%/100% 92% no-repeat,
 linear-gradient(180deg,transparent calc(33.33% - 3px),rgba(245,245,235,.85) calc(33.33% - 3px) calc(33.33% + 3px),transparent calc(33.33% + 3px) calc(66.66% - 3px),rgba(245,245,235,.85) calc(66.66% - 3px) calc(66.66% + 3px),transparent calc(66.66% + 3px)) 4% 0/92% 100% no-repeat;filter:url(#chalk)}
#vPlay[data-mode="tres"] .t3 .bcell{background:transparent;box-shadow:none;border-radius:6px}
#vPlay[data-mode="tres"] .t3 .bcell.can3:hover{background:rgba(255,255,255,.05)}
#vPlay[data-mode="tres"] .xo{text-shadow:none;font-family:"Comic Sans MS","Chalkboard SE","Segoe Print",cursive;font-weight:700}
#vPlay[data-mode="tres"] .xo.x{color:#F6F3E8}#vPlay[data-mode="tres"] .xo.o{color:#FFD86B;-webkit-text-stroke:0}
#vPlay[data-mode="tres"] .t3 .bcell.bwin{background:rgba(255,216,107,.16)}
#vPlay[data-mode="tres"] .t3 .bcell.last{box-shadow:none}
#vPlay[data-mode="tres"] .table::after{content:"";position:absolute;left:12%;right:12%;bottom:4px;height:9px;border-radius:3px;background:linear-gradient(180deg,#A9773A,#7A5221);box-shadow:0 -2px 0 rgba(0,0,0,.2);pointer-events:none}
#vPlay[data-mode="tres"] .table::before{content:"";position:absolute;left:18%;bottom:9px;width:34px;height:7px;border-radius:3px;background:#F5F1E4;box-shadow:46px 0 0 #FFD86B,90px 1px 0 #F2A7B8;pointer-events:none;z-index:1}
/* consola naval: barrido del sónar */
#vPlay[data-mode="flota"] .table::before{content:"";position:absolute;inset:-40%;background:conic-gradient(from 0deg,rgba(110,230,200,.16),rgba(110,230,200,0) 18%,transparent 100%);animation:sweep 6s linear infinite;pointer-events:none;mix-blend-mode:screen}
@keyframes sweep{to{transform:rotate(1turn)}}
#vPlay[data-mode="flota"] .flab{color:#9FE8D6;letter-spacing:.04em;text-transform:uppercase;font-size:.78em}
#vPlay[data-mode="flota"] .fbig{box-shadow:inset 0 0 0 2px rgba(110,230,200,.5),0 0 0 3px #0A1822,0 0 22px rgba(110,230,200,.25)}
@media (prefers-reduced-motion:reduce){#vPlay[data-mode="flota"] .table::before{animation:none}}
/* taberna: clavos en las esquinas */
#vPlay[data-mode="molino"] .table::before{content:"";position:absolute;inset:14px;pointer-events:none;background:radial-gradient(circle at 0 0,#BDB4A8 0 3px,#2E2A26 4px,transparent 5px) 0 0/100% 100% no-repeat,radial-gradient(circle at 100% 0,#BDB4A8 0 3px,#2E2A26 4px,transparent 5px) 0 0/100% 100% no-repeat,radial-gradient(circle at 0 100%,#BDB4A8 0 3px,#2E2A26 4px,transparent 5px) 0 0/100% 100% no-repeat,radial-gradient(circle at 100% 100%,#BDB4A8 0 3px,#2E2A26 4px,transparent 5px) 0 0/100% 100% no-repeat}
/* pergamino: viñeta */
#vPlay[data-mode="oca"] .table::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 55%,rgba(110,70,25,.28))}
/* mármol: brillo */
#vPlay[data-mode="damas"] .table::before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(125deg,rgba(255,255,255,.55),rgba(255,255,255,0) 35%)}
/* despacho: lámpara */
#vPlay[data-mode="ajedrez"] .table::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(70% 55% at 50% 45%,rgba(255,214,140,.16),transparent 70%)}
/* cuarto de juegos: rayo de sol */
#vPlay[data-mode="cuatro"] .table::before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 30%,rgba(255,250,210,.25) 38%,transparent 52%,rgba(255,250,210,.16) 60%,transparent 70%)}
#vPlay .table>*{position:relative;z-index:2}
/* —— 3D: los tableros se inclinan como sobre una mesa real, con canto y sombra —— */
#vPlay .board{perspective:1200px;perspective-origin:50% 0%}
#vPlay :is(.bgrid,.c4board,.gob,.mboard,.mkb,.mkv,.fbig,.bgb,.pboard,.oboard){transform:rotateX(var(--tilt,17deg));transform-origin:50% 100%;
 filter:drop-shadow(0 1.5px 0 var(--edge,#3a2410)) drop-shadow(0 1.5px 0 var(--edge,#3a2410)) drop-shadow(0 1.5px 0 var(--edge2,#2a1808)) drop-shadow(0 1.5px 0 var(--edge2,#2a1808)) drop-shadow(0 14px 14px rgba(0,0,0,.45));
 transition:transform .5s cubic-bezier(.2,.8,.2,1)}
#vPlay .mjb{transform:rotateX(16deg);transform-origin:50% 100%;filter:drop-shadow(0 12px 12px rgba(0,0,0,.4))}
#vPlay[data-mode="tres"] .t3{transform:none;filter:url(#chalk)}
#vPlay .fsm{transform:rotateX(10deg);filter:drop-shadow(0 6px 6px rgba(0,0,0,.45))}
/* luz cenital sobre la mesa */
#vPlay .table{--lx:50%}
#vPlay .board::after{content:"";position:absolute;inset:-10% -10% auto;height:60%;pointer-events:none;background:radial-gradient(60% 70% at 50% 0%,rgba(255,250,230,.10),transparent 70%)}
/* piezas con volumen: sombra propia hacia la mesa */
#vPlay :is(.rpc,.dpc,.gst,.mpc,.c4d,.bgc,.ppc,.mk b,.bcell>span){filter:drop-shadow(0 2px 1.5px rgba(0,0,0,.35))}
#vPlay[data-mode="tres"] .xo{filter:none}
/* al tocar, la casilla se hunde un poco */
#vPlay .bcell:not([disabled]):active{transform:translateY(1px) scale(.97)}

`;
css+=`#vPlay[data-mode="cuatro"]{--tilt:7deg;--edge:#1B3C8F;--edge2:#122a66}
#vPlay[data-mode="reversi"]{--edge:#0e3a22;--edge2:#08240f}
#vPlay[data-mode="damas"]{--edge:#5A3214;--edge2:#3A1F0B}
#vPlay[data-mode="ajedrez"]{--edge:#3A1F0B;--edge2:#24120a}
#vPlay[data-mode="gomoku"]{--edge:#9C6E30;--edge2:#6E4A1C}
#vPlay[data-mode="molino"]{--edge:#6E4A22;--edge2:#4A3016}
#vPlay[data-mode="mancala"]{--tilt:12deg;--edge:#6B3E1C;--edge2:#4A2810}
#vPlay[data-mode="flota"]{--edge:#0A3766;--edge2:#062246}
#vPlay[data-mode="backgammon"]{--edge:#3A1F0B;--edge2:#24120a}
#vPlay[data-mode="mahjong"]{--edge:#000;--edge2:#000}
#vPlay[data-mode="domino"]{--edge:#000;--edge2:#000}
#vPlay[data-mode="parchis"]{--edge:#B8AE98;--edge2:#8E8470}
#vPlay[data-mode="oca"]{--edge:#7A5222;--edge2:#55380F}
`;
const dk=h=>{const n=parseInt(h.slice(1),16),m=(v,b)=>Math.round(v*.16+b*.84);return `rgb(${m(n>>16&255,16)},${m(n>>8&255,22)},${m(n&255,32)})`};
for(const k in S)css+=`body:has(#vPlay[data-mode="${k}"]:not([hidden])){background:${S[k].page}}\n@media (prefers-color-scheme:dark){body:has(#vPlay[data-mode="${k}"]:not([hidden])){background:${dk(S[k].page)}}}\n`;
const st=document.createElement('style');st.id='scenes';st.textContent=css;document.head.appendChild(st);
/* filtro de tiza (bordes irregulares) */
const f=document.createElementNS('http://www.w3.org/2000/svg','svg');f.setAttribute('width','0');f.setAttribute('height','0');f.style.position='absolute';
f.innerHTML=`<filter id="chalk" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>`;
(document.body?Promise.resolve():new Promise(r=>addEventListener('DOMContentLoaded',r))).then(()=>document.body.appendChild(f));
})();
