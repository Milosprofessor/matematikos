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
  'g8-jednacina-dve-nepoznate':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Grafičko rešavanje sistema = presek 2 prave':'Графичко решавање система = пресек 2 праве'}</text>
    <line x1="36" y1="196" x2="236" y2="196" stroke="var(--ppt-svg-muted)" stroke-width="1.6"/>
    <line x1="88" y1="62" x2="88" y2="244" stroke="var(--ppt-svg-muted)" stroke-width="1.6"/>
    <line x1="68" y1="86" x2="218" y2="236" stroke="#5528c9" stroke-width="2.8"/>
    <line x1="68" y1="236" x2="218" y2="86" stroke="#0d6e7a" stroke-width="2.8"/>
    <circle cx="143" cy="161" r="6" fill="#e11d48"/>
    <text x="164" y="152" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">S(3, 2)</text>
    <text x="228" y="210" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-ink)">x</text>
    <text x="96" y="74" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-ink)">y</text>
    <rect x="252" y="58" width="206" height="184" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="355" y="86" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">x + y = 5</text>
    <text x="355" y="112" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">x − y = 1</text>
    <line x1="274" y1="128" x2="436" y2="128" stroke="var(--ppt-svg-border)" stroke-width="1.4"/>
    <text x="355" y="154" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-ink)">y = −x + 5  |  y = x − 1</text>
    <text x="355" y="186" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#e11d48">${s==='latn'?'Presek: S(3, 2)':'Пресек: S(3, 2)'}</text>
    <text x="355" y="216" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">3+2=5 ✓  |  3−2=1 ✓</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Par (x, y) je rešenje ako zadovoljava OBE jednačine!':'Пар (x, y) је решење ако задовољава ОБЕ једначине!'}</text>
  `,'Grafičko rešavanje sistema'),

  'g8-metoda-zamene':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Metoda zamene u 3 jasna koraka':'Метода замене у 3 јасна корака'}</text>
    <rect x="26" y="58" width="134" height="176" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="93" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'1. IZRAZI':'1. ИЗРАЗИ'}</text>
    <text x="93" y="116" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">x − 2y = 1</text>
    <text x="93" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">x = 2y + 1</text>
    <text x="93" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Biraj koef. 1 ili −1':'Бирај коеф. 1 или −1'}</text>
    <rect x="173" y="58" width="134" height="176" rx="14" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="240" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'2. ZAMENI':'2. ЗАМЕНИ'}</text>
    <text x="240" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-ink)">3(2y+1)+4y = 13</text>
    <text x="240" y="146" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">10y = 10</text>
    <text x="240" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">y = 1</text>
    <text x="240" y="212" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'UVEK u DRUGU!':'УВЕК у ДРУГУ!'}</text>
    <rect x="320" y="58" width="134" height="176" rx="14" fill="rgba(5,150,105,0.09)" stroke="#059669" stroke-width="1.8"/>
    <text x="387" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'3. VRATI':'3. ВРАТИ'}</text>
    <text x="387" y="116" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">x = 2·1 + 1</text>
    <text x="387" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#059669">x = 3</text>
    <text x="387" y="186" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">(x, y) = (3, 1)</text>
    <text x="387" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="#059669">9 + 4 = 13 ✓</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Stavi zagrade pri zameni i proveri par u OBE početne jednačine!':'Стави заграде при замени и провери пар у ОБЕ почетне једначине!'}</text>
  `,'Metoda zamene'),

  'g8-metoda-suprotnih':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Metoda suprotnih koeficijenata':'Метода супротних коефицијената'}</text>
    <rect x="34" y="58" width="196" height="176" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="132" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'PRIPREMA (×3 drugu)':'ПРИПРЕМА (×3 другу)'}</text>
    <text x="132" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">2x + 3y = 12</text>
    <text x="132" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#e11d48">12x − 3y = 30</text>
    <line x1="54" y1="164" x2="210" y2="164" stroke="var(--ppt-svg-ink)" stroke-width="1.8"/>
    <text x="132" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#059669">14x + 0 = 42</text>
    <text x="132" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">⇒ x = 3</text>
    <rect x="250" y="58" width="196" height="176" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="348" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'ZLATNO PRAVILO':'ЗЛАТНО ПРАВИЛО'}</text>
    <text x="348" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">+3y i −3y → 0!</text>
    <text x="348" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-ink)">2·3 + 3y = 12 ⇒ y = 2</text>
    <text x="348" y="186" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#059669">(x, y) = (3, 2)</text>
    <text x="348" y="218" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Pomnoži SVAKI član!':'Помножи СВАКИ члан!'}</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Sabiranjem jednačina suprotni koeficijenti se odmah potiru!':'Сабирањем једначина супротни коефицијенти се одмах потиру!'}</text>
  `,'Metoda suprotnih koeficijenata'),

  'g8-slozeni-sistemi':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Složeni sistemi: prvo sredi u ax + by = c':'Сложени системи: прво среди у ax + by = c'}</text>
    <rect x="34" y="60" width="194" height="172" rx="14" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="131" y="88" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'ZADAT SISTEM':'ЗАДАТ СИСТЕМ'}</text>
    <text x="131" y="126" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">x/2 + y/3 = 5  (·6)</text>
    <text x="131" y="162" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">x/4 − y/6 = 1/2 (·12)</text>
    <text x="131" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Pomnoži svaku sa NZS!':'Помножи сваку са НЗС!'}</text>
    <text x="240" y="152" text-anchor="middle" font-family="Manrope,sans-serif" font-size="22" font-weight="800" fill="#5528c9">⇒</text>
    <rect x="252" y="60" width="194" height="172" rx="14" fill="rgba(5,150,105,0.09)" stroke="#059669" stroke-width="1.8"/>
    <text x="349" y="88" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'KANONSKI OBLIK':'КАНОНСКИ ОБЛИК'}</text>
    <text x="349" y="126" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">3x + 2y = 30</text>
    <text x="349" y="158" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">3x − 2y = 6</text>
    <text x="349" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">6x = 36 ⇒ (6, 6)</text>
    <text x="349" y="218" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#0d6e7a">3+2=5 ✓ | 1,5−1=0,5 ✓</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Prvo se oslobodi razlomaka i zagrada, pa tek onda rešavaj sistem!':'Прво се ослободи разломака и заграда, па тек онда решавај систем!'}</text>
  `,'Složeni sistemi sa zagradama i razlomcima'),

  'g8-diskusija-sistema':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Diskusija broja rešenja sistema (3 slučaja)':'Дискусија броја решења система (3 случаја)'}</text>
    <rect x="24" y="56" width="136" height="174" rx="14" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.8"/>
    <text x="92" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'1 REŠENJE':'1 РЕШЕЊЕ'}</text>
    <line x1="56" y1="146" x2="128" y2="96" stroke="#059669" stroke-width="2.4"/>
    <line x1="56" y1="100" x2="128" y2="146" stroke="#5528c9" stroke-width="2.4"/>
    <circle cx="92" cy="122" r="4" fill="#e11d48"/>
    <text x="92" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="var(--ppt-svg-ink)">a₁/a₂ ≠ b₁/b₂</text>
    <text x="92" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Prave se seku':'Праве се секу'}</text>
    <rect x="172" y="56" width="136" height="174" rx="14" fill="rgba(225,29,72,0.10)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="240" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'0 REŠENJA (∅)':'0 РЕШЕЊА (∅)'}</text>
    <line x1="204" y1="142" x2="276" y2="98" stroke="#e11d48" stroke-width="2.4"/>
    <line x1="204" y1="156" x2="276" y2="112" stroke="#5528c9" stroke-width="2.4"/>
    <text x="240" y="180" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.8" font-weight="800" fill="var(--ppt-svg-ink)">a₁/a₂ = b₁/b₂ ≠ c₁/c₂</text>
    <text x="240" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#e11d48">${s==='latn'?'Paralelne (0=5)':'Паралелне (0=5)'}</text>
    <rect x="320" y="56" width="136" height="174" rx="14" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="388" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'∞ REŠENJA':'∞ РЕШЕЊА'}</text>
    <line x1="352" y1="148" x2="424" y2="100" stroke="#5528c9" stroke-width="4.5"/>
    <text x="388" y="180" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.8" font-weight="800" fill="var(--ppt-svg-ink)">a₁/a₂ = b₁/b₂ = c₁/c₂</text>
    <text x="388" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#5528c9">${s==='latn'?'Poklapaju se (0=0)':'Поклапају се (0=0)'}</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Uporedi odnose a₁/a₂, b₁/b₂ i c₁/c₂ da odmah znaš broj rešenja!':'Упореди односе a₁/a₂, b₁/b₂ и c₁/c₂ да одмах знаш број решења!'}</text>
  `,'Diskusija broja rešenja sistema'),

  'g8-primena-sistema':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Primena sistema: 2 nepoznate = 2 jednačine':'Примена система: 2 непознате = 2 једначине'}</text>
    <rect x="30" y="58" width="200" height="84" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="130" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'KUPOVINA / ULAZNICE':'КУПОВИНА / УЛАЗНИЦЕ'}</text>
    <text x="130" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-ink)">3x + 2y = 410 | 2x + 5y = 420</text>
    <text x="130" y="130" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">⇒ x = 110, y = 40 ${s==='latn'?'din':'дин'}</text>
    <rect x="250" y="58" width="200" height="84" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="350" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'DVOCIFRENI BROJEVI':'ДВОЦИФРЕНИ БРОЈЕВИ'}</text>
    <text x="350" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-ink)">x̄ȳ = 10x + y  |  ȳx̄ = 10y + x</text>
    <text x="350" y="130" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">x+y=11, y−x=3 ⇒ 47</text>
    <rect x="30" y="160" width="200" height="84" rx="14" fill="rgba(5,150,105,0.09)" stroke="#059669" stroke-width="1.8"/>
    <text x="130" y="184" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'ČAMAC I REKA':'ЧАМАЦ И РЕКА'}</text>
    <text x="130" y="210" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-ink)">v + r = 22  |  v − r = 14</text>
    <text x="130" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">⇒ v = 18, r = 4 km/h</text>
    <rect x="250" y="160" width="200" height="84" rx="14" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="350" y="184" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'TOČKOVI / NOGE':'ТОЧКОВИ / НОГЕ'}</text>
    <text x="350" y="210" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-ink)">x + y = 20  |  2x + 4y = 56</text>
    <text x="350" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#e11d48">⇒ x = 12, y = 8</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Dve nepoznate (x, y) uvek traže DVE jednačine iz teksta!':'Две непознате (x, y) увек траже ДВЕ једначине из текста!'}</text>
  `,'Primena sistema linearnih jednačina'),

  'g8-priprema-pismeni-2':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'2. pismeni zadatak (8. razred) — Mapa gradiva':'2. писмени задатак (8. разред) — Мапа градива'}</text>
    <rect x="28" y="58" width="204" height="176" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="130" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'1. LINEARNA FUNKCIJA':'1. ЛИНЕАРНА ФУНКЦИЈА'}</text>
    <text x="130" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">y = kx + n  |  x₀ = −n/k</text>
    <text x="130" y="144" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="#059669">p₁ ∥ p₂ ⇔ k₁ = k₂</text>
    <text x="130" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="#e11d48">P = |x₀|·|n| / 2</text>
    <text x="130" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Grafik, znak i tok':'График, знак и ток'}</text>
    <rect x="248" y="58" width="204" height="176" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="350" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'2. SISTEMI JEDNAČINA':'2. СИСТЕМИ ЈЕДНАЧИНА'}</text>
    <text x="350" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-ink)">${s==='latn'?'Zamena &amp; Suprotni':'Замена &amp; Супротни'}</text>
    <text x="350" y="144" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="#5528c9">${s==='latn'?'Zagrade i razlomci':'Заграде и разломци'}</text>
    <text x="350" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="#e11d48">a₁/a₂ , b₁/b₂ , c₁/c₂</text>
    <text x="350" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">${s==='latn'?'Tekstualni problemi':'Текстуални проблеми'}</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Reši 3 primera + 6 zadataka i proveri rešenje u OBE jednačine!':'Реши 3 примера + 6 задатака и провери решење у ОБЕ једначине!'}</text>
  `,'Priprema za 2. pismeni zadatak')
};

R({
  /* ======================== 1. LINEARNA JEDNAČINA SA DVE NEPOZNATE I GRAFIČKO ======================== */
  'g8-jednacina-dve-nepoznate':{
    richMode:true,
    svg:SVGS['g8-jednacina-dve-nepoznate'],
    summary:'Linearna jednačina sa dve nepoznate ax + by = c ima beskonačno mnogo rešenja — sva ona čine jednu pravu u koordinatnoj ravni; rešenje SISTEMA dve jednačine je tačka preseka tih dveju pravih!',
    realLife:'Kada dva telefonska paketa ili dva plana štednje nacrtamo na istom grafiku, tačka u kojoj se dve prave seku pokazuje tačan trenutak kada su oba uslova istovremeno ispunjena!',
    goals:[
      'Da proveriš da li je uređeni par (x, y) rešenje linearne jednačine ili sistema dve jednačine',
      'Da iz jednačine ax + by = c izraziš y preko x (ili x preko y) i pronađeš parove rešenja',
      'Da rešiš sistem grafički tako što nacrtaš obe prave i očitaš koordinate njihove presečne tačke S(x, y)'
    ],
    keyIdea:'Uređeni par (x₀, y₀) je rešenje sistema ako i samo ako zadovoljava PRVU i DRUGU jednačinu ISTOVREMENO! Grafički: nacrtaj obe prave (svaku pomoću 2 tačke) i očitaj presek S(x₀, y₀), pa OBAVEZNO proveri u obe jednačine!',
    formula:'ax + by = c   |   Rešenje sistema = presek pravih S(x₀, y₀)   |   (x₀, y₀) zadovoljava OBE jednačine',
    keyFacts:[
      'Uređeni par znači da je REDOSLED BITAN: (3, 2) znači x = 3, y = 2 — potpuno je različito od (2, 3)!',
      'Jedna linearna jednačina sa dve nepoznate (npr. x + y = 5) ima BESKONAČNO mnogo rešenja: (0, 5), (1, 4), (3, 2)...',
      'Grafička metoda je odlična za vizuelno razumevanje, ali kod razlomaka (npr. x = 7/11) precizno rešenje daju algebarske metode!',
      'Ako su nacrtane prave paralelne (k₁ = k₂, n₁ ≠ n₂), sistem NEMA rešenja; ako se poklapaju, ima BESKONAČNO mnogo rešenja.'
    ],
    visualTitle:'Tri koraka grafičkog rešavanja sistema',
    visualLead:'Svaki grafički zadatak radi se po istom receptu:',
    cases:[
      {label:'1. Prevedi u y = kx + n',rule:'Iz obe jednačine izrazi y samog na levoj strani.',example:'x + y = 5 ⇒ y = −x + 5;  x − y = 1 ⇒ y = x − 1'},
      {label:'2. Tabela po 2 tačke',rule:'Za svaku pravu izaberi 2 laka x (npr. 0 i 2) i nacrtaj je!',example:'y = −x + 5: (0, 5), (5, 0);  y = x − 1: (0, −1), (1, 0)'},
      {label:'3. Očitaj presek S',rule:'Nađi tačku gde se prave seku: S(x₀, y₀).',example:'Prave se seku u S(3, 2)'},
      {label:'4. Algebarska provera',rule:'Uvrsti x₀ i y₀ u OBE početne jednačine!',example:'3 + 2 = 5 ✓ i 3 − 2 = 1 ✓ ⇒ tačno!'}
    ],
    strategy:[
      'Pri proveri da li je par (x, y) rešenje sistema uvek proveri OBE jednačine — ako radi samo u prvoj, NIJE rešenje sistema!',
      'Za crtanje pravih koristi lenjir i kvadratiće u svesci kako bi presek S bio kristalno precizan.',
      'Kada je k razlomak (npr. y = (1/2)x + 1), za tabelu biraj parne vrednosti x (0, 2, 4) da dobiješ cele koordinate!',
      'Uvek na kraju napiši odgovor kao uređeni par: (x, y) = (3, 2).'
    ],
    checkTip:'Provera rešenja sistema traje 5 sekundi: ubaci x i y u obe početne jednačine — ako obe daju tačnu jednakost, rešenje je 100% nepogrešivo!',
    pitfall:'Učenici provere par (x, y) samo u prvoj jednačini, ili zamene redosled koordinata (napišu (2, 3) umesto (3, 2))!',
    wrongRight:[
      {wrong:'Par (4, 1) je rešenje sistema x + y = 5 i x − y = 1 jer je 4 + 1 = 5.',right:'U drugoj je 4 − 1 = 3 ≠ 1 ⇒ (4, 1) NIJE rešenje sistema! Rešenje je (3, 2).',why:'Rešenje sistema mora zadovoljiti OBE jednačine istovremeno!'},
      {wrong:'Ako je x = 2 i y = 5, rešenje je (5, 2).',right:'U uređenom paru x je UVEK na prvom, a y na drugom mestu: (2, 5)!',why:'Abecedni red: (x, y)!'}
    ],
    quickChecks:[
      {q:'Da li je par (2, 3) rešenje sistema 2x + y = 7 i y − x = 1?',a:'2·2 + 3 = 7 ✓ i 3 − 2 = 1 ✓ ⇒ DA!'},
      {q:'Izrazi y preko x iz jednačine 3x + y = 8.',a:'y = −3x + 8.'}
    ],
    remember:'Uređeni par (x, y) mora zadovoljiti OBE jednačine! Grafičko rešenje sistema je presek dve prave S(x₀, y₀)!',
    examples:[
      {
        title:'Provera rešenja i izražavanje nepoznate (Osnovni)',
        statement:'a) Proveri koji od parova (2, 3) i (3, 1) je rešenje sistema 2x + y = 7 i x − y = −1.  b) Iz jednačine 4x − 2y = 10 izrazi y preko x.',
        steps:[
          'a) Za (2, 3): 2·2 + 3 = 7 ✓ i 2 − 3 = −1 ✓ ⇒ (2, 3) JESTE rešenje!',
          'a) Za (3, 1): 2·3 + 1 = 7 ✓, ali 3 − 1 = 2 ≠ −1 ✗ ⇒ (3, 1) NIJE rešenje.',
          'b) 4x − 10 = 2y ⇒ y = 2x − 5.'
        ],
        answer:'a) (2, 3);  b) y = 2x − 5.'
      },
      {
        title:'Grafičko rešavanje sistema (Srednji)',
        statement:'Reši grafički sistem: x + y = 5 i x − y = 1.',
        steps:[
          'Prevedemo u eksplicitni oblik: y = −x + 5 i y = x − 1.',
          'Prva prava prolazi kroz (0, 5) i (5, 0); druga kroz (0, −1) i (1, 0).',
          'Prave se seku u tački S(3, 2). Provera: 3 + 2 = 5 ✓ i 3 − 2 = 1 ✓.'
        ],
        answer:'(x, y) = (3, 2).'
      },
      {
        title:'Grafičko rešavanje i površina trougla sa x-osom (Napredni)',
        statement:'Nađi grafički presek pravih y = x + 1 i y = −x + 5, a zatim izračunaj površinu trougla koji ove dve prave grade sa x-osom.',
        steps:[
          'Presek: x + 1 = −x + 5 ⇒ 2x = 4 ⇒ x = 2, y = 3 ⇒ S(2, 3) (visina trougla na x-osu je h = 3!).',
          'Preseci sa x-osom: A(−1, 0) i B(5, 0) ⇒ dužina osnovice |AB| = 5 − (−1) = 6.',
          'Površina: P = (|AB| · h) / 2 = (6 · 3) / 2 = 9.'
        ],
        answer:'S(2, 3);  P = 9.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Proveri da li je par (4, −1) rešenje sistema: x + 2y = 2 i 2x − y = 9.',hint:'Zameni x = 4, y = −1 u OBE jednačine!',steps:['4 + 2(−1) = 2 ✓;  2·4 − (−1) = 8 + 1 = 9 ✓ ⇒ DA!'],answer:'Da, (4, −1) je rešenje sistema.'},
      {level:'basic',prompt:'Iz jednačine 3x + y = 12 izrazi y preko x i napiši tri celobrojna rešenja.',hint:'y = 12 − 3x; izaberi x = 0, 1, 2.',steps:['y = −3x + 12 ⇒ npr. (0, 12), (1, 9), (2, 6).'],answer:'y = −3x + 12; npr. (0, 12), (1, 9), (2, 6).'},
      {level:'medium',prompt:'Reši grafički sistem: y = 2x − 1 i y = −x + 5.',hint:'Nacrtaj obe prave i proveri presek u obe jednačine!',steps:['2x − 1 = −x + 5 ⇒ 3x = 6 ⇒ x = 2, y = 3 ⇒ S(2, 3).'],answer:'(x, y) = (2, 3).'},
      {level:'medium',prompt:'Odredi parametar a tako da par (3, −2) bude rešenje jednačine ax + 5y = 2.',hint:'Zameni x = 3 i y = −2!',steps:['3a + 5(−2) = 2 ⇒ 3a − 10 = 2 ⇒ 3a = 12 ⇒ a = 4.'],answer:'a = 4.'},
      {level:'advanced',prompt:'Reši grafički sistem 2x + y = 7 i y = x + 1, pa proveri rešenje u obe jednačine.',hint:'y = −2x + 7 i y = x + 1!',steps:['−2x + 7 = x + 1 ⇒ 3x = 6 ⇒ x = 2, y = 3 ⇒ S(2, 3).'],answer:'(x, y) = (2, 3).'},
      {level:'advanced',prompt:'Nađi presek pravih y = 2x − 4 i y = −x + 5 i površinu trougla koji ove prave grade sa y-osom.',hint:'Presek S(3, 2) ⇒ visina na y-osu je x = 3; preseci sa Oy su (0, −4) i (0, 5) ⇒ osnovica 9!',steps:['2x − 4 = −x + 5 ⇒ x = 3, y = 2 ⇒ S(3, 2).','Osnovica na y-osi: 5 − (−4) = 9; visina = 3 ⇒ P = (9 · 3) / 2 = 13,5.'],answer:'S(3, 2);  P = 13,5.'}
    ]
  },

  /* ======================== 2. METODA ZAMENE ======================== */
  'g8-metoda-zamene':{
    richMode:true,
    svg:SVGS['g8-metoda-zamene'],
    summary:'Kod metode zamene iz jedne jednačine izraziš nepoznatu koja ima koeficijent 1 ili −1, zameniš taj izraz (u zagradama!) u DRUGU jednačinu i dobiješ običnu jednačinu sa jednom nepoznatom!',
    realLife:'Metoda zamene je upravo način na koji računar ili tabela u Excelu izračunava zavisne promenljive: iz jedne formule izrazimo y, ubacimo u drugu i rešimo bez crtanja!',
    goals:[
      'Da prepoznaš koju nepoznatu je najlakše izraziti (onu uz koju stoji koeficijent 1 ili −1)',
      'Da bez greške zameniš izraz u DRUGU jednačinu (obavezno u zagradama!)',
      'Da izračunaš obe nepoznate (x i y) i izvršiš brzu proveru u obe početne jednačine'
    ],
    keyIdea:'Tri koraka metode zamene: 1) IZRAZI jednu nepoznatu iz jednostavnije jednačine; 2) ZAMENI taj izraz u DRUGU jednačinu (uvek sa zagradama!); 3) VRATI dobijeni broj u korak 1 da nađeš drugu nepoznatu!',
    formula:'1) x = ... (iz I)   |   2) zameni u II ⇒ nađi y   |   3) vrati u I ⇒ nađi x   |   Provera u I i II!',
    keyFacts:[
      'Uvek traži „golu” promenljivu (x, −x, y ili −y) — tako potpuno izbegavaš razlomke u zameni!',
      'NIKADA ne menjaj izraz nazad u ISTU jednačinu iz koje si ga dobio (dobićeš beskorisno 0 = 0)!',
      'Kod zamene uvek piši ZAGRADE oko ubačenog izraza: npr. 3(2y + 1) ili −2(3x − 4)!',
      'Ako je jedna jednačina već napisana kao y = 2x − 1, metoda zamene je najbrži mogući izbor!'
    ],
    visualTitle:'Četiri situacije u metodi zamene',
    visualLead:'Izaberi najpametniju promenljivu za izražavanje:',
    cases:[
      {label:'Već izraženo (y = ...)',rule:'Odmah zameni u drugu jednačinu!',example:'y = 2x − 1, 3x + y = 14 ⇒ 5x = 15 ⇒ (3, 5)'},
      {label:'Koeficijent +1 (x − 2y = 1)',rule:'Prebaci −2y desno: x = 2y + 1!',example:'3(2y + 1) + 4y = 13 ⇒ y = 1, x = 3'},
      {label:'Koeficijent −1 (2x − y = 5)',rule:'Prebaci −y desno, 5 levo: y = 2x − 5!',example:'5x + 3(2x − 5) = 18 ⇒ 11x = 33 ⇒ (3, 1)'},
      {label:'Minus ispred zagrade!',rule:'Kod −2y zameni kao −2(izraz) i promeni OBA znaka!',example:'−2(x − 3) = −2x + 6 (pazi na +6!)'}
    ],
    strategy:[
      'Pre nego što kreneš, skeniraj sva 4 koeficijenta uz x i y i zaokruži onaj koji je +1 ili −1!',
      'Izraženu formulu (npr. x = 2y + 1) uokviri — na kraju ćeš u nju vratiti dobijeni broj za 2 sekunde!',
      'Pazi na znak minus ispred zagrade kada ubacuješ izraz u drugu jednačinu.',
      'Rešenje uvek zapiši kao uređeni par (x, y) i proveri u OBE početne jednačine!'
    ],
    checkTip:'Ako si dobio y = 1 i x = 3, zameni ih u ONU jednačinu u koju NISI vraćao na kraju — ako i ona drži, rešenje je sigurno tačno!',
    pitfall:'Najčešća greška je ubacivanje izraza nazad u ISTU jednačinu (dobije se 1 = 1) ili zaboravljanje zagrada pri množenju (3 · 2y + 1 umesto 3(2y + 1))!',
    wrongRight:[
      {wrong:'x = 2y + 1 ubacimo u 3x + 4y = 13 ⇒ 3 · 2y + 1 + 4y = 13.',right:'MORA zagrada oko celog izraza: 3(2y + 1) + 4y = 13 ⇒ 6y + 3 + 4y = 13 ⇒ y = 1!',why:'Broj 3 množi i 2y i +1!'},
      {wrong:'Iz 2x − y = 5 dobijamo y = 5 − 2x.',right:'−y = 5 − 2x ⇒ pomnoži sa (−1): y = 2x − 5!',why:'Ne zaboravi minus ispred y!'}
    ],
    quickChecks:[
      {q:'Reši metodom zamene: y = 3x − 2 i 2x + y = 13.',a:'2x + (3x − 2) = 13 ⇒ 5x = 15 ⇒ x = 3, y = 7.'},
      {q:'Iz jednačine 4x − y = 7 izrazi y preko x.',a:'y = 4x − 7.'}
    ],
    remember:'Biraj koeficijent 1 ili −1 → uokviri izraz → zameni u ZAGRADAMA u DRUGU jednačinu → vrati u okvir → proveri u obe!',
    examples:[
      {
        title:'Jednačina sa već izraženim y (Osnovni)',
        statement:'Reši metodom zamene sistem: y = 2x − 1 i 3x + y = 14.',
        steps:[
          'y je već izraženo: y = 2x − 1.',
          'Zamenimo u drugu: 3x + (2x − 1) = 14 ⇒ 5x = 15 ⇒ x = 3.',
          'Vratimo u prvu: y = 2 · 3 − 1 = 5. Provera: 3·3 + 5 = 14 ✓.'
        ],
        answer:'(x, y) = (3, 5).'
      },
      {
        title:'Izražavanje nepoznate sa koeficijentom +1 (Srednji)',
        statement:'Reši metodom zamene sistem: x − 2y = 1 i 3x + 4y = 13.',
        steps:[
          'Iz prve jednačine izrazimo x: x = 2y + 1.',
          'Zamenimo u drugu (u zagradama!): 3(2y + 1) + 4y = 13 ⇒ 6y + 3 + 4y = 13 ⇒ 10y = 10 ⇒ y = 1.',
          'Vratimo: x = 2 · 1 + 1 = 3. Provera: 3 − 2 = 1 ✓ i 9 + 4 = 13 ✓.'
        ],
        answer:'(x, y) = (3, 1).'
      },
      {
        title:'Koeficijent −1 i pazimo na znak (Napredni)',
        statement:'Reši metodom zamene sistem: 2x − y = 5 i 5x + 3y = 18.',
        steps:[
          'Iz prve jednačine izrazimo y: 2x − 5 = y (tj. y = 2x − 5).',
          'Zamenimo u drugu: 5x + 3(2x − 5) = 18 ⇒ 5x + 6x − 15 = 18 ⇒ 11x = 33 ⇒ x = 3.',
          'Vratimo: y = 2 · 3 − 5 = 1. Provera: 6 − 1 = 5 ✓ i 15 + 3 = 18 ✓.'
        ],
        answer:'(x, y) = (3, 1).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Reši metodom zamene: y = x + 3 i 2x + y = 12.',hint:'2x + (x + 3) = 12 ⇒ 3x = 9!',steps:['3x = 9 ⇒ x = 3, y = 6.'],answer:'(3, 6).'},
      {level:'basic',prompt:'Reši metodom zamene: x = 2y − 3 i 3x − y = 11.',hint:'3(2y − 3) − y = 11 ⇒ 5y = 20!',steps:['6y − 9 − y = 11 ⇒ 5y = 20 ⇒ y = 4, x = 5.'],answer:'(5, 4).'},
      {level:'medium',prompt:'Reši metodom zamene: x + 3y = 11 i 2x − 5y = 0.',hint:'x = 11 − 3y ⇒ 2(11 − 3y) − 5y = 0!',steps:['22 − 6y − 5y = 0 ⇒ 11y = 22 ⇒ y = 2, x = 5.'],answer:'(5, 2).'},
      {level:'medium',prompt:'Reši metodom zamene: 3x − y = 7 i 4x + 2y = 16.',hint:'y = 3x − 7 ⇒ 4x + 2(3x − 7) = 16!',steps:['10x − 14 = 16 ⇒ 10x = 30 ⇒ x = 3, y = 2.'],answer:'(3, 2).'},
      {level:'advanced',prompt:'Reši metodom zamene: 2x + y = 1 i 3x − 2y = 12.',hint:'y = 1 − 2x ⇒ 3x − 2(1 − 2x) = 12 (pazi na +4x)!',steps:['3x − 2 + 4x = 12 ⇒ 7x = 14 ⇒ x = 2, y = −3.'],answer:'(2, −3).'},
      {level:'advanced',prompt:'Reši metodom zamene: x − 4y = −11 i 5x + 3y = 14.',hint:'x = 4y − 11 ⇒ 5(4y − 11) + 3y = 14!',steps:['23y − 55 = 14 ⇒ 23y = 69 ⇒ y = 3, x = 1.'],answer:'(1, 3).'}
    ]
  },

  /* ======================== 3. METODA SUPROTNIH KOEFICIJENATA ======================== */
  'g8-metoda-suprotnih':{
    richMode:true,
    svg:SVGS['g8-metoda-suprotnih'],
    summary:'Kod metode suprotnih koeficijenata pomnožiš jednu ili obe jednačine pogodnim brojevima tako da uz jednu nepoznatu stoje suprotni brojevi (+k i −k), pa sabiranjem jednačina ta nepoznata nestaje!',
    realLife:'Kada nijedna nepoznata nema koeficijent 1 (npr. 3x + 4y = 18 i 2x + 5y = 19), metoda suprotnih koeficijenata (eliminacije) je daleko brža i čistija od zamene jer izbegava razlomke!',
    goals:[
      'Da prepoznaš kada je sistem već spreman za direktno sabiranje (npr. +2y i −2y)',
      'Da pomnožiš jednu ili obe jednačine tako da dobiješ suprotne koeficijente (koristeći NZS)',
      'Da izračunaš prvu nepoznatu sabiranjem, zatim vratiš u lakšu jednačinu i proveriš par (x, y)'
    ],
    keyIdea:'Cilj je dobiti +k i −k uz istu nepoznatu (npr. +6x i −6x ili +3y i −3y). Kada množiš jednačinu nekim brojem, OBAVEZNO pomnoži SVA TRI člana (i levo i desno od znaka „=”)!',
    formula:'I: a₁x + ky = c₁  +  II: a₂x − ky = c₂  ⇒  (a₁ + a₂)x = c₁ + c₂',
    keyFacts:[
      'Ako već postoje suprotni koeficijenti (npr. +2y i −2y), samo povuci crtu i odmah saberi!',
      'Ako su koeficijenti JEDNAKI (npr. +3x i +3x), pomnoži jednu jednačinu sa (−1), pa saberi (to je isto što i oduzimanje, ali bez greške sa znakovima!).',
      'Za parove poput 3x i 2x nađi NZS(3, 2) = 6 ⇒ prvu pomnoži sa 2, drugu sa (−3) da dobiješ +6x i −6x!',
      'Posle pronalaženja prve nepoznate, zameni je u NAJLAKŠU od početnih jednačina da nađeš drugu.'
    ],
    visualTitle:'Tri nivoa metode suprotnih koeficijenata',
    visualLead:'Prilagodi strategiju koeficijentima u sistemu:',
    cases:[
      {label:'1. Već suprotni',rule:'Odmah saberi levu sa levom, desnu sa desnom stranom!',example:'3x + 2y = 13 i 5x − 2y = 11 ⇒ 8x = 24 ⇒ x = 3, y = 2'},
      {label:'2. Množenje JEDNE',rule:'Ako je jedan koeficijent delilac drugog, množi samo jednu!',example:'2x + 3y = 12 i 4x − y = 10 (·3) ⇒ 14x = 42 ⇒ (3, 2)'},
      {label:'3. Množenje OBE (NZS)',rule:'Pomnoži prvu sa a₂, drugu sa −a₁ (ili koristi NZS)!',example:'3x + 4y = 18 (·2) i 2x + 5y = 19 (·−3) ⇒ −7y = −21 ⇒ (2, 3)'},
      {label:'4. Jednaki koeficijenti',rule:'Pomnoži jednu sa (−1) da postanu suprotni, pa saberi!',example:'3x + 2y = 14 i 3x − y = 5 (·−1) ⇒ 3y = 9 ⇒ y = 3, x = 8/3'}
    ],
    strategy:[
      'Pre množenja proveri obe nepoznate: uvek biraj da eliminišeš onu koja već ima suprotne znakove (+ i −) ili manji NZS!',
      'Piši znak množenja sa strane: „/ · (−3)” i odmah proveri sva tri broja u novom redu (posebno DESNU stranu!).',
      'Pravilo bez greške: radije pomnoži jednačinu sa (−1) i SABERI, nego da oduzimaš napamet — tako nestaju greške sa minusima!',
      'Uvek proveri dobijeni par (x, y) u OBE početne jednačine!'
    ],
    checkTip:'Pre sabiranja pogledaj samo kolonu koju eliminišeš: da li je zbir koeficijenata TAČNO 0? Ako nije, stani i proveri znak!',
    pitfall:'Najčešća greška je da učenik pomnoži levu stranu jednačine (x i y), a ZABORAVI da pomnoži broj sa desne strane znaka „=”!',
    wrongRight:[
      {wrong:'4x − y = 10 pomnoženo sa 3 je 12x − 3y = 10.',right:'Množi se i desna strana: 12x − 3y = 30!',why:'Jednakost ostaje tačna samo ako pomnožimo OBE strane istim brojem!'},
      {wrong:'3x + 2y = 13 i 3x − 5y = −8: sabiranjem se 3x potire.',right:'3x + 3x = 6x (NE 0)! Pomnoži drugu sa (−1) ⇒ −3x + 5y = 8, pa saberi: 7y = 21 ⇒ y = 3!',why:'Potiru se samo SUPROTNI koeficijenti (+3x i −3x)!'}
    ],
    quickChecks:[
      {q:'Saberi jednačine 4x + y = 11 i 2x − y = 7. Koliki je x?',a:'6x = 18 ⇒ x = 3 (i y = −1).'},
      {q:'Kojim brojevima treba pomnožiti 3x + 4y = 18 i 2x + 5y = 19 da eliminišemo x?',a:'Prvu sa 2, drugu sa −3 (dobijamo +6x i −6x).'}
    ],
    remember:'Nađi manji NZS → napravi suprotne koeficijente (+k i −k) → pomnoži SVA TRI člana → saberi → vrati i proveri!',
    examples:[
      {
        title:'Direktno sabiranje suprotnih koeficijenata (Osnovni)',
        statement:'Reši metodom suprotnih koeficijenata: 3x + 2y = 13 i 5x − 2y = 11.',
        steps:[
          'Koeficijenti uz y su već suprotni (+2 i −2) ⇒ odmah sabiramo jednačine!',
          '(3x + 5x) + (2y − 2y) = 13 + 11 ⇒ 8x = 24 ⇒ x = 3.',
          'Vratimo x = 3 u prvu: 3·3 + 2y = 13 ⇒ 2y = 4 ⇒ y = 2. Provera: 15 − 4 = 11 ✓.'
        ],
        answer:'(x, y) = (3, 2).'
      },
      {
        title:'Množenje jedne jednačine (Srednji)',
        statement:'Reši sistem: 2x + 3y = 12 i 4x − y = 10.',
        steps:[
          'Pomnožimo drugu jednačinu sa 3 da dobijemo −3y (suprotno od +3y): 12x − 3y = 30.',
          'Saberemo sa prvom: (2x + 12x) = 12 + 30 ⇒ 14x = 42 ⇒ x = 3.',
          'Vratimo u prvu: 2·3 + 3y = 12 ⇒ 3y = 6 ⇒ y = 2. Provera: 12 − 2 = 10 ✓.'
        ],
        answer:'(x, y) = (3, 2).'
      },
      {
        title:'Množenje obe jednačine pomoću NZS (Napredni)',
        statement:'Reši sistem: 3x + 4y = 18 i 2x + 5y = 19.',
        steps:[
          'Eliminišimo x (NZS(3, 2) = 6): prvu pomnožimo sa 2, a drugu sa (−3).',
          'Dobijamo: 6x + 8y = 36 i −6x − 15y = −57.',
          'Sabiranjem: −7y = −21 ⇒ y = 3. Vratimo u prvu: 3x + 12 = 18 ⇒ x = 2 (provera: 4 + 15 = 19 ✓).'
        ],
        answer:'(x, y) = (2, 3).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Reši sistem: 2x + 3y = 12 i 5x − 3y = 9.',hint:'Odmah saberi: 7x = 21!',steps:['7x = 21 ⇒ x = 3 ⇒ 6 + 3y = 12 ⇒ y = 2.'],answer:'(3, 2).'},
      {level:'basic',prompt:'Reši sistem: 4x + y = 13 i 3x − y = 8.',hint:'Sabiranjem: 7x = 21!',steps:['7x = 21 ⇒ x = 3 ⇒ 12 + y = 13 ⇒ y = 1.'],answer:'(3, 1).'},
      {level:'medium',prompt:'Reši sistem: 3x + 2y = 16 i 5x − y = 18.',hint:'Pomnoži drugu sa 2: 10x − 2y = 36!',steps:['13x = 52 ⇒ x = 4 ⇒ 20 − y = 18 ⇒ y = 2.'],answer:'(4, 2).'},
      {level:'medium',prompt:'Reši sistem: 2x + 5y = 19 i 2x + 3y = 13.',hint:'Pomnoži drugu sa (−1) da dobiješ −2x!',steps:['2y = 6 ⇒ y = 3 ⇒ 2x + 9 = 13 ⇒ x = 2.'],answer:'(2, 3).'},
      {level:'advanced',prompt:'Reši sistem: 4x + 3y = 10 i 3x + 5y = 13.',hint:'Pomnoži prvu sa 3, drugu sa (−4) ⇒ +12x i −12x!',steps:['12x + 9y = 30 i −12x − 20y = −52 ⇒ −11y = −22 ⇒ y = 2, x = 1.'],answer:'(1, 2).'},
      {level:'advanced',prompt:'Reši sistem: 5x − 4y = 12 i 3x + 6y = 24.',hint:'Prvo podeli drugu sa 3: x + 2y = 8, pa pomnoži sa 2!',steps:['2x + 4y = 16; sabiranjem sa prvom: 7x = 28 ⇒ x = 4, y = 2.'],answer:'(4, 2).'}
    ]
  },

  /* ======================== 4. SLOŽENI SISTEMI ======================== */
  'g8-slozeni-sistemi':{
    richMode:true,
    svg:SVGS['g8-slozeni-sistemi'],
    summary:'Složen sistem sa zagradama i razlomcima nikada se ne rešava „na silu” — najpre SVAKU jednačinu zasebno oslobodi razlomaka (množenjem sa NZS) i zagrada, svedi na ax + by = c, pa tek onda reši!',
    realLife:'U tehničkim proračunima i na pismenom zadatku jednačine retko dolaze već sređene — umeće da haotičan zapis za 2 reda pretvoriš u čist kanonski sistem štedi vreme i donosi pune poene!',
    goals:[
      'Da svaku jednačinu sa zagradama središ u standardni (kanonski) oblik ax + by = c',
      'Da svaku jednačinu sa brojnim imeniocima oslobodiš razlomaka množenjem sa NZS',
      'Da sigurno rukuješ minusom ispred razlomačke crte i proveriš rešenje u početnom sistemu'
    ],
    keyIdea:'Podeli posao na DVA čista dela: DEO 1 — sredi prvu jednačinu do a₁x + b₁y = c₁ i drugu do a₂x + b₂y = c₂ (svaku posebno sa njenim NZS!). DEO 2 — sad imaš običan sistem za Zamenu ili Suprotne koeficijente!',
    formula:'1) × NZS  →  2) Zagrade  →  3) ax + by = c  →  4) Zamena ili Suprotni',
    keyFacts:[
      'Prva i druga jednačina NE moraju imati isti NZS — svaku množiš njenim sopstvenim najmanjim zajedničkim sadržaocem!',
      'Minus ispred razlomka −(y − 2)/2 deluje kao zagrada na ceo brojilac: posle množenja sa 4 daje −2(y − 2) = −2y + 4!',
      'Uvek prebaci x i y levo (istim redosledom: prvo x, pa y!), a slobodan broj desno od znaka „=”!',
      'Ako u sređenoj jednačini svi koeficijenti imaju zajednički delilac (npr. 4x + 6y = 20), podeli celu jednačinu sa 2 da radiš sa manjim brojevima!'
    ],
    visualTitle:'Četiri pravila za složene sisteme bez greške',
    visualLead:'Sredi obe jednačine pre nego što biraš metodu rešavanja:',
    cases:[
      {label:'Zagrade',rule:'Oslobodi se zagrada, saberi x sa x, y sa y, brojeve desno!',example:'2(x + 1) − 3(y − 1) = 4 ⇒ 2x − 3y = −1'},
      {label:'Jednostavni razlomci',rule:'Pomnoži celu jednačinu sa NZS imenilaca (i desnu stranu!).',example:'x/2 + y/3 = 5 (·6) ⇒ 3x + 2y = 30'},
      {label:'Minus ispred razlomka',rule:'Stavi zagrade oko celog brojioca pre množenja!',example:'(x + 1)/4 − (y − 2)/2 = 0 (·4) ⇒ x − 2y = −5'},
      {label:'Skraćivanje reda',rule:'Podeli jednačinu zajedničkim deliocem ako postoji!',example:'6x − 9y = 15 (:3) ⇒ 2x − 3y = 5'}
    ],
    strategy:[
      'Uvek sređuj prvu i drugu jednačinu pregledno (npr. I: ... ⇒ ... i II: ... ⇒ ...), pa tek onda zapiši nov, čist sistem.',
      'Kod množenja sa NZS proveri da li si pomnožio i slobodan član na desnoj strani (npr. „= 3” pomnoženo sa 6 daje 18!).',
      'Pazi da u kanonskom obliku obe jednačine imaju x u prvoj, a y u drugoj koloni!',
      'Dobijeno rešenje proveri u POČETNOM sistemu (sa razlomcima) — odmah ćeš videti ako se potkrala greška pri sređivanju!'
    ],
    checkTip:'Provera u početnom sistemu: ako za (6, 6) dobiješ 6/2 + 6/3 = 3 + 2 = 5 ✓ i 6/4 − 6/6 = 1,5 − 1 = 0,5 ✓, nijedna greška se nije mogla sakriti!',
    pitfall:'Najčešće greške: zaboravljeno množenje desne strane sa NZS, pogrešan znak kod −(y − 2)/2, ili mešanje reda kolona (u prvoj x pa y, u drugoj y pa x)!',
    wrongRight:[
      {wrong:'(x + 1)/2 + (y − 1)/3 = 3 (·6) ⇒ 3x + 3 + 2y − 2 = 3.',right:'I desna strana se množi sa 6: 3(x + 1) + 2(y − 1) = 18 ⇒ 3x + 2y = 17!',why:'Svaki član jednačine mora biti pomnožen sa NZS = 6!'},
      {wrong:'(x + 1)/4 − (y − 2)/2 = 0 (·4) ⇒ x + 1 − 2y − 4 = 0.',right:'−2(y − 2) = −2y + 4 ⇒ x + 1 − 2y + 4 = 0 ⇒ x − 2y = −5!',why:'Minus · minus daje PLUS (+4)!'}
    ],
    quickChecks:[
      {q:'Svedi jednačinu x/3 − y/2 = 1 na kanonski oblik bez razlomaka.',a:'Množimo sa 6: 2x − 3y = 6.'},
      {q:'Svedi 3(x − 1) + 2(y + 2) = 11 na oblik ax + by = c.',a:'3x − 3 + 2y + 4 = 11 ⇒ 3x + 2y = 10.'}
    ],
    remember:'Prvo × NZS (svaki član!) → zagrade (pazi minus!) → kanonski oblik ax + by = c → reši i proveri u početnom sistemu!',
    examples:[
      {
        title:'Sistem sa zagradama (Osnovni)',
        statement:'Reši sistem: 2(x + 1) − 3(y − 1) = 4 i 3(x − 2) + 2(y + 1) = 14.',
        steps:[
          'I: 2x + 2 − 3y + 3 = 4 ⇒ 2x − 3y = −1.',
          'II: 3x − 6 + 2y + 2 = 14 ⇒ 3x + 2y = 18.',
          'I·2 + II·3: (4x − 6y = −2) + (9x + 6y = 54) ⇒ 13x = 52 ⇒ x = 4;  2·4 − 3y = −1 ⇒ y = 3.'
        ],
        answer:'(x, y) = (4, 3).'
      },
      {
        title:'Sistem sa razlomcima (Srednji)',
        statement:'Reši sistem: x/2 + y/3 = 5 i x/4 − y/6 = 1/2.',
        steps:[
          'I (·6): 3x + 2y = 30.',
          'II (·12): 3x − 2y = 6.',
          'Sabiranjem: 6x = 36 ⇒ x = 6;  18 + 2y = 30 ⇒ 2y = 12 ⇒ y = 6. Provera: 3 + 2 = 5 ✓, 1,5 − 1 = 0,5 ✓.'
        ],
        answer:'(x, y) = (6, 6).'
      },
      {
        title:'Sistem sa razlomačkim crtama i minusom (Napredni)',
        statement:'Reši sistem: (x + 1)/2 + (y − 1)/3 = 3 i (x + 1)/4 − (y − 2)/2 = 0.',
        steps:[
          'I (·6): 3(x + 1) + 2(y − 1) = 18 ⇒ 3x + 3 + 2y − 2 = 18 ⇒ 3x + 2y = 17.',
          'II (·4): (x + 1) − 2(y − 2) = 0 ⇒ x + 1 − 2y + 4 = 0 ⇒ x − 2y = −5.',
          'Sabiranjem I + II: 4x = 12 ⇒ x = 3;  3 − 2y = −5 ⇒ 2y = 8 ⇒ y = 4. Provera: 2 + 1 = 3 ✓, 1 − 1 = 0 ✓.'
        ],
        answer:'(x, y) = (3, 4).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Reši sistem: 2(x − 1) + y = 7 i x + 3(y − 1) = 9.',hint:'I: 2x + y = 9;  II: x + 3y = 12.',steps:['I: y = 9 − 2x ⇒ x + 3(9 − 2x) = 12 ⇒ −5x = −15 ⇒ x = 3, y = 3.'],answer:'(3, 3).'},
      {level:'basic',prompt:'Reši sistem: x/2 + y/2 = 4 i x/2 − y/4 = 1.',hint:'I (·2): x + y = 8;  II (·4): 2x − y = 4.',steps:['Sabiranjem: 3x = 12 ⇒ x = 4, y = 4.'],answer:'(4, 4).'},
      {level:'medium',prompt:'Reši sistem: 3(x + 1) − 2(y − 2) = 12 i 2(x − 1) + (y + 3) = 9.',hint:'I: 3x − 2y = 5;  II: 2x + y = 8!',steps:['II·2: 4x + 2y = 16; sabiranjem sa I: 7x = 21 ⇒ x = 3, y = 2.'],answer:'(3, 2).'},
      {level:'medium',prompt:'Reši sistem: x/3 + y/2 = 4 i x/6 − y/4 = −1/2.',hint:'I (·6): 2x + 3y = 24;  II (·12): 2x − 3y = −6!',steps:['Sabiranjem: 4x = 18 ⇒ x = 4,5;  9 + 3y = 24 ⇒ y = 5.'],answer:'(4,5; 5).'},
      {level:'advanced',prompt:'Reši sistem: (x + 2)/3 + (y − 1)/2 = 3 i (x − 1)/2 − (y + 1)/4 = 0.',hint:'I (·6): 2x + 3y = 17;  II (·4): 2x − y = 3!',steps:['I − II: 4y = 14 ⇒ y = 3,5;  2x = 6,5 ⇒ x = 3,25.'],answer:'(3,25; 3,5).'},
      {level:'advanced',prompt:'Reši sistem: (2x − 1)/3 + (y + 1)/2 = 3 i (x + 2)/4 − (y − 1)/2 = 0.',hint:'I (·6): 4x + 3y = 17;  II (·4): x − 2y = −4!',steps:['Iz II: x = 2y − 4 ⇒ 4(2y − 4) + 3y = 17 ⇒ 11y = 33 ⇒ y = 3, x = 2.'],answer:'(2, 3).'}
    ]
  },

  /* ======================== 5. DISKUSIJA SISTEMA ======================== */
  'g8-diskusija-sistema':{
    richMode:true,
    svg:SVGS['g8-diskusija-sistema'],
    summary:'Bez rešavanja celog sistema, odnosi koeficijenata a₁/a₂, b₁/b₂ i c₁/c₂ odmah otkrivaju da li sistem ima 1 rešenje (seku se), 0 rešenja (paralelne prave) ili beskonačno mnogo rešenja (poklapaju se)!',
    realLife:'U inženjerstvu i ekonomiji diskusija sistema proverava da li model uopšte ima rešenje (npr. da li su dva ograničenja kontradiktorna ili zavisna) pre nego što se uloži novac!',
    goals:[
      'Da za svaki sistem a₁x + b₁y = c₁, a₂x + b₂y = c₂ brzo odrediš broj rešenja (1, 0 ili ∞)',
      'Da povežeš algebarski ishod (0 = 5 ili 0 = 0) sa geometrijskim položajem dve prave',
      'Da odrediš parametar m tako da sistem nema rešenja ili ima beskonačno mnogo rešenja'
    ],
    keyIdea:'Uporedi odnose koeficijenata u istom kanonskom obliku: ako je a₁/a₂ ≠ b₁/b₂ ⇒ JEDINSTVENO rešenje; ako je a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ NEMA rešenja (S = ∅); ako je a₁/a₂ = b₁/b₂ = c₁/c₂ ⇒ BESKONAČNO mnogo rešenja!',
    formula:'a₁/a₂ ≠ b₁/b₂ ⇒ 1 rešenje   |   a₁/a₂ = b₁/b₂ ≠ c₁/c₂ ⇒ ∅   |   a₁/a₂ = b₁/b₂ = c₁/c₂ ⇒ ∞',
    keyFacts:[
      'Određen sistem = ima tačno jedno rešenje (prave se seku, k₁ ≠ k₂).',
      'Nemoguć (protivrečan) sistem = nema rešenja S = ∅ (prave su paralelne, k₁ = k₂, n₁ ≠ n₂; algebarski ispada 0 = broj ≠ 0).',
      'Neodređen sistem = ima beskonačno mnogo rešenja (jedna jednačina je samo umnožak druge, prave se poklapaju; algebarski 0 = 0).',
      'Uvek prvo proveri da su OBE jednačine u ISTOM kanonskom obliku ax + by = c (da c nije na levoj strani u jednoj, a na desnoj u drugoj!).'
    ],
    visualTitle:'Tri ishoda diskusije i parametar m',
    visualLead:'Proveri prvo a₁/a₂ i b₁/b₂, a tek ako su jednaki pogledaj c₁/c₂:',
    cases:[
      {label:'Određen (1 rešenje)',rule:'a₁/a₂ ≠ b₁/b₂ (unakrsno: a₁·b₂ ≠ a₂·b₁).',example:'2x + 3y = 5 i 4x + 5y = 10: 2/4 ≠ 3/5 ⇒ 1 rešenje'},
      {label:'Nemoguć (S = ∅)',rule:'a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (leva strana proporcionalna, desna NE!).',example:'2x + 3y = 5 i 4x + 6y = 7: 2/4 = 3/6 ≠ 5/7 ⇒ ∅'},
      {label:'Neodređen (∞)',rule:'a₁/a₂ = b₁/b₂ = c₁/c₂ (cela druga jednačina je k · prva!).',example:'2x + 3y = 5 i 4x + 6y = 10: 2/4 = 3/6 = 5/10 ⇒ ∞'},
      {label:'Parametar m',rule:'Postavi a₁/a₂ = b₁/b₂ da nađeš kritično m, pa proveri c₁/c₂!',example:'2x + 3y = 5, 4x + my = 7 ⇒ m = 6 daje ∅!'}
    ],
    strategy:[
      'Uvek poređaj obe jednačine kao ax + by = c pre upoređivanja razmera!',
      'Kod parametra m (npr. 2x + 3y = 5 i 4x + my = 10) prvo reši unakrsno 2 · m = 4 · 3 ⇒ m = 6.',
      'Zatim uvrsti dobijeno m = 6 u sistem i proveri c₁/c₂: ako je i c₁/c₂ = 1/2 ⇒ ∞ rešenja; ako nije ⇒ nema rešenja!',
      'Ako u sred rešavanja metodom suprotnih nestanu i x i y odjednom: 0 = 0 znači ∞ rešenja, a 0 = −3 znači S = ∅!'
    ],
    checkTip:'Brza provera za neodređen sistem: jedna jednačina mora biti TAČAN umnožak druge (sva 3 broja pomnožena istim brojem)!',
    pitfall:'Učenici zaborave da provere c₁/c₂ pa pomešaju nemoguć (∅) i neodređen (∞) sistem, ili uporede koeficijente dok je jedna jednačina u obliku ax + by + c = 0, a druga ax + by = c!',
    wrongRight:[
      {wrong:'Sistem 2x − y = 4 i 4x − 2y = 5 ima beskonačno rešenja jer je 2/4 = −1/(−2).',right:'Proveri i slobodne članove: 4/5 ≠ 1/2 ⇒ sistem NEMA REŠENJA (S = ∅)!',why:'Jednake razmere uz x i y znače paralelne prave — tek c₁/c₂ odlučuje da li se poklapaju ili ne!'},
      {wrong:'Ako pri eliminaciji dobijem 0 = 0, rešenje je (0, 0).',right:'0 = 0 je uvek tačno ⇒ sistem ima BESKONAČNO mnogo rešenja (sve tačke prave)!',why:'(0, 0) najčešće uopšte ne zadovoljava početne jednačine (npr. 2·0 + 3·0 = 0 ≠ 5)!'}
    ],
    quickChecks:[
      {q:'Koliko rešenja ima sistem x + 2y = 5 i 3x + 6y = 15?',a:'1/3 = 2/6 = 5/15 ⇒ beskonačno mnogo rešenja.'},
      {q:'Za koje m sistem 3x − y = 4 i 6x + my = 10 nema rešenja?',a:'3/6 = −1/m ⇒ m = −2 (provera: 4/10 ≠ 1/2 ✓).'}
    ],
    remember:'a₁/a₂ ≠ b₁/b₂ (1 rešenje);  a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (∅);  a₁/a₂ = b₁/b₂ = c₁/c₂ (∞)!',
    examples:[
      {
        title:'Određivanje broja rešenja bez rešavanja (Osnovni)',
        statement:'Odredi broj rešenja za sisteme: a) 2x + 3y = 5 i 4x + 6y = 10;  b) 2x + 3y = 5 i 4x + 6y = 7;  c) 2x + 3y = 5 i 4x − 6y = 10.',
        steps:[
          'a) 2/4 = 3/6 = 5/10 = 1/2 ⇒ beskonačno mnogo rešenja (neodređen).',
          'b) 2/4 = 3/6 = 1/2 ≠ 5/7 ⇒ nema rešenja (nemoguć, S = ∅).',
          'c) 2/4 = 1/2 ≠ 3/(−6) = −1/2 ⇒ jedinstveno rešenje (određen).'
        ],
        answer:'a) beskonačno mnogo;  b) nema rešenja (∅);  c) jedinstveno rešenje.'
      },
      {
        title:'Parametar m za nemoguć sistem (Srednji)',
        statement:'Odredi parametar m tako da sistem 3x + 2y = 7 i 6x + my = 10 nema rešenja.',
        steps:[
          'Za nemoguć sistem mora važiti a₁/a₂ = b₁/b₂ ≠ c₁/c₂.',
          '3/6 = 2/m ⇒ 1/2 = 2/m ⇒ m = 4.',
          'Provera slobodnih članova: 7/10 ≠ 1/2 ✓ ⇒ za m = 4 sistem nema rešenja!'
        ],
        answer:'m = 4.'
      },
      {
        title:'Dva parametra m i n za beskonačno mnogo rešenja (Napredni)',
        statement:'Odredi m i n tako da sistem 2x − 3y = 5 i mx + 9y = n ima beskonačno mnogo rešenja.',
        steps:[
          'Mora važiti 2/m = (−3)/9 = 5/n.',
          'Poznata razmera je (−3)/9 = −1/3.',
          'Iz 2/m = −1/3 ⇒ m = −6;  iz 5/n = −1/3 ⇒ n = −15.'
        ],
        answer:'m = −6,  n = −15.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi broj rešenja sistema: x − 3y = 4 i 2x − 6y = 8.',hint:'Uporedi 1/2, (−3)/(−6) i 4/8!',steps:['1/2 = 1/2 = 1/2 ⇒ beskonačno mnogo rešenja.'],answer:'Beskonačno mnogo rešenja.'},
      {level:'basic',prompt:'Odredi broj rešenja sistema: 3x + y = 5 i 6x + 2y = 9.',hint:'Uporedi 3/6, 1/2 i 5/9!',steps:['3/6 = 1/2 ≠ 5/9 ⇒ nema rešenja (S = ∅).'],answer:'Nema rešenja (S = ∅).'},
      {level:'medium',prompt:'Za koju vrednost parametra m sistem 2x + my = 6 i 4x − 10y = 12 ima beskonačno mnogo rešenja?',hint:'2/4 = m/(−10) = 6/12 = 1/2!',steps:['m/(−10) = 1/2 ⇒ m = −5.'],answer:'m = −5.'},
      {level:'medium',prompt:'Za koju vrednost parametra a sistem ax + 4y = 8 i 3x + 2y = 5 nema rešenja?',hint:'a/3 = 4/2 = 2 (i 8/5 ≠ 2 ✓)!',steps:['a/3 = 2 ⇒ a = 6.'],answer:'a = 6.'},
      {level:'advanced',prompt:'Odredi parametre m i n tako da sistem 4x + my = 6 i 2x − 3y = n ima beskonačno mnogo rešenja.',hint:'4/2 = m/(−3) = 6/n = 2!',steps:['m/(−3) = 2 ⇒ m = −6;  6/n = 2 ⇒ n = 3.'],answer:'m = −6,  n = 3.'},
      {level:'advanced',prompt:'Za koje vrednosti parametra k sistem (k − 1)x + 2y = 4 i 3x + y = 2 ima jedinstveno rešenje?',hint:'Jedinstveno rešenje ⇔ (k − 1)/3 ≠ 2/1!',steps:['(k − 1)/3 ≠ 2 ⇒ k − 1 ≠ 6 ⇒ k ≠ 7.'],answer:'Za svaki k ≠ 7.'}
    ]
  },

  /* ======================== 6. PRIMENA SISTEMA ======================== */
  'g8-primena-sistema':{
    richMode:true,
    svg:SVGS['g8-primena-sistema'],
    summary:'Mnogi tekstualni zadaci postaju mnogo jednostavniji čim uvedemo DVE nepoznate (x i y) i prevedemo dve rečenice iz teksta u sistem od dve linearne jednačine!',
    realLife:'Određivanje pojedinačnih cena iz dva računa, raspored ulaznica, brzina čamca i reke, dvocifreni brojevi i zadaci iz hemije/smeša — ovo je jedan od omiljenih tipova na Maloj maturi!',
    goals:[
      'Da postaviš sistem za zadatke o kupovini, ulaznicama i broju vozila/životinja (glave i noge/točkovi)',
      'Da koristiš dekadni zapis dvocifrenog broja 10x + y (i zamenjenih cifara 10y + x)',
      'Da rešiš zadatke o kretanju čamca niz reku (v + r) i uz reku (v − r) i geometrijske probleme'
    ],
    keyIdea:'Svaki tekstualni zadatak sa dve nepoznate krije TAČNO DVE nezavisne informacije (npr. ukupan broj predmeta + ukupna cena; ili vožnja niz reku + vožnja uz reku). Napiši jasnu legendu za x i y, postavi obe jednačine i reši!',
    formula:'x̄ȳ = 10x + y   |   ȳx̄ = 10y + x   |   Niz reku: v + r   |   Uz reku: v − r',
    keyFacts:[
      'Kod dvocifrenog broja: cifra desetica x i cifra jedinica y daju vrednost 10x + y (NIKADA x + y ili xy)!',
      'Kada se cifre zamene, novi broj je 10y + x, a razlika (10y + x) − (10x + y) = 9(y − x) je uvek deljiva sa 9!',
      'Kod čamca na reci: nizvodno reka POMAŽE (brzina je v + r), uzvodno reka USPORAVA (brzina je v − r)!',
      'Kod zadataka sa novcem ili brojem predmeta proveri da li rešenje daje smislene pozitivne (ili cele) brojeve!'
    ],
    visualTitle:'Četiri klasična modela za Malu maturu',
    visualLead:'Prepoznaj obrazac i za 10 sekundi napiši obe jednačine:',
    cases:[
      {label:'Dva računa / cene',rule:'x = cena prvog, y = cena drugog artikla.',example:'3x + 2y = 410 i 2x + 5y = 420 ⇒ x = 110, y = 40 din'},
      {label:'Glave i noge / točkovi',rule:'I: ukupan broj x + y;  II: ukupan broj nogu/točkova.',example:'x + y = 20 i 2x + 4y = 56 ⇒ x = 12 bicikala, y = 8 auta'},
      {label:'Dvocifreni broj',rule:'Zbir cifara x + y, a sam broj je 10x + y!',example:'x + y = 11 i (10y+x) − (10x+y) = 27 ⇒ 47'},
      {label:'Čamac i reka',rule:'Nizvodno: (v + r)·t₁ = s₁;  uzvodno: (v − r)·t₂ = s₂!',example:'v + r = 22 i v − r = 14 ⇒ v = 18 km/h, r = 4 km/h'}
    ],
    strategy:[
      'Prvo napiši šta je x, a šta y (sa mernim jedinicama!).',
      'Za svaku rečenicu u zadatku napiši po jednu jednačinu — proveri da si iskoristio SVE podatke iz teksta.',
      'Kod čamca prvo podeli put sa vremenom (v + r = s₁/t₁, v − r = s₂/t₂) da dobiješ najjednostavniji sistem za sabiranje!',
      'Na kraju proveri rešenje u samom tekstu i napiši potpun odgovor (npr. „Traženi dvocifreni broj je 47”).'
    ],
    checkTip:'Kod dvocifrenog broja 47: 4 + 7 = 11 ✓ i zamenjen broj 74 − 47 = 27 ✓ — odmah znaš da si pogodio 100%!',
    pitfall:'Učenici za dvocifreni broj napišu x · y umesto 10x + y, ili kod čamca zaborave da podele put sa vremenom (napišu v + r = 44 umesto 2(v + r) = 44)!',
    wrongRight:[
      {wrong:'Dvocifreni broj sa ciframa x i y je x + y.',right:'x + y je ZBIR CIFARA; sam dvocifreni broj je 10x + y!',why:'Cifra desetica x vredi 10 puta više od cifre jedinica y!'},
      {wrong:'Čamac za 2 sata niz reku pređe 44 km ⇒ v + r = 44.',right:'Put = brzina · vreme ⇒ 2(v + r) = 44 ⇒ v + r = 22 km/h!',why:'44 km je pređeno za 2 sata, pa je brzina 44 : 2 = 22 km/h!'}
    ],
    quickChecks:[
      {q:'Zbir dva broja je 35, a njihova razlika je 9. Koji su to brojevi?',a:'x + y = 35, x − y = 9 ⇒ 2x = 44 ⇒ x = 22, y = 13.'},
      {q:'Nizvodno čamac ide 24 km/h, a uzvodno 16 km/h. Kolika je brzina reke?',a:'v + r = 24, v − r = 16 ⇒ 2r = 8 ⇒ r = 4 km/h.'}
    ],
    remember:'Dve nepoznate = dve jednačine! Dekadni zapis: 10x + y; niz reku: v + r; uz reku: v − r; uvek proveri u tekstu!',
    examples:[
      {
        title:'Kupovina — dva računa (Osnovni)',
        statement:'Tri sveske i dve olovke koštaju 410 dinara, a dve sveske i pet olovaka koštaju 420 dinara. Koliko košta jedna sveska, a koliko jedna olovka?',
        steps:[
          'Neka je x cena sveske, y cena olovke: 3x + 2y = 410 i 2x + 5y = 420.',
          'Prvu (·2) i drugu (·−3): 6x + 4y = 820 i −6x − 15y = −1 260.',
          'Sabiranjem: −11y = −440 ⇒ y = 40 din;  3x + 80 = 410 ⇒ 3x = 330 ⇒ x = 110 din.'
        ],
        answer:'Sveska košta 110 din, a olovka 40 din.'
      },
      {
        title:'Dvocifreni broj i zamena cifara (Srednji)',
        statement:'Zbir cifara dvocifrenog broja je 11. Ako mu zamenimo mesta ciframa, dobijamo broj koji je za 27 veći od početnog. Odredi taj dvocifreni broj.',
        steps:[
          'Neka je broj 10x + y: prva jednačina x + y = 11.',
          'Druga jednačina: (10y + x) − (10x + y) = 27 ⇒ 9y − 9x = 27 ⇒ y − x = 3.',
          'Sabiranjem x + y = 11 i −x + y = 3: 2y = 14 ⇒ y = 7, x = 4 ⇒ broj je 47 (provera: 74 − 47 = 27 ✓).'
        ],
        answer:'Traženi broj je 47.'
      },
      {
        title:'Čamac niz reku i uz reku (Napredni)',
        statement:'Čamac niz reku za 2 sata pređe 44 km, a uz reku za 3 sata pređe 42 km. Izračunaj sopstvenu brzinu čamca v i brzinu reke r.',
        steps:[
          'Brzina niz reku: v + r = 44 / 2 = 22 km/h.',
          'Brzina uz reku: v − r = 42 / 3 = 14 km/h.',
          'Sabiranjem: 2v = 36 ⇒ v = 18 km/h;  r = 22 − 18 = 4 km/h.'
        ],
        answer:'Brzina čamca je 18 km/h, a brzina reke 4 km/h.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Zbir dva broja je 48, a njihova razlika je 14. Odredi oba broja.',hint:'x + y = 48 i x − y = 14 ⇒ saberi!',steps:['2x = 62 ⇒ x = 31, y = 17.'],answer:'31 i 17.'},
      {level:'basic',prompt:'Na parkingu ima ukupno 20 bicikala i automobila, i oni zajedno imaju 56 točkova. Koliko ima bicikala, a koliko automobila?',hint:'x + y = 20 i 2x + 4y = 56!',steps:['2x + 2y = 40 ⇒ 2y = 16 ⇒ y = 8 automobila, x = 12 bicikala.'],answer:'12 bicikala i 8 automobila.'},
      {level:'medium',prompt:'U bioskopu je prodato 150 ulaznica za ukupno 51 000 dinara. Dečja ulaznica košta 300 din, a za odrasle 400 din. Koliko je prodato kojih ulaznica?',hint:'x + y = 150 i 300x + 400y = 51 000 (podeli drugu sa 100)!',steps:['3x + 4y = 510 i 3x + 3y = 450 ⇒ y = 60 (odrasli), x = 90 (dečje).'],answer:'90 dečjih i 60 za odrasle.'},
      {level:'medium',prompt:'Obim pravougaonika je 52 cm, a jedna stranica je za 6 cm duža od druge. Reši pomoću sistema i izračunaj površinu P.',hint:'2x + 2y = 52 (x + y = 26) i x − y = 6!',steps:['2x = 32 ⇒ x = 16 cm, y = 10 cm ⇒ P = 160 cm².'],answer:'16 cm i 10 cm;  P = 160 cm².'},
      {level:'advanced',prompt:'Zbir cifara dvocifrenog broja je 13. Ako ciframa zamenimo mesta, dobijamo broj za 45 manji od početnog. Odredi taj broj.',hint:'x + y = 13 i (10x + y) − (10y + x) = 45 ⇒ x − y = 5!',steps:['2x = 18 ⇒ x = 9, y = 4 ⇒ broj je 94 (provera: 94 − 49 = 45 ✓).'],answer:'94.'},
      {level:'advanced',prompt:'Brod niz reku za 3 sata pređe 78 km, a uz reku za 4 sata pređe 64 km. Odredi brzinu broda u stajaćoj vodi i brzinu reke.',hint:'v + r = 78/3 = 26 i v − r = 64/4 = 16!',steps:['2v = 42 ⇒ v = 21 km/h;  r = 5 km/h.'],answer:'Brod 21 km/h, reka 5 km/h.'}
    ]
  },

  /* ======================== 7. PRIPREMA ZA 2. PISMENI ZADATAK ======================== */
  'g8-priprema-pismeni-2':{
    richMode:true,
    svg:SVGS['g8-priprema-pismeni-2'],
    summary:'Kompletna priprema za 2. školski pismeni zadatak u 8. razredu: Linearna funkcija (grafik, paralelne prave, presek, trougao sa osama) i Sistemi linearnih jednačina (sve metode, razlomci, diskusija i tekstualni problemi)!',
    realLife:'Drugi pismeni zadatak zaokružuje celokupnu linearnu algebru osnovne škole — kada sigurno vladaš pravama i sistemima, spreman si i za srednju školu i za algebarski deo Male mature!',
    goals:[
      'Da sigurno izračunaš jednačinu prave, paralelnu pravu, presek dve prave i površinu trougla sa osama',
      'Da rešiš sisteme sa zagradama i razlomcima metodom zamene ili suprotnih koeficijenata bez greške',
      'Da uradiš diskusiju broja rešenja sistema sa parametrom i rešiš tekstualni zadatak (kupovina/cifre/reka)'
    ],
    keyIdea:'Na 2. pismenom zadatku obično dolaze: 1) analiza linearne funkcije + paralelna prava; 2) grafičko rešavanje sistema; 3) složen sistem sa razlomcima; 4) diskusija sistema sa parametrom; 5) tekstualni zadatak sistemom!',
    formula:'y = kx + n   |   p₁ ∥ p₂ ⇔ k₁ = k₂   |   ax + by = c   |   a₁/a₂, b₁/b₂ i c₁/c₂',
    keyFacts:[
      'Grafički presek dve prave i algebarsko rešenje njihovog sistema su UVEK ISTI uređeni par (x, y)!',
      'Kod složenog sistema uvek prvo sredi OBE jednačine u oblik ax + by = c, pa tek onda biraj Zamenu ili Suprotne.',
      'Kod diskusije sistema: a₁/a₂ = b₁/b₂ ≠ c₁/c₂ daje prazan skup (∅), a a₁/a₂ = b₁/b₂ = c₁/c₂ beskonačno mnogo rešenja.',
      'Svako rešenje sistema možeš za 5 sekundi proveriti u OBE početne jednačine — nemoj predati rad bez provere!'
    ],
    visualTitle:'Četiri stuba 2. pismenog zadatka',
    visualLead:'Prođi kroz sva četiri tipa zadataka za sigurnu peticu:',
    cases:[
      {label:'1. Funkcija i presek',rule:'Nađi jednačinu prave, presek dve prave i površinu sa osama.',example:'y = x + 1 i y = −x + 5 ⇒ S(2, 3), P(sa Ox) = 9'},
      {label:'2. Složen sistem',rule:'Pomnoži svaku sa NZS, pazi na minus, sredi u ax + by = c!',example:'(x+1)/2 + (y−1)/3 = 3 i (x+1)/4 − (y−2)/2 = 0 ⇒ (3, 4)'},
      {label:'3. Diskusija (m)',rule:'Postavi a₁/a₂ = b₁/b₂, nađi m, pa proveri c₁/c₂!',example:'3x + 2y = 7, 6x + my = 10 ⇒ m = 4 daje S = ∅'},
      {label:'4. Tekstualni sistem',rule:'2 nepoznate (x, y) → 2 jednačine (računi / cifre / čamac)!',example:'v + r = 22, v − r = 14 ⇒ v = 18, r = 4 km/h'}
    ],
    strategy:[
      'Za sisteme sa koeficijentom 1 ili −1 koristi Metodu zamene; za sisteme bez jedinica koristi Metodu suprotnih koeficijenata!',
      'Ako u sistemu sa razlomcima dobiješ „ružan” razlomak (npr. 47/19) na školskom pismenom, stani i proveri da li si pomnožio desnu stranu sa NZS!',
      'Kod tekstualnog zadatka obavezno zapiši legendu (šta je x, šta je y) i rečenicu odgovora na kraju.',
      'Uvek u poslednja 3 minuta ubaci rešenje svakog sistema u obe početne jednačine!'
    ],
    checkTip:'Najmoćniji trik na pismenom: za svaki sistem imaš BESPLATNU proveru — ubaci (x, y) u početne jednačine i odmah znaš da li imaš 100% bodova!',
    pitfall:'Najčešće greške: zaboravljena desna strana pri množenju sa NZS, zaboravljen minus ispred razlomka, i mešanje nemogućeg (∅) sa neodređenim (∞) sistemom!',
    wrongRight:[
      {wrong:'Ako je 3x + 2y = 7 i 6x + 4y = 10, onda je 3/6 = 2/4 pa ima beskonačno rešenja.',right:'7/10 ≠ 1/2 ⇒ sistem NEMA REŠENJA (paralelne prave)!',why:'Za beskonačno rešenja i odnos slobodnih članova c₁/c₂ mora biti jednak 1/2!'},
      {wrong:'Zamenom cifara dvocifrenog broja xy dobijamo yx, pa je razlika yx − xy = 27.',right:'U dekadnom zapisu je (10y + x) − (10x + y) = 27 ⇒ 9(y − x) = 27 ⇒ y − x = 3!',why:'U algebri xy znači x puta y, a ne dvocifreni broj!'}
    ],
    quickChecks:[
      {q:'Reši brzo sistem: 2x + y = 9 i x − y = 3.',a:'Sabiranjem: 3x = 12 ⇒ x = 4, y = 1.'},
      {q:'Za koje m sistem 2x + 3y = 6 i 4x + my = 12 ima beskonačno mnogo rešenja?',a:'2/4 = 3/m = 6/12 ⇒ m = 6.'}
    ],
    remember:'Sredi u ax + by = c → biraj Zamenu ili Suprotne → proveri diskusiju preko a₁/a₂, b₁/b₂, c₁/c₂ → proveri (x, y) u OBE jednačine!',
    examples:[
      {
        title:'Presek dve prave i trougao sa x-osom (Osnovni/Srednji)',
        statement:'Odredi presek pravih y = 2x − 2 i y = −x + 4, a zatim izračunaj površinu trougla koji ove dve prave grade sa x-osom.',
        steps:[
          'Presek: 2x − 2 = −x + 4 ⇒ 3x = 6 ⇒ x = 2, y = 2 ⇒ S(2, 2) (visina h = 2).',
          'Nule (preseci sa x-osom): 2x − 2 = 0 ⇒ A(1, 0);  −x + 4 = 0 ⇒ B(4, 0) ⇒ |AB| = 4 − 1 = 3.',
          'Površina: P = (3 · 2) / 2 = 3.'
        ],
        answer:'S(2, 2);  P = 3.'
      },
      {
        title:'Složen sistem i diskusija sa parametrom (Srednji)',
        statement:'a) Reši sistem: x/2 + y/3 = 5 i x/4 − y/6 = 1/2.  b) Odredi m tako da sistem 4x − 2y = 6 i 2x + my = 5 nema rešenja.',
        steps:[
          'a) I(·6): 3x + 2y = 30;  II(·12): 3x − 2y = 6 ⇒ 6x = 36 ⇒ x = 6, y = 6.',
          'b) 4/2 = (−2)/m ⇒ 2 = −2/m ⇒ m = −1 (provera: 6/5 ≠ 2 ✓ ⇒ nema rešenja).'
        ],
        answer:'a) (6, 6);  b) m = −1.'
      },
      {
        title:'Tekstualni zadatak za 2. pismeni (Napredni)',
        statement:'Dve olovke i tri sveske koštaju 410 dinara, a pet olovaka i dve sveske 420 dinara. Koliko košta 1 olovka, a koliko 1 sveska?',
        steps:[
          'Neka je x cena olovke, y cena sveske: 2x + 3y = 410 i 5x + 2y = 420.',
          'I(·2) + II(·−3): (4x + 6y = 820) + (−15x − 6y = −1 260) ⇒ −11x = −440 ⇒ x = 40 din.',
          'Vratimo: 80 + 3y = 410 ⇒ 3y = 330 ⇒ y = 110 din.'
        ],
        answer:'Olovka 40 din, sveska 110 din.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Reši sistem metodom zamene: y = 3x − 5 i 2x + y = 15.',hint:'2x + 3x − 5 = 15 ⇒ 5x = 20!',steps:['x = 4, y = 7.'],answer:'(4, 7).'},
      {level:'basic',prompt:'Reši sistem metodom suprotnih koeficijenata: 3x + 4y = 18 i 2x + 5y = 19.',hint:'I(·2) i II(·−3) ⇒ −7y = −21!',steps:['y = 3, x = 2.'],answer:'(2, 3).'},
      {level:'medium',prompt:'Reši složeni sistem: 2(x + 1) − 3(y − 1) = 4 i 3(x − 2) + 2(y + 1) = 14.',hint:'I: 2x − 3y = −1;  II: 3x + 2y = 18!',steps:['I·2 + II·3 ⇒ 13x = 52 ⇒ x = 4, y = 3.'],answer:'(4, 3).'},
      {level:'medium',prompt:'Odredi parametre m i n tako da sistem 3x − y = 4 i mx + 3y = n ima beskonačno mnogo rešenja.',hint:'3/m = (−1)/3 = 4/n!',steps:['m = −9,  n = −12.'],answer:'m = −9,  n = −12.'},
      {level:'advanced',prompt:'Reši sistem: (x + 1)/2 + (y − 1)/3 = 3 i (x + 1)/4 − (y − 2)/2 = 0.',hint:'I: 3x + 2y = 17;  II: x − 2y = −5!',steps:['Sabiranjem: 4x = 12 ⇒ x = 3, y = 4.'],answer:'(3, 4).'},
      {level:'advanced',prompt:'Zbir cifara dvocifrenog broja je 12. Ako ciframa zamenimo mesta, dobijamo broj za 18 veći od početnog. Odredi taj broj.',hint:'x + y = 12 i (10y + x) − (10x + y) = 18 ⇒ y − x = 2!',steps:['2y = 14 ⇒ y = 7, x = 5 ⇒ broj je 57 (provera: 75 − 57 = 18 ✓).'],answer:'57.'}
    ]
  }
});

const items=[
  ['g8-jednacina-dve-nepoznate',null,L('Linearna jednačina sa dve nepoznate i grafičko rešavanje','Линеарна једначина са две непознате и графичко решавање')],
  ['g8-metoda-zamene',null,L('Metoda zamene','Метода замене')],
  ['g8-metoda-suprotnih',null,L('Metoda suprotnih koeficijenata','Метода супротних коефицијената')],
  ['g8-slozeni-sistemi',null,L('Složeni sistemi sa zagradama i razlomcima','Сложени системи са заградама и разломцима')],
  ['g8-diskusija-sistema',null,L('Diskusija broja rešenja sistema','Дискусија броја решења система')],
  ['g8-primena-sistema',null,L('Primena sistema linearnih jednačina u zadacima','Примена система линеарних једначина у задацима')],
  ['g8-priprema-pismeni-2',null,L('Priprema za 2. pismeni zadatak (Linearna funkcija i Sistemi)','Припрема за 2. писмени задатак (Линеарна функција и Системи)'),'practice'],
  ['g8-test-sistemi',null,L('Završni test — Sistemi linearnih jednačina','Завршни тест — Системи линеарних једначина'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Sistemi linearnih jednačina (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Системи линеарних једначина (Група А и Група Б · 100 поена · А4 штампа).')
      : kind==='practice'
        ? L('Opširna priprema za 2. pismeni zadatak: 9 slajdova strategije, 3 rešena primera i 6 zadataka za svesku.','Опширна припрема за 2. писмени задатак: 9 слајдова стратегије, 3 решена примера и 6 задатака за свеску.')
        : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G8.registerAreaModule('sistemi',{items,lessons});
})();
