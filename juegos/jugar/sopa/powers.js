/* Ayudas de la Sopa de Letras (niveles 4, 10 y 15; 1 vez por partida) */
window.POWERS=[
 {id:'inic',icon:'🔦',name:{es:'Iniciales',en:'First letters',pt:'Iniciais',it:'Iniziali',fr:'Initiales',de:'Anfänge',nl:'Beginletters',pl:'Pierwsze litery',ru:'Первые буквы',ja:'さいしょの字',ko:'첫 글자',zh:'首字'},
  can:()=>G.words.some(w=>!w.found&&!w.hint),
  run(){G.words.forEach(w=>{if(!w.found)w.hint=Math.max(w.hint||0,1)});paintFound();owlReact('yay')}},
 {id:'pal',icon:'🔍',name:{es:'Una palabra',en:'One word',pt:'Uma palavra',it:'Una parola',fr:'Un mot',de:'Ein Wort',nl:'Eén woord',pl:'Jedno słowo',ru:'Одно слово',ja:'1つ見つける',ko:'한 단어',zh:'找一个词'},
  can:()=>G.words.some(w=>!w.found),
  run(){const left=G.words.filter(w=>!w.found);const w=left[Math.floor(Math.random()*left.length)];tryWord(w.cells)}},
 {id:'dim',icon:'🌫️',name:{es:'Apagar letras',en:'Dim letters',pt:'Apagar letras',it:'Spegni lettere',fr:'Éteindre lettres',de:'Buchstaben dimmen',nl:'Letters dimmen',pl:'Przygaś litery',ru:'Лишние буквы',ja:'よけいな字',ko:'남는 글자',zh:'淡化多余字'},
  run(){const used=new Set();G.words.forEach(w=>w.cells.forEach(([r,c])=>used.add(r*G.n+c)));[...$('grid').children].forEach((d,i)=>{if(!used.has(i))d.classList.add('dim')});owlReact('yay')}}
];
EX.init();
