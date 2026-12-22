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
  'g7-algebarski-izrazi':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Algebarski izraz i brojevna vrednost':'Алгебарски израз и бројевна вредност'}</text>
    <rect x="44" y="54" width="392" height="66" rx="14" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="240" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="22" font-weight="800" fill="var(--ppt-svg-ink)">A(x) = 3x² − 2x + 5</text>
    <text x="240" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#5528c9">${s==='latn'?'x je promenljiva; brojevi 3, −2 i 5 su koeficijenti':'x је променљива; бројеви 3, −2 и 5 су коефицијенти'}</text>
    <rect x="32" y="140" width="196" height="92" rx="14" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.8"/>
    <text x="130" y="166" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'Za x = 2:':'За x = 2:'}</text>
    <text x="130" y="194" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="700" fill="var(--ppt-svg-ink)">3·2² − 2·2 + 5</text>
    <text x="130" y="218" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#059669">= 12 − 4 + 5 = 13</text>
    <rect x="252" y="140" width="196" height="92" rx="14" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="350" y="166" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='latn'?'Za x = −2 (ZAGRADE!):':'За x = −2 (ЗАГРАДЕ!):'}</text>
    <text x="350" y="194" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="700" fill="var(--ppt-svg-ink)">3·(−2)² − 2·(−2) + 5</text>
    <text x="350" y="218" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#e11d48">= 12 + 4 + 5 = 21</text>
    <text x="240" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">${s==='latn'?'Negativan broj UVEK ubacuj u ZAGRADAMA!':'Негативан број УВЕК убацуј у ЗАГРАДАМА!'}</text>
  `,'Algebarski izrazi i brojevna vrednost'),

  'g7-monomi':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Građa monoma i stepen monoma':'Грађа монома и степен монома'}</text>
    <rect x="44" y="54" width="392" height="82" rx="14" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="2"/>
    <text x="172" y="102" text-anchor="middle" font-family="Manrope,sans-serif" font-size="30" font-weight="800" fill="#e11d48">−5</text>
    <text x="256" y="102" text-anchor="middle" font-family="Manrope,sans-serif" font-size="30" font-weight="800" fill="#5528c9">x³y²</text>
    <text x="172" y="126" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'koeficijent':'коефицијент'}</text>
    <text x="256" y="126" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='latn'?'promenljivi deo':'променљиви део'}</text>
    <text x="366" y="96" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'Stepen:':'Степен:'}</text>
    <text x="366" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#059669">3 + 2 = 5</text>
    <rect x="26" y="154" width="206" height="92" rx="14" fill="rgba(13,110,122,0.10)" stroke="#0d6e7a" stroke-width="1.6"/>
    <text x="129" y="180" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'MNOŽENJE MONOMA':'МНОЖЕЊЕ МОНОМА'}</text>
    <text x="129" y="208" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">(−3x²y)·(4xy³)</text>
    <text x="129" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#0d6e7a">= −12x³y⁴</text>
    <rect x="248" y="154" width="206" height="92" rx="14" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.6"/>
    <text x="351" y="180" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'STEPENOVANJE MONOMA':'СТЕПЕНОВАЊЕ МОНОМА'}</text>
    <text x="351" y="208" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">(−2a²b)³</text>
    <text x="351" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#059669">= −8a⁶b³</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Slični monomi imaju ISTI promenljivi deo (npr. 4x²y i −7x²y)!':'Слични мономи имају ИСТИ променљиви део (нпр. 4x²y и −7x²y)!'}</text>
  `,'Monomi i operacije sa monomima'),

  'g7-polinomi-sabiranje':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Sabiranje i oduzimanje polinoma':'Сабирање и одузимање полинома'}</text>
    <rect x="26" y="54" width="428" height="72" rx="14" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="240" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">${s==='latn'?'Sredi spajanjem SAMO sličnih monoma:':'Среди спајањем САМО сличних монома:'}</text>
    <text x="240" y="110" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">(3x² − 2x + 4) + (x² + 5x − 1) = 4x² + 3x + 3</text>
    <rect x="26" y="142" width="428" height="92" rx="14" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="240" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='latn'?'MINUS ISPRED ZAGRADE MENJA SVE ZNAKE!':'МИНУС ИСПРЕД ЗАГРАДЕ МЕЊА СВЕ ЗНАКЕ!'}</text>
    <text x="240" y="196" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">(5x² − 3x + 2) − (2x² − 4x + 7)</text>
    <text x="240" y="222" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#059669">= 5x² − 3x + 2 − 2x² + 4x − 7 = 3x² + x − 5</text>
    <text x="240" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">${s==='latn'?'Stepen polinoma = NAJVEĆI stepen njegovih monoma!':'Степен полинома = НАЈВЕЋИ степен његових монома!'}</text>
  `,'Sabiranje i oduzimanje polinoma'),

  'g7-polinomi-mnozenje':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Množenje polinoma: „Svaki sa svakim!“':'Множење полинома: „Сваки са сваким!“'}</text>
    <rect x="26" y="54" width="428" height="72" rx="14" fill="rgba(13,110,122,0.10)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="240" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">${s==='latn'?'Monom × Polinom (distributivnost):':'Моном × Полином (дистрибутивност):'}</text>
    <text x="240" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">2x · (3x² − 4x + 5) = 6x³ − 8x² + 10x</text>
    <rect x="26" y="142" width="428" height="94" rx="14" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="240" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='latn'?'Polinom × Polinom (4 strelice za 2 × 2):':'Полином × Полином (4 стрелице за 2 × 2):'}</text>
    <text x="240" y="196" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">(a + b)(c + d) = ac + ad + bc + bd</text>
    <text x="240" y="222" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">(x + 3)(x − 2) = x² − 2x + 3x − 6 = x² + x − 6</text>
    <text x="240" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'Ako ispred proizvoda stoji minus, rezultat prvo drži u zagradi!':'Ако испред производа стоји минус, резултат прво држи у загради!'}</text>
  `,'Množenje polinoma monomom i polinomom'),

  'g7-kvadrat-binoma':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Geometrijski dokaz: (a + b)² = a² + 2ab + b²':'Геометријски доказ: (a + b)² = a² + 2ab + b²'}</text>
    <rect x="44" y="56" width="112" height="112" fill="rgba(85,40,201,0.16)" stroke="#5528c9" stroke-width="2"/>
    <text x="100" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="18" font-weight="800" fill="#5528c9">a²</text>
    <rect x="156" y="56" width="56" height="112" fill="rgba(5,150,105,0.16)" stroke="#059669" stroke-width="2"/>
    <text x="184" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#059669">ab</text>
    <rect x="44" y="168" width="112" height="56" fill="rgba(5,150,105,0.16)" stroke="#059669" stroke-width="2"/>
    <text x="100" y="202" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#059669">ab</text>
    <rect x="156" y="168" width="56" height="56" fill="rgba(225,29,72,0.16)" stroke="#e11d48" stroke-width="2"/>
    <text x="184" y="202" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#e11d48">b²</text>
    <text x="100" y="242" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">a</text>
    <text x="184" y="242" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">b</text>
    <rect x="236" y="56" width="218" height="168" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="345" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'KVADRAT ZBIRA:':'КВАДРАТ ЗБИРА:'}</text>
    <text x="345" y="112" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">(a + b)² = a² + 2ab + b²</text>
    <text x="345" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='latn'?'KVADRAT RAZLIKE:':'КВАДРАТ РАЗЛИКЕ:'}</text>
    <text x="345" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">(a − b)² = a² − 2ab + b²</text>
    <text x="345" y="208" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">${s==='latn'?'+b² je UVEK sa PLUSOM!':'+b² је УВЕК са ПЛУСОМ!'}</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.2" font-weight="800" fill="#e11d48">${s==='latn'?'ZAMKA: (a + b)² NIKAD nije a² + b² — ne zaboravi 2ab!':'ЗАМКА: (a + b)² НИКАД није a² + b² — не заборави 2ab!'}</text>
  `,'Kvadrat binoma'),

  'g7-razlika-kvadrata':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Razlika kvadrata: a² − b² = (a − b)(a + b)':'Разлика квадрата: a² − b² = (a − b)(a + b)'}</text>
    <rect x="40" y="56" width="136" height="136" fill="rgba(85,40,201,0.14)" stroke="#5528c9" stroke-width="2"/>
    <rect x="128" y="56" width="48" height="48" fill="var(--ppt-svg-bg)" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="152" y="85" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">−b²</text>
    <text x="88" y="144" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#5528c9">a² − b²</text>
    <text x="108" y="210" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">a</text>
    <text x="206" y="132" text-anchor="middle" font-family="Manrope,sans-serif" font-size="22" font-weight="800" fill="#0d6e7a">=</text>
    <rect x="234" y="84" width="210" height="84" fill="rgba(5,150,105,0.15)" stroke="#059669" stroke-width="2.2"/>
    <text x="339" y="132" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#059669">(a − b) · (a + b)</text>
    <text x="339" y="186" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">a + b</text>
    <text x="454" y="130" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#0d6e7a">a−b</text>
    <rect x="34" y="224" width="412" height="52" rx="12" fill="rgba(13,110,122,0.10)" stroke="#0d6e7a" stroke-width="1.5"/>
    <text x="240" y="246" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.8" font-weight="800" fill="#0d6e7a">${s==='latn'?'Brzo: 52 · 48 = (50 + 2)(50 − 2) = 2500 − 4 = 2496':'Брзо: 52 · 48 = (50 + 2)(50 − 2) = 2500 − 4 = 2496'}</text>
    <text x="240" y="266" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">(2x − 5)(2x + 5) = 4x² − 25</text>
  `,'Razlika kvadrata'),

  'g7-rastavljanje-izvlacenje':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Rastavljanje na činioce: izvlačenje i grupisanje':'Растављање на чиниоце: извлачење и груписање'}</text>
    <rect x="26" y="54" width="428" height="82" rx="14" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="240" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='latn'?'1. IZVLAČENJE ZAJEDNIČKOG ČINIOCA (NZD):':'1. ИЗВЛАЧЕЊЕ ЗАЈЕДНИЧКОГ ЧИНИОЦА (НЗД):'}</text>
    <text x="240" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">6x³ − 9x² + 3x = 3x · (2x² − 3x + 1)</text>
    <text x="240" y="128" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#e11d48">${s==='latn'?'Kad izvučeš ceo član 3x, u zagradi ostaje +1 (NE 0)!':'Кад извучеш цео члан 3x, у загради остаје +1 (НЕ 0)!'}</text>
    <rect x="26" y="152" width="428" height="92" rx="14" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.8"/>
    <text x="240" y="178" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'2. GRUPISANJE PO PAROVIMA (4 člana):':'2. ГРУПИСАЊЕ ПО ПАРОВИМА (4 члана):'}</text>
    <text x="240" y="204" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">ax + ay + bx + by = a(x + y) + b(x + y)</text>
    <text x="240" y="230" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="#059669">= (x + y) · (a + b)</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'Provera: pomnoži činioce nazad → dobijaš početni polinom!':'Провера: помножи чиниоце назад → добијаш почетни полином!'}</text>
  `,'Rastavljanje polinoma izvlačenjem i grupisanjem'),

  'g7-rastavljanje-formule':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Rastavljanje primenom formula (obrnuti smer)':'Растављање применом формула (обрнути смер)'}</text>
    <rect x="26" y="54" width="428" height="62" rx="12" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.6"/>
    <text x="240" y="78" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'KORAK 1: Uvek PRVO izvuci zajednički činilac!':'КОРАК 1: Увек ПРВО извуци заједнички чинилац!'}</text>
    <text x="240" y="102" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">2x² − 18 = 2(x² − 9) = 2(x − 3)(x + 3)</text>
    <rect x="26" y="128" width="206" height="96" rx="12" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.6"/>
    <text x="129" y="152" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'2 ČLANA (RAZ. KVAD.)':'2 ЧЛАНА (РАЗ. КВАД.)'}</text>
    <text x="129" y="180" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">9x² − 16</text>
    <text x="129" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">= (3x − 4)(3x + 4)</text>
    <rect x="248" y="128" width="206" height="96" rx="12" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.6"/>
    <text x="351" y="152" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">${s==='latn'?'3 ČLANA (KVAD. BIN.)':'3 ЧЛАНА (КВАД. БИН.)'}</text>
    <text x="351" y="180" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">x² − 10x + 25</text>
    <text x="351" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">= (x − 5)²</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">${s==='latn'?'Pazi: x² + 9 (ZBIR kvadrata) se NE može rastaviti u R!':'Пази: x² + 9 (ЗБИР квадрата) се НЕ може раставити у R!'}</text>
  `,'Rastavljanje polinoma primenom formula')
};

/* Registracija 8 opširnih 9-slajdnih lekcija oblasti Celi algebarski izrazi i polinomi */
R({
  /* ======================== 1. ALGEBARSKI IZRAZI I BROJEVNA VREDNOST ======================== */
  'g7-algebarski-izrazi':{
    richMode:true,
    svg:SVGS['g7-algebarski-izrazi'],
    summary:'Algebarski izraz povezuje brojeve i promenljive (slova) računskim operacijama; zamenom promenljivih konkretnim brojevima dobijamo brojevnu vrednost izraza!',
    realLife:'Svaka formula u fizici (s = v · t), geometriji (P = ((a + b)·h)/2) i programiranju (ukupnaCena = cena · kolicina − popust) je algebarski izraz!',
    goals:[
      'Da razlikuješ ceo algebarski izraz od razlomljenog izraza (gde se promenljiva nalazi u imeniocu)',
      'Da nepogrešivo izračunaš brojevnu vrednost izraza za pozitivne, negativne i razlomačke vrednosti promenljivih',
      'Da prevedeš tekstualni opis (npr. „dvostruki kvadrat broja umanjen za 5“) u tačan algebarski izraz'
    ],
    keyIdea:'U celim algebarskim izrazima promenljiva se NIKADA ne nalazi u imeniocu niti ispod korena. Kada menjaš promenljivu NEGATIVNIM brojem, UVEK ga stavi u ZAGRADE!',
    formula:'A(x) = 3x² − 2x + 5   |   x = −2 ⇒ A(−2) = 3·(−2)² − 2·(−2) + 5 = 21',
    keyFacts:[
      'Između broja i slova (ili dve zagrade) znak množenja se izostavlja: 3x znači 3 · x, a 2xy znači 2 · x · y.',
      'Ceo algebarski izraz (npr. (1/2)x² − 3y + 7) ima brojevnu vrednost za SVAKI realan broj; izraz 5/(x − 2) nije ceo (nema smisla za x = 2).',
      'Dva izraza su jednaka (identična) ako daju istu brojevnu vrednost za sve vrednosti promenljivih (npr. 2(x + 3) = 2x + 6).',
      'Redosled pri računanju vrednosti: zamena u zagradama → stepenovanje → množenje/deljenje → sabiranje/oduzimanje.'
    ],
    visualTitle:'Četiri situacije kod algebarskih izraza',
    visualLead:'Pazi na zagrade, znak minus i prevod reči u simbole:',
    cases:[
      {label:'Pozitivna zamena',rule:'Zameni svako x datim brojem i poštuj redosled operacija.',example:'A(x) = 2x² − 3x + 1 ⇒ A(3) = 18 − 9 + 1 = 10'},
      {label:'Negativna zamena',rule:'Negativan broj OBAVEZNO stavi u zagrade pri zameni!',example:'x = −3 ⇒ −x² = −(−3)² = −9 (a NE +9!)'},
      {label:'Dve promenljive',rule:'Jasno prati koje slovo dobija koju vrednost.',example:'2a − b² za a = 5, b = −2 ⇒ 10 − 4 = 6'},
      {label:'Prevod iz teksta',rule:'„Kvadrat zbira“ je (a + b)², „zbir kvadrata“ je a² + b²!',example:'„Trostruki broj x uvećan za 7“ → 3x + 7'}
    ],
    strategy:[
      'Pre zamene brojeva, proveri da li možeš izraz najpre pojednostaviti.',
      'Pri zameni negativnog broja ili razlomka UVEK upiši zagrade oko zamenjene vrednosti.',
      'Prvo izračunaj sve stepene (npr. (−2)² = 4, (−2)³ = −8), pa tek onda množi koeficijentima!',
      'Kod tekstualnih opisa proveri redosled reči: „razlika kvadrata“ (a² − b²) ≠ „kvadrat razlike“ ((a − b)²).'
    ],
    checkTip:'Najčešća provera za x = −1: parni stepeni (−1)² = 1, neparni (−1)³ = −1 — to štedi vreme i greške!',
    pitfall:'Velika zamka kod izraza −x² za x = −4: minus ispred x² NIJE deo kvadriranja! Dobija se −(−4)² = −16 (a ne +16)!',
    wrongRight:[
      {wrong:'Za x = −3 je x² − 2x = −9 − 6 = −15.',right:'(−3)² − 2 · (−3) = 9 + 6 = 15!',why:'Zagrade čuvaju oba znaka: (−3)² = +9 i −2 · (−3) = +6!'},
      {wrong:'„Kvadrat zbira brojeva a i b“ zapisuje se a² + b².',right:'Kvadrat zbira je (a + b)², dok je a² + b² zbir kvadrata!',why:'Prva reč u frazi govori koja operacija je SPOLJAŠNJA!'}
    ],
    quickChecks:[
      {q:'Izračunaj vrednost izraza 2x² − 5x + 1 za x = −2.',a:'2·4 − 5·(−2) + 1 = 8 + 10 + 1 = 19.'},
      {q:'Zapiši algebarski izraz: „polovina razlike kvadrata brojeva a i b“.',a:'(a² − b²) / 2.'}
    ],
    remember:'Negativan broj UVEK zameni u zagradama; prvo stepenuj, pa množi, pa sabiraj i oduzimaj!',
    examples:[
      {
        title:'Brojevna vrednost za pozitivan i negativan x (Osnovni)',
        statement:'Dat je izraz P(x) = 2x³ − 3x² + 4x − 5. Izračunaj P(2) i P(−1).',
        steps:[
          'P(2) = 2 · 2³ − 3 · 2² + 4 · 2 − 5 = 16 − 12 + 8 − 5 = 7.',
          'P(−1) = 2 · (−1)³ − 3 · (−1)² + 4 · (−1) − 5 = −2 − 3 − 4 − 5 = −14.'
        ],
        answer:'P(2) = 7;  P(−1) = −14.'
      },
      {
        title:'Izraz sa dve promenljive i razlomkom (Srednji)',
        statement:'Izračunaj vrednost izraza 4a² − 6ab + b² za a = −1/2 i b = 3.',
        steps:[
          '4 · (−1/2)² = 4 · (1/4) = 1.',
          '−6 · (−1/2) · 3 = +3 · 3 = +9;  b² = 9.',
          'Ukupno: 1 + 9 + 9 = 19.'
        ],
        answer:'19.'
      },
      {
        title:'Sastavljanje i izračunavanje geometrijskog izraza (Napredni)',
        statement:'Pravougaonik ima stranice dužine (2x + 3) cm i (x + 1) cm (x > −1). a) Napiši izraz za obim O pravougaonika.  b) Izračunaj obim i površinu za x = 4.',
        steps:[
          'a) O = 2 · (2x + 3) + 2 · (x + 1) = 4x + 6 + 2x + 2 = 6x + 8.',
          'b) Za x = 4: stranice su 2·4 + 3 = 11 cm i 4 + 1 = 5 cm.',
          'b) O = 6 · 4 + 8 = 32 cm;  P = 11 · 5 = 55 cm².'
        ],
        answer:'a) O = 6x + 8;  b) O = 32 cm, P = 55 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj vrednost izraza 3x² − 4x + 2 za: a) x = 3;  b) x = −2.',hint:'Za x = −2 obavezno koristi zagrade: 3·(−2)² − 4·(−2) + 2!',steps:['a) 27 − 12 + 2 = 17.','b) 12 + 8 + 2 = 22.'],answer:'a) 17;  b) 22.'},
      {level:'basic',prompt:'Izračunaj vrednost izraza −x² + 5x − 6 za x = −3.',hint:'−x² = −(−3)² = −9!',steps:['−9 + 5·(−3) − 6 = −9 − 15 − 6 = −30.'],answer:'−30.'},
      {level:'medium',prompt:'Izračunaj vrednost izraza 2a²b − 3ab² + 4 za a = −2 i b = 1.',hint:'Pažljivo sa kvadratom: (−2)² = 4, 1² = 1.',steps:['2·4·1 − 3·(−2)·1 + 4 = 8 + 6 + 4 = 18.'],answer:'18.'},
      {level:'medium',prompt:'Zapiši algebarskim izrazom: a) zbir kvadrata brojeva x i y;  b) kvadrat razlike brojeva 2a i 3b;  c) dvostruki proizvod broja m i sledbenika broja m.',hint:'Sledbenik broja m je (m + 1)!',steps:['a) x² + y²;  b) (2a − 3b)²;  c) 2m(m + 1).'],answer:'a) x² + y²;  b) (2a − 3b)²;  c) 2m(m + 1).'},
      {level:'advanced',prompt:'Izračunaj vrednost izraza 9x² − 12xy + 4y² za x = 2/3 i y = −1/2.',hint:'9 · (4/9) = 4;  −12 · (2/3) · (−1/2) = +4;  4 · (1/4) = 1!',steps:['4 + 4 + 1 = 9.'],answer:'9.'},
      {level:'advanced',prompt:'Ako je a + b = 7, izračunaj vrednost izraza 3a + 3b − 10 bez nalaženja pojedinačnih vrednosti a i b!',hint:'3a + 3b = 3 · (a + b)!',steps:['3 · (a + b) − 10 = 3 · 7 − 10 = 21 − 10 = 11.'],answer:'11.'}
    ]
  },

  /* ======================== 2. MONOMI ======================== */
  'g7-monomi':{
    richMode:true,
    svg:SVGS['g7-monomi'],
    summary:'Monom je proizvod broja (koeficijenta) i stepena promenljivih! Stepen monoma je ZBIR izložilaca svih promenljivih, a sabiraju se samo SLIČNI monomi!',
    realLife:'Površina kvadrata (a²), zapremina kocke (a³) i kinetička energija (½mv²) jesu čisti monomi — kada menjaš razmeru, stepen monoma odmah govori koliko puta raste veličina!',
    goals:[
      'Da svedeš monom na sređeni oblik i tačno odrediš njegov koeficijent i stepen',
      'Da prepoznaš slične monome i sabiraš/oduzimaš samo slične monome',
      'Da bez greške množiš i stepenuješ monome koristeći pravila stepena'
    ],
    keyIdea:'U sređenom obliku monoma koeficijent stoji prvi, a svaka promenljiva se javlja jednom (po abecedi). Stepen nenultog monoma je ZBIR izložilaca SVIH promenljivih (ne zaboravi skriveni izložilac 1!).',
    formula:'stepen(a·xᵐyⁿ) = m + n   |   (a·xᵐ)·(b·xⁿ) = (ab)·xᵐ⁺ⁿ   |   (a·xᵐ)ᵏ = aᵏ·xᵐ·ᵏ',
    keyFacts:[
      'Broj 7 je monom 0. stepena (jer 7 = 7 · x⁰); monom −x²y ima koeficijent −1 i stepen 2 + 1 = 3!',
      'SLIČNI monomi imaju POTPUNO ISTI promenljivi deo (npr. 5a²b i −3a²b jesu slični, ali 5a²b i 5ab² NISU slični!).',
      'Sabiranje sličnih monoma: saberi koeficijente, a promenljivi deo samo PREPIŠI (4x² + 3x² = 7x², nikako 7x⁴!).',
      'Pri stepenovanju monoma (−2x³y)² OBAVEZNO stepenuj i znak, i broj 2, i svako slovo: (−2)² · x⁶ · y² = 4x⁶y²!'
    ],
    visualTitle:'Četiri operacije sa monomima',
    visualLead:'Razlikuj sabiranje sličnih monoma od množenja i stepenovanja:',
    cases:[
      {label:'Sređeni oblik i stepen',rule:'Pomnoži brojeve, spoji iste promenljive, saberi njihove izložioce za stepen.',example:'2x · (−3x²y) = −6x³y (koef. −6, stepen 4)'},
      {label:'Sabiranje sličnih',rule:'Saberi koeficijente; promenljivi deo NE MENJAJ!',example:'5a²b − 8a²b + a²b = −2a²b'},
      {label:'Množenje monoma',rule:'Broj sa brojem, slovo sa istim slovom (sabiraj izložioce)!',example:'(−4a³b) · (−2ab²) = 8a⁴b³'},
      {label:'Stepenovanje monoma',rule:'Stepenuj koeficijent i MNOŽI izložioce promenljivih!',example:'(−3x²y⁴)² = 9x⁴y⁸'}
    ],
    strategy:[
      'Kod množenja monoma prvo odredi ZNAK, zatim pomnoži koeficijente, pa za svako slovo saberi izložioce.',
      'Kod stepenovanja monoma (npr. (−2a³b)³) proveri parnost izložioca za znak, stepenuj broj 2, pa pomnoži izložioce slova.',
      'Nikada ne sabiraj neslične monome — izraz 3x² + 2x ostaje takav kakav jeste!',
      'Kod određivanja stepena monoma 5ab²c ne zaboravi da a i c imaju izložilac 1 ⇒ stepen je 1 + 2 + 1 = 4!'
    ],
    checkTip:'Brza provera razlike: 3x² + 3x² = 6x² (sabiranje → isti stepen), ali 3x² · 3x² = 9x⁴ (množenje → stepen se sabira)!',
    pitfall:'Najčešća greška na pismenom je zaboravljanje stepenovanja broja u monomu: učenici napišu (3x²)² = 3x⁴ umesto 9x⁴!',
    wrongRight:[
      {wrong:'(−2x³)² = −4x⁶ (ili −2x⁶).',right:'(−2x³)² = (−2)² · (x³)² = +4x⁶!',why:'Kvadrat deluje i na minus, i na 2, i na x³!'},
      {wrong:'Stepen monoma 7x³y je 3.',right:'Stepen monoma 7x³y je 3 + 1 = 4!',why:'Promenljiva y ima skriveni izložilac 1 (y = y¹)!'}
    ],
    quickChecks:[
      {q:'Odredi koeficijent i stepen monoma −4a²bc³.',a:'Koeficijent je −4, stepen je 2 + 1 + 3 = 6.'},
      {q:'Izračunaj: (−2xy²)³ · (3x²y).',a:'(−8x³y⁶) · (3x²y) = −24x⁵y⁷.'}
    ],
    remember:'Slični monomi: sabiraj koeficijente; množenje: sabiraj izložioce; stepenovanje: stepenuj koeficijent i množi izložioce!',
    examples:[
      {
        title:'Sređeni oblik, koeficijent i stepen monoma (Osnovni)',
        statement:'Sredi monome i odredi koeficijent i stepen: a) 3a · (−5a²b) · 2b³;  b) (−2x²y)³.',
        steps:[
          'a) Brojevi: 3 · (−5) · 2 = −30;  slova: a¹⁺² · b¹⁺³ = a³b⁴ ⇒ −30a³b⁴ (koef. −30, stepen 7).',
          'b) (−2)³ · (x²)³ · y³ = −8x⁶y³ (koef. −8, stepen 9).'
        ],
        answer:'a) −30a³b⁴ (st. 7);  b) −8x⁶y³ (st. 9).'
      },
      {
        title:'Sabiranje sličnih monoma (Srednji)',
        statement:'Uprosti izraz: 4x²y − 7xy² + 3x²y + 2xy² − x²y.',
        steps:[
          'Grupišimo slične sa x²y: (4 + 3 − 1)x²y = 6x²y.',
          'Grupišimo slične sa xy²: (−7 + 2)xy² = −5xy².',
          'Rezultat: 6x²y − 5xy² (nisu slični, pa se dalje ne sabiraju!).'
        ],
        answer:'6x²y − 5xy².'
      },
      {
        title:'Kombinovani izraz sa stepenovanjem i množenjem monoma (Napredni)',
        statement:'Uprosti izraz i izračunaj vrednost za x = −1, y = 2: (−2x²y)³ · (1/4 · xy²) − (−3x³y²)² · (x/3) · y.',
        steps:[
          'Prvi član: (−8x⁶y³) · (1/4 · xy²) = −2x⁷y⁵.',
          'Drugi član: (9x⁶y⁴) · (1/3 · xy) = 3x⁷y⁵.',
          'Razlika sličnih monoma: −2x⁷y⁵ − 3x⁷y⁵ = −5x⁷y⁵.',
          'Za x = −1, y = 2: −5 · (−1)⁷ · 2⁵ = −5 · (−1) · 32 = +160.'
        ],
        answer:'−5x⁷y⁵;  za x = −1, y = 2 iznosi 160.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi koeficijent i stepen monoma: a) −7x⁴y²;  b) a³bc;  c) 12.',hint:'Ne zaboravi izložilac 1 kod a, b, c; konstanta ima stepen 0!',steps:['a) koef. −7, stepen 6.','b) koef. 1, stepen 5.','c) koef. 12, stepen 0.'],answer:'a) −7, st. 6;  b) 1, st. 5;  c) 12, st. 0.'},
      {level:'basic',prompt:'Pomnoži monome: a) (−4x²y) · (3xy³);  b) (−2/3 · a³b) · (−6ab²).',hint:'Množi koeficijente, sabiraj izložioce istih slova!',steps:['a) −12x³y⁴.','b) +4a⁴b³.'],answer:'a) −12x³y⁴;  b) 4a⁴b³.'},
      {level:'medium',prompt:'Stepenuj monome: a) (−3a²b³)²;  b) (−1/2 · xy³)³.',hint:'Stepenuj i znak i koeficijent i svaku promenljivu!',steps:['a) 9a⁴b⁶.','b) −1/8 · x³y⁹.'],answer:'a) 9a⁴b⁶;  b) −(1/8)x³y⁹.'},
      {level:'medium',prompt:'Uprosti izraz: (2x²y)³ · (−x) + 5x⁷y³.',hint:'Prvo stepenuj (2x²y)³ = 8x⁶y³, pa pomnoži sa (−x)!',steps:['−8x⁷y³ + 5x⁷y³ = −3x⁷y³.'],answer:'−3x⁷y³.'},
      {level:'advanced',prompt:'Uprosti i izračunaj za a = 2, b = −1: (−3ab²)² · (2/9 · a²b) − (2a²b²)² · b.',hint:'Sredi oba člana — postaće slični monomi sa a⁴b⁵!',steps:['(9a²b⁴)·(2/9 · a²b) − 4a⁴b⁵ = 2a⁴b⁵ − 4a⁴b⁵ = −2a⁴b⁵.','Za a = 2, b = −1: −2 · 16 · (−1) = 32.'],answer:'−2a⁴b⁵;  vrednost je 32.'},
      {level:'advanced',prompt:'Zapiši monom 64a⁶b¹² kao: a) kvadrat jednog monoma;  b) kub jednog monoma.',hint:'Kod kvadrata deli izložioce sa 2 (√64 = 8); kod kuba sa 3 (4³ = 64)!',steps:['a) (8a³b⁶)².','b) (4a²b⁴)³.'],answer:'a) (8a³b⁶)²;  b) (4a²b⁴)³.'}
    ]
  },

  /* ======================== 3. POLINOMI — SABIRANJE I ODUZIMANJE ======================== */
  'g7-polinomi-sabiranje':{
    richMode:true,
    svg:SVGS['g7-polinomi-sabiranje'],
    summary:'Polinom je zbir konačno mnogo monoma! Sređujemo ga spajanjem sličnih monoma, a pri oduzimanju polinoma minus ispred zagrade menja znak SVAKOG člana u zagradi!',
    realLife:'U ekonomiji se ukupna dobit dobija oduzimanjem polinoma troškova od polinoma prihoda: D(x) = P(x) − T(x) — jedna greška u minusu ispred zagrade menja celu računicu!',
    goals:[
      'Da svedeš polinom na sređeni oblik, urediš ga po opadajućim stepenima i odrediš stepen i slobodni član',
      'Da nepogrešivo sabiraš i oduzimaš polinome i oslobađaš se više nivoa zagrada',
      'Da pronađeš suprotan polinom −P(x) i rešiš zadatke oblika A + B, A − B i 2A − 3B'
    ],
    keyIdea:'Stepen polinoma u sređenom obliku je NAJVEĆI stepen među njegovim nenultim monomima. Kod oduzimanja P − Q brišemo zagradu oko Q tako što SVAKOM članu polinoma Q promenimo znak (+ u −, − u +)!',
    formula:'P + Q = sredi slične   |   P − Q = P + (−Q)   |   −(a − b + c) = −a + b − c',
    keyFacts:[
      'Monom ima 1 član, BINOM 2 člana (npr. x² − 4), TRINOM 3 člana (npr. x² + 2x + 1).',
      'Slobodni član polinoma je član bez promenljive (npr. u 3x² − 5x + 7 slobodni član je 7, vodeći koeficijent 3, stepen 2).',
      'OBAVEZNO prvo sredi polinom pa tek onda određuj njegov stepen! Primer: x³ + 2x − x³ = 2x ima stepen 1 (a NE 3, jer su se x³ poništili!).',
      'Suprotan polinom −P(x) dobija se promenom znaka svakog člana: P(x) + (−P(x)) = 0 (nula-polinom).'
    ],
    visualTitle:'Četiri koraka za sabiranje i oduzimanje polinoma',
    visualLead:'Uvek pazi na minus ispred zagrade i poništavanje članova:',
    cases:[
      {label:'Sređivanje i stepen',rule:'Spoji slične monome, poređaj od najvišeg stepena ka slobodnom članu.',example:'2x + 5x³ − x + 4 − 5x³ = x + 4 (stepen 1!)'},
      {label:'Sabiranje P + Q',rule:'Zagrade sa + samo skini i podvuci slične članove istim linijama.',example:'(2x² − 3x) + (x² + 5x − 2) = 3x² + 2x − 2'},
      {label:'Oduzimanje P − Q',rule:'Zagradi sa − promeni znak SVAKOG člana unutra!',example:'(3x − 4) − (x − 6) = 3x − 4 − x + 6 = 2x + 2'},
      {label:'Ugnežđene zagrade',rule:'Oslobađaj se zagrada iznutra ka spolja: () → [] → {}!',example:'x − [2x − (x − 3)] = x − [x + 3] = −3'}
    ],
    strategy:[
      'Kada računaš A − B, OBAVEZNO stavi ceo polinom B u zagradu pre promene znakova!',
      'Podvuci slične monome različitim linijama (jedna crta za x², dve za x, talasasta za brojeve) da nijedan ne preskočiš.',
      'Uredi konačan rezultat od najvećeg stepena ka najmanjem (npr. 3x³ − 2x² + x − 5).',
      'Ako zadatak pita za stepen polinoma, UVEK prvo sredi polinom — najveći stepen može da se poništi!'
    ],
    checkTip:'Brza provera za A − B: ubaci x = 1 u početne polinome A(1) − B(1) i uporedi sa vrednošću tvog rezultata za x = 1 — moraju se poklopiti!',
    pitfall:'Najčešća greška na pismenom: pri oduzimanju −(2x² − 3x + 5) učenik promeni znak SAMO prvom članu (−2x² − 3x + 5), umesto SVIMA (−2x² + 3x − 5)!',
    wrongRight:[
      {wrong:'(4x − 1) − (2x − 5) = 4x − 1 − 2x − 5 = 2x − 6.',right:'4x − 1 − 2x + 5 = 2x + 4!',why:'Minus ispred zagrade menja i −5 u +5!'},
      {wrong:'Stepen polinoma 4x³ + 2x² − 4x³ + 1 je 3.',right:'Posle sređivanja 4x³ − 4x³ = 0 ⇒ ostaje 2x² + 1, pa je stepen 2!',why:'Stepen polinoma određuje se ISKLJUČIVO posle sređivanja!'}
    ],
    quickChecks:[
      {q:'Izračunaj (5x² − 3x + 1) − (2x² − 3x + 4).',a:'5x² − 3x + 1 − 2x² + 3x − 4 = 3x² − 3.'},
      {q:'Koji polinom X treba dodati polinomu 2x² − 3x + 1 da se dobije 5x² + x − 4?',a:'X = (5x² + x − 4) − (2x² − 3x + 1) = 3x² + 4x − 5.'}
    ],
    remember:'Minus ispred zagrade menja SVAKI znak u zagradi; stepen polinoma čita se tek posle sređivanja!',
    examples:[
      {
        title:'Sabiranje i oduzimanje datih polinoma (Osnovni)',
        statement:'Dati su polinomi A = 3x² − 4x + 5 i B = −x² + 2x − 3. Izračunaj A + B i A − B.',
        steps:[
          'A + B = (3x² − 4x + 5) + (−x² + 2x − 3) = 2x² − 2x + 2.',
          'A − B = (3x² − 4x + 5) − (−x² + 2x − 3) = 3x² − 4x + 5 + x² − 2x + 3 = 4x² − 6x + 8.'
        ],
        answer:'A + B = 2x² − 2x + 2;  A − B = 4x² − 6x + 8.'
      },
      {
        title:'Ugnežđene zagrade i određivanje stepena (Srednji)',
        statement:'Uprosti izraz i odredi stepen dobijenog polinoma: 4x² − [3x − (2x² − x + 5) + 6x²].',
        steps:[
          'Unutrašnja zagrada: 3x − 2x² + x − 5 + 6x² = 4x² + 4x − 5.',
          'Spoljašnja zagrada: 4x² − (4x² + 4x − 5) = 4x² − 4x² − 4x + 5 = −4x + 5.',
          'Dobijeni polinom −4x + 5 je 1. stepena!'
        ],
        answer:'−4x + 5 (stepen 1).'
      },
      {
        title:'Nepoznati polinom i provera vrednosti (Napredni)',
        statement:'Odredi polinom P ako važi: (2a² − 3ab + b²) − P = a² + 2ab − 4b², pa izračunaj P za a = 2, b = −1.',
        steps:[
          'P je umanjilac ⇒ P = (2a² − 3ab + b²) − (a² + 2ab − 4b²).',
          'P = 2a² − 3ab + b² − a² − 2ab + 4b² = a² − 5ab + 5b².',
          'Za a = 2, b = −1: P = 4 − 5·2·(−1) + 5·1 = 4 + 10 + 5 = 19.'
        ],
        answer:'P = a² − 5ab + 5b²;  vrednost je 19.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Sredi polinom i odredi njegov stepen: 5x³ − 2x² + 3x − 5x³ + 4x² − 7.',hint:'Spoji slične monome pre čitanja stepena!',steps:['(5−5)x³ + (−2+4)x² + 3x − 7 = 2x² + 3x − 7 (stepen 2).'],answer:'2x² + 3x − 7 (stepen 2).'},
      {level:'basic',prompt:'Izračunaj A + B i A − B ako je A = 4x² + 2x − 1 i B = 2x² − 3x + 5.',hint:'Kod A − B stavi B u zagradu!',steps:['A + B = 6x² − x + 4.','A − B = 4x² + 2x − 1 − 2x² + 3x − 5 = 2x² + 5x − 6.'],answer:'A+B = 6x²−x+4;  A−B = 2x²+5x−6.'},
      {level:'medium',prompt:'Oslobodi se zagrada i sredi: 5a − [2a − (3a − 4) + 1].',hint:'Prvo skini malu zagradu () sa minusom!',steps:['5a − [2a − 3a + 4 + 1] = 5a − [−a + 5] = 5a + a − 5 = 6a − 5.'],answer:'6a − 5.'},
      {level:'medium',prompt:'Dati su P = x² − 2x + 3 i Q = 2x² + x − 1. Izračunaj 2P − Q.',hint:'Pomnoži svaki član polinoma P sa 2, pa oduzmi Q u zagradi!',steps:['(2x² − 4x + 6) − (2x² + x − 1) = −5x + 7.'],answer:'−5x + 7.'},
      {level:'advanced',prompt:'Odredi polinom X iz jednakosti: X − (3x² − 5x + 2) = x² + 4x − 7.',hint:'X je umanjenik ⇒ saberi desnu stranu i umanjilac!',steps:['X = (x² + 4x − 7) + (3x² − 5x + 2) = 4x² − x − 5.'],answer:'X = 4x² − x − 5.'},
      {level:'advanced',prompt:'Dokaži da vrednost izraza (3x³ − 2x + 5) − (x³ + 4x − 2) − (2x³ − 6x + 1) NE ZAVISI od promenljive x!',hint:'Sredi izraz — svi članovi sa x treba da se ponište!',steps:['3x³ − 2x + 5 − x³ − 4x + 2 − 2x³ + 6x − 1 = (3−1−2)x³ + (−2−4+6)x + (5+2−1) = 6 (konstanta!).'],answer:'Izraz je uvek jednak 6 (ne zavisi od x).'}
    ]
  },

  /* ======================== 4. MNOŽENJE POLINOMA ======================== */
  'g7-polinomi-mnozenje':{
    richMode:true,
    svg:SVGS['g7-polinomi-mnozenje'],
    summary:'Polinom množimo monomom tako što monom pomnoži SVAKI član polinoma; dva polinoma množimo po pravilu „svaki član prvog sa svakim članom drugog“!',
    realLife:'Ako sobi dimenzija x i y povećaš dužinu za 2 m i širinu za 3 m, nova površina je (x + 2)(y + 3) = xy + 3x + 2y + 6 — tačno se vidi koliki je dobitak površine!',
    goals:[
      'Da tačno množiš polinom monomom (uključujući negativan monom ispred zagrade)',
      'Da množiš dva polinoma („svaki sa svakim“) i središ dobijeni polinom spajanjem sličnih članova',
      'Da izbegneš zamku minusa ispred proizvoda dva polinoma: A − (x + 2)(x − 3)'
    ],
    keyIdea:'Kod množenja polinoma sa m članova i polinoma sa k članova pre sređivanja MORAŠ dobiti tačno m · k proizvoda (npr. binom × binom = 4 člana, binom × trinom = 6 članova)!',
    formula:'m · (a + b) = ma + mb   |   (a + b)(c + d) = ac + ad + bc + bd',
    keyFacts:[
      'Negativan monom ispred zagrade menja sve znake: −3x(2x − 5) = −6x² + 15x!',
      'Binom × binom: (x + p)(x + q) = x² + (p + q)x + pq — brza provera srednjeg i slobodnog člana!',
      'Zlatno pravilo za minus ispred proizvoda polinoma: PRVO izmnoži polinome unutar ZAGRADE, pa tek u sledećem redu skini zagradu i promeni sve znake!',
      'Stepen proizvoda dva nenulta polinoma jednak je ZBIRU njihovih stepena (npr. 2. stepen × 1. stepen = 3. stepen).'
    ],
    visualTitle:'Četiri najčešća obrasca množenja polinoma',
    visualLead:'Prati strelice i čuvaj zagrade kod minusa:',
    cases:[
      {label:'Monom × polinom',rule:'Množi svaki član u zagradi; pazi na znak i sabiranje izložilaca!',example:'−2a(3a² − 4a + 1) = −6a³ + 8a² − 2a'},
      {label:'Binom × binom (2×2 = 4)',rule:'Prvi sa oba, drugi sa oba, pa spoji srednja dva slična člana!',example:'(2x − 1)(x + 4) = 2x² + 8x − x − 4 = 2x² + 7x − 4'},
      {label:'Minus ispred proizvoda',rule:'Zadrži rezultat u zagradi dok ne promeniš sve znake!',example:'x² − (x − 2)(x + 3) = x² − (x² + x − 6) = −x + 6'},
      {label:'Binom × trinom (2×3 = 6)',rule:'Dobićeš 6 članova pre sređivanja — podvuci slične!',example:'(x + 1)(x² − x + 1) = x³ − x² + x + x² − x + 1 = x³ + 1'}
    ],
    strategy:[
      'Pre množenja izbroj koliko članova treba da dobiješ pre sređivanja (m · k).',
      'Ako ispred proizvoda dve zagrade stoji znak MINUS, odmah napiši −( … ) i unutar nje izvrši množenje!',
      'Uredi rezultat spajanjem sličnih monoma od najvećeg ka najmanjem stepenu.',
      'Proveri rezultat brzom zamenom x = 1 u početni i krajnji izraz!'
    ],
    checkTip:'Brza provera za (2x − 3)(x + 5) = 2x² + 7x − 15: za x = 1 levo je (−1)·6 = −6, desno je 2 + 7 − 15 = −6 ✓!',
    pitfall:'Najopasnija greška u 7. razredu: x² − (x + 2)(x − 1) napisano kao x² − x² − x + 2x − 2 bez zagrade! Uvek piši x² − (x² + x − 2) = −x + 2!',
    wrongRight:[
      {wrong:'(x + 2)(x + 3) = x² + 6.',right:'(x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6!',why:'Mora se množiti SVAKI sa SVAKIM (4 proizvoda, ne samo prvi sa prvim i drugi sa drugim)!'},
      {wrong:'10 − (x − 2)(x + 1) = 10 − x² − x − 2.',right:'10 − (x² − x − 2) = 10 − x² + x + 2 = −x² + x + 12!',why:'Minus deluje na SVE članove dobijenog proizvoda, zato je zagrada obavezna!'}
    ],
    quickChecks:[
      {q:'Pomnoži i sredi: (x − 4)(x + 6).',a:'x² + 6x − 4x − 24 = x² + 2x − 24.'},
      {q:'Uprosti: 2x(x − 3) − (2x − 1)(x + 2).',a:'(2x² − 6x) − (2x² + 3x − 2) = −9x + 2.'}
    ],
    remember:'Svaki sa svakim (m · k proizvoda), a kod minusa ispred proizvoda UVEK prvo zagrada pa promena svih znakova!',
    examples:[
      {
        title:'Množenje monomom i sređivanje (Osnovni)',
        statement:'Uprosti izraz: 3x(2x − 5) − 2x(x − 4) + 7x.',
        steps:[
          '3x(2x − 5) = 6x² − 15x.',
          '−2x(x − 4) = −2x² + 8x.',
          'Ukupno: (6 − 2)x² + (−15 + 8 + 7)x = 4x².'
        ],
        answer:'4x².'
      },
      {
        title:'Množenje binoma i zamka sa minusom (Srednji)',
        statement:'Uprosti izraz i izračunaj vrednost za x = −2: (3x − 2)(x + 4) − (x − 1)(3x + 5).',
        steps:[
          'Prvi proizvod: 3x² + 12x − 2x − 8 = 3x² + 10x − 8.',
          'Drugi proizvod (u zagradi!): (3x² + 5x − 3x − 5) = (3x² + 2x − 5).',
          'Razlika: 3x² + 10x − 8 − 3x² − 2x + 5 = 8x − 3.',
          'Za x = −2: 8 · (−2) − 3 = −16 − 3 = −19.'
        ],
        answer:'8x − 3;  za x = −2 iznosi −19.'
      },
      {
        title:'Jednačina u kojoj se kvadrati poništavaju (Napredni)',
        statement:'Reši jednačinu: (x + 5)(x − 2) − x(x − 1) = 14.',
        steps:[
          'Izmnožimo: (x² + 3x − 10) − (x² − x) = 14.',
          'Skinemo zagradu: x² + 3x − 10 − x² + x = 14 ⇒ 4x − 10 = 14.',
          '4x = 24 ⇒ x = 6. (Provera: 11 · 4 − 6 · 5 = 44 − 30 = 14 ✓!)'
        ],
        answer:'x = 6.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Pomnoži i sredi: a) 4a(2a − 3) − 3a(a + 2);  b) −2x²(3x − 4) + 6x³.',hint:'Pazi na znak pri množenju negativnim monomom!',steps:['a) 8a² − 12a − 3a² − 6a = 5a² − 18a.','b) −6x³ + 8x² + 6x³ = 8x².'],answer:'a) 5a² − 18a;  b) 8x².'},
      {level:'basic',prompt:'Pomnoži binome: a) (x + 5)(x − 3);  b) (2x − 1)(3x − 4).',hint:'4 proizvoda → spoji srednja dva!',steps:['a) x² − 3x + 5x − 15 = x² + 2x − 15.','b) 6x² − 8x − 3x + 4 = 6x² − 11x + 4.'],answer:'a) x² + 2x − 15;  b) 6x² − 11x + 4.'},
      {level:'medium',prompt:'Uprosti izraz: (2x + 3)(x − 4) − (x + 1)(2x − 5).',hint:'Drugi proizvod OBAVEZNO drži u zagradi!',steps:['(2x² − 5x − 12) − (2x² − 3x − 5) = −2x − 7.'],answer:'−2x − 7.'},
      {level:'medium',prompt:'Pomnoži binom i trinom: (x − 2)(x² + 2x + 4).',hint:'Dobićeš 6 članova — pogledaj kako se srednji poništavaju!',steps:['x³ + 2x² + 4x − 2x² − 4x − 8 = x³ − 8.'],answer:'x³ − 8.'},
      {level:'advanced',prompt:'Reši jednačinu: (2x − 3)(x + 4) − (2x + 1)(x − 2) = 10.',hint:'Kvadrati 2x² će se poništiti!',steps:['(2x² + 5x − 12) − (2x² − 3x − 2) = 10 ⇒ 8x − 10 = 10 ⇒ 8x = 20 ⇒ x = 2,5.'],answer:'x = 2,5 (ili 5/2).'},
      {level:'advanced',prompt:'Dokaži da izraz (n + 3)(n + 4) − (n + 1)(n + 6) ne zavisi od broja n i uvek iznosi 6!',hint:'Izmnoži oba proizvoda i oduzmi!',steps:['(n² + 7n + 12) − (n² + 7n + 6) = 6 ✓!'],answer:'Uvek je jednak 6.'}
    ]
  },

  /* ======================== 5. KVADRAT BINOMA ======================== */
  'g7-kvadrat-binoma':{
    richMode:true,
    svg:SVGS['g7-kvadrat-binoma'],
    summary:'Kvadrat zbira ili razlike dva člana uvek ima TRI člana: kvadrat prvog, plus ili minus DVOSTRUKI proizvod prvog i drugog, plus kvadrat drugog: (a ± b)² = a² ± 2ab + b²!',
    realLife:'Pomoću kvadrata binoma napamet računaš kvadrate velikih brojeva za 2 sekunde: 103² = (100 + 3)² = 10 000 + 600 + 9 = 10 609;  98² = (100 − 2)² = 10 000 − 400 + 4 = 9 604!',
    goals:[
      'Da napamet i bez greške razvijaš (a + b)² i (a − b)² za brojeve, monome i korene',
      'Da nikada ne zaboraviš dvostruki proizvod ±2ab ni kvadriranje koeficijenta u (3x − 2)²',
      'Da koristiš kvadrat binoma za brzo računanje (npr. 51², 99²) i sređivanje složenih izraza'
    ],
    keyIdea:'Formula (a ± b)² = a² ± 2ab + b² ima TRI dela: PRVI na kvadrat +/− 2 · PRVI · DRUGI + DRUGI na kvadrat! Znak u sredini prati znak u zagradi, a +b² na kraju je UVEK pozitivan!',
    formula:'(a + b)² = a² + 2ab + b²   |   (a − b)² = a² − 2ab + b²   |   (−a − b)² = (a + b)²',
    keyFacts:[
      'Geometrijsko značenje: kvadrat stranice (a + b) deli se na kvadrat a², kvadrat b² i DVA pravougaonika površine ab ⇒ a² + 2ab + b²!',
      'Pazi kad prvi ili drugi član ima koeficijent: (3x − 5)² = (3x)² − 2·(3x)·5 + 5² = 9x² − 30x + 25 (često greše pa napišu 3x² umesto 9x²!).',
      'Dva suprotna binoma imaju JEDNAK kvadrat: (b − a)² = (a − b)² i (−a − b)² = (a + b)²!',
      'Radi i za korene: (√3 + 1)² = 3 + 2√3 + 1 = 4 + 2√3!'
    ],
    visualTitle:'Četiri majstorske primene kvadrata binoma',
    visualLead:'Pazi na sva 3 člana, koeficijente i minus ispred zagrade:',
    cases:[
      {label:'Kvadrat zbira',rule:'Prvi² + 2·Prvi·Drugi + Drugi².',example:'(2x + 3)² = 4x² + 12x + 9'},
      {label:'Kvadrat razlike',rule:'Prvi² − 2·Prvi·Drugi + Drugi² (kraj je +!).',example:'(5a − 2b)² = 25a² − 20ab + 4b²'},
      {label:'Brzo kvadriranje broja',rule:'Rastavi broj blizu 10, 50 ili 100!',example:'99² = (100 − 1)² = 10000 − 200 + 1 = 9801'},
      {label:'Minus ispred kvadrata',rule:'Prvo razvij u zagradi, pa promeni SVA TRI znaka!',example:'x² − (x − 3)² = x² − (x² − 6x + 9) = 6x − 9'}
    ],
    strategy:[
      'Izgovori naglas dok pišeš: „prvi na kvadrat, plus/minus dva puta prvi puta drugi, plus drugi na kvadrat“.',
      'Ako je član tipa 4x² ili 3ab, napiši ga u zagradi pri kvadriranju: (4x²)² = 16x⁴.',
      'Kada je minus ispred kvadrata binoma (npr. −(x + 4)²), OBAVEZNO prvo razvij unutar zagrade −(x² + 8x + 16)!',
      'Proveri da rezultat kvadrata binoma ima TAČNO 3 člana (osim ako su brojevi ili koreni koji se spajaju)!'
    ],
    checkTip:'Najbrža provera za (2x − 3)² = 4x² − 12x + 9: za x = 1 levo je (−1)² = 1, desno je 4 − 12 + 9 = 1 ✓!',
    pitfall:'Dve najpoznatije greške u celoj školskoj matematici: (1) (a + b)² = a² + b² (zaboravljen 2ab!), (2) (a − b)² = a² − 2ab − b² (minus na kraju umesto +b²!).',
    wrongRight:[
      {wrong:'(x + 5)² = x² + 25.',right:'(x + 5)² = x² + 10x + 25!',why:'Kvadrat zbira UVEK sadrži i dvostruki proizvod 2 · x · 5 = 10x!'},
      {wrong:'(2x − 3)² = 2x² − 6x − 9.',right:'(2x − 3)² = 4x² − 12x + 9!',why:'Kvadrira se i 2 (4x²), srednji član se množi sa 2 (−12x), a (−3)² je +9!'}
    ],
    quickChecks:[
      {q:'Razvij (3x − 4)².',a:'9x² − 24x + 16.'},
      {q:'Izračunaj napamet 102² pomoću kvadrata binoma.',a:'(100 + 2)² = 10 000 + 400 + 4 = 10 404.'}
    ],
    remember:'(a ± b)² = a² ± 2ab + b²: tri člana, ne zaboravi 2ab, kvadriraj i koeficijente, a kraj je uvek +b²!',
    examples:[
      {
        title:'Razvijanje kvadrata binoma sa koeficijentima (Osnovni)',
        statement:'Primeni formulu za kvadrat binoma: a) (3x + 2)²;  b) (4a − 5b)²;  c) (−x − 3)².',
        steps:[
          'a) (3x)² + 2·(3x)·2 + 2² = 9x² + 12x + 4.',
          'b) (4a)² − 2·(4a)·(5b) + (5b)² = 16a² − 40ab + 25b².',
          'c) (−x − 3)² = (x + 3)² = x² + 6x + 9.'
        ],
        answer:'a) 9x² + 12x + 4;  b) 16a² − 40ab + 25b²;  c) x² + 6x + 9.'
      },
      {
        title:'Sređivanje izraza i jednačina sa kvadratom binoma (Srednji)',
        statement:'a) Uprosti: (x + 4)² − (x − 3)².  b) Reši jednačinu: (x − 5)² − x² = 15.',
        steps:[
          'a) (x² + 8x + 16) − (x² − 6x + 9) = x² + 8x + 16 − x² + 6x − 9 = 14x + 7.',
          'b) x² − 10x + 25 − x² = 15 ⇒ −10x = −10 ⇒ x = 1 (provera: (−4)² − 1 = 15 ✓).'
        ],
        answer:'a) 14x + 7;  b) x = 1.'
      },
      {
        title:'Brzo računanje i koreni (Napredni)',
        statement:'Izračunaj pomoću kvadrata binoma: a) 97²;  b) (√5 − √2)² + 2√10;  c) ako je a + b = 9 i ab = 14, izračunaj a² + b²!',
        steps:[
          'a) (100 − 3)² = 10 000 − 600 + 9 = 9 409.',
          'b) (5 − 2√10 + 2) + 2√10 = 7.',
          'c) Iz (a + b)² = a² + 2ab + b² sledi a² + b² = (a + b)² − 2ab = 9² − 2 · 14 = 81 − 28 = 53!'
        ],
        answer:'a) 9 409;  b) 7;  c) a² + b² = 53.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Razvij: a) (x + 7)²;  b) (2a − 3)²;  c) (5x + 2y)².',hint:'Prvi² ± 2·Prvi·Drugi + Drugi²!',steps:['a) x² + 14x + 49.','b) 4a² − 12a + 9.','c) 25x² + 20xy + 4y².'],answer:'a) x²+14x+49;  b) 4a²−12a+9;  c) 25x²+20xy+4y².'},
      {level:'basic',prompt:'Izračunaj napamet pomoću kvadrata binoma: a) 104²;  b) 98².',hint:'104 = 100 + 4;  98 = 100 − 2.',steps:['a) 10 000 + 800 + 16 = 10 816.','b) 10 000 − 400 + 4 = 9 604.'],answer:'a) 10 816;  b) 9 604.'},
      {level:'medium',prompt:'Uprosti izraz: (2x − 3)² − (2x + 1)².',hint:'Drugi kvadrat obavezno drži u zagradi!',steps:['(4x² − 12x + 9) − (4x² + 4x + 1) = −16x + 8.'],answer:'−16x + 8.'},
      {level:'medium',prompt:'Reši jednačinu: (x + 3)² − (x − 2)² = 25.',hint:'Razvij oba kvadrata — x² će se poništiti!',steps:['(x² + 6x + 9) − (x² − 4x + 4) = 25 ⇒ 10x + 5 = 25 ⇒ 10x = 20 ⇒ x = 2.'],answer:'x = 2.'},
      {level:'advanced',prompt:'Izračunaj vrednost izraza: (√7 + √3)² + (√7 − √3)².',hint:'Srednji članovi +2√21 i −2√21 se poništavaju!',steps:['(7 + 2√21 + 3) + (7 − 2√21 + 3) = 10 + 10 = 20.'],answer:'20.'},
      {level:'advanced',prompt:'Ako je a − b = 6 i ab = 10, izračunaj vrednost izraza a² + b².',hint:'Iz (a − b)² = a² − 2ab + b² dobijaš a² + b² = (a − b)² + 2ab!',steps:['a² + b² = 6² + 2 · 10 = 36 + 20 = 56.'],answer:'56.'}
    ]
  },

  /* ======================== 6. RAZLIKA KVADRATA ======================== */
  'g7-razlika-kvadrata':{
    richMode:true,
    svg:SVGS['g7-razlika-kvadrata'],
    summary:'Proizvod razlike i zbira ista dva člana jednak je razlici njihovih kvadrata: (a − b)(a + b) = a² − b² — srednji članovi (+ab i −ab) se potpuno poništavaju!',
    realLife:'Kako napamet izračunati 49 · 51 ili 105 · 95 za jednu sekundu? Kao (50 − 1)(50 + 1) = 2500 − 1 = 2499 i (100 + 5)(100 − 5) = 10 000 − 25 = 9 975!',
    goals:[
      'Da prepoznaš i primeniš formulu (a − b)(a + b) = a² − b² za monome, polinome i korene',
      'Da tačno odrediš koji član ide PRVI u a² − b² kada su članovi ispremeštani (npr. (3 + x)(x − 3))',
      'Da primeniš razliku kvadrata za brzo računanje proizvoda brojeva i razlika velikih kvadrata'
    ],
    keyIdea:'U proizvodu (a − b)(a + b) jedan član zadržava ISTI znak u obe zagrade (on ide PRVI kao +a²), a drugi član MENJA znak (on ide DRUGI kao −b²)!',
    formula:'(a − b)(a + b) = a² − b²   |   (a + b)(a − b) = a² − b²   |   (b + a)(a − b) = a² − b²',
    keyFacts:[
      'Redosled sabiraka u zbiru nije bitan: (5 + x)(x − 5) = (x + 5)(x − 5) = x² − 25 (gledaj ZAGRADU SA MINUSOM da znaš šta je a, a šta b!).',
      'Pazi na koeficijente: (3x − 4y)(3x + 4y) = (3x)² − (4y)² = 9x² − 16y².',
      'Radi i unazad za brojeve: 87² − 13² = (87 − 13)(87 + 13) = 74 · 100 = 7 400!',
      'Kod korena uklanja koren potpuno: (√7 − 2)(√7 + 2) = 7 − 4 = 3!'
    ],
    visualTitle:'Četiri zlatne primene razlike kvadrata',
    visualLead:'Uvek gledaj zagradu sa MINUSOM za redosled a² − b²:',
    cases:[
      {label:'Standardni oblik',rule:'Prvi² − Drugi² (nema srednjeg člana!).',example:'(4x − 3)(4x + 3) = 16x² − 9'},
      {label:'Okrenut zbir',rule:'U zbiru zameni mesta da pratiš zagradu sa minusom!',example:'(5 + 2x)(2x − 5) = (2x + 5)(2x − 5) = 4x² − 25'},
      {label:'Brzo množenje brojeva',rule:'Nađi sredinu između dva broja!',example:'63 · 57 = (60 + 3)(60 − 3) = 3600 − 9 = 3591'},
      {label:'Razlika dva kvadrata',rule:'Prvo (a − b)(a + b), pa pomnoži — bez kvadriranja!',example:'75² − 25² = (75 − 25)(75 + 25) = 50 · 100 = 5000'}
    ],
    strategy:[
      'Proveri da li su oba člana u obe zagrade ISTA, a samo jedan znak između njih različit (+ i −).',
      'Pogledaj zagradu sa MINUSOM (a − b): taj redosled tačno određuje a² − b²!',
      'Ako ispred proizvoda (a − b)(a + b) stoji minus, stavi rezultat u zagradu: −(a² − b²) = −a² + b²!',
      'Kod velikih brojeva tipa 98 · 102 potraži okrugli srednji broj (100).'
    ],
    checkTip:'Zlatni trik za (3 + x)(x − 3): zagrada sa minusom je (x − 3) ⇒ rezultat je x² − 9 (a NE 9 − x²)!',
    pitfall:'Velika zamka kod (2 + x)(2 − x) naspram (2 + x)(x − 2): prvi daje 4 − x², a drugi daje x² − 4! Uvek prati ZAGRADU SA MINUSOM!',
    wrongRight:[
      {wrong:'(3 + x)(x − 3) = 9 − x².',right:'(x + 3)(x − 3) = x² − 9!',why:'U zagradi sa minusom x je prvi a 3 je drugi, pa je x² − 9!'},
      {wrong:'(5a − 2)(5a + 2) = 5a² − 4.',right:'(5a)² − 2² = 25a² − 4!',why:'Kvadrira se ceo monom 5a, pa je (5a)² = 25a²!'}
    ],
    quickChecks:[
      {q:'Izračunaj: (4x − 5)(4x + 5).',a:'16x² − 25.'},
      {q:'Izračunaj bez digitrona: 68² − 32².',a:'(68 − 32)(68 + 32) = 36 · 100 = 3 600.'}
    ],
    remember:'(a − b)(a + b) = a² − b² — zagrada sa MINUSOM uvek diktira redosled kvadrata!',
    examples:[
      {
        title:'Množenje razlikom kvadrata i okrenuti članovi (Osnovni)',
        statement:'Primeni razliku kvadrata: a) (2x − 7)(2x + 7);  b) (5 + 3a)(3a − 5);  c) (√11 − 3)(√11 + 3).',
        steps:[
          'a) (2x)² − 7² = 4x² − 49.',
          'b) Prati zagradu sa minusom (3a − 5): (3a)² − 5² = 9a² − 25.',
          'c) (√11)² − 3² = 11 − 9 = 2.'
        ],
        answer:'a) 4x² − 49;  b) 9a² − 25;  c) 2.'
      },
      {
        title:'Kombinacija kvadrata binoma i razlike kvadrata (Srednji)',
        statement:'Uprosti izraz: (2x − 3)² − (2x − 5)(2x + 5) − 34.',
        steps:[
          '(2x − 3)² = 4x² − 12x + 9.',
          '(2x − 5)(2x + 5) = 4x² − 25 (držimo u zagradi zbog minusa!).',
          '4x² − 12x + 9 − (4x² − 25) − 34 = 4x² − 12x + 9 − 4x² + 25 − 34 = −12x.'
        ],
        answer:'−12x.'
      },
      {
        title:'Brzo računanje i lančana razlika kvadrata (Napredni)',
        statement:'a) Izračunaj: (83² − 17²) : 66.  b) Uprosti lančani proizvod: (x − 1)(x + 1)(x² + 1)(x⁴ + 1).',
        steps:[
          'a) 83² − 17² = (83 − 17)(83 + 17) = 66 · 100 ⇒ (66 · 100) : 66 = 100!',
          'b) (x − 1)(x + 1) = x² − 1 ⇒ (x² − 1)(x² + 1) = x⁴ − 1 ⇒ (x⁴ − 1)(x⁴ + 1) = x⁸ − 1!'
        ],
        answer:'a) 100;  b) x⁸ − 1.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Primeni razliku kvadrata: a) (x − 9)(x + 9);  b) (3a + 4b)(3a − 4b);  c) (7 + 2x)(2x − 7).',hint:'Prati zagradu sa minusom!',steps:['a) x² − 81.','b) 9a² − 16b².','c) 4x² − 49.'],answer:'a) x²−81;  b) 9a²−16b²;  c) 4x²−49.'},
      {level:'basic',prompt:'Izračunaj bez digitrona: a) 41 · 39;  b) 56² − 44².',hint:'41 · 39 = (40 + 1)(40 − 1);  56² − 44² = (56 − 44)(56 + 44)!',steps:['a) 1600 − 1 = 1599.','b) 12 · 100 = 1200.'],answer:'a) 1599;  b) 1200.'},
      {level:'medium',prompt:'Uprosti: (3x + 2)(3x − 2) − (3x − 1)².',hint:'Kvadrat binoma posle minusa stavi u zagradu!',steps:['(9x² − 4) − (9x² − 6x + 1) = 6x − 5.'],answer:'6x − 5.'},
      {level:'medium',prompt:'Reši jednačinu: (x − 4)(x + 4) − (x − 2)² = 12.',hint:'Kvadrati x² se poništavaju!',steps:['(x² − 16) − (x² − 4x + 4) = 12 ⇒ 4x − 20 = 12 ⇒ 4x = 32 ⇒ x = 8.'],answer:'x = 8.'},
      {level:'advanced',prompt:'Izračunaj tačnu vrednost izraza: (√13 − √5)(√13 + √5) + (2√3 + 1)(2√3 − 1).',hint:'Oba proizvoda su čiste razlike kvadrata!',steps:['(13 − 5) + (12 − 1) = 8 + 11 = 19.'],answer:'19.'},
      {level:'advanced',prompt:'a) Izračunaj: (1 − 1/2)(1 + 1/2) · (1 + 1/4) · (1 + 1/16).  b) Uprosti: (a − 2)(a + 2)(a² + 4).',hint:'Lančano: u a) (1 − 1/4)(1 + 1/4)(1 + 1/16) = 1 − 1/256; u b) (a − 2)(a + 2) = a² − 4 ⇒ (a² − 4)(a² + 4) = a⁴ − 16!',steps:['a) (1 − 1/4)(1 + 1/4)(1 + 1/16) = (1 − 1/16)(1 + 1/16) = 1 − 1/256 = 255/256.','b) (a² − 4)(a² + 4) = a⁴ − 16.'],answer:'a) 255/256;  b) a⁴ − 16.'}
    ]
  },

  /* ======================== 7. RASTAVLJANJE — IZVLAČENJE I GRUPISANJE ======================== */
  'g7-rastavljanje-izvlacenje':{
    richMode:true,
    svg:SVGS['g7-rastavljanje-izvlacenje'],
    summary:'Rastavljanje polinoma na činioce (faktorizacija) je OBRNUTI proces od množenja: pretvaramo zbir/razliku u PROIZVOD činilaca pomoću izvlačenja zajedničkog činioca i grupisanja!',
    realLife:'Faktorizacija omogućava rešavanje jednačina (npr. x(x − 5) = 0 ⇒ x = 0 ili x = 5), skraćivanje složenih formula u fizici i optimizaciju računanja u programima!',
    goals:[
      'Da izvučeš najveći zajednički monom (NZD koeficijenata + najmanji stepen svake zajedničke promenljive) ispred zagrade',
      'Da izvučeš zajednički binom (npr. (x − 2) ili suprotni binom (2 − x) = −(x − 2)) ispred zagrade',
      'Da rastaviš četvoročlani polinom metodom grupisanja po parovima'
    ],
    keyIdea:'Izvlačenje zajedničkog činioca je obrnuta distributivnost: ma + mb = m(a + b)! Kod 4 člana grupišemo ih u dva para tako da posle izvlačenja iz svakog para dobijemo POTPUNO ISTU zagradu!',
    formula:'ma + mb + mc = m(a + b + c)   |   ax + ay + bx + by = (x + y)(a + b)   |   b − a = −(a − b)',
    keyFacts:[
      'Šta izvlačimo? NZD brojevnih koeficijenata i NAJMANJI stepen svake promenljive koja postoji u SVIM članovima!',
      'Zlatno upozorenje: kad izvučeš ceo član (npr. 4x iz 8x² + 4x), na njegovom mestu u zagradi OBAVEZNO ostaje 1 (jer 4x : 4x = 1): 4x(2x + 1)!',
      'Trik sa suprotnim zagradama: a(x − 3) + b(3 − x) = a(x − 3) − b(x − 3) = (x − 3)(a − b)!',
      'Svaki rastavljeni rezultat možeš za 5 sekundi proveriti množenjem nazad!'
    ],
    visualTitle:'Četiri tehnike izvlačenja i grupisanja',
    visualLead:'Od najjednostavnijeg monoma do grupisanja 4 člana:',
    cases:[
      {label:'Zajednički monom',rule:'NZD brojeva + najmanji stepen svakog zajedničkog slova.',example:'12x³y − 18x²y² = 6x²y(2x − 3y)'},
      {label:'Ceo član ostavlja 1',rule:'Član podeljen samim sobom daje +1 ili −1 u zagradi!',example:'5a² − 5a = 5a(a − 1)'},
      {label:'Zajednički binom',rule:'Zagrada može biti zajednički činilac; pazi na b − a = −(a − b)!',example:'x(a − 2) − 3(2 − a) = (a − 2)(x + 3)'},
      {label:'Grupisanje (2 + 2)',rule:'Izvuci iz prvog i drugog para da dobiješ istu zagradu!',example:'x³ + 2x² − 3x − 6 = x²(x + 2) − 3(x + 2) = (x + 2)(x² − 3)'}
    ],
    strategy:[
      'Prvo pronađi NZD koeficijenata i najmanji stepen svake zajedničke promenljive.',
      'Svaki član polinoma podeli tim zajedničkim monomom i zapiši količnike u zagradu (proveri da broj članova u zagradi ostaje isti!).',
      'Kod 4 člana grupiši (1. i 2.) + (3. i 4.) — ako drugi par počinje minusom, izvuci NEGATIVAN činilac da se znaci u zagradama poklope!',
      'Pomnoži u glavi nazad da proveriš 100% tačnost!'
    ],
    checkTip:'Ako posle izvlačenja iz polinoma sa 3 člana u zagradi imaš samo 2 člana — odmah znaš da si negde zaboravio +1 ili −1!',
    pitfall:'Najčešća greška kod grupisanja: u x² − 2x − 3x + 6 iz drugog para učenik izvuče +3 umesto −3, pa dobije različite zagrade (x − 2) i (−x + 2)! Izvuci −3 ⇒ −3(x − 2)!',
    wrongRight:[
      {wrong:'6x² + 3x = 3x(2x).',right:'6x² + 3x = 3x(2x + 1)!',why:'Kada 3x podelimo sa 3x dobijamo 1, a ne 0 (provera: 3x · 2x = 6x², nedostaje +3x)!'},
      {wrong:'a(x − y) + b(y − x) = (x − y)(a + b).',right:'a(x − y) − b(x − y) = (x − y)(a − b)!',why:'(y − x) je SUPROTNO od (x − y), pa izvlačenje minusa menja +b u −b!'}
    ],
    quickChecks:[
      {q:'Rastavi na činioce: 8a³b − 12a²b² + 4ab.',a:'4ab(2a² − 3ab + 1).'},
      {q:'Rastavi grupisanjem: ax − ay − 2x + 2y.',a:'a(x − y) − 2(x − y) = (x − y)(a − 2).'}
    ],
    remember:'Izvuci NZD + najmanji stepen (ne zaboravi 1!), kod suprotnih zagrada okreni znak, a kod 4 člana grupiši 2 + 2!',
    examples:[
      {
        title:'Izvlačenje najvećeg zajedničkog monoma (Osnovni)',
        statement:'Rastavi na činioce: a) 15x³ − 10x² + 5x;  b) 12a²b³ − 18a³b².',
        steps:[
          'a) NZD(15, 10, 5) = 5, najmanji stepen je x ⇒ 5x(3x² − 2x + 1).',
          'b) NZD(12, 18) = 6, najmanji stepeni su a² i b² ⇒ 6a²b²(2b − 3a).'
        ],
        answer:'a) 5x(3x² − 2x + 1);  b) 6a²b²(2b − 3a).'
      },
      {
        title:'Zajednički binom i suprotne zagrade (Srednji)',
        statement:'Rastavi na činioce: a) 3x(x + 2) − 5(x + 2);  b) 2a(a − 4) + 3(4 − a).',
        steps:[
          'a) Zajednička zagrada je (x + 2) ⇒ (x + 2)(3x − 5).',
          'b) Zamenimo (4 − a) = −(a − 4): 2a(a − 4) − 3(a − 4) = (a − 4)(2a − 3).'
        ],
        answer:'a) (x + 2)(3x − 5);  b) (a − 4)(2a − 3).'
      },
      {
        title:'Rastavljanje grupisanjem i brzo računanje (Napredni)',
        statement:'a) Rastavi na činioce: 2x³ − 6x² − 5x + 15.  b) Izračunaj brzo bez digitrona: 37 · 48 + 37 · 52 − 27 · 100.',
        steps:[
          'a) Grupišimo: (2x³ − 6x²) − (5x − 15) = 2x²(x − 3) − 5(x − 3) = (x − 3)(2x² − 5).',
          'b) Iz prva dva izvuci 37: 37 · (48 + 52) − 27 · 100 = 37 · 100 − 27 · 100 = (37 − 27) · 100 = 1 000!'
        ],
        answer:'a) (x − 3)(2x² − 5);  b) 1 000.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Rastavi izvlačenjem zajedničkog činioca: a) 9x² − 6x;  b) 14a³b + 21a²b² − 7ab.',hint:'Ne zaboravi −1 na mestu −7ab!',steps:['a) 3x(3x − 2).','b) 7ab(2a² + 3ab − 1).'],answer:'a) 3x(3x − 2);  b) 7ab(2a² + 3ab − 1).'},
      {level:'basic',prompt:'Rastavi na činioce: a) a(x + 5) + b(x + 5);  b) 4x(y − 1) − (y − 1).',hint:'Ispred −(y − 1) stoji nevidljiva −1!',steps:['a) (x + 5)(a + b).','b) (y − 1)(4x − 1).'],answer:'a) (x + 5)(a + b);  b) (y − 1)(4x − 1).'},
      {level:'medium',prompt:'Rastavi na činioce: 5x(x − 3) − 2(3 − x).',hint:'(3 − x) = −(x − 3), pa −2 · (−1) daje +2!',steps:['5x(x − 3) + 2(x − 3) = (x − 3)(5x + 2).'],answer:'(x − 3)(5x + 2).'},
      {level:'medium',prompt:'Rastavi grupisanjem: xy + 3x + 2y + 6.',hint:'Izvuci x iz prva dva, +2 iz druga dva!',steps:['x(y + 3) + 2(y + 3) = (y + 3)(x + 2).'],answer:'(y + 3)(x + 2).'},
      {level:'advanced',prompt:'Rastavi grupisanjem: 3a³ − 6a² − 4a + 8.',hint:'Iz druga dva izvuci −4!',steps:['3a²(a − 2) − 4(a − 2) = (a − 2)(3a² − 4).'],answer:'(a − 2)(3a² − 4).'},
      {level:'advanced',prompt:'Rastavi na činioce pa reši jednačinu: x² − 7x = 0 (proizvod je 0 kad je bar jedan činilac 0!).',hint:'Izvuci x ispred zagrade: x(x − 7) = 0!',steps:['x(x − 7) = 0 ⇒ x₁ = 0 ili x − 7 = 0 ⇒ x₂ = 7.'],answer:'x ∈ {0, 7}.'}
    ]
  },

  /* ======================== 8. RASTAVLJANJE PRIMENOM FORMULA ======================== */
  'g7-rastavljanje-formule':{
    richMode:true,
    svg:SVGS['g7-rastavljanje-formule'],
    summary:'Kompletna strategija rastavljanja polinoma spaja SVA 3 alata: (1) prvo izvuci zajednički činilac, (2) 2 člana → razlika kvadrata a² − b², (3) 3 člana → kvadrat binoma a² ± 2ab + b²!',
    realLife:'Ovaj postupak je temelj za rešavanje složenijih jednačina i za skraćivanje algebarskih razlomaka u srednjoj školi!',
    goals:[
      'Da rastaviš binom primenom razlike kvadrata a² − b² = (a − b)(a + b) (uključujući rastavljanje do kraja, npr. x⁴ − 16)',
      'Da prepoznaš potpun kvadrat trinom a² ± 2ab + b² i zapišeš ga kao (a ± b)²',
      'Da kombinuješ izvlačenje zajedničkog činioca, grupisanje i formule za potpuno rastavljanje polinoma'
    ],
    keyIdea:'Uvek proveravaj ovim TAČNIM redosledom: (1) Može li se izvući zajednički činilac? (2) Ako ima 2 člana sa minusom → razlika kvadrata! (3) Ako ima 3 člana → proveri da li je srednji ±2ab za kvadrat binoma! (4) Proveri može li se neki činilac rastaviti JOŠ JEDNOM!',
    formula:'a² − b² = (a − b)(a + b)   |   a² ± 2ab + b² = (a ± b)²   |   x⁴ − 1 = (x − 1)(x + 1)(x² + 1)',
    keyFacts:[
      'NIKAD ne preskači 1. korak (izvlačenje): u 3x² − 27 brojevi 3 i 27 nisu kvadrati, ali čim izvučeš 3 dobijaš 3(x² − 9) = 3(x − 3)(x + 3)!',
      'Rastavljaj DO KRAJA: x⁴ − 16 = (x² − 4)(x² + 4) NIJE gotovo — (x² − 4) je opet razlika kvadrata ⇒ (x − 2)(x + 2)(x² + 4)!',
      'Test za kvadrat binoma na 3 člana (npr. 4x² − 12x + 9): prvi je (2x)², poslednji je 3², a srednji MORA biti 2 · (2x) · 3 = 12x ✓ ⇒ (2x − 3)²!',
      'Zbir kvadrata (x² + 4, a² + 9) se NE MOŽE rastaviti na činioce u skupu realnih brojeva!'
    ],
    visualTitle:'Četiri zlatna obrasca potpunog rastavljanja',
    visualLead:'Uvek kreni od zajedničkog činioca, pa primeni formulu:',
    cases:[
      {label:'Izvlačenje + razlika kvadrata',rule:'Prvo izvuci zajednički broj/slovo, pa a² − b²!',example:'5x² − 20 = 5(x² − 4) = 5(x − 2)(x + 2)'},
      {label:'Kvadrat binoma (3 člana)',rule:'Proveri da li je srednji član tačno ±2ab!',example:'9a² + 24a + 16 = (3a + 4)²'},
      {label:'Dvostruka razlika kvadrata',rule:'Rastavi a⁴ − b⁴ DVA puta do kraja!',example:'x⁴ − 1 = (x² − 1)(x² + 1) = (x − 1)(x + 1)(x² + 1)'},
      {label:'Grupisanje + razlika kvadrata',rule:'Grupiši 3 + 1 (kvadrat binoma minus kvadrat) ili 2 + 2!',example:'x² − 6x + 9 − y² = (x − 3)² − y² = (x − 3 − y)(x − 3 + y)'}
    ],
    strategy:[
      'KORAK 1: Uvek prvo izvuci najveći zajednički činilac (monom ili −1 ako je vodeći negativan).',
      'KORAK 2: Izbroj članove u zagradi: 2 člana → proveri razliku kvadrata; 3 člana → proveri kvadrat binoma; 4 člana → grupisanje.',
      'KORAK 3: Pogledaj svaku dobijenu zagradu — da li se može rastaviti JOŠ JEDNOM (npr. x² − 4)?',
      'KORAK 4: Za brzu proveru ubaci mali broj (npr. x = 2) u početni i rastavljeni izraz!'
    ],
    checkTip:'Kod trinoma x² − 6x + 9 proveri srednji član: 2 · x · 3 = 6x ✓ ⇒ (x − 3)². Ali x² − 5x + 9 NIJE kvadrat binoma jer 5x ≠ 6x!',
    pitfall:'Dve česte greške: (1) ostavljanje nerastavljenog (x² − 4) u x⁴ − 16, i (2) pogrešno „rastavljanje“ zbira kvadrata x² + 9 kao (x + 3)(x + 3) — provera daje x² + 6x + 9 ≠ x² + 9!',
    wrongRight:[
      {wrong:'x² + 16 = (x + 4)(x + 4).',right:'x² + 16 se NE može rastaviti u R (zbir kvadrata!).',why:'(x + 4)² = x² + 8x + 16 ≠ x² + 16; formula važi SAMO za RAZLIKU kvadrata x² − 16!'},
      {wrong:'2x² − 18 = (2x − 9)(2x + 9).',right:'2x² − 18 = 2(x² − 9) = 2(x − 3)(x + 3)!',why:'Prvo moraš izvući zajednički činilac 2 (2 nije potpun kvadrat celog broja)!'}
    ],
    quickChecks:[
      {q:'Rastavi potpuno na činioce: 3x² − 12x + 12.',a:'3(x² − 4x + 4) = 3(x − 2)².'},
      {q:'Rastavi potpuno na činioce: a³ − 9a.',a:'a(a² − 9) = a(a − 3)(a + 3).'}
    ],
    remember:'Redosled za 100% uspeh: (1) Izvuci zajednički → (2) Razlika kvadrata / Kvadrat binoma / Grupisanje → (3) Rastavi do kraja!',
    examples:[
      {
        title:'Izvlačenje + razlika kvadrata i kvadrat binoma (Osnovni)',
        statement:'Rastavi potpuno na činioce: a) 4x² − 36;  b) 2a² + 12a + 18;  c) x³ − 16x.',
        steps:[
          'a) 4(x² − 9) = 4(x − 3)(x + 3).',
          'b) 2(a² + 6a + 9) = 2(a + 3)².',
          'c) x(x² − 16) = x(x − 4)(x + 4).'
        ],
        answer:'a) 4(x−3)(x+3);  b) 2(a+3)²;  c) x(x−4)(x+4).'
      },
      {
        title:'Razlika kvadrata sa zagradom i x⁴ − 16 (Srednji)',
        statement:'Rastavi potpuno na činioce: a) (x + 2)² − 9;  b) x⁴ − 16.',
        steps:[
          'a) Ovde je A = (x + 2), B = 3 ⇒ (x + 2 − 3)(x + 2 + 3) = (x − 1)(x + 5).',
          'b) x⁴ − 16 = (x² − 4)(x² + 4) = (x − 2)(x + 2)(x² + 4).'
        ],
        answer:'a) (x − 1)(x + 5);  b) (x − 2)(x + 2)(x² + 4).'
      },
      {
        title:'Grupisanje 3 + 1 i primena u jednačini (Napredni)',
        statement:'a) Rastavi na činioce: x² + 4x + 4 − y².  b) Rastavljanjem reši jednačinu: x³ − 9x = 0.',
        steps:[
          'a) Prva tri člana su kvadrat binoma: (x + 2)² − y² = (x + 2 − y)(x + 2 + y).',
          'b) x(x² − 9) = 0 ⇒ x(x − 3)(x + 3) = 0.',
          'b) Proizvod je 0 kad je bilo koji činilac 0 ⇒ x₁ = 0, x₂ = 3, x₃ = −3!'
        ],
        answer:'a) (x + 2 − y)(x + 2 + y);  b) x ∈ {−3, 0, 3}.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Rastavi na činioce: a) 25x² − 9;  b) x² − 14x + 49;  c) 4a² + 12a + 9.',hint:'a) razlika kvadrata; b) i c) kvadrat binoma!',steps:['a) (5x − 3)(5x + 3).','b) (x − 7)².','c) (2a + 3)².'],answer:'a) (5x−3)(5x+3);  b) (x−7)²;  c) (2a+3)².'},
      {level:'basic',prompt:'Rastavi potpuno: a) 5a² − 45;  b) 3x² − 18x + 27.',hint:'Prvo izvuci zajednički broj!',steps:['a) 5(a² − 9) = 5(a − 3)(a + 3).','b) 3(x² − 6x + 9) = 3(x − 3)².'],answer:'a) 5(a−3)(a+3);  b) 3(x−3)².'},
      {level:'medium',prompt:'Rastavi potpuno: a) 2x³ − 8x;  b) (2x − 1)² − 16.',hint:'a) Prvo izvuci 2x; b) 16 = 4²!',steps:['a) 2x(x² − 4) = 2x(x − 2)(x + 2).','b) (2x − 1 − 4)(2x − 1 + 4) = (2x − 5)(2x + 3).'],answer:'a) 2x(x−2)(x+2);  b) (2x−5)(2x+3).'},
      {level:'medium',prompt:'Rastavi potpuno do kraja: a) a⁴ − 81;  b) x³ + 2x² − x − 2.',hint:'a) 81 = 9² = 3⁴; b) grupiši (x³ + 2x²) − (x + 2)!',steps:['a) (a² − 9)(a² + 9) = (a − 3)(a + 3)(a² + 9).','b) x²(x + 2) − 1(x + 2) = (x + 2)(x² − 1) = (x + 2)(x − 1)(x + 1).'],answer:'a) (a−3)(a+3)(a²+9);  b) (x+2)(x−1)(x+1).'},
      {level:'advanced',prompt:'Rastavi na činioce: a² − 8a + 16 − 9b².',hint:'Prva tri člana su (a − 4)², a 9b² = (3b)²!',steps:['(a − 4)² − (3b)² = (a − 4 − 3b)(a − 4 + 3b).'],answer:'(a − 4 − 3b)(a − 4 + 3b).'},
      {level:'advanced',prompt:'Rastavljanjem na činioce reši jednačinu u skupu R: 2x³ − 50x = 0.',hint:'Izvuci 2x, pa primeni razliku kvadrata!',steps:['2x(x² − 25) = 0 ⇒ 2x(x − 5)(x + 5) = 0 ⇒ x ∈ {−5, 0, 5}.'],answer:'x ∈ {−5, 0, 5}.'}
    ]
  }
});

const items=[
  ['g7-algebarski-izrazi',null,L('Algebarski izrazi i brojevna vrednost izraza','Алгебарски изрази и бројевна вредност израза')],
  ['g7-monomi',null,L('Monomi — stepen, slični monomi i operacije','Мономи — степен, слични мономи и операције')],
  ['g7-polinomi-sabiranje',null,L('Polinomi — sabiranje i oduzimanje','Полиноми — сабирање и одузимање')],
  ['g7-polinomi-mnozenje',null,L('Množenje polinoma monomom i polinomom','Множење полинома мономом и полиномом')],
  ['g7-kvadrat-binoma',null,L('Kvadrat binoma (a ± b)²','Квадрат бинома (a ± b)²')],
  ['g7-razlika-kvadrata',null,L('Razlika kvadrata a² − b²','Разлика квадрата a² − b²')],
  ['g7-rastavljanje-izvlacenje',null,L('Rastavljanje polinoma izvlačenjem i grupisanjem','Растављање полинома извлачењем и груписањем')],
  ['g7-rastavljanje-formule',null,L('Rastavljanje polinoma primenom formula','Растављање полинома применом формула')],
  ['g7-priprema-pismeni-3',null,L('Priprema za 3. pismeni zadatak (Polinomi i rastavljanje)','Припрема за 3. писмени задатак (Полиноми и растављање)'),'practice'],
  ['g7-test-polinomi',null,L('Završni test — Polinomi','Завршни тест — Полиноми'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Polinomi (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Полиноми (Група А и Група Б · 100 поена · А4 штампа).')
      : kind==='practice'
        ? L('Opširna priprema za 3. pismeni zadatak: 9 slajdova strategije, 3 rešena primera i 6 zadataka za svesku.','Опширна припрема за 3. писмени задатак: 9 слајдова стратегије, 3 решена примера и 6 задатака за свеску.')
        : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G7.registerAreaModule('polinomi',{items,lessons});
})();
