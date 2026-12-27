/* Cartas del Búho — Tute y Chinchón contra el búho (se cargan después de game.js) */
'use strict';
(function(){
const TX={
es:{how_tute:["Cada uno tiene 8 cartas. Gana la baza la carta más alta del palo que sale, o un triunfo.","Valen lo mismo que en la Brisca: As 11, Tres 10, Rey 4, Caballo 3, Sota 2. La última baza suma 10.","Si ganas una baza y tienes Rey y Caballo del mismo palo, cántalos: 20 puntos, o 40 si son de triunfo.","Con los cuatro Reyes o los cuatro Caballos cantas Tute y ganas la partida.","Cuando se acaba el mazo hay que echar del mismo palo y ganar si se puede; si no tienes, hay que fallar con triunfo."],
 how_chin:["Cada uno tiene 7 cartas. En tu turno roba una (del mazo o la que hay boca arriba) y tira otra.","Junta tríos o cuatro cartas del mismo número, o escaleras de 3 o más del mismo palo (después del 7 va la Sota).","Cuando las cartas sueltas sumen 3 o menos, toca «Cerrar». Las figuras valen 10.","Gana quien tenga menos puntos sueltos. Cerrar sin sueltas resta 10, y una escalera de 7 es ¡Chinchón!"],
 sub_brisca:"El clásico de toda la vida",sub_tute:"Canta las 20 y las 40",sub_chinchon:"Junta tríos y escaleras",
 sing:"Cantar {n} {s}",sing_tute:"¡Cantar Tute!",swap7:"Cambiar el 7",o_sing:"¡Canto las {n}!",o_tute:"¡Tute! Tengo los cuatro.",you_sing:"¡Las {n}!",o_swap:"Cambio el 7 por el triunfo.",
 arr:"Arrastre: echa del mismo palo y gana si puedes",last10:"+10 de últimas",
 c_draw:"Roba: toca el mazo o la carta de arriba",c_disc:"Elige la carta que quieres tirar",c_throw:"Tirar",c_close:"Cerrar",c_wait:"El búho juega…",
 c_left:"Sueltas: {n}",o_close:"¡Cierro!",chin:"¡Chinchón!",c_res:"Tú {a} · 🦉 {b} puntos sueltos",c_lose_p:"Gana quien se queda con menos puntos sueltos.",c_take:"Me la llevo.",c_sort:"Ordenar"},
en:{how_tute:["You each have 8 cards. The highest card of the suit led wins the trick, or a trump.","Card values are like Briscola: Ace 11, Three 10, King 4, Knight 3, Jack 2. The last trick is worth 10.","If you win a trick holding King and Knight of the same suit, declare them: 20 points, or 40 in trumps.","With all four Kings or all four Knights you call Tute and win the game.","When the deck runs out you must follow suit and win if you can; if you can't, you must trump."],
 how_chin:["You each have 7 cards. On your turn draw one (from the deck or the face-up card) and discard one.","Make sets of 3 or 4 of the same number, or runs of 3 or more in one suit (the Jack comes after the 7).","When your loose cards add up to 3 or less, tap «Close». Face cards are worth 10.","Fewest loose points wins. Closing with none loose is −10, and a 7-card run is Chinchón!"],
 sub_brisca:"The all-time classic",sub_tute:"Declare 20s and 40s",sub_chinchon:"Make sets and runs",
 sing:"Declare {n} {s}",sing_tute:"Call Tute!",swap7:"Swap the 7",o_sing:"I declare {n}!",o_tute:"Tute! I have all four.",you_sing:"{n}!",o_swap:"I swap the 7 for the trump.",
 arr:"Endgame: follow suit and win if you can",last10:"+10 for the last trick",
 c_draw:"Draw: tap the deck or the top card",c_disc:"Choose a card to discard",c_throw:"Discard",c_close:"Close",c_wait:"The owl is playing…",
 c_left:"Loose: {n}",o_close:"I close!",chin:"Chinchón!",c_res:"You {a} · 🦉 {b} loose points",c_lose_p:"Whoever keeps fewer loose points wins.",c_take:"I'll take that.",c_sort:"Sort"},
pt:{how_tute:["Cada um tem 8 cartas. Ganha a vaza a carta mais alta do naipe que saiu, ou um trunfo.","Valem como na Bisca: Ás 11, Três 10, Rei 4, Cavalo 3, Valete 2. A última vaza vale 10.","Se ganhar uma vaza com Rei e Cavalo do mesmo naipe, cante: 20 pontos, ou 40 se forem de trunfo.","Com os quatro Reis ou os quatro Cavalos você canta Tute e ganha a partida.","Quando o baralho acaba, é preciso seguir o naipe e ganhar se puder; se não tiver, é preciso trunfar."],
 how_chin:["Cada um tem 7 cartas. Na sua vez compre uma (do monte ou a de cima) e descarte outra.","Junte trincas ou quadras do mesmo número, ou sequências de 3 ou mais do mesmo naipe (depois do 7 vem o Valete).","Quando as cartas soltas somarem 3 ou menos, toque em «Fechar». Figuras valem 10.","Ganha quem tiver menos pontos soltos. Fechar sem soltas tira 10, e uma sequência de 7 é Chinchón!"],
 sub_brisca:"O clássico de sempre",sub_tute:"Cante os 20 e os 40",sub_chinchon:"Junte trincas e sequências",
 sing:"Cantar {n} {s}",sing_tute:"Cantar Tute!",swap7:"Trocar o 7",o_sing:"Canto {n}!",o_tute:"Tute! Tenho os quatro.",you_sing:"{n}!",o_swap:"Troco o 7 pelo trunfo.",
 arr:"Final: siga o naipe e ganhe se puder",last10:"+10 da última",
 c_draw:"Compre: toque no monte ou na carta de cima",c_disc:"Escolha a carta para descartar",c_throw:"Descartar",c_close:"Fechar",c_wait:"A coruja está jogando…",
 c_left:"Soltas: {n}",o_close:"Fecho!",chin:"Chinchón!",c_res:"Você {a} · 🦉 {b} pontos soltos",c_lose_p:"Ganha quem fica com menos pontos soltos.",c_take:"Vou ficar com essa.",c_sort:"Ordenar"},
it:{how_tute:["Ognuno ha 8 carte. Vince la presa la carta più alta del seme uscito, oppure una briscola.","I valori sono come nella Briscola: Asso 11, Tre 10, Re 4, Cavallo 3, Fante 2. L'ultima presa vale 10.","Se vinci una presa con Re e Cavallo dello stesso seme, accusali: 20 punti, o 40 se di briscola.","Con i quattro Re o i quattro Cavalli dichiari Tute e vinci la partita.","Finito il mazzo bisogna rispondere al seme e vincere se puoi; se non hai il seme, devi tagliare con la briscola."],
 how_chin:["Ognuno ha 7 carte. Al tuo turno pesca (dal mazzo o la carta scoperta) e scartane una.","Forma tris o poker dello stesso numero, o scale di 3 o più dello stesso seme (dopo il 7 viene il Fante).","Quando le carte sciolte sommano 3 o meno, tocca «Chiudi». Le figure valgono 10.","Vince chi ha meno punti sciolti. Chiudere senza sciolte vale −10, e una scala di 7 è Chinchón!"],
 sub_brisca:"Il classico di sempre",sub_tute:"Accusa il 20 e il 40",sub_chinchon:"Forma tris e scale",
 sing:"Accusa {n} {s}",sing_tute:"Dichiara Tute!",swap7:"Cambia il 7",o_sing:"Accuso {n}!",o_tute:"Tute! Li ho tutti e quattro.",you_sing:"{n}!",o_swap:"Cambio il 7 con la briscola.",
 arr:"Finale: rispondi al seme e vinci se puoi",last10:"+10 dell'ultima",
 c_draw:"Pesca: tocca il mazzo o la carta scoperta",c_disc:"Scegli la carta da scartare",c_throw:"Scarta",c_close:"Chiudi",c_wait:"Il gufo gioca…",
 c_left:"Sciolte: {n}",o_close:"Chiudo!",chin:"Chinchón!",c_res:"Tu {a} · 🦉 {b} punti sciolti",c_lose_p:"Vince chi resta con meno punti sciolti.",c_take:"Questa la prendo io.",c_sort:"Ordina"},
fr:{how_tute:["Chacun a 8 cartes. Le pli va à la plus forte carte de la couleur jouée, ou à un atout.","Les valeurs sont celles de la Briscola : As 11, Trois 10, Roi 4, Cavalier 3, Valet 2. Le dernier pli vaut 10.","Si vous gagnez un pli avec Roi et Cavalier de même couleur, annoncez-les : 20 points, ou 40 à l'atout.","Avec les quatre Rois ou les quatre Cavaliers, vous annoncez Tute et gagnez la partie.","Quand la pioche est vide, il faut fournir et gagner si possible ; sinon, il faut couper à l'atout."],
 how_chin:["Chacun a 7 cartes. À votre tour, piochez (la pioche ou la carte visible) puis défaussez-en une.","Formez des brelans ou carrés du même chiffre, ou des suites de 3 ou plus dans une couleur (le Valet suit le 7).","Quand vos cartes libres font 3 ou moins, touchez « Fermer ». Les figures valent 10.","Le moins de points libres gagne. Fermer sans carte libre vaut −10, et une suite de 7 est un Chinchón !"],
 sub_brisca:"Le grand classique",sub_tute:"Annoncez 20 et 40",sub_chinchon:"Brelans et suites",
 sing:"Annoncer {n} {s}",sing_tute:"Annoncer Tute !",swap7:"Échanger le 7",o_sing:"J'annonce {n} !",o_tute:"Tute ! J'ai les quatre.",you_sing:"{n} !",o_swap:"J'échange le 7 contre l'atout.",
 arr:"Fin : fournissez et gagnez si possible",last10:"+10 du dernier pli",
 c_draw:"Piochez : touchez la pioche ou la carte visible",c_disc:"Choisissez la carte à défausser",c_throw:"Défausser",c_close:"Fermer",c_wait:"Le hibou joue…",
 c_left:"Libres : {n}",o_close:"Je ferme !",chin:"Chinchón !",c_res:"Vous {a} · 🦉 {b} points libres",c_lose_p:"Celui qui garde le moins de points libres gagne.",c_take:"Je la prends.",c_sort:"Trier"},
de:{how_tute:["Jeder hat 8 Karten. Den Stich macht die höchste Karte der ausgespielten Farbe oder ein Trumpf.","Die Werte sind wie bei Briscola: Ass 11, Drei 10, König 4, Reiter 3, Bube 2. Der letzte Stich zählt 10.","Gewinnst du einen Stich mit König und Reiter derselben Farbe, melde sie: 20 Punkte, in Trumpf 40.","Mit allen vier Königen oder allen vier Reitern meldest du Tute und gewinnst sofort.","Ist der Stapel leer, musst du Farbe bedienen und wenn möglich stechen; sonst musst du trumpfen."],
 how_chin:["Jeder hat 7 Karten. Ziehe in deinem Zug eine Karte (vom Stapel oder die offene) und wirf eine ab.","Sammle Drillinge oder Vierlinge gleicher Zahl oder Reihen ab 3 in einer Farbe (nach der 7 kommt der Bube).","Ergeben deine losen Karten 3 oder weniger, tippe auf «Schließen». Bilder zählen 10.","Wer weniger lose Punkte hat, gewinnt. Ohne lose Karten schließen gibt −10, eine 7er-Reihe ist Chinchón!"],
 sub_brisca:"Der Klassiker",sub_tute:"Melde 20 und 40",sub_chinchon:"Drillinge und Reihen",
 sing:"{n} melden {s}",sing_tute:"Tute melden!",swap7:"7 tauschen",o_sing:"Ich melde {n}!",o_tute:"Tute! Ich habe alle vier.",you_sing:"{n}!",o_swap:"Ich tausche die 7 gegen den Trumpf.",
 arr:"Endspiel: Farbe bedienen und stechen, wenn möglich",last10:"+10 für den letzten Stich",
 c_draw:"Ziehen: tippe auf den Stapel oder die offene Karte",c_disc:"Wähle die Karte zum Abwerfen",c_throw:"Abwerfen",c_close:"Schließen",c_wait:"Die Eule spielt…",
 c_left:"Lose: {n}",o_close:"Ich schließe!",chin:"Chinchón!",c_res:"Du {a} · 🦉 {b} lose Punkte",c_lose_p:"Wer weniger lose Punkte behält, gewinnt.",c_take:"Die nehme ich.",c_sort:"Sortieren"},
nl:{how_tute:["Ieder heeft 8 kaarten. De hoogste kaart van de gevraagde kleur wint de slag, of een troef.","De waarden zijn als bij Briscola: Aas 11, Drie 10, Koning 4, Ruiter 3, Boer 2. De laatste slag telt 10.","Win je een slag met Koning en Ruiter van dezelfde kleur, meld ze dan: 20 punten, of 40 in troef.","Met alle vier Koningen of alle vier Ruiters meld je Tute en win je meteen.","Is de stapel op, dan moet je kleur bekennen en winnen als het kan; anders moet je troeven."],
 how_chin:["Ieder heeft 7 kaarten. Pak in je beurt een kaart (van de stapel of de open kaart) en gooi er een weg.","Maak drie of vier gelijke getallen, of rijtjes van 3 of meer in één kleur (na de 7 komt de Boer).","Tellen je losse kaarten samen 3 of minder, tik dan op «Sluiten». Plaatjes tellen 10.","Wie de minste losse punten heeft, wint. Sluiten zonder losse kaarten is −10, een rij van 7 is Chinchón!"],
 sub_brisca:"De echte klassieker",sub_tute:"Meld 20 en 40",sub_chinchon:"Maak setjes en rijtjes",
 sing:"{n} melden {s}",sing_tute:"Tute melden!",swap7:"De 7 ruilen",o_sing:"Ik meld {n}!",o_tute:"Tute! Ik heb ze alle vier.",you_sing:"{n}!",o_swap:"Ik ruil de 7 voor de troef.",
 arr:"Eindspel: kleur bekennen en winnen als het kan",last10:"+10 voor de laatste slag",
 c_draw:"Pak: tik op de stapel of de open kaart",c_disc:"Kies de kaart die je weggooit",c_throw:"Weggooien",c_close:"Sluiten",c_wait:"De uil speelt…",
 c_left:"Los: {n}",o_close:"Ik sluit!",chin:"Chinchón!",c_res:"Jij {a} · 🦉 {b} losse punten",c_lose_p:"Wie de minste losse punten overhoudt, wint.",c_take:"Die neem ik.",c_sort:"Sorteren"},
pl:{how_tute:["Każdy ma 8 kart. Lewę bierze najwyższa karta wyjściowego koloru albo atut.","Wartości jak w Brisce: As 11, Trójka 10, Król 4, Rycerz 3, Walet 2. Ostatnia lewa daje 10.","Gdy weźmiesz lewę mając Króla i Rycerza w jednym kolorze, zgłoś je: 20 punktów, w atucie 40.","Z czterema Królami albo czterema Rycerzami zgłaszasz Tute i wygrywasz od razu.","Gdy talia się skończy, trzeba dokładać do koloru i bić, jeśli się da; bez koloru trzeba dać atut."],
 how_chin:["Każdy ma 7 kart. W swojej turze dobierz kartę (z talii albo odkrytą) i odrzuć jedną.","Zbieraj trójki lub czwórki tych samych liczb albo strity od 3 kart w jednym kolorze (po 7 jest Walet).","Gdy luźne karty dają razem 3 lub mniej, dotknij «Zamknij». Figury są warte 10.","Wygrywa ten, kto ma mniej luźnych punktów. Zamknięcie bez luźnych to −10, strit z 7 kart to Chinchón!"],
 sub_brisca:"Klasyka nad klasykami",sub_tute:"Zgłaszaj 20 i 40",sub_chinchon:"Zbieraj trójki i strity",
 sing:"Zgłoś {n} {s}",sing_tute:"Zgłoś Tute!",swap7:"Wymień 7",o_sing:"Zgłaszam {n}!",o_tute:"Tute! Mam wszystkie cztery.",you_sing:"{n}!",o_swap:"Wymieniam 7 na atut.",
 arr:"Końcówka: dokładaj do koloru i bij, jeśli możesz",last10:"+10 za ostatnią lewę",
 c_draw:"Dobierz: dotknij talii albo odkrytej karty",c_disc:"Wybierz kartę do odrzucenia",c_throw:"Odrzuć",c_close:"Zamknij",c_wait:"Sowa gra…",
 c_left:"Luźne: {n}",o_close:"Zamykam!",chin:"Chinchón!",c_res:"Ty {a} · 🦉 {b} luźnych punktów",c_lose_p:"Wygrywa ten, komu zostanie mniej luźnych punktów.",c_take:"Biorę ją.",c_sort:"Sortuj"},
ru:{how_tute:["У каждого по 8 карт. Взятку берёт старшая карта масти хода или козырь.","Очки как в Брисколе: туз 11, тройка 10, король 4, конь 3, валет 2. Последняя взятка даёт 10.","Если вы взяли взятку и у вас король и конь одной масти, объявите их: 20 очков, а в козырях 40.","С четырьмя королями или четырьмя конями вы объявляете Туте и сразу выигрываете.","Когда колода кончилась, нужно ходить в масть и бить, если можете; если масти нет — козырять."],
 how_chin:["У каждого по 7 карт. В свой ход возьмите карту (из колоды или открытую) и сбросьте одну.","Собирайте 3–4 карты одного достоинства или ряды от 3 карт одной масти (после 7 идёт валет).","Когда свободные карты дают 3 очка или меньше, нажмите «Закрыть». Фигуры стоят 10.","Побеждает тот, у кого меньше свободных очков. Закрыть без свободных карт — минус 10, ряд из 7 — Чинчон!"],
 sub_brisca:"Вечная классика",sub_tute:"Объявляйте 20 и 40",sub_chinchon:"Собирайте наборы и ряды",
 sing:"Объявить {n} {s}",sing_tute:"Объявить Туте!",swap7:"Сменить 7",o_sing:"Объявляю {n}!",o_tute:"Туте! У меня все четыре.",you_sing:"{n}!",o_swap:"Меняю 7 на козырь.",
 arr:"Конец колоды: ходите в масть и бейте, если можете",last10:"+10 за последнюю взятку",
 c_draw:"Возьмите карту: из колоды или открытую",c_disc:"Выберите карту для сброса",c_throw:"Сбросить",c_close:"Закрыть",c_wait:"Сова ходит…",
 c_left:"Свободные: {n}",o_close:"Закрываю!",chin:"Чинчон!",c_res:"Вы {a} · 🦉 {b} свободных очков",c_lose_p:"Побеждает тот, у кого осталось меньше свободных очков.",c_take:"Эту я возьму.",c_sort:"Упорядочить"},
ja:{how_tute:["手札は8枚。出た組のいちばん強いカードか、切り札がトリックを取ります。","点数はブリスカと同じ：エース11、3は10、キング4、ナイト3、ジャック2。最後のトリックは10点。","トリックを取ったとき同じ組のキングとナイトがあれば宣言：20点、切り札なら40点。","キング4枚かナイト4枚がそろえば「トゥテ」でその場で勝ち。","山札がなくなったら同じ組を出し、勝てるなら勝つこと。なければ切り札を出します。"],
 how_chin:["手札は7枚。自分の番に1枚引いて（山札か表のカード）、1枚すてます。","同じ数字を3〜4枚、または同じ組で3枚以上の続き番号をそろえます（7の次はジャック）。","あまりカードの合計が3以下になったら「上がる」。絵札は10点。","あまり点が少ないほうの勝ち。あまりなしで上がると−10、7枚の続き番号は「チンチョン！」"],
 sub_brisca:"定番のゲーム",sub_tute:"20と40を宣言",sub_chinchon:"組とならびをそろえる",
 sing:"{n}を宣言 {s}",sing_tute:"トゥテを宣言！",swap7:"7と交換",o_sing:"{n}を宣言！",o_tute:"トゥテ！4枚そろったよ。",you_sing:"{n}！",o_swap:"7を切り札と交換するよ。",
 arr:"終盤：同じ組を出し、勝てるなら勝とう",last10:"最後のトリック +10",
 c_draw:"引く：山札か表のカードをタップ",c_disc:"すてるカードをえらんで",c_throw:"すてる",c_close:"上がる",c_wait:"フクロウの番…",
 c_left:"あまり：{n}",o_close:"上がり！",chin:"チンチョン！",c_res:"あなた {a} · 🦉 {b}（あまり点）",c_lose_p:"あまり点が少ないほうの勝ち。",c_take:"それもらうね。",c_sort:"ならべる"},
ko:{how_tute:["각자 카드 8장. 먼저 낸 무늬에서 가장 높은 카드나 으뜸패가 판을 가져갑니다.","점수는 브리스카와 같아요: 에이스 11, 3은 10, 킹 4, 기사 3, 잭 2. 마지막 판은 10점.","판을 이기고 같은 무늬 킹과 기사가 있으면 선언하세요: 20점, 으뜸패면 40점.","킹 네 장이나 기사 네 장이 모이면 「투테」로 바로 이겨요.","더미가 떨어지면 같은 무늬를 내고 이길 수 있으면 이겨야 해요. 없으면 으뜸패를 내야 해요."],
 how_chin:["각자 카드 7장. 내 차례에 한 장 가져오고(더미나 앞면 카드) 한 장 버려요.","같은 숫자 3~4장이나 같은 무늬로 3장 이상 이어진 숫자를 모으세요(7 다음은 잭).","남는 카드 합이 3 이하가 되면 「마감」을 누르세요. 그림 카드는 10점.","남는 점수가 적은 쪽이 이겨요. 남는 카드 없이 마감하면 −10, 7장 연속은 친촌!"],
 sub_brisca:"영원한 클래식",sub_tute:"20과 40 선언",sub_chinchon:"세트와 연속 모으기",
 sing:"{n} 선언 {s}",sing_tute:"투테 선언!",swap7:"7 바꾸기",o_sing:"{n} 선언!",o_tute:"투테! 네 장 다 있어.",you_sing:"{n}!",o_swap:"7을 으뜸패와 바꿀게.",
 arr:"마지막: 같은 무늬를 내고 이길 수 있으면 이겨요",last10:"마지막 판 +10",
 c_draw:"가져오기: 더미나 앞면 카드를 누르세요",c_disc:"버릴 카드를 고르세요",c_throw:"버리기",c_close:"마감",c_wait:"부엉이 차례…",
 c_left:"남은 점수: {n}",o_close:"마감!",chin:"친촌!",c_res:"나 {a} · 🦉 {b} (남은 점수)",c_lose_p:"남은 점수가 적은 쪽이 이겨요.",c_take:"그건 내가 가져갈게.",c_sort:"정렬"},
zh:{how_tute:["每人8张牌。出牌花色中最大的牌或王牌赢这一墩。","分值和布里斯卡一样：A 11分，3 10分，K 4分，骑士 3分，J 2分。最后一墩加10分。","赢下一墩时手里有同花色的K和骑士就可以叫牌：20分，王牌花色40分。","集齐四张K或四张骑士就叫「图特」，直接获胜。","牌堆摸完后必须跟同花色，能赢就要赢；没有该花色就必须出王牌。"],
 how_chin:["每人7张牌。轮到你时摸一张（牌堆或翻开的那张），再打出一张。","凑三四张同点数，或同花色三张以上的顺子（7之后是J）。","散牌合计3分或更少时，点「收牌」。人头牌算10分。","散牌分少的人赢。没有散牌收牌减10分，7张顺子就是「钦琼！」"],
 sub_brisca:"经典玩法",sub_tute:"叫20和40",sub_chinchon:"凑组合和顺子",
 sing:"叫{n} {s}",sing_tute:"叫图特！",swap7:"换7",o_sing:"我叫{n}！",o_tute:"图特！四张都在我这。",you_sing:"{n}！",o_swap:"我用7换王牌。",
 arr:"终局：跟同花色，能赢就赢",last10:"最后一墩 +10",
 c_draw:"摸牌：点牌堆或翻开的牌",c_disc:"选一张要打出的牌",c_throw:"打出",c_close:"收牌",c_wait:"猫头鹰出牌中…",
 c_left:"散牌：{n}",o_close:"我收牌！",chin:"钦琼！",c_res:"你 {a} · 🦉 {b}（散牌分）",c_lose_p:"散牌分少的人赢。",c_take:"这张我要了。",c_sort:"整理"}
};
const tx=(k,v)=>{let s=(TX[LANG]&&TX[LANG][k]!==undefined)?TX[LANG][k]:TX.en[k];if(typeof s==='string'&&v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s};
const mini=s=>`<i class="mini">${SUIT_SVG[s]}</i>`;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const later=(f,ms)=>{const g=G;setTimeout(()=>{if(G===g&&!g.over)f()},ms)};
const deck40=()=>SUITS.flatMap(s=>RANKS.map(r=>({s,r,id:s+r})));
const RO=[1,2,3,4,5,6,7,10,11,12],ROI=Object.fromEntries(RO.map((r,i)=>[r,i]));
const sortH=h=>h.sort((a,b)=>SUITS.indexOf(a.s)-SUITS.indexOf(b.s)||ROI[a.r]-ROI[b.r]);
/* mano en abanico: las cartas se solapan si no caben */
function fitHand(){const h=$('hand');const bs=[...h.children];if(!bs.length)return;bs.forEach(b=>b.style.marginLeft='');
  const W=h.clientWidth,cw=bs[0].getBoundingClientRect().width,gap=8,n=bs.length;const need=n*cw+(n-1)*gap;
  if(need>W){const ov=(need-W)/(n-1)+gap;bs.forEach((b,i)=>{if(i)b.style.marginLeft=(-ov+gap)+'px'})}}
window.addEventListener('resize',()=>{if(G&&G.mode&&!$('vPlay').hidden)fitHand()});
function scoreBar(extra){return `<span>${t('you')} <b>${G.myPts}</b></span>${extra||''}<span>🦉 <b>${G.aiPts}</b></span>`}
function handBtns(list,canFn,clsFn){const mt=myTurn();$('hand').classList.toggle('turn',mt);$('hand').classList.toggle('many',list.length>5);
  $('hand').innerHTML=list.map((c,i)=>{const ok=mt&&canFn(c,i);return `<button class="cbtn${G.hint===c.id?' hinted':''}${clsFn?clsFn(c,i):''}" data-i="${i}" ${ok?'':'disabled'} aria-label="${c.r}">${cardHTML(c)}</button>`}).join('');
  requestAnimationFrame(fitHand)}
function flyOwl(){owlReact('yay')}

/* =====================  TUTE  ===================== */
const TU={
 newGame(daily){
  RND=daily?seeded(hashStr('t'+today())):Math.random;
  const deck=shuffle(deck40());const hand=deck.splice(-8),ai=deck.splice(-8);const trump=deck[deck.length-1];deck.pop();deck.unshift(trump);
  G={mode:'tute',deck,trump,hand:sortH(hand),ai,trick:[],lead:daily?'me':(RND()<.5?'me':'ai'),myPts:0,aiPts:0,daily:!!daily,hintsUsed:0,over:false,busy:false,hint:null,tricks:0,played:[],sung:{},canSing:null,swapped:false};
  RND=Math.random;renderPlay();say(t(G.lead==='me'?'o_start_you':'o_start_me'));
  if(G.lead==='ai'){G.busy=true;later(()=>TU.aiTurn(),1100)}
 },
 arr:()=>G.deck.length===0,
 myTurn:()=>!G.over&&!G.busy&&((G.lead==='me'&&G.trick.length===0)||(G.lead==='ai'&&G.trick.length===1)),
 legal(hand){const led=G.trick.length?G.trick[0].c:null;if(!led||!TU.arr())return hand.slice();const ts=G.trump.s;
  const same=hand.filter(c=>c.s===led.s);if(same.length){const up=same.filter(c=>POW[c.r]>POW[led.r]);return up.length?up:same}
  const tr=hand.filter(c=>c.s===ts);return tr.length?tr:hand.slice()},
 cantes(hand,who){const ts=G.trump.s;const out=[];
  if(!G.sung.tute){const k=hand.filter(c=>c.r===12).length,h=hand.filter(c=>c.r===11).length;if(k===4||h===4)out.push({tute:1,n:0})}
  SUITS.forEach(s=>{if(G.sung[s])return;if(hand.some(c=>c.s===s&&c.r===12)&&hand.some(c=>c.s===s&&c.r===11))out.push({s,n:s===ts?40:20})});
  return out.sort((a,b)=>(b.tute||0)-(a.tute||0)||b.n-a.n)},
 can7(hand){return !G.swapped&&G.deck.length>2&&G.trump.r!==7&&hand.some(c=>c.s===G.trump.s&&c.r===7)},
 doSwap(who){const hand=who==='me'?G.hand:G.ai;const i=hand.findIndex(c=>c.s===G.trump.s&&c.r===7);const seven=hand[i];hand[i]=G.trump;G.trump=seven;G.deck[0]=seven;G.swapped=true;sfx('ok');
  if(who==='ai')say(tx('o_swap'));else sortH(G.hand)},
 sing(who,c){if(c.tute){G.sung.tute=1;G.tuteBy=who;say(who==='me'?'👑👑👑👑 '+tx('sing_tute'):tx('o_tute'));return TU.end()}
  G.sung[c.s]=who;if(who==='me'){G.myPts+=c.n;say(tx('you_sing',{n:c.n}));celebrateSmall()}else{G.aiPts+=c.n;owlReact('yay');say(tx('o_sing',{n:c.n}))}sfx('win');G.canSing=null;render()},
 cost(c){const ts=G.trump.s;let k=cost(c,ts);if((c.r===12||c.r===11)&&!G.sung[c.s]&&G.ai.some(x=>x.s===c.s&&x.r===(c.r===12?11:12)))k+=c.s===ts?30:16;return k},
 pick(hand,sk){const led=G.trick.length?G.trick[0].c:null;const L=TU.legal(hand);if(L.length===1)return L[0];
  if(!led){if(sk===0&&Math.random()<.35)return L[Math.floor(Math.random()*L.length)];return L.slice().sort((a,b)=>TU.cost(a)-TU.cost(b))[0]}
  return choose(L,led,G.trump.s,sk)},
 aiTurn(){if(G.over)return;
  if(G.lead==='ai'&&G.trick.length===0&&G.aiWon){G.aiWon=false;if(TU.can7(G.ai)&&skill()>0)TU.doSwap('ai');const cs=TU.cantes(G.ai,'ai');if(cs.length){TU.sing('ai',cs[0]);if(G.over)return;later(()=>TU.aiTurn(),1200);return}}
  const c=TU.pick(G.ai,skill());G.ai.splice(G.ai.indexOf(c),1);G.trick.push({who:'ai',c});sfx('ok');
  if(G.trick.length===1){G.busy=false;render();autoHint()}else{render();later(()=>TU.resolve(),950)}},
 playMe(i){if(!TU.myTurn())return;const c=G.hand[i];if(!TU.legal(G.hand).includes(c)){toast(tx('arr'));$('hand').classList.add('shake');setTimeout(()=>$('hand').classList.remove('shake'),400);return}
  G.hand.splice(i,1);G.hint=null;G.canSing=null;G.trick.push({who:'me',c});sfx('ok');vib();G.busy=true;render();
  if(G.trick.length===1)later(()=>TU.aiTurn(),850);else later(()=>TU.resolve(),900)},
 resolve(){const [a,b]=G.trick;G.played.push(a.c,b.c);const w=beats(a.c,b.c,G.trump.s)?b.who:a.who;let p=pts(a.c)+pts(b.c);
  const last=!G.deck.length&&!G.hand.length&&!G.ai.length;if(last){p+=10;setTimeout(()=>toast('🏁 '+tx('last10')),300)}
  if(w==='me'){G.myPts+=p;if(p>=10){owlReact('oh');say(pickLine('o_yours'))}}else{G.aiPts+=p;if(p>=10){owlReact('yay');say(pickLine('o_mine'))}}
  G.tricks++;$('trick').classList.add(w==='me'?'tome':'toai');const g0=G;
  setTimeout(()=>{if(G!==g0)return;$('trick').classList.remove('tome','toai');G.trick=[];
   if(G.deck.length){const d1=G.deck.pop(),d2=G.deck.pop();if(w==='me'){G.hand.push(d1);G.ai.push(d2)}else{G.ai.push(d1);G.hand.push(d2)}sortH(G.hand)}
   G.lead=w;if(!G.hand.length&&!G.ai.length)return TU.end();
   if(w==='ai'){G.aiWon=true;G.busy=true;render();later(()=>TU.aiTurn(),900)}
   else{G.canSing=1;G.busy=false;render();autoHint();if(TU.arr()&&!G.arrSaid){G.arrSaid=1;toast('⚠️ '+tx('arr'))}}
  },700)},
 end(){G.over=true;render();markPlayed();
  if(G.tuteBy){if(G.tuteBy==='me'){G.stars=3;G.resLine='👑 Tute!';return win()}G.resLine='🦉 Tute';return loseSheet()}
  const d=G.myPts-G.aiPts;G.resLine=`${t('you')} ${G.myPts} – ${G.aiPts} 🦉`;
  if(d>0){G.stars=d>=60?3:d>=25?2:1;return win()}if(d===0)return tieSheet();loseSheet()},
 best(){const L=TU.legal(G.hand);const led=G.trick.length?G.trick[0].c:null;
  if(!led){const save=c=>{let k=cost(c,G.trump.s);if((c.r===12||c.r===11)&&!G.sung[c.s]&&G.hand.some(x=>x.s===c.s&&x.r===(c.r===12?11:12)))k+=c.s===G.trump.s?30:16;return k};return L.slice().sort((a,b)=>save(a)-save(b))[0]}
  return choose(L,led,G.trump.s,2)},
 render(){
  $('aiHand').innerHTML=G.ai.map(c=>G.peek?cardHTML(c,'small'):backHTML()).join('');
  $('deck').innerHTML=G.deck.length?`<div class="trumpc">${cardHTML(G.trump,'small')}</div><div class="pile">${G.deck.length>1?backHTML():''}<b>${G.deck.length}</b></div>`:`<div class="trumpinfo">${t('trump')}: <span class="mini">${SUIT_SVG[G.trump.s]}</span></div>`;
  $('trick').innerHTML=G.trick.map(x=>cardHTML(x.c,'played '+x.who)).join('');
  const sg=Object.entries(G.sung).filter(([k])=>k!=='tute').map(([s,w])=>`<em class="sg ${w}">${w==='me'?'':'🦉'}${mini(s)}</em>`).join('');
  $('score').innerHTML=scoreBar(`<span class="tr">${t('trump')} ${mini(G.trump.s)}${sg}</span>`);
  const L=TU.myTurn()?TU.legal(G.hand):[];const strict=TU.arr()&&G.trick.length===1;
  handBtns(G.hand,c=>!strict||L.includes(c),c=>strict&&!L.includes(c)?' nope':'');
  $('hand').querySelectorAll('.cbtn').forEach(b=>b.onclick=()=>TU.playMe(+b.dataset.i));
  const acts=[];if(G.canSing&&TU.myTurn()&&G.trick.length===0){TU.cantes(G.hand,'me').forEach((c,i)=>acts.push(`<button class="mact gold" data-c="${i}">${c.tute?tx('sing_tute'):'🎵 '+tx('sing',{n:c.n,s:mini(c.s)})}</button>`));if(TU.can7(G.hand))acts.push(`<button class="mact" id="m7">🔄 ${tx('swap7')} ${mini(G.trump.s)}</button>`)}
  $('mActs').innerHTML=acts.join('');$('mActs').hidden=!acts.length;
  $('mActs').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=TU.cantes(G.hand,'me')[+b.dataset.c];if(c)TU.sing('me',c)});
  if($('m7'))$('m7').onclick=()=>{TU.doSwap('me');render()};
  $('turn').textContent=G.over?'':TU.myTurn()?(strict?tx('arr'):t('q_turn')):t('q_wait');
 },
 swapPower(){const i=G.hand.reduce((bi,c,k)=>TU.costMe(c)<TU.costMe(G.hand[bi])?k:bi,0);const old=G.hand[i];G.hand[i]=G.deck.pop();G.deck.splice(1+Math.floor(Math.random()*Math.max(1,G.deck.length-1)),0,old);sortH(G.hand);G.hint=null;render();autoHint()},
 costMe(c){return cost(c,G.trump.s)},
 memoKeys:()=>SUITS.flatMap(s=>[1,3,12,11].map(r=>({s,r,id:s+r})))
};

/* =====================  CHINCHÓN  ===================== */
const val=c=>c.r>=10?10:c.r;
/* todas las combinaciones posibles (tríos/cuartetos y escaleras) */
function melds(h){const out=[];const byR={};h.forEach((c,i)=>(byR[c.r]=byR[c.r]||[]).push(i));
  for(const r in byR){const a=byR[r];if(a.length>=3){if(a.length===4)out.push(a.slice());for(let x=0;x<a.length;x++)for(let y=x+1;y<a.length;y++)for(let z=y+1;z<a.length;z++)out.push([a[x],a[y],a[z]])}}
  SUITS.forEach(s=>{const idx=h.map((c,i)=>c.s===s?i:-1).filter(i=>i>=0).sort((p,q)=>ROI[h[p].r]-ROI[h[q].r]);
   for(let st=0;st<idx.length;st++){const run=[idx[st]];for(let k=st+1;k<idx.length;k++){if(ROI[h[idx[k]].r]===ROI[h[run[run.length-1]].r]+1){run.push(idx[k]);if(run.length>=3)out.push(run.slice())}else break}}});
  return out}
/* la mejor forma de juntar: menos puntos sueltos */
function bestSplit(h){const M=melds(h);let best={dw:h.reduce((a,c)=>a+val(c),0),used:[]};
  const rec=(k,used,set)=>{const dw=h.reduce((a,c,i)=>a+(set.has(i)?0:val(c)),0);if(dw<best.dw||(dw===best.dw&&used.length<best.used.length))best={dw,used:used.slice()};
   for(let j=k;j<M.length;j++){if(M[j].some(i=>set.has(i)))continue;M[j].forEach(i=>set.add(i));used.push(M[j]);rec(j+1,used,set);used.pop();M[j].forEach(i=>set.delete(i))}};
  rec(0,[],new Set());return best}
const isChin=h=>h.length===7&&SUITS.some(s=>h.every(c=>c.s===s))&&(()=>{const r=h.map(c=>ROI[c.r]).sort((a,b)=>a-b);return r.every((x,i)=>!i||x===r[i-1]+1)})();
const CLOSE_MAX=3;
/* qué carta tirar para quedarse lo mejor posible */
function bestDiscard(h8,avoidId){let b=null;h8.forEach((c,i)=>{if(c.id===avoidId&&h8.length>1)return;const rest=h8.filter((_,k)=>k!==i);const s=bestSplit(rest);const sc=s.dw*10-val(c)+(isChin(rest)?-999:0);if(!b||sc<b.sc)b={i,c,dw:s.dw,sc,chin:isChin(rest)}});return b}
const CH={
 newGame(daily){
  RND=daily?seeded(hashStr('c'+today())):Math.random;
  const deck=shuffle(deck40());const hand=deck.splice(-7),ai=deck.splice(-7);const disc=[deck.pop()];
  G={mode:'chinchon',deck,disc,hand:CH.arrange(hand),ai,phase:'draw',turn:daily?'me':(RND()<.5?'me':'ai'),myPts:0,aiPts:0,daily:!!daily,hintsUsed:0,over:false,busy:false,hint:null,sel:null,took:null,discSeen:[]};
  RND=Math.random;renderPlay();say(t(G.turn==='me'?'o_start_you':'o_start_me'));
  if(G.turn==='ai'){G.busy=true;later(()=>CH.aiTurn(),1100)}
 },
 myTurn:()=>!G.over&&!G.busy&&G.turn==='me',
 arrange(h){const s=bestSplit(h);const used=new Set(s.used.flat());const groups=s.used.map(m=>m.map(i=>h[i]).sort((a,b)=>ROI[a.r]-ROI[b.r]||SUITS.indexOf(a.s)-SUITS.indexOf(b.s)));
  const loose=sortH(h.filter((_,i)=>!used.has(i)));const out=[];groups.forEach((g,gi)=>g.forEach(c=>{c.m=gi;out.push(c)}));loose.forEach(c=>{c.m=-1;out.push(c)});return out},
 refill(){if(G.deck.length)return;const top=G.disc.pop();G.deck=shuffle(G.disc);G.disc=[top];toast('🔄')},
 draw(src){if(!CH.myTurn()||G.phase!=='draw')return;let c;if(src==='disc'){if(!G.disc.length)return;c=G.disc.pop();G.took=c.id}else{CH.refill();c=G.deck.pop();G.took=null}
  G.hand.push(c);G.hand=CH.arrange(G.hand);G.newId=c.id;G.phase='disc';G.hint=null;G.sel=null;sfx('ok');vib();render();autoHint()},
 select(i){if(!CH.myTurn()||G.phase!=='disc')return;const c=G.hand[i];G.sel=G.sel===c.id?null:c.id;render()},
 canClose(id){if(G.phase!=='disc')return null;const rest=G.hand.filter(c=>c.id!==id);const s=bestSplit(rest);return s.dw<=CLOSE_MAX?{dw:s.dw,chin:isChin(rest),rest}:null},
 throwSel(close){const i=G.hand.findIndex(c=>c.id===G.sel);if(i<0)return;if(close&&!CH.canClose(G.sel))return;
  const c=G.hand.splice(i,1)[0];G.sel=null;G.hint=null;
  if(close){G.closer='me';G.lastDisc=c;sfx('win');return CH.end()}
  G.disc.push(c);G.discSeen.push(c);G.hand=CH.arrange(G.hand);G.phase='draw';G.turn='ai';G.busy=true;sfx('ok');render();later(()=>CH.aiTurn(),900)},
 async aiTurn(){if(G.over)return;const g0=G;const sk=skill();const top=G.disc[G.disc.length-1];
  say(tx('c_wait'));await sleep(500);if(G!==g0)return;
  const now=bestSplit(G.ai).dw;let take=false;
  if(top){const b=bestDiscard(G.ai.concat([top]),top.id);take=b&&b.dw<now-(sk===0?4:1)&&b.dw<bestSplit(G.ai).dw;if(sk===0&&Math.random()<.4)take=false}
  let c;if(take){c=G.disc.pop();say(tx('c_take'))}else{CH.refill();c=G.deck.pop()}
  G.ai.push(c);G.aiDraw=take?'disc':'deck';render();await sleep(750);if(G!==g0)return;
  let b=bestDiscard(G.ai,take?c.id:null);
  if(sk===0&&Math.random()<.3){const loose=G.ai.map((x,i)=>i).filter(i=>i!==G.ai.findIndex(x=>x.id===c.id));const r=loose[Math.floor(Math.random()*loose.length)];b={i:r,c:G.ai[r],dw:bestSplit(G.ai.filter((_,k)=>k!==r)).dw}}
  const d=G.ai.splice(b.i,1)[0];
  const closeOK=b.dw<=CLOSE_MAX&&(sk>=1||b.dw<=1||Math.random()<.5);
  if(closeOK){G.closer='ai';G.lastDisc=d;owlReact('yay');say(tx('o_close'));sfx('win');render();await sleep(600);if(G!==g0)return;return CH.end()}
  G.disc.push(d);G.discSeen.push(d);sfx('ok');G.turn='me';G.phase='draw';G.busy=false;G.aiDraw=null;
  owlReact(Math.random()<.5?'yay':'oh');say(pickLine('o_tap'));render();autoHint()},
 /* el que no cierra puede colocar sus sueltas en las combinaciones del que cierra */
 layoff(closerH,otherH){const cs=bestSplit(closerH);const groups=cs.used.map(m=>m.map(i=>closerH[i]));const sp=bestSplit(otherH);const used=new Set(sp.used.flat());let loose=otherH.filter((_,i)=>!used.has(i));
  let moved=true;while(moved){moved=false;for(const c of loose.slice()){for(const g of groups){const set=g.every(x=>x.r===g[0].r);
     if(set&&c.r===g[0].r&&g.length<4){g.push(c);loose.splice(loose.indexOf(c),1);moved=true;break}
     if(!set&&c.s===g[0].s){const rs=g.map(x=>ROI[x.r]);if(ROI[c.r]===Math.min(...rs)-1||ROI[c.r]===Math.max(...rs)+1){g.push(c);loose.splice(loose.indexOf(c),1);moved=true;break}}}}}
  return loose.reduce((a,c)=>a+val(c),0)},
 end(){G.over=true;const me=G.closer==='me';const cH=me?G.hand:G.ai,oH=me?G.ai:G.hand;const cS=bestSplit(cH);const chin=isChin(cH);
  const cPts=chin?-50:cS.dw===0?-10:cS.dw;const oPts=CH.layoff(cH,oH);
  if(me){G.myPts=cPts;G.aiPts=oPts}else{G.aiPts=cPts;G.myPts=oPts}G.reveal=true;G.hand=CH.arrange(G.hand);G.ai=CH.arrange(G.ai);render();markPlayed();
  if(chin){say(tx('chin'))}
  G.resLine=tx('c_res',{a:G.myPts,b:G.aiPts});G.loseP=tx('c_lose_p');
  const g1=G;setTimeout(()=>{if(G!==g1)return;if(chin&&me){G.stars=3;return win()}if(chin){return loseSheet()}
   if(G.myPts<G.aiPts){G.stars=me&&cS.dw===0?3:me?2:1;return win()}if(G.myPts===G.aiPts)return tieSheet();loseSheet()},1600)},
 best(){if(G.phase==='draw'){const top=G.disc[G.disc.length-1];const now=bestSplit(G.hand).dw;const b=top&&bestDiscard(G.hand.concat([top]),top.id);G.hintSrc=(b&&b.dw<now-1)?'disc':'deck';render();return null}
  const b=bestDiscard(G.hand,G.took);return b&&b.c},
 render(){
  const MH=G.reveal?G.ai:G.ai;$('aiHand').innerHTML=MH.map(c=>(G.peek||G.reveal)?cardHTML(c,'small'+(G.reveal&&c.m>=0?' meld m'+(c.m%3):'')):backHTML()).join('');
  const top=G.disc[G.disc.length-1];const dr=CH.myTurn()&&G.phase==='draw';
  $('deck').innerHTML=`<button class="pilebtn${dr?' can':''}${G.hintSrc==='deck'&&dr?' hinted':''}" id="pDeck" ${dr?'':'disabled'}><div class="pile">${backHTML()}<b>${G.deck.length}</b></div></button>`;
  $('trick').innerHTML=`<button class="pilebtn${dr&&top?' can':''}${G.hintSrc==='disc'&&dr?' hinted':''}" id="pDisc" ${dr&&top?'':'disabled'}>${top?cardHTML(top,G.lastDisc?'':''):'<div class="card ghost"></div>'}</button>${G.over&&G.lastDisc?'<div class="closed">🔒'+cardHTML(G.lastDisc,'small')+'</div>':''}`;
  if($('pDeck'))$('pDeck').onclick=()=>{G.hintSrc=null;CH.draw('deck')};if($('pDisc'))$('pDisc').onclick=()=>{G.hintSrc=null;CH.draw('disc')};
  const s=bestSplit(G.phase==='disc'&&G.sel?G.hand.filter(c=>c.id!==G.sel):G.hand);
  $('score').innerHTML=G.over?scoreBar(`<span class="tr">🔒</span>`):`<span>${tx('c_left',{n:'<b>'+s.dw+'</b>'})}</span><span class="tr">≤ ${CLOSE_MAX} 🔒</span><span>🦉 ${G.ai.length}🂠</span>`;
  const disc=G.phase==='disc';handBtns(G.hand,()=>disc,c=>(c.m>=0?' meld m'+(c.m%3):'')+(G.sel===c.id?' sel':'')+(G.newId===c.id&&disc?' newc':''));
  $('hand').querySelectorAll('.cbtn').forEach(b=>b.onclick=()=>CH.select(+b.dataset.i));
  const acts=[];if(CH.myTurn()&&disc&&G.sel){acts.push(`<button class="mact" id="mThrow">⬆️ ${tx('c_throw')}</button>`);const cc=CH.canClose(G.sel);if(cc)acts.push(`<button class="mact gold" id="mClose">🔒 ${cc.chin?tx('chin'):tx('c_close')}</button>`)}
  $('mActs').innerHTML=acts.join('');$('mActs').hidden=!acts.length;
  if($('mThrow'))$('mThrow').onclick=()=>CH.throwSel(false);if($('mClose'))$('mClose').onclick=()=>CH.throwSel(true);
  $('turn').textContent=G.over?'':!CH.myTurn()?tx('c_wait'):G.phase==='draw'?tx('c_draw'):tx('c_disc');
 },
 swapPower(){const b=bestDiscard(G.hand.length===8?G.hand:G.hand.concat([]),null);const i=G.hand.indexOf(b.c);CH.refill();G.hand[i]=G.deck.pop();G.deck.splice(Math.floor(Math.random()*G.deck.length),0,b.c);G.hand=CH.arrange(G.hand);G.sel=null;render();autoHint()},
 memoKeys:()=>G.discSeen.slice(-12)
};

/* =====================  ESCOBA  ===================== */
const EX_={
es:{how:["Cada uno tiene 3 cartas y hay 4 en la mesa. Sota vale 8, Caballo 9 y Rey 10.","Echa una carta: si con cartas de la mesa suma 15, te las llevas todas.","Si dejas la mesa vacía, ¡es una Escoba! y vale 1 punto.","Al final: 1 punto por más cartas, más oros, el 7 de oros y más sietes. Gana quien sume más."],sub:"Suma 15 y barre la mesa",take:"Te llevas",drop:"Dejar en la mesa",esc:"¡Escoba!",o_esc:"¡Escoba! 🧹",pick:"¿Qué te llevas?",res:"Escobas {e} · Cartas {c} · Oros {o}"},
en:{how:["You each have 3 cards and there are 4 on the table. Jack is 8, Knight 9, King 10.","Play a card: if it adds up to 15 with table cards, you take them all.","Clear the table and it's an Escoba! worth 1 point.","At the end: 1 point each for most cards, most coins, the 7 of coins and most sevens. Highest total wins."],sub:"Make 15 and sweep the table",take:"Take",drop:"Leave on the table",esc:"Escoba!",o_esc:"Escoba! 🧹",pick:"What do you take?",res:"Sweeps {e} · Cards {c} · Coins {o}"},
pt:{how:["Cada um tem 3 cartas e há 4 na mesa. Valete vale 8, Cavalo 9 e Rei 10.","Jogue uma carta: se somar 15 com cartas da mesa, leve todas.","Se deixar a mesa vazia é uma Escoba! e vale 1 ponto.","No final: 1 ponto por mais cartas, mais ouros, o 7 de ouros e mais setes. Ganha quem somar mais."],sub:"Some 15 e varra a mesa",take:"Levar",drop:"Deixar na mesa",esc:"Escoba!",o_esc:"Escoba! 🧹",pick:"O que você leva?",res:"Escobas {e} · Cartas {c} · Ouros {o}"},
it:{how:["Ognuno ha 3 carte e 4 sono in tavola. Fante vale 8, Cavallo 9, Re 10.","Gioca una carta: se fa 15 con carte in tavola, le prendi tutte.","Se svuoti la tavola è una Scopa! e vale 1 punto.","Alla fine: 1 punto per più carte, più denari, il 7 di denari e più sette. Vince chi fa più punti."],sub:"Fai 15 e spazza la tavola",take:"Prendi",drop:"Lascia in tavola",esc:"Scopa!",o_esc:"Scopa! 🧹",pick:"Cosa prendi?",res:"Scope {e} · Carte {c} · Denari {o}"},
fr:{how:["Chacun a 3 cartes et 4 sont sur la table. Valet 8, Cavalier 9, Roi 10.","Jouez une carte : si elle fait 15 avec des cartes de la table, vous les prenez.","Si vous videz la table, c'est une Escoba ! qui vaut 1 point.","À la fin : 1 point pour le plus de cartes, de deniers, le 7 de deniers et le plus de sept."],sub:"Faites 15 et balayez la table",take:"Prendre",drop:"Laisser sur la table",esc:"Escoba !",o_esc:"Escoba ! 🧹",pick:"Que prenez-vous ?",res:"Escobas {e} · Cartes {c} · Deniers {o}"},
de:{how:["Jeder hat 3 Karten, 4 liegen offen. Bube 8, Reiter 9, König 10.","Spiele eine Karte: Ergibt sie mit Tischkarten 15, nimmst du sie alle.","Räumst du den Tisch leer, ist das eine Escoba! und zählt 1 Punkt.","Am Ende je 1 Punkt für die meisten Karten, Münzen, die Münz-7 und die meisten Siebener."],sub:"Mach 15 und räum den Tisch ab",take:"Nehmen",drop:"Auf den Tisch legen",esc:"Escoba!",o_esc:"Escoba! 🧹",pick:"Was nimmst du?",res:"Escobas {e} · Karten {c} · Münzen {o}"},
nl:{how:["Ieder heeft 3 kaarten en er liggen er 4 op tafel. Boer 8, Ruiter 9, Koning 10.","Speel een kaart: maakt hij 15 met tafelkaarten, dan pak je ze allemaal.","Maak je de tafel leeg, dan is het een Escoba! en telt 1 punt.","Aan het eind 1 punt voor de meeste kaarten, munten, de munt-7 en de meeste zevens."],sub:"Maak 15 en veeg de tafel leeg",take:"Pakken",drop:"Op tafel leggen",esc:"Escoba!",o_esc:"Escoba! 🧹",pick:"Wat pak je?",res:"Escoba's {e} · Kaarten {c} · Munten {o}"},
pl:{how:["Każdy ma 3 karty, a 4 leżą na stole. Walet 8, Rycerz 9, Król 10.","Zagraj kartę: jeśli z kartami ze stołu daje 15, zabierasz je.","Gdy wyczyścisz stół, to Escoba! warta 1 punkt.","Na koniec po 1 punkcie za najwięcej kart, monet, 7 monet i najwięcej siódemek."],sub:"Zrób 15 i wyczyść stół",take:"Zabierz",drop:"Połóż na stole",esc:"Escoba!",o_esc:"Escoba! 🧹",pick:"Co zabierasz?",res:"Escoby {e} · Karty {c} · Monety {o}"},
ru:{how:["У каждого 3 карты, на столе 4. Валет 8, конь 9, король 10.","Сыграйте карту: если с картами на столе выходит 15, забирайте их.","Если стол опустел — это Эскоба! и 1 очко.","В конце по очку за больше карт, больше монет, 7 монет и больше семёрок."],sub:"Наберите 15 и очистите стол",take:"Забрать",drop:"Положить на стол",esc:"Эскоба!",o_esc:"Эскоба! 🧹",pick:"Что забираете?",res:"Эскобы {e} · Карты {c} · Монеты {o}"},
ja:{how:["手札3枚、場に4枚。ジャック8、ナイト9、キング10。","1枚出して、場のカードと合わせて15になれば全部もらえます。","場を空にしたら「エスコバ！」で1点。","最後に、カードの数・金貨の数・金貨の7・7の数でそれぞれ1点。"],sub:"15をつくって場をそうじ",take:"とる",drop:"場におく",esc:"エスコバ！",o_esc:"エスコバ！🧹",pick:"どれをとる？",res:"エスコバ {e} · カード {c} · 金貨 {o}"},
ko:{how:["손에 3장, 바닥에 4장. 잭 8, 기사 9, 킹 10.","한 장 내서 바닥 카드와 합이 15면 모두 가져가요.","바닥을 비우면 「에스코바!」 1점.","마지막에 카드 수, 금화 수, 금화 7, 7의 수로 각각 1점."],sub:"15를 만들어 바닥을 쓸어요",take:"가져가기",drop:"바닥에 놓기",esc:"에스코바!",o_esc:"에스코바! 🧹",pick:"무엇을 가져갈까요?",res:"에스코바 {e} · 카드 {c} · 금화 {o}"},
zh:{how:["每人3张牌，桌上4张。J算8，骑士9，K算10。","出一张牌，和桌上的牌加起来等于15就全部收走。","把桌面清空就是「扫光！」得1分。","最后：牌最多、金币最多、金币7、7最多各得1分。"],sub:"凑15，扫光桌面",take:"收走",drop:"放在桌上",esc:"扫光！",o_esc:"扫光！🧹",pick:"你要收哪些？",res:"扫光 {e} · 牌 {c} · 金币 {o}"}};
const ex=(k,v)=>{let s=(EX_[LANG]||EX_.en)[k]||EX_.en[k];if(typeof s==='string'&&v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s};
const ev=c=>c.r<=7?c.r:c.r-2;
function combos(tbl,c){const need=15-ev(c),out=[];const n=tbl.length;for(let m=1;m<(1<<n);m++){let s=0;const pick=[];for(let i=0;i<n;i++)if(m&(1<<i)){s+=ev(tbl[i]);pick.push(tbl[i])}if(s===need)out.push(pick)}return out}
function capVal(pick,c,tblLen){const all=pick.concat([c]);let v=all.length+all.filter(x=>x.s==='o').length*.6+all.filter(x=>x.r===7).length*1.2+(all.some(x=>x.s==='o'&&x.r===7)?4:0);if(pick.length===tblLen)v+=6;return v}
const ES={
 newGame(daily){RND=daily?seeded(hashStr('e'+today())):Math.random;const deck=shuffle(deck40());const hand=deck.splice(-3),ai=deck.splice(-3),tbl=deck.splice(-4);
  G={mode:'escoba',deck,hand,ai,tbl,me:[],aiC:[],esc:{me:0,ai:0},last:null,turn:daily?'me':(RND()<.5?'me':'ai'),myPts:0,aiPts:0,daily:!!daily,hintsUsed:0,over:false,busy:false,hint:null,choose:null,played:[]};
  RND=Math.random;renderPlay();say(t(G.turn==='me'?'o_start_you':'o_start_me'));if(G.turn==='ai'){G.busy=true;later(()=>ES.aiTurn(),1100)}},
 myTurn:()=>!G.over&&!G.busy&&G.turn==='me',
 tap(i){if(!ES.myTurn())return;const c=G.hand[i];const cs=combos(G.tbl,c);G.hint=null;
  if(!cs.length)return ES.play('me',c,null);if(cs.length===1)return ES.play('me',c,cs[0]);G.choose={c,cs};render()},
 play(who,c,pick){const H=who==='me'?G.hand:G.ai;H.splice(H.indexOf(c),1);G.choose=null;G.played.push(c);sfx('ok');if(who==='me')vib();
  if(pick){const sweep=pick.length===G.tbl.length;G.tbl=G.tbl.filter(x=>!pick.includes(x));(who==='me'?G.me:G.aiC).push(c,...pick);G.last=who;G.flash={who,ids:pick.map(x=>x.id).concat(c.id)};
   if(sweep){G.esc[who]++;if(who==='me'){say(ex('esc'));celebrateSmall()}else{owlReact('yay');say(ex('o_esc'))}sfx('win')}
   else if(who==='me'&&pick.length>=2){owlReact('oh');say(pickLine('o_yours'))}}
  else G.tbl.push(c);
  G.busy=true;render();later(()=>ES.after(who),pick?900:600)},
 after(who){G.flash=null;if(!G.hand.length&&!G.ai.length){if(G.deck.length){G.hand=G.deck.splice(-3);G.ai=G.deck.splice(-3)}else return ES.end()}
  G.turn=who==='me'?'ai':'me';if(G.turn==='ai'){render();later(()=>ES.aiTurn(),800)}else{G.busy=false;render();autoHint()}},
 bestMove(H,sk){let best=null;H.forEach(c=>{const cs=combos(G.tbl,c);cs.forEach(p=>{const v=capVal(p,c,G.tbl.length)+10;if(!best||v>best.v)best={c,p,v}});
   if(!cs.length){const left=G.tbl.reduce((a,x)=>a+ev(x),0)+ev(c);let v=-(ev(c)>=8?0:1)-(c.s==='o'?1.5:0)-(c.r===7?2:0)-(left<=15&&sk>0?3:0);if(!best||v>best.v)best={c,p:null,v}}});
  if(sk===0&&Math.random()<.3){const c=H[Math.floor(Math.random()*H.length)];const cs=combos(G.tbl,c);return {c,p:cs[0]||null}}return best},
 aiTurn(){if(G.over)return;const b=ES.bestMove(G.ai,skill());ES.play('ai',b.c,b.p)},
 end(){if(G.tbl.length&&G.last){(G.last==='me'?G.me:G.aiC).push(...G.tbl);G.tbl=[]}G.over=true;
  const cnt=a=>a.length,oro=a=>a.filter(x=>x.s==='o').length,sev=a=>a.filter(x=>x.r===7).length,o7=a=>a.some(x=>x.s==='o'&&x.r===7);
  let me=G.esc.me,ai=G.esc.ai;const cmp=(a,b)=>{if(a>b)me++;else if(b>a)ai++};cmp(cnt(G.me),cnt(G.aiC));cmp(oro(G.me),oro(G.aiC));cmp(sev(G.me),sev(G.aiC));if(o7(G.me))me++;else if(o7(G.aiC))ai++;
  G.myPts=me;G.aiPts=ai;render();markPlayed();G.resLine=`${t('you')} ${me} – ${ai} 🦉`;G.loseP=ex('res',{e:G.esc.me,c:cnt(G.me),o:oro(G.me)});
  const g1=G;setTimeout(()=>{if(G!==g1)return;if(me>ai){G.stars=me-ai>=4?3:me-ai>=2?2:1;return win()}if(me===ai)return tieSheet();loseSheet()},900)},
 best(){const b=ES.bestMove(G.hand,2);return b&&b.c},
 render(){
  $('aiHand').innerHTML=G.ai.map(c=>G.peek?cardHTML(c,'small'):backHTML()).join('');
  $('deck').innerHTML=G.deck.length?`<div class="pile">${backHTML()}<b>${G.deck.length}</b></div>`:'';
  const fl=G.flash&&new Set(G.flash.ids),ch=G.choose;
  $('trick').innerHTML=`<div class="etbl">${G.tbl.map(c=>cardHTML(c,'small'+(fl&&fl.has(c.id)?' grab':'')+(ch&&ch.hov&&ch.hov.includes(c)?' pickme':''))).join('')||'<i class="eempty">🧹</i>'}</div>`;
  $('score').innerHTML=G.over?scoreBar(''):`<span>${t('you')} <b>🧹 ${G.esc.me}</b> · 🂠 ${G.me.length}</span><span>🦉 <b>🧹 ${G.esc.ai}</b> · 🂠 ${G.aiC.length}</span>`;
  handBtns(G.hand,()=>!G.choose,c=>{const can=combos(G.tbl,c).length;return can&&ES.myTurn()?' cancap':''});
  $('hand').querySelectorAll('.cbtn').forEach(b=>b.onclick=()=>ES.tap(+b.dataset.i));
  let acts='';if(ch){acts=`<div class="epick">${ex('pick')}</div>`+ch.cs.map((p,i)=>`<button class="mact gold" data-p="${i}">${ex('take')} ${p.map(x=>ev(x)).join('+')}+${ev(ch.c)}</button>`).join('')}
  $('mActs').innerHTML=acts;$('mActs').hidden=!acts;
  $('mActs').querySelectorAll('[data-p]').forEach(b=>{const p=ch.cs[+b.dataset.p];b.onclick=()=>ES.play('me',ch.c,p);b.onmouseenter=b.onfocus=()=>{ch.hov=p;render()}});
  $('turn').textContent=G.over?'':ES.myTurn()?(ch?ex('pick'):t('q_turn')):t('q_wait')},
 swapPower(){const i=G.hand.reduce((bi,c,k)=>ev(c)<ev(G.hand[bi])?k:bi,0);if(!G.deck.length)return;const old=G.hand[i];G.hand[i]=G.deck.pop();G.deck.unshift(old);G.hint=null;render();autoHint()},
 memoKeys:()=>SUITS.map(s=>({s,r:7,id:s+7})).concat(SUITS.flatMap(s=>[10,11,12].map(r=>({s,r,id:s+r}))))
};
function celebrateSmall(){const p=document.createElement('div');p.className='party mini';let h='';for(let i=0;i<14;i++)h+=`<i style="left:${Math.random()*100}%;animation-delay:${(Math.random()*.4).toFixed(2)}s">${['🎵','✨','👑','🐴'][i%4]}</i>`;p.innerHTML=h;document.body.appendChild(p);setTimeout(()=>p.remove(),1900)}

window.MODES={tute:TU,chinchon:CH,escoba:ES,tx,
 sub:k=>k==='escoba'?ex('sub'):tx('sub_'+k),how:k=>k==='tute'?tx('how_tute'):k==='chinchon'?tx('how_chin'):k==='escoba'?ex('how'):null,
 firstHow:k=>k!=='brisca'&&!get('howSeen-'+k,false),bestSplit,melds,isChin};
})();
