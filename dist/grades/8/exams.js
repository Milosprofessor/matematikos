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
  }
});

const testItems=[
  ['g8-inicijalni-test',null,L('Inicijalni test — 8. razred (obnova 7. razreda)','Иницијални тест — 8. разред (обнова 7. разреда)'),'test'],
  ['g8-test-slicnost',null,L('Završni test — Sličnost i Talesova teorema','Завршни тест — Сличност и Талесова теорема'),'test']
];

const testLessons={};
testItems.forEach(([id])=>{
  testLessons[id]={
    tagline:L('Pravi školski pismeni test za 8. razred (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест за 8. разред (Група А и Група Б · 100 поена · А4 штампа).')
  };
});

G8.registerAreaModule('testovi',{items:testItems,lessons:testLessons});
})();
