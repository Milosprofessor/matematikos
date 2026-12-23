(function(){
const L=(lat,cyrl)=>[lat,cyrl];

const areas={
  'slicnost':{
    code:'01',
    accent:'geometry',
    status:'ready',
    phase:1,
    script:'/grades/8/area-slicnost.js?v=20261223a',
    practiceScript:'/grades/8/practice-slicnost.js?v=20261223a',
    title:L('Sličnost i Talesova teorema','Сличност и Талесова теорема'),
    intro:L('Proporcionalnost duži, Talesova teorema, stavovi sličnosti trouglova (UU, SUS, SSS), Euklidove teoreme, odnos obima i površina i primena u praksi.','Пропорционалност дужи, Талесова теорема, ставови сличности троуглова (УУ, СУС, ССС), Еуклидове теореме, однос обима и површина и примена у пракси.'),
    short:L('Talesova teorema, stavovi sličnosti, Euklidove teoreme i odnos površina k².','Талесова теорема, ставови сличности, Еуклидове теореме и однос површина k².'),
    plannedLessons:[
      L('Razmera i proporcionalnost duži','Размера и пропорционалност дужи'),
      L('Talesova teorema i podela duži u datoj razmeri','Талесова теорема и подела дужи у датој размери'),
      L('Sličnost trouglova — stavovi sličnosti (UU, SUS, SSS)','Сличност троуглова — ставови сличности (УУ, СУС, ССС)'),
      L('Euklidove teoreme u pravouglom trouglu','Еуклидове теореме у правоуглом троуглу'),
      L('Odnos obima i površina sličnih trouglova','Однос обима и површина сличних троуглова'),
      L('Primena sličnosti u praksi (visine, senke, razmera)','Примена сличности у пракси (висине, сенке, размера)')
    ],
    items:[]
  },
  'linearne-funkcije':{
    code:'02',
    accent:'natural',
    status:'ready',
    phase:2,
    script:'/grades/8/area-linearne.js?v=20261223a',
    practiceScript:'/grades/8/practice-linearne.js?v=20261223a',
    title:L('Linearne jednačine, nejednačine i funkcija','Линеарне једначине, неједначине и функција'),
    intro:L('Linearne jednačine i nejednačine, pojam funkcije, linearna funkcija y = kx + n, grafik, nula, znak, tok i paralelne prave.','Линеарне једначине и неједначине, појам функције, линеарна функција y = kx + n, график, нула, знак, ток и паралелне праве.'),
    short:L('Jednačine, nejednačine, linearna funkcija y = kx + n, grafik, nula i tok.','Једначине, неједначине, линеарна функција y = kx + n, график, нула и ток.'),
    plannedLessons:[
      L('Linearne jednačine sa jednom nepoznatom i diskusija','Линеарне једначине са једном непознатом и дискусија'),
      L('Linearne nejednačine i intervali na brojevnoj pravoj','Линеарне неједначине и интервали на бројевној правој'),
      L('Tekstualni zadaci sa linearnim jednačinama','Текстуални задаци са линеарним једначинама'),
      L('Pojam funkcije, tabela i grafički prikaz','Појам функције, табела и графички приказ'),
      L('Linearna funkcija y = kx + n (koeficijent k i odsečak n)','Линеарна функција y = kx + n (коефицијент k и одсечак n)'),
      L('Grafik linearne funkcije, nula i znak','График линеарне функције, нула и знак'),
      L('Tok funkcije i paralelne prave (k₁ = k₂)','Ток функције и паралелне праве (k₁ = k₂)'),
      L('Primena linearne funkcije u praksi','Примена линеарне функције у пракси')
    ],
    items:[]
  },
  'sistemi':{
    code:'03',
    accent:'fractions',
    status:'ready',
    phase:3,
    script:'/grades/8/area-sistemi.js?v=20261223a',
    practiceScript:'/grades/8/practice-sistemi.js?v=20261223a',
    title:L('Sistemi linearnih jednačina','Системи линеарних једначина'),
    intro:L('Grafičko rešavanje sistema, metoda zamene, metoda suprotnih koeficijenata, složeni sistemi, diskusija broja rešenja i tekstualni problemi.','Графичко решавање система, метода замене, метода супротних коефицијената, сложени системи, дискусија броја решења и текстуални проблеми.'),
    short:L('Grafičko rešavanje, zamena, suprotni koeficijenti, diskusija i primene.','Графичко решавање, замена, супротни коефицијенти, дискусија и примене.'),
    plannedLessons:[
      L('Linearna jednačina sa dve nepoznate i grafičko rešavanje','Линеарна једначина са две непознате и графичко решавање'),
      L('Metoda zamene','Метода замене'),
      L('Metoda suprotnih koeficijenata','Метода супротних коефицијената'),
      L('Složeni sistemi sa zagradama i razlomcima','Сложени системи са заградама и разломцима'),
      L('Diskusija broja rešenja sistema','Дискусија броја решења система'),
      L('Primena sistema linearnih jednačina u zadacima','Примена система линеарних једначина у задацима')
    ],
    items:[]
  },
  'prizma-piramida':{
    code:'04',
    accent:'sets',
    status:'ready',
    phase:4,
    script:'/grades/8/area-prizma-piramida.js?v=20261223a',
    practiceScript:'/grades/8/practice-prizma-piramida.js?v=20261223a',
    title:L('Prostor, prizma i piramida','Простор, призма и пирамида'),
    intro:L('Tačka, prava i ravan u prostoru, kocka i kvadar, prava i pravilna prizma (n = 3, 4, 6), pravilna piramida, površina, zapremina i preseci.','Тачка, права и раван у простору, коцка и квадар, права и правилна призма (n = 3, 4, 6), правилна пирамида, површина, запремина и пресеци.'),
    short:L('Geometrija u prostoru, kocka, kvadar, prizma (2B + M, B·H) i piramida.','Геометрија у простору, коцка, квадар, призма (2B + M, B·H) и пирамида.'),
    plannedLessons:[
      L('Tačka, prava i ravan u prostoru','Тачка, права и раван у простору'),
      L('Kocka i kvadar — prostorna dijagonala, P i V','Коцка и квадар — просторна дијагонала, P и V'),
      L('Prava prizma — mreža, površina i zapremina','Права призма — мрежа, површина и запремина'),
      L('Pravilna trostrana, četvorostrana i šestostrana prizma','Правилна тространа, четворострана и шестострана призма'),
      L('Piramida — elementi, mreža i karakteristični trouglovi','Пирамида — елементи, мрежа и карактеристични троуглови'),
      L('Pravilna četvorostrana piramida','Правилна четворострана пирамида'),
      L('Pravilna trostrana i šestostrana piramida','Правилна тространа и шестострана пирамида'),
      L('Složeni zadaci sa prizmom i piramidom','Сложени задаци са призмом и пирамидом')
    ],
    items:[]
  },
  'obrtna-tela':{
    code:'05',
    accent:'divisibility',
    status:'ready',
    phase:5,
    script:'/grades/8/area-obrtna-tela.js?v=20261223a',
    practiceScript:'/grades/8/practice-obrtna-tela.js?v=20261223a',
    title:L('Obrtna tela — valjak, kupa i lopta','Обртна тела — ваљак, купа и лопта'),
    intro:L('Valjak, kupa i lopta — nastanak rotacijom, osni presek, ravnostrani valjak i kupa, razvijanje omotača, površina i zapremina.','Ваљак, купа и лопта — настанак ротацијом, осни пресек, равнострани ваљак и купа, развијање омотача, површина и запремина.'),
    short:L('Valjak, kupa, lopta — osni preseci, površina P i zapremina V preko π.','Ваљак, купа, лопта — осни пресеци, површина P и запремина V преко π.'),
    plannedLessons:[
      L('Valjak — mreža, površina i zapremina','Ваљак — мрежа, површина и запремина'),
      L('Osni presek valjka i ravnostrani valjak','Осни пресек ваљка и равнострани ваљак'),
      L('Kupa — izvodnica, površina i zapremina','Купа — изводница, површина и запремина'),
      L('Osni presek kupe, ravnostrana kupa i omotač','Осни пресек купе, равнострана купа и омотач'),
      L('Lopta i sfera — presek ravni, P i V','Лопта и сфера — пресек равни, P и V'),
      L('Složena obrtna tela i praktični zadaci','Сложена обртна тела и практични задаци')
    ],
    items:[]
  },
  'mala-matura':{
    code:'06',
    accent:'initial',
    status:'ready',
    phase:6,
    script:'/grades/8/area-mala-matura.js?v=20261223a',
    practiceScript:'/grades/8/practice-mala-matura.js?v=20261223a',
    title:L('Završni ispit — Mala matura','Завршни испит — Мала матура'),
    intro:L('Kompletna sistematizacija gradiva 5–8. razreda za Završni ispit iz matematike: brojevi, algebra, geometrija, merenje, obrada podataka i probni testovi.','Комплетна систематизација градива 5–8. разреда за Завршни испит из математике: бројеви, алгебра, геометрија, мерење, обрада података и пробни тестови.'),
    short:L('Sistematizacija 5–8. razreda po domenima + probni testovi Male mature.','Систематизација 5–8. разреда по доменима + пробни тестови Мале матуре.'),
    plannedLessons:[
      L('Mala matura — Brojevi i operacije','Мала матура — Бројеви и операције'),
      L('Mala matura — Algebra i funkcije','Мала матура — Алгебра и функције'),
      L('Mala matura — Geometrija u ravni','Мала матура — Геометрија у равни'),
      L('Mala matura — Geometrija u prostoru i merenje','Мала матура — Геометрија у простору и мерење'),
      L('Mala matura — Obrada podataka i dijagrami','Мала матура — Обрада података и дијаграми'),
      L('Strategija polaganja Male mature i najčešće zamke','Стратегија полагања Мале матуре и најчешће замке')
    ],
    items:[]
  },
  'testovi':{
    code:'★',
    accent:'initial',
    status:'ready',
    phase:1,
    script:'/grades/8/exams.js?v=20261223a',
    title:L('Vežbanje i testovi (8. razred)','Вежбање и тестови (8. разред)'),
    intro:L('Inicijalni test (obnova 7. razreda), pripreme za 1.–4. pismeni, završni testovi oblasti i probni testovi Male mature (Grupa A i B · 100 poena · A4 štampa).','Иницијални тест (обнова 7. разреда), припреме за 1.–4. писмени, завршни тестови области и пробни тестови Мале матуре (Група А и Б · 100 поена · А4 штампа).'),
    short:L('Inicijalni test, pripreme za pismene, završni testovi i probna Mala matura.','Иницијални тест, припреме за писмене, завршни тестови и пробна Мала матура.'),
    plannedLessons:[
      L('Inicijalni test — obnova 7. razreda','Иницијални тест — обнова 7. разреда'),
      L('Završni test — Sličnost i Talesova teorema','Завршни тест — Сличност и Талесова теорема'),
      L('Završni test — Linearne jednačine i funkcija','Завршни тест — Линеарне једначине и функција'),
      L('Završni test — Sistemi linearnih jednačina','Завршни тест — Системи линеарних једначина'),
      L('Završni test — Prizma i piramida','Завршни тест — Призма и пирамида'),
      L('Završni test — Obrtna tela (valjak, kupa i lopta)','Завршни тест — Обртна тела (ваљак, купа и лопта)'),
      L('Probni završni ispit — Mala matura (Komplet A i B)','Пробни завршни испит — Мала матура (Комплет А и Б)')
    ],
    items:[]
  }
};

const areaOrder=['slicnost','linearne-funkcije','sistemi','prizma-piramida','obrtna-tela','mala-matura'];

const catalog={
  grade:8,
  status:'ready',
  heroCta:L('Započni 1. oblast: Sličnost i Talesova teorema <span>→</span>','Започни 1. област: Сличност и Талесова теорема <span>→</span>'),
  heroCtaHref:'/oblast.html?razred=8&oblast=slicnost',
  labsScript:'/grades/8/labs.js?v=20261223a',
  examsScript:'/grades/8/exams.js?v=20261223a',
  areaOrder,
  areas,
  lessonsData:{},
  allEntries:[],
  rebuildEntries(){
    this.allEntries=Object.entries(this.areas).flatMap(([area,data])=>(data.items||[]).map((item,index)=>({area,index,item,grade:8})));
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
window.MatematikONGrades?.registerGradeCatalog(8,catalog);
window.MatematikONG8Catalog=catalog;
})();
