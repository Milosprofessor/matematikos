(function(){
const H=window.MatematikONWorkbookHelpers;
const G6=window.MatematikONG6Catalog;
if(!H||!G6)return;
const L=(lat,cyrl)=>[lat,cyrl];
const R=H.register;

/* Pomoćni geometrijski SVG generatori za 6 lekcija oblasti Površina — Light/Dark i PNG/PPTX spremni */
function svgBase(inner,aria){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-label="${aria}"><rect width="480" height="300" rx="18" fill="var(--ppt-svg-bg)"/><rect x="14" y="14" width="452" height="272" rx="14" fill="var(--ppt-svg-card)" stroke="#c7bdf2" stroke-width="1.5"/>${inner}</svg>`;
}

const SVGS={
  'g6-merenje-povrsine-jedinice':s=>svgBase(`
    <rect x="44" y="54" width="124" height="124" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="2.4"/>
    <line x1="75" y1="54" x2="75" y2="178" stroke="#0d6e7a" stroke-width="1" opacity=".45"/>
    <line x1="106" y1="54" x2="106" y2="178" stroke="#0d6e7a" stroke-width="1" opacity=".45"/>
    <line x1="137" y1="54" x2="137" y2="178" stroke="#0d6e7a" stroke-width="1" opacity=".45"/>
    <line x1="44" y1="85" x2="168" y2="85" stroke="#0d6e7a" stroke-width="1" opacity=".45"/>
    <line x1="44" y1="116" x2="168" y2="116" stroke="#0d6e7a" stroke-width="1" opacity=".45"/>
    <line x1="44" y1="147" x2="168" y2="147" stroke="#0d6e7a" stroke-width="1" opacity=".45"/>
    <rect x="44" y="54" width="31" height="31" fill="rgba(85,40,201,0.32)" stroke="#5528c9" stroke-width="2"/>
    <text x="106" y="198" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">1 dm² = 100 cm²</text>
    <rect x="194" y="64" width="260" height="44" rx="10" fill="rgba(85,40,201,0.11)" stroke="#5528c9" stroke-width="1.6"/>
    <text x="324" y="91" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.2" font-weight="800" fill="#5528c9">km² → ha → a → m² → dm² → cm² → mm²</text>
    <text x="324" y="138" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='cyrl'?'Сваки корак: × 100 или : 100 !':'Svaki korak: × 100 ili : 100 !'}</text>
    <text x="324" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.2" font-weight="700" fill="var(--ppt-svg-ink)">1 a = 100 m²;  1 ha = 100 a = 10 000 m²</text>
    <text x="240" y="256" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">${s==='cyrl'?'Подударне фигуре увек имају једнаке површине!':'Podudarne figure uvek imaju jednake površine!'}</text>
  `,'Jedinice površine'),

  'g6-povrsina-pravougaonika-paralelograma':s=>svgBase(`
    <polygon points="88,204 336,204 392,84 144,84" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="2.8" stroke-linejoin="round"/>
    <polygon points="88,204 144,204 144,84" fill="rgba(225,29,72,0.2)" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 3"/>
    <polygon points="336,204 392,204 392,84" fill="rgba(5,150,105,0.16)" stroke="#059669" stroke-width="2" stroke-dasharray="5 3"/>
    <line x1="144" y1="84" x2="144" y2="204" stroke="#e11d48" stroke-width="2.6"/>
    <rect x="144" y="190" width="14" height="14" fill="none" stroke="#e11d48" stroke-width="2"/>
    <text x="156" y="150" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">hₐ</text>
    <text x="214" y="224" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">a</text>
    <text x="108" y="140" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">b</text>
    <text x="240" y="262" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">P = a · h<tspan dy="3" font-size="10.5">a</tspan><tspan dy="-3"> = b · h</tspan><tspan dy="3" font-size="10.5">b</tspan><tspan dy="-3">   (${s==='cyrl'?'преслагањем у правоугаоник':'preslaganjem u pravougaonik'})</tspan></text>
  `,'Površina paralelograma'),

  'g6-povrsina-trougla':s=>svgBase(`
    <polygon points="94,206 334,206 254,76" fill="rgba(13,110,122,0.16)" stroke="#0d6e7a" stroke-width="2.8" stroke-linejoin="round"/>
    <polygon points="334,206 414,76 254,76" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="2" stroke-dasharray="6 4"/>
    <line x1="254" y1="76" x2="254" y2="206" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="5 3"/>
    <rect x="254" y="192" width="14" height="14" fill="none" stroke="#e11d48" stroke-width="2"/>
    <text x="266" y="148" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">hₐ</text>
    <text x="212" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">a</text>
    <text x="80" y="216" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">A</text>
    <text x="342" y="218" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">B</text>
    <text x="250" y="66" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">C</text>
    <text x="240" y="262" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#0d6e7a">P = (a · h<tspan dy="3" font-size="9">a</tspan><tspan dy="-3">) / 2;  ${s==='cyrl'?'правоугли':'pravougli'}: P = (a · b) / 2 = (c · h</tspan><tspan dy="3" font-size="9">c</tspan><tspan dy="-3">) / 2</tspan></text>
  `,'Površina trougla'),

  'g6-povrsina-trapeza':s=>svgBase(`
    <polygon points="82,208 386,208 332,84 156,84" fill="rgba(5,150,105,0.13)" stroke="#059669" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="119" y1="146" x2="359" y2="146" stroke="#5528c9" stroke-width="2.6" stroke-dasharray="7 4"/>
    <line x1="156" y1="84" x2="156" y2="208" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="5 3"/>
    <rect x="156" y="194" width="14" height="14" fill="none" stroke="#e11d48" stroke-width="2"/>
    <text x="244" y="74" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">b</text>
    <text x="234" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">a</text>
    <text x="266" y="138" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">m = (a + b) / 2</text>
    <text x="168" y="176" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">h</text>
    <text x="240" y="262" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">P = ((a + b) · h) / 2 = m · h</text>
  `,'Površina trapeza'),

  'g6-povrsina-romba-deltoida':s=>svgBase(`
    <rect x="74" y="70" width="160" height="140" fill="none" stroke="#c7bdf2" stroke-width="1.6" stroke-dasharray="5 4"/>
    <polygon points="154,70 234,140 154,210 74,140" fill="rgba(85,40,201,0.14)" stroke="#5528c9" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="74" y1="140" x2="234" y2="140" stroke="#e11d48" stroke-width="2.2"/>
    <line x1="154" y1="70" x2="154" y2="210" stroke="#0d6e7a" stroke-width="2.2"/>
    <rect x="154" y="126" width="13" height="14" fill="none" stroke="#e11d48" stroke-width="1.8"/>
    <text x="196" y="134" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">d₁</text>
    <text x="162" y="96" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">d₂</text>
    <polygon points="348,66 414,126 348,214 282,126" fill="rgba(13,110,122,0.14)" stroke="#0d6e7a" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="282" y1="126" x2="414" y2="126" stroke="#e11d48" stroke-width="2.2"/>
    <line x1="348" y1="66" x2="348" y2="214" stroke="#5528c9" stroke-width="2.2"/>
    <rect x="348" y="113" width="13" height="13" fill="none" stroke="#e11d48" stroke-width="1.8"/>
    <text x="348" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='cyrl'?'Делтоид (d₁ ⊥ d₂)':'Deltoid (d₁ ⊥ d₂)'}</text>
    <text x="154" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='cyrl'?'Ромб: P = a·h = d₁·d₂/2':'Romb: P = a·h = d₁·d₂/2'}</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">d₁ ⊥ d₂  ⇒  P = (d₁ · d₂) / 2</text>
  `,'Površina romba i deltoida'),

  'g6-povrsina-slozenih-figura':s=>svgBase(`
    <polygon points="62,210 218,210 218,144 136,144 136,74 62,74" fill="rgba(13,110,122,0.16)" stroke="#0d6e7a" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="136" y1="144" x2="136" y2="210" stroke="#5528c9" stroke-width="2.2" stroke-dasharray="5 4"/>
    <text x="99" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">P₁</text>
    <text x="177" y="182" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">P₂</text>
    <text x="140" y="230" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='cyrl'?'Разлагање: P = P₁ + P₂':'Razlaganje: P = P₁ + P₂'}</text>
    <rect x="274" y="74" width="154" height="136" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="2.6"/>
    <rect x="348" y="74" width="80" height="68" fill="rgba(225,29,72,0.18)" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="388" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">− Pᵢ</text>
    <text x="351" y="230" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='cyrl'?'Допуњавање: P = P':'Dopunjavanje: P = P'}<tspan dy="3" font-size="9.5">${s==='cyrl'?'вел':'vel'}</tspan><tspan dy="-3"> − Pᵢ</tspan></text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='cyrl'?'Подели на познате фигуре или одузми празан исечак!':'Podeli na poznate figure ili oduzmi prazan isečak!'}</text>
  `,'Površina složenih figura')
};

window.MatematikONLessonVisuals=window.MatematikONLessonVisuals||{};
Object.assign(window.MatematikONLessonVisuals,SVGS);

R({
  /* ==================== 1. MERENJE POVRŠINE I JEDINICE ==================== */
  'g6-merenje-povrsine-jedinice':{
    richMode:true,
    area:'Površina trougla i četvorouglova',
    title:'Merenje površine i jedinice',
    summary:'Površina meri koliko jediničnih kvadrata stane u figuru — pri pretvaranju susednih kvadratnih jedinica pomeramo za faktor 100!',
    analogy:'Zamisli popločavanje poda u sobi: obim je dužina lajsni uz zidove (u metrima), a površina je broj pločica 1 m × 1 m koje pokrivaju ceo pod (u m²)!',
    formula:'1 km² = 100 ha   |   1 ha = 100 a   |   1 a = 100 m²   |   1 m² = 100 dm²   |   1 dm² = 100 cm²   |   1 cm² = 100 mm²',
    keyPoints:[
      'Svojstva površine: 1) P > 0 za svaku figuru; 2) Podudarne figure imaju jednake površine (obrnuto NE mora da važi — jednakopovršinske figure mogu imati različit oblik!); 3) Ako je figura podeljena na delove koji se ne preklapaju, P = P₁ + P₂ + …',
      'Zašto je faktor 100, a ne 10? Jer u kvadrat stranice 1 dm = 10 cm stane 10 redova po 10 kvadratića od 1 cm², što je 10 · 10 = 100 cm²!',
      'Zemljišne (agrarske) jedinice: 1 ar (a) je kvadrat 10 m × 10 m = 100 m²; 1 hektar (ha) je kvadrat 100 m × 100 m = 100 a = 10 000 m²; 1 km² = 100 ha = 1 000 000 m².',
      'Pre svakog računanja površine, SVE dužine (stranice i visine) obavezno pretvori u ISTU jedinicu mere!'
    ],
    cases:[
      {label:'Kvadratni skok',rule:'Iz veće u manju jedinicu: množimo sa 100 za svaki korak; iz manje u veću: delimo sa 100.',example:'3,5 dm² = 350 cm²;  450 cm² = 4,5 dm²'},
      {label:'Ari i hektari',rule:'1 a = 100 m²;  1 ha = 100 a = 10 000 m²;  1 km² = 100 ha.',example:'2,4 ha = 240 a = 24 000 m²'},
      {label:'Podudarne vs jednakopovršinske',rule:'Podudarne ⇒ jednaka površina, ali jednaka površina NE znači podudarnost!',example:'Pravougaonik 9×4 i kvadrat 6×6 imaju oba P = 36 cm².'},
      {label:'Zlatno pravilo',rule:'Pre formule za P, pretvori sve stranice u istu jedinicu dužine!',example:'a = 2 dm = 20 cm, b = 5 cm ⇒ P = 100 cm²'}
    ],
    tricks:[
      'Nacrtaj lestvicu: km² — ha — a — m² — dm² — cm² — mm². Svaki korak nadesno znači ×100 (dve nule ili zarez 2 mesta udesno), a nalevo :100 (2 mesta ulevo)!',
      '1 m² ima 10 000 cm² (dva koraka: m² → dm² → cm², dakle ×100 ×100 = ×10 000)!',
      'Ako je površina data u arima (npr. njiva od 25 a), odmah napiši 25 · 100 = 2 500 m².'
    ],
    pitfalls:[
      {wrong:'Pošto je 1 m = 100 cm, onda je 1 m² = 100 cm².',right:'1 m² = 100 cm · 100 cm = 10 000 cm²!',why:'Kod površine se faktor pretvaranja dužine KVADRIRA (100² = 10 000).'},
      {wrong:'Ako dve figure imaju istu površinu, onda su one podudarne.',right:'NE! Zovu se jednakopovršinske, a mogu imati potpuno različit oblik i obim.',why:'Na primer, pravougaonik 8×2 (O = 20) i kvadrat 4×4 (O = 16) imaju istu površinu 16.'}
    ],
    quickCheck:{
      q:'Koliko je 3,2 ha + 45 a izraženo u kvadratnim metrima (m²)?',
      a:'3,2 ha = 32 000 m² i 45 a = 4 500 m² ⇒ ukupno 36 500 m²!'
    },
    remember:'Svaki korak na lestvici jedinica površine (km² · ha · a · m² · dm² · cm² · mm²) menja broj za faktor 100 (dva decimalna mesta)!',
    examples:[
      {
        title:'Pretvaranje jedinica površine (Osnovni)',
        statement:'Pretvori u zadatu jedinicu: a) 4,7 m² u dm²;  b) 6 500 cm² u dm²;  c) 0,8 ha u m².',
        steps:[
          'a) m² → dm² je 1 korak nadesno (×100): 4,7 · 100 = 470 dm².',
          'b) cm² → dm² je 1 korak nalevo (:100): 6 500 : 100 = 65 dm².',
          'c) ha → a → m² su 2 koraka nadesno (×10 000): 0,8 · 10 000 = 8 000 m².'
        ],
        answer:'a) 470 dm²;  b) 65 dm²;  c) 8 000 m².'
      },
      {
        title:'Zbir površina u različitim jedinicama (Srednji)',
        statement:'Izračunaj u kvadratnim metrima: 1,5 a + 320 dm² + 45 000 cm².',
        steps:[
          '1,5 a = 1,5 · 100 = 150 m².',
          '320 dm² = 320 : 100 = 3,2 m².',
          '45 000 cm² = 45 000 : 10 000 = 4,5 m².',
          'Zbir: 150 + 3,2 + 4,5 = 157,7 m².'
        ],
        answer:'157,7 m².'
      },
      {
        title:'Popločavanje hodnika pločicama (Napredni)',
        statement:'Pod hodnika dužine 6 m i širine 2,4 m treba popločati kvadratnim pločicama stranice 30 cm. Koliko pločica je potrebno?',
        steps:[
          'Pretvorimo sve u cm (ili dm): 6 m = 60 dm, 2,4 m = 24 dm, 30 cm = 3 dm.',
          'Površina hodnika: P = 60 · 24 = 1 440 dm².',
          'Površina jedne pločice: P₁ = 3 · 3 = 9 dm².',
          'Broj pločica: 1 440 : 9 = 160 pločica (provera: 20 u redu × 8 redova = 160).'
        ],
        answer:'Potrebno je tačno 160 pločica.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Pretvori u cm²: a) 6 dm²;  b) 2,35 dm²;  c) 0,04 m².',hint:'1 dm² = 100 cm², a 1 m² = 10 000 cm².',steps:['a) 6 · 100 = 600 cm².','b) 2,35 · 100 = 235 cm².','c) 0,04 · 10 000 = 400 cm².'],answer:'a) 600 cm²;  b) 235 cm²;  c) 400 cm².'},
      {level:'basic',prompt:'Pretvori u m²: a) 14 a;  b) 0,65 ha;  c) 850 dm².',hint:'1 a = 100 m², 1 ha = 10 000 m², 1 m² = 100 dm².',steps:['a) 1 400 m².','b) 6 500 m².','c) 8,5 m².'],answer:'a) 1 400 m²;  b) 6 500 m²;  c) 8,5 m².'},
      {level:'medium',prompt:'Uporedi (<, =, >): a) 2,5 ha ___ 240 a;  b) 0,3 m² ___ 3 000 cm²;  c) 450 mm² ___ 4,5 cm².',hint:'Svedi oba broja na istu jedinicu površine.',steps:['a) 250 a > 240 a.','b) 3 000 cm² = 3 000 cm².','c) 4,5 cm² = 4,5 cm².'],answer:'a) >;  b) =;  c) =.'},
      {level:'medium',prompt:'Poljoprivrednik ima parcelu od 1,8 ha. Zasadio je kukuruz na 125 a, a na ostatku pšenicu. Koliko kvadratnih metara je pod pšenicom?',hint:'1,8 ha = 180 a.',steps:['Ostatak: 180 a − 125 a = 55 a.','55 a = 5 500 m².'],answer:'5 500 m² (ili 55 a).'},
      {level:'advanced',prompt:'Pravougaona soba ima dimenzije 4,5 m i 3,6 m. Koliko kvadratnih pločica stranice 15 cm je potrebno za ceo pod?',hint:'Pretvori sve u cm: 450 cm i 360 cm.',steps:['450 : 15 = 30 i 360 : 15 = 24.','Ukupno: 30 · 24 = 720 pločica.'],answer:'720 pločica.'},
      {level:'advanced',prompt:'Dva pravougaonika su jednakopovršinska: prvi ima stranice 12 cm i 3 cm, a drugi je kvadrat. Izračunaj razliku njihovih obima.',hint:'P = 36 cm² ⇒ stranica kvadrata je 6 cm.',steps:['O₁ = 2·(12 + 3) = 30 cm;  O₂ = 4 · 6 = 24 cm.','Razlika: 30 − 24 = 6 cm.'],answer:'Razlika obima je 6 cm.'}
    ]
  },

  /* ==================== 2. POVRŠINA PRAVOUGAONIKA, KVADRATA I PARALELOGRAMA ==================== */
  'g6-povrsina-pravougaonika-paralelograma':{
    richMode:true,
    area:'Površina trougla i četvorouglova',
    title:'Površina pravougaonika, kvadrata i paralelograma',
    summary:'Svaki paralelogram se jednim rezom duž visine preslaže u pravougaonik iste osnovice i visine: P = a · hₐ = b · h_b!',
    analogy:'Zamisli špil karata naslagan pravo (pravougaonik): ako špil malo nakriviš u stranu (paralelogram), površina bočnog preseka ostaje POTPUNO ISTA — zavisi samo od širine i visine!',
    formula:'Pravougaonik: P = a · b   |   Kvadrat: P = a² = d² / 2   |   Paralelogram: P = a · hₐ = b · h_b',
    keyPoints:[
      'Pravougaonik ima površinu P = a · b, a kvadrat P = a² (i pošto je kvadrat i romb sa d₁ = d₂ = d, važi i P = d² / 2!).',
      'Paralelogram ima DVE visine: hₐ (normalna na stranicu a) i h_b (normalna na stranicu b). Površina je P = a · hₐ = b · h_b.',
      'VAŽNO: Površina paralelograma NIKADA nije a · b (osim kad je pravougaonik)! Duža stranica uvek ima KRAĆU odgovarajuću visinu.',
      'Iz jednakosti a · hₐ = b · h_b možeš naći četvrtu nepoznatu veličinu čim znaš preostale tri!'
    ],
    cases:[
      {label:'Pravougaonik',rule:'P = a · b  ⇒  a = P : b,  b = P : a.',example:'a = 12 cm, b = 7 cm ⇒ P = 84 cm²'},
      {label:'Kvadrat',rule:'P = a²  (ili P = d² / 2 kad je data dijagonala!).',example:'a = 9 cm ⇒ P = 81 cm²;  d = 8 cm ⇒ P = 32 cm²'},
      {label:'Paralelogram (a i hₐ)',rule:'Odsecanjem pravouglog trougla i prebacivanjem na drugu stranu dobija se pravougaonik a × hₐ.',example:'a = 14 cm, hₐ = 6 cm ⇒ P = 84 cm²'},
      {label:'Dve visine paralelograma',rule:'a · hₐ = b · h_b (većoj stranici odgovara manja visina!).',example:'a = 12, hₐ = 5, b = 10 ⇒ h_b = 60 : 10 = 6'}
    ],
    tricks:[
      'Kad zadatak za paralelogram daje dve stranice i jednu visinu, prvo izračunaj P = (stranica) · (NJENA visina), a zatim drugu visinu kao P : (druga stranica)!',
      'Ako paralelogram ima oštar ugao α = 30°, u pravouglom trouglu visina hₐ je TAČNO polovina kraka b (hₐ = b / 2)!',
      'Ako je oštar ugao α = 45°, pravougli trougao sa visinom je jednakokrako-pravougli (pa je visina jednaka odsečku na osnovici).'
    ],
    pitfalls:[
      {wrong:'Za paralelogram sa a = 10 cm, b = 6 cm i hₐ = 4 cm, površina je P = 10 · 6 = 60 cm².',right:'P = a · hₐ = 10 · 4 = 40 cm²! Stranica b NIJE visina!',why:'Množe se isključivo stranica i NJENA visina (pod pravim uglom!).'},
      {wrong:'Pomešao sam stranicu a sa visinom h_b pa sam računao P = a · h_b.',right:'Uvek spajaj isti indeks: a sa hₐ, ili b sa h_b!',why:'Stranica i visina moraju biti normalne jedna na drugu.'}
    ],
    quickCheck:{
      q:'Stranice paralelograma su a = 15 cm i b = 10 cm, a visina na stranicu a je hₐ = 6 cm. Kolika je visina h_b?',
      a:'P = 15 · 6 = 90 cm² ⇒ h_b = 90 : 10 = 9 cm!'
    },
    remember:'Paralelogram: P = a · hₐ = b · h_b (uvek stranica × NJENA visina, NIKAD a · b osim kod pravougaonika)!',
    examples:[
      {
        title:'Površina i druga visina paralelograma (Osnovni)',
        statement:'Stranice paralelograma su a = 12 cm i b = 8 cm, a visina na dužu stranicu je hₐ = 5 cm. Izračunaj površinu P i drugu visinu h_b.',
        steps:[
          'P = a · hₐ = 12 · 5 = 60 cm².',
          'Iz P = b · h_b dobijamo h_b = P : b = 60 : 8 = 7,5 cm.',
          'Provera: b < a pa zaista h_b = 7,5 > 5 = hₐ ✓.'
        ],
        answer:'P = 60 cm²,  h_b = 7,5 cm.'
      },
      {
        title:'Paralelogram sa uglom od 30° (Srednji)',
        statement:'Stranice paralelograma su a = 14 cm i b = 8 cm, a njegov oštar ugao je α = 30°. Izračunaj površinu paralelograma.',
        steps:[
          'Spustimo visinu hₐ iz temena D na stranicu AB; dobijamo pravougli trougao sa uglovima 30°, 60°, 90° i hipotenuzom b = 8 cm.',
          'Naspram ugla od 30° leži kateta jednaka polovini hipotenuze: hₐ = b : 2 = 8 : 2 = 4 cm.',
          'P = a · hₐ = 14 · 4 = 56 cm².'
        ],
        answer:'P = 56 cm².'
      },
      {
        title:'Obim i površina paralelograma iz odnosa visina (Napredni)',
        statement:'Obim paralelograma je 60 cm, a njegove visine su hₐ = 4 cm i h_b = 6 cm. Izračunaj stranice i površinu paralelograma.',
        steps:[
          'Iz obima: a + b = 60 : 2 = 30 cm ⇒ b = 30 − a.',
          'Iz jednakosti površine a · hₐ = b · h_b dobijamo: 4a = 6 · (30 − a).',
          '4a = 180 − 6a ⇒ 10a = 180 ⇒ a = 18 cm, b = 12 cm.',
          'Površina: P = a · hₐ = 18 · 4 = 72 cm² (provera: 12 · 6 = 72 ✓).'
        ],
        answer:'a = 18 cm, b = 12 cm, P = 72 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj površinu paralelograma ako je: a) a = 9 cm, hₐ = 7 cm;  b) b = 12 dm, h_b = 45 cm.',hint:'U b) prvo pretvori 12 dm u cm ili 45 cm u dm!',steps:['a) P = 9 · 7 = 63 cm².','b) 45 cm = 4,5 dm ⇒ P = 12 · 4,5 = 54 dm² (ili 5 400 cm²).'],answer:'a) 63 cm²;  b) 54 dm².'},
      {level:'basic',prompt:'Izračunaj površinu kvadrata čiji je obim O = 36 cm.',hint:'Prvo nađi stranicu a = O : 4, pa P = a².',steps:['a = 36 : 4 = 9 cm.','P = 9² = 81 cm².'],answer:'P = 81 cm².'},
      {level:'medium',prompt:'Površina paralelograma je 96 cm², a njegove visine su hₐ = 6 cm i h_b = 8 cm. Izračunaj obim paralelograma.',hint:'Nađi a = P : hₐ i b = P : h_b, pa O = 2(a + b).',steps:['a = 96 : 6 = 16 cm;  b = 96 : 8 = 12 cm.','O = 2 · (16 + 12) = 56 cm.'],answer:'O = 56 cm.'},
      {level:'medium',prompt:'Stranice paralelograma su a = 16 cm i b = 10 cm, a tup ugao je 150°. Izračunaj površinu.',hint:'Oštar ugao je 180° − 150° = 30° ⇒ hₐ = b / 2 = 5 cm!',steps:['hₐ = 10 : 2 = 5 cm.','P = 16 · 5 = 80 cm².'],answer:'P = 80 cm².'},
      {level:'advanced',prompt:'Obim paralelograma je 70 cm, a visine su hₐ = 6 cm i h_b = 8 cm. Izračunaj površinu paralelograma.',hint:'a + b = 35 i 6a = 8b (tj. 3a = 4b).',steps:['a = 20 cm, b = 15 cm (jer 20 + 15 = 35 i 6·20 = 8·15 = 120).','P = 120 cm².'],answer:'P = 120 cm².'},
      {level:'advanced',prompt:'Ako se svaka stranica kvadrata poveća 3 puta, koliko puta će se povećati njegova površina? Dokaži formulom.',hint:'Nova stranica je 3a ⇒ P_novo = (3a)².',steps:['P_novo = (3a) · (3a) = 9a² = 9 · P.'],answer:'Površina se povećava 9 puta (3² = 9).'}
    ]
  },

  /* ==================== 3. POVRŠINA TROUGLA ==================== */
  'g6-povrsina-trougla':{
    richMode:true,
    area:'Površina trougla i četvorouglova',
    title:'Površina trougla',
    summary:'Svaki trougao je tačno polovina paralelograma iste osnovice i visine: P = (a · hₐ) / 2, a za pravougli trougao P = (a · b) / 2 = (c · h_c) / 2!',
    analogy:'Ako presaviješ pravougaoni list papira po dijagonali i presečeš ga, dobijaš dva potpuno podudarna trougla — zato svaki ima TAČNO polovinu površine!',
    formula:'P = (a · hₐ) / 2 = (b · h_b) / 2 = (c · h_c) / 2   |   Pravougli: P = (a · b) / 2 ⇒ h_c = (a · b) / c',
    keyPoints:[
      'Površina bilo kog trougla jednaka je polovini proizvoda stranice i NJENE odgovarajuće visine: P = (a · hₐ) / 2.',
      'Kod tupouglog trougla dve visine padaju SPOLJA (na produžetak stranice), ali formula P = (a · hₐ) / 2 važi POTPUNO ISTO!',
      'Kod pravouglog trougla katete a i b su međusobno normalne (jedna je visina na drugu!), pa je P = (a · b) / 2 = (c · h_c) / 2 ⇒ h_c = (a · b) / c.',
      'Težišna duž deli trougao na DVA trougla JEDNAKIH površina (imaju jednake osnovice i zajedničku visinu!).'
    ],
    cases:[
      {label:'Opšti trougao',rule:'P = (a · hₐ) / 2  ⇒  a = 2P / hₐ,  hₐ = 2P / a.',example:'a = 12 cm, hₐ = 7 cm ⇒ P = 42 cm²'},
      {label:'Pravougli trougao',rule:'P = (a · b) / 2 = (c · h_c) / 2  ⇒  h_c = (a · b) / c.',example:'a = 6, b = 8, c = 10 ⇒ P = 24, h_c = 4,8'},
      {label:'Obrnuti zadatak (×2!)',rule:'Kada iz P tražiš stranicu ili visinu, PRVO pomnoži P sa 2!',example:'P = 35 cm², a = 10 cm ⇒ hₐ = 70 : 10 = 7 cm'},
      {label:'Ista osnovica i visina',rule:'Svi trouglovi sa istom osnovicom i trećim temenom na paraleli imaju ISTU površinu!',example:'Težišna duž deli trougao na dva po P/2.'}
    ],
    tricks:[
      'Da izbegneš velike brojeve u P = (a · hₐ) / 2, prvo PODELI SA 2 onaj činilac koji je paran (npr. (14 · 9) / 2 = 7 · 9 = 63)!',
      'Formula h_c = (a · b) / c za visinu na hipotenuzu pravouglog trougla je jedan od najčešćih zadataka na pismenim testovima — zapamti je preko jednakosti 2P = a·b = c·h_c!',
      'Kad je zadata površina P i jedna stranica a, odmah napiši 2P = a · hₐ da ne zaboraviš dvojku!'
    ],
    pitfalls:[
      {wrong:'Za trougao sa a = 10 cm i hₐ = 6 cm, površina je P = 10 · 6 = 60 cm².',right:'NE ZABORAVI „/ 2“! P = (10 · 6) / 2 = 30 cm²!',why:'10 · 6 je površina celog paralelograma, a trougao je njegova polovina.'},
      {wrong:'Ako je P = 24 cm² i a = 8 cm, visina je hₐ = 24 : 8 = 3 cm.',right:'hₐ = (2 · 24) : 8 = 48 : 8 = 6 cm!',why:'Pošto se kod P delilo sa 2, u obrnutom smeru P mora da se pomnoži sa 2.'}
    ],
    quickCheck:{
      q:'Pravougli trougao ima katete 9 cm i 12 cm i hipotenuzu 15 cm. Kolika je visina h_c na hipotenuzu?',
      a:'2P = 9 · 12 = 108 ⇒ h_c = 108 : 15 = 7,2 cm!'
    },
    remember:'P = (a · hₐ) / 2! Kod obrnutog zadatka uvek prvo uradi 2P, a za pravougli trougao pamti a · b = c · h_c!',
    examples:[
      {
        title:'Površina i visina trougla (Osnovni)',
        statement:'Stranica trougla je a = 14 cm, a odgovarajuća visina hₐ = 9 cm. Izračunaj površinu P. Ako je druga stranica b = 12 cm, kolika je visina h_b?',
        steps:[
          'P = (a · hₐ) / 2 = (14 · 9) / 2 = 7 · 9 = 63 cm².',
          'Iz 2P = b · h_b imamo: 126 = 12 · h_b ⇒ h_b = 126 : 12 = 10,5 cm.'
        ],
        answer:'P = 63 cm²,  h_b = 10,5 cm.'
      },
      {
        title:'Pravougli trougao i visina na hipotenuzu (Srednji)',
        statement:'Katete pravouglog trougla su a = 6 cm i b = 8 cm, a hipotenuza je c = 10 cm. Izračunaj površinu trougla i visinu h_c na hipotenuzu.',
        steps:[
          'P = (a · b) / 2 = (6 · 8) / 2 = 24 cm².',
          'Iz a · b = c · h_c dobijamo: h_c = (6 · 8) / 10 = 48 / 10 = 4,8 cm.'
        ],
        answer:'P = 24 cm²,  h_c = 4,8 cm.'
      },
      {
        title:'Težišna duž i podela površine (Napredni)',
        statement:'Površina △ABC je 48 cm². Tačka M je središte stranice BC, a tačka N je središte duži AM. Izračunaj površinu △ABN.',
        steps:[
          'AM je težišna duž △ABC, pa deli trougao na dva trougla jednakih površina: P(△ABM) = 48 : 2 = 24 cm².',
          'BN je težišna duž △ABM (jer je N središte stranice AM!), pa deli △ABM na dva jednaka dela.',
          'P(△ABN) = 24 : 2 = 12 cm².'
        ],
        answer:'P(△ABN) = 12 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj površinu trougla ako je: a) a = 16 cm, hₐ = 7 cm;  b) pravougli sa katetama 11 cm i 8 cm.',hint:'P = (a · hₐ) / 2; za pravougli P = (a · b) / 2.',steps:['a) (16 · 7) / 2 = 56 cm².','b) (11 · 8) / 2 = 44 cm².'],answer:'a) 56 cm²;  b) 44 cm².'},
      {level:'basic',prompt:'Površina trougla je 45 cm², a njegova visina hₐ = 9 cm. Izračunaj dužinu stranice a.',hint:'a = 2P : hₐ.',steps:['a = (2 · 45) : 9 = 90 : 9 = 10 cm.'],answer:'a = 10 cm.'},
      {level:'medium',prompt:'Katete pravouglog trougla su a = 12 cm i b = 5 cm, a hipotenuza je c = 13 cm. Izračunaj površinu i visinu h_c (u razlomku ili decimalno).',hint:'P = (12 · 5) / 2, h_c = (12 · 5) / 13.',steps:['P = 30 cm².','h_c = 60 / 13 cm (≈ 4,62 cm).'],answer:'P = 30 cm²,  h_c = 60/13 cm.'},
      {level:'medium',prompt:'Jednakokraki trougao ima osnovicu a = 10 cm, krak b = 13 cm i visinu na osnovicu hₐ = 12 cm. Izračunaj površinu i visinu h_b na krak.',hint:'P = (10 · 12) / 2 = 60 cm²; h_b = 2P / b.',steps:['P = 60 cm².','h_b = 120 / 13 cm.'],answer:'P = 60 cm²,  h_b = 120/13 cm.'},
      {level:'advanced',prompt:'Površina △ABC je 60 cm². Tačka D leži na stranici BC tako da je BD : DC = 2 : 3. Izračunaj površine △ABD i △ADC.',hint:'Oba trougla imaju ISTU visinu iz A, pa se površine odnose isto kao osnovice (2 : 3)!',steps:['2k + 3k = 60 ⇒ k = 12 cm².','P(△ABD) = 24 cm², P(△ADC) = 36 cm².'],answer:'24 cm² i 36 cm².'},
      {level:'advanced',prompt:'Ako osnovicu trougla povećamo za 20%, a visinu smanjimo za 20%, za koliko procenata se promeni površina trougla?',hint:'Novo: (1,2a · 0,8h) / 2 = 0,96 · P!',steps:['1,2 · 0,8 = 0,96 ⇒ površina je 96% prvobitne, tj. smanjuje se za 4%!'],answer:'Smanjuje se za 4%.'}
    ]
  },

  /* ==================== 4. POVRŠINA TRAPEZA ==================== */
  'g6-povrsina-trapeza':{
    richMode:true,
    area:'Površina trougla i četvorouglova',
    title:'Površina trapeza',
    summary:'Dva podudarna trapeza okrenuta jedan prema drugom grade paralelogram osnovice (a + b) i visine h — zato je P = ((a + b) · h) / 2 = m · h!',
    analogy:'Zamisli dva ista klina (trapeza) koji se savršeno uklope kad drugi okreneš naopako: dobiješ paralelogram dužine (a + b) i visine h, pa je jedan trapez TAČNO polovina toga!',
    formula:'P = ((a + b) · h) / 2 = m · h   (gde je m = (a + b) / 2 srednja linija trapeza)',
    keyPoints:[
      'Osnovna formula: P = ((a + b) · h) / 2 — poluzbir paralelnih osnovica pomnožen visinom trapeza.',
      'Pošto je srednja linija m = (a + b) / 2, formula postaje ultra-kratka: P = m · h!',
      'Kod pravouglog trapeza krak normalan na osnovice (d) je UJEDNO i visina trapeza (h = d)!',
      'Za obrnute zadatke: h = 2P / (a + b) = P / m, a zbir osnovica a + b = 2P / h.'
    ],
    cases:[
      {label:'Preko osnovica a, b i h',rule:'P = ((a + b) · h) / 2.',example:'a = 14, b = 8, h = 5 ⇒ P = (22 · 5)/2 = 55 cm²'},
      {label:'Preko srednje linije m',rule:'P = m · h  ⇒  m = P : h,  h = P : m.',example:'m = 11 cm, h = 6 cm ⇒ P = 66 cm²'},
      {label:'Traženje nepoznate osnovice',rule:'Iz P = ((a + b)·h)/2 prvo nađi a + b = 2P : h, pa oduzmi poznatu!',example:'P = 60, h = 6, b = 7 ⇒ a + 7 = 20 ⇒ a = 13'},
      {label:'Pravougli trapez',rule:'Krak pod pravim uglom je visina h!',example:'a = 12, b = 6, d = h = 4 ⇒ P = 36 cm²'}
    ],
    tricks:[
      'Čim u zadatku vidiš „srednja linija m“ i „visina h“, NE traži pojedinačno a i b — odmah piši P = m · h!',
      'Ako su zadati zbir osnovica ili obim jednakokrakog trapeza (O = a + b + 2c), iz O − 2c odmah dobijaš CEO zbir (a + b), bez traženja a i b odvojeno!',
      'U jednakokrakom trapezu sa uglom 45° na većoj osnovici, visina h je JEDNAKA odsečku (a − b) / 2!'
    ],
    pitfalls:[
      {wrong:'Za trapez sa a = 10, b = 6, h = 4 izračunao sam P = 10 + 6 · 4 / 2 = 22.',right:'OBAVEZNO ZAGRADA oko (a + b)! P = ((10 + 6) · 4) / 2 = 32!',why:'Bez zagrade se prvo množi b · h umesto da se prvo saberu osnovice.'},
      {wrong:'Pomnožio sam srednju liniju m i visinu h, pa sam još podelio sa 2.',right:'P = m · h BEZ deljenja sa 2! Jer m već ima „/ 2“ u sebi (m = (a + b) / 2)!',why:'Deljenje sa 2 je već ugrađeno u srednju liniju m.'}
    ],
    quickCheck:{
      q:'Površina trapeza je 84 cm², visina je h = 7 cm, a manja osnovica b = 9 cm. Kolika je veća osnovica a?',
      a:'m = 84 : 7 = 12 cm ⇒ a + b = 24 cm ⇒ a = 24 − 9 = 15 cm!'
    },
    remember:'P = ((a + b) · h) / 2 = m · h — kod formule sa m NEMA deljenja sa 2, a kod formule sa a i b ZAGRADE su obavezne!',
    examples:[
      {
        title:'Površina trapeza iz osnovica i visine (Osnovni)',
        statement:'Osnovice trapeza su a = 15 cm i b = 9 cm, a njegova visina je h = 6 cm. Izračunaj srednju liniju m i površinu trapeza P.',
        steps:[
          'm = (a + b) / 2 = (15 + 9) / 2 = 12 cm.',
          'P = m · h = 12 · 6 = 72 cm².'
        ],
        answer:'m = 12 cm,  P = 72 cm².'
      },
      {
        title:'Određivanje osnovica iz površine i razmere (Srednji)',
        statement:'Površina trapeza je 105 cm², visina h = 7 cm, a osnovice se odnose kao a : b = 3 : 2. Odredi dužine osnovica a i b.',
        steps:[
          'Iz P = ((a + b) · h) / 2 dobijamo zbir osnovica: a + b = 2P : h = 210 : 7 = 30 cm.',
          'Iz razmere a = 3k, b = 2k imamo: 3k + 2k = 30 ⇒ 5k = 30 ⇒ k = 6 cm.',
          'Dakle a = 18 cm, b = 12 cm.'
        ],
        answer:'a = 18 cm,  b = 12 cm.'
      },
      {
        title:'Jednakokraki trapez iz obima, kraka i ugla 30° (Napredni)',
        statement:'Obim jednakokrakog trapeza je 56 cm, krak c = 10 cm, a oštar ugao na većoj osnovici je 30°. Izračunaj površinu trapeza.',
        steps:[
          'Iz obima odmah dobijamo zbir osnovica: a + b = O − 2c = 56 − 20 = 36 cm.',
          'U pravouglom trouglu sa krakom c = 10 cm i uglom 30°, visina naspram ugla 30° je h = c / 2 = 5 cm!',
          'Površina: P = ((a + b) · h) / 2 = (36 · 5) / 2 = 90 cm².'
        ],
        answer:'P = 90 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj površinu trapeza ako je: a) a = 13 cm, b = 7 cm, h = 8 cm;  b) m = 14 cm, h = 5 cm.',hint:'a) ((a+b)·h)/2;  b) m · h.',steps:['a) (20 · 8)/2 = 80 cm².','b) 14 · 5 = 70 cm².'],answer:'a) 80 cm²;  b) 70 cm².'},
      {level:'basic',prompt:'Površina trapeza je 54 cm², a zbir njegovih osnovica je 18 cm. Izračunaj visinu h.',hint:'h = 2P : (a + b).',steps:['h = 108 : 18 = 6 cm.'],answer:'h = 6 cm.'},
      {level:'medium',prompt:'Površina trapeza je 78 cm², visina h = 6 cm, a veća osnovica je a = 17 cm. Izračunaj manju osnovicu b.',hint:'a + b = 2P : h = 26.',steps:['b = 26 − 17 = 9 cm.'],answer:'b = 9 cm.'},
      {level:'medium',prompt:'Pravougli trapez ima osnovice a = 14 cm, b = 8 cm i oštar ugao 45°. Izračunaj njegovu površinu.',hint:'Spusti visinu iz vrha manje osnovice: odsečak je a − b = 6 cm, a pošto je ugao 45°, visina je h = 6 cm!',steps:['h = a − b = 6 cm.','P = ((14 + 8) · 6) / 2 = 66 cm².'],answer:'P = 66 cm².'},
      {level:'advanced',prompt:'Obim jednakokrakog trapeza je 48 cm, krak je 8 cm, a oštar ugao 30°. Izračunaj površinu.',hint:'a + b = 48 − 16 = 32 cm, a visina h = c / 2 = 4 cm.',steps:['P = (32 · 4) / 2 = 64 cm².'],answer:'P = 64 cm².'},
      {level:'advanced',prompt:'Jednakokraki trapez ima osnovice a = 18 cm i b = 10 cm, a ugao na većoj osnovici je 45°. Izračunaj površinu trapeza.',hint:'Kod jednakokrakog trapeza oba odsečka su po (a − b)/2 = 4 cm, pa je zbog 45° i visina h = 4 cm!',steps:['h = (18 − 10) / 2 = 4 cm.','P = ((18 + 10) · 4) / 2 = 56 cm².'],answer:'P = 56 cm².'}
    ]
  },

  /* ==================== 5. POVRŠINA ROMBA I DELTOIDA ==================== */
  'g6-povrsina-romba-deltoida':{
    richMode:true,
    area:'Površina trougla i četvorouglova',
    title:'Površina romba i deltoida',
    summary:'Svaki četvorougao čije su dijagonale uzajamno normalne (d₁ ⊥ d₂) — romb, kvadrat i deltoid — ima površinu P = (d₁ · d₂) / 2!',
    analogy:'Upiši romb ili deltoid u pravougaonik čije su stranice jednake dijagonalama d₁ i d₂: dijagonale dele pravougaonik na 4 mala pravougaonika, a tvoja figura zauzima TAČNO polovinu svakog od njih!',
    formula:'Svaki četvorougao sa d₁ ⊥ d₂: P = (d₁ · d₂) / 2   |   Romb ima DVE formule: P = a · h = (d₁ · d₂) / 2',
    keyPoints:[
      'Opšta teorema: ako su dijagonale BILO KOG četvorougla normalne (d₁ ⊥ d₂), njegova površina je P = (d₁ · d₂) / 2.',
      'Ovo važi za ROMB, DELTOID, KVADRAT (P = d² / 2), pa čak i za ortodijagonalni trapez (trapez sa d₁ ⊥ d₂)!',
      'Romb je ujedno i paralelogram, pa ima DVE jednako moćne formule: P = a · h i P = (d₁ · d₂) / 2.',
      'Iz jednakosti a · h = (d₁ · d₂) / 2 možemo odmah izračunati visinu romba kad znamo stranicu i obe dijagonale: h = (d₁ · d₂) / (2a)!'
    ],
    cases:[
      {label:'Romb (preko dijagonala)',rule:'P = (d₁ · d₂) / 2  ⇒  d₂ = 2P / d₁.',example:'d₁ = 12 cm, d₂ = 8 cm ⇒ P = 48 cm²'},
      {label:'Romb (kao paralelogram)',rule:'P = a · h  ⇒  h = P / a = (d₁ · d₂) / (2a).',example:'a = 10 cm, h = 7 cm ⇒ P = 70 cm²'},
      {label:'Deltoid',rule:'Dijagonale su uvek normalne ⇒ P = (d₁ · d₂) / 2!',example:'d₁ = 14 cm, d₂ = 9 cm ⇒ P = 63 cm²'},
      {label:'Kvadrat preko dijagonale',rule:'d₁ = d₂ = d  ⇒  P = d² / 2!',example:'d = 10 cm ⇒ P = 100 / 2 = 50 cm²'}
    ],
    tricks:[
      'Kad zadatak za romb daje stranicu a (ili obim O) i obe dijagonale d₁, d₂, a traži visinu h — odmah izračunaj P = (d₁ · d₂) / 2, pa onda h = P : a!',
      'Kod kvadrata: ako je zadata dijagonala d (npr. d = 8 cm), NE moraš da znaš kvadratne korene da bi našao površinu — samo uradi P = 8² / 2 = 32 cm²!',
      'Kod deltoida sa osom simetrije AC, površina je zbir dva podudarna trougla △ABC i △ADC, ili kraće (AC · BD) / 2.'
    ],
    pitfalls:[
      {wrong:'Za pravougaonik sa dijagonalama d₁ = d₂ = 10 cm, površina je 10 · 10 / 2 = 50 cm².',right:'NE! Formula P = (d₁ · d₂) / 2 važi SAMO kada su dijagonale NORMALNE (d₁ ⊥ d₂)!',why:'Kod opšteg pravougaonika dijagonale NISU normalne — one su normalne samo u kvadratu.'},
      {wrong:'Za romb sa P = 48 cm² i d₁ = 12 cm, druga dijagonala je d₂ = 48 : 12 = 4 cm.',right:'d₂ = (2 · 48) : 12 = 96 : 12 = 8 cm!',why:'Kao i kod trougla, zbog „/ 2“ u formuli uvek prvo pomnoži P sa 2.'}
    ],
    quickCheck:{
      q:'Romb ima obim 40 cm i dijagonale d₁ = 16 cm i d₂ = 12 cm. Kolika je visina h tog romba?',
      a:'a = 40 : 4 = 10 cm; P = (16 · 12) / 2 = 96 cm² ⇒ h = 96 : 10 = 9,6 cm!'
    },
    remember:'d₁ ⊥ d₂ ⇒ P = (d₁ · d₂) / 2 (romb, deltoid, kvadrat)! Za romb uvek pamti dvojnu vezu: P = a · h = (d₁ · d₂) / 2!',
    examples:[
      {
        title:'Površina i visina romba iz dve formule (Osnovni)',
        statement:'Stranica romba je a = 5 cm, a njegove dijagonale su d₁ = 8 cm i d₂ = 6 cm. Izračunaj površinu i visinu romba.',
        steps:[
          'P = (d₁ · d₂) / 2 = (8 · 6) / 2 = 24 cm².',
          'Iz P = a · h dobijamo: h = P : a = 24 : 5 = 4,8 cm.'
        ],
        answer:'P = 24 cm²,  h = 4,8 cm.'
      },
      {
        title:'Deltoid iz površine i razmere dijagonala (Srednji)',
        statement:'Površina deltoida je 75 cm², a njegove dijagonale odnose se kao d₁ : d₂ = 3 : 2. Odredi dužine obe dijagonale.',
        steps:[
          'Neka je d₁ = 3k i d₂ = 2k.',
          'P = (3k · 2k) / 2 = 3k² = 75 ⇒ k² = 25 ⇒ k = 5 cm.',
          'Dakle d₁ = 15 cm i d₂ = 10 cm (provera: 15 · 10 / 2 = 75 ✓).'
        ],
        answer:'d₁ = 15 cm,  d₂ = 10 cm.'
      },
      {
        title:'Romb sa uglom 150° i obimom (Napredni)',
        statement:'Obim romba je 48 cm, a njegov tup ugao je 150°. Izračunaj površinu romba.',
        steps:[
          'Stranica romba je a = 48 : 4 = 12 cm.',
          'Oštar ugao romba je 180° − 150° = 30°, pa je visina naspram ugla od 30° jednaka h = a / 2 = 6 cm!',
          'Površina: P = a · h = 12 · 6 = 72 cm².'
        ],
        answer:'P = 72 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj površinu: a) deltoida sa dijagonalama 14 cm i 9 cm;  b) kvadrata čija je dijagonala d = 12 cm.',hint:'P = (d₁ · d₂) / 2; za kvadrat P = d² / 2.',steps:['a) (14 · 9) / 2 = 63 cm².','b) 12² / 2 = 144 / 2 = 72 cm².'],answer:'a) 63 cm²;  b) 72 cm².'},
      {level:'basic',prompt:'Površina romba je 56 cm², a jedna dijagonala je d₁ = 14 cm. Izračunaj drugu dijagonalu d₂.',hint:'d₂ = 2P : d₁.',steps:['d₂ = 112 : 14 = 8 cm.'],answer:'d₂ = 8 cm.'},
      {level:'medium',prompt:'Obim romba je 52 cm, a njegove dijagonale su 24 cm i 10 cm. Izračunaj visinu romba h (u razlomku ili decimalno).',hint:'a = 52 : 4 = 13 cm; P = (24 · 10) / 2 = 120 cm².',steps:['h = 120 / 13 cm (≈ 9,23 cm).'],answer:'h = 120/13 cm.'},
      {level:'medium',prompt:'Dijagonale deltoida razlikuju se za 4 cm, a zbir im je 22 cm. Izračunaj površinu deltoida.',hint:'d₁ + d₂ = 22 i d₁ − d₂ = 4 ⇒ d₁ = 13, d₂ = 9.',steps:['d₁ = 13 cm, d₂ = 9 cm.','P = (13 · 9) / 2 = 58,5 cm².'],answer:'P = 58,5 cm².'},
      {level:'advanced',prompt:'Površina romba je 96 cm², a odnos njegovih dijagonala je d₁ : d₂ = 4 : 3. Izračunaj dužine dijagonala.',hint:'(4k · 3k) / 2 = 6k² = 96 ⇒ k² = 16 ⇒ k = 4.',steps:['d₁ = 16 cm, d₂ = 12 cm.'],answer:'d₁ = 16 cm,  d₂ = 12 cm.'},
      {level:'advanced',prompt:'Izračunaj površinu kvadrata čija je stranica jednaka visini romba sa stranicom 10 cm i dijagonalama 16 cm i 12 cm.',hint:'Prvo nađi visinu romba h = 96 : 10 = 9,6 cm, pa P_kv = h².',steps:['h = 9,6 cm.','P_kv = 9,6² = 92,16 cm².'],answer:'P = 92,16 cm².'}
    ]
  },

  /* ==================== 6. POVRŠINA SLOŽENIH FIGURA ==================== */
  'g6-povrsina-slozenih-figura':{
    richMode:true,
    area:'Površina trougla i četvorouglova',
    title:'Površina složenih figura',
    summary:'Svaka složena figura rešava se na jedan od dva načina: RAZLAGANJEM na poznate figure (P = P₁ + P₂ + …) ili DOPUNJAVANJEM do velikog pravougaonika (P = P_vel − P_isečci)!',
    analogy:'Kao kad računaš površinu stana u obliku slova L: možeš ga podeliti na dve sobe i sabrati ih, ILI izračunati ceo pravougaonik pa oduzeti terasu koja nedostaje!',
    formula:'Razlaganje: P = P₁ + P₂ + …   |   Dopunjavanje (uokvirivanje): P = P_okvir − (P₁ + P₂ + …)',
    keyPoints:[
      'Metoda razlaganja (aditivnost): podeli figuru pomoćnim dužima na pravougaonike, trouglove i trapeze koji se ne preklapaju, pa saberi njihove površine.',
      'Metoda dopunjavanja (uokvirivanja): upiši kosu figuru (npr. trougao ili četvorougao na kvadratnoj mreži) u najmanji pravougaonik i oduzmi pravougle trouglove po uglovima!',
      'Prilikom čitanja dimenzija složenih figura u obliku slova L, T ili U, uvek prvo izračunaj nedostajuće odsečke sabiranjem/oduzimanjem paralelnih ivica!',
      'U koordinatnom sistemu, dužina horizontalne duži je |x₂ − x₁|, a vertikalne |y₂ − y₁| — idealno za uokvirivanje svake figure!'
    ],
    cases:[
      {label:'Metoda razlaganja',rule:'Podeli figuru na jednostavne delove (pravougaonici, trouglovi, trapezi) i saberi: P = P₁ + P₂ + …',example:'Figura u obliku kuće = pravougaonik + trougao (krov)'},
      {label:'Metoda dopunjavanja',rule:'Uokviri figuru velikim pravougaonikom i oduzmi „prazne“ delove: P = P_vel − P_prazno.',example:'Ram oko slike: P = a·b − a₁·b₁'},
      {label:'Figura na mreži / koordinatama',rule:'Za kosi trougao sa temenima u čvorovima mreže uokvirivanje u pravougaonik je najbrže i 100% bez greške!',example:'Pravougaonik 6×5 = 30 minus 3 pravougla trougla'},
      {label:'Provera na dva načina',rule:'Ako složenu figuru podeliš horizontalno, a proveriš vertikalno — moraš dobiti ISTI broj!',example:'L-figura: 40 + 24 = 64 i 32 + 32 = 64 ✓'}
    ],
    tricks:[
      'Za „ram“ (staza širine d oko pravougaonika a × b): spoljašnje dimenzije su (a + 2d) i (b + 2d) — NE zaboravi „2d“ jer staza ide sa OBE strane!',
      'Za kosu figuru na kvadratnoj mreži (npr. △ABC sa A(1,1), B(6,2), C(3,5)): nacrtaj pravougaonik od min do max po x i y, pa oduzmi 3 pravougla trougla!',
      'Pre nego što sabiraš površine delova, proveri da se nijedna dva dela NE PREKLAPAJU.'
    ],
    pitfalls:[
      {wrong:'Oko bazena 10 m × 6 m ide staza širine 1 m, pa su spoljašnje dimenzije 11 m × 7 m.',right:'Spoljašnje dimenzije su (10 + 2·1) × (6 + 2·1) = 12 m × 8 m!',why:'Staza okružuje bazen i sa leve i sa desne strane (kao i gore i dole) — ukupno +2d.'},
      {wrong:'Kod L-figure sabrao sam oba pravougaonika tako da se ugao računao DVA puta.',right:'Uvek nacrtaj tačnu liniju reza tako da svaki kvadrat pripada TAČNO JEDNOM delu!',why:'Preklapanje daje preveliku površinu (za površinu zajedničkog ugla).'}
    ],
    quickCheck:{
      q:'Oko pravougaone bašte 10 m × 6 m postavljena je staza širine 1 m sa sve četiri strane. Kolika je površina SAME staze?',
      a:'P_spolj = 12 · 8 = 96 m², P_bašta = 10 · 6 = 60 m² ⇒ P_staza = 96 − 60 = 36 m²!'
    },
    remember:'Složena figura = saberi delove (razlaganje) ILI oduzmi praznine od okvira (dopunjavanje)! Za stazu oko figure uvek dodaj 2d na obe dimenzije!',
    examples:[
      {
        title:'Površina L-figure na dva načina (Osnovni)',
        statement:'Izračunaj površinu figure u obliku slova L ako je donja ivica 12 cm, leva ivica 9 cm, gornja ivica 5 cm, a desna ivica 4 cm (svi uglovi su pravi).',
        steps:[
          '1. način (razlaganje vertikalno): levi pravougaonik 5 × 9 = 45 cm² + desni pravougaonik (12 − 5) × 4 = 7 · 4 = 28 cm² ⇒ P = 45 + 28 = 73 cm².',
          '2. način (dopunjavanje): ceo pravougaonik 12 × 9 = 108 cm² minus prazan gornji-desni pravougaonik (12 − 5) × (9 − 4) = 7 · 5 = 35 cm² ⇒ P = 108 − 35 = 73 cm² ✓.'
        ],
        answer:'P = 73 cm².'
      },
      {
        title:'Staza oko pravougaonog parka (Srednji)',
        statement:'Pravougaoni travnjak dimenzija 18 m × 12 m okružen je popločanom stazom širine 2 m sa svih strana. Izračunaj površinu staze.',
        steps:[
          'Spoljašnje dimenzije (travnjak + staza): a_s = 18 + 2·2 = 22 m, b_s = 12 + 2·2 = 16 m.',
          'P_spolj = 22 · 16 = 352 m²;  P_travnjak = 18 · 12 = 216 m².',
          'P_staza = 352 − 216 = 136 m².'
        ],
        answer:'P_staza = 136 m².'
      },
      {
        title:'Kosi trougao metodom uokvirivanja (Napredni)',
        statement:'U koordinatnom sistemu (jedinica 1 cm) data su temena trougla A(1, 1), B(7, 3) i C(3, 6). Izračunaj površinu △ABC metodom uokvirivanja.',
        steps:[
          'Najmanji okvirni pravougaonik ide od x = 1 do 7 (širina 6 cm) i od y = 1 do 6 (visina 5 cm): P_okvir = 6 · 5 = 30 cm².',
          'Oduzimamo tri spoljašnja pravougla trougla: T₁ = (6 · 2) / 2 = 6 cm², T₂ = (4 · 3) / 2 = 6 cm², T₃ = (2 · 5) / 2 = 5 cm².',
          'P(△ABC) = 30 − (6 + 6 + 5) = 30 − 17 = 13 cm².'
        ],
        answer:'P(△ABC) = 13 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Figura se sastoji od pravougaonika 10 cm × 6 cm i na njegovoj dužoj stranici naslonjenog trougla visine 5 cm. Izračunaj ukupnu površinu.',hint:'P = P_prav + P_tr.',steps:['P_prav = 60 cm², P_tr = (10 · 5) / 2 = 25 cm².','P = 60 + 25 = 85 cm².'],answer:'P = 85 cm².'},
      {level:'basic',prompt:'Iz kvadrata stranice 12 cm isečen je manji kvadrat stranice 5 cm. Izračunaj površinu preostalog dela.',hint:'P = 12² − 5².',steps:['P = 144 − 25 = 119 cm².'],answer:'P = 119 cm².'},
      {level:'medium',prompt:'Oko slike dimenzija 30 cm × 20 cm nalazi se drveni ram širine 3 cm. Izračunaj površinu samog rama.',hint:'Spoljašnje dimenzije su 36 cm × 26 cm.',steps:['P_spolj = 36 · 26 = 936 cm²; P_slika = 600 cm².','P_ram = 936 − 600 = 336 cm².'],answer:'P_ram = 336 cm².'},
      {level:'medium',prompt:'Krov kuće je trapez sa osnovicama 12 m i 6 m i visinom 4 m, a zid ispod njega je pravougaonik 12 m × 5 m sa prozorom 2 m × 1,5 m. Kolika je površina za krečenje zida i krova zajedno (bez prozora)?',hint:'P = P_trapez + P_zid − P_prozor.',steps:['P_trapez = (18 · 4)/2 = 36 m²; P_zid = 60 m²; P_prozor = 3 m².','P = 36 + 60 − 3 = 93 m².'],answer:'P = 93 m².'},
      {level:'advanced',prompt:'Izračunaj površinu četvorougla ABCD ako dijagonala AC = 12 cm, a rastojanja temena B i D od prave AC iznose 5 cm i 4 cm (B i D su sa suprotnih strana AC).',hint:'Četvorougao se razlaže na △ABC i △ADC sa zajedničkom osnovicom AC!',steps:['P = (12 · 5)/2 + (12 · 4)/2 = 30 + 24 = 54 cm².'],answer:'P = 54 cm².'},
      {level:'advanced',prompt:'Metodom uokvirivanja izračunaj površinu △ABC sa temenima A(0, 0), B(6, 2) i C(2, 5) (jedinica 1 cm).',hint:'Okvir je 6 × 5 = 30 cm², oduzmi 3 pravougla trougla: (6·2)/2, (4·3)/2 i (2·5)/2.',steps:['P = 30 − (6 + 6 + 5) = 13 cm².'],answer:'P = 13 cm².'}
    ]
  }
});

const items=[
  ['g6-merenje-povrsine-jedinice',null,L('Merenje površine i jedinice','Мерење површине и јединице')],
  ['g6-povrsina-pravougaonika-paralelograma',null,L('Površina pravougaonika, kvadrata i paralelograma','Површина правоугаоника, квадрата и паралелограма')],
  ['g6-povrsina-trougla',null,L('Površina trougla','Површина троугла')],
  ['g6-povrsina-trapeza',null,L('Površina trapeza','Површина трапеза')],
  ['g6-povrsina-romba-deltoida',null,L('Površina romba i deltoida','Површина ромба и делтоида')],
  ['g6-povrsina-slozenih-figura',null,L('Površina složenih figura','Површина сложених фигура')],
  ['g6-test-povrsina',null,L('Završni test — Površina trougla i četvorouglova','Завршни тест — Површина троугла и четвороуглова'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Površina trougla i četvorouglova (Grupa A i B · 100 poena · A4 štampa).','Прави школски писмени тест из области Површина троугла и четвороуглова (Група А и Б · 100 поена · А4 штампа).')
      : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija preslaganja, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија преслагања, 3 решена примера и 6 задатака за свеску.')
  };
});

G6.registerAreaModule('povrsina',{items,lessons});

if(window.MatematikONSearch?.registerItems){
  window.MatematikONSearch.registerItems(
    items.map(([id,,title,kind])=>({
      id,
      url:`/lekcija.html?razred=6&id=${id}`,
      area:'razred6',
      kind:kind==='test'?'test':'lesson',
      t:L(`6. razred: ${title[0]}`,`6. разред: ${title[1]}`),
      k:`6 razred sesti povrsina ar hektar jedinice pravougaonik kvadrat paralelogram trougao trapez romb deltoid slozene figure ${title[0].toLowerCase()}`
    }))
  );
}
})();
