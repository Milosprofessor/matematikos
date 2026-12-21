(function(){
const L=(lat,cyrl)=>[lat,cyrl];
const fmt=n=>n<0?'−'+Math.abs(n):String(n);
const fmtSign=n=>n<0?`− ${Math.abs(n)}`:`+ ${n}`;

const topics={
  'g7-algebarski-izrazi':L('Algebarski izrazi i brojevna vrednost','Алгебарски изрази и бројевна вредност'),
  'g7-monomi':L('Monomi — stepen, slični monomi i operacije','Мономи — степен, слични мономи и операције'),
  'g7-polinomi-sabiranje':L('Polinomi — sabiranje i oduzimanje','Полиноми — сабирање и одузимање'),
  'g7-polinomi-mnozenje':L('Množenje polinoma','Множење полинома'),
  'g7-kvadrat-binoma':L('Kvadrat binoma (a ± b)²','Квадрат бинома (a ± b)²'),
  'g7-razlika-kvadrata':L('Razlika kvadrata a² − b²','Разлика квадрата a² − b²'),
  'g7-rastavljanje-izvlacenje':L('Rastavljanje izvlačenjem i grupisanjem','Растављање извлачењем и груписањем'),
  'g7-rastavljanje-formule':L('Rastavljanje primenom formula','Растављање применом формула')
};

const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});

const templates=[
  /* 1. Algebarski izrazi i brojevna vrednost */
  N('al1-b-val','basic','g7-algebarski-izrazi',[[3,2,5,2,13],[2,4,1,3,7],[4,3,2,2,12],[5,2,3,2,19],[2,5,4,4,16]],v=>({
    prompt:L(`Izračunaj brojevnu vrednost izraza <b>${v[0]}x² − ${v[1]}x + ${v[2]}</b> za <b>x = ${v[3]}</b>.`,`Израчунај бројевну вредност израза <b>${v[0]}x² − ${v[1]}x + ${v[2]}</b> за <b>x = ${v[3]}</b>.`),
    answer:v[4],
    hint:L('Prvo kvadriraj x, zatim množi koeficijentima, pa saberi i oduzmi!','Прво квадрирај x, затим множи коефицијентима, па сабери и одузми!'),
    steps:[L(`${v[0]}·${v[3]}² − ${v[1]}·${v[3]} + ${v[2]} = ${v[0]*v[3]*v[3]} − ${v[1]*v[3]} + ${v[2]} = ${v[4]}.`,`${v[0]}·${v[3]}² − ${v[1]}·${v[3]} + ${v[2]} = ${v[0]*v[3]*v[3]} − ${v[1]*v[3]} + ${v[2]} = ${v[4]}.`)]
  })),
  N('al1-m-neg','medium','g7-algebarski-izrazi',[[3,2,5,-2,21],[2,3,1,-3,28],[4,1,3,-2,21],[2,5,4,-1,11],[3,4,2,-2,22]],v=>{
    const bx=v[1]===1?'x':`${v[1]}x`;
    return {
      prompt:L(`Izračunaj vrednost izraza <b>${v[0]}x² − ${bx} + ${v[2]}</b> za <b>x = ${fmt(v[3])}</b> (pazi na zagrade!).`,`Израчунај вредност израза <b>${v[0]}x² − ${bx} + ${v[2]}</b> за <b>x = ${fmt(v[3])}</b> (пази на заграде!).`),
      answer:v[4],
      hint:L(`Za x = ${fmt(v[3])} važi (${fmt(v[3])})² = ${v[3]*v[3]}, a −${v[1]} · (${fmt(v[3])}) = +${-v[1]*v[3]}!`,`За x = ${fmt(v[3])} важи (${fmt(v[3])})² = ${v[3]*v[3]}, а −${v[1]} · (${fmt(v[3])}) = +${-v[1]*v[3]}!`),
      steps:[L(`${v[0]}·${v[3]*v[3]} + ${-v[1]*v[3]} + ${v[2]} = ${v[4]}.`,`${v[0]}·${v[3]*v[3]} + ${-v[1]*v[3]} + ${v[2]} = ${v[4]}.`)]
    };
  }),
  N('al1-a-group','advanced','g7-algebarski-izrazi',[[7,3,10,11],[5,4,8,12],[9,2,5,13],[6,5,11,19],[8,3,9,15]],v=>({
    prompt:L(`Ako je <b>a + b = ${v[0]}</b>, izračunaj vrednost izraza <b>${v[1]}a + ${v[1]}b − ${v[2]}</b>.`,`Ако је <b>a + b = ${v[0]}</b>, израчунај вредност израза <b>${v[1]}a + ${v[1]}b − ${v[2]}</b>.`),
    answer:v[3],
    hint:L(`Izvuci ${v[1]} ispred zagrade: ${v[1]}(a + b) − ${v[2]}!`,`Извуци ${v[1]} испред заграде: ${v[1]}(a + b) − ${v[2]}!`),
    steps:[L(`${v[1]} · (a + b) − ${v[2]} = ${v[1]} · ${v[0]} − ${v[2]} = ${v[3]}.`,`${v[1]} · (a + b) − ${v[2]} = ${v[1]} · ${v[0]} − ${v[2]} = ${v[3]}.`)]
  })),

  /* 2. Monomi */
  N('al2-b-deg','basic','g7-monomi',[['−5x³y²',5],['7a⁴bc²',7],['−2x²y⁵z',8],['9a³b³',6],['−x⁴y',5]],v=>({
    prompt:L(`Koji je <b>stepen monoma</b> <b>${v[0]}</b>?`,`Који је <b>степен монома</b> <b>${v[0]}</b>?`),
    answer:v[1],
    hint:L('Stepen monoma je ZBIR izložilaca SVIH promenljivih (ne zaboravi skriveni izložilac 1)!','Степен монома је ЗБИР изложилаца СВИХ променљивих (не заборави скривени изложилац 1)!'),
    steps:[L(`Sabiranjem izložilaca svih promenljivih dobijamo stepen ${v[1]}.`,`Сабирањем изложилаца свих променљивих добијамо степен ${v[1]}.`)]
  })),
  C('al2-m-pow','medium','g7-monomi',[
    ['(−2x²y)³','−8x⁶y³',['−8x⁶y³','−6x⁶y³','8x⁶y³','−8x⁵y³']],
    ['(−3a³b)²','9a⁶b²',['9a⁶b²','−9a⁶b²','6a⁶b²','9a⁵b²']],
    ['(−2ab⁴)²','4a²b⁸',['4a²b⁸','−4a²b⁸','4ab⁸','2a²b⁸']],
    ['(3x²y³)²','9x⁴y⁶',['9x⁴y⁶','6x⁴y⁶','9x⁴y⁵','3x⁴y⁶']],
    ['(−x³y²)³','−x⁹y⁶',['−x⁹y⁶','x⁹y⁶','−x⁶y⁵','−3x⁹y⁶']]
  ],v=>({
    prompt:L(`Stepenuj monom i izaberi tačan rezultat: <b>${v[0]}</b>`,`Степенуј моном и изабери тачан резултат: <b>${v[0]}</b>`),
    answer:v[1],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('Stepenuj i znak, i broj, i svaku promenljivu (množeći izložioce)!','Степенуј и знак, и број, и сваку променљиву (множећи изложиоце)!'),
    steps:[L(`${v[0]} = ${v[1]}.`,`${v[0]} = ${v[1]}.`)]
  })),
  N('al2-a-coef','advanced','g7-monomi',[[-2,3,3,-24],[-3,2,-2,-18],[2,3,-5,-40],[-2,4,3,48],[-3,3,2,-54]],v=>({
    prompt:L(`Odredi <b>koeficijent</b> sređenog monoma <b>(${fmt(v[0])}x²y)${v[1]===2?'²':v[1]===3?'³':'⁴'} · (${fmt(v[2])}xy²)</b>.`,`Одреди <b>коефицијент</b> сређеног монома <b>(${fmt(v[0])}x²y)${v[1]===2?'²':v[1]===3?'³':'⁴'} · (${fmt(v[2])}xy²)</b>.`),
    answer:v[3],
    hint:L(`Prvo stepenuj (${fmt(v[0])})${v[1]===2?'²':v[1]===3?'³':'⁴'} = ${fmt(v[0]**v[1])}, pa pomnoži sa ${fmt(v[2])}!`,`Прво степенуј (${fmt(v[0])})${v[1]===2?'²':v[1]===3?'³':'⁴'} = ${fmt(v[0]**v[1])}, па помножи са ${fmt(v[2])}!`),
    steps:[L(`(${fmt(v[0])})${v[1]===2?'²':v[1]===3?'³':'⁴'} · (${fmt(v[2])}) = ${fmt(v[0]**v[1])} · (${fmt(v[2])}) = ${fmt(v[3])}.`,`(${fmt(v[0])})${v[1]===2?'²':v[1]===3?'³':'⁴'} · (${fmt(v[2])}) = ${fmt(v[0]**v[1])} · (${fmt(v[2])}) = ${fmt(v[3])}.`)]
  })),

  /* 3. Polinomi — sabiranje i oduzimanje */
  C('al3-b-sub','basic','g7-polinomi-sabiranje',[
    ['(5x² − 3x + 2) − (2x² − 4x + 7)','3x² + x − 5',['3x² + x − 5','3x² − 7x + 9','3x² − 7x − 5','7x² + x − 5']],
    ['(4x² + 2x − 1) − (2x² − 3x + 5)','2x² + 5x − 6',['2x² + 5x − 6','2x² − x + 4','2x² − x − 6','6x² + 5x − 6']],
    ['(3x² − x + 4) − (x² − 5x − 2)','2x² + 4x + 6',['2x² + 4x + 6','2x² − 6x + 2','2x² + 4x + 2','4x² + 4x + 6']],
    ['(6x² − 4x + 3) − (3x² + 2x − 5)','3x² − 6x + 8',['3x² − 6x + 8','3x² − 2x − 2','3x² − 6x − 2','9x² − 6x + 8']],
    ['(2x² + 5x − 4) − (4x² − x − 1)','−2x² + 6x − 3',['−2x² + 6x − 3','−2x² + 4x − 5','2x² + 6x − 3','−2x² + 6x − 5']]
  ],v=>({
    prompt:L(`Oduzmi polinome (pazi na minus ispred zagrade!): <b>${v[0]}</b>`,`Одузми полиноме (пази на минус испред заграде!): <b>${v[0]}</b>`),
    answer:v[1],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('Minus ispred druge zagrade menja znak SVAKOG člana u toj zagradi!','Минус испред друге заграде мења знак СВАКОГ члана у тој загради!'),
    steps:[L(`${v[0]} = ${v[1]}.`,`${v[0]} = ${v[1]}.`)]
  })),
  N('al3-m-deg','medium','g7-polinomi-sabiranje',[
    ['5x³ − 2x² + 3x − 5x³ + 4x² − 7',2],
    ['4x⁴ + 3x³ − 4x⁴ + x − 2',3],
    ['2x² − 5x + 1 − 2x² + 8x − 4',1],
    ['7x³ − 3x + 5 − 7x³ + 3x + 2',0],
    ['3x⁴ − x² + 5x⁴ − 8x⁴ + 6x² − 1',2]
  ],v=>({
    prompt:L(`Prvo sredi polinom, pa odredi njegov <b>stepen</b>: <b>${v[0]}</b>.`,`Прво среди полином, па одреди његов <b>степен</b>: <b>${v[0]}</b>.`),
    answer:v[1],
    hint:L('Spoji slične monome — najveći stepen može da se poništi!','Споји сличне мономе — највећи степен може да се поништи!'),
    steps:[L(`Posle poništavanja sličnih monoma najviši preostali stepen je ${v[1]}.`,`После поништавања сличних монома највиши преостали степен је ${v[1]}.`)]
  })),
  N('al3-a-const','advanced','g7-polinomi-sabiranje',[[5,2,1,6],[8,3,4,7],[10,4,5,9],[7,5,3,9],[12,2,6,8]],v=>({
    prompt:L(`Vrednost polinoma <b>(3x³ − 2x + ${v[0]}) − (x³ + 4x − ${v[1]}) − (2x³ − 6x + ${v[2]})</b> ne zavisi od x. Kolika je ta stalna vrednost?`,`Вредност полинома <b>(3x³ − 2x + ${v[0]}) − (x³ + 4x − ${v[1]}) − (2x³ − 6x + ${v[2]})</b> не зависи од x. Колика је та стална вредност?`),
    answer:v[3],
    hint:L('Članovi sa x³ i x se potpuno poništavaju — pažljivo saberi slobodne članove sa njihovim znacima!','Чланови са x³ и x се потпуно поништавају — пажљиво сабери слободне чланове са њиховим знацима!'),
    steps:[L(`(3−1−2)x³ + (−2−4+6)x + (${v[0]} + ${v[1]} − ${v[2]}) = ${v[3]}.`,`(3−1−2)x³ + (−2−4+6)x + (${v[0]} + ${v[1]} − ${v[2]}) = ${v[3]}.`)]
  })),

  /* 4. Množenje polinoma */
  C('al4-b-mul','basic','g7-polinomi-mnozenje',[
    ['(x + 5)(x − 3)','x² + 2x − 15',['x² + 2x − 15','x² − 2x − 15','x² − 15','x² + 8x − 15']],
    ['(x − 4)(x + 6)','x² + 2x − 24',['x² + 2x − 24','x² − 2x − 24','x² − 24','x² + 10x − 24']],
    ['(2x − 1)(x + 4)','2x² + 7x − 4',['2x² + 7x − 4','2x² − 7x − 4','2x² + 9x − 4','2x² − 4']],
    ['(x − 5)(x − 2)','x² − 7x + 10',['x² − 7x + 10','x² − 7x − 10','x² + 7x + 10','x² − 3x + 10']],
    ['(3x + 2)(x − 1)','3x² − x − 2',['3x² − x − 2','3x² + x − 2','3x² − 5x − 2','3x² − 2']]
  ],v=>({
    prompt:L(`Pomnoži polinome i sredi: <b>${v[0]}</b>`,`Помножи полиноме и среди: <b>${v[0]}</b>`),
    answer:v[1],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('Pomnoži svaki član prve zagrade sa svakim članom druge (4 proizvoda), pa spoji srednja dva!','Помножи сваки члан прве заграде са сваким чланом друге (4 производа), па споји средња два!'),
    steps:[L(`${v[0]} = ${v[1]}.`,`${v[0]} = ${v[1]}.`)]
  })),
  N('al4-m-mid','medium','g7-polinomi-mnozenje',[[2,3,1,-4,-5],[3,-2,1,4,10],[2,-1,3,-4,-11],[4,1,2,-3,-10],[3,2,2,-5,-11]],v=>({
    prompt:L(`Kada izmnožiš i središ proizvod <b>(${v[0]}x ${fmtSign(v[1])})(${v[2]===1?'':v[2]}x ${fmtSign(v[3])})</b>, koliki je <b>koeficijent uz x</b>?`,`Када измножиш и средиш производ <b>(${v[0]}x ${fmtSign(v[1])})(${v[2]===1?'':v[2]}x ${fmtSign(v[3])})</b>, колики је <b>коефицијент уз x</b>?`),
    answer:v[4],
    hint:L(`Srednji član dobijaš sabiranjem „spoljašnjih“ i „unutrašnjih“ proizvoda: ${v[0]}·(${fmt(v[3])}) + (${fmt(v[1])})·${v[2]}!`,`Средњи члан добијаш сабирањем „спољашњих“ и „унутрашњих“ производа: ${v[0]}·(${fmt(v[3])}) + (${fmt(v[1])})·${v[2]}!`),
    steps:[L(`${v[0]}·(${fmt(v[3])}) + (${fmt(v[1])})·${v[2]} = ${fmt(v[0]*v[3])} + (${fmt(v[1]*v[2])}) = ${fmt(v[4])}.`,`${v[0]}·(${fmt(v[3])}) + (${fmt(v[1])})·${v[2]} = ${fmt(v[0]*v[3])} + (${fmt(v[1]*v[2])}) = ${fmt(v[4])}.`)]
  })),
  N('al4-a-eq','advanced','g7-polinomi-mnozenje',[[5,-2,-1,14,6],[4,-1,-2,16,4],[6,-2,-1,18,6],[3,-1,-3,17,4],[5,-3,-2,17,8]],v=>({
    prompt:L(`Reši jednačinu: <b>(x + ${v[0]})(x ${fmtSign(v[1])}) − x(x ${fmtSign(v[2])}) = ${v[3]}</b>.`,`Реши једначину: <b>(x + ${v[0]})(x ${fmtSign(v[1])}) − x(x ${fmtSign(v[2])}) = ${v[3]}</b>.`),
    answer:v[4],
    hint:L('Izmnoži obe strane — članovi x² se poništavaju i dobijaš prostu linearnu jednačinu!','Измножи обе стране — чланови x² се поништавају и добијаш просту линеарну једначину!'),
    steps:[
      L(`(x² ${fmtSign(v[0]+v[1])}x ${fmtSign(v[0]*v[1])}) − (x² ${fmtSign(v[2])}x) = ${v[3]}.`,`(x² ${fmtSign(v[0]+v[1])}x ${fmtSign(v[0]*v[1])}) − (x² ${fmtSign(v[2])}x) = ${v[3]}.`),
      L(`${v[0]+v[1]-v[2]}x = ${v[3]-v[0]*v[1]} ⇒ x = ${v[4]}.`,`${v[0]+v[1]-v[2]}x = ${v[3]-v[0]*v[1]} ⇒ x = ${v[4]}.`)
    ]
  })),

  /* 5. Kvadrat binoma */
  C('al5-b-sq','basic','g7-kvadrat-binoma',[
    ['(2x + 3)²','4x² + 12x + 9',['4x² + 12x + 9','4x² + 9','4x² + 6x + 9','2x² + 12x + 9']],
    ['(3x − 4)²','9x² − 24x + 16',['9x² − 24x + 16','9x² − 16','9x² − 12x + 16','9x² − 24x − 16']],
    ['(5a − 2)²','25a² − 20a + 4',['25a² − 20a + 4','25a² − 4','25a² − 10a + 4','25a² − 20a − 4']],
    ['(x + 7)²','x² + 14x + 49',['x² + 14x + 49','x² + 49','x² + 7x + 49','x² + 14x + 14']],
    ['(4a + 3b)²','16a² + 24ab + 9b²',['16a² + 24ab + 9b²','16a² + 9b²','16a² + 12ab + 9b²','4a² + 24ab + 9b²']]
  ],v=>({
    prompt:L(`Primeni formulu za kvadrat binoma: <b>${v[0]}</b>`,`Примени формулу за квадрат бинома: <b>${v[0]}</b>`),
    answer:v[1],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('(a ± b)² = a² ± 2ab + b² — ne zaboravi dvostruki proizvod i +b² na kraju!','(a ± b)² = a² ± 2ab + b² — не заборави двоструки производ и +b² на крају!'),
    steps:[L(`${v[0]} = ${v[1]}.`,`${v[0]} = ${v[1]}.`)]
  })),
  N('al5-m-fast','medium','g7-kvadrat-binoma',[[102,10404],[103,10609],[98,9604],[99,9801],[104,10816]],v=>({
    prompt:L(`Izračunaj <b>${v[0]}²</b> pomoću formule za kvadrat binoma (100 ± k)².`,`Израчунај <b>${v[0]}²</b> помоћу формуле за квадрат бинома (100 ± k)².`),
    answer:v[1],
    hint:L(`Zapiši ${v[0]} = 100 ${v[0]>100?'+ '+(v[0]-100):'− '+(100-v[0])}, pa primeni (100 ± k)² = 10 000 ± 200k + k²!`,`Запиши ${v[0]} = 100 ${v[0]>100?'+ '+(v[0]-100):'− '+(100-v[0])}, па примени (100 ± k)² = 10 000 ± 200k + k²!`),
    steps:[L(`${v[0]}² = 10 000 ${v[0]>100?'+':'−'} ${200*Math.abs(v[0]-100)} + ${(v[0]-100)**2} = ${v[1]}.`,`${v[0]}² = 10 000 ${v[0]>100?'+':'−'} ${200*Math.abs(v[0]-100)} + ${(v[0]-100)**2} = ${v[1]}.`)]
  })),
  N('al5-a-sumsq','advanced','g7-kvadrat-binoma',[[9,14,53],[8,12,40],[10,21,58],[7,10,29],[11,24,73]],v=>({
    prompt:L(`Ako je <b>a + b = ${v[0]}</b> i <b>ab = ${v[1]}</b>, izračunaj vrednost izraza <b>a² + b²</b>.`,`Ако је <b>a + b = ${v[0]}</b> и <b>ab = ${v[1]}</b>, израчунај вредност израза <b>a² + b²</b>.`),
    answer:v[2],
    hint:L('Iz (a + b)² = a² + 2ab + b² sledi a² + b² = (a + b)² − 2ab!','Из (a + b)² = a² + 2ab + b² следи a² + b² = (a + b)² − 2ab!'),
    steps:[L(`a² + b² = ${v[0]}² − 2 · ${v[1]} = ${v[0]*v[0]} − ${2*v[1]} = ${v[2]}.`,`a² + b² = ${v[0]}² − 2 · ${v[1]} = ${v[0]*v[0]} − ${2*v[1]} = ${v[2]}.`)]
  })),

  /* 6. Razlika kvadrata */
  C('al6-b-diff','basic','g7-razlika-kvadrata',[
    ['(4x − 3)(4x + 3)','16x² − 9',['16x² − 9','4x² − 9','16x² + 9','16x² − 24x + 9']],
    ['(5 + 2x)(2x − 5)','4x² − 25',['4x² − 25','25 − 4x²','4x² + 25','2x² − 25']],
    ['(3a − 5b)(3a + 5b)','9a² − 25b²',['9a² − 25b²','3a² − 5b²','9a² + 25b²','9a² − 30ab + 25b²']],
    ['(7 + x)(7 − x)','49 − x²',['49 − x²','x² − 49','49 + x²','14 − x²']],
    ['(6x − 1)(6x + 1)','36x² − 1',['36x² − 1','6x² − 1','36x² + 1','36x² − 12x + 1']]
  ],v=>({
    prompt:L(`Primeni formulu za razliku kvadrata: <b>${v[0]}</b>`,`Примени формулу за разлику квадрата: <b>${v[0]}</b>`),
    answer:v[1],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('Prati zagradu sa MINUSOM (a − b) — rezultat je uvek a² − b²!','Прати заграду са МИНУСОМ (a − b) — резултат је увек a² − b²!'),
    steps:[L(`${v[0]} = ${v[1]}.`,`${v[0]} = ${v[1]}.`)]
  })),
  N('al6-m-num','medium','g7-razlika-kvadrata',[[56,44,1200],[68,32,3600],[75,25,5000],[83,17,6600],[62,38,2400]],v=>({
    prompt:L(`Izračunaj bez digitrona pomoću razlike kvadrata: <b>${v[0]}² − ${v[1]}²</b>.`,`Израчунај без дигитрона помоћу разлике квадрата: <b>${v[0]}² − ${v[1]}²</b>.`),
    answer:v[2],
    hint:L(`a² − b² = (a − b)(a + b) — pogledaj koliko je ${v[0]} + ${v[1]}!`,`a² − b² = (a − b)(a + b) — погледај колико је ${v[0]} + ${v[1]}!`),
    steps:[L(`(${v[0]} − ${v[1]})(${v[0]} + ${v[1]}) = ${v[0]-v[1]} · ${v[0]+v[1]} = ${v[2]}.`,`(${v[0]} − ${v[1]})(${v[0]} + ${v[1]}) = ${v[0]-v[1]} · ${v[0]+v[1]} = ${v[2]}.`)]
  })),
  N('al6-a-eq','advanced','g7-razlika-kvadrata',[[4,2,12,8],[5,3,20,9],[3,1,10,10],[6,4,4,7],[5,2,15,11]],v=>({
    prompt:L(`Reši jednačinu: <b>(x − ${v[0]})(x + ${v[0]}) − (x − ${v[1]})² = ${v[2]}</b>.`,`Реши једначину: <b>(x − ${v[0]})(x + ${v[0]}) − (x − ${v[1]})² = ${v[2]}</b>.`),
    answer:v[3],
    hint:L('Razvij oba dela (kvadrat binoma drži u zagradi posle minusa!) — x² se poništava!','Развиј оба дела (квадрат бинома држи у загради после минуса!) — x² се поништава!'),
    steps:[
      L(`(x² − ${v[0]*v[0]}) − (x² − ${2*v[1]}x + ${v[1]*v[1]}) = ${v[2]}.`,`(x² − ${v[0]*v[0]}) − (x² − ${2*v[1]}x + ${v[1]*v[1]}) = ${v[2]}.`),
      L(`${2*v[1]}x − ${v[0]*v[0]+v[1]*v[1]} = ${v[2]} ⇒ ${2*v[1]}x = ${v[2]+v[0]*v[0]+v[1]*v[1]} ⇒ x = ${v[3]}.`,`${2*v[1]}x − ${v[0]*v[0]+v[1]*v[1]} = ${v[2]} ⇒ ${2*v[1]}x = ${v[2]+v[0]*v[0]+v[1]*v[1]} ⇒ x = ${v[3]}.`)
    ]
  })),

  /* 7. Rastavljanje izvlačenjem i grupisanjem */
  C('al7-b-com','basic','g7-rastavljanje-izvlacenje',[
    ['6x³ − 9x² + 3x','3x(2x² − 3x + 1)',['3x(2x² − 3x + 1)','3x(2x² − 3x)','3(2x³ − 3x² + x)','6x(x² − 3x + 1)']],
    ['12a²b − 18ab²','6ab(2a − 3b)',['6ab(2a − 3b)','3ab(4a − 6b)','6a²b(2 − 3b)','6ab(2a + 3b)']],
    ['8x² − 4x','4x(2x − 1)',['4x(2x − 1)','4x(2x)','2x(4x − 2)','4x(2x + 1)']],
    ['15a³ + 10a² − 5a','5a(3a² + 2a − 1)',['5a(3a² + 2a − 1)','5a(3a² + 2a)','5(3a³ + 2a² − a)','5a(3a² − 2a − 1)']],
    ['14x²y + 21xy²','7xy(2x + 3y)',['7xy(2x + 3y)','7x(2xy + 3y²)','7xy(2x − 3y)','14xy(x + 2y)']]
  ],v=>({
    prompt:L(`Rastavi polinom na činioce izvlačenjem najvećeg zajedničkog činioca: <b>${v[0]}</b>`,`Растави полином на чиниоце извлачењем највећег заједничког чиниоца: <b>${v[0]}</b>`),
    answer:v[1],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('Izvuci NZD koeficijenata i najmanji stepen svake zajedničke promenljive; ne zaboravi ±1 kad izvučeš ceo član!','Извуци НЗД коефицијената и најмањи степен сваке заједничке променљиве; не заборави ±1 кад извучеш цео члан!'),
    steps:[L(`${v[0]} = ${v[1]}.`,`${v[0]} = ${v[1]}.`)]
  })),
  C('al7-m-grp','medium','g7-rastavljanje-izvlacenje',[
    ['ax + ay + bx + by','(x + y)(a + b)',['(x + y)(a + b)','(x − y)(a + b)','(a + x)(b + y)','(x + y)(a − b)']],
    ['xy + 3x + 2y + 6','(y + 3)(x + 2)',['(y + 3)(x + 2)','(y + 2)(x + 3)','(y − 3)(x + 2)','(y + 3)(x − 2)']],
    ['2a(a − 4) + 3(4 − a)','(a − 4)(2a − 3)',['(a − 4)(2a − 3)','(a − 4)(2a + 3)','(4 − a)(2a + 3)','(a + 4)(2a − 3)']],
    ['x³ − 3x² + 2x − 6','(x − 3)(x² + 2)',['(x − 3)(x² + 2)','(x + 3)(x² − 2)','(x − 3)(x² − 2)','(x − 2)(x² + 3)']],
    ['3a(x − 2) − 5(2 − x)','(x − 2)(3a + 5)',['(x − 2)(3a + 5)','(x − 2)(3a − 5)','(2 − x)(3a − 5)','(x + 2)(3a + 5)']]
  ],v=>({
    prompt:L(`Rastavi na činioce grupisanjem ili izvlačenjem binoma: <b>${v[0]}</b>`,`Растави на чиниоце груписањем или извлачењем бинома: <b>${v[0]}</b>`),
    answer:v[1],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('Pazi na suprotne zagrade: (b − a) = −(a − b)!','Пази на супротне заграде: (b − a) = −(a − b)!'),
    steps:[L(`${v[0]} = ${v[1]}.`,`${v[0]} = ${v[1]}.`)]
  })),
  N('al7-a-calc','advanced','g7-rastavljanje-izvlacenje',[[37,48,52,27,1000],[45,63,37,35,1000],[58,29,71,38,2000],[74,41,59,44,3000],[63,82,18,53,1000]],v=>({
    prompt:L(`Izračunaj brzo izvlačenjem zajedničkog činioca: <b>${v[0]} · ${v[1]} + ${v[0]} · ${v[2]} − ${v[3]} · 100</b>.`,`Израчунај брзо извлачењем заједничког чиниоца: <b>${v[0]} · ${v[1]} + ${v[0]} · ${v[2]} − ${v[3]} · 100</b>.`),
    answer:v[4],
    hint:L(`Iz prva dva sabirka izvuci ${v[0]}: ${v[0]} · (${v[1]} + ${v[2]}) = ${v[0]} · 100!`,`Из прва два сабирка извуци ${v[0]}: ${v[0]} · (${v[1]} + ${v[2]}) = ${v[0]} · 100!`),
    steps:[L(`${v[0]} · 100 − ${v[3]} · 100 = (${v[0]} − ${v[3]}) · 100 = ${v[4]}.`,`${v[0]} · 100 − ${v[3]} · 100 = (${v[0]} − ${v[3]}) · 100 = ${v[4]}.`)]
  })),

  /* 8. Rastavljanje primenom formula */
  C('al8-b-form','basic','g7-rastavljanje-formule',[
    ['25x² − 16','(5x − 4)(5x + 4)',['(5x − 4)(5x + 4)','(5x − 4)²','(25x − 4)(25x + 4)','(5x − 8)(5x + 2)']],
    ['x² − 14x + 49','(x − 7)²',['(x − 7)²','(x + 7)²','(x − 7)(x + 7)','(x − 14)²']],
    ['9a² + 12a + 4','(3a + 2)²',['(3a + 2)²','(3a − 2)²','(3a − 2)(3a + 2)','(9a + 2)²']],
    ['4x² − 81','(2x − 9)(2x + 9)',['(2x − 9)(2x + 9)','(2x − 9)²','(4x − 9)(4x + 9)','(2x − 27)(2x + 3)']],
    ['x² + 10x + 25','(x + 5)²',['(x + 5)²','(x − 5)²','(x − 5)(x + 5)','(x + 25)²']]
  ],v=>({
    prompt:L(`Rastavi polinom na činioce primenom formula: <b>${v[0]}</b>`,`Растави полином на чиниоце применом формула: <b>${v[0]}</b>`),
    answer:v[1],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('2 člana sa minusom → razlika kvadrata; 3 člana → proveri srednji član ±2ab za kvadrat binoma!','2 члана са минусом → разлика квадрата; 3 члана → провери средњи члан ±2ab за квадрат бинома!'),
    steps:[L(`${v[0]} = ${v[1]}.`,`${v[0]} = ${v[1]}.`)]
  })),
  C('al8-m-full','medium','g7-rastavljanje-formule',[
    ['3x² − 27','3(x − 3)(x + 3)',['3(x − 3)(x + 3)','3(x − 9)(x + 9)','(3x − 9)(x + 3)','3(x − 3)²']],
    ['2a² − 12a + 18','2(a − 3)²',['2(a − 3)²','2(a + 3)²','2(a − 3)(a + 3)','(2a − 6)²']],
    ['x³ − 16x','x(x − 4)(x + 4)',['x(x − 4)(x + 4)','x(x − 4)²','x(x − 8)(x + 2)','x²(x − 16)']],
    ['x⁴ − 16','(x − 2)(x + 2)(x² + 4)',['(x − 2)(x + 2)(x² + 4)','(x² − 4)(x² + 4)','(x − 2)²(x + 2)²','(x − 4)(x + 4)']],
    ['(x + 2)² − 9','(x − 1)(x + 5)',['(x − 1)(x + 5)','(x − 7)(x + 11)','(x + 1)(x − 5)','(x − 1)²']]
  ],v=>({
    prompt:L(`Rastavi <b>potpuno</b> na činioce: <b>${v[0]}</b>`,`Растави <b>потпуно</b> на чиниоце: <b>${v[0]}</b>`),
    answer:v[1],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('Prvo izvuci zajednički činilac, pa rastavi razliku kvadrata ili kvadrat binoma DO KRAJA!','Прво извуци заједнички чинилац, па растави разлику квадрата или квадрат бинома ДО КРАЈА!'),
    steps:[L(`${v[0]} = ${v[1]}.`,`${v[0]} = ${v[1]}.`)]
  })),
  N('al8-a-root','advanced','g7-rastavljanje-formule',[[2,50,5],[3,27,3],[5,80,4],[2,72,6],[4,196,7]],v=>({
    prompt:L(`Rastavljanjem na činioce odredi <b>najveće rešenje</b> jednačine <b>${v[0]}x³ − ${v[1]}x = 0</b>.`,`Растављањем на чиниоце одреди <b>највеће решење</b> једначине <b>${v[0]}x³ − ${v[1]}x = 0</b>.`),
    answer:v[2],
    hint:L(`Izvuci ${v[0]}x ispred zagrade: ${v[0]}x(x² − ${v[1]/v[0]}) = 0, pa primeni razliku kvadrata!`,`Извуци ${v[0]}x испред заграде: ${v[0]}x(x² − ${v[1]/v[0]}) = 0, па примени разлику квадрата!`),
    steps:[L(`${v[0]}x(x − ${v[2]})(x + ${v[2]}) = 0 ⇒ x ∈ {−${v[2]}, 0, ${v[2]}} ⇒ najveće rešenje je ${v[2]}.`,`${v[0]}x(x − ${v[2]})(x + ${v[2]}) = 0 ⇒ x ∈ {−${v[2]}, 0, ${v[2]}} ⇒ највеће решење је ${v[2]}.`)]
  }))
];

function build(t,i){
  const v=t.variants[((i%t.variants.length)+t.variants.length)%t.variants.length];
  const q=t.make(v);
  return Object.assign(q,{templateId:t.id,level:t.level,topic:t.topic,kind:t.kind,variantIndex:i});
}
function validate(q){
  if(!q?.prompt||!q?.hint||!q?.steps?.length)return false;
  if(q.kind==='number')return Number.isFinite(q.answer);
  return Boolean(q.choices?.some(x=>String(x.value)===String(q.answer)));
}

window.MatematikONPracticeAreas=window.MatematikONPracticeAreas||{};
window.MatematikONPracticeAreas['polinomi']={
  id:'polinomi',
  grade:7,
  title:L('Celi algebarski izrazi i polinomi','Цели алгебарски изрази и полиноми'),
  topics,
  templates,
  testId:'g7-test-polinomi',
  build,
  validate
};
})();
