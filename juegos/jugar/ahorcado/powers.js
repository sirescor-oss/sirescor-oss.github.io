/* Ayudas del Ahorcado (se abren en los niveles 4, 10 y 15; 1 vez por partida) */
window.POWERS=[
 {id:'vocal',icon:'🅰️',name:{es:'Vocal',en:'Vowel',pt:'Vogal',it:'Vocale',fr:'Voyelle',de:'Vokal',nl:'Klinker',pl:'Samogłoska',ru:'Гласная',ja:'1文字',ko:'한 글자',zh:'一个字'},
  can:()=>G.cells.some(c=>c.k&&!G.keys.has(c.k)),
  run(){const V=/[AEIOUÁÉÍÓÚÀÈÌÒÙÂÊÎÔÛÄËÏÖÜÃÕĄĘÓАЕЁИОУЫЭЮЯ]/;const hid=[...new Set(G.cells.filter(c=>c.k&&!G.keys.has(c.k)).map(c=>c.k))];
   const v=hid.filter(k=>V.test(k));const k=(v.length?v:hid)[Math.floor(Math.random()*(v.length?v:hid).length)];G.keys.add(k);drawPhrase(k);drawKb();owlReact('yay');if(solved())win()}},
 {id:'limpia',icon:'🧹',name:{es:'Quitar 3',en:'Remove 3',pt:'Tirar 3',it:'Togli 3',fr:'Retirer 3',de:'3 weg',nl:'3 weg',pl:'Usuń 3',ru:'Убрать 3',ja:'3つ消す',ko:'3개 지우기',zh:'去掉3个'},
  can:()=>!CJK(LANG)||G.pad,
  run(){const keys=CJK(LANG)?G.pad:[...ABC[LANG]];const inAns=new Set(G.cells.filter(c=>c.k).map(c=>c.k));
   const bad=keys.filter(k=>!inAns.has(k)&&!G.keys.has(k)).sort(()=>Math.random()-.5).slice(0,3);bad.forEach(k=>G.keys.add(k));drawKb();owlReact('yay')}},
 {id:'borra',icon:'🩹',name:{es:'Borrar fallo',en:'Undo a miss',pt:'Apagar erro',it:'Cancella errore',fr:'Effacer erreur',de:'Fehler weg',nl:'Fout wissen',pl:'Cofnij błąd',ru:'Стереть ошибку',ja:'ミスを消す',ko:'실수 지우기',zh:'擦掉一次'},
  can:()=>G.miss>0,
  run(){G.miss--;drawBalloons();owlReact('yay')}}
];
EX.init();
