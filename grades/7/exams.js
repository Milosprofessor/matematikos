(function(){
const H=window.MatematikONWorkbookHelpers;
const G7=window.MatematikONG7Catalog;
if(!H||!G7)return;
const {pair,pairs}=H;
const L=(lat,cyrl)=>[lat,cyrl];

function mapTasks(list){
  return (list||[]).map(t=>({
    level:t.level,
    points:t.points,
    topic:pair(t.topic),
    prompt:pair(t.prompt),
    hint:pair(t.hint),
    steps:pairs(t.steps),
    rubric:pair(t.rubric),
    answer:pair(t.answer)
  }));
}

function registerExams(map){
  const store=window.MatematikONWrittenExams||(window.MatematikONWrittenExams={});
  for(const [id,raw] of Object.entries(map)){
    const tasksA=mapTasks(raw.tasks);
    const tasksB=mapTasks(raw.tasksB);
    store[id]={
      title:pair(raw.title),
      subtitle:pair(raw.subtitle),
      durationMin:raw.durationMin||45,
      tools:pair(raw.tools),
      advice:pair(raw.advice),
      tasks:tasksA,
      tasksB:tasksB,
      groups:{A:tasksA,B:tasksB}
    };
  }
}

registerExams({
  'g7-inicijalni-test':{
    title:'Inicijalni test — 7. razred (obnova 6. razreda)',
    subtitle:'Provera ključnog predznanja iz 6. razreda: celi i racionalni brojevi, jednačine i nejednačine u Q, trougao, četvorougao, površine, proporcionalnost i procenti.',
    durationMin:45,
    tools:'Sveska u kvadratiće, olovka i pribor za crtanje (bez digitrona)',
    advice:'Ovaj test proverava predznanje iz 6. razreda koje je temelj za 7. razred (posebno operacije u Q, kvadrati, površine i proporcije).',
    tasks:[
      {
        level:'basic',points:12,topic:'Celi brojevi, stepeni i apsolutna vrednost',
        prompt:'Izračunaj vrednost izraza: (−4)² − 3 · (7 − 12) + |−18| : (−6) − 2³.',
        hint:'Pazi na redosled operacija: stepeni i zagrada, zatim množenje i deljenje!',
        steps:['(−4)² = 16;  7 − 12 = −5 ⇒ −3·(−5) = +15.','|−18| : (−6) = 18 : (−6) = −3;  2³ = 8.','16 + 15 − 3 − 8 = 20.'],
        rubric:'6p stepeni i zagrada + 6p konačan rezultat.',
        answer:'20.'
      },
      {
        level:'basic',points:14,topic:'Složeni izraz u skupu Q',
        prompt:'Izračunaj i skrati rezultat: (−3/4 + 0,5) : (−5/8) + (−1/2)² · 4/5.',
        hint:'0,5 = 1/2 = 2/4;  (−1/2)² = +1/4.',
        steps:['−3/4 + 2/4 = −1/4.','(−1/4) : (−5/8) = +(1/4) · (8/5) = 2/5.','(1/4) · (4/5) = 1/5 ⇒ 2/5 + 1/5 = 3/5 (= 0,6).'],
        rubric:'6p zagrada i deljenje + 4p stepen i množenje + 4p zbir.',
        answer:'3/5 (ili 0,6).'
      },
      {
        level:'medium',points:16,topic:'Jednačina i nejednačina u Q',
        prompt:'a) Reši jednačinu u skupu Q: (2/3) · x − 1/2 = −5/6.<br>b) Reši nejednačinu u Q i odredi najveći ceo broj: −(3/4) · x > 3/2.',
        hint:'a) Pomnoži sve sa NZS = 6;  b) pri množenju sa −4/3 OKRENI znak > u <!',
        steps:['a) 4x − 3 = −5 ⇒ 4x = −2 ⇒ x = −1/2.','b) x < (3/2) · (−4/3) = −2 ⇒ najveći ceo broj je −3.'],
        rubric:'8p za a) + 8p za b).',
        answer:'a) x = −1/2;  b) x < −2, najveći ceo −3.'
      },
      {
        level:'medium',points:18,topic:'Uglovi trougla i četvorougla',
        prompt:'a) U trouglu ABC spoljašnji ugao kod temena C je 126°, a α = 54°. Odredi uglove β i γ.<br>b) Srednja linija trapeza je 15 cm, a manja osnovica 11 cm. Izračunaj veću osnovicu a.',
        hint:'a) γ = 180° − 126° i β = 126° − 54°;  b) a + b = 2m.',
        steps:['a) γ = 54°, β = 72° (provera: 54° + 72° + 54° = 180° ✓).','b) a + 11 = 30 ⇒ a = 19 cm.'],
        rubric:'10p za a) + 8p za b).',
        answer:'a) β = 72°, γ = 54°;  b) a = 19 cm.'
      },
      {
        level:'advanced',points:20,topic:'Površina trougla i romba',
        prompt:'a) Katete pravouglog trougla su 6 cm i 8 cm, a hipotenuza 10 cm. Izračunaj površinu P i visinu h_c.<br>b) Romb ima obim 40 cm i dijagonale 16 cm i 12 cm. Izračunaj visinu h romba.',
        hint:'a) P = ab/2, h_c = ab/c;  b) a = O/4, P = d₁·d₂/2, h = P/a.',
        steps:['a) P = (6 · 8)/2 = 24 cm²;  h_c = 48 : 10 = 4,8 cm.','b) a = 10 cm;  P = (16 · 12)/2 = 96 cm² ⇒ h = 96 : 10 = 9,6 cm.'],
        rubric:'10p za a) + 10p za b).',
        answer:'a) P = 24 cm², h_c = 4,8 cm;  b) h = 9,6 cm.'
      },
      {
        level:'advanced',points:20,topic:'Proporcionalnost i procenti',
        prompt:'a) Osam radnika završi posao za 15 dana. Za koliko dana bi isti posao završilo 12 radnika?<br>b) Posle popusta od 20% jakna košta 6 400 din. Kolika je bila njena cena pre popusta?',
        hint:'a) Obrnuta proporcionalnost: 8 · 15 = 12 · x;  b) 80% = 6 400 din.',
        steps:['a) 12x = 120 ⇒ x = 10 dana.','b) 1% = 6 400 : 80 = 80 ⇒ 100% = 8 000 din.'],
        rubric:'10p za a) + 10p za b).',
        answer:'a) 10 dana;  b) 8 000 din.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Celi brojevi, stepeni i apsolutna vrednost',
        prompt:'Izračunaj vrednost izraza: (−5)² − 4 · (6 − 11) + |−21| : (−7) − 3².',
        hint:'(−5)² = 25, 3² = 9; prvo zagrada i deljenje!',
        steps:['25 − 4·(−5) + (−3) − 9 = 25 + 20 − 3 − 9 = 33.'],
        rubric:'6p stepeni i zagrada + 6p konačan rezultat.',
        answer:'33.'
      },
      {
        level:'basic',points:14,topic:'Složeni izraz u skupu Q',
        prompt:'Izračunaj i skrati rezultat: (−2/3 + 0,5) : (−5/6) + (−1/3)² · 9/5.',
        hint:'0,5 = 1/2 = 3/6;  (−1/3)² = +1/9.',
        steps:['−4/6 + 3/6 = −1/6.','(−1/6) : (−5/6) = 1/5.','(1/9) · (9/5) = 1/5 ⇒ 1/5 + 1/5 = 2/5 (= 0,4).'],
        rubric:'6p zagrada i deljenje + 4p stepen i množenje + 4p zbir.',
        answer:'2/5 (ili 0,4).'
      },
      {
        level:'medium',points:16,topic:'Jednačina i nejednačina u Q',
        prompt:'a) Reši jednačinu u skupu Q: (3/4) · x − 1/2 = −5/4.<br>b) Reši nejednačinu u Q i odredi najveći ceo broj: −(2/5) · x > 6/5.',
        hint:'a) Pomnoži sve sa 4;  b) pomnoži sa −5/2 i OKRENI znak > u <!',
        steps:['a) 3x − 2 = −5 ⇒ 3x = −3 ⇒ x = −1.','b) x < (6/5) · (−5/2) = −3 ⇒ najveći ceo broj je −4.'],
        rubric:'8p za a) + 8p za b).',
        answer:'a) x = −1;  b) x < −3, najveći ceo −4.'
      },
      {
        level:'medium',points:18,topic:'Uglovi trougla i četvorougla',
        prompt:'a) U trouglu ABC spoljašnji ugao kod temena C je 132°, a β = 64°. Odredi uglove α i γ.<br>b) Srednja linija trapeza je 17 cm, a veća osnovica 22 cm. Izračunaj manju osnovicu b.',
        hint:'a) γ = 180° − 132°, α = 132° − 64°;  b) a + b = 2m.',
        steps:['a) γ = 48°, α = 68° (provera: 68° + 64° + 48° = 180° ✓).','b) 22 + b = 34 ⇒ b = 12 cm.'],
        rubric:'10p za a) + 8p za b).',
        answer:'a) α = 68°, γ = 48°;  b) b = 12 cm.'
      },
      {
        level:'advanced',points:20,topic:'Površina trougla i romba',
        prompt:'a) Katete pravouglog trougla su 9 cm i 12 cm, a hipotenuza 15 cm. Izračunaj površinu P i visinu h_c.<br>b) Romb ima obim 20 cm i dijagonale 8 cm i 6 cm. Izračunaj visinu h romba.',
        hint:'a) P = ab/2, h_c = ab/c;  b) a = 5 cm, P = d₁·d₂/2.',
        steps:['a) P = 54 cm²;  h_c = 108 : 15 = 7,2 cm.','b) a = 5 cm;  P = 24 cm² ⇒ h = 24 : 5 = 4,8 cm.'],
        rubric:'10p za a) + 10p za b).',
        answer:'a) P = 54 cm², h_c = 7,2 cm;  b) h = 4,8 cm.'
      },
      {
        level:'advanced',points:20,topic:'Proporcionalnost i procenti',
        prompt:'a) Šest pumpi napuni bazen za 10 sati. Za koliko sati bi isti bazen napunilo 15 pumpi?<br>b) Posle popusta od 25% ranac košta 3 600 din. Kolika je bila njegova cena pre popusta?',
        hint:'a) Obrnuta proporcionalnost: 6 · 10 = 15 · x;  b) 75% = 3 600 din.',
        steps:['a) 15x = 60 ⇒ x = 4 sata.','b) 1% = 3 600 : 75 = 48 ⇒ 100% = 4 800 din.'],
        rubric:'10p za a) + 10p za b).',
        answer:'a) 4 sata;  b) 4 800 din.'
      }
    ]
  },

  'g7-test-realni':{
    title:'Završni test — Realni brojevi i kvadratni koren (7. razred)',
    subtitle:'Pravi školski pismeni test (Grupa A i Grupa B · 100 poena · ocena 1–5): kvadrati, koreni, skupovi Q i I, upoređivanje, operacije sa korenima, racionalisanje i jednačine x² = a, √x = a.',
    durationMin:45,
    tools:'Sveska u kvadratiće i olovka (bez digitrona)',
    advice:'Pazi na znake kod (−a)² vs −a² i √(a²) = |a|, izvlači najveći potpun kvadrat ispred korena i kod x² = a (a > 0) nikad ne zaboravi OBA rešenja!',
    tasks:[
      {
        level:'basic',points:12,topic:'Kvadriranje i osnovno korenovanje',
        prompt:'Izračunaj vrednost izraza: (−1 1/2)² − √(2 1/4) + √((−5)²) − 10 · √0,04.',
        hint:'Pretvori mešovite brojeve u neprave (3/2 i 9/4) i koristi √(a²) = |a|!',
        steps:['(−3/2)² = 9/4 = 2,25;  √(9/4) = 3/2 = 1,5.','√((−5)²) = 5;  10 · 0,2 = 2.','2,25 − 1,5 + 5 − 2 = 3,75 (= 15/4).'],
        rubric:'6p kvadrati i koreni + 6p konačan rezultat.',
        answer:'3,75 (ili 15/4).'
      },
      {
        level:'basic',points:14,topic:'Skupovi Q i I i upoređivanje u R',
        prompt:'a) Izdvoj iracionalne brojeve iz skupa: {−7; √13; √0,36; 0,(5); √(18/50); −√5; π}.<br>b) Poređaj od najmanjeg do najvećeg: 5;  2√7;  3√3;  √26.',
        hint:'a) Skrati 18/50 = 9/25;  b) unesi cele brojeve pod koren!',
        steps:['a) √0,36 = 0,6 ∈ Q, 0,(5) ∈ Q, √(9/25) = 3/5 ∈ Q ⇒ iracionalni su √13, −√5 i π.','b) √25, √28, √27, √26 ⇒ 5 < √26 < 3√3 < 2√7.'],
        rubric:'7p za a) + 7p za b).',
        answer:'a) √13, −√5, π;  b) 5 < √26 < 3√3 < 2√7.'
      },
      {
        level:'medium',points:16,topic:'Množenje i deljenje korena',
        prompt:'Izračunaj bez množenja velikih brojeva:<br>a) √(18 · 32) − √108 : √3;<br>b) √(13² − 5²) + √(0,18 · 0,5).',
        hint:'a) 18 = 9·2, 32 = 2·16;  b) 169 − 25 = 144, a 0,18 · 0,5 = 0,09!',
        steps:['a) √(9 · 4 · 16) − √36 = 24 − 6 = 18.','b) √144 + √0,09 = 12 + 0,3 = 12,3.'],
        rubric:'8p za a) + 8p za b).',
        answer:'a) 18;  b) 12,3.'
      },
      {
        level:'medium',points:18,topic:'Delimično korenovanje i slični koreni',
        prompt:'Uprosti izraze:<br>a) 2√18 − √50 + 3√8 − √2;<br>b) √3 · (√27 − √12) + √5 · (√20 − √5).',
        hint:'a) Svi koreni svode se na √2;  b) prvo uprosti korene u zagradama!',
        steps:['a) 6√2 − 5√2 + 6√2 − √2 = 6√2.','b) √3 · (3√3 − 2√3) + √5 · (2√5 − √5) = √3 · √3 + √5 · √5 = 3 + 5 = 8.'],
        rubric:'9p za a) + 9p za b).',
        answer:'a) 6√2;  b) 8.'
      },
      {
        level:'advanced',points:20,topic:'Racionalisanje imenioca i izrazi',
        prompt:'a) Racionališi imenilac i uprosti: 12 / √18 + 10 / √2 − √32.<br>b) Oslobodi se apsolutnih zagrada i izračunaj: |√7 − 3| + |√7 − 2|.',
        hint:'a) √18 = 3√2, √32 = 4√2;  b) 2 < √7 < 3.',
        steps:['a) 12/(3√2) = 4/√2 = 2√2;  10/√2 = 5√2;  2√2 + 5√2 − 4√2 = 3√2.','b) (3 − √7) + (√7 − 2) = 1.'],
        rubric:'12p za a) + 8p za b).',
        answer:'a) 3√2;  b) 1.'
      },
      {
        level:'advanced',points:20,topic:'Jednačine x² = a i √x = a u R',
        prompt:'Reši jednačine u skupu R:<br>a) (x − 3)² = 25;<br>b) 2 · √(3 · x + 4) − 3 = 7;<br>c) √(x + 2) = −4.',
        hint:'a) Dva slučaja (±5);  b) odvoji koren pa kvadriraj;  c) proveri znak desne strane!',
        steps:['a) x − 3 = 5 ⇒ x₁ = 8;  x − 3 = −5 ⇒ x₂ = −2.','b) √(3x + 4) = 5 ⇒ 3x + 4 = 25 ⇒ x = 7 (provera: 2·5 − 3 = 7 ✓).','c) Kvadratni koren ne može biti negativan ⇒ S = ∅.'],
        rubric:'8p za a) + 8p za b) + 4p za c).',
        answer:'a) x ∈ {−2, 8};  b) x = 7;  c) S = ∅.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Kvadriranje i osnovno korenovanje',
        prompt:'Izračunaj vrednost izraza: (−2 1/2)² − √(6 1/4) + √((−4)²) − 10 · √0,09.',
        hint:'2 1/2 = 5/2, 6 1/4 = 25/4;  √((−4)²) = 4.',
        steps:['(−5/2)² = 25/4 = 6,25;  √(25/4) = 5/2 = 2,5.','4 − 10 · 0,3 = 4 − 3 = 1.','6,25 − 2,5 + 1 = 4,75 (= 19/4).'],
        rubric:'6p kvadrati i koreni + 6p konačan rezultat.',
        answer:'4,75 (ili 19/4).'
      },
      {
        level:'basic',points:14,topic:'Skupovi Q i I i upoređivanje u R',
        prompt:'a) Izdvoj iracionalne brojeve iz skupa: {−9; √11; √0,49; 0,(7); √(20/45); −√3; π}.<br>b) Poređaj od najmanjeg do najvećeg: 4;  2√5;  3√2;  √17.',
        hint:'a) Skrati 20/45 = 4/9;  b) unesi cele brojeve pod koren!',
        steps:['a) √0,49 = 0,7 ∈ Q, 0,(7) ∈ Q, √(4/9) = 2/3 ∈ Q ⇒ iracionalni su √11, −√3 i π.','b) √16, √20, √18, √17 ⇒ 4 < √17 < 3√2 < 2√5.'],
        rubric:'7p za a) + 7p za b).',
        answer:'a) √11, −√3, π;  b) 4 < √17 < 3√2 < 2√5.'
      },
      {
        level:'medium',points:16,topic:'Množenje i deljenje korena',
        prompt:'Izračunaj bez množenja velikih brojeva:<br>a) √(12 · 27) − √98 : √2;<br>b) √(10² − 6²) + √(0,32 · 0,5).',
        hint:'a) 12 = 4·3, 27 = 3·9;  b) 100 − 36 = 64, a 0,32 · 0,5 = 0,16!',
        steps:['a) √(4 · 9 · 9) − √49 = 18 − 7 = 11.','b) √64 + √0,16 = 8 + 0,4 = 8,4.'],
        rubric:'8p za a) + 8p za b).',
        answer:'a) 11;  b) 8,4.'
      },
      {
        level:'medium',points:18,topic:'Delimično korenovanje i slični koreni',
        prompt:'Uprosti izraze:<br>a) 3√12 − √27 + 2√48 − 4√3;<br>b) √2 · (√18 − √8) + √3 · (√27 − √12).',
        hint:'a) Svi koreni svode se na √3;  b) uprosti korene u zagradama!',
        steps:['a) 6√3 − 3√3 + 8√3 − 4√3 = 7√3.','b) √2 · (3√2 − 2√2) + √3 · (3√3 − 2√3) = 2 + 3 = 5.'],
        rubric:'9p za a) + 9p za b).',
        answer:'a) 7√3;  b) 5.'
      },
      {
        level:'advanced',points:20,topic:'Racionalisanje imenioca i izrazi',
        prompt:'a) Racionališi imenilac i uprosti: 18 / √27 + 9 / √3 − √48.<br>b) Oslobodi se apsolutnih zagrada i izračunaj: |√10 − 4| + |√10 − 3|.',
        hint:'a) √27 = 3√3, √48 = 4√3;  b) 3 < √10 < 4.',
        steps:['a) 18/(3√3) = 6/√3 = 2√3;  9/√3 = 3√3;  2√3 + 3√3 − 4√3 = √3.','b) (4 − √10) + (√10 − 3) = 1.'],
        rubric:'12p za a) + 8p za b).',
        answer:'a) √3;  b) 1.'
      },
      {
        level:'advanced',points:20,topic:'Jednačine x² = a i √x = a u R',
        prompt:'Reši jednačine u skupu R:<br>a) (x + 2)² = 36;<br>b) 3 · √(2 · x − 1) − 4 = 11;<br>c) x² + 9 = 0.',
        hint:'a) Dva slučaja (±6);  b) odvoji koren = 5 pa kvadriraj;  c) x² = −9!',
        steps:['a) x + 2 = 6 ⇒ x₁ = 4;  x + 2 = −6 ⇒ x₂ = −8.','b) √(2x − 1) = 5 ⇒ 2x − 1 = 25 ⇒ x = 13 (provera: 3·5 − 4 = 11 ✓).','c) Kvadrat realnog broja ne može biti negativan ⇒ S = ∅.'],
        rubric:'8p za a) + 8p za b) + 4p za c).',
        answer:'a) x ∈ {−8, 4};  b) x = 13;  c) S = ∅.'
      }
    ]
  }
});

const testItems=[
  ['g7-inicijalni-test',null,L('Inicijalni test — 7. razred (obnova 6. razreda)','Иницијални тест — 7. разред (обнова 6. разреда)'),'test'],
  ['g7-test-realni',null,L('Završni test — Realni brojevi i kvadratni koren (Grupa A i B)','Завршни тест — Реални бројеви и квадратни корен (Група А и Б)'),'test']
];
const testLessons={};
testItems.forEach(([id])=>{
  testLessons[id]={
    tagline:L('Pravi školski pismeni test u dve grupe (Grupa A i Grupa B · 100 poena · ocena 1–5 · A4 štampa).','Прави школски писмени тест у две групе (Група А и Група Б · 100 поена · оцена 1–5 · А4 штампа).')
  };
});
G7.registerAreaModule('testovi',{items:testItems,lessons:testLessons});
})();
