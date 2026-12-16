(function(){
const H=window.MatematikONWorkbookHelpers;
const G6=window.MatematikONG6Catalog;
if(!H||!G6)return;
const L=(lat,cyrl)=>[lat,cyrl];
const R=H.register;

/* Pomoćni SVG generatori za 6 lekcija oblasti Koordinate, proporcionalnost i procenti — Light/Dark i PNG/PPTX spremni */
function svgBase(inner,aria){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-label="${aria}"><rect width="480" height="300" rx="18" fill="var(--ppt-svg-bg)"/><rect x="14" y="14" width="452" height="272" rx="14" fill="var(--ppt-svg-card)" stroke="#c7bdf2" stroke-width="1.5"/>${inner}</svg>`;
}

const SVGS={
  'g6-koordinatni-sistem':s=>svgBase(`
    <line x1="60" y1="142" x2="420" y2="142" stroke="var(--ppt-svg-ink)" stroke-width="2.2"/>
    <line x1="240" y1="36" x2="240" y2="246" stroke="var(--ppt-svg-ink)" stroke-width="2.2"/>
    <text x="412" y="132" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">x</text>
    <text x="250" y="48" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">y</text>
    <text x="336" y="76" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">I  (+, +)</text>
    <text x="144" y="76" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">II  (−, +)</text>
    <text x="144" y="212" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">III  (−, −)</text>
    <text x="336" y="212" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#d97706">IV  (+, −)</text>
    <line x1="312" y1="142" x2="312" y2="94" stroke="#0d6e7a" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="240" y1="94" x2="312" y2="94" stroke="#0d6e7a" stroke-width="1.8" stroke-dasharray="4 3"/>
    <circle cx="312" cy="94" r="6" fill="#0d6e7a" stroke="#fff" stroke-width="2"/>
    <text x="322" y="92" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">A(3, 2)</text>
    <circle cx="168" cy="186" r="6" fill="#e11d48" stroke="#fff" stroke-width="2"/>
    <text x="110" y="182" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">B(−3, −2)</text>
    <text x="240" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='cyrl'?'Прво x (лево/десно), па y (доле/горе)!':'Prvo x (levo/desno), pa y (dole/gore)!'}</text>
  `,'Pravougli koordinatni sistem'),

  'g6-razmera-proporcija':s=>svgBase(`
    <rect x="46" y="54" width="388" height="74" rx="12" fill="rgba(85,40,201,0.1)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="240" y="102" text-anchor="middle" font-family="Manrope,sans-serif" font-size="26" font-weight="800" fill="var(--ppt-svg-ink)">a  :  b  =  c  :  d</text>
    <path d="M 148 112 Q 240 164 332 112" fill="none" stroke="#e11d48" stroke-width="2.6"/>
    <path d="M 200 74 Q 240 42 280 74" fill="none" stroke="#0d6e7a" stroke-width="2.6"/>
    <text x="240" y="160" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">${s==='cyrl'?'Спољашњи чланови: a · d':'Spoljašnji članovi: a · d'}</text>
    <text x="240" y="198" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#0d6e7a">a · d  =  b · c</text>
    <text x="240" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">${s==='cyrl'?'Унутрашњи чланови: b · c;  Размера на карти 1 : R':'Unutrašnji članovi: b · c;  Razmera na karti 1 : R'}</text>
    <text x="240" y="262" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">3 : 4 = 15 : x   ⇒   3x = 60   ⇒   x = 20</text>
  `,'Razmera i proporcija'),

  'g6-direktna-proporcionalnost':s=>svgBase(`
    <line x1="74" y1="214" x2="416" y2="214" stroke="var(--ppt-svg-ink)" stroke-width="2.2"/>
    <line x1="112" y1="46" x2="112" y2="236" stroke="var(--ppt-svg-ink)" stroke-width="2.2"/>
    <line x1="112" y1="214" x2="368" y2="62" stroke="#059669" stroke-width="3.2"/>
    <circle cx="112" cy="214" r="5" fill="#e11d48"/>
    <circle cx="197" cy="163" r="5.5" fill="#059669" stroke="#fff" stroke-width="1.8"/>
    <circle cx="282" cy="113" r="5.5" fill="#059669" stroke="#fff" stroke-width="1.8"/>
    <circle cx="368" cy="62" r="5.5" fill="#059669" stroke="#fff" stroke-width="1.8"/>
    <text x="208" y="176" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">(1, k)</text>
    <text x="292" y="126" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">(2, 2k)</text>
    <text x="358" y="88" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">(3, 3k)</text>
    <text x="122" y="232" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">O(0,0)</text>
    <text x="410" y="206" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">x</text>
    <text x="122" y="56" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">y</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">y = k · x;   y / x = k = const   (↑ x ⇒ ↑ y)</text>
  `,'Direktna proporcionalnost'),

  'g6-obrnuta-proporcionalnost':s=>svgBase(`
    <line x1="74" y1="214" x2="416" y2="214" stroke="var(--ppt-svg-ink)" stroke-width="2.2"/>
    <line x1="112" y1="46" x2="112" y2="236" stroke="var(--ppt-svg-ink)" stroke-width="2.2"/>
    <path d="M 140 62 Q 176 156 260 182 T 396 200" fill="none" stroke="#e11d48" stroke-width="3.2"/>
    <circle cx="152" cy="94" r="5.5" fill="#e11d48" stroke="#fff" stroke-width="1.8"/>
    <circle cx="204" cy="154" r="5.5" fill="#e11d48" stroke="#fff" stroke-width="1.8"/>
    <circle cx="308" cy="188" r="5.5" fill="#e11d48" stroke="#fff" stroke-width="1.8"/>
    <text x="164" y="92" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">(2, 12)</text>
    <text x="216" y="150" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">(4, 6)</text>
    <text x="308" y="176" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">(8, 3)</text>
    <text x="304" y="96" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">2·12 = 4·6 = 8·3 = 24</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">x · y = k = const;   y = k / x   (↑ x ⇒ ↓ y)</text>
  `,'Obrnuta proporcionalnost'),

  'g6-procenti-primena':s=>svgBase(`
    <rect x="46" y="64" width="388" height="40" rx="10" fill="rgba(13,110,122,0.14)" stroke="#0d6e7a" stroke-width="2"/>
    <rect x="46" y="64" width="116" height="40" rx="10" fill="rgba(124,92,246,0.34)" stroke="#7c5cf6" stroke-width="2"/>
    <text x="104" y="89" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">30%</text>
    <text x="296" y="89" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">70%</text>
    <rect x="46" y="130" width="184" height="74" rx="12" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="1.6"/>
    <text x="138" y="158" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='cyrl'?'Поскупљење +p%':'Poskupljenje +p%'}</text>
    <text x="138" y="186" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">× (100 + p) / 100</text>
    <rect x="250" y="130" width="184" height="74" rx="12" fill="rgba(225,29,72,0.12)" stroke="#e11d48" stroke-width="1.6"/>
    <text x="342" y="158" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='cyrl'?'Попуст −p%':'Popust −p%'}</text>
    <text x="342" y="186" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">× (100 − p) / 100</text>
    <text x="240" y="258" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">1% = 1/100 · 25% = 1/4 · 50% = 1/2 · 75% = 3/4</text>
  `,'Procenti i primena'),

  'g6-tabele-dijagrami-podaci':s=>svgBase(`
    <rect x="52" y="148" width="30" height="62" rx="4" fill="#0d6e7a"/>
    <rect x="94" y="106" width="30" height="104" rx="4" fill="#5528c9"/>
    <rect x="136" y="76" width="30" height="134" rx="4" fill="#059669"/>
    <rect x="178" y="126" width="30" height="84" rx="4" fill="#d97706"/>
    <line x1="42" y1="210" x2="220" y2="210" stroke="var(--ppt-svg-ink)" stroke-width="2"/>
    <text x="131" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">${s==='cyrl'?'Стубичасти дијаграм':'Stubičasti dijagram'}</text>
    <circle cx="344" cy="136" r="68" fill="rgba(13,110,122,0.22)" stroke="#0d6e7a" stroke-width="2.4"/>
    <path d="M 344 136 L 344 68 A 68 68 0 0 1 412 136 Z" fill="rgba(85,40,201,0.45)" stroke="#5528c9" stroke-width="2"/>
    <path d="M 344 136 L 412 136 A 68 68 0 0 1 296 184 Z" fill="rgba(5,150,105,0.4)" stroke="#059669" stroke-width="2"/>
    <text x="374" y="114" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">25% (90°)</text>
    <text x="344" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='cyrl'?'Кружни: 1% = 3,6°':'Kružni: 1% = 3,6°'}</text>
    <text x="240" y="266" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='cyrl'?'Угао исечка: α = (p / 100) · 360°;  Просек = збир / број':'Ugao isečka: α = (p / 100) · 360°;  Prosek = zbir / broj'}</text>
  `,'Tabele i dijagrami')
};

window.MatematikONLessonVisuals=window.MatematikONLessonVisuals||{};
Object.assign(window.MatematikONLessonVisuals,SVGS);

R({
  /* ==================== 1. PRAVOUGLI KOORDINATNI SISTEM ==================== */
  'g6-koordinatni-sistem':{
    richMode:true,
    area:'Koordinate, proporcionalnost i procenti',
    title:'Pravougli koordinatni sistem (4 kvadranta)',
    summary:'Svaka tačka u ravni ima jedinstvenu „adresu“ A(x, y) — prvo čitamo x (apscisa, levo/desno), a zatim y (ordinata, dole/gore)!',
    analogy:'Zamisli lift u zgradi sa podzemnim garažama: prvo prošetaš do ulaza x (levo negativno, desno pozitivno), a zatim se liftom popneš ili spustiš na sprat y!',
    formula:'A(x, y)   |   I(+, +), II(−, +), III(−, −), IV(+, −)   |   na x-osi: (x, 0)   |   na y-osi: (0, y)',
    keyPoints:[
      'Koordinatni sistem čine dve normalne brojevne prave: horizontalna x-osa (apscisna) i vertikalna y-osa (ordinatna) koje se seku u koordinatnom početku O(0, 0).',
      'Ose dele ravan na 4 kvadranta koji se broje SUPROTNO OD KAZALJKE NA SATU: I (+, +), II (−, +), III (−, −), IV (+, −).',
      'Tačke na osama NE pripadaju nijednom kvadrantu: na x-osi je uvek y = 0, a na y-osi je uvek x = 0!',
      'Rastojanje tačke A(x, y) od x-ose je |y|, a od y-ose je |x|! Rastojanje dve tačke na istoj horizontali je |x₂ − x₁|, a na istoj vertikali |y₂ − y₁|.'
    ],
    cases:[
      {label:'4 kvadranta',rule:'I: x > 0, y > 0 · II: x < 0, y > 0 · III: x < 0, y < 0 · IV: x > 0, y < 0.',example:'A(3, −4) je u IV kvadrantu; B(−2, 5) je u II.'},
      {label:'Tačke na osama',rule:'(a, 0) leži na x-osi;  (0, b) leži na y-osi;  O(0, 0) na obe ose.',example:'P(−6, 0) ∈ x-osa;  Q(0, 4) ∈ y-osa'},
      {label:'Rastojanje od osa',rule:'d(A, x-osa) = |y|;  d(A, y-osa) = |x| (PAZI: obrnuto slovo!).',example:'Za A(−3, 5): od x-ose je 5, od y-ose je 3!'},
      {label:'Dužina stranice i P',rule:'Za A(x₁, y) i B(x₂, y): AB = |x₂ − x₁|. Površina pravougaonika/trougla čita se direktno!',example:'A(−2, 1), B(4, 1) ⇒ AB = |4 − (−2)| = 6'}
    ],
    tricks:[
      'Zapamti redosled po abecedi: prvo X, pa Y! (Baš kao što u zgradu prvo UĐEŠ horizontalno, pa tek onda IDEŠ LIFTOM vertikalno!)',
      'Za kvadrante nacrtaj slovo C: počinje gore-desno (I), ide gore-levo (II), dole-levo (III), dole-desno (IV)!',
      'Kad tražiš površinu △ABC gde je stranica AB horizontalna (isti y), njena dužina je |x_B − x_A|, a visina iz C je |y_C − y_A|!'
    ],
    pitfalls:[
      {wrong:'Tačke A(2, 5) i B(5, 2) su ista tačka.',right:'NE! (2, 5) ≠ (5, 2) — koordinate su UREĐENI par! Redosled menja položaj tačke!',why:'A je 2 desno i 5 gore, dok je B 5 desno i 2 gore.'},
      {wrong:'Tačka M(−4, 3) je udaljena 4 jedinice od x-ose.',right:'Od x-ose je udaljena |y| = 3 jedinice, a od y-ose |x| = 4 jedinice!',why:'Visina iznad x-ose je upravo y-koordinata.'}
    ],
    quickCheck:{
      q:'U kom kvadrantu leži tačka P(−5, −2) i koliko je udaljena od x-ose?',
      a:'Oba znaka su negativna ⇒ III kvadrant; rastojanje od x-ose je |y| = |−2| = 2!'
    },
    remember:'A(x, y): prvo x, pa y! Kvadranti I–IV idu suprotno kazaljci sata; rastojanje od x-ose je |y|, a od y-ose |x|!',
    examples:[
      {
        title:'Kvadranti i rastojanja od osa (Osnovni)',
        statement:'Za tačke A(4, −3), B(−5, 2), C(0, −6) i D(−2, −4) odredi položaj (kvadrant ili osu) i rastojanje tačke A od obe ose.',
        steps:[
          'A(4, −3) → (+, −) ⇒ IV kvadrant; B(−5, 2) → (−, +) ⇒ II kvadrant.',
          'C(0, −6) ima x = 0 ⇒ leži na negativnom delu y-ose; D(−2, −4) → (−, −) ⇒ III kvadrant.',
          'Rastojanje A(4, −3) od x-ose je |−3| = 3, a od y-ose je |4| = 4.'
        ],
        answer:'A∈IV, B∈II, C∈y-osa, D∈III; d(A, x)=3, d(A, y)=4.'
      },
      {
        title:'Pravougaonik u koordinatnom sistemu (Srednji)',
        statement:'Data su tri temena pravougaonika ABCD čije su stranice paralelne osama: A(−2, −1), B(5, −1) i C(5, 3). Odredi teme D, obim i površinu.',
        steps:[
          'Teme D ima x-koordinatu kao A (−2) i y-koordinatu kao C (3) ⇒ D(−2, 3).',
          'Stranice: a = AB = |5 − (−2)| = 7;  b = BC = |3 − (−1)| = 4.',
          'O = 2·(7 + 4) = 22;  P = 7 · 4 = 28.'
        ],
        answer:'D(−2, 3), O = 22, P = 28.'
      },
      {
        title:'Površina trougla sa horizontalnom stranicom (Napredni)',
        statement:'Izračunaj površinu trougla sa temenima A(−3, 2), B(5, 2) i C(1, −4).',
        steps:[
          'A i B imaju istu ordinatu y = 2, pa je stranica AB horizontalna dužine a = |5 − (−3)| = 8.',
          'Visina iz C(1, −4) na pravu y = 2 je vertikalno rastojanje h = |−4 − 2| = 6.',
          'P = (8 · 6) / 2 = 24.'
        ],
        answer:'P = 24.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi kvadrant ili osu za tačke: A(−3, 7), B(4, −1), C(−6, 0), D(−2, −5).',hint:'I(+,+), II(−,+), III(−,−), IV(+,−); nula znači osu.',steps:['A∈II, B∈IV, C∈x-osa, D∈III.'],answer:'A∈II, B∈IV, C∈x-osa, D∈III.'},
      {level:'basic',prompt:'Koliko je tačka M(−7, 4) udaljena od: a) x-ose;  b) y-ose?',hint:'Od x-ose je |y|, od y-ose je |x|.',steps:['a) |4| = 4;  b) |−7| = 7.'],answer:'a) 4;  b) 7.'},
      {level:'medium',prompt:'Tačke A(−4, 2), B(3, 2) i C(3, −3) su tri temena pravougaonika ABCD. Odredi koordinate temena D i površinu pravougaonika.',hint:'x_D = x_A, y_D = y_C; a = 7, b = 5.',steps:['D(−4, −3).','P = 7 · 5 = 35.'],answer:'D(−4, −3), P = 35.'},
      {level:'medium',prompt:'Za koje vrednosti broja m tačka T(m − 3, 5) leži na y-osi?',hint:'Tačka leži na y-osi ako i samo ako joj je x-koordinata jednaka 0!',steps:['m − 3 = 0 ⇒ m = 3.'],answer:'m = 3.'},
      {level:'advanced',prompt:'Izračunaj površinu trougla A(−2, −1), B(6, −1), C(2, 5).',hint:'AB = 8 (na pravoj y = −1), visina iz C je |5 − (−1)| = 6.',steps:['P = (8 · 6) / 2 = 24.'],answer:'P = 24.'},
      {level:'advanced',prompt:'Tačka P(a, b) leži u II kvadrantu. U kom kvadrantu leži tačka Q(−b, a)?',hint:'U II kvadrantu je a < 0 i b > 0 ⇒ −b < 0 i a < 0!',steps:['Obe koordinate tačke Q su negativne (−, −) ⇒ III kvadrant!'],answer:'U III kvadrantu.'}
    ]
  },

  /* ==================== 2. RAZMERA I PROPORCIJA ==================== */
  'g6-razmera-proporcija':{
    richMode:true,
    area:'Koordinate, proporcionalnost i procenti',
    title:'Razmera i proporcija',
    summary:'Proporcija je jednakost dve razmere (a : b = c : d) u kojoj uvek važi osnovno pravilo: proizvod spoljašnjih članova jednak je proizvodu unutrašnjih (a · d = b · c)!',
    analogy:'Recept za palačinke je čista proporcija: ako na 2 jaja ide 300 ml mleka, onda na 4 jaja ide 600 ml — razmera 2 : 300 = 4 : 600 čuva potpuno isti ukus!',
    formula:'a : b = c : d  ⇔  a · d = b · c   |   Razmera na karti: d_karta : d_priroda = 1 : R',
    keyPoints:[
      'Razmera dva broja a i b (b ≠ 0) je njihov količnik a : b = a / b. Razmera pokazuje koliko puta je prvi broj veći (ili manji) od drugog.',
      'Proporcija a : b = c : d je jednakost dve razmere. Članovi a i d su SPOLJAŠNJI, a b i c su UNUTRAŠNJI članovi.',
      'Osnovno svojstvo proporcije: a · d = b · c! Time svaku proporciju sa nepoznatom x odmah pretvaraš u jednostavnu jednačinu.',
      'Podela broja S u razmeri m : n : p: zapiši delove kao m·k, n·k, p·k, reši (m + n + p)·k = S i pomnoži svaki deo sa k!'
    ],
    cases:[
      {label:'Nepoznati član proporcije',rule:'Primeni a · d = b · c, pa podeli brojem uz x!',example:'x : 12 = 5 : 4 ⇒ 4x = 60 ⇒ x = 15'},
      {label:'Podela u razmeri',rule:'Uvedi koeficijent k: delovi su m·k i n·k, pa reši (m + n)k = S.',example:'Podeli 120 u razmeri 3 : 5 ⇒ 8k = 120 ⇒ k = 15 ⇒ 45 i 75'},
      {label:'Razmera na karti (1 : R)',rule:'1 cm na karti = R cm u prirodi! Za km: skini 5 nula (1 km = 100 000 cm)!',example:'1 : 200 000 ⇒ 1 cm = 2 km; 4,5 cm = 9 km'},
      {label:'Produžena proporcija',rule:'a : b : c = 2 : 3 : 5 znači a = 2k, b = 3k, c = 5k.',example:'a + b + c = 80 ⇒ 10k = 80 ⇒ k = 8 ⇒ 16, 24, 40'}
    ],
    tricks:[
      'Trik za geografske karte: pošto je 1 km = 100 000 cm (PET NULA!), kod razmere npr. 1 : 500 000 samo precrtaj 5 nula i odmah vidiš da je 1 cm na karti = 5 km u prirodi!',
      'Kod proporcije sa razlomcima (npr. (1/2) : x = (3/4) : 6) važi ISTO pravilo a · d = b · c — nema ničeg novog!',
      'Skraćuj razmeru isto kao razlomak: 18 : 24 = 3 : 4 (podeli oba člana sa NZD = 6).'
    ],
    pitfalls:[
      {wrong:'Iz x : 6 = 4 : 3 dobijam 4x = 18.',right:'Spoljašnji su x i 3, a unutrašnji 6 i 4 ⇒ 3x = 24 ⇒ x = 8!',why:'Uvek spajaj PRVI × ČETVRTI = DRUGI × TREĆI (nikad levi × levi!).'},
      {wrong:'Na karti razmere 1 : 50 000, rastojanje od 1 cm je 50 km.',right:'50 000 cm = 500 m = 0,5 km! (1 km ima 100 000 cm, ne 1 000 cm!)',why:'1 m = 100 cm, 1 km = 1 000 m ⇒ 1 km = 100 000 cm.'}
    ],
    quickCheck:{
      q:'Reši proporciju: (x + 2) : 5 = 6 : 3.',
      a:'3 · (x + 2) = 30 ⇒ x + 2 = 10 ⇒ x = 8!'
    },
    remember:'Spoljašnji · spoljašnji = unutrašnji · unutrašnji (a · d = b · c); a na karti skini 5 nula da cm pretvoriš u km!',
    examples:[
      {
        title:'Rešavanje proporcije (Osnovni)',
        statement:'Reši proporcije: a) 6 : x = 9 : 15;  b) (2x − 1) : 7 = 3 : 1.',
        steps:[
          'a) 9 · x = 6 · 15 ⇒ 9x = 90 ⇒ x = 10.',
          'b) 1 · (2x − 1) = 7 · 3 ⇒ 2x − 1 = 21 ⇒ 2x = 22 ⇒ x = 11.'
        ],
        answer:'a) x = 10;  b) x = 11.'
      },
      {
        title:'Podela novca u produženoj razmeri (Srednji)',
        statement:'Nagradu od 24 000 dinara treba podeliti između tri učenika u razmeri 2 : 3 : 5. Koliko dinara dobija svaki učenik?',
        steps:[
          'Obeležimo delove sa 2k, 3k i 5k.',
          '2k + 3k + 5k = 24 000 ⇒ 10k = 24 000 ⇒ k = 2 400 din.',
          'Delovi su: 4 800 din, 7 200 din i 12 000 din (zbir 24 000 ✓).'
        ],
        answer:'4 800 din, 7 200 din i 12 000 din.'
      },
      {
        title:'Razmera na geografskoj karti (Napredni)',
        statement:'Rastojanje između dva grada u prirodi je 75 km. Koliko centimetara iznosi to rastojanje na karti razmere 1 : 1 500 000?',
        steps:[
          'Skidanjem 5 nula: 1 cm na karti odgovara 15 km u prirodi.',
          'Proporcija: 1 : 15 = x : 75 ⇒ 15x = 75 ⇒ x = 5 cm.'
        ],
        answer:'5 cm na karti.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Reši proporcije: a) x : 8 = 9 : 12;  b) 14 : 21 = 4 : x.',hint:'Primeni a · d = b · c.',steps:['a) 12x = 72 ⇒ x = 6.','b) 14x = 84 ⇒ x = 6.'],answer:'a) x = 6;  b) x = 6.'},
      {level:'basic',prompt:'Skraćivanjem zapiši najjednostavnije razmere: a) 24 : 36;  b) 1,5 : 2,5.',hint:'Podeli oba člana istim brojem (kod b) prvo pomnoži sa 10).',steps:['a) 2 : 3.','b) 15 : 25 = 3 : 5.'],answer:'a) 2 : 3;  b) 3 : 5.'},
      {level:'medium',prompt:'Podeli broj 180 u razmeri 4 : 5.',hint:'4k + 5k = 180 ⇒ 9k = 180 ⇒ k = 20.',steps:['Delovi su 4·20 = 80 i 5·20 = 100.'],answer:'80 i 100.'},
      {level:'medium',prompt:'Na karti razmere 1 : 250 000 dva mesta udaljena su 6 cm. Koliko je njihovo stvarno rastojanje u kilometrima?',hint:'1 cm = 2,5 km.',steps:['6 · 2,5 = 15 km.'],answer:'15 km.'},
      {level:'advanced',prompt:'Reši proporciju: (2 · x − 1) : 6 = 5 : 2.',hint:'Primeni a · d = b · c: 2 · (2 · x − 1) = 6 · 5 = 30.',steps:['2 · (2 · x − 1) = 30 ⇒ 2 · x − 1 = 15.','2 · x = 16 ⇒ x = 8. Provera: (16 − 1) : 6 = 15 : 6 = 5 : 2 ✓.'],answer:'x = 8.'},
      {level:'advanced',prompt:'Tri broja su u razmeri 3 : 4 : 7, a razlika najvećeg i najmanjeg broja je 36. Odredi sva tri broja.',hint:'7k − 3k = 36 ⇒ 4k = 36 ⇒ k = 9!',steps:['Brojevi su 3·9 = 27, 4·9 = 36 i 7·9 = 63.'],answer:'27, 36 i 63.'}
    ]
  },

  /* ==================== 3. DIREKTNA PROPORCIONALNOST ==================== */
  'g6-direktna-proporcionalnost':{
    richMode:true,
    area:'Koordinate, proporcionalnost i procenti',
    title:'Direktna proporcionalnost',
    summary:'Dve veličine su direktno proporcionalne kada koliko puta poraste jedna, TOLIKO ISTO puta poraste i druga: y / x = k = const (y = k · x)!',
    analogy:'Kupovina jabuka po ceni od 120 din/kg: 2 kg košta 240 din, 3 kg košta 360 din, 5 kg košta 600 din — uvek važi (cena) / (masa) = 120 = const!',
    formula:'y = k · x   ⇔   y / x = k = const   |   Pravilo trojno: x₁ : x₂ = y₁ : y₂ (strelice u ISTOM smeru ↑↑)',
    keyPoints:[
      'Dve promenljive veličine x i y su direktno proporcionalne ako je njihov KOLIČNIK uvek isti broj k (koeficijent proporcionalnosti): y / x = k, tj. y = k · x.',
      'Ako x povećamo n puta, i y se povećava n puta (ako x smanjimo n puta, i y se smanjuje n puta).',
      'Grafik direktne proporcionalnosti y = k · x je prava koja UVEK prolazi kroz koordinatni početak O(0, 0) (za pozitivne vrednosti: polupravac iz O)!',
      'Kod tekstualnih zadataka (pravilo trojno) obe strelice pokazuju u ISTOM smeru (↑↑): x₁ : x₂ = y₁ : y₂!'
    ],
    cases:[
      {label:'Koeficijent k',rule:'Iz bilo kog para (x, y) izračunaj k = y / x, pa popuni celu tabelu sa y = k · x!',example:'x = 4, y = 28 ⇒ k = 7 ⇒ y = 7x'},
      {label:'Provera iz tabele',rule:'Izračunaj y / x za svaku kolonu — ako je količnik UVEK isti, proporcionalnost je direktna!',example:'10/2 = 15/3 = 25/5 = 5 ✓'},
      {label:'Pravilo trojno (↑↑)',rule:'Više robe ⇒ veća cena; više sati istom brzinom ⇒ duži put: x₁ : x₂ = y₁ : y₂.',example:'5 kg → 750 din; 8 kg → x ⇒ 5 : 8 = 750 : x ⇒ x = 1 200'},
      {label:'Grafik y = k · x',rule:'Prolazi kroz O(0, 0) i tačku (1, k). Što je k veći, prava je strmija!',example:'Za y = 2x: (0,0), (1,2), (2,4), (3,6)'}
    ],
    tricks:[
      'Najbrži način bez greške — „svođenje na jedinicu“: ako 5 svesaka košta 450 din, 1 sveska košta 90 din, pa 7 svesaka košta 7 · 90 = 630 din!',
      'PAZI: nije svaka zavisnost „više ⇒ više“ direktno proporcionalna! Npr. starost oca i sina (razlika je stalna, ali količnik NIJE!) ili površina kvadrata P = a² (kad a poraste 2 puta, P poraste 4 puta!).',
      'Da proveriš da li tačka (x, y) pripada grafiku y = k·x, samo uvrsti x i proveri da li dobiješ y!'
    ],
    pitfalls:[
      {wrong:'Kad stranica kvadrata poraste 2 puta, njegova površina je direktno proporcionalna stranici.',right:'NE! Obim O = 4a JESTE direktno proporcionalan stranici a, ali površina P = a² NIJE (raste 4 puta)!',why:'Direktna proporcionalnost zahteva tačno y = k · x (prvi stepen!).'},
      {wrong:'Grafik direktne proporcionalnosti može da ne prolazi kroz (0, 0).',right:'Grafik y = k · x UVEK prolazi kroz O(0, 0) jer je za x = 0 uvek y = k · 0 = 0!',why:'Ako za x = 0 važi y ≠ 0, onda količnik y/x nije konstantan.'}
    ],
    quickCheck:{
      q:'Automobil ravnomernom brzinom pređe 210 km za 3 sata. Koliko kilometara će preći za 5 sati istom brzinom?',
      a:'Za 1 sat pređe 210 : 3 = 70 km ⇒ za 5 sati pređe 5 · 70 = 350 km!'
    },
    remember:'Direktna proporcionalnost: količnik y / x = k je STALAN, strelice idu u ISTOM smeru (↑↑), a grafik je prava kroz O(0, 0)!',
    examples:[
      {
        title:'Koeficijent k i popunjavanje tabele (Osnovni)',
        statement:'Veličine x i y su direktno proporcionalne, a za x = 6 je y = 21. Odredi koeficijent k, formulu i vrednost y za x = 10.',
        steps:[
          'k = y / x = 21 / 6 = 3,5 (ili 7/2).',
          'Formula: y = 3,5 · x.',
          'Za x = 10: y = 3,5 · 10 = 35.'
        ],
        answer:'k = 3,5;  y = 3,5x;  za x = 10 je y = 35.'
      },
      {
        title:'Pravilo trojno u praksi (Srednji)',
        statement:'Za šivenje 6 istih kostima potrebno je 15 m platna. Koliko metara platna je potrebno za 14 takvih kostima?',
        steps:[
          'Više kostima ⇒ više platna (direktna proporcionalnost ↑↑).',
          '6 : 14 = 15 : x ⇒ 6x = 14 · 15 = 210 ⇒ x = 35 m.',
          'Provera preko jedinice: 1 kostim = 2,5 m ⇒ 14 · 2,5 = 35 m ✓.'
        ],
        answer:'35 m platna.'
      },
      {
        title:'Trošak goriva na putovanju (Napredni)',
        statement:'Automobil troši 6,4 l goriva na 100 km. Koliko litara goriva će potrošiti za put od 375 km, i koliko to košta ako je 1 l goriva 200 din?',
        steps:[
          '100 : 375 = 6,4 : x ⇒ 100x = 375 · 6,4 = 2 400 ⇒ x = 24 l.',
          'Cena: 24 · 200 = 4 800 din.'
        ],
        answer:'24 l goriva, što košta 4 800 din.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Ako 4 kg jabuka košta 520 dinara, koliko košta 7 kg istih jabuka?',hint:'Nađi cenu 1 kg pa pomnoži sa 7 (ili 4 : 7 = 520 : x).',steps:['1 kg = 130 din ⇒ 7 · 130 = 910 din.'],answer:'910 dinara.'},
      {level:'basic',prompt:'Veličine x i y su direktno proporcionalne i za x = 5 je y = 20. Izračunaj k i vrednost y za x = 9.',hint:'k = y / x = 4.',steps:['y = 4x ⇒ za x = 9 je y = 36.'],answer:'k = 4,  y = 36.'},
      {level:'medium',prompt:'Štampač odštampa 72 strane za 4 minuta. Za koliko minuta će odštampati 126 strana istim tempom?',hint:'72 : 126 = 4 : x (ili 18 strana/min).',steps:['126 : 18 = 7 minuta.'],answer:'7 minuta.'},
      {level:'medium',prompt:'Iz 12 kg svežih šljiva dobije se 4,5 kg suvih šljiva. Koliko kilograma suvih šljiva se dobija iz 28 kg svežih?',hint:'12 : 28 = 4,5 : x.',steps:['12x = 126 ⇒ x = 10,5 kg.'],answer:'10,5 kg.'},
      {level:'advanced',prompt:'Kroz tačku A(−3, 12) prolazi grafik direktne proporcionalnosti y = k · x. Odredi k i proveri da li tačka B(5, −20) leži na tom grafiku.',hint:'k = 12 / (−3) = −4.',steps:['y = −4x; za x = 5 je y = −4 · 5 = −20 ⇒ DA, tačka B pripada grafiku!'],answer:'k = −4; DA, B pripada grafiku.'},
      {level:'advanced',prompt:'Za 8 sati rada mašina proizvede 1 200 delova. Koliko delova će proizvesti 3 takve mašine za 5 sati?',hint:'1 mašina za 1 sat = 150 delova ⇒ 3 mašine za 5 sati = 3 · 5 · 150.',steps:['15 · 150 = 2 250 delova.'],answer:'2 250 delova.'}
    ]
  },

  /* ==================== 4. OBRNUTA PROPORCIONALNOST ==================== */
  'g6-obrnuta-proporcionalnost':{
    richMode:true,
    area:'Koordinate, proporcionalnost i procenti',
    title:'Obrnuta proporcionalnost',
    summary:'Dve veličine su obrnuto proporcionalne kada koliko puta poraste jedna, TOLIKO ISTO puta se SMANJI druga: x · y = k = const (y = k / x)!',
    analogy:'Zamisli krečenje učionice: ako 1 moler kreči 12 sati, onda 2 molera kreče 6 sati, 3 molera 4 sata, a 4 molera 3 sata — ukupan rad (moleri × sati = 12) ostaje UVEK ISTI!',
    formula:'x · y = k = const   ⇔   y = k / x   |   Pravilo trojno: x₁ · y₁ = x₂ · y₂  (strelice SUPROTNO ↑↓)',
    keyPoints:[
      'Dve veličine x i y su obrnuto proporcionalne ako je njihov PROIZVOD uvek isti broj k ≠ 0: x · y = k, tj. y = k / x.',
      'Kada x poraste n puta, y se SMANJI n puta (i obrnuto). Zato se u pravilu trojnom strelice crtaju u SUPROTNIM smerovima (↑↓)!',
      'NAJLAKŠA JEDNAČINA za obrnutu proporcionalnost: ne moraš da okrećeš razmere — samo izjednači proizvode u redovima: x₁ · y₁ = x₂ · y₂!',
      'Grafik obrnute proporcionalnosti y = k / x je kriva linija koja se zove HIPERBOLA — približava se osama, ali ih NIKADA ne seče (jer x ≠ 0 i y ≠ 0)!'
    ],
    cases:[
      {label:'Radnici i vreme',rule:'Više radnika ⇒ MANJE dana: radnici₁ · dani₁ = radnici₂ · dani₂.',example:'6 radnika · 10 dana = 15 radnika · x ⇒ x = 4 dana'},
      {label:'Brzina i vreme (isti put)',rule:'Veća brzina ⇒ MANJE vremena: v₁ · t₁ = v₂ · t₂ = s.',example:'60 km/h · 4 h = 80 km/h · t ⇒ t = 3 h'},
      {label:'Slavine / pumpe i vreme',rule:'Više jednakih slavina ⇒ BRŽE punjenje bazena: n₁ · t₁ = n₂ · t₂.',example:'3 slavine · 8 h = 4 slavine · t ⇒ t = 6 h'},
      {label:'Zalihe hrane i broj dana',rule:'Više osoba (ili životinja) ⇒ zaliha traje MANJE dana!',example:'12 planinara · 10 dana = 15 planinara · x ⇒ x = 8 dana'}
    ],
    tricks:[
      'Umesto da razmišljaš „kako da okrenem strelicu u proporciji“, za obrnutu proporcionalnost UVEK piši proizvod: x₁ · y₁ = x₂ · y₂! Ne možeš da pogrešiš!',
      'Pre nego što napišeš jednačinu, POSTAVI LOGIČKO PITANJE: „Ako ima VIŠE radnika (ili veća brzina), da li će posao trajati DUŽE ili KRAĆE?“ — ako KRAĆE ⇒ obrnuta (x₁·y₁ = x₂·y₂)!',
      'Kod zadataka sa „nakon 3 dana došlo je još radnika“: prvo ODUZMI već protekle dane da nađeš PREOSTALI posao, pa tek onda primeni obrnutu proporcionalnost!'
    ],
    pitfalls:[
      {wrong:'Ako 4 radnika završe posao za 12 dana, onda 6 radnika završe za 18 dana (4 : 6 = 12 : x).',right:'Što je VIŠE radnika, posao se završava BRŽE! 4 · 12 = 6 · x ⇒ x = 8 dana!',why:'Uvek proveri smisao odgovora: 6 radnika ne može da radi sporije od 4 radnika!'},
      {wrong:'Tačka (0, 0) pripada grafiku obrnute proporcionalnosti.',right:'NE! Za x = 0 izraz k / 0 nije definisan (nulom se NE deli!). Hiperbola nikad ne dodiruje ose!',why:'Proizvod x · y = k ≠ 0 ne može imati nijedan činilac jednak nuli.'}
    ],
    quickCheck:{
      q:'Voz brzinom od 90 km/h pređe rastojanje između dva grada za 4 sata. Kolikom brzinom treba da ide da bi isti put prešao za 3 sata?',
      a:'90 · 4 = v · 3 ⇒ 360 = 3v ⇒ v = 120 km/h!'
    },
    remember:'Obrnuta proporcionalnost: proizvod x · y = k je STALAN (x₁ · y₁ = x₂ · y₂), strelice su SUPROTNE (↑↓), a grafik je hiperbola!',
    examples:[
      {
        title:'Koeficijent k i provera tabele (Osnovni)',
        statement:'Veličine x i y su obrnuto proporcionalne, a za x = 4 je y = 15. Odredi koeficijent k, formulu i vrednost y za x = 12.',
        steps:[
          'k = x · y = 4 · 15 = 60.',
          'Formula: y = 60 / x.',
          'Za x = 12: y = 60 / 12 = 5.'
        ],
        answer:'k = 60;  y = 60/x;  za x = 12 je y = 5.'
      },
      {
        title:'Radnici i skraćenje roka (Srednji)',
        statement:'Ekipa od 8 radnika može da završi put za 15 dana. Koliko radnika je potrebno da bi isti put bio gotov za 10 dana?',
        steps:[
          'Manje dana ⇒ potrebno je VIŠE radnika (obrnuta proporcionalnost).',
          '8 · 15 = x · 10 ⇒ 120 = 10x ⇒ x = 12 radnika.'
        ],
        answer:'Potrebno je 12 radnika (tj. još 4 dodatna radnika).'
      },
      {
        title:'Promena broja radnika usred posla (Napredni)',
        statement:'Zalihe hrane u planinarskom domu dovoljne su za 18 planinara na 14 dana. Posle 4 dana otišlo je 3 planinara. Koliko dana će preostala hrana trajati preostalim planinarima?',
        steps:[
          'Posle 4 dana, hrana koja je ostala bila bi dovoljna za 18 planinara još 14 − 4 = 10 dana.',
          'Sada je ostalo 18 − 3 = 15 planinara.',
          'Obrnuta proporcionalnost: 18 · 10 = 15 · x ⇒ 180 = 15x ⇒ x = 12 dana.'
        ],
        answer:'Preostala hrana trajaće još 12 dana.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Ako 6 radnika završi posao za 12 dana, za koliko dana će isti posao završiti 9 radnika?',hint:'6 · 12 = 9 · x.',steps:['72 = 9x ⇒ x = 8 dana.'],answer:'8 dana.'},
      {level:'basic',prompt:'Veličine x i y su obrnuto proporcionalne i za x = 3 je y = 16. Odredi k i y za x = 8.',hint:'k = 3 · 16 = 48.',steps:['y = 48 : 8 = 6.'],answer:'k = 48,  y = 6.'},
      {level:'medium',prompt:'Četiri jednake slavine napune bazen za 9 sati. Za koliko sati će isti bazen napuniti 6 takvih slavina?',hint:'4 · 9 = 6 · t.',steps:['36 = 6t ⇒ t = 6 sati.'],answer:'6 sati.'},
      {level:'medium',prompt:'Biciklista vozi brzinom 18 km/h i stigne do sela za 2,5 sata. Za koliko sati bi stigao ako bi vozio 15 km/h?',hint:'18 · 2,5 = 15 · t.',steps:['45 = 15t ⇒ t = 3 sata.'],answer:'3 sata.'},
      {level:'advanced',prompt:'Dvanaest radnika trebalo je da završi posao za 20 dana. Posle 5 dana pridružila su im se još 3 radnika. Za koliko dana su završili ostatak posla?',hint:'Za preostali posao 12 radnika bi radilo 20 − 5 = 15 dana; sada ih je 15!',steps:['12 · 15 = 15 · x ⇒ x = 12 dana.'],answer:'12 dana (ukupno 17 dana).'},
      {level:'advanced',prompt:'Pravougaonik ima stranice a = 12 cm i b = 8 cm. Ako dužinu a povećamo za 4 cm, a površina ostane ISTA, koliko mora biti nova širina b₁?',hint:'a · b = P = const (obrnuta proporcionalnost!).',steps:['12 · 8 = 16 · b₁ ⇒ 96 = 16 · b₁ ⇒ b₁ = 6 cm.'],answer:'b₁ = 6 cm.'}
    ]
  },

  /* ==================== 5. PROCENTI I PRIMENA U PRAKSI ==================== */
  'g6-procenti-primena':{
    richMode:true,
    area:'Koordinate, proporcionalnost i procenti',
    title:'Procenti i primena u praksi',
    summary:'Procenat je samo drugačiji zapis za stoti deo (1% = 1/100 = 0,01) — a kod uzastopnih poskupljenja i popusta osnova se MENJA u svakom koraku!',
    analogy:'Znak % znači „od 100“ (lat. per centum): 25% popusta znači da od svakih 100 dinara cene skidaš 25 dinara i plaćaš samo 75 dinara!',
    formula:'p% od A = (p / 100) · A   |   Poskupljenje +p%: A · (1 + p/100)   |   Popust −p%: A · (1 − p/100)',
    keyPoints:[
      '1% = 1/100 = 0,01. Ključni napamet: 50% = 1/2, 25% = 1/4, 75% = 3/4, 20% = 1/5, 10% = 1/10, 5% = 1/20, 100% = 1.',
      'Tri osnovna tipa zadataka: 1) Nađi p% od broja A: (p/100)·A; 2) Koliko je procenata B od A: (B/A)·100%; 3) Ako je p% nekog broja jednako B, ceo broj je A = B : (p/100)!',
      'Sniženje za p% znači da nova cena čini (100 − p)% stare; poskupljenje za p% znači (100 + p)% stare cene!',
      'SLAVNA ZAMKA: Poskupljenje od +20% pa sniženje od −20% NE vraća staru cenu! 1,20 · 0,80 = 0,96 ⇒ konačna cena je 4% NIŽA od početne!'
    ],
    cases:[
      {label:'Tip 1: p% od A',rule:'Pomnoži A sa p/100 (ili nađi 10% pa množi!).',example:'15% od 400 = 0,15 · 400 = 60'},
      {label:'Tip 2: Koji procenat?',rule:'Podeli deo sa celinom i pomnoži sa 100%: (B / A) · 100%.',example:'18 od 24 učenika = (18/24)·100% = 75%'},
      {label:'Tip 3: Traženje celine (100%)',rule:'Kad znaš cenu POSLE popusta, podeli sa (1 − p/100), NE množi sa +p%!',example:'Posle −20% jakna je 4 000 din ⇒ 80% = 4 000 ⇒ 100% = 5 000 din'},
      {label:'Dva uzastopna procenta',rule:'Množi faktore redom! (1 ± p₁/100) · (1 ± p₂/100).',example:'+20% pa −10% ⇒ 1,20 · 0,90 = 1,08 (+8%)'}
    ],
    tricks:[
      'Mentalni trik za 10%, 5% i 1%: za 10% pomeri zarez 1 mesto ulevo (10% od 360 = 36), za 5% uzmi polovinu od 10% (18), pa je 15% = 36 + 18 = 54!',
      'Simetrija procenta: x% od y je UVEK JEDNAKO y% od x! Npr. 16% od 25 = 25% od 16 = 16 : 4 = 4! Genijalna prečica!',
      'Kod „vraćanja stare cene“ posle sniženja: uvek napiši proporciju „nova cena : (100 − p)% = stara cena : 100%“!'
    ],
    pitfalls:[
      {wrong:'Patike su snižene za 20% i sad koštaju 4 000 din; stara cena je 4 000 + 20% od 4 000 = 4 800 din.',right:'4 000 din je 80% STARE cene! 1% = 4 000 : 80 = 50 ⇒ 100% = 5 000 din!',why:'Popust od 20% računat je na STARU (veću) cenu, a ne na novu!'},
      {wrong:'Ako cena poraste 10% pa padne 10%, ostaje potpuno ista.',right:'1,10 · 0,90 = 0,99 ⇒ konačna cena je za 1% NIŽA od početne!',why:'Drugih 10% skida se sa veće osnove (110%), pa skida 11% umesto 10%.'}
    ],
    quickCheck:{
      q:'Posle sniženja od 25%, ranac košta 3 600 dinara. Kolika je bila njegova cena pre sniženja?',
      a:'3 600 din je 75% (= 3/4) stare cene ⇒ 1/4 je 1 200 din ⇒ stara cena je 4 · 1 200 = 4 800 din!'
    },
    remember:'1% = 1/100! Posle sniženja od p% ostaje (100 − p)% stare cene — kod vraćanja stare cene uvek deli sa (100 − p)%!',
    examples:[
      {
        title:'Tri osnovna procentna zadatka (Osnovni)',
        statement:'Izračunaj: a) 35% od 240;  b) koliko procenata čini 21 od 35;  c) broj čijih 15% iznosi 48.',
        steps:[
          'a) 0,35 · 240 = 84.',
          'b) (21 / 35) · 100% = (3 / 5) · 100% = 60%.',
          'c) 15% → 48 ⇒ 1% → 48 / 15 = 3,2 ⇒ 100% → 320.'
        ],
        answer:'a) 84;  b) 60%;  c) 320.'
      },
      {
        title:'Stara cena pre popusta (Srednji)',
        statement:'Bicikl je na rasprodaji snižen za 15% i sada košta 25 500 dinara. Kolika je bila cena bicikla pre sniženja?',
        steps:[
          'Posle sniženja od 15%, nova cena iznosi 100% − 15% = 85% stare cene.',
          '85% → 25 500 din ⇒ 1% → 25 500 : 85 = 300 din.',
          '100% → 300 · 100 = 30 000 din.'
        ],
        answer:'30 000 dinara.'
      },
      {
        title:'Dve uzastopne promene cene (Napredni)',
        statement:'Jakna košta 8 000 din. Prvo je poskupela za 20%, a zatim je na sezonskom sniženju pojeftinila za 25%. Kolika je konačna cena i za koliko procenata se promenila u odnosu na početnu?',
        steps:[
          'Posle poskupljenja (+20%): 8 000 · 1,20 = 9 600 din.',
          'Posle sniženja (−25%): 9 600 · 0,75 = 7 200 din.',
          'Ukupan faktor: 1,20 · 0,75 = 0,90 = 90% ⇒ cena je na kraju NIŽA za 10% (800 din).'
        ],
        answer:'Konačna cena je 7 200 din (ukupno niža za 10%).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) 20% od 450;  b) 15% od 800;  c) 12% od 50.',hint:'Za c) iskoristi simetriju: 12% od 50 = 50% od 12 = 6!',steps:['a) 90;  b) 120;  c) 6.'],answer:'a) 90;  b) 120;  c) 6.'},
      {level:'basic',prompt:'U odeljenju od 25 učenika, njih 19 je rešilo kontrolni bez greške. Koliki procenat učenika je to?',hint:'(19 / 25) · 100%.',steps:['19 · 4 = 76%.'],answer:'76%.'},
      {level:'medium',prompt:'Knjiga od 1 400 dinara snižena je za 15%. Koliko dinara sada košta?',hint:'Nova cena je 85% od 1 400 (ili oduzmi 15% = 210).',steps:['1 400 − 210 = 1 190 din.'],answer:'1 190 dinara.'},
      {level:'medium',prompt:'Posle poskupljenja od 20%, ulaznica košta 720 dinara. Koliko je koštala pre poskupljenja?',hint:'720 din je 120% stare cene!',steps:['1% = 720 : 120 = 6 ⇒ 100% = 600 din.'],answer:'600 dinara.'},
      {level:'advanced',prompt:'Cena telefona je 40 000 din. Prvo je snižena za 10%, a zatim je nova cena još snižena za 10%. Kolika je konačna cena i koliki je ukupan popust u procentima?',hint:'0,90 · 0,90 = 0,81 (81%, dakle popust je 19%, NE 20%!).',steps:['40 000 · 0,81 = 32 400 din; ukupan popust je 19%.'],answer:'32 400 din (ukupan popust 19%).'},
      {level:'advanced',prompt:'Broj 250 povećaj za 20%, a zatim dobijeni broj smanji za 20%. Koliko se krajnji rezultat razlikuje od 250?',hint:'250 · 1,2 · 0,8 = 250 · 0,96 = 240.',steps:['250 − 240 = 10 (manji je za 10, tj. za 4%).'],answer:'Dobija se 240 (manje za 10).'}
    ]
  },

  /* ==================== 6. TABELE, DIJAGRAMI I TUMAČENJE PODATAKA ==================== */
  'g6-tabele-dijagrami-podaci':{
    richMode:true,
    area:'Koordinate, proporcionalnost i procenti',
    title:'Tabele, dijagrami i tumačenje podataka',
    summary:'Podatke sređujemo u tabele i prikazujemo stubičastim, linijskim i kružnim dijagramima — u kružnom dijagramu 1% iznosi tačno 3,6°, a prosek je zbir svih vrednosti podeljen njihovim brojem!',
    analogy:'Dijagram je „fotografija brojeva“: umesto da čitaš 30 redova tabele, jednim pogledom na stubiće ili kružni grafikon odmah vidiš šta je najveće, šta najmanje i kako se menja!',
    formula:'Kružni dijagram: α = (f / N) · 360° = p · 3,6°   |   Aritmetička sredina (prosek): x̄ = (x₁ + … + xₙ) / n',
    keyPoints:[
      'Stubičasti dijagram (trakasti) idealan je za poređenje kategorija (ocene, sportovi, glasovi); linijski dijagram za promene kroz vreme (temperatura po satima).',
      'Kružni dijagram (pita) prikazuje udeo delova u celini (100% = 360°): svaki 1% odgovara centralnom uglu od 3,6° (pa je 25% = 90°, 50% = 180°, 10% = 36°!).',
      'Aritmetička sredina (prosek) n brojeva je zbir svih brojeva podeljen sa n. Kod tabele učestalosti (npr. ocene u odeljenju), svaki broj prvo pomnoži njegovom učestalošću!',
      'Najčešća greška u praksi je pogrešno čitanje skale na y-osi (npr. jedan podeljak vredi 5 ili 10, a ne 1!).'
    ],
    cases:[
      {label:'Kružni dijagram (%) → ugao',rule:'Pomnoži procenat sa 3,6°: α = p · 3,6°!',example:'25% → 90°;  15% → 54°;  40% → 144°'},
      {label:'Kružni dijagram (ugao → %)',rule:'Podeli ugao sa 3,6° (ili ugao / 360° · 100%)!',example:'72° → 72 : 3,6 = 20%'},
      {label:'Aritmetička sredina',rule:'x̄ = (zbir svih podataka) / (broj podataka).',example:'Ocene 5, 4, 5, 3, 5 ⇒ 22 : 5 = 4,40'},
      {label:'Obrnuti zadatak za prosek',rule:'Zbir = prosek · broj podataka! Iz njega odmah nalaziš ocenu koja nedostaje.',example:'Prosek 4 ocene je 4,25 ⇒ zbir = 17!'}
    ],
    tricks:[
      'Za kružni dijagram zapamti 4 „sidra“: 50% = 180°, 25% = 90°, 10% = 36°, 5% = 18°! Svaki okrugao procenat sastaviš iz njih bez kalkulatora (npr. 35% = 90° + 36° = 126°)!',
      'Kod zadatka „koju ocenu treba da dobije da prosek bude 4,50?“: pomnoži 4,50 sa NOVIM brojem ocena (n + 1), pa oduzmi dosadašnji zbir!',
      'U tabeli učestalosti uvek proveri da li je zbir svih učestalosti jednak ukupnom broju ispitanika N (i da li je zbir uglova u krugu tačno 360°)!'
    ],
    pitfalls:[
      {wrong:'Ako učenik ima ocene 4, 5, 5, 3, prosek je (4+5+3)/3 = 4.',right:'Svaka ocena se računa onoliko puta koliko je dobijena: (4 + 5 + 5 + 3) / 4 = 17 / 4 = 4,25!',why:'Ne smeš izbacivati ponovljene vrednosti kod aritmetičke sredine.'},
      {wrong:'Isečak od 30% u kružnom dijagramu ima ugao 30°.',right:'Ceo krug je 360°, ne 100°! Zato je 30% = 30 · 3,6° = 108°!',why:'1% = 360° / 100 = 3,6°.'}
    ],
    quickCheck:{
      q:'Na kružnom dijagramu isečak za sport „košarka“ ima centralni ugao 108°. Koliki je to procenat učenika?',
      a:'108° : 3,6° = 30% (ili 108 / 360 = 3 / 10 = 30%)!'
    },
    remember:'U kružnom dijagramu 1% = 3,6° (10% = 36°, 25% = 90°); a za prosek uvek pamti: ZBIR = PROSEK × BROJ PODATAKA!',
    examples:[
      {
        title:'Centralni uglovi kružnog dijagrama (Osnovni)',
        statement:'U anketi od 40 učenika: 16 voli fudbal, 10 košarku, 8 odbojku i 6 plivanje. Odredi procenat i centralni ugao svakog isečka za kružni dijagram.',
        steps:[
          'Pošto je ukupan broj N = 40, svaki 1 učenik čini 100% : 40 = 2,5% i odgovara uglu 360° : 40 = 9°!',
          'Fudbal: 16 · 2,5% = 40% (144°); Košarka: 10 · 2,5% = 25% (90°); Odbojka: 20% (72°); Plivanje: 15% (54°).',
          'Provera zbira: 40% + 25% + 20% + 15% = 100% i 144° + 90° + 72° + 54° = 360° ✓.'
        ],
        answer:'40% (144°), 25% (90°), 20% (72°), 15% (54°).'
      },
      {
        title:'Prosek iz tabele učestalosti (Srednji)',
        statement:'Na pismenom iz matematike u odeljenju je bilo: petica 6, četvorki 8, trojki 5, dvojki 4 i jedinica 2. Izračunaj prosečnu ocenu odeljenja.',
        steps:[
          'Ukupan broj učenika: N = 6 + 8 + 5 + 4 + 2 = 25.',
          'Zbir svih ocena: 6·5 + 8·4 + 5·3 + 4·2 + 2·1 = 30 + 32 + 15 + 8 + 2 = 87.',
          'Prosek: 87 : 25 = 3,48.'
        ],
        answer:'Prosečna ocena je 3,48.'
      },
      {
        title:'Koliku ocenu treba dobiti za željeni prosek? (Napredni)',
        statement:'Marko ima 4 ocene iz matematike sa prosekom 4,25. Koju ocenu mora dobiti na petoj proveri da bi mu prosek bio tačno 4,40?',
        steps:[
          'Dosadašnji zbir 4 ocene: 4 · 4,25 = 17.',
          'Potreban zbir za 5 ocena sa prosekom 4,40: 5 · 4,40 = 22.',
          'Peta ocena: 22 − 17 = 5!'
        ],
        answer:'Mora dobiti ocenu 5.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj centralni ugao u kružnom dijagramu za: a) 20%;  b) 35%;  c) 45%.',hint:'Pomnoži procenat sa 3,6°.',steps:['a) 72°;  b) 126°;  c) 162°.'],answer:'a) 72°;  b) 126°;  c) 162°.'},
      {level:'basic',prompt:'Izračunaj aritmetičku sredinu brojeva: 12, 18, 15, 21 i 14.',hint:'Saberi svih 5 brojeva i podeli sa 5.',steps:['Zbir = 80 ⇒ 80 : 5 = 16.'],answer:'16.'},
      {level:'medium',prompt:'Na kružnom dijagramu isečak ima ugao 54°. Ako je anketirano 200 učenika, koliko učenika pripada tom isečku?',hint:'54° / 360° = 15%, pa izračunaj 15% od 200.',steps:['54 : 3,6 = 15% ⇒ 0,15 · 200 = 30 učenika.'],answer:'30 učenika (15%).'},
      {level:'medium',prompt:'U odeljenju od 20 učenika bilo je: 5 petica, 7 četvorki, 5 trojki i 3 dvojke. Izračunaj prosek odeljenja.',hint:'Zbir ocena podeli sa 20.',steps:['(25 + 28 + 15 + 6) : 20 = 74 : 20 = 3,70.'],answer:'3,70.'},
      {level:'advanced',prompt:'Prosek 5 brojeva je 18. Kada se doda šesti broj, novi prosek postaje 20. Koji broj je dodat?',hint:'Zbir prvih 5 je 90, a zbir svih 6 je 120!',steps:['6 · 20 − 5 · 18 = 120 − 90 = 30.'],answer:'Dodat je broj 30.'},
      {level:'advanced',prompt:'Na kružnom dijagramu četiri kategorije zauzimaju uglove u razmeri 2 : 3 : 4 : 6. Koliki je ugao i procenat NAJVEĆE kategorije?',hint:'15k = 360° ⇒ k = 24°.',steps:['Najveći ugao: 6 · 24° = 144°.','Procenat: 144° : 3,6° = 40%.'],answer:'144° (40%).'}
    ]
  }
});

const items=[
  ['g6-koordinatni-sistem',null,L('Pravougli koordinatni sistem (4 kvadranta)','Правоугли координатни систем (4 квадранта)')],
  ['g6-razmera-proporcija',null,L('Razmera i proporcija','Размера и пропорција')],
  ['g6-direktna-proporcionalnost',null,L('Direktna proporcionalnost','Директна пропорционалност')],
  ['g6-obrnuta-proporcionalnost',null,L('Obrnuta proporcionalnost','Обрнута пропорционалност')],
  ['g6-procenti-primena',null,L('Procenti i primena u praksi','Проценти и примена у пракси')],
  ['g6-tabele-dijagrami-podaci',null,L('Tabele, dijagrami i tumačenje podataka','Табеле, дијаграми и тумачење података')],
  ['g6-priprema-pismeni-4',null,L('Priprema za 4. pismeni zadatak','Припрема за 4. писмени задатак'),'practice'],
  ['g6-test-proporcionalnost',null,L('Završni test — Koordinate, proporcionalnost i procenti','Завршни тест — Координате, пропорционалност и проценти'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Koordinate, proporcionalnost i procenti (Grupa A i B · 100 poena · A4 štampa).','Прави школски писмени тест из области Координате, пропорционалност и проценти (Група А и Б · 100 поена · А4 штампа).')
      : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija procenata i grafika, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија процената и графика, 3 решена примера и 6 задатака за свеску.')
  };
});

G6.registerAreaModule('proporcionalnost',{items,lessons});

if(window.MatematikONSearch?.registerItems){
  window.MatematikONSearch.registerItems(
    items.map(([id,,title,kind])=>({
      id,
      url:`/lekcija.html?razred=6&id=${id}`,
      area:'razred6',
      kind:kind==='test'?'test':'lesson',
      t:L(`6. razred: ${title[0]}`,`6. разред: ${title[1]}`),
      k:`6 razred sesti koordinatni sistem kvadrant razmera proporcija direktna obrnuta proporcionalnost procenti popust dijagram prosek ${title[0].toLowerCase()}`
    }))
  );
}
})();
