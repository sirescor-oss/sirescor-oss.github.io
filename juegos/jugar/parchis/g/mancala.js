/* Mancala (Kalah) contra el búho */
'use strict';
(function(){
const D={
es:{h:["Tus 6 casillas son las de abajo y tu granero el de la derecha. Toca una casilla para repartir sus semillas, una a una, hacia la derecha.","Si la última semilla cae en tu granero, vuelves a jugar. Si cae en una casilla tuya vacía, te llevas también las de enfrente.","Cuando un lado se queda sin semillas, se acaba: gana quien tenga más en su granero."],s:"Siembra y cosecha semillas",again:"¡Al granero! Vuelves a jugar",steal:"¡Te llevas las de enfrente!"},
en:{h:["Your 6 pits are along the bottom and your store is on the right. Tap a pit to sow its seeds one by one to the right.","If the last seed lands in your store, you go again. If it lands in an empty pit of yours, you also capture the seeds opposite.","When one side runs out, the game ends: most seeds in the store wins."],s:"Sow and harvest seeds",again:"In the store! Go again",steal:"You capture the seeds opposite!"},
pt:{h:["Suas 6 casas são as de baixo e seu celeiro o da direita. Toque numa casa para semear as sementes, uma a uma, para a direita.","Se a última semente cair no seu celeiro, joga de novo. Se cair numa casa sua vazia, leva também as da frente.","Quando um lado fica sem sementes, acaba: ganha quem tiver mais no celeiro."],s:"Semeie e colha sementes",again:"No celeiro! Jogue de novo",steal:"Você leva as da frente!"},
it:{h:["Le tue 6 buche sono in basso e il tuo granaio a destra. Tocca una buca per seminare i semi uno a uno verso destra.","Se l'ultimo seme cade nel tuo granaio, rigiochi. Se cade in una tua buca vuota, prendi anche i semi di fronte.","Quando un lato resta vuoto la partita finisce: vince chi ha più semi nel granaio."],s:"Semina e raccogli",again:"Nel granaio! Rigioca",steal:"Prendi i semi di fronte!"},
fr:{h:["Vos 6 trous sont en bas et votre grenier à droite. Touchez un trou pour semer ses graines une à une vers la droite.","Si la dernière graine tombe dans votre grenier, vous rejouez. Si elle tombe dans un de vos trous vides, vous prenez aussi celles d'en face.","Quand un côté est vide, c'est fini : le plus de graines au grenier gagne."],s:"Semez et récoltez",again:"Au grenier ! Rejouez",steal:"Vous prenez celles d'en face !"},
de:{h:["Deine 6 Mulden sind unten, dein Speicher rechts. Tippe auf eine Mulde, um die Samen einzeln nach rechts zu verteilen.","Landet der letzte Same in deinem Speicher, bist du nochmal dran. Landet er in einer leeren eigenen Mulde, holst du auch die gegenüberliegenden.","Ist eine Seite leer, ist das Spiel vorbei: die meisten Samen im Speicher gewinnen."],s:"Säen und ernten",again:"Im Speicher! Nochmal",steal:"Du holst die gegenüber!"},
nl:{h:["Jouw 6 kuiltjes liggen onderaan, je schuur rechts. Tik op een kuiltje om de zaadjes één voor één naar rechts te zaaien.","Valt het laatste zaadje in je schuur, dan mag je nog eens. Valt het in een leeg eigen kuiltje, dan pak je ook die van de overkant.","Is één kant leeg, dan is het spel uit: de meeste zaadjes in de schuur wint."],s:"Zaaien en oogsten",again:"In de schuur! Nog een keer",steal:"Je pakt die van de overkant!"},
pl:{h:["Twoje 6 dołków jest na dole, a spichlerz po prawej. Dotknij dołka, by rozsiać nasiona po jednym w prawo.","Jeśli ostatnie nasiono wpadnie do spichlerza, grasz znowu. Jeśli do twojego pustego dołka, zabierasz też te naprzeciwko.","Gdy jedna strona jest pusta, koniec: wygrywa ten, kto ma więcej w spichlerzu."],s:"Siej i zbieraj",again:"Do spichlerza! Grasz znowu",steal:"Zabierasz te naprzeciwko!"},
ru:{h:["Ваши 6 лунок внизу, амбар справа. Нажмите на лунку, чтобы разложить семена по одному вправо.","Если последнее семя попало в ваш амбар, ходите ещё раз. Если в вашу пустую лунку — забираете и семена напротив.","Когда у одной стороны семена кончились, игра окончена: больше семян в амбаре — победа."],s:"Сейте и собирайте",again:"В амбар! Ещё ход",steal:"Забираете семена напротив!"},
ja:{h:["下の6つの穴があなたの、右がたくわえ。穴をタップすると種が右へ1つずつまかれます。","最後の種があなたのたくわえに入ったらもう一回。自分の空の穴に入ったら、向かいの種ももらえます。","どちらかの列が空になったら終わり。たくわえの種が多いほうの勝ち。"],s:"種をまいて集めよう",again:"たくわえに入った！もう一回",steal:"向かいの種をもらった！"},
ko:{h:["아래 6칸이 내 구멍, 오른쪽이 내 창고예요. 구멍을 누르면 씨앗이 오른쪽으로 하나씩 뿌려져요.","마지막 씨앗이 내 창고에 들어가면 한 번 더. 내 빈 구멍에 떨어지면 맞은편 씨앗도 가져와요.","한쪽이 비면 끝: 창고에 씨앗이 많은 쪽이 이겨요."],s:"씨앗을 뿌리고 거두기",again:"창고에 쏙! 한 번 더",steal:"맞은편 씨앗을 가져왔어요!"},
zh:{h:["下面6个坑是你的，右边是你的仓库。点一个坑，种子会一颗一颗向右播撒。","最后一颗落进你的仓库就再走一次；落进你自己的空坑，还能拿走对面的种子。","一方的坑全空时结束：仓库里种子多的人获胜。"],s:"播种与收获",again:"进仓库！再走一次",steal:"拿走对面的种子！"}};
const x=k=>BX.tx(D,k);
/* casillas 0-5 tuyas, 6 tu granero, 7-12 del búho, 13 su granero */
function sow(b,i,p){b=b.slice();let n=b[i];b[i]=0;let j=i;while(n>0){j=(j+1)%14;if(j===(p===1?13:6))continue;b[j]++;n--}
  let again=false,steal=0;const store=p===1?6:13;if(j===store)again=true;
  else if((p===1&&j<6)||(p===2&&j>6&&j<13)){if(b[j]===1){const o=12-j;if(b[o]>0){steal=b[o]+1;b[store]+=steal;b[o]=0;b[j]=0}}}
  const s1=b.slice(0,6).reduce((a,v)=>a+v,0),s2=b.slice(7,13).reduce((a,v)=>a+v,0);let end=false;
  if(!s1||!s2){for(let k=0;k<6;k++){b[6]+=b[k];b[k]=0}for(let k=7;k<13;k++){b[13]+=b[k];b[k]=0}end=true}
  return {b,again,steal,end,last:j}}
const moves=(b,p)=>(p===1?[0,1,2,3,4,5]:[7,8,9,10,11,12]).filter(i=>b[i]>0);
function ab(b,p,d,a,bb){const ms=moves(b,p);if(!ms.length||d===0)return p===1?b[6]-b[13]:b[13]-b[6];let best=-1e9;
  for(const i of ms){const r=sow(b,i,p);let v;if(r.end)v=(p===1?r.b[6]-r.b[13]:r.b[13]-r.b[6])*10;else if(r.again)v=ab(r.b,p,d-1,a,bb);else v=-ab(r.b,3-p,d-1,-bb,-a);if(v>best)best=v;if(best>a)a=best;if(a>=bb)break}return best}
function pick(b,p,sk){const ms=moves(b,p);if(!ms.length)return null;if(sk===0&&Math.random()<.5)return BX.rnd(ms);const d=[2,4,6,8][sk];let bm=ms[0],bv=-1e9;
  for(const i of ms){const r=sow(b,i,p);let v;if(r.end)v=(p===1?r.b[6]-r.b[13]:r.b[13]-r.b[6])*10;else if(r.again)v=ab(r.b,p,d-1,-1e9,1e9);else v=-ab(r.b,3-p,d-1,-1e9,1e9);if(v>bv){bv=v;bm=i}}return bm}
const MA={
 sub:()=>x('s'),how:()=>x('h'),
 newGame(daily){G={mode:'mancala',b:[4,4,4,4,4,4,0,4,4,4,4,4,4,0],turn:'me',daily:!!daily,over:false,busy:false,hintsUsed:0,myPts:0,aiPts:0,last:-1};renderPlay();say(t('o_start_you'));autoHint()},
 myTurn:()=>!G.over&&!G.busy&&G.turn==='me',
 mine:i=>(G.pvp&&G.turn==='ai')?(i>=7&&i<=12):i<6,
 tap(i){if(!MA.myTurn()||!G.b[i])return;const P=(G.pvp&&G.turn==='ai'?2:1);if(P===1?i>5:(i<7||i>12))return;BX.snap();MA.go(i,P)},
 async go(i,p){const g0=G;G.busy=true;G.hintMove=null;
  // animación: semilla a semilla
  let n=G.b[i];const store=p===1?13:6;G.b[i]=0;let j=i;const res=sow(Object.assign([],G.b.map((v,k)=>k===i?n:v)),i,p);
  while(n>0){j=(j+1)%14;if(j===store)continue;G.b[j]++;n--;G.last=j;render();sfx('ok');await BX.sleep(140);if(G!==g0)return}
  G.b=res.b;G.last=res.last;G.myPts=G.b[6];G.aiPts=G.b[13];if(p===1)vib();
  if(res.steal){BX.pop('🫘');if(p===1){toast(x('steal'));owlReact('oh')}else{owlReact('yay');say(BX.rnd(t('o_mine')))}}
  if(res.end){G.busy=false;render();const a=G.b[6],bq=G.b[13];if(a>bq){BX.pop('🏆');BX.finish('win',`${t('you')} ${a} – ${bq} 🦉`,a-bq>=12?3:a-bq>=5?2:1)}else if(a<bq)BX.finish('lose',`🦉 ${bq} – ${a}`);else BX.finish('tie',`${a} – ${bq}`);return}
  G.busy=false;if(res.again){if(p===1)toast(x('again'));else say(x('again'));G.turn=p===1?'me':'ai'}else G.turn=p===1?'ai':'me';
  G.busy=G.turn==='ai';render();if(G.busy)BX.later(()=>MA.ai(),700);else autoHint()},
 ai(){let sk=BX.skill();if(G.dumb){sk=0;G.dumb=0}const i=pick(G.b,2,sk);G.busy=false;if(i!==null)MA.go(i,2)},
 best(){const i=pick(G.b,1,2);G.hintMove=i;render();return {id:'h'+i}},
 master(){const i=pick(G.b,1,3);if(i!==null){BX.snap();MA.go(i,1)}},
 bot(){const i=pick(G.b,1,1);if(i!==null)MA.go(i,1)},
 render(){const b=$('board'),mt=MA.myTurn();const seeds=n=>{let h='';for(let k=0;k<Math.min(n,18);k++){const a=k*2.399,r=Math.sqrt(k)*12;h+=`<i style="left:${50+r*Math.cos(a)}%;top:${50+r*Math.sin(a)}%;--h:${(k*47)%360}"></i>`}return h};
  const pit=(i,cls)=>`<button class="mk ${cls}${G.last===i?' last':''}${G.hintMove===i?' hinted':''}${mt&&MA.mine(i)&&G.b[i]?' can':''}" data-i="${i}" ${mt&&MA.mine(i)&&G.b[i]?'':'disabled'}><span class="sd">${seeds(G.b[i])}</span><b>${G.b[i]}</b></button>`;
  let top='',bot='';for(let i=12;i>=7;i--)top+=pit(i,'ai');for(let i=0;i<6;i++)bot+=pit(i,'me');
  const st=(k,who)=>`<div class="mks ${who}${G.last===k?' last':''}"><span class="sd">${seeds(G.b[k])}</span><b>${G.b[k]}</b><small>${who==='ai'?'🦉':t('you')}</small></div>`;
  if(innerWidth<560){let rows='';for(let r=0;r<6;r++)rows+=pit(12-r,'ai')+pit(r,'me');b.innerHTML=`<div class="mkv">${st(13,'ai')}<div class="mkvg">${rows}</div>${st(6,'me')}</div>`}else
  b.innerHTML=`<div class="mkb"><div class="mks ai${G.last===13?' last':''}"><span class="sd">${seeds(G.b[13])}</span><b>${G.b[13]}</b><small>🦉</small></div><div class="mkr">${top}</div><div class="mkr">${bot}</div><div class="mks me${G.last===6?' last':''}"><span class="sd">${seeds(G.b[6])}</span><b>${G.b[6]}</b><small>${t('you')}</small></div></div>`;
  b.querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>MA.tap(+e.dataset.i));
  BX.score(`🫘 ${G.b[6]}`,`🫘 ${G.b[13]}`);BX.acts('');BX.turn(G.over?'':mt?t('q_turn'):t('q_wait'))}
};
MODES.mancala=MA;
const s=document.createElement('style');s.textContent=`
.mkb{display:grid;grid-template-columns:1fr 6fr 1fr;grid-template-rows:1fr 1fr;gap:6px;width:min(100%,640px);aspect-ratio:2.3;padding:10px;box-sizing:border-box;border-radius:40px;background:linear-gradient(160deg,#C98B4F,#9C5F2C);box-shadow:inset 0 0 0 4px #6B3E1C,inset 0 0 18px rgba(0,0,0,.35),0 8px 0 #5A3214,0 14px 22px rgba(0,0,0,.35)}
.mks{grid-row:1/3;border-radius:999px;background:radial-gradient(ellipse at 50% 40%,#7A4A24,#4A2A12);box-shadow:inset 0 6px 10px rgba(0,0,0,.6);position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#FFE9C4}
.mks.ai{grid-column:1}.mks.me{grid-column:3;grid-row:1/3}.mks b{font-size:1.4em;z-index:2;text-shadow:0 2px 3px #000}.mks small{z-index:2;font-weight:700;font-size:.75em}
.mkr{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;grid-column:2}
.mk{border:0;padding:0;border-radius:50%;background:radial-gradient(circle at 50% 40%,#7A4A24,#4A2A12);box-shadow:inset 0 6px 10px rgba(0,0,0,.6);position:relative;aspect-ratio:1;align-self:center;color:#FFE9C4}
.mk b{position:absolute;bottom:-4px;right:0;font-size:min(4.2vw,18px);text-shadow:0 2px 2px #000;z-index:2}
.mk.can{box-shadow:inset 0 6px 10px rgba(0,0,0,.6),0 0 0 3px #FFE58A;animation:ready 1.6s ease-in-out infinite}.mk.last,.mks.last{box-shadow:inset 0 6px 10px rgba(0,0,0,.6),0 0 0 3px rgba(255,255,255,.6)}
.mk.hinted::after{content:"👆";position:absolute;top:85%;left:30%;font-size:22px;z-index:3}
.sd{position:absolute;inset:18%}.sd i{position:absolute;width:32%;height:32%;margin:-16% 0 0 -16%;border-radius:50%;background:radial-gradient(circle at 35% 30%,hsl(var(--h),70%,80%),hsl(var(--h),60%,45%));box-shadow:0 1px 2px rgba(0,0,0,.6)}
.mks .sd{inset:25% 15%}.mks .sd i{width:20%;height:9%;margin:-4% 0 0 -10%}
.mkv{--pz:min(5.4vh,52px);display:flex;flex-direction:column;gap:6px;width:min(100%,calc(var(--pz)*4.2));padding:10px;box-sizing:border-box;border-radius:30px;background:linear-gradient(160deg,#C98B4F,#9C5F2C);box-shadow:inset 0 0 0 4px #6B3E1C,inset 0 0 18px rgba(0,0,0,.35),0 8px 0 #5A3214,0 14px 22px rgba(0,0,0,.35)}
.mkv .mks{height:min(6.5vh,60px);border-radius:999px}.mkvg{display:grid;grid-template-columns:var(--pz) var(--pz);justify-content:space-around;gap:5px 0}.mkv .mk{width:var(--pz)}.mkv .mk b{font-size:15px}
`;document.head.appendChild(s);
})();
