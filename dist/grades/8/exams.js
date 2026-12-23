(function(){
const H=window.MatematikONWorkbookHelpers;
const G8=window.MatematikONG8Catalog;
if(!H||!G8)return;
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
  'g8-inicijalni-test':{
    title:'Inicijalni test — 8. razred (obnova 7. razreda)',
    subtitle:'Provera ključnog predznanja iz 7. razreda: realni brojevi i koreni, stepeni i standardni zapis, polinomi, Pitagorina teorema, pravilni mnogougao, krug i statistika.',
    durationMin:45,
    tools:'Sveska u kvadratiće, olovka i geometrijski pribor (bez digitrona)',
    advice:'Ovaj inicijalni test obnavlja svih 6 ključnih oblasti 7. razreda koje su temelj za 8. razred i Malu maturu.',
    tasks:[
      {
        level:'basic',points:12,topic:'Realni brojevi, koreni i racionalisanje',
        prompt:'a) Izračunaj: √50 + √18 − √32.<br>b) Racionališi imenilac razlomka: 12 / √3.',
        hint:'a) Izvuci najveći kvadrat ispred korena (25, 9, 16);  b) pomnoži brojilac i imenilac sa √3.',
        steps:['a) 5√2 + 3√2 − 4√2 = 4√2.','b) (12 · √3) / 3 = 4√3.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) 4√2;  b) 4√3.'
      },
      {
        level:'basic',points:14,topic:'Stepeni i standardni zapis',
        prompt:'a) Izračunaj vrednost izraza: (2⁵ · 2⁻²) : 2⁴.<br>b) Zapiši broj 0,00045 u standardnom (naučnom) zapisu.',
        hint:'a) Pri množenju izložioce sabiraj, pri deljenju oduzimaj;  b) mantisa mora biti između 1 i 10.',
        steps:['a) 2⁵⁻² : 2⁴ = 2³ : 2⁴ = 2⁻¹ = 1/2 (ili 0,5).','b) 0,00045 = 4,5 · 10⁻⁴.'],
        rubric:'8 poena za a) + 6 poena za b).',
        answer:'a) 1/2 (ili 0,5);  b) 4,5 · 10⁻⁴.'
      },
      {
        level:'medium',points:16,topic:'Polinomi — skraćeno množenje i rastavljanje',
        prompt:'a) Uprosti polinom: (2x − 3)² − (2x − 1)(2x + 1).<br>b) Rastavi na činioce: 3x² − 27.',
        hint:'a) Pazi na minus ispred druge zagrade!;  b) prvo izvuci zajednički činilac 3, pa razlika kvadrata.',
        steps:['a) (4x² − 12x + 9) − (4x² − 1) = 4x² − 12x + 9 − 4x² + 1 = −12x + 10.','b) 3(x² − 9) = 3(x − 3)(x + 3).'],
        rubric:'10 poena za a) + 6 poena za b).',
        answer:'a) −12x + 10;  b) 3(x − 3)(x + 3).'
      },
      {
        level:'medium',points:18,topic:'Pitagorina teorema u rombu',
        prompt:'Dijagonale romba iznose d₁ = 12 cm i d₂ = 16 cm. Izračunaj stranicu a, obim O i površinu P romba.',
        hint:'Dijagonale romba se polove pod pravim uglom: polu-dijagonale su 6 cm i 8 cm!',
        steps:['a = √(6² + 8²) = √(36 + 64) = √100 = 10 cm.','O = 4 · 10 = 40 cm;  P = (12 · 16) / 2 = 96 cm².'],
        rubric:'8 poena za a + 4 poena za O + 6 poena za P.',
        answer:'a = 10 cm,  O = 40 cm,  P = 96 cm².'
      },
      {
        level:'advanced',points:20,topic:'Pravilni mnogougao (šestougao)',
        prompt:'Obim pravilnog šestougla iznosi 36 cm. Izračunaj njegovu stranicu a, ukupan broj dijagonala D₆ i tačnu površinu P₆.',
        hint:'a = O / 6;  Dₙ = n(n − 3) / 2;  P₆ = (3a²√3) / 2.',
        steps:['a = 36 : 6 = 6 cm.','D₆ = (6 · 3) / 2 = 9 dijagonala.','P₆ = (3 · 6² · √3) / 2 = (3 · 36 · √3) / 2 = 54√3 cm².'],
        rubric:'4 poena za a + 6 poena za D₆ + 10 poena za P₆.',
        answer:'a = 6 cm,  D₆ = 9,  P₆ = 54√3 cm².'
      },
      {
        level:'advanced',points:20,topic:'Krug i obrada podataka',
        prompt:'a) Izračunaj obim O i površinu P kruga poluprečnika r = 6 cm (rezultat ostavi preko π).<br>b) Za niz podataka 4, 6, 7, 9, 14 izračunaj aritmetičku sredinu (prosek) i medijanu.',
        hint:'a) O = 2rπ, P = r²π;  b) niz je već uređen, srednji (3.) član je medijana!',
        steps:['a) O = 2 · 6 · π = 12π cm;  P = 6² · π = 36π cm².','b) Prosek = (4 + 6 + 7 + 9 + 14) / 5 = 40 / 5 = 8;  medijana = 7.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) O = 12π cm, P = 36π cm²;  b) prosek = 8, medijana = 7.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Realni brojevi, koreni i racionalisanje',
        prompt:'a) Izračunaj: √75 − √27 + √12.<br>b) Racionališi imenilac razlomka: 10 / √5.',
        hint:'a) 75 = 25·3, 27 = 9·3, 12 = 4·3;  b) pomnoži brojilac i imenilac sa √5.',
        steps:['a) 5√3 − 3√3 + 2√3 = 4√3.','b) (10 · √5) / 5 = 2√5.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) 4√3;  b) 2√5.'
      },
      {
        level:'basic',points:14,topic:'Stepeni i standardni zapis',
        prompt:'a) Izračunaj vrednost izraza: (3⁴ · 3⁻⁶) : 3⁻³.<br>b) Zapiši broj 0,00072 u standardnom (naučnom) zapisu.',
        hint:'a) −2 − (−3) = −2 + 3 = +1!;  b) pomeramo zarez za 4 mesta udesno.',
        steps:['a) 3⁻² : 3⁻³ = 3⁻²⁻⁽⁻³⁾ = 3¹ = 3.','b) 0,00072 = 7,2 · 10⁻⁴.'],
        rubric:'8 poena za a) + 6 poena za b).',
        answer:'a) 3;  b) 7,2 · 10⁻⁴.'
      },
      {
        level:'medium',points:16,topic:'Polinomi — skraćeno množenje i rastavljanje',
        prompt:'a) Uprosti polinom: (3x + 2)² − (3x − 2)(3x + 2).<br>b) Rastavi na činioce: 2x² − 32.',
        hint:'a) Oduzmi (9x² − 4) sa promenom znaka!;  b) izvuci 2, pa razlika kvadrata.',
        steps:['a) (9x² + 12x + 4) − (9x² − 4) = 12x + 8.','b) 2(x² − 16) = 2(x − 4)(x + 4).'],
        rubric:'10 poena za a) + 6 poena za b).',
        answer:'a) 12x + 8;  b) 2(x − 4)(x + 4).'
      },
      {
        level:'medium',points:18,topic:'Pitagorina teorema u rombu',
        prompt:'Dijagonale romba iznose d₁ = 10 cm i d₂ = 24 cm. Izračunaj stranicu a, obim O i površinu P romba.',
        hint:'Polu-dijagonale su 5 cm i 12 cm (Pitagorina trojka 5–12–13)!',
        steps:['a = √(5² + 12²) = √(25 + 144) = √169 = 13 cm.','O = 4 · 13 = 52 cm;  P = (10 · 24) / 2 = 120 cm².'],
        rubric:'8 poena za a + 4 poena za O + 6 poena za P.',
        answer:'a = 13 cm,  O = 52 cm,  P = 120 cm².'
      },
      {
        level:'advanced',points:20,topic:'Pravilni mnogougao (šestougao)',
        prompt:'Obim pravilnog šestougla iznosi 48 cm. Izračunaj njegovu stranicu a, zbir unutrašnjih uglova S₆ i tačnu površinu P₆.',
        hint:'a = O / 6;  Sₙ = (n − 2) · 180°;  P₆ = (3a²√3) / 2.',
        steps:['a = 48 : 6 = 8 cm.','S₆ = (6 − 2) · 180° = 720°.','P₆ = (3 · 8² · √3) / 2 = (3 · 64 · √3) / 2 = 96√3 cm².'],
        rubric:'4 poena za a + 6 poena za S₆ + 10 poena za P₆.',
        answer:'a = 8 cm,  S₆ = 720°,  P₆ = 96√3 cm².'
      },
      {
        level:'advanced',points:20,topic:'Krug i obrada podataka',
        prompt:'a) Izračunaj obim O i površinu P kruga poluprečnika r = 8 cm (rezultat ostavi preko π).<br>b) Za niz podataka 3, 5, 8, 10, 14 izračunaj aritmetičku sredinu (prosek) i medijanu.',
        hint:'a) O = 2rπ, P = r²π;  b) saberi svih 5 brojeva i podeli sa 5.',
        steps:['a) O = 16π cm;  P = 64π cm².','b) Prosek = (3 + 5 + 8 + 10 + 14) / 5 = 40 / 5 = 8;  medijana = 8.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) O = 16π cm, P = 64π cm²;  b) prosek = 8, medijana = 8.'
      }
    ]
  },

  'g8-test-slicnost':{
    title:'Završni test — Sličnost i Talesova teorema (8. razred)',
    subtitle:'Proporcionalnost duži, Talesova teorema, stavovi sličnosti trouglova (UU, SUS, SSS), Euklidove teoreme, odnos obima i površina i primena u praksi.',
    durationMin:45,
    tools:'Sveska u kvadratiće, olovka, lenjir i šestar (bez digitrona)',
    advice:'Uvek nacrtaj skicu trougla ili trapeza, obeleži jednake uglove i proveri da li tražiš linearnu meru (k) ili površinu (k²)!',
    tasks:[
      {
        level:'basic',points:12,topic:'Razmera duži i geometrijska sredina',
        prompt:'a) Odredi nesvodivu razmeru duži a = 18 cm i b = 0,45 m.<br>b) Izračunaj geometrijsku sredinu duži m = 4 cm i n = 16 cm.',
        hint:'a) Prvo prevedi 0,45 m u cm!;  b) x = √(m · n).',
        steps:['a) b = 45 cm ⇒ 18 : 45 = 2 : 5.','b) x = √(4 · 16) = √64 = 8 cm.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) 2 : 5;  b) x = 8 cm.'
      },
      {
        level:'basic',points:14,topic:'Talesova teorema u trouglu',
        prompt:'U △ABC prava MN paralelna je stranici BC (M ∈ AB, N ∈ AC). Ako je |AM| = 6 cm, |MB| = 4 cm, |AN| = 9 cm i |MN| = 12 cm, izračunaj |NC| i |BC|.',
        hint:'Za |NC| koristi |AM| : |MB| = |AN| : |NC|; za |BC| UVEK ceo krak |AB| = 6 + 4 = 10 cm!',
        steps:['6 : 4 = 9 : |NC| ⇒ |NC| = 36 / 6 = 6 cm.','|AB| = 10 cm ⇒ 6 : 10 = 12 : |BC| ⇒ |BC| = 120 / 6 = 20 cm.'],
        rubric:'6 poena za |NC| + 8 poena za |BC|.',
        answer:'|NC| = 6 cm,  |BC| = 20 cm.'
      },
      {
        level:'medium',points:16,topic:'Sličnost trouglova u trapezu',
        prompt:'U trapezu ABCD (AB ∥ CD) osnovice su |AB| = 18 cm i |CD| = 12 cm, a dijagonale AC i BD se seku u tački S. Ako je |AC| = 25 cm, dokaži sličnost △ABS ∼ △CDS i izračunaj |AS| i |SC|.',
        hint:'Naizmenični uglovi na paralelnim pravama daju stav UU ⇒ |AS| : |SC| = 18 : 12 = 3 : 2!',
        steps:['Zbog AB ∥ CD važi ∠SAB = ∠SCD i ∠SBA = ∠SDC ⇒ △ABS ∼ △CDS (stav UU).','|AS| : |SC| = |AB| : |CD| = 18 : 12 = 3 : 2 ⇒ 3t + 2t = 25 ⇒ t = 5.','|AS| = 15 cm, |SC| = 10 cm.'],
        rubric:'6 poena dokaz UU + 10 poena za |AS| i |SC|.',
        answer:'△ABS ∼ △CDS (UU);  |AS| = 15 cm,  |SC| = 10 cm.'
      },
      {
        level:'medium',points:18,topic:'Euklidove teoreme',
        prompt:'Visina na hipotenuzu pravouglog trougla deli hipotenuzu na odsečke p = 9 cm i q = 16 cm. Izračunaj hipotenuzu c, visinu h, obe katete a i b i površinu P trougla.',
        hint:'c = p + q, h = √(pq), a = √(cp), b = √(cq), P = (c · h) / 2.',
        steps:['c = 9 + 16 = 25 cm;  h = √(9 · 16) = √144 = 12 cm.','a = √(25 · 9) = 15 cm;  b = √(25 · 16) = 20 cm.','P = (25 · 12) / 2 = 150 cm².'],
        rubric:'4 poena za c i h + 8 poena za a i b + 6 poena za P.',
        answer:'c = 25 cm,  h = 12 cm,  a = 15 cm,  b = 20 cm,  P = 150 cm².'
      },
      {
        level:'advanced',points:20,topic:'Odnos površina (k²) i podela trougla',
        prompt:'Površina △ABC iznosi 72 cm². Prava MN ∥ BC seče stranicu AB tako da je |AM| : |MB| = 2 : 1. Izračunaj koeficijent sličnosti k (△AMN prema △ABC), površinu △AMN i površinu trapeza MBCN.',
        hint:'Pazi! Ako je |AM| : |MB| = 2 : 1, onda je |AM| : |AB| = 2 : 3 ⇒ k = 2/3, k² = 4/9!',
        steps:['|AM| : |AB| = 2 : (2 + 1) = 2 : 3 ⇒ k = 2/3 ⇒ k² = 4/9.','P(△AMN) = (4/9) · 72 = 32 cm².','P(MBCN) = 72 − 32 = 40 cm².'],
        rubric:'6 poena za k + 8 poena za P(△AMN) + 6 poena za P(MBCN).',
        answer:'k = 2/3,  P(△AMN) = 32 cm²,  P(MBCN) = 40 cm².'
      },
      {
        level:'advanced',points:20,topic:'Primena sličnosti u praksi (senka i plan)',
        prompt:'a) Štap visine 1,5 m baca senku 2 m. Koliko je visoko drvo koje u istom trenutku baca senku 16 m?<br>b) Na urbanističkom planu razmere 1 : 1 000 parcela ima površinu 8 cm². Izračunaj stvarnu površinu parcele u m² i arima.',
        hint:'a) H : 1,5 = 16 : 2;  b) 1 cm ↦ 10 m ⇒ 1 cm² ↦ 100 m²!',
        steps:['a) H = (1,5 · 16) / 2 = 12 m.','b) 1 cm ↦ 1 000 cm = 10 m ⇒ 1 cm² ↦ 10² = 100 m² ⇒ 8 cm² ↦ 800 m² = 8 ari.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) 12 m;  b) 800 m² (8 ari).'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Razmera duži i geometrijska sredina',
        prompt:'a) Odredi nesvodivu razmeru duži a = 24 cm i b = 0,6 m.<br>b) Izračunaj geometrijsku sredinu duži m = 3 cm i n = 12 cm.',
        hint:'a) 0,6 m = 60 cm;  b) x = √(m · n).',
        steps:['a) 24 : 60 = 2 : 5.','b) x = √(3 · 12) = √36 = 6 cm.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) 2 : 5;  b) x = 6 cm.'
      },
      {
        level:'basic',points:14,topic:'Talesova teorema u trouglu',
        prompt:'U △ABC prava MN paralelna je stranici BC (M ∈ AB, N ∈ AC). Ako je |AM| = 8 cm, |MB| = 4 cm, |AN| = 10 cm i |MN| = 10 cm, izračunaj |NC| i |BC|.',
        hint:'Prvo 8 : 4 = 10 : |NC|; zatim za |BC| uzmi ceo |AB| = 8 + 4 = 12 cm!',
        steps:['8 : 4 = 10 : |NC| ⇒ |NC| = 40 / 8 = 5 cm.','|AB| = 12 cm ⇒ 8 : 12 = 10 : |BC| ⇒ |BC| = 120 / 8 = 15 cm.'],
        rubric:'6 poena za |NC| + 8 poena za |BC|.',
        answer:'|NC| = 5 cm,  |BC| = 15 cm.'
      },
      {
        level:'medium',points:16,topic:'Sličnost trouglova u trapezu',
        prompt:'U trapezu ABCD (AB ∥ CD) osnovice su |AB| = 15 cm i |CD| = 10 cm, a dijagonale AC i BD se seku u tački S. Ako je |BD| = 20 cm, dokaži sličnost △ABS ∼ △CDS i izračunaj |BS| i |SD|.',
        hint:'Naizmenični uglovi daju UU ⇒ |BS| : |SD| = 15 : 10 = 3 : 2!',
        steps:['Zbog AB ∥ CD važi ∠SAB = ∠SCD i ∠SBA = ∠SDC ⇒ △ABS ∼ △CDS (stav UU).','|BS| : |SD| = 15 : 10 = 3 : 2 ⇒ 3t + 2t = 20 ⇒ t = 4.','|BS| = 12 cm, |SD| = 8 cm.'],
        rubric:'6 poena dokaz UU + 10 poena za |BS| i |SD|.',
        answer:'△ABS ∼ △CDS (UU);  |BS| = 12 cm,  |SD| = 8 cm.'
      },
      {
        level:'medium',points:18,topic:'Euklidove teoreme (obrnuti zadatak)',
        prompt:'Visina na hipotenuzu pravouglog trougla iznosi h = 6 cm, a projekcija jedne katete je p = 3 cm. Izračunaj drugi odsečak q, hipotenuzu c, katete a i b i površinu P trougla.',
        hint:'Iz h² = p · q nađi q, pa c = p + q, a = √(cp), b = √(cq) i P = (c · h)/2!',
        steps:['q = 6² / 3 = 36 / 3 = 12 cm;  c = 3 + 12 = 15 cm.','a = √(15 · 3) = √45 = 3√5 cm;  b = √(15 · 12) = √180 = 6√5 cm.','P = (15 · 6) / 2 = 45 cm².'],
        rubric:'6 poena za q i c + 6 poena za a i b + 6 poena za P.',
        answer:'q = 12 cm,  c = 15 cm,  a = 3√5 cm,  b = 6√5 cm,  P = 45 cm².'
      },
      {
        level:'advanced',points:20,topic:'Odnos obima i razlika površina (k²)',
        prompt:'Odnos obima dva slična trougla je O₁ : O₂ = 3 : 4, a razlika njihovih površina iznosi P₂ − P₁ = 28 cm². Izračunaj površine P₁ i P₂ oba trougla.',
        hint:'Iz O₁ : O₂ = 3 : 4 sledi P₁ : P₂ = 9 : 16 ⇒ P₁ = 9t, P₂ = 16t!',
        steps:['k = 3/4 ⇒ P₁ : P₂ = 9 : 16 ⇒ P₁ = 9t, P₂ = 16t.','16t − 9t = 28 ⇒ 7t = 28 ⇒ t = 4.','P₁ = 36 cm²,  P₂ = 64 cm².'],
        rubric:'8 poena postavljanje 9t i 16t + 6 poena za t + 6 poena za P₁ i P₂.',
        answer:'P₁ = 36 cm²,  P₂ = 64 cm².'
      },
      {
        level:'advanced',points:20,topic:'Primena sličnosti u praksi (senka i plan)',
        prompt:'a) Čovek visok 1,8 m baca senku 1,2 m. Koliko je visoka zgrada koja u istom trenutku baca senku 14 m?<br>b) Na planu razmere 1 : 500 pravougaono dvorište ima dimenzije 4 cm × 6 cm. Izračunaj stvarnu površinu dvorišta u m².',
        hint:'a) H : 1,8 = 14 : 1,2;  b) 1 cm ↦ 5 m ⇒ 1 cm² ↦ 25 m²!',
        steps:['a) H = (1,8 · 14) / 1,2 = 1,5 · 14 = 21 m.','b) P_plan = 24 cm²; 1 cm² ↦ 5² = 25 m² ⇒ P_stvarno = 24 · 25 = 600 m².'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) 21 m;  b) 600 m².'
      }
    ]
  },

  'g8-test-linearne':{
    title:'Završni test — Linearne jednačine, nejednačine i funkcija (8. razred)',
    subtitle:'Linearne jednačine i nejednačine sa razlomcima, intervali, tekstualni zadaci, linearna funkcija y = kx + n, grafik, nula, znak, tok, paralelne prave i primena.',
    durationMin:45,
    tools:'Sveska u kvadratiće, olovka i lenjir (bez digitrona)',
    advice:'U jednačinama množi sve članove sa NZS, kod nejednačina pazi na obrtanje znaka, a kod površine trougla sa osama uvek koristi apsolutne vrednosti!',
    tasks:[
      {
        level:'basic',points:12,topic:'Linearna jednačina sa razlomcima',
        prompt:'Reši jednačinu i uradi proveru: (x + 1)/3 − (x − 2)/4 = 1.',
        hint:'Pomnoži celu jednačinu sa NZS(3, 4) = 12 (i broj 1 na desnoj strani!) i pazi na minus ispred druge zagrade.',
        steps:['4(x + 1) − 3(x − 2) = 12 ⇒ 4x + 4 − 3x + 6 = 12.','x + 10 = 12 ⇒ x = 2. Provera: 3/3 − 0/4 = 1 ✓.'],
        rubric:'6 poena množenje sa 12 i zagrade + 6 poena rešenje i provera.',
        answer:'x = 2.'
      },
      {
        level:'basic',points:14,topic:'Linearna i dvojna nejednačina (intervali)',
        prompt:'a) Reši nejednačinu i zapiši interval: 4 − 3x ≥ 19.<br>b) Reši dvojnu nejednačinu −3 < 2x − 1 ≤ 5 i napiši sva njena cela rešenja.',
        hint:'a) Deljenje sa −3 OKREĆE znak ≥ u ≤!;  b) dodaj +1, pa podeli sa 2.',
        steps:['a) −3x ≥ 15 ⇒ x ≤ −5 ⇒ x ∈ (−∞, −5].','b) −2 < 2x ≤ 6 ⇒ −1 < x ≤ 3 ⇒ celi brojevi: 0, 1, 2, 3.'],
        rubric:'6 poena za a) + 8 poena za b).',
        answer:'a) (−∞, −5];  b) (−1, 3], celi: {0, 1, 2, 3}.'
      },
      {
        level:'medium',points:16,topic:'Tekstualni zadaci (godine i procenti)',
        prompt:'a) Otac ima 42, a sin 12 godina. Za koliko godina će otac biti 3 puta stariji od sina?<br>b) Patike su poskupele 20%, pa na sniženju pojeftinile 10% i sada koštaju 5 400 din. Kolika je bila početna cena?',
        hint:'a) 42 + x = 3(12 + x);  b) 1,2 · 0,9 · x = 1,08x = 5 400.',
        steps:['a) 42 + x = 36 + 3x ⇒ 2x = 6 ⇒ x = 3 godine.','b) 1,08x = 5 400 ⇒ x = 5 000 dinara.'],
        rubric:'8 poena za a) + 8 poena za b).',
        answer:'a) Za 3 godine;  b) 5 000 din.'
      },
      {
        level:'medium',points:18,topic:'Linearna funkcija kroz dve tačke',
        prompt:'Odredi linearnu funkciju y = kx + n čiji grafik prolazi kroz tačke A(1, 2) i B(3, 8), pa proveri da li tačka C(4, 11) pripada tom grafiku.',
        hint:'k = (y₂ − y₁)/(x₂ − x₁), zatim uvrsti A(1, 2) za n.',
        steps:['k = (8 − 2) / (3 − 1) = 6 / 2 = 3.','2 = 3 · 1 + n ⇒ n = −1 ⇒ y = 3x − 1.','Provera C(4, 11): 3 · 4 − 1 = 11 ✓ (pripada!).'],
        rubric:'8 poena za k + 6 poena za n + 4 poena provera tačke C.',
        answer:'y = 3x − 1; tačka C pripada grafiku.'
      },
      {
        level:'advanced',points:20,topic:'Analiza funkcije, nula, znak i trougao sa osama',
        prompt:'Data je prava 2x + y − 6 = 0. Prevedi je u eksplicitni oblik y = kx + n, odredi tok, preseke sa osama, nulu, znak funkcije (y > 0, y < 0) i površinu trougla koji grafik gradi sa koordinatnim osama.',
        hint:'y = −2x + 6 ⇒ k = −2 < 0 (opadajuća!); pazi na znak kod −2x + 6 > 0!',
        steps:['y = −2x + 6 ⇒ k = −2 (opadajuća), n = 6, Oy: (0, 6).','Nula: −2x + 6 = 0 ⇒ x₀ = 3, Ox: (3, 0).','Znak: y > 0 za x < 3; y < 0 za x > 3.','Površina: P = (|3| · |6|) / 2 = 9.'],
        rubric:'4 poena oblik i tok + 6 poena preseci i nula + 5 poena znak + 5 poena površina.',
        answer:'y = −2x + 6, opadajuća, x₀ = 3, (0, 6), y > 0 za x < 3, y < 0 za x > 3, P = 9.'
      },
      {
        level:'advanced',points:20,topic:'Paralelna prava i poređenje tarifa',
        prompt:'a) Odredi pravu paralelnu pravoj y = 3x − 4 koja prolazi kroz tačku M(2, 5).<br>b) Paket A košta 400 + 5x din, a paket B 100 + 11x din (x = broj minuta). Za koliko minuta koštaju isto, i koji je povoljniji za 70 minuta?',
        hint:'a) Paralelne imaju isti k = 3;  b) 400 + 5x = 100 + 11x.',
        steps:['a) 5 = 3 · 2 + n ⇒ n = −1 ⇒ y = 3x − 1.','b) 300 = 6x ⇒ x = 50 min (oba 650 din); za 70 min: A = 750 din, B = 870 din ⇒ povoljniji paket A.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) y = 3x − 1;  b) 50 min, za 70 min povoljniji paket A.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Linearna jednačina sa razlomcima',
        prompt:'Reši jednačinu i uradi proveru: (2x − 1)/3 − (x + 1)/2 = 1.',
        hint:'Pomnoži celu jednačinu sa NZS(3, 2) = 6: 2(2x − 1) − 3(x + 1) = 6!',
        steps:['4x − 2 − 3x − 3 = 6 ⇒ x − 5 = 6 ⇒ x = 11.','Provera: 21/3 − 12/2 = 7 − 6 = 1 ✓.'],
        rubric:'6 poena množenje sa 6 i zagrade + 6 poena rešenje i provera.',
        answer:'x = 11.'
      },
      {
        level:'basic',points:14,topic:'Linearna i dvojna nejednačina (intervali)',
        prompt:'a) Reši nejednačinu i zapiši interval: 7 − 2x > 15.<br>b) Reši dvojnu nejednačinu −5 ≤ 3x + 1 < 10 i napiši sva njena cela rešenja.',
        hint:'a) Deljenje sa −2 okreće > u <;  b) oduzmi 1, pa podeli sa 3.',
        steps:['a) −2x > 8 ⇒ x < −4 ⇒ x ∈ (−∞, −4).','b) −6 ≤ 3x < 9 ⇒ −2 ≤ x < 3 ⇒ celi: −2, −1, 0, 1, 2.'],
        rubric:'6 poena za a) + 8 poena za b).',
        answer:'a) (−∞, −4);  b) [−2, 3), celi: {−2, −1, 0, 1, 2}.'
      },
      {
        level:'medium',points:16,topic:'Tekstualni zadaci (kretanje i procenti)',
        prompt:'a) Dva automobila kreću istovremeno u susret iz gradova udaljenih 360 km brzinama 70 km/h i 50 km/h. Posle koliko sati se sreću i koliko pređe brži?<br>b) Posle sniženja od 25%, pa još 20%, jakna košta 4 800 din. Kolika je bila početna cena?',
        hint:'a) 70t + 50t = 360;  b) 0,75 · 0,80 · x = 0,6x = 4 800.',
        steps:['a) 120t = 360 ⇒ t = 3 h; brži pređe 70 · 3 = 210 km.','b) 0,6x = 4 800 ⇒ x = 8 000 dinara.'],
        rubric:'8 poena za a) + 8 poena za b).',
        answer:'a) 3 h, brži 210 km;  b) 8 000 din.'
      },
      {
        level:'medium',points:18,topic:'Linearna funkcija kroz dve tačke',
        prompt:'Odredi linearnu funkciju y = kx + n čiji grafik prolazi kroz tačke A(−1, 5) i B(2, −1), pa proveri da li tačka C(4, −5) pripada tom grafiku.',
        hint:'k = (−1 − 5) / (2 − (−1)) = −6 / 3 = −2!',
        steps:['k = −2; iz A(−1, 5): 5 = (−2)(−1) + n ⇒ n = 3 ⇒ y = −2x + 3.','Provera C(4, −5): −2 · 4 + 3 = −5 ✓ (pripada!).'],
        rubric:'8 poena za k + 6 poena za n + 4 poena provera tačke C.',
        answer:'y = −2x + 3; tačka C pripada grafiku.'
      },
      {
        level:'advanced',points:20,topic:'Analiza funkcije, nula, znak i trougao sa osama',
        prompt:'Data je prava 3x − y − 6 = 0. Prevedi je u eksplicitni oblik y = kx + n, odredi tok, preseke sa osama, nulu, znak funkcije (y > 0, y < 0) i površinu trougla koji grafik gradi sa koordinatnim osama.',
        hint:'y = 3x − 6 ⇒ k = 3 > 0 (rastuća), n = −6!',
        steps:['y = 3x − 6 ⇒ k = 3 (rastuća), n = −6, Oy: (0, −6).','Nula: 3x − 6 = 0 ⇒ x₀ = 2, Ox: (2, 0).','Znak: y > 0 za x > 2; y < 0 za x < 2.','Površina: P = (|2| · |−6|) / 2 = 6.'],
        rubric:'4 poena oblik i tok + 6 poena preseci i nula + 5 poena znak + 5 poena površina.',
        answer:'y = 3x − 6, rastuća, x₀ = 2, (0, −6), y > 0 za x > 2, y < 0 za x < 2, P = 6.'
      },
      {
        level:'advanced',points:20,topic:'Paralelna prava i primena (rezervoar)',
        prompt:'a) Odredi pravu paralelnu pravoj y = −2x + 5 koja prolazi kroz tačku M(3, 1).<br>b) U rezervoaru ima 120 l vode i ističe 15 l/min. Napiši funkciju V(t), koliko ostaje posle 5 min i za koliko min je prazan.',
        hint:'a) k = −2;  b) V(t) = −15t + 120 (opadajuća!).',
        steps:['a) 1 = −2 · 3 + n ⇒ n = 7 ⇒ y = −2x + 7.','b) V(t) = −15t + 120; V(5) = 45 l; V(t) = 0 ⇒ t = 8 min.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) y = −2x + 7;  b) V(t) = −15t + 120, 45 l, 8 min.'
      }
    ]
  },

  'g8-test-sistemi':{
    title:'Završni test — Sistemi linearnih jednačina (8. razred)',
    subtitle:'Metoda zamene, metoda suprotnih koeficijenata, složeni sistemi sa zagradama i razlomcima, diskusija broja rešenja sa parametrima i tekstualni problemi.',
    durationMin:45,
    tools:'Sveska u kvadratiće, olovka i lenjir (bez digitrona)',
    advice:'Kod složenih sistema prvo obe jednačine svedi na ax + by = c, a na kraju svako rešenje (x, y) proveri u OBE početne jednačine!',
    tasks:[
      {
        level:'basic',points:12,topic:'Metoda zamene',
        prompt:'Reši sistem metodom zamene i proveri rešenje: y = 2x − 1 i 3x + y = 14.',
        hint:'Zameni y = 2x − 1 u drugu jednačinu i reši po x!',
        steps:['3x + (2x − 1) = 14 ⇒ 5x = 15 ⇒ x = 3.','y = 2 · 3 − 1 = 5. Provera: 3·3 + 5 = 14 ✓.'],
        rubric:'6 poena zamena i x + 6 poena y i provera.',
        answer:'(3, 5).'
      },
      {
        level:'basic',points:14,topic:'Metoda suprotnih koeficijenata',
        prompt:'Reši sistem metodom suprotnih koeficijenata: 3x + 4y = 18 i 2x + 5y = 19.',
        hint:'Pomnoži prvu sa 2, a drugu sa (−3) da eliminišeš x (+6x i −6x)!',
        steps:['6x + 8y = 36 i −6x − 15y = −57 ⇒ −7y = −21 ⇒ y = 3.','3x + 12 = 18 ⇒ x = 2. Provera: 4 + 15 = 19 ✓.'],
        rubric:'8 poena eliminacija i y + 6 poena za x i proveru.',
        answer:'(2, 3).'
      },
      {
        level:'medium',points:16,topic:'Složeni sistem sa zagradama',
        prompt:'Sredi jednačine u kanonski oblik i reši sistem: 2(x + 1) − 3(y − 1) = 4 i 3(x − 2) + 2(y + 1) = 14.',
        hint:'I: 2x − 3y = −1;  II: 3x + 2y = 18 ⇒ pomnoži I sa 2, II sa 3!',
        steps:['I: 2x − 3y = −1;  II: 3x + 2y = 18.','I·2 + II·3: (4x − 6y = −2) + (9x + 6y = 54) ⇒ 13x = 52 ⇒ x = 4, y = 3.'],
        rubric:'6 poena kanonski oblik + 10 poena tačno rešenje.',
        answer:'(4, 3).'
      },
      {
        level:'medium',points:18,topic:'Složeni sistem sa razlomcima',
        prompt:'Reši sistem: (x + 1)/2 + (y − 1)/3 = 3 i (x + 1)/4 − (y − 2)/2 = 0.',
        hint:'I pomnoži sa 6 (i desnu stranu 3!), a II sa 4 (pazi na minus ispred druge zagrade!).',
        steps:['I(·6): 3x + 3 + 2y − 2 = 18 ⇒ 3x + 2y = 17.','II(·4): x + 1 − 2y + 4 = 0 ⇒ x − 2y = −5.','Sabiranjem: 4x = 12 ⇒ x = 3;  3 − 2y = −5 ⇒ y = 4.'],
        rubric:'8 poena oslobađanje od razlomaka + 10 poena rešenje.',
        answer:'(3, 4).'
      },
      {
        level:'advanced',points:20,topic:'Diskusija sistema sa parametrima',
        prompt:'a) Odredi m tako da sistem 3x + 2y = 7 i 6x + my = 10 NEMA rešenja.<br>b) Odredi m i n tako da sistem 2x − 3y = 5 i mx + 9y = n ima BESKONAČNO mnogo rešenja.',
        hint:'a) a₁/a₂ = b₁/b₂ ≠ c₁/c₂;  b) 2/m = (−3)/9 = 5/n = −1/3.',
        steps:['a) 3/6 = 2/m ⇒ m = 4 (7/10 ≠ 1/2 ✓).','b) (−3)/9 = −1/3 ⇒ 2/m = −1/3 ⇒ m = −6;  5/n = −1/3 ⇒ n = −15.'],
        rubric:'8 poena za a) + 12 poena za b).',
        answer:'a) m = 4;  b) m = −6, n = −15.'
      },
      {
        level:'advanced',points:20,topic:'Tekstualni problemi (cene i čamac)',
        prompt:'a) Tri sveske i dve olovke koštaju 410 din, a dve sveske i pet olovaka 420 din. Koliko košta sveska, a koliko olovka?<br>b) Čamac niz reku za 2 h pređe 44 km, a uz reku za 3 h pređe 42 km. Odredi brzinu čamca v i reke r.',
        hint:'a) 3x + 2y = 410 i 2x + 5y = 420;  b) v + r = 22 i v − r = 14.',
        steps:['a) 6x + 4y = 820 i −6x − 15y = −1 260 ⇒ −11y = −440 ⇒ y = 40 din, x = 110 din.','b) v + r = 22, v − r = 14 ⇒ 2v = 36 ⇒ v = 18 km/h, r = 4 km/h.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) sveska 110 din, olovka 40 din;  b) v = 18 km/h, r = 4 km/h.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Metoda zamene',
        prompt:'Reši sistem metodom zamene i proveri rešenje: x − 2y = 1 i 3x + 4y = 13.',
        hint:'Iz prve izrazi x = 2y + 1 i zameni u zagradama u drugu!',
        steps:['3(2y + 1) + 4y = 13 ⇒ 10y = 10 ⇒ y = 1.','x = 2 · 1 + 1 = 3. Provera: 9 + 4 = 13 ✓.'],
        rubric:'6 poena zamena i y + 6 poena x i provera.',
        answer:'(3, 1).'
      },
      {
        level:'basic',points:14,topic:'Metoda suprotnih koeficijenata',
        prompt:'Reši sistem metodom suprotnih koeficijenata: 4x + 3y = 10 i 3x + 5y = 13.',
        hint:'Pomnoži prvu sa 3, drugu sa (−4) da dobiješ +12x i −12x!',
        steps:['12x + 9y = 30 i −12x − 20y = −52 ⇒ −11y = −22 ⇒ y = 2.','4x + 6 = 10 ⇒ x = 1. Provera: 3 + 10 = 13 ✓.'],
        rubric:'8 poena eliminacija i y + 6 poena za x i proveru.',
        answer:'(1, 2).'
      },
      {
        level:'medium',points:16,topic:'Složeni sistem sa zagradama',
        prompt:'Sredi jednačine u kanonski oblik i reši sistem: 3(x + 1) − 2(y − 2) = 12 i 2(x − 1) + (y + 3) = 9.',
        hint:'I: 3x − 2y = 5;  II: 2x + y = 8 ⇒ pomnoži II sa 2!',
        steps:['I: 3x − 2y = 5;  II: 2x + y = 8.','II·2: 4x + 2y = 16; sabiranjem sa I: 7x = 21 ⇒ x = 3, y = 2.'],
        rubric:'6 poena kanonski oblik + 10 poena tačno rešenje.',
        answer:'(3, 2).'
      },
      {
        level:'medium',points:18,topic:'Složeni sistem sa razlomcima',
        prompt:'Reši sistem: x/2 + y/3 = 5 i x/4 − y/6 = 1/2.',
        hint:'I pomnoži sa 6, a II sa 12 ⇒ suprotni koeficijenti +2y i −2y!',
        steps:['I(·6): 3x + 2y = 30;  II(·12): 3x − 2y = 6.','Sabiranjem: 6x = 36 ⇒ x = 6;  18 + 2y = 30 ⇒ y = 6.'],
        rubric:'8 poena oslobađanje od razlomaka + 10 poena rešenje.',
        answer:'(6, 6).'
      },
      {
        level:'advanced',points:20,topic:'Diskusija sistema sa parametrima',
        prompt:'a) Odredi m tako da sistem 4x − 2y = 6 i 2x + my = 5 NEMA rešenja.<br>b) Odredi m i n tako da sistem 3x − y = 4 i mx + 3y = n ima BESKONAČNO mnogo rešenja.',
        hint:'a) 4/2 = (−2)/m;  b) 3/m = (−1)/3 = 4/n.',
        steps:['a) 2 = −2/m ⇒ m = −1 (6/5 ≠ 2 ✓).','b) 3/m = −1/3 ⇒ m = −9;  4/n = −1/3 ⇒ n = −12.'],
        rubric:'8 poena za a) + 12 poena za b).',
        answer:'a) m = −1;  b) m = −9, n = −12.'
      },
      {
        level:'advanced',points:20,topic:'Tekstualni problemi (cifre i ulaznice)',
        prompt:'a) Zbir cifara dvocifrenog broja je 11. Zamenom mesta cifara dobija se broj za 27 veći od početnog. Odredi taj broj.<br>b) Prodato je 150 ulaznica za 51 000 din (dečje 300 din, odrasli 400 din). Koliko je prodato kojih?',
        hint:'a) x + y = 11 i y − x = 3;  b) x + y = 150 i 3x + 4y = 510.',
        steps:['a) 2y = 14 ⇒ y = 7, x = 4 ⇒ broj 47 (provera: 74 − 47 = 27 ✓).','b) (3x + 4y = 510) − (3x + 3y = 450) ⇒ y = 60 (odrasli), x = 90 (dečje).'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) 47;  b) 90 dečjih i 60 za odrasle.'
      }
    ]
  },

  'g8-test-prizma-piramida':{
    title:'Završni test — Prostor, prizma i piramida (8. razred)',
    subtitle:'Ortogonalna projekcija, kocka i kvadar (D, P, V), prava i pravilna prizma (n = 3, 4, 6), pravilna četvorostrana i šestostrana piramida i složena tela.',
    durationMin:45,
    tools:'Sveska u kvadratiće, olovka i geometrijski pribor (bez digitrona)',
    advice:'Uvek nacrtaj skicu osnove ili karakterističnog trougla, proveri 2B kod prizme i /3 kod piramide, i ostavi tačan zapis sa √3!',
    tasks:[
      {
        level:'basic',points:12,topic:'Ortogonalna projekcija i kocka',
        prompt:'a) Duž AB = 13 cm (A ∈ α) ima kraj B na rastojanju 5 cm od ravni α. Izračunaj dužinu njene projekcije na α.<br>b) Prostorna dijagonala kocke je D = 6√3 cm. Izračunaj P i V kocke.',
        hint:'a) p = √(13² − 5²);  b) D = a√3 ⇒ a = 6 cm!',
        steps:['a) p = √(169 − 25) = √144 = 12 cm.','b) a = 6 cm ⇒ P = 6 · 36 = 216 cm²;  V = 6³ = 216 cm³.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) 12 cm;  b) P = 216 cm², V = 216 cm³.'
      },
      {
        level:'basic',points:14,topic:'Kvadar (D, P i V)',
        prompt:'Ivice kvadra iznose a = 3 cm, b = 4 cm i c = 12 cm. Izračunaj prostornu dijagonalu D, površinu P i zapreminu V kvadra.',
        hint:'D = √(a² + b² + c²);  P = 2(ab + bc + ac);  V = abc.',
        steps:['D = √(9 + 16 + 144) = √169 = 13 cm.','P = 2(12 + 48 + 36) = 192 cm²;  V = 3 · 4 · 12 = 144 cm³.'],
        rubric:'5 poena za D + 5 poena za P + 4 poena za V.',
        answer:'D = 13 cm,  P = 192 cm²,  V = 144 cm³.'
      },
      {
        level:'medium',points:16,topic:'Prava trostrana prizma',
        prompt:'Osnova prave prizme je pravougli trougao kateta 6 cm i 8 cm, a visina prizme je H = 12 cm. Izračunaj površinu P i zapreminu V prizme.',
        hint:'Prvo hipotenuza c = 10 cm, zatim B = 24, O_B = 24, M = O_B · H, P = 2B + M!',
        steps:['c = 10 cm, B = 24 cm², O_B = 24 cm ⇒ M = 288 cm².','P = 2 · 24 + 288 = 336 cm²;  V = 24 · 12 = 288 cm³.'],
        rubric:'6 poena za c, B i M + 5 poena za P + 5 poena za V.',
        answer:'P = 336 cm²,  V = 288 cm³.'
      },
      {
        level:'medium',points:18,topic:'Pravilna šestostrana prizma',
        prompt:'Pravilna šestostrana prizma ima osnovnu ivicu a = 4 cm i najdužu prostornu dijagonalu D = 10 cm. Izračunaj visinu H, površinu P i zapreminu V.',
        hint:'Najduža dijagonala osnove je d_d = 2a = 8 cm ⇒ H = √(10² − 8²) = 6 cm!',
        steps:['H = √(100 − 64) = 6 cm;  B = (3 · 16 · √3)/2 = 24√3 cm²;  M = 6 · 4 · 6 = 144 cm².','P = (48√3 + 144) cm²;  V = 24√3 · 6 = 144√3 cm³.'],
        rubric:'6 poena za H + 6 poena za P + 6 poena za V.',
        answer:'H = 6 cm,  P = (48√3 + 144) cm²,  V = 144√3 cm³.'
      },
      {
        level:'advanced',points:20,topic:'Pravilna četvorostrana piramida',
        prompt:'Pravilna četvorostrana piramida ima osnovnu ivicu a = 10 cm i visinu H = 12 cm. Izračunaj apotemu h, površinu P i zapreminu V piramide.',
        hint:'a/2 = 5 cm ⇒ h = √(12² + 5²) = 13 cm; M = 2ah; V = a²H / 3!',
        steps:['h = √(144 + 25) = 13 cm.','B = 100 cm², M = 2 · 10 · 13 = 260 cm² ⇒ P = 360 cm².','V = (100 · 12) / 3 = 400 cm³.'],
        rubric:'6 poena za h + 7 poena za P + 7 poena za V.',
        answer:'h = 13 cm,  P = 360 cm²,  V = 400 cm³.'
      },
      {
        level:'advanced',points:20,topic:'Šestostrana piramida i složeno telo',
        prompt:'a) Pravilna šestostrana piramida ima a = 6 cm i H = 8 cm. Izračunaj bočnu ivicu s i zapreminu V.<br>b) Na kocku ivice 6 cm postavljena je četvorostrana piramida iste osnove i visine 4 cm. Izračunaj P i V složenog tela.',
        hint:'a) R = a = 6 ⇒ s = 10 cm;  b) h = 5 cm ⇒ P = 5a² + 2ah, V = a³ + a²H/3!',
        steps:['a) s = √(36 + 64) = 10 cm;  B = 54√3 ⇒ V = (54√3 · 8)/3 = 144√3 cm³.','b) P = 5 · 36 + 2 · 6 · 5 = 240 cm²;  V = 216 + 48 = 264 cm³.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) s = 10 cm, V = 144√3 cm³;  b) P = 240 cm², V = 264 cm³.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Ortogonalna projekcija i kocka',
        prompt:'a) Duž AB = 17 cm (A ∈ α) ima kraj B na rastojanju 8 cm od ravni α. Izračunaj dužinu njene projekcije na α.<br>b) Dijagonala strane kocke je d = 8√2 cm. Izračunaj P i V kocke.',
        hint:'a) p = √(17² − 8²);  b) d = a√2 ⇒ a = 8 cm!',
        steps:['a) p = √(289 − 64) = √225 = 15 cm.','b) a = 8 cm ⇒ P = 6 · 64 = 384 cm²;  V = 8³ = 512 cm³.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) 15 cm;  b) P = 384 cm², V = 512 cm³.'
      },
      {
        level:'basic',points:14,topic:'Kvadar (D, P i V)',
        prompt:'Ivice kvadra iznose a = 2 cm, b = 3 cm i c = 6 cm. Izračunaj prostornu dijagonalu D, površinu P i zapreminu V kvadra.',
        hint:'D = √(4 + 9 + 36) = 7 cm!',
        steps:['D = √49 = 7 cm.','P = 2(6 + 18 + 12) = 72 cm²;  V = 2 · 3 · 6 = 36 cm³.'],
        rubric:'5 poena za D + 5 poena za P + 4 poena za V.',
        answer:'D = 7 cm,  P = 72 cm²,  V = 36 cm³.'
      },
      {
        level:'medium',points:16,topic:'Prava prizma čija je osnova romb',
        prompt:'Osnova prave prizme je romb dijagonala 12 cm i 16 cm, a visina prizme je H = 10 cm. Izračunaj površinu P i zapreminu V prizme.',
        hint:'a = √(6² + 8²) = 10 cm, B = (12 · 16)/2 = 96 cm², O_B = 40 cm!',
        steps:['B = 96 cm², a = 10 cm, O_B = 40 cm ⇒ M = 400 cm².','P = 2 · 96 + 400 = 592 cm²;  V = 96 · 10 = 960 cm³.'],
        rubric:'6 poena za a, B i M + 5 poena za P + 5 poena za V.',
        answer:'P = 592 cm²,  V = 960 cm³.'
      },
      {
        level:'medium',points:18,topic:'Pravilna šestostrana prizma',
        prompt:'Pravilna šestostrana prizma ima osnovnu ivicu a = 6 cm i visinu H = 5 cm. Izračunaj najdužu prostornu dijagonalu D, površinu P i zapreminu V.',
        hint:'d_d = 2a = 12 cm ⇒ D = √(12² + 5²) = 13 cm; B = 54√3!',
        steps:['D = √(144 + 25) = 13 cm;  B = 54√3 cm²;  M = 6 · 6 · 5 = 180 cm².','P = (108√3 + 180) cm²;  V = 54√3 · 5 = 270√3 cm³.'],
        rubric:'6 poena za D + 6 poena za P + 6 poena za V.',
        answer:'D = 13 cm,  P = (108√3 + 180) cm²,  V = 270√3 cm³.'
      },
      {
        level:'advanced',points:20,topic:'Pravilna četvorostrana piramida (obrnuti)',
        prompt:'Površina osnove pravilne četvorostrane piramide je B = 144 cm², a površina omotača M = 240 cm². Izračunaj osnovnu ivicu a, apotemu h, visinu H, površinu P i zapreminu V.',
        hint:'a = √144 = 12, h = 240 / 24 = 10, H = √(10² − 6²) = 8!',
        steps:['a = 12 cm, h = 10 cm, H = 8 cm.','P = 144 + 240 = 384 cm²;  V = (144 · 8) / 3 = 384 cm³.'],
        rubric:'8 poena za a, h i H + 6 poena za P + 6 poena za V.',
        answer:'a = 12 cm, h = 10 cm, H = 8 cm, P = 384 cm², V = 384 cm³.'
      },
      {
        level:'advanced',points:20,topic:'Šestostrana piramida i prelivanje vode',
        prompt:'a) Pravilna šestostrana piramida ima a = 4 cm i apotemu h = 4 cm. Izračunaj H, P i V.<br>b) Voda iz pune piramide (B = 45 cm², H = 12 cm) prespe se u prazan kvadar osnove 30 cm². Do koje visine h dolazi voda?',
        hint:'a) r = 2√3 (r² = 12) ⇒ H = 2 cm;  b) V = 180 cm³ ⇒ h = 180 / 30!',
        steps:['a) H = √(16 − 12) = 2 cm; B = 24√3, M = 48 ⇒ P = (24√3 + 48) cm², V = 16√3 cm³.','b) V = (45 · 12)/3 = 180 cm³ ⇒ h = 180 / 30 = 6 cm.'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) H = 2 cm, P = (24√3 + 48) cm², V = 16√3 cm³;  b) h = 6 cm.'
      }
    ]
  },

  'g8-test-obrtna-tela':{
    title:'Završni test — Obrtna tela (valjak, kupa i lopta · 8. razred)',
    subtitle:'Valjak i ravnostrani valjak, osni preseci, kupa i kružni isečak omotača, lopta i presek ravni, složena obrtna tela i pretapanje.',
    durationMin:45,
    tools:'Sveska u kvadratiće, olovka i geometrijski pribor (bez digitrona)',
    advice:'Uvek proveri da li je dat poluprečnik r ili prečnik 2r, nacrtaj pravougli trougao za izvodnicu s i presek lopte, i ostavi tačan rezultat sa π!',
    tasks:[
      {
        level:'basic',points:12,topic:'Valjak — površina i zapremina',
        prompt:'Prečnik osnove valjka je 8 cm, a visina valjka je H = 7 cm. Izračunaj površinu P i zapreminu V valjka (ostavi tačno π).',
        hint:'Prvo r = 8 / 2 = 4 cm ⇒ P = 2rπ(r + H), V = r²πH!',
        steps:['r = 4 cm, B = 16π cm², M = 56π cm².','P = 32π + 56π = 88π cm²;  V = 16π · 7 = 112π cm³.'],
        rubric:'4 poena za r, B i M + 4 poena za P + 4 poena za V.',
        answer:'P = 88π cm²,  V = 112π cm³.'
      },
      {
        level:'basic',points:14,topic:'Osni presek i ravnostrani valjak',
        prompt:'a) Površina osnog preseka valjka je 60 cm². Kolika je površina njegovog omotača M?<br>b) Dijagonala osnog preseka ravnostranog valjka je d = 10√2 cm. Izračunaj P i V tog valjka.',
        hint:'a) M = P_op · π;  b) 2r = 10 ⇒ r = 5 cm, H = 10 cm!',
        steps:['a) M = 60π cm².','b) r = 5 cm, H = 10 cm ⇒ P = 6 · 25π = 150π cm²;  V = 2 · 125π = 250π cm³.'],
        rubric:'4 poena za a) + 10 poena za b).',
        answer:'a) M = 60π cm²;  b) P = 150π cm², V = 250π cm³.'
      },
      {
        level:'medium',points:16,topic:'Kupa — Pitagora, P i V',
        prompt:'Poluprečnik osnove kupe je r = 6 cm, a visina H = 8 cm. Izračunaj izvodnicu s, površinu P, zapreminu V i centralni ugao α razvijenog omotača.',
        hint:'s = √(6² + 8²) = 10 cm;  α = (r/s) · 360°!',
        steps:['s = 10 cm;  P = 6π(6 + 10) = 96π cm²;  V = (36π · 8)/3 = 96π cm³.','α = (6/10) · 360° = 216°.'],
        rubric:'4 poena za s + 4 poena za P + 4 poena za V + 4 poena za α.',
        answer:'s = 10 cm,  P = 96π cm²,  V = 96π cm³,  α = 216°.'
      },
      {
        level:'medium',points:18,topic:'Razvijanje omotača kupe i ravnostrana kupa',
        prompt:'a) Kružni isečak poluprečnika 15 cm i ugla 216° savijen je u omotač kupe. Izračunaj r, H i V kupe.<br>b) Površina ravnostrane kupe je P = 75π cm². Izračunaj poluprečnik r i izvodnicu s.',
        hint:'a) s = 15, r = 15 · (216/360) = 9 ⇒ H = 12;  b) 3r²π = 75π!',
        steps:['a) r = 9 cm, H = 12 cm ⇒ V = (81π · 12)/3 = 324π cm³.','b) r² = 25 ⇒ r = 5 cm, s = 2r = 10 cm.'],
        rubric:'10 poena za a) + 8 poena za b).',
        answer:'a) r = 9 cm, H = 12 cm, V = 324π cm³;  b) r = 5 cm, s = 10 cm.'
      },
      {
        level:'advanced',points:20,topic:'Lopta i presek ravni',
        prompt:'a) Zapremina lopte iznosi V = 288π cm³. Izračunaj poluprečnik R i površinu sfere P.<br>b) Lopta poluprečnika R = 13 cm presečena je ravni na rastojanju 5 cm od centra. Izračunaj obim i površinu preseka.',
        hint:'a) (4/3)R³ = 288 ⇒ R³ = 216 ⇒ R = 6 cm;  b) r_p = √(13² − 5²) = 12 cm!',
        steps:['a) R = 6 cm ⇒ P = 4 · 36π = 144π cm².','b) r_p = 12 cm ⇒ O_p = 24π cm, P_p = 144π cm².'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) R = 6 cm, P = 144π cm²;  b) O_p = 24π cm, P_p = 144π cm².'
      },
      {
        level:'advanced',points:20,topic:'Složena obrtna tela (silos i pretapanje)',
        prompt:'a) Silos čine valjak (r = 3 m, H₁ = 6 m) i kupa iste osnove visine H₂ = 4 m. Izračunaj ukupnu površinu P (sa dnom) i zapreminu V.<br>b) Koliko olovnih kuglica poluprečnika 2 cm se može izliti od jedne kugle poluprečnika 6 cm?',
        hint:'a) s = 5 m, P = B + M_valj + M_kup;  b) n = (6/2)³!',
        steps:['a) s = 5 m;  P = 9π + 36π + 15π = 60π m²;  V = 54π + 12π = 66π m³.','b) n = 3³ = 27 kuglica.'],
        rubric:'14 poena za a) + 6 poena za b).',
        answer:'a) P = 60π m², V = 66π m³;  b) 27 kuglica.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Valjak — površina i zapremina',
        prompt:'Prečnik osnove valjka je 10 cm, a visina H = 6 cm. Izračunaj površinu P i zapreminu V valjka (ostavi tačno π).',
        hint:'Prvo r = 5 cm ⇒ P = 2rπ(r + H), V = r²πH!',
        steps:['r = 5 cm, B = 25π cm², M = 60π cm².','P = 50π + 60π = 110π cm²;  V = 25π · 6 = 150π cm³.'],
        rubric:'4 poena za r, B i M + 4 poena za P + 4 poena za V.',
        answer:'P = 110π cm²,  V = 150π cm³.'
      },
      {
        level:'basic',points:14,topic:'Osni presek i ravnostrani valjak',
        prompt:'a) Površina osnog preseka valjka je 84 cm². Kolika je površina njegovog omotača M?<br>b) Površina osnog preseka ravnostranog valjka je 64 cm². Izračunaj P i V tog valjka.',
        hint:'a) M = P_op · π;  b) (2r)² = 64 ⇒ r = 4 cm, H = 8 cm!',
        steps:['a) M = 84π cm².','b) r = 4 cm, H = 8 cm ⇒ P = 6 · 16π = 96π cm²;  V = 2 · 64π = 128π cm³.'],
        rubric:'4 poena za a) + 10 poena za b).',
        answer:'a) M = 84π cm²;  b) P = 96π cm², V = 128π cm³.'
      },
      {
        level:'medium',points:16,topic:'Kupa — Pitagora, P i V',
        prompt:'Poluprečnik osnove kupe je r = 5 cm, a izvodnica s = 13 cm. Izračunaj visinu H, površinu P, zapreminu V i površinu osnog preseka P_op.',
        hint:'H = √(13² − 5²) = 12 cm;  P_op = r · H!',
        steps:['H = 12 cm;  P = 5π(5 + 13) = 90π cm²;  V = (25π · 12)/3 = 100π cm³.','P_op = 5 · 12 = 60 cm².'],
        rubric:'4 poena za H + 4 poena za P + 4 poena za V + 4 poena za P_op.',
        answer:'H = 12 cm,  P = 90π cm²,  V = 100π cm³,  P_op = 60 cm².'
      },
      {
        level:'medium',points:18,topic:'Razvijanje omotača kupe i ravnostrana kupa',
        prompt:'a) Kružni isečak poluprečnika 10 cm i ugla 288° savijen je u omotač kupe. Izračunaj r, H i V kupe.<br>b) Površina ravnostrane kupe je P = 108π cm². Izračunaj poluprečnik r i visinu H.',
        hint:'a) s = 10, r = 10 · (288/360) = 8 ⇒ H = 6;  b) 3r²π = 108π!',
        steps:['a) r = 8 cm, H = 6 cm ⇒ V = (64π · 6)/3 = 128π cm³.','b) r² = 36 ⇒ r = 6 cm, H = 6√3 cm.'],
        rubric:'10 poena za a) + 8 poena za b).',
        answer:'a) r = 8 cm, H = 6 cm, V = 128π cm³;  b) r = 6 cm, H = 6√3 cm.'
      },
      {
        level:'advanced',points:20,topic:'Lopta i presek ravni',
        prompt:'a) Površina sfere je P = 324π cm². Izračunaj poluprečnik R i zapreminu lopte V.<br>b) Presek lopte ravni na rastojanju 6 cm od centra ima površinu 64π cm². Izračunaj površinu P cele lopte.',
        hint:'a) 4R² = 324 ⇒ R = 9 cm;  b) r_p = 8 ⇒ R = 10 cm!',
        steps:['a) R = 9 cm ⇒ V = (4/3) · 729π = 972π cm³.','b) R = √(6² + 8²) = 10 cm ⇒ P = 4 · 100π = 400π cm².'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) R = 9 cm, V = 972π cm³;  b) P = 400π cm².'
      },
      {
        level:'advanced',points:20,topic:'Složena obrtna tela (kapsula i pretapanje)',
        prompt:'a) Kapsula se sastoji od valjka (r = 3 cm, H = 8 cm) i po jedne polulopte istog poluprečnika na oba kraja. Izračunaj P i V.<br>b) Olovna kugla poluprečnika R = 6 cm pretopi se u valjak poluprečnika r = 6 cm. Kolika je visina H valjka?',
        hint:'a) Dve polulopte = 1 lopta;  b) 288π = 36πH!',
        steps:['a) P = 48π + 36π = 84π cm²;  V = 72π + 36π = 108π cm³.','b) (4/3)·216π = 36πH ⇒ 288 = 36H ⇒ H = 8 cm.'],
        rubric:'14 poena za a) + 6 poena za b).',
        answer:'a) P = 84π cm², V = 108π cm³;  b) H = 8 cm.'
      }
    ]
  },

  'g8-probni-mala-matura':{
    title:'Probni završni ispit — Mala matura (Komplet A i Komplet B · 100 poena / 20 bodova)',
    subtitle:'Kompletna simulacija Završnog ispita iz matematike (5–8. razred) kroz svih 5 ispitnih oblasti: Brojevi, Algebra i funkcije, Geometrija u ravni, Stereometrija i merenje, i Obrada podataka.',
    durationMin:120,
    tools:'Plava hemijska olovka, grafitna olovka, gumica, lenjir, trougao i šestar (bez digitrona)',
    advice:'Rasporedi 120 minuta u 3 prolaza, proveri sve merne jedinice, uvrsti rešenja jednačina nazad radi provere i na kraju prepiši sve odgovore hemijskom olovkom!',
    tasks:[
      {
        level:'basic',points:12,topic:'Domen 1 — Brojevi, procenti i stepeni',
        prompt:'a) Izračunaj tačnu vrednost: (3/4 − 0,5) : (1/2)² + (−2)³ · (1/4).<br>b) Posle sniženja od 20%, a zatim još 10%, bicikl košta 21 600 din. Kolika je bila početna cena?',
        hint:'a) 1/4 : 1/4 = 1;  b) 0,8 · 0,9 · x = 0,72x = 21 600!',
        steps:['a) 1 + (−2) = −1.','b) 0,72x = 21 600 ⇒ x = 30 000 dinara.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) −1;  b) 30 000 dinara.'
      },
      {
        level:'basic',points:14,topic:'Domen 2 — Polinomi i linearna nejednačina',
        prompt:'a) Sredi izraz P(x) = (x + 3)² − (x − 2)(x + 2) i izračunaj P(−2).<br>b) Reši nejednačinu 7 − 2x > 13 i zapiši najveće celo rešenje.',
        hint:'a) Pazi na minus ispred (x² − 4);  b) deljenje sa −2 okreće znak!',
        steps:['a) P(x) = x² + 6x + 9 − x² + 4 = 6x + 13 ⇒ P(−2) = 1.','b) −2x > 6 ⇒ x < −3 ⇒ najveći ceo broj je −4.'],
        rubric:'8 poena za a) + 6 poena za b).',
        answer:'a) P(x) = 6x + 13, P(−2) = 1;  b) x < −3 (najveći ceo: −4).'
      },
      {
        level:'medium',points:16,topic:'Domen 2 — Linearna funkcija i sistem jednačina',
        prompt:'a) Odredi preseke prave 2x + y − 6 = 0 sa koordinatnim osama i površinu trougla koji gradi sa osama.<br>b) Reši sistem jednačina: 3x + 2y = 13 i 5x − 2y = 11.',
        hint:'a) y = −2x + 6 ⇒ (0, 6) i (3, 0);  b) saberi jednačine direktno!',
        steps:['a) A(3, 0), B(0, 6) ⇒ P = (3 · 6) / 2 = 9.','b) 8x = 24 ⇒ x = 3;  9 + 2y = 13 ⇒ y = 2 ⇒ (3, 2).'],
        rubric:'8 poena za a) + 8 poena za b).',
        answer:'a) A(3, 0), B(0, 6), P = 9;  b) (3, 2).'
      },
      {
        level:'medium',points:18,topic:'Domen 3 — Geometrija u ravni (trapez, krug, sličnost)',
        prompt:'a) Jednakokraki trapez ima osnovice a = 18 cm, b = 6 cm i krak c = 10 cm. Izračunaj površinu P.<br>b) Odnos obima dva slična trougla je 2 : 3. Ako je površina manjeg 20 cm², kolika je površina većeg?',
        hint:'a) x = (18 − 6)/2 = 6 ⇒ h = 8 cm;  b) P₁ / P₂ = k² = 4 / 9!',
        steps:['a) h = √(100 − 36) = 8 cm ⇒ P = ((18 + 6)/2) · 8 = 96 cm².','b) 20 / P₂ = 4 / 9 ⇒ P₂ = 45 cm².'],
        rubric:'10 poena za a) + 8 poena za b).',
        answer:'a) P = 96 cm²;  b) P₂ = 45 cm².'
      },
      {
        level:'advanced',points:20,topic:'Domen 4 — Stereometrija i merenje (piramida, kupa, litri)',
        prompt:'a) Akvarijum dimenzija 80 cm × 50 cm × 40 cm napunjen je do 75% visine. Koliko litara vode ima u njemu?<br>b) Pravilna četvorostrana piramida ima a = 10 cm i H = 12 cm. Izračunaj površinu P i zapreminu V.',
        hint:'a) 8 × 5 × 4 dm = 160 l;  b) h = √(12² + 5²) = 13 cm!',
        steps:['a) 0,75 · 160 = 120 litara.','b) h = 13 cm ⇒ P = 100 + 260 = 360 cm²;  V = (100 · 12)/3 = 400 cm³.'],
        rubric:'8 poena za a) + 12 poena za b).',
        answer:'a) 120 l;  b) P = 360 cm², V = 400 cm³.'
      },
      {
        level:'advanced',points:20,topic:'Domen 5 — Obrada podataka i složeno obrtno telo',
        prompt:'a) Na kružnom dijagramu ankete 120 učenika sektor za košarku ima ugao 108°. Koliko učenika i koliko % bira košarku?<br>b) Silos čine valjak (r = 3 m, H₁ = 6 m) i kupa (r = 3 m, H₂ = 4 m). Izračunaj ukupnu površinu P (sa dnom) i zapreminu V.',
        hint:'a) 108 / 3,6 = 30%;  b) s = 5 m, P = B + M_valj + M_kup!',
        steps:['a) 108 / 3,6 = 30% ⇒ 0,30 · 120 = 36 učenika.','b) s = 5 m ⇒ P = 9π + 36π + 15π = 60π m²;  V = 54π + 12π = 66π m³.'],
        rubric:'8 poena za a) + 12 poena za b).',
        answer:'a) 30% (36 učenika);  b) P = 60π m², V = 66π m³.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Domen 1 — Brojevi, koreni i procenti',
        prompt:'a) Izračunaj tačnu vrednost: √50 + √32 − 10/√2.<br>b) Posle poskupljenja od 25% ulaznica košta 1 500 din. Koliko je koštala pre poskupljenja?',
        hint:'a) 5√2 + 4√2 − 5√2;  b) 1,25 · x = 1 500!',
        steps:['a) 5√2 + 4√2 − 5√2 = 4√2.','b) x = 1 500 / 1,25 = 1 200 din.'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) 4√2;  b) 1 200 din.'
      },
      {
        level:'basic',points:14,topic:'Domen 2 — Rastavljanje polinoma i jednačina sa razlomcima',
        prompt:'a) Rastavi potpuno na činioce: 5a² − 20.<br>b) Reši jednačinu: (x + 2)/3 − (x − 1)/4 = 2.',
        hint:'a) Izvuci 5, pa razlika kvadrata;  b) pomnoži sve sa 12!',
        steps:['a) 5(a² − 4) = 5(a − 2)(a + 2).','b) 4(x + 2) − 3(x − 1) = 24 ⇒ x + 11 = 24 ⇒ x = 13.'],
        rubric:'6 poena za a) + 8 poena za b).',
        answer:'a) 5(a − 2)(a + 2);  b) x = 13.'
      },
      {
        level:'medium',points:16,topic:'Domen 2 — Linearna funkcija i tekstualni sistem',
        prompt:'a) Odredi linearnu funkciju paralelnu pravoj y = 3x − 1 koja prolazi kroz tačku M(2, 8).<br>b) U kutiji ima 24 olovke (60 din) i flomastera (110 din) ukupne vrednosti 1 940 din. Koliko ima kojih?',
        hint:'a) k = 3 ⇒ 8 = 6 + n;  b) x + y = 24 i 6x + 11y = 194!',
        steps:['a) n = 2 ⇒ y = 3x + 2.','b) 5y = 50 ⇒ y = 10 flomastera, x = 14 olovaka.'],
        rubric:'6 poena za a) + 10 poena za b).',
        answer:'a) y = 3x + 2;  b) 14 olovaka i 10 flomastera.'
      },
      {
        level:'medium',points:18,topic:'Domen 3 — Geometrija u ravni (romb, Euklid, krug)',
        prompt:'a) Romb ima dijagonale d₁ = 10 cm i d₂ = 24 cm. Izračunaj obim O i površinu P romba.<br>b) U pravouglom trouglu visina na hipotenuzu deli hipotenuzu na p = 9 cm i q = 16 cm. Izračunaj visinu h i katete a, b.',
        hint:'a) Polovine su 5 i 12 ⇒ a = 13;  b) h² = pq, a² = cp, b² = cq!',
        steps:['a) a = 13 cm ⇒ O = 52 cm, P = 120 cm².','b) c = 25 ⇒ h = 12 cm, a = 15 cm, b = 20 cm.'],
        rubric:'8 poena za a) + 10 poena za b).',
        answer:'a) O = 52 cm, P = 120 cm²;  b) h = 12 cm, a = 15 cm, b = 20 cm.'
      },
      {
        level:'advanced',points:20,topic:'Domen 4 — Stereometrija i merenje (brzina, kupa, lopta)',
        prompt:'a) Voz se kreće brzinom 108 km/h. Izrazi brzinu u m/s i izračunaj pređeni put za 25 minuta.<br>b) Kupa ima poluprečnik r = 6 cm i visinu H = 8 cm. Izračunaj s, P, V i ugao razvijenog omotača α.',
        hint:'a) 108/3,6 = 30 m/s, 25 min = 5/12 h;  b) s = 10 cm, α = (6/10)·360°!',
        steps:['a) 30 m/s;  s = 108 · (5/12) = 45 km.','b) s = 10 cm;  P = 96π cm²;  V = 96π cm³;  α = 216°.'],
        rubric:'8 poena za a) + 12 poena za b).',
        answer:'a) 30 m/s, 45 km;  b) s = 10 cm, P = 96π cm², V = 96π cm³, α = 216°.'
      },
      {
        level:'advanced',points:20,topic:'Domen 5 — Obrada podataka i lopta',
        prompt:'a) Prosek 4 broja je 15, a prosek druga 2 broja je 21. Izračunaj prosek svih 6 brojeva i medijanu niza 14, 9, 20, 11, 16, 10.<br>b) Presek lopte ravni na rastojanju 6 cm od centra ima površinu 64π cm². Izračunaj R i površinu cele sfere P.',
        hint:'a) (60 + 42)/6; sortiraj niz za medijanu;  b) r_p = 8 ⇒ R = 10!',
        steps:['a) Prosek = 102 / 6 = 17;  sortirano 9,10,11,14,16,20 ⇒ medijana = 12,5.','b) r_p = 8 cm ⇒ R = √(36 + 64) = 10 cm ⇒ P = 400π cm².'],
        rubric:'10 poena za a) + 10 poena za b).',
        answer:'a) prosek 17, medijana 12,5;  b) R = 10 cm, P = 400π cm².'
      }
    ]
  }
});

const testItems=[
  ['g8-inicijalni-test',null,L('Inicijalni test — 8. razred (obnova 7. razreda)','Иницијални тест — 8. разред (обнова 7. разреда)'),'test'],
  ['g8-test-slicnost',null,L('Završni test — Sličnost i Talesova teorema','Завршни тест — Сличност и Талесова теорема'),'test'],
  ['g8-test-linearne',null,L('Završni test — Linearne jednačine i funkcija','Завршни тест — Линеарне једначине и функција'),'test'],
  ['g8-test-sistemi',null,L('Završni test — Sistemi linearnih jednačina','Завршни тест — Системи линеарних једначина'),'test'],
  ['g8-test-prizma-piramida',null,L('Završni test — Prizma i piramida','Завршни тест — Призма и пирамида'),'test'],
  ['g8-test-obrtna-tela',null,L('Završni test — Obrtna tela (valjak, kupa i lopta)','Завршни тест — Обртна тела (ваљак, купа и лопта)'),'test'],
  ['g8-probni-mala-matura',null,L('Probni završni ispit — Mala matura (Komplet A i B)','Пробни завршни испит — Мала матура (Комплет А и Б)'),'test']
];

const testLessons={};
testItems.forEach(([id])=>{
  testLessons[id]={
    tagline:L('Pravi školski pismeni test za 8. razred (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест за 8. разред (Група А и Група Б · 100 поена · А4 штампа).')
  };
});

G8.registerAreaModule('testovi',{items:testItems,lessons:testLessons});
})();
