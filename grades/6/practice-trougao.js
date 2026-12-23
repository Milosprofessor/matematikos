(function(){
const L=(a,b)=>[a,b];
const ch=(value,a,b)=>({value:String(value),label:L(String(a),String(b))});
const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});
const yesNo=[ch('yes','Da','Да'),ch('no','Ne','Не')];

const topics={
  'g6-pojam-vrste-trougla':L('Pojam, elementi i vrste trougla','Појам, елементи и врсте троугла'),
  'g6-zbir-uglova-trougla':L('Zbir unutrašnjih uglova trougla','Збир унутрашњих углова троугла'),
  'g6-spoljasnji-uglovi-trougla':L('Spoljašnji uglovi trougla','Спољашњи углови троугла'),
  'g6-uglovi-transverzala':L('Uglovi na transverzali','Углови на трансверзали'),
  'g6-odnos-stranica-nejednakost':L('Odnos stranica i uglova i nejednakost trougla','Однос страница и углова и неједнакост троугла'),
  'g6-podudarnost-trouglova':L('Podudarnost trouglova (SSS, SUS, USU, SSU)','Подударност троуглова (SSS, SUS, USU, SSU)'),
  'g6-znacajne-tacke-trougla':L('Značajne tačke i kružnice trougla','Значајне тачке и кружнице троугла'),
  'g6-konstrukcije-trouglova':L('Konstrukcije trouglova (lenjir i šestar)','Конструкције троуглова (лењир и шестар)')
};

const templates=[
  /* 1. Pojam, elementi i vrste trougla */
  N('t1-b-obim-jk','basic','g6-pojam-vrste-trougla',[[8,11],[10,13],[6,9],[12,15],[14,10]],v=>({
    prompt:L(`Osnovica jednakokrakog trougla je <b>${v[0]} cm</b>, a krak je <b>${v[1]} cm</b>. Izračunaj obim trougla (u cm).`,`Основица једнакокраког троугла је <b>${v[0]} cm</b>, а крак је <b>${v[1]} cm</b>. Израчунај обим троугла (у cm).`),
    answer:v[0]+2*v[1],unit:' cm',
    hint:L('Obim jednakokrakog trougla je O = a + 2b (jedna osnovica i dva jednaka kraka).','Обим једнакокраког троугла је O = a + 2b (једна основица и два једнака крака).'),
    steps:[
      L(`O = ${v[0]} + 2 · ${v[1]} = ${v[0]} + ${2*v[1]}.`,`O = ${v[0]} + 2 · ${v[1]} = ${v[0]} + ${2*v[1]}.`),
      L(`O = ${v[0]+2*v[1]} cm.`,`O = ${v[0]+2*v[1]} cm.`)
    ]
  })),
  N('t1-m-krak','medium','g6-pojam-vrste-trougla',[[38,12],[44,10],[52,16],[34,8],[60,18]],v=>({
    prompt:L(`Obim jednakokrakog trougla je <b>${v[0]} cm</b>, a osnovica je <b>${v[1]} cm</b>. Izračunaj dužinu kraka (u cm).`,`Обим једнакокраког троугла је <b>${v[0]} cm</b>, а основица је <b>${v[1]} cm</b>. Израчунај дужину крака (у cm).`),
    answer:(v[0]-v[1])/2,unit:' cm',
    hint:L('Oduzmi osnovicu od obima, pa dobijenu vrednost podeli sa 2.','Одузми основицу од обима, па добијену вредност подели са 2.'),
    steps:[
      L(`2b = O − a = ${v[0]} − ${v[1]} = ${v[0]-v[1]} cm.`,`2b = O − a = ${v[0]} − ${v[1]} = ${v[0]-v[1]} cm.`),
      L(`b = ${v[0]-v[1]} : 2 = ${(v[0]-v[1])/2} cm.`,`b = ${v[0]-v[1]} : 2 = ${(v[0]-v[1])/2} cm.`)
    ]
  })),
  N('t1-a-diff','advanced','g6-pojam-vrste-trougla',[[3,39],[4,47],[5,46],[6,51],[2,34]],v=>{
    const a=(v[1]-2*v[0])/3,b=a+v[0];
    return{
      prompt:L(`Krak jednakokrakog trougla je za <b>${v[0]} cm</b> duži od osnovice, a obim trougla je <b>${v[1]} cm</b>. Kolika je dužina kraka (u cm)?`,`Крак једнакокраког троугла је за <b>${v[0]} cm</b> дужи од основице, а обим троугла је <b>${v[1]} cm</b>. Колика је дужина крака (у cm)?`),
      answer:b,unit:' cm',
      hint:L('Obeleži osnovicu sa a, a krak sa a + razlika; tada je a + 2(a + d) = O.','Обележи основицу са a, а крак са a + разлика; тада је a + 2(a + d) = O.'),
      steps:[
        L(`a + 2(a + ${v[0]}) = ${v[1]} ⇒ 3a + ${2*v[0]} = ${v[1]} ⇒ 3a = ${v[1]-2*v[0]} ⇒ a = ${a} cm.`,`a + 2(a + ${v[0]}) = ${v[1]} ⇒ 3a + ${2*v[0]} = ${v[1]} ⇒ 3a = ${v[1]-2*v[0]} ⇒ a = ${a} cm.`),
        L(`Krak je b = ${a} + ${v[0]} = ${b} cm.`,`Крак је b = ${a} + ${v[0]} = ${b} cm.`)
      ]
    };
  }),

  /* 2. Zbir unutrašnjih uglova trougla */
  N('t2-b-third','basic','g6-zbir-uglova-trougla',[[48,67],[55,72],[36,84],[102,43],[61,59]],v=>({
    prompt:L(`Dva unutrašnja ugla trougla iznose <b>${v[0]}°</b> i <b>${v[1]}°</b>. Izračunaj treći ugao (u stepenima).`,`Два унутрашња угла троугла износе <b>${v[0]}°</b> и <b>${v[1]}°</b>. Израчунај трећи угао (у степенима).`),
    answer:180-v[0]-v[1],unit:'°',
    hint:L('Zbir sva tri unutrašnja ugla svakog trougla je 180°.','Збир сва три унутрашња угла сваког троугла је 180°.'),
    steps:[
      L(`Zbir poznatih uglova: ${v[0]}° + ${v[1]}° = ${v[0]+v[1]}°.`,`Збир познатих углова: ${v[0]}° + ${v[1]}° = ${v[0]+v[1]}°.`),
      L(`Treći ugao: 180° − ${v[0]+v[1]}° = ${180-v[0]-v[1]}°.`,`Трећи угао: 180° − ${v[0]+v[1]}° = ${180-v[0]-v[1]}°.`)
    ]
  })),
  N('t2-m-jk-base','medium','g6-zbir-uglova-trougla',[40,56,74,108,124],v=>({
    prompt:L(`Ugao pri vrhu jednakokrakog trougla iznosi <b>${v}°</b>. Izračunaj jedan ugao na osnovici (u stepenima).`,`Угао при врху једнакокраког троугла износи <b>${v}°</b>. Израчунај један угао на основици (у степенима).`),
    answer:(180-v)/2,unit:'°',
    hint:L('Uglovi na osnovici jednakokrakog trougla su jednaki: β = (180° − α) : 2.','Углови на основици једнакокраког троугла су једнаки: β = (180° − α) : 2.'),
    steps:[
      L(`2β = 180° − ${v}° = ${180-v}°.`,`2β = 180° − ${v}° = ${180-v}°.`),
      L(`β = ${180-v}° : 2 = ${(180-v)/2}°.`,`β = ${180-v}° : 2 = ${(180-v)/2}°.`)
    ]
  })),
  N('t2-a-ratio','advanced','g6-zbir-uglova-trougla',[[2,3,4],[1,2,3],[3,4,5],[2,3,5],[1,3,5]],v=>{
    const s=v[0]+v[1]+v[2],k=180/s,mx=Math.max(...v)*k;
    return{
      prompt:L(`Unutrašnji uglovi trougla odnose se kao <b>${v[0]} : ${v[1]} : ${v[2]}</b>. Koliki je NAJVEĆI ugao tog trougla (u stepenima)?`,`Унутрашњи углови троугла односе се као <b>${v[0]} : ${v[1]} : ${v[2]}</b>. Колики је НАЈВЕЋИ угао тог троугла (у степенима)?`),
      answer:mx,unit:'°',
      hint:L('Obeleži uglove sa ak, bk, ck i reši (a + b + c)k = 180°.','Обележи углове са ak, bk, ck и реши (a + b + c)k = 180°.'),
      steps:[
        L(`${s}k = 180° ⇒ k = ${k}°.`,`${s}k = 180° ⇒ k = ${k}°.`),
        L(`Najveći ugao je ${Math.max(...v)} · ${k}° = ${mx}°.`,`Највећи угао је ${Math.max(...v)} · ${k}° = ${mx}°.`)
      ]
    };
  }),

  /* 3. Spoljašnji uglovi trougla */
  N('t3-b-ext','basic','g6-spoljasnji-uglovi-trougla',[[42,75],[58,64],[39,86],[67,48],[51,73]],v=>({
    prompt:L(`Dva unutrašnja ugla trougla su <b>α = ${v[0]}°</b> i <b>β = ${v[1]}°</b>. Izračunaj spoljašnji ugao <b>γ₁</b> kod trećeg temena.`,`Два унутрашња угла троугла су <b>α = ${v[0]}°</b> и <b>β = ${v[1]}°</b>. Израчунај спољашњи угао <b>γ₁</b> код трећег темена.`),
    answer:v[0]+v[1],unit:'°',
    hint:L('Spoljašnji ugao jednak je zbiru dva nesusedna unutrašnja ugla: γ₁ = α + β!','Спољашњи угао једнак је збиру два несуседна унутрашња угла: γ₁ = α + β!'),
    steps:[
      L(`γ₁ = α + β = ${v[0]}° + ${v[1]}° = ${v[0]+v[1]}°.`,`γ₁ = α + β = ${v[0]}° + ${v[1]}° = ${v[0]+v[1]}°.`)
    ]
  })),
  N('t3-m-ext-sum','medium','g6-spoljasnji-uglovi-trougla',[[125,115],[134,118],[142,108],[112,138],[128,122]],v=>({
    prompt:L(`Dva spoljašnja ugla trougla iznose <b>${v[0]}°</b> i <b>${v[1]}°</b>. Izračunaj treći UNUTRAŠNJI ugao <b>γ</b>.`,`Два спољашња угла троугла износе <b>${v[0]}°</b> и <b>${v[1]}°</b>. Израчунај трећи УНУТРАШЊИ угао <b>γ</b>.`),
    answer:180-(360-v[0]-v[1]),unit:'°',
    hint:L('Prvo nađi treći spoljašnji ugao γ₁ = 360° − (α₁ + β₁), a zatim γ = 180° − γ₁.','Прво нађи трећи спољашњи угао γ₁ = 360° − (α₁ + β₁), а затим γ = 180° − γ₁.'),
    steps:[
      L(`γ₁ = 360° − (${v[0]}° + ${v[1]}°) = 360° − ${v[0]+v[1]}° = ${360-v[0]-v[1]}°.`,`γ₁ = 360° − (${v[0]}° + ${v[1]}°) = 360° − ${v[0]+v[1]}° = ${360-v[0]-v[1]}°.`),
      L(`γ = 180° − ${360-v[0]-v[1]}° = ${180-(360-v[0]-v[1])}°.`,`γ = 180° − ${360-v[0]-v[1]}° = ${180-(360-v[0]-v[1])}°.`)
    ]
  })),
  N('t3-a-ext-ratio','advanced','g6-spoljasnji-uglovi-trougla',[[3,4,5],[4,5,6],[5,6,7],[3,5,7],[2,3,4]],v=>{
    const s=v[0]+v[1]+v[2],k=360/s,maxExt=Math.max(...v)*k,minInt=180-maxExt;
    return{
      prompt:L(`Spoljašnji uglovi trougla odnose se kao <b>${v[0]} : ${v[1]} : ${v[2]}</b>. Koliki je NAJMANJI unutrašnji ugao trougla?`,`Спољашњи углови троугла односе се као <b>${v[0]} : ${v[1]} : ${v[2]}</b>. Колики је НАЈМАЊИ унутрашњи угао троугла?`),
      answer:minInt,unit:'°',
      hint:L('Zbir spoljašnjih uglova je 360°! Najmanji unutrašnji je suplement NAJVEĆEG spoljašnjeg ugla.','Збир спољашњих углова је 360°! Најмањи унутрашњи је суплемент НАЈВЕЋЕГ спољашњег угла.'),
      steps:[
        L(`${s}k = 360° ⇒ k = ${k}°. Najveći spoljašnji ugao je ${Math.max(...v)} · ${k}° = ${maxExt}°.`,`${s}k = 360° ⇒ k = ${k}°. Највећи спољашњи угао је ${Math.max(...v)} · ${k}° = ${maxExt}°.`),
        L(`Najmanji unutrašnji ugao je 180° − ${maxExt}° = ${minInt}°.`,`Најмањи унутрашњи угао је 180° − ${maxExt}° = ${minInt}°.`)
      ]
    };
  }),

  /* 4. Uglovi na transverzali */
  N('t4-b-trans','basic','g6-uglovi-transverzala',[64,118,52,135,73],a=>({
    prompt:L(`Paralelne prave p i q presečene su transverzalom t. Jedan unutrašnji ugao je <b>${a}°</b>. Koliki je njemu SUPROTAN unutrašnji ugao (sa iste strane transverzale)?`,`Паралелне праве p и q пресечене су трансверзалом t. Један унутрашњи угао је <b>${a}°</b>. Колики је њему СУПРОТАН унутрашњи угао (са исте стране трансверзале)?`),
    answer:180-a,unit:'°',
    hint:L('Suprotni unutrašnji uglovi na paralelnim pravama (slovo C) suplementni su — zbir im je 180°.','Супротни унутрашњи углови на паралелним правама (слово C) суплементни су — збир им је 180°.'),
    steps:[
      L(`β = 180° − ${a}° = ${180-a}°.`,`β = 180° − ${a}° = ${180-a}°.`)
    ]
  })),
  N('t4-m-diff','medium','g6-uglovi-transverzala',[24,36,44,52,28],d=>({
    prompt:L(`Dva unutrašnja suprotna ugla na paralelnim pravama razlikuju se za <b>${d}°</b>. Koliki je VEĆI od ta dva ugla?`,`Два унутрашња супротна угла на паралелним правама разликују се за <b>${d}°</b>. Колики је ВЕЋИ од та два угла?`),
    answer:(180+d)/2,unit:'°',
    hint:L('Reši sistem α + β = 180° i α − β = d (odnosno β + (β + d) = 180°).','Реши систем α + β = 180° и α − β = d (односно β + (β + d) = 180°).'),
    steps:[
      L(`2α = 180° + ${d}° = ${180+d}° ⇒ α = ${(180+d)/2}°.`,`2α = 180° + ${d}° = ${180+d}° ⇒ α = ${(180+d)/2}°.`),
      L(`Manji je ${(180-d)/2}° (provera: ${(180+d)/2}° + ${(180-d)/2}° = 180°).`,`Мањи је ${(180-d)/2}° (провера: ${(180+d)/2}° + ${(180-d)/2}° = 180°).`)
    ]
  })),
  N('t4-a-zigzag','advanced','g6-uglovi-transverzala',[[34,48],[42,53],[29,61],[55,37],[46,44]],v=>({
    prompt:L(`Između paralelnih pravih p ∥ q nacrtana je izlomljena linija A–M–B tako da AM sa p gradi oštar ugao <b>${v[0]}°</b>, a BM sa q (sa iste strane preloma) gradi oštar ugao <b>${v[1]}°</b>. Koliki je ugao <b>∠AMB</b>?`,`Између паралелних правих p ∥ q нацртана је изломљена линија A–M–B тако да AM са p гради оштар угао <b>${v[0]}°</b>, а BM са q (са исте стране прелома) гради оштар угао <b>${v[1]}°</b>. Колики је угао <b>∠AMB</b>?`),
    answer:v[0]+v[1],unit:'°',
    hint:L('Povuci pomoćnu pravu r ∥ p ∥ q kroz teme preloma M — naizmenični uglovi dele ∠AMB na dva poznata dela!','Повуци помоћну праву r ∥ p ∥ q кроз теме прелома M — наизменични углови деле ∠AMB на два позната дела!'),
    steps:[
      L(`Pomoćna prava kroz M paralelna sa p i q deli ∠AMB na dva naizmenična ugla: ${v[0]}° i ${v[1]}°.`,`Помоћна права кроз M паралелна са p и q дели ∠AMB на два наизменична угла: ${v[0]}° и ${v[1]}°.`),
      L(`∠AMB = ${v[0]}° + ${v[1]}° = ${v[0]+v[1]}°.`,`∠AMB = ${v[0]}° + ${v[1]}° = ${v[0]+v[1]}°.`)
    ]
  })),

  /* 5. Odnos stranica i uglova i nejednakost trougla */
  C('t5-b-tri-ineq','basic','g6-odnos-stranica-nejednakost',[[5,7,11,'yes'],[4,6,10,'no'],[3,8,12,'no'],[7,9,14,'yes'],[6,6,12,'no']],v=>({
    prompt:L(`Da li postoji trougao čije su stranice <b>${v[0]} cm, ${v[1]} cm i ${v[2]} cm</b>?`,`Да ли постоји троугао чије су странице <b>${v[0]} cm, ${v[1]} cm и ${v[2]} cm</b>?`),
    answer:v[3],choices:yesNo,
    hint:L('Saberi dve kraće stranice: zbir mora biti STROGO VEĆI od najduže stranice!','Сабери две краће странице: збир мора бити СТРОГО ВЕЋИ од најдуже странице!'),
    steps:[
      L(`${v[0]} + ${v[1]} = ${v[0]+v[1]} ${v[3]==='yes'?'>':'≤'} ${v[2]} ⇒ trougao ${v[3]==='yes'?'postoji':'ne postoji'}.`,`${v[0]} + ${v[1]} = ${v[0]+v[1]} ${v[3]==='yes'?'>':'≤'} ${v[2]} ⇒ троугао ${v[3]==='yes'?'постоји':'не постоји'}.`)
    ]
  })),
  N('t5-m-max-c','medium','g6-odnos-stranica-nejednakost',[[5,9],[7,12],[6,11],[8,14],[4,10]],v=>({
    prompt:L(`Dve stranice trougla su <b>a = ${v[0]} cm</b> i <b>b = ${v[1]} cm</b>. Koja je NAJVEĆA moguća celobrojna dužina treće stranice c (u cm)?`,`Две странице троугла су <b>a = ${v[0]} cm</b> и <b>b = ${v[1]} cm</b>. Која је НАЈВЕЋА могућа целобројна дужина треће странице c (у cm)?`),
    answer:v[0]+v[1]-1,unit:' cm',
    hint:L('Mora važiti c < a + b (strogo manje!), pa je najveći ceo broj za 1 manji od zbira.','Мора важити c < a + b (строго мање!), па је највећи цео број за 1 мањи од збира.'),
    steps:[
      L(`c < ${v[0]} + ${v[1]} = ${v[0]+v[1]}.`,`c < ${v[0]} + ${v[1]} = ${v[0]+v[1]}.`),
      L(`Najveći ceo broj manji od ${v[0]+v[1]} je ${v[0]+v[1]-1} cm.`,`Највећи цео број мањи од ${v[0]+v[1]} је ${v[0]+v[1]-1} cm.`)
    ]
  })),
  N('t5-a-count-c','advanced','g6-odnos-stranica-nejednakost',[[5,9],[6,11],[4,8],[7,10],[3,7]],v=>({
    prompt:L(`Dve stranice trougla su <b>${v[0]} cm</b> i <b>${v[1]} cm</b>. Koliko ukupno CELOBROJNIH dužina može imati treća stranica c?`,`Две странице троугла су <b>${v[0]} cm</b> и <b>${v[1]} cm</b>. Колико укупно ЦЕЛОБРОЈНИХ дужина може имати трећа страница c?`),
    answer:2*v[0]-1,
    hint:L('Zapiši |a − b| < c < a + b i prebroj cele brojeve strogo između razlike i zbira!','Запиши |a − b| < c < a + b и преброј целе бројеве строго између разлике и збира!'),
    steps:[
      L(`${v[1]-v[0]} < c < ${v[0]+v[1]} ⇒ c ∈ {${v[1]-v[0]+1}, …, ${v[0]+v[1]-1}}.`,`${v[1]-v[0]} < c < ${v[0]+v[1]} ⇒ c ∈ {${v[1]-v[0]+1}, …, ${v[0]+v[1]-1}}.`),
      L(`Ukupno: (${v[0]+v[1]-1}) − (${v[1]-v[0]+1}) + 1 = ${2*v[0]-1} celobrojnih vrednosti.`,`Укупно: (${v[0]+v[1]-1}) − (${v[1]-v[0]+1}) + 1 = ${2*v[0]-1} целобројних вредности.`)
    ]
  })),

  /* 6. Podudarnost trouglova */
  C('t6-b-stav','basic','g6-podudarnost-trouglova',[
    ['AB = DE, BC = EF, AC = DF','SSS','Sve tri odgovarajuće stranice su jednake.','Све три одговарајуће странице су једнаке.'],
    ['AB = DE, AC = DF, ∠A = ∠D','SUS','Dve stranice i ugao ZAHVAĆEN između njih su jednaki.','Две странице и угао ЗАХВАЋЕН између њих су једнаки.'],
    ['BC = EF, ∠B = ∠E, ∠C = ∠F','USU','Jedna stranica i dva ugla nalegla na nju su jednaki.','Једна страница и два угла налегла на њу су једнаки.'],
    ['∠A = ∠D, ∠B = ∠E, ∠C = ∠F','NIJE','Tri jednaka ugla (UUU) NISU dovoljna za podudarnost — potrebna je bar jedna stranica!','Три једнака угла (UUU) НИСУ довољна за подударност — потребна је бар једна страница!'],
    ['AB = DE, BC = EF, ∠B = ∠E','SUS','Dve stranice (AB i BC) i zahvaćeni ugao ∠B su jednaki.','Две странице (AB и BC) и захваћени угао ∠B су једнаки.']
  ],v=>({
    prompt:L(`Za trouglove △ABC i △DEF važi: <b>${v[0]}</b>. Po kom stavu su oni podudarni?`,`За троуглове △ABC и △DEF важи: <b>${v[0]}</b>. По ком ставу су они подударни?`),
    answer:v[1],
    choices:[ch('SSS','SSS','SSS'),ch('SUS','SUS','SUS'),ch('USU','USU','USU'),ch('NIJE','Nisu nužno podudarni','Нису нужно подударни')],
    hint:L('Proveri da li postoji bar jedna jednaka stranica i gde se nalazi ugao u odnosu na stranice.','Провери да ли постоји бар једна једнака страница и где се налази угао у односу на странице.'),
    steps:[L(v[2],v[3])]
  })),
  N('t6-m-elem','medium','g6-podudarnost-trouglova',[[7,9,11],[6,8,10],[5,12,13],[8,10,14],[9,11,15]],v=>({
    prompt:L(`Dato je <b>△ABC ≅ △KLM</b>, gde je AB = ${v[0]} cm, LM = ${v[1]} cm i KM = ${v[2]} cm. Izračunaj obim trougla △ABC (u cm).`,`Дато је <b>△ABC ≅ △KLM</b>, где је AB = ${v[0]} cm, LM = ${v[1]} cm и KM = ${v[2]} cm. Израчунај обим троугла △ABC (у cm).`),
    answer:v[0]+v[1]+v[2],unit:' cm',
    hint:L('Iz redosleda temena A↔K, B↔L, C↔M sledi BC = LM i AC = KM.','Из редоследа темена A↔K, B↔L, C↔M следи BC = LM и AC = KM.'),
    steps:[
      L(`BC = LM = ${v[1]} cm, AC = KM = ${v[2]} cm.`,`BC = LM = ${v[1]} cm, AC = KM = ${v[2]} cm.`),
      L(`O(△ABC) = ${v[0]} + ${v[1]} + ${v[2]} = ${v[0]+v[1]+v[2]} cm.`,`O(△ABC) = ${v[0]} + ${v[1]} + ${v[2]} = ${v[0]+v[1]+v[2]} cm.`)
    ]
  })),
  N('t6-a-ang','advanced','g6-podudarnost-trouglova',[[48,65],[54,72],[37,81],[62,49],[44,76]],v=>({
    prompt:L(`Dato je <b>△ABC ≅ △PQR</b>. Ako je <b>∠A = ${v[0]}°</b> i <b>∠Q = ${v[1]}°</b>, izračunaj ugao <b>∠R</b> (u stepenima).`,`Дато је <b>△ABC ≅ △PQR</b>. Ако је <b>∠A = ${v[0]}°</b> и <b>∠Q = ${v[1]}°</b>, израчунај угао <b>∠R</b> (у степенима).`),
    answer:180-v[0]-v[1],unit:'°',
    hint:L('Po podudarnosti je ∠P = ∠A, a zatim u △PQR primeni ∠P + ∠Q + ∠R = 180°.','По подударности је ∠P = ∠A, а затим у △PQR примени ∠P + ∠Q + ∠R = 180°.'),
    steps:[
      L(`Iz △ABC ≅ △PQR sledi ∠P = ∠A = ${v[0]}°.`,`Из △ABC ≅ △PQR следи ∠P = ∠A = ${v[0]}°.`),
      L(`∠R = 180° − (${v[0]}° + ${v[1]}°) = ${180-v[0]-v[1]}°.`,`∠R = 180° − (${v[0]}° + ${v[1]}°) = ${180-v[0]-v[1]}°.`)
    ]
  })),

  /* 7. Značajne tačke i kružnice trougla */
  C('t7-b-match','basic','g6-znacajne-tacke-trougla',[
    ['simetrala stranica','симетрала страница','O','Presek simetrala stranica je centar opisane kružnice O.','Пресек симетрала страница је центар описане кружнице O.'],
    ['simetrala unutrašnjih uglova','симетрала унутрашњих углова','S','Presek simetrala uglova je centar upisane kružnice S.','Пресек симетрала углова је центар уписане кружнице S.'],
    ['težišnih duži','тежишних дужи','T','Presek težišnih duži je težište trougla T.','Пресек тежишних дужи је тежиште троугла T.'],
    ['visina trougla','висина троугла','H','Presek pravih koje sadrže visine je ortocentar H.','Пресек правих које садрже висине је ортоцентар H.'],
    ['središte hipotenuze pravouglog trougla','средиште хипотенузе правоуглог троугла','O','Kod pravouglog trougla centar opisane kružnice O je tačno na središtu hipotenuze!','Код правоуглог троугла центар описане кружнице O је тачно на средишту хипотенузе!']
  ],v=>({
    prompt:L(`Koja značajna tačka trougla predstavlja presek/položaj: <b>${v[0]}</b>?`,`Која значајна тачка троугла представља пресек/положај: <b>${v[1]}</b>?`),
    answer:v[2],
    choices:[
      ch('O','O (centar opisane)','O (центар описане)'),
      ch('S','S (centar upisane)','S (центар уписане)'),
      ch('T','T (težište)','T (тежиште)'),
      ch('H','H (ortocentar)','H (ортоцентар)')
    ],
    hint:L('Podseti se: O = opisana (sim. stranica), S = upisana (sim. uglova), T = težište (težišne), H = ortocentar (visine).','Подсети се: O = описана (сим. страница), S = уписана (сим. углова), T = тежиште (тежишне), H = ортоцентар (висине).'),
    steps:[L(v[3],v[4])]
  })),
  N('t7-m-teziste','medium','g6-znacajne-tacke-trougla',[12,15,18,21,27],t=>({
    prompt:L(`Težišna duž AA₁ trougla ima dužinu <b>${t} cm</b>. Koliko je rastojanje od temena A do težišta T (duž AT, u cm)?`,`Тежишна дуж AA₁ троугла има дужину <b>${t} cm</b>. Колико је растојање од темена A до тежишта T (дуж AT, у cm)?`),
    answer:(2*t)/3,unit:' cm',
    hint:L('Težište T deli težišnu duž u odnosu 2 : 1 od temena ka stranici (AT = 2/3 od cele duži).','Тежиште T дели тежишну дуж у односу 2 : 1 од темена ка страници (AT = 2/3 од целе дужи).'),
    steps:[
      L(`Jedan deo je TA₁ = ${t} : 3 = ${t/3} cm.`,`Један део је TA₁ = ${t} : 3 = ${t/3} cm.`),
      L(`AT = 2 · ${t/3} = ${(2*t)/3} cm.`,`AT = 2 · ${t/3} = ${(2*t)/3} cm.`)
    ]
  })),
  N('t7-a-rect-R','advanced','g6-znacajne-tacke-trougla',[12,18,24,30,36],c=>({
    prompt:L(`Hipotenuza pravouglog trougla ABC (∠C = 90°) iznosi <b>c = ${c} cm</b>. Koliko je rastojanje od temena C do težišta T tog trougla (u cm)?`,`Хипотенуза правоуглог троугла ABC (∠C = 90°) износи <b>c = ${c} cm</b>. Колико је растојање од темена C до тежишта T тог троугла (у cm)?`),
    answer:c/3,unit:' cm',
    hint:L('Težišna duž na hipotenuzu jednaka je R = c/2, a težište T uzima 2/3 od te duži!','Тежишна дуж на хипотенузу једнака је R = c/2, а тежиште T узима 2/3 од те дужи!'),
    steps:[
      L(`Težišna duž na hipotenuzu je t_c = R = c : 2 = ${c} : 2 = ${c/2} cm.`,`Тежишна дуж на хипотенузу је t_c = R = c : 2 = ${c} : 2 = ${c/2} cm.`),
      L(`CT = (2/3) · ${c/2} = ${c/3} cm.`,`CT = (2/3) · ${c/2} = ${c/3} cm.`)
    ]
  })),

  /* 8. Konstrukcije trouglova */
  C('t8-b-disk','basic','g6-konstrukcije-trouglova',[
    ['USU: c = 6 cm, α = 70°, β = 85°','УСУ: c = 6 cm, α = 70°, β = 85°','yes','70° + 85° = 155° < 180° ⇒ konstrukcija ima jedinstveno rešenje.','70° + 85° = 155° < 180° ⇒ конструкција има јединствено решење.'],
    ['USU: c = 5 cm, α = 105°, β = 80°','УСУ: c = 5 cm, α = 105°, β = 80°','no','105° + 80° = 185° > 180° ⇒ kraci se ne seku, NEMA rešenje.','105° + 80° = 185° > 180° ⇒ краци се не секу, НЕМА решење.'],
    ['Pravougli: hipotenuza c = 8 cm, kateta a = 8 cm','Правоугли: хипотенуза c = 8 cm, катета a = 8 cm','no','Kateta mora biti strogo kraća od hipotenuze (a < c) ⇒ NEMA rešenje.','Катета мора бити строго краћа од хипотенузе (a < c) ⇒ НЕМА решење.'],
    ['Pravougli: hipotenuza c = 10 cm, kateta a = 6 cm','Правоугли: хипотенуза c = 10 cm, катета a = 6 cm','yes','a = 6 cm < 10 cm = c ⇒ postoji jedinstveno rešenje.','a = 6 cm < 10 cm = c ⇒ постоји јединствено решење.'],
    ['SSS: a = 4 cm, b = 5 cm, c = 10 cm','ССС: a = 4 cm, b = 5 cm, c = 10 cm','no','4 + 5 = 9 < 10 ⇒ kružnice se ne seku, NEMA rešenje.','4 + 5 = 9 < 10 ⇒ кружнице се не секу, НЕМА решење.']
  ],v=>({
    prompt:L(`Da li sledeća konstrukcija trougla ima rešenje: <b>${v[0]}</b>?`,`Да ли следећа конструкција троугла има решење: <b>${v[1]}</b>?`),
    answer:v[2],choices:yesNo,
    hint:L('Proveri uslov diskusije: za USU je α + β < 180°, za pravougli a < c, za SSS zbir dve kraće > najduže.','Провери услов дискусије: за УСУ је α + β < 180°, за правоугли a < c, за ССС збир две краће > најдуже.'),
    steps:[L(v[3],v[4])]
  })),
  N('t8-m-ang','medium','g6-konstrukcije-trouglova',[[60,15],[90,30],[60,45],[90,15],[60,30]],v=>({
    prompt:L(`Šestarom smo konstruisali ugao od <b>${v[0]}°</b> i na njega nadovezali konstruisani ugao od <b>${v[1]}°</b>. Koliki ugao smo dobili (u stepenima)?`,`Шестаром смо конструисали угао од <b>${v[0]}°</b> и на њега надовезали конструисани угао од <b>${v[1]}°</b>. Колики угао смо добили (у степенима)?`),
    answer:v[0]+v[1],unit:'°',
    hint:L('Nadovezivanjem (sabiranjem) dva ugla dobija se njihov zbir.','Надовезивањем (сабирањем) два угла добија се њихов збир.'),
    steps:[L(`${v[0]}° + ${v[1]}° = ${v[0]+v[1]}°.`,`${v[0]}° + ${v[1]}° = ${v[0]+v[1]}°.`)]
  })),
  N('t8-a-jk-ang','advanced','g6-konstrukcije-trouglova',[30,45,60,75,15],b=>({
    prompt:L(`Konstruisan je jednakokraki trougao kome je osnovica AB = 6 cm, a ugao na osnovici konstruisan šestarom iznosi <b>${b}°</b>. Koliki je ugao pri vrhu C (u stepenima)?`,`Конструисан је једнакокраки троугао коме је основица AB = 6 cm, а угао на основици конструисан шестаром износи <b>${b}°</b>. Колики је угао при врху C (у степенима)?`),
    answer:180-2*b,unit:'°',
    hint:L('Oba ugla na osnovici jednaka su po β, pa je ugao pri vrhu γ = 180° − 2β.','Оба угла на основици једнака су по β, па је угао при врху γ = 180° − 2β.'),
    steps:[
      L(`Zbir uglova na osnovici: 2 · ${b}° = ${2*b}°.`,`Збир углова на основици: 2 · ${b}° = ${2*b}°.`),
      L(`Ugao pri vrhu: 180° − ${2*b}° = ${180-2*b}°.`,`Угао при врху: 180° − ${2*b}° = ${180-2*b}°.`)
    ]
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
window.MatematikONPracticeAreas['trougao']={
  id:'trougao',
  grade:6,
  title:L('Trougao','Троугао'),
  topics,
  templates,
  testId:'g6-test-trougao',
  build,
  validate
};
})();
