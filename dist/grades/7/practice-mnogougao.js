(function(){
const L=(lat,cyrl)=>[lat,cyrl];
const fmtDec=n=>String(n).replace('.',',').replace('-','−');

const topics={
  'g7-mnogougao-dijagonale':L('Pojam mnogougla i broj dijagonala','Појам многоугла и број дијагонала'),
  'g7-mnogougao-uglovi':L('Zbir unutrašnjih i spoljašnjih uglova','Збир унутрашњих и спољашњих углова'),
  'g7-pravilni-mnogougao':L('Pravilni mnogouglovi i karakteristični trougao','Правилни многоуглови и карактеристични троугао'),
  'g7-kruznice-mnogougla':L('Opisana i upisana kružnica (R i r)','Описана и уписана кружница (R и r)'),
  'g7-konstrukcija-mnogougla':L('Konstrukcija pravilnih mnogouglova','Конструкција правилних многоуглова'),
  'g7-povrsina-mnogougla':L('Obim i površina pravilnog mnogougla','Обим и површина правилног многоугла')
};

const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});

const templates=[
  /* 1. Pojam mnogougla i broj dijagonala */
  N('m1-b-diag','basic','g7-mnogougao-dijagonale',[[6,9],[7,14],[8,20],[9,27],[10,35]],v=>({
    prompt:L(`Koliko <b>ukupno dijagonala</b> ima konveksni <b>${v[0]}-ugao</b>?`,`Колико <b>укупно дијагонала</b> има конвексни <b>${v[0]}-угао</b>?`),
    answer:v[1],
    hint:L('Primenjuj formulu Dₙ = n · (n − 3) / 2 — ne zaboravi da podeliš sa 2!','Примењуј формулу Dₙ = n · (n − 3) / 2 — не заборави да поделиш са 2!'),
    steps:[L(`D = ${v[0]} · (${v[0]} − 3) / 2 = (${v[0]} · ${v[0]-3}) / 2 = ${v[1]}.`,`D = ${v[0]} · (${v[0]} − 3) / 2 = (${v[0]} · ${v[0]-3}) / 2 = ${v[1]}.`)]
  })),
  N('m1-m-fromd','medium','g7-mnogougao-dijagonale',[[4,14],[5,20],[6,27],[7,35],[9,54]],v=>({
    prompt:L(`Iz jednog temena konveksnog mnogougla može se povući tačno <b>${v[0]}</b> dijagonala. Koliko <b>ukupno dijagonala</b> ima taj mnogougao?`,`Из једног темена конвексног многоугла може се повући тачно <b>${v[0]}</b> дијагонала. Колико <b>укупно дијагонала</b> има тај многоугао?`),
    answer:v[1],
    hint:L(`Prvo odredi broj stranica n = ${v[0]} + 3 = ${v[0]+3}, pa izračunaj Dₙ = n · (n − 3) / 2!`,`Прво одреди број страница n = ${v[0]} + 3 = ${v[0]+3}, па израчунај Dₙ = n · (n − 3) / 2!`),
    steps:[
      L(`n = ${v[0]} + 3 = ${v[0]+3}.`,`n = ${v[0]} + 3 = ${v[0]+3}.`),
      L(`D = (${v[0]+3} · ${v[0]}) / 2 = ${v[1]}.`,`D = (${v[0]+3} · ${v[0]}) / 2 = ${v[1]}.`)
    ]
  })),
  N('m1-a-ratio','advanced','g7-mnogougao-dijagonale',[[2,7],[3,9],[4,11],[5,13],[6,15]],v=>({
    prompt:L(`Koji konveksan mnogougao ima tačno <b>${v[0]} puta više dijagonala nego stranica</b>? Upiši broj stranica <b>n</b>.`,`Који конвексан многоугао има тачно <b>${v[0]} пута више дијагонала него страница</b>? Упиши број страница <b>n</b>.`),
    answer:v[1],
    hint:L(`Iz n(n − 3) / 2 = ${v[0]}n podeli obe strane sa n, pa reši (n − 3)/2 = ${v[0]}!`,`Из n(n − 3) / 2 = ${v[0]}n подели обе стране са n, па реши (n − 3)/2 = ${v[0]}!`),
    steps:[L(`(n − 3) / 2 = ${v[0]} ⇒ n − 3 = ${2*v[0]} ⇒ n = ${v[1]}.`,`(n − 3) / 2 = ${v[0]} ⇒ n − 3 = ${2*v[0]} ⇒ n = ${v[1]}.`)]
  })),

  /* 2. Zbir unutrašnjih i spoljašnjih uglova */
  N('m2-b-sum','basic','g7-mnogougao-uglovi',[[5,540],[6,720],[7,900],[8,1080],[10,1440]],v=>({
    prompt:L(`Koliki je <b>zbir unutrašnjih uglova</b> konveksnog <b>${v[0]}-ugla</b> (u stepenima)?`,`Колики је <b>збир унутрашњих углова</b> конвексног <b>${v[0]}-угла</b> (у степенима)?`),
    answer:v[1],unit:'°',
    hint:L('Koristi formulu Sₙ = (n − 2) · 180°!','Користи формулу Sₙ = (n − 2) · 180°!'),
    steps:[L(`S = (${v[0]} − 2) · 180° = ${v[0]-2} · 180° = ${v[1]}°.`,`S = (${v[0]} − 2) · 180° = ${v[0]-2} · 180° = ${v[1]}°.`)]
  })),
  N('m2-m-findn','medium','g7-mnogougao-uglovi',[[900,7],[1080,8],[1260,9],[1440,10],[1800,12]],v=>({
    prompt:L(`Zbir unutrašnjih uglova konveksnog mnogougla iznosi <b>${v[0]}°</b>. Koliko stranica <b>n</b> ima taj mnogougao?`,`Збир унутрашњих углова конвексног многоугла износи <b>${v[0]}°</b>. Колико страница <b>n</b> има тај многоугао?`),
    answer:v[1],
    hint:L(`Podeli ${v[0]}° sa 180° da dobiješ n − 2, pa OBAVEZNO dodaj 2!`,`Подели ${v[0]}° са 180° да добијеш n − 2, па ОБАВЕЗНО додај 2!`),
    steps:[L(`n − 2 = ${v[0]}° : 180° = ${v[1]-2} ⇒ n = ${v[1]-2} + 2 = ${v[1]}.`,`n − 2 = ${v[0]}° : 180° = ${v[1]-2} ⇒ n = ${v[1]-2} + 2 = ${v[1]}.`)]
  })),
  N('m2-a-both','advanced','g7-mnogougao-uglovi',[[1440,8],[1800,10],[2160,12],[1080,6],[1620,9]],v=>({
    prompt:L(`Zbir svih <b>unutrašnjih i spoljašnjih</b> uglova konveksnog mnogougla iznosi <b>${v[0]}°</b>. Odredi broj stranica <b>n</b> tog mnogougla.`,`Збир свих <b>унутрашњих и спољашњих</b> углова конвексног многоугла износи <b>${v[0]}°</b>. Одреди број страница <b>n</b> тог многоугла.`),
    answer:v[1],
    hint:L('Zbir spoljašnjih uglova je UVEK 360° (odnosno Sₙ + S′ₙ = n · 180°)!','Збир спољашњих углова је УВЕК 360° (односно Sₙ + S′ₙ = n · 180°)!'),
    steps:[L(`n · 180° = ${v[0]}° ⇒ n = ${v[0]}° : 180° = ${v[1]} (provera: Sₙ = ${v[0]-360}°).`,`n · 180° = ${v[0]}° ⇒ n = ${v[0]}° : 180° = ${v[1]} (провера: Sₙ = ${v[0]-360}°).`)]
  })),

  /* 3. Pravilni mnogouglovi i karakteristični trougao */
  N('m3-b-int','basic','g7-pravilni-mnogougao',[[5,108],[6,120],[8,135],[9,140],[10,144]],v=>({
    prompt:L(`Koliki je <b>unutrašnji ugao α</b> pravilnog <b>${v[0]}-ugla</b> (u stepenima)?`,`Колики је <b>унутрашњи угао α</b> правилног <b>${v[0]}-угла</b> (у степенима)?`),
    answer:v[1],unit:'°',
    hint:L(`Najbrže: prvo izračunaj centralni ugao φ = 360° : ${v[0]} = ${360/v[0]}°, pa oduzmi od 180°!`,`Најбрже: прво израчунај централни угао φ = 360° : ${v[0]} = ${360/v[0]}°, па одузми од 180°!`),
    steps:[L(`φ = 360° : ${v[0]} = ${360/v[0]}° ⇒ α = 180° − ${360/v[0]}° = ${v[1]}°.`,`φ = 360° : ${v[0]} = ${360/v[0]}° ⇒ α = 180° − ${360/v[0]}° = ${v[1]}°.`)]
  })),
  N('m3-m-froma','medium','g7-pravilni-mnogougao',[[120,6],[135,8],[144,10],[150,12],[156,15]],v=>({
    prompt:L(`Unutrašnji ugao pravilnog mnogougla iznosi <b>${v[0]}°</b>. Koliko stranica <b>n</b> ima taj mnogougao?`,`Унутрашњи угао правилног многоугла износи <b>${v[0]}°</b>. Колико страница <b>n</b> има тај многоугао?`),
    answer:v[1],
    hint:L(`Nađi spoljašnji ugao α₁ = 180° − ${v[0]}° = ${180-v[0]}°, pa podeli 360° sa α₁!`,`Нађи спољашњи угао α₁ = 180° − ${v[0]}° = ${180-v[0]}°, па подели 360° са α₁!`),
    steps:[L(`α₁ = 180° − ${v[0]}° = ${180-v[0]}° ⇒ n = 360° : ${180-v[0]}° = ${v[1]}.`,`α₁ = 180° − ${v[0]}° = ${180-v[0]}° ⇒ n = 360° : ${180-v[0]}° = ${v[1]}.`)]
  })),
  N('m3-a-ratio','advanced','g7-pravilni-mnogougao',[[2,6],[3,8],[4,10],[5,12],[8,18]],v=>({
    prompt:L(`Unutrašnji ugao pravilnog mnogougla je <b>${v[0]} puta veći</b> od njegovog spoljašnjeg ugla. Odredi broj stranica <b>n</b> tog mnogougla.`,`Унутрашњи угао правилног многоугла је <b>${v[0]} пута већи</b> од његовог спољашњег угла. Одреди број страница <b>n</b> тог многоугла.`),
    answer:v[1],
    hint:L(`α = ${v[0]}α₁ i α + α₁ = 180° ⇒ ${v[0]+1}α₁ = 180° ⇒ nađi α₁, pa n = 360° / α₁!`,`α = ${v[0]}α₁ и α + α₁ = 180° ⇒ ${v[0]+1}α₁ = 180° ⇒ нађи α₁, па n = 360° / α₁!`),
    steps:[L(`(${v[0]} + 1) · α₁ = 180° ⇒ α₁ = ${180/(v[0]+1)}° ⇒ n = 360° : ${180/(v[0]+1)}° = ${v[1]}.`,`(${v[0]} + 1) · α₁ = 180° ⇒ α₁ = ${180/(v[0]+1)}° ⇒ n = 360° : ${180/(v[0]+1)}° = ${v[1]}.`)]
  })),

  /* 4. Opisana i upisana kružnica pravilnog mnogougla */
  N('m4-b-hexR','basic','g7-kruznice-mnogougla',[[42,7],[48,8],[54,9],[66,11],[72,12]],v=>({
    prompt:L(`Obim pravilnog šestougla iznosi <b>${v[0]} cm</b>. Koliki je poluprečnik njegove <b>opisane kružnice R</b> (u cm)?`,`Обим правилног шестоугла износи <b>${v[0]} cm</b>. Колики је полупречник његове <b>описане кружнице R</b> (у cm)?`),
    answer:v[1],unit:'cm',
    hint:L('Kod pravilnog šestougla poluprečnik opisane kružnice JEDNAK je stranici: R = a = O / 6!','Код правилног шестоугла полупречник описане кружнице ЈЕДНАК је страници: R = a = O / 6!'),
    steps:[L(`R = a = ${v[0]} : 6 = ${v[1]} cm.`,`R = a = ${v[0]} : 6 = ${v[1]} cm.`)]
  })),
  N('m4-m-pyth','medium','g7-kruznice-mnogougla',[[5,4,6],[10,8,12],[13,12,10],[17,15,16],[25,24,14]],v=>({
    prompt:L(`Pravilan mnogougao ima poluprečnik opisane kružnice <b>R = ${v[0]} cm</b> i upisane kružnice <b>r = ${v[1]} cm</b>. Izračunaj dužinu njegove stranice <b>a</b> (u cm).`,`Правилан многоугао има полупречник описане кружнице <b>R = ${v[0]} cm</b> и уписане кружнице <b>r = ${v[1]} cm</b>. Израчунај дужину његове странице <b>a</b> (у cm).`),
    answer:v[2],unit:'cm',
    hint:L('Iz karakterističnog trougla važi (a/2)² = R² − r² — ne zaboravi na kraju da pomnožiš sa 2!','Из карактеристичног троугла важи (a/2)² = R² − r² — не заборави на крају да помножиш са 2!'),
    steps:[
      L(`a/2 = √(${v[0]}² − ${v[1]}²) = √${v[0]*v[0]-v[1]*v[1]} = ${v[2]/2} cm.`,`a/2 = √(${v[0]}² − ${v[1]}²) = √${v[0]*v[0]-v[1]*v[1]} = ${v[2]/2} cm.`),
      L(`a = 2 · ${v[2]/2} = ${v[2]} cm.`,`a = 2 · ${v[2]/2} = ${v[2]} cm.`)
    ]
  })),
  N('m4-a-tri','advanced','g7-kruznice-mnogougla',[[3,9],[4,12],[5,15],[6,18],[7,21]],v=>({
    prompt:L(`Poluprečnik upisane kružnice jednakostraničnog trougla iznosi <b>r = ${v[0]} cm</b>. Kolika je <b>visina h</b> tog trougla (u cm)?`,`Полупречник уписане кружнице једнакостраничног троугла износи <b>r = ${v[0]} cm</b>. Колика је <b>висина h</b> тог троугла (у cm)?`),
    answer:v[1],unit:'cm',
    hint:L('Kod jednakostraničnog trougla važi R = 2r, a cela visina je h = R + r = 3r!','Код једнакостраничног троугла важи R = 2r, а цела висина је h = R + r = 3r!'),
    steps:[L(`R = 2r = ${2*v[0]} cm ⇒ h = R + r = 3 · ${v[0]} = ${v[1]} cm.`,`R = 2r = ${2*v[0]} cm ⇒ h = R + r = 3 · ${v[0]} = ${v[1]} cm.`)]
  })),

  /* 5. Konstrukcija pravilnih mnogouglova */
  C('m5-b-con','basic','g7-konstrukcija-mnogougla',[
    [L('pravilnog šestougla','правилног шестоугла'),0,[
      L('Otvorom šestara R naneti 6 uzastopnih lukova po kružnici k(O, R)','Отвором шестара R нанети 6 узастопних лукова по кружници k(O, R)'),
      L('Povlačenjem dva normalna prečnika kružnice','Повлачењем два нормална пречника кружнице'),
      L('Konstrukcijom ugla od 45° u centru O','Конструкцијом угла од 45° у центру O'),
      L('Deljenjem prečnika na 6 delova','Дељењем пречника на 6 делова')
    ]],
    [L('kvadrata upisanog u k(O, R)','квадрата уписаног у k(O, R)'),0,[
      L('Konstruisati dva uzajamno normalna prečnika AC ⊥ BD i spojiti krajeve','Конструисати два узајамно нормална пречника AC ⊥ BD и спојити крајеве'),
      L('Otvorom R naneti 4 luka po kružnici','Отвором R нанети 4 лука по кружници'),
      L('Konstruisati centralne uglove od 60°','Конструисати централне углове од 60°'),
      L('Povlačenjem 4 paralelne tetive','Повлачењем 4 паралелне тетиве')
    ]],
    [L('jednakostraničnog trougla upisanog u k(O, R)','једнакостраничног троугла уписаног у k(O, R)'),0,[
      L('Obeležiti 6 temena šestougla (otvorom R) pa spojiti svako drugo teme','Обележити 6 темена шестоугла (отвором R) па спојити свако друго теме'),
      L('Otvorom R spojiti tri uzastopne tačke','Отвором R спојити три узастопне тачке'),
      L('Konstruisati dva normalna prečnika','Конструисати два нормална пречника'),
      L('Konstruisati centralni ugao od 90°','Конструисати централни угао од 90°')
    ]],
    [L('pravilnog osmougla upisanog u k(O, R)','правилног осмоугла уписаног у k(O, R)'),0,[
      L('Konstruisati kvadrat (AC ⊥ BD) pa simetrale pravih uglova do kružnice','Конструисати квадрат (AC ⊥ BD) па симетрале правих углова до кружнице'),
      L('Spojiti središta stranica kvadrata sa temenima kvadrata','Спојити средишта страница квадрата са теменима квадрата'),
      L('Otvorom R/2 naneti 8 lukova','Отвором R/2 нанети 8 лукова'),
      L('Konstruisati 6-ugao pa dodati 2 tačke','Конструисати 6-угао па додати 2 тачке')
    ]],
    [L('pravilnog dvanaestougla upisanog u k(O, R)','правилног дванаестоугла уписаног у k(O, R)'),0,[
      L('Konstruisati 6-ugao (otvorom R) pa simetrale centralnih uglova od 60°','Конструисати 6-угао (отвором R) па симетрале централних углова од 60°'),
      L('Konstruisati 8-ugao pa dodati 4 tačke','Конструисати 8-угао па додати 4 тачке'),
      L('Otvorom R/2 naneti 12 lukova','Отвором R/2 нанети 12 лукова'),
      L('Povlačenjem dva normalna prečnika','Повлачењем два нормална пречника')
    ]]
  ],v=>({
    prompt:L(`Kako se lenjirom i šestarom najjednostavnije izvodi konstrukcija <b>${v[0][0]}</b>?`,`Како се лењиром и шестаром најједноставније изводи конструкција <b>${v[0][1]}</b>?`),
    answer:v[2][v[1]][0],
    choices:v[2].map(x=>({value:x[0],label:x})),
    hint:L('Jezgro konstrukcija su 6-ugao (otvor R → 60° → 3-ugao i 12-ugao) i kvadrat (AC ⊥ BD → 90° → 8-ugao)!','Језгро конструкција су 6-угао (отвор R → 60° → 3-угао и 12-угао) и квадрат (AC ⊥ BD → 90° → 8-угао)!'),
    steps:[L(`Tačan postupak: ${v[2][v[1]][0]}.`,`Тачан поступак: ${v[2][v[1]][1]}.`)]
  })),
  N('m5-m-cent','medium','g7-konstrukcija-mnogougla',[[6,60],[8,45],[12,30],[15,24],[18,20]],v=>({
    prompt:L(`Koliki <b>centralni ugao φ</b> (u stepenima) odgovara jednoj stranici pri konstrukciji pravilnog <b>${v[0]}-ugla</b> upisanog u kružnicu?`,`Колики <b>централни угао φ</b> (у степенима) одговара једној страници при конструкцији правилног <b>${v[0]}-угла</b> уписаног у кружницу?`),
    answer:v[1],unit:'°',
    hint:L('Pun ugao 360° delimo na n jednakih centralnih uglova: φ = 360° / n!','Пун угао 360° делимо на n једнаких централних углова: φ = 360° / n!'),
    steps:[L(`φ = 360° : ${v[0]} = ${v[1]}°.`,`φ = 360° : ${v[0]} = ${v[1]}°.`)]
  })),
  N('m5-a-d12','advanced','g7-konstrukcija-mnogougla',[[5,5],[7,7],[9,9],[11,11],[14,14]],v=>({
    prompt:L(`Pravilan <b>dvanaestougao</b> upisan je u kružnicu poluprečnika <b>R = ${v[0]} cm</b>. Kolika je dužina njegove <b>najkraće dijagonale</b> (koja spaja svako drugo teme, u cm)?`,`Правилан <b>дванаестоугао</b> уписан је у кружницу полупречника <b>R = ${v[0]} cm</b>. Колика је дужина његове <b>најкраће дијагонале</b> (која спаја свако друго теме, у cm)?`),
    answer:v[1],unit:'cm',
    hint:L('Svako drugo teme pravilnog 12-ugla čini pravilan ŠESTOUGAO upisan u istu kružnicu — a za 6-ugao je a₆ = R!','Свако друго теме правилног 12-угла чини правилан ШЕСТОУГАО уписан у исту кружницу — а за 6-угао је a₆ = R!'),
    steps:[L(`Najkraća dijagonala 12-ugla je stranica upisanog 6-ugla: d = a₆ = R = ${v[1]} cm!`,`Најкраћа дијагонала 12-угла је страница уписаног 6-угла: d = a₆ = R = ${v[1]} cm!`)]
  })),

  /* 6. Obim i površina pravilnog mnogougla */
  N('m6-b-or','basic','g7-povrsina-mnogougla',[[40,6,120],[50,8,200],[60,7,210],[36,5,90],[45,6.2,139.5]],v=>({
    prompt:L(`Obim pravilnog mnogougla je <b>O = ${v[0]} cm</b>, a poluprečnik upisane kružnice <b>r = ${fmtDec(v[1])} cm</b>. Izračunaj njegovu površinu <b>P</b> (u cm²).`,`Обим правилног многоугла је <b>O = ${v[0]} cm</b>, а полупречник уписане кружнице <b>r = ${fmtDec(v[1])} cm</b>. Израчунај његову површину <b>P</b> (у cm²).`),
    answer:v[2],unit:'cm²',
    hint:L('Koristi opštu formulu P = (O · r) / 2!','Користи општу формулу P = (O · r) / 2!'),
    steps:[L(`P = (${v[0]} · ${fmtDec(v[1])}) / 2 = ${fmtDec(v[2])} cm².`,`P = (${v[0]} · ${fmtDec(v[1])}) / 2 = ${fmtDec(v[2])} cm².`)]
  })),
  N('m6-m-hexp','medium','g7-povrsina-mnogougla',[[24,4],[54,6],[96,8],[150,10],[216,12]],v=>({
    prompt:L(`Površina pravilnog šestougla iznosi <b>${v[0]}√3 cm²</b>. Izračunaj dužinu njegove stranice <b>a</b> (u cm).`,`Површина правилног шестоугла износи <b>${v[0]}√3 cm²</b>. Израчунај дужину његове странице <b>a</b> (у cm).`),
    answer:v[1],unit:'cm',
    hint:L(`Iz P₆ = (3a²√3) / 2 = ${v[0]}√3 skrati √3 i reši (3a²)/2 = ${v[0]}!`,`Из P₆ = (3a²√3) / 2 = ${v[0]}√3 скрати √3 и реши (3a²)/2 = ${v[0]}!`),
    steps:[L(`3a² / 2 = ${v[0]} ⇒ a² = ${(2*v[0])/3} ⇒ a = ${v[1]} cm.`,`3a² / 2 = ${v[0]} ⇒ a² = ${(2*v[0])/3} ⇒ a = ${v[1]} cm.`)]
  })),
  N('m6-a-findn','advanced','g7-povrsina-mnogougla',[[270,6,9,10],[168,7,6,8],[180,5,6,12],[210,6,7,10],[192,8,6,8]],v=>({
    prompt:L(`Pravilan mnogougao ima površinu <b>P = ${v[0]} cm²</b>, stranicu <b>a = ${v[1]} cm</b> i poluprečnik upisane kružnice <b>r = ${v[2]} cm</b>. Odredi broj stranica <b>n</b> tog mnogougla.`,`Правилан многоугао има површину <b>P = ${v[0]} cm²</b>, страницу <b>a = ${v[1]} cm</b> и полупречник уписане кружнице <b>r = ${v[2]} cm</b>. Одреди број страница <b>n</b> тог многоугла.`),
    answer:v[3],
    hint:L(`Jedan karakteristični trougao ima površinu P△ = (a · r) / 2 = ${(v[1]*v[2])/2} cm² ⇒ podeli P sa P△!`,`Један карактеристични троугао има површину P△ = (a · r) / 2 = ${(v[1]*v[2])/2} cm² ⇒ подели P са P△!`),
    steps:[L(`P△ = (${v[1]} · ${v[2]}) / 2 = ${(v[1]*v[2])/2} cm² ⇒ n = ${v[0]} : ${(v[1]*v[2])/2} = ${v[3]}.`,`P△ = (${v[1]} · ${v[2]}) / 2 = ${(v[1]*v[2])/2} cm² ⇒ n = ${v[0]} : ${(v[1]*v[2])/2} = ${v[3]}.`)]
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
window.MatematikONPracticeAreas['mnogougao']={
  id:'mnogougao',
  grade:7,
  title:L('Mnogougao','Многоугао'),
  topics,
  templates,
  testId:'g7-test-mnogougao',
  build,
  validate
};
})();
