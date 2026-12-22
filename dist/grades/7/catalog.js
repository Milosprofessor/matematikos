(function(){
const L=(lat,cyrl)=>[lat,cyrl];

const areas={
  'realni-brojevi':{
    code:'01',
    accent:'natural',
    status:'ready',
    phase:1,
    script:'/grades/7/area-realni.js?v=20261221a',
    practiceScript:'/grades/7/practice-realni.js?v=20261221a',
    title:L('Realni brojevi i kvadratni koren','Реални бројеви и квадратни корен'),
    intro:L('Kvadrat broja, kvadratni koren, iracionalni i realni brojevi (R), približne vrednosti, operacije sa korenima, racionalisanje i jednačine x² = a, √x = a.','Квадрат броја, квадратни корен, ирационални и реални бројеви (R), приближне вредности, операције са коренима, рационалисање и једначине x² = a, √x = a.'),
    short:L('Kvadrat, kvadratni koren, skup R, operacije sa korenima i jednačine x² = a.','Квадрат, квадратни корен, скуп R, операције са коренима и једначине x² = a.'),
    plannedLessons:[
      L('Kvadrat racionalnog broja i osobine kvadrata','Квадрат рационалног броја и особине квадрата'),
      L('Kvadratni koren racionalnog broja','Квадратни корен рационалног броја'),
      L('Iracionalni brojevi i skup realnih brojeva (R)','Ирационални бројеви и скуп реалних бројева (R)'),
      L('Približne vrednosti kvadratnog korena i brojevna prava','Приближне вредности квадратног корена и бројевна права'),
      L('Množenje i deljenje kvadratnih korena','Множење и дељење квадратних корена'),
      L('Delimično korenovanje i sabiranje sličnih korena','Делимично кореновање и сабирање сличних корена'),
      L('Racionalisanje imenioca i izrazi sa korenima','Рационалисање имениоца и изрази са коренима'),
      L('Jednačine oblika x² = a i √x = a u skupu R','Једначине облика x² = a и √x = a у скупу R')
    ],
    items:[]
  },
  'pitagora':{
    code:'02',
    accent:'geometry',
    status:'ready',
    phase:2,
    script:'/grades/7/area-pitagora.js?v=20261221a',
    practiceScript:'/grades/7/practice-pitagora.js?v=20261221a',
    title:L('Pitagorina teorema','Питагорина теорема'),
    intro:L('Iskaz i dokaz Pitagorine teoreme, Pitagorine trojke, konstrukcija √2 i √3, primene na pravougaonik, trougao, romb, trapez i koordinate.','Исказ и доказ Питагорине теореме, Питагорине тројке, конструкција √2 и √3, примене на правоугаоник, троугао, ромб, трапез и координате.'),
    short:L('Pravougli trougao, c² = a² + b², konstrukcija √n i primene na četvorouglove.','Правоугли троугао, c² = a² + b², конструкција √n и примене на четвороуглове.'),
    plannedLessons:[
      L('Pravougli trougao i Pitagorina teorema — dokaz','Правоугли троугао и Питагорина теорема — доказ'),
      L('Izračunavanje hipotenuze i katete i Pitagorine trojke','Израчунавање хипотенузе и катете и Питагорине тројке'),
      L('Obrnuta Pitagorina teorema i konstrukcija √2, √3, √5','Обрнута Питагорина теорема и конструкција √2, √3, √5'),
      L('Primena na pravougaonik i kvadrat','Примена на правоугаоник и квадрат'),
      L('Primena na jednakokraki i jednakostranični trougao','Примена на једнакокраки и једнакостранични троугао'),
      L('Primena na romb i deltoid','Примена на ромб и делтоид'),
      L('Primena na pravougli i jednakokraki trapez','Примена на правоугли и једнакокраки трапез'),
      L('Rastojanje dve tačke u koordinatnom sistemu','Растојање две тачке у координатном систему')
    ],
    items:[]
  },
  'stepeni':{
    code:'03',
    accent:'fractions',
    status:'ready',
    phase:3,
    script:'/grades/7/area-stepeni.js?v=20261221a',
    practiceScript:'/grades/7/practice-stepeni.js?v=20261221a',
    title:L('Stepeni i standardni zapis','Степени и стандардни запис'),
    intro:L('Stepen sa prirodnim i celim izložiocem, pravila množenja, deljenja i stepenovanja stepena, standardni zapis velikih i malih brojeva.','Степен са природним и целим изложиоцем, правила множења, дељења и степеновања степена, стандардни запис великих и малих бројева.'),
    short:L('Pravila stepenovanja (aⁿ, a⁰, a⁻ⁿ) i naučni zapis brojeva a · 10ⁿ.','Правила степеновања (aⁿ, a⁰, a⁻ⁿ) и научни запис бројева a · 10ⁿ.'),
    plannedLessons:[
      L('Stepen čiji je izložilac prirodan broj','Степен чији је изложилац природан број'),
      L('Množenje i deljenje stepena jednakih osnova','Множење и дељење степена једнаких основа'),
      L('Stepenovanje proizvoda, količnika i stepena','Степеновање производа, количника и степена'),
      L('Stepen čiji je izložilac ceo broj (a⁰ i a⁻ⁿ)','Степен чији је изложилац цео број (a⁰ и a⁻ⁿ)'),
      L('Standardni (naučni) zapis broja','Стандардни (научни) запис броја'),
      L('Složeni brojevni izrazi sa stepenima','Сложени бројевни изрази са степенима')
    ],
    items:[]
  },
  'mnogougao':{
    code:'04',
    accent:'sets',
    status:'ready',
    phase:4,
    script:'/grades/7/area-mnogougao.js?v=20261221b',
    practiceScript:'/grades/7/practice-mnogougao.js?v=20261221c',
    title:L('Mnogougao','Многоугао'),
    intro:L('Broj dijagonala mnogougla, zbir unutrašnjih i spoljašnjih uglova, pravilni mnogouglovi, karakteristični trougao, konstrukcije i površina.','Број дијагонала многоугла, збир унутрашњих и спољашњих углова, правилни многоуглови, карактеристични троугао, конструкције и површина.'),
    short:L('Dijagonale, zbir uglova (n−2)·180°, pravilni mnogouglovi i površina.','Дијагонале, збир углова (n−2)·180°, правилни многоуглови и површина.'),
    plannedLessons:[
      L('Pojam mnogougla i broj dijagonala','Појам многоугла и број дијагонала'),
      L('Zbir unutrašnjih i spoljašnjih uglova mnogougla','Збир унутрашњих и спољашњих углова многоугла'),
      L('Pravilni mnogouglovi i karakteristični trougao','Правилни многоуглови и карактеристични троугао'),
      L('Opisana i upisana kružnica pravilnog mnogougla','Описана и уписана кружница правилног многоугла'),
      L('Konstrukcija pravilnih mnogouglova','Конструкција правилних многоуглова'),
      L('Obim i površina pravilnog mnogougla','Обим и површина правилног многоугла')
    ],
    items:[]
  },
  'polinomi':{
    code:'05',
    accent:'divisibility',
    status:'ready',
    phase:5,
    script:'/grades/7/area-polinomi.js?v=20261221c',
    practiceScript:'/grades/7/practice-polinomi.js?v=20261221c',
    title:L('Celi algebarski izrazi i polinomi','Цели алгебарски изрази и полиноми'),
    intro:L('Monomi i polinomi, sabiranje, oduzimanje i množenje polinoma, kvadrat binoma, razlika kvadrata i rastavljanje polinoma na činioce.','Мономи и полиноми, сабирање, одузимање и множење полинома, квадрат бинома, разлика квадрата и растављање полинома на чиниоце.'),
    short:L('Monomi, polinomi, (a ± b)², a² − b² i rastavljanje na činioce.','Мономи, полиноми, (a ± b)², a² − b² и растављање на чиниоце.'),
    plannedLessons:[
      L('Algebarski izrazi i brojevna vrednost izraza','Алгебарски изрази и бројевна вредност израза'),
      L('Monomi — stepen, slični monomi i operacije','Мономи — степен, слични мономи и операције'),
      L('Polinomi — sabiranje i oduzimanje','Полиноми — сабирање и одузимање'),
      L('Množenje polinoma monomom i polinomom','Множење полинома мономом и полиномом'),
      L('Kvadrat binoma (a ± b)²','Квадрат бинома (a ± b)²'),
      L('Razlika kvadrata a² − b²','Разлика квадрата a² − b²'),
      L('Rastavljanje polinoma izvlačenjem i grupisanjem','Растављање полинома извлачењем и груписањем'),
      L('Rastavljanje polinoma primenom formula','Растављање полинома применом формула')
    ],
    items:[]
  },
  'krug-podaci':{
    code:'06',
    accent:'initial',
    status:'ready',
    phase:6,
    script:'/grades/7/area-krug-podaci.js?v=20261222a',
    practiceScript:'/grades/7/practice-krug-podaci.js?v=20261222a',
    title:L('Krug, rotacija i obrada podataka','Круг, ротација и обрада података'),
    intro:L('Tangenta, centralni i periferijski ugao, broj π, obim i površina kruga, kružni luk, isečak i prsten, rotacija, prosek, medijana i mod.','Тангента, централни и периферијски угао, број π, обим и површина круга, кружни лук, исечак и прстен, ротација, просек, медијана и мод.'),
    short:L('Uglovi u krugu, O = 2rπ, P = r²π, isečak, rotacija i statistika.','Углови у кругу, O = 2rπ, P = r²π, исечак, ротација и статистика.'),
    plannedLessons:[
      L('Kružnica, krug i tangenta','Кружница, круг и тангента'),
      L('Centralni i periferijski ugao','Централни и периферијски угао'),
      L('Obim kruga i dužina kružnog luka','Обим круга и дужина кружног лука'),
      L('Površina kruga','Површина круга'),
      L('Kružni isečak i kružni prsten','Кружни исечак и кружни прстен'),
      L('Rotacija u ravni','Ротација у равни'),
      L('Obrada podataka — prosek, medijana i mod','Обрада података — просек, медијана и мод'),
      L('Tabele frekvencija i statistički dijagrami','Табеле фреквенција и статистички дијаграми')
    ],
    items:[]
  },
  'testovi':{
    code:'★',
    accent:'initial',
    status:'ready',
    phase:1,
    script:'/grades/7/exams.js?v=20261222a',
    title:L('Vežbanje i testovi (7. razred)','Вежбање и тестови (7. разред)'),
    intro:L('Inicijalni test (obnova 6. razreda) i završni pismeni testovi 7. razreda sa Grupom A i Grupom B (100 poena · A4 štampa).','Иницијални тест (обнова 6. разреда) и завршни писмени тестови 7. разреда са Групом А и Групом Б (100 поена · А4 штампа).'),
    short:L('Inicijalni test, pripreme za pismene zadatke i završni testovi (Grupa A i B).','Иницијални тест, припреме за писмене задатке и завршни тестови (Група А и Б).'),
    plannedLessons:[
      L('Inicijalni test — obnova 6. razreda','Иницијални тест — обнова 6. разреда'),
      L('Završni test — Realni brojevi i kvadratni koren','Завршни тест — Реални бројеви и квадратни корен'),
      L('Priprema za 1. pismeni zadatak (Realni brojevi i Pitagora)','Припрема за 1. писмени задатак (Реални бројеви и Питагора)'),
      L('Završni test — Pitagorina teorema','Завршни тест — Питагорина теорема'),
      L('Završni test — Stepeni i standardni zapis','Завршни тест — Степени и стандардни запис'),
      L('Priprema za 2. pismeni zadatak (Stepeni i Mnogougao)','Припрема за 2. писмени задатак (Степени и Многоугао)'),
      L('Završni test — Mnogougao','Завршни тест — Многоугао'),
      L('Priprema za 3. pismeni zadatak (Polinomi i rastavljanje)','Припрема за 3. писмени задатак (Полиноми и растављање)'),
      L('Završni test — Polinomi','Завршни тест — Полиноми'),
      L('Priprema za 4. pismeni zadatak (Krug, rotacija i podaci)','Припрема за 4. писмени задатак (Круг, ротација и подаци)'),
      L('Završni test — Krug, rotacija i obrada podataka','Завршни тест — Круг, ротација и обрада података')
    ],
    items:[]
  }
};

const areaOrder=['realni-brojevi','pitagora','stepeni','mnogougao','polinomi','krug-podaci'];

const catalog={
  grade:7,
  status:'ready',
  heroCta:L('Započni 1. oblast: Realni brojevi i koren <span>→</span>','Започни 1. област: Реални бројеви и корен <span>→</span>'),
  heroCtaHref:'/oblast.html?razred=7&oblast=realni-brojevi',
  labsScript:'/grades/7/labs.js?v=20261222a',
  examsScript:'/grades/7/exams.js?v=20261222a',
  areaOrder,
  areas,
  lessonsData:{},
  allEntries:[],
  rebuildEntries(){
    this.allEntries=Object.entries(this.areas).flatMap(([area,data])=>(data.items||[]).map((item,index)=>({area,index,item,grade:7})));
  },
  registerAreaModule(areaKey,payload){
    const target=this.areas[areaKey];
    if(!target||!payload)return;
    target.status='ready';
    target.loaded=true;
    if(payload.items)target.items=payload.items;
    if(payload.lessons){
      Object.assign(this.lessonsData,payload.lessons);
    }
    if(payload.workbooks){
      window.MatematikONWorkbooks=window.MatematikONWorkbooks||{};
      Object.assign(window.MatematikONWorkbooks,payload.workbooks);
    }
    if(payload.writtenExams){
      window.MatematikONWrittenExams=window.MatematikONWrittenExams||{};
      Object.assign(window.MatematikONWrittenExams,payload.writtenExams);
    }
    if(payload.practice){
      window.MatematikONPracticeAreas=window.MatematikONPracticeAreas||{};
      window.MatematikONPracticeAreas[areaKey]=payload.practice;
    }
    this.rebuildEntries();
  }
};

catalog.rebuildEntries();
window.MatematikONGrades?.registerGradeCatalog(7,catalog);
window.MatematikONG7Catalog=catalog;
})();
