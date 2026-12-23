(function(){
const G8=window.MatematikONG8Catalog;
if(!G8)return;
const L=(lat,cyrl)=>[lat,cyrl];
const fmt=n=>n<0?`−${Math.abs(n)}`:String(n);

const topicTitles={
  'g8-jednacina-dve-nepoznate':L('Jednačina sa dve nepoznate i grafičko rešavanje','Једначина са две непознате и графичко решавање'),
  'g8-metoda-zamene':L('Metoda zamene','Метода замене'),
  'g8-metoda-suprotnih':L('Metoda suprotnih koeficijenata','Метода супротних коефицијената'),
  'g8-slozeni-sistemi':L('Složeni sistemi sa zagradama i razlomcima','Сложени системи са заградама и разломцима'),
  'g8-diskusija-sistema':L('Diskusija broja rešenja sistema','Дискусија броја решења система'),
  'g8-primena-sistema':L('Primena sistema linearnih jednačina','Примена система линеарних једначина')
};

const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});
const CO=(id,level,topic,variants,make)=>({id,level,topic,kind:'coords',variants,make});

const SOL_CHOICES=[
  {value:'Jedinstveno rešenje',label:L('Jedinstveno rešenje (prave se seku)','Јединствено решење (праве се секу)')},
  {value:'Nema rešenja (S = ∅)',label:L('Nema rešenja (paralelne prave)','Нема решења (паралелне праве)')},
  {value:'Beskonačno mnogo rešenja',label:L('Beskonačno mnogo rešenja (poklapaju se)','Бесконачно много решења (поклапају се)')}
];

const templates=[
  /* 1. Jednačina sa dve nepoznate i grafičko (15 varijanti) */
  CO('si1-b-graph','basic','g8-jednacina-dve-nepoznate',[
    [5,1,3,2],
    [7,1,4,3],
    [9,3,6,3],
    [10,2,6,4],
    [8,4,6,2]
  ],v=>({
    prompt:L(`Odredi rešenje sistema (kao uređeni par <b>(x, y)</b>): <b>x + y = ${v[0]}</b> i <b>x − y = ${v[1]}</b>.`,
             `Одреди решење система (као уређени пар <b>(x, y)</b>): <b>x + y = ${v[0]}</b> и <b>x − y = ${v[1]}</b>.`),
    answer:[v[2],v[3]],
    hint:L('Saberi obe jednačine da dobiješ 2x, pa izračunaj y!','Сабери обе једначине да добијеш 2x, па израчунај y!'),
    steps:[L(`2x = ${v[0]+v[1]} ⇒ x = ${v[2]};  y = ${v[0]} − ${v[2]} = ${v[3]} ⇒ (${v[2]}, ${v[3]}).`,`2x = ${v[0]+v[1]} ⇒ x = ${v[2]};  y = ${v[0]} − ${v[2]} = ${v[3]} ⇒ (${v[2]}, ${v[3]}).`)]
  })),
  CO('si1-m-int','medium','g8-jednacina-dve-nepoznate',[
    [2,-1,-1,5,2,3],
    [1,1,-1,5,2,3],
    [2,-2,-1,4,2,2],
    [3,-7,-2,8,3,2],
    [2,-4,-1,5,3,2]
  ],v=>{
    const kx=k=>k===1?'x':k===-1?'−x':`${fmt(k)}x`;
    const eq1=`${kx(v[0])} ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}`;
    const eq2=`${kx(v[2])} + ${v[3]}`;
    return {
      prompt:L(`Odredi tačku preseka <b>(x, y)</b> pravih <b>y = ${eq1}</b> i <b>y = ${eq2}</b>.`,
               `Одреди тачку пресека <b>(x, y)</b> правих <b>y = ${eq1}</b> и <b>y = ${eq2}</b>.`),
      answer:[v[4],v[5]],
      hint:L('Izjednači desne strane jednačina da nađeš x, pa vrati u jednu pravu za y!','Изједначи десне стране једначина да нађеш x, па врати у једну праву за y!'),
      steps:[L(`${eq1} = ${eq2} ⇒ x = ${v[4]}, y = ${v[5]} ⇒ (${v[4]}, ${v[5]}).`,`${eq1} = ${eq2} ⇒ x = ${v[4]}, y = ${v[5]} ⇒ (${v[4]}, ${v[5]}).`)]
    };
  }),
  N('si1-a-param','advanced','g8-jednacina-dve-nepoznate',[
    [3,-2,5,2,4],
    [2,3,4,20,4],
    [4,-1,3,17,5],
    [-2,4,3,2,5],
    [5,-3,2,9,3]
  ],v=>({
    prompt:L(`Odredi parametar <b>a</b> tako da uređeni par <b>(${fmt(v[0])}, ${fmt(v[1])})</b> bude rešenje jednačine <b>a·x + ${v[2]}y = ${v[3]}</b>.`,
             `Одреди параметар <b>a</b> тако да уређени пар <b>(${fmt(v[0])}, ${fmt(v[1])})</b> буде решење једначине <b>a·x + ${v[2]}y = ${v[3]}</b>.`),
    answer:v[4],
    hint:L(`Zameni x = ${fmt(v[0])} i y = ${fmt(v[1])} u jednačinu!`,`Замени x = ${fmt(v[0])} и y = ${fmt(v[1])} у једначину!`),
    steps:[L(`${fmt(v[0])}a + (${fmt(v[2]*v[1])}) = ${v[3]} ⇒ ${fmt(v[0])}a = ${fmt(v[3]-v[2]*v[1])} ⇒ a = ${v[4]}.`,`${fmt(v[0])}a + (${fmt(v[2]*v[1])}) = ${v[3]} ⇒ ${fmt(v[0])}a = ${fmt(v[3]-v[2]*v[1])} ⇒ a = ${v[4]}.`)]
  })),

  /* 2. Metoda zamene (15 varijanti) */
  CO('si2-b-sub','basic','g8-metoda-zamene',[
    [2,-1,3,14,3,5],
    [3,-2,2,13,3,7],
    [1,3,2,12,3,6],
    [3,-5,2,15,4,7],
    [2,1,3,16,3,7]
  ],v=>({
    prompt:L(`Reši metodom zamene (unesi par <b>(x, y)</b>): <b>y = ${v[0]===1?'':v[0]}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b> i <b>${v[2]}x + y = ${v[3]}</b>.`,
             `Реши методом замене (унеси пар <b>(x, y)</b>): <b>y = ${v[0]===1?'':v[0]}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b> и <b>${v[2]}x + y = ${v[3]}</b>.`),
    answer:[v[4],v[5]],
    hint:L('Zameni y iz prve jednačine u drugu i reši po x!','Замени y из прве једначине у другу и реши по x!'),
    steps:[L(`(${v[2]} + ${v[0]})x = ${v[3]-v[1]} ⇒ x = ${v[4]}, y = ${v[5]} ⇒ (${v[4]}, ${v[5]}).`,`(${v[2]} + ${v[0]})x = ${v[3]-v[1]} ⇒ x = ${v[4]}, y = ${v[5]} ⇒ (${v[4]}, ${v[5]}).`)]
  })),
  CO('si2-m-sub','medium','g8-metoda-zamene',[
    [2,1,3,4,13,3,1],
    [-3,11,2,-5,0,5,2],
    [4,-11,5,3,14,1,3],
    [-2,7,3,-1,7,3,2],
    [3,-2,2,5,18,4,2]
  ],v=>{
    const sgnY=k=>k===1?'+ y':k===-1?'− y':(k>0?`+ ${k}y`:`− ${Math.abs(k)}y`);
    return {
      prompt:L(`Reši sistem metodom zamene (unesi <b>(x, y)</b>): <b>x ${v[0]>0?'− '+v[0]:'+ '+Math.abs(v[0])}y = ${fmt(v[1])}</b> i <b>${v[2]}x ${sgnY(v[3])} = ${v[4]}</b>.`,
               `Реши систем методом замене (унеси <b>(x, y)</b>): <b>x ${v[0]>0?'− '+v[0]:'+ '+Math.abs(v[0])}y = ${fmt(v[1])}</b> и <b>${v[2]}x ${sgnY(v[3])} = ${v[4]}</b>.`),
      answer:[v[5],v[6]],
      hint:L('Iz prve jednačine izrazi x preko y, pa u zagradama zameni u drugu!','Из прве једначине изрази x преко y, па у заградама замени у другу!'),
      steps:[L(`Rešenje sistema je x = ${v[5]}, y = ${v[6]} ⇒ (${v[5]}, ${v[6]}).`,`Решење система је x = ${v[5]}, y = ${v[6]} ⇒ (${v[5]}, ${v[6]}).`)]
    };
  }),
  N('si2-a-sum','advanced','g8-metoda-zamene',[
    [2,5,5,3,18,4],
    [3,7,4,2,16,5],
    [2,7,3,2,14,5],
    [4,9,3,2,15,6],
    [3,5,2,5,26,7]
  ],v=>({
    prompt:L(`Reši sistem <b>${v[0]}x − y = ${v[1]}</b> i <b>${v[2]}x + ${v[3]}y = ${v[4]}</b>, pa izračunaj zbir <b>x + y</b>.`,
             `Реши систем <b>${v[0]}x − y = ${v[1]}</b> и <b>${v[2]}x + ${v[3]}y = ${v[4]}</b>, па израчунај збир <b>x + y</b>.`),
    answer:v[5],
    hint:L(`Iz prve jednačine je y = ${v[0]}x − ${v[1]}; zameni u drugu i nađi x + y!`,`Из прве једначине је y = ${v[0]}x − ${v[1]}; замени у другу и нађи x + y!`),
    steps:[L(`(${v[2]} + ${v[3]*v[0]})x = ${v[4] + v[3]*v[1]} ⇒ x = ${(v[4]+v[3]*v[1])/(v[2]+v[3]*v[0])}, y = ${v[5]-(v[4]+v[3]*v[1])/(v[2]+v[3]*v[0])} ⇒ x + y = ${v[5]}.`,`(${v[2]} + ${v[3]*v[0]})x = ${v[4] + v[3]*v[1]} ⇒ x = ${(v[4]+v[3]*v[1])/(v[2]+v[3]*v[0])}, y = ${v[5]-(v[4]+v[3]*v[1])/(v[2]+v[3]*v[0])} ⇒ x + y = ${v[5]}.`)]
  })),

  /* 3. Metoda suprotnih koeficijenata (15 varijanti) */
  CO('si3-b-opp','basic','g8-metoda-suprotnih',[
    [3,2,13,5,11,3,2],
    [2,3,12,5,9,3,2],
    [4,1,13,3,8,3,1],
    [3,2,18,5,14,4,3],
    [2,1,9,3,11,4,1]
  ],v=>({
    prompt:L(`Reši metodom suprotnih koeficijenata (unesi <b>(x, y)</b>): <b>${v[0]}x + ${v[1]===1?'':v[1]}y = ${v[2]}</b> i <b>${v[3]}x − ${v[1]===1?'':v[1]}y = ${v[4]}</b>.`,
             `Реши методом супротних коефицијената (унеси <b>(x, y)</b>): <b>${v[0]}x + ${v[1]===1?'':v[1]}y = ${v[2]}</b> и <b>${v[3]}x − ${v[1]===1?'':v[1]}y = ${v[4]}</b>.`),
    answer:[v[5],v[6]],
    hint:L('Saberi obe jednačine da se y odmah potire!','Сабери обе једначине да се y одмах потире!'),
    steps:[L(`${v[0]+v[3]}x = ${v[2]+v[4]} ⇒ x = ${v[5]}, y = ${v[6]} ⇒ (${v[5]}, ${v[6]}).`,`${v[0]+v[3]}x = ${v[2]+v[4]} ⇒ x = ${v[5]}, y = ${v[6]} ⇒ (${v[5]}, ${v[6]}).`)]
  })),
  CO('si3-m-mul1','medium','g8-metoda-suprotnih',[
    [2,3,12,4,10,3,2],
    [3,2,16,5,18,4,2],
    [2,3,11,5,19,4,1],
    [4,2,22,3,14,5,1],
    [3,4,23,2,8,5,2]
  ],v=>({
    prompt:L(`Reši sistem (unesi <b>(x, y)</b>): <b>${v[0]}x + ${v[1]}y = ${v[2]}</b> i <b>${v[3]}x − y = ${v[4]}</b>.`,
             `Реши систем (унеси <b>(x, y)</b>): <b>${v[0]}x + ${v[1]}y = ${v[2]}</b> и <b>${v[3]}x − y = ${v[4]}</b>.`),
    answer:[v[5],v[6]],
    hint:L(`Pomnoži drugu jednačinu sa ${v[1]} da dobiješ −${v[1]}y, pa saberi!`,`Помножи другу једначину са ${v[1]} да добијеш −${v[1]}y, па сабери!`),
    steps:[L(`(${v[0]} + ${v[1]*v[3]})x = ${v[2] + v[1]*v[4]} ⇒ x = ${v[5]}, y = ${v[6]} ⇒ (${v[5]}, ${v[6]}).`,`(${v[0]} + ${v[1]*v[3]})x = ${v[2] + v[1]*v[4]} ⇒ x = ${v[5]}, y = ${v[6]} ⇒ (${v[5]}, ${v[6]}).`)]
  })),
  CO('si3-a-mul2','advanced','g8-metoda-suprotnih',[
    [3,4,18,2,5,19,2,3],
    [4,3,10,3,5,13,1,2],
    [3,2,19,2,3,16,5,2],
    [5,2,16,3,4,18,2,3],
    [2,3,17,3,2,18,4,3]
  ],v=>({
    prompt:L(`Reši sistem (unesi <b>(x, y)</b>): <b>${v[0]}x + ${v[1]}y = ${v[2]}</b> i <b>${v[3]}x + ${v[4]}y = ${v[5]}</b>.`,
             `Реши систем (унеси <b>(x, y)</b>): <b>${v[0]}x + ${v[1]}y = ${v[2]}</b> и <b>${v[3]}x + ${v[4]}y = ${v[5]}</b>.`),
    answer:[v[6],v[7]],
    hint:L(`Pomnoži prvu sa ${v[3]}, a drugu sa −${v[0]} da eliminišeš x!`,`Помножи прву са ${v[3]}, а другу са −${v[0]} да елиминишеш x!`),
    steps:[L(`Eliminacijom x dobijamo y = ${v[7]}, zatim x = ${v[6]} ⇒ (${v[6]}, ${v[7]}).`,`Елиминацијом x добијамо y = ${v[7]}, затим x = ${v[6]} ⇒ (${v[6]}, ${v[7]}).`)]
  })),

  /* 4. Složeni sistemi sa zagradama i razlomcima (15 varijanti) */
  CO('si4-b-frac','basic','g8-slozeni-sistemi',[
    [2,2,4,2,4,1,4,4],
    [2,3,5,4,6,0.5,6,6],
    [3,2,4,6,4,0,6,4],
    [2,2,5,2,2,1,6,4],
    [3,3,4,3,6,1,6,6]
  ],v=>({
    prompt:L(`Reši sistem sa razlomcima (unesi <b>(x, y)</b>): <b>x/${v[0]} + y/${v[1]} = ${v[2]}</b> i <b>x/${v[3]} − y/${v[4]} = ${String(v[5]).replace('.',',')}</b>.`,
             `Реши систем са разломцима (унеси <b>(x, y)</b>): <b>x/${v[0]} + y/${v[1]} = ${v[2]}</b> и <b>x/${v[3]} − y/${v[4]} = ${String(v[5]).replace('.',',')}</b>.`),
    answer:[v[6],v[7]],
    hint:L('Svaku jednačinu prvo pomnoži njenim NZS da nestanu razlomci!','Сваку једначину прво помножи њеним НЗС да нестану разломци!'),
    steps:[L(`Nakon oslobađanja od razlomaka i rešavanja dobijamo (${v[6]}, ${v[7]}).`,`Након ослобађања од разломака и решавања добијамо (${v[6]}, ${v[7]}).`)]
  })),
  CO('si4-m-brack','medium','g8-slozeni-sistemi',[
    ['2(x − 1) + y = 7','x + 3(y − 1) = 9',3,3],
    ['3(x + 1) − 2(y − 2) = 12','2(x − 1) + (y + 3) = 9',3,2],
    ['2(x + 1) − 3(y − 1) = 4','3(x − 2) + 2(y + 1) = 14',4,3],
    ['2(x + 2) + (y − 1) = 11','3(x − 1) − (y + 2) = 2',3,2],
    ['4(x − 1) + 2(y + 1) = 14','2(x + 1) − (y − 2) = 8',3,2]
  ],v=>({
    prompt:L(`Sredi jednačine i reši sistem (unesi <b>(x, y)</b>): <b>${v[0]}</b> i <b>${v[1]}</b>.`,
             `Среди једначине и реши систем (унеси <b>(x, y)</b>): <b>${v[0]}</b> и <b>${v[1]}</b>.`),
    answer:[v[2],v[3]],
    hint:L('Prvo se oslobodi zagrada i svedi obe jednačine na oblik ax + by = c!','Прво се ослободи заграда и сведи обе једначине на облик ax + by = c!'),
    steps:[L(`Nakon sređivanja i rešavanja dobijamo x = ${v[2]}, y = ${v[3]} ⇒ (${v[2]}, ${v[3]}).`,`Након сређивања и решавања добијамо x = ${v[2]}, y = ${v[3]} ⇒ (${v[2]}, ${v[3]}).`)]
  })),
  N('si4-a-sum','advanced','g8-slozeni-sistemi',[
    ['(x + 1)/2 + (y − 1)/3 = 3','(x + 1)/4 − (y − 2)/2 = 0',7],
    ['(2x − 1)/3 + (y + 1)/2 = 3','(x + 2)/4 − (y − 1)/2 = 0',5],
    ['(x + 2)/2 + (y − 1)/2 = 5','(x − 1)/3 − (y − 2)/3 = 0',9],
    ['(x + 1)/3 + (y + 2)/2 = 5','(x − 2)/2 − (y − 2)/4 = 1',9],
    ['(x + 3)/2 + (y − 2)/3 = 5','(x − 1)/2 − (y − 2)/3 = 1',10]
  ],v=>({
    prompt:L(`Reši složeni sistem <b>${v[0]}</b> i <b>${v[1]}</b>, pa izračunaj zbir <b>x + y</b>.`,
             `Реши сложени систем <b>${v[0]}</b> и <b>${v[1]}</b>, па израчунај збир <b>x + y</b>.`),
    answer:v[2],
    hint:L('Pomnoži svaku jednačinu sa NZS imenilaca (pazi na minus ispred razlomačke crte!), reši sistem i saberi x + y!','Помножи сваку једначину са НЗС именилаца (пази на минус испред разломачке црте!), реши систем и сабери x + y!'),
    steps:[L(`Posle množenja sa NZS i rešavanja sistema dobijamo x + y = ${v[2]}.`,`После множења са НЗС и решавања система добијамо x + y = ${v[2]}.`)]
  })),

  /* 5. Diskusija sistema (15 varijanti) */
  C('si5-b-disc','basic','g8-diskusija-sistema',[
    ['2x + 3y = 5','4x + 6y = 10','Beskonačno mnogo rešenja','2/4 = 3/6 = 5/10 = 1/2 ⇒ beskonačno mnogo rešenja.','2/4 = 3/6 = 5/10 = 1/2 ⇒ бесконачно много решења.'],
    ['2x + 3y = 5','4x + 6y = 7','Nema rešenja (S = ∅)','2/4 = 3/6 ≠ 5/7 ⇒ nema rešenja (paralelne prave).','2/4 = 3/6 ≠ 5/7 ⇒ нема решења (паралелне праве).'],
    ['2x + 3y = 5','4x − 6y = 10','Jedinstveno rešenje','2/4 ≠ 3/(−6) ⇒ jedinstveno rešenje (prave se seku).','2/4 ≠ 3/(−6) ⇒ јединствено решење (праве се секу).'],
    ['x − 3y = 4','2x − 6y = 8','Beskonačno mnogo rešenja','1/2 = (−3)/(−6) = 4/8 ⇒ beskonačno mnogo rešenja.','1/2 = (−3)/(−6) = 4/8 ⇒ бесконачно много решења.'],
    ['3x + y = 5','6x + 2y = 9','Nema rešenja (S = ∅)','3/6 = 1/2 ≠ 5/9 ⇒ nema rešenja (S = ∅).','3/6 = 1/2 ≠ 5/9 ⇒ нема решења (S = ∅).']
  ],v=>({
    prompt:L(`Odredi broj rešenja sistema bez rešavanja: <b>${v[0]}</b> i <b>${v[1]}</b>.`,
             `Одреди број решења система без решавања: <b>${v[0]}</b> и <b>${v[1]}</b>.`),
    answer:v[2],
    choices:SOL_CHOICES,
    hint:L('Uporedi razmere a₁/a₂, b₁/b₂ i c₁/c₂!','Упореди размере a₁/a₂, b₁/b₂ и c₁/c₂!'),
    steps:[L(v[3],v[4])]
  })),
  N('si5-m-none','medium','g8-diskusija-sistema',[
    [3,2,7,6,10,4],
    [2,3,5,4,7,6],
    [4,-2,6,2,5,-1],
    [3,-1,4,6,10,-2],
    [2,5,8,6,11,15]
  ],v=>{
    const sgnY=k=>k===1?'+ y':k===-1?'− y':(k>0?`+ ${k}y`:`− ${Math.abs(k)}y`);
    return {
      prompt:L(`Odredi parametar <b>m</b> tako da sistem <b>${v[0]}x ${sgnY(v[1])} = ${v[2]}</b> i <b>${v[3]}x + m·y = ${v[4]}</b> <b>NEMA REŠENJA</b>.`,
               `Одреди параметар <b>m</b> тако да систем <b>${v[0]}x ${sgnY(v[1])} = ${v[2]}</b> и <b>${v[3]}x + m·y = ${v[4]}</b> <b>НЕМА РЕШЕЊА</b>.`),
      answer:v[5],
      hint:L('Za nemoguć sistem mora važiti a₁/a₂ = b₁/b₂ (a c₁/c₂ je različito)!','За немогућ систем мора важити a₁/a₂ = b₁/b₂ (а c₁/c₂ је различито)!'),
      steps:[L(`${v[0]}/${v[3]} = ${fmt(v[1])}/m ⇒ m = ${fmt(v[5])}.`,`${v[0]}/${v[3]} = ${fmt(v[1])}/m ⇒ m = ${fmt(v[5])}.`)]
    };
  }),
  N('si5-a-inf','advanced','g8-diskusija-sistema',[
    [2,-3,5,9,-6],
    [3,-1,4,3,-9],
    [4,2,6,-6,-12],
    [2,5,7,10,4],
    [3,4,5,12,9]
  ],v=>{
    const sgnY=k=>k===1?'+ y':k===-1?'− y':(k>0?`+ ${k}y`:`− ${Math.abs(k)}y`);
    const denStr=v[3]<0?`(${fmt(v[3])})`:String(v[3]);
    return {
      prompt:L(`Odredi parametar <b>m</b> tako da sistem <b>${v[0]}x ${sgnY(v[1])} = ${v[2]}</b> i <b>m·x ${sgnY(v[3])} = ${fmt((v[2]*v[3])/v[1])}</b> ima <b>BESKONAČNO MNOGO REŠENJA</b>.`,
               `Одреди параметар <b>m</b> тако да систем <b>${v[0]}x ${sgnY(v[1])} = ${v[2]}</b> и <b>m·x ${sgnY(v[3])} = ${fmt((v[2]*v[3])/v[1])}</b> има <b>БЕСКОНАЧНО МНОГО РЕШЕЊА</b>.`),
      answer:v[4],
      hint:L('Postavi a₁/m = b₁/b₂ = c₁/c₂ i reši po m!','Постави a₁/m = b₁/b₂ = c₁/c₂ и реши по m!'),
      steps:[L(`${v[0]}/m = ${fmt(v[1])}/${denStr} ⇒ m = ${fmt(v[4])}.`,`${v[0]}/m = ${fmt(v[1])}/${denStr} ⇒ m = ${fmt(v[4])}.`)]
    };
  }),

  /* 6. Primena sistema u tekstualnim zadacima (15 varijanti) */
  N('si6-b-nums','basic','g8-primena-sistema',[
    [48,14,31],
    [35,9,22],
    [52,12,32],
    [60,18,39],
    [44,10,27]
  ],v=>({
    prompt:L(`Zbir dva broja je <b>${v[0]}</b>, a njihova razlika je <b>${v[1]}</b>. Izračunaj <b>veći</b> od ta dva broja.`,
             `Збир два броја је <b>${v[0]}</b>, а њихова разлика је <b>${v[1]}</b>. Израчунај <b>већи</b> од та два броја.`),
    answer:v[2],
    hint:L('Postavi x + y = zbir i x − y = razlika, pa saberi jednačine: 2x = zbir + razlika!','Постави x + y = збир и x − y = разлика, па сабери једначине: 2x = збир + разлика!'),
    steps:[L(`2x = ${v[0]} + ${v[1]} = ${v[0]+v[1]} ⇒ x = ${v[2]}.`,`2x = ${v[0]} + ${v[1]} = ${v[0]+v[1]} ⇒ x = ${v[2]}.`)]
  })),
  N('si6-m-boat','medium','g8-primena-sistema',[
    [2,44,3,42,18],
    [3,78,4,64,21],
    [2,48,3,48,20],
    [2,52,2,36,22],
    [4,88,3,48,19]
  ],v=>({
    prompt:L(`Čamac niz reku za <b>${v[0]} h</b> pređe <b>${v[1]} km</b>, a uz reku za <b>${v[2]} h</b> pređe <b>${v[3]} km</b>. Izračunaj sopstvenu brzinu čamca <b>v</b> (u km/h).`,
             `Чамац низ реку за <b>${v[0]} h</b> пређе <b>${v[1]} km</b>, а уз реку за <b>${v[2]} h</b> пређе <b>${v[3]} km</b>. Израчунај сопствену брзину чамца <b>v</b> (у km/h).`),
    answer:v[4],
    hint:L(`v + r = ${v[1]}/${v[0]} i v − r = ${v[3]}/${v[2]} ⇒ saberi jednačine da nađeš 2v!`,`v + r = ${v[1]}/${v[0]} и v − r = ${v[3]}/${v[2]} ⇒ сабери једначине да нађеш 2v!`),
    steps:[L(`v + r = ${v[1]/v[0]}, v − r = ${v[3]/v[2]} ⇒ 2v = ${v[1]/v[0]+v[3]/v[2]} ⇒ v = ${v[4]} km/h.`,`v + r = ${v[1]/v[0]}, v − r = ${v[3]/v[2]} ⇒ 2v = ${v[1]/v[0]+v[3]/v[2]} ⇒ v = ${v[4]} km/h.`)]
  })),
  N('si6-a-dig','advanced','g8-primena-sistema',[
    [11,27,47],
    [12,18,57],
    [10,36,37],
    [13,9,67],
    [9,45,27]
  ],v=>({
    prompt:L(`Zbir cifara dvocifrenog broja je <b>${v[0]}</b>. Ako mu ciframa zamenimo mesta, dobijamo broj za <b>${v[1]} veći</b> od početnog. Koji je to dvocifreni broj?`,
             `Збир цифара двоцифреног броја је <b>${v[0]}</b>. Ако му цифрама заменимо места, добијамо број за <b>${v[1]} већи</b> од почетног. Који је то двоцифрени број?`),
    answer:v[2],
    hint:L(`x + y = ${v[0]} i (10y + x) − (10x + y) = ${v[1]} ⇒ y − x = ${v[1]/9}!`,`x + y = ${v[0]} и (10y + x) − (10x + y) = ${v[1]} ⇒ y − x = ${v[1]/9}!`),
    steps:[L(`x + y = ${v[0]} i y − x = ${v[1]/9} ⇒ 2y = ${v[0]+v[1]/9} ⇒ y = ${(v[0]+v[1]/9)/2}, x = ${v[0]-(v[0]+v[1]/9)/2} ⇒ broj je ${v[2]}.`,`x + y = ${v[0]} и y − x = ${v[1]/9} ⇒ 2y = ${v[0]+v[1]/9} ⇒ y = ${(v[0]+v[1]/9)/2}, x = ${v[0]-(v[0]+v[1]/9)/2} ⇒ број је ${v[2]}.`)]
  }))
];

function build(t,vi){
  const d=t.make(t.variants[vi]);
  return {
    key:`${t.id}:${vi}`,
    id:t.id,
    topic:t.topic,
    topicTitle:topicTitles[t.topic],
    level:t.level,
    kind:t.kind,
    prompt:d.prompt,
    answer:d.answer,
    choices:d.choices,
    hint:d.hint,
    steps:d.steps
  };
}

function validate(q){
  if(!q||!q.prompt||!q.hint||!Array.isArray(q.steps)||!q.steps.length)return false;
  if(q.kind==='number')return Number.isFinite(q.answer);
  if(q.kind==='coords')return Array.isArray(q.answer)&&q.answer.length===2&&q.answer.every(Number.isFinite);
  if(q.kind==='choice')return Array.isArray(q.choices)&&q.choices.length>=3&&q.choices.some(c=>c.value===q.answer);
  return true;
}

G8.registerAreaModule('sistemi',{
  practice:{
    id:'sistemi',
    grade:8,
    area:'sistemi',
    title:L('Pametno vežbanje — Sistemi linearnih jednačina (8. razred)','Паметно вежбање — Системи линеарних једначина (8. разред)'),
    topics:topicTitles,
    topicTitles,
    testId:'g8-test-sistemi',
    templates,
    build,
    validate
  }
});
})();
