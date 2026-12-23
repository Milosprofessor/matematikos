(function(){
const H=window.MatematikONWorkbookHelpers;
const G6=window.MatematikONG6Catalog;
if(!H||!G6)return;
const L=(lat,cyrl)=>[lat,cyrl];
const R=H.register;

/* Pomoćni geometrijski SVG generatori za 8 lekcija oblasti Trougao — Light/Dark i PNG/PPTX spremni */
function svgBase(inner,aria){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-label="${aria}"><rect width="480" height="300" rx="18" fill="var(--ppt-svg-bg)"/><rect x="14" y="14" width="452" height="272" rx="14" fill="var(--ppt-svg-card)" stroke="#c7bdf2" stroke-width="1.5"/>${inner}</svg>`;
}

const SVGS={
  'g6-pojam-vrste-trougla':s=>svgBase(`
    <text x="240" y="42" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Podela trouglova prema stranicama i uglovima':'Подела троуглова према страницама и угловима'}</text>
    <polygon points="48,188 158,188 103,92" fill="rgba(13,110,122,0.14)" stroke="#0d6e7a" stroke-width="2.6" stroke-linejoin="round"/>
    <line x1="72" y1="142" x2="80" y2="147" stroke="#0d6e7a" stroke-width="2.2"/><line x1="126" y1="147" x2="134" y2="142" stroke="#0d6e7a" stroke-width="2.2"/><line x1="103" y1="183" x2="103" y2="193" stroke="#0d6e7a" stroke-width="2.2"/>
    <text x="103" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'Jednakostranični':'Једнакостранични'}</text>
    <text x="103" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">a = b = c (60°)</text>

    <polygon points="194,188 286,188 240,86" fill="rgba(85,40,201,0.14)" stroke="#5528c9" stroke-width="2.6" stroke-linejoin="round"/>
    <line x1="212" y1="138" x2="222" y2="142" stroke="#5528c9" stroke-width="2.2"/><line x1="258" y1="142" x2="268" y2="138" stroke="#5528c9" stroke-width="2.2"/>
    <text x="240" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'Jednakokraki':'Једнакокраки'}</text>
    <text x="240" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">b = c, β = γ</text>

    <polygon points="326,188 434,188 326,96" fill="rgba(225,29,72,0.12)" stroke="#e11d48" stroke-width="2.6" stroke-linejoin="round"/>
    <rect x="326" y="172" width="16" height="16" fill="none" stroke="#e11d48" stroke-width="2"/>
    <circle cx="334" cy="180" r="2" fill="#e11d48"/>
    <text x="380" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'Pravougli':'Правоугли'}</text>
    <text x="380" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">γ = 90°</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Obim svakog trougla: O = a + b + c':'Обим сваког троугла: O = a + b + c'}</text>
  `,'Vrste trouglova'),

  'g6-zbir-uglova-trougla':s=>svgBase(`
    <line x1="68" y1="74" x2="412" y2="74" stroke="#0d6e7a" stroke-width="2.2" stroke-dasharray="7 5"/>
    <text x="392" y="64" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">p ∥ AB</text>
    <polygon points="96,222 384,222 262,74" fill="rgba(85,40,201,0.12)" stroke="var(--ppt-svg-ink)" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M 132 222 A 36 36 0 0 0 119 194" fill="none" stroke="#e11d48" stroke-width="3"/>
    <path d="M 348 222 A 36 36 0 0 1 360 194" fill="none" stroke="#059669" stroke-width="3"/>
    <path d="M 241 99 A 32 32 0 0 0 282 99" fill="none" stroke="#5528c9" stroke-width="3"/>
    <path d="M 226 74 A 36 36 0 0 0 239 102" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="4 3"/>
    <path d="M 298 74 A 36 36 0 0 1 285 102" fill="none" stroke="#059669" stroke-width="2.4" stroke-dasharray="4 3"/>
    <text x="80" y="232" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">A</text>
    <text x="392" y="232" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">B</text>
    <text x="262" y="60" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">C</text>
    <text x="142" y="208" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#e11d48">α</text>
    <text x="330" y="208" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#059669">β</text>
    <text x="262" y="119" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#5528c9">γ</text>
    <text x="214" y="96" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">α</text>
    <text x="302" y="96" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">β</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#5528c9">α + β + γ = 180°</text>
  `,'Zbir unutrašnjih uglova trougla'),

  'g6-spoljasnji-uglovi-trougla':s=>svgBase(`
    <line x1="78" y1="214" x2="432" y2="214" stroke="var(--ppt-svg-ink)" stroke-width="2.6"/>
    <polygon points="94,214 316,214 238,76" fill="rgba(13,110,122,0.12)" stroke="var(--ppt-svg-ink)" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M 130 214 A 36 36 0 0 0 118 184" fill="none" stroke="#0d6e7a" stroke-width="3"/>
    <path d="M 222 106 A 32 32 0 0 0 256 104" fill="none" stroke="#5528c9" stroke-width="3"/>
    <path d="M 282 214 A 34 34 0 0 1 299 184" fill="none" stroke="#94a3b8" stroke-width="2.6"/>
    <path d="M 300 183 A 36 36 0 0 1 352 214" fill="none" stroke="#e11d48" stroke-width="3.6"/>
    <text x="80" y="232" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">A</text>
    <text x="316" y="234" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">B</text>
    <text x="238" y="64" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">C</text>
    <text x="142" y="200" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#0d6e7a">α</text>
    <text x="238" y="124" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#5528c9">γ</text>
    <text x="282" y="202" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-muted)">β</text>
    <text x="358" y="196" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#e11d48">β₁ = α + γ</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">${s==='latn'?'β + β₁ = 180°;   α₁ + β₁ + γ₁ = 360°':'β + β₁ = 180°;   α₁ + β₁ + γ₁ = 360°'}</text>
  `,'Spoljašnji ugao trougla'),

  'g6-uglovi-transverzala':s=>svgBase(`
    <line x1="48" y1="106" x2="432" y2="106" stroke="#0d6e7a" stroke-width="2.8"/>
    <line x1="48" y1="206" x2="432" y2="206" stroke="#0d6e7a" stroke-width="2.8"/>
    <line x1="168" y1="42" x2="312" y2="266" stroke="#5528c9" stroke-width="2.8"/>
    <text x="60" y="96" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">p</text>
    <text x="60" y="196" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">q  (p ∥ q)</text>
    <text x="150" y="58" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">t</text>
    <path d="M 244 106 A 32 32 0 0 0 227 78" fill="none" stroke="#e11d48" stroke-width="3.2"/>
    <path d="M 308 206 A 32 32 0 0 0 291 178" fill="none" stroke="#e11d48" stroke-width="3.2"/>
    <path d="M 176 106 A 32 32 0 0 0 193 134" fill="none" stroke="#e11d48" stroke-width="3.2"/>
    <path d="M 242 206 A 32 32 0 0 1 258 178" fill="none" stroke="#059669" stroke-width="3.2"/>
    <text x="248" y="94" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">α</text>
    <text x="312" y="194" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">α₁</text>
    <text x="174" y="132" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">α₂</text>
    <text x="234" y="192" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">β</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.2" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Saglasni: α = α₁;  Naizmenični: α₂ = α₁;  Suprotni: α₂ + β = 180°':'Сагласни: α = α₁;  Наизменични: α₂ = α₁;  Супротни: α₂ + β = 180°'}</text>
  `,'Uglovi na transverzali'),

  'g6-odnos-stranica-nejednakost':s=>svgBase(`
    <polygon points="74,212 404,212 182,78" fill="rgba(85,40,201,0.12)" stroke="var(--ppt-svg-ink)" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="74" y1="212" x2="404" y2="212" stroke="#e11d48" stroke-width="4.2"/>
    <text x="240" y="234" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#e11d48">${s==='latn'?'Najduža stranica c':'Најдужа страница c'}</text>
    <text x="112" y="138" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#0d6e7a">b</text>
    <text x="308" y="136" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#5528c9">a</text>
    <path d="M 164 102 A 28 28 0 0 0 207 95" fill="none" stroke="#e11d48" stroke-width="3.4"/>
    <text x="184" y="66" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">${s==='latn'?'Najveći ugao γ':'Највећи угао γ'}</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">|a − b| &lt; c &lt; a + b;   a &gt; b ⇔ α &gt; β</text>
  `,'Nejednakost trougla'),

  'g6-podudarnost-trouglova':s=>svgBase(`
    <text x="240" y="42" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Podudarni trouglovi: △ABC ≅ △A₁B₁C₁':'Подударни троуглови: △ABC ≅ △A₁B₁C₁'}</text>
    <polygon points="56,196 196,196 112,92" fill="rgba(13,110,122,0.14)" stroke="#0d6e7a" stroke-width="2.8" stroke-linejoin="round"/>
    <polygon points="284,196 424,196 340,92" fill="rgba(85,40,201,0.14)" stroke="#5528c9" stroke-width="2.8" stroke-linejoin="round"/>
    <text x="240" y="154" text-anchor="middle" font-family="Manrope,sans-serif" font-size="28" font-weight="800" fill="#059669">≅</text>
    <text x="48" y="214" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">A</text>
    <text x="198" y="214" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">B</text>
    <text x="112" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">C</text>
    <text x="274" y="214" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">A₁</text>
    <text x="424" y="214" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">B₁</text>
    <text x="340" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">C₁</text>
    <rect x="44" y="232" width="88" height="32" rx="9" fill="rgba(13,110,122,0.14)" stroke="#0d6e7a"/><text x="88" y="253" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">SSS</text>
    <rect x="146" y="232" width="88" height="32" rx="9" fill="rgba(85,40,201,0.14)" stroke="#5528c9"/><text x="190" y="253" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">SUS</text>
    <rect x="248" y="232" width="88" height="32" rx="9" fill="rgba(5,150,105,0.14)" stroke="#059669"/><text x="292" y="253" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">USU</text>
    <rect x="350" y="232" width="88" height="32" rx="9" fill="rgba(217,119,6,0.14)" stroke="#d97706"/><text x="394" y="253" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#b45309">SSU*</text>
  `,'Podudarnost trouglova'),

  'g6-znacajne-tacke-trougla':s=>svgBase(`
    <circle cx="240" cy="146" r="88" fill="none" stroke="#0d6e7a" stroke-width="2" stroke-dasharray="6 4"/>
    <polygon points="158,178 322,178 240,58" fill="rgba(85,40,201,0.1)" stroke="var(--ppt-svg-ink)" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="240" cy="142" r="36" fill="rgba(225,29,72,0.1)" stroke="#e11d48" stroke-width="2"/>
    <line x1="240" y1="58" x2="240" y2="178" stroke="#5528c9" stroke-width="1.8" stroke-dasharray="4 3"/>
    <circle cx="240" cy="138" r="5" fill="#5528c9"/><text x="252" y="136" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">T (2:1)</text>
    <circle cx="240" cy="146" r="4" fill="#0d6e7a"/><text x="336" y="102" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">O (${s==='latn'?'opisana':'описана'})</text>
    <text x="336" y="126" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">S (${s==='latn'?'upisana':'уписана'})</text>
    <text x="336" y="150" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">T (${s==='latn'?'težište':'тежиште'})</text>
    <text x="336" y="174" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#b45309">H (${s==='latn'?'ortocentar':'ортоцентар'})</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Četiri značajne tačke trougla: O, S, T i H':'Четири значајне тачке троугла: O, S, T и H'}</text>
  `,'Značajne tačke trougla'),

  'g6-konstrukcije-trouglova':s=>svgBase(`
    <line x1="74" y1="214" x2="366" y2="214" stroke="var(--ppt-svg-ink)" stroke-width="2.8"/>
    <path d="M 192 84 A 145 145 0 0 1 268 122" fill="none" stroke="#0d6e7a" stroke-width="2.2" stroke-dasharray="5 4"/>
    <path d="M 194 128 A 140 140 0 0 1 278 86" fill="none" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 4"/>
    <polygon points="96,214 344,214 234,104" fill="rgba(13,110,122,0.12)" stroke="#5528c9" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="96" cy="214" r="5" fill="#0d6e7a"/><circle cx="344" cy="214" r="5" fill="#e11d48"/><circle cx="234" cy="104" r="5.5" fill="#5528c9"/>
    <text x="96" y="234" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">A</text>
    <text x="344" y="234" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">B</text>
    <text x="234" y="90" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">C = k₁ ∩ k₂</text>
    <text x="150" y="152" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">b</text>
    <text x="302" y="152" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">a</text>
    <text x="220" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">c</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='latn'?'1. Analiza → 2. Konstrukcija → 3. Dokaz → 4. Diskusija':'1. Анализа → 2. Конструкција → 3. Доказ → 4. Дискусија'}</text>
  `,'Konstrukcija trougla')
};

/* Registracija 8 opširnih 9-slajdnih lekcija oblasti Trougao */
R({
  'g6-pojam-vrste-trougla':{
    richMode:true,
    svg:SVGS['g6-pojam-vrste-trougla'],
    summary:'Trougao je najčvršća geometrijska figura određena sa tri nekolinearne tačke (temena), tri stranice i tri unutrašnja ugla — klasifikujemo ga po stranicama i po uglovima.',
    realLife:'Mostovi, kranovi, krovne konstrukcije i Ajfelov toranj napravljeni su od mreže trouglova zato što je trougao jedini mnogougao koji ne može da promeni oblik bez promene dužine stranica!',
    goals:[
      'Da pravilno obeležiš temena, stranice i uglove trougla (naspram A leži a i ugao α)',
      'Da razvrstaš trougao prema stranicama (raznostranični, jednakokraki, jednakostranični) i prema uglovima (oštrougli, pravougli, tupougli)',
      'Da računaš obim i nepoznate stranice jednakokrakog i jednakostraničnog trougla'
    ],
    keyIdea:'Svaki trougao opisujemo na DVA nezavisna načina: prema dužini stranica i prema veličini najvećeg ugla. Naspram temena A uvek leži stranica a, naspram B stranica b, a naspram C stranica c.',
    formula:'O = a + b + c   |   Jednakokraki: O = a + 2b   |   Jednakostranični: O = 3a',
    keyFacts:[
      'Prema stranicama: raznostranični (sve različite), jednakokraki (dva jednaka kraka b = c i osnovica a), jednakostranični (a = b = c).',
      'Prema uglovima: oštrougli (sva tri oštra < 90°), pravougli (jedan prav = 90°), tupougli (jedan tup > 90°).',
      'U pravouglom trouglu stranica naspram pravog ugla zove se hipotenuza (najduža), a druge dve su katete.',
      'Jednakostranični trougao je poseban slučaj jednakokrakog (svaka stranica može biti osnovica) i uvek je oštrougli.'
    ],
    visualTitle:'Dvostruka klasifikacija svakog trougla',
    visualLead:'Jedan isti trougao dobija po jednu oznaku iz obe podele (npr. pravougli jednakokraki):',
    cases:[
      {label:'Jednakostranični',rule:'Sve tri stranice jednake (a = b = c) i sva tri ugla jednaka 60°.',example:'a = 7 cm ⇒ O = 3 · 7 = 21 cm'},
      {label:'Jednakokraki',rule:'Dve stranice jednake (kraci b), treća je osnovica a; uglovi na osnovici su jednaki.',example:'a = 6 cm, b = 9 cm ⇒ O = 6 + 2·9 = 24 cm'},
      {label:'Pravougli trougao',rule:'Ima jedan prav ugao (90°); dve katete grade prav ugao, hipotenuza je naspram 90°.',example:'Katete 6 cm i 8 cm, hipotenuza 10 cm'},
      {label:'Tupougli trougao',rule:'Ima tačno jedan tup ugao (> 90°) i dva oštra ugla.',example:'Uglovi: 110°, 40°, 30°'}
    ],
    strategy:[
      'Nacrtaj skicu i odmah obeleži temena A, B, C (suprotno od kazaljke na satu) i naspramne stranice a, b, c.',
      'Kod jednakokrakog trougla jasno odvoj šta je osnovica a, a šta je krak b — proveri tekst zadatka!',
      'Za obim jednakokrakog trougla koristi O = a + 2b: ako tražiš krak, onda b = (O − a) : 2.',
      'Ako zadatak ne kaže koja stranica je osnovica a koja krak, proveri oba moguća slučaja (uz uslov trougla)!'
    ],
    checkTip:'Uvek proveri dve stvari: da li si obim podelio sa 2 (za krak) ili sa 3 (za jednakostranični) i da li zbir dve kraće stranice zaista prelazi najdužu!',
    pitfall:'Najčešća greška u jednakokrakom trouglu: učenici zamene osnovicu i krak (sabiraju 2a + b umesto a + 2b) ili zaborave da jednakostranični trougao jeste i jednakokraki!',
    wrongRight:[
      {wrong:'Jednakokraki trougao: osnovica 8 cm, krak 5 cm ⇒ O = 2·8 + 5 = 21 cm',right:'O = 8 + 2·5 = 18 cm',why:'Kraci su dve jednake stranice (po 5 cm), a osnovica (8 cm) je jedna.'},
      {wrong:'Trougao može imati dva prava ili dva tupa ugla.',right:'Trougao može imati NAJVIŠE jedan prav ili jedan tup ugao.',why:'Već dva prava ugla daju 90° + 90° = 180°, pa za treći ugao ne bi ostalo ništa.'}
    ],
    quickChecks:[
      {q:'Obim jednakokrakog trougla je 32 cm, a osnovica je 10 cm. Koliki je krak?',a:'b = (32 − 10) : 2 = 22 : 2 = 11 cm.'},
      {q:'Kako se zove najduža stranica pravouglog trougla?',a:'Hipotenuza (leži naspram pravog ugla od 90°).'}
    ],
    remember:'Svaki trougao ima tačno 3 temena, 3 stranice, 3 ugla i dve „lične karte“: po stranicama i po uglovima!',
    examples:[
      {
        title:'Obim i krak jednakokrakog trougla (Osnovni)',
        statement:'Obim jednakokrakog trougla je 38 cm, a njegova osnovica je 12 cm. Izračunaj dužinu kraka tog trougla.',
        steps:[
          'Zapišemo formulu za obim jednakokrakog trougla: O = a + 2b.',
          'Uvrstimo poznate vrednosti: 38 = 12 + 2b ⇒ 2b = 38 − 12 = 26 cm.',
          'Podelimo sa 2: b = 26 : 2 = 13 cm. Provera: 12 + 13 + 13 = 38 cm ✓.'
        ],
        answer:'Krak jednakokrakog trougla iznosi b = 13 cm.'
      },
      {
        title:'Jednakokraki trougao zadat razlikom stranica (Srednji)',
        statement:'Krak jednakokrakog trougla je za 4 cm duži od osnovice, a obim trougla je 47 cm. Odredi dužine svih stranica trougla.',
        steps:[
          'Obeležimo osnovicu sa a. Tada je svaki krak b = a + 4.',
          'Obim je O = a + 2b = a + 2 · (a + 4) = 3a + 8.',
          'Rešavamo jednačinu: 3a + 8 = 47 ⇒ 3a = 39 ⇒ a = 13 cm.',
          'Krak je b = 13 + 4 = 17 cm. Provera: 13 + 17 + 17 = 47 cm ✓.'
        ],
        answer:'Osnovica a = 13 cm, a kraci b = c = 17 cm.'
      },
      {
        title:'Dva moguća slučaja bez naznake osnovice (Napredni)',
        statement:'Dve stranice jednakokrakog trougla imaju dužine 7 cm i 15 cm. Odredi obim tog trougla.',
        steps:[
          'Slučaj 1: osnovica je 15 cm, a kraci po 7 cm. Provera: 7 + 7 = 14 < 15 — TAKAV TROUGAO NE POSTOJI!',
          'Slučaj 2: osnovica je 7 cm, a kraci po 15 cm. Provera: 7 + 15 = 22 > 15 ✓ (trougao postoji).',
          'Izračunamo obim: O = 7 + 15 + 15 = 37 cm.'
        ],
        answer:'Jedini mogući trougao ima stranice 7 cm, 15 cm, 15 cm i obim O = 37 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj obim jednakostraničnog trougla čija je stranica a = 14 cm, a zatim odredi stranicu jednakostraničnog trougla čiji je obim 54 cm.',hint:'O = 3a, pa je a = O : 3.',steps:['O = 3 · 14 = 42 cm.','a = 54 : 3 = 18 cm.'],answer:'O = 42 cm;  a = 18 cm.'},
      {level:'basic',prompt:'Osnovica jednakokrakog trougla je 14 cm, a krak je 9 cm. Izračunaj obim trougla.',hint:'O = a + 2b.',steps:['O = 14 + 2 · 9 = 14 + 18 = 32 cm.'],answer:'O = 32 cm.'},
      {level:'medium',prompt:'Obim jednakokrakog trougla je 52 cm, a krak je 19 cm. Izračunaj osnovicu a.',hint:'a = O − 2b.',steps:['2b = 2 · 19 = 38 cm.','a = 52 − 38 = 14 cm.'],answer:'a = 14 cm.'},
      {level:'medium',prompt:'Krak jednakokrakog trougla je dva puta duži od osnovice, a obim trougla je 65 cm. Odredi sve stranice trougla.',hint:'Ako je b = 2a, tada je O = a + 2 · (2a) = 5a.',steps:['5a = 65 ⇒ a = 13 cm.','b = 2 · 13 = 26 cm. Provera: 13 + 26 + 26 = 65 cm ✓.'],answer:'a = 13 cm, b = c = 26 cm.'},
      {level:'advanced',prompt:'Jednakostranični i jednakokraki trougao imaju jednake obime. Stranica jednakostraničnog trougla je 16 cm, a osnovica jednakokrakog je za 6 cm kraća od kraka. Odredi stranice jednakokrakog trougla.',hint:'Najpre izračunaj zajednički obim O = 3 · 16 = 48 cm.',steps:['O = 3 · 16 = 48 cm.','Neka je osnovica a, pa je krak b = a + 6.','a + 2(a + 6) = 48 ⇒ 3a + 12 = 48 ⇒ 3a = 36 ⇒ a = 12 cm, b = 18 cm.'],answer:'a = 12 cm, b = c = 18 cm.'},
      {level:'advanced',prompt:'Stranice trougla su tri uzastopna parna broja, a njegov obim je 54 cm. Odredi dužine stranica i vrstu trougla po stranicama.',hint:'Obeleži stranice sa n − 2, n i n + 2.',steps:['(n − 2) + n + (n + 2) = 54 ⇒ 3n = 54 ⇒ n = 18 cm.','Stranice su 16 cm, 18 cm i 20 cm (sve različite → raznostranični trougao).'],answer:'16 cm, 18 cm i 20 cm (raznostranični trougao).'}
    ]
  },

  'g6-zbir-uglova-trougla':{
    richMode:true,
    svg:SVGS['g6-zbir-uglova-trougla'],
    summary:'Zbir unutrašnjih uglova svakog trougla uvek je tačno 180° — bez obzira na njegov oblik i veličinu!',
    realLife:'Geodeti i piloti proveravaju tačnost merenja na terenu tako što izmere sva tri ugla trougla: ako njihov zbir nije 180°, odmah znaju da je u merenju nastala greška!',
    goals:[
      'Da razumeš geometrijski dokaz teoreme α + β + γ = 180° preko paralelne prave',
      'Da izračunaš nepoznate uglove u opštem, pravouglom i jednakokrakom trouglu',
      'Da rešiš zadatke gde su uglovi zadati razlikom, umnoškom ili razmerom (npr. 2 : 3 : 4)'
    ],
    keyIdea:'Kroz teme C povučemo pravu p ∥ AB: naizmenični uglovi prenesu α i β pored ugla γ u jedno opruženo polje od 180°, odakle sledi α + β + γ = 180°!',
    formula:'α + β + γ = 180°   |   Pravougli: α + β = 90°   |   Jednakokraki: α + 2β = 180°',
    keyFacts:[
      'U svakom pravouglom trouglu zbir dva oštra ugla je tačno 90° (oni su komplementni).',
      'U jednakostraničnom trouglu sva tri ugla su jednaka: 180° : 3 = 60°.',
      'U jednakokrakom trouglu uglovi na osnovici su jednaki (β = γ), pa je ugao pri vrhu α = 180° − 2β, a ugao na osnovici β = (180° − α) : 2.',
      'Kada računaš u stepenima i minutima, pamti: 180° = 179° 60′ i 90° = 89° 60′!'
    ],
    visualTitle:'Četiri najčešća tipa zadataka za 180°',
    visualLead:'Prepoznaj tip trougla i odmah izaberi najbržu jednačinu:',
    cases:[
      {label:'Dva poznata ugla',rule:'Treći ugao dobijaš oduzimanjem zbira poznata dva od 180°.',example:'α = 48°, β = 67° ⇒ γ = 180° − 115° = 65°'},
      {label:'Pravougli trougao',rule:'Pošto je γ = 90°, drugi oštar ugao je 90° − α.',example:'α = 34° ⇒ β = 90° − 34° = 56°'},
      {label:'Jednakokraki (dat vrh)',rule:'Oduzmi ugao pri vrhu od 180° pa podeli na dva jednaka ugla na osnovici.',example:'vrh 40° ⇒ na osnovici (180° − 40°):2 = 70°'},
      {label:'Razmera uglova',rule:'Obeleži uglove sa k·a, k·b, k·c i izjednači zbir sa 180°.',example:'2:3:4 ⇒ 9k = 180° ⇒ k = 20° (40°, 60°, 80°)'}
    ],
    strategy:[
      'Uvek napiši jednačinu α + β + γ = 180° pre bilo kakvog računa.',
      'Kod stepena i minuta: saberi najpre poznate uglove (ako minuti pređu 60′, prebaci 1°), pa oduzmi od 179° 60′.',
      'Kod jednakokrakog trougla PAZI da li je zadati ugao pri vrhu ili na osnovici — ako je < 90° i nije naglašeno, postoje DVA rešenja!',
      'Na kraju obavezno saberi sva tri dobijena ugla i proveri da li je zbir tačno 180°.'
    ],
    checkTip:'Brza provera: saberi jedinice stepena (npr. 48 + 67 + 65 → 8+7+5 = 20, završava se na 0) i proveri ceo zbir = 180°!',
    pitfall:'Kod jednakokrakog trougla učenici često previde drugi slučaj kada zadatak kaže samo „jedan ugao jednakokrakog trougla je 50°“ (može biti pri vrhu → 50°, 65°, 65°, ILI na osnovici → 50°, 50°, 80°!).',
    wrongRight:[
      {wrong:'180° − 42° 35′ = 138° 25′',right:'179° 60′ − 42° 35′ = 137° 25′',why:'Kad „pozajmiš“ 1° = 60′, ostaje 179°, a ne 180°!'},
      {wrong:'Jednakokraki trougao ima ugao 100° ⇒ uglovi mogu biti 100°, 100°...',right:'Tup ugao (100°) može biti SAMO pri vrhu ⇒ 100°, 40°, 40°.',why:'Dva ugla od 100° već bi dala 200° > 180°, što je nemoguće!'}
    ],
    quickChecks:[
      {q:'Koliki je treći ugao trougla ako su dva ugla 53° i 72°?',a:'γ = 180° − (53° + 72°) = 180° − 125° = 55°.'},
      {q:'Jedan ugao jednakokrakog trougla je 110°. Koliki su ostali uglovi?',a:'Pošto je 110° > 90°, on je pri vrhu; uglovi na osnovici su (180° − 110°) : 2 = 35° i 35°.'}
    ],
    remember:'α + β + γ = 180° je najvažnija formula geometrije trougla — uvek proveri da li je zbir tvoja tri ugla tačno 180°!',
    examples:[
      {
        title:'Treći ugao u stepenima i minutima (Osnovni)',
        statement:'Izračunaj ugao γ trougla ABC ako je α = 46° 25′ i β = 78° 50′.',
        steps:[
          'Saberemo poznate uglove: α + β = 46° 25′ + 78° 50′ = 124° 75′ = 125° 15′.',
          'Oduzmemo od 180° = 179° 60′: γ = 179° 60′ − 125° 15′ = 54° 45′.',
          'Provera: 125° 15′ + 54° 45′ = 179° 60′ = 180° ✓.'
        ],
        answer:'γ = 54° 45′.'
      },
      {
        title:'Dva slučaja kod jednakokrakog trougla (Srednji)',
        statement:'Jedan ugao jednakokrakog trougla iznosi 52°. Odredi ostale uglove tog trougla.',
        steps:[
          'Pošto je 52° < 90°, taj ugao može biti i pri vrhu i na osnovici — postoje dva rešenja!',
          'Slučaj 1 (ugao pri vrhu = 52°): uglovi na osnovici su (180° − 52°) : 2 = 128° : 2 = 64° i 64°.',
          'Slučaj 2 (ugao na osnovici = 52°): drugi ugao na osnovici je 52°, a pri vrhu je 180° − 2 · 52° = 76°.'
        ],
        answer:'I slučaj: 52°, 64°, 64°;  II slučaj: 52°, 52°, 76°.'
      },
      {
        title:'Uglovi zadati razmerom i jednačinom (Napredni)',
        statement:'Unutrašnji uglovi trougla odnose se kao 2 : 3 : 5. Odredi uglove i vrstu tog trougla prema uglovima.',
        steps:[
          'Obeležimo uglove sa α = 2k, β = 3k i γ = 5k.',
          'Zbir je 2k + 3k + 5k = 180° ⇒ 10k = 180° ⇒ k = 18°.',
          'Dobijamo: α = 36°, β = 54°, γ = 90° (provera: 36 + 54 + 90 = 180° ✓).',
          'Pošto je γ = 90°, trougao je PRAVOUGLI!'
        ],
        answer:'Uglovi su 36°, 54° i 90° — trougao je pravougli.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj nepoznati ugao trougla ako je: a) α = 64°, β = 49°;  b) α = 105°, γ = 28°.',hint:'Oduzmi zbir poznata dva ugla od 180°.',steps:['a) γ = 180° − (64° + 49°) = 180° − 113° = 67°.','b) β = 180° − (105° + 28°) = 180° − 133° = 47°.'],answer:'a) γ = 67°;  b) β = 47°.'},
      {level:'basic',prompt:'Jedan oštar ugao pravouglog trougla je 37° 40′. Izračunaj drugi oštar ugao.',hint:'U pravouglom trouglu zbir oštrih uglova je 90° = 89° 60′.',steps:['β = 89° 60′ − 37° 40′ = 52° 20′.'],answer:'β = 52° 20′.'},
      {level:'medium',prompt:'Ugao pri vrhu jednakokrakog trougla je za 30° veći od ugla na osnovici. Odredi sve uglove trougla.',hint:'Neka je ugao na osnovici x, pa je ugao pri vrhu x + 30°.',steps:['x + x + (x + 30°) = 180° ⇒ 3x = 150° ⇒ x = 50°.','Ugao pri vrhu je 50° + 30° = 80°.'],answer:'50°, 50° i 80°.'},
      {level:'medium',prompt:'Izračunaj uglove trougla ako je β za 18° veći od α, a γ je dva puta veći od α.',hint:'Izrazi sve preko α: α + (α + 18°) + 2α = 180°.',steps:['4α + 18° = 180° ⇒ 4α = 162° ⇒ α = 40° 30′.','β = 58° 30′, γ = 81°. Provera: 40°30′ + 58°30′ + 81° = 180° ✓.'],answer:'α = 40° 30′, β = 58° 30′, γ = 81°.'},
      {level:'advanced',prompt:'Uglovi trougla odnose se kao 3 : 4 : 5. Izračunaj ih i odredi vrstu trougla prema uglovima.',hint:'3k + 4k + 5k = 12k = 180°.',steps:['12k = 180° ⇒ k = 15°.','α = 45°, β = 60°, γ = 75°. Svi su manji od 90° → oštrougli trougao.'],answer:'45°, 60°, 75° (oštrougli trougao).'},
      {level:'advanced',prompt:'U trouglu ABC je α = 56° i β = 74°. Odredi oštar ugao pod kojim se seku simetrale uglova α i β (u tački S).',hint:'U trouglu ABS uglovi su α/2 = 28° i β/2 = 37°!',steps:['∠SAB = 56° : 2 = 28°;  ∠SBA = 74° : 2 = 37°.','∠ASB = 180° − (28° + 37°) = 115° (tup ugao).','Uporedni oštar ugao preseka simetrala je 180° − 115° = 65°.'],answer:'Oštar ugao preseka je 65° (tup ugao ∠ASB = 115°).'}
    ]
  },

  'g6-spoljasnji-uglovi-trougla':{
    richMode:true,
    svg:SVGS['g6-spoljasnji-uglovi-trougla'],
    summary:'Spoljašnji ugao trougla je uporedan svom unutrašnjem uglu (zbir 180°), jednak je zbiru dva nesusedna unutrašnja ugla, a zbir sva tri spoljašnja ugla je uvek 360°!',
    realLife:'Kad robot ili automobil obiđe trouglastu stazu i vrati se na početni pravac, na svakom uglu skrene tačno za spoljašnji ugao — ukupno okretanje u punom krugu je uvek 360°!',
    goals:[
      'Da povežeš svaki unutrašnji i njegov spoljašnji ugao (α + α₁ = 180°)',
      'Da direktno koristiš teoremu o spoljašnjem uglu: α₁ = β + γ',
      'Da primeniš zbir spoljašnjih uglova α₁ + β₁ + γ₁ = 360° u jednačinama i razmerama'
    ],
    keyIdea:'Produživanjem jedne stranice trougla dobijamo spoljašnji ugao. Pošto je α + α₁ = 180° i α + β + γ = 180°, odmah sledi najkorisnija prečica u geometriji: α₁ = β + γ!',
    formula:'α + α₁ = 180°   |   α₁ = β + γ   |   α₁ + β₁ + γ₁ = 360°',
    keyFacts:[
      'Spoljašnji ugao je UVEK strogo veći od svakog od dva nesusedna unutrašnja ugla (α₁ > β i α₁ > γ).',
      'Spoljašnji ugao jednakostraničnog trougla je 180° − 60° = 120° (3 · 120° = 360°).',
      'Ako je spoljašnji ugao oštar (< 90°), njegov susedni unutrašnji ugao je TUP (> 90°)!',
      'Zbir spoljašnjih uglova svakog trougla (po jedan pri svakom temenu) iznosi tačno 360°.'
    ],
    visualTitle:'Tri ključne veze spoljašnjih uglova',
    visualLead:'Izaberi vezu koja najbrže vodi do rešenja:',
    cases:[
      {label:'Uporedni par (180°)',rule:'Unutrašnji i susedni spoljašnji ugao čine opružen ugao.',example:'β₁ = 125° ⇒ β = 180° − 125° = 55°'},
      {label:'Zbir nesusednih',rule:'Spoljašnji ugao jednak je zbiru druga dva unutrašnja ugla.',example:'α = 45°, γ = 65° ⇒ β₁ = 45° + 65° = 110°'},
      {label:'Zbir spoljašnjih (360°)',rule:'Sva tri spoljašnja ugla zajedno daju pun ugao od 360°.',example:'α₁ = 110°, β₁ = 135° ⇒ γ₁ = 360° − 245° = 115°'},
      {label:'Jednakokraki trougao',rule:'Spoljašnji ugao pri vrhu jednak je dvostrukom uglu na osnovici (α₁ = 2β).',example:'α₁ = 130° ⇒ β = γ = 65°, α = 50°'}
    ],
    strategy:[
      'Čim vidiš dat spoljašnji ugao α₁, odmah zapiši α = 180° − α₁ I zapamti da je β + γ = α₁.',
      'Ako su data dva spoljašnja ugla, najbrže je izračunati treći iz α₁ + β₁ + γ₁ = 360°.',
      'Kod zadataka sa razmerom spoljašnjih uglova (npr. 4 : 5 : 6), zbir izjednači sa 360° (NE sa 180°!).',
      'Proveri logiku: zbir unutrašnjih mora biti 180°, a zbir spoljašnjih 360°.'
    ],
    checkTip:'Brza provera: za svaki ugao proveri α + α₁ = 180°, za unutrašnje α + β + γ = 180°, i za spoljašnje α₁ + β₁ + γ₁ = 360°!',
    pitfall:'Najčešća greška: učenici stave da je zbir spoljašnjih uglova 180° (umesto 360°) ili da je spoljašnji ugao jednak zbiru susednog i jednog drugog ugla!',
    wrongRight:[
      {wrong:'Spoljašnji uglovi su u razmeri 3:4:5 ⇒ 12k = 180°',right:'12k = 360° ⇒ k = 30° (90°, 120°, 150°)',why:'Zbir spoljašnjih uglova je 360°, a ne 180°!'},
      {wrong:'Ako je β₁ = 115° i α = 45°, onda je β = 115° − 45° = 70°',right:'γ = 115° − 45° = 70°, a susedni β = 180° − 115° = 65°.',why:'β₁ je jednak zbiru NESUSEDNIH uglova α + γ (ne α + β)!'}
    ],
    quickChecks:[
      {q:'Dva unutrašnja ugla trougla su 38° i 77°. Koliki je spoljašnji ugao kod trećeg temena?',a:'38° + 77° = 115° (ne moraš ni da računaš treći unutrašnji!).'},
      {q:'Dva spoljašnja ugla trougla su 120° i 145°. Koliki je treći spoljašnji ugao?',a:'360° − (120° + 145°) = 360° − 265° = 95°.'}
    ],
    remember:'Spoljašnji ugao = zbir dva nesusedna unutrašnja (α₁ = β + γ), a sva tri spoljašnja zajedno daju pun krug od 360°!',
    examples:[
      {
        title:'Primena formule β₁ = α + γ (Osnovni)',
        statement:'Spoljašnji ugao kod temena B trougla ABC iznosi β₁ = 128°, a unutrašnji ugao α = 53°. Izračunaj sve unutrašnje uglove trougla.',
        steps:[
          'Susedni unutrašnji ugao je β = 180° − β₁ = 180° − 128° = 52°.',
          'Iz teoreme o spoljašnjem uglu: β₁ = α + γ ⇒ γ = 128° − 53° = 75°.',
          'Provera: α + β + γ = 53° + 52° + 75° = 180° ✓.'
        ],
        answer:'α = 53°, β = 52°, γ = 75°.'
      },
      {
        title:'Jednakokraki trougao i spoljašnji ugao (Srednji)',
        statement:'Spoljašnji ugao na osnovici jednakokrakog trougla iznosi 112°. Odredi sve unutrašnje uglove tog trougla.',
        steps:[
          'Unutrašnji ugao na osnovici je β = 180° − 112° = 68°.',
          'Pošto je trougao jednakokraki, i drugi ugao na osnovici je γ = 68°.',
          'Ugao pri vrhu je α = 180° − 2 · 68° = 180° − 136° = 44°.'
        ],
        answer:'Unutrašnji uglovi su 44°, 68° i 68°.'
      },
      {
        title:'Razmera spoljašnjih uglova (Napredni)',
        statement:'Spoljašnji uglovi trougla odnose se kao 4 : 5 : 6. Odredi sve unutrašnje uglove tog trougla.',
        steps:[
          'Zbir spoljašnjih uglova je 360°: 4k + 5k + 6k = 360° ⇒ 15k = 360° ⇒ k = 24°.',
          'Spoljašnji uglovi su: α₁ = 96°, β₁ = 120°, γ₁ = 144° (zbir = 360° ✓).',
          'Unutrašnji uglovi su njihovi suplementi: α = 84°, β = 60°, γ = 36° (zbir = 180° ✓).'
        ],
        answer:'Unutrašnji uglovi su 84°, 60° i 36°.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Unutrašnji uglovi trougla su α = 42° i β = 83°. Izračunaj spoljašnji ugao γ₁ bez računanja ugla γ.',hint:'Koristi γ₁ = α + β.',steps:['γ₁ = 42° + 83° = 125°.'],answer:'γ₁ = 125°.'},
      {level:'basic',prompt:'Dva spoljašnja ugla trougla su α₁ = 132° i β₁ = 118°. Odredi treći spoljašnji ugao γ₁ i unutrašnji ugao γ.',hint:'α₁ + β₁ + γ₁ = 360°, pa γ = 180° − γ₁.',steps:['γ₁ = 360° − (132° + 118°) = 360° − 250° = 110°.','γ = 180° − 110° = 70°.'],answer:'γ₁ = 110°, γ = 70°.'},
      {level:'medium',prompt:'Spoljašnji ugao kod temena C iznosi 136°, a nesusedni unutrašnji uglovi α i β razlikuju se za 24° (α > β). Odredi sve uglove trougla.',hint:'α + β = 136° i α − β = 24°.',steps:['γ = 180° − 136° = 44°.','Sabiranjem jednačina: 2α = 160° ⇒ α = 80°, pa β = 56°.'],answer:'α = 80°, β = 56°, γ = 44°.'},
      {level:'medium',prompt:'Spoljašnji ugao pri vrhu jednakokrakog trougla je 148°. Odredi sve unutrašnje uglove trougla.',hint:'Spoljašnji ugao pri vrhu jednak je 2β!',steps:['2β = 148° ⇒ β = γ = 74°.','α = 180° − 148° = 32°.'],answer:'32°, 74° i 74°.'},
      {level:'advanced',prompt:'Jedan spoljašnji ugao trougla je četiri puta veći od svog susednog unutrašnjeg ugla, a preostala dva unutrašnja ugla odnose se kao 2 : 3. Odredi sve unutrašnje uglove trougla.',hint:'α + 4α = 180° ⇒ α = 36°, pa je β + γ = α₁ = 144°.',steps:['5α = 180° ⇒ α = 36°, α₁ = 144°.','2k + 3k = 144° ⇒ 5k = 144° ⇒ k = 28° 48′.','β = 57° 36′, γ = 86° 24′.'],answer:'36°, 57° 36′ i 86° 24′.'},
      {level:'advanced',prompt:'Spoljašnji uglovi trougla su u razmeri 3 : 4 : 5. Odredi sve unutrašnje uglove i vrstu trougla.',hint:'3k + 4k + 5k = 360°.',steps:['12k = 360° ⇒ k = 30° ⇒ spoljašnji su 90°, 120°, 150°.','Unutrašnji su 90°, 60°, 30° — pravougli trougao.'],answer:'90°, 60°, 30° (pravougli trougao).'}
    ]
  },

  'g6-uglovi-transverzala':{
    richMode:true,
    svg:SVGS['g6-uglovi-transverzala'],
    summary:'Kada prava (transverzala) preseče dve paralelne prave, nastaje 8 uglova koji imaju samo DVE veličine: oštar ugao α i njegov suplement β = 180° − α!',
    realLife:'Železničke šine koje preseca put, stepenice sa paralelnom ogradom ili zebrasti pešački prelaz — na svakom preseku pojavljuju se identični parovi saglasnih i naizmeničnih uglova!',
    goals:[
      'Da prepoznaš saglasne, naizmenične i suprotne uglove na transverzali',
      'Da koristiš jednakost saglasnih/naizmeničnih i suplementnost suprotnih uglova kod p ∥ q',
      'Da primeniš pravilo za uglove sa paralelnim i normalnim kracima'
    ],
    keyIdea:'Kod dve paralelne prave p ∥ q presečene transverzalom t, bilo koja dva od 8 uglova su ili JEDNAKA (ako su oba oštra ili oba tupa) ili SUPLEMENTNA — zbir im je 180° (ako je jedan oštar a drugi tup)!',
    formula:'p ∥ q:  Saglasni: α = α₁   |   Naizmenični: α₂ = α₁   |   Suprotni: α₂ + β = 180°',
    keyFacts:[
      'Saglasni uglovi (slovo F) leže na istoj strani transverzale i istog su položaja — jednaki su kada je p ∥ q.',
      'Naizmenični uglovi (slovo Z) leže sa različitih strana transverzale — jednaki su kada je p ∥ q.',
      'Suprotni uglovi (slovo C/U) leže sa iste strane transverzale između paralelnih pravih — suplementni su (zbir 180°).',
      'Uglovi sa paralelnim kracima (kao i uglovi sa normalnim kracima) ili su JEDNAKI ili su SUPLEMENTNI (zbir 180°).'
    ],
    visualTitle:'Prepoznavanje parova uglova pomoću slova F, Z i C',
    visualLead:'Vizuelna mapa za trenutno prepoznavanje na crtežu:',
    cases:[
      {label:'Saglasni (slovo F)',rule:'Ista strana transverzale, jedan unutra, jedan spolja → JEDNAKI.',example:'α = 62° ⇒ α₁ = 62°'},
      {label:'Naizmenični (slovo Z)',rule:'Suprotne strane transverzale, oba unutra (ili oba spolja) → JEDNAKI.',example:'α₂ = 62° ⇒ α₁ = 62°'},
      {label:'Suprotni (slovo C)',rule:'Ista strana transverzale, oba unutra (ili oba spolja) → ZBIR 180°.',example:'α₂ = 62° ⇒ β = 180° − 62° = 118°'},
      {label:'Paralelni / normalni kraci',rule:'Dva ugla iste vrste (oba oštra ili oba tupa) su jednaka; različite vrste → 180°.',example:'Oštar 55° i tup ugao sa ∥ kracima ⇒ 125°'}
    ],
    strategy:[
      'Proveri najpre da li je dato da su prave PARALELNE (p ∥ q) — jednakost važi SAMO tada!',
      'Pronađi jedan ugao α i odmah obeleži sve jednake (unakrsni, saglasni, naizmenični), a preostala 4 su 180° − α.',
      'Kod složenijih figura sa „prelomljenom“ linijom između p i q, povuci pomoćnu paralelnu pravu kroz prelom!',
      'Kod uglova sa paralelnim/normalnim kracima proveri da li zadatak kaže da su oba oštra ili se razlikuju.'
    ],
    checkTip:'Zapamti zlatnu proveru: na celoj transverzali kod p ∥ q postoje samo dve vrednosti uglova i njihov zbir mora biti tačno 180°!',
    pitfall:'Učenici često pomešaju naizmenične (jednaki!) i suprotne uglove (zbir 180°!), pa izjednače dva suprotna ugla koja su očigledno jedan oštar a drugi tup.',
    wrongRight:[
      {wrong:'Dva suprotna ugla na paralelnim pravama su jednaka: 3x = 2x + 30°',right:'Suprotni uglovi su suplementni: 3x + (2x + 30°) = 180°',why:'Suprotni uglovi (oblik slova C) imaju zbir 180°, a ne jednakost!'},
      {wrong:'Ako su dva ugla sa paralelnim kracima različita, nemaju vezu.',right:'Ako nisu jednaki, obavezno su suplementni (α + β = 180°)!',why:'Dva ugla sa paralelnim ili normalnim kracima uvek zadovoljavaju α = β ili α + β = 180°.'}
    ],
    quickChecks:[
      {q:'Jedan od 8 uglova koje transverzala gradi sa p ∥ q je 74°. Koliki su ostali uglovi?',a:'Četiri ugla imaju po 74°, a druga četiri po 180° − 74° = 106°.'},
      {q:'Dva unutrašnja suprotna ugla na p ∥ q razlikuju se za 40°. Koliki su ti uglovi?',a:'α + β = 180° i α − β = 40° ⇒ α = 110°, β = 70°.'}
    ],
    remember:'Slovo F = saglasni (jednaki), slovo Z = naizmenični (jednaki), slovo C = suprotni (zbir 180°)!',
    examples:[
      {
        title:'Suprotni uglovi zadati razlikom (Osnovni)',
        statement:'Dve paralelne prave presečene su transverzalom. Jedan unutrašnji ugao je za 36° veći od njemu suprotnog unutrašnjeg ugla. Odredi sve uglove na transverzali.',
        steps:[
          'Unutrašnji suprotni uglovi su suplementni: α + β = 180°.',
          'Neka je β = x, tada je α = x + 36°.',
          'x + (x + 36°) = 180° ⇒ 2x = 144° ⇒ x = 72°.',
          'Dakle, 4 ugla iznose po 72°, a druga 4 po 72° + 36° = 108° (provera: 72° + 108° = 180° ✓).'
        ],
        answer:'Četiri ugla po 72° i četiri ugla po 108°.'
      },
      {
        title:'Uglovi sa normalnim kracima u razmeri (Srednji)',
        statement:'Dva ugla sa normalnim kracima nisu jednaka i odnose se kao 4 : 5. Izračunaj veličine tih uglova.',
        steps:[
          'Pošto dva ugla sa normalnim kracima nisu jednaka, oni su suplementni: α + β = 180°.',
          'Postavimo α = 4k, β = 5k ⇒ 4k + 5k = 180° ⇒ 9k = 180° ⇒ k = 20°.',
          'α = 80°, β = 100°.'
        ],
        answer:'α = 80° i β = 100°.'
      },
      {
        title:'Prelomljena linija između paralelnih pravih (Napredni)',
        statement:'Između paralelnih pravih p ∥ q nacrtana je izlomljena linija A–M–B tako da duž AM sa pravom p gradi ugao 38°, a duž BM sa pravom q (sa iste strane) gradi ugao 47°. Odredi ugao ∠AMB.',
        steps:[
          'Kroz tačku M povučemo pomoćnu pravu r paralelnu sa p i q (r ∥ p ∥ q).',
          'Prava r deli ugao ∠AMB na dva dela: gornji deo je naizmeničan uglu 38°, pa iznosi 38°.',
          'Donji deo je naizmeničan uglu 47°, pa iznosi 47°.',
          'Ukupan ugao je ∠AMB = 38° + 47° = 85°.'
        ],
        answer:'∠AMB = 85°.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Paralelne prave p i q presečene su transverzalom t tako da je jedan ugao 124°. Odredi veličine svih 8 uglova.',hint:'Četiri ugla su jednaka datom, a četiri su njegov suplement.',steps:['180° − 124° = 56°.','Četiri ugla imaju po 124° i četiri po 56°.'],answer:'Četiri po 124° i četiri po 56°.'},
      {level:'basic',prompt:'Dva saglasna ugla na paralelnim pravama p i q jednaka su. Jedan iznosi 75°, a drugi je zapisan kao 2 · x + 15°. Izračunaj x.',hint:'Saglasni uglovi su jednaki: 2 · x + 15° = 75°!',steps:['2 · x = 75° − 15° = 60° ⇒ x = 30°.','Provera: 2 · 30° + 15° = 75° ✓.'],answer:'x = 30°.'},
      {level:'medium',prompt:'Dva unutrašnja suprotna ugla na transverzali odnose se kao 5 : 7. Izračunaj oba ugla.',hint:'Suprotni uglovi imaju zbir 180°.',steps:['5k + 7k = 180° ⇒ 12k = 180° ⇒ k = 15°.','Uglovi su 75° i 105°.'],answer:'75° i 105°.'},
      {level:'medium',prompt:'Jedan od dva suplementna ugla sa paralelnim kracima je za 28° manji od drugog. Odredi oba ugla.',hint:'x + (x + 28°) = 180°.',steps:['2x = 152° ⇒ x = 76°.','Drugi ugao je 76° + 28° = 104°.'],answer:'76° i 104°.'},
      {level:'advanced',prompt:'Kroz teme C trougla ABC povučena je prava p ∥ AB koja sa stranicama AC i BC (sa spoljašnje strane) gradi uglove 54° i 63°. Odredi sve unutrašnje uglove trougla ABC.',hint:'Naizmenični uglovi odmah daju α i β!',steps:['α = 54° (naizmeničan), β = 63° (naizmeničan).','γ = 180° − (54° + 63°) = 63° (jednakokraki trougao!).'],answer:'α = 54°, β = 63°, γ = 63°.'},
      {level:'advanced',prompt:'Dokaži da su simetrale dva unutrašnja suprotna ugla na paralelnim pravama uzajamno normalne (grade ugao od 90°).',hint:'Zbir polovine jednog i polovine drugog ugla je (α + β) : 2!',steps:['Neka su suprotni uglovi α i β (α + β = 180°).','U trouglu koji grade simetrale i transverzala, dva ugla su α/2 i β/2.','Njihov zbir je (α + β)/2 = 180°/2 = 90°, pa je treći ugao 180° − 90° = 90° ✓.'],answer:'Ugao preseka simetrala je tačno 90° (uzajamno su normalne).'}
    ]
  },

  'g6-odnos-stranica-nejednakost':{
    richMode:true,
    svg:SVGS['g6-odnos-stranica-nejednakost'],
    summary:'U svakom trouglu naspram veće stranice leži veći ugao (i obrnuto), a svaka stranica mora biti kraća od zbira i duža od razlike druge dve stranice!',
    realLife:'Najkraći put između dve tačke je prava linija: ako iz tačke A ideš u B preko tačke C, put AC + CB je UVEK duži od direktnog puta AB — upravo to je nejednakost trougla!',
    goals:[
      'Da poređaš stranice trougla po veličini kada su poznati uglovi (i obrnuto)',
      'Da brzo proveriš da li od tri zadate duži može da se sastavi trougao',
      'Da odrediš sve moguće (celobrojne) vrednosti za treću stranicu trougla: |a − b| < c < a + b'
    ],
    keyIdea:'Da bi tri duži a, b, c mogle formirati trougao, dovoljno je proveriti JEDAN uslov: zbir dve KRAĆE stranice mora biti STROGO VEĆI od najduže stranice!',
    formula:'a > b ⇔ α > β   |   |a − b| < c < a + b',
    keyFacts:[
      'Naspram najvećeg ugla uvek leži najduža stranica; u pravouglom trouglu hipotenuza je najduža, a u tupouglom stranica naspram tupog ugla.',
      'Ako je a + b = c (jednako!), tri tačke leže na istoj pravoj — trougao NE postoji!',
      'Za dve poznate stranice a i b, treća stranica c leži strogo između njihove razlike i zbira: |a − b| < c < a + b.',
      'Za celobrojne stranice a i b, broj celobrojnih vrednosti za treću stranicu c jednak je 2 · min(a, b) − 1!'
    ],
    visualTitle:'Četiri pravila odnosa stranica i uglova',
    visualLead:'Od upoređivanja uglova do granica treće stranice:',
    cases:[
      {label:'Stranice ↔ Uglovi',rule:'Veća stranica ⇔ veći naspramni ugao; jednake stranice ⇔ jednaki uglovi.',example:'α = 80°, β = 60°, γ = 40° ⇒ a > b > c'},
      {label:'Test 3 duži (DA)',rule:'Saberi dve kraće stranice: ako je zbir > najduže, trougao POSTOJI.',example:'5, 7, 10:  5 + 7 = 12 > 10 ✓ DA'},
      {label:'Test 3 duži (NE)',rule:'Ako je zbir dve kraće ≤ najduže, duži se ne mogu spojiti u trougao.',example:'4, 6, 10:  4 + 6 = 10 ≯ 10 ✗ NE'},
      {label:'Granice za c',rule:'Razlika < c < zbir daje sve moguće dužine treće stranice.',example:'a = 5, b = 8 ⇒ 3 < c < 13 (c ∈ {4..12})'}
    ],
    strategy:[
      'Kada ređaš stranice po uglovima, najpre izračunaj treći ugao ako nedostaje, pa poredaj α, β, γ i ispod njih prepiši a, b, c.',
      'Kada proveravaš 3 duži, pronađi najdužu i saberi druge dve — ako je zbir strogo veći, trougao postoji!',
      'Kod zadatka „odredi celobrojne vrednosti c“ zapiši |a − b| < c < a + b i pazi da su znaci STROGO < (ne ≤!).',
      'Za najmanji ceo broj uzmi |a − b| + 1, a za najveći ceo broj a + b − 1.'
    ],
    checkTip:'Pazi na jednakost! Duži 3 cm, 5 cm i 8 cm NE grade trougao jer je 3 + 5 = 8 (mora biti STROGO veće!).',
    pitfall:'Učenici često uključe granične vrednosti |a − b| i a + b u skup rešenja za c (pišu ≤ umesto <), ili zaborave da izračunaju treći ugao pre poređenja stranica.',
    wrongRight:[
      {wrong:'Za a = 5, b = 9, najveći ceo broj za c je 5 + 9 = 14 cm.',right:'Najveći ceo broj za c je 13 cm (jer mora c < 14).',why:'Za c = 14 bilo bi 5 + 9 = 14 (prava linija, ne trougao).'},
      {wrong:'Duži 4 cm, 5 cm i 9 cm grade trougao jer je 4 + 5 = 9.',right:'Ne grade trougao! Zbir mora biti STROGO veći od 9.',why:'Da bi se teme podiglo iznad stranice od 9 cm, zbir druge dve mora biti veći od 9.'}
    ],
    quickChecks:[
      {q:'Da li postoji trougao sa stranicama 6 cm, 8 cm i 15 cm?',a:'Ne, jer je 6 + 8 = 14 < 15.'},
      {q:'U trouglu ABC je α = 75°, β = 45°. Koja stranica je najkraća?',a:'γ = 180° − 120° = 60°. Najmanji ugao je β = 45°, pa je najkraća stranica b (AC).'}
    ],
    remember:'Najkraći put je prava linija: uvek mora važiti |a − b| < c < a + b, a naspram većeg ugla uvek leži duža stranica!',
    examples:[
      {
        title:'Ređanje stranica na osnovu uglova (Osnovni)',
        statement:'U trouglu ABC je α = 68° i spoljašnji ugao β₁ = 134°. Poređaj stranice trougla od najkraće do najduže.',
        steps:[
          'Izračunamo β = 180° − 134° = 46°.',
          'Izračunamo γ = 180° − (68° + 46°) = 180° − 114° = 66°.',
          'Poređamo uglove: β (46°) < γ (66°) < α (68°).',
          'Naspram većeg ugla je duža stranica: b < c < a (odnosno AC < AB < BC).'
        ],
        answer:'b < c < a (AC < AB < BC).'
      },
      {
        title:'Celobrojne dužine treće stranice (Srednji)',
        statement:'Dve stranice trougla imaju dužine a = 6 cm i b = 11 cm. Odredi najmanju i najveću moguću celobrojnu dužinu treće stranice c, kao i ukupan broj celobrojnih rešenja.',
        steps:[
          'Primenimo nejednakost trougla: |11 − 6| < c < 11 + 6 ⇒ 5 < c < 17.',
          'Celobrojne vrednosti za c su: 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16.',
          'Najmanja je 6 cm, najveća 16 cm, a ukupno ih ima 16 − 6 + 1 = 11.'
        ],
        answer:'Najmanja c = 6 cm, najveća c = 16 cm; ukupno 11 celobrojnih vrednosti.'
      },
      {
        title:'Najveća moguća stranica pri zadatom obimu (Napredni)',
        statement:'Obim trougla je 30 cm. Dokaži da nijedna stranica tog trougla ne može biti jednaka ili duža od 15 cm, i odredi najveću moguću celobrojnu dužinu jedne stranice.',
        steps:[
          'Za bilo koju stranicu c važi nejednakost trougla: c < a + b.',
          'Dodamo c obema stranama: 2c < a + b + c = O = 30 cm.',
          'Podelimo sa 2: c < 15 cm (dakle svaka stranica je strogo kraća od polovine obima!).',
          'Najveća moguća celobrojna dužina stranice je 14 cm (npr. trougao 14, 14, 2 ili 14, 8, 8).'
        ],
        answer:'Svaka stranica je < 15 cm; najveća celobrojna stranica je 14 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Proveri da li postoji trougao čije su stranice: a) 5 cm, 7 cm, 11 cm;  b) 4 cm, 9 cm, 13 cm;  c) 8 cm, 8 cm, 15 cm.',hint:'Saberi dve kraće stranice i uporedi sa najdužom.',steps:['a) 5 + 7 = 12 > 11 ⇒ DA.','b) 4 + 9 = 13 ≯ 13 ⇒ NE.','c) 8 + 8 = 16 > 15 ⇒ DA.'],answer:'a) DA;  b) NE;  c) DA.'},
      {level:'basic',prompt:'Stranice trougla su a = 9 cm, b = 12 cm i c = 7 cm. Poređaj unutrašnje uglove od najmanjeg do najvećeg.',hint:'Naspram kraće stranice je manji ugao.',steps:['c (7) < a (9) < b (12) ⇒ γ < α < β.'],answer:'γ < α < β.'},
      {level:'medium',prompt:'Dve stranice trougla su 8 cm i 13 cm. Zapiši sve celobrojne dužine koje može imati treća stranica c.',hint:'13 − 8 < c < 13 + 8.',steps:['5 < c < 21.','c ∈ {6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20} (15 vrednosti).'],answer:'6, 7, 8, …, 20 cm (ukupno 15 vrednosti).'},
      {level:'medium',prompt:'Jednakokraki trougao ima dve stranice dužine 6 cm i 14 cm. Odredi dužinu treće stranice i obim trougla.',hint:'Proveri oba slučaja: 6, 6, 14 i 14, 14, 6.',steps:['6 + 6 = 12 < 14 (nemoguće!).','14 + 6 = 20 > 14 ✓ ⇒ treća stranica je 14 cm, O = 6 + 14 + 14 = 34 cm.'],answer:'Treća stranica je 14 cm; O = 34 cm.'},
      {level:'advanced',prompt:'Koliko postoji različitih nepodudarnih trouglova čije su sve stranice prirodni brojevi i čiji je obim 12 cm?',hint:'Najduža stranica mora biti < 6 (tj. ≤ 5) i ≥ 12 : 3 = 4.',steps:['Za najdužu stranicu 5: zbir druge dve je 7 ⇒ mogućnosti: (5, 5, 2) i (5, 4, 3).','Za najdužu stranicu 4: zbir druge dve je 8 ⇒ jedina mogućnost je (4, 4, 4).','Ukupno postoje 3 trougla: (5,5,2), (5,4,3) i (4,4,4).'],answer:'3 trougla: (5, 5, 2), (5, 4, 3) i (4, 4, 4).'},
      {level:'advanced',prompt:'U trouglu ABC je α = 52° i γ = 71°. Koja stranica je najduža, a koja najkraća?',hint:'Izračunaj najpre β = 180° − (52° + 71°).',steps:['β = 180° − 123° = 57°.','α (52°) < β (57°) < γ (71°) ⇒ a < b < c.'],answer:'Najduža je c (AB), a najkraća je a (BC).'}
    ]
  },

  'g6-podudarnost-trouglova':{
    richMode:true,
    svg:SVGS['g6-podudarnost-trouglova'],
    summary:'Dva trougla su podudarna (≅) ako imaju jednake odgovarajuće stranice i uglove — ali za dokaz je dovoljno proveriti samo 3 elementa preko stavova SSS, SUS, USU ili SSU!',
    realLife:'U proizvodnji delova za automobile, nameštaj ili 3D štampu, kontrola kvaliteta ne meri svaki milimetar — dovoljno je izmeriti 3 ključna elementa (npr. dve stranice i zahvaćeni ugao) da bismo bili 100% sigurni da su delovi podudarni!',
    goals:[
      'Da prepoznaš i primeniš sva četiri stava podudarnosti: SSS, SUS, USU i SSU',
      'Da napišeš pravilan redosled temena u zapisu △ABC ≅ △DEF i izvučeš jednake elemente',
      'Da razumeš zašto UUU (tri ugla) nije stav podudarnosti'
    ],
    keyIdea:'Umesto da proveravaš svih 6 elemenata (3 stranice + 3 ugla), četiri stava podudarnosti garantuju da su trouglovi potpuno jednaki čim se poklope 3 dobro izabrana elementa (uz bar jednu stranicu!).',
    formula:L('△ABC ≅ △A₁B₁C₁  po  SSS  |  SUS  |  USU  |  SSU (ugao naspram VEĆE stranice)','△ABC ≅ △A₁B₁C₁  по  ССС  |  СУС  |  УСУ  |  ССУ (угао наспрам ВЕЋЕ странице)'),
    keyFacts:[
      'SSS: sve tri odgovarajuće stranice su jednake.',
      'SUS: dve stranice i ugao ZAHVAĆEN između njih su jednaki.',
      'USU: jedna stranica i dva ugla NALELA na nju su jednaki (važi i kad su data bilo koja 2 ugla jer je 3. ugao 180° − α − β).',
      'SSU: dve stranice i ugao naspram VEĆE od te dve stranice su jednaki (posebno važi kod pravouglog trougla: hipotenuza + kateta!).'
    ],
    visualTitle:'Četiri stava podudarnosti trouglova',
    visualLead:'Uvek proveri TAČAN položaj ugla u odnosu na stranice:',
    cases:[
      {label:'Stav SSS',rule:'a = a₁, b = b₁, c = c₁ (sve tri stranice).',example:'Dva trougla sa stranicama 5, 7, 9 su ≅'},
      {label:'Stav SUS',rule:'Dve stranice i ugao IZMEĐU njih su jednaki.',example:'AB = DE, AC = DF, ∠A = ∠D ⇒ SUS'},
      {label:'Stav USU',rule:'Jedna stranica i dva ugla na njoj (ili bilo koja dva ugla).',example:'AB = DE, ∠A = ∠D, ∠B = ∠E ⇒ USU'},
      {label:'Stav SSU (oprez!)',rule:'Dve stranice i ugao naspram VEĆE od te dve stranice.',example:'Pravougli: hipotenuza c = c₁ i kateta a = a₁'}
    ],
    strategy:[
      'U zadatku za dokaz najpre obeleži na crtežu SVE što je dato (stranice crticama, uglove lukovima).',
      'Potraži „skrivene“ jednake elemente: ZAJEDNIČKU stranicu, UNAKRSNE uglove ili NAIZMENIČNE uglove (ako ima paralelnih pravih!).',
      'Izbroj 3 podudarna elementa, napiši stav (SSS, SUS, USU ili SSU) i pazi na redosled odgovarajućih temena!',
      'Iz dokazane podudarnosti odmah izvedi zaključak o ostalim stranicama ili uglovima.'
    ],
    checkTip:'Uvek proveri redosled slova u zapisu △ABC ≅ △DEF: ako piše AB = DE, onda A odgovara D, B odgovara E, a C odgovara F!',
    pitfall:'Dve najčešće zamke: (1) UUU NIJE stav podudarnosti (mali i veliki jednakostranični trougao imaju iste uglove 60°, ali različite stranice!), (2) kod SUS ugao MORA biti između dve poznate stranice!',
    wrongRight:[
      {wrong:'Imaju iste uglove 40°, 60°, 80° ⇒ trouglovi su podudarni (UUU).',right:'Nisu nužno podudarni! (Mogu biti različitih veličina — samo slični.)',why:'Za podudarnost je obavezna bar JEDNA jednaka stranica!'},
      {wrong:'AB = DE, BC = EF i ∠A = ∠D (a BC < AB) ⇒ podudarni su po SUS.',right:'∠A NIJE između AB i BC, a BC je kraća od AB — ne važi ni SUS ni SSU!',why:'Za SUS treba ∠B = ∠E; za SSU ugao mora biti naspram VEĆE stranice.'}
    ],
    quickChecks:[
      {q:'Koja dva elementa treba da budu jednaka kod dva pravougla trougla ako im je već jednaka hipotenuza?',a:'Dovoljna je još jedna kateta (SSU) ili jedan oštar ugao (USU)!'},
      {q:'Ako je △ABC ≅ △KLM, kojoj stranici odgovara stranica AC i kom uglu odgovara ∠B?',a:'Stranici AC odgovara KM, a uglu ∠B odgovara ∠L.'}
    ],
    remember:'U dokazima uvek traži 3 stvari: šta je dato, šta je ZAJEDNIČKA stranica i koji su UNAKRSNI ili NAIZMENIČNI uglovi!',
    examples:[
      {
        title:'Čitanje elemenata iz zapisa podudarnosti (Osnovni)',
        statement:'Dato je △ABC ≅ △DEF, gde je AB = 6 cm, BC = 8 cm, DF = 10 cm i ∠E = 90°. Odredi AC, DE, EF i ∠B.',
        steps:[
          'Redosled temena je A ↔ D, B ↔ E, C ↔ F.',
          'Zato je DE = AB = 6 cm, EF = BC = 8 cm i AC = DF = 10 cm (pravougli trougao 6–8–10!).',
          'Odgovarajući uglovi su jednaki: ∠B = ∠E = 90°.'
        ],
        answer:'AC = 10 cm, DE = 6 cm, EF = 8 cm, ∠B = 90°.'
      },
      {
        title:'Dokaz pomoću zajedničke stranice (Srednji)',
        statement:'Tačka D je središte osnovice AB jednakokrakog trougla ABC (AC = BC). Dokaži da je △ADC ≅ △BDC i da je CD ⊥ AB.',
        steps:[
          'Uporedimo △ADC i △BDC: (1) AC = BC (kraci jednakokrakog), (2) AD = BD (D je središte AB), (3) CD = CD (zajednička stranica).',
          'Po stavu SSS sledi △ADC ≅ △BDC.',
          'Iz podudarnosti sledi ∠ADC = ∠BDC. Pošto su uporedni (zbir 180°), svaki iznosi 180° : 2 = 90°, tj. CD ⊥ AB ✓.'
        ],
        answer:'△ADC ≅ △BDC (SSS), odakle ∠ADC = ∠BDC = 90° ⇒ CD ⊥ AB.'
      },
      {
        title:'Dokaz sa unakrsnim uglovima (Napredni)',
        statement:'Duži AB i CD seku se u tački O koja je središte obe duži (AO = BO i CO = DO). Dokaži da je AC = BD i AC ∥ BD.',
        steps:[
          'Uporedimo △AOC i △BOD: AO = BO (dato), CO = DO (dato) i ∠AOC = ∠BOD (unakrsni uglovi).',
          'Po stavu SUS važi △AOC ≅ △BOD.',
          'Iz podudarnosti odmah sledi: AC = BD i ∠OAC = ∠OBD.',
          'Pošto su ∠OAC i ∠OBD jednaki naizmenični uglovi na transverzali AB, sledi i AC ∥ BD ✓.'
        ],
        answer:'△AOC ≅ △BOD (SUS) ⇒ AC = BD i AC ∥ BD.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Ako je △MNP ≅ △XYZ i važi MN = 8 cm, YZ = 10 cm, XZ = 12 cm, odredi obim trougla MNP.',hint:'Odgovarajuće stranice su jednake: NP = YZ, MP = XZ.',steps:['MN = 8 cm, NP = 10 cm, MP = 12 cm.','O = 8 + 10 + 12 = 30 cm.'],answer:'O = 30 cm.'},
      {level:'basic',prompt:'Navedi po kom stavu su podudarni △ABC i △DEF ako je: a) AB=DE, BC=EF, AC=DF;  b) AC=DF, ∠A=∠D, ∠C=∠F;  c) AB=DE, AC=DF, ∠A=∠D.',hint:'Proveri da li je ugao zahvaćen između stranica ili su dva ugla na jednoj stranici.',steps:['a) Tri stranice → SSS.','b) Stranica AC i uglovi na njoj → USU.','c) Dve stranice i ugao između njih → SUS.'],answer:'a) SSS;  b) USU;  c) SUS.'},
      {level:'medium',prompt:'U četvorouglu ABCD je AB = CD i BC = AD. Dokaži pomoću dijagonale AC da je △ABC ≅ △CDA i da je ∠B = ∠D.',hint:'Dijagonala AC je zajednička stranica oba trougla!',steps:['AB = CD (dato), BC = DA (dato), AC = CA (zajednička).','Po stavu SSS: △ABC ≅ △CDA ⇒ ∠B = ∠D ✓.'],answer:'Dokazano po stavu SSS (AC zajednička stranica).'},
      {level:'medium',prompt:'Pravougli trouglovi △ABC (∠C = 90°) i △KLM (∠M = 90°) imaju AB = KL = 13 cm i ∠A = ∠K = 35°. Po kom stavu su podudarni i koliki je ∠L?',hint:'Poznata je hipotenuza i dva ugla (90° i 35°)!',steps:['Pošto su ∠C = ∠M = 90° i ∠A = ∠K = 35°, jednaki su i ∠B = ∠L = 55°.','Po stavu USU (stranica AB = KL i oba ugla na njoj) trouglovi su podudarni.'],answer:'Po stavu USU;  ∠L = 55°.'},
      {level:'advanced',prompt:'Na kracima AC i BC jednakokrakog trougla ABC odabrane su tačke M i N tako da je CM = CN. Dokaži da je AN = BM.',hint:'Uporedi trouglove △ACN i △BCM — imaju zajednički ugao ∠C!',steps:['U △ACN i △BCM: AC = BC (kraci), CN = CM (dato) i ∠C = ∠C (zajednički).','Po stavu SUS sledi △ACN ≅ △BCM ⇒ AN = BM ✓.'],answer:'△ACN ≅ △BCM (SUS) ⇒ AN = BM.'},
      {level:'advanced',prompt:'Dokaži da su uglovi na osnovici svakog jednakokrakog trougla jednaki (koristeći simetralu ugla pri vrhu).',hint:'Neka simetrala ugla pri vrhu C seče osnovicu AB u tački D; uporedi △ACD i △BCD.',steps:['AC = BC (kraci), CD = CD (zajednička), ∠ACD = ∠BCD (simetrala ugla).','Po stavu SUS: △ACD ≅ △BCD ⇒ ∠A = ∠B ✓.'],answer:'△ACD ≅ △BCD (SUS) ⇒ α = β.'}
    ]
  },

  'g6-znacajne-tacke-trougla':{
    richMode:true,
    svg:SVGS['g6-znacajne-tacke-trougla'],
    summary:'Svaki trougao ima 4 značajne tačke: centar opisane kružnice O, centar upisane kružnice S, težište T (deli težišnu duž u odnosu 2 : 1) i ortocentar H!',
    realLife:'Ako od kartona isečeš bilo koji trougao i staviš ga na vrh olovke tačno u TEŽIŠTE T, trougao će stajati u savršenoj ravnoteži! A ako želiš kružni trg koji dodiruje tri ulice, njegov centar je tačka S (upisana kružnica)!',
    goals:[
      'Da tačno povežeš svaku značajnu tačku (O, S, T, H) sa pravama koje je određuju',
      'Da znaš gde leže tačke O i H kod oštrouglog, pravouglog i tupouglog trougla',
      'Da računaš delove težišne duži pomoću odnosa 2 : 1 i poluprečnik opisane kružnice pravouglog trougla (R = c/2)'
    ],
    keyIdea:'Četiri familije pravih (simetrale stranica, simetrale uglova, težišne duži i visine) seku se svaka u po jednoj zajedničkoj tački — O, S, T i H.',
    formula:'AT : TA₁ = 2 : 1   |   Pravougli trougao: R = c / 2 (O je središte hipotenuze!)',
    keyFacts:[
      'O (centar opisane kružnice) = presek simetrala STRANICA (jednako udaljena od sva 3 temena: OA = OB = OC = R).',
      'S (centar upisane kružnice) = presek simetrala UGLOVA (uvek UNUTAR trougla; jednako udaljena od sve 3 stranice na rastojanju r).',
      'T (težište) = presek TEŽIŠNIH duži (uvek UNUTAR trougla; deli svaku težišnu duž u odnosu 2 : 1 od temena ka središtu stranice!).',
      'H (ortocentar) = presek VISINA (unutar oštrouglog, u temenu pravog ugla kod pravouglog, izvan tupouglog trougla).'
    ],
    visualTitle:'Pregled 4 značajne tačke trougla (O, S, T, H)',
    visualLead:'Savršena tabela za pamćenje bez mešanja:',
    cases:[
      {label:'O — Opisana kružnica',rule:'Presek simetrala STRANICA. Kod pravouglog je na središtu hipotenuze (R = c/2)!',example:'Hipotenuza 10 cm ⇒ R = 5 cm'},
      {label:'S — Upisana kružnica',rule:'Presek simetrala UGLOVA. Uvek je unutar trougla.',example:'Rastojanje od S do a, b, c je isto (= r)'},
      {label:'T — Težište (2 : 1)',rule:'Presek težišnih duži (teme → središte naspramne stranice). Od temena 2/3, ka stranici 1/3!',example:'t = 12 cm ⇒ AT = 8 cm, TA₁ = 4 cm'},
      {label:'H — Ortocentar',rule:'Presek visina (normale iz temena na naspramnu stranicu).',example:'Kod pravouglog trougla H = teme pravog ugla'}
    ],
    strategy:[
      'Zapamti parove: S = Simetrale uglova (upisana), O = Opisana (simetrale stranica), T = Težišne (2 : 1), H = visine (Height → H!).',
      'Za težište T uvek podeli celu težišnu duž na 3 jednaka dela: veći deo (do temena) je 2 dela, manji (do stranice) je 1 deo!',
      'Kod pravouglog trougla zapamti dva poklona: O je središte hipotenuze (R = c/2), a H je teme pravog ugla!',
      'U jednakostraničnom trouglu sve četiri tačke O, S, T i H se POKLAPAJU u jednoj tački!'
    ],
    checkTip:'Kod težišta T uvek proveri da je duži deo (2/3) onaj OD TEMENA, a kraći deo (1/3) onaj DO STRANICE!',
    pitfall:'Najčešća greška: učenici pomešaju simetrale stranica (daju O — opisanu) i simetrale uglova (daju S — upisanu), ili obrnu odnos 2 : 1 kod težišta!',
    wrongRight:[
      {wrong:'Težišna duž AA₁ = 15 cm ⇒ AT = 5 cm, TA₁ = 10 cm.',right:'AT = 10 cm (2 dela od temena!), TA₁ = 5 cm (1 deo do središta stranice).',why:'Duži deo (2/3) uvek je okrenut ka temenu A!'},
      {wrong:'Centar opisane kružnice je uvek unutar trougla.',right:'Kod pravouglog je na hipotenuzi, a kod tupouglog IZVAN trougla!',why:'Samo S (upisana) i T (težište) su UVEK unutar svakog trougla.'}
    ],
    quickChecks:[
      {q:'Hipotenuza pravouglog trougla je 18 cm. Koliki je poluprečnik njegove opisane kružnice?',a:'R = c : 2 = 18 : 2 = 9 cm (i težišna duž na hipotenuzu je takođe 9 cm!).'},
      {q:'Težišna duž je 21 cm. Kolika je udaljenost težišta T od temena?',a:'2/3 od 21 cm = 14 cm (a do središta stranice je 7 cm).'}
    ],
    remember:'S i T su uvek unutra; O je na hipotenuzi (R = c/2) kod pravouglog, a H je u pravom uglu; u jednakostraničnom se O = S = T = H poklapaju!',
    examples:[
      {
        title:'Podela težišne duži u odnosu 2 : 1 (Osnovni)',
        statement:'Težišna duž AA₁ trougla ABC ima dužinu 18 cm. Izračunaj dužine delova AT i TA₁ na koje je deli težište T.',
        steps:[
          'Težište T deli težišnu duž u odnosu AT : TA₁ = 2 : 1 (ukupno 3 jednaka dela).',
          'Jedan deo je 18 : 3 = 6 cm, pa je kraći deo TA₁ = 6 cm.',
          'Duži deo od temena A do težišta je AT = 2 · 6 = 12 cm. Provera: 12 + 6 = 18 cm ✓.'
        ],
        answer:'AT = 12 cm,  TA₁ = 6 cm.'
      },
      {
        title:'Težište kada je poznat samo jedan deo (Srednji)',
        statement:'Rastojanje težišta T od temena B iznosi BT = 14 cm. Odredi dužinu cele težišne duži BB₁ i dela TB₁.',
        steps:[
          'Deo od temena BT čini 2 jednaka dela, pa je 1 deo TB₁ = 14 : 2 = 7 cm.',
          'Cela težišna duž je BB₁ = BT + TB₁ = 14 + 7 = 21 cm.'
        ],
        answer:'TB₁ = 7 cm,  BB₁ = 21 cm.'
      },
      {
        title:'Opisana kružnica i težišna duž pravouglog trougla (Napredni)',
        statement:'U pravouglom trouglu ABC (∠C = 90°) poluprečnik opisane kružnice je R = 12 cm. Izračunaj dužinu hipotenuze AB i rastojanje od temena C do težišta T.',
        steps:[
          'Kod pravouglog trougla centar opisane kružnice O je središte hipotenuze AB, pa je AB = 2R = 24 cm.',
          'Pošto je O središte AB, duž CO je istovremeno poluprečnik opisane kružnice I težišna duž na hipotenuzu: t_c = CO = R = 12 cm!',
          'Težište T deli duž CO u odnosu 2 : 1 ⇒ CT = (2/3) · 12 = 8 cm.'
        ],
        answer:'Hipotenuza AB = 24 cm,  rastojanje CT = 8 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Težišna duž CC₁ ima dužinu 24 cm. Izračunaj dužine delova CT i TC₁.',hint:'Podeli na 3 dela: CT = 2 dela, TC₁ = 1 deo.',steps:['TC₁ = 24 : 3 = 8 cm.','CT = 2 · 8 = 16 cm.'],answer:'CT = 16 cm,  TC₁ = 8 cm.'},
      {level:'basic',prompt:'Koje dve značajne tačke UVEK leže u unutrašnjosti svakog trougla (i oštrouglog, i pravouglog, i tupouglog)?',hint:'Razmisli o upisanoj kružnici i ravnoteži trougla.',steps:['Centar upisane kružnice S i težište T uvek su unutar trougla.'],answer:'Centar upisane kružnice S i težište T.'},
      {level:'medium',prompt:'Hipotenuza pravouglog trougla je 26 cm. Izračunaj poluprečnik opisane kružnice R i dužinu težišne duži na hipotenuzu.',hint:'O je središte hipotenuze, pa su OA = OB = OC = R.',steps:['R = c : 2 = 26 : 2 = 13 cm.','Težišna duž na hipotenuzu jednaka je R = 13 cm.'],answer:'R = 13 cm,  t_c = 13 cm.'},
      {level:'medium',prompt:'Rastojanje težišta T od središta A₁ stranice BC je 4,5 cm. Izračunaj AT i celu težišnu duž AA₁.',hint:'TA₁ je 1 deo, AT je 2 dela, a cela duž 3 dela.',steps:['AT = 2 · 4,5 = 9 cm.','AA₁ = 3 · 4,5 = 13,5 cm.'],answer:'AT = 9 cm,  AA₁ = 13,5 cm.'},
      {level:'advanced',prompt:'U jednakostraničnom trouglu dužina visine je 18 cm. Odredi poluprečnik opisane kružnice R i poluprečnik upisane kružnice r.',hint:'U jednakostraničnom trouglu visina je i težišna duž, a O = S = T deli je u odnosu 2 : 1!',steps:['R = (2/3) · 18 = 12 cm (od temena do centra).','r = (1/3) · 18 = 6 cm (od centra do stranice).'],answer:'R = 12 cm,  r = 6 cm.'},
      {level:'advanced',prompt:'U trouglu ABC tačka O je centar opisane kružnice. Ako je OA = 9 cm, a obim trougla ABO iznosi 32 cm, izračunaj dužinu stranice AB.',hint:'OA i OB su poluprečnici iste kružnice (OA = OB = 9 cm)!',steps:['OA = OB = 9 cm.','AB = 32 − (9 + 9) = 32 − 18 = 14 cm.'],answer:'AB = 14 cm.'}
    ]
  },

  'g6-konstrukcije-trouglova':{
    richMode:true,
    svg:SVGS['g6-konstrukcije-trouglova'],
    summary:'Konstrukcija trougla lenjirom (bez podeoka) i šestarom uvek prati 4 koraka: Analiza (skica), Konstrukcija, Dokaz i Diskusija (kada rešenje postoji)!',
    realLife:'Arhitekte i mašinski inženjeri vekovima koriste tačne geometrijske konstrukcije za prenos uglova, deljenje duži i crtanje nacrta bez ikakve greške očitavanja sa skale!',
    goals:[
      'Da sprovedeš sva 4 koraka konstrukcijskog zadatka: analiza, konstrukcija, dokaz, diskusija',
      'Da konstruišeš trougao po osnovnim stavovima (SSS, SUS, USU)',
      'Da konstruišeš jednakokraki i pravougli trougao i proveriš uslov rešivosti (diskusiju)'
    ],
    keyIdea:'Svaka konstrukcija trougla oslanja se na stavove podudarnosti (SSS, SUS, USU, SSU): najpre na skici označiš poznate elemente, a zatim šestarom presecaš kružnice i poluprave da dobiješ treće teme C!',
    formula:'4 koraka: 1. Analiza  →  2. Konstrukcija  →  3. Dokaz  →  4. Diskusija',
    keyFacts:[
      'Pri konstrukciji lenjirom i šestarom ne meri se uglomerom — uglovi od 60°, 90°, 45°, 30°, 120° i prenos datog ugla rade se isključivo šestarom!',
      'Konstrukcija SSS (date a, b, c): naneseš AB = c, opišeš lukove k₁(A, b) i k₂(B, a) → njihov presek je teme C. Uslov: |a − b| < c < a + b.',
      'Konstrukcija SUS (date b, c i α): naneseš AB = c, kod A preneseš ugao α, na kraku naneseš AC = b i spojiš B i C. Uslov: 0° < α < 180°.',
      'Konstrukcija USU (date c, α, β): naneseš AB = c, preneseš α kod A i β kod B sa iste strane → presek krakova je C. Uslov: α + β < 180°!'
    ],
    visualTitle:'Četiri osnovne konstrukcije i njihovi uslovi',
    visualLead:'Svaki tip konstrukcije ima tačan uslov diskusije:',
    cases:[
      {label:'SSS (a, b, c)',rule:'AB = c, pa presek lukova k(A, b) i k(B, a) daje C.',example:'Uslov diskusije: |a − b| < c < a + b'},
      {label:'SUS (b, c, α)',rule:'AB = c, ugao α kod A, duž AC = b, spoji BC.',example:'Uslov diskusije: 0° < α < 180°'},
      {label:'USU (c, α, β)',rule:'AB = c, uglovi α kod A i β kod B, presek krakova je C.',example:'Uslov diskusije: α + β < 180°'},
      {label:'Pravougli (c, a)',rule:'Polukružnica nad hipotenuzom AB = c, pa luk k(B, a) daje C!',example:'Uslov diskusije: a < c (kateta < hipotenuza)'}
    ],
    strategy:[
      'Uvek započni ANALIZOM: nacrtaj slobodnom rukom mali trougao i bojom podvuci šta je poznato.',
      'U KONSTRUKCIJI opisuj korake kratkim i jasnim zapisom: k(A, b), presek C = k₁ ∩ k₂.',
      'U DOKAZU kratko navedi zašto dobijeni trougao ima baš zadate elemente (npr. AC = b jer C ∈ k(A, b)).',
      'U DISKUSIJI obavezno napiši kada zadatak ima jedinstveno rešenje (npr. za USU: α + β < 180°; za pravougli sa c i a: a < c).'
    ],
    checkTip:'Najčešće konstruisani uglovi šestarom: 60° (jednakostranični luk), 30° (simetrala od 60°), 90° (normala), 45° (simetrala od 90°), 120° (60° + 60°), 75° (60° + 15°)!',
    pitfall:'Učenici često preskoče korak DISKUSIJE ili zaborave da kod konstrukcije pravouglog trougla sa hipotenuzom c i katetom a uslov glasi a < c (ako je a ≥ c, kružnica ne seče polukružnicu!).',
    wrongRight:[
      {wrong:'Konstruiši △ABC po USU ako je c = 6 cm, α = 110°, β = 85°.',right:'Zadatak NEMA rešenje! (110° + 85° = 195° > 180°)',why:'Kraci uglova se razilaze i nikada se ne mogu preseći u temenu C.'},
      {wrong:'Ugao od 60° crtam uglomerom u konstrukciji.',right:'Ugao od 60° konstruiše se šestarom: kružni luk istog poluprečnika r na kružnici daje 60°!',why:'Prava geometrijska konstrukcija koristi samo lenjir bez podeoka i šestar.'}
    ],
    quickChecks:[
      {q:'Koji je uslov rešivosti (diskusija) za konstrukciju trougla po USU (date c, α, β)?',a:'Mora važiti α + β < 180° (zbir dva ugla mora biti manji od 180°).'},
      {q:'Kako šestarom najbrže konstruišeš ugao od 45°?',a:'Konstruišeš prav ugao od 90° (normala na pravu), pa zatim njegovu simetralu (90° : 2 = 45°).'}
    ],
    remember:'Bez dobre skice (Analize) nema brze konstrukcije — nacrtaj prvo mali pomoćni trougao i označi poznato!',
    examples:[
      {
        title:'Konstrukcija trougla po SSS (Osnovni)',
        statement:'Opiši konstrukciju i diskusiju trougla ABC čije su stranice c = 6 cm, b = 5 cm i a = 4 cm.',
        steps:[
          '1. Analiza: poznate su sve tri stranice (stav SSS).',
          '2. Konstrukcija: na pravoj p nanesemo duž AB = c = 6 cm; šestarom opišemo kružnice k₁(A, 5 cm) i k₂(B, 4 cm); njihov presek označimo sa C i spojimo AC i BC.',
          '3. Dokaz: AB = 6 cm, AC = 5 cm (C ∈ k₁), BC = 4 cm (C ∈ k₂).',
          '4. Diskusija: pošto je 4 + 5 = 9 > 6, kružnice se seku i postoji jedinstven trougao (do na podudarnost).'
        ],
        answer:'Konstrukcija po SSS uspeva (4 + 5 > 6), jedinstveno rešenje.'
      },
      {
        title:'Konstrukcija jednakokrakog trougla sa uglom 60° / 30° (Srednji)',
        statement:'Opiši konstrukciju jednakokrakog trougla čija je osnovica a = 6 cm, a ugao na osnovici β = 30°.',
        steps:[
          '1. Analiza: poznata je osnovica AB = 6 cm i oba ugla na osnovici α = β = 30° (stav USU).',
          '2. Konstrukcija ugla 30°: konstruišemo ugao od 60° (jednakostranični luk), pa njegovom simetralom dobijemo 30°.',
          '3. Nanesemo AB = 6 cm, kod temena A i temena B (sa iste strane prave AB) konstruišemo po 30°; presek krakova je teme C.',
          '4. Diskusija: 30° + 30° = 60° < 180° ⇒ postoji jedinstveno rešenje (ugao pri vrhu je 120°).'
        ],
        answer:'Konstrukcija po USU sa 30° = (60° : 2); ugao pri vrhu je 120°.'
      },
      {
        title:'Konstrukcija pravouglog trougla (kateta i hipotenuza) (Napredni)',
        statement:'Opiši konstrukciju i diskusiju pravouglog trougla ABC (∠C = 90°) ako je data hipotenuza c = 8 cm i kateta a = 5 cm.',
        steps:[
          '1. Analiza: pošto je ∠C = 90°, teme C leži na kružnici čiji je prečnik hipotenuza AB (Talesova polukružnica), na rastojanju a od temena B.',
          '2. Konstrukcija: nacrtamo AB = 8 cm, simetralom nađemo središte O, opišemo polukružnicu k(O, 4 cm), zatim luk k₁(B, 5 cm). Presek C = k ∩ k₁ daje pravougli △ABC!',
          '3. Alternativni način: nacrtamo prav ugao ∠C = 90°, na jednom kraku nanesemo CB = 5 cm, pa iz B lukom poluprečnika 8 cm presečemo drugi krak u tački A.',
          '4. Diskusija: rešenje postoji ako i samo ako je a < c (ovde 5 < 8 ✓, jedinstveno rešenje).'
        ],
        answer:'Konstrukcija preko pravog ugla ili polukružnice nad AB; uslov a < c (5 < 8 ✓).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Koji je tačan redosled četiri koraka pri rešavanju svakog konstrukcijskog zadatka?',hint:'Počinje skicom, a završava se uslovom kada rešenje postoji.',steps:['1. Analiza (skica i plan), 2. Konstrukcija (crtež i opis), 3. Dokaz, 4. Diskusija.'],answer:'Analiza → Konstrukcija → Dokaz → Diskusija.'},
      {level:'basic',prompt:'Konstruiši u svesci šestarom i lenjirom trougao ABC sa stranicama c = 7 cm, b = 5 cm, a = 4 cm i proveri diskusiju.',hint:'Nanesi AB = 7 cm, opiši lukove k(A, 5 cm) i k(B, 4 cm).',steps:['Provera nejednakosti: 4 + 5 = 9 > 7 ✓ (trougao postoji).','Presek lukova k(A, 5) i k(B, 4) daje teme C.'],answer:'Konstrukcija po SSS; postoji jedinstveno rešenje (4 + 5 > 7).'},
      {level:'medium',prompt:'Opiši kako se lenjirom i šestarom (bez uglomera) konstruišu uglovi od: a) 60°;  b) 30°;  c) 15°;  d) 75°.',hint:'Koristi polovljenje simetralom ugla i sabiranje 60° + 15°.',steps:['a) 60°: lukom poluprečnika r na kružnici istog poluprečnika r.','b) 30°: simetrala ugla od 60°.','c) 15°: simetrala ugla od 30°.','d) 75°: na ugao od 60° nadovežemo 15° (ili 90° − 15°).'],answer:'60° (luk), 30° = 60°/2, 15° = 30°/2, 75° = 60° + 15°.'},
      {level:'medium',prompt:'Konstruiši trougao ABC ako je c = 6 cm, b = 5 cm i α = 60° (navedi stav i diskusiju).',hint:'Nanesi AB = 6 cm, kod A konstruiši 60°, pa na kraku nanesi AC = 5 cm.',steps:['Stav SUS (dve stranice i zahvaćeni ugao).','Diskusija: 0° < 60° < 180° ⇒ postoji jedinstveno rešenje.'],answer:'Konstrukcija po SUS; jedinstveno rešenje.'},
      {level:'advanced',prompt:'Ispitaj diskusiju (da li konstrukcija ima rešenje) za: a) USU: c = 5 cm, α = 95°, β = 88°;  b) pravougli: hipotenuza c = 6 cm, kateta a = 6 cm;  c) jednakokraki: osnovica a = 8 cm, krak b = 5 cm.',hint:'Proveri za a) α + β < 180°, za b) a < c, za c) 2b > a.',steps:['a) 95° + 88° = 183° > 180° ⇒ NEMA rešenje.','b) Kateta ne može biti jednaka hipotenuzi (6 ≮ 6) ⇒ NEMA rešenje.','c) 5 + 5 = 10 > 8 ✓ ⇒ IMA jedinstveno rešenje.'],answer:'a) Nema;  b) Nema;  c) Ima jedinstveno rešenje.'},
      {level:'advanced',prompt:'Opiši konstrukciju jednakokrakog trougla ako je data njegova osnovica a = 6 cm i visina na osnovicu h_a = 4 cm.',hint:'Kod jednakokrakog trougla visina na osnovicu pada tačno u njeno središte D (simetrala osnovice)!',steps:['Nanesemo osnovicu AB = 6 cm i konstruišemo njenu simetralu s (seče AB u središtu D).','Na simetrali s od tačke D nanesemo duž DC = 4 cm i spojimo A–C i B–C.','Diskusija: za svako a > 0 i h_a > 0 postoji jedinstveno rešenje.'],answer:'Konstrukcija preko simetrale osnovice AB i tačke C na visini DC = 4 cm.'}
    ]
  }
});

const items=[
  ['g6-pojam-vrste-trougla',null,L('Pojam, elementi i vrste trougla','Појам, елементи и врсте троугла')],
  ['g6-zbir-uglova-trougla',null,L('Zbir unutrašnjih uglova trougla','Збир унутрашњих углова троугла')],
  ['g6-spoljasnji-uglovi-trougla',null,L('Spoljašnji uglovi trougla','Спољашњи углови троугла')],
  ['g6-uglovi-transverzala',null,L('Uglovi na transverzali','Углови на трансверзали')],
  ['g6-odnos-stranica-nejednakost',null,L('Odnos stranica i uglova i nejednakost trougla','Однос страница и углова и неједнакост троугла')],
  ['g6-podudarnost-trouglova',null,L('Podudarnost trouglova (SSS, SUS, USU, SSU)','Подударност троуглова (SSS, SUS, USU, SSU)')],
  ['g6-znacajne-tacke-trougla',null,L('Značajne tačke i kružnice trougla','Значајне тачке и кружнице троугла')],
  ['g6-konstrukcije-trouglova',null,L('Konstrukcije trouglova (lenjir i šestar)','Конструкције троуглова (лењир и шестар)')],
  ['g6-test-trougao',null,L('Završni test — Trougao','Завршни тест — Троугао'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Trougao (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Троугао (Група А и Група Б · 100 поена · А4 штампа).')
      : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G6.registerAreaModule('trougao',{items,lessons});

/* Registracija lekcija u globalnoj pretrazi */
if(window.MatematikONSearch?.registerItems){
  window.MatematikONSearch.registerItems(
    items.map(([id,,title,kind])=>({
      id,
      url:`/lekcija.html?razred=6&id=${id}`,
      area:'razred6',
      kind:kind==='test'?'test':'lesson',
      t:L(`6. razred: ${title[0]}`,`6. разред: ${title[1]}`),
      k:`6 razred sesti trougao geometrija uglovi podudarnost transverzala ${title[0].toLowerCase()}`
    }))
  );
}
})();
