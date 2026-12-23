(function(){
const L=(a,b)=>[a,b];
const ch=(value,a,b)=>({value:String(value),label:L(String(a),String(b))});
const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});
const P=(id,level,topic,variants,make)=>({id,level,topic,kind:'coords',variants,make});
const yesNo=[ch('yes','Da','Да'),ch('no','Ne','Не')];
const fmt=n=>n<0?`−${Math.abs(n)}`:String(n);

const topics={
  'g6-cetvorougao-uglovi':L('Četvorougao, dijagonale i zbir uglova','Четвороугао, дијагонале и збир углова'),
  'g6-paralelogram-osobine':L('Paralelogram i njegove osobine','Паралелограм и његове особине'),
  'g6-pravougaonik-romb-kvadrat':L('Pravougaonik, romb i kvadrat','Правоугаоник, ромб и квадрат'),
  'g6-trapez-srednja-linija':L('Trapez i srednja linija trapeza','Трапез и средња линија трапеза'),
  'g6-deltoid':L('Deltoid','Делтоид'),
  'g6-osna-centralna-simetrija':L('Osna i centralna simetrija','Осна и централна симетрија'),
  'g6-vektori-translacija':L('Vektori i translacija','Вектори и транслација'),
  'g6-konstrukcije-cetvorouglova':L('Konstrukcije četvorouglova (lenjir i šestar)','Конструкције четвороуглова (лењир и шестар)')
};

const templates=[
  /* 1. Četvorougao i zbir uglova */
  N('c1-b-fourth','basic','g6-cetvorougao-uglovi',[[85,95,110],[72,108,96],[90,115,75],[68,102,124],[105,88,77]],v=>({
    prompt:L(`Tri unutrašnja ugla četvorougla iznose <b>${v[0]}°, ${v[1]}° i ${v[2]}°</b>. Izračunaj četvrti ugao (u stepenima).`,`Три унутрашња угла четвороугла износе <b>${v[0]}°, ${v[1]}° и ${v[2]}°</b>. Израчунај четврти угао (у степенима).`),
    answer:360-v[0]-v[1]-v[2],unit:'°',
    hint:L('Zbir unutrašnjih uglova svakog četvorougla je 360°.','Збир унутрашњих углова сваког четвороугла је 360°.'),
    steps:[
      L(`Zbir poznatih uglova: ${v[0]}° + ${v[1]}° + ${v[2]}° = ${v[0]+v[1]+v[2]}°.`,`Збир познатих углова: ${v[0]}° + ${v[1]}° + ${v[2]}° = ${v[0]+v[1]+v[2]}°.`),
      L(`Četvrti ugao: 360° − ${v[0]+v[1]+v[2]}° = ${360-v[0]-v[1]-v[2]}°.`,`Четврти угао: 360° − ${v[0]+v[1]+v[2]}° = ${360-v[0]-v[1]-v[2]}°.`)
    ]
  })),
  N('c1-m-ratio','medium','g6-cetvorougao-uglovi',[[2,3,5,8],[3,4,5,6],[1,2,3,4],[2,3,4,6],[1,3,4,4]],v=>{
    const s=v[0]+v[1]+v[2]+v[3],k=360/s,mx=Math.max(...v)*k;
    return{
      prompt:L(`Unutrašnji uglovi četvorougla odnose se kao <b>${v[0]} : ${v[1]} : ${v[2]} : ${v[3]}</b>. Koliki je NAJVEĆI ugao tog četvorougla?`,`Унутрашњи углови четвороугла односе се као <b>${v[0]} : ${v[1]} : ${v[2]} : ${v[3]}</b>. Колики је НАЈВЕЋИ угао тог четвороугла?`),
      answer:mx,unit:'°',
      hint:L('Saberi sve delove razmere i izjednači sa 360°!','Сабери све делове размере и изједначи са 360°!'),
      steps:[
        L(`${s}k = 360° ⇒ k = ${k}°.`,`${s}k = 360° ⇒ k = ${k}°.`),
        L(`Najveći ugao je ${Math.max(...v)} · ${k}° = ${mx}°.`,`Највећи угао је ${Math.max(...v)} · ${k}° = ${mx}°.`)
      ]
    };
  }),
  N('c1-a-step','advanced','g6-cetvorougao-uglovi',[10,16,20,24,30],d=>{
    const x=(360-6*d)/4,mx=x+3*d;
    return{
      prompt:L(`Svaki naredni ugao četvorougla je za <b>${d}°</b> veći od prethodnog. Koliki je NAJVEĆI ugao tog četvorougla?`,`Сваки наредни угао четвороугла је за <b>${d}°</b> већи од претходног. Колики је НАЈВЕЋИ угао тог четвороугла?`),
      answer:mx,unit:'°',
      hint:L('Obeleži uglove sa x, x+d, x+2d, x+3d pa reši 4x + 6d = 360°.','Обележи углове са x, x+d, x+2d, x+3d па реши 4x + 6d = 360°.'),
      steps:[
        L(`4x + ${6*d}° = 360° ⇒ 4x = ${360-6*d}° ⇒ x = ${x}°.`,`4x + ${6*d}° = 360° ⇒ 4x = ${360-6*d}° ⇒ x = ${x}°.`),
        L(`Najveći ugao: ${x}° + ${3*d}° = ${mx}°.`,`Највећи угао: ${x}° + ${3*d}° = ${mx}°.`)
      ]
    };
  }),

  /* 2. Paralelogram */
  N('c2-b-obim','basic','g6-paralelogram-osobine',[[48,15],[54,16],[62,19],[40,12],[70,22]],v=>({
    prompt:L(`Obim paralelograma je <b>${v[0]} cm</b>, a jedna njegova stranica je <b>${v[1]} cm</b>. Izračunaj dužinu susedne stranice (u cm).`,`Обим паралелограма је <b>${v[0]} cm</b>, а једна његова страница је <b>${v[1]} cm</b>. Израчунај дужину суседне странице (у cm).`),
    answer:v[0]/2-v[1],unit:' cm',
    hint:L('Podeli obim sa 2 da dobiješ poluobim a + b = O : 2, pa oduzmi poznatu stranicu!','Подели обим са 2 да добијеш полуобим a + b = O : 2, па одузми познату страницу!'),
    steps:[
      L(`a + b = ${v[0]} : 2 = ${v[0]/2} cm.`,`a + b = ${v[0]} : 2 = ${v[0]/2} cm.`),
      L(`b = ${v[0]/2} − ${v[1]} = ${v[0]/2-v[1]} cm.`,`b = ${v[0]/2} − ${v[1]} = ${v[0]/2-v[1]} cm.`)
    ]
  })),
  N('c2-m-opp','medium','g6-paralelogram-osobine',[136,152,224,248,116],s=>{
    const a=s/2,b=180-a,big=Math.max(a,b);
    return{
      prompt:L(`Zbir dva ugla paralelograma iznosi <b>${s}°</b>. Koliki je TUP ugao tog paralelograma (u stepenima)?`,`Збир два угла паралелограма износи <b>${s}°</b>. Колики је ТУП угао тог паралелограма (у степенима)?`),
      answer:big,unit:'°',
      hint:L('Pošto zbir nije 180°, to su dva JEDNAKA naspramna ugla — podeli sa 2, pa nađi suplement ako je oštar!','Пошто збир није 180°, то су два ЈЕДНАКА наспрамна угла — подели са 2, па нађи суплемент ако је оштар!'),
      steps:[
        L(`Jedan par naspramnih uglova je po ${s}° : 2 = ${a}°.`,`Један пар наспрамних углова је по ${s}° : 2 = ${a}°.`),
        L(`Drugi par je po 180° − ${a}° = ${b}° ⇒ tup ugao je ${big}°.`,`Други пар је по 180° − ${a}° = ${b}° ⇒ туп угао је ${big}°.`)
      ]
    };
  }),
  N('c2-a-diag','advanced','g6-paralelogram-osobine',[[18,14,28],[16,12,25],[20,10,27],[14,10,22],[22,16,32]],v=>{
    const ab=v[2]-v[0]/2-v[1]/2;
    return{
      prompt:L(`Dijagonale paralelograma ABCD dužina <b>${v[0]} cm</b> i <b>${v[1]} cm</b> seku se u tački O. Ako je obim trougla △AOB jednak <b>${v[2]} cm</b>, kolika je dužina stranice AB?`,`Дијагонале паралелограма ABCD дужина <b>${v[0]} cm</b> и <b>${v[1]} cm</b> секу се у тачки O. Ако је обим троугла △AOB једнак <b>${v[2]} cm</b>, колика је дужина странице AB?`),
      answer:ab,unit:' cm',
      hint:L('Dijagonale paralelograma se polove: AO = d₁/2 i BO = d₂/2!','Дијагонале паралелограма се полове: AO = d₁/2 и BO = d₂/2!'),
      steps:[
        L(`AO = ${v[0]/2} cm, BO = ${v[1]/2} cm ⇒ AO + BO = ${v[0]/2+v[1]/2} cm.`,`AO = ${v[0]/2} cm, BO = ${v[1]/2} cm ⇒ AO + BO = ${v[0]/2+v[1]/2} cm.`),
        L(`AB = ${v[2]} − ${v[0]/2+v[1]/2} = ${ab} cm.`,`AB = ${v[2]} − ${v[0]/2+v[1]/2} = ${ab} cm.`)
      ]
    };
  }),

  /* 3. Pravougaonik, romb i kvadrat */
  N('c3-b-romb-ang','basic','g6-pravougaonik-romb-kvadrat',[28,32,37,41,25],h=>({
    prompt:L(`Jedna dijagonala romba gradi sa njegovom stranicom ugao od <b>${h}°</b>. Koliki je TUP ugao tog romba (u stepenima)?`,`Једна дијагонала ромба гради са његовом страницом угао од <b>${h}°</b>. Колики је ТУП угао тог ромба (у степенима)?`),
    answer:180-2*h,unit:'°',
    hint:L('Dijagonala romba POLOVI ugao romba, a susedni uglovi daju 180°!','Дијагонала ромба ПОЛОВИ угао ромба, а суседни углови дају 180°!'),
    steps:[
      L(`Oštar ugao romba je α = 2 · ${h}° = ${2*h}°.`,`Оштар угао ромба је α = 2 · ${h}° = ${2*h}°.`),
      L(`Tup ugao je β = 180° − ${2*h}° = ${180-2*h}°.`,`Туп угао је β = 180° − ${2*h}° = ${180-2*h}°.`)
    ]
  })),
  N('c3-m-romb60','medium','g6-pravougaonik-romb-kvadrat',[7,9,11,13,15],a=>({
    prompt:L(`Oštar ugao romba je <b>60°</b>, a njegova kraća dijagonala iznosi <b>${a} cm</b>. Izračunaj obim tog romba (u cm).`,`Оштар угао ромба је <b>60°</b>, а његова краћа дијагонала износи <b>${a} cm</b>. Израчунај обим тог ромба (у cm).`),
    answer:4*a,unit:' cm',
    hint:L('Kod romba sa uglom 60° kraća dijagonala deli romb na dva JEDNAKOSTRANIČNA trougla (a = d₂)!','Код ромба са углом 60° краћа дијагонала дели ромб на два ЈЕДНАКОСТРАНИЧНА троугла (a = d₂)!'),
    steps:[
      L(`Stranica romba jednaka je kraćoj dijagonali: a = ${a} cm.`,`Страница ромба једнака је краћој дијагонали: a = ${a} cm.`),
      L(`O = 4 · ${a} = ${4*a} cm.`,`O = 4 · ${a} = ${4*a} cm.`)
    ]
  })),
  N('c3-a-rect-diag','advanced','g6-pravougaonik-romb-kvadrat',[52,44,64,76,38],o=>({
    prompt:L(`Dijagonale pravougaonika seku se pod oštrim uglom od <b>${o}°</b>. Koliki je VEĆI ugao koji dijagonala gradi sa stranicom pravougaonika?`,`Дијагонале правоугаоника секу се под оштрим углом од <b>${o}°</b>. Колики је ВЕЋИ угао који дијагонала гради са страницом правоугаоника?`),
    answer:(180-o)/2,unit:'°',
    hint:L('U jednakokrakom trouglu △BOC sa uglom pri vrhu o°, uglovi na osnovici su (180° − o°) : 2!','У једнакокраком троуглу △BOC са углом при врху o°, углови на основици су (180° − o°) : 2!'),
    steps:[
      L(`U jednakokrakom △BOC: β = (180° − ${o}°) : 2 = ${(180-o)/2}°.`,`У једнакокраком △BOC: β = (180° − ${o}°) : 2 = ${(180-o)/2}°.`),
      L(`Drugi ugao je 90° − ${(180-o)/2}° = ${o/2}°, pa je veći ${(180-o)/2}°.`,`Други угао је 90° − ${(180-o)/2}° = ${o/2}°, па је већи ${(180-o)/2}°.`)
    ]
  })),

  /* 4. Trapez i srednja linija */
  N('c4-b-mid','basic','g6-trapez-srednja-linija',[[14,8],[19,9],[22,12],[17,7],[25,11]],v=>({
    prompt:L(`Osnovice trapeza su <b>a = ${v[0]} cm</b> i <b>b = ${v[1]} cm</b>. Izračunaj dužinu srednje linije trapeza m (u cm).`,`Основице трапеза су <b>a = ${v[0]} cm</b> и <b>b = ${v[1]} cm</b>. Израчунај дужину средње линије трапеза m (у cm).`),
    answer:(v[0]+v[1])/2,unit:' cm',
    hint:L('Srednja linija je poluzbir osnovica: m = (a + b) : 2.','Средња линија је полузбир основица: m = (a + b) : 2.'),
    steps:[L(`m = (${v[0]} + ${v[1]}) : 2 = ${(v[0]+v[1])/2} cm.`,`m = (${v[0]} + ${v[1]}) : 2 = ${(v[0]+v[1])/2} cm.`)]
  })),
  N('c4-m-base','medium','g6-trapez-srednja-linija',[[13,19],[16,23],[18,11],[15,21],[20,13]],v=>({
    prompt:L(`Srednja linija trapeza je <b>m = ${v[0]} cm</b>, a jedna osnovica iznosi <b>${v[1]} cm</b>. Izračunaj dužinu druge osnovice (u cm).`,`Средња линија трапеза је <b>m = ${v[0]} cm</b>, а једна основица износи <b>${v[1]} cm</b>. Израчунај дужину друге основице (у cm).`),
    answer:2*v[0]-v[1],unit:' cm',
    hint:L('Prvo pomnoži srednju liniju sa 2 (a + b = 2m), pa oduzmi poznatu osnovicu!','Прво помножи средњу линију са 2 (a + b = 2m), па одузми познату основицу!'),
    steps:[
      L(`a + b = 2 · ${v[0]} = ${2*v[0]} cm.`,`a + b = 2 · ${v[0]} = ${2*v[0]} cm.`),
      L(`Druga osnovica = ${2*v[0]} − ${v[1]} = ${2*v[0]-v[1]} cm.`,`Друга основица = ${2*v[0]} − ${v[1]} = ${2*v[0]-v[1]} cm.`)
    ]
  })),
  N('c4-a-leg','advanced','g6-trapez-srednja-linija',[[50,16],[62,21],[46,14],[58,19],[74,25]],v=>({
    prompt:L(`Obim jednakokrakog trapeza je <b>${v[0]} cm</b>, a njegova srednja linija iznosi <b>${v[1]} cm</b>. Izračunaj dužinu kraka c (u cm).`,`Обим једнакокраког трапеза је <b>${v[0]} cm</b>, а његова средња линија износи <b>${v[1]} cm</b>. Израчунај дужину крака c (у cm).`),
    answer:(v[0]-2*v[1])/2,unit:' cm',
    hint:L('Zbir osnovica je a + b = 2m, pa je 2c = O − 2m!','Збир основица је a + b = 2m, па је 2c = O − 2m!'),
    steps:[
      L(`a + b = 2 · ${v[1]} = ${2*v[1]} cm ⇒ 2c = ${v[0]} − ${2*v[1]} = ${v[0]-2*v[1]} cm.`,`a + b = 2 · ${v[1]} = ${2*v[1]} cm ⇒ 2c = ${v[0]} − ${2*v[1]} = ${v[0]-2*v[1]} cm.`),
      L(`c = ${v[0]-2*v[1]} : 2 = ${(v[0]-2*v[1])/2} cm.`,`c = ${v[0]-2*v[1]} : 2 = ${(v[0]-2*v[1])/2} cm.`)
    ]
  })),

  /* 5. Deltoid */
  N('c5-b-obim','basic','g6-deltoid',[[7,12],[6,11],[8,15],[9,14],[5,13]],v=>({
    prompt:L(`Dve nejednake stranice deltoida imaju dužine <b>${v[0]} cm</b> i <b>${v[1]} cm</b>. Izračunaj obim deltoida (u cm).`,`Две неједнаке странице делтоида имају дужине <b>${v[0]} cm</b> и <b>${v[1]} cm</b>. Израчунај обим делтоида (у cm).`),
    answer:2*(v[0]+v[1]),unit:' cm',
    hint:L('Deltoid ima po dve jednake susedne stranice: O = 2(a + b).','Делтоид има по две једнаке суседне странице: O = 2(a + b).'),
    steps:[L(`O = 2 · (${v[0]} + ${v[1]}) = ${2*(v[0]+v[1])} cm.`,`O = 2 · (${v[0]} + ${v[1]}) = ${2*(v[0]+v[1])} cm.`)]
  })),
  N('c5-m-ang','medium','g6-deltoid',[[104,48],[110,50],[96,64],[120,44],[88,72]],v=>({
    prompt:L(`U deltoidu ABCD (osa simetrije AC) uglovi na osi iznose <b>∠A = ${v[0]}°</b> i <b>∠C = ${v[1]}°</b>. Izračunaj ugao <b>∠B</b> (u stepenima).`,`У делтоиду ABCD (оса симетрије AC) углови на оси износе <b>∠A = ${v[0]}°</b> и <b>∠C = ${v[1]}°</b>. Израчунај угао <b>∠B</b> (у степенима).`),
    answer:(360-v[0]-v[1])/2,unit:'°',
    hint:L('Uglovi ∠B i ∠D su jednaki: ∠B = (360° − ∠A − ∠C) : 2.','Углови ∠B и ∠D су једнаки: ∠B = (360° − ∠A − ∠C) : 2.'),
    steps:[
      L(`2 · ∠B = 360° − (${v[0]}° + ${v[1]}°) = ${360-v[0]-v[1]}°.`,`2 · ∠B = 360° − (${v[0]}° + ${v[1]}°) = ${360-v[0]-v[1]}°.`),
      L(`∠B = ${(360-v[0]-v[1])/2}°.`,`∠B = ${(360-v[0]-v[1])/2}°.`)
    ]
  })),
  N('c5-a-60','advanced','g6-deltoid',[[8,38],[10,44],[12,54],[7,36],[9,42]],v=>({
    prompt:L(`Dijagonala BD deltoida ABCD (osa simetrije AC) iznosi <b>${v[0]} cm</b>, a ugao <b>∠BAD = 60°</b>. Ako je obim deltoida <b>${v[1]} cm</b>, kolika je dužina stranice CB (u cm)?`,`Дијагонала BD делтоида ABCD (оса симетрије AC) износи <b>${v[0]} cm</b>, а угао <b>∠BAD = 60°</b>. Ако је обим делтоида <b>${v[1]} cm</b>, колика је дужина странице CB (у cm)?`),
    answer:v[1]/2-v[0],unit:' cm',
    hint:L('△ABD je jednakokraki sa uglom 60° ⇒ jednakostranični (AB = AD = BD)!','△ABD је једнакокраки са углом 60° ⇒ једнакостранични (AB = AD = BD)!'),
    steps:[
      L(`AB = AD = BD = ${v[0]} cm.`,`AB = AD = BD = ${v[0]} cm.`),
      L(`AB + CB = ${v[1]} : 2 = ${v[1]/2} cm ⇒ CB = ${v[1]/2} − ${v[0]} = ${v[1]/2-v[0]} cm.`,`AB + CB = ${v[1]} : 2 = ${v[1]/2} cm ⇒ CB = ${v[1]/2} − ${v[0]} = ${v[1]/2-v[0]} cm.`)
    ]
  })),

  /* 6. Osna i centralna simetrija */
  C('c6-b-axes','basic','g6-osna-centralna-simetrija',[
    ['kvadrat','квадрат','4','Kvadrat ima 4 ose simetrije (dve dijagonale i dve simetrale stranica).','Квадрат има 4 осе симетрије (две дијагонале и две симетрале страница).'],
    ['pravougaonik (koji nije kvadrat)','правоугаоник (који није квадрат)','2','Pravougaonik ima 2 ose simetrije (simetrale naspramnih stranica).','Правоугаоник има 2 осе симетрије (симетрале наспрамних страница).'],
    ['romb (koji nije kvadrat)','ромб (који није квадрат)','2','Romb ima 2 ose simetrije (svoje dve dijagonale).','Ромб има 2 осе симетрије (своје две дијагонале).'],
    ['jednakokraki trapez','једнакокраки трапез','1','Jednakokraki trapez ima 1 osu simetrije (simetralu osnovica).','Једнакокраки трапез има 1 осу симетрије (симетралу основица).'],
    ['opšti paralelogram','општи паралелограм','0','Opšti paralelogram nema nijednu osu simetrije (ali ima centar simetrije!).','Општи паралелограм нема ниједну осу симетрије (али има центар симетрије!).']
  ],v=>({
    prompt:L(`Koliko osa simetrije ima <b>${v[0]}</b>?`,`Колико оса симетрије има <b>${v[1]}</b>?`),
    answer:v[2],
    choices:[ch('0','0','0'),ch('1','1','1'),ch('2','2','2'),ch('4','4','4')],
    hint:L('Zamisli na koliko različitih načina možeš da presaviješ figuru tako da se dve polovine potpuno poklope.','Замисли на колико различитих начина можеш да пресавијеш фигуру тако да се две половине потпуно поклопе.'),
    steps:[L(v[3],v[4])]
  })),
  P('c6-m-sym','medium','g6-osna-centralna-simetrija',[
    [3,-5,'x',[3,5]],[-4,2,'y',[4,2]],[-3,-6,'O',[3,6]],[5,4,'x',[5,-4]],[-2,7,'O',[2,-7]]
  ],v=>{
    const modeLat=v[2]==='x'?'u odnosu na x-osu':(v[2]==='y'?'u odnosu na y-osu':'centralno u odnosu na O(0, 0)');
    const modeCyrl=v[2]==='x'?'у односу на x-осу':(v[2]==='y'?'у односу на y-осу':'централно у односу на O(0, 0)');
    return{
      prompt:L(`Odredi koordinate slike tačke <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> pri simetriji ${modeLat} (upiši npr. <code>(3, 5)</code>).`,`Одреди координате слике тачке <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> при симетрији ${modeCyrl} (упиши нпр. <code>(3, 5)</code>).`),
      answer:v[3],
      placeholder:L('npr. (3, -5)','нпр. (3, -5)'),
      hint:L('x-osa: (x, −y);  y-osa: (−x, y);  centralna O(0,0): (−x, −y).','x-оса: (x, −y);  y-оса: (−x, y);  централна O(0,0): (−x, −y).'),
      steps:[L(`Slika tačke je (${fmt(v[3][0])}, ${fmt(v[3][1])}).`,`Слика тачке је (${fmt(v[3][0])}, ${fmt(v[3][1])}).`)]
    };
  }),
  P('c6-a-centerS','advanced','g6-osna-centralna-simetrija',[
    [1,4,3,2],[2,-1,4,3],[-2,3,1,-1],[0,5,2,2],[-3,-2,1,1]
  ],v=>{
    const rx=2*v[2]-v[0],ry=2*v[3]-v[1];
    return{
      prompt:L(`Odredi koordinate slike tačke <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> pri centralnoj simetriji u odnosu na centar <b>S(${fmt(v[2])}, ${fmt(v[3])})</b>.`,`Одреди координате слике тачке <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> при централној симетрији у односу на центар <b>S(${fmt(v[2])}, ${fmt(v[3])})</b>.`),
      answer:[rx,ry],
      placeholder:L('npr. (5, 0)','нпр. (5, 0)'),
      hint:L('S je središte duži AA′: x′ = 2·xS − xA i y′ = 2·yS − yA!','S је средиште дужи AA′: x′ = 2·xS − xA и y′ = 2·yS − yA!'),
      steps:[
        L(`x′ = 2 · (${fmt(v[2])}) − (${fmt(v[0])}) = ${fmt(rx)}.`,`x′ = 2 · (${fmt(v[2])}) − (${fmt(v[0])}) = ${fmt(rx)}.`),
        L(`y′ = 2 · (${fmt(v[3])}) − (${fmt(v[1])}) = ${fmt(ry)} ⇒ A′(${fmt(rx)}, ${fmt(ry)}).`,`y′ = 2 · (${fmt(v[3])}) − (${fmt(v[1])}) = ${fmt(ry)} ⇒ A′(${fmt(rx)}, ${fmt(ry)}).`)
      ]
    };
  }),

  /* 7. Vektori i translacija */
  P('c7-b-trans','basic','g6-vektori-translacija',[[-3,4,5,-6],[2,-1,-4,5],[-5,-2,7,3],[4,3,-6,-5],[-1,6,3,-4]],v=>{
    const rx=v[0]+v[2],ry=v[1]+v[3];
    return{
      prompt:L(`Tačka <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> translira se za vektor <b>v(${fmt(v[2])}, ${fmt(v[3])})</b>. Odredi koordinate slike A₁.`,`Тачка <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> транслира се за вектор <b>v(${fmt(v[2])}, ${fmt(v[3])})</b>. Одреди координате слике A₁.`),
      answer:[rx,ry],
      placeholder:L('npr. (2, -2)','нпр. (2, -2)'),
      hint:L('Saberi odgovarajuće koordinate: A₁(x + vx, y + vy).','Сабери одговарајуће координате: A₁(x + vx, y + vy).'),
      steps:[L(`A₁(${fmt(v[0])} + (${fmt(v[2])}), ${fmt(v[1])} + (${fmt(v[3])})) = A₁(${fmt(rx)}, ${fmt(ry)}).`,`A₁(${fmt(v[0])} + (${fmt(v[2])}), ${fmt(v[1])} + (${fmt(v[3])})) = A₁(${fmt(rx)}, ${fmt(ry)}).`)]
    };
  }),
  P('c7-m-vec','medium','g6-vektori-translacija',[[2,-1,-3,4],[-1,5,3,1],[4,2,1,-3],[-3,-2,2,4],[0,3,-4,-2]],v=>{
    const vx=v[2]-v[0],vy=v[3]-v[1];
    return{
      prompt:L(`Translacija preslikava tačku <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> u sliku <b>A₁(${fmt(v[2])}, ${fmt(v[3])})</b>. Odredi koordinate vektora translacije v.`,`Транслација пресликава тачку <b>A(${fmt(v[0])}, ${fmt(v[1])})</b> у слику <b>A₁(${fmt(v[2])}, ${fmt(v[3])})</b>. Одреди координате вектора транслације v.`),
      answer:[vx,vy],
      placeholder:L('npr. (-5, 5)','нпр. (-5, 5)'),
      hint:L('Vektor translacije dobijaš oduzimanjem početka od kraja: v = (x₁ − x, y₁ − y)!','Вектор транслације добијаш одузимањем почетка од краја: v = (x₁ − x, y₁ − y)!'),
      steps:[L(`v = (${fmt(v[2])} − (${fmt(v[0])}), ${fmt(v[3])} − (${fmt(v[1])})) = (${fmt(vx)}, ${fmt(vy)}).`,`v = (${fmt(v[2])} − (${fmt(v[0])}), ${fmt(v[3])} − (${fmt(v[1])})) = (${fmt(vx)}, ${fmt(vy)}).`)]
    };
  }),
  P('c7-a-paraD','advanced','g6-vektori-translacija',[[1,2,6,2,8,5],[-2,1,3,1,5,4],[0,0,5,0,7,3],[2,-1,7,-1,9,2],[-1,-2,4,-2,6,2]],v=>{
    // D = A + (C - B)
    const dx=v[0]+(v[4]-v[2]),dy=v[1]+(v[5]-v[3]);
    return{
      prompt:L(`Tri uzastopna temena paralelograma ABCD su <b>A(${fmt(v[0])}, ${fmt(v[1])})</b>, <b>B(${fmt(v[2])}, ${fmt(v[3])})</b> i <b>C(${fmt(v[4])}, ${fmt(v[5])})</b>. Odredi koordinate četvrtog temena D.`,`Три узастопна темена паралелограма ABCD су <b>A(${fmt(v[0])}, ${fmt(v[1])})</b>, <b>B(${fmt(v[2])}, ${fmt(v[3])})</b> и <b>C(${fmt(v[4])}, ${fmt(v[5])})</b>. Одреди координате четвртог темена D.`),
      answer:[dx,dy],
      placeholder:L('npr. (3, 5)','нпр. (3, 5)'),
      hint:L('U paralelogramu ABCD važi jednakost vektora AD = BC = (xC − xB, yC − yB)!','У паралелограму ABCD важи једнакост вектора AD = BC = (xC − xB, yC − yB)!'),
      steps:[
        L(`Vektor BC = (${v[4]-v[2]}, ${v[5]-v[3]}).`,`Вектор BC = (${v[4]-v[2]}, ${v[5]-v[3]}).`),
        L(`D = A + BC = (${fmt(dx)}, ${fmt(dy)}).`,`D = A + BC = (${fmt(dx)}, ${fmt(dy)}).`)
      ]
    };
  }),

  /* 8. Konstrukcije četvorouglova */
  C('c8-b-para','basic','g6-konstrukcije-cetvorouglova',[
    ['Paralelogram: a = 7 cm, b = 5 cm, d₁ = 10 cm','Паралелограм: a = 7 cm, b = 5 cm, d₁ = 10 cm','yes','|7 − 5| = 2 < 10 < 12 = 7 + 5 ⇒ postoji jedinstveno rešenje.','|7 − 5| = 2 < 10 < 12 = 7 + 5 ⇒ постоји јединствено решење.'],
    ['Paralelogram: a = 6 cm, b = 4 cm, d₁ = 10 cm','Паралелограм: a = 6 cm, b = 4 cm, d₁ = 10 cm','no','6 + 4 = 10 (nije strogo veće!) ⇒ NEMA rešenje.','6 + 4 = 10 (није строго веће!) ⇒ НЕМА решење.'],
    ['Pravougaonik: stranica a = 5 cm, dijagonala d = 5 cm','Правоугаоник: страница a = 5 cm, дијагонала d = 5 cm','no','Dijagonala pravougaonika mora biti strogo duža od stranice (a < d) ⇒ NEMA rešenje.','Дијагонала правоугаоника мора бити строго дужа од странице (a < d) ⇒ НЕМА решење.'],
    ['Romb: dijagonale d₁ = 8 cm, d₂ = 6 cm','Ромб: дијагонале d₁ = 8 cm, d₂ = 6 cm','yes','Za svake pozitivne dijagonale d₁, d₂ postoji jedinstven romb!','За сваке позитивне дијагонале d₁, d₂ постоји јединствен ромб!'],
    ['Trapez: a = 10 cm, b = 6 cm, c = 3 cm, d = 3 cm','Трапез: a = 10 cm, b = 6 cm, c = 3 cm, d = 3 cm','yes','a − b = 4 cm, a 3 + 3 = 6 > 4 ✓ ⇒ trapez POSTOJI!','a − b = 4 cm, а 3 + 3 = 6 > 4 ✓ ⇒ трапез ПОСТОЈИ!']
  ],v=>({
    prompt:L(`Da li sledeća konstrukcija četvorougla ima rešenje: <b>${v[0]}</b>?`,`Да ли следећа конструкција четвороугла има решење: <b>${v[1]}</b>?`),
    answer:v[2],choices:yesNo,
    hint:L('Proveri uslov pomoćnog trougla: paralelogram |a−b| < d₁ < a+b; pravougaonik a < d; trapez |c−d| < a−b < c+d!','Провери услов помоћног троугла: паралелограм |a−b| < d₁ < a+b; правоугаоник a < d; трапез |c−d| < a−b < c+d!'),
    steps:[L(v[3],v[4])]
  })),
  N('c8-m-trapdiff','medium','g6-konstrukcije-cetvorouglova',[[11,5],[14,6],[9,4],[16,7],[13,5]],v=>({
    prompt:L(`Pri konstrukciji trapeza sa osnovicama <b>a = ${v[0]} cm</b> i <b>b = ${v[1]} cm</b> povlačimo paralelu kraku da dobijemo pomoćni trougao △EBC. Kolika je dužina njegove osnovice EB (u cm)?`,`При конструкцији трапеза са основицама <b>a = ${v[0]} cm</b> и <b>b = ${v[1]} cm</b> повлачимо паралелу краку да добијемо помоћни троугао △EBC. Колика је дужина његове основице EB (у cm)?`),
    answer:v[0]-v[1],unit:' cm',
    hint:L('Paralela kraku odseca od veće osnovice a deo dužine b, pa preostaje EB = a − b!','Паралела краку одсеца од веће основице a део дужине b, па преостаје EB = a − b!'),
    steps:[L(`EB = a − b = ${v[0]} − ${v[1]} = ${v[0]-v[1]} cm.`,`EB = a − b = ${v[0]} − ${v[1]} = ${v[0]-v[1]} cm.`)]
  })),
  N('c8-a-maxd','advanced','g6-konstrukcije-cetvorouglova',[[6,9],[5,8],[7,11],[4,9],[8,10]],v=>({
    prompt:L(`Stranice paralelograma su <b>a = ${v[0]} cm</b> i <b>b = ${v[1]} cm</b>. Koja je NAJVEĆA moguća celobrojna dužina njegove dijagonale d (u cm)?`,`Странице паралелограма су <b>a = ${v[0]} cm</b> и <b>b = ${v[1]} cm</b>. Која је НАЈВЕЋА могућа целобројна дужина његове дијагонале d (у cm)?`),
    answer:v[0]+v[1]-1,unit:' cm',
    hint:L('Dijagonala sa stranicama a i b čini trougao, pa mora važiti d < a + b!','Дијагонала са страницама a и b чини троугао, па мора важити d < a + b!'),
    steps:[
      L(`d < ${v[0]} + ${v[1]} = ${v[0]+v[1]} cm.`,`d < ${v[0]} + ${v[1]} = ${v[0]+v[1]} cm.`),
      L(`Najveća celobrojna vrednost je ${v[0]+v[1]-1} cm.`,`Највећа целобројна вредност је ${v[0]+v[1]-1} cm.`)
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
  if(q.kind==='coords')return Array.isArray(q.answer)&&q.answer.length===2&&Number.isFinite(q.answer[0])&&Number.isFinite(q.answer[1]);
  return Boolean(q.choices?.some(x=>String(x.value)===String(q.answer)));
}

window.MatematikONPracticeAreas=window.MatematikONPracticeAreas||{};
window.MatematikONPracticeAreas['cetvorougao']={
  id:'cetvorougao',
  grade:6,
  title:L('Četvorougao i preslikavanja','Четвороугао и пресликавања'),
  topics,
  templates,
  testId:'g6-test-cetvorougao',
  build,
  validate
};
})();
