(function(){
const G8=window.MatematikONG8Catalog;
if(!G8)return;
const L=(lat,cyrl)=>[lat,cyrl];

const topicTitles={
  'g8-mm-brojevi':L('Mala matura — Brojevi i operacije','Мала матура — Бројеви и операције'),
  'g8-mm-algebra':L('Mala matura — Algebra i funkcije','Мала матура — Алгебра и функције'),
  'g8-mm-planimetrija':L('Mala matura — Geometrija u ravni','Мала матура — Геометрија у равни'),
  'g8-mm-stereometrija':L('Mala matura — Geometrija u prostoru i merenje','Мала матура — Геометрија у простору и мерење'),
  'g8-mm-podaci':L('Mala matura — Obrada podataka i dijagrami','Мала матура — Обрада података и дијаграми'),
  'g8-mm-strategija':L('Strategija Male mature i česte zamke','Стратегија Мале матуре и честе замке')
};

const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});

const templates=[
  /* 1. Brojevi i operacije (15 varijanti) */
  N('mm1-b-pct','basic','g8-mm-brojevi',[
    [20,3200,4000],
    [25,3600,4800],
    [10,4500,5000],
    [20,4800,6000],
    [25,2400,3200]
  ],v=>({
    prompt:L(`Posle sniženja od <b>${v[0]}%</b> jakna košta <b>${v[1]} din</b>. Koliko je koštala pre sniženja (u din)?`,
             `После снижења од <b>${v[0]}%</b> јакна кошта <b>${v[1]} дин</b>. Колико је коштала пре снижења (у дин)?`),
    answer:v[2],
    unit:L('din','дин'),
    hint:L(`Nova cena je ${100-v[0]}% stare cene ⇒ x = ${v[1]} / ${(100-v[0])/100}!`,`Нова цена је ${100-v[0]}% старе цене ⇒ x = ${v[1]} / ${(100-v[0])/100}!`),
    steps:[L(`${(100-v[0])/100} · x = ${v[1]} ⇒ x = ${v[2]} din.`,`${(100-v[0])/100} · x = ${v[1]} ⇒ x = ${v[2]} дин.`)]
  })),
  N('mm1-m-pow','medium','g8-mm-brojevi',[
    [4,16],
    [3,8],
    [5,32],
    [2,4],
    [6,64]
  ],v=>({
    prompt:L(`Izračunaj tačnu vrednost izraza: <b>(2<sup>${v[0]+3}</sup> · 2<sup>−1</sup>) / 2<sup>2</sup></b>.`,
             `Израчунај тачну вредност израза: <b>(2<sup>${v[0]+3}</sup> · 2<sup>−1</sup>) / 2<sup>2</sup></b>.`),
    answer:v[1],
    hint:L('Saberi izložioce u brojiocu, pa oduzmi izložilac iz imenioca!','Сабери изложиоце у бројиоцу, па одузми изложилац из имениоца!'),
    steps:[L(`2^(${v[0]+3} − 1 − 2) = 2^${v[0]} = ${v[1]}.`,`2^(${v[0]+3} − 1 − 2) = 2^${v[0]} = ${v[1]}.`)]
  })),
  N('mm1-a-pct2','advanced','g8-mm-brojevi',[
    [20,10,28],
    [20,25,40],
    [10,10,19],
    [25,20,40],
    [30,10,37]
  ],v=>({
    prompt:L(`Cena proizvoda je prvo snižena za <b>${v[0]}%</b>, a zatim nova cena za još <b>${v[1]}%</b>. Za koliko je procenata ukupno snižena početna cena?`,
             `Цена производа је прво снижена за <b>${v[0]}%</b>, а затим нова цена за још <b>${v[1]}%</b>. За колико је процената укупно снижена почетна цена?`),
    answer:v[2],
    unit:L('%','%'),
    hint:L('Pomnoži koeficijente (1 − p₁/100) · (1 − p₂/100), pa oduzmi od 100%!','Помножи коефицијенте (1 − p₁/100) · (1 − p₂/100), па одузми од 100%!'),
    steps:[L(`${(100-v[0])/100} · ${(100-v[1])/100} = ${(100-v[2])/100} ⇒ ukupno sniženje je ${v[2]}%.`,`${(100-v[0])/100} · ${(100-v[1])/100} = ${(100-v[2])/100} ⇒ укупно снижење је ${v[2]}%.`)]
  })),

  /* 2. Algebra i funkcije (15 varijanti) */
  N('mm2-b-fn','basic','g8-mm-algebra',[
    [2,-8,4],
    [3,-15,5],
    [-2,12,6],
    [4,12,-3],
    [-5,35,7]
  ],v=>({
    prompt:L(`Odredi nulu <b>x₀</b> linearne funkcije <b>y = ${v[0]}x ${v[1]>0?'+ '+v[1]:'− '+Math.abs(v[1])}</b>.`,
             `Одреди нулу <b>x₀</b> линеарне функције <b>y = ${v[0]}x ${v[1]>0?'+ '+v[1]:'− '+Math.abs(v[1])}</b>.`),
    answer:v[2],
    hint:L('Postavi y = 0 ⇒ kx + n = 0 ⇒ x₀ = −n / k!','Постави y = 0 ⇒ kx + n = 0 ⇒ x₀ = −n / k!'),
    steps:[L(`${v[0]}x + (${v[1]}) = 0 ⇒ x₀ = ${v[2]}.`,`${v[0]}x + (${v[1]}) = 0 ⇒ x₀ = ${v[2]}.`)]
  })),
  N('mm2-m-poly','medium','g8-mm-algebra',[
    [3,2,13],
    [4,3,25],
    [5,2,29],
    [6,4,52],
    [7,3,58]
  ],v=>({
    prompt:L(`Ako je <b>a + b = ${v[0]+v[1]}</b> i <b>a · b = ${v[0]*v[1]}</b>, izračunaj vrednost izraza <b>a² + b²</b>.`,
             `Ако је <b>a + b = ${v[0]+v[1]}</b> и <b>a · b = ${v[0]*v[1]}</b>, израчунај вредност израза <b>a² + b²</b>.`),
    answer:v[2],
    hint:L('Iskoristi kvadrat binoma: a² + b² = (a + b)² − 2ab!','Искористи квадрат бинома: a² + b² = (a + b)² − 2ab!'),
    steps:[L(`a² + b² = ${v[0]+v[1]}² − 2 · ${v[0]*v[1]} = ${(v[0]+v[1])**2} − ${2*v[0]*v[1]} = ${v[2]}.`,`a² + b² = ${v[0]+v[1]}² − 2 · ${v[0]*v[1]} = ${(v[0]+v[1])**2} − ${2*v[0]*v[1]} = ${v[2]}.`)]
  })),
  N('mm2-a-tri','advanced','g8-mm-algebra',[
    [2,6,9],
    [3,12,24],
    [-2,8,16],
    [4,12,18],
    [-3,12,24]
  ],v=>({
    prompt:L(`Izračunaj površinu trougla koji grafik funkcije <b>y = ${v[0]}x + ${v[1]}</b> gradi sa koordinatnim osama.`,
             `Израчунај површину троугла који график функције <b>y = ${v[0]}x + ${v[1]}</b> гради са координатним осама.`),
    answer:v[2],
    hint:L('Nađi presek sa Oy (0, n) i nulu x₀ = −n/k ⇒ P = (|x₀| · |n|) / 2!','Нађи пресек са Oy (0, n) и нулу x₀ = −n/k ⇒ P = (|x₀| · |n|) / 2!'),
    steps:[L(`|x₀| = ${Math.abs(v[1]/v[0])}, |n| = ${v[1]} ⇒ P = (${Math.abs(v[1]/v[0])} · ${v[1]}) / 2 = ${v[2]}.`,`|x₀| = ${Math.abs(v[1]/v[0])}, |n| = ${v[1]} ⇒ P = (${Math.abs(v[1]/v[0])} · ${v[1]}) / 2 = ${v[2]}.`)]
  })),

  /* 3. Planimetrija (15 varijanti) */
  N('mm3-b-romb','basic','g8-mm-planimetrija',[
    [12,16,96],
    [10,24,120],
    [6,8,24],
    [16,30,240],
    [8,14,56]
  ],v=>({
    prompt:L(`Dijagonale romba iznose <b>d₁ = ${v[0]} cm</b> i <b>d₂ = ${v[1]} cm</b>. Izračunaj <b>površinu P</b> romba (u cm²).`,
             `Дијагонале ромба износе <b>d₁ = ${v[0]} cm</b> и <b>d₂ = ${v[1]} cm</b>. Израчунај <b>површину P</b> ромба (у cm²).`),
    answer:v[2],
    unit:L('cm²','cm²'),
    hint:L('P_romb = (d₁ · d₂) / 2!','P_romb = (d₁ · d₂) / 2!'),
    steps:[L(`P = (${v[0]} · ${v[1]}) / 2 = ${v[2]} cm².`,`P = (${v[0]} · ${v[1]}) / 2 = ${v[2]} cm².`)]
  })),
  N('mm3-m-trap','medium','g8-mm-planimetrija',[
    [18,6,10,96],
    [16,10,5,52],
    [20,10,13,180],
    [22,6,10,84],
    [14,8,5,44]
  ],v=>({
    prompt:L(`Jednakokraki trapez ima osnovice <b>a = ${v[0]} cm</b> i <b>b = ${v[1]} cm</b> i krak <b>c = ${v[2]} cm</b>. Izračunaj njegovu <b>površinu P</b> (u cm²).`,
             `Једнакокраки трапез има основице <b>a = ${v[0]} cm</b> и <b>b = ${v[1]} cm</b> и крак <b>c = ${v[2]} cm</b>. Израчунај његову <b>површину P</b> (у cm²).`),
    answer:v[3],
    unit:L('cm²','cm²'),
    hint:L('x = (a − b)/2 ⇒ h = √(c² − x²) ⇒ P = ((a + b)/2) · h!','x = (a − b)/2 ⇒ h = √(c² − x²) ⇒ P = ((a + b)/2) · h!'),
    steps:[L(`x = ${(v[0]-v[1])/2} cm, h = ${Math.round(Math.sqrt(v[2]*v[2]-((v[0]-v[1])/2)**2))} cm ⇒ P = ${(v[0]+v[1])/2} · h = ${v[3]} cm².`,
             `x = ${(v[0]-v[1])/2} cm, h = ${Math.round(Math.sqrt(v[2]*v[2]-((v[0]-v[1])/2)**2))} cm ⇒ P = ${(v[0]+v[1])/2} · h = ${v[3]} cm².`)]
  })),
  N('mm3-a-sim','advanced','g8-mm-planimetrija',[
    [2,3,20,45],
    [3,4,18,32],
    [2,5,12,75],
    [3,5,27,75],
    [1,3,14,126]
  ],v=>({
    prompt:L(`Dva slična trougla imaju odnos obima <b>${v[0]} : ${v[1]}</b>. Ako je površina manjeg trougla <b>${v[2]} cm²</b>, kolika je površina većeg (u cm²)?`,
             `Два слична троугла имају однос обима <b>${v[0]} : ${v[1]}</b>. Ако је површина мањег троугла <b>${v[2]} cm²</b>, колика је површина већег (у cm²)?`),
    answer:v[3],
    unit:L('cm²','cm²'),
    hint:L('Odnos površina je k² ⇒ P₁ / P₂ = (a₁ / a₂)²!','Однос површина је k² ⇒ P₁ / P₂ = (a₁ / a₂)²!'),
    steps:[L(`${v[2]} / P₂ = ${v[0]*v[0]} / ${v[1]*v[1]} ⇒ P₂ = ${v[3]} cm².`,`${v[2]} / P₂ = ${v[0]*v[0]} / ${v[1]*v[1]} ⇒ P₂ = ${v[3]} cm².`)]
  })),

  /* 4. Stereometrija i merenje (15 varijanti) */
  N('mm4-b-lit','basic','g8-mm-stereometrija',[
    [80,50,40,160],
    [60,50,40,120],
    [50,40,30,60],
    [100,40,50,200],
    [70,50,40,140]
  ],v=>({
    prompt:L(`Koliko <b>litara</b> vode staje u pun akvarijum dimenzija <b>${v[0]} cm × ${v[1]} cm × ${v[2]} cm</b>?`,
             `Колико <b>литара</b> воде стаје у пун акваријум димензија <b>${v[0]} cm × ${v[1]} cm × ${v[2]} cm</b>?`),
    answer:v[3],
    unit:L('l','l'),
    hint:L('Pretvori sve dimenzije u dm (podeli sa 10), pa pomnoži — jer 1 dm³ = 1 l!','Претвори све димензије у dm (подели са 10), па помножи — јер 1 dm³ = 1 l!'),
    steps:[L(`${v[0]/10} · ${v[1]/10} · ${v[2]/10} = ${v[3]} dm³ = ${v[3]} l.`,`${v[0]/10} · ${v[1]/10} · ${v[2]/10} = ${v[3]} dm³ = ${v[3]} l.`)]
  })),
  N('mm4-m-spd','medium','g8-mm-stereometrija',[
    [72,20],
    [90,25],
    [108,30],
    [54,15],
    [36,10]
  ],v=>({
    prompt:L(`Automobil se kreće brzinom <b>${v[0]} km/h</b>. Izrazi tu brzinu u <b>m/s</b>.`,
             `Аутомобил се креће брзином <b>${v[0]} km/h</b>. Изрази ту брзину у <b>m/s</b>.`),
    answer:v[1],
    unit:L('m/s','m/s'),
    hint:L('Podeli km/h sa 3,6 da dobiješ m/s!','Подели km/h са 3,6 да добијеш m/s!'),
    steps:[L(`${v[0]} / 3,6 = ${v[1]} m/s.`,`${v[0]} / 3,6 = ${v[1]} m/s.`)]
  })),
  N('mm4-a-3d','advanced','g8-mm-stereometrija',[
    [6,4,48],
    [10,12,400],
    [12,8,384],
    [6,9,108],
    [9,10,270]
  ],v=>({
    prompt:L(`Pravilna četvorostrana piramida ima osnovnu ivicu <b>a = ${v[0]} cm</b> i visinu <b>H = ${v[1]} cm</b>. Izračunaj njenu <b>zapreminu V</b> (u cm³).`,
             `Правилна четворострана пирамида има основну ивицу <b>a = ${v[0]} cm</b> и висину <b>H = ${v[1]} cm</b>. Израчунај њену <b>запремину V</b> (у cm³).`),
    answer:v[2],
    unit:L('cm³','cm³'),
    hint:L('V = (a² · H) / 3!','V = (a² · H) / 3!'),
    steps:[L(`V = (${v[0]*v[0]} · ${v[1]}) / 3 = ${v[2]} cm³.`,`V = (${v[0]*v[0]} · ${v[1]}) / 3 = ${v[2]} cm³.`)]
  })),

  /* 5. Obrada podataka (15 varijanti) */
  N('mm5-b-med','basic','g8-mm-podaci',[
    ['14, 7, 19, 11, 15',14],
    ['22, 8, 16, 12, 30',16],
    ['9, 3, 15, 7, 11',9],
    ['40, 10, 25, 18, 32',25],
    ['5, 21, 13, 9, 17',13]
  ],v=>({
    prompt:L(`Odredi <b>medijanu</b> niza podataka: <b>${v[0]}</b>.`,
             `Одреди <b>медијану</b> низа података: <b>${v[0]}</b>.`),
    answer:v[1],
    hint:L('UVEK prvo poređaj brojeve od najmanjeg ka najvećem, pa uzmi srednji (3. broj)!','УВЕК прво поређај бројеве од најмањег ка највећем, па узми средњи (3. број)!'),
    steps:[L(`Posle sortiranja srednji broj je ${v[1]}.`,`После сортирања средњи број је ${v[1]}.`)]
  })),
  N('mm5-m-pie','medium','g8-mm-podaci',[
    [108,30],
    [144,40],
    [72,20],
    [90,25],
    [126,35]
  ],v=>({
    prompt:L(`Na kružnom dijagramu jedan sektor ima centralni ugao <b>${v[0]}°</b>. Koliko <b>procenata</b> celine predstavlja taj sektor?`,
             `На кружном дијаграму један сектор има централни угао <b>${v[0]}°</b>. Колико <b>процената</b> целине представља тај сектор?`),
    answer:v[1],
    unit:L('%','%'),
    hint:L('1% = 3,6° ⇒ procenat = ugao / 3,6!','1% = 3,6° ⇒ проценат = угао / 3,6!'),
    steps:[L(`${v[0]} / 3,6 = ${v[1]}%.`,`${v[0]} / 3,6 = ${v[1]}%.`)]
  })),
  N('mm5-a-avg','advanced','g8-mm-podaci',[
    [4,15,2,21,17],
    [3,12,2,17,14],
    [5,10,3,18,13],
    [4,20,4,26,23],
    [3,14,3,22,18]
  ],v=>{
    const b1Lat=v[0]>=5?'brojeva':'broja', b1Cyr=v[0]>=5?'бројева':'броја';
    const b2Lat=v[2]>=5?'brojeva':'broja', b2Cyr=v[2]>=5?'бројева':'броја';
    return {
      prompt:L(`Aritmetička sredina <b>${v[0]} ${b1Lat}</b> iznosi <b>${v[1]}</b>, a aritmetička sredina druga <b>${v[2]} ${b2Lat}</b> iznosi <b>${v[3]}</b>. Koliki je prosek svih <b>${v[0]+v[2]} brojeva</b> zajedno?`,
               `Аритметичка средина <b>${v[0]} ${b1Cyr}</b> износи <b>${v[1]}</b>, а аритметичка средина друга <b>${v[2]} ${b2Cyr}</b> износи <b>${v[3]}</b>. Колики је просек свих <b>${v[0]+v[2]} бројева</b> заједно?`),
      answer:v[4],
      hint:L('Nađi oba zbira (n₁·p₁ + n₂·p₂), pa podeli ukupnim brojem (n₁ + n₂)!','Нађи оба збира (n₁·p₁ + n₂·p₂), па подели укупним бројем (n₁ + n₂)!'),
      steps:[L(`(${v[0]}·${v[1]} + ${v[2]}·${v[3]}) / ${v[0]+v[2]} = ${v[0]*v[1]+v[2]*v[3]} / ${v[0]+v[2]} = ${v[4]}.`,
               `(${v[0]}·${v[1]} + ${v[2]}·${v[3]}) / ${v[0]+v[2]} = ${v[0]*v[1]+v[2]*v[3]} / ${v[0]+v[2]} = ${v[4]}.`)]
    };
  }),

  /* 6. Strategija i maturske zamke (15 varijanti) */
  N('mm6-b-time','basic','g8-mm-strategija',[
    ['1,25',75],
    ['1,5',90],
    ['1,75',105],
    ['2,25',135],
    ['2,5',150]
  ],v=>({
    prompt:L(`Pretvori <b>${v[0]} h</b> u <b>minute</b> (pazi na zamku: 1 h = 60 min!).`,
             `Претвори <b>${v[0]} h</b> у <b>минуте</b> (пази на замку: 1 h = 60 min!).`),
    answer:v[1],
    unit:L('min','мин'),
    hint:L('Pomnoži broj sati sa 60!','Помножи број сати са 60!'),
    steps:[L(`${v[0]} · 60 = ${v[1]} min.`,`${v[0]} · 60 = ${v[1]} мин.`)]
  })),
  N('mm6-m-trapq','medium','g8-mm-strategija',[
    [36,72],
    [48,128],
    [60,200],
    [24,32],
    [72,288]
  ],v=>({
    prompt:L(`Pravougaonik ima obim <b>${v[0]} cm</b>, a njegova dužina je <b>2 puta veća</b> od širine. Izračunaj <b>POVRŠINU</b> tog pravougaonika (u cm²).`,
             `Правоугаоник има обим <b>${v[0]} cm</b>, а његова дужина је <b>2 пута већа</b> од ширине. Израчунај <b>ПОВРШИНУ</b> тог правоугаоника (у cm²).`),
    answer:v[1],
    unit:L('cm²','cm²'),
    hint:L('O = 2(2x + x) = 6x ⇒ x = O/6, dužina 2x, pa P = 2x²!','O = 2(2x + x) = 6x ⇒ x = O/6, дужина 2x, па P = 2x²!'),
    steps:[L(`x = ${v[0]/6} cm, 2x = ${v[0]/3} cm ⇒ P = ${v[0]/6} · ${v[0]/3} = ${v[1]} cm².`,`x = ${v[0]/6} cm, 2x = ${v[0]/3} cm ⇒ P = ${v[0]/6} · ${v[0]/3} = ${v[1]} cm².`)]
  })),
  N('mm6-a-comb','advanced','g8-mm-strategija',[
    [30,18,12,6,6],
    [28,16,14,8,6],
    [32,20,15,7,4],
    [25,14,11,5,5],
    [35,22,18,10,5]
  ],v=>({
    prompt:L(`U odeljenju od <b>${v[0]} učenika</b> njih <b>${v[1]}</b> ide na engleski, <b>${v[2]}</b> na nemački, a <b>${v[3]}</b> na oba jezika. Koliko učenika ne ide <b>ni na jedan</b> od ta dva jezika?`,
             `У одељењу од <b>${v[0]} ученика</b> њих <b>${v[1]}</b> иде на енглески, <b>${v[2]}</b> на немачки, а <b>${v[3]}</b> на оба језика. Колико ученика не иде <b>ни на један</b> од та два језика?`),
    answer:v[4],
    hint:L('Broj učenika u bar jednoj sekciji je |E ∪ N| = E + N − (E ∩ N)!','Број ученика у бар једној секцији је |E ∪ N| = E + N − (E ∩ N)!'),
    steps:[L(`|E ∪ N| = ${v[1]} + ${v[2]} − ${v[3]} = ${v[1]+v[2]-v[3]} ⇒ nijedan: ${v[0]} − ${v[1]+v[2]-v[3]} = ${v[4]}.`,
             `|E ∪ N| = ${v[1]} + ${v[2]} − ${v[3]} = ${v[1]+v[2]-v[3]} ⇒ ниједан: ${v[0]} − ${v[1]+v[2]-v[3]} = ${v[4]}.`)]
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
    unit:d.unit,
    choices:d.choices,
    hint:d.hint,
    steps:d.steps
  };
}

function validate(q){
  if(!q||!q.prompt||!q.hint||!Array.isArray(q.steps)||!q.steps.length)return false;
  if(q.kind==='number')return Number.isFinite(q.answer);
  return true;
}

G8.registerAreaModule('mala-matura',{
  practice:{
    id:'mala-matura',
    grade:8,
    area:'mala-matura',
    title:L('Pametno vežbanje — Mala matura (8. razred)','Паметно вежбање — Мала матура (8. разред)'),
    topics:topicTitles,
    topicTitles,
    testId:'g8-probni-mala-matura',
    templates,
    build,
    validate
  }
});
})();
