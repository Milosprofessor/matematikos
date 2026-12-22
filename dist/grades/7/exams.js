(function(){
const H=window.MatematikONWorkbookHelpers;
const G7=window.MatematikONG7Catalog;
if(!H||!G7)return;
const {pair,pairs,register}=H;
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
        rubric:'6 poena stepeni i zagrada + 6 poena konačan rezultat.',
        answer:'20.'
      },
      {
        level:'basic',points:14,topic:'Složeni izraz u skupu Q',
        prompt:'Izračunaj i skrati rezultat: (−3/4 + 0,5) : (−5/8) + (−1/2)² · 4/5.',
        hint:'0,5 = 1/2 = 2/4;  (−1/2)² = +1/4.',
        steps:['−3/4 + 2/4 = −1/4.','(−1/4) : (−5/8) = +(1/4) · (8/5) = 2/5.','(1/4) · (4/5) = 1/5 ⇒ 2/5 + 1/5 = 3/5 (= 0,6).'],
        rubric:'6 poena zagrada i deljenje + 4 poena stepen i množenje + 4 poena zbir.',
        answer:'3/5 (ili 0,6).'
      },
      {
        level:'medium',points:16,topic:'Jednačina i nejednačina u Q',
        prompt:'a) Reši jednačinu u skupu Q: (2/3) · x − 1/2 = −5/6.<br>b) Reši nejednačinu u Q i odredi najveći ceo broj: −(3/4) · x > 3/2.',
        hint:'a) Pomnoži sve sa NZS = 6;  b) pri množenju sa −4/3 OKRENI znak > u <!',
        steps:['a) 4x − 3 = −5 ⇒ 4x = −2 ⇒ x = −1/2.','b) x < (3/2) · (−4/3) = −2 ⇒ najveći ceo broj je −3.'],
        rubric:'8 poena za a) + 8 poena za b).',
        answer:'a) x = −1/2;  b) x < −2, najveći ceo −3.'
      },
      {
        level:'medium',points:18,topic:'Uglovi trougla i četvorougla',
        prompt:'a) U trouglu ABC spoljašnji ugao kod temena C je 126°, a α = 54°. Odredi uglove β i γ.<br>b) Srednja linija trapeza je 15 cm, a manja osnovica 11 cm. Izračunaj veću osnovicu a.',
        hint:'a) γ = 180° − 126° i β = 126° − 54°;  b) a + b = 2m.',
        steps:['a) γ = 54°, β = 72° (provera: 54° + 72° + 54° = 180° ✓).','b) a + 11 = 30 ⇒ a = 19 cm.'],
        rubric:'10 poena za a) + 8 poena za b).',
        answer:'a) β = 72°, γ = 54°;  b) a = 19 cm.'
      },
      {
        level:'advanced',points:20,topic:'Površina trougla i romba',
        prompt:'a) Katete pravouglog trougla su 6 cm i 8 cm, a hipotenuza 10 cm. Izračunaj površinu P i visinu h_c.<br>b) Romb ima obim 40 cm i dijagonale 16 cm i 12 cm. Izračunaj visinu h romba.',
        hint:'a) P = ab/2, h_c = ab/c;  b) a = O/4, P = d₁·d₂/2, h = P/a.',
        steps:['a) P = (6 · 8)/2 = 24 cm²;  h_c = 48 : 10 = 4,8 cm.','b) a = 10 cm;  P = (16 · 12)/2 = 96 cm² ⇒ h = 96 : 10 = 9,6 cm.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) P = 24 cm², h_c = 4,8 cm;  b) h = 9,6 cm.'
      },
      {
        level:'advanced',points:20,topic:'Proporcionalnost i procenti',
        prompt:'a) Osam radnika završi posao za 15 dana. Za koliko dana bi isti posao završilo 12 radnika?<br>b) Posle popusta od 20% jakna košta 6 400 din. Kolika je bila njena cena pre popusta?',
        hint:'a) Obrnuta proporcionalnost: 8 · 15 = 12 · x;  b) 80% = 6 400 din.',
        steps:['a) 12x = 120 ⇒ x = 10 dana.','b) 1% = 6 400 : 80 = 80 ⇒ 100% = 8 000 din.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) 10 dana;  b) 8 000 din.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Celi brojevi, stepeni i apsolutna vrednost',
        prompt:'Izračunaj vrednost izraza: (−5)² − 4 · (6 − 11) + |−21| : (−7) − 3².',
        hint:'(−5)² = 25, 3² = 9; prvo zagrada i deljenje!',
        steps:['25 − 4·(−5) + (−3) − 9 = 25 + 20 − 3 − 9 = 33.'],
        rubric:'6 poena stepeni i zagrada + 6 poena konačan rezultat.',
        answer:'33.'
      },
      {
        level:'basic',points:14,topic:'Složeni izraz u skupu Q',
        prompt:'Izračunaj i skrati rezultat: (−2/3 + 0,5) : (−5/6) + (−1/3)² · 9/5.',
        hint:'0,5 = 1/2 = 3/6;  (−1/3)² = +1/9.',
        steps:['−4/6 + 3/6 = −1/6.','(−1/6) : (−5/6) = 1/5.','(1/9) · (9/5) = 1/5 ⇒ 1/5 + 1/5 = 2/5 (= 0,4).'],
        rubric:'6 poena zagrada i deljenje + 4 poena stepen i množenje + 4 poena zbir.',
        answer:'2/5 (ili 0,4).'
      },
      {
        level:'medium',points:16,topic:'Jednačina i nejednačina u Q',
        prompt:'a) Reši jednačinu u skupu Q: (3/4) · x − 1/2 = −5/4.<br>b) Reši nejednačinu u Q i odredi najveći ceo broj: −(2/5) · x > 6/5.',
        hint:'a) Pomnoži sve sa 4;  b) pomnoži sa −5/2 i OKRENI znak > u <!',
        steps:['a) 3x − 2 = −5 ⇒ 3x = −3 ⇒ x = −1.','b) x < (6/5) · (−5/2) = −3 ⇒ najveći ceo broj je −4.'],
        rubric:'8 poena za a) + 8 poena za b).',
        answer:'a) x = −1;  b) x < −3, najveći ceo −4.'
      },
      {
        level:'medium',points:18,topic:'Uglovi trougla i četvorougla',
        prompt:'a) U trouglu ABC spoljašnji ugao kod temena C je 132°, a β = 64°. Odredi uglove α i γ.<br>b) Srednja linija trapeza je 17 cm, a veća osnovica 22 cm. Izračunaj manju osnovicu b.',
        hint:'a) γ = 180° − 132°, α = 132° − 64°;  b) a + b = 2m.',
        steps:['a) γ = 48°, α = 68° (provera: 68° + 64° + 48° = 180° ✓).','b) 22 + b = 34 ⇒ b = 12 cm.'],
        rubric:'10 poena za a) + 8 poena za b).',
        answer:'a) α = 68°, γ = 48°;  b) b = 12 cm.'
      },
      {
        level:'advanced',points:20,topic:'Površina trougla i romba',
        prompt:'a) Katete pravouglog trougla su 9 cm i 12 cm, a hipotenuza 15 cm. Izračunaj površinu P i visinu h_c.<br>b) Romb ima obim 20 cm i dijagonale 8 cm i 6 cm. Izračunaj visinu h romba.',
        hint:'a) P = ab/2, h_c = ab/c;  b) a = 5 cm, P = d₁·d₂/2.',
        steps:['a) P = 54 cm²;  h_c = 108 : 15 = 7,2 cm.','b) a = 5 cm;  P = 24 cm² ⇒ h = 24 : 5 = 4,8 cm.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) P = 54 cm², h_c = 7,2 cm;  b) h = 4,8 cm.'
      },
      {
        level:'advanced',points:20,topic:'Proporcionalnost i procenti',
        prompt:'a) Šest pumpi napuni bazen za 10 sati. Za koliko sati bi isti bazen napunilo 15 pumpi?<br>b) Posle popusta od 25% ranac košta 3 600 din. Kolika je bila njegova cena pre popusta?',
        hint:'a) Obrnuta proporcionalnost: 6 · 10 = 15 · x;  b) 75% = 3 600 din.',
        steps:['a) 15x = 60 ⇒ x = 4 sata.','b) 1% = 3 600 : 75 = 48 ⇒ 100% = 4 800 din.'],
        rubric:'10 poena za a) + 10 poena za b).',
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
        rubric:'6 poena kvadrati i koreni + 6 poena konačan rezultat.',
        answer:'3,75 (ili 15/4).'
      },
      {
        level:'basic',points:14,topic:'Skupovi Q i I i upoređivanje u R',
        prompt:'a) Izdvoj iracionalne brojeve iz skupa: {−7; √13; √0,36; 0,(5); √(18/50); −√5; π}.<br>b) Poređaj od najmanjeg do najvećeg: 5;  2√7;  3√3;  √26.',
        hint:'a) Skrati 18/50 = 9/25;  b) unesi cele brojeve pod koren!',
        steps:['a) √0,36 = 0,6 ∈ Q, 0,(5) ∈ Q, √(9/25) = 3/5 ∈ Q ⇒ iracionalni su √13, −√5 i π.','b) √25, √28, √27, √26 ⇒ 5 < √26 < 3√3 < 2√7.'],
        rubric:'7 poena za a) + 7 poena za b).',
        answer:'a) √13, −√5, π;  b) 5 < √26 < 3√3 < 2√7.'
      },
      {
        level:'medium',points:16,topic:'Množenje i deljenje korena',
        prompt:'Izračunaj bez množenja velikih brojeva:<br>a) √(18 · 32) − √108 : √3;<br>b) √(13² − 5²) + √(0,18 · 0,5).',
        hint:'a) 18 = 9·2, 32 = 2·16;  b) 169 − 25 = 144, a 0,18 · 0,5 = 0,09!',
        steps:['a) √(9 · 4 · 16) − √36 = 24 − 6 = 18.','b) √144 + √0,09 = 12 + 0,3 = 12,3.'],
        rubric:'8 poena za a) + 8 poena za b).',
        answer:'a) 18;  b) 12,3.'
      },
      {
        level:'medium',points:18,topic:'Delimično korenovanje i slični koreni',
        prompt:'Uprosti izraze:<br>a) 2√18 − √50 + 3√8 − √2;<br>b) √3 · (√27 − √12) + √5 · (√20 − √5).',
        hint:'a) Svi koreni svode se na √2;  b) prvo uprosti korene u zagradama!',
        steps:['a) 6√2 − 5√2 + 6√2 − √2 = 6√2.','b) √3 · (3√3 − 2√3) + √5 · (2√5 − √5) = √3 · √3 + √5 · √5 = 3 + 5 = 8.'],
        rubric:'9 poena za a) + 9 poena za b).',
        answer:'a) 6√2;  b) 8.'
      },
      {
        level:'advanced',points:20,topic:'Racionalisanje imenioca i izrazi',
        prompt:'a) Racionališi imenilac i uprosti: 12 / √18 + 10 / √2 − √32.<br>b) Oslobodi se apsolutnih zagrada i izračunaj: |√7 − 3| + |√7 − 2|.',
        hint:'a) √18 = 3√2, √32 = 4√2;  b) 2 < √7 < 3.',
        steps:['a) 12/(3√2) = 4/√2 = 2√2;  10/√2 = 5√2;  2√2 + 5√2 − 4√2 = 3√2.','b) (3 − √7) + (√7 − 2) = 1.'],
        rubric:'12 poena za a) + 8 poena za b).',
        answer:'a) 3√2;  b) 1.'
      },
      {
        level:'advanced',points:20,topic:'Jednačine x² = a i √x = a u R',
        prompt:'Reši jednačine u skupu R:<br>a) (x − 3)² = 25;<br>b) 2 · √(3 · x + 4) − 3 = 7;<br>c) √(x + 2) = −4.',
        hint:'a) Dva slučaja (±5);  b) odvoji koren pa kvadriraj;  c) proveri znak desne strane!',
        steps:['a) x − 3 = 5 ⇒ x₁ = 8;  x − 3 = −5 ⇒ x₂ = −2.','b) √(3x + 4) = 5 ⇒ 3x + 4 = 25 ⇒ x = 7 (provera: 2·5 − 3 = 7 ✓).','c) Kvadratni koren ne može biti negativan ⇒ S = ∅.'],
        rubric:'8 poena za a) + 8 poena za b) + 4 poena za c).',
        answer:'a) x ∈ {−2, 8};  b) x = 7;  c) S = ∅.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Kvadriranje i osnovno korenovanje',
        prompt:'Izračunaj vrednost izraza: (−2 1/2)² − √(6 1/4) + √((−4)²) − 10 · √0,09.',
        hint:'2 1/2 = 5/2, 6 1/4 = 25/4;  √((−4)²) = 4.',
        steps:['(−5/2)² = 25/4 = 6,25;  √(25/4) = 5/2 = 2,5.','4 − 10 · 0,3 = 4 − 3 = 1.','6,25 − 2,5 + 1 = 4,75 (= 19/4).'],
        rubric:'6 poena kvadrati i koreni + 6 poena konačan rezultat.',
        answer:'4,75 (ili 19/4).'
      },
      {
        level:'basic',points:14,topic:'Skupovi Q i I i upoređivanje u R',
        prompt:'a) Izdvoj iracionalne brojeve iz skupa: {−9; √11; √0,49; 0,(7); √(20/45); −√3; π}.<br>b) Poređaj od najmanjeg do najvećeg: 4;  2√5;  3√2;  √17.',
        hint:'a) Skrati 20/45 = 4/9;  b) unesi cele brojeve pod koren!',
        steps:['a) √0,49 = 0,7 ∈ Q, 0,(7) ∈ Q, √(4/9) = 2/3 ∈ Q ⇒ iracionalni su √11, −√3 i π.','b) √16, √20, √18, √17 ⇒ 4 < √17 < 3√2 < 2√5.'],
        rubric:'7 poena za a) + 7 poena za b).',
        answer:'a) √11, −√3, π;  b) 4 < √17 < 3√2 < 2√5.'
      },
      {
        level:'medium',points:16,topic:'Množenje i deljenje korena',
        prompt:'Izračunaj bez množenja velikih brojeva:<br>a) √(12 · 27) − √98 : √2;<br>b) √(10² − 6²) + √(0,32 · 0,5).',
        hint:'a) 12 = 4·3, 27 = 3·9;  b) 100 − 36 = 64, a 0,32 · 0,5 = 0,16!',
        steps:['a) √(4 · 9 · 9) − √49 = 18 − 7 = 11.','b) √64 + √0,16 = 8 + 0,4 = 8,4.'],
        rubric:'8 poena za a) + 8 poena za b).',
        answer:'a) 11;  b) 8,4.'
      },
      {
        level:'medium',points:18,topic:'Delimično korenovanje i slični koreni',
        prompt:'Uprosti izraze:<br>a) 3√12 − √27 + 2√48 − 4√3;<br>b) √2 · (√18 − √8) + √3 · (√27 − √12).',
        hint:'a) Svi koreni svode se na √3;  b) uprosti korene u zagradama!',
        steps:['a) 6√3 − 3√3 + 8√3 − 4√3 = 7√3.','b) √2 · (3√2 − 2√2) + √3 · (3√3 − 2√3) = 2 + 3 = 5.'],
        rubric:'9 poena za a) + 9 poena za b).',
        answer:'a) 7√3;  b) 5.'
      },
      {
        level:'advanced',points:20,topic:'Racionalisanje imenioca i izrazi',
        prompt:'a) Racionališi imenilac i uprosti: 18 / √27 + 9 / √3 − √48.<br>b) Oslobodi se apsolutnih zagrada i izračunaj: |√10 − 4| + |√10 − 3|.',
        hint:'a) √27 = 3√3, √48 = 4√3;  b) 3 < √10 < 4.',
        steps:['a) 18/(3√3) = 6/√3 = 2√3;  9/√3 = 3√3;  2√3 + 3√3 − 4√3 = √3.','b) (4 − √10) + (√10 − 3) = 1.'],
        rubric:'12 poena za a) + 8 poena za b).',
        answer:'a) √3;  b) 1.'
      },
      {
        level:'advanced',points:20,topic:'Jednačine x² = a i √x = a u R',
        prompt:'Reši jednačine u skupu R:<br>a) (x + 2)² = 36;<br>b) 3 · √(2 · x − 1) − 4 = 11;<br>c) x² + 9 = 0.',
        hint:'a) Dva slučaja (±6);  b) odvoji koren = 5 pa kvadriraj;  c) x² = −9!',
        steps:['a) x + 2 = 6 ⇒ x₁ = 4;  x + 2 = −6 ⇒ x₂ = −8.','b) √(2x − 1) = 5 ⇒ 2x − 1 = 25 ⇒ x = 13 (provera: 3·5 − 4 = 11 ✓).','c) Kvadrat realnog broja ne može biti negativan ⇒ S = ∅.'],
        rubric:'8 poena za a) + 8 poena za b) + 4 poena za c).',
        answer:'a) x ∈ {−8, 4};  b) x = 13;  c) S = ∅.'
      }
    ]
  },

  'g7-test-pitagora':{
    title:'Završni test — Pitagorina teorema (7. razred)',
    subtitle:'Pravi školski pismeni test (Grupa A i Grupa B · 100 poena · ocena 1–5): računanje stranica, obrnuta Pitagora i konstrukcija √n, pravougaonik i kvadrat, trougao, romb, trapez i koordinate.',
    durationMin:45,
    tools:'Sveska u kvadratiće, olovka, lenjir i šestar (bez digitrona)',
    advice:'Za svaki geometrijski zadatak nacrtaj urednu skicu, označi prav ugao (90°) i proveri da li koristiš polovine (a/2, d/2, (a−b)/2) pre kvadriranja!',
    tasks:[
      {
        level:'basic',points:12,topic:'Hipotenuza, kateta i obrnuta Pitagora',
        prompt:'a) U pravouglom trouglu hipotenuza iznosi 17 cm, a jedna kateta 8 cm. Izračunaj drugu katetu i površinu trougla.<br>b) Ispitaj da li je trougao sa stranicama 9 cm, 12 cm i 15 cm pravougli.',
        hint:'a) Kateta se dobija oduzimanjem (17² − 8²);  b) uporedi 9² + 12² sa 15².',
        steps:['a) b = √(289 − 64) = √225 = 15 cm;  P = (8 · 15) / 2 = 60 cm².','b) 81 + 144 = 225 = 15² ✓ ⇒ DA, trougao je pravougli.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) b = 15 cm, P = 60 cm²;  b) DA, pravougli je.'
      },
      {
        level:'basic',points:14,topic:'Pravougaonik i kvadrat',
        prompt:'a) Dijagonala pravougaonika je 13 cm, a jedna stranica 5 cm. Izračunaj obim i površinu pravougaonika.<br>b) Dijagonala kvadrata iznosi 14 cm. Izračunaj stranicu i površinu kvadrata.',
        hint:'a) Trojka (5, 12, 13);  b) a = d / √2 = (d√2)/2, P = d² / 2.',
        steps:['a) b = √(169 − 25) = 12 cm ⇒ O = 34 cm, P = 60 cm².','b) a = 14 / √2 = 7√2 cm;  P = 14² / 2 = 98 cm².'],
        rubric:'7 poena za a) + 7 poena za b).',
        answer:'a) O = 34 cm, P = 60 cm²;  b) a = 7√2 cm, P = 98 cm².'
      },
      {
        level:'medium',points:16,topic:'Jednakokraki i jednakostranični trougao',
        prompt:'a) Osnovica jednakokrakog trougla je 16 cm, a krak 10 cm. Izračunaj visinu na osnovicu i površinu trougla.<br>b) Površina jednakostraničnog trougla je 25√3 cm². Izračunaj visinu h i obim O.',
        hint:'a) a/2 = 8 cm;  b) (a²√3)/4 = 25√3 ⇒ a² = 100!',
        steps:['a) hₐ = √(10² − 8²) = 6 cm ⇒ P = (16 · 6) / 2 = 48 cm².','b) a = 10 cm ⇒ h = 5√3 cm, O = 30 cm.'],
        rubric:'8 poena za a) + 8 poena za b).',
        answer:'a) hₐ = 6 cm, P = 48 cm²;  b) h = 5√3 cm, O = 30 cm.'
      },
      {
        level:'medium',points:18,topic:'Romb — dijagonale, obim i visina',
        prompt:'Obim romba iznosi 40 cm, a jedna njegova dijagonala 12 cm. Izračunaj drugu dijagonalu d₂, površinu P i visinu h romba.',
        hint:'a = 10 cm, d₁/2 = 6 cm ⇒ nađi d₂/2, pomnoži sa 2, pa P = (d₁·d₂)/2 i h = P / a!',
        steps:['a = 10 cm, d₁/2 = 6 cm ⇒ d₂/2 = √(100 − 36) = 8 cm ⇒ d₂ = 16 cm.','P = (12 · 16) / 2 = 96 cm² ⇒ h = 96 : 10 = 9,6 cm.'],
        rubric:'8 poena za d₂ + 5 poena za P + 5 poena za h.',
        answer:'d₂ = 16 cm,  P = 96 cm²,  h = 9,6 cm.'
      },
      {
        level:'advanced',points:20,topic:'Trapez — Pitagorina teorema',
        prompt:'Jednakokraki trapez ima osnovice a = 22 cm i b = 12 cm i krak c = 13 cm. Izračunaj visinu h, površinu P i dužinu dijagonale d trapeza.',
        hint:'x = (22 − 12)/2 = 5 cm; za dijagonalu je m = (22 + 12)/2 = 17 cm!',
        steps:['x = 5 cm ⇒ h = √(13² − 5²) = 12 cm.','m = 17 cm ⇒ P = m · h = 17 · 12 = 204 cm².','d = √(h² + m²) = √(144 + 289) = √433 cm.'],
        rubric:'8 poena za h + 6 poena za P + 6 poena za d.',
        answer:'h = 12 cm,  P = 204 cm²,  d = √433 cm.'
      },
      {
        level:'advanced',points:20,topic:'Koordinate i konstrukcija √n',
        prompt:'a) Izračunaj rastojanje tačaka A(−3, 2) i B(5, −4) u koordinatnom sistemu.<br>b) Opiši konstrukciju tačke √10 na brojevnoj pravoj.',
        hint:'a) Δx = 5 − (−3) = 8, Δy = −4 − 2 = −6;  b) 10 = 3² + 1².',
        steps:['a) d(A, B) = √(8² + (−6)²) = √(64 + 36) = 10.','b) Na brojevnoj pravoj od 0 do 3 uzmemo katetu 3, podignemo normalu dužine 1 ⇒ hipotenuza je √10; šestarom iz 0 prenesemo udesno na pravu.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) d(A, B) = 10;  b) katete 3 i 1, šestarom iz 0.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Hipotenuza, kateta i obrnuta Pitagora',
        prompt:'a) U pravouglom trouglu hipotenuza iznosi 25 cm, a jedna kateta 7 cm. Izračunaj drugu katetu i površinu trougla.<br>b) Ispitaj da li je trougao sa stranicama 6 cm, 8 cm i 11 cm pravougli.',
        hint:'a) Trojka (7, 24, 25);  b) uporedi 6² + 8² sa 11².',
        steps:['a) b = √(625 − 49) = √576 = 24 cm;  P = (7 · 24) / 2 = 84 cm².','b) 36 + 64 = 100 ≠ 121 ⇒ NE, trougao nije pravougli.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) b = 24 cm, P = 84 cm²;  b) NE, nije pravougli.'
      },
      {
        level:'basic',points:14,topic:'Pravougaonik i kvadrat',
        prompt:'a) Dijagonala pravougaonika je 20 cm, a jedna stranica 12 cm. Izračunaj obim i površinu pravougaonika.<br>b) Dijagonala kvadrata iznosi 12 cm. Izračunaj stranicu i površinu kvadrata.',
        hint:'a) Trojka (12, 16, 20);  b) a = 12 / √2 = 6√2, P = d² / 2.',
        steps:['a) b = √(400 − 144) = 16 cm ⇒ O = 56 cm, P = 192 cm².','b) a = 6√2 cm;  P = 12² / 2 = 72 cm².'],
        rubric:'7 poena za a) + 7 poena za b).',
        answer:'a) O = 56 cm, P = 192 cm²;  b) a = 6√2 cm, P = 72 cm².'
      },
      {
        level:'medium',points:16,topic:'Jednakokraki i jednakostranični trougao',
        prompt:'a) Osnovica jednakokrakog trougla je 10 cm, a krak 13 cm. Izračunaj visinu na osnovicu i površinu trougla.<br>b) Površina jednakostraničnog trougla je 16√3 cm². Izračunaj visinu h i obim O.',
        hint:'a) a/2 = 5 cm;  b) (a²√3)/4 = 16√3 ⇒ a² = 64!',
        steps:['a) hₐ = √(13² − 5²) = 12 cm ⇒ P = (10 · 12) / 2 = 60 cm².','b) a = 8 cm ⇒ h = 4√3 cm, O = 24 cm.'],
        rubric:'8 poena za a) + 8 poena za b).',
        answer:'a) hₐ = 12 cm, P = 60 cm²;  b) h = 4√3 cm, O = 24 cm.'
      },
      {
        level:'medium',points:18,topic:'Romb — dijagonale, obim i visina',
        prompt:'Obim romba iznosi 60 cm, a jedna njegova dijagonala 18 cm. Izračunaj drugu dijagonalu d₂, površinu P i visinu h romba.',
        hint:'a = 15 cm, d₁/2 = 9 cm ⇒ trojka (9, 12, 15)!',
        steps:['a = 15 cm, d₁/2 = 9 cm ⇒ d₂/2 = √(225 − 81) = 12 cm ⇒ d₂ = 24 cm.','P = (18 · 24) / 2 = 216 cm² ⇒ h = 216 : 15 = 14,4 cm.'],
        rubric:'8 poena za d₂ + 5 poena za P + 5 poena za h.',
        answer:'d₂ = 24 cm,  P = 216 cm²,  h = 14,4 cm.'
      },
      {
        level:'advanced',points:20,topic:'Trapez — Pitagorina teorema',
        prompt:'Pravougli trapez ima osnovice a = 15 cm i b = 9 cm i kosi krak c = 10 cm. Izračunaj visinu h, površinu P i kraću dijagonalu d₂ trapeza.',
        hint:'x = 15 − 9 = 6 cm; kraća dijagonala je d₂ = √(b² + h²)!',
        steps:['h = √(10² − 6²) = 8 cm.','P = ((15 + 9) · 8) / 2 = 96 cm².','d₂ = √(9² + 8²) = √(81 + 64) = √145 cm.'],
        rubric:'8 poena za h + 6 poena za P + 6 poena za d₂.',
        answer:'h = 8 cm,  P = 96 cm²,  d₂ = √145 cm.'
      },
      {
        level:'advanced',points:20,topic:'Koordinate i konstrukcija √n',
        prompt:'a) Izračunaj rastojanje tačaka A(−2, −3) i B(3, 9) u koordinatnom sistemu.<br>b) Opiši konstrukciju tačke √13 na brojevnoj pravoj.',
        hint:'a) Δx = 3 − (−2) = 5, Δy = 9 − (−3) = 12;  b) 13 = 3² + 2².',
        steps:['a) d(A, B) = √(5² + 12²) = √(25 + 144) = 13.','b) Na brojevnoj pravoj od 0 do 3 uzmemo katetu 3, podignemo normalu dužine 2 ⇒ hipotenuza je √13; šestarom iz 0 prenesemo udesno na pravu.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) d(A, B) = 13;  b) katete 3 i 2, šestarom iz 0.'
      }
    ]
  },

  'g7-test-stepeni':{
    title:'Završni test — Stepeni i standardni zapis (7. razred)',
    subtitle:'Pravi školski pismeni test (Grupa A i Grupa B · 100 poena · ocena 1–5): stepen sa prirodnim i celim izložiocem, pravila stepenovanja, standardni zapis i složeni izrazi.',
    durationMin:45,
    tools:'Sveska u kvadratiće i olovka (bez digitrona)',
    advice:'Pre svakog računanja proveri zagrade oko minusa, primeni pravila stepena (sabiraj/oduzimaj/množi izložioce) pre dizanja na velike brojeve, a kod standardnog zapisa proveri da važi 1 ≤ a < 10!',
    tasks:[
      {
        level:'basic',points:12,topic:'Stepen sa prirodnim izložiocem i znak',
        prompt:'Izračunaj vrednost izraza: (−2)⁴ − 2⁴ + (−3)³ + (−1)²⁰²⁶ − (−5)⁰.',
        hint:'Pazi na zagrade: (−2)⁴ = 16, dok je −2⁴ = −16, a (−5)⁰ = 1!',
        steps:['(−2)⁴ = 16;  2⁴ = 16;  (−3)³ = −27;  (−1)²⁰²⁶ = 1;  (−5)⁰ = 1.','16 − 16 + (−27) + 1 − 1 = −27.'],
        rubric:'6 poena pojedinačni stepeni + 6 poena tačan rezultat.',
        answer:'−27.'
      },
      {
        level:'basic',points:14,topic:'Pravila množenja, deljenja i stepenovanja',
        prompt:'Uprosti koristeći pravila stepena i izračunaj:<br>a) (2⁷ · 2⁴) : 2⁸;<br>b) (3²)³ : 3⁴ + 14³ : 7³.',
        hint:'a) Saberi pa oduzmi izložioce;  b) (3²)³ = 3⁶, a 14³ : 7³ = (14 : 7)³!',
        steps:['a) 2¹¹ : 2⁸ = 2³ = 8.','b) 3⁶ : 3⁴ + 2³ = 3² + 8 = 9 + 8 = 17.'],
        rubric:'6 poena za a) + 8 poena za b).',
        answer:'a) 8;  b) 17.'
      },
      {
        level:'medium',points:16,topic:'Stepen sa celim izložiocem (a⁰ i a⁻ⁿ)',
        prompt:'Izračunaj vrednost izraza:<br>a) 2⁻³ + (1/2)⁻³ − 7⁰;<br>b) (3/4)⁻² : (4/3)³ + (−2)⁻² · 12.',
        hint:'a) 2⁻³ = 1/8, (1/2)⁻³ = 8;  b) (3/4)⁻² = (4/3)²!',
        steps:['a) 1/8 + 8 − 1 = 7 1/8 (ili 7,125).','b) (4/3)² : (4/3)³ + (1/4) · 12 = (4/3)⁻¹ + 3 = 3/4 + 3 = 3,75 (ili 15/4).'],
        rubric:'7 poena za a) + 9 poena za b).',
        answer:'a) 7 1/8 (7,125);  b) 15/4 (3,75).'
      },
      {
        level:'medium',points:18,topic:'Standardni (naučni) zapis broja',
        prompt:'a) Zapiši u standardnom zapisu: 64 000 000 i 0,000048.<br>b) Izračunaj i rezultat napiši u standardnom zapisu: (4 · 10⁵) · (6 · 10⁻²) : (2 · 10⁶).',
        hint:'a) 1 ≤ a < 10;  b) grupiši (4 · 6 : 2) i stepene desetke, pa normalizuj 12 = 1,2 · 10¹!',
        steps:['a) 64 000 000 = 6,4 · 10⁷;  0,000048 = 4,8 · 10⁻⁵.','b) (24 : 2) · 10⁵⁻²⁻⁶ = 12 · 10⁻³ = 1,2 · 10⁻².'],
        rubric:'8 poena za a) + 10 poena za b).',
        answer:'a) 6,4 · 10⁷ i 4,8 · 10⁻⁵;  b) 1,2 · 10⁻².'
      },
      {
        level:'advanced',points:20,topic:'Proste osnove i izvlačenje zajedničkog stepena',
        prompt:'Izračunaj vrednost izraza:<br>a) (4⁶ · 9⁴) : (6⁶ · 2⁴);<br>b) (3¹⁰ − 3⁸) : (3⁹ + 3⁸).',
        hint:'a) Svedi sve na proste osnove 2 i 3;  b) izvuci 3⁸ u brojiocu i imeniocu!',
        steps:['a) (2¹² · 3⁸) : (2⁶ · 3⁶ · 2⁴) = (2¹² · 3⁸) : (2¹⁰ · 3⁶) = 2² · 3² = 36.','b) [3⁸ · (3² − 1)] : [3⁸ · (3 + 1)] = (9 − 1) : (3 + 1) = 8 : 4 = 2.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) 36;  b) 2.'
      },
      {
        level:'advanced',points:20,topic:'Složeni izrazi i broj cifara stepena',
        prompt:'a) Izračunaj: (2⁻¹ + 3⁻¹)⁻¹ + (5⁻¹ − 10⁻¹)⁻¹.<br>b) Koliko cifara ima broj 2¹⁴ · 5¹¹?',
        hint:'a) Prvo saberi/oduzmi razlomke u zagradama pa okreni;  b) odvoji 2³ · (2¹¹ · 5¹¹)!',
        steps:['a) (5/6)⁻¹ + (1/10)⁻¹ = 6/5 + 10 = 1,2 + 10 = 11,2 (ili 56/5).','b) 2¹⁴ · 5¹¹ = 2³ · 10¹¹ = 8 · 10¹¹ ⇒ cifra 8 i 11 nula = 12 cifara!'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) 11,2 (56/5);  b) 12 cifara.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Stepen sa prirodnim izložiocem i znak',
        prompt:'Izračunaj vrednost izraza: (−3)⁴ − 3⁴ + (−2)⁵ − (−1)²⁰²⁵ + (−8)⁰.',
        hint:'Pazi na zagrade: (−3)⁴ = 81, dok je −3⁴ = −81, a (−1)²⁰²⁵ = −1!',
        steps:['(−3)⁴ = 81;  3⁴ = 81;  (−2)⁵ = −32;  (−1)²⁰²⁵ = −1;  (−8)⁰ = 1.','81 − 81 + (−32) − (−1) + 1 = −32 + 1 + 1 = −30.'],
        rubric:'6 poena pojedinačni stepeni + 6 poena tačan rezultat.',
        answer:'−30.'
      },
      {
        level:'basic',points:14,topic:'Pravila množenja, deljenja i stepenovanja',
        prompt:'Uprosti koristeći pravila stepena i izračunaj:<br>a) (5⁸ · 5³) : 5⁹;<br>b) (2³)² : 2⁴ + 18³ : 6³.',
        hint:'a) Saberi pa oduzmi izložioce;  b) (2³)² = 2⁶, a 18³ : 6³ = (18 : 6)³!',
        steps:['a) 5¹¹ : 5⁹ = 5² = 25.','b) 2⁶ : 2⁴ + 3³ = 4 + 27 = 31.'],
        rubric:'6 poena za a) + 8 poena za b).',
        answer:'a) 25;  b) 31.'
      },
      {
        level:'medium',points:16,topic:'Stepen sa celim izložiocem (a⁰ i a⁻ⁿ)',
        prompt:'Izračunaj vrednost izraza:<br>a) 3⁻² + (1/3)⁻² − 9⁰;<br>b) (2/5)⁻² : (5/2)³ + (−3)⁻² · 18.',
        hint:'a) 3⁻² = 1/9, (1/3)⁻² = 9;  b) (2/5)⁻² = (5/2)²!',
        steps:['a) 1/9 + 9 − 1 = 8 1/9 (ili 73/9).','b) (5/2)² : (5/2)³ + (1/9) · 18 = (5/2)⁻¹ + 2 = 2/5 + 2 = 2,4 (ili 12/5).'],
        rubric:'7 poena za a) + 9 poena za b).',
        answer:'a) 8 1/9 (73/9);  b) 12/5 (2,4).'
      },
      {
        level:'medium',points:18,topic:'Standardni (naučni) zapis broja',
        prompt:'a) Zapiši u standardnom zapisu: 82 500 000 i 0,000037.<br>b) Izračunaj i rezultat napiši u standardnom zapisu: (5 · 10⁶) · (6 · 10⁻³) : (2 · 10⁷).',
        hint:'a) 1 ≤ a < 10;  b) grupiši (5 · 6 : 2) i stepene desetke, pa normalizuj 15 = 1,5 · 10¹!',
        steps:['a) 82 500 000 = 8,25 · 10⁷;  0,000037 = 3,7 · 10⁻⁵.','b) (30 : 2) · 10⁶⁻³⁻⁷ = 15 · 10⁻⁴ = 1,5 · 10⁻³.'],
        rubric:'8 poena za a) + 10 poena za b).',
        answer:'a) 8,25 · 10⁷ i 3,7 · 10⁻⁵;  b) 1,5 · 10⁻³.'
      },
      {
        level:'advanced',points:20,topic:'Proste osnove i izvlačenje zajedničkog stepena',
        prompt:'Izračunaj vrednost izraza:<br>a) (8⁴ · 9³) : (6⁶ · 2⁴);<br>b) (2¹¹ − 2⁹) : (2¹⁰ + 2⁹).',
        hint:'a) Svedi sve na proste osnove 2 i 3;  b) izvuci 2⁹ u brojiocu i imeniocu!',
        steps:['a) (2¹² · 3⁶) : (2⁶ · 3⁶ · 2⁴) = (2¹² · 3⁶) : (2¹⁰ · 3⁶) = 2² = 4.','b) [2⁹ · (2² − 1)] : [2⁹ · (2 + 1)] = (4 − 1) : (2 + 1) = 3 : 3 = 1.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) 4;  b) 1.'
      },
      {
        level:'advanced',points:20,topic:'Složeni izrazi i broj cifara stepena',
        prompt:'a) Izračunaj: (3⁻¹ + 6⁻¹)⁻¹ + (2⁻¹ − 4⁻¹)⁻¹.<br>b) Koliko cifara ima broj 4⁶ · 5⁹?',
        hint:'a) Prvo saberi/oduzmi razlomke u zagradama pa okreni;  b) 4⁶ = 2¹² = 2³ · 2⁹!',
        steps:['a) (3/6)⁻¹ + (1/4)⁻¹ = 2 + 4 = 6.','b) 4⁶ · 5⁹ = 2¹² · 5⁹ = 2³ · 10⁹ = 8 · 10⁹ ⇒ cifra 8 i 9 nula = 10 cifara!'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) 6;  b) 10 cifara.'
      }
    ]
  },

  'g7-test-mnogougao':{
    title:'Završni test — Mnogougao (7. razred)',
    subtitle:'Pravi školski pismeni test (Grupa A i Grupa B · 100 poena · ocena 1–5): dijagonale, zbir uglova, pravilni mnogouglovi, opisana i upisana kružnica, konstrukcije i površina.',
    durationMin:45,
    tools:'Sveska u kvadratiće, olovka, lenjir i šestar (bez digitrona)',
    advice:'Za svaki zadatak o pravilnom mnogouglu prvo pronađi spoljašnji/centralni ugao φ = 360°/n, a za opisani i upisani poluprečnik skiciraj karakteristični trougao (R² = r² + (a/2)²)!',
    tasks:[
      {
        level:'basic',points:12,topic:'Dijagonale i zbir uglova',
        prompt:'a) Za konveksni devetougao (n = 9) izračunaj broj dijagonala iz jednog temena d₉, ukupan broj dijagonala D₉ i zbir unutrašnjih uglova S₉.<br>b) Koji konveksan mnogougao ima zbir unutrašnjih uglova 1620°?',
        hint:'a) dₙ = n − 3, Dₙ = n(n − 3)/2, Sₙ = (n − 2) · 180°;  b) podeli sa 180° pa dodaj 2!',
        steps:['a) d₉ = 6;  D₉ = (9 · 6) / 2 = 27;  S₉ = 7 · 180° = 1260°.','b) n − 2 = 1620° : 180° = 9 ⇒ n = 11 (jedanaestougao).'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) d₉ = 6, D₉ = 27, S₉ = 1260°;  b) n = 11.'
      },
      {
        level:'basic',points:14,topic:'Obrnuti zadaci sa dijagonalama',
        prompt:'a) Koji konveksan mnogougao ima ukupno 35 dijagonala?<br>b) Koji mnogougao ima 4 puta više dijagonala nego stranica?',
        hint:'a) n(n − 3) = 70 (dva broja razlike 3);  b) n(n − 3)/2 = 4n ⇒ podeli sa n!',
        steps:['a) n(n − 3) = 70 = 10 · 7 ⇒ n = 10 (desetougao).','b) (n − 3)/2 = 4 ⇒ n − 3 = 8 ⇒ n = 11 (jedanaestougao).'],
        rubric:'7 poena za a) + 7 poena za b).',
        answer:'a) n = 10;  b) n = 11.'
      },
      {
        level:'medium',points:16,topic:'Pravilni mnogouglovi i karakteristični trougao',
        prompt:'a) Izračunaj centralni (φ₈), unutrašnji (α₈) i uglove karakterističnog trougla pravilnog osmougla.<br>b) Unutrašnji ugao pravilnog mnogougla je 5 puta veći od njegovog spoljašnjeg ugla. Odredi n.',
        hint:'a) φ₈ = 360° : 8 = 45°;  b) 5α₁ + α₁ = 180°!',
        steps:['a) φ₈ = 45°;  α₈ = 180° − 45° = 135°;  karakteristični trougao: 45°, 67,5°, 67,5°.','b) 6α₁ = 180° ⇒ α₁ = 30° ⇒ n = 360° : 30° = 12 (dvanaestougao).'],
        rubric:'8 poena za a) + 8 poena za b).',
        answer:'a) 45°, 135° (45°, 67,5°, 67,5°);  b) n = 12.'
      },
      {
        level:'medium',points:18,topic:'Opisana i upisana kružnica (R i r)',
        prompt:'a) Obim pravilnog šestougla iznosi 48 cm. Izračunaj poluprečnik opisane (R) i upisane kružnice (r).<br>b) Poluprečnik opisane kružnice kvadrata je R = 6√2 cm. Izračunaj stranicu a, upisani poluprečnik r i površinu P kvadrata.',
        hint:'a) a = 8 cm, R = a, r = (a√3)/2;  b) a = R√2, r = a/2!',
        steps:['a) a = 48 : 6 = 8 cm ⇒ R = 8 cm;  r = 4√3 cm.','b) a = 6√2 · √2 = 12 cm;  r = 6 cm;  P = 12² = 144 cm².'],
        rubric:'8 poena za a) + 10 poena za b).',
        answer:'a) R = 8 cm, r = 4√3 cm;  b) a = 12 cm, r = 6 cm, P = 144 cm².'
      },
      {
        level:'advanced',points:20,topic:'Površina pravilnog šestougla i n-ugla',
        prompt:'a) Površina pravilnog šestougla iznosi 96√3 cm². Izračunaj stranicu a, obim O i poluprečnik upisane kružnice r.<br>b) Pravilan mnogougao ima površinu P = 270 cm², a površina jednog njegovog karakterističnog trougla iznosi P△ = 27 cm². Koliko stranica ima taj mnogougao?',
        hint:'a) (3a²√3)/2 = 96√3 ⇒ a² = 64;  b) P = n · P△!',
        steps:['a) 3a²/2 = 96 ⇒ a² = 64 ⇒ a = 8 cm;  O = 48 cm;  r = 4√3 cm.','b) n = 270 : 27 = 10 (desetougao).'],
        rubric:'12 poena za a) + 8 poena za b).',
        answer:'a) a = 8 cm, O = 48 cm, r = 4√3 cm;  b) n = 10.'
      },
      {
        level:'advanced',points:20,topic:'Pitagora u mnogouglu i konstrukcija',
        prompt:'a) Pravilan mnogougao ima R = 8 cm, r = 4√3 cm i obim O = 48 cm. Odredi stranicu a, broj stranica n i površinu P tog mnogougla.<br>b) Opiši postupak konstrukcije pravilnog osmougla upisanog u kružnicu k(O, 5 cm).',
        hint:'a) Iz R² = r² + (a/2)² nađi a, pa n = O/a i P = (O · r)/2;  b) 2 normalna prečnika + simetrale pravih uglova!',
        steps:['a) a/2 = √(64 − 48) = 4 cm ⇒ a = 8 cm ⇒ n = 48 : 8 = 6 (šestougao);  P = (48 · 4√3) / 2 = 96√3 cm².','b) Nacrtamo k(O, 5 cm), dva normalna prečnika AC ⊥ BD (kvadrat), pa simetrale dva susedna prava ugla kroz O do preseka sa kružnicom; spojimo 8 tačaka!'],
        rubric:'12 poena za a) + 8 poena za b).',
        answer:'a) a = 8 cm, n = 6, P = 96√3 cm²;  b) dva normalna prečnika + dve simetrale pravih uglova.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Dijagonale i zbir uglova',
        prompt:'a) Za konveksni desetougao (n = 10) izračunaj broj dijagonala iz jednog temena d₁₀, ukupan broj dijagonala D₁₀ i zbir unutrašnjih uglova S₁₀.<br>b) Koji konveksan mnogougao ima zbir unutrašnjih uglova 1980°?',
        hint:'a) dₙ = n − 3, Dₙ = n(n − 3)/2, Sₙ = (n − 2) · 180°;  b) podeli sa 180° pa dodaj 2!',
        steps:['a) d₁₀ = 7;  D₁₀ = (10 · 7) / 2 = 35;  S₁₀ = 8 · 180° = 1440°.','b) n − 2 = 1980° : 180° = 11 ⇒ n = 13 (trinaestougao).'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) d₁₀ = 7, D₁₀ = 35, S₁₀ = 1440°;  b) n = 13.'
      },
      {
        level:'basic',points:14,topic:'Obrnuti zadaci sa dijagonalama',
        prompt:'a) Koji konveksan mnogougao ima ukupno 27 dijagonala?<br>b) Koji konveksan mnogougao ima 2 puta više dijagonala nego stranica?',
        hint:'a) n(n − 3) = 54 (dva broja razlike 3);  b) n(n − 3)/2 = 2n ⇒ podeli sa n!',
        steps:['a) n(n − 3) = 54 = 9 · 6 ⇒ n = 9 (devetougao).','b) (n − 3)/2 = 2 ⇒ n − 3 = 4 ⇒ n = 7 (sedmougao).'],
        rubric:'7 poena za a) + 7 poena za b).',
        answer:'a) n = 9;  b) n = 7.'
      },
      {
        level:'medium',points:16,topic:'Pravilni mnogouglovi i karakteristični trougao',
        prompt:'a) Izračunaj centralni (φ₁₀), unutrašnji (α₁₀) i uglove karakterističnog trougla pravilnog desetougla.<br>b) Unutrašnji ugao pravilnog mnogougla je 3 puta veći od njegovog spoljašnjeg ugla. Odredi n.',
        hint:'a) φ₁₀ = 360° : 10 = 36°;  b) 3α₁ + α₁ = 180°!',
        steps:['a) φ₁₀ = 36°;  α₁₀ = 180° − 36° = 144°;  karakteristični trougao: 36°, 72°, 72°.','b) 4α₁ = 180° ⇒ α₁ = 45° ⇒ n = 360° : 45° = 8 (osmougao).'],
        rubric:'8 poena za a) + 8 poena za b).',
        answer:'a) 36°, 144° (36°, 72°, 72°);  b) n = 8.'
      },
      {
        level:'medium',points:18,topic:'Opisana i upisana kružnica (R i r)',
        prompt:'a) Obim pravilnog šestougla iznosi 60 cm. Izračunaj poluprečnik opisane (R) i upisane kružnice (r).<br>b) Poluprečnik upisane kružnice jednakostraničnog trougla je r = 4 cm. Izračunaj R, visinu h i stranicu a trougla.',
        hint:'a) a = 10 cm, R = a, r = (a√3)/2;  b) R = 2r, h = 3r, a = (2h)/√3!',
        steps:['a) a = 60 : 6 = 10 cm ⇒ R = 10 cm;  r = 5√3 cm.','b) R = 8 cm;  h = 12 cm;  a = 24 / √3 = 8√3 cm.'],
        rubric:'8 poena za a) + 10 poena za b).',
        answer:'a) R = 10 cm, r = 5√3 cm;  b) R = 8 cm, h = 12 cm, a = 8√3 cm.'
      },
      {
        level:'advanced',points:20,topic:'Površina pravilnog šestougla i n-ugla',
        prompt:'a) Površina pravilnog šestougla iznosi 54√3 cm². Izračunaj stranicu a, obim O i poluprečnik upisane kružnice r.<br>b) Pravilan mnogougao ima površinu P = 168 cm², a površina jednog njegovog karakterističnog trougla iznosi P△ = 21 cm². Koliko stranica ima taj mnogougao?',
        hint:'a) (3a²√3)/2 = 54√3 ⇒ a² = 36;  b) P = n · P△!',
        steps:['a) 3a²/2 = 54 ⇒ a² = 36 ⇒ a = 6 cm;  O = 36 cm;  r = 3√3 cm.','b) n = 168 : 21 = 8 (osmougao).'],
        rubric:'12 poena za a) + 8 poena za b).',
        answer:'a) a = 6 cm, O = 36 cm, r = 3√3 cm;  b) n = 8.'
      },
      {
        level:'advanced',points:20,topic:'Pitagora u mnogouglu i konstrukcija',
        prompt:'a) Pravilan mnogougao ima R = 10 cm, r = 5√3 cm i obim O = 60 cm. Odredi stranicu a, broj stranica n i površinu P tog mnogougla.<br>b) Opiši postupak konstrukcije pravilnog dvanaestougla upisanog u kružnicu k(O, 6 cm).',
        hint:'a) Iz R² = r² + (a/2)² nađi a, pa n = O/a i P = (O · r)/2;  b) 6-ugao otvorom R + simetrale 3 susedna centralna ugla kroz O!',
        steps:['a) a/2 = √(100 − 75) = 5 cm ⇒ a = 10 cm ⇒ n = 60 : 10 = 6 (šestougao);  P = (60 · 5√3) / 2 = 150√3 cm².','b) Nacrtamo k(O, 6 cm), otvorom 6 cm obeležimo 6 temena šestougla, pa konstruišemo simetrale 3 susedna centralna ugla od 60° kroz O do preseka sa kružnicom; spojimo svih 12 tačaka!'],
        rubric:'12 poena za a) + 8 poena za b).',
        answer:'a) a = 10 cm, n = 6, P = 150√3 cm²;  b) 6-ugao otvorom R + simetrale 3 susedna ugla od 60° kroz O.'
      }
    ]
  },

  'g7-test-polinomi':{
    title:'Završni test — Celi algebarski izrazi i polinomi (7. razred)',
    subtitle:'Pravi školski pismeni test (Grupa A i Grupa B · 100 poena · ocena 1–5): algebarski izrazi, monomi, sabiranje, oduzimanje i množenje polinoma, kvadrat binoma, razlika kvadrata i rastavljanje na činioce.',
    durationMin:45,
    tools:'Sveska u kvadratiće i olovka (bez digitrona)',
    advice:'Kod zamene negativnih brojeva UVEK piši zagrade, minus ispred zagrade ili proizvoda prvo zadrži u zagradi, kod (a ± b)² ne zaboravi 2ab, a kod rastavljanja na činioce UVEK prvo proveri zajednički činilac!',
    tasks:[
      {
        level:'basic',points:12,topic:'Algebarski izrazi i monomi',
        prompt:'a) Izračunaj brojevnu vrednost izraza A(x) = 2x² − 3x + 5 za x = −2.<br>b) Pomnoži i stepenuj monome: (−3x²y) · (2xy³) i (−2ab²)³.',
        hint:'a) Zameni x = (−2) u zagradama;  b) saberi izložioce pri množenju, a pomnoži ih pri stepenovanju!',
        steps:['a) A(−2) = 2·(−2)² − 3·(−2) + 5 = 2·4 + 6 + 5 = 19.','b) (−3x²y)·(2xy³) = −6x³y⁴;  (−2ab²)³ = −8a³b⁶.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) 19;  b) −6x³y⁴ i −8a³b⁶.'
      },
      {
        level:'basic',points:14,topic:'Sabiranje i oduzimanje polinoma',
        prompt:'Dati su polinomi P(x) = 4x² − 3x + 2 i Q(x) = 2x² + 5x − 6. Izračunaj P(x) + Q(x) i P(x) − Q(x), pa odredi stepen dobijenih polinoma.',
        hint:'Kod P(x) − Q(x) stavi Q(x) u zagradu i promeni sve znake unutar nje!',
        steps:['P(x) + Q(x) = (4x² + 2x²) + (−3x + 5x) + (2 − 6) = 6x² + 2x − 4 (stepen 2).','P(x) − Q(x) = 4x² − 3x + 2 − 2x² − 5x + 6 = 2x² − 8x + 8 (stepen 2).'],
        rubric:'7 poena za zbir + 7 poena za razliku i stepene.',
        answer:'P + Q = 6x² + 2x − 4 (stepen 2);  P − Q = 2x² − 8x + 8 (stepen 2).'
      },
      {
        level:'medium',points:16,topic:'Množenje polinoma',
        prompt:'Pomnoži i sredi algebarski izraz: (2x − 3)(x + 4) − 2x(x − 1).',
        hint:'Prvo pomnoži svaki sa svakim u prvom proizvodu, a pazi na −2x · (−1) = +2x!',
        steps:['(2x − 3)(x + 4) = 2x² + 8x − 3x − 12 = 2x² + 5x − 12.','−2x(x − 1) = −2x² + 2x ⇒ (2x² − 2x²) + (5x + 2x) − 12 = 7x − 12.'],
        rubric:'8 poena za prvi proizvod + 8 poena za drugi i sređivanje.',
        answer:'7x − 12.'
      },
      {
        level:'medium',points:18,topic:'Kvadrat binoma i razlika kvadrata',
        prompt:'Uprosti izraz i pokaži da njegova vrednost ne zavisi od x: (3x − 2)² − (3x − 1)(3x + 1) + 12x.',
        hint:'(3x − 2)² = 9x² − 12x + 4;  (3x − 1)(3x + 1) = 9x² − 1 — drži u zagradi zbog minusa!',
        steps:['(9x² − 12x + 4) − (9x² − 1) + 12x = 9x² − 12x + 4 − 9x² + 1 + 12x.','Članovi sa x² i x se potiru ⇒ ostaje 4 + 1 = 5 (ne zavisi od x).'],
        rubric:'8 poena za kvadrat binoma + 6 poena za razliku kvadrata + 4 poena za sređivanje.',
        answer:'5 (ne zavisi od x).'
      },
      {
        level:'advanced',points:20,topic:'Rastavljanje polinoma na činioce',
        prompt:'Rastavi potpuno na činioce:<br>a) 12x³ − 18x² + 30x;   b) 3a² − 27;<br>c) x² − 10x + 25;   d) ax − ay + 2x − 2y.',
        hint:'a) Izvuci NZD = 6x;  b) izvuci 3 pa razlika kvadrata;  c) kvadrat binoma;  d) grupisanje!',
        steps:['a) 6x(2x² − 3x + 5).  b) 3(a² − 9) = 3(a − 3)(a + 3).','c) (x − 5)².  d) a(x − y) + 2(x − y) = (x − y)(a + 2).'],
        rubric:'Po 5 poena za svaki tačno rastavljen podzadatak (a–d).',
        answer:'a) 6x(2x²−3x+5);  b) 3(a−3)(a+3);  c) (x−5)²;  d) (x−y)(a+2).'
      },
      {
        level:'advanced',points:20,topic:'Jednačine sa polinomima i rastavljanje',
        prompt:'a) Reši jednačinu: (x + 4)² − (x − 2)(x + 2) = 36.<br>b) Rastavljanjem na činioce reši jednačinu u skupu R: x³ − 16x = 0.',
        hint:'a) Razvij oba dela — x² se potire;  b) izvuci x, pa primeni razliku kvadrata!',
        steps:['a) (x² + 8x + 16) − (x² − 4) = 36 ⇒ 8x + 20 = 36 ⇒ 8x = 16 ⇒ x = 2.','b) x(x² − 16) = 0 ⇒ x(x − 4)(x + 4) = 0 ⇒ x ∈ {−4, 0, 4}.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) x = 2;  b) x ∈ {−4, 0, 4}.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Algebarski izrazi i monomi',
        prompt:'a) Izračunaj brojevnu vrednost izraza B(x) = 3x² − 2x − 4 za x = −2.<br>b) Pomnoži i stepenuj monome: (−4x³y) · (2xy²) i (−3a²b)³.',
        hint:'a) Zameni x = (−2) u zagradama;  b) saberi izložioce pri množenju, a pomnoži ih pri stepenovanju!',
        steps:['a) B(−2) = 3·(−2)² − 2·(−2) − 4 = 12 + 4 − 4 = 12.','b) (−4x³y)·(2xy²) = −8x⁴y³;  (−3a²b)³ = −27a⁶b³.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) 12;  b) −8x⁴y³ i −27a⁶b³.'
      },
      {
        level:'basic',points:14,topic:'Sabiranje i oduzimanje polinoma',
        prompt:'Dati su polinomi P(x) = 5x² − 4x + 1 i Q(x) = 3x² + 2x − 5. Izračunaj P(x) + Q(x) i P(x) − Q(x), pa odredi stepen dobijenih polinoma.',
        hint:'Kod P(x) − Q(x) stavi Q(x) u zagradu i promeni sve znake unutar nje!',
        steps:['P(x) + Q(x) = 8x² − 2x − 4 (stepen 2).','P(x) − Q(x) = 5x² − 4x + 1 − 3x² − 2x + 5 = 2x² − 6x + 6 (stepen 2).'],
        rubric:'7 poena za zbir + 7 poena za razliku i stepene.',
        answer:'P + Q = 8x² − 2x − 4 (stepen 2);  P − Q = 2x² − 6x + 6 (stepen 2).'
      },
      {
        level:'medium',points:16,topic:'Množenje polinoma',
        prompt:'Pomnoži i sredi algebarski izraz: (3x − 2)(x + 5) − 3x(x + 1).',
        hint:'Prvo pomnoži svaki sa svakim u prvom proizvodu, pa oduzmi 3x² + 3x!',
        steps:['(3x − 2)(x + 5) = 3x² + 15x − 2x − 10 = 3x² + 13x − 10.','3x² + 13x − 10 − 3x² − 3x = 10x − 10.'],
        rubric:'8 poena za prvi proizvod + 8 poena za drugi i sređivanje.',
        answer:'10x − 10.'
      },
      {
        level:'medium',points:18,topic:'Kvadrat binoma i razlika kvadrata',
        prompt:'Uprosti izraz i pokaži da njegova vrednost ne zavisi od x: (2x + 3)² − (2x − 5)(2x + 5) − 12x.',
        hint:'(2x + 3)² = 4x² + 12x + 9;  (2x − 5)(2x + 5) = 4x² − 25 — drži u zagradi zbog minusa!',
        steps:['(4x² + 12x + 9) − (4x² − 25) − 12x = 4x² + 12x + 9 − 4x² + 25 − 12x.','Članovi sa x² i x se potiru ⇒ ostaje 9 + 25 = 34 (ne zavisi od x).'],
        rubric:'8 poena za kvadrat binoma + 6 poena za razliku kvadrata + 4 poena za sređivanje.',
        answer:'34 (ne zavisi od x).'
      },
      {
        level:'advanced',points:20,topic:'Rastavljanje polinoma na činioce',
        prompt:'Rastavi potpuno na činioce:<br>a) 15x³ − 10x² + 25x;   b) 2a² − 32;<br>c) x² + 12x + 36;   d) bx + by − 3x − 3y.',
        hint:'a) Izvuci NZD = 5x;  b) izvuci 2 pa razlika kvadrata;  c) kvadrat binoma;  d) grupisanje!',
        steps:['a) 5x(3x² − 2x + 5).  b) 2(a² − 16) = 2(a − 4)(a + 4).','c) (x + 6)².  d) b(x + y) − 3(x + y) = (x + y)(b − 3).'],
        rubric:'Po 5 poena za svaki tačno rastavljen podzadatak (a–d).',
        answer:'a) 5x(3x²−2x+5);  b) 2(a−4)(a+4);  c) (x+6)²;  d) (x+y)(b−3).'
      },
      {
        level:'advanced',points:20,topic:'Jednačine sa polinomima i rastavljanje',
        prompt:'a) Reši jednačinu: (x − 5)² − (x − 3)(x + 3) = 4.<br>b) Rastavljanjem na činioce reši jednačinu u skupu R: x³ − 25x = 0.',
        hint:'a) Razvij oba dela — x² se potire;  b) izvuci x, pa primeni razliku kvadrata!',
        steps:['a) (x² − 10x + 25) − (x² − 9) = 4 ⇒ −10x + 34 = 4 ⇒ −10x = −30 ⇒ x = 3.','b) x(x² − 25) = 0 ⇒ x(x − 5)(x + 5) = 0 ⇒ x ∈ {−5, 0, 5}.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) x = 3;  b) x ∈ {−5, 0, 5}.'
      }
    ]
  },

  'g7-test-krug-podaci':{
    title:'Završni test — Krug, rotacija i obrada podataka (7. razred)',
    subtitle:'Pravi školski pismeni test (Grupa A i Grupa B · 100 poena · ocena 1–5): kružnica i tangenta, centralni i periferijski ugao, obim i površina kruga, isečak i prsten, rotacija i statistika.',
    durationMin:45,
    tools:'Sveska u kvadratiće, olovka, lenjir i šestar (bez digitrona)',
    advice:'U zadacima o krugu tačne rezultate ostavljaj sa π (osim kad je traženo π ≈ 3,14), za tangente koristi OT ⊥ t, za medijanu UVEK prvo poređaj niz, a za kružni dijagram pamti da je 1% = 3,6°!',
    tasks:[
      {
        level:'basic',points:12,topic:'Tangenta, tetiva i centralni/periferijski ugao',
        prompt:'a) Iz tačke M na rastojanju 10 cm od centra kružnice poluprečnika r = 6 cm povučena je tangenta MT. Izračunaj dužinu |MT|.<br>b) Zbir centralnog i odgovarajućeg periferijskog ugla nad lukom AB iznosi 150°. Odredi oba ugla.',
        hint:'a) OT ⊥ MT ⇒ |MT| = √(10² − 6²);  b) α = 2β ⇒ 3β = 150°!',
        steps:['a) |MT| = √(100 − 36) = √64 = 8 cm.','b) 2β + β = 150° ⇒ β = 50°;  α = 100°.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) |MT| = 8 cm;  b) β = 50°, α = 100°.'
      },
      {
        level:'basic',points:14,topic:'Obim i površina kruga',
        prompt:'a) Obim kruga iznosi O = 16π cm. Izračunaj njegov poluprečnik r i površinu P.<br>b) Izračunaj dužinu kružnog luka kružnice poluprečnika r = 12 cm za centralni ugao α = 60°.',
        hint:'a) 2rπ = 16π ⇒ r = 8 cm;  b) l = (r · π · α) / 180°!',
        steps:['a) r = 8 cm ⇒ P = 8²π = 64π cm².','b) l = (12 · π · 60°) / 180° = 4π cm.'],
        rubric:'7 poena za a) + 7 poena za b).',
        answer:'a) r = 8 cm, P = 64π cm²;  b) l = 4π cm.'
      },
      {
        level:'medium',points:16,topic:'Kružni isečak i kružni prsten',
        prompt:'a) Izračunaj površinu Pᵢ i obim Oᵢ kružnog isečka poluprečnika r = 12 cm i ugla α = 75°.<br>b) Izračunaj površinu kružnog prstena poluprečnika R = 10 cm i r = 6 cm.',
        hint:'a) Pᵢ = (r²πα)/360°, l = (rπα)/180°, Oᵢ = 2r + l;  b) Pₚ = (R² − r²)π!',
        steps:['a) Pᵢ = (144π · 75)/360 = 30π cm²;  l = 5π cm ⇒ Oᵢ = (24 + 5π) cm.','b) Pₚ = (100 − 36)π = 64π cm².'],
        rubric:'10 poena za a) + 6 poena za b).',
        answer:'a) Pᵢ = 30π cm², Oᵢ = (24 + 5π) cm;  b) Pₚ = 64π cm².'
      },
      {
        level:'medium',points:18,topic:'Rotacija u koordinatnom sistemu',
        prompt:'Date su tačke A(3, 1) i B(3, 5). Odredi koordinate slika A′ i B′ pri rotaciji R(O, +90°) oko O(0, 0), kao i koordinate A″ pri rotaciji tačke A za 180° oko O.',
        hint:'+90°: (x, y) → (−y, x);  180°: (x, y) → (−x, −y)!',
        steps:['R(O, +90°): A′(−1, 3), B′(−5, 3).','R(O, 180°): A″(−3, −1). Provera dužine: |A′B′| = |AB| = 4 ✓.'],
        rubric:'12 poena za A′ i B′ + 6 poena za A″.',
        answer:'A′(−1, 3), B′(−5, 3),  A″(−3, −1).'
      },
      {
        level:'advanced',points:20,topic:'Prosek, medijana, mod i tabela frekvencija',
        prompt:'Na kontrolnom zadatku u odeljenju od 20 učenika dobijene su ocene: 2 (2 učenika), 3 (4 učenika), 4 (8 učenika) i 5 (6 učenika).<br>a) Odredi prosek x̄, mod Mo i medijanu Me.<br>b) Izračunaj procenat i ugao sektora na kružnom dijagramu za ocenu 4.',
        hint:'a) N = 20, Me je prosek 10. i 11. ocene;  b) 1 učenik = 5% = 18°!',
        steps:['a) x̄ = (4 + 12 + 32 + 30) : 20 = 78 : 20 = 3,9;  Mo = 4;  kumulativno 2(1–2), 3(3–6), 4(7–14) ⇒ Me = 4.','b) Ocena 4: (8/20)·100% = 40%;  ugao = (8/20)·360° = 144°.'],
        rubric:'12 poena za a) + 8 poena za b).',
        answer:'a) x̄ = 3,9, Mo = 4, Me = 4;  b) 40% i 144°.'
      },
      {
        level:'advanced',points:20,topic:'Složena geometrija kruga',
        prompt:'a) U kvadrat stranice a = 8 cm upisan je krug. Izračunaj površinu dela kvadrata izvan kruga (tačno preko π).<br>b) Tetiva većeg od dva koncentrična kruga dužine 12 cm dodiruje manji krug. Izračunaj površinu kružnog prstena.',
        hint:'a) r = a/2 = 4 cm ⇒ P_kv − P_kr;  b) R² − r² = (a/2)² = 6²!',
        steps:['a) P = 8² − 4²π = (64 − 16π) cm².','b) a/2 = 6 cm ⇒ R² − r² = 36 ⇒ Pₚ = 36π cm².'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) (64 − 16π) cm²;  b) 36π cm².'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Tangenta, tetiva i centralni/periferijski ugao',
        prompt:'a) Iz tačke M na rastojanju 13 cm od centra kružnice poluprečnika r = 5 cm povučena je tangenta MT. Izračunaj dužinu |MT|.<br>b) Zbir centralnog i odgovarajućeg periferijskog ugla nad lukom AB iznosi 162°. Odredi oba ugla.',
        hint:'a) OT ⊥ MT ⇒ |MT| = √(13² − 5²);  b) α = 2β ⇒ 3β = 162°!',
        steps:['a) |MT| = √(169 − 25) = √144 = 12 cm.','b) 3β = 162° ⇒ β = 54°;  α = 108°.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) |MT| = 12 cm;  b) β = 54°, α = 108°.'
      },
      {
        level:'basic',points:14,topic:'Obim i površina kruga',
        prompt:'a) Površina kruga iznosi P = 81π cm². Izračunaj njegov poluprečnik r i obim O.<br>b) Izračunaj dužinu kružnog luka kružnice poluprečnika r = 15 cm za centralni ugao α = 72°.',
        hint:'a) r = √81 = 9 cm;  b) l = (r · π · α) / 180°!',
        steps:['a) r = 9 cm ⇒ O = 18π cm.','b) l = (15 · π · 72°) / 180° = 6π cm.'],
        rubric:'7 poena za a) + 7 poena za b).',
        answer:'a) r = 9 cm, O = 18π cm;  b) l = 6π cm.'
      },
      {
        level:'medium',points:16,topic:'Kružni isečak i kružni prsten',
        prompt:'a) Izračunaj površinu Pᵢ i obim Oᵢ kružnog isečka poluprečnika r = 6 cm i ugla α = 120°.<br>b) Izračunaj površinu kružnog prstena poluprečnika R = 9 cm i r = 5 cm.',
        hint:'a) 120°/360° = 1/3;  b) Pₚ = (R² − r²)π!',
        steps:['a) Pᵢ = 36π / 3 = 12π cm²;  l = 4π cm ⇒ Oᵢ = (12 + 4π) cm.','b) Pₚ = (81 − 25)π = 56π cm².'],
        rubric:'10 poena za a) + 6 poena za b).',
        answer:'a) Pᵢ = 12π cm², Oᵢ = (12 + 4π) cm;  b) Pₚ = 56π cm².'
      },
      {
        level:'medium',points:18,topic:'Rotacija u koordinatnom sistemu',
        prompt:'Date su tačke A(2, 4) i B(6, 4). Odredi koordinate slika A′ i B′ pri rotaciji R(O, −90°) oko O(0, 0), kao i koordinate A″ pri rotaciji tačke A za 180° oko O.',
        hint:'−90°: (x, y) → (y, −x);  180°: (x, y) → (−x, −y)!',
        steps:['R(O, −90°): A′(4, −2), B′(4, −6).','R(O, 180°): A″(−2, −4). Provera dužine: |A′B′| = |AB| = 4 ✓.'],
        rubric:'12 poena za A′ i B′ + 6 poena za A″.',
        answer:'A′(4, −2), B′(4, −6),  A″(−2, −4).'
      },
      {
        level:'advanced',points:20,topic:'Prosek, medijana, mod i tabela frekvencija',
        prompt:'Na kontrolnom zadatku u odeljenju od 25 učenika dobijene su ocene: 1 (2 učenika), 2 (4 učenika), 3 (6 učenika), 4 (8 učenika) i 5 (5 učenika).<br>a) Odredi prosek x̄, mod Mo i medijanu Me.<br>b) Izračunaj procenat i ugao sektora na kružnom dijagramu za ocenu 5.',
        hint:'a) N = 25, Me je 13. ocena u uređenom nizu;  b) 5/25 = 20%!',
        steps:['a) x̄ = (2 + 8 + 18 + 32 + 25) : 25 = 85 : 25 = 3,4;  Mo = 4;  13. učenik ima 4 ⇒ Me = 4.','b) Ocena 5: (5/25)·100% = 20%;  ugao = 20 · 3,6° = 72°.'],
        rubric:'12 poena za a) + 8 poena za b).',
        answer:'a) x̄ = 3,4, Mo = 4, Me = 4;  b) 20% i 72°.'
      },
      {
        level:'advanced',points:20,topic:'Složena geometrija kruga',
        prompt:'a) U kvadrat stranice a = 10 cm upisan je krug. Izračunaj površinu dela kvadrata izvan kruga (tačno preko π).<br>b) Tetiva većeg od dva koncentrična kruga dužine 16 cm dodiruje manji krug. Izračunaj površinu kružnog prstena.',
        hint:'a) r = a/2 = 5 cm ⇒ P_kv − P_kr;  b) R² − r² = (a/2)² = 8²!',
        steps:['a) P = 10² − 5²π = (100 − 25π) cm².','b) a/2 = 8 cm ⇒ R² − r² = 64 ⇒ Pₚ = 64π cm².'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) (100 − 25π) cm²;  b) 64π cm².'
      }
    ]
  }
});

/* Priprema za 1. pismeni zadatak — 7. razred (Realni brojevi + Pitagorina teorema) */
register({
  'g7-priprema-pismeni-1':{
    richMode:true,
    summary:'Kompletna priprema za 1. školski pismeni zadatak u 7. razredu: Realni brojevi, kvadratni koren, racionalisanje, jednačine x² = a i √x = a, i Pitagorina teorema sa primenama!',
    realLife:'Prvi pismeni spaja dve najveće celine prvog polugodišta 7. razreda — računanje sa korenima i geometriju Pitagorine teoreme. Ko savlada ovih 6 tipova zadataka, na kontrolni izlazi sa punim samopouzdanjem!',
    goals:[
      'Da bez greške rešavaš izraze sa kvadratnim korenima, delimičnim korenovanjem i racionalisanjem',
      'Da nepogrešivo primeniš Pitagorinu teoremu na pravougaonik, kvadrat, trougao, romb, trapez i koordinate',
      'Da izbegneš najčešće zamke 1. pismenog (znak kod √(a²), oba rešenja kod x² = a i polovine dijagonala/osnovica)'
    ],
    keyIdea:'Šest stubova 1. pismenog u 7. razredu: (1) skupovi Q/I i upoređivanje, (2) izraz sa korenima i racionalisanjem, (3) jednačina x² = a / √x = a, (4) kvadrat/pravougaonik ili trougao, (5) romb ili trapez, (6) rastojanje u koordinatama ili konstrukcija √n!',
    formula:'√(a²) = |a|   |   a/√b = (a√b)/b   |   c² = a² + b²   |   d_kv = a√2   |   h_jt = (a√3)/2   |   d(A,B) = √(Δx² + Δy²)',
    keyFacts:[
      'U izrazima sa korenima PRVO izvuci najveći kvadrat ispred korena i racionališi razlomke, pa tek onda sabiraj slične!',
      'Kod x² = a (a > 0) OBAVEZNO zapiši OBA rešenja (+√a i −√a); kod √x = −k odmah napiši S = ∅!',
      'U geometriji uvek nacrtaj skicu i proveri polovine: u jednakokrakom a/2, u rombu d₁/2 i d₂/2, u jednakokrakom trapezu (a − b)/2!',
      'Kod koordinata stavi negativne brojeve u zagrade pri oduzimanju: 5 − (−3) = 8!'
    ],
    visualTitle:'Mapa 1. pismenog zadatka (Realni brojevi + Pitagora)',
    visualLead:'Četiri glavne strategije za maksimalnih 100 poena:',
    cases:[
      {label:'Koreni i racionalisanje',rule:'Izvuci kvadrat ispred √, racionališi imenilac, saberi slične.',example:'10/√2 + √18 − √8 = 5√2 + 3√2 − 2√2 = 6√2'},
      {label:'Jednačine u R',rule:'Odvoji kvadrat ili koren; proveri znak desne strane!',example:'(x − 2)² = 16 ⇒ x ∈ {−2, 6}'},
      {label:'Trougao i romb',rule:'Jednakostranični: h = a√3/2; Romb: a² = (d₁/2)² + (d₂/2)².',example:'d₁ = 16, d₂ = 12 ⇒ a = 10, h = 9,6'},
      {label:'Trapez i koordinate',rule:'Pravougli x = a − b; Jednakokraki x = (a − b)/2; d = √(Δx² + Δy²).',example:'A(−1, 2), B(5, −6) ⇒ d = √(36 + 64) = 10'}
    ],
    strategy:[
      'Uradi prvo zadatke iz računanja korena i Pitagorinih trojki — brzo donose sigurne poene.',
      'Kod svakog geometrijskog zadatka nacrtaj skicu sa označenim pravim uglom (90°) i poznatim merama.',
      'Pazi da kod jednakostraničnog trougla, romba i trapeza ne pomešaš cele dužine sa polovinama.',
      'Poslednjih 5 minuta proveri: sva ± rešenja kod x² = a, racionalisanje imenioca i jedinice (cm vs cm²)!'
    ],
    checkTip:'Brza provera pred predaju: da li je ijedan koren ostao u imeniocu ili neuprošćen (npr. √18 umesto 3√2)? Ako jeste — uprosti ga!',
    pitfall:'Najčešći gubitak poena na 1. pismenom: √(a + b) razdvojeno kao √a + √b, zaboravljeno negativno rešenje kod x² = a, i korišćenje cele dijagonale umesto d/2 u rombu!',
    wrongRight:[
      {wrong:'√(36 + 64) = 6 + 8 = 14',right:'√(36 + 64) = √100 = 10',why:'Koren se NIKAD ne razdvaja na sabirke — prvo saberi pod korenom!'},
      {wrong:'Romb d₁ = 16, d₂ = 12 ⇒ a = √(16² + 12²) = 20',right:'d₁/2 = 8, d₂/2 = 6 ⇒ a = √(8² + 6²) = 10!',why:'Dijagonale romba se polove, pa su katete 8 i 6, a ne 16 i 12!'}
    ],
    quickChecks:[
      {q:'Uprosti: 6 / √3 + √12.',a:'2√3 + 2√3 = 4√3.'},
      {q:'Kolika je dijagonala kvadrata površine 32 cm²?',a:'d² = 2P = 64 ⇒ d = 8 cm.'}
    ],
    remember:'Uprosti i racionališi korene + skica sa 90° + polovine (a/2, d/2, (a−b)/2) + oba rešenja za x² = a = 5 na 1. pismenom!',
    examples:[
      {
        title:'Tip 1: Izraz sa korenima i racionalisanjem (Osnovni/Srednji)',
        statement:'Izračunaj i uprosti: 12 / √3 + √75 − 2√27 + √((−4)²).',
        steps:[
          '12 / √3 = (12√3) / 3 = 4√3.',
          '√75 = 5√3;  2√27 = 2 · 3√3 = 6√3;  √((−4)²) = 4.',
          'Ukupno: (4 + 5 − 6)√3 + 4 = 3√3 + 4.'
        ],
        answer:'3√3 + 4.'
      },
      {
        title:'Tip 2: Romb — druga dijagonala, površina i visina (Srednji)',
        statement:'Obim romba iznosi 52 cm, a jedna njegova dijagonala 10 cm. Izračunaj drugu dijagonalu d₂, površinu P i visinu h.',
        steps:[
          'a = 52 : 4 = 13 cm;  d₁/2 = 5 cm.',
          'd₂/2 = √(13² − 5²) = √144 = 12 cm ⇒ d₂ = 24 cm.',
          'P = (10 · 24) / 2 = 120 cm² ⇒ h = 120 / 13 cm.'
        ],
        answer:'d₂ = 24 cm,  P = 120 cm²,  h = 120/13 cm.'
      },
      {
        title:'Tip 3: Jednakokraki trapez + koordinate (Napredni)',
        statement:'a) Jednakokraki trapez ima osnovice 20 cm i 8 cm, a krak 10 cm. Nađi površinu.  b) Izračunaj rastojanje tačaka A(−4, 1) i B(4, 16).',
        steps:[
          'a) x = (20 − 8)/2 = 6 cm ⇒ h = √(10² − 6²) = 8 cm ⇒ P = ((20 + 8) · 8)/2 = 112 cm².',
          'b) Δx = 4 − (−4) = 8;  Δy = 16 − 1 = 15 ⇒ d(A, B) = √(8² + 15²) = √289 = 17.'
        ],
        answer:'a) P = 112 cm²;  b) d(A, B) = 17.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: √(2 1/4) + √((−7)²) − √(9 · 0,04) · 5.',hint:'2 1/4 = 9/4;  √(9 · 0,04) = 3 · 0,2 = 0,6.',steps:['1,5 + 7 − 0,6 · 5 = 8,5 − 3 = 5,5.'],answer:'5,5 (ili 11/2).'},
      {level:'basic',prompt:'Uprosti: 8 / √2 + √50 − √32.',hint:'Svi članovi svode se na √2!',steps:['4√2 + 5√2 − 4√2 = 5√2.'],answer:'5√2.'},
      {level:'medium',prompt:'Reši jednačine u R: a) (x + 1)² = 49;  b) 2 · √(x − 3) = 10.',hint:'U a) oba rešenja (±7); u b) podeli sa 2 pa kvadriraj.',steps:['a) x + 1 = ±7 ⇒ x ∈ {−8, 6}.','b) √(x − 3) = 5 ⇒ x − 3 = 25 ⇒ x = 28.'],answer:'a) x ∈ {−8, 6};  b) x = 28.'},
      {level:'medium',prompt:'Stranice pravougaonika odnose se kao 3 : 4, a dijagonala je 25 cm. Izračunaj obim i površinu pravougaonika.',hint:'3k, 4k ⇒ d = 5k = 25 ⇒ k = 5!',steps:['a = 15 cm, b = 20 cm ⇒ O = 70 cm, P = 300 cm².'],answer:'O = 70 cm,  P = 300 cm².'},
      {level:'advanced',prompt:'Površina jednakostraničnog trougla je 36√3 cm². Izračunaj visinu h, obim O i poluprečnik opisane kružnice R.',hint:'a²/4 = 36 ⇒ a = 12 cm;  R = (2/3) · h.',steps:['a = 12 cm ⇒ O = 36 cm;  h = 6√3 cm;  R = 4√3 cm.'],answer:'h = 6√3 cm,  O = 36 cm,  R = 4√3 cm.'},
      {level:'advanced',prompt:'Pravougli trapez ima osnovice 17 cm i 9 cm i visinu 15 cm. Izračunaj kosi krak c, obim O i površinu P trapeza.',hint:'x = 17 − 9 = 8 cm ⇒ trojka (8, 15, 17)!',steps:['c = √(15² + 8²) = 17 cm.','O = 17 + 9 + 15 + 17 = 58 cm;  P = ((17 + 9)·15)/2 = 195 cm².'],answer:'c = 17 cm,  O = 58 cm,  P = 195 cm².'}
    ]
  },

  /* Priprema za 2. pismeni zadatak — 7. razred (Stepeni i standardni zapis + Mnogougao) */
  'g7-priprema-pismeni-2':{
    richMode:true,
    summary:'Kompletna priprema za 2. školski pismeni zadatak u 7. razredu: Stepeni sa prirodnim i celim izložiocem, standardni zapis broja i Mnogougao (dijagonale, uglovi, kružnice, konstrukcija i površina)!',
    realLife:'Drugi pismeni zadatak spaja algebarsku preciznost rada sa stepenima i naučnim zapisom sa geometrijskom elegancijom pravilnih mnogouglova i šestougla!',
    goals:[
      'Da bez greške primenjuješ sva pravila stepenovanja (uključujući a⁰ = 1, a⁻ⁿ = 1/aⁿ) i standardni zapis a · 10ⁿ',
      'Da nepogrešivo računaš dijagonale, zbir uglova, centralni i unutrašnji ugao pravilnog mnogougla',
      'Da povežeš opisani/upisani poluprečnik (R, r), Pitagorinu teoremu i površinu pravilnog mnogougla (posebno šestougla)'
    ],
    keyIdea:'Šest stubova 2. pismenog u 7. razredu: (1) znak i pravila stepena, (2) negativni izložioci i proste osnove, (3) standardni zapis a · 10ⁿ, (4) dijagonale i uglovi mnogougla, (5) pravilan mnogougao i φ/α, (6) R, r i površina pravilnog šestougla!',
    formula:'aᵐ·aⁿ = aᵐ⁺ⁿ   |   a⁻ⁿ = 1/aⁿ   |   x = a·10ⁿ (1 ≤ a < 10)   |   Dₙ = n(n−3)/2   |   φₙ = 360°/n   |   P₆ = (3a²√3)/2',
    keyFacts:[
      'U stepenima: (−2)⁴ = +16 ali −2⁴ = −16; negativan izložilac OKREĆE razlomak ((2/3)⁻² = 9/4) i NE menja znak osnove!',
      'Kod složenih razlomaka sa stepenima razloži 4, 6, 8, 9, 12 na proste osnove (2, 3, 5), a kod zbira IZVUCI najmanji stepen!',
      'Kod mnogougla: za broj stranica iz Sₙ podeli sa 180° pa DODAJ 2; kod pravilnog mnogougla uvek idi preko spoljašnjeg ugla α₁ = 180° − αₙ!',
      'Za pravilan šestougao: R = a, r = (a√3)/2, P₆ = (3a²√3)/2; za opšti pravilan n-ugao: P = (O · r)/2!'
    ],
    visualTitle:'Mapa 2. pismenog zadatka (Stepeni + Mnogougao)',
    visualLead:'Četiri glavne strategije za svih 100 poena:',
    cases:[
      {label:'Stepeni i zagrade',rule:'Prvo znak i zagrade, pa pravila za izložioce (množi/sabiraj/oduzimaj).',example:'(−2)⁴ − 2⁴ + (1/3)⁻² = 16 − 16 + 9 = 9'},
      {label:'Standardni zapis',rule:'Grupiši koeficijente i 10ⁿ, pa obavezno normalizuj 1 ≤ a < 10!',example:'(4·10⁵)·(5·10⁻²) = 20·10³ = 2·10⁴'},
      {label:'Dijagonale i uglovi',rule:'Dₙ = n(n−3)/2;  Sₙ = (n−2)·180°;  n = 360° / (180° − αₙ).',example:'αₙ = 144° ⇒ α₁ = 36° ⇒ n = 10, D₁₀ = 35'},
      {label:'Šestougao (R, r, P₆)',rule:'R = a, r = a√3/2, P₆ = (3a²√3)/2;  opšte: R² = r² + (a/2)².',example:'P₆ = 54√3 ⇒ a = 6 cm, R = 6, r = 3√3'}
    ],
    strategy:[
      'U zadacima sa stepenima prvo sredi zagrade i negativne izložioce — nikad ne računaj ogromne brojeve pre skraćivanja!',
      'U standardnom zapisu uvek na kraju proveri da li je prvi činilac u intervalu 1 ≤ a < 10.',
      'Kod mnogougla uvek prvo pronađi broj stranica n — čim znaš n, sve ostale formule (dₙ, Dₙ, Sₙ, φₙ, αₙ) padaju za 10 sekundi!',
      'Kod površine šestougla pazi na koeficijent 3/2 (jer je 6 · (a²√3)/4 = (3a²√3)/2)!'
    ],
    checkTip:'Brza provera pred predaju: (1) da li je u standardnom zapisu 1 ≤ a < 10, (2) da li je u Dₙ podeljeno sa 2, (3) da li je kod R i r sigurno R > r?',
    pitfall:'Najčešće greške na 2. pismenom: 2⁻³ = −8 (netačno!), 25 · 10⁴ ostavljeno umesto 2,5 · 10⁵, i zaboravljanje +2 pri računanju n iz Sₙ!',
    wrongRight:[
      {wrong:'(3⁻¹ + 6⁻¹)⁻¹ = 3 + 6 = 9',right:'(1/3 + 1/6)⁻¹ = (3/6)⁻¹ = (1/2)⁻¹ = 2!',why:'Stepenovanje na −1 ne deluje na sabirke pojedinačno — prvo saberi razlomke u zagradi!'},
      {wrong:'Sₙ = 1080° ⇒ n = 1080° : 180° = 6',right:'n − 2 = 6 ⇒ n = 6 + 2 = 8 (osmougao)!',why:'1080° : 180° daje broj trouglova (n − 2), a broj stranica je za 2 veći!'}
    ],
    quickChecks:[
      {q:'Izračunaj: (4⁵ · 9³) : 6⁶.',a:'(2¹⁰ · 3⁶) : (2⁶ · 3⁶) = 2⁴ = 16.'},
      {q:'Koji pravilan mnogougao ima unutrašnji ugao 135° i koliko ima dijagonala?',a:'α₁ = 45° ⇒ n = 8 (osmougao); D₈ = 8 · 5 / 2 = 20.'}
    ],
    remember:'Pravila stepena + 1 ≤ a < 10 + n = 360°/α₁ + P₆ = (3a²√3)/2 = sigurna petica na 2. pismenom!',
    examples:[
      {
        title:'Tip 1: Složeni izraz sa stepenima i standardni zapis (Osnovni/Srednji)',
        statement:'a) Izračunaj: (12⁴ · 2⁻²) : (3⁴ · 4³) + (2/3)⁻² · (4/9).  b) Izračunaj i zapiši u standardnom zapisu: (6 · 10⁵) · (5 · 10⁻³) : (2 · 10⁶).',
        steps:[
          'a) 12⁴ = 2⁸·3⁴, 4³ = 2⁶ ⇒ (2⁸·3⁴·2⁻²) : (3⁴·2⁶) = 2⁶ : 2⁶ = 1;  (2/3)⁻² · (4/9) = (9/4) · (4/9) = 1 ⇒ 1 + 1 = 2.',
          'b) (6 · 5 : 2) · 10⁵⁻³⁻⁶ = 15 · 10⁻⁴ = 1,5 · 10⁻³.'
        ],
        answer:'a) 2;  b) 1,5 · 10⁻³.'
      },
      {
        title:'Tip 2: Pravilni mnogougao — uglovi i dijagonale (Srednji)',
        statement:'Zbir unutrašnjih uglova pravilnog mnogougla iznosi 1440°. Izračunaj broj stranica n, ukupan broj dijagonala Dₙ, centralni ugao φₙ i unutrašnji ugao αₙ.',
        steps:[
          'n − 2 = 1440° : 180° = 8 ⇒ n = 10 (pravilan desetougao).',
          'D₁₀ = (10 · 7) / 2 = 35 dijagonala.',
          'φ₁₀ = 360° : 10 = 36°;  α₁₀ = 180° − 36° = 144°.'
        ],
        answer:'n = 10,  D₁₀ = 35,  φ₁₀ = 36°,  α₁₀ = 144°.'
      },
      {
        title:'Tip 3: Pravilan šestougao — površina, R i r (Napredni)',
        statement:'Površina pravilnog šestougla iznosi 150√3 cm². Izračunaj njegov obim O, poluprečnik opisane kružnice R, poluprečnik upisane kružnice r i dužinu kraće dijagonale.',
        steps:[
          '(3a²√3)/2 = 150√3 ⇒ 3a² = 300 ⇒ a² = 100 ⇒ a = 10 cm.',
          'O = 6 · 10 = 60 cm;  R = a = 10 cm;  r = (10√3)/2 = 5√3 cm.',
          'Kraća dijagonala (stranica upisanog trougla): d_k = a√3 = 10√3 cm.'
        ],
        answer:'O = 60 cm,  R = 10 cm,  r = 5√3 cm,  d_k = 10√3 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: (−3)³ − 3² + (1/2)⁻⁴ − (−9)⁰.',hint:'(−3)³ = −27, −3² = −9, (1/2)⁻⁴ = 16, (−9)⁰ = 1!',steps:['−27 − 9 + 16 − 1 = −21.'],answer:'−21.'},
      {level:'basic',prompt:'Izračunaj i zapiši u standardnom zapisu: (4 · 10⁶) · (7,5 · 10⁻²) : (3 · 10²).',hint:'(4 · 7,5 : 3) = 10 = 1 · 10¹!',steps:['10 · 10⁶⁻²⁻² = 10 · 10² = 1 · 10³ (= 10³).'],answer:'1 · 10³ (ili 1000).'},
      {level:'medium',prompt:'Izračunaj: (3¹¹ − 3⁹) : (3¹⁰ + 3⁹) + (2⁻⁴ · 8²) : 2.',hint:'Izvuci 3⁹ u prvom sabirku; u drugom 8² = 2⁶!',steps:['[3⁹(9−1)]/[3⁹(3+1)] + 2² : 2¹ = 8/4 + 2 = 4.'],answer:'4.'},
      {level:'medium',prompt:'Unutrašnji ugao pravilnog mnogougla iznosi 150°. Odredi broj stranica n, broj dijagonala Dₙ i zbir unutrašnjih uglova Sₙ.',hint:'α₁ = 180° − 150° = 30° ⇒ n = 12!',steps:['n = 12;  D₁₂ = 12·9/2 = 54;  S₁₂ = 10·180° = 1800°.'],answer:'n = 12,  D₁₂ = 54,  S₁₂ = 1800°.'},
      {level:'advanced',prompt:'Poluprečnik upisane kružnice pravilnog šestougla je r = 6√3 cm. Izračunaj obim i površinu tog šestougla.',hint:'r = (a√3)/2 = 6√3 ⇒ a = 12 cm!',steps:['a = 12 cm ⇒ O = 72 cm;  P₆ = (3 · 144 · √3)/2 = 216√3 cm².'],answer:'O = 72 cm,  P₆ = 216√3 cm².'},
      {level:'advanced',prompt:'Pravilan mnogougao ima R = 6 cm, r = 3√3 cm i površinu P = 54√3 cm². Odredi stranicu a, broj stranica n i obim O tog mnogougla.',hint:'Prvo iz R² = r² + (a/2)² nađi a = 6 cm, pa iz P = n·(a·r)/2 nađi n!',steps:['a/2 = √(36 − 27) = 3 ⇒ a = 6 cm;  P△ = (6 · 3√3)/2 = 9√3 cm².','n = 54√3 : 9√3 = 6 (pravilan šestougao);  O = 6 · 6 = 36 cm.'],answer:'a = 6 cm,  n = 6,  O = 36 cm.'}
    ]
  },

  /* Priprema za 3. pismeni zadatak — 7. razred (Celi algebarski izrazi, polinomi i rastavljanje na činioce) */
  'g7-priprema-pismeni-3':{
    richMode:true,
    summary:'Kompletna priprema za 3. školski pismeni zadatak u 7. razredu: Monomi, operacije sa polinomima, kvadrat binoma (a ± b)², razlika kvadrata a² − b², rastavljanje na činioce i jednačine!',
    realLife:'Treći pismeni zadatak je srce algebre 7. razreda — ko ovlada formulama (a ± b)², a² − b² i rastavljanjem na činioce, lako rešava i sve složenije zadatke u 8. razredu i srednjoj školi!',
    goals:[
      'Da bez greške sabiraš, oduzimaš i množiš polinome uz strogu kontrolu znaka minus ispred zagrade',
      'Da automatski primenjuješ formule (a ± b)² i a² − b² u oba smera (razvijanje i rastavljanje)',
      'Da potpuno rastaviš svaki polinom na činioce (izvlačenje + grupisanje + formule) i rešiš jednačine'
    ],
    keyIdea:'Šest stubova 3. pismenog u 7. razredu: (1) brojevna vrednost i monomi, (2) P(x) ± Q(x), (3) množenje polinoma, (4) kvadrat binoma i razlika kvadrata, (5) rastavljanje na činioce (3 koraka!), (6) jednačine sa polinomima i A·B = 0!',
    formula:'(a + b)² = a² + 2ab + b²   |   (a − b)² = a² − 2ab + b²   |   a² − b² = (a − b)(a + b)   |   ab + ac = a(b + c)',
    keyFacts:[
      'Kod zamene negativnog broja (npr. x = −2) UVEK piši zagrade: (−2)² = +4, a −2² = −4!',
      'Kada ispred proizvoda stoji MINUS, prvo izračunaj proizvod u zagradi, pa tek onda oslobodi zagradu menjajući sve znake!',
      'Kod kvadrata binoma (a ± b)² uvek dobijaš TRI člana (nikad dva!), a kvadrat drugog (+b²) je UVEK sa PLUSOM!',
      'Kod rastavljanja na činioce UVEK poštuj redosled: (1) izvuci NZD, (2) proveri formule a² − b² i (a ± b)², (3) grupiši parove ili 3 + 1!'
    ],
    visualTitle:'Mapa 3. pismenog zadatka (Polinomi i rastavljanje)',
    visualLead:'Četiri zlatna pravila za svih 100 poena:',
    cases:[
      {label:'Zagrade i znaci',rule:'Minus ispred zagrade ili proizvoda drži pod kontrolom u zasebnom koraku!',example:'(x+3)² − (x−1)(x+1) = (x²+6x+9) − (x²−1) = 6x + 10'},
      {label:'Kvadrat binoma',rule:'Kvadriraj i koeficijent i promenljivu; ne zaboravi dvostruki proizvod 2ab!',example:'(3x − 4y)² = 9x² − 24xy + 16y²'},
      {label:'Razlika kvadrata',rule:'Samo minus između dva kvadrata se rastavlja; a² + b² se NE rastavlja!',example:'16x² − 25 = (4x − 5)(4x + 5)'},
      {label:'Potpuno rastavljanje',rule:'Prvo izvuci zajednički činilac, pa nastavi formulom sve do kraja!',example:'2x³ − 18x = 2x(x² − 9) = 2x(x − 3)(x + 3)'}
    ],
    strategy:[
      'U zadacima sa zamenom brojeva i sređivanjem polinoma prvo sredi polinom, pa tek onda ubaci brojevnu vrednost (mnogo brže i manje grešaka!).',
      'Kod množenja binoma sa binomom prebroj da dobijaš 4 člana pre sređivanja sličnih.',
      'Kod rastavljanja na činioce uvek na kraju proveri da li se ijedna zagrada može još jednom rastaviti (npr. x² − 9 ili x² − 1)!',
      'Kod jednačine sa polinomima proveri dobijeno rešenje uvrštavanjem u početnu jednačinu!'
    ],
    checkTip:'Najbolja provera za svako rastavljanje na činioce: pomnoži dobijene činioce u glavi ili ubaci x = 2 u početni i rastavljeni izraz — moraju dati ISTI broj!',
    pitfall:'Najčešći gubitak poena na 3. pismenom: (2x − 3)² = 4x² − 9 (zaboravljen 2ab i pogrešan znak za +9!), zaboravljanje +1 pri izvlačenju celog člana, i nepotpuno rastavljanje (ostavljeno x² − 4)!',
    wrongRight:[
      {wrong:'(2x − 5)² = 4x² − 25',right:'(2x − 5)² = 4x² − 20x + 25!',why:'Kvadrat binoma ima TRI člana (fali −2·2x·5 = −20x, a (−5)² = +25)!'},
      {wrong:'4x³ − 4x = 4x(x² − 0) = 4x³',right:'4x³ − 4x = 4x(x² − 1) = 4x(x − 1)(x + 1)!',why:'Kada izvučeš ceo član 4x, u zagradi ostaje −1, a x² − 1 se rastavlja dalje!'}
    ],
    quickChecks:[
      {q:'Uprosti: (x + 5)² − (x − 5)².',a:'(x² + 10x + 25) − (x² − 10x + 25) = 20x.'},
      {q:'Rastavi potpuno na činioce: 5x² − 20.',a:'5(x² − 4) = 5(x − 2)(x + 2).'}
    ],
    remember:'Zagrade za minus + 2ab u kvadratu binoma + prvo NZD pa formule + provera za x = 2 = sigurna petica na 3. pismenom!',
    examples:[
      {
        title:'Tip 1: Sređivanje izraza i izračunavanje vrednosti (Osnovni/Srednji)',
        statement:'Uprosti izraz A(x) = (2x − 3)² − (2x − 5)(2x + 5) + 4(3x − 1), pa izračunaj njegovu vrednost za x = −7.',
        steps:[
          '(2x − 3)² = 4x² − 12x + 9;  (2x − 5)(2x + 5) = 4x² − 25;  4(3x − 1) = 12x − 4.',
          'A(x) = 4x² − 12x + 9 − 4x² + 25 + 12x − 4 = 30.',
          'Pošto je A(x) = 30 za svako x, i za x = −7 vrednost iznosi 30!'
        ],
        answer:'A(x) = 30 (za x = −7 je takođe 30).'
      },
      {
        title:'Tip 2: Potpuno rastavljanje na činioce — sva 4 metoda (Srednji)',
        statement:'Rastavi potpuno: a) 3x³ − 27x;  b) 2a² + 12a + 18;  c) x² − 6x + 9 − y².',
        steps:[
          'a) 3x(x² − 9) = 3x(x − 3)(x + 3).',
          'b) 2(a² + 6a + 9) = 2(a + 3)².',
          'c) Grupisanje 3 + 1: (x − 3)² − y² = (x − 3 − y)(x − 3 + y).'
        ],
        answer:'a) 3x(x−3)(x+3);  b) 2(a+3)²;  c) (x−3−y)(x−3+y).'
      },
      {
        title:'Tip 3: Jednačine sa polinomima i rastavljanje (Napredni)',
        statement:'Reši jednačine u R: a) (2x − 1)² − 4x(x − 3) = 17;  b) 2x³ − 32x = 0.',
        steps:[
          'a) (4x² − 4x + 1) − (4x² − 12x) = 17 ⇒ 8x + 1 = 17 ⇒ 8x = 16 ⇒ x = 2.',
          'b) 2x(x² − 16) = 0 ⇒ 2x(x − 4)(x + 4) = 0 ⇒ x ∈ {−4, 0, 4}.'
        ],
        answer:'a) x = 2;  b) x ∈ {−4, 0, 4}.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Dati su P(x) = 3x² − 5x + 4 i Q(x) = x² + 2x − 7. Izračunaj P(x) − 2·Q(x).',hint:'Prvo pomnoži Q(x) sa −2: −2x² − 4x + 14!',steps:['3x² − 5x + 4 − 2x² − 4x + 14 = x² − 9x + 18.'],answer:'x² − 9x + 18.'},
      {level:'basic',prompt:'Izračunaj i sredi: (x + 5)(x − 3) − x(x − 2).',hint:'(x² + 2x − 15) − (x² − 2x)!',steps:['x² + 2x − 15 − x² + 2x = 4x − 15.'],answer:'4x − 15.'},
      {level:'medium',prompt:'Uprosti izraz: (4x − 1)² − (4x − 3)(4x + 3) + 8x.',hint:'(16x² − 8x + 1) − (16x² − 9) + 8x!',steps:['16x² − 8x + 1 − 16x² + 9 + 8x = 10.'],answer:'10.'},
      {level:'medium',prompt:'Rastavi potpuno na činioce: a) 4x² − 36;  b) 3x² − 12x + 12;  c) x³ − 3x² + 2x − 6.',hint:'a) Izvuci 4;  b) izvuci 3;  c) grupiši po parovima!',steps:['a) 4(x − 3)(x + 3).','b) 3(x − 2)².','c) x²(x − 3) + 2(x − 3) = (x − 3)(x² + 2).'],answer:'a) 4(x−3)(x+3);  b) 3(x−2)²;  c) (x−3)(x²+2).'},
      {level:'advanced',prompt:'Reši jednačinu: (x − 3)² − (x + 1)(x − 1) = −2.',hint:'(x² − 6x + 9) − (x² − 1) = −2!',steps:['−6x + 10 = −2 ⇒ −6x = −12 ⇒ x = 2.'],answer:'x = 2.'},
      {level:'advanced',prompt:'Rastavi potpuno: a) x⁴ − 16;  b) a² + 10a + 25 − 4b².',hint:'a) Dvaput razlika kvadrata;  b) grupisanje 3 + 1!',steps:['a) (x² − 4)(x² + 4) = (x − 2)(x + 2)(x² + 4).','b) (a + 5)² − (2b)² = (a + 5 − 2b)(a + 5 + 2b).'],answer:'a) (x−2)(x+2)(x²+4);  b) (a+5−2b)(a+5+2b).'}
    ]
  },

  /* Priprema za 4. pismeni zadatak — 7. razred (Krug, rotacija i obrada podataka) */
  'g7-priprema-pismeni-4':{
    richMode:true,
    summary:'Kompletna priprema za 4. školski pismeni zadatak u 7. razredu: Kružnica, tangenta, centralni i periferijski ugao, obim i površina kruga, kružni luk, isečak, prsten, rotacija i obrada podataka!',
    realLife:'Četvrti pismeni je veliko finale 7. razreda — spaja geometriju kruga, rotacije i praktičnu statistiku koju svakodnevno srećemo u grafikonima, ocenama i naukama!',
    goals:[
      'Da bez greške primenjuješ OT ⊥ t, α = 2β, Talesovu teoremu i Pitagoru u krugu',
      'Da nepogrešivo računaš O = 2rπ, P = r²π, luk l, isečak Pᵢ = (r²πα)/360° = (l·r)/2 i prsten Pₚ = (R² − r²)π',
      'Da sigurno određuješ slike tačaka pri rotaciji (±90°, 180°) i računaš prosek, medijanu, mod, procente i uglove kružnog dijagrama'
    ],
    keyIdea:'Šest stubova 4. pismenog u 7. razredu: (1) tangenta/tetiva + Pitagora, (2) centralni i periferijski ugao, (3) obim i površina kruga, (4) kružni luk, isečak i prsten, (5) rotacija R(O, ±90°/180°), (6) tabela frekvencija, prosek, medijana, mod i kružni dijagram!',
    formula:'α = 2β   |   O = 2rπ   |   P = r²π   |   l = (rπα)/180°   |   Pᵢ = (r²πα)/360°   |   Pₚ = (R² − r²)π   |   α_sektor = (f/N)·360°',
    keyFacts:[
      'U zadacima o krugu UVEK razlikuj r (poluprečnik) i d = 2r (prečnik), kao i 180° kod luka (l) naspram 360° kod isečka (Pᵢ)!',
      'Kružni prsten je UVEK (R² − r²)π — NIKADA (R − r)²π!',
      'Kod rotacije +90° ide suprotno od kazaljke sata: (x, y) → (−y, x); −90° ide u smeru sata: (x, y) → (y, −x); 180° je (−x, −y)!',
      'U statistici: za MEDIJANU uvek prvo poređaj niz, za PROSEK iz tabele deli ukupnim N (ne brojem redova!), a na kružnom dijagramu 1% = 3,6°!'
    ],
    visualTitle:'Mapa 4. pismenog zadatka (Krug, rotacija i podaci)',
    visualLead:'Četiri glavne strategije za svih 100 poena:',
    cases:[
      {label:'Tangenta i uglovi',rule:'OT ⊥ t (90°); α = 2β nad istim lukom; nad prečnikom je 90°.',example:'|OM| = 17, r = 8 ⇒ |MT| = 15;  α = 116° ⇒ β = 58°'},
      {label:'Luk, isečak, prsten',rule:'l = (rπα)/180°; Pᵢ = (l·r)/2; Pₚ = (R² − r²)π.',example:'r = 12, α = 60° ⇒ l = 4π, Pᵢ = 24π;  R=9, r=5 ⇒ Pₚ = 56π'},
      {label:'Rotacija u O(0, 0)',rule:'+90°: (−y, x);  −90°: (y, −x);  180°: (−x, −y).',example:'A(4, −3) za +90° → A′(3, 4)'},
      {label:'Tabela i dijagram',rule:'N = Σf;  x̄ = Σ(x·f)/N;  α = (f/N)·360°.',example:'f = 9 od N = 30 ⇒ 30% ⇒ α = 108°'}
    ],
    strategy:[
      'Kod kruga prvo skraćuj α sa 180° ili 360°, a rezultat ostavi preko π ako zadatak ne traži π ≈ 3,14.',
      'U geometrijskim zadacima sa krugom uvek skiciraj poluprečnik do dodirne tačke (OT ⊥ t) ili prečnik (90°).',
      'U zadacima iz statistike na kraju proveri da li je Σf = N, Σ% = 100% i Σα = 360°!'
    ],
    checkTip:'Brza provera pred predaju: (1) da li si u P = r²π koristio r a ne d, (2) da li je u Pₚ razlika kvadrata R² − r², (3) da li je niz poređan pre medijane?',
    pitfall:'Najčešće greške na 4. pismenom: Pₚ = (R − r)²π, zaboravljeno 2r u obimu isečka, zamenjeni +90° i −90° smerovi rotacije, i medijana iz neuređenog niza!',
    wrongRight:[
      {wrong:'l = (r · π · α) / 360°  i  Pₚ = (R − r)²π',right:'l = (r · π · α) / 180°  i  Pₚ = (R² − r²)π!',why:'Kod luka delimo sa 180° (jer se 2 skratilo sa 360°), a prsten je R²π − r²π!'},
      {wrong:'Za 30% na kružnom dijagramu ugao je 30°.',right:'30% · 3,6° = 108° (jer je 100% = 360°)!',why:'Procente uvek množi sa 3,6° da dobiješ stepene na kružnom dijagramu!'}
    ],
    quickChecks:[
      {q:'Kružni isečak ima luk l = 6π cm i poluprečnik r = 8 cm. Kolika je njegova površina?',a:'Pᵢ = (l · r) / 2 = (6π · 8) / 2 = 24π cm².'},
      {q:'Koje su koordinate slike tačke M(−2, 5) pri rotaciji R(O, +90°)?',a:'(−y, x) ⇒ M′(−5, −2).'}
    ],
    remember:'OT ⊥ t + α = 2β + l/180° + Pᵢ/360° + (R² − r²)π + rotacija + poređaj niz za medijanu = 5 za kraj 7. razreda!',
    examples:[
      {
        title:'Tip 1: Krug, isečak i prsten (Osnovni/Srednji)',
        statement:'a) Kružni isečak ima r = 12 cm i ugao α = 45°. Izračunaj dužinu luka l, površinu Pᵢ i obim Oᵢ.  b) Oko bazena r = 7 m ide staza širine 3 m. Izračunaj površinu staze.',
        steps:[
          'a) l = (12π · 45)/180 = 3π cm;  Pᵢ = (l · r)/2 = 18π cm²;  Oᵢ = 24 + 3π cm.',
          'b) R = 7 + 3 = 10 m ⇒ Pₚ = (10² − 7²)π = (100 − 49)π = 51π m².'
        ],
        answer:'a) l = 3π cm, Pᵢ = 18π cm², Oᵢ = 24 + 3π cm;  b) 51π m².'
      },
      {
        title:'Tip 2: Tangenta, Tales i rotacija (Srednji)',
        statement:'a) U kružnici prečnika AB = 15 cm leži tačka C sa |AC| = 9 cm. Izračunaj |BC| i površinu △ABC.  b) Odredi slike tačke K(4, −1) za R(O, +90°) i R(O, −90°).',
        steps:[
          'a) ∠ACB = 90° ⇒ |BC| = √(15² − 9²) = 12 cm ⇒ P = (9 · 12)/2 = 54 cm².',
          'b) +90°: (−y, x) ⇒ K₁(1, 4);  −90°: (y, −x) ⇒ K₂(−1, −4).'
        ],
        answer:'a) |BC| = 12 cm, P = 54 cm²;  b) K₁(1, 4), K₂(−1, −4).'
      },
      {
        title:'Tip 3: Kompletna statistička obrada (Napredni)',
        statement:'Broj tačnih zadataka 20 učenika dat je tabelom: 2(3), 3(5), 4(7), 5(5). Odredi prosek x̄, medijanu Me, mod Mo i centralni ugao sektora za 4 tačna zadatka.',
        steps:[
          'N = 3 + 5 + 7 + 5 = 20;  x̄ = (6 + 15 + 28 + 25) : 20 = 74 : 20 = 3,7.',
          'Najveća frekvencija je f = 7 ⇒ Mo = 4;  kumulativno 10. i 11. učenik su u grupi 4 ⇒ Me = 4.',
          'Ugao za 4 zadatka: (7 / 20) · 360° = 7 · 18° = 126° (35%).'
        ],
        answer:'x̄ = 3,7,  Me = 4,  Mo = 4,  α = 126° (35%).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Tetiva kružnice poluprečnika r = 17 cm udaljena je 8 cm od centra. Izračunaj dužinu te tetive.',hint:'a/2 = √(17² − 8²) = 15 ⇒ pomnoži sa 2!',steps:['a/2 = 15 cm ⇒ a = 30 cm.'],answer:'a = 30 cm.'},
      {level:'basic',prompt:'Površina kruga iznosi 144π cm². Izračunaj poluprečnik r, prečnik d i obim O tog kruga.',hint:'r = √144 = 12 cm!',steps:['r = 12 cm, d = 24 cm, O = 24π cm.'],answer:'r = 12 cm, d = 24 cm, O = 24π cm.'},
      {level:'medium',prompt:'Kružni isečak ima površinu 30π cm² i dužinu luka 6π cm. Odredi poluprečnik r i centralni ugao α.',hint:'Iz Pᵢ = (l·r)/2 dobijaš r = 10 cm, pa iz l = (rπα)/180° nađi α!',steps:['r = 60π / 6π = 10 cm ⇒ 6π = (10πα)/180° ⇒ α = 108°.'],answer:'r = 10 cm,  α = 108°.'},
      {level:'medium',prompt:'Trougao ima temena A(2, 1), B(6, 1), C(2, 4). Odredi slike temena pri rotaciji R(O, −90°) i površinu dobijenog trougla.',hint:'−90°: (x, y) → (y, −x); rotacija čuva površinu!',steps:['A′(1, −2), B′(1, −6), C′(4, −2);  katete 4 i 3 ⇒ P = 6.'],answer:'A′(1, −2), B′(1, −6), C′(4, −2);  P = 6.'},
      {level:'advanced',prompt:'Prosek pet brojeva je 16. Kada se jedan broj izbaci, prosek preostala četiri broja postane 15. Koji broj je izbačen?',hint:'Zbir 5 brojeva je 80, zbir 4 broja je 60!',steps:['80 − 60 = 20.'],answer:'20.'},
      {level:'advanced',prompt:'Na kružnom dijagramu sektor „Plivanje“ ima ugao 54° i predstavlja 9 učenika. Koliko ukupno učenika ima u anketi i koliki procenat čine plivači?',hint:'54° / 360° = 3/20 = 15%!',steps:['15% je 9 učenika ⇒ N = (9 · 360) / 54 = 60 učenika.'],answer:'N = 60 učenika (15%).'}
    ]
  }
});

const testItems=[
  ['g7-inicijalni-test',null,L('Inicijalni test — 7. razred (obnova 6. razreda)','Иницијални тест — 7. разред (обнова 6. разреда)'),'test'],
  ['g7-test-realni',null,L('Završni test — Realni brojevi i kvadratni koren (Grupa A i B)','Завршни тест — Реални бројеви и квадратни корен (Група А и Б)'),'test'],
  ['g7-priprema-pismeni-1',null,L('Priprema za 1. pismeni zadatak (Realni brojevi i Pitagora)','Припрема за 1. писмени задатак (Реални бројеви и Питагора)'),'practice'],
  ['g7-test-pitagora',null,L('Završni test — Pitagorina teorema (Grupa A i B)','Завршни тест — Питагорина теорема (Група А и Б)'),'test'],
  ['g7-test-stepeni',null,L('Završni test — Stepeni i standardni zapis (Grupa A i B)','Завршни тест — Степени и стандардни запис (Група А и Б)'),'test'],
  ['g7-priprema-pismeni-2',null,L('Priprema za 2. pismeni zadatak (Stepeni i Mnogougao)','Припрема за 2. писмени задатак (Степени и Многоугао)'),'practice'],
  ['g7-test-mnogougao',null,L('Završni test — Mnogougao (Grupa A i B)','Завршни тест — Многоугао (Група А и Б)'),'test'],
  ['g7-priprema-pismeni-3',null,L('Priprema za 3. pismeni zadatak (Polinomi i rastavljanje)','Припрема за 3. писмени задатак (Полиноми и растављање)'),'practice'],
  ['g7-test-polinomi',null,L('Završni test — Polinomi (Grupa A i B)','Завршни тест — Полиноми (Група А и Б)'),'test'],
  ['g7-priprema-pismeni-4',null,L('Priprema za 4. pismeni zadatak (Krug, rotacija i podaci)','Припрема за 4. писмени задатак (Круг, ротација и подаци)'),'practice'],
  ['g7-test-krug-podaci',null,L('Završni test — Krug, rotacija i obrada podataka (Grupa A i B)','Завршни тест — Круг, ротација и обрада података (Група А и Б)'),'test']
];
const testLessons={};
testItems.forEach(([id,,,kind])=>{
  testLessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test u dve grupe (Grupa A i Grupa B · 100 poena · ocena 1–5 · A4 štampa).','Прави школски писмени тест у две групе (Група А и Група Б · 100 поена · оцена 1–5 · А4 штампа).')
      : L('Opširna priprema za pismeni zadatak: 9 slajdova strategije, 3 rešena primera i 6 zadataka za svesku.','Опширна припрема за писмени задатак: 9 слајдова стратегије, 3 решена примера и 6 задатака за свеску.')
  };
});
G7.registerAreaModule('testovi',{items:testItems,lessons:testLessons});
})();
