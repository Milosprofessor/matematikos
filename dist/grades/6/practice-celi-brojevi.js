(function(){
const L=(a,b)=>[a,b];
const ch=(value,a,b)=>({value:String(value),label:L(String(a),String(b))});
const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});
const Q=(id,level,topic,variants,make)=>({id,level,topic,kind:'inequality',variants,make});
const fmt=n=>n<0?`−${Math.abs(n)}`:String(n);
const par=n=>n<0?`(−${Math.abs(n)})`:String(n);
const yesNo=[ch('yes','Da','Да'),ch('no','Ne','Не')];
const cmpChoices=[ch('lt','<','<'),ch('eq','=','='),ch('gt','>','>')];

const topics={
  'g6-skup-celih':L('Skup celih brojeva i brojevna prava','Скуп целих бројева и бројевна права'),
  'g6-suprotni-apsolutna':L('Suprotni brojevi i apsolutna vrednost','Супротни бројеви и апсолутна вредност'),
  'g6-uporedjivanje-celih':L('Upoređivanje celih brojeva','Упоређивање целих бројева'),
  'g6-sabiranje-celih':L('Sabiranje celih brojeva','Сабирање целих бројева'),
  'g6-oduzimanje-celih':L('Oduzimanje celih brojeva i rastojanje','Одузимање целих бројева и растојање'),
  'g6-zagrade-celi':L('Sabiranje i oduzimanje — zagrade','Сабирање и одузимање — заграде'),
  'g6-mnozenje-celih':L('Množenje celih brojeva','Множење целих бројева'),
  'g6-deljenje-celih':L('Deljenje celih brojeva','Дељење целих бројева'),
  'g6-izrazi-celi':L('Brojevni izrazi u skupu Z','Бројевни изрази у скупу Z'),
  'g6-jednacine-celi':L('Jednačine i nejednačine u skupu Z','Једначине и неједначине у скупу Z')
};

const templates=[
  /* 1. Skup celih brojeva */
  C('z1-b-mem','basic','g6-skup-celih',[[-7,'N','no'],[-7,'Z','yes'],[0,'Z⁻','no'],[0,'Z','yes'],[-12,'Z⁻','yes']],v=>({
    prompt:L(`Da li je tačno tvrđenje: <b>${fmt(v[0])} ∈ ${v[1]}</b>?`,`Да ли је тачно тврђење: <b>${fmt(v[0])} ∈ ${v[1]}</b>?`),
    answer:v[2],choices:yesNo,
    hint:L('Podseti se: N su samo pozitivni celi brojevi, 0 nije ni pozitivna ni negativna, a Z obuhvata sve cele brojeve.','Подсети се: N су само позитивни цели бројеви, 0 није ни позитивна ни негативна, а Z обухвата све целе бројеве.'),
    steps:[L(v[2]==='yes'?`Broj ${fmt(v[0])} pripada skupu ${v[1]}.`:`Broj ${fmt(v[0])} ne pripada skupu ${v[1]}.`,v[2]==='yes'?`Број ${fmt(v[0])} припада скупу ${v[1]}.`:`Број ${fmt(v[0])} не припада скупу ${v[1]}.`)]
  })),
  N('z1-m-shift','medium','g6-skup-celih',[[-4,7],[-6,4],[-2,9],[3,-8],[-5,-3]],v=>({
    prompt:L(`Tačka A(${fmt(v[0])}) pomera se za ${Math.abs(v[1])} jedinica ${v[1]>0?'udesno':'ulevo'}. Koja je nova koordinata?`,`Тачка A(${fmt(v[0])}) помера се за ${Math.abs(v[1])} јединица ${v[1]>0?'удесно':'улево'}. Која је нова координата?`),
    answer:v[0]+v[1],
    hint:L('Pomeranje udesno znači dodavanje, a pomeranje ulevo oduzimanje.','Померање удесно значи додавање, а померање улево одузимање.'),
    steps:[L(`${fmt(v[0])} ${v[1]>0?'+':'−'} ${Math.abs(v[1])} = ${fmt(v[0]+v[1])}.`,`${fmt(v[0])} ${v[1]>0?'+':'−'} ${Math.abs(v[1])} = ${fmt(v[0]+v[1])}.`)]
  })),
  N('z1-a-between','advanced','g6-skup-celih',[[-4,3],[-6,2],[-8,-1],[-3,5],[-5,4]],v=>({
    prompt:L(`Koliko celih brojeva leži strogo između <b>${fmt(v[0])}</b> i <b>${fmt(v[1])}</b>?`,`Колико целих бројева лежи строго између <b>${fmt(v[0])}</b> и <b>${fmt(v[1])}</b>?`),
    answer:v[1]-v[0]-1,
    hint:L('Krajnje brojeve ne ubrajamo — prebroj od prvog većeg od manjeg broja do prvog manjeg od većeg broja.','Крајње бројеве не убрајамо — преброј од првог већег од мањег броја до првог мањег од већег броја.'),
    steps:[L(`Od ${fmt(v[0]+1)} do ${fmt(v[1]-1)} ima ukupno ${v[1]-v[0]-1} celih brojeva.`,`Од ${fmt(v[0]+1)} до ${fmt(v[1]-1)} има укупно ${v[1]-v[0]-1} целих бројева.`)]
  })),

  /* 2. Suprotni brojevi i apsolutna vrednost */
  N('z2-b-abs','basic','g6-suprotni-apsolutna',[-9,-15,12,-27,0],n=>({
    prompt:L(`Odredi apsolutnu vrednost: <b>|${fmt(n)}|</b>.`,`Одреди апсолутну вредност: <b>|${fmt(n)}|</b>.`),
    answer:Math.abs(n),
    hint:L('Apsolutna vrednost je rastojanje broja od nule — uvek je nenegativna!','Апсолутна вредност је растојање броја од нуле — увек је ненегативна!'),
    steps:[L(`|${fmt(n)}| = ${Math.abs(n)}.`,`|${fmt(n)}| = ${Math.abs(n)}.`)]
  })),
  N('z2-m-expr','medium','g6-suprotni-apsolutna',[[-12,5,-4],[-8,11,-6],[-15,7,-9],[-20,6,-11],[-9,14,-5]],v=>({
    prompt:L(`Izračunaj: <b>−|${fmt(v[0])}| + |${fmt(v[1])}| + |${fmt(v[2])}|</b>.`,`Израчунај: <b>−|${fmt(v[0])}| + |${fmt(v[1])}| + |${fmt(v[2])}|</b>.`),
    answer:-Math.abs(v[0])+Math.abs(v[1])+Math.abs(v[2]),
    hint:L('Pazi: minus ISPRED uspravnih crta ostaje! Prvo izračunaj apsolutne vrednosti.','Пази: минус ИСПРЕД усправних црта остаје! Прво израчунај апсолутне вредности.'),
    steps:[L(`−${Math.abs(v[0])} + ${Math.abs(v[1])} + ${Math.abs(v[2])} = ${fmt(-Math.abs(v[0])+Math.abs(v[1])+Math.abs(v[2]))}.`,`−${Math.abs(v[0])} + ${Math.abs(v[1])} + ${Math.abs(v[2])} = ${fmt(-Math.abs(v[0])+Math.abs(v[1])+Math.abs(v[2]))}.`)]
  })),
  N('z2-a-count','advanced','g6-suprotni-apsolutna',[2,3,4,5,6],k=>({
    prompt:L(`Koliko ukupno celih brojeva x zadovoljava nejednačinu <b>|x| ≤ ${k}</b>?`,`Колико укупно целих бројева x задовољава неједначину <b>|x| ≤ ${k}</b>?`),
    answer:2*k+1,
    hint:L('Uključi sve brojeve od −k do +k, ne zaboravljajući nulu!','Укључи све бројеве од −k до +k, не заборављајући нулу!'),
    steps:[L(`Ima ${k} negativnih, nula i ${k} pozitivnih brojeva: ukupno 2 · ${k} + 1 = ${2*k+1}.`,`Има ${k} негативних, нула и ${k} позитивних бројева: укупно 2 · ${k} + 1 = ${2*k+1}.`)]
  })),

  /* 3. Upoređivanje celih brojeva */
  C('z3-b-cmp','basic','g6-uporedjivanje-celih',[[-8,-3,'lt'],[-2,-11,'gt'],[0,-5,'gt'],[-14,-14,'eq'],[-19,2,'lt']],v=>({
    prompt:L(`Uporedi cele brojeve: <b>${fmt(v[0])} □ ${fmt(v[1])}</b>.`,`Упореди целе бројеве: <b>${fmt(v[0])} □ ${fmt(v[1])}</b>.`),
    answer:v[2],choices:cmpChoices,
    hint:L('Kod dva negativna broja veći je onaj koji je bliži nuli (ima manju apsolutnu vrednost).','Код два негативна броја већи је онај који је ближи нули (има мању апсолутну вредност).'),
    steps:[L(`Na brojevnoj pravoj važi ${fmt(v[0])} ${v[2]==='lt'?'<':v[2]==='gt'?'>':'='} ${fmt(v[1])}.`,`На бројевној правој важи ${fmt(v[0])} ${v[2]==='lt'?'<':v[2]==='gt'?'>':'='} ${fmt(v[1])}.`)]
  })),
  N('z3-m-prev','medium','g6-uporedjivanje-celih',[-7,-1,-15,-20,0],n=>({
    prompt:L(`Koji je <b>prethodnik</b> celog broja <b>${fmt(n)}</b>?`,`Који је <b>претходник</b> целог броја <b>${fmt(n)}</b>?`),
    answer:n-1,
    hint:L('Prethodnik je za 1 manji (jedan korak ULEVO na brojevnoj pravoj).','Претходник је за 1 мањи (један корак УЛЕВО на бројевној правој).'),
    steps:[L(`Prethodnik broja ${fmt(n)} je ${fmt(n)} − 1 = ${fmt(n-1)}.`,`Претходник броја ${fmt(n)} је ${fmt(n)} − 1 = ${fmt(n-1)}.`)]
  })),
  N('z3-a-maxneg','advanced','g6-uporedjivanje-celih',[-12,-25,-8,-19,-31],n=>({
    prompt:L(`Koji je najveći ceo broj strogo manji od <b>${fmt(n)}</b>?`,`Који је највећи цео број строго мањи од <b>${fmt(n)}</b>?`),
    answer:n-1,
    hint:L('Najveći ceo broj strogo manji od n je upravo prethodnik n − 1.','Највећи цео број строго мањи од n је управо претходник n − 1.'),
    steps:[L(`Prvi ceo broj levo od ${fmt(n)} je ${fmt(n-1)}.`,`Први цео број лево од ${fmt(n)} је ${fmt(n-1)}.`)]
  })),

  /* 4. Sabiranje celih brojeva */
  N('z4-b-same','basic','g6-sabiranje-celih',[[-6,-9],[-11,-7],[-14,-8],[-5,-19],[-13,-12]],v=>({
    prompt:L(`Izračunaj zbir: <b>${par(v[0])} + ${par(v[1])}</b>.`,`Израчунај збир: <b>${par(v[0])} + ${par(v[1])}</b>.`),
    answer:v[0]+v[1],
    hint:L('Sabirci imaju iste znake (−): saberi apsolutne vrednosti i prepiši znak minus!','Сабирци имају исте знаке (−): сабери апсолутне вредности и препиши знак минус!'),
    steps:[L(`−(${Math.abs(v[0])} + ${Math.abs(v[1])}) = ${fmt(v[0]+v[1])}.`,`−(${Math.abs(v[0])} + ${Math.abs(v[1])}) = ${fmt(v[0]+v[1])}.`)]
  })),
  N('z4-m-diff','medium','g6-sabiranje-celih',[[-18,11],[14,-23],[-27,35],[19,-34],[-42,29]],v=>({
    prompt:L(`Izračunaj zbir: <b>${par(v[0])} + ${par(v[1])}</b>.`,`Израчунај збир: <b>${par(v[0])} + ${par(v[1])}</b>.`),
    answer:v[0]+v[1],
    hint:L('Različiti znaci: oduzmi manju apsolutnu vrednost od veće i uzmi znak „jačeg“ broja.','Различити знаци: одузми мању апсолутну вредност од веће и узми знак „јачег“ броја.'),
    steps:[L(`${par(v[0])} + ${par(v[1])} = ${fmt(v[0]+v[1])}.`,`${par(v[0])} + ${par(v[1])} = ${fmt(v[0]+v[1])}.`)]
  })),
  N('z4-a-multi','advanced','g6-sabiranje-celih',[[-17,24,-13,17],[-28,15,-12,28],[31,-19,-11,-31],[-45,18,-25,45],[-16,29,-14,16]],v=>({
    prompt:L(`Izračunaj pametnim grupisanjem: <b>${v.map(par).join(' + ')}</b>.`,`Израчунај паметним груписањем: <b>${v.map(par).join(' + ')}</b>.`),
    answer:v.reduce((a,b)=>a+b,0),
    hint:L('Prvo pronađi dva suprotna broja čiji je zbir 0, pa saberi preostala dva.','Прво пронађи два супротна броја чији је збир 0, па сабери преостала два.'),
    steps:[L(`Suprotni brojevi daju 0; zbir preostalih je ${fmt(v.reduce((a,b)=>a+b,0))}.`,`Супротни бројеви дају 0; збир преосталих је ${fmt(v.reduce((a,b)=>a+b,0))}.`)]
  })),

  /* 5. Oduzimanje celih brojeva i rastojanje */
  N('z5-b-sub','basic','g6-oduzimanje-celih',[[5,12],[7,19],[-6,8],[-9,5],[4,15]],v=>({
    prompt:L(`Izračunaj razliku: <b>${fmt(v[0])} − ${v[1]}</b>.`,`Израчунај разлику: <b>${fmt(v[0])} − ${v[1]}</b>.`),
    answer:v[0]-v[1],
    hint:L('Pretvori oduzimanje u sabiranje sa suprotnim brojem: a − b = a + (−b).','Претвори одузимање у сабирање са супротним бројем: a − b = a + (−b).'),
    steps:[L(`${fmt(v[0])} + (−${v[1]}) = ${fmt(v[0]-v[1])}.`,`${fmt(v[0])} + (−${v[1]}) = ${fmt(v[0]-v[1])}.`)]
  })),
  N('z5-m-subneg','medium','g6-oduzimanje-celih',[[6,-9],[-8,-13],[-14,-6],[11,-7],[-5,-15]],v=>({
    prompt:L(`Izračunaj: <b>${fmt(v[0])} − ${par(v[1])}</b>.`,`Израчунај: <b>${fmt(v[0])} − ${par(v[1])}</b>.`),
    answer:v[0]-v[1],
    hint:L('Oduzimanje negativnog broja pretvara se u sabiranje: a − (−b) = a + b.','Одузимање негативног броја претвара се у сабирање: a − (−b) = a + b.'),
    steps:[L(`${fmt(v[0])} + ${Math.abs(v[1])} = ${fmt(v[0]-v[1])}.`,`${fmt(v[0])} + ${Math.abs(v[1])} = ${fmt(v[0]-v[1])}.`)]
  })),
  N('z5-a-dist','advanced','g6-oduzimanje-celih',[[-7,8],[-14,-3],[-9,12],[-21,-6],[-5,16]],v=>({
    prompt:L(`Izračunaj rastojanje d(A, B) na brojevnoj pravoj za tačke <b>A(${fmt(v[0])})</b> i <b>B(${fmt(v[1])})</b>.`,`Израчунај растојање d(A, B) на бројевној правој за тачке <b>A(${fmt(v[0])})</b> и <b>B(${fmt(v[1])})</b>.`),
    answer:Math.abs(v[0]-v[1]),
    hint:L('Koristi formulu d(A, B) = |a − b| — rastojanje je uvek nenegativno!','Користи формулу d(A, B) = |a − b| — растојање је увек ненегативно!'),
    steps:[L(`d(A, B) = |${fmt(v[0])} − ${par(v[1])}| = |${fmt(v[0]-v[1])}| = ${Math.abs(v[0]-v[1])}.`,`d(A, B) = |${fmt(v[0])} − ${par(v[1])}| = |${fmt(v[0]-v[1])}| = ${Math.abs(v[0]-v[1])}.`)]
  })),

  /* 6. Zagrade */
  N('z6-b-plus','basic','g6-zagrade-celi',[[12,5,19],[18,-7,9],[9,-14,11],[20,-12,-15],[7,13,-24]],v=>({
    prompt:L(`Oslobodi se zagrade i izračunaj: <b>${v[0]} + (${fmt(v[1])} ${v[2]>=0?'+ '+v[2]:'− '+Math.abs(v[2])})</b>.`,`Ослободи се заграде и израчунај: <b>${v[0]} + (${fmt(v[1])} ${v[2]>=0?'+ '+v[2]:'− '+Math.abs(v[2])})</b>.`),
    answer:v[0]+v[1]+v[2],
    hint:L('Plus ispred zagrade ne menja znake unutar zagrade.','Плус испред заграде не мења знаке унутар заграде.'),
    steps:[L(`${v[0]} + (${fmt(v[1]+v[2])}) = ${fmt(v[0]+v[1]+v[2])}.`,`${v[0]} + (${fmt(v[1]+v[2])}) = ${fmt(v[0]+v[1]+v[2])}.`)]
  })),
  N('z6-m-minus','medium','g6-zagrade-celi',[[18,12,7],[25,19,11],[14,22,9],[10,-6,13],[15,-8,-4]],v=>({
    prompt:L(`Oslobodi se zagrade i izračunaj: <b>${v[0]} − (${fmt(v[1])} − ${par(v[2])})</b>.`,`Ослободи се заграде и израчунај: <b>${v[0]} − (${fmt(v[1])} − ${par(v[2])})</b>.`),
    answer:v[0]-(v[1]-v[2]),
    hint:L('Minus ispred zagrade menja znak SVAKOG člana unutra: a − (b − c) = a − b + c.','Минус испред заграде мења знак СВАКОГ члана унутра: a − (b − c) = a − b + c.'),
    steps:[L(`${v[0]} − (${fmt(v[1]-v[2])}) = ${fmt(v[0]-(v[1]-v[2]))}.`,`${v[0]} − (${fmt(v[1]-v[2])}) = ${fmt(v[0]-(v[1]-v[2]))}.`)]
  })),
  N('z6-a-nest','advanced','g6-zagrade-celi',[[12,18,7,15],[10,14,5,12],[8,16,4,11],[15,20,6,13],[9,12,3,14]],v=>({
    prompt:L(`Izračunaj: <b>${v[0]} − [${v[1]} − (${v[2]} − ${v[3]})]</b>.`,`Израчунај: <b>${v[0]} − [${v[1]} − (${v[2]} − ${v[3]})]</b>.`),
    answer:v[0]-(v[1]-(v[2]-v[3])),
    hint:L('Kreni od unutrašnje obične zagrade ka spoljašnjoj uglastoj zagradi.','Крени од унутрашње обичне заграде ка спољашњој угластој загради.'),
    steps:[
      L(`(${v[2]} − ${v[3]}) = ${fmt(v[2]-v[3])};  [${v[1]} − (${fmt(v[2]-v[3])})] = ${v[1]-(v[2]-v[3])}.`,`(${v[2]} − ${v[3]}) = ${fmt(v[2]-v[3])};  [${v[1]} − (${fmt(v[2]-v[3])})] = ${v[1]-(v[2]-v[3])}.`),
      L(`${v[0]} − ${v[1]-(v[2]-v[3])} = ${fmt(v[0]-(v[1]-(v[2]-v[3])))}.`,`${v[0]} − ${v[1]-(v[2]-v[3])} = ${fmt(v[0]-(v[1]-(v[2]-v[3])))}.`)
    ]
  })),

  /* 7. Množenje celih brojeva */
  N('z7-b-mul','basic','g6-mnozenje-celih',[[-6,7],[-8,-9],[12,-5],[-11,-4],[-7,13]],v=>({
    prompt:L(`Izračunaj proizvod: <b>${par(v[0])} · ${par(v[1])}</b>.`,`Израчунај производ: <b>${par(v[0])} · ${par(v[1])}</b>.`),
    answer:v[0]*v[1],
    hint:L('Isti znaci daju +, različiti znaci daju −.','Исти знаци дају +, различити знаци дају −.'),
    steps:[L(`${par(v[0])} · ${par(v[1])} = ${fmt(v[0]*v[1])}.`,`${par(v[0])} · ${par(v[1])} = ${fmt(v[0]*v[1])}.`)]
  })),
  N('z7-m-three','medium','g6-mnozenje-celih',[[-2,-5,-7],[-4,3,-5],[-3,-2,-6],[5,-4,-3],[-2,-3,-4]],v=>({
    prompt:L(`Izračunaj proizvod: <b>${v.map(par).join(' · ')}</b>.`,`Израчунај производ: <b>${v.map(par).join(' · ')}</b>.`),
    answer:v[0]*v[1]*v[2],
    hint:L('Prebroj negativne činioce: paran broj minusa → +, neparan → −.','Преброј негативне чиниоце: паран број минуса → +, непаран → −.'),
    steps:[L(`Rezultat je ${fmt(v[0]*v[1]*v[2])}.`,`Резултат је ${fmt(v[0]*v[1]*v[2])}.`)]
  })),
  N('z7-a-dist','advanced','g6-mnozenje-celih',[[-17,64,36],[-23,47,-37],[-15,72,28],[-19,58,-48],[-14,83,17]],v=>({
    prompt:L(`Izračunaj primenom distributivnosti: <b>${par(v[0])} · ${v[1]} + ${par(v[0])} · ${par(v[2])}</b>.`,`Израчунај применом дистрибутивности: <b>${par(v[0])} · ${v[1]} + ${par(v[0])} · ${par(v[2])}</b>.`),
    answer:v[0]*(v[1]+v[2]),
    hint:L('Izvuci zajednički činilac ispred zagrade!','Извуци заједнички чинилац испред заграде!'),
    steps:[L(`${par(v[0])} · (${v[1]} + ${par(v[2])}) = ${par(v[0])} · ${v[1]+v[2]} = ${fmt(v[0]*(v[1]+v[2]))}.`,`${par(v[0])} · (${v[1]} + ${par(v[2])}) = ${par(v[0])} · ${v[1]+v[2]} = ${fmt(v[0]*(v[1]+v[2]))}.`)]
  })),

  /* 8. Deljenje celih brojeva */
  N('z8-b-div','basic','g6-deljenje-celih',[[-56,7],[-72,-8],[63,-9],[-84,-12],[0,-17]],v=>({
    prompt:L(`Izračunaj količnik: <b>${par(v[0])} : ${par(v[1])}</b>.`,`Израчунај количник: <b>${par(v[0])} : ${par(v[1])}</b>.`),
    answer:v[0]/v[1],
    hint:L('Pravilo znakova je isto kao kod množenja (isti → +, različiti → −).','Правило знакова је исто као код множења (исти → +, различити → −).'),
    steps:[L(`${par(v[0])} : ${par(v[1])} = ${fmt(v[0]/v[1])}.`,`${par(v[0])} : ${par(v[1])} = ${fmt(v[0]/v[1])}.`)]
  })),
  N('z8-m-chain','medium','g6-deljenje-celih',[[-96,-8,-4],[-120,6,-4],[144,-12,-3],[-80,-4,5],[-108,9,-6]],v=>({
    prompt:L(`Izračunaj sleva nadesno: <b>${par(v[0])} : ${par(v[1])} : ${par(v[2])}</b>.`,`Израчунај слева надесно: <b>${par(v[0])} : ${par(v[1])} : ${par(v[2])}</b>.`),
    answer:(v[0]/v[1])/v[2],
    hint:L('Uzastopno deljenje uvek se računa sleva nadesno!','Узастопно дељење увек се рачуна слева надесно!'),
    steps:[L(`${par(v[0])} : ${par(v[1])} = ${fmt(v[0]/v[1])}, zatim ${par(v[0]/v[1])} : ${par(v[2])} = ${fmt((v[0]/v[1])/v[2])}.`,`${par(v[0])} : ${par(v[1])} = ${fmt(v[0]/v[1])}, затим ${par(v[0]/v[1])} : ${par(v[2])} = ${fmt((v[0]/v[1])/v[2])}.`)]
  })),
  N('z8-a-avg','advanced','g6-deljenje-celih',[[-8,-5,1,-6,-2],[-10,-4,2,-8,0],[-12,-6,3,-5,-5],[-7,-9,4,-8,-5],[-6,-11,2,-7,-3]],v=>({
    prompt:L(`Pet dnevnih temperatura bile su ${v.map(fmt).join('°C, ')}°C. Kolika je prosečna temperatura (°C)?`,`Пет дневних температура биле су ${v.map(fmt).join('°C, ')}°C. Колика је просечна температура (°C)?`),
    answer:v.reduce((a,b)=>a+b,0)/v.length,
    unit:'°C',
    hint:L('Saberi svih 5 temperatura, pa podeli sa 5.','Сабери свих 5 температура, па подели са 5.'),
    steps:[L(`Zbir = ${fmt(v.reduce((a,b)=>a+b,0))};  prosek = ${par(v.reduce((a,b)=>a+b,0))} : 5 = ${fmt(v.reduce((a,b)=>a+b,0)/5)} °C.`,`Збир = ${fmt(v.reduce((a,b)=>a+b,0))};  просек = ${par(v.reduce((a,b)=>a+b,0))} : 5 = ${fmt(v.reduce((a,b)=>a+b,0)/5)} °C.`)]
  })),

  /* 9. Brojevni izrazi u Z */
  N('z9-b-order','basic','g6-izrazi-celi',[[14,5,-3],[10,4,-6],[20,3,-7],[8,6,-4],[15,7,-2]],v=>({
    prompt:L(`Izračunaj: <b>${v[0]} − ${v[1]} · ${par(v[2])}</b>.`,`Израчунај: <b>${v[0]} − ${v[1]} · ${par(v[2])}</b>.`),
    answer:v[0]-v[1]*v[2],
    hint:L('Prvo pomnoži, tek onda oduzimaj!','Прво помножи, тек онда одузимај!'),
    steps:[L(`${v[1]} · ${par(v[2])} = ${fmt(v[1]*v[2])}, pa ${v[0]} − ${par(v[1]*v[2])} = ${fmt(v[0]-v[1]*v[2])}.`,`${v[1]} · ${par(v[2])} = ${fmt(v[1]*v[2])}, па ${v[0]} − ${par(v[1]*v[2])} = ${fmt(v[0]-v[1]*v[2])}.`)]
  })),
  N('z9-m-pow','medium','g6-izrazi-celi',[[-3,-2],[-4,-2],[-2,-3],[-5,-2],[-3,-1]],v=>({
    prompt:L(`Izračunaj: <b>${par(v[0])}² − ${par(v[1])}³</b>.`,`Израчунај: <b>${par(v[0])}² − ${par(v[1])}³</b>.`),
    answer:v[0]*v[0]-v[1]*v[1]*v[1],
    hint:L('Kvadrat negativnog broja u zagradi je pozitivan, a kub (treći stepen) je negativan.','Квадрат негативног броја у загради је позитиван, а куб (трећи степен) је негативан.'),
    steps:[L(`${v[0]*v[0]} − ${par(v[1]*v[1]*v[1])} = ${v[0]*v[0]-v[1]*v[1]*v[1]}.`,`${v[0]*v[0]} − ${par(v[1]*v[1]*v[1])} = ${v[0]*v[0]-v[1]*v[1]*v[1]}.`)]
  })),
  N('z9-a-full','advanced','g6-izrazi-celi',[[18,4,7,12,-36,9],[15,3,4,10,-24,6],[22,5,3,9,-42,7],[12,6,2,8,-30,5],[25,4,5,11,-48,8]],v=>({
    prompt:L(`Izračunaj: <b>${v[0]} − ${v[1]} · (${v[2]} − ${v[3]}) + ${par(v[4])} : ${v[5]}</b>.`,`Израчунај: <b>${v[0]} − ${v[1]} · (${v[2]} − ${v[3]}) + ${par(v[4])} : ${v[5]}</b>.`),
    answer:v[0]-v[1]*(v[2]-v[3])+v[4]/v[5],
    hint:L('Prvo zagrada, zatim množenje i deljenje, pa tek na kraju sabiranje i oduzimanje.','Прво заграда, затим множење и дељење, па тек на крају сабирање и одузимање.'),
    steps:[
      L(`Zagrada: ${v[2]} − ${v[3]} = ${fmt(v[2]-v[3])}; proizvod ${v[1]}·${par(v[2]-v[3])} = ${fmt(v[1]*(v[2]-v[3]))}; količnik ${fmt(v[4]/v[5])}.`,`Заграда: ${v[2]} − ${v[3]} = ${fmt(v[2]-v[3])}; производ ${v[1]}·${par(v[2]-v[3])} = ${fmt(v[1]*(v[2]-v[3]))}; количник ${fmt(v[4]/v[5])}.`),
      L(`Ukupno: ${v[0]} − ${par(v[1]*(v[2]-v[3]))} + ${par(v[4]/v[5])} = ${fmt(v[0]-v[1]*(v[2]-v[3])+v[4]/v[5])}.`,`Укупно: ${v[0]} − ${par(v[1]*(v[2]-v[3]))} + ${par(v[4]/v[5])} = ${fmt(v[0]-v[1]*(v[2]-v[3])+v[4]/v[5])}.`)
    ]
  })),

  /* 10. Jednačine i nejednačine u Z */
  N('z10-b-eq','basic','g6-jednacine-celi',[[13,4],[9,-5],[17,6],[11,-8],[20,3]],v=>({
    prompt:L(`Reši jednačinu u skupu Z: <b>x + ${v[0]} = ${fmt(v[1])}</b>.`,`Реши једначину у скупу Z: <b>x + ${v[0]} = ${fmt(v[1])}</b>.`),
    answer:v[1]-v[0],
    hint:L('Prebaci poznati sabirak na desnu stranu sa promenom znaka.','Пребаци познати сабирак на десну страну са променом знака.'),
    steps:[L(`x = ${fmt(v[1])} − ${v[0]} = ${fmt(v[1]-v[0])}.`,`x = ${fmt(v[1])} − ${v[0]} = ${fmt(v[1]-v[0])}.`)]
  })),
  N('z10-m-eq2','medium','g6-jednacine-celi',[[3,14,-7],[5,18,-7],[4,11,-13],[-3,5,20],[-4,7,31]],v=>({
    prompt:L(`Reši jednačinu u skupu Z: <b>${fmt(v[0])} · x + ${v[1]} = ${fmt(v[2])}</b>.`,`Реши једначину у скупу Z: <b>${fmt(v[0])} · x + ${v[1]} = ${fmt(v[2])}</b>.`),
    answer:(v[2]-v[1])/v[0],
    hint:L('Prvo prebaci stalni broj na desnu stranu, pa podeli koeficijentom uz x.','Прво пребаци стални број на десну страну, па подели коефицијентом уз x.'),
    steps:[L(`${fmt(v[0])}x = ${fmt(v[2]-v[1])} ⇒ x = ${fmt((v[2]-v[1])/v[0])}.`,`${fmt(v[0])}x = ${fmt(v[2]-v[1])} ⇒ x = ${fmt((v[2]-v[1])/v[0])}.`)]
  })),
  Q('z10-a-ineq','advanced','g6-jednacine-celi',[[-2,6,'x > -3'],[-3,12,'x > -4'],[-4,8,'x > -2'],[-5,15,'x > -3'],[-2,10,'x > -5']],v=>({
    prompt:L(`Reši nejednačinu i zapiši rešenje (npr. x > −3): <b>${fmt(v[0])} · x < ${v[1]}</b>.`,`Реши неједначину и запиши решење (нпр. x > −3): <b>${fmt(v[0])} · x < ${v[1]}</b>.`),
    answer:v[2],
    placeholder:L('npr. x > -3','нпр. x > -3'),
    hint:L('Deliš NEGATIVNIM brojem — ne zaboravi da okreneš smer znaka < u >!', 'Делиш НЕГАТИВНИМ бројем — не заборави да окренеш смер знака < у >!'),
    steps:[L(`Delimo sa ${fmt(v[0])} i okrećemo znak: ${v[2].replace('-','−')}.`,`Делимо са ${fmt(v[0])} и окрећемо знак: ${v[2].replace('-','−')}.`)]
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
  if(q.kind==='inequality')return typeof q.answer==='string'&&q.answer.length>2;
  return Boolean(q.choices?.some(x=>String(x.value)===String(q.answer)));
}

window.MatematikONPracticeAreas=window.MatematikONPracticeAreas||{};
window.MatematikONPracticeAreas['celi-brojevi']={
  id:'celi-brojevi',
  grade:6,
  title:L('Celi brojevi','Цели бројеви'),
  topics,
  templates,
  testId:'g6-test-celi',
  build,
  validate
};
})();
