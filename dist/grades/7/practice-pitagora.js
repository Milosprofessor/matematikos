(function(){
const L=(lat,cyrl)=>[lat,cyrl];
const fmt=n=>n<0?'−'+Math.abs(n):String(n);
const fmtDec=n=>String(n).replace('.',',').replace('-','−');

const topics={
  'g7-pitagora-dokaz':L('Pitagorina teorema — iskaz i površine','Питагорина теорема — исказ и површине'),
  'g7-pitagora-racunanje':L('Hipotenuza, kateta i Pitagorine trojke','Хипотенуза, катета и Питагорине тројке'),
  'g7-obrnuta-konstrukcija':L('Obrnuta Pitagora i konstrukcija √n','Обрнута Питагора и конструкција √n'),
  'g7-pitagora-pravougaonik-kvadrat':L('Pravougaonik i kvadrat','Правоугаоник и квадрат'),
  'g7-pitagora-trougao':L('Jednakokraki i jednakostranični trougao','Једнакокраки и једнакостранични троугао'),
  'g7-pitagora-romb':L('Romb i deltoid','Ромб и делтоид'),
  'g7-pitagora-trapez':L('Pravougli i jednakokraki trapez','Правоугли и једнакокраки трапез'),
  'g7-pitagora-koordinate':L('Rastojanje u koordinatama i primene','Растојање у координатама и примене')
};

const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});

const templates=[
  /* 1. Pitagorina teorema — dokaz i površine */
  N('p1-b-sq','basic','g7-pitagora-dokaz',[[9,16,5],[36,64,10],[25,144,13],[64,225,17],[49,576,25]],v=>({
    prompt:L(`Površine kvadrata nad katetama pravouglog trougla iznose <b>${v[0]} cm²</b> i <b>${v[1]} cm²</b>. Kolika je dužina hipotenuze c (u cm)?`,`Површине квадрата над катетама правоуглог троугла износе <b>${v[0]} cm²</b> и <b>${v[1]} cm²</b>. Колика је дужина хипотенузе c (у cm)?`),
    answer:v[2],unit:'cm',
    hint:L('Saberi površine kvadrata nad katetama da dobiješ c², pa izračunaj √(c²)!','Сабери површине квадрата над катетама да добијеш c², па израчунај √(c²)!'),
    steps:[L(`c² = ${v[0]} + ${v[1]} = ${v[0]+v[1]} ⇒ c = √${v[0]+v[1]} = ${v[2]} cm.`,`c² = ${v[0]} + ${v[1]} = ${v[0]+v[1]} ⇒ c = √${v[0]+v[1]} = ${v[2]} cm.`)]
  })),
  N('p1-m-angle','medium','g7-pitagora-dokaz',[[6,8,24],[5,12,30],[8,15,60],[9,12,54],[7,24,84]],v=>({
    prompt:L(`U pravouglom △ABC (∠A = 90°) date su stranice b = <b>${v[0]} cm</b> i c = <b>${v[1]} cm</b>. Izračunaj površinu trougla (u cm²).`,`У правоуглом △ABC (∠A = 90°) дате су странице b = <b>${v[0]} cm</b> и c = <b>${v[1]} cm</b>. Израчунај површину троугла (у cm²).`),
    answer:v[2],unit:'cm²',
    hint:L('Pošto je ∠A = 90°, katete su b i c, pa je P = (b · c) / 2!','Пошто је ∠A = 90°, катете су b и c, па је P = (b · c) / 2!'),
    steps:[L(`P = (${v[0]} · ${v[1]}) / 2 = ${v[2]} cm².`,`P = (${v[0]} · ${v[1]}) / 2 = ${v[2]} cm².`)]
  })),
  N('p1-a-hc','advanced','g7-pitagora-dokaz',[[24,6,4.8],[54,9,7.2],[96,12,9.6],[6,3,2.4],[150,15,12]],v=>({
    prompt:L(`Površina pravouglog trougla je <b>${v[0]} cm²</b>, a jedna kateta iznosi <b>${v[1]} cm</b>. Izračunaj visinu na hipotenuzu <b>h_c</b> (u cm).`,`Површина правоуглог троугла је <b>${v[0]} cm²</b>, а једна катета износи <b>${v[1]} cm</b>. Израчунај висину на хипотенузу <b>h_c</b> (у cm).`),
    answer:v[2],unit:'cm',
    hint:L('Iz P = (a·b)/2 nađi drugu katetu b, zatim Pitagorom hipotenuzu c, pa h_c = (a·b)/c!','Из P = (a·b)/2 нађи другу катету b, затим Питагором хипотенузу c, па h_c = (a·b)/c!'),
    steps:[
      L(`b = ${2*v[0]} : ${v[1]} = ${(2*v[0])/v[1]} cm;  c = √(${v[1]}² + ${(2*v[0])/v[1]}²) = ${Math.round(Math.hypot(v[1],(2*v[0])/v[1]))} cm.`,`b = ${2*v[0]} : ${v[1]} = ${(2*v[0])/v[1]} cm;  c = √(${v[1]}² + ${(2*v[0])/v[1]}²) = ${Math.round(Math.hypot(v[1],(2*v[0])/v[1]))} cm.`),
      L(`h_c = (2P) / c = ${2*v[0]} : ${Math.round(Math.hypot(v[1],(2*v[0])/v[1]))} = ${fmtDec(v[2])} cm.`,`h_c = (2P) / c = ${2*v[0]} : ${Math.round(Math.hypot(v[1],(2*v[0])/v[1]))} = ${fmtDec(v[2])} cm.`)
    ]
  })),

  /* 2. Hipotenuza, kateta i Pitagorine trojke */
  N('p2-b-hyp','basic','g7-pitagora-racunanje',[[9,12,15],[12,16,20],[10,24,26],[15,20,25],[8,15,17]],v=>({
    prompt:L(`Katete pravouglog trougla iznose <b>${v[0]} cm</b> i <b>${v[1]} cm</b>. Izračunaj dužinu hipotenuze c (u cm).`,`Катете правоуглог троугла износе <b>${v[0]} cm</b> и <b>${v[1]} cm</b>. Израчунај дужину хипотенузе c (у cm).`),
    answer:v[2],unit:'cm',
    hint:L('Hipotenuza se dobija sabiranjem kvadrata: c = √(a² + b²)!','Хипотенуза се добија сабирањем квадрата: c = √(a² + b²)!'),
    steps:[L(`c = √(${v[0]*v[0]} + ${v[1]*v[1]}) = √${v[2]*v[2]} = ${v[2]} cm.`,`c = √(${v[0]*v[0]} + ${v[1]*v[1]}) = √${v[2]*v[2]} = ${v[2]} cm.`)]
  })),
  N('p2-m-leg','medium','g7-pitagora-racunanje',[[13,5,12],[17,15,8],[25,7,24],[26,10,24],[20,12,16]],v=>({
    prompt:L(`Hipotenuza pravouglog trougla je <b>${v[0]} cm</b>, a jedna kateta <b>${v[1]} cm</b>. Izračunaj drugu katetu (u cm).`,`Хипотенуза правоуглог троугла је <b>${v[0]} cm</b>, а једна катета <b>${v[1]} cm</b>. Израчунај другу катету (у cm).`),
    answer:v[2],unit:'cm',
    hint:L('Kateta je kraća od hipotenuze — ODUZMI kvadrate: b = √(c² − a²)!','Катета је краћа од хипотенузе — ОДУЗМИ квадрате: b = √(c² − a²)!'),
    steps:[L(`b = √(${v[0]*v[0]} − ${v[1]*v[1]}) = √${v[2]*v[2]} = ${v[2]} cm.`,`b = √(${v[0]*v[0]} − ${v[1]*v[1]}) = √${v[2]*v[2]} = ${v[2]} cm.`)]
  })),
  N('p2-a-ratio','advanced','g7-pitagora-racunanje',[[3,4,25,150],[5,12,26,120],[3,4,15,54],[8,15,34,240],[3,4,35,294]],v=>({
    prompt:L(`Katete pravouglog trougla odnose se kao <b>${v[0]} : ${v[1]}</b>, a hipotenuza iznosi <b>${v[2]} cm</b>. Izračunaj površinu trougla (u cm²).`,`Катете правоуглог троугла односе се као <b>${v[0]} : ${v[1]}</b>, а хипотенуза износи <b>${v[2]} cm</b>. Израчунај површину троугла (у cm²).`),
    answer:v[3],unit:'cm²',
    hint:L(`Obeleži katete sa ${v[0]}k i ${v[1]}k, izračunaj hipotenuzu preko k, pa nađi k!`,`Обележи катете са ${v[0]}k и ${v[1]}k, израчунај хипотенузу преко k, па нађи k!`),
    steps:[
      L(`c = ${Math.round(Math.hypot(v[0],v[1]))}k = ${v[2]} ⇒ k = ${v[2]/Math.round(Math.hypot(v[0],v[1]))}.`,`c = ${Math.round(Math.hypot(v[0],v[1]))}k = ${v[2]} ⇒ k = ${v[2]/Math.round(Math.hypot(v[0],v[1]))}.`),
      L(`Katete su ${v[0]*(v[2]/Math.round(Math.hypot(v[0],v[1])))} i ${v[1]*(v[2]/Math.round(Math.hypot(v[0],v[1])))} ⇒ P = ${v[3]} cm².`,`Катете су ${v[0]*(v[2]/Math.round(Math.hypot(v[0],v[1])))} и ${v[1]*(v[2]/Math.round(Math.hypot(v[0],v[1])))} ⇒ P = ${v[3]} cm².`)
    ]
  })),

  /* 3. Obrnuta Pitagora i konstrukcija √n */
  C('p3-b-test','basic','g7-obrnuta-konstrukcija',[
    ['6, 8, 10','DA'],['5, 7, 9','NE'],['7, 24, 25','DA'],['8, 10, 12','NE'],['9, 12, 15','DA']
  ],v=>({
    prompt:L(`Da li je trougao sa stranicama <b>${v[0]} cm</b> pravougli?`,`Да ли је троугао са страницама <b>${v[0]} cm</b> правоугли?`),
    answer:v[1],
    choices:[{value:'DA',label:L('DA, pravougli je','ДА, правоугли је')},{value:'NE',label:L('NE, nije pravougli','НЕ, није правоугли')}],
    hint:L('Proveri da li je zbir kvadrata dve kraće stranice jednak kvadratu najduže!','Провери да ли је збир квадрата две краће странице једнак квадрату најдуже!'),
    steps:[L(v[1]==='DA'?'a² + b² = c² važi ⇒ trougao JE pravougli!':'a² + b² ≠ c² ⇒ trougao NIJE pravougli!',v[1]==='DA'?'a² + b² = c² важи ⇒ троугао ЈЕ правоугли!':'a² + b² ≠ c² ⇒ троугао НИЈЕ правоугли!')]
  })),
  C('p3-m-const','medium','g7-obrnuta-konstrukcija',[
    ['√5','2 i 1',['2 i 1','2 i 3','1 i 4','5 i 1']],
    ['√10','3 i 1',['3 i 1','5 i 5','2 i 3','4 i 1']],
    ['√13','3 i 2',['3 i 2','4 i 1','3 i 4','6 i 1']],
    ['√17','4 i 1',['4 i 1','3 i 2','4 i 3','2 i 5']],
    ['√29','5 i 2',['5 i 2','5 i 4','4 i 3','6 i 1']]
  ],v=>({
    prompt:L(`Koje dve celobrojne katete biraš da u jednom koraku konstruišeš <b>${v[0]}</b> na brojevnoj pravoj?`,`Које две целобројне катете бираш да у једном кораку конструишеш <b>${v[0]}</b> на бројевној правој?`),
    answer:v[1],
    choices:v[2].map(x=>({value:x,label:L(x,x.replace(' i ',' и '))})),
    hint:L('Potraži dva broja čiji je ZBIR KVADRATA jednak broju pod korenom!','Потражи два броја чији је ЗБИР КВАДРАТА једнак броју под кореном!'),
    steps:[L(`Katete ${v[1]} daju hipotenuzu ${v[0]}!`,`Катете ${v[1].replace(' i ',' и ')} дају хипотенузу ${v[0]}!`)]
  })),
  N('p3-a-area','advanced','g7-obrnuta-konstrukcija',[[9,40,41,180],[5,12,13,30],[8,15,17,60],[7,24,25,84],[12,35,37,210]],v=>({
    prompt:L(`Izračunaj površinu trougla čije su stranice <b>${v[0]} cm</b>, <b>${v[1]} cm</b> i <b>${v[2]} cm</b> (u cm²).`,`Израчунај површину троугла чије су странице <b>${v[0]} cm</b>, <b>${v[1]} cm</b> и <b>${v[2]} cm</b> (у cm²).`),
    answer:v[3],unit:'cm²',
    hint:L('Prvo proveri obrnutom Pitagorinom teoremom da li je trougao pravougli!','Прво провери обрнутом Питагорином теоремом да ли је троугао правоугли!'),
    steps:[
      L(`${v[0]}² + ${v[1]}² = ${v[0]*v[0]} + ${v[1]*v[1]} = ${v[2]*v[2]} = ${v[2]}² ⇒ pravougli trougao!`,`${v[0]}² + ${v[1]}² = ${v[0]*v[0]} + ${v[1]*v[1]} = ${v[2]*v[2]} = ${v[2]}² ⇒ правоугли троугао!`),
      L(`P = (${v[0]} · ${v[1]}) / 2 = ${v[3]} cm².`,`P = (${v[0]} · ${v[1]}) / 2 = ${v[3]} cm².`)
    ]
  })),

  /* 4. Pravougaonik i kvadrat */
  N('p4-b-rect','basic','g7-pitagora-pravougaonik-kvadrat',[[13,5,60],[10,6,48],[17,8,120],[20,12,192],[25,7,168]],v=>({
    prompt:L(`Dijagonala pravougaonika je <b>${v[0]} cm</b>, a jedna njegova stranica <b>${v[1]} cm</b>. Izračunaj površinu pravougaonika (u cm²).`,`Дијагонала правоугаоника је <b>${v[0]} cm</b>, а једна његова страница <b>${v[1]} cm</b>. Израчунај површину правоугаоника (у cm²).`),
    answer:v[2],unit:'cm²',
    hint:L('Nađi drugu stranicu b = √(d² − a²), pa P = a · b!','Нађи другу страницу b = √(d² − a²), па P = a · b!'),
    steps:[L(`b = √(${v[0]*v[0]} − ${v[1]*v[1]}) = ${v[2]/v[1]} cm ⇒ P = ${v[1]} · ${v[2]/v[1]} = ${v[2]} cm².`,`b = √(${v[0]*v[0]} − ${v[1]*v[1]}) = ${v[2]/v[1]} cm ⇒ P = ${v[1]} · ${v[2]/v[1]} = ${v[2]} cm².`)]
  })),
  N('p4-m-sqd','medium','g7-pitagora-pravougaonik-kvadrat',[[4,8],[5,10],[6,12],[7,14],[9,18]],v=>({
    prompt:L(`Stranica kvadrata iznosi <b>${v[0]}√2 cm</b>. Kolika je njegova dijagonala d (u cm)?`,`Страница квадрата износи <b>${v[0]}√2 cm</b>. Колика је његова дијагонала d (у cm)?`),
    answer:v[1],unit:'cm',
    hint:L('Primeni formulu d = a · √2 (i seti se da je √2 · √2 = 2)!','Примени формулу d = a · √2 (и сети се да је √2 · √2 = 2)!'),
    steps:[L(`d = ${v[0]}√2 · √2 = ${v[0]} · 2 = ${v[1]} cm.`,`d = ${v[0]}√2 · √2 = ${v[0]} · 2 = ${v[1]} cm.`)]
  })),
  N('p4-a-sqp','advanced','g7-pitagora-pravougaonik-kvadrat',[[50,10],[72,12],[98,14],[128,16],[162,18]],v=>({
    prompt:L(`Površina kvadrata iznosi <b>${v[0]} cm²</b>. Kolika je dužina njegove dijagonale d (u cm)?`,`Површина квадрата износи <b>${v[0]} cm²</b>. Колика је дужина његове дијагонале d (у cm)?`),
    answer:v[1],unit:'cm',
    hint:L('Iz P = d² / 2 odmah sledi d² = 2P!','Из P = d² / 2 одмах следи d² = 2P!'),
    steps:[L(`d² = 2 · ${v[0]} = ${2*v[0]} ⇒ d = √${2*v[0]} = ${v[1]} cm.`,`d² = 2 · ${v[0]} = ${2*v[0]} ⇒ d = √${2*v[0]} = ${v[1]} cm.`)]
  })),

  /* 5. Jednakokraki i jednakostranični trougao */
  N('p5-b-iso','basic','g7-pitagora-trougao',[[12,10,48],[16,10,48],[10,13,60],[16,17,120],[14,25,168]],v=>({
    prompt:L(`Osnovica jednakokrakog trougla je <b>${v[0]} cm</b>, a krak <b>${v[1]} cm</b>. Izračunaj površinu trougla (u cm²).`,`Основица једнакокраког троугла је <b>${v[0]} cm</b>, а крак <b>${v[1]} cm</b>. Израчунај површину троугла (у cm²).`),
    answer:v[2],unit:'cm²',
    hint:L('Prvo podeli osnovicu sa 2 (a/2), izračunaj visinu hₐ = √(b² − (a/2)²), pa P = (a·hₐ)/2!','Прво подели основицу са 2 (a/2), израчунај висину hₐ = √(b² − (a/2)²), па P = (a·hₐ)/2!'),
    steps:[
      L(`a/2 = ${v[0]/2} cm ⇒ hₐ = √(${v[1]}² − ${v[0]/2}²) = ${(2*v[2])/v[0]} cm.`,`a/2 = ${v[0]/2} cm ⇒ hₐ = √(${v[1]}² − ${v[0]/2}²) = ${(2*v[2])/v[0]} cm.`),
      L(`P = (${v[0]} · ${(2*v[2])/v[0]}) / 2 = ${v[2]} cm².`,`P = (${v[0]} · ${(2*v[2])/v[0]}) / 2 = ${v[2]} cm².`)
    ]
  })),
  N('p5-m-eqh','medium','g7-pitagora-trougao',[[6,18],[8,24],[10,30],[12,36],[14,42]],v=>({
    prompt:L(`Visina jednakostraničnog trougla iznosi <b>${v[0]/2}√3 cm</b>. Koliki je obim tog trougla (u cm)?`,`Висина једнакостраничног троугла износи <b>${v[0]/2}√3 cm</b>. Колики је обим тог троугла (у cm)?`),
    answer:v[1],unit:'cm',
    hint:L('Iz h = (a√3) / 2 odredi stranicu a, pa pomnoži sa 3!','Из h = (a√3) / 2 одреди страницу a, па помножи са 3!'),
    steps:[L(`a/2 = ${v[0]/2} ⇒ a = ${v[0]} cm ⇒ O = 3 · ${v[0]} = ${v[1]} cm.`,`a/2 = ${v[0]/2} ⇒ a = ${v[0]} cm ⇒ O = 3 · ${v[0]} = ${v[1]} cm.`)]
  })),
  N('p5-a-eqp','advanced','g7-pitagora-trougao',[[9,18],[16,24],[25,30],[36,36],[49,42]],v=>({
    prompt:L(`Površina jednakostraničnog trougla iznosi <b>${v[0]}√3 cm²</b>. Izračunaj njegov obim O (u cm).`,`Површина једнакостраничног троугла износи <b>${v[0]}√3 cm²</b>. Израчунај његов обим O (у cm).`),
    answer:v[1],unit:'cm',
    hint:L('Izjednači (a²√3)/4 sa datom površinom i skrati √3!','Изједначи (a²√3)/4 са датом површином и скрати √3!'),
    steps:[L(`a²/4 = ${v[0]} ⇒ a² = ${4*v[0]} ⇒ a = ${v[1]/3} cm ⇒ O = ${v[1]} cm.`,`a²/4 = ${v[0]} ⇒ a² = ${4*v[0]} ⇒ a = ${v[1]/3} cm ⇒ O = ${v[1]} cm.`)]
  })),

  /* 6. Romb i deltoid */
  N('p6-b-romb','basic','g7-pitagora-romb',[[16,12,40],[24,10,52],[30,16,68],[8,6,20],[48,14,100]],v=>({
    prompt:L(`Dijagonale romba iznose <b>${v[0]} cm</b> i <b>${v[1]} cm</b>. Izračunaj obim romba O (u cm).`,`Дијагонале ромба износе <b>${v[0]} cm</b> и <b>${v[1]} cm</b>. Израчунај обим ромба O (у cm).`),
    answer:v[2],unit:'cm',
    hint:L('Prvo podeli obe dijagonale sa 2, pa izračunaj stranicu a i O = 4a!','Прво подели обе дијагонале са 2, па израчунај страницу a и O = 4a!'),
    steps:[L(`Polovine su ${v[0]/2} i ${v[1]/2} ⇒ a = ${v[2]/4} cm ⇒ O = 4 · ${v[2]/4} = ${v[2]} cm.`,`Половине су ${v[0]/2} и ${v[1]/2} ⇒ a = ${v[2]/4} cm ⇒ O = 4 · ${v[2]/4} = ${v[2]} cm.`)]
  })),
  N('p6-m-d2','medium','g7-pitagora-romb',[[40,12,16],[52,10,24],[68,16,30],[60,18,24],[100,14,48]],v=>({
    prompt:L(`Obim romba je <b>${v[0]} cm</b>, a jedna njegova dijagonala <b>${v[1]} cm</b>. Kolika je druga dijagonala (u cm)?`,`Обим ромба је <b>${v[0]} cm</b>, а једна његова дијагонала <b>${v[1]} cm</b>. Колика је друга дијагонала (у cm)?`),
    answer:v[2],unit:'cm',
    hint:L('Nađi a = O/4 i d₁/2, pa Pitagorom d₂/2 — na kraju pomnoži sa 2!','Нађи a = O/4 и d₁/2, па Питагором d₂/2 — на крају помножи са 2!'),
    steps:[L(`a = ${v[0]/4}, d₁/2 = ${v[1]/2} ⇒ d₂/2 = ${v[2]/2} ⇒ d₂ = ${v[2]} cm.`,`a = ${v[0]/4}, d₁/2 = ${v[1]/2} ⇒ d₂/2 = ${v[2]/2} ⇒ d₂ = ${v[2]} cm.`)]
  })),
  N('p6-a-h','advanced','g7-pitagora-romb',[[16,12,9.6],[8,6,4.8],[24,18,14.4],[32,24,19.2],[40,30,24]],v=>({
    prompt:L(`Dijagonale romba su <b>${v[0]} cm</b> i <b>${v[1]} cm</b>. Izračunaj visinu <b>h</b> romba (u cm).`,`Дијагонале ромба су <b>${v[0]} cm</b> и <b>${v[1]} cm</b>. Израчунај висину <b>h</b> ромба (у cm).`),
    answer:v[2],unit:'cm',
    hint:L('Nađi stranicu a iz polovina dijagonala, površinu P = (d₁·d₂)/2, pa h = P / a!','Нађи страницу a из половина дијагонала, површину P = (d₁·d₂)/2, па h = P / a!'),
    steps:[
      L(`a = ${Math.round(Math.hypot(v[0]/2,v[1]/2))} cm;  P = ${(v[0]*v[1])/2} cm².`,`a = ${Math.round(Math.hypot(v[0]/2,v[1]/2))} cm;  P = ${(v[0]*v[1])/2} cm².`),
      L(`h = ${(v[0]*v[1])/2} : ${Math.round(Math.hypot(v[0]/2,v[1]/2))} = ${fmtDec(v[2])} cm.`,`h = ${(v[0]*v[1])/2} : ${Math.round(Math.hypot(v[0]/2,v[1]/2))} = ${fmtDec(v[2])} cm.`)
    ]
  })),

  /* 7. Pravougli i jednakokraki trapez */
  N('p7-b-rt','basic','g7-pitagora-trapez',[[15,9,10,8],[18,10,17,15],[17,5,13,5],[20,12,10,6],[19,7,15,9]],v=>({
    prompt:L(`Osnovice pravouglog trapeza su a = <b>${v[0]} cm</b> i b = <b>${v[1]} cm</b>, a kosi krak c = <b>${v[2]} cm</b>. Izračunaj visinu h (u cm).`,`Основице правоуглог трапеза су a = <b>${v[0]} cm</b> и b = <b>${v[1]} cm</b>, а коси крак c = <b>${v[2]} cm</b>. Израчунај висину h (у cm).`),
    answer:v[3],unit:'cm',
    hint:L('U pravouglom trapezu je odsečak x = a − b, a visina h = √(c² − x²)!','У правоуглом трапезу је одсечак x = a − b, а висина h = √(c² − x²)!'),
    steps:[L(`x = ${v[0]} − ${v[1]} = ${v[0]-v[1]} cm ⇒ h = √(${v[2]}² − ${v[0]-v[1]}²) = ${v[3]} cm.`,`x = ${v[0]} − ${v[1]} = ${v[0]-v[1]} cm ⇒ h = √(${v[2]}² − ${v[0]-v[1]}²) = ${v[3]} cm.`)]
  })),
  N('p7-m-iso','medium','g7-pitagora-trapez',[[18,6,10,96],[22,12,13,204],[20,8,10,112],[26,10,17,270],[24,14,13,228]],v=>({
    prompt:L(`Jednakokraki trapez ima osnovice a = <b>${v[0]} cm</b>, b = <b>${v[1]} cm</b> i krak c = <b>${v[2]} cm</b>. Izračunaj površinu trapeza P (u cm²).`,`Једнакокраки трапез има основице a = <b>${v[0]} cm</b>, b = <b>${v[1]} cm</b> и крак c = <b>${v[2]} cm</b>. Израчунај површину трапеза P (у cm²).`),
    answer:v[3],unit:'cm²',
    hint:L('Kod jednakokrakog trapeza je x = (a − b) / 2! Nađi h, pa P = ((a + b) · h) / 2!','Код једнакокраког трапеза је x = (a − b) / 2! Нађи h, па P = ((a + b) · h) / 2!'),
    steps:[
      L(`x = (${v[0]} − ${v[1]}) / 2 = ${(v[0]-v[1])/2} cm ⇒ h = ${Math.round(Math.sqrt(v[2]*v[2]-Math.pow((v[0]-v[1])/2,2)))} cm.`,`x = (${v[0]} − ${v[1]}) / 2 = ${(v[0]-v[1])/2} cm ⇒ h = ${Math.round(Math.sqrt(v[2]*v[2]-Math.pow((v[0]-v[1])/2,2)))} cm.`),
      L(`P = ((${v[0]} + ${v[1]}) · ${Math.round(Math.sqrt(v[2]*v[2]-Math.pow((v[0]-v[1])/2,2)))}) / 2 = ${v[3]} cm².`,`P = ((${v[0]} + ${v[1]}) · ${Math.round(Math.sqrt(v[2]*v[2]-Math.pow((v[0]-v[1])/2,2)))}) / 2 = ${v[3]} cm².`)
    ]
  })),
  N('p7-a-diag','advanced','g7-pitagora-trapez',[[17,8,120],[13,5,60],[10,6,48],[25,7,168],[20,12,192]],v=>({
    prompt:L(`Dijagonala jednakokrakog trapeza iznosi <b>${v[0]} cm</b>, a njegova visina <b>${v[1]} cm</b>. Izračunaj površinu trapeza P (u cm²).`,`Дијагонала једнакокраког трапеза износи <b>${v[0]} cm</b>, а његова висина <b>${v[1]} cm</b>. Израчунај површину трапеза P (у cm²).`),
    answer:v[2],unit:'cm²',
    hint:L('U jednakokrakom trapezu važi d² = h² + m² (gde je m srednja linija), a površina je P = m · h!','У једнакокраком трапезу важи d² = h² + m² (где је m средња линија), а површина је P = m · h!'),
    steps:[L(`m = √(${v[0]}² − ${v[1]}²) = ${v[2]/v[1]} cm ⇒ P = m · h = ${v[2]/v[1]} · ${v[1]} = ${v[2]} cm².`,`m = √(${v[0]}² − ${v[1]}²) = ${v[2]/v[1]} cm ⇒ P = m · h = ${v[2]/v[1]} · ${v[1]} = ${v[2]} cm².`)]
  })),

  /* 8. Rastojanje u koordinatama i primene */
  N('p8-b-orig','basic','g7-pitagora-koordinate',[[-3,4,5],[6,-8,10],[-5,-12,13],[8,-15,17],[-7,24,25]],v=>({
    prompt:L(`Izračunaj rastojanje tačke <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> od koordinatnog početka O(0, 0).`,`Израчунај растојање тачке <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> од координатног почетка O(0, 0).`),
    answer:v[2],
    hint:L('d(O, A) = √(x² + y²)!','d(O, A) = √(x² + y²)!'),
    steps:[L(`d = √((${fmt(v[0])})² + (${fmt(v[1])})²) = √${v[2]*v[2]} = ${v[2]}.`,`d = √((${fmt(v[0])})² + (${fmt(v[1])})²) = √${v[2]*v[2]} = ${v[2]}.`)]
  })),
  N('p8-m-dist','medium','g7-pitagora-koordinate',[[-2,3,4,-5,10],[-1,2,2,6,5],[-4,-1,4,14,17],[1,-3,6,9,13],[-3,-2,9,7,15]],v=>({
    prompt:L(`Izračunaj rastojanje tačaka <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> i <b>B(${fmt(v[2])}, ${fmt(v[3])})</b>.`,`Израчунај растојање тачака <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> и <b>B(${fmt(v[2])}, ${fmt(v[3])})</b>.`),
    answer:v[4],
    hint:L('Pazi na dvostruke minuse kod Δx = x₂ − x₁ i Δy = y₂ − y₁!','Пази на двоструке минусе код Δx = x₂ − x₁ и Δy = y₂ − y₁!'),
    steps:[L(`Δx = ${fmt(v[2]-v[0])}, Δy = ${fmt(v[3]-v[1])} ⇒ d = √(${(v[2]-v[0])**2} + ${(v[3]-v[1])**2}) = ${v[4]}.`,`Δx = ${fmt(v[2]-v[0])}, Δy = ${fmt(v[3]-v[1])} ⇒ d = √(${(v[2]-v[0])**2} + ${(v[3]-v[1])**2}) = ${v[4]}.`)]
  })),
  N('p8-a-tree','advanced','g7-pitagora-koordinate',[[3,4,8],[5,12,18],[6,8,16],[8,15,25],[9,12,24]],v=>({
    prompt:L(`Vetar je polomio stablo na visini <b>${v[0]} m</b> od zemlje, a vrh stabla pao je na rastojanju <b>${v[1]} m</b> od podnožja. Kolika je bila ukupna visina stabla pre lomljenja (u m)?`,`Ветар је поломио стабло на висини <b>${v[0]} m</b> од земље, а врх стабла пао је на растојању <b>${v[1]} m</b> од подножја. Колика је била укупна висина стабла пре ломљења (у m)?`),
    answer:v[2],unit:'m',
    hint:L('Izračunaj dužinu polomljenog dela (hipotenuza c), pa OBAVEZNO dodaj donji uspravni deo!','Израчунај дужину поломљеног дела (хипотенуза c), па ОБАВЕЗНО додај доњи усправни део!'),
    steps:[L(`Polomljeni deo: c = √(${v[0]}² + ${v[1]}²) = ${v[2]-v[0]} m ⇒ ukupno: ${v[0]} + ${v[2]-v[0]} = ${v[2]} m.`,`Поломљени део: c = √(${v[0]}² + ${v[1]}²) = ${v[2]-v[0]} m ⇒ укупно: ${v[0]} + ${v[2]-v[0]} = ${v[2]} m.`)]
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
window.MatematikONPracticeAreas['pitagora']={
  id:'pitagora',
  grade:7,
  title:L('Pitagorina teorema','Питагорина теорема'),
  topics,
  templates,
  testId:'g7-test-pitagora',
  build,
  validate
};
})();
