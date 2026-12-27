/* Ayudas de Cartas del Búho (niveles 4, 10 y 15; 1 vez por partida) */
window.POWERS=[
 {id:'espia',icon:'👀',name:{es:'Espiar',en:'Peek',pt:'Espiar',it:'Sbircia',fr:'Espionner',de:'Spicken',nl:'Spieken',pl:'Podejrzyj',ru:'Подсмотреть',ja:'のぞく',ko:'엿보기',zh:'偷看'},
  can:()=>G.ai.length>0,
  run(){G.peek=true;render();owlReact('oh');say('🙈');setTimeout(()=>{if(G){G.peek=false;render()}},3500)}},
 {id:'cambia',icon:'🔄',name:{es:'Cambiar carta',en:'Swap card',pt:'Trocar carta',it:'Cambia carta',fr:'Changer carte',de:'Karte tauschen',nl:'Kaart ruilen',pl:'Wymień kartę',ru:'Сменить карту',ja:'カード交換',ko:'카드 교체',zh:'换牌'},
  can:()=>myTurn()&&G.deck.length>1,
  run(){if(MODE()&&MODE().swapPower)return MODE().swapPower();const ts=G.trump.s;const i=G.hand.reduce((bi,c,k)=>cost(c,ts)<cost(G.hand[bi],ts)?k:bi,0);const old=G.hand[i];G.hand[i]=G.deck.pop();
   G.deck.splice(1+Math.floor(Math.random()*Math.max(1,G.deck.length-1)),0,old);G.hint=null;render();autoHint()}},
 {id:'memo',icon:'🧠',name:{es:'Memoria',en:'Memory',pt:'Memória',it:'Memoria',fr:'Mémoire',de:'Gedächtnis',nl:'Geheugen',pl:'Pamięć',ru:'Память',ja:'きおく',ko:'기억',zh:'记牌'},
  run(){const P=new Set((G.played||[]).map(c=>c.id).concat(G.trick.map(x=>x.c.id)));
   const key=MODE()&&MODE().memoKeys?MODE().memoKeys():SUITS.flatMap(s=>[1,3].map(r=>({s,r,id:s+r})));if(G.mode==='chinchon')P.clear();
   const o=sheet(`<h2>🧠</h2><div class="memo">${key.map(c=>cardHTML(c,P.has(c.id)?'gone':'')).join('')}</div><button class="btn" id="mmOk">${t('close')}</button>`);
   o.querySelector('#mmOk').onclick=()=>close(o)}}
];
EX.init();
