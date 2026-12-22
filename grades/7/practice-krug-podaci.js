(function(){
const G7=window.MatematikONG7Catalog;
if(!G7)return;
const L=(lat,cyrl)=>[lat,cyrl];
const fmt=n=>n<0?`−${Math.abs(n)}`:String(n);

const topicTitles={
  'g7-krug-tangenta':L('Kružnica, krug i tangenta','Кружница, круг и тангента'),
  'g7-centralni-periferijski':L('Centralni i periferijski ugao','Централни и периферијски угао'),
  'g7-obim-kruga-luk':L('Obim kruga i dužina kružnog luka','Обим круга и дужина кружног лука'),
  'g7-povrsina-kruga':L('Površina kruga','Површина круга'),
  'g7-isecak-prsten':L('Kružni isečak i kružni prsten','Кружни исечак и кружни прстен'),
  'g7-rotacija':L('Rotacija u ravni','Ротација у равни'),
  'g7-prosek-medijana-mod':L('Obrada podataka — prosek, medijana i mod','Обрада података — просек, медијана и мод'),
  'g7-tabele-frekvencija':L('Tabele frekvencija i statistički dijagrami','Табеле фреквенција и статистички дијаграми')
};

const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});
const CO=(id,level,topic,variants,make)=>({id,level,topic,kind:'coords',variants,make});

const POS_CHOICES=[
  {value:'Tangenta (1 zajednička tačka)',label:L('Tangenta (1 zajednička tačka)','Тангента (1 заједничка тачка)')},
  {value:'Sečica (2 zajedničke tačke)',label:L('Sečica (2 zajedničke tačke)','Сечица (2 заједничке тачке)')},
  {value:'Spoljašnja prava (0 zajedničkih tačaka)',label:L('Spoljašnja prava (0 zajedničkih tačaka)','Спољашња права (0 заједничких тачака)')},
  {value:'Prečnik kružnice',label:L('Prečnik kružnice','Пречник кружнице')}
];

const templates=[
  /* 1. Kružnica, krug i tangenta */
  C('kp1-b-pos','basic','g7-krug-tangenta',[
    [7,7,'Tangenta (1 zajednička tačka)'],
    [8,5,'Sečica (2 zajedničke tačke)'],
    [6,9,'Spoljašnja prava (0 zajedničkih tačaka)'],
    [11,11,'Tangenta (1 zajednička tačka)'],
    [9,4,'Sečica (2 zajedničke tačke)']
  ],v=>({
    prompt:L(`Kružnica ima poluprečnik <b>r = ${v[0]} cm</b>, a rastojanje prave p od centra O iznosi <b>d = ${v[1]} cm</b>. Kakav je položaj prave p u odnosu na kružnicu?`,`Кружница има полупречник <b>r = ${v[0]} cm</b>, а растојање праве p од центра O износи <b>d = ${v[1]} cm</b>. Какав је положај праве p у односу на кружницу?`),
    answer:v[2],
    choices:POS_CHOICES,
    hint:L('Uporedi d i r: d < r ⇒ sečica (2 tačke), d = r ⇒ tangenta (1 tačka), d > r ⇒ spoljašnja prava (0 tačaka)!','Упореди d и r: d < r ⇒ сечица (2 тачке), d = r ⇒ тангента (1 тачка), d > r ⇒ спољашња права (0 тачака)!'),
    steps:[L(`Pošto je d = ${v[1]} cm i r = ${v[0]} cm, zaključujemo: ${v[2]}.`,`Пошто је d = ${v[1]} cm и r = ${v[0]} cm, закључујемо: ${v[2]}.`)]
  })),
  N('kp1-m-tan','medium','g7-krug-tangenta',[[3,5,4],[6,10,8],[5,13,12],[8,17,15],[7,25,24]],v=>({
    prompt:L(`Iz tačke M na rastojanju <b>|OM| = ${v[1]} cm</b> od centra kružnice poluprečnika <b>r = ${v[0]} cm</b> povučena je tangenta MT. Izračunaj dužinu tangentne duži <b>|MT|</b> (u cm).`,`Из тачке M на растојању <b>|OM| = ${v[1]} cm</b> од центра кружнице полупречника <b>r = ${v[0]} cm</b> повучена је тангента MT. Израчунај дужину тангентне дужи <b>|MT|</b> (у cm).`),
    answer:v[2],
    hint:L('OT ⊥ MT ⇒ u pravouglom △OTM hipotenuza je |OM|, pa je |MT| = √(|OM|² − r²)!','OT ⊥ MT ⇒ у правоуглом △OTM хипотенуза је |OM|, па је |MT| = √(|OM|² − r²)!'),
    steps:[L(`|MT| = √(${v[1]}² − ${v[0]}²) = √(${v[1]*v[1]} − ${v[0]*v[0]}) = √${v[2]*v[2]} = ${v[2]} cm.`,`|MT| = √(${v[1]}² − ${v[0]}²) = √(${v[1]*v[1]} − ${v[0]*v[0]}) = √${v[2]*v[2]} = ${v[2]} cm.`)]
  })),
  N('kp1-a-chord','advanced','g7-krug-tangenta',[[5,3,8],[10,6,16],[13,5,24],[17,8,30],[15,9,24]],v=>({
    prompt:L(`Tetiva kružnice poluprečnika <b>r = ${v[0]} cm</b> nalazi se na rastojanju <b>h = ${v[1]} cm</b> od centra. Izračunaj dužinu cele tetive <b>a</b> (u cm).`,`Тетива кружнице полупречника <b>r = ${v[0]} cm</b> налази се на растојању <b>h = ${v[1]} cm</b> од центра. Израчунај дужину целе тетиве <b>a</b> (у cm).`),
    answer:v[2],
    hint:L('Normala iz centra polovi tetivu: prvo nađi a/2 = √(r² − h²), pa pomnoži sa 2!','Нормала из центра полови тетиву: прво нађи a/2 = √(r² − h²), па помножи са 2!'),
    steps:[L(`a/2 = √(${v[0]}² − ${v[1]}²) = ${v[2]/2} cm ⇒ a = 2 · ${v[2]/2} = ${v[2]} cm.`,`a/2 = √(${v[0]}² − ${v[1]}²) = ${v[2]/2} cm ⇒ a = 2 · ${v[2]/2} = ${v[2]} cm.`)]
  })),

  /* 2. Centralni i periferijski ugao */
  N('kp2-b-ang','basic','g7-centralni-periferijski',[[116,58],[140,70],[94,47],[128,64],[86,43]],v=>({
    prompt:L(`Centralni ugao nad lukom AB iznosi <b>α = ${v[0]}°</b>. Koliko stepeni iznosi odgovarajući periferijski ugao <b>β</b>?`,`Централни угао над луком AB износи <b>α = ${v[0]}°</b>. Колико степени износи одговарајући периферијски угао <b>β</b>?`),
    answer:v[1],
    hint:L('Periferijski ugao nad istim lukom je POLOVINA centralnog: β = α : 2!','Периферијски угао над истим луком је ПОЛОВИНА централног: β = α : 2!'),
    steps:[L(`β = ${v[0]}° : 2 = ${v[1]}°.`,`β = ${v[0]}° : 2 = ${v[1]}°.`)]
  })),
  N('kp2-m-sum','medium','g7-centralni-periferijski',[[150,50],[162,54],[135,45],[180,60],[126,42]],v=>({
    prompt:L(`Zbir centralnog ugla α i odgovarajućeg periferijskog ugla β nad istim lukom iznosi <b>${v[0]}°</b>. Odredi periferijski ugao <b>β</b> (u stepenima).`,`Збир централног угла α и одговарајућег периферијског угла β над истим луком износи <b>${v[0]}°</b>. Одреди периферијски угао <b>β</b> (у степенима).`),
    answer:v[1],
    hint:L('Pošto je α = 2β, zbir je α + β = 2β + β = 3β!','Пошто је α = 2β, збир је α + β = 2β + β = 3β!'),
    steps:[L(`3β = ${v[0]}° ⇒ β = ${v[0]}° : 3 = ${v[1]}° (centralni α = ${2*v[1]}°).`,`3β = ${v[0]}° ⇒ β = ${v[0]}° : 3 = ${v[1]}° (централни α = ${2*v[1]}°).`)]
  })),
  N('kp2-a-tet','advanced','g7-centralni-periferijski',[[10,6,8,24],[13,5,12,30],[15,9,12,54],[17,8,15,60],[20,12,16,96]],v=>({
    prompt:L(`Stranica AB = <b>${v[0]} cm</b> trougla ABC je PREČNIK kružnice, tačka C leži na kružnici i <b>|AC| = ${v[1]} cm</b>. Izračunaj površinu △ABC (u cm²).`,`Страница AB = <b>${v[0]} cm</b> троугла ABC је ПРЕЧНИК кружнице, тачка C лежи на кружници и <b>|AC| = ${v[1]} cm</b>. Израчунај површину △ABC (у cm²).`),
    answer:v[3],
    hint:L('Po Talesovoj teoremi je ∠ACB = 90°, pa je AB hipotenuza! Nađi |BC|, zatim P = (|AC| · |BC|) / 2.','По Талесовој теореми је ∠ACB = 90°, па је AB хипотенуза! Нађи |BC|, затим P = (|AC| · |BC|) / 2.'),
    steps:[L(`|BC| = √(${v[0]}² − ${v[1]}²) = ${v[2]} cm ⇒ P = (${v[1]} · ${v[2]}) / 2 = ${v[3]} cm².`,`|BC| = √(${v[0]}² − ${v[1]}²) = ${v[2]} cm ⇒ P = (${v[1]} · ${v[2]}) / 2 = ${v[3]} cm².`)]
  })),

  /* 3. Obim kruga i dužina kružnog luka */
  N('kp3-b-rad','basic','g7-obim-kruga-luk',[[18,9],[24,12],[30,15],[14,7],[42,21]],v=>({
    prompt:L(`Obim kruga iznosi <b>O = ${v[0]}π cm</b>. Izračunaj njegov poluprečnik <b>r</b> (u cm).`,`Обим круга износи <b>O = ${v[0]}π cm</b>. Израчунај његов полупречник <b>r</b> (у cm).`),
    answer:v[1],
    hint:L('O = 2rπ ⇒ podeli obim sa 2π!','O = 2rπ ⇒ подели обим са 2π!'),
    steps:[L(`2rπ = ${v[0]}π ⇒ r = ${v[0]} : 2 = ${v[1]} cm.`,`2rπ = ${v[0]}π ⇒ r = ${v[0]} : 2 = ${v[1]} cm.`)]
  })),
  N('kp3-m-arc','medium','g7-obim-kruga-luk',[[12,60,4],[18,50,5],[15,72,6],[9,40,2],[12,150,10]],v=>({
    prompt:L(`Dužina kružnog luka za <b>r = ${v[0]} cm</b> i centralni ugao <b>α = ${v[1]}°</b> iznosi <b>k · π cm</b>. Upiši broj <b>k</b>.`,`Дужина кружног лука за <b>r = ${v[0]} cm</b> и централни угао <b>α = ${v[1]}°</b> износи <b>k · π cm</b>. Упиши број <b>k</b>.`),
    answer:v[2],
    hint:L('l = (r · π · α) / 180° — prvo skrati α i 180°!','l = (r · π · α) / 180° — прво скрати α и 180°!'),
    steps:[L(`l = (${v[0]} · π · ${v[1]}°) / 180° = ${v[2]}π cm ⇒ k = ${v[2]}.`,`l = (${v[0]} · π · ${v[1]}°) / 180° = ${v[2]}π cm ⇒ k = ${v[2]}.`)]
  })),
  N('kp3-a-ang','advanced','g7-obim-kruga-luk',[[15,5,60],[12,3,45],[18,7,70],[10,4,72],[9,6,120]],v=>({
    prompt:L(`Kružni luk dužine <b>l = ${v[1]}π cm</b> pripada kružnici poluprečnika <b>r = ${v[0]} cm</b>. Koliko stepeni iznosi njegov centralni ugao <b>α</b>?`,`Кружни лук дужине <b>l = ${v[1]}π cm</b> припада кружници полупречника <b>r = ${v[0]} cm</b>. Колико степени износи његов централни угао <b>α</b>?`),
    answer:v[2],
    hint:L('Iz l = (r · π · α) / 180° sledi α = (180° · l) / (r · π)!','Из l = (r · π · α) / 180° следи α = (180° · l) / (r · π)!'),
    steps:[L(`α = (180° · ${v[1]}π) / (${v[0]}π) = ${v[2]}°.`,`α = (180° · ${v[1]}π) / (${v[0]}π) = ${v[2]}°.`)]
  })),

  /* 4. Površina kruga */
  N('kp4-b-area','basic','g7-povrsina-kruga',[['r = 7 cm',7,49],['d = 12 cm',6,36],['r = 9 cm',9,81],['d = 16 cm',8,64],['r = 11 cm',11,121]],v=>({
    prompt:L(`Površina kruga za koji je <b>${v[0]}</b> iznosi <b>k · π cm²</b>. Upiši broj <b>k</b>.`,`Површина круга за који је <b>${v[0]}</b> износи <b>k · π cm²</b>. Упиши број <b>k</b>.`),
    answer:v[2],
    hint:L('P = r²π (ako je dat prečnik d, PRVO podeli sa 2 da dobiješ r)!','P = r²π (ако је дат пречник d, ПРВО подели са 2 да добијеш r)!'),
    steps:[L(`r = ${v[1]} cm ⇒ P = ${v[1]}²π = ${v[2]}π cm² ⇒ k = ${v[2]}.`,`r = ${v[1]} cm ⇒ P = ${v[1]}²π = ${v[2]}π cm² ⇒ k = ${v[2]}.`)]
  })),
  N('kp4-m-rfromp','medium','g7-povrsina-kruga',[[64,8],[100,10],[144,12],[169,13],[225,15]],v=>({
    prompt:L(`Površina kruga iznosi <b>P = ${v[0]}π cm²</b>. Izračunaj njegov poluprečnik <b>r</b> (u cm).`,`Површина круга износи <b>P = ${v[0]}π cm²</b>. Израчунај његов полупречник <b>r</b> (у cm).`),
    answer:v[1],
    hint:L('Iz r²π = P sledi r = √(P / π)!','Из r²π = P следи r = √(P / π)!'),
    steps:[L(`r² = ${v[0]} ⇒ r = √${v[0]} = ${v[1]} cm.`,`r² = ${v[0]} ⇒ r = √${v[0]} = ${v[1]} cm.`)]
  })),
  N('kp4-a-sum','advanced','g7-povrsina-kruga',[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]],v=>({
    prompt:L(`Dva kruga imaju poluprečnike <b>r₁ = ${v[0]} cm</b> i <b>r₂ = ${v[1]} cm</b>. Koliki je poluprečnik <b>R</b> kruga čija je površina jednaka ZBIRU njihovih površina?`,`Два круга имају полупречнике <b>r₁ = ${v[0]} cm</b> и <b>r₂ = ${v[1]} cm</b>. Колики је полупречник <b>R</b> круга чија је површина једнака ЗБИРУ њихових површина?`),
    answer:v[2],
    hint:L('R²π = r₁²π + r₂²π ⇒ skrati π i dobijaš R² = r₁² + r₂²!','R²π = r₁²π + r₂²π ⇒ скрати π и добијаш R² = r₁² + r₂²!'),
    steps:[L(`R² = ${v[0]}² + ${v[1]}² = ${v[0]*v[0]} + ${v[1]*v[1]} = ${v[2]*v[2]} ⇒ R = ${v[2]} cm.`,`R² = ${v[0]}² + ${v[1]}² = ${v[0]*v[0]} + ${v[1]*v[1]} = ${v[2]*v[2]} ⇒ R = ${v[2]} cm.`)]
  })),

  /* 5. Kružni isečak i kružni prsten */
  N('kp5-b-sec','basic','g7-isecak-prsten',[[6,60,6],[10,72,20],[12,45,18],[6,120,12],[12,75,30]],v=>({
    prompt:L(`Površina kružnog isečka poluprečnika <b>r = ${v[0]} cm</b> i ugla <b>α = ${v[1]}°</b> iznosi <b>k · π cm²</b>. Upiši broj <b>k</b>.`,`Површина кружног исечка полупречника <b>r = ${v[0]} cm</b> и угла <b>α = ${v[1]}°</b> износи <b>k · π cm²</b>. Упиши број <b>k</b>.`),
    answer:v[2],
    hint:L('Pᵢ = (r² · π · α) / 360° — prvo skrati α i 360°!','Pᵢ = (r² · π · α) / 360° — прво скрати α и 360°!'),
    steps:[L(`Pᵢ = (${v[0]*v[0]} · π · ${v[1]}°) / 360° = ${v[2]}π cm² ⇒ k = ${v[2]}.`,`Pᵢ = (${v[0]*v[0]} · π · ${v[1]}°) / 360° = ${v[2]}π cm² ⇒ k = ${v[2]}.`)]
  })),
  N('kp5-m-ring','medium','g7-isecak-prsten',[[10,6,64],[9,5,56],[13,5,144],[8,6,28],[11,9,40]],v=>({
    prompt:L(`Površina kružnog prstena poluprečnika <b>R = ${v[0]} cm</b> i <b>r = ${v[1]} cm</b> iznosi <b>k · π cm²</b>. Upiši broj <b>k</b>.`,`Површина кружног прстена полупречника <b>R = ${v[0]} cm</b> и <b>r = ${v[1]} cm</b> износи <b>k · π cm²</b>. Упиши број <b>k</b>.`),
    answer:v[2],
    hint:L('Pₚ = (R² − r²)π = (R − r)(R + r)π — NIKAD (R − r)²π!','Pₚ = (R² − r²)π = (R − r)(R + r)π — НИКАД (R − r)²π!'),
    steps:[L(`k = ${v[0]}² − ${v[1]}² = ${v[0]*v[0]} − ${v[1]*v[1]} = ${v[2]}.`,`k = ${v[0]}² − ${v[1]}² = ${v[0]*v[0]} − ${v[1]*v[1]} = ${v[2]}.`)]
  })),
  N('kp5-a-lr','advanced','g7-isecak-prsten',[[24,4,12],[20,5,8],[30,6,10],[45,5,18],[35,7,10]],v=>({
    prompt:L(`Kružni isečak ima površinu <b>Pᵢ = ${v[0]}π cm²</b> i dužinu luka <b>l = ${v[1]}π cm</b>. Izračunaj poluprečnik <b>r</b> (u cm).`,`Кружни исечак има површину <b>Pᵢ = ${v[0]}π cm²</b> и дужину лука <b>l = ${v[1]}π cm</b>. Израчунај полупречник <b>r</b> (у cm).`),
    answer:v[2],
    hint:L('Koristi elegantnu formulu Pᵢ = (l · r) / 2 ⇒ r = (2 · Pᵢ) / l!','Користи елегантну формулу Pᵢ = (l · r) / 2 ⇒ r = (2 · Pᵢ) / l!'),
    steps:[L(`r = (2 · ${v[0]}π) / (${v[1]}π) = ${2*v[0]} : ${v[1]} = ${v[2]} cm.`,`r = (2 · ${v[0]}π) / (${v[1]}π) = ${2*v[0]} : ${v[1]} = ${v[2]} cm.`)]
  })),

  /* 6. Rotacija u ravni */
  N('kp6-b-sym','basic','g7-rotacija',[[3,120,'jednakostranični trougao','једнакостранични троугао'],[4,90,'kvadrat','квадрат'],[5,72,'pravilan petougao','правилан петоугао'],[6,60,'pravilan šestougao','правилан шестоугао'],[8,45,'pravilan osmougao','правилан осмоугао']],v=>({
    prompt:L(`Za koji najmanji pozitivan ugao (u stepenima) se <b>${v[2]}</b> pri rotaciji oko svog centra poklapa sam sa sobom?`,`За који најмањи позитиван угао (у степенима) се <b>${v[3]}</b> при ротацији око свог центра поклапа сам са собом?`),
    answer:v[1],
    hint:L('Podeli pun ugao 360° brojem stranica n!','Подели пун угао 360° бројем страница n!'),
    steps:[L(`360° : ${v[0]} = ${v[1]}°.`,`360° : ${v[0]} = ${v[1]}°.`)]
  })),
  CO('kp6-m-c90','medium','g7-rotacija',[[3,2,-2,3],[4,-3,3,4],[-1,5,-5,-1],[-2,-4,4,-2],[5,1,-1,5]],v=>({
    prompt:L(`Odredi koordinate slike A′ tačke <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> pri rotaciji <b>R(O, +90°)</b> oko koordinatnog početka O(0, 0). Upiši npr. (−2, 3).`,`Одреди координате слике A′ тачке <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> при ротацији <b>R(O, +90°)</b> око координатног почетка O(0, 0). Упиши нпр. (−2, 3).`),
    answer:[v[2],v[3]],
    hint:L('Za pozitivan smer +90° (suprotno od sata) važi pravilo: (x, y) → (−y, x)!','За позитиван смер +90° (супротно од сата) важи правило: (x, y) → (−y, x)!'),
    steps:[
      L('Primenimo pravilo rotacije R(O, +90°): (x, y) → (−y, x).','Применимо правило ротације R(O, +90°): (x, y) → (−y, x).'),
      L(`A(${fmt(v[0])}, ${fmt(v[1])}) → A′(${fmt(v[2])}, ${fmt(v[3])}).`,`A(${fmt(v[0])}, ${fmt(v[1])}) → A′(${fmt(v[2])}, ${fmt(v[3])}).`)
    ]
  })),
  CO('kp6-a-cm90','advanced','g7-rotacija',[
    ['−90°',3,2,2,-3,'(x, y) → (y, −x)'],
    ['−90°',-3,4,4,3,'(x, y) → (y, −x)'],
    ['180°',4,-5,-4,5,'(x, y) → (−x, −y)'],
    ['−90°',2,-6,-6,-2,'(x, y) → (y, −x)'],
    ['180°',-7,-3,7,3,'(x, y) → (−x, −y)']
  ],v=>({
    prompt:L(`Odredi koordinate slike A′ tačke <b>A(${fmt(v[1])}, ${fmt(v[2])})</b> pri rotaciji <b>R(O, ${v[0]})</b> oko O(0, 0).`,`Одреди координате слике A′ тачке <b>A(${fmt(v[1])}, ${fmt(v[2])})</b> при ротацији <b>R(O, ${v[0]})</b> око O(0, 0).`),
    answer:[v[3],v[4]],
    hint:L(`Za rotaciju ${v[0]} važi pravilo ${v[5]}!`,`За ротацију ${v[0]} важи правило ${v[5]}!`),
    steps:[
      L(`Primenimo pravilo rotacije R(O, ${v[0]}): ${v[5]}.`,`Применимо правило ротације R(O, ${v[0]}): ${v[5]}.`),
      L(`A(${fmt(v[1])}, ${fmt(v[2])}) → A′(${fmt(v[3])}, ${fmt(v[4])}).`,`A(${fmt(v[1])}, ${fmt(v[2])}) → A′(${fmt(v[3])}, ${fmt(v[4])}).`)
    ]
  })),

  /* 7. Obrada podataka — prosek, medijana i mod */
  N('kp7-b-mean','basic','g7-prosek-medijana-mod',[
    [[8,5,11,5,6],7],
    [[12,14,10,16,18],14],
    [[4,5,3,4,4],4],
    [[15,20,10,25,30],20],
    [[6,9,12,9,14],10]
  ],v=>({
    prompt:L(`Izračunaj <b>aritmetičku sredinu (prosek)</b> niza podataka: <b>${v[0].join(', ')}</b>.`,`Израчунај <b>аритметичку средину (просек)</b> низа података: <b>${v[0].join(', ')}</b>.`),
    answer:v[1],
    hint:L('Saberi svih 5 brojeva i podeli dobijeni zbir sa 5!','Сабери свих 5 бројева и подели добијени збир са 5!'),
    steps:[L(`(${v[0].join(' + ')}) : 5 = ${v[0].reduce((a,b)=>a+b,0)} : 5 = ${v[1]}.`,`(${v[0].join(' + ')}) : 5 = ${v[0].reduce((a,b)=>a+b,0)} : 5 = ${v[1]}.`)]
  })),
  N('kp7-m-med','medium','g7-prosek-medijana-mod',[
    [[14,5,9,20,7],9,'5, 7, [9], 14, 20'],
    [[22,15,18,30,12,25],20,'12, 15, [18, 22], 25, 30'],
    [[19,4,11,8,15,6,13],11,'4, 6, 8, [11], 13, 15, 19'],
    [[12,5,8,20,6,9],8.5,'5, 6, [8, 9], 12, 20'],
    [[31,14,25,18,22],22,'14, 18, [22], 25, 31']
  ],v=>({
    prompt:L(`Odredi <b>medijanu (Me)</b> niza podataka: <b>${v[0].join(', ')}</b>.`,`Одреди <b>медијану (Me)</b> низа података: <b>${v[0].join(', ')}</b>.`),
    answer:v[1],
    hint:L('UVEK prvo poređaj brojeve od najmanjeg ka najvećem! Za paran broj podataka uzmi prosek dva srednja!','УВЕК прво поређај бројеве од најмањег ка највећем! За паран број података узми просек два средња!'),
    steps:[L(`Uređen niz: ${v[2]} ⇒ Me = ${String(v[1]).replace('.',',')}.`,`Уређен низ: ${v[2]} ⇒ Me = ${String(v[1]).replace('.',',')}.`)]
  })),
  N('kp7-a-miss','advanced','g7-prosek-medijana-mod',[[4,15,17,25],[5,12,14,24],[4,20,22,30],[5,16,15,10],[3,18,20,26]],v=>({
    prompt:L(`Aritmetička sredina <b>${v[0]}</b> broja iznosi <b>${v[1]}</b>. Kada se doda još jedan broj, novi prosek je <b>${v[2]}</b>. Koji broj je dodat?`,`Аритметичка средина <b>${v[0]}</b> броја износи <b>${v[1]}</b>. Када се дода још један број, нови просек је <b>${v[2]}</b>. Који број је додат?`),
    answer:v[3],
    hint:L(`Prvo izračunaj stari zbir (${v[0]} · ${v[1]}) i novi zbir (${v[0]+1} · ${v[2]}), pa ih oduzmi!`,`Прво израчунај стари збир (${v[0]} · ${v[1]}) и нови збир (${v[0]+1} · ${v[2]}), па их одузми!`),
    steps:[L(`${v[0]+1} · ${v[2]} − ${v[0]} · ${v[1]} = ${(v[0]+1)*v[2]} − ${v[0]*v[1]} = ${v[3]}.`,`${v[0]+1} · ${v[2]} − ${v[0]} · ${v[1]} = ${(v[0]+1)*v[2]} − ${v[0]*v[1]} = ${v[3]}.`)]
  })),

  /* 8. Tabele frekvencija i statistički dijagrami */
  N('kp8-b-pct','basic','g7-tabele-frekvencija',[[7,20,35],[6,25,24],[9,30,30],[14,40,35],[12,50,24]],v=>({
    prompt:L(`U anketi od <b>N = ${v[1]}</b> učenika, njih <b>f = ${v[0]}</b> izabralo je robotiku. Koliko procenata (%) iznosi relativna frekvencija? (Upiši samo broj.)`,`У анкети од <b>N = ${v[1]}</b> ученика, њих <b>f = ${v[0]}</b> изабрало је роботику. Колико процената (%) износи релативна фреквенција? (Упиши само број.)`),
    answer:v[2],
    hint:L('r = (f / N) · 100%!','r = (f / N) · 100%!'),
    steps:[L(`(${v[0]} / ${v[1]}) · 100% = ${v[2]}%.`,`(${v[0]} / ${v[1]}) · 100% = ${v[2]}%.`)]
  })),
  N('kp8-m-ang','medium','g7-tabele-frekvencija',[[8,20,144],[9,30,108],[10,40,90],[7,20,126],[5,18,100]],v=>({
    prompt:L(`Od ukupno <b>N = ${v[1]}</b> učenika, frekvencija jedne kategorije je <b>f = ${v[0]}</b>. Koliko stepeni iznosi centralni ugao tog sektora na kružnom dijagramu?`,`Од укупно <b>N = ${v[1]}</b> ученика, фреквенција једне категорије је <b>f = ${v[0]}</b>. Колико степени износи централни угао тог сектора на кружном дијаграму?`),
    answer:v[2],
    hint:L('α = (f / N) · 360° — prvo podeli 360° sa N, pa pomnoži sa f!','α = (f / N) · 360° — прво подели 360° са N, па помножи са f!'),
    steps:[L(`α = (${v[0]} / ${v[1]}) · 360° = ${v[2]}°.`,`α = (${v[0]} / ${v[1]}) · 360° = ${v[2]}°.`)]
  })),
  N('kp8-a-tot','advanced','g7-tabele-frekvencija',[[108,12,40],[72,6,30],[54,6,40],[90,15,60],[144,10,25]],v=>({
    prompt:L(`Na kružnom dijagramu jedan sektor ima centralni ugao <b>α = ${v[0]}°</b> i predstavlja <b>${v[1]}</b> učenika. Koliko je ukupno učenika (N) učestvovalo u anketi?`,`На кружном дијаграму један сектор има централни угао <b>α = ${v[0]}°</b> и представља <b>${v[1]}</b> ученика. Колико је укупно ученика (N) учествовало у анкети?`),
    answer:v[2],
    hint:L('Pošto je f / N = α / 360°, sledi N = (f · 360°) / α!','Пошто је f / N = α / 360°, следи N = (f · 360°) / α!'),
    steps:[L(`N = (${v[1]} · 360°) / ${v[0]}° = ${v[2]} učenika.`,`N = (${v[1]} · 360°) / ${v[0]}° = ${v[2]} ученика.`)]
  }))
];

function build(t,idx){
  const v=t.variants[idx%t.variants.length];
  const d=t.make(v);
  return {
    id:`${t.id}:${idx}`,
    templateId:t.id,
    area:'krug-podaci',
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

G7.registerAreaModule('krug-podaci',{
  practice:{
    id:'krug-podaci',
    grade:7,
    area:'krug-podaci',
    title:L('Pametno vežbanje — Krug, rotacija i obrada podataka (7. razred)','Паметно вежбање — Круг, ротација и обрада података (7. разред)'),
    topics:topicTitles,
    topicTitles,
    testId:'g7-test-krug-podaci',
    templates,
    build,
    validate
  }
});
})();
