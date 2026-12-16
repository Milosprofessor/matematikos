(function(){
const H=window.MatematikONWorkbookHelpers;
const G6=window.MatematikONG6Catalog;
if(!H||!G6)return;
const L=(lat,cyrl)=>[lat,cyrl];
const R=H.register;

/* Pomoćni geometrijski SVG generatori za 8 lekcija oblasti Četvorougao i preslikavanja — Light/Dark i PNG/PPTX spremni */
function svgBase(inner,aria){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-label="${aria}"><rect width="480" height="300" rx="18" fill="var(--ppt-svg-bg)"/><rect x="14" y="14" width="452" height="272" rx="14" fill="var(--ppt-svg-card)" stroke="#c7bdf2" stroke-width="1.5"/>${inner}</svg>`;
}

const SVGS={
  'g6-cetvorougao-uglovi':s=>svgBase(`
    <polygon points="88,214 368,214 398,92 152,72" fill="rgba(13,110,122,0.12)" stroke="var(--ppt-svg-ink)" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="88" y1="214" x2="398" y2="92" stroke="#5528c9" stroke-width="2.2" stroke-dasharray="6 4"/>
    <line x1="368" y1="214" x2="152" y2="72" stroke="#0d6e7a" stroke-width="2" stroke-dasharray="4 4"/>
    <text x="72" y="226" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">A</text>
    <text x="376" y="228" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">B</text>
    <text x="406" y="88" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">C</text>
    <text x="136" y="68" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">D</text>
    <text x="116" y="200" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">α</text>
    <text x="342" y="200" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">β</text>
    <text x="368" y="114" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">γ</text>
    <text x="164" y="98" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#d97706">δ</text>
    <text x="240" y="262" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#5528c9">α + β + γ + δ = 2 · 180° = 360°</text>
  `,'Zbir uglova četvorougla'),

  'g6-paralelogram-osobine':s=>svgBase(`
    <polygon points="84,206 322,206 396,88 158,88" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="84" y1="206" x2="396" y2="88" stroke="#0d6e7a" stroke-width="2" stroke-dasharray="5 4"/>
    <line x1="322" y1="206" x2="158" y2="88" stroke="#0d6e7a" stroke-width="2" stroke-dasharray="5 4"/>
    <circle cx="240" cy="147" r="5" fill="#e11d48"/><text x="249" y="142" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">O</text>
    <text x="200" y="224" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">a</text>
    <text x="278" y="78" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">a</text>
    <text x="104" y="144" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">b</text>
    <text x="372" y="154" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">b</text>
    <text x="114" y="194" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">α</text>
    <text x="352" y="106" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">α</text>
    <text x="300" y="194" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">β</text>
    <text x="172" y="108" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">β</text>
    <text x="240" y="262" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">α + β = 180°;  O = 2(a + b);  AO = OC, BO = OD</text>
  `,'Osobine paralelograma'),

  'g6-pravougaonik-romb-kvadrat':s=>svgBase(`
    <text x="240" y="42" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Posebni paralelogrami: Pravougaonik, Romb i Kvadrat':'Посебни паралелограми: Правоугаоник, Ромб и Квадрат'}</text>
    <rect x="38" y="88" width="116" height="82" fill="rgba(13,110,122,0.14)" stroke="#0d6e7a" stroke-width="2.5"/>
    <line x1="38" y1="88" x2="154" y2="170" stroke="#0d6e7a" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="154" y1="88" x2="38" y2="170" stroke="#0d6e7a" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="96" y="198" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'Pravougaonik':'Правоугаоник'}</text>
    <text x="96" y="216" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">90°;  d₁ = d₂</text>

    <polygon points="240,74 300,129 240,184 180,129" fill="rgba(85,40,201,0.14)" stroke="#5528c9" stroke-width="2.5"/>
    <line x1="240" y1="74" x2="240" y2="184" stroke="#5528c9" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="180" y1="129" x2="300" y2="129" stroke="#5528c9" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="240" y="198" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'Romb':'Ромб'}</text>
    <text x="240" y="216" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">4a;  d₁ ⊥ d₂</text>

    <rect x="336" y="84" width="90" height="90" fill="rgba(5,150,105,0.14)" stroke="#059669" stroke-width="2.5"/>
    <line x1="336" y1="84" x2="426" y2="174" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="426" y1="84" x2="336" y2="174" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="381" y="198" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'Kvadrat':'Квадрат'}</text>
    <text x="381" y="216" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">90°;  4a;  d₁=d₂, ⊥</text>
    <text x="240" y="260" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'Kvadrat je istovremeno i pravougaonik i romb!':'Квадрат је истовремено и правоугаоник и ромб!'}</text>
  `,'Pravougaonik romb kvadrat'),

  'g6-trapez-srednja-linija':s=>svgBase(`
    <polygon points="78,210 402,210 338,84 142,84" fill="rgba(13,110,122,0.12)" stroke="var(--ppt-svg-ink)" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="110" y1="147" x2="370" y2="147" stroke="#e11d48" stroke-width="3.2"/>
    <circle cx="110" cy="147" r="4.5" fill="#e11d48"/><circle cx="370" cy="147" r="4.5" fill="#e11d48"/>
    <text x="240" y="74" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#0d6e7a">b (${s==='latn'?'manja osnovica':'мања основица'})</text>
    <text x="240" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#0d6e7a">a (${s==='latn'?'veća osnovica':'већа основица'});  a ∥ b</text>
    <text x="240" y="138" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#e11d48">m = (a + b) / 2</text>
    <text x="92" y="152" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">M</text>
    <text x="380" y="152" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">N</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">α + δ = 180°;   β + γ = 180°;   m ∥ a ∥ b</text>
  `,'Trapez i srednja linija'),

  'g6-deltoid':s=>svgBase(`
    <polygon points="240,48 346,124 240,236 134,124" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="240" y1="36" x2="240" y2="248" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="6 4"/>
    <line x1="134" y1="124" x2="346" y2="124" stroke="#0d6e7a" stroke-width="2.2"/>
    <rect x="240" y="124" width="13" height="13" fill="none" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="176" y="78" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">a</text>
    <text x="298" y="78" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">a</text>
    <text x="174" y="194" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">b</text>
    <text x="298" y="194" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">b</text>
    <text x="112" y="128" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">β</text>
    <text x="356" y="128" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">δ = β</text>
    <text x="240" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">d₁ ⊥ d₂;  O = 2(a + b);  ${s==='latn'?'Osa simetrije polovi d₂':'Оса симетрије полови d₂'}</text>
  `,'Deltoid'),

  'g6-osna-centralna-simetrija':s=>svgBase(`
    <line x1="240" y1="44" x2="240" y2="240" stroke="#e11d48" stroke-width="2.6" stroke-dasharray="7 4"/>
    <text x="250" y="58" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">${s==='latn'?'osa s':'оса s'}</text>
    <polygon points="88,196 184,196 154,96" fill="rgba(13,110,122,0.16)" stroke="#0d6e7a" stroke-width="2.6"/>
    <polygon points="392,196 296,196 326,96" fill="rgba(85,40,201,0.16)" stroke="#5528c9" stroke-width="2.6"/>
    <line x1="154" y1="96" x2="326" y2="96" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 3"/>
    <line x1="184" y1="196" x2="296" y2="196" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 3"/>
    <text x="148" y="86" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">A</text>
    <text x="332" y="86" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">A₁</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">x-osa: (x, −y);  y-osa: (−x, y);  O(0,0): (−x, −y)</text>
  `,'Osna i centralna simetrija'),

  'g6-vektori-translacija':s=>svgBase(`
    <polygon points="68,208 176,208 112,118" fill="rgba(13,110,122,0.16)" stroke="#0d6e7a" stroke-width="2.6"/>
    <polygon points="268,168 376,168 312,78" fill="rgba(85,40,201,0.16)" stroke="#5528c9" stroke-width="2.6"/>
    <line x1="112" y1="118" x2="304" y2="80" stroke="#e11d48" stroke-width="2.6"/>
    <polygon points="312,78 298,74 301,86" fill="#e11d48"/>
    <line x1="176" y1="208" x2="368" y2="170" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 4"/>
    <polygon points="376,168 362,164 365,176" fill="#e11d48"/>
    <text x="208" y="88" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#e11d48">v = (vx, vy)</text>
    <text x="64" y="226" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">A</text>
    <text x="262" y="186" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">A₁</text>
    <text x="240" y="262" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">${s==='latn'?'Translacija: A(x, y) → A₁(x + vx, y + vy)':'Транслација: A(x, y) → A₁(x + vx, y + vy)'}</text>
  `,'Vektori i translacija'),

  'g6-konstrukcije-cetvorouglova':s=>svgBase(`
    <polygon points="82,208 398,208 326,88 164,88" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="326" y1="88" x2="244" y2="208" stroke="#e11d48" stroke-width="2.6" stroke-dasharray="6 4"/>
    <text x="240" y="76" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">b</text>
    <text x="163" y="228" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">b</text>
    <text x="322" y="228" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">a − b</text>
    <text x="108" y="146" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">d</text>
    <text x="272" y="148" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">d</text>
    <text x="372" y="148" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">c</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='latn'?'Trik za trapez: povuci CE ∥ AD → dobijaš △EBC (a−b, c, d)!':'Трик за трапез: повуци CE ∥ AD → добијаш △EBC (a−b, c, d)!'}</text>
  `,'Konstrukcije četvorouglova')
};

/* Registracija 8 opširnih 9-slajdnih lekcija oblasti Četvorougao i preslikavanja */
R({
  'g6-cetvorougao-uglovi':{
    richMode:true,
    svg:SVGS['g6-cetvorougao-uglovi'],
    summary:'Svaki četvorougao ima 4 temena, 4 stranice, 2 dijagonale i zbir unutrašnjih (kao i spoljašnjih!) uglova jednak tačno 360°!',
    realLife:'Ekrani telefona, prozori, sportske dvorane, parcele zemljišta i keramičke pločice — četvorougao je najčešći oblik u arhitekturi i svakodnevnom životu!',
    goals:[
      'Da razlikuješ konveksan i nekonveksan četvorougao i pravilno obeležavaš temena i dijagonale',
      'Da razumeš zašto je zbir unutrašnjih uglova svakog četvorougla 360° (dva trougla: 2 · 180°)',
      'Da računaš nepoznate unutrašnje i spoljašnje uglove četvorougla pomoću jednačina i razmera'
    ],
    keyIdea:'Jedna dijagonala deli svaki konveksan četvorougao na TAČNO DVA trougla! Pošto svaki trougao ima zbir uglova 180°, za svaki četvorougao važi α + β + γ + δ = 2 · 180° = 360°!',
    formula:'α + β + γ + δ = 360°   |   α₁ + β₁ + γ₁ + δ₁ = 360°   |   O = a + b + c + d',
    keyFacts:[
      'Četvorougao ima tačno 2 dijagonale (AC i BD); kod konveksnog se seku unutar četvorougla.',
      'Kod konveksnog četvorougla svaki unutrašnji ugao je manji od 180°; kod nekonveksnog jedan ugao je veći od 180°.',
      'Četvorougao može imati najviše 3 oštra ugla i najviše 3 tupa ugla (nikako 4 oštra ili 4 tupa!).',
      'Zbir četiri spoljašnja ugla (po jedan kod svakog temena) takođe je uvek tačno 360°.'
    ],
    visualTitle:'Četiri osnovne činjenice o četvorouglu',
    visualLead:'Osnova za sve posebne četvorouglove koji slede:',
    cases:[
      {label:'Tri poznata ugla',rule:'Četvrti ugao dobijaš oduzimanjem zbira poznata tri od 360°.',example:'95°, 85°, 110° ⇒ δ = 360° − 290° = 70°'},
      {label:'Razmera uglova',rule:'Saberi delove razmere i izjednači sa 360°!',example:'2:3:4:6 ⇒ 15k = 360° ⇒ k = 24°'},
      {label:'Spoljašnji uglovi',rule:'α + α₁ = 180° i zbir sva 4 spoljašnja je 360°.',example:'α₁=80°, β₁=95°, γ₁=115° ⇒ δ₁=70°'},
      {label:'Mogućnost 4 ugla',rule:'Četiri ugla mogu biti uglovi konveksnog četvorougla ⇔ zbir = 360° i svaki < 180°.',example:'100°, 100°, 100°, 60° ✓ (ali 4 · 95° = 380° ✗)'}
    ],
    strategy:[
      'Uvek napiši α + β + γ + δ = 360° pre postavljanja jednačine.',
      'Kod stepena i minuta pamti: 360° = 359° 60′.',
      'Kod zadataka sa spoljašnjim uglovima odluči da li je brže ići preko 360° za spoljašnje ili odmah prevesti svaki u unutrašnji (180° − α₁).',
      'Obavezno proveri na kraju da zbir tvoja 4 dobijena ugla iznosi tačno 360°!'
    ],
    checkTip:'Brza provera razmere u četvorouglu: ako su uglovi 1 : 2 : 3 : 4, zbir delova je 10 ⇒ k = 360° : 10 = 36°, pa su uglovi 36°, 72°, 108°, 144° (zbir = 360° ✓)!',
    pitfall:'Učenici ponekad po navici iz lekcije o trouglu izjednače zbir uglova četvorougla sa 180° umesto sa 360°!',
    wrongRight:[
      {wrong:'Uglovi četvorougla su u razmeri 1:2:3:3 ⇒ 9k = 180°',right:'9k = 360° ⇒ k = 40° (uglovi: 40°, 80°, 120°, 120°)',why:'Četvorougao ima dva trougla, pa je zbir uglova 360°!'},
      {wrong:'Četvorougao može imati sva četiri oštra ugla (npr. po 85°).',right:'Ne može! 4 · 85° = 340° < 360° — bar jedan ugao mora biti ≥ 90°!',why:'Ako bi sva 4 ugla bila < 90°, njihov zbir bi bio strogo manji od 360°.'}
    ],
    quickChecks:[
      {q:'Tri ugla četvorougla su 82°, 96° i 114°. Koliki je četvrti ugao?',a:'360° − (82° + 96° + 114°) = 360° − 292° = 68°.'},
      {q:'Koliko dijagonala ima svaki četvorougao?',a:'Tačno 2 dijagonale (AC i BD).'}
    ],
    remember:'Dijagonala deli četvorougao na 2 trougla ⇒ zbir unutrašnjih uglova (i zbir spoljašnjih!) uvek je 360°!',
    examples:[
      {
        title:'Četvrti ugao u stepenima i minutima (Osnovni)',
        statement:'Tri unutrašnja ugla četvorougla iznose 74° 25′, 108° 50′ i 91° 15′. Izračunaj četvrti ugao δ.',
        steps:[
          'Saberemo poznata tri ugla: (74° + 108° + 91°) + (25′ + 50′ + 15′) = 273° 90′ = 274° 30′.',
          'Oduzmemo od 360° = 359° 60′: δ = 359° 60′ − 274° 30′ = 85° 30′.'
        ],
        answer:'δ = 85° 30′.'
      },
      {
        title:'Uglovi četvorougla u razmeri (Srednji)',
        statement:'Unutrašnji uglovi četvorougla odnose se kao 2 : 3 : 5 : 8. Odredi sve uglove tog četvorougla.',
        steps:[
          'Zbir delova: 2k + 3k + 5k + 8k = 18k = 360° ⇒ k = 20°.',
          'Uglovi su: α = 40°, β = 60°, γ = 100°, δ = 160° (zbir = 360° ✓).'
        ],
        answer:'40°, 60°, 100° i 160°.'
      },
      {
        title:'Jednačina sa uzastopnim razlikama uglova (Napredni)',
        statement:'Svaki naredni ugao četvorougla je za 20° veći od prethodnog. Odredi sva četiri ugla.',
        steps:[
          'Obeležimo uglove sa x, x + 20°, x + 40°, x + 60°.',
          'Zbir: 4x + 120° = 360° ⇒ 4x = 240° ⇒ x = 60°.',
          'Uglovi su 60°, 80°, 100° i 120° (provera: 60 + 80 + 100 + 120 = 360° ✓).'
        ],
        answer:'60°, 80°, 100° i 120°.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj četvrti ugao četvorougla ako su tri ugla: a) 90°, 115°, 75°;  b) 68°, 102°, 124°.',hint:'Oduzmi zbir tri ugla od 360°.',steps:['a) 360° − 280° = 80°.','b) 360° − 294° = 66°.'],answer:'a) 80°;  b) 66°.'},
      {level:'basic',prompt:'Dva ugla četvorougla su prava (90°), a treći je 118°. Koliki je četvrti ugao?',hint:'Zbir preostala dva ugla je 360° − 180° = 180°.',steps:['δ = 180° − 118° = 62°.'],answer:'62°.'},
      {level:'medium',prompt:'Unutrašnji uglovi četvorougla odnose se kao 3 : 4 : 5 : 6. Izračunaj sva četiri ugla.',hint:'3k + 4k + 5k + 6k = 18k = 360°.',steps:['18k = 360° ⇒ k = 20° ⇒ 60°, 80°, 100°, 120°.'],answer:'60°, 80°, 100° i 120°.'},
      {level:'medium',prompt:'Tri spoljašnja ugla četvorougla su 75°, 105° i 92°. Izračunaj četvrti spoljašnji i četvrti unutrašnji ugao.',hint:'Zbir spoljašnjih je 360°, pa δ = 180° − δ₁.',steps:['δ₁ = 360° − 272° = 88°.','δ = 180° − 88° = 92°.'],answer:'δ₁ = 88°,  δ = 92°.'},
      {level:'advanced',prompt:'U četvorouglu ABCD uglovi α i β su jednaki, γ je za 30° veći od α, a δ je dva puta veći od α. Odredi sve uglove.',hint:'α + α + (α + 30°) + 2α = 360°.',steps:['5α + 30° = 360° ⇒ 5α = 330° ⇒ α = 66°.','β = 66°, γ = 96°, δ = 132°.'],answer:'66°, 66°, 96° i 132°.'},
      {level:'advanced',prompt:'U četvorouglu ABCD je ∠C = 110° i ∠D = 70°. Odredi ugao pod kojim se seku simetrale unutrašnjih uglova ∠A i ∠B.',hint:'Prvo izračunaj ∠A + ∠B = 360° − (110° + 70°) = 180°, pa u △ABS koristi (∠A + ∠B)/2!',steps:['∠A + ∠B = 180° ⇒ ∠A/2 + ∠B/2 = 90°.','U △ABS je ∠ASB = 180° − 90° = 90°.'],answer:'90°.'}
    ]
  },

  'g6-paralelogram-osobine':{
    richMode:true,
    svg:SVGS['g6-paralelogram-osobine'],
    summary:'Paralelogram je četvorougao sa dva para paralelnih stranica — njegove naspramne stranice i uglovi su jednaki, susedni uglovi daju 180°, a dijagonale se uzajamno polove!',
    realLife:'Mehanizam brisača na automobilu, makazaste dizalice i sklopive zidne lampe koriste paralelogram zato što naspramne šipke uvek ostaju paralelne dok se mehanizam pomera!',
    goals:[
      'Da primeniš svih 5 osnovnih osobina paralelograma na stranice, uglove i dijagonale',
      'Da računaš uglove i stranice paralelograma pomoću jednačina i odnosa',
      'Da koristiš činjenicu da se dijagonale polove u zadacima sa obimom trouglova'
    ],
    keyIdea:'Kod paralelograma dovoljan je JEDAN poznat ugao da odmah znaš SVA ČETIRI ugla (dva jednaka po α i dva po 180° − α), i dovoljno je znati poluobim a + b = O : 2!',
    formula:'a = c, b = d   |   α = γ, β = δ, α + β = 180°   |   O = 2(a + b)',
    keyFacts:[
      'Naspramne stranice paralelograma su paralelne i jednake (AB ∥ CD, AB = CD; BC ∥ AD, BC = AD).',
      'Naspramni uglovi su jednaki (α = γ, β = δ), a svaka dva susedna ugla su suplementna (α + β = 180°).',
      'Dijagonale paralelograma AC i BD se uzajamno POLOVE u tački O (AO = OC = d₁/2, BO = OD = d₂/2) — ali u opštem slučaju NISU jednake!',
      'Tačka preseka dijagonala O je centar simetrije paralelograma.'
    ],
    visualTitle:'Četiri zlatne osobine paralelograma',
    visualLead:'Svaka od njih rešava čitav razred zadataka:',
    cases:[
      {label:'Susedni uglovi = 180°',rule:'Susedni uglovi leže na istom kraku (suprotni na transverzali) ⇒ zbir 180°.',example:'α = 68° ⇒ β = 112°, γ = 68°, δ = 112°'},
      {label:'Naspramni uglovi',rule:'Ako je dat zbir dva naspramna ugla, podeli ga sa 2!',example:'α + γ = 140° ⇒ α = γ = 70°, β = δ = 110°'},
      {label:'Poluobim a + b',rule:'Podeli obim sa 2 da dobiješ zbir dve susedne stranice.',example:'O = 46 cm ⇒ a + b = 23 cm'},
      {label:'Polovljenje dijagonala',rule:'Svaki poludijagonalni deo je polovina cele dijagonale.',example:'d₁ = 14 cm, d₂ = 10 cm ⇒ AO = 7 cm, BO = 5 cm'}
    ],
    strategy:[
      'Kod zadatka sa uglovima prvo proveri da li su dva ugla SUSEDNI (zbir 180°) ili NASPRAMNI (jednaki!).',
      'Kod obima paralelograma uvek odmah podeli O sa 2: a + b = O : 2 — jednačina postaje dvostruko kraća!',
      'Kad se u zadatku pominje presek dijagonala O, zapiši AO = d₁/2 i BO = d₂/2.',
      'Ako simetrala ugla α seče naspramnu stranicu DC u tački E, naizmenični uglovi stvaraju JEDNAKOKRAKI trougao △ADE (AD = DE)!'
    ],
    checkTip:'Zapamti prelepi trik sa simetralom: u paralelogramu ABCD simetrala ugla α odseca od stranice DC duž DE jednaku kraćoj stranici b!',
    pitfall:'Najčešća greška: učenici misle da su dijagonale svakog paralelograma jednake ili normalne — NE! Jednake su tek kod pravougaonika/kvadrata, a normalne tek kod romba/kvadrata!',
    wrongRight:[
      {wrong:'Zbir dva ugla paralelograma je 140°, pa su to susedni uglovi.',right:'Susedni uglovi UVEK daju 180°! Pošto je 140° ≠ 180°, to su NASPRAMNI uglovi (po 70°)!',why:'Samo naspramni uglovi mogu imati zbir različit od 180°!'},
      {wrong:'U svakom paralelogramu dijagonale su jednake (d₁ = d₂).',right:'Dijagonale se POLOVE (AO = OC, BO = OD), ali d₁ ≠ d₂ osim kod pravougaonika i kvadrata.',why:'Jedna dijagonala povezuje tupa temena (kraća), a druga oštra temena (duža)!'}
    ],
    quickChecks:[
      {q:'Zbir dva ugla paralelograma iznosi 156°. Koliki su svi uglovi paralelograma?',a:'To su naspramni uglovi: 156° : 2 = 78° (dva ugla po 78° i dva po 102°).'},
      {q:'Obim paralelograma je 54 cm, a jedna stranica je 16 cm. Kolika je susedna stranica?',a:'a + b = 54 : 2 = 27 cm ⇒ b = 27 − 16 = 11 cm.'}
    ],
    remember:'Susedni uglovi = 180°, naspramni uglovi = jednaki, a + b = O/2, a dijagonale se polove!',
    examples:[
      {
        title:'Uglovi paralelograma zadati razlikom (Osnovni)',
        statement:'Jedan ugao paralelograma je za 38° veći od njemu susednog ugla. Odredi sve uglove paralelograma.',
        steps:[
          'Susedni uglovi su suplementni: α + β = 180°.',
          'Neka je α = x, tada je β = x + 38° ⇒ x + (x + 38°) = 180° ⇒ 2x = 142° ⇒ x = 71°.',
          'β = 71° + 38° = 109°. Uglovi su 71°, 109°, 71°, 109°.'
        ],
        answer:'71°, 109°, 71° i 109°.'
      },
      {
        title:'Stranice paralelograma iz obima i razmere (Srednji)',
        statement:'Obim paralelograma je 60 cm, a dve susedne stranice odnose se kao 2 : 3. Odredi dužine svih stranica.',
        steps:[
          'Poluobim je a + b = 60 : 2 = 30 cm.',
          '2k + 3k = 30 ⇒ 5k = 30 ⇒ k = 6 cm.',
          'Stranice su a = 12 cm i b = 18 cm (provera: 2·(12 + 18) = 60 cm ✓).'
        ],
        answer:'12 cm, 18 cm, 12 cm i 18 cm.'
      },
      {
        title:'Obim trougla sa presekom dijagonala (Napredni)',
        statement:'Stranice paralelograma ABCD su AB = 13 cm i BC = 9 cm, a dijagonale AC = 20 cm i BD = 10 cm seku se u tački O. Izračunaj razliku obima trouglova △ABO i △BCO.',
        steps:[
          'Pošto se dijagonale polove: AO = OC = 10 cm, BO = OD = 5 cm.',
          'O(△ABO) = AB + BO + AO = 13 + 5 + 10 = 28 cm.',
          'O(△BCO) = BC + BO + OC = 9 + 5 + 10 = 24 cm.',
          'Razlika obima je 28 − 24 = 4 cm (uvek jednaka razlici stranica AB − BC = 13 − 9 = 4 cm!).'
        ],
        answer:'O(△ABO) = 28 cm, O(△BCO) = 24 cm; razlika je 4 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Jedan ugao paralelograma je 58°. Odredi ostale tri ugla paralelograma.',hint:'Naspramni je isti, susedni je 180° − 58°.',steps:['180° − 58° = 122° ⇒ uglovi su 58°, 122°, 58°, 122°.'],answer:'58°, 122°, 58° i 122°.'},
      {level:'basic',prompt:'Obim paralelograma je 48 cm, a stranica a = 15 cm. Izračunaj stranicu b.',hint:'a + b = O : 2 = 24 cm.',steps:['b = 24 − 15 = 9 cm.'],answer:'b = 9 cm.'},
      {level:'medium',prompt:'Zbir dva ugla paralelograma iznosi 236°. Odredi sve uglove paralelograma.',hint:'Pošto 236° ≠ 180°, to su dva jednaka naspramna ugla!',steps:['β = δ = 236° : 2 = 118°.','α = γ = 180° − 118° = 62°.'],answer:'62°, 118°, 62° i 118°.'},
      {level:'medium',prompt:'Jedna stranica paralelograma je tri puta duža od susedne, a obim je 72 cm. Odredi stranice paralelograma.',hint:'a + b = 36 cm i a = 3b ⇒ 4b = 36.',steps:['b = 9 cm, a = 27 cm.'],answer:'a = 27 cm, b = 9 cm.'},
      {level:'advanced',prompt:'U paralelogramu ABCD stranica AB = 14 cm, a simetrala ugla ∠A seče stranicu CD u tački E tako da je EC = 5 cm. Izračunaj obim paralelograma.',hint:'△ADE je jednakokraki (AD = DE = 14 − 5)!',steps:['DE = CD − EC = 14 − 5 = 9 cm.','Zbog naizmeničnih uglova ∠DEA = ∠EAB = ∠DAE ⇒ AD = DE = 9 cm.','O = 2 · (14 + 9) = 46 cm.'],answer:'O = 46 cm.'},
      {level:'advanced',prompt:'Dijagonale paralelograma ABCD dužina 18 cm i 14 cm seku se u tački O. Ako je obim trougla △AOB jednak 28 cm, izračunaj dužinu stranice AB.',hint:'AO = 9 cm, BO = 7 cm!',steps:['AB = 28 − (9 + 7) = 28 − 16 = 12 cm.'],answer:'AB = 12 cm.'}
    ]
  },

  'g6-pravougaonik-romb-kvadrat':{
    richMode:true,
    svg:SVGS['g6-pravougaonik-romb-kvadrat'],
    summary:'Pravougaonik, romb i kvadrat su posebni paralelogrami — svaki nasleđuje sve osobine paralelograma i dodaje svoje specijalne osobine uglova i dijagonala!',
    realLife:'Fudbalski teren je pravougaonik (sudija proverava prave uglove tako što meri da li su dijagonale jednake!), znak za put sa pravom prvenstva je romb/kvadrat, a šahovska tabla je mreža kvadrata!',
    goals:[
      'Da tačno razlikuješ osobine dijagonala pravougaonika (d₁ = d₂), romba (d₁ ⊥ d₂, polove uglove) i kvadrata (sve zajedno!)',
      'Da računaš uglove koje grade dijagonale sa stranicama pravougaonika i romba',
      'Da razumeš odnose skupova: svaki kvadrat je i pravougaonik i romb, i svi su paralelogrami'
    ],
    keyIdea:'Pravougaonik je paralelogram sa pravim uglovima (⇒ jednake dijagonale!), romb je paralelogram sa jednakim stranicama (⇒ normalne dijagonale koje polove uglove!), a kvadrat je presek oba!',
    formula:'Pravougaonik: d₁ = d₂   |   Romb: O = 4a, d₁ ⊥ d₂   |   Kvadrat: O = 4a, 90°, d₁ = d₂, d₁ ⊥ d₂',
    keyFacts:[
      'U pravougaoniku su AO = BO = CO = DO = d/2, pa dijagonale dele pravougaonik na 4 jednakokraka trougla!',
      'U rombu se dijagonale seku pod pravim uglom (90°), polove se i POLOVE unutrašnje uglove romba!',
      'Ako je oštar ugao romba 60°, kraća dijagonala jednaka je stranici romba (d₂ = a — dva jednakostranična trougla!).',
      'Svaki kvadrat ima 4 ose simetrije, pravougaonik i romb po 2 ose simetrije, a opšti paralelogram 0 osa simetrije.'
    ],
    visualTitle:'Uporedna tabela posebnih paralelograma',
    visualLead:'Jednim pogledom uoči koja osobina pripada kojoj figuri:',
    cases:[
      {label:'Pravougaonik',rule:'4 prava ugla, dijagonale JEDNAKE (d₁ = d₂) i polove se; 2 ose simetrije.',example:'AO = BO ⇒ △AOB je jednakokraki!'},
      {label:'Romb',rule:'4 jednake stranice (O = 4a), dijagonale NORMALNE (d₁ ⊥ d₂) i polove uglove; 2 ose.',example:'∠A = 60° ⇒ d₂ = a (jednakostranični △ABD)'},
      {label:'Kvadrat',rule:'Sve osobine pravougaonika + sve osobine romba; dijagonale grade 45°; 4 ose.',example:'O = 36 cm ⇒ a = 9 cm, ugao dijagonale = 45°'},
      {label:'Hijerarhija',rule:'Kvadrat ⊂ Pravougaonik ⊂ Paralelogram;  Kvadrat ⊂ Romb ⊂ Paralelogram.',example:'Svaki kvadrat je romb, ali svaki romb NIJE kvadrat!'}
    ],
    strategy:[
      'U pravougaoniku, čim vidiš ugao dijagonale sa stranicom, uoči jednakokraki △AOB (AO = BO)!',
      'U rombu, čim vidiš dijagonalu, seti se dva poklona: ugao kod preseka O je 90°, a dijagonala polovi ugao romba!',
      'Kod romba sa uglom 60° ili 120° odmah proveri da li je kraća dijagonala jednaka stranici a!',
      'Kod tvrdnji „tačno/netačno“ proveri hijerarhiju: od užeg ka širem je TAČNO (kvadrat → romb), obrnuto je NETAČNO!'
    ],
    checkTip:'U rombu je svaki od 4 mala trougla (△AOB, △BOC…) PRAVOUGLI trougao, pa zbir dva ugla koje dijagonale grade sa stranicom romba uvek iznosi tačno 90°!',
    pitfall:'Najčešća greška: učenici misle da dijagonale pravougaonika polove uglove (tj. da su uglovi po 45°)! To važi SAMO kod kvadrata (i romba), NIKAD kod običnog pravougaonika!',
    wrongRight:[
      {wrong:'Dijagonala pravougaonika polovi ugao od 90° na dva ugla po 45°.',right:'To važi samo kod KVADRATA! Kod pravougaonika (a ≠ b) uglovi su α i 90° − α (≠ 45°).',why:'Dijagonale polove uglove samo kad su susedne stranice jednake (romb i kvadrat).'},
      {wrong:'Svaki romb je kvadrat.',right:'Svaki KVADRAT je romb, ali romb sa uglom 60° nije kvadrat!',why:'Kvadrat je poseban romb čiji su svi uglovi po 90°.'}
    ],
    quickChecks:[
      {q:'Jedna dijagonala romba gradi sa stranicom ugao od 32°. Koliki su unutrašnji uglovi romba?',a:'Dijagonala polovi ugao ⇒ jedan ugao je 2 · 32° = 64°, a susedni je 180° − 64° = 116°.'},
      {q:'Dijagonala pravougaonika gradi sa stranicom AB ugao od 28°. Koliki je oštar ugao između dijagonala?',a:'U jednakokrakom △AOB uglovi na osnovici su po 28°, pa je ugao kod O: 180° − 56° = 124° (tup) ⇒ oštar je 180° − 124° = 56°!'}
    ],
    remember:'Pravougaonik → jednake dijagonale; Romb → normalne dijagonale koje polove uglove; Kvadrat → sve zajedno!',
    examples:[
      {
        title:'Uglovi između dijagonala pravougaonika (Osnovni)',
        statement:'Dijagonale pravougaonika ABCD seku se pod oštrim uglom od 52°. Odredi uglove koje dijagonala AC gradi sa stranicama AB i BC.',
        steps:[
          'U △BOC je BO = CO (dijagonale su jednake i polove se) i ∠BOC = 52°.',
          'Uglovi na osnovici BC su jednaki: ∠OBC = ∠OCB = (180° − 52°) : 2 = 64°.',
          'Pošto je ∠BCD = 90°, drugi ugao (sa stranicom AB/CD) je 90° − 64° = 26°.'
        ],
        answer:'26° i 64°.'
      },
      {
        title:'Romb sa uglom 60° i kraćom dijagonalom (Srednji)',
        statement:'Oštar ugao romba ABCD je 60°, a njegova kraća dijagonala BD iznosi 9 cm. Izračunaj obim romba.',
        steps:[
          'U trouglu △ABD je AB = AD (stranice romba) i ugao pri vrhu ∠A = 60°.',
          'Uglovi na osnovici BD su (180° − 60°) : 2 = 60° ⇒ △ABD je JEDNAKOSTRANIČNI!',
          'Zato je stranica romba a = BD = 9 cm, a obim je O = 4 · 9 = 36 cm.'
        ],
        answer:'a = 9 cm,  O = 36 cm.'
      },
      {
        title:'Uglovi romba zadati razlikom uglova sa dijagonalama (Napredni)',
        statement:'Dijagonale romba grade sa jednom njegovom stranicom dva ugla koji se razlikuju za 18°. Izračunaj sve unutrašnje uglove romba.',
        steps:[
          'Pošto su dijagonale romba normalne (d₁ ⊥ d₂), ta dva ugla su oštri uglovi pravouglog △AOB, pa im je zbir 90°!',
          'Rešavamo x + (x + 18°) = 90° ⇒ 2x = 72° ⇒ x = 36°, a drugi je 54°.',
          'Pošto dijagonale polove uglove romba, uglovi romba su 2 · 36° = 72° i 2 · 54° = 108°.'
        ],
        answer:'72°, 108°, 72° i 108°.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Obim romba je 52 cm. Izračunaj dužinu njegove stranice a.',hint:'Sve 4 stranice romba su jednake: O = 4a.',steps:['a = 52 : 4 = 13 cm.'],answer:'a = 13 cm.'},
      {level:'basic',prompt:'Jedna dijagonala romba gradi sa stranicom ugao od 37°. Odredi sve unutrašnje uglove romba.',hint:'Dijagonala polovi ugao romba!',steps:['α = 2 · 37° = 74°.','β = 180° − 74° = 106°.'],answer:'74°, 106°, 74° i 106°.'},
      {level:'medium',prompt:'Dijagonala pravougaonika ABCD ima dužinu 16 cm, a ugao između dijagonala je 60°. Izračunaj dužinu kraće stranice pravougaonika.',hint:'U △BOC je BO = CO = 8 cm i ∠BOC = 60° ⇒ jednakostranični trougao!',steps:['BO = CO = 16 : 2 = 8 cm.','Pošto je ∠BOC = 60°, △BOC je jednakostranični ⇒ BC = 8 cm.'],answer:'BC = 8 cm.'},
      {level:'medium',prompt:'Tup ugao romba iznosi 120°, a njegov obim je 44 cm. Kolika je dužina kraće dijagonale romba?',hint:'Oštar ugao je 60°, pa je kraća dijagonala jednaka stranici!',steps:['a = 44 : 4 = 11 cm.','Kraća dijagonala je d₂ = a = 11 cm.'],answer:'11 cm.'},
      {level:'advanced',prompt:'Uglovi koje dijagonale romba grade sa njegovom stranicom odnose se kao 4 : 5. Izračunaj sve unutrašnje uglove romba.',hint:'Njihov zbir u pravouglom △AOB je 90°!',steps:['4k + 5k = 90° ⇒ k = 10° ⇒ 40° i 50°.','Uglovi romba su 2·40° = 80° i 2·50° = 100°.'],answer:'80°, 100°, 80° i 100°.'},
      {level:'advanced',prompt:'Obim pravougaonika je 46 cm. Ako mu kraću stranicu produžimo za 5 cm, dobijamo kvadrat. Izračunaj stranice pravougaonika.',hint:'a = b + 5 i a + b = 23 cm!',steps:['(b + 5) + b = 23 ⇒ 2b = 18 ⇒ b = 9 cm, a = 14 cm.'],answer:'a = 14 cm, b = 9 cm.'}
    ]
  },

  'g6-trapez-srednja-linija':{
    richMode:true,
    svg:SVGS['g6-trapez-srednja-linija'],
    summary:'Trapez je četvorougao sa jednim parom paralelnih stranica (osnovice a ∥ b) — uglovi na istom kraku daju 180°, a srednja linija je paralelna osnovicama i jednaka njihovom poluzbiru m = (a + b) / 2!',
    realLife:'Krovne ravni, nasipi pored reka, preseci kanala, krila aviona i tašne često imaju oblik jednakokrakog trapeza — a srednja linija tačno daje prosečnu širinu!',
    goals:[
      'Da razlikuješ opšti, pravougli i jednakokraki trapez i računaš njihove uglove',
      'Da primeniš formulu za srednju liniju trapeza m = (a + b) / 2 u oba smera (traženje m, a ili b)',
      'Da koristiš jednakost dijagonala i uglova na osnovici kod jednakokrakog trapeza'
    ],
    keyIdea:'Kod SVAKOG trapeza uglovi nalegli na ISTI krak su suplementni (α + δ = 180° i β + γ = 180°), a srednja linija MN (koja spaja središta krakova) uvek je m = (a + b) / 2!',
    formula:'α + δ = 180°, β + γ = 180°   |   m = (a + b) / 2   |   a + b = 2m',
    keyFacts:[
      'Jednakokraki trapez ima jednake krake (c = d), jednake uglove na istoj osnovici (α = β i γ = δ) i JEDNAKE dijagonale (d₁ = d₂)!',
      'Pravougli trapez ima jedan krak normalan na obe osnovice — dva prava ugla (90°) i dva ugla čiji je zbir 180°.',
      'Iz m = (a + b)/2 sledi zlata vredna formula za obim: O = a + b + c + d = 2m + c + d!',
      'Kod jednakokrakog trapeza visine iz gornjih temena odsecaju na većoj osnovici dva jednaka odsečka dužine (a − b) / 2!'
    ],
    visualTitle:'Četiri najvažnije osobine trapeza',
    visualLead:'Sve što ti treba za zadatke iz trapeza:',
    cases:[
      {label:'Uglovi na kraku',rule:'Uglovi na istom kraku uvek daju 180° (suprotni na transverzali).',example:'α = 65° ⇒ δ = 115°; β = 80° ⇒ γ = 100°'},
      {label:'Jednakokraki trapez',rule:'Uglovi na donjoj osnovici su jednaki (α = β), na gornjoj (γ = δ), d₁ = d₂.',example:'α = 70° ⇒ β = 70°, γ = δ = 110°'},
      {label:'Srednja linija m',rule:'Aritmetička sredina osnovica: m = (a + b) / 2.',example:'a = 15 cm, b = 9 cm ⇒ m = 24 : 2 = 12 cm'},
      {label:'Traženje osnovice',rule:'Pomnoži srednju liniju sa 2, pa oduzmi poznatu osnovicu: a = 2m − b!',example:'m = 14 cm, b = 10 cm ⇒ a = 28 − 10 = 18 cm'}
    ],
    strategy:[
      'Uvek jasno obeleži osnovice a i b (paralelne!) i krake c i d — uglovi od 180° su na ISTOM KRAKU, ne na istoj osnovici!',
      'Čim je data srednja linija m, odmah zapiši a + b = 2m!',
      'Ako je poznat obim jednakokrakog trapeza i srednja linija m, odmah imaš 2c = O − 2m ⇒ c = (O − 2m) : 2!',
      'Kod jednakokrakog trapeza spuštanjem dve visine dobijaš pravougaonik širine b i dva podudarna pravougla trougla sa katetom (a − b)/2!'
    ],
    checkTip:'Brza provera srednje linije: m UVEK mora biti tačno na sredini između a i b (jednako udaljena od a i od b)!',
    pitfall:'Najčešća greška: učenici saberu dva ugla na ISTOJ OSNOVICI na 180° (kod jednakokrakog trapeza α i β su JEDNAKI, a α + δ = 180° na kraku!), ili za b pišu b = m − a umesto b = 2m − a!',
    wrongRight:[
      {wrong:'m = 12 cm, a = 16 cm ⇒ b = 16 − 12 = 4 cm',right:'a + b = 2m = 24 cm ⇒ b = 24 − 16 = 8 cm!',why:'12 je polovina zbira (16 + 8)/2 = 12 — uvek prvo pomnoži m sa 2!'},
      {wrong:'Kod jednakokrakog trapeza je α + β = 180°.',right:'Kod jednakokrakog trapeza je α = β, a α + δ = 180° (uglovi na istom kraku)!',why:'a ∥ b su paralelne, a krak je transverzala koja spaja α i δ.'}
    ],
    quickChecks:[
      {q:'Osnovice trapeza su 18 cm i 10 cm. Kolika je srednja linija m?',a:'m = (18 + 10) : 2 = 14 cm.'},
      {q:'Jedan ugao pravouglog trapeza je 124°. Koliki su ostali uglovi?',a:'Dva ugla su po 90°, a četvrti je 180° − 124° = 56°.'}
    ],
    remember:'Na istom kraku zbir je 180°, a srednja linija daje a + b = 2m!',
    examples:[
      {
        title:'Traženje nepoznate osnovice preko srednje linije (Osnovni)',
        statement:'Srednja linija trapeza iznosi m = 13 cm, a njegova veća osnovica je a = 19 cm. Izračunaj manju osnovicu b.',
        steps:[
          'Iz m = (a + b) / 2 sledi a + b = 2m = 2 · 13 = 26 cm.',
          'b = 26 − 19 = 7 cm. Provera: (19 + 7) : 2 = 13 cm ✓.'
        ],
        answer:'b = 7 cm.'
      },
      {
        title:'Osnovice zadate razlikom i srednjom linijom (Srednji)',
        statement:'Srednja linija trapeza je 15 cm, a veća osnovica je za 8 cm duža od manje. Odredi dužine obe osnovice.',
        steps:[
          'a + b = 2 · 15 = 30 cm i a = b + 8.',
          '(b + 8) + b = 30 ⇒ 2b = 22 ⇒ b = 11 cm.',
          'a = 11 + 8 = 19 cm. Provera: (19 + 11) : 2 = 15 cm ✓.'
        ],
        answer:'a = 19 cm,  b = 11 cm.'
      },
      {
        title:'Krak jednakokrakog trapeza preko obima i srednje linije (Napredni)',
        statement:'Obim jednakokrakog trapeza je 50 cm, a njegova srednja linija iznosi 16 cm. Izračunaj dužinu kraka c.',
        steps:[
          'Zbir osnovica je a + b = 2m = 2 · 16 = 32 cm.',
          'Obim je O = (a + b) + 2c ⇒ 50 = 32 + 2c ⇒ 2c = 18 cm.',
          'c = 18 : 2 = 9 cm.'
        ],
        answer:'c = 9 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj srednju liniju trapeza ako su osnovice: a) 14 cm i 8 cm;  b) 17,5 cm i 6,5 cm.',hint:'m = (a + b) / 2.',steps:['a) (14 + 8) : 2 = 11 cm.','b) (17,5 + 6,5) : 2 = 24 : 2 = 12 cm.'],answer:'a) 11 cm;  b) 12 cm.'},
      {level:'basic',prompt:'U jednakokrakom trapezu jedan ugao je 64°. Odredi ostala tri ugla.',hint:'α = β = 64°, a na kraku je 180° − 64°.',steps:['64°, 64°, 116°, 116°.'],answer:'64°, 64°, 116° i 116°.'},
      {level:'medium',prompt:'Srednja linija trapeza je 18 cm, a manja osnovica je 11 cm. Izračunaj veću osnovicu a.',hint:'a = 2m − b.',steps:['a = 2 · 18 − 11 = 36 − 11 = 25 cm.'],answer:'a = 25 cm.'},
      {level:'medium',prompt:'Osnovice trapeza odnose se kao 3 : 5, a srednja linija iznosi 20 cm. Odredi obe osnovice.',hint:'a + b = 2m = 40 cm ⇒ 3k + 5k = 40.',steps:['8k = 40 ⇒ k = 5 ⇒ b = 15 cm, a = 25 cm.'],answer:'b = 15 cm, a = 25 cm.'},
      {level:'advanced',prompt:'Obim jednakokrakog trapeza je 64 cm, a krak je jednak srednjoj liniji trapeza. Izračunaj dužinu srednje linije m.',hint:'a + b = 2m i c = d = m ⇒ O = 2m + m + m = 4m!',steps:['4m = 64 ⇒ m = 16 cm.'],answer:'m = 16 cm.'},
      {level:'advanced',prompt:'U pravouglom trapezu oštar ugao je za 42° manji od tupog ugla. Odredi sve uglove trapeza.',hint:'Oštar + tup = 180°!',steps:['x + (x + 42°) = 180° ⇒ 2x = 138° ⇒ x = 69°, tup = 111°.'],answer:'90°, 90°, 69° i 111°.'}
    ]
  },

  'g6-deltoid':{
    richMode:true,
    svg:SVGS['g6-deltoid'],
    summary:'Deltoid (zmaj) je četvorougao sa dva para jednakih SUSEDNIH stranica — ima jednu osu simetrije (glavnu dijagonalu), normalne dijagonale (d₁ ⊥ d₂) i jedan par jednakih naspramnih uglova!',
    realLife:'Papirni zmaj koji leti na vetru, kristali i pojedini krovni prozori imaju oblik deltoida — upravo simetrična konstrukcija sa dva normalna štapa daje zmaju stabilnost u letu!',
    goals:[
      'Da prepoznaš deltoid i razlikuješ ga od paralelograma i romba',
      'Da primeniš sve osobine deltoida: jednaki uglovi između nejednakih stranica, d₁ ⊥ d₂, osa simetrije polovi drugu dijagonalu i dva ugla',
      'Da računaš obim i uglove deltoida pomoću zbira 360° i jednakokrakih trouglova'
    ],
    keyIdea:'Glavna dijagonala deltoida (osa simetrije) spaja temena u kojima se sastaju jednake stranice — ona deli deltoid na DVA PODUDARNA trougla (SSS), normalna je na drugu dijagonalu i polovi je!',
    formula:'AB = AD = a, CB = CD = b   |   O = 2(a + b)   |   d₁ ⊥ d₂   |   ∠B = ∠D',
    keyFacts:[
      'Deltoid ima dva para jednakih SUSEDNIH stranica (za razliku od paralelograma koji ima jednake NASPRAMNE stranice!).',
      'Uglovi između nejednakih stranica su jednaki (∠B = ∠D), dok uglovi na osi simetrije (∠A i ∠C) u opštem slučaju nisu jednaki.',
      'Dijagonale su uzajamno normalne (d₁ ⊥ d₂), a osa simetrije d₁ POLOVI drugu dijagonalu d₂ (BO = OD) i polovi uglove ∠A i ∠C!',
      'Svaki romb je poseban slučaj deltoida (kod kojeg je a = b, pa su obe dijagonale ose simetrije!).'
    ],
    visualTitle:'Četiri ključne osobine deltoida',
    visualLead:'Zapamti šta polovi osa simetrije:',
    cases:[
      {label:'Obim deltoida',rule:'Dve stranice a i dve stranice b ⇒ O = 2(a + b).',example:'a = 6 cm, b = 11 cm ⇒ O = 2·17 = 34 cm'},
      {label:'Jednaki uglovi',rule:'Uglovi kod temena B i D (između a i b) su UVEK jednaki!',example:'∠A = 100°, ∠C = 60° ⇒ ∠B = ∠D = (360°−160°):2 = 100°'},
      {label:'Normalne dijagonale',rule:'d₁ ⊥ d₂ ⇒ u preseku O nastaju 4 pravougla trougla!',example:'∠AOB = ∠BOC = ∠COD = ∠DOA = 90°'},
      {label:'Osa polovi uglove',rule:'Dijagonala AC polovi ∠A i ∠C i deli BD na dva jednaka dela (BO = OD).',example:'BD = 12 cm ⇒ BO = OD = 6 cm'}
    ],
    strategy:[
      'Uvek prvo nacrtaj osu simetrije (glavnu dijagonalu AC) — levo i desno od nje sve je 100% simetrično!',
      'Za uglove koristi α + γ + 2β = 360° (gde su α i γ na osi simetrije, a β = δ jednaki uglovi).',
      'Za uglove sa dijagonalama iskoristi pravougle trouglove △AOB i △BOC (zbir oštrih uglova = 90°)!',
      'Pazi: samo druga dijagonala d₂ se polovi, dok se glavna dijagonala d₁ u opštem slučaju NE polovi!'
    ],
    checkTip:'Provera: ako su poznata oba ugla na osi (α i γ), odmah dobijaš jednake uglove β = δ = (360° − α − γ) : 2!',
    pitfall:'Učenici često pomisle da se u deltoidu OBE dijagonale polove (kao kod romba)! Kod deltoida se polovi SAMO kraća/sporedna dijagonala (ona koja NIJE osa simetrije)!',
    wrongRight:[
      {wrong:'U deltoidu su naspramni uglovi jednaki (∠A = ∠C i ∠B = ∠D).',right:'Samo jedan par naspramnih uglova je uvek jednak (∠B = ∠D); ∠A i ∠C mogu biti različiti!',why:'Osa simetrije AC preslikava B u D (pa je ∠B = ∠D), ali A i C ostaju na osi.'},
      {wrong:'U deltoidu se obe dijagonale polove.',right:'Samo osa simetrije AC polovi dijagonalu BD (BO = OD), ali AO ≠ OC!',why:'Kada bi bilo i AO = OC, deltoid bi morao biti romb.'}
    ],
    quickChecks:[
      {q:'U deltoidu ABCD (AB = AD, CB = CD) uglovi na osi su ∠A = 110° i ∠C = 50°. Koliki je ∠B?',a:'∠B = ∠D = (360° − 110° − 50°) : 2 = 200° : 2 = 100°.'},
      {q:'Obim deltoida je 42 cm, a kraća stranica je 8 cm. Kolika je duža stranica?',a:'a + b = 42 : 2 = 21 cm ⇒ b = 21 − 8 = 13 cm.'}
    ],
    remember:'Deltoid = dva jednakokraka trougla spojena duž zajedničke osnovice BD ⇒ AC ⊥ BD, BO = OD i ∠B = ∠D!',
    examples:[
      {
        title:'Uglovi deltoida preko ose simetrije (Osnovni)',
        statement:'U deltoidu ABCD (osa simetrije AC) važi ∠A = 104° i ∠C = 48°. Izračunaj uglove ∠B i ∠D.',
        steps:[
          'Pošto je AC osa simetrije, važi ∠B = ∠D.',
          '∠A + ∠C + 2 · ∠B = 360° ⇒ 104° + 48° + 2 · ∠B = 360°.',
          '2 · ∠B = 360° − 152° = 208° ⇒ ∠B = ∠D = 104°.'
        ],
        answer:'∠B = ∠D = 104°.'
      },
      {
        title:'Stranice deltoida iz obima i razlike (Srednji)',
        statement:'Obim deltoida je 56 cm, a duža stranica je za 6 cm duža od kraće. Odredi sve stranice deltoida.',
        steps:[
          'O = 2(a + b) ⇒ a + b = 56 : 2 = 28 cm.',
          'b = a + 6 ⇒ a + (a + 6) = 28 ⇒ 2a = 22 ⇒ a = 11 cm, b = 17 cm.'
        ],
        answer:'11 cm, 11 cm, 17 cm i 17 cm.'
      },
      {
        title:'Uglovi u pravouglim trouglovima deltoida (Napredni)',
        statement:'U deltoidu ABCD (osa AC) ugao ∠BAC = 42°, a ugao ∠BCD = 56°. Izračunaj sve unutrašnje uglove deltoida i uglove ∠ABD i ∠CBD.',
        steps:[
          'Osa AC polovi ∠A ⇒ ∠A = 2 · 42° = 84°.',
          '∠C = 56° ⇒ ∠B = ∠D = (360° − 84° − 56°) : 2 = 220° : 2 = 110°.',
          'U pravouglom △AOB: ∠ABD = 90° − 42° = 48°. U pravouglom △BOC (∠BCO = 56°:2 = 28°): ∠CBD = 90° − 28° = 62° (provera: 48° + 62° = 110° ✓).'
        ],
        answer:'∠A = 84°, ∠C = 56°, ∠B = ∠D = 110°;  ∠ABD = 48°, ∠CBD = 62°.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Stranice deltoida su 7 cm i 12 cm. Izračunaj njegov obim.',hint:'O = 2(a + b).',steps:['O = 2 · (7 + 12) = 38 cm.'],answer:'O = 38 cm.'},
      {level:'basic',prompt:'U deltoidu sa osom AC je ∠A = 96° i ∠B = 112°. Izračunaj ∠D i ∠C.',hint:'∠D = ∠B = 112°, pa zbir 360°!',steps:['∠D = 112°.','∠C = 360° − (96° + 112° + 112°) = 360° − 320° = 40°.'],answer:'∠D = 112°, ∠C = 40°.'},
      {level:'medium',prompt:'Obim deltoida je 60 cm, a dve nejednake stranice odnose se kao 2 : 3. Odredi stranice deltoida.',hint:'a + b = 30 cm ⇒ 2k + 3k = 30.',steps:['5k = 30 ⇒ k = 6 ⇒ a = 12 cm, b = 18 cm.'],answer:'12 cm, 12 cm, 18 cm i 18 cm.'},
      {level:'medium',prompt:'U deltoidu ABCD (osa AC) je ∠BAD = 80° i ∠BCD = 60°. Odredi ugao ∠ABD.',hint:'△ABD je jednakokraki sa uglom pri vrhu 80°!',steps:['∠ABD = (180° − 80°) : 2 = 50°.'],answer:'∠ABD = 50°.'},
      {level:'advanced',prompt:'U deltoidu ABCD (osa AC) ugao ∠B je dva puta veći od ∠C, a ∠A = 100°. Izračunaj sve uglove deltoida.',hint:'100° + x + 2x + 2x = 360°!',steps:['5x = 260° ⇒ x = 52° (∠C = 52°).','∠B = ∠D = 104°.'],answer:'100°, 104°, 52° i 104°.'},
      {level:'advanced',prompt:'Dijagonala BD deltoida ABCD (osa AC) ima dužinu 10 cm, a ugao ∠BAD = 60°. Ako je obim deltoida 44 cm, odredi dužine svih stranica.',hint:'△ABD je jednakokraki sa 60° ⇒ jednakostranični ⇒ AB = AD = BD = 10 cm!',steps:['AB = AD = 10 cm.','CB = CD = (44 − 20) : 2 = 12 cm.'],answer:'10 cm, 10 cm, 12 cm i 12 cm.'}
    ]
  },

  'g6-osna-centralna-simetrija':{
    richMode:true,
    svg:SVGS['g6-osna-centralna-simetrija'],
    summary:'Osna i centralna simetrija su izometrije — preslikavanja koja čuvaju dužine duži, veličine uglova i oblik figura, a u koordinatnom sistemu lako menjaju predznake koordinata!',
    realLife:'Odraz u ogledalu je osna simetrija (leva ruka postaje desna), a karta za igranje (npr. dama ili kralj) koja izgleda isto kad je okreneš naopako za 180° ima centralnu simetriju!',
    goals:[
      'Da konstruišeš osno i centralno simetričnu sliku tačke, duži i trougla',
      'Da znaš broj osa simetrije i postojanje centra simetrije za sve vrste trouglova i četvorouglova',
      'Da momentalno odrediš koordinate slike tačke A(x, y) u odnosu na x-osu, y-osu i početak O(0, 0)'
    ],
    keyIdea:'Osna simetrija (preklapanje preko prave s) menja orijentaciju figure, a centralna simetrija (okretanje za 180° oko tačke O) čuva orijentaciju. Obe čuvaju sve dužine i uglove!',
    formula:'Sx: (x, y) → (x, −y)   |   Sy: (x, y) → (−x, y)   |   SO: (x, y) → (−x, −y)',
    keyFacts:[
      'Osna simetrija u odnosu na x-osu: x OSTAJE ISTO, a y menja znak → A′(x, −y)!',
      'Osna simetrija u odnosu na y-osu: y OSTAJE ISTO, a x menja znak → A′(−x, y)!',
      'Centralna simetrija u odnosu na početak O(0, 0): OBE koordinate menjaju znak → A′(−x, −y)!',
      'Broj osa simetrije: jednakostranični △ (3), kvadrat (4), pravougaonik (2), romb (2), jednakokraki trapez (1), deltoid (1), opšti paralelogram (0, ali IMA centar simetrije!).'
    ],
    visualTitle:'Tri zlatna pravila simetrije u koordinatnom sistemu',
    visualLead:'Pazi koja koordinata ostaje ista, a koja menja znak:',
    cases:[
      {label:'Simetrija u odnosu na x-osu',rule:'Ona osa preko koje preslikavaš (x) ostaje ISTA; druga (y) menja znak!',example:'A(3, −4) → A₁(3, 4)'},
      {label:'Simetrija u odnosu na y-osu',rule:'y ostaje ISTO; x menja znak!',example:'A(3, −4) → A₂(−3, −4)'},
      {label:'Centralna oko O(0, 0)',rule:'OBE koordinate menjaju znak (okret za 180°)!',example:'A(3, −4) → A₃(−3, 4)'},
      {label:'Ose vs Centar',rule:'Paralelogram ima centar O (nema osu); jednakokraki trapez ima osu (nema centar)!',example:'Kvadrat ima 4 ose I centar simetrije!'}
    ],
    strategy:[
      'Zapamti mnemoniku: „Kroz KOJU osu prelaziš, TA koordinata ostaje ista!“ (x-osa → x isto; y-osa → y isto; tačka O → obe se menjaju!).',
      'Za crtanje osne slike spusti normalu iz svakog temena na osu s i prenesi isto rastojanje sa druge strane.',
      'Za crtanje centralne slike povuci pravu kroz teme i centar O i prenesi isto rastojanje sa suprotne strane od O.',
      'Da bi preslikao ceo trougao ili četvorougao, dovoljno je preslikati njegova TEMENA i spojiti ih!'
    ],
    checkTip:'Brza provera centralne simetrije: sredina između tačke A(x, y) i njene slike A′(−x, −y) je uvek tačno O(0, 0) jer je (x + (−x))/2 = 0!',
    pitfall:'Najčešća greška: učenici misle da opšti paralelogram ima 2 ose simetrije (po dijagonalama)! Pokušaj da presaviješ papirni paralelogram po dijagonali — temena se NE poklapaju!',
    wrongRight:[
      {wrong:'Slika tačke A(2, −5) u odnosu na x-osu je (−2, −5).',right:'Slika u odnosu na x-osu je (2, 5)!',why:'Kod x-ose x ostaje isto (2), a menja se znak od y (−5 → +5)!'},
      {wrong:'Paralelogram je osno simetrična figura.',right:'Opšti paralelogram NIJE osno simetričan — on je CENTRALNO simetričan!',why:'Tek pravougaonik, romb i kvadrat imaju ose simetrije.'}
    ],
    quickChecks:[
      {q:'Koja je slika tačke P(−4, 3) pri centralnoj simetriji u odnosu na O(0, 0)?',a:'P′(4, −3) (obe koordinate menjaju znak).'},
      {q:'Koliko osa simetrije ima romb (koji nije kvadrat), a koliko kvadrat?',a:'Romb ima 2 ose simetrije (svoje dijagonale), a kvadrat 4.'}
    ],
    remember:'x-osa čuva x → (x, −y); y-osa čuva y → (−x, y); centralna oko O menja oba → (−x, −y)!',
    examples:[
      {
        title:'Sve tri simetrične slike tačke (Osnovni)',
        statement:'Data je tačka A(−3, 5). Odredi koordinate njene slike: a) u odnosu na x-osu; b) u odnosu na y-osu; c) centralno simetrične u odnosu na O(0, 0).',
        steps:[
          'a) x-osa čuva x, menja y: A₁(−3, −5).',
          'b) y-osa čuva y, menja x: A₂(3, 5).',
          'c) O(0, 0) menja obe koordinate: A₃(3, −5).'
        ],
        answer:'a) (−3, −5);  b) (3, 5);  c) (3, −5).'
      },
      {
        title:'Dve uzastopne osne simetrije = centralna! (Srednji)',
        statement:'Tačka M(4, −2) preslika se prvo u odnosu na x-osu u tačku M₁, a zatim se M₁ preslika u odnosu na y-osu u tačku M₂. Odredi M₁ i M₂ i objasni kakva je veza između M i M₂.',
        steps:[
          'M(4, −2) → (x-osa) → M₁(4, 2).',
          'M₁(4, 2) → (y-osa) → M₂(−4, 2).',
          'Primeti da su obe koordinate tačke M(4, −2) promenile znak u M₂(−4, 2) ⇒ to je CENTRALNA simetrija u odnosu na O(0, 0)!'
        ],
        answer:'M₁(4, 2), M₂(−4, 2) — centralno simetrična tački M u odnosu na O.'
      },
      {
        title:'Centralna simetrija u odnosu na proizvoljnu tačku S (Napredni)',
        statement:'Odredi sliku tačke A(1, 4) pri centralnoj simetriji u odnosu na centar S(3, 2).',
        steps:[
          'Centar S(3, 2) je središte duži AA′, pa za svaku koordinatu važi: x_S = (x_A + x′)/2 i y_S = (y_A + y′)/2.',
          '3 = (1 + x′)/2 ⇒ 1 + x′ = 6 ⇒ x′ = 5.',
          '2 = (4 + y′)/2 ⇒ 4 + y′ = 4 ⇒ y′ = 0. Provera pomeraja: od 1 do 3 je +2 → još +2 je 5; od 4 do 2 je −2 → još −2 je 0 ✓.'
        ],
        answer:'A′(5, 0).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Za tačku B(5, −3) odredi slike u odnosu na: a) x-osu;  b) y-osu;  c) koordinatni početak O(0, 0).',hint:'x-osa → (x, −y), y-osa → (−x, y), O → (−x, −y).',steps:['a) (5, 3);  b) (−5, −3);  c) (−5, 3).'],answer:'a) (5, 3);  b) (−5, −3);  c) (−5, 3).'},
      {level:'basic',prompt:'Navedi broj osa simetrije za: a) kvadrat;  b) pravougaonik;  c) jednakokraki trapez;  d) opšti paralelogram.',hint:'Seti se savijanja papira!',steps:['a) 4;  b) 2;  c) 1;  d) 0.'],answer:'a) 4;  b) 2;  c) 1;  d) 0.'},
      {level:'medium',prompt:'Tačka A(a, −6) i tačka B(4, b) simetrične su u odnosu na y-osu. Odredi brojeve a i b.',hint:'Kod y-ose y ostaje isto, a x su suprotni brojevi!',steps:['a = −4,  b = −6.'],answer:'a = −4,  b = −6.'},
      {level:'medium',prompt:'Tačke P(−2, 7) i Q(x, y) su centralno simetrične u odnosu na O(0, 0). Odredi koordinate tačke Q i izračunaj x + y.',hint:'Centralna oko O menja oba znaka.',steps:['Q(2, −7) ⇒ x + y = 2 + (−7) = −5.'],answer:'Q(2, −7);  x + y = −5.'},
      {level:'advanced',prompt:'Odredi sliku tačke A(−2, 3) pri centralnoj simetriji u odnosu na tačku S(1, −1).',hint:'Od A do S pomeraj je (+3, −4) — ponovi isti pomeraj od S!',steps:['x′ = 1 + 3 = 4;  y′ = −1 − 4 = −5 ⇒ A′(4, −5).'],answer:'A′(4, −5).'},
      {level:'advanced',prompt:'Temena trougla su A(1, 2), B(4, 2) i C(1, 6). Odredi temena slike △A₁B₁C₁ pri simetriji u odnosu na x-osu i obim slike.',hint:'Simetrija je izometrija — čuva sve dužine! AB = 3, AC = 4, BC = 5.',steps:['A₁(1, −2), B₁(4, −2), C₁(1, −6).','Obim je isti kao kod △ABC: 3 + 4 + 5 = 12.'],answer:'A₁(1, −2), B₁(4, −2), C₁(1, −6); O = 12.'}
    ]
  },

  'g6-vektori-translacija':{
    richMode:true,
    svg:SVGS['g6-vektori-translacija'],
    summary:'Vektor je usmerena duž određena pravcem, smerom i intenzitetom (dužinom) — a translacija pomera svaku tačku figure za isti vektor v(vx, vy) bez okretanja!',
    realLife:'Kad pomeraš figuru na ekranu, kad vetar nosi avion određenom brzinom i pravcem, ili kad se lift kreće nagore za 12 m — svako takvo pomeranje opisuje upravo vektor i translacija!',
    goals:[
      'Da razlikuješ pravac, smer i intenzitet vektora i prepoznaješ jednake, suprotne i kolinearne vektore',
      'Da odrediš koordinate slike tačke A(x, y) pri translaciji za vektor v(vx, vy)',
      'Da primeniš pravilo nadovezivanja za zbir vektora AB + BC = AC'
    ],
    keyIdea:'Dva vektora su JEDNAKA ako imaju isti pravac (paralelni su), isti smer i isti intenzitet — bez obzira odakle kreću! Translacija za v(vx, vy) dodaje vx na prvu, a vy na drugu koordinatu: A₁(x + vx, y + vy)!',
    formula:'A(x, y) → A₁(x + vx, y + vy)   |   AB + BC = AC   |   BA = −AB',
    keyFacts:[
      'Vektor je potpuno određen sa 3 elementa: PRAVAC (prava kojoj pripada), SMER (strelica) i INTENZITET (dužina |AB|).',
      'U paralelogramu ABCD naspramne stranice daju jednake vektore: AB = DC i AD = BC (ali CD = −AB je suprotan!).',
      'Translacija je izometrija koja čuva dužine, uglove I orijentaciju figure.',
      'Pravilo nadovezivanja (trougla): gde se prvi vektor završava, tu počinje drugi → AB + BC = AC!'
    ],
    visualTitle:'Četiri osnovna pojma vektora i translacije',
    visualLead:'Jednostavna pravila bez zabune:',
    cases:[
      {label:'Jednaki vektori',rule:'Isti pravac (∥), isti smer i ista dužina!',example:'U paralelogramu ABCD: AB = DC, AD = BC'},
      {label:'Suprotni vektori',rule:'Isti pravac i dužina, ali SUPROTAN smer (zbir je 0-vektor).',example:'BA = −AB   ·   AB + BA = 0'},
      {label:'Translacija tačke',rule:'Na x dodaj vx (desno +, levo −), na y dodaj vy (gore +, dole −).',example:'A(−2, 3) + v(5, −4) = A₁(3, −1)'},
      {label:'Vektor iz 2 tačke',rule:'Od koordinata KRAJA oduzmi koordinate POČETKA: v = (x₂ − x₁, y₂ − y₁)!',example:'A(1, 3) → B(5, 1) ⇒ v = (4, −2)'}
    ],
    strategy:[
      'Kod jednakosti vektora u paralelogramu ili rombu OBAVEZNO gledaj redosled slova (smer strelice!): AB = DC (NE CD!).',
      'Za translaciju samo saberi odgovarajuće koordinate: x₁ = x + vx, y₁ = y + vy.',
      'Ako su poznati početna tačka A i slika A₁, vektor translacije je v = (x₁ − x, y₁ − y).',
      'Ako je poznata slika A₁ i vektor v, a traži se original A — ODUZMI vektor: A(x₁ − vx, y₁ − vy)!'
    ],
    checkTip:'Pazi na smer! U paralelogramu ABCD (temena redom u krug A→B→C→D) vektor od A ka B ide udesno, a od C ka D ide ulevo ⇒ zato je AB = DC, a AB = −CD!',
    pitfall:'Najčešća greška: učenici pišu AB = CD u paralelogramu ABCD (zaborave da su strelice A→B i C→D suprotnog smera!), ili kod traženja originala iz slike dodaju vektor umesto da ga oduzmu.',
    wrongRight:[
      {wrong:'U paralelogramu ABCD je AB = CD.',right:'AB = DC (isti smer!), a CD = −AB (suprotan smer!).',why:'Temena se čitaju redom u krug: od A ka B je udesno, od D ka C je takođe udesno.'},
      {wrong:'Za A(2, 5) i B(−1, 3), vektor AB je (2 − (−1), 5 − 3) = (3, 2).',right:'Vektor AB = KRAJ − POČETAK = (−1 − 2, 3 − 5) = (−3, −2)!',why:'Od 2 do −1 ideš 3 ulevo (−3), od 5 do 3 ideš 2 nadole (−2).'}
    ],
    quickChecks:[
      {q:'Tačka A(−3, 4) translira se za vektor v(5, −6). Koja je slika A₁?',a:'A₁(−3 + 5, 4 − 6) = A₁(2, −2).'},
      {q:'Čemu je jednak zbir vektora AB + BC + CD?',a:'Po pravilu nadovezivanja: AD!'}
    ],
    remember:'Vektor = pravac + smer + intenzitet; translacija = sabiranje koordinata; AB = kraj B − početak A!',
    examples:[
      {
        title:'Translacija tačke za dati vektor (Osnovni)',
        statement:'Tačka A(−4, 2) translira se za vektor v(7, −5). Odredi koordinate slike A₁.',
        steps:[
          'Na x-koordinatu dodamo vx = 7: x₁ = −4 + 7 = 3.',
          'Na y-koordinatu dodamo vy = −5: y₁ = 2 + (−5) = −3.',
          'Slika je A₁(3, −3).'
        ],
        answer:'A₁(3, −3).'
      },
      {
        title:'Određivanje vektora translacije i slike druge tačke (Srednji)',
        statement:'Translacija preslikava tačku A(2, −1) u tačku A₁(−3, 4). Odredi vektor te translacije i sliku tačke B(5, −2) pri istoj translaciji.',
        steps:[
          'Vektor translacije: vx = −3 − 2 = −5, vy = 4 − (−1) = 5 ⇒ v(−5, 5).',
          'Slika tačke B(5, −2): B₁(5 + (−5), −2 + 5) = B₁(0, 3).'
        ],
        answer:'v(−5, 5);  B₁(0, 3).'
      },
      {
        title:'Četvrto teme paralelograma pomoću vektora (Napredni)',
        statement:'Tri uzastopna temena paralelograma ABCD su A(1, 2), B(6, 2) i C(8, 5). Odredi koordinate četvrtog temena D pomoću jednakih vektora.',
        steps:[
          'U paralelogramu ABCD važi jednakost vektora AD = BC (ili BA = CD).',
          'Izračunamo vektor BC: vx = 8 − 6 = 2, vy = 5 − 2 = 3 ⇒ BC = (2, 3).',
          'Pošto je AD = BC = (2, 3), dodamo vektor (2, 3) na tačku A(1, 2): D(1 + 2, 2 + 3) = D(3, 5)!'
        ],
        answer:'D(3, 5).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Tačka P(3, −2) translira se za vektor v(−4, 6). Odredi koordinate tačke P₁.',hint:'Saberi koordinate: (3 − 4, −2 + 6).',steps:['P₁(−1, 4).'],answer:'P₁(−1, 4).' },
      {level:'basic',prompt:'U paralelogramu ABCD (temena redom u krug) napiši vektor jednak vektoru: a) AB;  b) DA;  c) suprotan od BC.',hint:'Gledaj smer strelice na skici!',steps:['a) DC;  b) CB;  c) CB (ili DA).'],answer:'a) DC;  b) CB;  c) CB (ili DA).'},
      {level:'medium',prompt:'Translacija preslikava M(−1, 5) u M₁(3, 1). Odredi vektor v i sliku tačke N(−4, 2).',hint:'v = (3 − (−1), 1 − 5) = (4, −4).',steps:['v(4, −4).','N₁(−4 + 4, 2 − 4) = N₁(0, −2).'],answer:'v(4, −4);  N₁(0, −2).'},
      {level:'medium',prompt:'Ako je slika tačke A pri translaciji za vektor v(−3, 5) tačka A₁(2, 1), odredi koordinate početne tačke A.',hint:'Od slike ODUZMI vektor: A(2 − (−3), 1 − 5)!',steps:['x = 2 + 3 = 5,  y = 1 − 5 = −4 ⇒ A(5, −4).'],answer:'A(5, −4).'},
      {level:'advanced',prompt:'Pojednostavi zbir vektora: AB + BC + CD + DA.',hint:'Pravilo nadovezivanja zatvara pun krug od A do A!',steps:['AB + BC = AC; AC + CD = AD; AD + DA = AA = 0 (nula-vektor).'],answer:'0 (nula-vektor).'},
      {level:'advanced',prompt:'Tri temena paralelograma ABCD su A(−2, 1), B(3, 1) i C(5, 4). Odredi koordinate temena D.',hint:'AD = BC = (5 − 3, 4 − 1) = (2, 3).',steps:['D(−2 + 2, 1 + 3) = D(0, 4).'],answer:'D(0, 4).'}
    ]
  },

  'g6-konstrukcije-cetvorouglova':{
    richMode:true,
    svg:SVGS['g6-konstrukcije-cetvorouglova'],
    summary:'Svaku konstrukciju četvorougla lenjirom i šestarom svodimo na konstrukciju JEDNOG pomoćnog trougla — najpre konstruišemo 3 temena, a četvrto teme dobijamo presekom kružnica ili paralela!',
    realLife:'Majstori stolari i tehnički crtači ne crtaju četvorougao „od oka“ — uvek ga razlože na trouglove (dijagonalom ili paralelom kraku) da bi svaki ugao i dužina bili savršeno tačni!',
    goals:[
      'Da konstruišeš paralelogram kad su date stranice i ugao (a, b, α) ili stranice i dijagonala (a, b, d₁)',
      'Da konstruišeš romb iz dve dijagonale (d₁, d₂) ili stranice i ugla (a, α), kao i pravougaonik i kvadrat',
      'Da primeniš zlatni trik za konstrukciju trapeza (a, b, c, d): povlačenje paralele kraku dobija pomoćni trougao (a − b, c, d)!'
    ],
    keyIdea:'Za opšti paralelogram dovoljna su 3 elementa (npr. a, b, α ili a, b, d₁), za romb samo 2 (d₁, d₂ ili a, α), za pravougaonik 2 (a, b ili a, d), a za opšti trapez 4 (a, b, c, d)!',
    formula:'Paralelogram: 3 el.   |   Romb / Pravougaonik: 2 el.   |   Kvadrat: 1 el.   |   Trapez: 4 el.',
    keyFacts:[
      'Paralelogram iz a, b, d₁: najpre konstruišemo △ABD po SSS (stranice a, b, d₁), zatim presek k(B, b) i k(D, a) daje teme C! Diskusija: |a − b| < d₁ < a + b.',
      'Romb iz d₁ i d₂: naneseš AC = d₁, konstruišeš simetralu (normalu kroz središte O), pa na njoj levo i desno naneseš po d₂/2 da dobiješ B i D!',
      'Pravougaonik iz a i d: konstruišemo pravougli △ABC (kateta a, hipotenuza d), pa iz A lukom r = BC i iz C lukom r = a dobijemo D! Diskusija: a < d.',
      'Trapez iz a, b, c, d: povlačenjem CE ∥ AD dobijamo pomoćni △EBC sa stranicama (a − b), c i d (SSS)! Diskusija: |c − d| < a − b < c + d!'
    ],
    visualTitle:'Četiri glavne konstrukcije četvorouglova',
    visualLead:'Svaka se svodi na jedan poznat trougao:',
    cases:[
      {label:'Paralelogram (a, b, d₁)',rule:'Prvo △ABD (SSS: a, b, d₁), zatim C = k(B, b) ∩ k(D, a).',example:'Diskusija: |a − b| < d₁ < a + b'},
      {label:'Romb (d₁, d₂)',rule:'AC = d₁, simetrala kroz O, pa OB = OD = d₂/2!',example:'Uvek ima rešenje za svako d₁ > 0, d₂ > 0!'},
      {label:'Pravougaonik (a, d)',rule:'Prav ugao kod B, AB = a, luk k(A, d) daje C, pa D.',example:'Diskusija: a < d (stranica < dijagonala)'},
      {label:'Trapez (a, b, c, d)',rule:'Prvo △EBC (SSS: a − b, c, d), produži BE za b do A, pa D = k(A, d) ∩ k(C, b)!',example:'Diskusija: |c − d| < a − b < c + d'}
    ],
    strategy:[
      'Uvek započni skicom (Analizom) i oboji pomoćni trougao koji ima sve 3 poznate mere.',
      'Kod trapeza se odmah seti paralele kraku CE ∥ AD — ona razdvaja trapez na paralelogram AECD i pomoćni trougao △EBC!',
      'Kod romba sa dijagonalama seti se da su dijagonale normalne i polove se — to je najlakša konstrukcija od svih!',
      'Uvek napiši DISKUSIJU (uslov kada zadatak ima rešenje) — to je obavezan deo za pun broj poena!'
    ],
    checkTip:'U konstrukciji trapeza sa osnovicama a = 9 cm, b = 4 cm i kracima c = 4 cm, d = 3 cm: proveri △EBC sa stranicama a − b = 5, c = 4, d = 3 → 3 + 4 = 7 > 5 ✓ (trougao postoji, dakle i trapez postoji!).',
    pitfall:'Kod diskusije trapeza (a, b, c, d) učenici često provere c + d > a umesto c + d > a − b! Kraci moraju preći RAZLIKU osnovica (a − b), ne celu osnovicu a!',
    wrongRight:[
      {wrong:'Trapez sa a = 10, b = 6, c = 3, d = 3 ne postoji jer 3 + 3 < 10.',right:'POSTOJI! Jer je razlika osnovica a − b = 4, a 3 + 3 = 6 > 4 ✓!',why:'Pomoćni trougao ima stranice (a − b), c i d, pa je uslov |c − d| < a − b < c + d!'},
      {wrong:'Paralelogram sa a = 6 cm, b = 4 cm, d₁ = 11 cm može da se konstruiše.',right:'NE MOŽE! Jer u △ABD važi 6 + 4 = 10 < 11.',why:'Dijagonala paralelograma mora biti strogo kraća od zbira susednih stranica (d₁ < a + b).'}
    ],
    quickChecks:[
      {q:'Koliko nezavisnih elemenata je dovoljno za konstrukciju kvadrata, a koliko za romb?',a:'Za kvadrat je dovoljan 1 element (stranica a ili dijagonala d), a za romb 2 elementa (npr. d₁ i d₂, ili a i α).'},
      {q:'Da li postoji paralelogram sa stranicama 5 cm i 8 cm i dijagonalom 13 cm?',a:'Ne, jer je 5 + 8 = 13 (mora biti d₁ < 5 + 8 = 13!).'}
    ],
    remember:'Svaki četvorougao konstruišeš tako što najpre konstruišeš njegov ključni pomoćni trougao!',
    examples:[
      {
        title:'Konstrukcija romba iz dve dijagonale (Osnovni)',
        statement:'Opiši konstrukciju i diskusiju romba ABCD čije su dijagonale d₁ = 8 cm i d₂ = 6 cm.',
        steps:[
          '1. Analiza: dijagonale romba su normalne (d₁ ⊥ d₂) i polove se u tački O (AO = OC = 4 cm, BO = OD = 3 cm).',
          '2. Konstrukcija: nanesemo AC = 8 cm; konstruišemo simetralu s duži AC (seče AC pod 90° u tački O); iz O lukom poluprečnika d₂/2 = 3 cm presečemo s u tačkama B i D; spojimo A–B–C–D.',
          '3. Diskusija: za svake pozitivne d₁ i d₂ konstrukcija ima jedinstveno rešenje.'
        ],
        answer:'Konstrukcija preko simetrale AC i poludijagonale 3 cm; uvek jedinstveno rešenje.'
      },
      {
        title:'Konstrukcija paralelograma iz stranica i dijagonale (Srednji)',
        statement:'Opiši konstrukciju i diskusiju paralelograma ABCD ako je a = 6 cm, b = 4 cm i dijagonala d₁ = BD = 5 cm.',
        steps:[
          '1. Analiza: trougao △ABD ima sve tri poznate stranice (AB = 6, AD = 4, BD = 5) — stav SSS.',
          '2. Konstrukcija: konstruišemo △ABD po SSS; zatim iz B opišemo luk k₁(B, 4 cm) i iz D luk k₂(D, 6 cm); njihov presek sa odgovarajuće strane prave BD je teme C.',
          '3. Diskusija: |6 − 4| < 5 < 6 + 4 (2 < 5 < 10 ✓) ⇒ postoji jedinstveno rešenje.'
        ],
        answer:'△ABD (SSS) + presek lukova k(B, 4) i k(D, 6) daje C; uslov 2 < 5 < 10 ✓.'
      },
      {
        title:'Konstrukcija trapeza iz sve četiri stranice (Napredni)',
        statement:'Opiši konstrukciju i diskusiju trapeza ABCD (AB ∥ CD) ako je a = 8 cm, b = 3 cm, c = 4 cm i d = 3 cm.',
        steps:[
          '1. Analiza: povučemo CE ∥ AD (E ∈ AB). Tada je AECD paralelogram (AE = 3 cm, CE = d = 3 cm), a u pomoćnom △EBC znamo sve tri stranice: EB = a − b = 5 cm, BC = 4 cm, EC = 3 cm!',
          '2. Konstrukcija: konstruišemo △EBC po SSS (5, 4, 3 cm); produžimo BE iza E za dužinu b = 3 cm i dobijemo teme A; na kraju teme D dobijemo kao presek k(A, 3 cm) i k(C, 3 cm).',
          '3. Diskusija: |4 − 3| < 8 − 3 < 4 + 3 (1 < 5 < 7 ✓) ⇒ postoji jedinstveno rešenje.'
        ],
        answer:'Pomoćni △EBC (5, 4, 3 cm) po SSS → produženje do A → presek lukova daje D; 1 < 5 < 7 ✓.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Ispitaj da li postoji paralelogram sa stranicama a = 7 cm, b = 5 cm i dijagonalom: a) d₁ = 10 cm;  b) d₁ = 12 cm;  c) d₁ = 2 cm.',hint:'Uslov je |a − b| < d₁ < a + b (tj. 2 < d₁ < 12).',steps:['a) 2 < 10 < 12 ⇒ DA.','b) 12 nije < 12 ⇒ NE.','c) 2 nije > 2 ⇒ NE.'],answer:'a) DA;  b) NE;  c) NE.'},
      {level:'basic',prompt:'Konstruiši u svesci romb čije su dijagonale d₁ = 6 cm i d₂ = 4 cm (lenjirom i šestarom).',hint:'AC = 6 cm, simetrala kroz O, pa po 2 cm gore i dole za B i D.',steps:['Simetrala deli AC na 3+3 cm pod 90°, a na njoj nanosimo 2+2 cm.'],answer:'Jedinstven romb sa dijagonalama 6 cm i 4 cm.'},
      {level:'medium',prompt:'Konstruiši pravougaonik ABCD kome je stranica a = 6 cm i dijagonala d = 8 cm; napiši diskusiju.',hint:'Prav ugao kod B, AB = 6 cm, luk k(A, 8 cm) seče normalu u C.',steps:['Diskusija: rešenje postoji ako i samo ako je a < d (ovde 6 < 8 ✓).'],answer:'Pravougli △ABC + teme D; uslov a < d (6 < 8 ✓).'},
      {level:'medium',prompt:'Opiši konstrukciju paralelograma ABCD ako je a = 6 cm, b = 4 cm i ugao α = 60° (šestarom!).',hint:'Nanesi AB = 6 cm, šestarom 60° kod A, nanesi AD = 4 cm, pa C = k(B, 4) ∩ k(D, 6).',steps:['△ABD po SUS (6, 4, 60°), zatim presek lukova daje C. Diskusija: 0° < 60° < 180° ✓.'],answer:'SUS za △ABD (60° šestarom) + lukovi za C.'},
      {level:'advanced',prompt:'Ispitaj diskusiju za konstrukciju trapeza sa a = 11 cm, b = 5 cm, c = 4 cm, d = 3 cm. Da li trapez postoji?',hint:'Pomoćni trougao ima stranice a − b = 6 cm, c = 4 cm i d = 3 cm!',steps:['Provera: |4 − 3| < 6 < 4 + 3 ⇒ 1 < 6 < 7 ✓ ⇒ trapez POSTOJI (jedinstveno rešenje).'],answer:'DA, trapez postoji (1 < 6 < 7).'},
      {level:'advanced',prompt:'Opiši konstrukciju kvadrata ABCD ako je zadata samo njegova dijagonala d = 6 cm.',hint:'Kvadrat je romb sa jednakim normalnim dijagonalama d₁ = d₂ = 6 cm!',steps:['Nanesemo AC = 6 cm, konstruišemo simetralu s kroz O i nanesemo OB = OD = 3 cm.','Spojimo A–B–C–D. Za svako d > 0 postoji jedinstven kvadrat.'],answer:'Simetrala dijagonale AC = 6 cm + poludijagonale OB = OD = 3 cm.'}
    ]
  }
});

const items=[
  ['g6-cetvorougao-uglovi',null,L('Četvorougao, dijagonale i zbir uglova','Четвороугао, дијагонале и збир углова')],
  ['g6-paralelogram-osobine',null,L('Paralelogram i njegove osobine','Паралелограм и његове особине')],
  ['g6-pravougaonik-romb-kvadrat',null,L('Pravougaonik, romb i kvadrat','Правоугаоник, ромб и квадрат')],
  ['g6-trapez-srednja-linija',null,L('Trapez i srednja linija trapeza','Трапез и средња линија трапеза')],
  ['g6-deltoid',null,L('Deltoid','Делтоид')],
  ['g6-osna-centralna-simetrija',null,L('Osna i centralna simetrija','Осна и централна симетрија')],
  ['g6-vektori-translacija',null,L('Vektori i translacija','Вектори и транслација')],
  ['g6-konstrukcije-cetvorouglova',null,L('Konstrukcije četvorouglova (lenjir i šestar)','Конструкције четвороуглова (лењир и шестар)')],
  ['g6-priprema-pismeni-3',null,L('Priprema za 3. pismeni zadatak','Припрема за 3. писмени задатак'),'practice'],
  ['g6-test-cetvorougao',null,L('Završni test — Četvorougao i preslikavanja','Завршни тест — Четвороугао и пресликавања'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Četvorougao i preslikavanja (Grupa A i B · 100 poena · A4 štampa).','Прави школски писмени тест из области Четвороугао и пресликавања (Група А и Б · 100 поена · А4 штампа).')
      : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G6.registerAreaModule('cetvorougao',{items,lessons});

/* Registracija lekcija u globalnoj pretrazi */
if(window.MatematikONSearch?.registerItems){
  window.MatematikONSearch.registerItems(
    items.map(([id,,title,kind])=>({
      id,
      url:`/lekcija.html?razred=6&id=${id}`,
      area:'razred6',
      kind:kind==='test'?'test':'lesson',
      t:L(`6. razred: ${title[0]}`,`6. разред: ${title[1]}`),
      k:`6 razred sesti cetvorougao paralelogram romb kvadrat trapez deltoid simetrija vektori translacija ${title[0].toLowerCase()}`
    }))
  );
}
})();
