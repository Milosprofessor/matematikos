(function(){
const H=window.MatematikONWorkbookHelpers;
const G8=window.MatematikONG8Catalog;
if(!H||!G8)return;
const L=(lat,cyrl)=>[lat,cyrl];
const R=H.register;

function svgBase(inner,aria){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-label="${aria}"><rect width="480" height="300" rx="18" fill="var(--ppt-svg-bg)" stroke="var(--ppt-svg-border)" stroke-width="2"/>${inner}</svg>`;
}

const SVGS={
  'g8-linearne-jednacine':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Diskusija linearne jednačine a·x = b':'Дискусија линеарне једначине a·x = b'}</text>
    <rect x="24" y="56" width="136" height="170" rx="14" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.8"/>
    <text x="92" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">a ≠ 0</text>
    <text x="92" y="116" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">x = b / a</text>
    <text x="92" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Jedinstveno':'Јединствено'}</text>
    <text x="92" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'rešenje':'решење'}</text>
    <text x="92" y="204" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">4x = 20 ⇒ x = 5</text>
    <rect x="172" y="56" width="136" height="170" rx="14" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="240" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">a = 0, b = 0</text>
    <text x="240" y="116" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">0 · x = 0</text>
    <text x="240" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Beskonačno':'Бесконачно'}</text>
    <text x="240" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'rešenja (x ∈ R)':'решења (x ∈ R)'}</text>
    <text x="240" y="204" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#5528c9">2x + 1 = 2x + 1</text>
    <rect x="320" y="56" width="136" height="170" rx="14" fill="rgba(225,29,72,0.10)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="388" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">a = 0, b ≠ 0</text>
    <text x="388" y="116" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">0 · x = b</text>
    <text x="388" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Nema rešenja':'Нема решења'}</text>
    <text x="388" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">S = ∅</text>
    <text x="388" y="204" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#e11d48">0 · x = 7 ⇒ ∅</text>
    <text x="240" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Sa razlomcima: prvo pomnoži celu jednačinu sa NZS imenilaca!':'Са разломцима: прво помножи целу једначину са НЗС именилаца!'}</text>
  `,'Diskusija linearne jednačine'),

  'g8-linearne-nejednacine':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Nejednačine i intervali na brojevnoj pravoj':'Неједначине и интервали на бројевној правој'}</text>
    <line x1="44" y1="96" x2="436" y2="96" stroke="var(--ppt-svg-ink)" stroke-width="2.2"/>
    <line x1="250" y1="96" x2="432" y2="96" stroke="#059669" stroke-width="6" opacity="0.7"/>
    <circle cx="250" cy="96" r="6" fill="var(--ppt-svg-bg)" stroke="#059669" stroke-width="3"/>
    <text x="250" y="122" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">5</text>
    <text x="346" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">x &gt; 5  ⇔  x ∈ (5, +∞)</text>
    <line x1="44" y1="168" x2="436" y2="168" stroke="var(--ppt-svg-ink)" stroke-width="2.2"/>
    <line x1="48" y1="168" x2="210" y2="168" stroke="#e11d48" stroke-width="6" opacity="0.7"/>
    <circle cx="210" cy="168" r="6" fill="#e11d48" stroke="#e11d48" stroke-width="2"/>
    <text x="210" y="194" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">−5</text>
    <text x="132" y="154" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">x ≤ −5  ⇔  (−∞, −5]</text>
    <rect x="44" y="212" width="392" height="44" rx="12" fill="rgba(225,29,72,0.10)" stroke="#e11d48" stroke-width="1.6"/>
    <text x="240" y="239" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'−3x ≥ 15  ⇒  x ≤ −5  (deljenje NEGATIVNIM okreće znak!)':'−3x ≥ 15  ⇒  x ≤ −5  (дељење НЕГАТИВНИМ окреће знак!)'}</text>
    <text x="240" y="280" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.8" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Prazan kružić ( ) za &lt; i &gt;   |   Pun kružić [ ] za ≤ i ≥':'Празан кружић ( ) за &lt; и &gt;   |   Пун кружић [ ] за ≤ и ≥'}</text>
  `,'Linearne nejednačine i intervali'),

  'g8-tekstualni-zadaci-jednacine':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Od teksta do jednačine u 4 koraka':'Од текста до једначине у 4 корака'}</text>
    <rect x="34" y="58" width="196" height="84" rx="14" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="132" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='latn'?'1. GODINE I BROJEVI':'1. ГОДИНЕ И БРОЈЕВИ'}</text>
    <text x="132" y="112" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">42 + x = 3·(12 + x)</text>
    <text x="132" y="132" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">⇒ x = 3 (${s==='latn'?'godine':'године'})</text>
    <rect x="250" y="58" width="196" height="84" rx="14" fill="rgba(13,110,122,0.10)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="348" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">${s==='latn'?'2. KRETANJE (SUSRET)':'2. КРЕТАЊЕ (СУСРЕТ)'}</text>
    <text x="348" y="112" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">v₁·t + v₂·t = s</text>
    <text x="348" y="132" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">70t + 50t = 360 ⇒ t = 3 h</text>
    <rect x="34" y="160" width="196" height="84" rx="14" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.8"/>
    <text x="132" y="186" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'3. PROCENTI I CENE':'3. ПРОЦЕНТИ И ЦЕНЕ'}</text>
    <text x="132" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">1,2 · 0,9 · x = 5 400</text>
    <text x="132" y="234" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">⇒ x = 5 000 ${s==='latn'?'din':'дин'}</text>
    <rect x="250" y="160" width="196" height="84" rx="14" fill="rgba(225,29,72,0.10)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="348" y="186" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='latn'?'4. GEOMETRIJA':'4. ГЕОМЕТРИЈА'}</text>
    <text x="348" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">2·(a + a + 4) = 44</text>
    <text x="348" y="234" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#e11d48">⇒ a = 9 cm, b = 13 cm</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Uvek proveri rešenje u originalnom tekstu zadatka!':'Увек провери решење у оригиналном тексту задатка!'}</text>
  `,'Tekstualni zadaci sa linearnim jednačinama'),

  'g8-pojam-funkcije':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Funkcija: svakom x tačno JEDNO y = f(x)':'Функција: сваком x тачно ЈЕДНО y = f(x)'}</text>
    <rect x="34" y="96" width="106" height="72" rx="14" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="2"/>
    <text x="87" y="124" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='latn'?'ULAZ (x)':'УЛАЗ (x)'}</text>
    <text x="87" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">x = 4</text>
    <line x1="142" y1="132" x2="174" y2="132" stroke="#e11d48" stroke-width="2.6"/>
    <rect x="176" y="84" width="128" height="96" rx="16" fill="rgba(225,29,72,0.11)" stroke="#e11d48" stroke-width="2.2"/>
    <text x="240" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'PRAVILO f':'ПРАВИЛО f'}</text>
    <text x="240" y="144" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">f(x) = 3x − 5</text>
    <text x="240" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">3 · 4 − 5 = 7</text>
    <line x1="306" y1="132" x2="338" y2="132" stroke="#059669" stroke-width="2.6"/>
    <rect x="340" y="96" width="106" height="72" rx="14" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="2"/>
    <text x="393" y="124" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">${s==='latn'?'IZLAZ (y)':'ИЗЛАЗ (y)'}</text>
    <text x="393" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">f(4) = 7</text>
    <rect x="52" y="200" width="376" height="44" rx="12" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.6"/>
    <text x="240" y="227" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'Tačka A(x, y) pripada grafiku ⇔ y = f(x)!':'Тачка A(x, y) припада графику ⇔ y = f(x)!'}</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Zadavanje: formula, tabela i grafik (test vertikalne prave)!':'Задавање: формула, табела и график (тест вертикалне праве)!'}</text>
  `,'Pojam funkcije'),

  'g8-linearna-funkcija':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Linearna funkcija y = k·x + n':'Линеарна функција y = k·x + n'}</text>
    <line x1="36" y1="184" x2="236" y2="184" stroke="var(--ppt-svg-muted)" stroke-width="1.6"/>
    <line x1="120" y1="58" x2="120" y2="246" stroke="var(--ppt-svg-muted)" stroke-width="1.6"/>
    <line x1="56" y1="226" x2="216" y2="74" stroke="#5528c9" stroke-width="3"/>
    <circle cx="120" cy="165" r="5" fill="#e11d48"/>
    <text x="130" y="168" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">(0, n)</text>
    <line x1="152" y1="135" x2="184" y2="135" stroke="#059669" stroke-width="2" stroke-dasharray="3 2"/>
    <line x1="184" y1="135" x2="184" y2="105" stroke="#059669" stroke-width="2" stroke-dasharray="3 2"/>
    <text x="168" y="149" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="800" fill="#059669">+1</text>
    <text x="196" y="124" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">+k</text>
    <text x="228" y="198" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">x</text>
    <text x="128" y="68" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">y</text>
    <rect x="252" y="58" width="206" height="184" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="355" y="86" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="#5528c9">y = k · x + n</text>
    <text x="355" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'k = nagib (pravac)':'k = нагиб (правац)'}</text>
    <text x="355" y="144" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'n = odsečak na y-osi':'n = одсечак на y-оси'}</text>
    <text x="355" y="178" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">k = (y₂ − y₁) / (x₂ − x₁)</text>
    <text x="355" y="210" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#0d6e7a">${s==='latn'?'n = 0 ⇒ kroz (0, 0)':'n = 0 ⇒ кроз (0, 0)'}</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Grafik svake linearne funkcije je PRAVA linija!':'График сваке линеарне функције је ПРАВА линија!'}</text>
  `,'Linearna funkcija y = kx + n'),

  'g8-grafik-nula-znak':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Grafik, nula funkcije x₀ i znak (y = 2x − 6)':'График, нула функције x₀ и знак (y = 2x − 6)'}</text>
    <line x1="36" y1="150" x2="246" y2="150" stroke="var(--ppt-svg-muted)" stroke-width="1.6"/>
    <line x1="106" y1="58" x2="106" y2="244" stroke="var(--ppt-svg-muted)" stroke-width="1.6"/>
    <polygon points="106,150 184,150 106,228" fill="rgba(13,110,122,0.15)" stroke="none"/>
    <line x1="74" y1="260" x2="230" y2="104" stroke="#5528c9" stroke-width="3"/>
    <circle cx="184" cy="150" r="5.5" fill="#e11d48"/>
    <circle cx="106" cy="228" r="5.5" fill="#0d6e7a"/>
    <text x="192" y="170" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">(3, 0)</text>
    <text x="114" y="236" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">(0, −6)</text>
    <text x="216" y="128" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">y &gt; 0</text>
    <text x="64" y="198" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">y &lt; 0</text>
    <text x="134" y="182" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">P = 9</text>
    <rect x="260" y="58" width="198" height="184" rx="14" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="359" y="86" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='latn'?'NULA FUNKCIJE':'НУЛА ФУНКЦИЈЕ'}</text>
    <text x="359" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">x₀ = −n / k = 3</text>
    <text x="359" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">y &gt; 0  ${s==='latn'?'za':'за'}  x &gt; 3</text>
    <text x="359" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">y &lt; 0  ${s==='latn'?'za':'за'}  x &lt; 3</text>
    <text x="359" y="210" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">P = |x₀|·|n| / 2 = 9</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Dve tačke (0, n) i (x₀, 0) crtaju pravu i daju trougao sa osama!':'Две тачке (0, n) и (x₀, 0) цртају праву и дају троугао са осама!'}</text>
  `,'Grafik, nula i znak linearne funkcije'),

  'g8-tok-paralelne-prave':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Tok funkcije i paralelne prave (k₁ = k₂)':'Ток функције и паралелне праве (k₁ = k₂)'}</text>
    <line x1="36" y1="158" x2="236" y2="158" stroke="var(--ppt-svg-muted)" stroke-width="1.5"/>
    <line x1="136" y1="62" x2="136" y2="244" stroke="var(--ppt-svg-muted)" stroke-width="1.5"/>
    <line x1="56" y1="226" x2="206" y2="76" stroke="#059669" stroke-width="2.8"/>
    <line x1="90" y1="238" x2="226" y2="102" stroke="#5528c9" stroke-width="2.8"/>
    <text x="176" y="84" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">y = 2x + 3</text>
    <text x="178" y="128" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#5528c9">y = 2x − 2</text>
    <rect x="252" y="58" width="206" height="184" rx="14" fill="rgba(5,150,105,0.09)" stroke="#059669" stroke-width="1.8"/>
    <text x="355" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">k &gt; 0 ⇒ ${s==='latn'?'RASTUĆA ↗':'РАСТУЋА ↗'}</text>
    <text x="355" y="112" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">k &lt; 0 ⇒ ${s==='latn'?'OPADAJUĆA ↘':'ОПАДАЈУЋА ↘'}</text>
    <text x="355" y="140" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">k = 0 ⇒ ${s==='latn'?'KONSTANTNA →':'КОНСТАНТНА →'}</text>
    <line x1="274" y1="158" x2="436" y2="158" stroke="var(--ppt-svg-border)" stroke-width="1.5"/>
    <text x="355" y="186" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">p₁ ∥ p₂  ⇔  k₁ = k₂</text>
    <text x="355" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'(i n₁ ≠ n₂ za različite)':'(и n₁ ≠ n₂ за различите)'}</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Paralelne prave imaju ISTI nagib k, a različit odsečak n!':'Паралелне праве имају ИСТИ нагиб k, а различит одсечак n!'}</text>
  `,'Tok funkcije i paralelne prave'),

  'g8-primena-linearne-funkcije':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Linearna funkcija u praksi: cena i rezervoar':'Линеарна функција у пракси: цена и резервоар'}</text>
    <rect x="28" y="58" width="204" height="176" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="130" y="86" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='latn'?'TAKSI TARIFA (k &gt; 0)':'ТАКСИ ТАРИФА (k &gt; 0)'}</text>
    <text x="130" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">y = 90x + 250</text>
    <text x="130" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#e11d48">n = 250 (${s==='latn'?'start':'старт'})</text>
    <text x="130" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#059669">k = 90 (${s==='latn'?'din/km':'дин/km'})</text>
    <text x="130" y="210" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">x = 8 km ⇒ 970 ${s==='latn'?'din':'дин'}</text>
    <rect x="248" y="58" width="204" height="176" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="350" y="86" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">${s==='latn'?'PRAŽNJENJE (k &lt; 0)':'ПРАЖЊЕЊЕ (k &lt; 0)'}</text>
    <text x="350" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">V(t) = −15t + 120</text>
    <text x="350" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#0d6e7a">n = 120 l (${s==='latn'?'početno':'почетно'})</text>
    <text x="350" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#e11d48">k = −15 l/min</text>
    <text x="350" y="210" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">V = 0 ⇒ t = 8 min</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'k = brzina promene po jedinici   |   n = početna vrednost (x = 0)':'k = брзина промене по јединици   |   n = почетна вредност (x = 0)'}</text>
  `,'Primena linearne funkcije u praksi'),

  'g8-priprema-pismeni-1':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'1. pismeni zadatak (8. razred) — Mapa gradiva':'1. писмени задатак (8. разред) — Мапа градива'}</text>
    <rect x="28" y="58" width="204" height="176" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="130" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='latn'?'1. SLIČNOST I TALES':'1. СЛИЧНОСТ И ТАЛЕС'}</text>
    <text x="130" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-ink)">|OA| : |OB| = |AA₁| : |BB₁|</text>
    <text x="130" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="#e11d48">h² = p·q  |  a² = c·p</text>
    <text x="130" y="170" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="#059669">O₁:O = k  |  P₁:P = k²</text>
    <text x="130" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Stavovi: UU, SUS, SSS':'Ставови: УУ, СУС, ССС'}</text>
    <rect x="248" y="58" width="204" height="176" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="350" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">${s==='latn'?'2. LINEARNA FUNKCIJA':'2. ЛИНЕАРНА ФУНКЦИЈА'}</text>
    <text x="350" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">y = kx + n   |   x₀ = −n/k</text>
    <text x="350" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="#059669">k &gt; 0 ↗  |  k &lt; 0 ↘</text>
    <text x="350" y="170" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="#5528c9">p₁ ∥ p₂ ⇔ k₁ = k₂</text>
    <text x="350" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#e11d48">P = |x₀|·|n| / 2</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Uradi 3 primera + 6 zadataka za siguran 5 na 1. pismenom!':'Уради 3 примера + 6 задатака за сигуран 5 на 1. писменом!'}</text>
  `,'Priprema za 1. pismeni zadatak')
};

R({
  /* ======================== 1. LINEARNE JEDNAČINE ======================== */
  'g8-linearne-jednacine':{
    richMode:true,
    svg:SVGS['g8-linearne-jednacine'],
    summary:'Svaka linearna jednačina sa jednom nepoznatom svodi se na oblik a · x = b — u zavisnosti od a i b ima jedinstveno rešenje (a ≠ 0), beskonačno mnogo rešenja (0 · x = 0) ili nema rešenja (0 · x = b ≠ 0)!',
    realLife:'Od izračunavanja nepoznate cene na računu, podele troškova i fizičkih formula do balansiranja hemijskih i finansijskih jednačina — linearna jednačina je najčešći alat u nauci!',
    goals:[
      'Da sigurno rešiš linearne jednačine sa zagradama, minusima i brojnim imeniocima (NZS)',
      'Da uradiš kompletnu diskusiju oblika a · x = b (jedinstveno, beskonačno mnogo, prazno rešenje)',
      'Da rešiš jednostavnu jednačinu sa parametrom m (za koje m nema rešenja ili ima beskonačno rešenja)'
    ],
    keyIdea:'Koraci bez greške: 1) pomnoži celu jednačinu sa NZS imenilaca (uključujući i cele brojeve!); 2) oslobodi se zagrada (pazi na minus ispred razlomačke crte!); 3) prebaci x levo, brojeve desno do a · x = b; 4) analiziraj a i b!',
    formula:'a · x = b   |   a ≠ 0 ⇒ x = b / a   |   0 · x = 0 ⇒ x ∈ R   |   0 · x = b (b ≠ 0) ⇒ S = ∅',
    keyFacts:[
      'Minus ispred razlomačke crte −(x − 2)/4 deluje kao ZAGRADA na ceo brojilac: −3(x − 2) = −3x + 6!',
      'Kada delimo obe strane sa a, to je dozvoljeno SAMO kada je a ≠ 0 (deljenje nulom ne postoji!).',
      'Jednačina 0 · x = 0 je IDENTITET — svaki realan broj x je rešenje.',
      'Jednačina 0 · x = 7 je NEMOGUĆA — nijedan broj pomnožen sa 0 ne daje 7 (skup rešenja S = ∅).'
    ],
    visualTitle:'Tri ishoda diskusije jednačine a · x = b',
    visualLead:'Posle sređivanja uvek pogledaj koeficijent uz x i slobodan član:',
    cases:[
      {label:'Jedinstveno (a ≠ 0)',rule:'Podeli obe strane sa a: x = b / a.',example:'4x = 20 ⇒ x = 5'},
      {label:'Beskonačno (0 · x = 0)',rule:'Leva i desna strana su identične ⇒ svaki x ∈ R!',example:'2(x + 3) − 5 = 2x + 1 ⇒ 0 · x = 0'},
      {label:'Nemoguća (0 · x = b ≠ 0)',rule:'Protivrečnost ⇒ skup rešenja je prazan S = ∅!',example:'3(x − 1) = 3x + 4 ⇒ 0 · x = 7 ⇒ S = ∅'},
      {label:'Parametar m',rule:'(m − 2) · x = 6: nema rešenja kad je m − 2 = 0 ⇒ m = 2!',example:'Za m ≠ 2: x = 6 / (m − 2)'}
    ],
    strategy:[
      'Čim vidiš razlomke, nađi NZS svih imenilaca i pomnoži SVAKI sabirak (ne zaboravi brojeve bez imenioca kao što je „= 1”)!',
      'Posle množenja sa NZS uvek prvo zapiši ZAGRADE oko brojioca (npr. −3(x − 2)), pa tek u sledećem redu množi!',
      'Kod prebacivanja člana preko znaka „=” OBAVEZNO mu promeni znak.',
      'Uvek na kraju uradi brzu proveru uvrštavanjem dobijenog x u POČETNU jednačinu!'
    ],
    checkTip:'Ako dobiješ x = 2, zameni 2 u levu i desnu stranu početne jednačine — ako leva = desna, rešenje je 100% tačno!',
    pitfall:'Najčešća greška je zaboravljanje da se broj bez imenioca (npr. „= 1”) pomnoži sa NZS, ili pogrešan znak kod −(x − 2)/4!',
    wrongRight:[
      {wrong:'(x + 1)/3 − (x − 2)/4 = 1 ⇒ 4x + 4 − 3x − 6 = 1.',right:'Pomnoži sa 12 i pazi na minus: 4(x + 1) − 3(x − 2) = 12 ⇒ 4x + 4 − 3x + 6 = 12 ⇒ x = 2!',why:'I desna strana (1) se množi sa 12, a −3 · (−2) = +6!'},
      {wrong:'Iz 0 · x = 5 sledi x = 0.',right:'0 · 0 = 0 ≠ 5 ⇒ jednačina NEMA REŠENJA (S = ∅)!',why:'Nijedan broj pomnožen sa 0 ne može dati 5!'}
    ],
    quickChecks:[
      {q:'Reši: 5x − 9 = 2x + 6.',a:'3x = 15 ⇒ x = 5.'},
      {q:'Za koju vrednost parametra m jednačina (m + 3) · x = 8 nema rešenja?',a:'m + 3 = 0 ⇒ m = −3.'}
    ],
    remember:'NZS na SVE članove, zagrade oko brojioca, sredi na a·x = b: a ≠ 0 (jedno), 0·x = 0 (beskonačno), 0·x = b≠0 (∅)!',
    examples:[
      {
        title:'Jednačina sa zagradama (Osnovni)',
        statement:'Reši jednačinu: 3(2x − 5) − 2(x − 4) = 13.',
        steps:[
          'Oslobodimo se zagrada: 6x − 15 − 2x + 8 = 13.',
          'Sredimo slične članove: 4x − 7 = 13 ⇒ 4x = 20 ⇒ x = 5.',
          'Provera: 3(10 − 5) − 2(5 − 4) = 15 − 2 = 13 ✓.'
        ],
        answer:'x = 5.'
      },
      {
        title:'Jednačina sa razlomačkim crtama i minusom (Srednji)',
        statement:'Reši jednačinu: (x + 1)/3 − (x − 2)/4 = 1.',
        steps:[
          'NZS(3, 4) = 12. Pomnožimo celu jednačinu sa 12: 4(x + 1) − 3(x − 2) = 12.',
          'Oslobodimo se zagrada (pazi: −3 · (−2) = +6!): 4x + 4 − 3x + 6 = 12.',
          'x + 10 = 12 ⇒ x = 2. Provera: 3/3 − 0/4 = 1 ✓.'
        ],
        answer:'x = 2.'
      },
      {
        title:'Diskusija i jednačina sa parametrom (Napredni)',
        statement:'a) Diskutuj rešenja jednačina: (1) 2(x + 3) − 5 = 2x + 1;  (2) 3(x − 1) = 3x + 4.  b) Za koje m jednačina (m − 2)x = 6 nema rešenja?',
        steps:[
          'a1) 2x + 6 − 5 = 2x + 1 ⇒ 2x + 1 = 2x + 1 ⇒ 0 · x = 0 ⇒ beskonačno mnogo rešenja (x ∈ R).',
          'a2) 3x − 3 = 3x + 4 ⇒ 0 · x = 7 ⇒ nema rešenja (S = ∅).',
          'b) Jednačina nema rešenja kada je koeficijent uz x jednak 0 (a desna strana 6 ≠ 0): m − 2 = 0 ⇒ m = 2.'
        ],
        answer:'a1) svaki x ∈ R;  a2) S = ∅;  b) m = 2.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Reši jednačinu: 4(x − 3) + 7 = 2x + 9.',hint:'4x − 12 + 7 = 2x + 9 ⇒ 2x = 14!',steps:['4x − 5 = 2x + 9 ⇒ 2x = 14 ⇒ x = 7.'],answer:'x = 7.'},
      {level:'basic',prompt:'Reši jednačinu: 5 − 2(3x − 4) = 1.',hint:'5 − 6x + 8 = 1 ⇒ −6x = −12!',steps:['13 − 6x = 1 ⇒ −6x = −12 ⇒ x = 2.'],answer:'x = 2.'},
      {level:'medium',prompt:'Reši jednačinu: (2x − 1)/5 − (x + 2)/2 = −1.',hint:'Pomnoži sve sa NZS(5, 2) = 10: 2(2x − 1) − 5(x + 2) = −10!',steps:['4x − 2 − 5x − 10 = −10 ⇒ −x − 12 = −10 ⇒ −x = 2 ⇒ x = −2.'],answer:'x = −2.'},
      {level:'medium',prompt:'Reši i odredi broj rešenja: a) 4(x − 2) + 3 = 4x − 5;  b) 5(x + 1) − 2x = 3x + 9.',hint:'Svedi obe na oblik a · x = b.',steps:['a) 4x − 5 = 4x − 5 ⇒ 0·x = 0 (beskonačno mnogo, x ∈ R).','b) 3x + 5 = 3x + 9 ⇒ 0·x = 4 (nema rešenja, S = ∅).'],answer:'a) svaki x ∈ R;  b) S = ∅.'},
      {level:'advanced',prompt:'Reši jednačinu: (x − 3)² − x(x − 8) = 17.',hint:'Primeni kvadrat binoma (x − 3)² = x² − 6x + 9 — članovi x² se potiru!',steps:['x² − 6x + 9 − x² + 8x = 17 ⇒ 2x + 9 = 17 ⇒ 2x = 8 ⇒ x = 4.'],answer:'x = 4.'},
      {level:'advanced',prompt:'Odredi vrednost parametra a tako da jednačina (a − 4) · x = a² − 16 ima beskonačno mnogo rešenja.',hint:'Za beskonačno mnogo rešenja mora biti i a − 4 = 0 i a² − 16 = 0!',steps:['a − 4 = 0 ⇒ a = 4; provera desne strane: 4² − 16 = 0 ⇒ 0·x = 0 ✓.'],answer:'a = 4.'}
    ]
  },

  /* ======================== 2. LINEARNE NEJEDNAČINE ======================== */
  'g8-linearne-nejednacine':{
    richMode:true,
    svg:SVGS['g8-linearne-nejednacine'],
    summary:'Linearna nejednačina se rešava kao jednačina, uz JEDNO zlatno pravilo: množenje ili deljenje NEGATIVNIM brojem OBAVEZNO okreće znak nejednakosti — a skup rešenja zapisujemo kao interval!',
    realLife:'Ograničenje brzine (v ≤ 50 km/h), minimalan broj poena za odličan uspeh (p ≥ 85), budžet za kupovinu i dozvoljena nosivost lifta (m ≤ 600 kg) su upravo linearne nejednačine i intervali!',
    goals:[
      'Da rešiš linearne nejednačine sa zagradama i razlomcima uz sigurno pravilo obrtanja znaka',
      'Da skup rešenja tačno zapišeš kao interval i prikažeš na brojevnoj pravoj (prazan ili pun kružić)',
      'Da rešiš dvojnu nejednačinu (a < mx + n ≤ b) i izdvojiš sve cele brojeve u rešenju'
    ],
    keyIdea:'Kod nejednačina sve operacije sabiranja/oduzimanja i množenja/deljenja POZITIVNIM brojem čuvaju znak. Samo množenje/deljenje NEGATIVNIM brojem okreće < u > i ≤ u ≥! Kod ±∞ zagrada je UVEK okrugla ( ).',
    formula:'−a·x > b (a > 0) ⇒ x < −b/a   |   x > c ⇔ (c, +∞)   |   x ≤ c ⇔ (−∞, c]',
    keyFacts:[
      'Stroge nejednakosti (< i >) NE uključuju granični broj ⇒ prazan kružić ○ i okrugla zagrada ( ).',
      'Nestroge nejednakosti (≤ i ≥) UKLJUČUJU granični broj ⇒ pun kružić ● i uglasta zagrada [ ].',
      'Uz −∞ i +∞ zagrada je UVEK okrugla: (−∞, 5], (−2, +∞), nikada uglasta!',
      'Dvojna nejednačina −3 < 2x − 1 ≤ 5 rešava se istovremeno na sva tri dela (dodaj 1, podeli sa 2).'
    ],
    visualTitle:'Četiri zapisa intervala i dvojna nejednačina',
    visualLead:'Poveži znak, kružić na pravoj i zagrade intervala:',
    cases:[
      {label:'x > a (strogo veće)',rule:'Prazan kružić u a, strelica udesno.',example:'x > 5 ⇔ x ∈ (5, +∞)'},
      {label:'x ≤ a (manje ili jednako)',rule:'Pun kružić u a, strelica ulevo.',example:'x ≤ −5 ⇔ x ∈ (−∞, −5]'},
      {label:'Deljenje negativnim!',rule:'Obrni znak nejednakosti ČIM deliš sa negativnim brojem!',example:'−3x ≥ 15 ⇒ x ≤ −5'},
      {label:'Dvojna nejednačina',rule:'Radi istu operaciju na levoj, srednjoj i desnoj strani!',example:'−3 < 2x − 1 ≤ 5 ⇒ −1 < x ≤ 3 ⇔ (−1, 3]'}
    ],
    strategy:[
      'Kod nejednačina sa razlomcima množi sa POZITIVNIM NZS imenilaca — tada se znak NE okreće u prvom koraku!',
      'Ako na kraju dobiješ −a·x > b, jasno napiši „/: (−a), znak se okreće!” da ti oko nikada ne propusti promenu smera.',
      'Kod zadatka „odredi najveći ceo broj” uvek nacrtaj malu brojevnu pravu: za x < 4 najveći ceo je 3, a za x ≤ 4 je 4!',
      'Uradi brzu probu: izaberi jedan broj iz dobijenog intervala (npr. 0 ili 10) i ubaci u početnu nejednačinu!'
    ],
    checkTip:'Najbrža provera: ubaci x = 0 u početnu nejednačinu — ako 0 zadovoljava početnu nejednačinu, 0 MORA pripadati tvom intervalu (i obrnuto)!',
    pitfall:'Najčešće greške: zaboravljeno obrtanje znaka kod −3x ≥ 15, uglasta zagrada uz ∞ (npr. [−∞, 5]) ili mešanje najvećeg celog broja za x < 4 (to je 3, ne 4)!',
    wrongRight:[
      {wrong:'Iz 4 − 3x ≥ 19 sledi −3x ≥ 15 ⇒ x ≥ −5.',right:'Pri deljenju sa −3 znak se OKREĆE: x ≤ −5 ⇒ x ∈ (−∞, −5]!',why:'Provera za x = 0: 4 − 0 = 4 ≥ 19 je NETAČNO, pa x ≥ −5 ne može biti tačno!'},
      {wrong:'Najveći ceo broj koji zadovoljava x < −2 je −2.',right:'Znak je STROGO <, pa −2 NE pripada skupu — najveći ceo broj je −3!',why:'Na brojevnoj pravoj prvi ceo broj strogo levo od −2 je −3!'}
    ],
    quickChecks:[
      {q:'Zapiši skup rešenja nejednačine −2x < 10 u obliku intervala.',a:'x > −5 ⇒ x ∈ (−5, +∞).'},
      {q:'Koji su svi celi brojevi u intervalu (−1, 3]?',a:'0, 1, 2 i 3 (−1 ne pripada, 3 pripada).'}
    ],
    remember:'Deljenje NEGATIVNIM okreće znak! Strogo (<, >) = ○ i ( ); nestrogo (≤, ≥) = ● i [ ]; uz ±∞ uvek ( )!',
    examples:[
      {
        title:'Osnovna nejednačina i obrtanje znaka (Osnovni)',
        statement:'Reši u skupu R i zapiši kao interval: a) 5x − 7 > 2x + 8;  b) 4 − 3x ≥ 19.',
        steps:[
          'a) 5x − 2x > 8 + 7 ⇒ 3x > 15 ⇒ x > 5 ⇒ x ∈ (5, +∞).',
          'b) −3x ≥ 19 − 4 ⇒ −3x ≥ 15 ⇒ podelimo sa −3 i OKRENEMO znak: x ≤ −5 ⇒ x ∈ (−∞, −5].'
        ],
        answer:'a) (5, +∞);  b) (−∞, −5].'
      },
      {
        title:'Nejednačina sa razlomcima (Srednji)',
        statement:'Reši nejednačinu i odredi najveći ceo broj u skupu rešenja: (2x − 1)/3 − (x + 2)/2 < 1.',
        steps:[
          'Pomnožimo celu nejednačinu sa NZS(3, 2) = 6 > 0 (znak ostaje isti): 2(2x − 1) − 3(x + 2) < 6.',
          '4x − 2 − 3x − 6 < 6 ⇒ x − 8 < 6 ⇒ x < 14 ⇒ x ∈ (−∞, 14).',
          'Pošto je znak strogo <, najveći ceo broj je 13.'
        ],
        answer:'x ∈ (−∞, 14); najveći ceo broj je 13.'
      },
      {
        title:'Dvojna nejednačina i celi brojevi (Napredni)',
        statement:'Reši dvojnu nejednačinu −3 < 2x − 1 ≤ 5 i napiši sve cele brojeve koji joj pripadaju.',
        steps:[
          'Dodamo +1 na sve tri strane: −3 + 1 < 2x ≤ 5 + 1 ⇒ −2 < 2x ≤ 6.',
          'Podelimo sve tri strane sa 2 > 0: −1 < x ≤ 3 ⇒ x ∈ (−1, 3].',
          'Celi brojevi u intervalu (−1, 3] su: 0, 1, 2 i 3.'
        ],
        answer:'x ∈ (−1, 3]; celi brojevi: {0, 1, 2, 3}.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Reši i zapiši kao interval: a) 3x + 5 ≤ 20;  b) −4x > 12.',hint:'b) Pazi na obrtanje znaka pri deljenju sa −4!',steps:['a) 3x ≤ 15 ⇒ x ≤ 5 ⇒ (−∞, 5].','b) x < −3 ⇒ (−∞, −3).'],answer:'a) (−∞, 5];  b) (−∞, −3).'},
      {level:'basic',prompt:'Reši nejednačinu 2(3x − 1) − 4x ≥ 10 i odredi najmanji ceo broj koji je zadovoljava.',hint:'6x − 2 − 4x ≥ 10 ⇒ 2x ≥ 12!',steps:['2x ≥ 12 ⇒ x ≥ 6 ⇒ [6, +∞); najmanji ceo broj je 6.'],answer:'x ∈ [6, +∞); najmanji ceo je 6.'},
      {level:'medium',prompt:'Reši nejednačinu: (x + 3)/2 − (x − 1)/3 ≤ 2.',hint:'Pomnoži sa 6: 3(x + 3) − 2(x − 1) ≤ 12!',steps:['3x + 9 − 2x + 2 ≤ 12 ⇒ x + 11 ≤ 12 ⇒ x ≤ 1 ⇒ (−∞, 1].'],answer:'x ∈ (−∞, 1].'},
      {level:'medium',prompt:'Odredi najveći ceo broj x za koji važi 7 − 2(x + 1) > 1.',hint:'7 − 2x − 2 > 1 ⇒ −2x > −4 ⇒ x < 2!',steps:['5 − 2x > 1 ⇒ −2x > −4 ⇒ x < 2 ⇒ najveći ceo je 1.'],answer:'x = 1 (x ∈ (−∞, 2)).'},
      {level:'advanced',prompt:'Reši dvojnu nejednačinu −5 ≤ 3x + 1 < 10 i odredi zbir svih celih rešenja.',hint:'Oduzmi 1 ⇒ −6 ≤ 3x < 9 ⇒ podeli sa 3!',steps:['−2 ≤ x < 3 ⇒ celi brojevi: −2, −1, 0, 1, 2 ⇒ zbir = 0.'],answer:'x ∈ [−2, 3); zbir celih rešenja je 0.'},
      {level:'advanced',prompt:'Za koje vrednosti x je vrednost izraza (3 − 2x)/4 veća od vrednosti izraza (x + 1)/2?',hint:'Postavi (3 − 2x)/4 > (x + 1)/2 i pomnoži sa 4!',steps:['3 − 2x > 2x + 2 ⇒ −4x > −1 ⇒ x < 1/4 ⇒ (−∞, 1/4).'],answer:'x ∈ (−∞, 1/4) (ili x < 0,25).'}
    ]
  },

  /* ======================== 3. TEKSTUALNI ZADACI ======================== */
  'g8-tekstualni-zadaci-jednacine':{
    richMode:true,
    svg:SVGS['g8-tekstualni-zadaci-jednacine'],
    summary:'Tekstualni zadatak se rešava prevođenjem rečenica u algebarske izraze: izaberi jednu pametnu nepoznatu x, poveži podatke u jednačinu i obavezno proveri da li rešenje ima smisla u tekstu!',
    realLife:'Planiranje putovanja (kada se dva voza susreću), računanje cena pre popusta, raspodela budžeta i geometrijski problemi na Maloj maturi rešavaju se upravo ovim modelom!',
    goals:[
      'Da postaviš jednačinu za zadatke o brojevima, godinama i geometrijskim figurama',
      'Da rešiš zadatke o kretanju (susret v₁t + v₂t = s i sustizanje v₁t = v₂t + s₀)',
      'Da rešiš procentne zadatke sa uzastopnim poskupljenjem/sniženjem (faktor 1 ± p/100)'
    ],
    keyIdea:'Najvažniji korak nije samo računanje — nego PAMETAN IZBOR NEPOZNATE x (obično manja veličina ili početna cena/vreme). Sve ostale veličine izrazi preko x, pronađi rečenicu koja krije znak „=” i reši!',
    formula:'s = v · t   |   Susret: (v₁ + v₂)·t = s   |   Poskupljenje p%: x·(1 + p/100)   |   Popust p%: x·(1 − p/100)',
    keyFacts:[
      'Kod zadataka sa godinama: za x godina SVAKOME se dodaje +x (i ocu i sinu — razlika godina ostaje ista!).',
      'Kod susreta dva vozila koja kreću istovremeno u susret: zbir njihovih puteva jednak je ukupnom rastojanju (v₁t + v₂t = s).',
      'Poskupljenje za 20% pa sniženje za 10% NIJE isto što i +10%, već 1,20 · 0,90 = 1,08 (+8%)!',
      'Uvek na kraju odgovori na ono što zadatak TAČNO pita (ponekad traži veću stranicu x + 4 ili oba broja, a ne samo x!).'
    ],
    visualTitle:'Četiri najčešća modela tekstualnih zadataka',
    visualLead:'Prepoznaj tip problema i odmah napiši jednačinu:',
    cases:[
      {label:'Godine i brojevi',rule:'Obeleži proteklo vreme sa x i dodaj x svakoj osobi.',example:'42 + x = 3(12 + x) ⇒ x = 3 godine'},
      {label:'Kretanje (susret)',rule:'Put prvog + put drugog = ukupno rastojanje s.',example:'70t + 50t = 360 ⇒ 120t = 360 ⇒ t = 3 h'},
      {label:'Procenti (uzastopni)',rule:'Množi početnu cenu faktorima (1 + p/100) i (1 − q/100)!',example:'1,2 · 0,9 · x = 5 400 ⇒ 1,08x = 5 400 ⇒ x = 5 000 din'},
      {label:'Geometrija (obim/uglovi)',rule:'Izrazi drugu stranicu/ugao preko x, pa uvrsti u formulu.',example:'2(a + a + 4) = 44 ⇒ 4a + 8 = 44 ⇒ a = 9 cm, b = 13 cm'}
    ],
    strategy:[
      'Pročitaj zadatak dvaput i podvuci brojeve i ključne reči („za 4 veći” = x + 4; „3 puta veći” = 3x; „posle 20% popusta” = 0,8x).',
      'Uvek napiši kratku legendu: „Neka je x = ...” sa mernom jedinicom!',
      'Kod kretanja proveri da su brzina (km/h), vreme (h) i put (km) u USKLAĐENIM jedinicama (npr. 30 min = 0,5 h)!',
      'Pročitaj pitanje još jednom na kraju: da li se traži x, ili x + 4, ili nova cena?'
    ],
    checkTip:'Brza provera: ubaci rešenje nazad u PRIČU (ne samo u jednačinu!) — npr. otac 42+3=45, sin 12+3=15, zaista je 45 = 3 · 15 ✓!',
    pitfall:'Učenici kod uzastopnih procenata saberu/oduzmu procente (+20% − 10% = +10% pogrešno!), ili kod godina zaborave da dodaju x obema osobama!',
    wrongRight:[
      {wrong:'Cena je poskupela 20%, pa snižena 20% ⇒ vratila se na staru cenu.',right:'1,2 · 0,8 · x = 0,96x ⇒ nova cena je 4% MANJA od stare!',why:'Drugi procenat (20%) računa se od VEĆE (već poskupele) cene!'},
      {wrong:'Ako je otac za x godina 3× stariji od sina: 42 + x = 3 · 12.',right:'I sin stari za x godina: 42 + x = 3 · (12 + x) ⇒ x = 3!',why:'Vreme teče jednako za obe osobe!'}
    ],
    quickChecks:[
      {q:'Zbir tri uzastopna cela broja je 72. Koji su to brojevi?',a:'(x − 1) + x + (x + 1) = 3x = 72 ⇒ x = 24 ⇒ 23, 24 i 25.'},
      {q:'Biciklista (20 km/h) i trkač (10 km/h) kreću istovremeno u susret sa rastojanja 45 km. Za koliko sati se sreću?',a:'30t = 45 ⇒ t = 1,5 h (1 sat i 30 minuta).'}
    ],
    remember:'Pametan izbor x + usklađene jedinice + uzastopni procenti se MNOŽE faktorima + provera u tekstu zadatka!',
    examples:[
      {
        title:'Zadatak sa godinama i geometrijom (Osnovni)',
        statement:'a) Otac ima 42, a sin 12 godina. Za koliko godina će otac biti 3 puta stariji od sina?  b) Jedna stranica pravougaonika je za 4 cm duža od druge, a obim je 44 cm. Izračunaj stranice.',
        steps:[
          'a) Neka je x broj godina: 42 + x = 3(12 + x) ⇒ 42 + x = 36 + 3x ⇒ 2x = 6 ⇒ x = 3 godine (45 i 15 ✓).',
          'b) Neka je a = x, b = x + 4: 2(x + x + 4) = 44 ⇒ 2x + 4 = 22 ⇒ 2x = 18 ⇒ x = 9 cm; druga je 13 cm.'
        ],
        answer:'a) Za 3 godine;  b) 9 cm i 13 cm.'
      },
      {
        title:'Kretanje u susret (Srednji)',
        statement:'Iz dva grada udaljena 360 km istovremeno kreću u susret dva automobila brzinama 70 km/h i 50 km/h. Posle koliko sati će se sresti i koliko će kilometara preći brži automobil?',
        steps:[
          'Neka je t vreme do susreta (u satima): 70t + 50t = 360.',
          '120t = 360 ⇒ t = 3 sata.',
          'Brži automobil pređe s₁ = 70 · 3 = 210 km (sporiji 150 km; 210 + 150 = 360 km ✓).'
        ],
        answer:'Posle 3 sata; brži pređe 210 km.'
      },
      {
        title:'Uzastopna promena cene u procentima (Napredni)',
        statement:'Patike su najpre poskupele za 20%, a zatim su na sniženju pojeftinile za 10% i tada koštaju 5 400 dinara. Kolika je bila njihova prvobitna cena?',
        steps:[
          'Neka je prvobitna cena x dinara. Posle poskupljenja od 20% cena je 1,2 · x.',
          'Posle pojeftinjenja od 10% ostaje 90% nove cene: 0,9 · (1,2 · x) = 1,08 · x.',
          '1,08 · x = 5 400 ⇒ x = 5 400 : 1,08 = 5 000 dinara.'
        ],
        answer:'Prvobitna cena je bila 5 000 dinara.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Zbir tri uzastopna parna broja je 96. Odredi ta tri broja.',hint:'Obeleži srednji sa x: (x − 2) + x + (x + 2) = 96!',steps:['3x = 96 ⇒ x = 32 ⇒ brojevi su 30, 32 i 34.'],answer:'30, 32 i 34.'},
      {level:'basic',prompt:'Jedan oštar ugao pravouglog trougla je za 18° veći od drugog. Izračunaj oba oštra ugla.',hint:'Zbir oštrih uglova pravouglog trougla je 90°: x + (x + 18°) = 90°!',steps:['2x = 72° ⇒ x = 36°, drugi je 54°.'],answer:'36° i 54°.'},
      {level:'medium',prompt:'Majka ima 38, a ćerka 10 godina. Za koliko godina će majka biti tačno 3 puta starija od ćerke?',hint:'38 + x = 3(10 + x)!',steps:['38 + x = 30 + 3x ⇒ 2x = 8 ⇒ x = 4 godine (42 i 14 ✓).'],answer:'Za 4 godine.'},
      {level:'medium',prompt:'Dva voza kreću istovremeno u susret iz stanica udaljenih 420 km brzinama 80 km/h i 60 km/h. Za koliko sati će se sresti?',hint:'80t + 60t = 420!',steps:['140t = 420 ⇒ t = 3 sata.'],answer:'Za 3 sata.'},
      {level:'advanced',prompt:'Biciklista krene brzinom 18 km/h. Jedan sat kasnije za njim krene motociklista brzinom 45 km/h. Za koliko sati će motociklista sustići biciklistu?',hint:'Za t sati motociklista pređe 45t, a biciklista 18(t + 1)!',steps:['45t = 18(t + 1) ⇒ 45t = 18t + 18 ⇒ 27t = 18 ⇒ t = 2/3 h = 40 minuta.'],answer:'Za 2/3 sata (40 minuta).'},
      {level:'advanced',prompt:'Posle sniženja od 25%, a zatim još jednog sniženja od 20%, jakna košta 4 800 dinara. Kolika je bila prvobitna cena jakne?',hint:'0,75 · 0,80 · x = 0,60 · x = 4 800!',steps:['0,6x = 4 800 ⇒ x = 8 000 dinara.'],answer:'8 000 dinara.'}
    ]
  },

  /* ======================== 4. POJAM FUNKCIJE ======================== */
  'g8-pojam-funkcije':{
    richMode:true,
    svg:SVGS['g8-pojam-funkcije'],
    summary:'Funkcija f je pravilo koje svakom broju x (argumentu) pridružuje tačno JEDAN broj y = f(x) (vrednost funkcije) — može se zadati formulom, tabelom ili grafikom!',
    realLife:'Termometar (svakom trenutku t odgovara tačno jedna temperatura), brzinomer, račun za struju (kWh → dinari) i GPS pozicija u vremenu — sve su to funkcije iz stvarnog života!',
    goals:[
      'Da razumeš ulogu nezavisno promenljive x (argumenta) i zavisno promenljive y = f(x)',
      'Da izračunaš vrednost funkcije f(a) za zadato x = a, i obrnuto: nađeš x kada je dato f(x) = b',
      'Da proveriš da li tačka A(x₀, y₀) pripada grafiku funkcije i da čitaš podatke sa tabele i grafika'
    ],
    keyIdea:'Oznaka f(x) ne znači „f puta x”, nego „vrednost pravila f za ulaz x”! Kada tražiš f(4), zameniš x sa 4; kada tražiš x za koje je f(x) = 10, rešavaš jednačinu! Tačka A(x, y) je na grafiku ako i samo ako je y = f(x).',
    formula:'y = f(x)   |   A(x₀, y₀) ∈ grafik ⇔ y₀ = f(x₀)',
    keyFacts:[
      'Jednom istom ulazu x NIKADA ne smeju odgovarati dva različita izlaza y (test vertikalne prave na grafiku!).',
      'Dva različita ulaza x₁ ≠ x₂ SMEJU imati isti izlaz y (npr. f(x) = x² ima f(−2) = f(2) = 4, to jeste funkcija!).',
      'Skup svih dozvoljenih vrednosti x zove se domen (oblast definisanosti), a skup dobijenih y je skup vrednosti.',
      'Grafik funkcije čine sve tačke (x, f(x)) u pravouglom koordinatnom sistemu.'
    ],
    visualTitle:'Četiri osnovne veštine sa funkcijama',
    visualLead:'Razlikuj direktni račun, obrnuti račun i pripadnost tačke:',
    cases:[
      {label:'Izračunaj f(a)',rule:'Zameni svako x brojem a i izračunaj vrednost izraza!',example:'f(x) = 3x − 5 ⇒ f(4) = 3·4 − 5 = 7'},
      {label:'Obrnuti zadatak',rule:'Izjednači formulu sa datim y i reši jednačinu po x!',example:'f(x) = 10 ⇒ 3x − 5 = 10 ⇒ 3x = 15 ⇒ x = 5'},
      {label:'Pripadnost tačke',rule:'Uvrsti x₀ u formulu i proveri da li dobijaš tačno y₀!',example:'A(3, 4): 3·3 − 5 = 4 ✓ (pripada!)'},
      {label:'Nepoznata koordinata',rule:'Ako B(m, 7) pripada grafiku, uvrsti x = m, y = 7!',example:'7 = 3m − 5 ⇒ 3m = 12 ⇒ m = 4'}
    ],
    strategy:[
      'Kada menjaš x negativnim brojem (npr. f(−2)), UVEK ga stavi u zagrade: 3·(−2) − 5 = −6 − 5 = −11!',
      'Kod zadatka „nađi argument za koji je vrednost funkcije 10” odmah zapiši f(x) = 10 — ne računaj f(10)!',
      'Za proveru tačke A(x₀, y₀) pazi na redosled: PRVA koordinata je x₀, DRUGA je y₀!',
      'Kod čitanja grafika: idi od x-ose vertikalno do krive, pa horizontalno do y-ose da očitaš f(x).'
    ],
    checkTip:'Pazi na razliku: „Izračunaj f(5)” znači x = 5 (tražiš y); „Odredi x tako da je f(x) = 5” znači y = 5 (tražiš x)!',
    pitfall:'Učenici često pomešaju f(5) i f(x) = 5, ili zamene redosled koordinata (ubace y umesto x pri proveri tačke A(x, y))!',
    wrongRight:[
      {wrong:'Za f(x) = 2x + 1, odredi x za koje je f(x) = 7 ⇒ f(7) = 15.',right:'f(x) = 7 znači 2x + 1 = 7 ⇒ 2x = 6 ⇒ x = 3!',why:'Dato je y = 7 (izlaz), a traži se argument x (ulaz)!'},
      {wrong:'Tačka A(2, 5) pripada grafiku y = 3x − 4 jer je 3·5 − 4 = 11.',right:'x = 2, y = 5 ⇒ 3·2 − 4 = 2 ≠ 5 ⇒ tačka NE pripada grafiku!',why:'Prva koordinata (2) je uvek x, a druga (5) je y!'}
    ],
    quickChecks:[
      {q:'Za f(x) = 4x − 3 izračunaj f(−2).',a:'f(−2) = 4·(−2) − 3 = −8 − 3 = −11.'},
      {q:'Da li tačka M(−1, 5) pripada grafiku funkcije y = −2x + 3?',a:'−2·(−1) + 3 = 2 + 3 = 5 ✓ — DA, pripada!'}
    ],
    remember:'f(a) = zameni x sa a; f(x) = b = reši jednačinu za x; A(x₀, y₀) je na grafiku ako je y₀ = f(x₀)!',
    examples:[
      {
        title:'Vrednost funkcije i tabela (Osnovni)',
        statement:'Data je funkcija f(x) = 3x − 5. Izračunaj f(4), f(0) i f(−2), a zatim odredi argument x za koji je f(x) = 10.',
        steps:[
          'f(4) = 3·4 − 5 = 7;  f(0) = 3·0 − 5 = −5;  f(−2) = 3·(−2) − 5 = −11.',
          'Za f(x) = 10 rešavamo 3x − 5 = 10 ⇒ 3x = 15 ⇒ x = 5.'
        ],
        answer:'f(4) = 7, f(0) = −5, f(−2) = −11;  x = 5.'
      },
      {
        title:'Provera pripadnosti tačaka grafiku (Srednji)',
        statement:'Proveri koje od tačaka A(3, 4), B(−1, −2) i C(0, −5) pripadaju grafiku funkcije y = 3x − 5.',
        steps:[
          'Za A(3, 4): y = 3·3 − 5 = 4 = 4 ⇒ A pripada grafiku ✓.',
          'Za B(−1, −2): y = 3·(−1) − 5 = −8 ≠ −2 ⇒ B NE pripada grafiku ✗.',
          'Za C(0, −5): y = 3·0 − 5 = −5 = −5 ⇒ C pripada grafiku ✓.'
        ],
        answer:'Pripadaju tačke A i C (B ne pripada).'
      },
      {
        title:'Nepoznata koordinata tačke na grafiku (Napredni)',
        statement:'Tačke P(m, 9) i Q(−3, n) pripadaju grafiku funkcije f(x) = −2x + 3. Odredi m, n i izračunaj m + n.',
        steps:[
          'Za P(m, 9): 9 = −2m + 3 ⇒ 2m = −6 ⇒ m = −3.',
          'Za Q(−3, n): n = −2·(−3) + 3 = 6 + 3 = 9.',
          'Zbir: m + n = −3 + 9 = 6.'
        ],
        answer:'m = −3,  n = 9,  m + n = 6.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Za funkciju f(x) = 2x + 7 izračunaj: f(0), f(3) i f(−4).',hint:'Zameni x datim brojem (pazi na minus kod −4!).',steps:['f(0) = 7;  f(3) = 13;  f(−4) = −8 + 7 = −1.'],answer:'f(0) = 7,  f(3) = 13,  f(−4) = −1.'},
      {level:'basic',prompt:'Za funkciju f(x) = 5x − 3 odredi vrednost argumenta x za koju je f(x) = 17.',hint:'Reši jednačinu 5x − 3 = 17!',steps:['5x = 20 ⇒ x = 4.'],answer:'x = 4.'},
      {level:'medium',prompt:'Proveri da li tačke A(4, 1) i B(−2, 7) pripadaju grafiku funkcije y = −x + 5.',hint:'Zameni x i uporedi sa y!',steps:['A: −4 + 5 = 1 ✓ (da);  B: −(−2) + 5 = 7 ✓ (da).'],answer:'Obe tačke (A i B) pripadaju grafiku.'},
      {level:'medium',prompt:'Tačka M(a, −5) pripada grafiku funkcije y = 3x + 4. Izračunaj a.',hint:'−5 = 3a + 4!',steps:['3a = −9 ⇒ a = −3.'],answer:'a = −3.'},
      {level:'advanced',prompt:'Data je funkcija f(x) = (1/2)x − 3. Odredi tačku na grafiku čije su obe koordinate JEDNAKE (x = y).',hint:'Stavi y = x u formulu: x = (1/2)x − 3!',steps:['x − (1/2)x = −3 ⇒ (1/2)x = −3 ⇒ x = −6 ⇒ tačka (−6, −6).'],answer:'(−6, −6).'},
      {level:'advanced',prompt:'Data je funkcija f(x) = 2x − 1 i g(x) = −x + 8. Za koju vrednost x ove dve funkcije imaju JEDNAKU vrednost (f(x) = g(x))?',hint:'2x − 1 = −x + 8!',steps:['3x = 9 ⇒ x = 3 (tada je f(3) = g(3) = 5).'],answer:'x = 3 (vrednost 5).'}
    ]
  },

  /* ======================== 5. LINEARNA FUNKCIJA y = kx + n ======================== */
  'g8-linearna-funkcija':{
    richMode:true,
    svg:SVGS['g8-linearna-funkcija'],
    summary:'Linearna funkcija ima oblik y = k · x + n (k, n ∈ R): k je koeficijent pravca (nagib prave), n je odsečak na y-osi (presek sa Oy je uvek (0, n)), a grafik je PRAVA linija!',
    realLife:'Svaka ravnomerna promena — konstantan tempo trčanja, linearno grejanje, cena goriva po litru ili fiksna pretplata + cena po minutu — opisuje se formulom y = kx + n!',
    goals:[
      'Da iz zapisa linearne funkcije (uključujući implicitni ax + by + c = 0) pročitaš k i n',
      'Da prepoznaš posebne slučajeve: y = kx (kroz koordinatni početak) i y = n (horizontalna prava)',
      'Da odrediš formulu linearne funkcije iz nagiba k i jedne tačke, ili iz DVE date tačke'
    ],
    keyIdea:'Koeficijent k pokazuje za koliko se promeni y kada x poraste za 1! Iz dve tačke A(x₁, y₁) i B(x₂, y₂) nagib je k = (y₂ − y₁) / (x₂ − x₁), a odsečak n odmah dobijamo uvrštavanjem jedne tačke: n = y₁ − k · x₁!',
    formula:'y = k·x + n   |   Oy: (0, n)   |   k = (y₂ − y₁) / (x₂ − x₁)   |   n = y₁ − k·x₁',
    keyFacts:[
      'Implicitni oblik ax + by + c = 0 uvek prevedi u eksplicitni y = kx + n tako što izraziš y samog sa leve strane!',
      'Tačka preseka sa y-osom je UVEK (0, n) — jer na y-osi važi x = 0 ⇒ y = k·0 + n = n!',
      'Ako je n = 0 (y = kx), prava prolazi kroz koordinatni početak O(0, 0) (direktna proporcionalnost!).',
      'Ako je k = 0 (y = n), funkcija je konstantna — grafik je prava paralelna x-osi na visini n.'
    ],
    visualTitle:'Četiri ključna zadatka za y = kx + n',
    visualLead:'Od očitavanja parametara do pronalaženja jednačine prave:',
    cases:[
      {label:'Očitavanje k i n',rule:'Pazi na redosled: k je UVEK uz x, a n je slobodan član!',example:'y = 5 − 2x ⇒ k = −2, n = 5 (NE k = 5!)'},
      {label:'Implicitni → eksplicitni',rule:'Izrazi y samog na levoj strani!',example:'2x + y − 6 = 0 ⇒ y = −2x + 6 (k = −2, n = 6)'},
      {label:'Dato k i tačka A',rule:'Uvrsti x, y i k u y = kx + n da nađeš n!',example:'k = 3, A(2, 7) ⇒ 7 = 6 + n ⇒ n = 1 ⇒ y = 3x + 1'},
      {label:'Date DVE tačke A, B',rule:'Prvo k = (y₂ − y₁)/(x₂ − x₁), zatim n = y₁ − k·x₁!',example:'A(1, 2), B(3, 8) ⇒ k = 6/2 = 3, n = −1 ⇒ y = 3x − 1'}
    ],
    strategy:[
      'Kada je funkcija napisana „naopako” (npr. y = 7 − 3x), prepiši je kao y = −3x + 7 da nikada ne pomešaš k i n!',
      'Kod implicitnog oblika 3x − 2y + 8 = 0 prvo ostavi −2y na jednoj strani (ili prebaci +2y na drugu!), pa podeli sa 2!',
      'Kod dve tačke pazi na ISTI redosled oduzimanja u brojiocu i imeniocu: (y₂ − y₁) / (x₂ − x₁)!',
      'Kada dobiješ y = kx + n iz dve tačke, OBAVEZNO proveri da OBE tačke A i B zadovoljavaju formulu!'
    ],
    checkTip:'Kod jednačine prave kroz A(1, 2) i B(3, 8): za y = 3x − 1 proveri A: 3·1 − 1 = 2 ✓ i B: 3·3 − 1 = 8 ✓ — 100% sigurno!',
    pitfall:'Učenici za y = 4 − x pročitaju k = 4 umesto k = −1, ili u k = (y₂ − y₁)/(x₂ − x₁) stave x u brojilac umesto y!',
    wrongRight:[
      {wrong:'Za funkciju y = 5 − 2x je k = 5 i n = −2.',right:'k je koeficijent uz x: k = −2, a slobodan član je n = 5!',why:'Redosled sabiraka ne menja koji broj stoji uz x!'},
      {wrong:'Za A(1, 2) i B(3, 8) je k = (3 − 1) / (8 − 2) = 1/3.',right:'Razlika y ide GORE, razlika x ide DOLE: k = (8 − 2) / (3 − 1) = 6/2 = 3!',why:'Nagib je promena visine Δy podeljena sa promenom po širini Δx!'}
    ],
    quickChecks:[
      {q:'Odredi k, n i presek sa y-osom za funkciju y = 4 − 3x.',a:'k = −3, n = 4, presek sa y-osom (0, 4).'},
      {q:'Izrazi u eksplicitnom obliku: 4x + 2y − 10 = 0.',a:'2y = −4x + 10 ⇒ y = −2x + 5 (k = −2, n = 5).'}
    ],
    remember:'y = kx + n: k uz x, n slobodan član (presek sa Oy je (0, n)); kroz dve tačke k = (y₂ − y₁)/(x₂ − x₁)!',
    examples:[
      {
        title:'Očitavanje k, n i prevođenje u eksplicitni oblik (Osnovni)',
        statement:'Odredi k, n i tačku preseka sa y-osom za funkcije: a) y = 7 − 2x;  b) 3x − 2y + 8 = 0.',
        steps:[
          'a) Prepišemo kao y = −2x + 7 ⇒ k = −2, n = 7, presek sa y-osom je (0, 7).',
          'b) 3x + 8 = 2y ⇒ y = (3/2)x + 4 ⇒ k = 3/2 (= 1,5), n = 4, presek sa y-osom (0, 4).'
        ],
        answer:'a) k = −2, n = 7, (0, 7);  b) k = 3/2, n = 4, (0, 4).'
      },
      {
        title:'Određivanje funkcije iz nagiba k i jedne tačke (Srednji)',
        statement:'Odredi linearnu funkciju y = kx + n ako je koeficijent pravca k = 3 i njen grafik prolazi kroz tačku A(2, 7).',
        steps:[
          'Zamenimo k = 3, x = 2 i y = 7 u y = kx + n: 7 = 3 · 2 + n.',
          '7 = 6 + n ⇒ n = 1.',
          'Tražena funkcija je y = 3x + 1 (provera: 3·2 + 1 = 7 ✓).'
        ],
        answer:'y = 3x + 1.'
      },
      {
        title:'Određivanje linearne funkcije iz DVE tačke (Napredni)',
        statement:'Odredi linearnu funkciju čiji grafik prolazi kroz tačke A(1, 2) i B(3, 8).',
        steps:[
          'Izračunamo koeficijent pravca: k = (y₂ − y₁) / (x₂ − x₁) = (8 − 2) / (3 − 1) = 6 / 2 = 3.',
          'Zamenimo k = 3 i tačku A(1, 2) u y = kx + n: 2 = 3 · 1 + n ⇒ n = −1.',
          'Funkcija je y = 3x − 1 (provera za B: 3·3 − 1 = 8 ✓).'
        ],
        answer:'y = 3x − 1.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi k i n za funkcije: a) y = −x + 6;  b) y = 4x;  c) y = −5.',hint:'Kod y = 4x je n = 0; kod y = −5 je k = 0!',steps:['a) k = −1, n = 6.','b) k = 4, n = 0.','c) k = 0, n = −5.'],answer:'a) k=−1, n=6;  b) k=4, n=0;  c) k=0, n=−5.'},
      {level:'basic',prompt:'Prevedi jednačinu 6x + 3y − 12 = 0 u eksplicitni oblik y = kx + n i odredi presek sa y-osom.',hint:'3y = −6x + 12 ⇒ podeli sa 3!',steps:['y = −2x + 4 ⇒ k = −2, n = 4, presek (0, 4).'],answer:'y = −2x + 4; presek (0, 4).'},
      {level:'medium',prompt:'Odredi linearnu funkciju ako je k = −2, a grafik prolazi kroz tačku M(3, 1).',hint:'1 = −2 · 3 + n!',steps:['1 = −6 + n ⇒ n = 7 ⇒ y = −2x + 7.'],answer:'y = −2x + 7.'},
      {level:'medium',prompt:'Grafik linearne funkcije y = kx − 4 prolazi kroz tačku P(3, 5). Odredi k.',hint:'5 = 3k − 4 ⇒ 3k = 9!',steps:['k = 3 ⇒ y = 3x − 4.'],answer:'k = 3 (y = 3x − 4).'},
      {level:'advanced',prompt:'Odredi linearnu funkciju čiji grafik prolazi kroz tačke A(−1, 5) i B(2, −1).',hint:'k = (−1 − 5) / (2 − (−1)) = −6 / 3 = −2!',steps:['k = −2; iz A(−1, 5): 5 = (−2)(−1) + n ⇒ 5 = 2 + n ⇒ n = 3 ⇒ y = −2x + 3.'],answer:'y = −2x + 3.'},
      {level:'advanced',prompt:'Odredi linearnu funkciju koja seče y-osu u tački (0, −3) i prolazi kroz tačku B(4, 5).',hint:'Presek sa y-osom odmah daje n = −3!',steps:['n = −3; za B(4, 5): 5 = 4k − 3 ⇒ 4k = 8 ⇒ k = 2 ⇒ y = 2x − 3.'],answer:'y = 2x − 3.'}
    ]
  },

  /* ======================== 6. GRAFIK, NULA I ZNAK ======================== */
  'g8-grafik-nula-znak':{
    richMode:true,
    svg:SVGS['g8-grafik-nula-znak'],
    summary:'Nula linearne funkcije y = kx + n (k ≠ 0) je broj x₀ = −n / k gde grafik seče x-osu; levo i desno od x₀ funkcija menja znak, a sa osama gradi pravougli trougao površine P = |x₀| · |n| / 2!',
    realLife:'Tačka pokrića (preloma) u poslovanju — broj prodatih proizvoda od kog firma prelazi iz gubitka (y < 0) u dobit (y > 0) — jeste upravo nula i znak linearne funkcije!',
    goals:[
      'Da nacrtaš grafik linearne funkcije pomoću dve tačke (najčešće preseka sa osama)',
      'Da tačno izračunaš nulu funkcije x₀ = −n / k i odrediš za koje x je funkcija pozitivna (y > 0) i negativna (y < 0)',
      'Da izračunaš površinu pravouglog trougla koji grafik gradi sa koordinatnim osama (P = |x₀|·|n|/2)'
    ],
    keyIdea:'Nula funkcije x₀ je rešenje jednačine kx + n = 0! Znak funkcije određujemo rešavanjem nejednačina kx + n > 0 i kx + n < 0 (pazi na obrtanje znaka kad je k < 0!). Za površinu trougla sa osama katete su |x₀| i |n| — UVEK apsolutne vrednosti!',
    formula:'x₀ = −n / k   |   Ox: (x₀, 0)   |   Oy: (0, n)   |   P△ = (|x₀| · |n|) / 2',
    keyFacts:[
      'Za crtanje prave dovoljne su 2 tačke (treća služi za proveru da sve tri leže na istoj pravoj!).',
      'Ako je k > 0 (rastuća): y > 0 za x > x₀, a y < 0 za x < x₀.',
      'Ako je k < 0 (opadajuća): y > 0 za x < x₀, a y < 0 za x > x₀ (obrnuto od rastuće!).',
      'Dužine kateta trougla sa osama su UVEK pozitivne: |x₀| i |n| — površina nikada ne može biti negativna!'
    ],
    visualTitle:'Četiri koraka kompletne analize grafika',
    visualLead:'Ovim redosledom rešavaš svaki zadatak na pismenom bez greške:',
    cases:[
      {label:'1. Presek sa y-osom',rule:'Stavi x = 0 ⇒ dobijaš tačku B(0, n).',example:'y = 2x − 6 ⇒ B(0, −6)'},
      {label:'2. Nula (presek sa x-osom)',rule:'Stavi y = 0 ⇒ kx + n = 0 ⇒ A(x₀, 0).',example:'2x − 6 = 0 ⇒ x₀ = 3 ⇒ A(3, 0)'},
      {label:'3. Znak (y > 0 i y < 0)',rule:'Reši kx + n > 0 (pazi ako je k < 0!).',example:'y = −3x + 6: y > 0 za x < 2; y < 0 za x > 2'},
      {label:'4. Trougao sa osama',rule:'Katete su |x₀| i |n| ⇒ P = (|x₀| · |n|) / 2!',example:'|x₀| = 3, |n| = 6 ⇒ P = (3 · 6) / 2 = 9'}
    ],
    strategy:[
      'Kod zadatka „nacrtaj grafik” uvek napravi malu tabelu sa x = 0 i y = 0 (ili dve cele koordinate ako je x₀ razlomak!).',
      'Kada je k < 0 (opadajuća prava), DVA puta proveri smer znaka: iznad x-ose (y > 0) je LEVO od nule x₀!',
      'Kod površine trougla sa osama UVEK stavi apsolutne vrednosti |x₀| i |n| pre množenja!',
      'Ako zadatak traži parametar m iz poznate nule x₀ = 4, jednostavno zameni x = 4 i y = 0 u formulu!'
    ],
    checkTip:'Brza provera znaka: zameni x = 0 u funkciju! Ako je n > 0, onda x = 0 mora biti u skupu gde je y > 0!',
    pitfall:'Najčešća greška je negativna površina (zaboravljene apsolutne vrednosti |−6| = 6!) ili zaboravljeno obrtanje znaka kod y > 0 za opadajuću funkciju (k < 0)!',
    wrongRight:[
      {wrong:'Za y = 2x − 6, površina trougla sa osama je (3 · (−6)) / 2 = −9.',right:'Katete su |3| = 3 i |−6| = 6 ⇒ P = (3 · 6) / 2 = 9!',why:'Dužine stranica i površina trougla su UVEK pozitivni brojevi!'},
      {wrong:'Za y = −3x + 6, nula je x₀ = 2, pa je y > 0 za x > 2.',right:'−3x + 6 > 0 ⇒ −3x > −6 ⇒ x < 2! (Provera za x = 0: y = 6 > 0 ✓)',why:'Funkcija je OPADAJUĆA (k = −3 < 0), pa je pozitivna LEVO od nule!'}
    ],
    quickChecks:[
      {q:'Odredi nulu funkcije y = 4x + 12.',a:'4x + 12 = 0 ⇒ x₀ = −3.'},
      {q:'Kolika je površina trougla koji grafik y = −2x + 8 gradi sa koordinatnim osama?',a:'x₀ = 4, n = 8 ⇒ P = (4 · 8) / 2 = 16.'}
    ],
    remember:'Nula: kx + n = 0 ⇒ x₀ = −n/k; znak: reši kx + n > 0; površina sa osama: P = |x₀| · |n| / 2!',
    examples:[
      {
        title:'Nula, znak i trougao sa osama (Osnovni)',
        statement:'Za funkciju y = 2x − 6 odredi preseke sa koordinatnim osama, nulu, znak funkcije i površinu trougla koji grafik gradi sa osama.',
        steps:[
          'Presek sa y-osom: x = 0 ⇒ y = −6 ⇒ B(0, −6).',
          'Nula (presek sa x-osom): 2x − 6 = 0 ⇒ x₀ = 3 ⇒ A(3, 0).',
          'Znak: y > 0 za 2x − 6 > 0 ⇒ x > 3;  y < 0 za x < 3.',
          'Površina: P = (|3| · |−6|) / 2 = (3 · 6) / 2 = 9.'
        ],
        answer:'A(3, 0), B(0, −6); nula x₀ = 3; y > 0 za x > 3, y < 0 za x < 3; P = 9.'
      },
      {
        title:'Opadajuća funkcija — pazimo na znak! (Srednji)',
        statement:'Za funkciju y = −3x + 6 odredi nulu, intervale znaka i površinu trougla sa koordinatnim osama.',
        steps:[
          'Nula: −3x + 6 = 0 ⇒ x₀ = 2; presek sa y-osom (0, 6).',
          'Znak: −3x + 6 > 0 ⇒ −3x > −6 ⇒ x < 2 (y > 0 za x ∈ (−∞, 2), a y < 0 za x ∈ (2, +∞)).',
          'Površina: P = (|2| · |6|) / 2 = 6.'
        ],
        answer:'x₀ = 2; y > 0 za x < 2, y < 0 za x > 2; P = 6.'
      },
      {
        title:'Obrnuti zadatak — iz površine trougla nađi n (Napredni)',
        statement:'Grafik funkcije y = 2x + n (n > 0) gradi sa koordinatnim osama trougao površine P = 16. Odredi n i zapiši funkciju.',
        steps:[
          'Presek sa y-osom je (0, n), a nula je x₀ = −n / 2 ⇒ |x₀| = n / 2 (jer je n > 0).',
          'Površina: P = (|x₀| · |n|) / 2 = ((n/2) · n) / 2 = n² / 4 = 16.',
          'n² = 64 ⇒ n = 8 (jer je n > 0) ⇒ y = 2x + 8.'
        ],
        answer:'n = 8;  y = 2x + 8.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi nulu i presek sa y-osom za funkcije: a) y = 3x − 12;  b) y = −5x + 15.',hint:'Nula je rešenje kx + n = 0!',steps:['a) x₀ = 4, (0, −12).','b) x₀ = 3, (0, 15).'],answer:'a) x₀ = 4, (0, −12);  b) x₀ = 3, (0, 15).'},
      {level:'basic',prompt:'Izračunaj površinu trougla koji grafik funkcije y = 4x − 8 gradi sa koordinatnim osama.',hint:'x₀ = 2, n = −8 ⇒ P = (|2| · |−8|) / 2!',steps:['P = (2 · 8) / 2 = 8.'],answer:'P = 8.'},
      {level:'medium',prompt:'Za funkciju y = −2x + 10 odredi za koje x je y > 0, a za koje y < 0.',hint:'−2x + 10 > 0 ⇒ −2x > −10 ⇒ x < 5!',steps:['y > 0 za x < 5;  y < 0 za x > 5 (nula x₀ = 5).'],answer:'y > 0 za x < 5;  y < 0 za x > 5.'},
      {level:'medium',prompt:'Odredi parametar m tako da nula funkcije y = 3x − m + 2 bude x₀ = 4.',hint:'Zameni x = 4 i y = 0!',steps:['3 · 4 − m + 2 = 0 ⇒ 14 − m = 0 ⇒ m = 14.'],answer:'m = 14.'},
      {level:'advanced',prompt:'Izračunaj površinu i obim trougla koji grafik funkcije y = −(3/4)x + 6 gradi sa koordinatnim osama.',hint:'Nađi x₀ = 8, n = 6, pa Pitagorom hipotenuzu c = √(6² + 8²) = 10!',steps:['A(8, 0), B(0, 6) ⇒ katete 6 i 8, hipotenuza 10.','P = (6 · 8)/2 = 24;  O = 6 + 8 + 10 = 24.'],answer:'P = 24,  O = 24.'},
      {level:'advanced',prompt:'Grafik funkcije y = −(1/2)x + n (n > 0) sa koordinatnim osama gradi trougao površine P = 25. Odredi n.',hint:'x₀ = 2n ⇒ P = (2n · n) / 2 = n² = 25!',steps:['n² = 25 ⇒ n = 5 ⇒ y = −(1/2)x + 5.'],answer:'n = 5 (y = −(1/2)x + 5).' }
    ]
  },

  /* ======================== 7. TOK FUNKCIJE I PARALELNE PRAVE ======================== */
  'g8-tok-paralelne-prave':{
    richMode:true,
    svg:SVGS['g8-tok-paralelne-prave'],
    summary:'Znak koeficijenta k određuje tok (monotonost) linearne funkcije — k > 0 rastuća, k < 0 opadajuća, k = 0 konstantna — a dve prave su paralelne ako i samo ako imaju JEDNAKE koeficijente pravca (k₁ = k₂)!',
    realLife:'Dva voza koja se kreću istom brzinom (isti k) imaju paralelne grafike puta u vremenu — zato se nikada ne sustižu ako su krenuli u različito vreme (n₁ ≠ n₂)!',
    goals:[
      'Da odrediš tok funkcije (rastuća/opadajuća/konstantna) i rešiš parametarske zadatke sa tokom',
      'Da ispitaš uzajamni položaj dve prave (paralelne, poklapaju se, seku se)',
      'Da napišeš jednačinu prave paralelne datoj pravoj koja prolazi kroz zadatu tačku'
    ],
    keyIdea:'Samo koeficijent pravca k odlučuje da li prava ide uzbrdo (k > 0), nizbrdo (k < 0) ili ravno (k = 0), i da li su dve prave paralelne (k₁ = k₂)! Odsečak n samo pomera celu pravu gore ili dole duž y-ose.',
    formula:'k > 0 ↗ rastuća   |   k < 0 ↘ opadajuća   |   k = 0 → konstantna   |   p₁ ∥ p₂ ⇔ k₁ = k₂ (n₁ ≠ n₂)',
    keyFacts:[
      'Za rastuću funkciju (k > 0): veće x daje veće y (x₁ < x₂ ⇒ f(x₁) < f(x₂)).',
      'Za opadajuću funkciju (k < 0): veće x daje MANJE y (x₁ < x₂ ⇒ f(x₁) > f(x₂)).',
      'Ako je k₁ = k₂ i n₁ ≠ n₂ ⇒ prave su PARALELNE (0 zajedničkih tačaka); ako je i n₁ = n₂ ⇒ POKLAPAJU SE!',
      'Ako je k₁ ≠ k₂ ⇒ prave se SEKU u tačno jednoj tački (koordinate preseka nađemo iz k₁x + n₁ = k₂x + n₂!).'
    ],
    visualTitle:'Četiri situacije sa nagibom k',
    visualLead:'Sve se svodi na poređenje brojeva k (i po potrebi n):',
    cases:[
      {label:'Parametar za tok',rule:'Izdvoji ceo izraz uz x kao k, pa reši k > 0 (rastuća) ili k < 0 (opadajuća)!',example:'y = (2m − 6)x + 5 rastuća ⇔ 2m − 6 > 0 ⇔ m > 3'},
      {label:'Paralelna kroz tačku',rule:'Preuzmi ISTI k, pa uvrsti tačku A(x₀, y₀) da nađeš n!',example:'∥ y = −2x + 5 kroz A(3, 1) ⇒ 1 = −6 + n ⇒ y = −2x + 7'},
      {label:'Provera položaja',rule:'Prvo prevedi OBE prave u y = kx + n, pa uporedi k₁ i k₂!',example:'k₁ = k₂, n₁ ≠ n₂ ⇒ ∥;  k₁ ≠ k₂ ⇒ seku se'},
      {label:'Tačka preseka',rule:'Za k₁ ≠ k₂ izjednači desne strane: k₁x + n₁ = k₂x + n₂!',example:'2x − 1 = −x + 5 ⇒ x = 2, y = 3 ⇒ S(2, 3)'}
    ],
    strategy:[
      'Ako prava nije u obliku y = kx + n (npr. 4x − 2y = 6), UVEK je prvo prevedi u eksplicitni oblik pre poređenja!',
      'Kod parametarske funkcije y = (3 − m)x + 2 pazi na minus uz m kada rešavaš 3 − m > 0 (dobija se m < 3)!',
      'Kada praviš paralelu datoj pravoj kroz tačku A, na kraju proveri da je tvoje novo n RAZLIČITO od starog (da se ne poklapaju ako zadatak traži različitu paralelu).',
      'Za tačku preseka S(x, y) ne zaboravi da izračunaš i y-koordinatu (zameni x u bilo koju od dve prave, a drugom proveri!).'
    ],
    checkTip:'Brza provera tačke preseka S(x, y): uvrsti x u OBE jednačine — ako obe daju isti y, presek je 100% tačan!',
    pitfall:'Učenici kod y = (3 − m)x + 7 misle da je rastuća za m > 3 (zaborave minus ispred m!), ili uporede koeficijente u implicitnom obliku bez prevođenja u y = kx + n!',
    wrongRight:[
      {wrong:'Funkcija y = (3 − m)x + 7 je rastuća za m > 3.',right:'3 − m > 0 ⇒ −m > −3 ⇒ m < 3! (Provera za m = 0: y = 3x + 7 raste ✓)',why:'Koeficijent uz m je negativan (−1), pa se znak nejednakosti okreće!'},
      {wrong:'Prave 2x − y = 4 i 4x − 2y = 10 nisu paralelne jer je 2 ≠ 4.',right:'Prva je y = 2x − 4, druga je y = 2x − 5 ⇒ k₁ = k₂ = 2 ⇒ JESU paralelne!',why:'Nagib k se očitava TEK kada je y sam na levoj strani!'}
    ],
    quickChecks:[
      {q:'Za koje m je funkcija y = (m + 4)x − 1 opadajuća?',a:'m + 4 < 0 ⇒ m < −4.'},
      {q:'Napiši jednačinu prave paralelne y = 3x − 4 koja prolazi kroz koordinatni početak (0, 0).',a:'k = 3, n = 0 ⇒ y = 3x.'}
    ],
    remember:'k > 0 raste, k < 0 opada, k = 0 konstantna; paralelne prave imaju ISTI nagib k₁ = k₂ (prethodno prevedi u y = kx + n)!',
    examples:[
      {
        title:'Određivanje toka sa parametrom m (Osnovni)',
        statement:'Za koje vrednosti parametra m je funkcija y = (2m − 6)x + 5: a) rastuća; b) opadajuća; c) konstantna?',
        steps:[
          'Koeficijent pravca je k = 2m − 6.',
          'a) Rastuća: 2m − 6 > 0 ⇒ m > 3.',
          'b) Opadajuća: 2m − 6 < 0 ⇒ m < 3.',
          'c) Konstantna: 2m − 6 = 0 ⇒ m = 3 (tada je y = 5).'
        ],
        answer:'a) m > 3;  b) m < 3;  c) m = 3.'
      },
      {
        title:'Prava paralelna datoj kroz zadatu tačku (Srednji)',
        statement:'Odredi jednačinu linearne funkcije čiji je grafik paralelan pravoj y = −2x + 5 i prolazi kroz tačku A(3, 1).',
        steps:[
          'Pošto su prave paralelne, imaju isti koeficijent pravca: k = −2.',
          'Uvrstimo tačku A(3, 1) u y = −2x + n: 1 = −2 · 3 + n ⇒ 1 = −6 + n ⇒ n = 7.',
          'Tražena funkcija je y = −2x + 7 (provera: −2·3 + 7 = 1 ✓, n = 7 ≠ 5 ✓).'
        ],
        answer:'y = −2x + 7.'
      },
      {
        title:'Uzajamni položaj i presek dve prave (Napredni)',
        statement:'a) Ispitaj položaj pravih 2x − y = 4 i 4x − 2y = 10.  b) Odredi tačku preseka pravih y = 2x − 1 i y = −x + 5.',
        steps:[
          'a) Prevedemo u eksplicitni oblik: y = 2x − 4 i y = 2x − 5 ⇒ k₁ = k₂ = 2, n₁ ≠ n₂ ⇒ prave su PARALELNE.',
          'b) Izjednačimo: 2x − 1 = −x + 5 ⇒ 3x = 6 ⇒ x = 2.',
          'b) y = 2 · 2 − 1 = 3 (provera u drugoj: −2 + 5 = 3 ✓) ⇒ presek je S(2, 3).'
        ],
        answer:'a) Paralelne;  b) S(2, 3).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi tok sledećih funkcija: a) y = 5x − 9;  b) y = 8 − 3x;  c) y = 4.',hint:'Gledaj znak koeficijenta uz x!',steps:['a) k = 5 > 0 ⇒ rastuća.','b) k = −3 < 0 ⇒ opadajuća.','c) k = 0 ⇒ konstantna.'],answer:'a) rastuća;  b) opadajuća;  c) konstantna.'},
      {level:'basic',prompt:'Odredi jednačinu prave paralelne y = 4x − 3 koja seče y-osu u tački (0, 5).',hint:'k = 4, n = 5!',steps:['y = 4x + 5.'],answer:'y = 4x + 5.'},
      {level:'medium',prompt:'Za koje vrednosti parametra m je funkcija y = (4 − 2m)x + 1 rastuća?',hint:'4 − 2m > 0 ⇒ −2m > −4 ⇒ m < 2!',steps:['m < 2 (tj. m ∈ (−∞, 2)).'],answer:'m < 2.'},
      {level:'medium',prompt:'Odredi jednačinu prave paralelne pravoj 3x + y − 2 = 0 koja prolazi kroz tačku B(2, −1).',hint:'Prvo y = −3x + 2 ⇒ k = −3, pa uvrsti B(2, −1)!',steps:['−1 = −3·2 + n ⇒ n = 5 ⇒ y = −3x + 5.'],answer:'y = −3x + 5.'},
      {level:'advanced',prompt:'Odredi parametar m tako da prave y = (m + 1)x − 3 i 4x − 2y + 5 = 0 budu paralelne.',hint:'Druga prava je y = 2x + 2,5 ⇒ k₂ = 2 ⇒ m + 1 = 2!',steps:['m + 1 = 2 ⇒ m = 1.'],answer:'m = 1.'},
      {level:'advanced',prompt:'Odredi koordinate presečne tačke pravih y = 3x − 7 i y = −2x + 8.',hint:'3x − 7 = −2x + 8 ⇒ 5x = 15!',steps:['x = 3 ⇒ y = 3·3 − 7 = 2 (provera: −6 + 8 = 2 ✓) ⇒ S(3, 2).'],answer:'S(3, 2).'}
    ]
  },

  /* ======================== 8. PRIMENA LINEARNE FUNKCIJE ======================== */
  'g8-primena-linearne-funkcije':{
    richMode:true,
    svg:SVGS['g8-primena-linearne-funkcije'],
    summary:'U realnim problemima y = k · x + n znači: n je POČETNA (fiksna) vrednost kad je x = 0, a k je BRZINA PROMENE po jedinici (rast za k > 0, opadanje za k < 0)!',
    realLife:'Taksi tarifa, mobilni paketi, pražnjenje baterije ili rezervoara, štednja svakog meseca i poređenje ponuda dva operatera — sve rešavaš jednom linearnom funkcijom!',
    goals:[
      'Da iz teksta problema napišeš linearnu funkciju y = kx + n i protumačiš značenje k i n',
      'Da izračunaš vrednost y za dato x (npr. cenu za 8 km) i x za dato y (npr. za koliko min se rezervoar isprazni)',
      'Da uporediš dve linearne ponude (tarife) i odrediš kada je koja povoljnija'
    ],
    keyIdea:'Uvek postavi dva pitanja: „Koliko iznosi na SAMOM POČETKU (za x = 0)?” → to je n! „Za koliko se MENJA na svaku 1 jedinicu (1 km, 1 min, 1 mesec)?” → to je k (+ ako raste, − ako opada)!',
    formula:'y = k·x + n   |   n = početno (x = 0)   |   k = promena po jedinici   |   Jednake tarife: k₁x + n₁ = k₂x + n₂',
    keyFacts:[
      'Kod pražnjenja (rezervoar, baterija, sveća koja gori, hlađenje) koeficijent k je OBAVEZNO NEGATIVAN (k < 0)!',
      'Trenutak kada se rezervoar ili baterija potpuno isprazne je NULA funkcije (y = 0 ⇒ x₀ = −n / k)!',
      'U praktičnim zadacima promenljiva x obično ne može biti negativna (x ≥ 0), a kod pražnjenja važi 0 ≤ x ≤ x₀!',
      'Kod poređenja dve tarife: prvo nađi presek y₁ = y₂; levo od preseka jeftinija je ona sa MANJIM startom n, a desno ona sa MANJIM k!'
    ],
    visualTitle:'Četiri praktična scenarija linearne funkcije',
    visualLead:'Prevedi realnu situaciju pravo u y = kx + n:',
    cases:[
      {label:'Taksi / pretplata (k > 0)',rule:'n = fiksni start, k = cena po km/min.',example:'Start 250, 90 din/km ⇒ y = 90x + 250'},
      {label:'Pražnjenje (k < 0)',rule:'n = početna količina, k = −brzina isticanja.',example:'120 l, −15 l/min ⇒ V(t) = −15t + 120 (prazan u t = 8)'},
      {label:'Štednja / rast',rule:'n = početna ušteđevina, k = mesečni dodatak.',example:'2 000 din + 500/mes ⇒ S(m) = 500m + 2 000'},
      {label:'Poređenje dve tarife',rule:'Izjednači y₁ = y₂ da nađeš tačku jednakih troškova!',example:'400 + 5x = 100 + 11x ⇒ x = 50 (preko 50 jeftinija 1.!)'}
    ],
    strategy:[
      'Jasno zapiši šta je x (i u kojoj jedinici!) i šta je y (i u kojoj jedinici!).',
      'Proveri znak k: da li veličina RASTE (+) ili OPADA (−)?',
      'Ako zadatak pita „posle koliko minuta ostaje 0”, odmah reši y = 0 (nula funkcije!).',
      'Kod poređenja tarifa izračunaj presek x*, pa proveri za x* + 1 koja tarifa daje MANJI iznos!'
    ],
    checkTip:'Za x = 0 tvoja formula mora dati početnu vrednost iz teksta, a za x = 1 mora se promeniti tačno za k!',
    pitfall:'Učenici kod pražnjenja zaborave minus kod k (napišu V = 15t + 120 umesto −15t + 120), ili kod tarifa pomešaju koja je jeftinija iznad preseka!',
    wrongRight:[
      {wrong:'Rezervoar od 120 l prazni se 15 l/min ⇒ V(t) = 15t + 120.',right:'Količina vode OPADA ⇒ V(t) = −15t + 120 (prazan za t = 8 min)!',why:'Sa +15t voda bi rasla umesto da ističe!'},
      {wrong:'Za A: 400 + 5x i B: 100 + 11x, za 60 minuta je jeftinija B jer ima manji start.',right:'Za x = 60: A = 700 din, B = 760 din ⇒ preko 50 min jeftinija je tarifa A (manje k)!',why:'Na velikom broju jedinica pobeđuje tarifa sa MANJOM cenom po jedinici (k)!'}
    ],
    quickChecks:[
      {q:'Sveća dužine 24 cm skraćuje se 3 cm na sat. Napiši formulu dužine L(t) i posle koliko sati potpuno izgori.',a:'L(t) = −3t + 24; izgori kad je L = 0 ⇒ t = 8 sati.'},
      {q:'Start taksija je 220 din, a kilometar 80 din. Koliko košta vožnja od 5 km?',a:'y = 80 · 5 + 220 = 620 dinara.'}
    ],
    remember:'n = početna vrednost (x = 0), k = promena po 1 jedinici (+ rast, − opadanje); presek tarifa rešava k₁x + n₁ = k₂x + n₂!',
    examples:[
      {
        title:'Taksi tarifa (Osnovni)',
        statement:'Start taksija je 250 dinara, a svaki pređeni kilometar košta 90 dinara. Napiši funkciju cene y(x), izračunaj cenu za 8 km i koliko kilometara možeš preći za 1 150 dinara.',
        steps:[
          'Funkcija cene: y = 90x + 250 (n = 250, k = 90).',
          'Za x = 8 km: y(8) = 90 · 8 + 250 = 720 + 250 = 970 dinara.',
          'Za y = 1 150: 90x + 250 = 1 150 ⇒ 90x = 900 ⇒ x = 10 km.'
        ],
        answer:'y = 90x + 250;  970 din;  10 km.'
      },
      {
        title:'Pražnjenje rezervoara — opadajuća funkcija (Srednji)',
        statement:'U rezervoaru ima 120 litara vode, a kroz slavinu ističe 15 litara u minuti. Napiši funkciju V(t), odredi koliko vode ostaje posle 5 minuta i za koliko minuta je rezervoar prazan.',
        steps:[
          'Količina vode opada za 15 l/min: V(t) = −15t + 120 (0 ≤ t ≤ 8).',
          'Posle 5 minuta: V(5) = −15 · 5 + 120 = 45 litara.',
          'Rezervoar je prazan za V(t) = 0: −15t + 120 = 0 ⇒ t = 8 minuta.'
        ],
        answer:'V(t) = −15t + 120;  45 l;  8 minuta.'
      },
      {
        title:'Poređenje dve tarife (Napredni)',
        statement:'Mobilni paket A ima pretplatu 400 din i 5 din po minutu, a paket B pretplatu 100 din i 11 din po minutu. Za koji broj minuta oba paketa koštaju isto, i koji je povoljniji za 70 minuta?',
        steps:[
          'Funkcije troškova: y₁ = 5x + 400 i y₂ = 11x + 100.',
          'Jednake cene: 5x + 400 = 11x + 100 ⇒ 300 = 6x ⇒ x = 50 minuta (tada oba koštaju 650 din).',
          'Za x = 70 (> 50): A = 750 din, B = 870 din ⇒ povoljniji je paket A (ušteda 120 din)!'
        ],
        answer:'Isto koštaju za 50 min (650 din); za 70 min povoljniji je paket A.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Članarina u teretani ima jednokratni upis 1 000 din i mesečnu cenu 2 500 din. Napiši funkciju ukupnog troška T(m) i izračunaj trošak za 6 meseci.',hint:'T(m) = 2 500m + 1 000!',steps:['T(6) = 2 500 · 6 + 1 000 = 16 000 din.'],answer:'T(m) = 2 500m + 1 000;  16 000 din.'},
      {level:'basic',prompt:'Baterija telefona je na 100% i troši se 8% na sat. Napiši funkciju B(t) i izračunaj procenat baterije posle 7 sati.',hint:'B(t) = −8t + 100!',steps:['B(7) = 100 − 56 = 44%.'],answer:'B(t) = −8t + 100;  44%.'},
      {level:'medium',prompt:'Bazen ima 300 litara vode, a pumpa ubacuje 25 litara u minuti. Posle koliko minuta će u bazenu biti 800 litara?',hint:'25t + 300 = 800 ⇒ 25t = 500!',steps:['t = 500 : 25 = 20 minuta.'],answer:'Posle 20 minuta.'},
      {level:'medium',prompt:'Temperatura na nivou mora je 24°C i opada za 0,6°C na svakih 100 m visine (tj. 6°C po km). Napiši T(h) u km i odredi visinu na kojoj je 0°C.',hint:'T(h) = −6h + 24; reši −6h + 24 = 0!',steps:['−6h + 24 = 0 ⇒ h = 4 km (4 000 m).'],answer:'T(h) = −6h + 24;  0°C na 4 km.'},
      {level:'advanced',prompt:'Štamparija A naplaćuje pripremu 1 200 din + 40 din po majici, a štamparija B pripremu 400 din + 60 din po majici. Od kog broja majica je štamparija A povoljnija?',hint:'40x + 1 200 < 60x + 400 ⇒ 800 < 20x!',steps:['20x > 800 ⇒ x > 40 ⇒ od 41 majice (za 40 koštaju isto: 2 800 din).'],answer:'Od 41 majice (jednake za 40).'},
      {level:'advanced',prompt:'Automobil ima 48 litara goriva u rezervoaru i troši 6 litara na 100 km. Napiši funkciju preostalog goriva G(x) gde je x u kilometrima, i odredi maksimalan domet.',hint:'6 l na 100 km = 0,06 l/km ⇒ G(x) = −0,06x + 48!',steps:['−0,06x + 48 = 0 ⇒ x = 48 / 0,06 = 800 km.'],answer:'G(x) = −0,06x + 48;  domet 800 km.'}
    ]
  },

  /* ======================== 9. PRIPREMA ZA 1. PISMENI ZADATAK ======================== */
  'g8-priprema-pismeni-1':{
    richMode:true,
    svg:SVGS['g8-priprema-pismeni-1'],
    summary:'Kompletna priprema za 1. školski pismeni zadatak u 8. razredu: Sličnost, Talesova i Euklidove teoreme, odnos površina k², linearne jednačine, nejednačine i linearna funkcija y = kx + n!',
    realLife:'Prvi pismeni spaja dve najveće teme prvog polugodišta (geometriju sličnosti i algebru linearne funkcije) — upravo one koje nose najveći broj bodova i na Maloj maturi!',
    goals:[
      'Da bez greške primeniš Talesovu teoremu, stavove sličnosti (UU/SUS/SSS), Euklidove teoreme i odnos površina k²',
      'Da sigurno rešiš linearnu jednačinu i nejednačinu sa razlomcima i zapišeš interval rešenja',
      'Da kompletno ispitaš linearnu funkciju y = kx + n: grafik, nulu, znak, tok, paralelnu pravu i trougao sa osama'
    ],
    keyIdea:'Na 1. pismenom zadatku uvek te čekaju 2–3 zadatka iz Sličnosti (Tales/trapez/Euklid/k²) i 2–3 zadatka iz Linearnih jednačina, nejednačina i funkcije (grafik, nula, znak, paralelne prave, trougao sa osama)!',
    formula:'h² = p·q   |   P₁:P = k²   |   y = kx + n   |   x₀ = −n/k   |   p₁ ∥ p₂ ⇔ k₁ = k₂',
    keyFacts:[
      'Kod Talesa za paralelne odsečke uvek uzmi celu stranicu |AB| = |AM| + |MB|!',
      'Kod sličnosti: obim i stranice idu sa k, ali površina UVEK ide sa k² (i na planu 1 : R površina ide sa R²)!',
      'Kod nejednačina: deljenje negativnim OKREĆE znak; strogo = ( ), nestrogo = [ ]!',
      'Za linearnu funkciju: k > 0 raste, k < 0 opada, p₁ ∥ p₂ ⇔ k₁ = k₂, površina trougla sa osama P = |x₀|·|n|/2!'
    ],
    visualTitle:'Plan za sigurnu peticu na 1. pismenom',
    visualLead:'Četiri najčešća tipa zadataka koji dolaze na kontrolnom:',
    cases:[
      {label:'1. Tales i trapez',rule:'MN ∥ BC ⇒ |AM|:|AB| = |MN|:|BC|; trapez ⇒ △ABS ∼ △CDS (UU).',example:'|AM|=6, |MB|=3, |MN|=8 ⇒ |BC| = 12 cm'},
      {label:'2. Euklid i k²',rule:'h² = p·q, a² = c·p, b² = c·q; površine P₁:P = k².',example:'p = 4, q = 9 ⇒ h = 6;  k = 2/3 ⇒ P(△):P(trapez) = 4:5'},
      {label:'3. Jednačina / nejednačina',rule:'Pomnoži sa NZS, pazi na minus ispred razlomka i obrtanje znaka!',example:'(x+1)/3 − (x−2)/4 = 1 ⇒ x = 2'},
      {label:'4. Grafik y = kx + n',rule:'Nađi (0, n), (x₀, 0), znak, tok, paralelu i P = |x₀|·|n|/2!',example:'y = −2x + 6 ⇒ x₀ = 3, y > 0 za x < 3, P = 9'}
    ],
    strategy:[
      'Prvo reši zadatke u kojima si najsigurniji (npr. jednačina + analiza funkcije) da odmah osvojiš sigurne bodove.',
      'Kod svakog geometrijskog zadatka nacrtaj čistu skicu i upiši poznate brojeve pre pisanja proporcije.',
      'Uvek na kraju uradi brzu proveru: u jednačini zameni x; u Euklidu proveri p + q = c; kod prave proveri da obe tačke leže na y = kx + n!',
      'Obrati pažnju na merne jedinice (cm, m², ari) i na apsolutne vrednosti kod površine trougla sa osama!'
    ],
    checkTip:'Poslednjih 5 minuta časa obavezno proveri: znak minusa ispred razlomka, obrtanje znaka kod nejednačine i da li si za površinu kvadrirao k u k²!',
    pitfall:'Tri klasične zamke na 1. pismenom: 1) |AM|:|MB| umesto |AM|:|AB| za |MN|:|BC|; 2) zaboravljeno k² kod površine; 3) zaboravljeno obrtanje znaka u nejednačini!',
    wrongRight:[
      {wrong:'U △ABC (MN ∥ BC) ako je |AM|:|MB| = 2:1, onda je P(△AMN) : P(△ABC) = 2 : 3.',right:'|AM|:|AB| = 2:3 je k ⇒ odnos POVRŠINA je k² = 4 : 9 (a sa trapezom 4 : 5)!',why:'Odnos površina sličnih trouglova je UVEK kvadrat koeficijenta sličnosti!'},
      {wrong:'Prava y = −2x + 6 je pozitivna za x > 3.',right:'−2x + 6 > 0 ⇒ −2x > −6 ⇒ x < 3 (opadajuća funkcija je pozitivna LEVO od nule)!',why:'Deljenje sa −2 okreće znak nejednakosti!'}
    ],
    quickChecks:[
      {q:'Odsečci na hipotenuzi su p = 9 i q = 16. Koliki su h i a?',a:'h = √144 = 12; c = 25 ⇒ a = √225 = 15.'},
      {q:'Odredi paralelu pravoj y = 3x − 2 kroz tačku A(1, 5).',a:'k = 3 ⇒ 5 = 3·1 + n ⇒ n = 2 ⇒ y = 3x + 2.'}
    ],
    remember:'Skica za geometriju, NZS za jednačine, okreni znak kod negativnog, i za y = kx + n uvek nađi (0, n), (x₀, 0) i P = |x₀|·|n|/2!',
    examples:[
      {
        title:'Geometrija za 1. pismeni: Euklid + odnos površina (Osnovni/Srednji)',
        statement:'a) Visina na hipotenuzu pravouglog trougla deli je na odsečke p = 4 cm i q = 9 cm. Izračunaj h i površinu P trougla.  b) Površina △ABC je 90 cm², a MN ∥ BC deli AB tako da je |AM| : |AB| = 2 : 3. Nađi P(MBCN).',
        steps:[
          'a) c = 4 + 9 = 13 cm;  h = √(4 · 9) = 6 cm;  P = (13 · 6) / 2 = 39 cm².',
          'b) k = 2/3 ⇒ k² = 4/9 ⇒ P(△AMN) = (4/9) · 90 = 40 cm² ⇒ P(MBCN) = 90 − 40 = 50 cm².'
        ],
        answer:'a) h = 6 cm, P = 39 cm²;  b) P(MBCN) = 50 cm².'
      },
      {
        title:'Jednačina i nejednačina sa razlomcima (Srednji)',
        statement:'a) Reši jednačinu: (2x − 1)/3 − (x + 1)/2 = 1.  b) Reši nejednačinu i zapiši interval: 5 − 2(x − 1) ≥ 13.',
        steps:[
          'a) Pomnožimo sa 6: 2(2x − 1) − 3(x + 1) = 6 ⇒ 4x − 2 − 3x − 3 = 6 ⇒ x = 11.',
          'b) 5 − 2x + 2 ≥ 13 ⇒ −2x ≥ 6 ⇒ x ≤ −3 ⇒ x ∈ (−∞, −3].'
        ],
        answer:'a) x = 11;  b) x ∈ (−∞, −3].'
      },
      {
        title:'Kompletna analiza linearne funkcije i paralelna prava (Napredni)',
        statement:'Data je prava p: 2x + y − 6 = 0. a) Odredi k, n, nulu, znak i površinu trougla sa osama.  b) Odredi pravu q ∥ p koja prolazi kroz A(−1, 5).',
        steps:[
          'a) Eksplicitni oblik: y = −2x + 6 ⇒ k = −2 (opadajuća), n = 6, Oy: (0, 6).',
          'a) Nula: −2x + 6 = 0 ⇒ x₀ = 3, Ox: (3, 0); y > 0 za x < 3, y < 0 za x > 3; P = (3 · 6)/2 = 9.',
          'b) q ∥ p ⇒ k = −2; za A(−1, 5): 5 = (−2)(−1) + n ⇒ 5 = 2 + n ⇒ n = 3 ⇒ y = −2x + 3.'
        ],
        answer:'a) y = −2x + 6, x₀ = 3, y > 0 za x < 3, P = 9;  b) y = −2x + 3.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'U △ABC je MN ∥ BC, |AM| = 6 cm, |MB| = 4 cm i |MN| = 9 cm. Izračunaj |BC|.',hint:'|AB| = 10 cm ⇒ 6 : 10 = 9 : |BC|!',steps:['|BC| = (10 · 9) / 6 = 15 cm.'],answer:'|BC| = 15 cm.'},
      {level:'basic',prompt:'Reši jednačinu: (x + 2)/4 − (x − 1)/6 = 1.',hint:'Pomnoži sa NZS(4, 6) = 12: 3(x + 2) − 2(x − 1) = 12!',steps:['3x + 6 − 2x + 2 = 12 ⇒ x = 4.'],answer:'x = 4.'},
      {level:'medium',prompt:'Visina na hipotenuzu pravouglog trougla je h = 12 cm, a odsečak p = 9 cm. Izračunaj q, c i katetu a.',hint:'q = 144 / 9 = 16 cm; c = 25; a = √(25·9)!',steps:['q = 16 cm, c = 25 cm, a = 15 cm.'],answer:'q = 16 cm,  c = 25 cm,  a = 15 cm.'},
      {level:'medium',prompt:'Reši dvojnu nejednačinu −1 < 2x − 3 ≤ 5 i napiši sva cela rešenja.',hint:'Dodaj 3 ⇒ 2 < 2x ≤ 8 ⇒ podeli sa 2!',steps:['1 < x ≤ 4 ⇒ x ∈ (1, 4]; celi brojevi: {2, 3, 4}.'],answer:'x ∈ (1, 4]; celi: 2, 3, 4.'},
      {level:'advanced',prompt:'Odredi linearnu funkciju kroz A(−2, −7) i B(3, 8), njenu nulu i površinu trougla koji gradi sa osama.',hint:'k = 15 / 5 = 3; n = −1 ⇒ y = 3x − 1 ⇒ x₀ = 1/3!',steps:['k = (8 − (−7))/(3 − (−2)) = 3; n = −1 ⇒ y = 3x − 1.','x₀ = 1/3, n = −1 ⇒ P = ((1/3) · 1) / 2 = 1/6.'],answer:'y = 3x − 1;  x₀ = 1/3;  P = 1/6.'},
      {level:'advanced',prompt:'Za koje vrednosti parametra m je funkcija y = (3m − 9)x + 4 opadajuća, a za koje je paralelna pravoj 6x − 2y + 1 = 0?',hint:'Opadajuća: 3m − 9 < 0; druga prava je y = 3x + 0,5 ⇒ k₂ = 3!',steps:['Opadajuća za m < 3.','Paralelna za 3m − 9 = 3 ⇒ 3m = 12 ⇒ m = 4.'],answer:'Opadajuća za m < 3; paralelna za m = 4.'}
    ]
  }
});

const items=[
  ['g8-linearne-jednacine',null,L('Linearne jednačine sa jednom nepoznatom i diskusija','Линеарне једначине са једном непознатом и дискусија')],
  ['g8-linearne-nejednacine',null,L('Linearne nejednačine i intervali na brojevnoj pravoj','Линеарне неједначине и интервали на бројевној правој')],
  ['g8-tekstualni-zadaci-jednacine',null,L('Tekstualni zadaci sa linearnim jednačinama','Текстуални задаци са линеарним једначинама')],
  ['g8-pojam-funkcije',null,L('Pojam funkcije, tabela i grafički prikaz','Појам функције, табела и графички приказ')],
  ['g8-linearna-funkcija',null,L('Linearna funkcija y = kx + n (koeficijent k i odsečak n)','Линеарна функција y = kx + n (коефицијент k и одсечак n)')],
  ['g8-grafik-nula-znak',null,L('Grafik linearne funkcije, nula i znak','График линеарне функције, нула и знак')],
  ['g8-tok-paralelne-prave',null,L('Tok funkcije i paralelne prave (k₁ = k₂)','Ток функције и паралелне праве (k₁ = k₂)')],
  ['g8-primena-linearne-funkcije',null,L('Primena linearne funkcije u praksi','Примена линеарне функције у пракси')],
  ['g8-priprema-pismeni-1',null,L('Priprema za 1. pismeni zadatak (Sličnost i Linearna funkcija)','Припрема за 1. писмени задатак (Сличност и Линеарна функција)'),'practice'],
  ['g8-test-linearne',null,L('Završni test — Linearne jednačine i funkcija','Завршни тест — Линеарне једначине и функција'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Linearne jednačine, nejednačine i funkcija (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Линеарне једначине, неједначине и функција (Група А и Група Б · 100 поена · А4 штампа).')
      : kind==='practice'
        ? L('Opširna priprema za 1. pismeni zadatak: 9 slajdova strategije, 3 rešena primera i 6 zadataka za svesku.','Опширна припрема за 1. писмени задатак: 9 слајдова стратегије, 3 решена примера и 6 задатака за свеску.')
        : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G8.registerAreaModule('linearne-funkcije',{items,lessons});
})();
