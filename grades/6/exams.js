(function(){
const H=window.MatematikONWorkbookHelpers;
const G6=window.MatematikONG6Catalog;
if(!H||!G6)return;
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

/* 1. Priprema za 1. pismeni zadatak (9-slajdna prezentacija + 3 primera + 6 zadataka za svesku) */
register({
  'g6-priprema-pismeni-1':{
    richMode:true,
    summary:'Kompletna priprema za 1. školski pismeni zadatak iz matematike u 6. razredu — sve ključne vrste zadataka iz oblasti Celi brojevi na jednom mestu.',
    realLife:'Dobra priprema za pismeni štedi tremu i vreme: kada unapred znaš 6 tipičnih zadataka i gde se najčešće gube poeni, 45 minuta je više nego dovoljno za peticu!',
    goals:[
      'Da ponoviš sve 4 računske operacije, apsolutne vrednosti, stepene i oslobađanje zagrada u Z',
      'Da uvežbaš rešavanje jednačina i nejednačina (posebno okretanje znaka pri deljenju negativnim brojem!)',
      'Da naučiš kako da rasporediš 45 minuta i uradiš brzu proveru pre predaje rada'
    ],
    keyIdea:'Na 1. pismenom zadatku 90% grešaka nastaje zbog znaka (sabiranje vs množenje, minus ispred zagrade, (−a)² vs −a² i okretanje znaka nejednačine).',
    formula:'a − (−b) = a + b  ·  −(a − b) = −a + b  ·  −ax < b ⇒ x > −b : a',
    keyFacts:[
      'Raspored vremena za 45 min: 1–2. zadatak ~10 min, 3–4. zadatak ~15 min, 5–6. zadatak ~15 min, provera znaka ~5 min.',
      'Kod složenih izraza uvek piši red po red — svaki tačan međukorak donosi bodove!',
      'Kod jednačine uradi proveru zamenom na margini.',
      'Kod nejednačine ubaci bar jedan broj iz skupa rešenja u početnu nejednačinu.'
    ],
    visualTitle:'Mapa 6 tipičnih zadataka na 1. pismenom',
    visualLead:'Evo šta te najčešće čeka od osnovnog do naprednog nivoa:',
    cases:[
      {label:'Zadatak 1 (Osnovni)',rule:'Brojevna prava, upoređivanje i apsolutna vrednost.',example:'|−14| − |−9| + (−3) = 2'},
      {label:'Zadatak 2 (Osnovni)',rule:'Sabiranje, oduzimanje i oslobađanje zagrada.',example:'18 − (25 − 11) + (−6) = −2'},
      {label:'Zadatak 3–4 (Srednji)',rule:'Složeni brojevni izraz sa stepenima, množenjem i deljenjem.',example:'(−3)² − 4 · (5 − 9) = 25'},
      {label:'Zadatak 5–6 (Napredni)',rule:'Jednačina, nejednačina u Z i tekstualni problem.',example:'−3x + 7 ≤ 19 ⇒ x ≥ −4'}
    ],
    strategy:[
      'Prvo pročitaj svih 6 zadataka i kreni od onih koji su ti najsigurniji.',
      'Kod svakog izraza podvuci zagrade, apsolutne vrednosti i stepene pre množenja.',
      'Kad deliš nejednačinu negativnim brojem, krupno zaokruži znak koji okrećeš!',
      'Poslednjih 5 minuta proveri SAMO znakove (+ / −) i prepiši čitko konačne odgovore.'
    ],
    checkTip:'Tri brze provere pre predaje: 1) Da li je |…| nenegativno? 2) Da li si kod −(…) promenio SVE znake? 3) Da li si kod −ax < b okrenuo znak?',
    pitfall:'Najviše bodova gubi se kad se u brzini spoje dva pravila: npr. (−5) + (−4) = +9 (pogrešno!) ili −3² = +9 (pogrešno!).',
    wrongRight:[
      {wrong:'−4² = +16',right:'−4² = −16,  a  (−4)² = +16',why:'Bez zagrade minus stoji ispred kvadrata!'},
      {wrong:'−5x ≤ 20 ⇒ x ≤ −4',right:'−5x ≤ 20 ⇒ x ≥ −4',why:'Deljenje sa −5 okreće znak ≤ u ≥.'}
    ],
    quickChecks:[
      {q:'Koliko je −2² + (−2)³ − |−5|?',a:'−17 (jer je −4 + (−8) − 5 = −17).'},
      {q:'Koji je najmanji ceo broj rešenje nejednačine −3x < 15?',a:'−4 (delimo sa −3 ⇒ x > −5, pa je najmanji ceo broj −4).'}
    ],
    remember:'Uredan postupak red po red + 5 minuta za proveru svih znakova = sigurna petica na 1. pismenom!',
    examples:[
      {
        title:'Tipičan pismeni izraz sa zagradama i stepenima',
        statement:'Izračunaj: (−4)² − 3 · [12 − (−2)³] + (−45) : (−9).',
        steps:[
          'Stepeni: (−4)² = 16 i (−2)³ = −8.',
          'Uglasta zagrada: 12 − (−8) = 12 + 8 = 20.',
          'Množenje i deljenje: 3 · 20 = 60  i  (−45) : (−9) = +5.',
          'Zbir: 16 − 60 + 5 = −44 + 5 = −39.'
        ],
        answer:'−39.'
      },
      {
        title:'Jednačina sa zagradama i proverom',
        statement:'Reši u skupu Z: 3 · (2 · x + 5) − 4 · (x − 2) = 13.',
        steps:[
          'Oslobodimo se zagrada: 6 · x + 15 − 4 · x + 8 = 13.',
          'Sredimo levu stranu: 2 · x + 23 = 13.',
          '2 · x = 13 − 23 = −10 ⇒ x = −5.',
          'Provera: 3 · (−10 + 5) − 4 · (−5 − 2) = 3 · (−5) − 4 · (−7) = −15 + 28 = 13 ✓.'
        ],
        answer:'x = −5.'
      },
      {
        title:'Nejednačina i zbir rešenja u intervalu',
        statement:'Odredi sve cele brojeve x za koje važi −2 · x + 3 ≤ 9 i istovremeno x < 1, pa izračunaj njihov zbir.',
        steps:[
          'Rešimo prvu nejednačinu: −2 · x ≤ 6 ⇒ delimo sa −2 i okrećemo znak ⇒ x ≥ −3.',
          'Zajedno sa x < 1 dobijamo −3 ≤ x < 1, tj. S = {−3, −2, −1, 0}.',
          'Zbir svih rešenja: (−3) + (−2) + (−1) + 0 = −6.'
        ],
        answer:'S = {−3, −2, −1, 0};  zbir je −6.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Poređaj u rastući poredak: −|−8|, 0, −(−5), −11, |−3|, −4.',hint:'Prvo izračunaj −|−8| = −8, −(−5) = 5 i |−3| = 3.',steps:['Vrednosti su −8, 0, 5, −11, 3, −4.','Rastući niz: −11 < −|−8| < −4 < 0 < |−3| < −(−5).'],answer:'−11 < −|−8| < −4 < 0 < |−3| < −(−5).'},
      {level:'basic',prompt:'Izračunaj rastojanje tačaka A(−9) i B(6), a zatim odredi koordinatu središta duži AB (ako postoji u Z).',hint:'d(A, B) = |6 − (−9)| = 15; za središte u Z rastojanje mora biti paran broj!',steps:['d(A, B) = |6 − (−9)| = 15.','Pošto je 15 neparan broj, središte leži na −1,5 — nije ceo broj (ne postoji u Z).'],answer:'d(A, B) = 15; središte nije u skupu Z.'},
      {level:'medium',prompt:'Izračunaj: −3² + (−3)² − 4 · (6 − 11) + (−56) : 8.',hint:'Pazi: −3² = −9, a (−3)² = +9 — oni se odmah poništavaju!',steps:['−9 + 9 = 0.','4 · (6 − 11) = 4 · (−5) = −20;  (−56) : 8 = −7.','0 − (−20) + (−7) = 20 − 7 = 13.'],answer:'13.'},
      {level:'medium',prompt:'Primenom distributivnosti izračunaj: (−34) · 73 + (−34) · 27 − (−34) · 100.',hint:'Izvuci (−34) ispred zagrade i pažljivo saberi brojeve u zagradi!',steps:['(−34) · (73 + 27 − 100) = (−34) · (100 − 100) = (−34) · 0 = 0.'],answer:'0.'},
      {level:'advanced',prompt:'Reši u skupu Z jednačinu: 5 · (x − 3) − 2 · (3 · x + 1) = −9.',hint:'Oslobodi se zagrada i sredi 5x − 6x = −x.',steps:['5x − 15 − 6x − 2 = −9 ⇒ −x − 17 = −9.','−x = −9 + 17 = 8 ⇒ x = −8.','Provera: 5·(−11) − 2·(−23) = −55 + 46 = −9 ✓.'],answer:'x = −8.'},
      {level:'advanced',prompt:'Odredi najveće celobrojno rešenje nejednačine: 11 − 3 · (x − 2) ≥ 29.',hint:'Oslobodi zagradu: 11 − 3x + 6 ≥ 29, pa pazi na okretanje znaka pri deljenju sa −3!',steps:['17 − 3x ≥ 29 ⇒ −3x ≥ 12.','Delimo sa −3 i okrećemo znak: x ≤ −4.','Najveće celobrojno rešenje je −4.'],answer:'x ≤ −4; najveće rešenje je −4.'}
    ]
  },

  'g6-priprema-pismeni-2':{
    richMode:true,
    summary:'Kompletna priprema za 2. školski pismeni zadatak u 6. razredu: Trougao (uglovi, transverzala, nejednakost, podudarnost) i Racionalni brojevi (Q, operacije, izrazi, jednačine i nejednačine).',
    realLife:'Drugi pismeni spaja dve velike celine polugodišta — geometriju trougla i računanje u skupu Q. Ko savlada ovih 6 reprezentativnih tipova zadataka, na kontrolni izlazi bez treme!',
    goals:[
      'Da povežeš geometriju trougla (180°, spoljašnji ugao, podudarnost) sa računom u skupu Q',
      'Da bez greške rešavaš složene izraze sa razlomcima, decimalnim brojevima i kvadratima',
      'Da primeniš množenje sa NZS kod jednačina i okretanje znaka kod nejednačina u Q'
    ],
    keyIdea:'Šest tipova koji nose 100 poena na 2. pismenom: (1) uglovi trougla i transverzala, (2) podudarnost/nejednakost trougla, (3) upoređivanje i sabiranje/oduzimanje u Q, (4) složeni izraz u Q, (5) jednačina u Q sa NZS, (6) nejednačina u Q sa negativnim koeficijentom!',
    formula:'α + β + γ = 180° · β₁ = α + γ · (a/b):(c/d) = (a·d)/(b·c) · a<0: ax<b ⇒ x>b/a',
    keyFacts:[
      'U zadacima iz geometrije uvek nacrtaj urednu skicu, obeleži dato i proveri zbir uglova (180° / 360°).',
      'U složenim izrazima u Q: ujednači zapis → zagrade i stepeni → množenje/deljenje uz skraćivanje → sabiranje/oduzimanje.',
      'Kod jednačina u Q pomnoži SVAKI član pozitivnim NZS imenilaca da nestanu svi razlomci.',
      'Kod nejednačina u Q proveri da li si okrenuo znak pri deljenju negativnim brojem i testiraj nulom (x = 0)!'
    ],
    visualTitle:'Mapa 2. pismenog zadatka (Trougao + Racionalni brojevi)',
    visualLead:'Četiri najvažnije strategije za maksimalan broj poena:',
    cases:[
      {label:'Geometrija trougla',rule:'Obeleži poznate uglove/stranice, koristi α+β+γ=180° i stavove SSS/SUS/USU.',example:'β₁ = 124°, α = 52° ⇒ γ = 72°, β = 56°'},
      {label:'Izrazi u skupu Q',rule:'Prvo skraćuj unakrsno pri množenju/deljenju, pa tek onda sabiraj.',example:'(1/3 − 3/4) : (−5/6) = (−5/12)·(−6/5) = 1/2'},
      {label:'Jednačine (NZS)',rule:'Pomnoži sve članove (i cele brojeve!) sa NZS imenilaca.',example:'x/3 − 1/2 = 1 |·6 ⇒ 2x − 3 = 6 ⇒ x = 9/2'},
      {label:'Nejednačine u Q',rule:'Deliš/množiš negativnim brojem ⇒ OBAVEZNO okreni znak!',example:'−(2/3)x ≤ 4 ⇒ x ≥ −6'}
    ],
    strategy:[
      'Prvo uradi zadatke koje najbrže znaš (obično uglovi trougla i upoređivanje u Q) da odmah osiguraš sigurne poene.',
      'U složenom izrazu piši svaki korak u novom redu i skraćuj čim možeš.',
      'Kod jednačina i nejednačina uvek uradi brzu proveru rešenja.',
      'U dokazu podudarnosti jasno navedi 3 jednaka elementa + stav (SSS, SUS, USU, SSU)!'
    ],
    checkTip:'Poslednjih 5 minuta na pismenom proveri samo 3 stvari: (1) zbir uglova = 180°, (2) sve minuse ispred zagrada i razlomačkih crta, (3) okretanje znaka nejednačine!',
    pitfall:'Najčešći gubitak poena na 2. pismenom: minus ispred razlomačke crte −(x − 2)/4 koji promeni samo prvi znak (−x − 2 umesto −x + 2) i zaboravljeno okretanje znaka nejednačine!',
    wrongRight:[
      {wrong:'(x + 1)/2 − (x − 3)/4 = 1 |·4 ⇒ 2x + 2 − x − 3 = 4',right:'2(x + 1) − (x − 3) = 4 ⇒ 2x + 2 − x + 3 = 4 ⇒ x = −1',why:'Minus ispred (x − 3) menja oba znaka u −x + 3!'},
      {wrong:'−(3/5)x > 6 ⇒ x > −10',right:'−(3/5)x > 6 |·(−5/3) ⇒ x < −10',why:'Množenje negativnim brojem −5/3 okreće > u <!'}
    ],
    quickChecks:[
      {q:'Izračunaj: (−3/4) : (−9/8) − 1/3.',a:'+(3/4)·(8/9) − 1/3 = 2/3 − 1/3 = 1/3.'},
      {q:'Jedan ugao pri vrhu jednakokrakog trougla je 44°. Koliki je spoljašnji ugao na osnovici?',a:'Unutrašnji na osnovici: (180° − 44°):2 = 68° ⇒ spoljašnji: 180° − 68° = 112°.'}
    ],
    remember:'Na 2. pismenom pobeđuje uredan postupak: skica u geometriji, skraćivanje u izrazima, NZS u jednačinama i okretanje znaka u nejednačinama!',
    examples:[
      {
        title:'Tip 1: Složeni izraz u Q (Osnovni/Srednji)',
        statement:'Izračunaj vrednost izraza: (2/5 − 0,9) : (−3/4) + (−1/2)² · 4/3.',
        steps:[
          'Pretvorimo 0,9 = 9/10 ⇒ 2/5 − 9/10 = 4/10 − 9/10 = −5/10 = −1/2.',
          'Deljenje: (−1/2) : (−3/4) = +(1/2) · (4/3) = +2/3.',
          'Stepen i množenje: (−1/2)² · 4/3 = (1/4) · (4/3) = 1/3.',
          'Zbir: 2/3 + 1/3 = 3/3 = 1.'
        ],
        answer:'1.'
      },
      {
        title:'Tip 2: Jednačina sa razlomačkim crtama (Srednji)',
        statement:'Reši u skupu Q jednačinu: (2x − 1)/4 − (x − 3)/6 = 1/2.',
        steps:[
          'Pomnožimo celu jednačinu sa NZS(4, 6, 2) = 12: 3(2x − 1) − 2(x − 3) = 6.',
          'Oslobodimo se zagrada (pazi −2 · (−3) = +6!): 6x − 3 − 2x + 6 = 6.',
          '4x + 3 = 6 ⇒ 4x = 3 ⇒ x = 3/4 (= 0,75).'
        ],
        answer:'x = 3/4 (ili 0,75).'
      },
      {
        title:'Tip 3: Geometrija trougla + transverzala (Napredni)',
        statement:'U trouglu ABC spoljašnji ugao kod temena C iznosi 130°, a unutrašnji uglovi α i β odnose se kao 2 : 3. Odredi sve unutrašnje uglove trougla i poređaj stranice od najkraće do najduže.',
        steps:[
          'γ = 180° − 130° = 50°.',
          'Iz γ₁ = α + β sledi 2k + 3k = 130° ⇒ 5k = 130° ⇒ k = 26°.',
          'α = 52°, β = 78° (provera: 52° + 78° + 50° = 180° ✓).',
          'Pošto je γ (50°) < α (52°) < β (78°), sledi c < a < b.'
        ],
        answer:'α = 52°, β = 78°, γ = 50°;  c < a < b.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Poređaj u rastući poredak: −0,75; −4/5; 0; −2/3; −0,7.',hint:'Pretvori sve u decimalni oblik na 2–3 decimale.',steps:['−4/5 = −0,80; −0,75; −0,70; −2/3 = −0,666…','Rastući: −4/5 < −0,75 < −0,7 < −2/3 < 0.'],answer:'−4/5 < −0,75 < −0,7 < −2/3 < 0.'},
      {level:'basic',prompt:'Dva unutrašnja suprotna ugla na paralelnim pravama p ∥ q razlikuju se za 34°. Odredi oba ugla.',hint:'α + β = 180° i α − β = 34°.',steps:['2α = 214° ⇒ α = 107°;  β = 73°.'],answer:'107° i 73°.'},
      {level:'medium',prompt:'Izračunaj: [−1 1/3 + 0,5 · (−4/3)] : (−2/3).',hint:'Prvo množenje u zagradi: (1/2)·(−4/3) = −2/3!',steps:['[−4/3 − 2/3] : (−2/3) = (−2) : (−2/3) = (−2) · (−3/2) = +3.'],answer:'3.'},
      {level:'medium',prompt:'Dve stranice trougla su 8 cm i 13 cm. Koliko celobrojnih vrednosti može imati treća stranica c?',hint:'13 − 8 < c < 13 + 8 ⇒ 5 < c < 21.',steps:['c ∈ {6, 7, …, 20} ⇒ 20 − 6 + 1 = 15 vrednosti.'],answer:'15 celobrojnih vrednosti (od 6 cm do 20 cm).'},
      {level:'advanced',prompt:'Reši u Q jednačinu: (x + 2)/3 − (2x − 1)/5 = 1.',hint:'Pomnoži sve sa NZS(3, 5) = 15.',steps:['5(x + 2) − 3(2x − 1) = 15 ⇒ 5x + 10 − 6x + 3 = 15.','−x + 13 = 15 ⇒ −x = 2 ⇒ x = −2.'],answer:'x = −2.'},
      {level:'advanced',prompt:'Reši u Q nejednačinu i odredi najveći ceo broj u rešenju: 1/2 − (3/4) · x > 2.',hint:'Prebaci 1/2 desno i pazi na okretanje znaka pri množenju sa −4/3!',steps:['−(3/4)x > 3/2 ⇒ x < (3/2)·(−4/3) = −2.','Najveći ceo broj strogo manji od −2 je −3.'],answer:'x < −2; najveći ceo broj je −3.'}
    ]
  },

  'g6-priprema-pismeni-3':{
    richMode:true,
    summary:'Kompletna priprema za 3. školski pismeni zadatak u 6. razredu: paralelogram, pravougaonik, romb, kvadrat, trapez i srednja linija, deltoid, osna i centralna simetrija, vektori i translacija!',
    realLife:'Treći pismeni spaja svet četvorouglova sa geometrijskim preslikavanjima (simetrijom i translacijom) — znanje koje je osnova i za računarsku grafiku, arhitekturu i fiziku!',
    goals:[
      'Da nepogrešivo koristiš osobine uglova, stranica i dijagonala svih vrsta četvorouglova',
      'Da rešavaš zadatke sa srednjom linijom trapeza m = (a + b) / 2 i deltoidom',
      'Da tačno određuješ slike tačaka i figura pri simetriji (x-osa, y-osa, O) i translaciji vektorom v'
    ],
    keyIdea:'Šest stubova 3. pismenog zadatka: (1) zbir uglova 360° i paralelogram, (2) pravougaonik i romb (dijagonale!), (3) trapez i srednja linija m = (a+b)/2, (4) deltoid, (5) simetrije i translacija u koordinatama, (6) konstrukcija četvorougla sa diskusijom!',
    formula:'α+β+γ+δ = 360° · m = (a+b)/2 · Sx:(x,−y) · Sy:(−x,y) · SO:(−x,−y) · T:(x+vx,y+vy)',
    keyFacts:[
      'Paralelogram: susedni uglovi = 180°, naspramni = jednaki, a + b = O/2, dijagonale se polove.',
      'Romb: 4 jednake stranice, d₁ ⊥ d₂, dijagonale polove uglove (kod 60°: kraća dijagonala = stranica!).',
      'Trapez: uglovi na istom kraku = 180°, srednja linija m = (a + b)/2 ⇒ a + b = 2m.',
      'Preslikavanja: x-osa čuva x, y-osa čuva y, centralna O menja oba znaka; translacija sabira (x + vx, y + vy)!'
    ],
    visualTitle:'Mapa 3. pismenog zadatka (Četvorougao + Preslikavanja)',
    visualLead:'Brza šema za rešavanje bez greške:',
    cases:[
      {label:'Paralelogram & Romb',rule:'Susedni 180°, dijagonale romba normalne i polove uglove.',example:'Dijagonala romba 35° ⇒ α = 70°, β = 110°'},
      {label:'Trapez (m)',rule:'Čim vidiš srednju liniju m, zapiši a + b = 2m!',example:'m = 14 cm, b = 9 cm ⇒ a = 28 − 9 = 19 cm'},
      {label:'Simetrije',rule:'Sx:(x,−y), Sy:(−x,y), SO:(−x,−y); oko tačke S: (2xS−x, 2yS−y).',example:'A(−3, 5) → Sx(−3, −5), Sy(3, 5), SO(3, −5)'},
      {label:'Vektori & Konstrukcija',rule:'Vektor AB = B − A; trapez (a,b,c,d) ima pomoćni △(a−b, c, d).',example:'A(1,2), B(5,2), C(7,5) ⇒ D = A + BC = (3, 5)'}
    ],
    strategy:[
      'Nacrtaj urednu skicu za svaki geometrijski zadatak i obeleži poznate uglove i jednake stranice.',
      'Kod romba i pravougaonika odmah nacrtaj obe dijagonale — one otkrivaju pravougle ili jednakokrake trouglove!',
      'Kod koordinatnih zadataka zapiši pravilo pre zamene brojeva (pazi na dvostruke minuse!).',
      'Kod konstrukcije četvorougla uvek napiši i korak diskusije (npr. |c − d| < a − b < c + d).'
    ],
    checkTip:'Poslednjih 5 minuta proveri: (1) kod trapeza jesi li pomnožio m sa 2 (a + b = 2m), (2) kod paralelograma da li si podelio obim sa 2 (a + b = O/2), (3) kod x-ose da li je x ostalo ISTO!',
    pitfall:'Najčešći gubitak poena na 3. pismenom: mešanje x-ose i y-ose u koordinatama i zaboravljanje da kod romba dijagonala polovi ugao (pa je ugao romba DVOSTRUKO veći)!',
    wrongRight:[
      {wrong:'Slika A(4, −3) u odnosu na x-osu je (−4, −3).',right:'Slika u odnosu na x-osu je (4, 3)!',why:'Kod x-ose x ostaje isto (4), a y menja znak (−3 → +3)!'},
      {wrong:'Jedna dijagonala romba gradi 30° sa stranicom ⇒ ugao romba je 30°.',right:'Ugao romba je 2 · 30° = 60° (a susedni je 120°)!',why:'Dijagonale romba su simetrale njegovih unutrašnjih uglova!'}
    ],
    quickChecks:[
      {q:'Obim jednakokrakog trapeza je 48 cm, a srednja linija 15 cm. Koliki je krak c?',a:'a + b = 30 cm ⇒ 2c = 48 − 30 = 18 ⇒ c = 9 cm.'},
      {q:'Tačka A(2, −5) preslika se centralno oko O(0, 0), pa translira za v(3, −1). Gde završi?',a:'SO(2, −5) = (−2, 5) → + v(3, −1) = (1, 4).'}
    ],
    remember:'Na 3. pismenom skica + dijagonale + formula m = (a+b)/2 + tačni znaci koordinata garantuju čistu peticu!',
    examples:[
      {
        title:'Tip 1: Uglovi romba preko dijagonala (Osnovni/Srednji)',
        statement:'Dijagonale romba grade sa jednom stranicom dva ugla u razmeri 2 : 3. Izračunaj sve unutrašnje uglove romba.',
        steps:[
          'Pošto je d₁ ⊥ d₂, ta dva ugla su oštri uglovi pravouglog trougla, pa je njihov zbir 90°!',
          '2k + 3k = 90° ⇒ 5k = 90° ⇒ k = 18° ⇒ uglovi su 36° i 54°.',
          'Uglovi romba su dvostruko veći: 72°, 108°, 72°, 108°.'
        ],
        answer:'72°, 108°, 72° i 108°.'
      },
      {
        title:'Tip 2: Trapez — osnovice iz srednje linije i razlike (Srednji)',
        statement:'Srednja linija trapeza je 17 cm, a veća osnovica je za 10 cm duža od manje. Odredi obe osnovice trapeza.',
        steps:[
          'a + b = 2 · 17 = 34 cm i a = b + 10.',
          '(b + 10) + b = 34 ⇒ 2b = 24 ⇒ b = 12 cm, a = 22 cm.'
        ],
        answer:'a = 22 cm,  b = 12 cm.'
      },
      {
        title:'Tip 3: Simetrija i translacija u koordinatama (Napredni)',
        statement:'Tačka A(−4, 3) najpre se preslika osno u odnosu na y-osu u tačku A₁, a zatim se A₁ translira za vektor v(−2, −5) u tačku A₂. Odredi koordinate A₁ i A₂.',
        steps:[
          'Osna simetrija u odnosu na y-osu menja znak x: A(−4, 3) → A₁(4, 3).',
          'Translacija za v(−2, −5): A₂(4 − 2, 3 − 5) = A₂(2, −2).'
        ],
        answer:'A₁(4, 3),  A₂(2, −2).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Zbir dva naspramna ugla paralelograma je 148°. Odredi sve uglove paralelograma.',hint:'Podeli sa 2, pa nađi suplement do 180°.',steps:['148° : 2 = 74°;  180° − 74° = 106°.'],answer:'74°, 106°, 74° i 106°.'},
      {level:'basic',prompt:'Osnovice trapeza su 21 cm i 13 cm. Izračunaj srednju liniju m.',hint:'m = (a + b) : 2.',steps:['m = (21 + 13) : 2 = 17 cm.'],answer:'m = 17 cm.'},
      {level:'medium',prompt:'Oštar ugao romba je 60°, a njegov obim je 48 cm. Kolika je kraća dijagonala romba?',hint:'a = 48 : 4 = 12 cm, a kod 60° je d₂ = a!',steps:['a = 12 cm ⇒ d₂ = 12 cm.'],answer:'12 cm.'},
      {level:'medium',prompt:'U deltoidu ABCD (osa AC) je ∠A = 108° i ∠C = 44°. Izračunaj ∠B i ∠D.',hint:'∠B = ∠D = (360° − 108° − 44°) : 2.',steps:['(360° − 152°) : 2 = 208° : 2 = 104°.'],answer:'∠B = ∠D = 104°.'},
      {level:'advanced',prompt:'Tačka M(3, −4) preslika se u odnosu na x-osu u M₁, pa zatim centralno oko O(0, 0) u M₂. Odredi M₁ i M₂.',hint:'x-osa → (3, 4), pa O(0,0) menja oba znaka!',steps:['M₁(3, 4);  M₂(−3, −4).'],answer:'M₁(3, 4),  M₂(−3, −4).'},
      {level:'advanced',prompt:'Tri temena paralelograma ABCD su A(−1, 2), B(4, 2) i C(6, 6). Odredi četvrto teme D i ispitaj da li postoji trapez sa a = 9, b = 4, c = 3, d = 3.',hint:'D = A + BC; za trapez proveri |c−d| < a−b < c+d.',steps:['BC = (2, 4) ⇒ D(−1 + 2, 2 + 4) = D(1, 6).','Trapez: a − b = 5, 3 + 3 = 6 > 5 ✓ ⇒ postoji!'],answer:'D(1, 6); trapez postoji.'}
    ]
  }
});

/* 2. Pravi školski pismeni testovi (Grupa A i Grupa B · 100 poena · A4 štampa) */
registerExams({
  'g6-inicijalni-test':{
    title:'Inicijalni test — 6. razred (obnova 5. razreda)',
    subtitle:'Provera ključnog predznanja iz 5. razreda: prirodni brojevi, deljivost (NZD/NZS), skupovi, razlomci, decimalni brojevi i uglovi.',
    durationMin:45,
    tools:'Sveska u kvadratiće, olovka i pribor za crtanje (bez digitrona)',
    advice:'Ovaj test služi da vidiš koje oblasti iz 5. razreda već sigurno znaš, a šta vredi kratko obnoviti pre novog gradiva.',
    tasks:[
      {
        level:'basic',points:12,topic:'Prirodni brojevi i redosled operacija',
        prompt:'a) Izračunaj: 320 − 8 · (42 − 96 : 6) + 14.<br>b) Podeli sa ostatkom 149 : 13 i zapiši proveru u obliku a = b · q + r.',
        hint:'U a) prvo deljenje u zagradi; u b) proveri da je 0 ≤ r < 13.',
        steps:['a) 96 : 6 = 16;  42 − 16 = 26;  8 · 26 = 208.','a) 320 − 208 + 14 = 112 + 14 = 126.','b) 13 · 11 = 143;  149 − 143 = 6 ⇒ 149 = 13 · 11 + 6 (q = 11, r = 6).'],
        rubric:'6 poena tačan izraz u a) + 6 poena tačan količnik, ostatak i provera u b).',
        answer:'a) 126;  b) q = 11, r = 6 (149 = 13 · 11 + 6).'
      },
      {
        level:'basic',points:14,topic:'Deljivost, NZD i NZS',
        prompt:'Rastavi brojeve 72 i 108 na proste činioce, a zatim odredi NZD(72, 108) i NZS(72, 108).',
        hint:'Za NZD uzmi zajedničke proste činioce sa manjim izložiocem, za NZS sve sa većim.',
        steps:['72 = 2³ · 3²;  108 = 2² · 3³.','NZD(72, 108) = 2² · 3² = 4 · 9 = 36.','NZS(72, 108) = 2³ · 3³ = 8 · 27 = 216.'],
        rubric:'4p rastavljanje + 5p tačan NZD + 5p tačan NZS.',
        answer:'NZD = 36,  NZS = 216.'
      },
      {
        level:'medium',points:16,topic:'Skupovi i Venov dijagram',
        prompt:'Dati su skupovi A = {1, 2, 3, 5, 7, 9} i B = {2, 4, 5, 6, 9}. Odredi: a) A ∪ B;  b) A ∩ B;  c) A ∖ B;  d) B ∖ A.',
        hint:'Unija sadrži sve elemente, presek samo zajedničke, a razlika A ∖ B elemente iz A koji nisu u B.',
        steps:['a) A ∪ B = {1, 2, 3, 4, 5, 6, 7, 9}.','b) A ∩ B = {2, 5, 9}.','c) A ∖ B = {1, 3, 7}.','d) B ∖ A = {4, 6}.'],
        rubric:'Po 4 poena za svaki tačno određen skup.',
        answer:'A∪B={1,2,3,4,5,6,7,9}; A∩B={2,5,9}; A∖B={1,3,7}; B∖A={4,6}.'
      },
      {
        level:'medium',points:18,topic:'Operacije sa razlomcima i decimalnim brojevima',
        prompt:'Izračunaj i rezultat skrati do neskrativog razlomka: (5/6 − 1/4) · 2 2/5 + 0,6.',
        hint:'Pretvori 2 2/5 = 12/5 i 0,6 = 3/5.',
        steps:['5/6 − 1/4 = 10/12 − 3/12 = 7/12.','7/12 · 12/5 = 7/5 (12 i 12 se skrate!).','7/5 + 3/5 = 10/5 = 2.'],
        rubric:'6p zagrada + 6p množenje i skraćivanje + 6p konačan rezultat.',
        answer:'2.'
      },
      {
        level:'advanced',points:20,topic:'Jednačina sa decimalnim brojevima',
        prompt:'Reši jednačinu i proveri rešenje: 2,4 · (x − 1,5) + 3,6 = 12.',
        hint:'Prvo odvoji ceo proizvod 2,4 · (x − 1,5) = 12 − 3,6.',
        steps:['2,4 · (x − 1,5) = 12 − 3,6 = 8,4.','x − 1,5 = 8,4 : 2,4 = 84 : 24 = 3,5.','x = 3,5 + 1,5 = 5.','Provera: 2,4 · 3,5 + 3,6 = 8,4 + 3,6 = 12 ✓.'],
        rubric:'6p prvi korak + 6p deljenje + 4p x + 4p provera.',
        answer:'x = 5.'
      },
      {
        level:'advanced',points:20,topic:'Uglovi i geometrija 5. razreda',
        prompt:'Dva uporedna ugla α i β zadovoljavaju uslov da je α za 36° veći od β. Odredi mere oba ugla, a zatim izračunaj koliko iznosi ugao između njihovih simetrala.',
        hint:'Uporedni uglovi imaju zbir 180° (α + β = 180°).',
        steps:['α + β = 180° i α = β + 36° ⇒ 2β + 36° = 180° ⇒ 2β = 144° ⇒ β = 72°.','α = 72° + 36° = 108°.','Ugao između simetrala uporednih uglova je uvek α/2 + β/2 = (α + β)/2 = 90°!'],
        rubric:'8p za β = 72° + 6p za α = 108° + 6p za ugao između simetrala 90°.',
        answer:'α = 108°,  β = 72°;  ugao između simetrala je 90°.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Prirodni brojevi i redosled operacija',
        prompt:'a) Izračunaj: 280 − 7 · (38 − 84 : 7) + 18.<br>b) Podeli sa ostatkom 173 : 14 i zapiši proveru u obliku a = b · q + r.',
        hint:'U a) prvo 84 : 7; u b) proveri da je 0 ≤ r < 14.',
        steps:['a) 84 : 7 = 12;  38 − 12 = 26;  7 · 26 = 182.','a) 280 − 182 + 18 = 98 + 18 = 116.','b) 14 · 12 = 168;  173 − 168 = 5 ⇒ 173 = 14 · 12 + 5 (q = 12, r = 5).'],
        rubric:'6 poena za a) + 6 poena za b).',
        answer:'a) 116;  b) q = 12, r = 5 (173 = 14 · 12 + 5).'
      },
      {
        level:'basic',points:14,topic:'Deljivost, NZD i NZS',
        prompt:'Rastavi brojeve 60 i 90 na proste činioce, a zatim odredi NZD(60, 90) i NZS(60, 90).',
        hint:'60 = 2² · 3 · 5, a 90 = 2 · 3² · 5.',
        steps:['60 = 2² · 3 · 5;  90 = 2 · 3² · 5.','NZD(60, 90) = 2 · 3 · 5 = 30.','NZS(60, 90) = 2² · 3² · 5 = 180.'],
        rubric:'4p rastavljanje + 5p NZD + 5p NZS.',
        answer:'NZD = 30,  NZS = 180.'
      },
      {
        level:'medium',points:16,topic:'Skupovi i skupovne operacije',
        prompt:'Dati su skupovi A = {2, 3, 5, 6, 8} i B = {1, 3, 6, 7, 9}. Odredi: a) A ∪ B;  b) A ∩ B;  c) A ∖ B;  d) B ∖ A.',
        hint:'Pazi da se u uniji elementi ne ponavljaju.',
        steps:['a) A ∪ B = {1, 2, 3, 5, 6, 7, 8, 9}.','b) A ∩ B = {3, 6}.','c) A ∖ B = {2, 5, 8}.','d) B ∖ A = {1, 7, 9}.'],
        rubric:'Po 4 poena za svaki skup.',
        answer:'A∪B={1,2,3,5,6,7,8,9}; A∩B={3,6}; A∖B={2,5,8}; B∖A={1,7,9}.'
      },
      {
        level:'medium',points:18,topic:'Operacije sa razlomcima i decimalnim brojevima',
        prompt:'Izračunaj: (7/8 − 1/4) · 1 3/5 + 0,5.',
        hint:'Pretvori 1 3/5 = 8/5 i 0,5 = 1/2.',
        steps:['7/8 − 2/8 = 5/8.','5/8 · 8/5 = 1 (potpuno se skrate!).','1 + 0,5 = 1,5 (ili 3/2).'],
        rubric:'6p zagrada + 6p proizvod + 6p konačan rezultat.',
        answer:'1,5 (ili 3/2).'
      },
      {
        level:'advanced',points:20,topic:'Jednačina sa decimalnim brojevima',
        prompt:'Reši jednačinu i proveri rešenje: 1,5 · (x + 2,4) − 2,1 = 6,9.',
        hint:'Prvo prebaci −2,1 na desnu stranu: 6,9 + 2,1 = 9.',
        steps:['1,5 · (x + 2,4) = 9.','x + 2,4 = 9 : 1,5 = 90 : 15 = 6.','x = 6 − 2,4 = 3,6.','Provera: 1,5 · 6 − 2,1 = 9 − 2,1 = 6,9 ✓.'],
        rubric:'6p prvi korak + 6p deljenje + 4p x + 4p provera.',
        answer:'x = 3,6.'
      },
      {
        level:'advanced',points:20,topic:'Uglovi i geometrija 5. razreda',
        prompt:'Dva komplementna ugla α i β (zbir im je 90°) zadovoljavaju uslov da je α = 2 · β + 12°. Odredi mere oba ugla.',
        hint:'Uvrsti α = 2β + 12° u α + β = 90°.',
        steps:['(2β + 12°) + β = 90° ⇒ 3β = 78° ⇒ β = 26°.','α = 2 · 26° + 12° = 64°.','Provera: 64° + 26° = 90° ✓.'],
        rubric:'10p postavka i β = 26° + 6p za α = 64° + 4p provera.',
        answer:'α = 64°,  β = 26°.'
      }
    ]
  },

  'g6-test-celi':{
    title:'Završni pismeni test — Celi brojevi (6. razred)',
    subtitle:'Pravi školski pismeni zadatak (Grupa A i Grupa B · 100 poena · ocena 1–5): skup Z, apsolutna vrednost, sve operacije, zagrade, stepeni, jednačine i nejednačine.',
    durationMin:45,
    tools:'Sveska u kvadratiće i olovka (bez digitrona)',
    advice:'Piši postupak red po red! Poslednjih 5 minuta proveri sve znake (+ / −), posebno kod stepena i deljenja nejednačine negativnim brojem.',
    tasks:[
      {
        level:'basic',points:12,topic:'Upoređivanje, apsolutna vrednost i brojevna prava',
        prompt:'a) Poređaj u rastući poredak: −|−7|, 0, −(−4), −12, |−2|, −5.<br>b) Izračunaj rastojanje tačaka A(−8) i B(11) na brojevnoj pravoj.',
        hint:'U a) prvo izračunaj vrednosti sa apsolutnim zagradama i dvostrukim minusom; u b) d(A, B) = |a − b|.',
        steps:['a) −|−7| = −7, −(−4) = 4, |−2| = 2.','a) Rastući poredak: −12 < −|−7| < −5 < 0 < |−2| < −(−4).','b) d(A, B) = |11 − (−8)| = |11 + 8| = 19.'],
        rubric:'6p tačan poredak u a) + 6p tačno rastojanje u b).',
        answer:'a) −12 < −|−7| < −5 < 0 < |−2| < −(−4);  b) 19.'
      },
      {
        level:'basic',points:14,topic:'Sabiranje, oduzimanje i oslobađanje zagrada',
        prompt:'Izračunaj oslobađanjem zagrada: (218 − 94) − (118 + 6) − [−15 + (7 − 19)].',
        hint:'Pazi na minus ispred druge zagrade i unutrašnju zagradu (7 − 19) = −12.',
        steps:['Prvi deo: 218 − 94 − 118 − 6 = (218 − 118) − (94 + 6) = 100 − 100 = 0.','Uglasta zagrada: −15 + (−12) = −27.','Konačno: 0 − (−27) = +27.'],
        rubric:'6p prvi deo + 4p uglasta zagrada + 4p konačan rezultat.',
        answer:'27.'
      },
      {
        level:'medium',points:16,topic:'Množenje, deljenje i distributivnost',
        prompt:'a) Izračunaj primenom distributivnosti: (−27) · 68 + (−27) · 32.<br>b) Izračunaj sleva nadesno: (−144) : (−12) : (−3) · (−5).',
        hint:'U a) izvuci (−27) ispred zagrade; u b) radi strogo sleva nadesno!',
        steps:['a) (−27) · (68 + 32) = (−27) · 100 = −2.700.','b) (−144) : (−12) = 12;  12 : (−3) = −4;  (−4) · (−5) = 20.'],
        rubric:'8p za a) + 8p za b).',
        answer:'a) −2.700;  b) 20.'
      },
      {
        level:'medium',points:18,topic:'Složeni brojevni izraz sa stepenima i | |',
        prompt:'Izračunaj vrednost izraza: (−4)² − 4² − 3 · [9 − |5 − 14| · 2] + (−36) : (−4).',
        hint:'(−4)² = 16, ali −4² = −16! Prvo izračunaj |5 − 14| = 9.',
        steps:['(−4)² − 4² = 16 − 16 = 0.','|5 − 14| = 9 ⇒ u uglastoj zagradi: 9 − 9 · 2 = 9 − 18 = −9.','−3 · (−9) = +27  i  (−36) : (−4) = +9.','Ukupno: 0 + 27 + 9 = 36.'],
        rubric:'4p stepeni + 6p uglasta zagrada + 4p množenje/deljenje + 4p zbir.',
        answer:'36.'
      },
      {
        level:'advanced',points:20,topic:'Jednačina sa zagradama u Z',
        prompt:'Reši jednačinu u skupu Z i uradi proveru: 4 · (2 · x − 3) − 3 · (3 · x − 5) = 10.',
        hint:'Pažljivo oslobodi drugu zagradu: −3 · (−5) = +15!',
        steps:['8x − 12 − 9x + 15 = 10.','Sredimo levu stranu: −x + 3 = 10.','−x = 7 ⇒ x = −7.','Provera: 4 · (−14 − 3) − 3 · (−21 − 5) = 4 · (−17) − 3 · (−26) = −68 + 78 = 10 ✓.'],
        rubric:'6p oslobađanje zagrada + 6p sređivanje + 4p x = −7 + 4p provera.',
        answer:'x = −7.'
      },
      {
        level:'advanced',points:20,topic:'Nejednačina i jednačina sa |x| u Z',
        prompt:'a) Reši nejednačinu u skupu Z i odredi najmanje rešenje: −4 · x + 7 < 27.<br>b) Odredi sve cele brojeve x za koje važi 2 · |x| − 5 = 9.',
        hint:'U a) deliš sa −4 pa OBAVEZNO okreni znak < u >; u b) ne zaboravi oba rešenja za |x|!',
        steps:['a) −4x < 27 − 7 ⇒ −4x < 20 ⇒ delimo sa −4 i okrećemo znak ⇒ x > −5.','a) S = {−4, −3, −2, …}; najmanje celobrojno rešenje je −4.','b) 2 · |x| = 14 ⇒ |x| = 7 ⇒ x ∈ {−7, 7}.'],
        rubric:'10p za a) (okretanje znaka i najmanje rešenje) + 10p za b) (oba rešenja).',
        answer:'a) x > −5, najmanje −4;  b) x ∈ {−7, 7}.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Upoređivanje, apsolutna vrednost i brojevna prava',
        prompt:'a) Poređaj u rastući poredak: −|−9|, 0, −(−6), −14, |−3|, −4.<br>b) Izračunaj rastojanje tačaka A(−11) i B(7) na brojevnoj pravoj.',
        hint:'Prvo izračunaj −|−9| = −9, −(−6) = 6 i |−3| = 3.',
        steps:['a) Vrednosti su −9, 0, 6, −14, 3, −4.','a) −14 < −|−9| < −4 < 0 < |−3| < −(−6).','b) d(A, B) = |7 − (−11)| = |7 + 11| = 18.'],
        rubric:'6p poredak + 6p rastojanje.',
        answer:'a) −14 < −|−9| < −4 < 0 < |−3| < −(−6);  b) 18.'
      },
      {
        level:'basic',points:14,topic:'Sabiranje, oduzimanje i oslobađanje zagrada',
        prompt:'Izračunaj oslobađanjem zagrada: (345 − 82) − (245 + 18) − [−12 + (5 − 17)].',
        hint:'Grupiši 345 − 245 i −82 − 18.',
        steps:['Prvi deo: 345 − 82 − 245 − 18 = 100 − 100 = 0.','Uglasta zagrada: −12 + (−12) = −24.','0 − (−24) = 24.'],
        rubric:'6p prvi deo + 4p uglasta zagrada + 4p rezultat.',
        answer:'24.'
      },
      {
        level:'medium',points:16,topic:'Množenje, deljenje i distributivnost',
        prompt:'a) Izračunaj primenom distributivnosti: (−19) · 54 + (−19) · 46.<br>b) Izračunaj sleva nadesno: (−120) : (−10) : (−4) · (−6).',
        hint:'U a) izvuci (−19); u b) sleva nadesno.',
        steps:['a) (−19) · (54 + 46) = (−19) · 100 = −1.900.','b) (−120) : (−10) = 12;  12 : (−4) = −3;  (−3) · (−6) = 18.'],
        rubric:'8p za a) + 8p za b).',
        answer:'a) −1.900;  b) 18.'
      },
      {
        level:'medium',points:18,topic:'Složeni brojevni izraz sa stepenima i | |',
        prompt:'Izračunaj vrednost izraza: (−5)² − 5² − 2 · [7 − |3 − 11| · 2] + (−42) : (−7).',
        hint:'(−5)² − 5² = 25 − 25 = 0; izračunaj |3 − 11| = 8.',
        steps:['25 − 25 = 0.','Uglasta zagrada: 7 − 8 · 2 = 7 − 16 = −9.','−2 · (−9) = +18  i  (−42) : (−7) = +6.','Ukupno: 0 + 18 + 6 = 24.'],
        rubric:'4p stepeni + 6p uglasta zagrada + 4p množenje/deljenje + 4p zbir.',
        answer:'24.'
      },
      {
        level:'advanced',points:20,topic:'Jednačina sa zagradama u Z',
        prompt:'Reši jednačinu u skupu Z i uradi proveru: 5 · (2 · x − 1) − 3 · (3 · x − 4) = 1.',
        hint:'Oslobodi se zagrada: −3 · (−4) = +12.',
        steps:['10x − 5 − 9x + 12 = 1.','x + 7 = 1 ⇒ x = 1 − 7 = −6.','Provera: 5 · (−13) − 3 · (−22) = −65 + 66 = 1 ✓.'],
        rubric:'6p oslobađanje + 6p sređivanje + 4p x = −6 + 4p provera.',
        answer:'x = −6.'
      },
      {
        level:'advanced',points:20,topic:'Nejednačina i jednačina sa |x| u Z',
        prompt:'a) Reši nejednačinu u skupu Z i odredi najveće rešenje: −3 · x − 5 ≥ 13.<br>b) Odredi sve cele brojeve x za koje važi 3 · |x| − 4 = 11.',
        hint:'U a) deliš sa −3 pa okreni ≥ u ≤; u b) |x| = 5 ima dva rešenja.',
        steps:['a) −3x ≥ 18 ⇒ delimo sa −3 i okrećemo znak ⇒ x ≤ −6.','a) S = {…, −8, −7, −6}; najveće celobrojno rešenje je −6.','b) 3 · |x| = 15 ⇒ |x| = 5 ⇒ x ∈ {−5, 5}.'],
        rubric:'10p za a) + 10p za b).',
        answer:'a) x ≤ −6, najveće −6;  b) x ∈ {−5, 5}.'
      }
    ]
  },

  'g6-test-trougao':{
    title:'Završni test — Trougao (6. razred)',
    subtitle:'Pravi školski pismeni test: vrste trouglova, unutrašnji i spoljašnji uglovi, transverzala, nejednakost trougla, podudarnost, značajne tačke i konstrukcije.',
    durationMin:45,
    tools:'Sveska, olovka, lenjir i šestar (bez digitrona i uglomera)',
    advice:'Kod zadataka sa uglovima obavezno proveri zbir 180° / 360°, a kod podudarnosti jasno napiši stav (SSS, SUS, USU, SSU) i redosled temena!',
    tasks:[
      {
        level:'basic',points:12,topic:'Obim i vrste jednakokrakog trougla',
        prompt:'Krak jednakokrakog trougla je za 5 cm duži od osnovice, a obim trougla je 49 cm. Izračunaj dužine svih stranica trougla.',
        hint:'Obeleži osnovicu sa a, a krak sa a + 5; tada je a + 2(a + 5) = 49.',
        steps:['a + 2(a + 5) = 49 ⇒ 3a + 10 = 49 ⇒ 3a = 39 ⇒ a = 13 cm.','b = c = 13 + 5 = 18 cm. Provera: 13 + 18 + 18 = 49 cm ✓.'],
        rubric:'4p jednačina + 4p osnovica + 4p kraci.',
        answer:'Osnovica a = 13 cm, kraci b = c = 18 cm.'
      },
      {
        level:'basic',points:14,topic:'Unutrašnji i spoljašnji uglovi trougla',
        prompt:'U trouglu ABC je α = 47° 35′, a spoljašnji ugao kod temena B iznosi β₁ = 118° 20′. Izračunaj unutrašnje uglove β i γ, kao i spoljašnji ugao γ₁.',
        hint:'β = 180° − β₁, a γ = β₁ − α (iz β₁ = α + γ)!',
        steps:['β = 179° 60′ − 118° 20′ = 61° 40′.','γ = 118° 20′ − 47° 35′ = 117° 80′ − 47° 35′ = 70° 45′.','γ₁ = 179° 60′ − 70° 45′ = 109° 15′. Provera: 47°35′ + 61°40′ + 70°45′ = 180° ✓.'],
        rubric:'5p za β + 5p za γ + 4p za γ₁.',
        answer:'β = 61° 40′,  γ = 70° 45′,  γ₁ = 109° 15′.'
      },
      {
        level:'medium',points:16,topic:'Uglovi na transverzali i paralelne prave',
        prompt:'Paralelne prave p ∥ q presečene su transverzalom t. Dva unutrašnja suprotna ugla odnose se kao 4 : 5. Izračunaj sve uglove na transverzali.',
        hint:'Suprotni unutrašnji uglovi su suplementni: 4k + 5k = 180°.',
        steps:['4k + 5k = 180° ⇒ 9k = 180° ⇒ k = 20°.','Uglovi su 4 · 20° = 80° i 5 · 20° = 100°.','Četiri ugla iznose po 80°, a druga četiri po 100°.'],
        rubric:'6p jednačina + 6p vrednosti uglova + 4p raspored svih 8 uglova.',
        answer:'Četiri ugla po 80° i četiri ugla po 100°.'
      },
      {
        level:'medium',points:18,topic:'Nejednakost trougla i odnos stranica',
        prompt:'a) Dve stranice trougla su 7 cm i 12 cm. Odredi najmanju i najveću celobrojnu dužinu treće stranice c i ukupan broj takvih vrednosti.<br>b) U trouglu ABC je α = 63°, β = 59°. Poređaj stranice od najkraće do najduže.',
        hint:'a) |12 − 7| < c < 12 + 7;  b) izračunaj prvo γ = 180° − 122°.',
        steps:['a) 5 < c < 19 ⇒ najmanja 6 cm, najveća 18 cm; ukupno 18 − 6 + 1 = 13 celobrojnih vrednosti.','b) γ = 180° − (63° + 59°) = 58°. Pošto je γ (58°) < β (59°) < α (63°), sledi c < b < a.'],
        rubric:'10p za a) + 8p za b).',
        answer:'a) min 6 cm, max 18 cm (13 vrednosti);  b) c < b < a.'
      },
      {
        level:'advanced',points:20,topic:'Podudarnost trouglova (dokaz)',
        prompt:'Duži AB i CD seku se u tački O tako da je AO = BO i CO = DO. Dokaži da je △AOC ≅ △BOD, da je AC = BD i da je AC ∥ BD.',
        hint:'Potraži unakrsne uglove u tački O i primeni stav SUS!',
        steps:['U △AOC i △BOD: AO = BO (dato), CO = DO (dato), ∠AOC = ∠BOD (unakrsni uglovi).','Po stavu SUS sledi △AOC ≅ △BOD.','Iz podudarnosti sledi AC = BD i ∠OAC = ∠OBD (naizmenični uglovi jednaki ⇒ AC ∥ BD ✓).'],
        rubric:'8p tri elementa i stav SUS + 6p AC = BD + 6p dokaz AC ∥ BD.',
        answer:'△AOC ≅ △BOD (SUS) ⇒ AC = BD i AC ∥ BD.'
      },
      {
        level:'advanced',points:20,topic:'Značajne tačke i konstrukcija',
        prompt:'a) U pravouglom trouglu ABC (∠C = 90°) hipotenuza AB iznosi 18 cm. Odredi poluprečnik opisane kružnice R i rastojanje CT od temena C do težišta T.<br>b) Opiši konstrukciju trougla ABC (SSS) za c = 6 cm, b = 5 cm, a = 4 cm i napiši diskusiju.',
        hint:'a) R = c/2 = t_c, a CT = (2/3) · t_c;  b) proveri 4 + 5 > 6.',
        steps:['a) R = AB : 2 = 18 : 2 = 9 cm; težišna duž na hipotenuzu je t_c = R = 9 cm ⇒ CT = (2/3) · 9 = 6 cm.','b) Nanesemo AB = 6 cm, opišemo k₁(A, 5 cm) i k₂(B, 4 cm), presek je C. Diskusija: 4 + 5 = 9 > 6 ⇒ jedinstveno rešenje.'],
        rubric:'10p za a) (5p R + 5p CT) + 10p za b) (6p konstrukcija + 4p diskusija).',
        answer:'a) R = 9 cm, CT = 6 cm;  b) SSS konstrukcija, jedinstveno rešenje (4 + 5 > 6).'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Obim i vrste jednakokrakog trougla',
        prompt:'Krak jednakokrakog trougla je za 4 cm duži od osnovice, a obim trougla je 50 cm. Izračunaj dužine svih stranica trougla.',
        hint:'a + 2(a + 4) = 50 ⇒ 3a + 8 = 50.',
        steps:['3a + 8 = 50 ⇒ 3a = 42 ⇒ a = 14 cm.','b = c = 14 + 4 = 18 cm. Provera: 14 + 18 + 18 = 50 cm ✓.'],
        rubric:'4p jednačina + 4p osnovica + 4p kraci.',
        answer:'Osnovica a = 14 cm, kraci b = c = 18 cm.'
      },
      {
        level:'basic',points:14,topic:'Unutrašnji i spoljašnji uglovi trougla',
        prompt:'U trouglu ABC je β = 54° 40′, a spoljašnji ugao kod temena A iznosi α₁ = 126° 15′. Izračunaj unutrašnje uglove α i γ, kao i spoljašnji ugao γ₁.',
        hint:'α = 180° − α₁, a γ = α₁ − β!',
        steps:['α = 179° 60′ − 126° 15′ = 53° 45′.','γ = 126° 15′ − 54° 40′ = 125° 75′ − 54° 40′ = 71° 35′.','γ₁ = 179° 60′ − 71° 35′ = 108° 25′. Provera: 53°45′ + 54°40′ + 71°35′ = 180° ✓.'],
        rubric:'5p za α + 5p za γ + 4p za γ₁.',
        answer:'α = 53° 45′,  γ = 71° 35′,  γ₁ = 108° 25′.'
      },
      {
        level:'medium',points:16,topic:'Uglovi na transverzali i paralelne prave',
        prompt:'Paralelne prave p ∥ q presečene su transverzalom t. Dva unutrašnja suprotna ugla odnose se kao 2 : 7. Izračunaj sve uglove na transverzali.',
        hint:'2k + 7k = 180°.',
        steps:['9k = 180° ⇒ k = 20°.','Uglovi su 40° i 140° (četiri po 40° i četiri po 140°).'],
        rubric:'6p jednačina + 6p uglovi + 4p svih 8 uglova.',
        answer:'Četiri ugla po 40° i četiri ugla po 140°.'
      },
      {
        level:'medium',points:18,topic:'Nejednakost trougla i odnos stranica',
        prompt:'a) Dve stranice trougla su 6 cm i 13 cm. Odredi najmanju i najveću celobrojnu dužinu treće stranice c i ukupan broj celobrojnih vrednosti.<br>b) U trouglu ABC je α = 57°, γ = 64°. Poređaj stranice od najkraće do najduže.',
        hint:'a) 7 < c < 19;  b) izračunaj prvo β = 180° − 121°.',
        steps:['a) 7 < c < 19 ⇒ najmanja 8 cm, najveća 18 cm; ukupno 18 − 8 + 1 = 11 vrednosti.','b) β = 180° − 121° = 59°. Pošto je α (57°) < β (59°) < γ (64°), sledi a < b < c.'],
        rubric:'10p za a) + 8p za b).',
        answer:'a) min 8 cm, max 18 cm (11 vrednosti);  b) a < b < c.'
      },
      {
        level:'advanced',points:20,topic:'Podudarnost trouglova (dokaz)',
        prompt:'Na kracima AC i BC jednakokrakog trougla ABC (AC = BC) odabrane su tačke M i N tako da je CM = CN. Dokaži da je △ACN ≅ △BCM i da je AN = BM.',
        hint:'Ugao ∠C je zajednički ugao oba trougla — primeni stav SUS!',
        steps:['U △ACN i △BCM: AC = BC (kraci), CN = CM (dato), ∠C = ∠C (zajednički ugao).','Po stavu SUS važi △ACN ≅ △BCM.','Iz podudarnosti odmah sledi AN = BM ✓.'],
        rubric:'12p tri elementa i stav SUS + 8p zaključak AN = BM.',
        answer:'△ACN ≅ △BCM (SUS) ⇒ AN = BM.'
      },
      {
        level:'advanced',points:20,topic:'Značajne tačke i konstrukcija',
        prompt:'a) U pravouglom trouglu ABC (∠C = 90°) hipotenuza AB iznosi 24 cm. Odredi poluprečnik opisane kružnice R i rastojanje CT od temena C do težišta T.<br>b) Opiši konstrukciju trougla ABC (SUS) za c = 6 cm, b = 5 cm, α = 60° (šestarom!) i napiši diskusiju.',
        hint:'a) R = c/2 = 12 cm, CT = (2/3) · 12;  b) 60° konstruišeš šestarom.',
        steps:['a) R = 24 : 2 = 12 cm; t_c = 12 cm ⇒ CT = (2/3) · 12 = 8 cm.','b) Nanesemo AB = 6 cm, kod A šestarom konstruišemo 60°, na kraku nanesemo AC = 5 cm i spojimo BC. Diskusija: 0° < 60° < 180° ⇒ jedinstveno rešenje.'],
        rubric:'10p za a) + 10p za b).',
        answer:'a) R = 12 cm, CT = 8 cm;  b) SUS konstrukcija sa 60°, jedinstveno rešenje.'
      }
    ]
  },

  'g6-test-racionalni':{
    title:'Završni test — Racionalni brojevi (6. razred)',
    subtitle:'Pravi školski pismeni test: skup Q, upoređivanje, apsolutna vrednost, sve četiri operacije, složeni izrazi, jednačine i nejednačine u Q.',
    durationMin:45,
    tools:'Sveska u kvadratiće i olovka (bez digitrona)',
    advice:'U izrazima uvek skraćuj unakrsno pre množenja, u jednačinama množi sve članove sa NZS, a kod nejednačina pazi na okretanje znaka!',
    tasks:[
      {
        level:'basic',points:12,topic:'Upoređivanje i decimalni zapis u Q',
        prompt:'a) Zapiši kao neskrativ razlomak: −0,35 i −1,25.<br>b) Poređaj od najmanjeg do najvećeg: −3/4; −0,8; −2/3; 0,2; −0,7.',
        hint:'U b) pretvori sve u decimalne brojeve sa 2–3 decimale.',
        steps:['a) −0,35 = −35/100 = −7/20;  −1,25 = −125/100 = −5/4.','b) −0,80 < −0,75 (−3/4) < −0,70 < −0,666… (−2/3) < 0,2.'],
        rubric:'6p za a) + 6p za tačan poredak u b).',
        answer:'a) −7/20 i −5/4;  b) −0,8 < −3/4 < −0,7 < −2/3 < 0,2.'
      },
      {
        level:'basic',points:14,topic:'Sabiranje i oduzimanje u Q',
        prompt:'Izračunaj i skrati: (−3/5 + 1/4) − (2/5 − 3/4) + (−1/2).',
        hint:'Skini zagrade pa grupiši petine i četvrtine!',
        steps:['−3/5 + 1/4 − 2/5 + 3/4 − 1/2 = (−3/5 − 2/5) + (1/4 + 3/4) − 1/2.','−1 + 1 − 1/2 = −1/2.'],
        rubric:'6p oslobađanje zagrada + 8p tačan rezultat.',
        answer:'−1/2 (ili −0,5).'
      },
      {
        level:'medium',points:16,topic:'Množenje, deljenje i distributivnost u Q',
        prompt:'a) Izračunaj: (−2 1/4) · (−4/9) : (−3/2).<br>b) Primenom distributivnosti izračunaj: (−3/7) · 2,85 + (−3/7) · 4,15.',
        hint:'a) Tri minusa daju −; pretvori −2 1/4 = −9/4. b) Izvuci (−3/7)!',
        steps:['a) −(9/4) · (4/9) · (2/3) = −1 · (2/3) = −2/3.','b) (−3/7) · (2,85 + 4,15) = (−3/7) · 7 = −3.'],
        rubric:'8p za a) + 8p za b).',
        answer:'a) −2/3;  b) −3.'
      },
      {
        level:'medium',points:18,topic:'Složeni brojevni izraz u skupu Q',
        prompt:'Izračunaj vrednost izraza: (−2/3)² : (−4/9) + (1/4 − 0,75) : (−1/6).',
        hint:'(−2/3)² = +4/9;  0,75 = 3/4, pa je 1/4 − 3/4 = −1/2!',
        steps:['(4/9) : (−4/9) = −1.','(1/4 − 3/4) : (−1/6) = (−1/2) · (−6) = +3.','−1 + 3 = 2.'],
        rubric:'6p prvi deo + 8p drugi deo + 4p konačan zbir.',
        answer:'2.'
      },
      {
        level:'advanced',points:20,topic:'Jednačina u skupu Q (NZS)',
        prompt:'Reši u skupu Q jednačinu i uradi proveru: (x + 2)/2 − (x − 1)/3 = 1.',
        hint:'Pomnoži celu jednačinu sa NZS(2, 3) = 6 (uključujući i 1!) i pazi na −2(x − 1) = −2x + 2.',
        steps:['3(x + 2) − 2(x − 1) = 6 ⇒ 3x + 6 − 2x + 2 = 6.','x + 8 = 6 ⇒ x = −2.','Provera: (−2 + 2)/2 − (−2 − 1)/3 = 0 − (−1) = +1 ✓.'],
        rubric:'8p množenje sa NZS + 8p rešavanje + 4p provera.',
        answer:'x = −2.'
      },
      {
        level:'advanced',points:20,topic:'Nejednačina i jednačina sa |x| u Q',
        prompt:'a) Reši nejednačinu u Q i odredi najveći ceo broj u rešenju: 2/3 − (4/5) · x > 2.<br>b) Reši jednačinu u Q: |x − 1/2| = 3/2.',
        hint:'U a) množiš sa −5/4 pa okreni > u <; u b) dva slučaja (+3/2 i −3/2).',
        steps:['a) −(4/5)x > 2 − 2/3 = 4/3 ⇒ x < (4/3) · (−5/4) = −5/3 (= −1,66…).','a) Najveći ceo broj strogo manji od −1,66… je −2.','b) x − 1/2 = 3/2 ⇒ x = 2;  x − 1/2 = −3/2 ⇒ x = −1.'],
        rubric:'12p za a) + 8p za b).',
        answer:'a) x < −5/3, najveći ceo −2;  b) x ∈ {−1, 2}.'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Upoređivanje i decimalni zapis u Q',
        prompt:'a) Zapiši kao neskrativ razlomak: −0,45 i −1,75.<br>b) Poređaj od najmanjeg do najvećeg: −5/8; −0,6; −2/3; 0,1; −0,65.',
        hint:'−5/8 = −0,625; −2/3 = −0,666…',
        steps:['a) −0,45 = −9/20;  −1,75 = −7/4.','b) −2/3 < −0,65 < −5/8 < −0,6 < 0,1.'],
        rubric:'6p za a) + 6p za b).',
        answer:'a) −9/20 i −7/4;  b) −2/3 < −0,65 < −5/8 < −0,6 < 0,1.'
      },
      {
        level:'basic',points:14,topic:'Sabiranje i oduzimanje u Q',
        prompt:'Izračunaj i skrati: (−2/7 + 1/3) − (5/7 − 2/3) + (−3/4).',
        hint:'Skini zagrade pa grupiši sedmine i trećine!',
        steps:['(−2/7 − 5/7) + (1/3 + 2/3) − 3/4 = −1 + 1 − 3/4 = −3/4.'],
        rubric:'6p zagrade + 8p konačan rezultat.',
        answer:'−3/4 (ili −0,75).'
      },
      {
        level:'medium',points:16,topic:'Množenje, deljenje i distributivnost u Q',
        prompt:'a) Izračunaj: (−1 3/5) · (−5/8) : (−4/3).<br>b) Primenom distributivnosti izračunaj: (−5/9) · 3,4 + (−5/9) · 5,6.',
        hint:'a) −1 3/5 = −8/5; tri minusa daju −. b) Izvuci (−5/9).',
        steps:['a) −(8/5) · (5/8) · (3/4) = −3/4.','b) (−5/9) · (3,4 + 5,6) = (−5/9) · 9 = −5.'],
        rubric:'8p za a) + 8p za b).',
        answer:'a) −3/4;  b) −5.'
      },
      {
        level:'medium',points:18,topic:'Složeni brojevni izraz u skupu Q',
        prompt:'Izračunaj vrednost izraza: (−3/4)² : (−9/16) + (0,5 − 5/6) : (−1/9).',
        hint:'(−3/4)² = +9/16;  0,5 − 5/6 = 3/6 − 5/6 = −1/3.',
        steps:['(9/16) : (−9/16) = −1.','(−1/3) : (−1/9) = +(1/3) · 9 = +3.','−1 + 3 = 2.'],
        rubric:'6p prvi deo + 8p drugi deo + 4p konačan zbir.',
        answer:'2.'
      },
      {
        level:'advanced',points:20,topic:'Jednačina u skupu Q (NZS)',
        prompt:'Reši u skupu Q jednačinu i uradi proveru: (x + 3)/3 − (x − 1)/2 = 1.',
        hint:'Pomnoži celu jednačinu sa NZS(3, 2) = 6 i pazi na −3(x − 1) = −3x + 3!',
        steps:['2(x + 3) − 3(x − 1) = 6 ⇒ 2x + 6 − 3x + 3 = 6.','−x + 9 = 6 ⇒ −x = −3 ⇒ x = 3.','Provera: (3+3)/3 − (3−1)/2 = 2 − 1 = 1 ✓.'],
        rubric:'8p množenje sa NZS + 8p rešavanje + 4p provera.',
        answer:'x = 3.'
      },
      {
        level:'advanced',points:20,topic:'Nejednačina i jednačina sa |x| u Q',
        prompt:'a) Reši nejednačinu u Q i odredi najveći ceo broj u rešenju: 1/2 − (3/5) · x > 2.<br>b) Reši jednačinu u Q: |x + 1/4| = 5/4.',
        hint:'U a) množiš sa −5/3 pa okreni > u <; u b) dva slučaja (+5/4 i −5/4).',
        steps:['a) −(3/5)x > 3/2 ⇒ x < (3/2) · (−5/3) = −5/2 (= −2,5).','a) Najveći ceo broj strogo manji od −2,5 je −3.','b) x + 1/4 = 5/4 ⇒ x = 1;  x + 1/4 = −5/4 ⇒ x = −6/4 = −3/2.'],
        rubric:'12p za a) + 8p za b).',
        answer:'a) x < −5/2, najveći ceo −3;  b) x ∈ {−3/2, 1}.'
      }
    ]
  },

  'g6-test-cetvorougao':{
    title:'Završni test — Četvorougao i preslikavanja (6. razred)',
    subtitle:'Pravi školski pismeni test: zbir uglova, paralelogram, pravougaonik, romb, trapez i srednja linija, deltoid, simetrije, vektori, translacija i konstrukcije.',
    durationMin:45,
    tools:'Sveska, olovka, lenjir i šestar (bez digitrona)',
    advice:'Nacrtaj uredne skice za četvorouglove, proveri da zbir uglova iznosi 360°, a kod koordinata dvaput proveri predznake!',
    tasks:[
      {
        level:'basic',points:12,topic:'Zbir uglova četvorougla',
        prompt:'Unutrašnji uglovi četvorougla odnose se kao 2 : 3 : 4 : 6. Izračunaj sva četiri ugla četvorougla.',
        hint:'2k + 3k + 4k + 6k = 15k = 360°.',
        steps:['15k = 360° ⇒ k = 24°.','Uglovi: 48°, 72°, 96° i 144° (provera: 48 + 72 + 96 + 144 = 360° ✓).'],
        rubric:'4p jednačina + 8p sva četiri tačna ugla.',
        answer:'48°, 72°, 96° i 144°.'
      },
      {
        level:'basic',points:14,topic:'Paralelogram — uglovi i obim',
        prompt:'a) Jedan ugao paralelograma je za 32° veći od njemu susednog ugla. Odredi sve uglove paralelograma.<br>b) Obim paralelograma je 58 cm, a jedna stranica je 17 cm. Odredi susednu stranicu.',
        hint:'a) x + (x + 32°) = 180°;  b) a + b = 58 : 2 = 29 cm.',
        steps:['a) 2x = 148° ⇒ x = 74°, drugi ugao 106° (74°, 106°, 74°, 106°).','b) b = 29 − 17 = 12 cm.'],
        rubric:'8p za a) + 6p za b).',
        answer:'a) 74°, 106°, 74°, 106°;  b) b = 12 cm.'
      },
      {
        level:'medium',points:16,topic:'Romb i pravougaonik (dijagonale)',
        prompt:'a) Oštar ugao romba je 60°, a njegova kraća dijagonala je 8 cm. Izračunaj obim romba.<br>b) Dijagonale pravougaonika seku se pod oštrim uglom od 56°. Izračunaj uglove koje dijagonala gradi sa stranicama pravougaonika.',
        hint:'a) Kraća dijagonala = stranica a;  b) jednakokraki △BOC sa uglom 56° pri vrhu.',
        steps:['a) a = 8 cm ⇒ O = 4 · 8 = 32 cm.','b) (180° − 56°) : 2 = 62° i 90° − 62° = 28°.'],
        rubric:'8p za a) + 8p za b).',
        answer:'a) O = 32 cm;  b) 28° i 62°.'
      },
      {
        level:'medium',points:18,topic:'Trapez, srednja linija i deltoid',
        prompt:'a) Srednja linija trapeza je 16 cm, a veća osnovica je za 8 cm duža od manje. Odredi obe osnovice.<br>b) U deltoidu ABCD (osa simetrije AC) je ∠A = 102° i ∠C = 54°. Izračunaj ∠B i ∠D.',
        hint:'a) a + b = 2 · 16 = 32 cm;  b) ∠B = ∠D = (360° − 102° − 54°) : 2.',
        steps:['a) (b + 8) + b = 32 ⇒ 2b = 24 ⇒ b = 12 cm, a = 20 cm.','b) (360° − 156°) : 2 = 204° : 2 = 102° ⇒ ∠B = ∠D = 102°.'],
        rubric:'10p za a) + 8p za b).',
        answer:'a) a = 20 cm, b = 12 cm;  b) ∠B = ∠D = 102°.'
      },
      {
        level:'advanced',points:20,topic:'Simetrije i translacija u koordinatama',
        prompt:'Data je tačka A(−3, 4). Odredi koordinate njene slike:<br>a) A₁ u odnosu na x-osu;<br>b) A₂ centralno simetrične u odnosu na O(0, 0);<br>c) A₃ dobijene translacijom tačke A za vektor v(6, −7);<br>d) četvrto teme D paralelograma ABCD ako je B(2, 4) i C(4, 7).',
        hint:'x-osa: (x, −y); O: (−x, −y); translacija: A + v; D = A + BC.',
        steps:['a) A₁(−3, −4).','b) A₂(3, −4).','c) A₃(−3 + 6, 4 − 7) = A₃(3, −3).','d) BC = (2, 3) ⇒ D(−3 + 2, 4 + 3) = D(−1, 7).'],
        rubric:'Po 5 poena za svaku tačku (a, b, c, d).',
        answer:'a) (−3, −4);  b) (3, −4);  c) (3, −3);  d) D(−1, 7).'
      },
      {
        level:'advanced',points:20,topic:'Konstrukcija četvorougla i diskusija',
        prompt:'a) Opiši konstrukciju romba čije su dijagonale d₁ = 8 cm i d₂ = 6 cm.<br>b) Ispitaj diskusiju za konstrukciju trapeza sa osnovicama a = 12 cm, b = 5 cm i kracima c = 4 cm, d = 5 cm (da li trapez postoji?).',
        hint:'a) Simetrala AC daje 90° i središte O;  b) pomoćni trougao ima stranice a − b = 7, c = 4, d = 5!',
        steps:['a) Nanesemo AC = 8 cm, konstruišemo simetralu s kroz O i nanesemo OB = OD = 3 cm; spojimo A–B–C–D.','b) a − b = 7 cm; proverimo |5 − 4| < 7 < 5 + 4 ⇒ 1 < 7 < 9 ✓ ⇒ trapez POSTOJI (jedinstveno rešenje).'],
        rubric:'10p za a) + 10p za b).',
        answer:'a) Simetrala AC = 8 cm + OB = OD = 3 cm;  b) DA, postoji (1 < 7 < 9).'
      }
    ],
    tasksB:[
      {
        level:'basic',points:12,topic:'Zbir uglova četvorougla',
        prompt:'Unutrašnji uglovi četvorougla odnose se kao 3 : 4 : 5 : 6. Izračunaj sva četiri ugla četvorougla.',
        hint:'18k = 360°.',
        steps:['18k = 360° ⇒ k = 20°.','Uglovi: 60°, 80°, 100° i 120° (zbir = 360° ✓).'],
        rubric:'4p jednačina + 8p sva četiri ugla.',
        answer:'60°, 80°, 100° i 120°.'
      },
      {
        level:'basic',points:14,topic:'Paralelogram — uglovi i obim',
        prompt:'a) Jedan ugao paralelograma je za 44° manji od njemu susednog ugla. Odredi sve uglove paralelograma.<br>b) Obim paralelograma je 64 cm, a jedna stranica je 19 cm. Odredi susednu stranicu.',
        hint:'a) x + (x + 44°) = 180°;  b) a + b = 32 cm.',
        steps:['a) 2x = 136° ⇒ x = 68°, drugi ugao 112° (68°, 112°, 68°, 112°).','b) b = 32 − 19 = 13 cm.'],
        rubric:'8p za a) + 6p za b).',
        answer:'a) 68°, 112°, 68°, 112°;  b) b = 13 cm.'
      },
      {
        level:'medium',points:16,topic:'Romb i pravougaonik (dijagonale)',
        prompt:'a) Tup ugao romba je 120°, a njegova kraća dijagonala je 9 cm. Izračunaj obim romba.<br>b) Dijagonale pravougaonika seku se pod oštrim uglom od 48°. Izračunaj uglove koje dijagonala gradi sa stranicama pravougaonika.',
        hint:'a) Oštar ugao je 60° ⇒ a = d₂;  b) (180° − 48°) : 2.',
        steps:['a) a = 9 cm ⇒ O = 4 · 9 = 36 cm.','b) (180° − 48°) : 2 = 66° i 90° − 66° = 24°.'],
        rubric:'8p za a) + 8p za b).',
        answer:'a) O = 36 cm;  b) 24° i 66°.'
      },
      {
        level:'medium',points:18,topic:'Trapez, srednja linija i deltoid',
        prompt:'a) Srednja linija trapeza je 18 cm, a veća osnovica je za 6 cm duža od manje. Odredi obe osnovice.<br>b) U deltoidu ABCD (osa simetrije AC) je ∠A = 114° i ∠C = 46°. Izračunaj ∠B i ∠D.',
        hint:'a) a + b = 36 cm;  b) ∠B = ∠D = (360° − 114° − 46°) : 2.',
        steps:['a) 2b + 6 = 36 ⇒ 2b = 30 ⇒ b = 15 cm, a = 21 cm.','b) (360° − 160°) : 2 = 200° : 2 = 100° ⇒ ∠B = ∠D = 100°.'],
        rubric:'10p za a) + 8p za b).',
        answer:'a) a = 21 cm, b = 15 cm;  b) ∠B = ∠D = 100°.'
      },
      {
        level:'advanced',points:20,topic:'Simetrije i translacija u koordinatama',
        prompt:'Data je tačka A(4, −2). Odredi koordinate njene slike:<br>a) A₁ u odnosu na y-osu;<br>b) A₂ centralno simetrične u odnosu na O(0, 0);<br>c) A₃ dobijene translacijom tačke A za vektor v(−5, 6);<br>d) četvrto teme D paralelograma ABCD ako je B(9, −2) i C(11, 2).',
        hint:'y-osa: (−x, y); O: (−x, −y); translacija: A + v; D = A + BC.',
        steps:['a) A₁(−4, −2).','b) A₂(−4, 2).','c) A₃(4 − 5, −2 + 6) = A₃(−1, 4).','d) BC = (2, 4) ⇒ D(4 + 2, −2 + 4) = D(6, 2).'],
        rubric:'Po 5 poena za svaku tačku (a, b, c, d).',
        answer:'a) (−4, −2);  b) (−4, 2);  c) (−1, 4);  d) D(6, 2).'
      },
      {
        level:'advanced',points:20,topic:'Konstrukcija četvorougla i diskusija',
        prompt:'a) Opiši konstrukciju kvadrata čija je dijagonala d = 6 cm.<br>b) Ispitaj diskusiju za konstrukciju trapeza sa osnovicama a = 11 cm, b = 4 cm i kracima c = 3 cm, d = 4 cm (da li trapez postoji?).',
        hint:'a) Kvadrat je romb sa d₁ = d₂ = 6 cm;  b) proveri a − b = 7 naspram c + d = 7!',
        steps:['a) Nanesemo AC = 6 cm, simetralom nađemo O pod 90°, nanesemo OB = OD = 3 cm i spojimo A–B–C–D.','b) a − b = 7 cm, c + d = 3 + 4 = 7 cm (nije STROGO veće!) ⇒ trapez NE POSTOJI!'],
        rubric:'10p za a) + 10p za b).',
        answer:'a) Simetrala AC = 6 cm + OB = OD = 3 cm;  b) NE postoji (3 + 4 = 7 ≯ 7).'
      }
    ]
  }
});

/* Registracija oblasti Testovi za 6. razred (Faze 1–4 testovi aktivni!) */
const testItems=[
  ['g6-inicijalni-test',null,L('Inicijalni test — 6. razred (obnova 5. razreda)','Иницијални тест — 6. разред (обнова 5. разреда)'),'test'],
  ['g6-priprema-pismeni-1',null,L('Priprema za 1. pismeni zadatak (Celi brojevi)','Припрема за 1. писмени задатак (Цели бројеви)'),'practice'],
  ['g6-test-celi',null,L('Završni test — Celi brojevi (Grupa A i B)','Завршни тест — Цели бројеви (Група А и Б)'),'test'],
  ['g6-test-trougao',null,L('Završni test — Trougao (Grupa A i B)','Завршни тест — Троугао (Група А и Б)'),'test'],
  ['g6-priprema-pismeni-2',null,L('Priprema za 2. pismeni zadatak (Trougao i Racionalni)','Припрема за 2. писмени задатак (Троугао и Рационални)'),'practice'],
  ['g6-test-racionalni',null,L('Završni test — Racionalni brojevi (Grupa A i B)','Завршни тест — Рационални бројеви (Група А и Б)'),'test'],
  ['g6-priprema-pismeni-3',null,L('Priprema za 3. pismeni zadatak (Četvorougao i preslikavanja)','Припрема за 3. писмени задатак (Четвороугао и пресликавања)'),'practice'],
  ['g6-test-cetvorougao',null,L('Završni test — Četvorougao i preslikavanja (Grupa A i B)','Завршни тест — Четвороугао и пресликавања (Група А и Б)'),'test']
];
const testLessons={};
testItems.forEach(([id,,title,kind])=>{
  testLessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test u dve grupe (Grupa A i Grupa B · 100 poena · ocena 1–5 · A4 štampa).','Прави школски писмени тест у две групе (Група А и Група Б · 100 поена · оцена 1–5 · А4 штампа).')
      : L('Opširna priprema za 1. pismeni zadatak: 9 slajdova strategije, 3 rešena primera i 6 zadataka za svesku.','Опширна припрема за 1. писмени задатак: 9 слајдова стратегије, 3 решена примера и 6 задатака за свеску.')
  };
});
G6.registerAreaModule('testovi',{items:testItems,lessons:testLessons});
})();
