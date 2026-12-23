(function(){
const G8=window.MatematikONG8Catalog;
if(!G8)return;
const L=(lat,cyrl)=>[lat,cyrl];
const fmt=n=>n<0?`−${Math.abs(n)}`:String(n);

const topicTitles={
  'g8-linearne-jednacine':L('Linearne jednačine i diskusija','Линеарне једначине и дискусија'),
  'g8-linearne-nejednacine':L('Linearne nejednačine i intervali','Линеарне неједначине и интервали'),
  'g8-tekstualni-zadaci-jednacine':L('Tekstualni zadaci sa jednačinama','Текстуални задаци са једначинама'),
  'g8-pojam-funkcije':L('Pojam funkcije i vrednost f(x)','Појам функције и вредност f(x)'),
  'g8-linearna-funkcija':L('Linearna funkcija y = kx + n','Линеарна функција y = kx + n'),
  'g8-grafik-nula-znak':L('Grafik, nula i znak funkcije','График, нула и знак функције'),
  'g8-tok-paralelne-prave':L('Tok funkcije i paralelne prave','Ток функције и паралелне праве'),
  'g8-primena-linearne-funkcije':L('Primena linearne funkcije u praksi','Примена линеарне функције у пракси')
};

const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});

const DISC_CHOICES=[
  {value:'Jedinstveno rešenje',label:L('Jedinstveno rešenje (a ≠ 0)','Јединствено решење (a ≠ 0)')},
  {value:'Beskonačno mnogo rešenja',label:L('Beskonačno mnogo rešenja (0·x = 0)','Бесконачно много решења (0·x = 0)')},
  {value:'Nema rešenja (S = ∅)',label:L('Nema rešenja (0·x = b ≠ 0)','Нема решења (0·x = b ≠ 0)')}
];

const TOK_CHOICES=[
  {value:'Rastuća',label:L('Rastuća (k > 0)','Растућа (k > 0)')},
  {value:'Opadajuća',label:L('Opadajuća (k < 0)','Опадајућа (k < 0)')},
  {value:'Konstantna',label:L('Konstantna (k = 0)','Константна (k = 0)')}
];

const POS_CHOICES=[
  {value:'Paralelne',label:L('Paralelne (k₁ = k₂, n₁ ≠ n₂)','Паралелне (k₁ = k₂, n₁ ≠ n₂)')},
  {value:'Poklapaju se',label:L('Poklapaju se (k₁ = k₂, n₁ = n₂)','Поклапају се (k₁ = k₂, n₁ = n₂)')},
  {value:'Seku se u jednoj tački',label:L('Seku se u jednoj tački (k₁ ≠ k₂)','Секу се у једној тачки (k₁ ≠ k₂)')}
];

const templates=[
  /* 1. Linearne jednačine i diskusija (15 varijanti) */
  N('lf1-b-eq','basic','g8-linearne-jednacine',[
    [5,9,2,6,5],
    [4,3,2,9,6],
    [7,11,3,13,6],
    [6,4,2,12,4],
    [5,7,3,1,4]
  ],v=>({
    prompt:L(`Reši linearnu jednačinu: <b>${v[0]}x − ${v[1]} = ${v[2]}x + ${v[3]}</b>.`,
             `Реши линеарну једначину: <b>${v[0]}x − ${v[1]} = ${v[2]}x + ${v[3]}</b>.`),
    answer:v[4],
    hint:L('Prebaci članove sa x na levu, a brojeve na desnu stranu sa promenom znaka!','Пребаци чланове са x на леву, а бројеве на десну страну са променом знака!'),
    steps:[L(`(${v[0]} − ${v[2]})x = ${v[3]} + ${v[1]} ⇒ ${v[0]-v[2]}x = ${v[3]+v[1]} ⇒ x = ${v[4]}.`,`(${v[0]} − ${v[2]})x = ${v[3]} + ${v[1]} ⇒ ${v[0]-v[2]}x = ${v[3]+v[1]} ⇒ x = ${v[4]}.`)]
  })),
  N('lf1-m-brack','medium','g8-linearne-jednacine',[
    [3,2,5,2,4,13,5],
    [4,1,3,2,1,10,10],
    [2,3,4,1,2,14,4],
    [3,2,1,2,3,15,3],
    [5,1,2,2,1,13,7]
  ],v=>{
    const bx=v[1]===1?'x':`${v[1]}x`;
    const dStr=v[3]===1?'':String(v[3]);
    return {
      prompt:L(`Reši jednačinu sa zagradama: <b>${v[0]}(${bx} − ${v[2]}) − ${dStr}(x − ${v[4]}) = ${v[5]}</b>.`,
               `Реши једначину са заградама: <b>${v[0]}(${bx} − ${v[2]}) − ${dStr}(x − ${v[4]}) = ${v[5]}</b>.`),
      answer:v[6],
      hint:L('Prvo se oslobodi zagrada (pazi na minus · minus = plus!), pa sredi koeficijent uz x!','Прво се ослободи заграда (пази на минус · минус = плус!), па среди коефицијент уз x!'),
      steps:[L(`${v[0]*v[1]}x − ${v[0]*v[2]} − ${v[3]===1?'':v[3]}x + ${v[3]*v[4]} = ${v[5]} ⇒ ${v[0]*v[1]-v[3]}x = ${v[5]+v[0]*v[2]-v[3]*v[4]} ⇒ x = ${v[6]}.`,`${v[0]*v[1]}x − ${v[0]*v[2]} − ${v[3]===1?'':v[3]}x + ${v[3]*v[4]} = ${v[5]} ⇒ ${v[0]*v[1]-v[3]}x = ${v[5]+v[0]*v[2]-v[3]*v[4]} ⇒ x = ${v[6]}.`)]
    };
  }),
  C('lf1-a-disc','advanced','g8-linearne-jednacine',[
    ['2(x + 3) − 5 = 2x + 1','Beskonačno mnogo rešenja','2x + 1 = 2x + 1 ⇒ 0 · x = 0 ⇒ beskonačno mnogo rešenja (x ∈ R).','2x + 1 = 2x + 1 ⇒ 0 · x = 0 ⇒ бесконачно много решења (x ∈ R).'],
    ['3(x − 1) = 3x + 4','Nema rešenja (S = ∅)','3x − 3 = 3x + 4 ⇒ 0 · x = 7 ⇒ nema rešenja (S = ∅).','3x − 3 = 3x + 4 ⇒ 0 · x = 7 ⇒ нема решења (S = ∅).'],
    ['5(x − 2) + 10 = 5x','Beskonačno mnogo rešenja','5x − 10 + 10 = 5x ⇒ 0 · x = 0 ⇒ beskonačno mnogo rešenja.','5x − 10 + 10 = 5x ⇒ 0 · x = 0 ⇒ бесконачно много решења.'],
    ['4x − 7 = 2x + 9','Jedinstveno rešenje','2x = 16 ⇒ x = 8 (jedinstveno rešenje).','2x = 16 ⇒ x = 8 (јединствено решење).'],
    ['2(3x + 1) − 6x = 5','Nema rešenja (S = ∅)','6x + 2 − 6x = 5 ⇒ 0 · x = 3 ⇒ nema rešenja (S = ∅).','6x + 2 − 6x = 5 ⇒ 0 · x = 3 ⇒ нема решења (S = ∅).']
  ],v=>({
    prompt:L(`Odredi broj rešenja jednačine: <b>${v[0]}</b>.`,
             `Одреди број решења једначине: <b>${v[0]}</b>.`),
    answer:v[1],
    choices:DISC_CHOICES,
    hint:L('Svedi jednačinu na oblik a · x = b i primeni pravilo diskusije!','Сведи једначину на облик a · x = b и примени правило дискусије!'),
    steps:[L(v[2],v[3])]
  })),

  /* 2. Linearne nejednačine i intervali (15 varijanti) */
  N('lf2-b-max','basic','g8-linearne-nejednacine',[
    [3,5,20,5],
    [2,7,19,6],
    [4,3,23,5],
    [5,2,32,6],
    [3,4,25,7]
  ],v=>({
    prompt:L(`Odredi <b>najveći ceo broj x</b> koji zadovoljava nejednačinu: <b>${v[0]}x + ${v[1]} ≤ ${v[2]}</b>.`,
             `Одреди <b>највећи цео број x</b> који задовољава неједначину: <b>${v[0]}x + ${v[1]} ≤ ${v[2]}</b>.`),
    answer:v[3],
    hint:L('Prebaci slobodan član desno i podeli sa pozitivnim koeficijentom; znak ≤ uključuje granicu!','Пребаци слободан члан десно и подели са позитивним коефицијентом; знак ≤ укључује границу!'),
    steps:[L(`${v[0]}x ≤ ${v[2]-v[1]} ⇒ x ≤ ${v[3]} ⇒ najveći ceo broj je ${v[3]}.`,`${v[0]}x ≤ ${v[2]-v[1]} ⇒ x ≤ ${v[3]} ⇒ највећи цео број је ${v[3]}.`)]
  })),
  N('lf2-m-neg','medium','g8-linearne-nejednacine',[
    [4,3,19,-5],
    [7,2,15,-4],
    [5,4,21,-4],
    [6,3,18,-4],
    [10,5,25,-3]
  ],v=>({
    prompt:L(`Odredi <b>najveći ceo broj x</b> koji zadovoljava nejednačinu: <b>${v[0]} − ${v[1]}x ≥ ${v[2]}</b>.`,
             `Одреди <b>највећи цео број x</b> који задовољава неједначину: <b>${v[0]} − ${v[1]}x ≥ ${v[2]}</b>.`),
    answer:v[3],
    hint:L('Pazi! Pri deljenju negativnim brojem OKRENI znak ≥ u ≤!','Пази! При дељењу негативним бројем ОКРЕНИ знак ≥ у ≤!'),
    steps:[L(`−${v[1]}x ≥ ${v[2]-v[0]} ⇒ x ≤ ${fmt(v[3])} ⇒ najveći ceo broj je ${fmt(v[3])}.`,`−${v[1]}x ≥ ${v[2]-v[0]} ⇒ x ≤ ${fmt(v[3])} ⇒ највећи цео број је ${fmt(v[3])}.`)]
  })),
  N('lf2-a-dbl','advanced','g8-linearne-nejednacine',[
    [-3,2,1,5],
    [-1,2,3,5],
    [-5,3,1,10],
    [-2,2,2,8],
    [-4,3,2,11]
  ],v=>{
    const lNum=v[0]+v[2], rNum=v[3]+v[2], a=v[1];
    const cnt=Math.floor(rNum/a) - Math.floor(lNum/a);
    const fmtFracNum=(n,d)=>n%d===0?fmt(n/d):`${fmt(n)}/${d}`;
    const plLat=cnt>=5?'celih brojeva':'cela broja';
    const plCyr=cnt>=5?'целих бројева':'цела броја';
    return {
      prompt:L(`Koliko <b>celih brojeva</b> pripada skupu rešenja dvojne nejednačine <b>${fmt(v[0])} &lt; ${v[1]}x − ${v[2]} ≤ ${v[3]}</b>?`,
               `Колико <b>целих бројева</b> припада скупу решења двојне неједначине <b>${fmt(v[0])} &lt; ${v[1]}x − ${v[2]} ≤ ${v[3]}</b>?`),
      answer:cnt,
      hint:L(`Dodaj +${v[2]} na sve tri strane, zatim podeli sa ${v[1]}, pa prebroj cele brojeve (leva granica ne ulazi, desna ulazi)!`,`Додај +${v[2]} на све три стране, затим подели са ${v[1]}, па преброј целе бројеве (лева граница не улази, десна улази)!`),
      steps:[L(`${fmt(lNum)} < ${a}x ≤ ${rNum} ⇒ ${fmtFracNum(lNum,a)} < x ≤ ${fmtFracNum(rNum,a)} ⇒ ukupno ${cnt} ${plLat}.`,`${fmt(lNum)} < ${a}x ≤ ${rNum} ⇒ ${fmtFracNum(lNum,a)} < x ≤ ${fmtFracNum(rNum,a)} ⇒ укупно ${cnt} ${plCyr}.`)]
    };
  }),

  /* 3. Tekstualni zadaci (15 varijanti) */
  N('lf3-b-age','basic','g8-tekstualni-zadaci-jednacine',[
    [42,12,3,3],
    [38,10,3,4],
    [40,8,3,8],
    [44,14,2,16],
    [35,5,4,5]
  ],v=>({
    prompt:L(`Roditelj ima <b>${v[0]}</b> godina, a dete <b>${v[1]}</b> godina. Za koliko godina će roditelj biti tačno <b>${v[2]} puta</b> stariji od deteta?`,
             `Родитељ има <b>${v[0]}</b> година, а дете <b>${v[1]}</b> година. За колико година ће родитељ бити тачно <b>${v[2]} пута</b> старији од детета?`),
    answer:v[3],
    hint:L(`Za x godina oboje su stariji za x: ${v[0]} + x = ${v[2]}(${v[1]} + x)!`,`За x година обоје су старији за x: ${v[0]} + x = ${v[2]}(${v[1]} + x)!`),
    steps:[L(`${v[0]} + x = ${v[2]*v[1]} + ${v[2]}x ⇒ ${v[2]-1===1?'':v[2]-1}x = ${v[0]-v[2]*v[1]} ⇒ x = ${v[3]} god.`,`${v[0]} + x = ${v[2]*v[1]} + ${v[2]}x ⇒ ${v[2]-1===1?'':v[2]-1}x = ${v[0]-v[2]*v[1]} ⇒ x = ${v[3]} год.`)]
  })),
  N('lf3-m-meet','medium','g8-tekstualni-zadaci-jednacine',[
    [360,70,50,3],
    [420,80,60,3],
    [300,65,55,2.5],
    [450,90,60,3],
    [220,60,50,2]
  ],v=>({
    prompt:L(`Dva automobila kreću istovremeno u susret iz gradova udaljenih <b>${v[0]} km</b> brzinama <b>${v[1]} km/h</b> i <b>${v[2]} km/h</b>. Posle koliko sati će se sresti?`,
             `Два аутомобила крећу истовремено у сусрет из градова удаљених <b>${v[0]} km</b> брзинама <b>${v[1]} km/h</b> и <b>${v[2]} km/h</b>. После колико сати ће се срести?`),
    answer:v[3],
    hint:L('Zbir pređenih puteva jednak je rastojanju: (v₁ + v₂) · t = s!','Збир пређених путева једнак је растојању: (v₁ + v₂) · t = s!'),
    steps:[L(`(${v[1]} + ${v[2]}) · t = ${v[0]} ⇒ ${v[1]+v[2]}t = ${v[0]} ⇒ t = ${String(v[3]).replace('.',',')} h.`,`(${v[1]} + ${v[2]}) · t = ${v[0]} ⇒ ${v[1]+v[2]}t = ${v[0]} ⇒ t = ${String(v[3]).replace('.',',')} h.`)]
  })),
  N('lf3-a-pct','advanced','g8-tekstualni-zadaci-jednacine',[
    [20,10,5400,5000],
    [25,20,6000,6000],
    [10,20,4400,5000],
    [20,25,3600,4000],
    [50,20,7200,6000]
  ],v=>({
    prompt:L(`Cena proizvoda je prvo uvećana za <b>${v[0]}%</b>, a zatim snižena za <b>${v[1]}%</b> i sada iznosi <b>${v[2]} dinara</b>. Kolika je bila početna cena (u dinarima)?`,
             `Цена производа је прво увећана за <b>${v[0]}%</b>, а затим снижена за <b>${v[1]}%</b> и сада износи <b>${v[2]} динара</b>. Колика је била почетна цена (у динарима)?`),
    answer:v[3],
    hint:L(`Pomnoži početnu cenu x sa (1 + ${v[0]}/100) · (1 − ${v[1]}/100) = ${v[2]}!`,`Помножи почетну цену x са (1 + ${v[0]}/100) · (1 − ${v[1]}/100) = ${v[2]}!`),
    steps:[L(`${String(Math.round((100+v[0])*(100-v[1]))/10000).replace('.',',')} · x = ${v[2]} ⇒ x = ${v[3]} din.`,`${String(Math.round((100+v[0])*(100-v[1]))/10000).replace('.',',')} · x = ${v[2]} ⇒ x = ${v[3]} дин.`)]
  })),

  /* 4. Pojam funkcije (15 varijanti) */
  N('lf4-b-val','basic','g8-pojam-funkcije',[
    [3,-5,4,7],
    [2,7,-4,-1],
    [-2,3,-3,9],
    [4,-3,-2,-11],
    [-3,5,4,-7]
  ],v=>({
    prompt:L(`Data je funkcija <b>f(x) = ${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b>. Izračunaj vrednost <b>f(${fmt(v[2])})</b>.`,
             `Дата је функција <b>f(x) = ${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b>. Израчунај вредност <b>f(${fmt(v[2])})</b>.`),
    answer:v[3],
    hint:L(`Zameni x brojem ${fmt(v[2])} i izračunaj vrednost izraza!`,`Замени x бројем ${fmt(v[2])} и израчунај вредност израза!`),
    steps:[L(`f(${fmt(v[2])}) = ${fmt(v[0])} · (${fmt(v[2])}) ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])} = ${fmt(v[3])}.`,`f(${fmt(v[2])}) = ${fmt(v[0])} · (${fmt(v[2])}) ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])} = ${fmt(v[3])}.`)]
  })),
  N('lf4-m-inv','medium','g8-pojam-funkcije',[
    [3,-5,10,5],
    [5,-3,17,4],
    [-2,3,9,-3],
    [4,1,-11,-3],
    [-3,7,-8,5]
  ],v=>({
    prompt:L(`Za funkciju <b>f(x) = ${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b> odredi argument <b>x</b> za koji je <b>f(x) = ${fmt(v[2])}</b>.`,
             `За функцију <b>f(x) = ${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b> одреди аргумент <b>x</b> за који је <b>f(x) = ${fmt(v[2])}</b>.`),
    answer:v[3],
    hint:L(`Reši jednačinu ${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])} = ${fmt(v[2])}!`,`Реши једначину ${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])} = ${fmt(v[2])}!`),
    steps:[L(`${fmt(v[0])}x = ${fmt(v[2]-v[1])} ⇒ x = ${fmt(v[3])}.`,`${fmt(v[0])}x = ${fmt(v[2]-v[1])} ⇒ x = ${fmt(v[3])}.`)]
  })),
  N('lf4-a-pt','advanced','g8-pojam-funkcije',[
    [3,4,-5,-3],
    [-2,3,9,-3],
    [2,-1,11,6],
    [4,-7,5,3],
    [-3,2,-10,4]
  ],v=>({
    prompt:L(`Tačka <b>M(a, ${fmt(v[2])})</b> pripada grafiku funkcije <b>y = ${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b>. Izračunaj nepoznatu koordinatu <b>a</b>.`,
             `Тачка <b>M(a, ${fmt(v[2])})</b> припада графику функције <b>y = ${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b>. Израчунај непознату координату <b>a</b>.`),
    answer:v[3],
    hint:L(`Zameni x = a i y = ${fmt(v[2])} u jednačinu funkcije!`,`Замени x = a и y = ${fmt(v[2])} у једначину функције!`),
    steps:[L(`${fmt(v[2])} = ${fmt(v[0])}a ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])} ⇒ ${fmt(v[0])}a = ${fmt(v[2]-v[1])} ⇒ a = ${fmt(v[3])}.`,`${fmt(v[2])} = ${fmt(v[0])}a ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])} ⇒ ${fmt(v[0])}a = ${fmt(v[2]-v[1])} ⇒ a = ${fmt(v[3])}.`)]
  })),

  /* 5. Linearna funkcija y = kx + n (15 varijanti) */
  N('lf5-b-kn','basic','g8-linearna-funkcija',[
    ['y = 7 − 2x',-2],
    ['y = 5 − 4x',-4],
    ['6x + 3y − 12 = 0',-2],
    ['4x − 2y + 8 = 0',2],
    ['9x − 3y = 6',3]
  ],v=>({
    prompt:L(`Odredi koeficijent pravca <b>k</b> linearne funkcije zadate jednačinom: <b>${v[0]}</b>.`,
             `Одреди коефицијент правца <b>k</b> линеарне функције задате једначином: <b>${v[0]}</b>.`),
    answer:v[1],
    hint:L('Prevedi jednačinu u eksplicitni oblik y = k·x + n i očitaj broj uz x!','Преведи једначину у експлицитни облик y = k·x + n и очитај број уз x!'),
    steps:[L(`Nakon svođenja na oblik y = kx + n dobijamo k = ${fmt(v[1])}.`,`Након свођења на облик y = kx + n добијамо k = ${fmt(v[1])}.`)]
  })),
  N('lf5-m-findn','medium','g8-linearna-funkcija',[
    [3,2,7,1],
    [-2,3,1,7],
    [4,-1,2,6],
    [-3,2,-1,5],
    [2,5,7,-3]
  ],v=>({
    prompt:L(`Linearna funkcija <b>y = ${fmt(v[0])}x + n</b> prolazi kroz tačku <b>A(${fmt(v[1])}, ${fmt(v[2])})</b>. Izračunaj slobodan član <b>n</b>.`,
             `Линеарна функција <b>y = ${fmt(v[0])}x + n</b> пролази кроз тачку <b>A(${fmt(v[1])}, ${fmt(v[2])})</b>. Израчунај слободан члан <b>n</b>.`),
    answer:v[3],
    hint:L(`Uvrsti x = ${fmt(v[1])} i y = ${fmt(v[2])} u y = ${fmt(v[0])}x + n!`,`Уврсти x = ${fmt(v[1])} и y = ${fmt(v[2])} у y = ${fmt(v[0])}x + n!`),
    steps:[L(`${fmt(v[2])} = ${fmt(v[0])} · (${fmt(v[1])}) + n ⇒ n = ${fmt(v[2])} − (${fmt(v[0]*v[1])}) = ${fmt(v[3])}.`,`${fmt(v[2])} = ${fmt(v[0])} · (${fmt(v[1])}) + n ⇒ n = ${fmt(v[2])} − (${fmt(v[0]*v[1])}) = ${fmt(v[3])}.`)]
  })),
  N('lf5-a-2pts','advanced','g8-linearna-funkcija',[
    [1,2,3,8,3],
    [-1,5,2,-1,-2],
    [2,1,5,13,4],
    [-2,-7,3,8,3],
    [0,4,4,-4,-2]
  ],v=>({
    prompt:L(`Grafik linearne funkcije prolazi kroz tačke <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> i <b>B(${fmt(v[2])}, ${fmt(v[3])})</b>. Izračunaj koeficijent pravca <b>k</b>.`,
             `График линеарне функције пролази кроз тачке <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> и <b>B(${fmt(v[2])}, ${fmt(v[3])})</b>. Израчунај коефицијент правца <b>k</b>.`),
    answer:v[4],
    hint:L('Formula za nagib iz dve tačke: k = (y₂ − y₁) / (x₂ − x₁)!','Формула за нагиб из две тачке: k = (y₂ − y₁) / (x₂ − x₁)!'),
    steps:[L(`k = (${fmt(v[3])} − (${fmt(v[1])})) / (${fmt(v[2])} − (${fmt(v[0])})) = ${fmt(v[3]-v[1])} / ${fmt(v[2]-v[0])} = ${fmt(v[4])}.`,`k = (${fmt(v[3])} − (${fmt(v[1])})) / (${fmt(v[2])} − (${fmt(v[0])})) = ${fmt(v[3]-v[1])} / ${fmt(v[2]-v[0])} = ${fmt(v[4])}.`)]
  })),

  /* 6. Grafik, nula i znak funkcije (15 varijanti) */
  N('lf6-b-zero','basic','g8-grafik-nula-znak',[
    [2,-6,3],
    [-3,6,2],
    [4,12,-3],
    [-5,15,3],
    [3,-12,4]
  ],v=>({
    prompt:L(`Izračunaj <b>nulu funkcije x₀</b> za linearnu funkciju <b>y = ${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b>.`,
             `Израчунај <b>нулу функције x₀</b> за линеарну функцију <b>y = ${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b>.`),
    answer:v[2],
    hint:L('Nula funkcije je rešenje jednačine kx + n = 0 (tj. x₀ = −n / k)!','Нула функције је решење једначине kx + n = 0 (тј. x₀ = −n / k)!'),
    steps:[L(`${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])} = 0 ⇒ x₀ = ${fmt(v[2])}.`,`${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])} = 0 ⇒ x₀ = ${fmt(v[2])}.`)]
  })),
  N('lf6-m-tri','medium','g8-grafik-nula-znak',[
    [2,-6,9],
    [-3,6,6],
    [-2,8,16],
    [4,-8,8],
    [2,10,25]
  ],v=>({
    prompt:L(`Izračunaj <b>površinu P</b> pravouglog trougla koji grafik funkcije <b>y = ${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b> gradi sa koordinatnim osama.`,
             `Израчунај <b>површину P</b> правоуглог троугла који график функције <b>y = ${fmt(v[0])}x ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b> гради са координатним осама.`),
    answer:v[2],
    hint:L('Nađi nulu x₀ i odsečak n, pa primeni P = (|x₀| · |n|) / 2 (uvek apsolutne vrednosti!).','Нађи нулу x₀ и одсечак n, па примени P = (|x₀| · |n|) / 2 (увек апсолутне вредности!).'),
    steps:[L(`|x₀| = ${Math.abs(-v[1]/v[0])}, |n| = ${Math.abs(v[1])} ⇒ P = (${Math.abs(-v[1]/v[0])} · ${Math.abs(v[1])}) / 2 = ${v[2]}.`,`|x₀| = ${Math.abs(-v[1]/v[0])}, |n| = ${Math.abs(v[1])} ⇒ P = (${Math.abs(-v[1]/v[0])} · ${Math.abs(v[1])}) / 2 = ${v[2]}.`)]
  })),
  N('lf6-a-param','advanced','g8-grafik-nula-znak',[
    [3,2,4,14],
    [2,-3,5,7],
    [4,1,3,13],
    [-2,6,3,0],
    [5,-4,2,6]
  ],v=>({
    prompt:L(`Odredi parametar <b>m</b> tako da nula funkcije <b>y = ${fmt(v[0])}x − m ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b> iznosi <b>x₀ = ${v[2]}</b>.`,
             `Одреди параметар <b>m</b> тако да нула функције <b>y = ${fmt(v[0])}x − m ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])}</b> износи <b>x₀ = ${v[2]}</b>.`),
    answer:v[3],
    hint:L(`Zameni x = ${v[2]} i y = 0 u jednačinu funkcije i izračunaj m!`,`Замени x = ${v[2]} и y = 0 у једначину функције и израчунај m!`),
    steps:[L(`${fmt(v[0])} · ${v[2]} − m ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])} = 0 ⇒ m = ${fmt(v[3])}.`,`${fmt(v[0])} · ${v[2]} − m ${v[1]>=0?'+ '+v[1]:'− '+Math.abs(v[1])} = 0 ⇒ m = ${fmt(v[3])}.`)]
  })),

  /* 7. Tok funkcije i paralelne prave (15 varijanti) */
  C('lf7-b-tok','basic','g8-tok-paralelne-prave',[
    ['y = 5x − 9','Rastuća','k = 5 > 0 ⇒ funkcija je rastuća.','k = 5 > 0 ⇒ функција је растућа.'],
    ['y = 8 − 3x','Opadajuća','k = −3 < 0 ⇒ funkcija je opadajuća.','k = −3 < 0 ⇒ функција је опадајућа.'],
    ['y = −4','Konstantna','k = 0 ⇒ funkcija je konstantna.','k = 0 ⇒ функција је константна.'],
    ['2x + y − 7 = 0','Opadajuća','y = −2x + 7 ⇒ k = −2 < 0 ⇒ opadajuća.','y = −2x + 7 ⇒ k = −2 < 0 ⇒ опадајућа.'],
    ['3x − y + 2 = 0','Rastuća','y = 3x + 2 ⇒ k = 3 > 0 ⇒ rastuća.','y = 3x + 2 ⇒ k = 3 > 0 ⇒ растућа.']
  ],v=>({
    prompt:L(`Kakav je tok linearne funkcije <b>${v[0]}</b>?`,
             `Какав је ток линеарне функције <b>${v[0]}</b>?`),
    answer:v[1],
    choices:TOK_CHOICES,
    hint:L('Prevedi u oblik y = kx + n i proveri znak koeficijenta k!','Преведи у облик y = kx + n и провери знак коефицијента k!'),
    steps:[L(v[2],v[3])]
  })),
  C('lf7-m-pos','medium','g8-tok-paralelne-prave',[
    ['y = 2x − 4','4x − 2y = 10','Paralelne','Druga je y = 2x − 5 ⇒ k₁ = k₂ = 2, n₁ ≠ n₂ ⇒ paralelne!','Друга је y = 2x − 5 ⇒ k₁ = k₂ = 2, n₁ ≠ n₂ ⇒ паралелне!'],
    ['y = 3x + 1','y = −3x + 1','Seku se u jednoj tački','k₁ = 3 ≠ −3 = k₂ ⇒ prave se seku u tački (0, 1)!','k₁ = 3 ≠ −3 = k₂ ⇒ праве се секу у тачки (0, 1)!'],
    ['y = −2x + 5','4x + 2y = 10','Poklapaju se','Druga je y = −2x + 5 ⇒ jednaki i k i n ⇒ poklapaju se!','Друга је y = −2x + 5 ⇒ једнаки и k и n ⇒ поклапају се!'],
    ['y = 4x − 1','8x − 2y = 6','Paralelne','Druga je y = 4x − 3 ⇒ k₁ = k₂ = 4, n₁ ≠ n₂ ⇒ paralelne!','Друга је y = 4x − 3 ⇒ k₁ = k₂ = 4, n₁ ≠ n₂ ⇒ паралелне!'],
    ['y = x + 3','y = 2x + 3','Seku se u jednoj tački','k₁ = 1 ≠ 2 = k₂ ⇒ seku se u jednoj tački!','k₁ = 1 ≠ 2 = k₂ ⇒ секу се у једној тачки!']
  ],v=>({
    prompt:L(`Kakav je uzajamni položaj pravih <b>${v[0]}</b> i <b>${v[1]}</b>?`,
             `Какав је узајамни положај правих <b>${v[0]}</b> и <b>${v[1]}</b>?`),
    answer:v[2],
    choices:POS_CHOICES,
    hint:L('Prevedi obe u eksplicitni oblik y = kx + n pa uporedi k₁ i k₂ (i n₁, n₂)!','Преведи обе у експлицитни облик y = kx + n па упореди k₁ и k₂ (и n₁, n₂)!'),
    steps:[L(v[3],v[4])]
  })),
  N('lf7-a-par','advanced','g8-tok-paralelne-prave',[
    [1,2,1],
    [-3,4,7],
    [2,-3,-5],
    [-5,2,7],
    [4,1,-3]
  ],v=>({
    prompt:L(`Odredi parametar <b>m</b> tako da prava <b>y = (m ${v[0]>=0?'+ '+v[0]:'− '+Math.abs(v[0])})x − 3</b> bude paralelna pravoj <b>y = ${v[1]===1?'':v[1]===-1?'−':fmt(v[1])}x + 5</b>.`,
             `Одреди параметар <b>m</b> тако да права <b>y = (m ${v[0]>=0?'+ '+v[0]:'− '+Math.abs(v[0])})x − 3</b> буде паралелна правој <b>y = ${v[1]===1?'':v[1]===-1?'−':fmt(v[1])}x + 5</b>.`),
    answer:v[2],
    hint:L('Paralelne prave imaju JEDNAKE koeficijente pravca: k₁ = k₂!','Паралелне праве имају ЈЕДНАКЕ коефицијенте правца: k₁ = k₂!'),
    steps:[L(`m ${v[0]>=0?'+ '+v[0]:'− '+Math.abs(v[0])} = ${fmt(v[1])} ⇒ m = ${fmt(v[2])}.`,`m ${v[0]>=0?'+ '+v[0]:'− '+Math.abs(v[0])} = ${fmt(v[1])} ⇒ m = ${fmt(v[2])}.`)]
  })),

  /* 8. Primena linearne funkcije u praksi (15 varijanti) */
  N('lf8-b-taxi','basic','g8-primena-linearne-funkcije',[
    [250,90,8,970],
    [220,80,5,620],
    [300,70,6,720],
    [200,85,4,540],
    [240,60,10,840]
  ],v=>({
    prompt:L(`Start taksija je <b>${v[0]} dinara</b>, a svaki pređeni kilometar košta <b>${v[1]} dinara</b>. Koliko košta vožnja od <b>${v[2]} km</b> (u dinarima)?`,
             `Старт таксија је <b>${v[0]} динара</b>, а сваки пређени километар кошта <b>${v[1]} динара</b>. Колико кошта вожња од <b>${v[2]} km</b> (у динарима)?`),
    answer:v[3],
    hint:L(`Funkcija cene je y = ${v[1]}x + ${v[0]}; zameni x = ${v[2]}!`,`Функција цене је y = ${v[1]}x + ${v[0]}; замени x = ${v[2]}!`),
    steps:[L(`y(${v[2]}) = ${v[1]} · ${v[2]} + ${v[0]} = ${v[3]} din.`,`y(${v[2]}) = ${v[1]} · ${v[2]} + ${v[0]} = ${v[3]} дин.`)]
  })),
  N('lf8-m-tank','medium','g8-primena-linearne-funkcije',[
    [120,15,8],
    [180,20,9],
    [240,16,15],
    [150,25,6],
    [200,8,25]
  ],v=>({
    prompt:L(`U rezervoaru ima <b>${v[0]} litara</b> vode, a kroz slavinu ističe <b>${v[1]} litara u minuti</b>. Posle koliko minuta će rezervoar biti potpuno prazan?`,
             `У резервоару има <b>${v[0]} литара</b> воде, а кроз славину истиче <b>${v[1]} литара у минути</b>. После колико минута ће резервоар бити потпуно празан?`),
    answer:v[2],
    hint:L(`V(t) = −${v[1]}t + ${v[0]}; tražimo nulu funkcije V(t) = 0!`,`V(t) = −${v[1]}t + ${v[0]}; тражимо нулу функције V(t) = 0!`),
    steps:[L(`−${v[1]}t + ${v[0]} = 0 ⇒ t = ${v[0]} : ${v[1]} = ${v[2]} min.`,`−${v[1]}t + ${v[0]} = 0 ⇒ t = ${v[0]} : ${v[1]} = ${v[2]} мин.`)]
  })),
  N('lf8-a-tariff','advanced','g8-primena-linearne-funkcije',[
    [400,5,100,11,50],
    [1200,40,400,60,40],
    [500,8,200,14,50],
    [900,15,300,30,40],
    [600,10,120,22,40]
  ],v=>({
    prompt:L(`Tarifa A košta <b>${v[0]} + ${v[1]}x</b> dinara, a tarifa B košta <b>${v[2]} + ${v[3]}x</b> dinara. Za koju vrednost <b>x</b> obe tarife koštaju potpuno isto?`,
             `Тарифа А кошта <b>${v[0]} + ${v[1]}x</b> динара, а тарифа Б кошта <b>${v[2]} + ${v[3]}x</b> динара. За коју вредност <b>x</b> обе тарифе коштају потпуно исто?`),
    answer:v[4],
    hint:L(`Izjednači funkcije: ${v[0]} + ${v[1]}x = ${v[2]} + ${v[3]}x!`,`Изједначи функције: ${v[0]} + ${v[1]}x = ${v[2]} + ${v[3]}x!`),
    steps:[L(`${v[0]-v[2]} = ${v[3]-v[1]}x ⇒ x = ${v[4]}.`,`${v[0]-v[2]} = ${v[3]-v[1]}x ⇒ x = ${v[4]}.`)]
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
  if(q.kind==='choice')return Array.isArray(q.choices)&&q.choices.length>=3&&q.choices.some(c=>c.value===q.answer);
  return true;
}

G8.registerAreaModule('linearne-funkcije',{
  practice:{
    id:'linearne-funkcije',
    grade:8,
    area:'linearne-funkcije',
    title:L('Pametno vežbanje — Linearne jednačine, nejednačine i funkcija (8. razred)','Паметно вежбање — Линеарне једначине, неједначине и функција (8. разред)'),
    topics:topicTitles,
    topicTitles,
    testId:'g8-test-linearne',
    templates,
    build,
    validate
  }
});
})();
