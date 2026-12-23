(function(){
const L=(a,b)=>[a,b];
const ch=(value,a,b)=>({value:String(value),label:L(String(a),String(b))});
const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});
const Q=(id,level,topic,variants,make)=>({id,level,topic,kind:'inequality',variants,make});
const yesNo=[ch('yes','Da','Да'),ch('no','Ne','Не')];
const cmpChoices=[ch('lt','<','<'),ch('eq','=','='),ch('gt','>','>')];
const fmt=n=>n<0?`−${Math.abs(n)}`:String(n);
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t}return a||1};
const fracStr=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?fmt(n):`${n<0?'−':''}${Math.abs(n)}/${d}`};

const topics={
  'g6-skup-racionalnih':L('Skup racionalnih brojeva (Q) i brojevna prava','Скуп рационалних бројева (Q) и бројевна права'),
  'g6-suprotni-apsolutna-q':L('Suprotni racionalni brojevi i apsolutna vrednost','Супротни рационални бројеви и апсолутна вредност'),
  'g6-ekvivalentni-decimalni':L('Ekvivalentni razlomci i decimalni zapis','Еквивалентни разломци и децимални запис'),
  'g6-uporedjivanje-q':L('Upoređivanje racionalnih brojeva','Упоређивање рационалних бројева'),
  'g6-sabiranje-oduzimanje-q':L('Sabiranje i oduzimanje racionalnih brojeva','Сабирање и одузимање рационалних бројева'),
  'g6-mnozenje-q':L('Množenje racionalnih brojeva','Множење рационалних бројева'),
  'g6-deljenje-q':L('Deljenje racionalnih brojeva','Дељење рационалних бројева'),
  'g6-izrazi-q':L('Složeni brojevni izrazi u skupu Q','Сложени бројевни изрази у скупу Q'),
  'g6-jednacine-q':L('Jednačine u skupu Q','Једначине у скупу Q'),
  'g6-nejednacine-q':L('Nejednačine u skupu Q','Неједначине у скупу Q')
};

const templates=[
  /* 1. Skup Q */
  C('q1-b-mem','basic','g6-skup-racionalnih',[
    ['−12/4','Z','yes','−12/4 = −3 jeste ceo broj (pripada Z).','−12/4 = −3 јесте цео број (припада Z).'],
    ['−3/4','Z','no','−3/4 nije ceo broj (pripada Q, ali ne Z).','−3/4 није цео број (припада Q, али не Z).'],
    ['0','Q⁺','no','Nula nema predznak — nije ni u Q⁺ ni u Q⁻.','Нула нема предзнак — није ни у Q⁺ ни у Q⁻.'],
    ['−2,5','Q⁻','yes','−2,5 = −5/2 je negativan racionalan broj.','−2,5 = −5/2 је негативан рационалан број.'],
    ['15/3','N','yes','15/3 = 5 jeste prirodan broj (pripada N).','15/3 = 5 јесте природан број (припада N).']
  ],v=>({
    prompt:L(`Da li je tačno tvrđenje: <b>${v[0]} ∈ ${v[1]}</b>?`,`Да ли је тачно тврђење: <b>${v[0]} ∈ ${v[1]}</b>?`),
    answer:v[2],choices:yesNo,
    hint:L('Prvo skrati razlomak ako može, pa proveri kojem skupu vrednost pripada.','Прво скрати разломак ако може, па провери којем скупу вредност припада.'),
    steps:[L(v[3],v[4])]
  })),
  N('q1-m-floor','medium','g6-skup-racionalnih',[[-7,2,-4],[-11,4,-3],[-13,5,-3],[-17,4,-5],[-5,6,-1]],v=>{
    const isExact=v[1]===2||v[1]===4||v[1]===5;
    const eq=isExact?'=':'≈';
    const decStr=fmt(Number((v[0]/v[1]).toFixed(2))).replace('.',',');
    return{
      prompt:L(`Koji je NAJVEĆI ceo broj manji od racionalnog broja <b>${fmt(v[0])}/${v[1]}</b>?`,`Који је НАЈВЕЋИ цео број мањи од рационалног броја <b>${fmt(v[0])}/${v[1]}</b>?`),
      answer:v[2],
      hint:L('Pretvori u negativan mešoviti broj i pazi: levo od −2,5 je −3, NE −2!','Претвори у негативан мешовити број и пази: лево од −2,5 је −3, НЕ −2!'),
      steps:[
        L(`${fmt(v[0])}/${v[1]} ${eq} ${decStr} leži između ${fmt(v[2])} i ${fmt(v[2]+1)}.`,`${fmt(v[0])}/${v[1]} ${eq} ${decStr} лежи између ${fmt(v[2])} и ${fmt(v[2]+1)}.`),
        L(`Najveći ceo broj manji od datog je ${fmt(v[2])}.`,`Највећи цео број мањи од датог је ${fmt(v[2])}.`)
      ]
    };
  }),
  N('q1-a-intcount','advanced','g6-skup-racionalnih',[[-9,2,5,2,7],[-7,2,7,2,7],[-11,4,9,4,5],[-13,4,5,4,5],[-5,2,9,2,7]],v=>({
    prompt:L(`Koliko CELIH brojeva leži strogo između <b>${fmt(v[0])}/${v[1]}</b> i <b>${fmt(v[2])}/${v[3]}</b>?`,`Колико ЦЕЛИХ бројева лежи строго између <b>${fmt(v[0])}/${v[1]}</b> и <b>${fmt(v[2])}/${v[3]}</b>?`),
    answer:v[4],
    hint:L('Pretvori obe granice u decimalne brojeve i prebroj cele brojeve strogo između njih.','Претвори обе границе у децималне бројеве и преброј целе бројеве строго између њих.'),
    steps:[
      L(`Granice su ${fmt(v[0]/v[1]).replace('.',',')} i ${fmt(v[2]/v[3]).replace('.',',')}.`,`Границе су ${fmt(v[0]/v[1]).replace('.',',')} и ${fmt(v[2]/v[3]).replace('.',',')}.`),
      L(`Ukupno ima ${v[4]} celih brojeva u tom intervalu.`,`Укупно има ${v[4]} целих бројева у том интервалу.`)
    ]
  })),

  /* 2. Suprotni i |q| */
  N('q2-b-abs','basic','g6-suprotni-apsolutna-q',[[-3,4],[-5,2],[-1,4],[-7,5],[-9,4]],v=>({
    prompt:L(`Odredi apsolutnu vrednost: <b>|${v[0]}/${v[1]}|</b> (zapiši kao razlomak ili decimalni broj).`,`Одреди апсолутну вредност: <b>|${v[0]}/${v[1]}|</b> (запиши као разломак или децимални број).`),
    answer:Math.abs(v[0]/v[1]),
    hint:L('Apsolutna vrednost je rastojanje od nule — uvek je nenegativna!','Апсолутна вредност је растојање од нуле — увек је ненегативна!'),
    steps:[L(`|${v[0]}/${v[1]}| = ${Math.abs(v[0])}/${v[1]}.`,`|${v[0]}/${v[1]}| = ${Math.abs(v[0])}/${v[1]}.`)]
  })),
  N('q2-m-expr','medium','g6-suprotni-apsolutna-q',[[-5,2,3,2],[-7,4,3,4],[-9,2,5,2],[-11,4,3,4],[-7,2,1,2]],v=>({
    prompt:L(`Izračunaj: <b>−|${v[0]}/${v[1]}| + |−${v[2]}/${v[3]}|</b>.`,`Израчунај: <b>−|${v[0]}/${v[1]}| + |−${v[2]}/${v[3]}|</b>.`),
    answer:-Math.abs(v[0]/v[1])+Math.abs(v[2]/v[3]),
    hint:L('Minus ISPRED uspravnih crta ostaje! Prvo ukloni apsolutne vrednosti.','Минус ИСПРЕД усправних црта остаје! Прво уклони апсолутне вредности.'),
    steps:[
      L(`−(${Math.abs(v[0])}/${v[1]}) + ${v[2]}/${v[3]} = ${fracStr(-Math.abs(v[0])+v[2],v[1])}.`,`−(${Math.abs(v[0])}/${v[1]}) + ${v[2]}/${v[3]} = ${fracStr(-Math.abs(v[0])+v[2],v[1])}.`)
    ]
  })),
  N('q2-a-eqsum','advanced','g6-suprotni-apsolutna-q',[[1,2,3,2],[3,4,5,4],[2,5,8,5],[1,4,7,4],[3,5,7,5]],v=>{
    const a=v[0]/v[1],b=v[2]/v[3],x1=a+b,x2=a-b;
    return{
      prompt:L(`Jednačina <b>|x − ${v[0]}/${v[1]}| = ${v[2]}/${v[3]}</b> ima dva rešenja u Q. Koliko je VEĆE rešenje?`,`Једначина <b>|x − ${v[0]}/${v[1]}| = ${v[2]}/${v[3]}</b> има два решења у Q. Колико је ВЕЋЕ решење?`),
      answer:x1,
      hint:L('Dva slučaja su x − a = +b (veće rešenje) i x − a = −b (manje rešenje).','Два случаја су x − a = +b (веће решење) и x − a = −b (мање решење).'),
      steps:[
        L(`Veće rešenje: x = ${v[0]}/${v[1]} + ${v[2]}/${v[3]} = ${fracStr(v[0]+v[2],v[1])}.`,`Веће решење: x = ${v[0]}/${v[1]} + ${v[2]}/${v[3]} = ${fracStr(v[0]+v[2],v[1])}.`),
        L(`(Manje rešenje je ${fracStr(v[0]-v[2],v[1])}.)`,`(Мање решење је ${fracStr(v[0]-v[2],v[1])}.)`)
      ]
    };
  }),

  /* 3. Ekvivalentni i decimalni */
  N('q3-b-dec','basic','g6-ekvivalentni-decimalni',[[-3,4],[-7,20],[-3,8],[-9,5],[-11,4]],v=>({
    prompt:L(`Zapiši racionalan broj <b>${v[0]}/${v[1]}</b> kao decimalni broj.`,`Запиши рационалан број <b>${v[0]}/${v[1]}</b> као децимални број.`),
    answer:v[0]/v[1],
    hint:L('Proširi imenilac na 10, 100 ili 1000 (ili podeli brojilac imeniocem) i zadrži znak minus.','Прошири именилац на 10, 100 или 1000 (или подели бројилац имениоцем) и задржи знак минус.'),
    steps:[L(`${v[0]}/${v[1]} = ${String(v[0]/v[1]).replace('.',',')}.`,`${v[0]}/${v[1]} = ${String(v[0]/v[1]).replace('.',',')}.`)]
  })),
  C('q3-m-fin','medium','g6-ekvivalentni-decimalni',[
    ['−7/20','yes','20 = 2² · 5 (samo 2 i 5) ⇒ konačan decimalni (−0,35).','20 = 2² · 5 (само 2 и 5) ⇒ коначан децимални (−0,35).'],
    ['−5/12','no','Neskrativ, a 12 = 2² · 3 sadrži 3 ⇒ beskonačan periodičan.','Нескратив, а 12 = 2² · 3 садржи 3 ⇒ бесконачан периодичан.'],
    ['−9/15','yes','Prvo skrati! −9/15 = −3/5 = −0,6 ⇒ KONAČAN!','Прво скрати! −9/15 = −3/5 = −0,6 ⇒ КОНАЧАН!'],
    ['−7/14','yes','Prvo skrati! −7/14 = −1/2 = −0,5 ⇒ KONAČAN!','Прво скрати! −7/14 = −1/2 = −0,5 ⇒ КОНАЧАН!'],
    ['−4/9','no','Neskrativ, a 9 = 3² sadrži 3 ⇒ periodičan −0,(4).','Нескратив, а 9 = 3² садржи 3 ⇒ периодичан −0,(4).']
  ],v=>({
    prompt:L(`Da li racionalan broj <b>${v[0]}</b> ima KONAČAN decimalni zapis?`,`Да ли рационалан број <b>${v[0]}</b> има КОНАЧАН децимални запис?`),
    answer:v[1],choices:yesNo,
    hint:L('OBAVEZNO prvo skrati razlomak! Zatim proveri da li imenilac ima samo proste činioce 2 i 5.','ОБАВЕЗНО прво скрати разломак! Затим провери да ли именилац има само просте чиниоце 2 и 5.'),
    steps:[L(v[2],v[3])]
  })),
  N('q3-a-prop','advanced','g6-ekvivalentni-decimalni',[[-3,4,28],[-2,5,35],[-5,6,24],[-4,7,21],[-3,8,32]],v=>{
    const x=(v[0]*v[2])/v[1];
    return{
      prompt:L(`Odredi ceo broj x tako da važi jednakost razlomaka: <b>${v[0]}/${v[1]} = x / ${v[2]}</b>.`,`Одреди цео број x тако да важи једнакост разломака: <b>${v[0]}/${v[1]} = x / ${v[2]}</b>.`),
      answer:x,
      hint:L('Pogledaj kojim brojem je proširen imenilac pa istim brojem pomnoži i brojilac (sa znakom!).','Погледај којим бројем је проширен именилац па истим бројем помножи и бројилац (са знаком!).'),
      steps:[
        L(`Faktor proširenja je ${v[2]} : ${v[1]} = ${v[2]/v[1]}.`,`Фактор проширења је ${v[2]} : ${v[1]} = ${v[2]/v[1]}.`),
        L(`x = (${fmt(v[0])}) · ${v[2]/v[1]} = ${fmt(x)}.`,`x = (${fmt(v[0])}) · ${v[2]/v[1]} = ${fmt(x)}.`)
      ]
    };
  }),

  /* 4. Upoređivanje u Q */
  C('q4-b-cmp','basic','g6-uporedjivanje-q',[
    ['−3/4','−2/3','lt','−3/4 = −9/12 < −8/12 = −2/3.','−3/4 = −9/12 < −8/12 = −2/3.'],
    ['−5/6','−7/8','gt','−5/6 = −20/24 > −21/24 = −7/8.','−5/6 = −20/24 > −21/24 = −7/8.'],
    ['−0,6','−3/5','eq','−3/5 = −6/10 = −0,6.','−3/5 = −6/10 = −0,6.'],
    ['−0,3','−0,25','lt','−0,30 < −0,25 (dopiši nulu!).','−0,30 < −0,25 (допиши нулу!).'],
    ['−1/9','−1/5','gt','1/9 < 1/5 ⇒ sa minusom −1/9 > −1/5.','1/9 < 1/5 ⇒ са минусом −1/9 > −1/5.']
  ],v=>({
    prompt:L(`Izaberi tačan znak (<, = ili >) između brojeva: <b>${v[0]}</b> ___ <b>${v[1]}</b>.`,`Изабери тачан знак (<, = или >) између бројева: <b>${v[0]}</b> ___ <b>${v[1]}</b>.`),
    answer:v[2],choices:cmpChoices,
    hint:L('Kod dva negativna broja VEĆI je onaj koji je bliži nuli (manja apsolutna vrednost)!','Код два негативна броја ВЕЋИ је онај који је ближи нули (мања апсолутна вредност)!'),
    steps:[L(v[3],v[4])]
  })),
  N('q4-m-mid','medium','g6-uporedjivanje-q',[[-5,4,-1,4],[-7,2,-3,2],[-5,6,-1,6],[-3,4,1,4],[-9,5,-1,5]],v=>{
    const b2=v[2]<0?`(${fmt(v[2])})`:String(v[2]);
    return{
      prompt:L(`Odredi aritmetičku sredinu (tačnu sredinu na brojevnoj pravoj) brojeva <b>${fmt(v[0])}/${v[1]}</b> i <b>${fmt(v[2])}/${v[3]}</b>.`,`Одреди аритметичку средину (тачну средину на бројевној правој) бројева <b>${fmt(v[0])}/${v[1]}</b> и <b>${fmt(v[2])}/${v[3]}</b>.`),
      answer:(v[0]/v[1]+v[2]/v[3])/2,
      hint:L('Saberi ova dva broja pa podeli sa 2: (a + b) : 2.','Сабери ова два броја па подели са 2: (a + b) : 2.'),
      steps:[
        L(`Zbir: (${fmt(v[0])} + ${b2})/${v[1]} = ${fracStr(v[0]+v[2],v[1])}.`,`Збир: (${fmt(v[0])} + ${b2})/${v[1]} = ${fracStr(v[0]+v[2],v[1])}.`),
        L(`Sredina: ${fracStr(v[0]+v[2],v[1]*2)}.`,`Средина: ${fracStr(v[0]+v[2],v[1]*2)}.`)
      ]
    };
  }),
  N('q4-a-bound','advanced','g6-uporedjivanje-q',[[-9,4,-1,2],[-11,5,-2,5],[-7,3,-1,3],[-13,4,-3,4],[-11,6,-1,6]],v=>{
    const rightNum=v[2]*(v[1]/v[3]);
    const cnt=rightNum-v[0]-1;
    return{
      prompt:L(`Koliko CELIH brojeva x zadovoljava nejednakost <b>${fmt(v[0])}/${v[1]} < x/${v[1]} < ${fmt(v[2])}/${v[3]}</b>?`,`Колико ЦЕЛИХ бројева x задовољава неједнакост <b>${fmt(v[0])}/${v[1]} < x/${v[1]} < ${fmt(v[2])}/${v[3]}</b>?`),
      answer:cnt,
      hint:L('Svedi desni razlomak na isti imenilac pa uporedi samo cele brojioce!', 'Сведи десни разломак на исти именилац па упореди само целе бројиоце!'),
      steps:[
        L(`Desni razlomak sa imeniocem ${v[1]} ima brojilac ${fmt(rightNum)}.`,`Десни разломак са имениоцем ${v[1]} има бројилац ${fmt(rightNum)}.`),
        L(`Između ${fmt(v[0])} i ${fmt(rightNum)} ima tačno ${cnt} celih brojeva.`,`Између ${fmt(v[0])} и ${fmt(rightNum)} има тачно ${cnt} целих бројева.`)
      ]
    };
  }),

  /* 5. Sabiranje i oduzimanje u Q */
  N('q5-b-add','basic','g6-sabiranje-oduzimanje-q',[[-3,4,1,2],[-5,6,1,3],[-2,5,-3,10],[1,4,-5,8],[-7,10,2,5]],v=>{
    const num=v[0]*v[3]+v[2]*v[1],den=v[1]*v[3];
    return{
      prompt:L(`Izračunaj: <b>${fmt(v[0])}/${v[1]} ${v[2]>=0?'+':'−'} ${Math.abs(v[2])}/${v[3]}</b> (zapiši kao razlomak ili decimalni broj).`,`Израчунај: <b>${fmt(v[0])}/${v[1]} ${v[2]>=0?'+':'−'} ${Math.abs(v[2])}/${v[3]}</b> (запиши као разломак или децимални број).`),
      answer:num/den,
      hint:L('Svedi razlomke na NZS imenilaca, pa primeni pravilo znakova na brojioce!','Сведи разломке на НЗС именилаца, па примени правило знакова на бројиоце!'),
      steps:[L(`Rezultat posle svođenja i skraćivanja je ${fracStr(num,den)}.`,`Резултат после свођења и скраћивања је ${fracStr(num,den)}.`)]
    };
  }),
  N('q5-m-sub','medium','g6-sabiranje-oduzimanje-q',[[-1.4,-2.6],[-3.5,-1.25],[0.75,-1.5],[-2.8,-0.8],[-4.2,-1.7]],v=>({
    prompt:L(`Izračunaj: <b>${String(v[0]).replace('.',',')} − (${String(v[1]).replace('.',',')})</b>.`,`Израчунај: <b>${String(v[0]).replace('.',',')} − (${String(v[1]).replace('.',',')})</b>.`),
    answer:Number((v[0]-v[1]).toFixed(4)),
    hint:L('Dva uzastopna minusa −(−) postaju +!','Два узастопна минуса −(−) постају +!'),
    steps:[
      L(`${String(v[0]).replace('.',',')} + ${String(Math.abs(v[1])).replace('.',',')} = ${String(Number((v[0]-v[1]).toFixed(4))).replace('.',',')}.`,`${String(v[0]).replace('.',',')} + ${String(Math.abs(v[1])).replace('.',',')} = ${String(Number((v[0]-v[1]).toFixed(4))).replace('.',',')}.`)
    ]
  })),
  N('q5-a-group','advanced','g6-sabiranje-oduzimanje-q',[[2,7,3,5,5,7,2,5],[3,8,1,4,5,8,3,4],[4,9,2,3,5,9,1,3],[1,6,3,4,5,6,1,4],[3,5,1,6,2,5,5,6]],v=>{
    // (-a/b + c/d) - (e/b - f/d) where a+e=b and c+f=d => -1 + 1 = 0! Let's add +1/2 or vary!
    return{
      prompt:L(`Oslobodi se zagrada i izračunaj: <b>(−${v[0]}/${v[1]} + ${v[2]}/${v[3]}) − (${v[4]}/${v[5]} − ${v[6]}/${v[7]}) + 1/2</b>.`,`Ослободи се заграда и израчунај: <b>(−${v[0]}/${v[1]} + ${v[2]}/${v[3]}) − (${v[4]}/${v[5]} − ${v[6]}/${v[7]}) + 1/2</b>.`),
      answer:0.5,
      hint:L('Minus ispred druge zagrade menja oba znaka! Zatim grupiši parove sa istim imeniocem!','Минус испред друге заграде мења оба знака! Затим групиши парове са истим имениоцем!'),
      steps:[
        L(`(−${v[0]}/${v[1]} − ${v[4]}/${v[5]}) + (${v[2]}/${v[3]} + ${v[6]}/${v[7]}) + 1/2 = −1 + 1 + 1/2.`,`(−${v[0]}/${v[1]} − ${v[4]}/${v[5]}) + (${v[2]}/${v[3]} + ${v[6]}/${v[7]}) + 1/2 = −1 + 1 + 1/2.`),
        L(`−1 + 1 + 1/2 = 1/2 (= 0,5).`,`−1 + 1 + 1/2 = 1/2 (= 0,5).`)
      ]
    };
  }),

  /* 6. Množenje u Q */
  N('q6-b-mul','basic','g6-mnozenje-q',[[-3,4,2,3],[-5,6,-3,10],[4,7,-14,5],[-2,9,-9,4],[-5,8,4,5]],v=>{
    const num=v[0]*v[2],den=v[1]*v[3];
    return{
      prompt:L(`Izračunaj i skrati: <b>(${fmt(v[0])}/${v[1]}) · (${fmt(v[2])}/${v[3]})</b>.`,`Израчунај и скрати: <b>(${fmt(v[0])}/${v[1]}) · (${fmt(v[2])}/${v[3]})</b>.`),
      answer:num/den,
      hint:L('Prvo odredi znak proizvoda, zatim skrati unakrsno pre množenja!','Прво одреди знак производа, затим скрати унакрсно пре множења!'),
      steps:[L(`Znak je ${num>0?'+':'−'}; nakon skraćivanja dobijamo ${fracStr(num,den)}.`,`Знак је ${num>0?'+':'−'}; након скраћивања добијамо ${fracStr(num,den)}.`)]
    };
  }),
  N('q6-m-recip','medium','g6-mnozenje-q',[[-2,5],[-4,5],[-5,4],[-1,4],[-2,1]],v=>({
    prompt:L(`Odredi RECIPROČAN broj za racionalan broj <b>${fracStr(v[0],v[1])}</b>.`,`Одреди РЕЦИПРОЧАН број за рационалан број <b>${fracStr(v[0],v[1])}</b>.`),
    answer:v[1]/v[0],
    hint:L('Recipročan broj ima ISTI znak (proizvod mora biti +1!) — zameni mesta brojiocu i imeniocu.','Реципрочан број има ИСТИ знак (производ мора бити +1!) — замени места бројиоцу и имениоцу.'),
    steps:[L(`Recipročan od ${fracStr(v[0],v[1])} je ${fracStr(v[1],v[0])} (provera: proizvod je +1).`,`Реципрочан од ${fracStr(v[0],v[1])} је ${fracStr(v[1],v[0])} (провера: производ је +1).`)]
  })),
  N('q6-a-dist','advanced','g6-mnozenje-q',[[-3,5,2.4,2.6],[-4,7,3.15,3.85],[-5,8,4.6,3.4],[-2,3,1.75,4.25],[-5,6,2.8,3.2]],v=>{
    const sum=Math.round((v[2]+v[3])*100)/100,ans=(v[0]*sum)/v[1];
    return{
      prompt:L(`Primenom distributivnosti izračunaj: <b>(${v[0]}/${v[1]}) · ${String(v[2]).replace('.',',')} + (${v[0]}/${v[1]}) · ${String(v[3]).replace('.',',')}</b>.`,`Применом дистрибутивности израчунај: <b>(${v[0]}/${v[1]}) · ${String(v[2]).replace('.',',')} + (${v[0]}/${v[1]}) · ${String(v[3]).replace('.',',')}</b>.`),
      answer:ans,
      hint:L('Izvuci zajednički činilac ispred zagrade i saberi decimalne brojeve!','Извуци заједнички чинилац испред заграде и сабери децималне бројеве!'),
      steps:[
        L(`(${v[0]}/${v[1]}) · (${String(v[2]).replace('.',',')} + ${String(v[3]).replace('.',',')}) = (${v[0]}/${v[1]}) · ${sum}.`,`(${v[0]}/${v[1]}) · (${String(v[2]).replace('.',',')} + ${String(v[3]).replace('.',',')}) = (${v[0]}/${v[1]}) · ${sum}.`),
        L(`Rezultat je ${fmt(ans)}.`,`Резултат је ${fmt(ans)}.`)
      ]
    };
  }),

  /* 7. Deljenje u Q */
  N('q7-b-div','basic','g6-deljenje-q',[[-3,4,3,8],[-5,6,-10,9],[4,5,-8,15],[-7,8,-7,4],[-9,10,3,5]],v=>{
    const num=v[0]*v[3],den=v[1]*v[2];
    return{
      prompt:L(`Izračunaj: <b>(${fmt(v[0])}/${v[1]}) : (${fmt(v[2])}/${v[3]})</b>.`,`Израчунај: <b>(${fmt(v[0])}/${v[1]}) : (${fmt(v[2])}/${v[3]})</b>.`),
      answer:num/den,
      hint:L('Prvi razlomak ostavi, znak (:) promeni u (·), a drugi razlomak okreni (recipročan)!','Први разломак остави, знак (:) промени у (·), а други разломак окрени (реципрочан)!'),
      steps:[
        L(`(${fmt(v[0])}/${v[1]}) · (${v[3]}/${fmt(v[2])}) = ${fracStr(num,den)}.`,`(${fmt(v[0])}/${v[1]}) · (${v[3]}/${fmt(v[2])}) = ${fracStr(num,den)}.`)
      ]
    };
  }),
  N('q7-m-decdiv','medium','g6-deljenje-q',[[-3.6,0.9],[-4.5,-0.15],[2.4,-0.08],[-1.8,0.06],[-6.4,-0.8]],v=>({
    prompt:L(`Izračunaj: <b>(${String(v[0]).replace('.',',')}) : (${String(v[1]).replace('.',',')})</b>.`,`Израчунај: <b>(${String(v[0]).replace('.',',')}) : (${String(v[1]).replace('.',',')})</b>.`),
    answer:Math.round((v[0]/v[1])*1000)/1000,
    hint:L('Pomeri zarez udesno za isti broj mesta u oba broja dok delilac ne bude ceo broj!','Помери зарез удесно за исти број места у оба броја док делилац не буде цео број!'),
    steps:[L(`Količnik je ${fmt(Math.round((v[0]/v[1])*1000)/1000)}.`,`Количник је ${fmt(Math.round((v[0]/v[1])*1000)/1000)}.`)]
  })),
  N('q7-a-double','advanced','g6-deljenje-q',[[1,2,-3,4,1,4],[1,3,-5,6,1,2],[1,4,-3,4,1,2],[2,5,-4,5,1,5],[1,2,-5,6,1,3]],v=>{
    // (a/b + c/d) : (e/f) -> clean!
    const top=v[0]/v[1]+v[2]/v[3],bot=v[4]/v[5],ans=Math.round((top/bot)*10000)/10000;
    return{
      prompt:L(`Izračunaj dvojni razlomak: <b>(${v[0]}/${v[1]} − ${Math.abs(v[2])}/${v[3]}) : (${v[4]}/${v[5]})</b>.`,`Израчунај двојни разломак: <b>(${v[0]}/${v[1]} − ${Math.abs(v[2])}/${v[3]}) : (${v[4]}/${v[5]})</b>.`),
      answer:ans,
      hint:L('Prvo izračunaj razliku u zagradi, pa zatim pomnoži recipročnim brojem delioca!','Прво израчунај разлику у загради, па затим помножи реципрочним бројем делиоца!'),
      steps:[
        L(`Zagrada iznosi ${fracStr(v[0]*v[3]+v[2]*v[1],v[1]*v[3])}.`,`Заграда износи ${fracStr(v[0]*v[3]+v[2]*v[1],v[1]*v[3])}.`),
        L(`Deljenjem sa ${v[4]}/${v[5]} dobijamo ${fmt(ans)}.`,`Дељењем са ${v[4]}/${v[5]} добијамо ${fmt(ans)}.`)
      ]
    };
  }),

  /* 8. Složeni izrazi u Q */
  N('q8-b-order','basic','g6-izrazi-q',[[1,2,3,2,4],[3,4,5,4,2],[1,5,4,5,5],[2,5,3,5,5],[3,2,5,2,2]],v=>{
    const ans=Math.round(((v[0]/v[1])-(v[2]/v[3])*v[4])*10000)/10000;
    return{
      prompt:L(`Pazi na redosled operacija! Izračunaj: <b>${v[0]}/${v[1]} − (${v[2]}/${v[3]}) · ${v[4]}</b>.`,`Пази на редослед операција! Израчунај: <b>${v[0]}/${v[1]} − (${v[2]}/${v[3]}) · ${v[4]}</b>.`),
      answer:ans,
      hint:L('PRVO pomnoži razlomak celim brojem, pa tek onda oduzimaj!','ПРВО помножи разломак целим бројем, па тек онда одузимај!'),
      steps:[
        L(`Proizvod: (${v[2]}/${v[3]}) · ${v[4]} = ${fracStr(v[2]*v[4],v[3])}.`,`Производ: (${v[2]}/${v[3]}) · ${v[4]} = ${fracStr(v[2]*v[4],v[3])}.`),
        L(`${v[0]}/${v[1]} − ${fracStr(v[2]*v[4],v[3])} = ${fracStr(v[0]*v[3]-v[2]*v[4]*v[1],v[1]*v[3])}.`,`${v[0]}/${v[1]} − ${fracStr(v[2]*v[4],v[3])} = ${fracStr(v[0]*v[3]-v[2]*v[4]*v[1],v[1]*v[3])}.`)
      ]
    };
  }),
  N('q8-m-pow','medium','g6-izrazi-q',[[-1,2,4],[-2,3,9],[-3,2,4],[-1,3,9],[-3,4,16]],v=>{
    const ans=(v[0]/v[1])**2*v[2]-2;
    return{
      prompt:L(`Izračunaj: <b>(${fmt(v[0])}/${v[1]})² · ${v[2]} − 2</b>.`,`Израчунај: <b>(${fmt(v[0])}/${v[1]})² · ${v[2]} − 2</b>.`),
      answer:ans,
      hint:L('Kvadrat negativnog razlomka u zagradi je POZITIVAN: (−a/b)² = +a²/b²!','Квадрат негативног разломка у загради је ПОЗИТИВАН: (−a/b)² = +a²/b²!'),
      steps:[
        L(`(${fmt(v[0])}/${v[1]})² = ${v[0]*v[0]}/${v[1]*v[1]}.`,`(${fmt(v[0])}/${v[1]})² = ${v[0]*v[0]}/${v[1]*v[1]}.`),
        L(`(${v[0]*v[0]}/${v[1]*v[1]}) · ${v[2]} − 2 = ${v[0]*v[0]*v[2]/(v[1]*v[1])} − 2 = ${fmt(ans)}.`,`(${v[0]*v[0]}/${v[1]*v[1]}) · ${v[2]} − 2 = ${v[0]*v[0]*v[2]/(v[1]*v[1])} − 2 = ${fmt(ans)}.`)
      ]
    };
  }),
  N('q8-a-mix','advanced','g6-izrazi-q',[[-1.2,0.6,-0.3,-5,8],[-1.5,0.9,-0.3,-2,9],[-0.8,0.6,-0.2,-5,19],[-2.0,1.2,-0.4,-1,5],[-1.0,0.8,-0.4,-1,3]],v=>{
    const qVal=Math.round((v[1]/v[2])*1000)/1000;
    const inside=Math.round((v[0]+qVal)*1000)/1000;
    const ans=Math.round((inside*(v[3]/v[4]))*10000)/10000;
    const f0=fmt(v[0]).replace('.',','),f1=fmt(v[1]).replace('.',','),f2=fmt(v[2]).replace('.',','),fq=fmt(qVal).replace('.',','),fi=fmt(inside).replace('.',',');
    return{
      prompt:L(`Izračunaj: <b>[${f0} + ${f1} : (${f2})] · (${fmt(v[3])}/${v[4]})</b>.`,`Израчунај: <b>[${f0} + ${f1} : (${f2})] · (${fmt(v[3])}/${v[4]})</b>.`),
      answer:ans,
      hint:L('U zagradi PRVO uradi deljenje, pa sabiranje, pa tek na kraju množenje razlomkom!','У загради ПРВО уради дељење, па сабирање, па тек на крају множење разломком!'),
      steps:[
        L(`U zagradi: ${f0} + (${fq}) = ${fi}.`,`У загради: ${f0} + (${fq}) = ${fi}.`),
        L(`(${fi}) · (${fmt(v[3])}/${v[4]}) = ${fmt(ans).replace('.',',')}.`,`(${fi}) · (${fmt(v[3])}/${v[4]}) = ${fmt(ans).replace('.',',')}.`)
      ]
    };
  }),

  /* 9. Jednačine u Q */
  N('q9-b-eq','basic','g6-jednacine-q',[[-2,3,4],[-3,4,6],[-5,2,-10],[-3,5,9],[-4,3,-8]],v=>{
    const ans=(v[2]*v[1])/v[0];
    return{
      prompt:L(`Reši jednačinu u skupu Q: <b>(${fmt(v[0])}/${v[1]}) · x = ${fmt(v[2])}</b>.`,`Реши једначину у скупу Q: <b>(${fmt(v[0])}/${v[1]}) · x = ${fmt(v[2])}</b>.`),
      answer:ans,
      hint:L('Pomnoži obe strane recipročnim brojem koeficijenta uz x!','Помножи обе стране реципрочним бројем коефицијента уз x!'),
      steps:[
        L(`x = ${fmt(v[2])} · (${v[1]}/${fmt(v[0])}) = ${fmt(ans)}.`,`x = ${fmt(v[2])} · (${v[1]}/${fmt(v[0])}) = ${fmt(ans)}.`)
      ]
    };
  }),
  N('q9-m-nzs','medium','g6-jednacine-q',[[2,3,7,6,6],[4,6,1,3,12],[3,4,7,12,12],[2,5,3,10,10],[3,2,5,6,6]],v=>{
    // x/a - 1/b = c/d  (multiply by nzs = v[4]) -> let's use clean integer answers!
    const a=v[0],b=v[1],nzs=v[4];
    // Choose x such that x/a - 1/b = rhs cleanly: let's compute exact answer = a * (c/d + 1/b)
    const rhsNum=v[2],rhsDen=v[3];
    const num=(rhsNum*(nzs/rhsDen)+(nzs/b)),den=nzs/a;
    return{
      prompt:L(`Reši u Q množenjem sa NZS: <b>x/${a} − 1/${b} = ${rhsNum}/${rhsDen}</b>.`,`Реши у Q множењем са НЗС: <b>x/${a} − 1/${b} = ${rhsNum}/${rhsDen}</b>.`),
      answer:num/den,
      hint:L(`Pomnoži celu jednačinu sa NZS = ${nzs}!`,`Помножи целу једначину са НЗС = ${nzs}!`),
      steps:[
        L(`Množenjem sa ${nzs}: ${den}x − ${nzs/b} = ${rhsNum*(nzs/rhsDen)} ⇒ ${den}x = ${num}.`,`Множењем са ${nzs}: ${den}x − ${nzs/b} = ${rhsNum*(nzs/rhsDen)} ⇒ ${den}x = ${num}.`),
        L(`x = ${fracStr(num,den)}.`,`x = ${fracStr(num,den)}.`)
      ]
    };
  }),
  N('q9-a-word','advanced','g6-jednacine-q',[[3,12],[4,15],[5,16],[3,18],[4,21]],v=>{
    // x - x/k = m  => ((k-1)/k)x = m => x = m*k/(k-1)
    const k=v[0],m=v[1],ans=(m*k)/(k-1);
    return{
      prompt:L(`Ako se od nekog racionalnog broja oduzme njegova <b>1/${k}</b>, dobije se <b>${m}</b>. Koji je to broj?`,`Ако се од неког рационалног броја одузме његова <b>1/${k}</b>, добије се <b>${m}</b>. Који је то број?`),
      answer:ans,
      hint:L(`Kada od celog broja (1) oduzmeš 1/${k}, ostaje (${k-1}/${k}) tog broja: (${k-1}/${k}) · x = ${m}.`,`Када од целог броја (1) одузмеш 1/${k}, остаје (${k-1}/${k}) тог броја: (${k-1}/${k}) · x = ${m}.`),
      steps:[
        L(`(${k-1}/${k}) · x = ${m} ⇒ x = ${m} · (${k}/${k-1}) = ${ans}.`,`(${k-1}/${k}) · x = ${m} ⇒ x = ${m} · (${k}/${k-1}) = ${ans}.`)
      ]
    };
  }),

  /* 10. Nejednačine u Q */
  Q('q10-b-ineq','basic','g6-nejednacine-q',[[-1,2,3,'<','>'],[-1,3,2,'>','<'],[-2,3,4,'<=','>='],[-3,4,6,'>=','<='],[-2,5,4,'<','>']],v=>{
    const val=(v[2]*v[1])/v[0];
    return{
      prompt:L(`Reši nejednačinu u Q (zapiši npr. <code>x > -6</code>): <b>(${v[0]}/${v[1]}) · x ${v[3].replace('<=','≤').replace('>=','≥')} ${v[2]}</b>.`,`Реши неједначину у Q (запиши нпр. <code>x > -6</code>): <b>(${v[0]}/${v[1]}) · x ${v[3].replace('<=','≤').replace('>=','≥')} ${v[2]}</b>.`),
      answer:`x ${v[4]} ${val}`,
      placeholder:L('npr. x > -6','нпр. x > -6'),
      hint:L('Množiš negativnim recipročnim brojem — OBAVEZNO okreni znak nejednakosti!','Множиш негативним реципрочним бројем — ОБАВЕЗНО окрени знак неједнакости!'),
      steps:[
        L(`Množimo sa (${v[1]}/${v[0]}) i okrećemo znak: x ${v[4].replace('<=','≤').replace('>=','≥')} ${fmt(val)}.`,`Множимо са (${v[1]}/${v[0]}) и окрећемо знак: x ${v[4].replace('<=','≤').replace('>=','≥')} ${fmt(val)}.`)
      ]
    };
  }),
  N('q10-m-maxint','medium','g6-nejednacine-q',[[2,3,-2,-3],[2,5,-2,-4],[3,4,-4,-3],[4,5,-5,-3],[2,7,-2,-5]],v=>{
    // ax + b < c -> ax < c - b -> x < (c-b)/a (all negative non-integer)
    const num=v[2]-v[1],den=v[0],maxInt=v[3],eq=den===3?'≈':'=';
    return{
      prompt:L(`Odredi NAJVEĆI ceo broj x koji zadovoljava nejednačinu <b>${v[0]}x + ${v[1]} < ${fmt(v[2])}</b>.`,`Одреди НАЈВЕЋИ цео број x који задовољава неједначину <b>${v[0]}x + ${v[1]} < ${fmt(v[2])}</b>.`),
      answer:maxInt,
      hint:L('Reši nejednačinu u Q, pa na brojevnoj pravoj pronađi prvi ceo broj strogo LEVO od dobijenog razlomka!','Реши неједначину у Q, па на бројевној правој пронађи први цео број строго ЛЕВО од добијеног разломка!'),
      steps:[
        L(`${v[0]}x < ${fmt(num)} ⇒ x < ${fracStr(num,den)} (${eq} ${fmt(Number((num/den).toFixed(2))).replace('.',',')}).`,`${v[0]}x < ${fmt(num)} ⇒ x < ${fracStr(num,den)} (${eq} ${fmt(Number((num/den).toFixed(2))).replace('.',',')}).`),
        L(`Najveći ceo broj strogo manji od toga je ${fmt(maxInt)}.`,`Највећи цео број строго мањи од тога је ${fmt(maxInt)}.`)
      ]
    };
  }),
  Q('q10-a-ineq','advanced','g6-nejednacine-q',[[1.4,0.6,2,2.6,-4],[2.0,0.5,2,3.5,-5],[1.8,0.4,1,3.0,-4],[1.5,0.5,1,2.5,-3],[2.2,0.4,3,3.0,-5]],v=>{
    // a - b*(x + c) >= d => -b*(x + c) >= d - a => x + c <= (a - d)/b => x <= (a - d)/b - c
    const rhs1=Math.round((v[3]-v[0])*100)/100;
    const rhs2=Math.round(((v[0]-v[3])/v[1])*100)/100;
    const val=Math.round((rhs2-v[2])*1000)/1000;
    return{
      prompt:L(`Reši u Q (zapiši npr. <code>x <= -4</code>): <b>${String(v[0]).replace('.',',')} − ${String(v[1]).replace('.',',')} · (x + ${v[2]}) ≥ ${String(v[3]).replace('.',',')}</b>.`,`Реши у Q (запиши нпр. <code>x <= -4</code>): <b>${String(v[0]).replace('.',',')} − ${String(v[1]).replace('.',',')} · (x + ${v[2]}) ≥ ${String(v[3]).replace('.',',')}</b>.`),
      answer:`x <= ${val}`,
      placeholder:L('npr. x <= -4','нпр. x <= -4'),
      hint:L('Prvo prebaci prvi broj desno, zatim podeli negativnim brojem ispred zagrade uz OBAVEZNO okretanje znaka ≥ u ≤!','Прво пребаци први број десно, затим подели негативним бројем испред заграде уз ОБАВЕЗНО окретање знака ≥ у ≤!'),
      steps:[
        L(`−${String(v[1]).replace('.',',')} · (x + ${v[2]}) ≥ ${String(rhs1).replace('.',',')} ⇒ delimo sa −${String(v[1]).replace('.',',')} i okrećemo znak: x + ${v[2]} ≤ ${fmt(rhs2)}.`,`−${String(v[1]).replace('.',',')} · (x + ${v[2]}) ≥ ${String(rhs1).replace('.',',')} ⇒ делимо са −${String(v[1]).replace('.',',')} и окрећемо знак: x + ${v[2]} ≤ ${fmt(rhs2)}.`),
        L(`x ≤ ${fmt(rhs2)} − ${v[2]} ⇒ x ≤ ${fmt(val)}.`,`x ≤ ${fmt(rhs2)} − ${v[2]} ⇒ x ≤ ${fmt(val)}.`)
      ]
    };
  })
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
window.MatematikONPracticeAreas['racionalni-brojevi']={
  id:'racionalni-brojevi',
  grade:6,
  title:L('Racionalni brojevi','Рационални бројеви'),
  topics,
  templates,
  testId:'g6-test-racionalni',
  build,
  validate
};
})();
