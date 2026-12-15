(function(){
const L=(lat,cyrl)=>[lat,cyrl];

const areas={
  'celi-brojevi':{
    code:'01',
    accent:'natural',
    status:'ready',
    phase:1,
    script:'/grades/6/area-celi-brojevi.js?v=20261215a',
    practiceScript:'/grades/6/practice-celi-brojevi.js?v=20261215a',
    title:L('Celi brojevi','Цели бројеви'),
    intro:L('Skup Z, brojevna prava, apsolutna vrednost, sve četiri operacije, izrazi, jednačine i nejednačine.','Скуп Z, бројевна права, апсолутна вредност, све четири операције, изрази, једначине и неједначине.'),
    short:L('Brojevna prava, apsolutna vrednost, operacije, izrazi i jednačine u Z.','Бројевна права, апсолутна вредност, операције, изрази и једначине у Z.'),
    plannedLessons:[
      L('Skup celih brojeva i brojevna prava','Скуп целих бројева и бројевна права'),
      L('Suprotni brojevi i apsolutna vrednost','Супротни бројеви и апсолутна вредност'),
      L('Upoređivanje celih brojeva','Упоређивање целих бројева'),
      L('Sabiranje celih brojeva','Сабирање целих бројева'),
      L('Oduzimanje celih brojeva i rastojanje','Одузимање целих бројева и растојање'),
      L('Sabiranje i oduzimanje — zagrade','Сабирање и одузимање — заграде'),
      L('Množenje celih brojeva','Множење целих бројева'),
      L('Deljenje celih brojeva','Дељење целих бројева'),
      L('Brojevni izrazi u skupu Z','Бројевни изрази у скупу Z'),
      L('Jednačine i nejednačine u skupu Z','Једначине и неједначине у скупу Z')
    ],
    items:[]
  },
  'trougao':{
    code:'02',
    accent:'geometry',
    status:'ready',
    phase:2,
    script:'/grades/6/area-trougao.js?v=20261215g',
    practiceScript:'/grades/6/practice-trougao.js?v=20261215g',
    title:L('Trougao','Троугао'),
    intro:L('Vrste trouglova, zbir uglova, spoljašnji uglovi, transverzala, nejednakost, podudarnost i konstrukcije.','Врсте троуглова, збир углова, спољашњи углови, трансверзала, неједнакост, подударност и конструкције.'),
    short:L('Uglovi trougla, transverzala, nejednakost, podudarnost (SSS/SUS/USU) i konstrukcije.','Углови троугла, трансверзала, неједнакост, подударност (SSS/SUS/USU) и конструкције.'),
    plannedLessons:[
      L('Pojam i vrste trougla','Појам и врсте троугла'),
      L('Zbir unutrašnjih uglova trougla','Збир унутрашњих углова троугла'),
      L('Spoljašnji uglovi trougla','Спољашњи углови троугла'),
      L('Uglovi na transverzali','Углови на трансверзали'),
      L('Odnos stranica i uglova i nejednakost trougla','Однос страница и углова и неједнакост троугла'),
      L('Podudarnost trouglova (SSS, SUS, USU, SSU)','Подударност троуглова (SSS, SUS, USU, SSU)'),
      L('Značajne tačke i kružnice trougla','Значајне тачке и кружнице троугла'),
      L('Konstrukcije trouglova','Конструкције троуглова')
    ],
    items:[]
  },
  'racionalni-brojevi':{
    code:'03',
    accent:'fractions',
    status:'ready',
    phase:3,
    script:'/grades/6/area-racionalni.js?v=20261215h',
    practiceScript:'/grades/6/practice-racionalni.js?v=20261215h',
    title:L('Racionalni brojevi','Рационални бројеви'),
    intro:L('Skup Q, brojevna prava, ekvivalentni i decimalni zapisi, sve četiri operacije, jednačine i nejednačine.','Скуп Q, бројевна права, еквивалентни и децимални записи, све четири операције, једначине и неједначине.'),
    short:L('Negativni razlomci i decimalni brojevi, operacije, izrazi i jednačine u Q.','Негативни разломци и децимални бројеви, операције, изрази и једначине у Q.'),
    plannedLessons:[
      L('Skup racionalnih brojeva i brojevna prava','Скуп рационалних бројева и бројевна права'),
      L('Apsolutna vrednost i suprotni racionalni brojevi','Апсолутна вредност и супротни рационални бројеви'),
      L('Ekvivalentni razlomci i decimalni zapis','Еквивалентни разломци и децимални запис'),
      L('Upoređivanje racionalnih brojeva','Упоређивање рационалних бројева'),
      L('Sabiranje i oduzimanje u skupu Q','Сабирање и одузимање у скупу Q'),
      L('Množenje racionalnih brojeva','Множење рационалних бројева'),
      L('Deljenje racionalnih brojeva','Дељење рационалних бројева'),
      L('Složeni brojevni izrazi u skupu Q','Сложени бројевни изрази у скупу Q'),
      L('Jednačine u skupu Q','Једначине у скупу Q'),
      L('Nejednačine u skupu Q','Неједначине у скупу Q')
    ],
    items:[]
  },
  'cetvorougao':{
    code:'04',
    accent:'sets',
    status:'ready',
    phase:4,
    script:'/grades/6/area-cetvorougao.js?v=20261215j',
    practiceScript:'/grades/6/practice-cetvorougao.js?v=20261215j',
    title:L('Četvorougao i preslikavanja','Четвороугао и пресликавања'),
    intro:L('Paralelogram, pravougaonik, romb, kvadrat, trapez, deltoid, simetrije, vektori, translacija i konstrukcije.','Паралелограм, правоугаоник, ромб, квадрат, трапез, делтоид, симетрије, вектори, транслација и конструкције.'),
    short:L('Vrste četvorouglova, osna i centralna simetrija, vektori i translacija.','Врсте четвороуглова, осна и централна симетрија, вектори и транслација.'),
    plannedLessons:[
      L('Četvorougao, dijagonale i zbir uglova','Четвороугао, дијагонале и збир углова'),
      L('Paralelogram i njegove osobine','Паралелограм и његове особине'),
      L('Pravougaonik, romb i kvadrat','Правоугаоник, ромб и квадрат'),
      L('Trapez i srednja linija','Трапез и средња линија'),
      L('Deltoid','Делтоид'),
      L('Osna i centralna simetrija','Осна и централна симетрија'),
      L('Vektori i translacija','Вектори и транслација'),
      L('Konstrukcije četvorouglova','Конструкције четвороуглова')
    ],
    items:[]
  },
  'povrsina':{
    code:'05',
    accent:'divisibility',
    status:'ready',
    phase:5,
    script:'/grades/6/area-povrsina.js?v=20261215k',
    practiceScript:'/grades/6/practice-povrsina.js?v=20261215k',
    title:L('Površina trougla i četvorouglova','Површина троугла и четвороуглова'),
    intro:L('Merenje površine, formule za pravougaonik, paralelogram, trougao, trapez, romb, deltoid i složene figure.','Мерење површине, формуле за правоугаоник, паралелограм, троугао, трапез, ромб, делтоид и сложене фигуре.'),
    short:L('Jedinice površine, formule za trougao i četvorouglove i složene figure.','Јединице површине, формуле за троугао и четвороуглове и сложене фигуре.'),
    plannedLessons:[
      L('Merenje površine i jedinice','Мерење површине и јединице'),
      L('Površina pravougaonika, kvadrata i paralelograma','Површина правоугаоника, квадрата и паралелограма'),
      L('Površina trougla','Површина троугла'),
      L('Površina trapeza','Површина трапеза'),
      L('Površina romba i deltoida','Површина ромба и делтоида'),
      L('Površina složenih figura','Површина сложених фигура')
    ],
    items:[]
  },
  'proporcionalnost':{
    code:'06',
    accent:'initial',
    status:'ready',
    phase:5,
    script:'/grades/6/area-proporcionalnost.js?v=20261215k',
    practiceScript:'/grades/6/practice-proporcionalnost.js?v=20261215k',
    title:L('Koordinate, proporcionalnost i procenti','Координате, пропорционалност и проценти'),
    intro:L('Pravougli koordinatni sistem (4 kvadranta), razmera, direktna i obrnuta proporcionalnost, procenti i podaci.','Правоугли координатни систем (4 квадранта), размера, директна и обрнута пропорционалност, проценти и подаци.'),
    short:L('Koordinatni sistem, razmera, proporcija, procenti, tabele i dijagrami.','Координатни систем, размера, пропорција, проценти, табеле и дијаграми.'),
    plannedLessons:[
      L('Pravougli koordinatni sistem (4 kvadranta)','Правоугли координатни систем (4 квадранта)'),
      L('Razmera i proporcija','Размера и пропорција'),
      L('Direktna proporcionalnost','Директна пропорционалност'),
      L('Obrnuta proporcionalnost','Обрнута пропорционалност'),
      L('Procenti i primena u praksi','Проценти и примена у пракси'),
      L('Tabele, dijagrami i tumačenje podataka','Табеле, дијаграми и тумачење података')
    ],
    items:[]
  },
  'testovi':{
    code:'★',
    accent:'initial',
    status:'ready',
    phase:1,
    script:'/grades/6/exams.js?v=20261215k',
    title:L('Vežbanje i testovi (6. razred)','Вежбање и тестови (6. разред)'),
    intro:L('Inicijalni test, pripreme za 1.–4. pismeni zadatak i završni testovi oblasti sa Grupom A i Grupom B (100 poena · A4 štampa).','Иницијални тест, припреме за 1.–4. писмени задатак и завршни тестови области са Групом А и Групом Б (100 поена · А4 штампа).'),
    short:L('Inicijalni test, 4 pismena zadatka i završni testovi oblasti (Grupa A i B).','Иницијални тест, 4 писмена задатка и завршни тестови области (Група А и Б).'),
    plannedLessons:[
      L('Inicijalni test — obnova 5. razreda','Иницијални тест — обнова 5. разреда'),
      L('Priprema za 1. pismeni zadatak','Припрема за 1. писмени задатак'),
      L('Priprema za 2. pismeni zadatak','Припрема за 2. писмени задатак'),
      L('Priprema za 3. pismeni zadatak','Припрема за 3. писмени задатак'),
      L('Priprema za 4. pismeni zadatak','Припрема за 4. писмени задатак')
    ],
    items:[]
  }
};

const areaOrder=['celi-brojevi','trougao','racionalni-brojevi','cetvorougao','povrsina','proporcionalnost'];

const catalog={
  grade:6,
  status:'building',
  heroCta:L('Započni 1. oblast: Celi brojevi <span>→</span>','Започни 1. област: Цели бројеви <span>→</span>'),
  heroCtaHref:'/oblast.html?razred=6&oblast=celi-brojevi',
  labsScript:'/grades/6/labs.js?v=20261215k',
  examsScript:'/grades/6/exams.js?v=20261215k',
  areaOrder,
  areas,
  lessonsData:{},
  allEntries:[],
  rebuildEntries(){
    this.allEntries=Object.entries(this.areas).flatMap(([area,data])=>(data.items||[]).map((item,index)=>({area,index,item,grade:6})));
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
window.MatematikONGrades?.registerGradeCatalog(6,catalog);
window.MatematikONG6Catalog=catalog;
})();
