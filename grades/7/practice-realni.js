(function(){
const L=(lat,cyrl)=>[lat,cyrl];
const fmt=n=>n<0?'−'+Math.abs(n):String(n);
const fmtDec=n=>String(n).replace('.',',').replace('-','−');

const topics={
  'g7-kvadrat-broja':L('Kvadrat racionalnog broja','Квадрат рационалног броја'),
  'g7-kvadratni-koren':L('Kvadratni koren','Квадратни корен'),
  'g7-iracionalni-realni':L('Iracionalni i realni brojevi (R)','Ирационални и реални бројеви (R)'),
  'g7-priblizne-vrednosti':L('Približne vrednosti i upoređivanje','Приближне вредности и упоређивање'),
  'g7-mnozenje-deljenje-korena':L('Množenje i deljenje korena','Множење и дељење корена'),
  'g7-delimicno-korenovanje':L('Delimično korenovanje i slični koreni','Делимично кореновање и слични корени'),
  'g7-racionalisanje-izrazi':L('Racionalisanje i izrazi sa korenima','Рационалисање и изрази са коренима'),
  'g7-jednacine-koren':L('Jednačine x² = a i √x = a','Једначине x² = a и √x = a')
};

const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});

const templates=[
  /* 1. Kvadrat racionalnog broja */
  N('r1-b-sq','basic','g7-kvadrat-broja',[[12,144],[-13,169],[15,225],[-14,196],[16,256]],v=>({
    prompt:L(`Izračunaj kvadrat: <b>${v[0]<0?`(${fmt(v[0])})²`:`${v[0]}²`}</b>.`,`Израчунај квадрат: <b>${v[0]<0?`(${fmt(v[0])})²`:`${v[0]}²`}</b>.`),
    answer:v[1],
    hint:L('Pomnoži broj samim sobom; kvadrat negativnog broja u zagradi je UVEK pozitivan!','Помножи број самим собом; квадрат негативног броја у загради је УВЕК позитиван!'),
    steps:[L(`${v[0]<0?`(${fmt(v[0])}) · (${fmt(v[0])})`:`${v[0]} · ${v[0]}`} = ${v[1]}.`,`${v[0]<0?`(${fmt(v[0])}) · (${fmt(v[0])})`:`${v[0]} · ${v[0]}`} = ${v[1]}.`)]
  })),
  N('r1-m-sign','medium','g7-kvadrat-broja',[[5,3,-16],[6,4,-20],[7,5,-24],[4,2,-12],[8,6,-28]],v=>({
    prompt:L(`Izračunaj: <b>−${v[0]}² + (−${v[1]})²</b>.`,`Израчунај: <b>−${v[0]}² + (−${v[1]})²</b>.`),
    answer:v[2],
    hint:L('Pazi: −a² je NEGATIVAN broj, dok je (−b)² POZITIVAN broj!','Пази: −a² је НЕГАТИВАН број, док је (−b)² ПОЗИТИВАН број!'),
    steps:[L(`−${v[0]*v[0]} + ${v[1]*v[1]} = ${fmt(v[2])}.`,`−${v[0]*v[0]} + ${v[1]*v[1]} = ${fmt(v[2])}.`)]
  })),
  N('r1-a-dec','advanced','g7-kvadrat-broja',[[0.3,10,0.9],[0.4,5,0.8],[0.5,8,2],[0.2,25,1],[0.6,5,1.8]],v=>({
    prompt:L(`Izračunaj: <b>(${fmtDec(v[0])})² · ${v[1]}</b>.`,`Израчунај: <b>(${fmtDec(v[0])})² · ${v[1]}</b>.`),
    answer:v[2],
    hint:L('Pri kvadriranju decimalnog broja sa 1 decimalom dobijaš DVE decimale (npr. 0,3² = 0,09)!','При квадрирању децималног броја са 1 децималом добијаш ДВЕ децимале (нпр. 0,3² = 0,09)!'),
    steps:[L(`(${fmtDec(v[0])})² = ${fmtDec(Number((v[0]*v[0]).toFixed(4)))}, pa puta ${v[1]} daje ${fmtDec(v[2])}.`,`(${fmtDec(v[0])})² = ${fmtDec(Number((v[0]*v[0]).toFixed(4)))}, па пута ${v[1]} даје ${fmtDec(v[2])}.`)]
  })),

  /* 2. Kvadratni koren */
  N('r2-b-root','basic','g7-kvadratni-koren',[[144,12],[169,13],[225,15],[289,17],[361,19]],v=>({
    prompt:L(`Izračunaj kvadratni koren: <b>√${v[0]}</b>.`,`Израчунај квадратни корен: <b>√${v[0]}</b>.`),
    answer:v[1],
    hint:L('Koji nenegativan broj pomnožen samim sobom daje dati broj?','Који ненегативан број помножен самим собом даје дати број?'),
    steps:[L(`Pošto je ${v[1]}² = ${v[0]} i ${v[1]} ≥ 0, važi √${v[0]} = ${v[1]}.`,`Пошто је ${v[1]}² = ${v[0]} и ${v[1]} ≥ 0, важи √${v[0]} = ${v[1]}.`)]
  })),
  N('r2-m-abs','medium','g7-kvadratni-koren',[[-7,9,4],[-11,16,7],[-6,25,1],[-9,4,7],[-12,36,6]],v=>({
    prompt:L(`Izračunaj: <b>√((${fmt(v[0])})²) − √${v[1]}</b>.`,`Израчунај: <b>√((${fmt(v[0])})²) − √${v[1]}</b>.`),
    answer:v[2],
    hint:L('Primeni formulu √(a²) = |a| — koren je UVEK nenegativan!','Примени формулу √(a²) = |a| — корен је УВЕК ненегативан!'),
    steps:[L(`|${fmt(v[0])}| − ${Math.sqrt(v[1])} = ${Math.abs(v[0])} − ${Math.sqrt(v[1])} = ${v[2]}.`,`|${fmt(v[0])}| − ${Math.sqrt(v[1])} = ${Math.abs(v[0])} − ${Math.sqrt(v[1])} = ${v[2]}.`)]
  })),
  N('r2-a-nest','advanced','g7-kvadratni-koren',[[13,7,4,4],[21,13,9,5],[31,21,16,6],[7,2,4,3],[11,22,9,4]],v=>({
    prompt:L(`Izračunaj ugnježdeni koren: <b>√(${v[0]} + √(${v[1]} + √${v[2]}))</b>.`,`Израчунај угњеждени корен: <b>√(${v[0]} + √(${v[1]} + √${v[2]}))</b>.`),
    answer:v[3],
    hint:L('Kreni od najunutrašnjijeg korena i računaj korak po korak ka spolja!','Крени од најунутрашњијег корена и рачунај корак по корак ка споља!'),
    steps:[
      L(`√${v[2]} = ${Math.sqrt(v[2])};  √(${v[1]} + ${Math.sqrt(v[2])}) = √${v[1]+Math.sqrt(v[2])} = ${Math.sqrt(v[1]+Math.sqrt(v[2]))}.`,`√${v[2]} = ${Math.sqrt(v[2])};  √(${v[1]} + ${Math.sqrt(v[2])}) = √${v[1]+Math.sqrt(v[2])} = ${Math.sqrt(v[1]+Math.sqrt(v[2]))}.`),
      L(`√(${v[0]} + ${Math.sqrt(v[1]+Math.sqrt(v[2]))}) = √${v[3]*v[3]} = ${v[3]}.`,`√(${v[0]} + ${Math.sqrt(v[1]+Math.sqrt(v[2]))}) = √${v[3]*v[3]} = ${v[3]}.`)
    ]
  })),

  /* 3. Iracionalni i realni brojevi */
  C('r3-b-cls','basic','g7-iracionalni-realni',[
    ['√7','I',['√7','√9','0,(3)','−4/5']],
    ['π','I',['π','√0,25','−12','0,777…']],
    ['−√11','I',['−√11','√49','2,5','1/3']],
    ['√0,4','I',['√0,4','√0,04','−0,5','0,(6)']],
    ['√15','I',['√15','√(9/16)','0','−7']]
  ],v=>({
    prompt:L('Koji od ponuđenih brojeva je <b>IRACIONALAN</b> (pripada skupu I)?','Који од понуђених бројева је <b>ИРАЦИОНАЛАН</b> (припада скупу I)?'),
    answer:v[0],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('Periodični decimalni brojevi i koreni potpunih kvadrata su RACIONALNI (Q)!','Периодични децимални бројеви и корени потпуних квадрата су РАЦИОНАЛНИ (Q)!'),
    steps:[L(`Samo je ${v[0]} iracionalan broj — ostali se mogu zapisati kao razlomak a/b ∈ Q.`,`Само је ${v[0]} ирационалан број — остали се могу записати као разломак a/b ∈ Q.`)]
  })),
  C('r3-m-rat','medium','g7-iracionalni-realni',[
    ['√(18/32)','√(18/32)',['√(18/32)','√10','√0,9','√3']],
    ['√(27/12)','√(27/12)',['√(27/12)','√8','√0,2','−√5']],
    ['√(20/45)','√(20/45)',['√(20/45)','√14','√0,4','π']],
    ['0,(37)','0,(37)',['0,(37)','0,1010010001…','√6','−√2']],
    ['√(8/50)','√(8/50)',['√(8/50)','√12','√0,1','√7']]
  ],v=>({
    prompt:L('Koji od ponuđenih brojeva je <b>RACIONALAN</b> (pripada skupu Q)?','Који од понуђених бројева је <b>РАЦИОНАЛАН</b> (припада скупу Q)?'),
    answer:v[0],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('Kod razlomaka ispod korena OBAVEZNO prvo skrati razlomak! Periodičan decimalni broj je uvek u Q.','Код разломака испод корена ОБАВЕЗНО прво скрати разломак! Периодичан децималан број је увек у Q.'),
    steps:[L(`Broj ${v[0]} se svodi na razlomak (ili je periodičan decimalni), pa pripada skupu Q!`,`Број ${v[0]} се своди на разломак (или је периодичан децимални), па припада скупу Q!`)]
  })),
  N('r3-a-abs','advanced','g7-iracionalni-realni',[[3,2,1,1],[5,4,2,2],[10,5,2,3],[7,4,2,2],[11,5,2,3]],v=>({
    prompt:L(`Izračunaj tačnu vrednost izraza: <b>|√${v[0]} − ${v[1]}| + |√${v[0]} − ${v[2]}|</b>.`,`Израчунај тачну вредност израза: <b>|√${v[0]} − ${v[1]}| + |√${v[0]} − ${v[2]}|</b>.`),
    answer:v[3],
    hint:L(`Pošto je ${v[2]} < √${v[0]} < ${v[1]}, prva apsolutna menja znak (${v[1]} − √${v[0]}), a druga zadržava znak (√${v[0]} − ${v[2]})!`,`Пошто је ${v[2]} < √${v[0]} < ${v[1]}, прва апсолутна мења знак (${v[1]} − √${v[0]}), а друга задржава знак (√${v[0]} − ${v[2]})!`),
    steps:[L(`(${v[1]} − √${v[0]}) + (√${v[0]} − ${v[2]}) = ${v[1]} − ${v[2]} = ${v[3]}.`,`(${v[1]} − √${v[0]}) + (√${v[0]} − ${v[2]}) = ${v[1]} − ${v[2]} = ${v[3]}.`)]
  })),

  /* 4. Približne vrednosti i upoređivanje */
  N('r4-b-between','basic','g7-priblizne-vrednosti',[[30,5],[53,7],[75,8],[110,10],[19,4]],v=>({
    prompt:L(`Odredi ceo broj <b>k</b> tako da važi <b>k < √${v[0]} < k + 1</b>.`,`Одреди цео број <b>k</b> тако да важи <b>k < √${v[0]} < k + 1</b>.`),
    answer:v[1],
    hint:L('Pronađi najveći potpun kvadrat manji od broja pod korenom!','Пронађи највећи потпун квадрат мањи од броја под кореном!'),
    steps:[L(`${v[1]*v[1]} < ${v[0]} < ${(v[1]+1)*(v[1]+1)} ⇒ ${v[1]} < √${v[0]} < ${v[1]+1} ⇒ k = ${v[1]}.`,`${v[1]*v[1]} < ${v[0]} < ${(v[1]+1)*(v[1]+1)} ⇒ ${v[1]} < √${v[0]} < ${v[1]+1} ⇒ k = ${v[1]}.`)]
  })),
  C('r4-m-cmp','medium','g7-priblizne-vrednosti',[
    ['3√5','7','7',['3√5','7','Jednaki su']],
    ['2√7','5','2√7',['2√7','5','Jednaki su']],
    ['3√3','5','3√3',['3√3','5','Jednaki su']],
    ['−√18','−4','−4',['−√18','−4','Jednaki su']],
    ['−2√5','−3√2','−3√2',['−2√5','−3√2','Jednaki su']]
  ],v=>({
    prompt:L(`Koji od dva realna broja je <b>VEĆI</b>: <b>${v[0]}</b> ili <b>${v[1]}</b>?`,`Који од два реална броја је <b>ВЕЋИ</b>: <b>${v[0]}</b> или <b>${v[1]}</b>?`),
    answer:v[2],
    choices:v[3].map(x=>({value:x,label:x==='Jednaki su'?L('Jednaki su','Једнаки су'):L(x,x)})),
    hint:L('Unesi cele brojeve pod koren (kvadriranjem!), a kod negativnih pazi da je veći onaj bliže nuli!','Унеси целе бројеве под корен (квадрирањем!), а код негативних пази да је већи онај ближе нули!'),
    steps:[L(`Unošenjem pod koren i poređenjem dobijamo da je veći broj ${v[2]}.`,`Уношењем под корен и поређењем добијамо да је већи број ${v[2]}.`)]
  })),
  N('r4-a-count','advanced','g7-priblizne-vrednosti',[[10,20,8],[18,30,10],[5,15,6],[7,26,8],[12,18,8]],v=>({
    prompt:L(`Koliko <b>CELIH</b> brojeva leži na brojevnoj pravoj između <b>−√${v[0]}</b> i <b>√${v[1]}</b>?`,`Колико <b>ЦЕЛИХ</b> бројева лежи на бројевној правој између <b>−√${v[0]}</b> и <b>√${v[1]}</b>?`),
    answer:v[2],
    hint:L('Odredi ceo deo od √a i √b, pa prebroj sve cele brojeve uključujući i nulu!','Одреди цео део од √a и √b, па преброј све целе бројеве укључујући и нулу!'),
    steps:[
      L(`Leva granica: −${Math.floor(Math.sqrt(v[0]))+1} < −√${v[0]} < −${Math.floor(Math.sqrt(v[0]))}; desna: ${Math.floor(Math.sqrt(v[1]))} < √${v[1]} < ${Math.floor(Math.sqrt(v[1]))+1}.`,`Лева граница: −${Math.floor(Math.sqrt(v[0]))+1} < −√${v[0]} < −${Math.floor(Math.sqrt(v[0]))}; десна: ${Math.floor(Math.sqrt(v[1]))} < √${v[1]} < ${Math.floor(Math.sqrt(v[1]))+1}.`),
      L(`Celi brojevi od −${Math.floor(Math.sqrt(v[0]))} do ${Math.floor(Math.sqrt(v[1]))}: ukupno ${v[2]} brojeva.`,`Цели бројеви од −${Math.floor(Math.sqrt(v[0]))} до ${Math.floor(Math.sqrt(v[1]))}: укупно ${v[2]} бројева.`)
    ]
  })),

  /* 5. Množenje i deljenje korena */
  N('r5-b-mul','basic','g7-mnozenje-deljenje-korena',[[2,8,4],[3,12,6],[5,20,10],[2,18,6],[3,27,9]],v=>({
    prompt:L(`Izračunaj: <b>√${v[0]} · √${v[1]}</b>.`,`Израчунај: <b>√${v[0]} · √${v[1]}</b>.`),
    answer:v[2],
    hint:L('Spoji oba broja pod JEDAN koren: √(a · b)!','Споји оба броја под ЈЕДАН корен: √(a · b)!'),
    steps:[L(`√(${v[0]} · ${v[1]}) = √${v[0]*v[1]} = ${v[2]}.`,`√(${v[0]} · ${v[1]}) = √${v[0]*v[1]} = ${v[2]}.`)]
  })),
  N('r5-m-div','medium','g7-mnozenje-deljenje-korena',[[50,2,5],[75,3,5],[98,2,7],[108,3,6],[125,5,5]],v=>({
    prompt:L(`Izračunaj količnik korena: <b>√${v[0]} : √${v[1]}</b>.`,`Израчунај количник корена: <b>√${v[0]} : √${v[1]}</b>.`),
    answer:v[2],
    hint:L('Zapiši pod jednim korenom √(a : b)!','Запиши под једним кореном √(a : b)!'),
    steps:[L(`√(${v[0]} : ${v[1]}) = √${v[0]/v[1]} = ${v[2]}.`,`√(${v[0]} : ${v[1]}) = √${v[0]/v[1]} = ${v[2]}.`)]
  })),
  N('r5-a-pair','advanced','g7-mnozenje-deljenje-korena',[[18,32,24],[12,27,18],[45,20,30],[8,50,20],[28,63,42]],v=>({
    prompt:L(`Izračunaj bez množenja velikih brojeva: <b>√(${v[0]} · ${v[1]})</b>.`,`Израчунај без множења великих бројева: <b>√(${v[0]} · ${v[1]})</b>.`),
    answer:v[2],
    hint:L('Rastavi oba broja na potpune kvadrate i zajednički činilac!','Растави оба броја на потпуне квадрате и заједнички чинилац!'),
    steps:[L(`√(${v[0]} · ${v[1]}) = √${v[0]*v[1]} = ${v[2]}.`,`√(${v[0]} · ${v[1]}) = √${v[0]*v[1]} = ${v[2]}.`)]
  })),

  /* 6. Delimično korenovanje i slični koreni */
  N('r6-b-out','basic','g7-delimicno-korenovanje',[[18,2,3],[50,2,5],[72,2,6],[45,5,3],[48,3,4]],v=>({
    prompt:L(`Izvuci najveći činilac ispred korena: <b>√${v[0]} = a√${v[1]}</b>. Koliko je <b>a</b>?`,`Извуци највећи чинилац испред корена: <b>√${v[0]} = a√${v[1]}</b>. Колико је <b>a</b>?`),
    answer:v[2],
    hint:L(`Podeli ${v[0]} sa ${v[1]} i nađi kvadratni koren tog količnika!`,`Подели ${v[0]} са ${v[1]} и нађи квадратни корен тог количника!`),
    steps:[L(`√${v[0]} = √(${v[2]*v[2]} · ${v[1]}) = ${v[2]}√${v[1]} ⇒ a = ${v[2]}.`,`√${v[0]} = √(${v[2]*v[2]} · ${v[1]}) = ${v[2]}√${v[1]} ⇒ a = ${v[2]}.`)]
  })),
  N('r6-m-sum','medium','g7-delimicno-korenovanje',[[8,18,2,5],[12,27,3,5],[20,45,5,5],[32,50,2,9],[27,48,3,7]],v=>({
    prompt:L(`Uprosti zbir: <b>√${v[0]} + √${v[1]} = k√${v[2]}</b>. Koliko je <b>k</b>?`,`Упрости збир: <b>√${v[0]} + √${v[1]} = k√${v[2]}</b>. Колико је <b>k</b>?`),
    answer:v[3],
    hint:L('Prvo izvuci činioce ispred oba korena, pa saberi koeficijente!','Прво извуци чиниоце испред оба корена, па сабери коефицијенте!'),
    steps:[L(`${Math.sqrt(v[0]/v[2])}√${v[2]} + ${Math.sqrt(v[1]/v[2])}√${v[2]} = ${v[3]}√${v[2]} ⇒ k = ${v[3]}.`,`${Math.sqrt(v[0]/v[2])}√${v[2]} + ${Math.sqrt(v[1]/v[2])}√${v[2]} = ${v[3]}√${v[2]} ⇒ k = ${v[3]}.`)]
  })),
  N('r6-a-dist','advanced','g7-delimicno-korenovanje',[[2,8,18,10],[3,12,27,15],[5,20,45,25],[2,18,32,14],[3,27,48,21]],v=>({
    prompt:L(`Izračunaj vrednost izraza: <b>√${v[0]} · (√${v[1]} + √${v[2]})</b>.`,`Израчунај вредност израза: <b>√${v[0]} · (√${v[1]} + √${v[2]})</b>.`),
    answer:v[3],
    hint:L('Uprosti korene u zagradi ili pomnoži √a sa oba sabirka u zagradi!','Упрости корене у загради или помножи √a са оба сабирка у загради!'),
    steps:[L(`√(${v[0]*v[1]}) + √(${v[0]*v[2]}) = ${Math.sqrt(v[0]*v[1])} + ${Math.sqrt(v[0]*v[2])} = ${v[3]}.`,`√(${v[0]*v[1]}) + √(${v[0]*v[2]}) = ${Math.sqrt(v[0]*v[1])} + ${Math.sqrt(v[0]*v[2])} = ${v[3]}.`)]
  })),

  /* 7. Racionalisanje i izrazi sa korenima */
  N('r7-b-rat','basic','g7-racionalisanje-izrazi',[[6,3,2],[10,5,2],[8,2,4],[14,7,2],[12,3,4]],v=>({
    prompt:L(`Racionališi imenilac: <b>${v[0]} / √${v[1]} = k√${v[1]}</b>. Koliko je <b>k</b>?`,`Рационалиши именилац: <b>${v[0]} / √${v[1]} = k√${v[1]}</b>. Колико је <b>k</b>?`),
    answer:v[2],
    hint:L(`Proširi razlomak sa √${v[1]} pa skrati sa ${v[1]}!`,`Прошири разломак са √${v[1]} па скрати са ${v[1]}!`),
    steps:[L(`(${v[0]}√${v[1]}) / ${v[1]} = ${v[2]}√${v[1]} ⇒ k = ${v[2]}.`,`(${v[0]}√${v[1]}) / ${v[1]} = ${v[2]}√${v[1]} ⇒ k = ${v[2]}.`)]
  })),
  N('r7-m-expr','medium','g7-racionalisanje-izrazi',[[6,3,12,4],[10,2,8,7],[15,5,20,5],[8,2,18,7],[12,3,27,7]],v=>({
    prompt:L(`Uprosti izraz: <b>${v[0]} / √${v[1]} + √${v[2]} = k√${v[1]}</b>. Koliko je <b>k</b>?`,`Упрости израз: <b>${v[0]} / √${v[1]} + √${v[2]} = k√${v[1]}</b>. Колико је <b>k</b>?`),
    answer:v[3],
    hint:L('Prvo racionališi razlomak, pa izvuci činilac ispred drugog korena i saberi koeficijente!','Прво рационалиши разломак, па извуци чинилац испред другог корена и сабери коефицијенте!'),
    steps:[L(`${v[0]/v[1]}√${v[1]} + ${Math.sqrt(v[2]/v[1])}√${v[1]} = ${v[3]}√${v[1]} ⇒ k = ${v[3]}.`,`${v[0]/v[1]}√${v[1]} + ${Math.sqrt(v[2]/v[1])}√${v[1]} = ${v[3]}√${v[1]} ⇒ k = ${v[3]}.`)]
  })),
  N('r7-a-val','advanced','g7-racionalisanje-izrazi',[[12,6,3,12],[8,4,2,8],[20,10,5,20],[18,6,2,12],[27,9,3,18]],v=>({
    prompt:L(`Izračunaj tačnu vrednost izraza: <b>(√${v[0]} + ${v[1]} / √${v[2]}) · √${v[2]}</b>.`,`Израчунај тачну вредност израза: <b>(√${v[0]} + ${v[1]} / √${v[2]}) · √${v[2]}</b>.`),
    answer:v[3],
    hint:L(`Pomnoži oba sabirka u zagradi sa √${v[2]} (ili prvo racionališi razlomak)!`,`Помножи оба сабирка у загради са √${v[2]} (или прво рационалиши разломак)!`),
    steps:[L(`√(${v[0]}·${v[2]}) + ${v[1]} = ${Math.sqrt(v[0]*v[2])} + ${v[1]} = ${v[3]}.`,`√(${v[0]}·${v[2]}) + ${v[1]} = ${Math.sqrt(v[0]*v[2])} + ${v[1]} = ${v[3]}.`)]
  })),

  /* 8. Jednačine x² = a i √x = a */
  N('r8-b-sqrt','basic','g7-jednacine-koren',[[7,49],[9,81],[11,121],[6,36],[12,144]],v=>({
    prompt:L(`Reši jednačinu u skupu R: <b>√x = ${v[0]}</b>.`,`Реши једначину у скупу R: <b>√x = ${v[0]}</b>.`),
    answer:v[1],
    hint:L('Pošto je desna strana nenegativna, kvadriraj obe strane!','Пошто је десна страна ненегативна, квадрирај обе стране!'),
    steps:[L(`x = ${v[0]}² = ${v[1]}.`,`x = ${v[0]}² = ${v[1]}.`)]
  })),
  N('r8-m-sqeq','medium','g7-jednacine-koren',[[2,50,5],[3,27,3],[4,64,4],[5,80,4],[2,72,6]],v=>({
    prompt:L(`Jednačina <b>${v[0]} · x² = ${v[1]}</b> ima dva suprotna rešenja u R. Koliko je <b>POZITIVNO</b> rešenje?`,`Једначина <b>${v[0]} · x² = ${v[1]}</b> има два супротна решења у R. Колико је <b>ПОЗИТИВНО</b> решење?`),
    answer:v[2],
    hint:L(`Podeli obe strane sa ${v[0]}, pa uzmi pozitivan kvadratni koren!`,`Подели обе стране са ${v[0]}, па узми позитиван квадратни корен!`),
    steps:[L(`x² = ${v[1]} : ${v[0]} = ${v[1]/v[0]} ⇒ x = ±${v[2]}; pozitivno rešenje je ${v[2]}.`,`x² = ${v[1]} : ${v[0]} = ${v[1]/v[0]} ⇒ x = ±${v[2]}; позитивно решење је ${v[2]}.`)]
  })),
  N('r8-a-eq','advanced','g7-jednacine-koren',[[2,'−',1,5,13],[3,'+',4,5,7],[2,'−',3,7,26],[4,'+',1,3,2],[5,'−',4,6,8]],v=>({
    prompt:L(`Reši u skupu R jednačinu: <b>√(${v[0]} · x ${v[1]} ${v[2]}) = ${v[3]}</b>.`,`Реши у скупу R једначину: <b>√(${v[0]} · x ${v[1]} ${v[2]}) = ${v[3]}</b>.`),
    answer:v[4],
    hint:L('Kvadriraj obe strane da se oslobodiš korena, pa reši dobijenu linearnu jednačinu!','Квадрирај обе стране да се ослободиш корена, па реши добијену линеарну једначину!'),
    steps:[
      L(`${v[0]} · x ${v[1]} ${v[2]} = ${v[3]*v[3]}.`,`${v[0]} · x ${v[1]} ${v[2]} = ${v[3]*v[3]}.`),
      L(`${v[0]} · x = ${v[0]*v[4]} ⇒ x = ${v[4]}.`,`${v[0]} · x = ${v[0]*v[4]} ⇒ x = ${v[4]}.`)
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
window.MatematikONPracticeAreas['realni-brojevi']={
  id:'realni-brojevi',
  grade:7,
  title:L('Realni brojevi i kvadratni koren','Реални бројеви и квадратни корен'),
  topics,
  templates,
  testId:'g7-test-realni',
  build,
  validate
};
})();
