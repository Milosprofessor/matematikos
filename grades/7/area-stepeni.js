(function(){
const H=window.MatematikONWorkbookHelpers;
const G7=window.MatematikONG7Catalog;
if(!H||!G7)return;
const L=(lat,cyrl)=>[lat,cyrl];
const R=H.register;

function svgBase(inner,aria){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-label="${aria}"><rect width="480" height="300" rx="18" fill="var(--ppt-svg-bg)" stroke="var(--ppt-svg-border)" stroke-width="2"/>${inner}</svg>`;
}

const SVGS={
  'g7-stepen-prirodni':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Delovi stepena i znak negativne osnove':'Делови степена и знак негативне основе'}</text>
    <rect x="28" y="54" width="204" height="122" rx="14" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="112" y="132" text-anchor="middle" font-family="Manrope,sans-serif" font-size="50" font-weight="800" fill="#5528c9">a</text>
    <text x="148" y="96" text-anchor="middle" font-family="Manrope,sans-serif" font-size="28" font-weight="800" fill="#e11d48">n</text>
    <text x="80" y="160" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='latn'?'osnova':'основа'}</text>
    <text x="176" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'izložilac':'изложилац'}</text>
    <text x="240" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">aⁿ = a · a · … · a (n ${s==='latn'?'činilaca':'чинилаца'})</text>
    <rect x="248" y="54" width="204" height="122" rx="14" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="350" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='latn'?'PAZI NA ZAGRADE!':'ПАЗИ НА ЗАГРАДЕ!'}</text>
    <text x="350" y="112" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#059669">(−2)⁴ = +16</text>
    <text x="350" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#e11d48">−2⁴ = −16</text>
    <text x="350" y="166" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Bez zagrade minus ostaje!':'Без заграде минус остаје!'}</text>
    <rect x="28" y="224" width="424" height="52" rx="12" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.5"/>
    <text x="240" y="246" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">${s==='latn'?'Za a &gt; 0: (−a)²ᵏ &gt; 0 (paran);  (−a)²ᵏ⁺¹ &lt; 0 (neparan)':'За a &gt; 0: (−a)²ᵏ &gt; 0 (паран);  (−a)²ᵏ⁺¹ &lt; 0 (непаран)'}</text>
    <text x="240" y="266" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">(−3)² = 9;  (−3)³ = −27;  (−1)¹⁰⁰ = 1;  (−1)⁹⁹ = −1</text>
  `,'Stepen čiji je izložilac prirodan broj'),

  'g7-mnozenje-deljenje-stepena':s=>svgBase(`
    <text x="240" y="36" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Ista osnova: množenje (+) i deljenje (−)':'Иста основа: множење (+) и дељење (−)'}</text>
    <rect x="26" y="58" width="206" height="122" rx="14" fill="rgba(5,150,105,0.11)" stroke="#059669" stroke-width="1.8"/>
    <text x="129" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'MNOŽENJE → SABERI':'МНОЖЕЊЕ → САБЕРИ'}</text>
    <text x="129" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="20" font-weight="800" fill="var(--ppt-svg-ink)">aᵐ · aⁿ = aᵐ⁺ⁿ</text>
    <text x="129" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-muted)">2³ · 2⁴ = 2⁷ = 128</text>
    <text x="129" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">${s==='latn'?'Osnova ostaje ista!':'Основа остаје иста!'}</text>
    <rect x="248" y="58" width="206" height="122" rx="14" fill="rgba(85,40,201,0.11)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="351" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='latn'?'DELJENJE → ODUZMI':'ДЕЉЕЊЕ → ОДУЗМИ'}</text>
    <text x="351" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="20" font-weight="800" fill="var(--ppt-svg-ink)">aᵐ : aⁿ = aᵐ⁻ⁿ</text>
    <text x="351" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-muted)">5⁷ : 5⁴ = 5³ = 125</text>
    <text x="351" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#5528c9">a ≠ 0;  a = a¹</text>
    <rect x="26" y="198" width="428" height="78" rx="14" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.6"/>
    <text x="240" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='latn'?'ZAMKA: Ne važi za sabiranje i ne množi osnove!':'ЗАМКА: Не важи за сабирање и не множи основе!'}</text>
    <text x="240" y="254" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">2³ · 2⁴ ≠ 4⁷  ✗   |   2³ + 2⁴ ≠ 2⁷  ✗</text>
  `,'Množenje i deljenje stepena jednakih osnova'),

  'g7-stepenovanje-stepena':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Tri zlatna pravila stepenovanja':'Три златна правила степеновања'}</text>
    <rect x="24" y="54" width="138" height="128" rx="14" fill="rgba(85,40,201,0.11)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="93" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='latn'?'PROIZVOD':'ПРОИЗВОД'}</text>
    <text x="93" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">(a · b)ⁿ = aⁿbⁿ</text>
    <text x="93" y="146" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">2⁴ · 5⁴ = 10⁴</text>
    <text x="93" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#5528c9">= 10 000</text>
    <rect x="171" y="54" width="138" height="128" rx="14" fill="rgba(13,110,122,0.11)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="240" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">${s==='latn'?'KOLIČNIK':'КОЛИЧНИК'}</text>
    <text x="240" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">(a/b)ⁿ = aⁿ/bⁿ</text>
    <text x="240" y="146" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">12³ : 4³ = 3³</text>
    <text x="240" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#0d6e7a">= 27</text>
    <rect x="318" y="54" width="138" height="128" rx="14" fill="rgba(5,150,105,0.11)" stroke="#059669" stroke-width="1.8"/>
    <text x="387" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">${s==='latn'?'STEPEN STEPENA':'СТЕПЕН СТЕПЕНА'}</text>
    <text x="387" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">(aᵐ)ⁿ = aᵐ·ⁿ</text>
    <text x="387" y="146" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">(2³)⁴ = 2¹²</text>
    <text x="387" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">${s==='latn'?'Množi izložioce!':'Множи изложиоце!'}</text>
    <rect x="24" y="200" width="432" height="76" rx="14" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.5"/>
    <text x="240" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'Čuvaj se razlike: (aᵐ)ⁿ i aᵐ · aⁿ':'Чувај се разлике: (aᵐ)ⁿ и aᵐ · aⁿ'}</text>
    <text x="240" y="254" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'(3²)³ = 3⁶ (množi)   |   3² · 3³ = 3⁵ (saberi)':'(3²)³ = 3⁶ (множи)   |   3² · 3³ = 3⁵ (сабери)'}</text>
  `,'Stepenovanje proizvoda, količnika i stepena'),

  'g7-stepen-celi':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Nulti i negativan izložilac (a ≠ 0)':'Нулти и негативан изложилац (a ≠ 0)'}</text>
    <rect x="26" y="54" width="198" height="106" rx="14" fill="rgba(5,150,105,0.11)" stroke="#059669" stroke-width="1.8"/>
    <text x="125" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'NULTI IZLOŽILAC':'НУЛТИ ИЗЛОЖИЛАЦ'}</text>
    <text x="125" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="22" font-weight="800" fill="var(--ppt-svg-ink)">a⁰ = 1</text>
    <text x="125" y="144" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">7⁰ = 1;  (−5)⁰ = 1 (a ≠ 0)</text>
    <rect x="242" y="54" width="212" height="106" rx="14" fill="rgba(85,40,201,0.11)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="348" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='latn'?'NEGATIVAN IZLOŽILAC':'НЕГАТИВАН ИЗЛОЖИЛАЦ'}</text>
    <text x="348" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="20" font-weight="800" fill="var(--ppt-svg-ink)">a⁻ⁿ = 1 / aⁿ</text>
    <text x="348" y="144" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">2⁻³ = 1/8;  (2/3)⁻² = (3/2)²</text>
    <rect x="26" y="178" width="428" height="98" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.6"/>
    <text x="240" y="204" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'Lestvica stepena dvojke (svaki korak desno : 2)':'Лествица степена двојке (сваки корак десно : 2)'}</text>
    <text x="240" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">2³=8 → 2²=4 → 2¹=2 → 2⁰=1 → 2⁻¹=½ → 2⁻²=¼</text>
    <text x="240" y="260" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'Minus u izložiocu OKREĆE razlomak, NE menja znak!':'Минус у изложиоцу ОКРЕЋЕ разломак, НЕ мења знак!'}</text>
  `,'Stepen sa celim izložiocem'),

  'g7-standardni-zapis':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Standardni (naučni) zapis: a · 10ⁿ':'Стандардни (научни) запис: a · 10ⁿ'}</text>
    <rect x="78" y="52" width="324" height="62" rx="14" fill="rgba(85,40,201,0.11)" stroke="#5528c9" stroke-width="2"/>
    <text x="240" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="22" font-weight="800" fill="var(--ppt-svg-ink)">x = a · 10ⁿ</text>
    <text x="240" y="104" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='latn'?'OBAVEZNO: 1 ≤ a &lt; 10  i  n ∈ Z':'ОБАВЕЗНО: 1 ≤ a &lt; 10  и  n ∈ Z'}</text>
    <rect x="26" y="132" width="206" height="106" rx="14" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.8"/>
    <text x="129" y="158" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'VELIKI BROJ (n &gt; 0)':'ВЕЛИКИ БРОЈ (n &gt; 0)'}</text>
    <text x="129" y="186" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">450 000 = 4,5 · 10⁵</text>
    <text x="129" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Zarez ide 5 mesta ULEVO':'Зарез иде 5 места УЛЕВО'}</text>
    <rect x="248" y="132" width="206" height="106" rx="14" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="351" y="158" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'MALI BROJ (n &lt; 0)':'МАЛИ БРОЈ (n &lt; 0)'}</text>
    <text x="351" y="186" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">0,00032 = 3,2 · 10⁻⁴</text>
    <text x="351" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Zarez ide 4 mesta UDESNO':'Зарез иде 4 места УДЕСНО'}</text>
    <text x="240" y="270" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">${s==='latn'?'Zamka: 25 · 10⁴ NIJE standardni zapis — piši 2,5 · 10⁵!':'Замка: 25 · 10⁴ НИЈЕ стандардни запис — пиши 2,5 · 10⁵!'}</text>
  `,'Standardni (naučni) zapis broja'),

  'g7-izrazi-stepeni':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Strategija za složene izraze sa stepenima':'Стратегија за сложене изразе са степенима'}</text>
    <rect x="26" y="54" width="428" height="58" rx="12" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.6"/>
    <text x="240" y="78" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='latn'?'1. Svedi složene osnove na proste brojeve (2, 3, 5)':'1. Сведи сложене основе на просте бројеве (2, 3, 5)'}</text>
    <text x="240" y="100" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-ink)">4=2²;  8=2³;  9=3²;  12=2²·3;  25=5²;  27=3³</text>
    <rect x="26" y="124" width="428" height="58" rx="12" fill="rgba(13,110,122,0.10)" stroke="#0d6e7a" stroke-width="1.6"/>
    <text x="240" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">${s==='latn'?'2. Primeni pravila: (aᵐ)ⁿ, aᵐ·aⁿ i aᵐ:aⁿ':'2. Примени правила: (aᵐ)ⁿ, aᵐ·aⁿ и aᵐ:aⁿ'}</text>
    <text x="240" y="170" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-ink)">(8² · 9³) : 6⁴ = (2⁶ · 3⁶) : (2⁴ · 3⁴) = 2² · 3² = 36</text>
    <rect x="26" y="194" width="428" height="78" rx="12" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.6"/>
    <text x="240" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'3. Kod sabiranja IZVUCI zajednički stepen!':'3. Код сабирања ИЗВУЦИ заједнички степен!'}</text>
    <text x="240" y="246" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">2¹⁰ + 2¹⁰ = 2 · 2¹⁰ = 2¹¹</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">3⁵ + 3⁵ + 3⁵ = 3 · 3⁵ = 3⁶</text>
  `,'Složeni brojevni izrazi sa stepenima')
};

/* Registracija 6 opširnih 9-slajdnih lekcija oblasti Stepeni i standardni zapis */
R({
  /* ======================== 1. STEPEN SA PRIRODNIM IZLOŽIOCEM ======================== */
  'g7-stepen-prirodni':{
    richMode:true,
    svg:SVGS['g7-stepen-prirodni'],
    summary:'Stepen je skraćeni zapis proizvoda jednakih činilaca — a najvažnija veština je nepogrešivo razlikovati (−a)ⁿ (sa zagradom) i −aⁿ (bez zagrade)!',
    realLife:'U informatici se kapacitet memorije računa u stepenima broja 2: 1 kilobajt = 2¹⁰ = 1024 bajta, a broj ćelija pri deobi raste kao 2¹, 2², 2³, 2⁴…',
    goals:[
      'Da prepoznaš osnovu i izložilac stepena i izračunaš aⁿ za cele brojeve, razlomke i decimalne brojeve',
      'Da nepogrešivo odrediš znak stepena negativne osnove za paran i neparan izložilac',
      'Da jasno razlikuješ (−a)ⁿ (sa zagradom) od −aⁿ (bez zagrade) i primeniš redosled operacija'
    ],
    keyIdea:'Broj a zovemo OSNOVA stepena, a prirodan broj n IZLOŽILAC. Za n = 1 važi a¹ = a. Stepenovanje ima prednost u odnosu na množenje, deljenje, sabiranje i oduzimanje!',
    formula:'aⁿ = a · a · … · a (n ∈ N)   |   a¹ = a   |   (−a)²ᵏ > 0 (a > 0)   |   (−a)²ᵏ⁺¹ < 0 (a > 0)',
    keyFacts:[
      'Stepen pozitivnog broja je uvek pozitivan: 2⁵ = 32, (2/3)³ = 8/27, 0,2³ = 0,008.',
      'Stepen negativnog broja u zagradi ima znak + ako je izložilac PARAN ((−3)⁴ = 81), a znak − ako je izložilac NEPARAN ((−3)³ = −27).',
      'Ključna razlika: (−2)⁴ = (−2)·(−2)·(−2)·(−2) = +16, dok −2⁴ = −(2·2·2·2) = −16 (bez zagrade stepenuje se samo 2!).',
      'Posebne osnove: 1ⁿ = 1;  0ⁿ = 0 (za n ∈ N);  (−1)²ᵏ = 1;  (−1)²ᵏ⁺¹ = −1;  10ⁿ je 1 sa n nula.'
    ],
    visualTitle:'Četiri ključna tipa stepena',
    visualLead:'Uporedi zapise i obrati pažnju na zagrade i decimalna mesta:',
    cases:[
      {label:'Prirodna osnova',rule:'Zapamti male stepene dvojke i trojke.',example:'2⁴=16, 2⁵=32, 2⁶=64;  3⁴=81'},
      {label:'Zagrade i minus',rule:'Zagrada uključuje minus u stepenovanje; bez zagrade minus čeka ispred.',example:'(−5)² = 25,  ali  −5² = −25'},
      {label:'Razlomak na stepen',rule:'Stepenuje se i brojilac i imenilac (mešoviti broj prvo u nepravi!).',example:'(−2/3)³ = −8/27;  (1 1/2)² = 9/4'},
      {label:'Decimalni broj',rule:'Broj decimala se množi sa izložiocem n!',example:'0,3² = 0,09;  0,2³ = 0,008'}
    ],
    strategy:[
      'Proveri zagrade i znak: odluči da li je minus deo osnove (u zagradi) ili stoji ispred stepena.',
      'Pretvori mešoviti broj u nepravi razlomak — nikada ne stepenuj posebno ceo deo i razlomački deo!',
      'Izračunaj stepen pre množenja i sabiranja: zagrade → stepeni → množenje/deljenje → sabiranje/oduzimanje.',
      'Kod decimalnih brojeva proveri broj decimala: ako osnova ima d decimala, stepen aⁿ ima d · n decimala.'
    ],
    checkTip:'Pre nego što pomnožiš brojeve, UVEK prvo odredi znak rezultata: vidi da li je minus unutar zagrade i da li je izložilac paran ili neparan!',
    pitfall:'Najčešća greška na pismenom je pisanje −4² = 16 ili (1 1/3)² = 1 1/9 — uvek proveri zagrade i mešovite brojeve!',
    wrongRight:[
      {wrong:'2⁵ = 2 · 5 = 10.',right:'2⁵ = 2 · 2 · 2 · 2 · 2 = 32.',why:'Stepenovanje je uzastopno MNOŽENJE iste osnove, a ne množenje osnove i izložioca!'},
      {wrong:'−3² = 9.',right:'−3² = −(3 · 3) = −9, dok je (−3)² = 9.',why:'Stepenovanje deluje samo na broj 3 kada nema zagrade oko −3.'}
    ],
    quickChecks:[
      {q:'Koliko je (−2)³ − (−3)²?',a:'−8 − 9 = −17.'},
      {q:'Koliko je (−1)²⁰²⁶ + (−1)²⁰²⁵ − 1²⁰²⁷?',a:'1 + (−1) − 1 = −1.'}
    ],
    remember:'Paran izložilac briše minus SAMO kad je minus u zagradi: (−2)⁴ = 16, ali −2⁴ = −16!',
    examples:[
      {
        title:'Stepeni celih brojeva i zamka sa zagradama (Osnovni)',
        statement:'Izračunaj: a) (−2)⁴ + (−2)³ − 2⁴;  b) (−1)¹⁰⁰ − (−1)⁹⁹ + (−3)³.',
        steps:[
          'a) (−2)⁴ = 16;  (−2)³ = −8;  2⁴ = 16.',
          'a) 16 + (−8) − 16 = −8.',
          'b) (−1)¹⁰⁰ = 1;  (−1)⁹⁹ = −1;  (−3)³ = −27 ⇒ 1 − (−1) + (−27) = 1 + 1 − 27 = −25.'
        ],
        answer:'a) −8;  b) −25.'
      },
      {
        title:'Stepeni razlomaka i decimalnih brojeva (Srednji)',
        statement:'Izračunaj vrednost izraza: (−1 1/2)³ + (0,5)² · 8 − (−2/3)² · 9.',
        steps:[
          '−1 1/2 = −3/2 ⇒ (−3/2)³ = −27/8.',
          '(0,5)² · 8 = 0,25 · 8 = 2;  (−2/3)² · 9 = (4/9) · 9 = 4.',
          '−27/8 + 2 − 4 = −27/8 − 2 = −27/8 − 16/8 = −43/8 = −5 3/8 (ili −5,375).'
        ],
        answer:'−43/8 (ili −5,375).'
      },
      {
        title:'Brojevni izraz i poređenje stepena (Napredni)',
        statement:'a) Izračunaj: (−2)⁵ : 4 − 3 · (−2)³ + (−5)² : (−5).  b) Poređaj od najmanjeg do najvećeg: (−2)³, −2⁴, (−3)², −(−2)³.',
        steps:[
          'a) (−32) : 4 − 3 · (−8) + 25 : (−5) = −8 + 24 − 5 = 11.',
          'b) Izračunajmo: (−2)³ = −8;  −2⁴ = −16;  (−3)² = 9;  −(−2)³ = −(−8) = 8.',
          'b) Redosled: −16 < −8 < 8 < 9 ⇒ −2⁴ < (−2)³ < −(−2)³ < (−3)².'
        ],
        answer:'a) 11;  b) −2⁴ < (−2)³ < −(−2)³ < (−3)².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) 2⁶ − 3⁴;  b) (−4)³ + (−5)².',hint:'2⁶ = 64, 3⁴ = 81, (−4)³ = −64!',steps:['a) 64 − 81 = −17.','b) −64 + 25 = −39.'],answer:'a) −17;  b) −39.'},
      {level:'basic',prompt:'Izračunaj: a) (−1)⁵⁰ − (−1)⁵¹;  b) −3⁴ + (−3)⁴.',hint:'Pazi na −3⁴ (bez zagrade) vs (−3)⁴ (sa zagradom)!',steps:['a) 1 − (−1) = 2.','b) −81 + 81 = 0.'],answer:'a) 2;  b) 0.'},
      {level:'medium',prompt:'Izračunaj: (−2/5)² · 25 − (−1/2)³ · 16.',hint:'(−2/5)² = 4/25; (−1/2)³ = −1/8.',steps:['(4/25) · 25 − (−1/8) · 16 = 4 − (−2) = 6.'],answer:'6.'},
      {level:'medium',prompt:'Izračunaj: (0,2)³ · 1000 − (0,3)² · 100 + (−1,5)².',hint:'0,2³ = 0,008; 0,3² = 0,09; (−1,5)² = 2,25.',steps:['8 − 9 + 2,25 = 1,25.'],answer:'1,25.'},
      {level:'advanced',prompt:'Izračunaj vrednost izraza: (−2)⁴ − 2 · (−3)³ − (−1 1/3)² · 9 + (−1)²⁰²⁵.',hint:'−1 1/3 = −4/3 ⇒ kvadrat je 16/9.',steps:['16 − 2 · (−27) − (16/9) · 9 + (−1) = 16 + 54 − 16 − 1 = 53.'],answer:'53.'},
      {level:'advanced',prompt:'Bakterija se deli na 2 nove svakih 20 minuta. Ako na početku postoji 1 bakterija, koliko će ih biti posle 2 sata?',hint:'Koliko perioda od 20 minuta staje u 2 sata (120 min)?',steps:['120 : 20 = 6 deoba ⇒ 2⁶ = 64 bakterije.'],answer:'64 bakterije (2⁶).'}
    ]
  },

  /* ======================== 2. MNOŽENJE I DELJENJE STEPENA ======================== */
  'g7-mnozenje-deljenje-stepena':{
    richMode:true,
    svg:SVGS['g7-mnozenje-deljenje-stepena'],
    summary:'Kada su osnove jednake, množenje stepena pretvara se u sabiranje izložilaca, a deljenje u oduzimanje — bez menjanja osnove!',
    realLife:'U astronomiji i fizici stalno množimo i delimo velike stepene desetke (npr. 10⁸ · 10⁴ = 10¹²) bez pisanja dugačkih nizova nula.',
    goals:[
      'Da primeniš pravila aᵐ · aⁿ = aᵐ⁺ⁿ i aᵐ : aⁿ = aᵐ⁻ⁿ na brojevne i opšte stepene',
      'Da svedeš različite osnove na istu osnovu (npr. 4 = 2², 8 = 2³, 9 = 3², 25 = 5²) pre množenja i deljenja',
      'Da izbegneš zamku sabiranja stepena (2³ + 2⁴ ≠ 2⁷) i množenja osnova (2³ · 2⁴ ≠ 4⁷)'
    ],
    keyIdea:'Stepeni jednakih osnova množe se tako što se OSNOVA PREPIŠE, a izložioci SABERU. Stepeni jednakih osnova dele se tako što se OSNOVA PREPIŠE, a izložioci ODUZMU.',
    formula:'aᵐ · aⁿ = aᵐ⁺ⁿ   |   aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0)   |   a = a¹',
    keyFacts:[
      'Zašto važi množenje? 2³ · 2² = (2·2·2) · (2·2) = 2⁵ = 2³⁺².',
      'Zašto važi deljenje? 5⁶ : 5² = (5·5·5·5·5·5) / (5·5) = 5⁴ = 5⁶⁻².',
      'Ne zaboravi skrivenu jedinicu: a · a⁴ = a¹ · a⁴ = a⁵ (a ne a⁴!).',
      'Ako su osnove različite ali su stepeni istog broja (npr. 4 · 2⁵), zameni 4 = 2² ⇒ 2² · 2⁵ = 2⁷.'
    ],
    visualTitle:'Četiri situacije u zadacima',
    visualLead:'Od osnovne primene do svođenja na istu osnovu:',
    cases:[
      {label:'Množenje iste osnove',rule:'Osnove iste → prepiši osnovu, saberi izložioce.',example:'3⁴ · 3 · 3² = 3⁴⁺¹⁺² = 3⁷'},
      {label:'Deljenje iste osnove',rule:'Prvi izložilac MINUS drugi izložilac.',example:'(−2)⁹ : (−2)⁶ = (−2)³ = −8'},
      {label:'Svođenje na istu osnovu',rule:'Pretvori 4, 8, 16 u stepene broja 2 (ili 9, 27 u stepene broja 3).',example:'8 · 2⁵ = 2³ · 2⁵ = 2⁸'},
      {label:'Razlomačka crta',rule:'Prvo spoji brojilac, spoji imenilac, pa oduzmi izložioce.',example:'(7⁵ · 7⁴) / 7⁷ = 7⁹ / 7⁷ = 7² = 49'}
    ],
    strategy:[
      'Proveri da li su osnove potpuno jednake; ako nisu, pretvori složene osnove (4=2², 9=3², 25=5²) i pazi na minus!',
      'Dopuni izložilac 1 gde nije napisan: npr. 5 · 5³ = 5¹ · 5³ = 5⁴.',
      'Saberi izložioce pri množenju, oduzmi pri deljenju; u razlomku prvo spoji brojilac i imenilac.',
      'Na kraju izračunaj vrednost ako je izložilac mali (npr. 2⁵ = 32, 3⁴ = 81).'
    ],
    checkTip:'Kod množenja i deljenja osnova je kao „valuta“ — prepisuješ je bez promene, a sabiraš ili oduzimaš samo gornje brojeve!',
    pitfall:'Nikada ne primenjuj aᵐ · aⁿ = aᵐ⁺ⁿ na znak PLUS! Na primer 2³ + 2³ = 8 + 8 = 16 = 2⁴ (a NE 2⁶!).',
    wrongRight:[
      {wrong:'3² · 3⁴ = 9⁶.',right:'3² · 3⁴ = 3⁶ (osnova se NE množi!).',why:'Množe se dva stepena trojke — ukupno ima 2 + 4 = 6 činilaca broja 3.'},
      {wrong:'a · a⁵ = a⁵.',right:'a · a⁵ = a¹ · a⁵ = a⁶.',why:'Svaki broj bez napisanog izložioca ima nevidljivi izložilac 1!'}
    ],
    quickChecks:[
      {q:'Zapiši kao jedan stepen i izračunaj: (2⁷ · 2⁴) : 2⁸.',a:'2¹¹ : 2⁸ = 2³ = 8.'},
      {q:'Izračunaj: (27 · 3⁴) : 3⁵.',a:'(3³ · 3⁴) : 3⁵ = 3⁷ : 3⁵ = 3² = 9.'}
    ],
    remember:'Ista osnova: množenje = SABIRANJE izložilaca, deljenje = ODUZIMANJE izložilaca, a osnova ostaje NETAKNUTA!',
    examples:[
      {
        title:'Množenje i deljenje sa istom osnovom (Osnovni)',
        statement:'Uprosti i izračunaj: a) 5⁶ · 5² : 5⁵;  b) (−3)⁷ : (−3)⁴ · (−3).',
        steps:[
          'a) 5⁶⁺²⁻⁵ = 5³ = 125.',
          'b) (−3) = (−3)¹ ⇒ (−3)⁷⁻⁴⁺¹ = (−3)⁴ = 81.'
        ],
        answer:'a) 125;  b) 81.'
      },
      {
        title:'Svođenje na istu osnovu i razlomci (Srednji)',
        statement:'Izračunaj: a) (16 · 2⁵) / (8 · 2³);  b) (9 · 3⁶) / (27 · 3²).',
        steps:[
          'a) 16 = 2⁴, 8 = 2³ ⇒ (2⁴ · 2⁵) / (2³ · 2³) = 2⁹ / 2⁶ = 2³ = 8.',
          'b) 9 = 3², 27 = 3³ ⇒ (3² · 3⁶) / (3³ · 3²) = 3⁸ / 3⁵ = 3³ = 27.'
        ],
        answer:'a) 8;  b) 27.'
      },
      {
        title:'Pronađi nepoznati izložilac n (Napredni)',
        statement:'Odredi prirodan broj n tako da važi: a) 2ⁿ · 2⁵ = 2¹²;  b) 3²ⁿ : 3 = 27.',
        steps:[
          'a) 2ⁿ⁺⁵ = 2¹² ⇒ n + 5 = 12 ⇒ n = 7.',
          'b) 3 = 3¹, 27 = 3³ ⇒ 3²ⁿ⁻¹ = 3³ ⇒ 2n − 1 = 3 ⇒ 2n = 4 ⇒ n = 2.'
        ],
        answer:'a) n = 7;  b) n = 2.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Uprosti i izračunaj: a) 2⁴ · 2³ : 2⁵;  b) 7⁸ : 7⁶.',hint:'Saberi pri množenju, oduzmi pri deljenju!',steps:['a) 2⁴⁺³⁻⁵ = 2² = 4.','b) 7⁸⁻⁶ = 7² = 49.'],answer:'a) 4;  b) 49.'},
      {level:'basic',prompt:'Zapiši kao jedan stepen: a) x³ · x · x⁵;  b) (−4)⁹ : (−4)⁶.',hint:'x = x¹!',steps:['a) x³⁺¹⁺⁵ = x⁹.','b) (−4)³ = −64.'],answer:'a) x⁹;  b) (−4)³ = −64.'},
      {level:'medium',prompt:'Izračunaj: (32 · 2⁴) : (4 · 2⁵).',hint:'32 = 2⁵, 4 = 2²!',steps:['(2⁵ · 2⁴) : (2² · 2⁵) = 2⁹ : 2⁷ = 2² = 4.'],answer:'4.'},
      {level:'medium',prompt:'Izračunaj: (25 · 5⁶) : (125 · 5³).',hint:'25 = 5², 125 = 5³!',steps:['(5² · 5⁶) : (5³ · 5³) = 5⁸ : 5⁶ = 5² = 25.'],answer:'25.'},
      {level:'advanced',prompt:'Odredi prirodan broj n ako važi: 2ⁿ · 8 = 2¹⁰.',hint:'8 = 2³ ⇒ 2ⁿ⁺³ = 2¹⁰!',steps:['n + 3 = 10 ⇒ n = 7.'],answer:'n = 7.'},
      {level:'advanced',prompt:'Izračunaj: (−2/3)⁷ : (−2/3)⁴ · (3/2)³.',hint:'Prvo podeli stepene iste osnove (−2/3)³, pa pomnoži sa (3/2)³!',steps:['(−2/3)³ · (3/2)³ = (−8/27) · (27/8) = −1.'],answer:'−1.'}
    ]
  },

  /* ======================== 3. STEPENOVANJE PROIZVODA, KOLIČNIKA I STEPENA ======================== */
  'g7-stepenovanje-stepena':{
    richMode:true,
    svg:SVGS['g7-stepenovanje-stepena'],
    summary:'Pravila (a·b)ⁿ, (a/b)ⁿ i (aᵐ)ⁿ omogućavaju da velike brojeve računaš napamet za tri sekunde — posebno kad ih koristiš u obrnutom smeru!',
    realLife:'Ako kocki udvostručiš ivicu (2a), njena zapremina postaje (2a)³ = 2³·a³ = 8a³ — čak OSAM puta veća!',
    goals:[
      'Da primeniš pravila (a · b)ⁿ = aⁿ · bⁿ, (a / b)ⁿ = aⁿ / bⁿ i (aᵐ)ⁿ = aᵐ·ⁿ u oba smera',
      'Da koristiš obrnuti smer aⁿ · bⁿ = (a · b)ⁿ za brzo računanje (npr. 2⁵ · 5⁵ = 10⁵)',
      'Da svedeš stepene složenih brojeva poput 4⁵, 8⁴, 9³, 12⁴ na proste osnove'
    ],
    keyIdea:'Proizvod se stepenuje tako što se stepenuje SVAKI činilac. Količnik tako što se stepenuju deljenik i delilac. Stepen stepena tako što se izložioci POMNOŽE.',
    formula:'(a · b)ⁿ = aⁿ · bⁿ   |   (a / b)ⁿ = aⁿ / bⁿ (b ≠ 0)   |   (aᵐ)ⁿ = aᵐ·ⁿ',
    keyFacts:[
      'Stepen stepena: (2³)⁴ = 2³ · 2³ · 2³ · 2³ = 2¹² = 2³·⁴.',
      'Obrnuti smer za množenje (ISTI IZLOŽIOCI!): aⁿ · bⁿ = (a · b)ⁿ. Primer: 0,25⁴ · 4⁴ = (0,25 · 4)⁴ = 1⁴ = 1!',
      'Obrnuti smer za deljenje (ISTI IZLOŽIOCI!): aⁿ : bⁿ = (a : b)ⁿ. Primer: 18³ : 6³ = (18 : 6)³ = 3³ = 27!',
      'Svođenje stepena na prostu osnovu: 8⁴ = (2³)⁴ = 2¹²;  9⁵ = (3²)⁵ = 3¹⁰;  25³ = (5²)³ = 5⁶.'
    ],
    visualTitle:'Oba smera pravila u akciji',
    visualLead:'Pravila važe i sleva nadesno i zdesna nalevo:',
    cases:[
      {label:'Stepen stepena',rule:'Zagrada između dva izložioca znači MNOŽENJE izložilaca.',example:'(5²)³ = 5⁶;  ((−2)²)³ = (−2)⁶ = 64'},
      {label:'Rastavljanje osnove',rule:'Složenu osnovu napiši kao proizvod prostih činilaca.',example:'6⁴ = (2 · 3)⁴ = 2⁴ · 3⁴'},
      {label:'Spajanje proizvoda',rule:'Isti izložilac → pomnoži osnove pod istim izložiocem!',example:'2⁷ · 5⁷ = (2 · 5)⁷ = 10⁷'},
      {label:'Spajanje količnika',rule:'Isti izložilac → podeli osnove pod istim izložiocem!',example:'15⁴ : 5⁴ = (15 : 5)⁴ = 3⁴ = 81'}
    ],
    strategy:[
      'Sredi stepene stepena: svaki oblik (aᵐ)ⁿ zameni sa aᵐ·ⁿ (množi izložioce!).',
      'Proveri da li su izložioci isti ili osnove iste: iste osnove → sabiraj/oduzimaj izložioce; isti izložioci → spajaj osnove u zagradu!',
      'Rastavi složene osnove: npr. 12³ = (2² · 3)³ = 2⁶ · 3³, 4⁵ = (2²)⁵ = 2¹⁰.',
      'Pazi da pri stepenovanju (2x)³ stepenuješ i broj 2 i promenljivu x: dobijaš 8x³!'
    ],
    checkTip:'Kada vidiš dva RAZLIČITA broja sa ISTIM izložiocem — odmah ih spoji u jednu zagradu! 0,5⁶ · 2⁶ = (0,5 · 2)⁶ = 1!',
    pitfall:'Ne mešaj (a + b)² sa a² + b²! Pravilo (a · b)ⁿ = aⁿ · bⁿ važi SAMO za MNOŽENJE i DELJENJE, nikako za sabiranje!',
    wrongRight:[
      {wrong:'(2³)² = 2⁵.',right:'(2³)² = 2³·² = 2⁶ = 64.',why:'Kod stepenovanja stepena izložioci se MNOŽE, a ne sabiraju!'},
      {wrong:'(3 · a)² = 3 · a².',right:'(3 · a)² = 3² · a² = 9a².',why:'Stepenovanje proizvoda deluje na SVAKI činilac u zagradi, pa i na koeficijent 3!'}
    ],
    quickChecks:[
      {q:'Izračunaj lukavo: 0,2⁵ · 5⁵.',a:'(0,2 · 5)⁵ = 1⁵ = 1.'},
      {q:'Zapiši kao stepen broja 2: (4³)² : 8³.',a:'(2⁶)² : (2³)³ = 2¹² : 2⁹ = 2³ = 8.'}
    ],
    remember:'Zagrada (aᵐ)ⁿ znači MNOŽI izložioce; isti izložioci aⁿ · bⁿ = (a · b)ⁿ spajaju osnove pod jedan krov!',
    examples:[
      {
        title:'Stepen stepena i proste osnove (Osnovni)',
        statement:'Izračunaj: a) (2³)⁴ : (2²)⁵;  b) 4⁵ : 8³.',
        steps:[
          'a) 2¹² : 2¹⁰ = 2² = 4.',
          'b) 4⁵ = (2²)⁵ = 2¹⁰;  8³ = (2³)³ = 2⁹ ⇒ 2¹⁰ : 2⁹ = 2¹ = 2.'
        ],
        answer:'a) 4;  b) 2.'
      },
      {
        title:'Lukavo računanje obrnutim pravilom (Srednji)',
        statement:'Izračunaj bez digitrona: a) 2⁶ · 5⁶;  b) 2⁸ · 5⁶;  c) 24⁴ : 8⁴.',
        steps:[
          'a) (2 · 5)⁶ = 10⁶ = 1 000 000.',
          'b) Rastavi 2⁸ = 2² · 2⁶ ⇒ 2² · (2⁶ · 5⁶) = 4 · 10⁶ = 4 000 000!',
          'c) (24 : 8)⁴ = 3⁴ = 81.'
        ],
        answer:'a) 1 000 000;  b) 4 000 000;  c) 81.'
      },
      {
        title:'Upoređivanje velikih stepena i skraćivanje (Napredni)',
        statement:'a) Koji broj je veći: 2³⁰ ili 3²⁰?  b) Izračunaj: (12⁴ · 9²) / (6⁶ · 2²).',
        steps:[
          'a) Zapišimo oba broja sa ISTIM izložiocem 10: 2³⁰ = (2³)¹⁰ = 8¹⁰;  3²⁰ = (3²)¹⁰ = 9¹⁰.',
          'a) Pošto je 8 < 9, sledi 8¹⁰ < 9¹⁰ ⇒ 3²⁰ je veći!',
          'b) 12⁴ = (2²·3)⁴ = 2⁸·3⁴; 9² = 3⁴; 6⁶ = 2⁶·3⁶ ⇒ (2⁸·3⁸) / (2⁸·3⁶) = 3² = 9.'
        ],
        answer:'a) 3²⁰ > 2³⁰;  b) 9.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Zapiši kao jedan stepen i izračunaj: a) (3²)³ : 3⁴;  b) (2³)² · 2 : 2⁵.',hint:'Prvo pomnoži izložioce u (aᵐ)ⁿ!',steps:['a) 3⁶ : 3⁴ = 3² = 9.','b) 2⁶ · 2¹ : 2⁵ = 2² = 4.'],answer:'a) 9;  b) 4.'},
      {level:'basic',prompt:'Izračunaj koristeći pravilo jednakih izložilaca: a) 14³ : 7³;  b) (0,25)⁵ · 4⁵.',hint:'Spoji osnove pod istim izložiocem!',steps:['a) (14 : 7)³ = 2³ = 8.','b) (0,25 · 4)⁵ = 1⁵ = 1.'],answer:'a) 8;  b) 1.'},
      {level:'medium',prompt:'Izračunaj: (9⁴ · 27²) : 81³.',hint:'9 = 3², 27 = 3³, 81 = 3⁴!',steps:['(3⁸ · 3⁶) : 3¹² = 3¹⁴ : 3¹² = 3² = 9.'],answer:'9.'},
      {level:'medium',prompt:'Izračunaj: 5⁷ · 2⁹ (napiši konačan broj!).',hint:'Razdvoj 2⁹ = 2² · 2⁷, pa spoji 5⁷ · 2⁷ = 10⁷!',steps:['4 · (5 · 2)⁷ = 4 · 10⁷ = 40 000 000.'],answer:'40 000 000.'},
      {level:'advanced',prompt:'Koji broj je veći: 5²⁰ ili 2⁵⁰? Obrazloži svođenjem na isti izložilac 10.',hint:'5²⁰ = (5²)¹⁰, 2⁵⁰ = (2⁵)¹⁰!',steps:['5²⁰ = 25¹⁰, a 2⁵⁰ = 32¹⁰ ⇒ 32¹⁰ > 25¹⁰ ⇒ 2⁵⁰ > 5²⁰.'],answer:'2⁵⁰ je veći.'},
      {level:'advanced',prompt:'Izračunaj: (18³ · 4²) / (12³ · 3³).',hint:'18 = 2·3², 4 = 2², 12 = 2²·3!',steps:['(2³·3⁶ · 2⁴) / (2⁶·3³ · 3³) = (2⁷·3⁶) / (2⁶·3⁶) = 2¹ = 2.'],answer:'2.'}
    ]
  },

  /* ======================== 4. STEPEN SA CELIM IZLOŽIOCEM ======================== */
  'g7-stepen-celi':{
    richMode:true,
    svg:SVGS['g7-stepen-celi'],
    summary:'Nulti izložilac daje 1, a negativan izložilac ne daje negativan broj — on samo pravi RECIPROČNU vrednost!',
    realLife:'U hemiji i fizici jedinice se pišu negativnim izložiocima: m·s⁻¹ znači m/s (metar u sekundi), a nanometar je 10⁻⁹ m = 1 / 1 000 000 000 m.',
    goals:[
      'Da razumeš i primeniš definicije a⁰ = 1 i a⁻ⁿ = 1 / aⁿ (za a ≠ 0)',
      'Da brzo računaš negativne stepene razlomaka: (a/b)⁻ⁿ = (b/a)ⁿ',
      'Da primenjuješ sva pravila stepena (množenje, deljenje, stepen stepena) i za negativne izložioce'
    ],
    keyIdea:'Da bi pravilo aᵐ : aⁿ = aᵐ⁻ⁿ važilo i kada je m = n ili m < n, definišemo: a⁰ = 1 (jer aⁿ : aⁿ = 1) i a⁻ⁿ = 1 / aⁿ (jer a⁰ : aⁿ = 1 / aⁿ). Izraz 0⁰ nije definisan!',
    formula:'a⁰ = 1 (a ≠ 0)   |   a⁻ⁿ = 1 / aⁿ (a ≠ 0)   |   (a / b)⁻ⁿ = (b / a)ⁿ (a, b ≠ 0)',
    keyFacts:[
      'Svaki broj različit od nule na nulti stepen je 1: 5⁰ = 1, (−2026)⁰ = 1, (3/7)⁰ = 1. Ali −5⁰ = −(5⁰) = −1!',
      'Negativan izložilac prebacuje stepen u imenilac: 2⁻³ = 1/2³ = 1/8;  10⁻² = 1/100 = 0,01.',
      'Razlomak na negativan stepen jednostavno OKRENI (recipročna vrednost): (2/3)⁻² = (3/2)² = 9/4;  (1/5)⁻³ = 5³ = 125!',
      'Sva stara pravila ostaju POTPUNO ISTA za cele izložioce: aᵐ · aⁿ = aᵐ⁺ⁿ, aᵐ : aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐ·ⁿ.'
    ],
    visualTitle:'Četiri najčešća obrasca',
    visualLead:'Uporedi kako se negativan izložilac ponaša kod celih brojeva i razlomaka:',
    cases:[
      {label:'Nulti stepen',rule:'Bilo koja nenulta osnova u zagradi na 0 daje 1.',example:'(−7)⁰ = 1;  (2/9)⁰ = 1;  −7⁰ = −1'},
      {label:'Ceo broj na −n',rule:'Spusti ga u imenilac i skini minus iz izložioca.',example:'3⁻² = 1/9;  (−2)⁻³ = −1/8'},
      {label:'Razlomak na −n',rule:'Zameni mesta brojiocu i imeniocu i promeni znak izložioca!',example:'(3/4)⁻² = (4/3)² = 16/9'},
      {label:'Sabiranje celih izložilaca',rule:'Pazi na dvostruki minus kod deljenja: m − (−n) = m + n!',example:'2⁻³ : 2⁻⁵ = 2⁻³⁻⁽⁻⁵⁾ = 2² = 4'}
    ],
    strategy:[
      'Sredi zagrade i negativne izložioce: kod razlomaka (a/b)⁻ⁿ odmah okreni razlomak u (b/a)ⁿ.',
      'Kod množenja i deljenja primeni pravila pre računanja: 3⁻⁵ · 3⁷ = 3² = 9 je mnogo lakše od razlomaka!',
      'Kod sabiranja i oduzimanja pretvori u razlomke: 2⁻¹ + 3⁻¹ = 1/2 + 1/3 = 5/6 (NE sabiraj izložioce!).',
      'Proveri znak rezultata: pozitivna osnova na bilo koji ceo stepen (pa i negativan!) UVEK daje pozitivan broj!'
    ],
    checkTip:'Zlatno pravilo: minus u IZLOŽIOCU je naredba „okreni naglavačke (recipročna vrednost)“, a NE „stavi minus ispred broja“!',
    pitfall:'Pazi na −3⁰ = −1 (jer je minus ispred stepena!) naspram (−3)⁰ = 1. I zapamti: 0⁰ i 0⁻ⁿ NE POSTOJE (nema deljenja nulom)!',
    wrongRight:[
      {wrong:'2⁻³ = −8 (ili −6).',right:'2⁻³ = 1 / 2³ = 1 / 8 (POZITIVAN broj!).',why:'Negativan izložilac znači deljenje (1/2³), nikako negativan predznak!'},
      {wrong:'5⁻² : 5⁻⁴ = 5⁻⁶.',right:'5⁻² : 5⁻⁴ = 5⁻²⁻⁽⁻⁴⁾ = 5⁻²⁺⁴ = 5² = 25.',why:'Pri deljenju se izložioci ODUZIMAJU: oduzimanje negativnog je sabiranje!'}
    ],
    quickChecks:[
      {q:'Izračunaj: 2⁻² + 4⁻¹ + 5⁰.',a:'1/4 + 1/4 + 1 = 1,5 (ili 3/2).'},
      {q:'Izračunaj: (1/3)⁻² − (−2)⁻³ · 8.',a:'9 − (−1/8) · 8 = 9 + 1 = 10.'}
    ],
    remember:'Zapamti: a⁰ = 1, a⁻ⁿ = 1/aⁿ, (a/b)⁻ⁿ = (b/a)ⁿ — negativan izložilac OKREĆE razlomak i ne menja predznak osnove!',
    examples:[
      {
        title:'Osnovni računi sa a⁰ i a⁻ⁿ (Osnovni)',
        statement:'Izračunaj: a) 3⁻² + (1/3)⁻² + (−5)⁰;  b) (2/5)⁻² − (5/2)¹.',
        steps:[
          'a) 1/9 + 3² + 1 = 1/9 + 9 + 1 = 10 1/9 (ili 91/9).',
          'b) (2/5)⁻² = (5/2)² = 25/4;  25/4 − 5/2 = 25/4 − 10/4 = 15/4 = 3,75.'
        ],
        answer:'a) 10 1/9;  b) 15/4 (ili 3,75).'
      },
      {
        title:'Pravila stepena sa celim izložiocima (Srednji)',
        statement:'Uprosti i izračunaj: a) (2⁻⁴ · 2⁷) : 2⁻¹;  b) (3⁻²)³ · 9⁴.',
        steps:[
          'a) 2⁻⁴⁺⁷ : 2⁻¹ = 2³ : 2⁻¹ = 2³⁻⁽⁻¹⁾ = 2⁴ = 16.',
          'b) (3⁻²)³ = 3⁻⁶;  9⁴ = (3²)⁴ = 3⁸ ⇒ 3⁻⁶ · 3⁸ = 3² = 9.'
        ],
        answer:'a) 16;  b) 9.'
      },
      {
        title:'Izraz sa zbirom negativnih stepena (Napredni)',
        statement:'Izračunaj: (2⁻¹ + 3⁻¹)⁻¹ − (2⁻¹ − 3⁻¹)⁻¹.',
        steps:[
          'Prva zagrada: 1/2 + 1/3 = 5/6 ⇒ (5/6)⁻¹ = 6/5.',
          'Druga zagrada: 1/2 − 1/3 = 1/6 ⇒ (1/6)⁻¹ = 6.',
          'Razlika: 6/5 − 6 = 1,2 − 6 = −4,8 (ili −24/5).'
        ],
        answer:'−24/5 (ili −4,8).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) 2⁻³ + 8⁻¹;  b) (1/2)⁻⁴ − 10⁰.',hint:'2⁻³ = 1/8, (1/2)⁻⁴ = 2⁴ = 16!',steps:['a) 1/8 + 1/8 = 2/8 = 1/4.','b) 16 − 1 = 15.'],answer:'a) 1/4;  b) 15.'},
      {level:'basic',prompt:'Izračunaj: a) (3/5)⁻²;  b) (−1/4)⁻³.',hint:'Okreni razlomak i skini minus iz izložioca!',steps:['a) (5/3)² = 25/9.','b) (−4)³ = −64.'],answer:'a) 25/9;  b) −64.'},
      {level:'medium',prompt:'Izračunaj koristeći pravila: a) 5⁻³ · 5⁵ : 5⁻¹;  b) (2⁻²)⁻³ : 2⁴.',hint:'Pazi na dvostruki minus kod oduzimanja i množenja izložilaca!',steps:['a) 5⁻³⁺⁵⁻⁽⁻¹⁾ = 5³ = 125.','b) 2⁶ : 2⁴ = 2² = 4.'],answer:'a) 125;  b) 4.'},
      {level:'medium',prompt:'Izračunaj: (4⁻³ · 8⁴) : 2³.',hint:'Svedi sve na osnovu 2: 4 = 2², 8 = 2³!',steps:['(2⁻⁶ · 2¹²) : 2³ = 2⁶ : 2³ = 2³ = 8.'],answer:'8.'},
      {level:'advanced',prompt:'Izračunaj: (3⁻¹ + 6⁻¹)⁻² · (1/2)³.',hint:'1/3 + 1/6 = 3/6 = 1/2!',steps:['(1/2)⁻² · (1/8) = 4 · (1/8) = 1/2.'],answer:'1/2 (ili 0,5).'},
      {level:'advanced',prompt:'Odredi ceo broj n za svaku jednačinu posebno: a) 2ⁿ = 1 / 64;  b) 3ⁿ⁺⁵ = 1 / 9.',hint:'1/64 = 2⁻⁶;  1/9 = 3⁻²!',steps:['a) 2ⁿ = 2⁻⁶ ⇒ n = −6.','b) 3ⁿ⁺⁵ = 3⁻² ⇒ n + 5 = −2 ⇒ n = −7.'],answer:'a) n = −6;  b) n = −7.'}
    ]
  },

  /* ======================== 5. STANDARDNI (NAUČNI) ZAPIS BROJA ======================== */
  'g7-standardni-zapis':{
    richMode:true,
    svg:SVGS['g7-standardni-zapis'],
    summary:'Kako naučnici zapisuju masu Zemlje ili prečnik atoma bez pisanja 24 nule? Pomoću standardnog zapisa a · 10ⁿ (1 ≤ a < 10)!',
    realLife:'Brzina svetlosti je 3 · 10⁸ m/s, rastojanje Zemlja–Sunce je 1,5 · 10⁸ km, a prečnik virusa gripa je oko 1,2 · 10⁻⁷ m — sve su to standardni zapisi!',
    goals:[
      'Da zapišeš bilo koji veoma veliki ili veoma mali pozitivan broj u standardnom zapisu a · 10ⁿ (1 ≤ a < 10, n ∈ Z)',
      'Da prevedeš broj iz standardnog zapisa nazad u običan decimalni zapis',
      'Da upoređuješ, množiš i deliš brojeve zadate u standardnom zapisu'
    ],
    keyIdea:'Pozitivan broj je zapisan u STANDARDNOM (NAUČNOM) ZAPISU ako je predstavljen kao proizvod a · 10ⁿ, gde a ima tačno JEDNU nenultu cifru ispred zareza (1 ≤ a < 10), a n ∈ Z je red veličine.',
    formula:'x = a · 10ⁿ   |   1 ≤ a < 10   |   n ∈ Z',
    keyFacts:[
      'Za brojeve ≥ 10: izložilac n je POZITIVAN i jednak broju mesta za koja je zarez pomeren ULEVO (6 370 000 = 6,37 · 10⁶).',
      'Za brojeve između 0 i 1: izložilac n je NEGATIVAN i |n| je broj mesta za koja je zarez pomeren UDESNO (0,00045 = 4,5 · 10⁻⁴).',
      'Za brojeve od 1 do 9,99…: n = 0 (npr. 7,2 = 7,2 · 10⁰).',
      'Popravka „skoro standardnog“ zapisa: 34 · 10⁵ = (3,4 · 10¹) · 10⁵ = 3,4 · 10⁶;  0,4 · 10⁻³ = (4 · 10⁻¹) · 10⁻³ = 4 · 10⁻⁴.'
    ],
    visualTitle:'Četiri ključne veštine sa standardnim zapisom',
    visualLead:'Od prevođenja do računanja u fizici i astronomiji:',
    cases:[
      {label:'Veliki broj → a·10ⁿ',rule:'Stavi zarez iza prve cifre i izbroj mesta do kraja broja.',example:'150 000 000 = 1,5 · 10⁸'},
      {label:'Mali broj → a·10ⁿ',rule:'Stavi zarez iza prve nenulte cifre; minus broj koraka udesno.',example:'0,000083 = 8,3 · 10⁻⁵'},
      {label:'Upoređivanje',rule:'Prvo uporedi izložioce n! Samo ako su isti, uporedi a.',example:'2 · 10⁶ > 9,8 · 10⁵ (jer 6 > 5)'},
      {label:'Množenje i deljenje',rule:'Posebno pomnoži/podeli a, posebno stepene desetke, pa sredi!',example:'(4·10⁵)·(3·10⁴) = 12·10⁹ = 1,2·10¹⁰'}
    ],
    strategy:[
      'Pronađi prvu nenultu cifru sleva i odmah iza nje postavi decimalni zarez da dobiješ a (1 ≤ a < 10).',
      'Izbroj pomeraj zareza: veliki broj → n > 0 (zarez ulevo); mali broj (< 1) → n < 0 (zarez udesno).',
      'Pri množenju/deljenju grupiši a i 10ⁿ: (a₁ · 10ᵐ) · (a₂ · 10ⁿ) = (a₁ · a₂) · 10ᵐ⁺ⁿ.',
      'Na kraju obavezno normalizuj rezultat! Ako dobiješ 15 · 10⁷, zapiši 1,5 · 10⁸.'
    ],
    checkTip:'Provera za 2 sekunde: broj a ispred 10ⁿ MORA biti najmanje 1 i strogo manji od 10 (znači 1,…, 2,…, …, 9,…). Nikada 0,… niti 12,…!',
    pitfall:'Kod negativnih izložilaca pazi na redosled: 10⁻³ je VEĆE od 10⁻⁵ (0,001 > 0,00001), jer je −3 > −5!',
    wrongRight:[
      {wrong:'48 · 10⁵ je standardni zapis.',right:'48 · 10⁵ = 4,8 · 10⁶ (jer 48 ≥ 10!).',why:'U standardnom zapisu prvi činilac a mora zadovoljavati 1 ≤ a < 10.'},
      {wrong:'0,005 = 5 · 10⁻² (brojanje nula posle zareza).',right:'0,005 = 5 · 10⁻³ (zarez se pomera 3 mesta udesno!).',why:'Kod malih brojeva broj nula UKLJUČUJUĆI onu ispred zareza jednak je |n|: 0,005 ima 3 nule → 10⁻³!'}
    ],
    quickChecks:[
      {q:'Zapiši u standardnom zapisu: a) 720 000;  b) 0,00009.',a:'a) 7,2 · 10⁵;  b) 9 · 10⁻⁵.'},
      {q:'Pomnoži i zapiši u standardnom zapisu: (5 · 10⁴) · (6 · 10³).',a:'30 · 10⁷ = 3 · 10⁸.'}
    ],
    remember:'U standardnom zapisu a · 10ⁿ uvek važi 1 ≤ a < 10: veliki brojevi imaju pozitivan n, a brojevi manji od 1 negativan n!',
    examples:[
      {
        title:'Pretvaranje u standardni i običan zapis (Osnovni)',
        statement:'a) Zapiši u standardnom zapisu: 84 500 000 i 0,00062.  b) Zapiši u običnom zapisu: 3,7 · 10⁵ i 4,1 · 10⁻³.',
        steps:[
          'a) 84 500 000 = 8,45 · 10⁷ (zarez 7 mesta ulevo);  0,00062 = 6,2 · 10⁻⁴ (4 mesta udesno).',
          'b) 3,7 · 10⁵ = 370 000;  4,1 · 10⁻³ = 0,0041.'
        ],
        answer:'a) 8,45 · 10⁷ i 6,2 · 10⁻⁴;  b) 370 000 i 0,0041.'
      },
      {
        title:'Množenje i deljenje u standardnom zapisu (Srednji)',
        statement:'Izračunaj i rezultat napiši u standardnom zapisu: a) (4 · 10⁶) · (5 · 10⁻²);  b) (1,8 · 10⁵) : (6 · 10⁸).',
        steps:[
          'a) (4 · 5) · 10⁶⁺⁽⁻²⁾ = 20 · 10⁴ = 2 · 10⁵.',
          'b) (1,8 : 6) · 10⁵⁻⁸ = 0,3 · 10⁻³ = (3 · 10⁻¹) · 10⁻³ = 3 · 10⁻⁴.'
        ],
        answer:'a) 2 · 10⁵;  b) 3 · 10⁻⁴.'
      },
      {
        title:'Astronomski zadatak — putovanje svetlosti (Napredni)',
        statement:'Rastojanje Zemlje od Sunca iznosi približno 1,5 · 10⁸ km, a brzina svetlosti je 3 · 10⁵ km/s. Koliko sekundi (i minuta) svetlost putuje od Sunca do Zemlje?',
        steps:[
          'Vreme t = s : v = (1,5 · 10⁸) : (3 · 10⁵).',
          't = (1,5 : 3) · 10⁸⁻⁵ = 0,5 · 10³ = 5 · 10² = 500 sekundi.',
          'U minutima: 500 s = 8 min 20 s.'
        ],
        answer:'500 s = 5 · 10² s (8 minuta i 20 sekundi).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Zapiši u standardnom zapisu: a) 390 000;  b) 0,000045.',hint:'Pomeri zarez iza prve nenulte cifre!',steps:['a) 3,9 · 10⁵.','b) 4,5 · 10⁻⁵.'],answer:'a) 3,9 · 10⁵;  b) 4,5 · 10⁻⁵.'},
      {level:'basic',prompt:'Zapiši u običnom decimalnom zapisu: a) 6,04 · 10⁴;  b) 2,8 · 10⁻⁴.',hint:'Pozitivan n → udesno; negativan n → ulevo!',steps:['a) 60 400.','b) 0,00028.'],answer:'a) 60 400;  b) 0,00028.'},
      {level:'medium',prompt:'Sredi u standardni zapis: a) 75 · 10⁶;  b) 0,04 · 10⁻².',hint:'75 = 7,5 · 10¹;  0,04 = 4 · 10⁻²!',steps:['a) 7,5 · 10⁷.','b) 4 · 10⁻⁴.'],answer:'a) 7,5 · 10⁷;  b) 4 · 10⁻⁴.'},
      {level:'medium',prompt:'Poređaj od najmanjeg do najvećeg: 8,5 · 10⁻⁴;  3,2 · 10⁻³;  9,9 · 10⁻⁵;  1,1 · 10⁻³.',hint:'Uporedi prvo izložioce: −5 < −4 < −3!',steps:['9,9 · 10⁻⁵ < 8,5 · 10⁻⁴ < 1,1 · 10⁻³ < 3,2 · 10⁻³.'],answer:'9,9·10⁻⁵ < 8,5·10⁻⁴ < 1,1·10⁻³ < 3,2·10⁻³.'},
      {level:'advanced',prompt:'Izračunaj i zapiši u standardnom zapisu: (2,5 · 10⁻⁴) · (8 · 10⁹) : (4 · 10²).',hint:'(2,5 · 8 : 4) · 10⁻⁴⁺⁹⁻²!',steps:['(20 : 4) · 10³ = 5 · 10³.'],answer:'5 · 10³.'},
      {level:'advanced',prompt:'Saberi brojeve i zapiši u standardnom zapisu: 4,2 · 10⁵ + 8 · 10⁴.',hint:'Kod sabiranja svedi oba broja na ISTI stepen desetke (npr. 10⁵: 8 · 10⁴ = 0,8 · 10⁵)!',steps:['4,2 · 10⁵ + 0,8 · 10⁵ = (4,2 + 0,8) · 10⁵ = 5 · 10⁵.'],answer:'5 · 10⁵.'}
    ]
  },

  /* ======================== 6. SLOŽENI IZRAZI SA STEPENIMA ======================== */
  'g7-izrazi-stepeni':{
    richMode:true,
    svg:SVGS['g7-izrazi-stepeni'],
    summary:'Spajamo sva pravila stepena, negativne izložioce, proste osnove i izvlačenje zajedničkog činioca u jedan moćan alat!',
    realLife:'U kriptografiji, fizici i informatici izrazi sa stepenima pojednostavljuju se pre računanja — npr. (2⁴⁰ : 2³⁰) odmah daje 1024 bez računanja broja od 13 cifara!',
    goals:[
      'Da uprostiš složene razlomke sa stepenima svodeći sve osnove na proste brojeve (2, 3, 5, 7)',
      'Da prepoznaš i rešiš zbirove i razlike jednakih stepena (npr. 2¹⁰ + 2¹⁰ = 2¹¹ ili izvlačenje najmanjeg stepena)',
      'Da tačno odrediš znak složenog izraza sa negativnim osnovama i celim izložiocima'
    ],
    keyIdea:'Kod množenja i deljenja stepena razlažemo osnove na proste činioce (2, 3, 5). Kod sabiranja i oduzimanja stepena NE spajamo izložioce — nego IZVLAČIMO najmanji stepen ispred zagrade!',
    formula:'(a · b)ⁿ = aⁿ · bⁿ   |   aᵐ · aⁿ = aᵐ⁺ⁿ   |   k · aⁿ = aⁿ + … + aⁿ',
    keyFacts:[
      'Prvo odredi ZNAK svakog stepena sa negativnom osnovom (npr. (−2)⁶ = 2⁶, (−2)⁵ = −2⁵) i izvuci ukupni znak ispred razlomka!',
      'Složen broj u osnovi rastavi na proste: 6 = 2·3, 10 = 2·5, 12 = 2²·3, 15 = 3·5, 18 = 2·3², 24 = 2³·3.',
      'Zbir jednakih stepena: 2ⁿ + 2ⁿ = 2 · 2ⁿ = 2ⁿ⁺¹;  3ⁿ + 3ⁿ + 3ⁿ = 3 · 3ⁿ = 3ⁿ⁺¹.',
      'Zbir različitih stepena iste osnove: izvuci NAJMANJI stepen! Primer: 2¹⁰ + 2⁸ = 2⁸ · (2² + 1) = 5 · 2⁸.'
    ],
    visualTitle:'Četiri majstorska poteza',
    visualLead:'Ove četiri tehnike rešavaju 95% težih zadataka sa pismenih i takmičenja:',
    cases:[
      {label:'Znak na početak',rule:'Sredi sve minuse u osnovama pre skraćivanja.',example:'(−2)⁴ · (−2)³ = +2⁴ · (−2³) = −2⁷'},
      {label:'Proste osnove',rule:'Prebaci 4, 6, 8, 9, 12, 15, 25 na baze 2, 3, 5.',example:'15³ / (3² · 5³) = (3³·5³)/(3²·5³) = 3'},
      {label:'Izvlačenje stepena',rule:'Kod sabiranja izvuci stepen sa najmanjim izložiocem.',example:'(5⁸ − 5⁷) / 5⁶ = 5⁷(5 − 1)/5⁶ = 20'},
      {label:'Broj cifara',rule:'Spoji parove 2·5 = 10 da vidiš a · 10ⁿ!',example:'2¹³ · 5¹⁰ = 8 · 10¹⁰ (11 cifara)'}
    ],
    strategy:[
      'Odredi predznake svih negativnih osnova: paran izložilac briše minus, neparan ga iznosi ispred.',
      'Razloži sve složene osnove na proste činioce koristeći (a·b)ⁿ = aⁿ·bⁿ i (aᵐ)ⁿ = aᵐ·ⁿ.',
      'Kod zbira/razlike izvuci zajednički stepen — nikada ne skraćuj sabirke pojedinačno!',
      'Sredi izložioce za svaku prostu osnovu posebno i na kraju proveri znak i red veličine.'
    ],
    checkTip:'Kada u izrazu vidiš i plus/minus i razlomačku crtu, npr. (3¹⁰ + 3⁹) / 3⁸, OBAVEZNO izvuci 3⁹ ispred zagrade pre skraćivanja!',
    pitfall:'Uvek obrati pažnju da li je između stepena znak PUTA (·) ili PLUS (+): za · sabiraš izložioce, za + izvlačiš zajednički činilac!',
    wrongRight:[
      {wrong:'(2⁸ + 2⁶) / 2⁶ = 2⁸ + 1 (pogrešno skraćivanje!).',right:'(2⁸ + 2⁶) / 2⁶ = 2⁶(2² + 1) / 2⁶ = 2² + 1 = 5.',why:'Deljenjem zbira sa 2⁶ moraš podeliti OBA sabirka — ne samo drugi!'},
      {wrong:'3¹⁰ + 3¹⁰ + 3¹⁰ = 3³⁰.',right:'3¹⁰ + 3¹⁰ + 3¹⁰ = 3 · 3¹⁰ = 3¹¹.',why:'Sabiramo TRI jednaka broja, što je množenje sa 3 (= 3¹), a ne 3¹⁰ · 3¹⁰ · 3¹⁰!'}
    ],
    quickChecks:[
      {q:'Izračunaj: (2¹² + 2¹¹) / 2¹⁰.',a:'2¹¹(2 + 1) / 2¹⁰ = 2 · 3 = 6.'},
      {q:'Izračunaj: (10⁴ · 3²) / (5⁴ · 6²).',a:'(2⁴·5⁴·3²) / (5⁴·2²·3²) = 2² = 4.'}
    ],
    remember:'Složen izraz sa stepenima = (1) znak, (2) proste osnove 2, 3, 5, (3) izvlačenje najmanjeg stepena kod sabiranja!',
    examples:[
      {
        title:'Razlomak sa negativnim izložiocima i prostim osnovama (Osnovni)',
        statement:'Izračunaj: (2⁻³ · 4⁵ · 8⁻²) / 16.',
        steps:[
          'Svedimo sve na osnovu 2: 4⁵ = 2¹⁰, 8⁻² = 2⁻⁶, 16 = 2⁴.',
          'Brojilac: 2⁻³ · 2¹⁰ · 2⁻⁶ = 2⁻³⁺¹⁰⁻⁶ = 2¹.',
          'Količnik: 2¹ : 2⁴ = 2⁻³ = 1/8.'
        ],
        answer:'1/8 (ili 0,125).'
      },
      {
        title:'Izvlačenje zajedničkog stepena (Srednji)',
        statement:'Izračunaj: a) (3¹⁰ − 3⁸) / (3⁹ + 3⁸);  b) (5⁷ + 5⁷ + 5⁷ + 5⁷ + 5⁷) / 25³.',
        steps:[
          'a) Izvuci 3⁸ u brojiocu i imeniocu: [3⁸ · (3² − 1)] / [3⁸ · (3 + 1)] = (9 − 1) / (3 + 1) = 8 / 4 = 2.',
          'b) Pet jednakih sabiraka: (5 · 5⁷) / (5²)³ = 5⁸ / 5⁶ = 5² = 25.'
        ],
        answer:'a) 2;  b) 25.'
      },
      {
        title:'Kombinovani izraz sa celim izložiocima i standardnim zapisom (Napredni)',
        statement:'a) Izračunaj: [(−2/3)⁻² + (−3)⁻¹ · 6] : (1/2)⁻².  b) Koliko cifara ima broj 2¹³ · 5¹⁰?',
        steps:[
          'a) (−2/3)⁻² = (−3/2)² = 9/4;  (−3)⁻¹ · 6 = (−1/3) · 6 = −2.',
          'a) U zagradi: 9/4 − 2 = 1/4. Spolja: (1/2)⁻² = 4 ⇒ (1/4) : 4 = 1/16.',
          'b) 2¹³ · 5¹⁰ = 2³ · (2¹⁰ · 5¹⁰) = 8 · 10¹⁰ ⇒ cifra 8 i deset nula = 11 cifara!'
        ],
        answer:'a) 1/16;  b) 11 cifara.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: (6⁴ · 2⁻²) / (3⁴ · 2).',hint:'6⁴ = 2⁴ · 3⁴!',steps:['(2⁴·3⁴·2⁻²) / (3⁴·2¹) = 2² / 2¹ = 2.'],answer:'2.'},
      {level:'basic',prompt:'Izračunaj: (2⁹ + 2⁹) / 2⁸.',hint:'2⁹ + 2⁹ = 2 · 2⁹ = 2¹⁰!',steps:['2¹⁰ / 2⁸ = 2² = 4.'],answer:'4.'},
      {level:'medium',prompt:'Izračunaj: (4⁶ · 9⁴) / (6⁶ · 2⁴).',hint:'4=2², 9=3², 6=2·3!',steps:['(2¹² · 3⁸) / (2⁶·3⁶ · 2⁴) = (2¹²·3⁸) / (2¹⁰·3⁶) = 2²·3² = 36.'],answer:'36.'},
      {level:'medium',prompt:'Izračunaj: (5¹¹ − 5¹⁰) / (4 · 5⁹).',hint:'Izvuci 5¹⁰ u brojiocu: 5¹⁰ · (5 − 1)!',steps:['(5¹⁰ · 4) / (4 · 5⁹) = 5¹ = 5.'],answer:'5.'},
      {level:'advanced',prompt:'Izračunaj: [(−1/2)⁻³ − (−2)⁻² · 12] : (−11).',hint:'(−1/2)⁻³ = −8; (−2)⁻² = 1/4!',steps:['[−8 − (1/4)·12] : (−11) = (−8 − 3) : (−11) = (−11) : (−11) = 1.'],answer:'1.'},
      {level:'advanced',prompt:'Koliko cifara ima broj 4⁶ · 5¹⁰? (Zapiši ga prvo kao a · 10ⁿ!)',hint:'4⁶ = 2¹² = 2² · 2¹⁰!',steps:['4 · (2¹⁰ · 5¹⁰) = 4 · 10¹⁰ ⇒ cifra 4 i 10 nula = 11 cifara!'],answer:'11 cifara (4 · 10¹⁰).'}
    ]
  }
});

const items=[
  ['g7-stepen-prirodni',null,L('Stepen čiji je izložilac prirodan broj','Степен чији је изложилац природан број')],
  ['g7-mnozenje-deljenje-stepena',null,L('Množenje i deljenje stepena jednakih osnova','Множење и дељење степена једнаких основа')],
  ['g7-stepenovanje-stepena',null,L('Stepenovanje proizvoda, količnika i stepena','Степеновање производа, количника и степена')],
  ['g7-stepen-celi',null,L('Stepen čiji je izložilac ceo broj (a⁰ i a⁻ⁿ)','Степен чији је изложилац цео број (a⁰ и a⁻ⁿ)')],
  ['g7-standardni-zapis',null,L('Standardni (naučni) zapis broja','Стандардни (научни) запис броја')],
  ['g7-izrazi-stepeni',null,L('Složeni brojevni izrazi sa stepenima','Сложени бројевни изрази са степенима')],
  ['g7-test-stepeni',null,L('Završni test — Stepeni i standardni zapis','Завршни тест — Степени и стандардни запис'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Stepeni i standardni zapis (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Степени и стандардни запис (Група А и Група Б · 100 поена · А4 штампа).')
      : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G7.registerAreaModule('stepeni',{items,lessons});
})();
