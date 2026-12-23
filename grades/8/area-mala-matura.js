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
  'g8-mm-brojevi':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Mala matura — Brojevi, procenti, stepeni i koreni':'Мала матура — Бројеви, проценти, степени и корени'}</text>
    <rect x="26" y="54" width="206" height="190" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="129" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'SKUPOVI I PROCENTI':'СКУПОВИ И ПРОЦЕНТИ'}</text>
    <text x="129" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">N ⊂ Z ⊂ Q ⊂ R</text>
    <text x="129" y="138" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#0d6e7a">${s==='latn'?'Sniženje p%: × (1 − p/100)':'Снижење p%: × (1 − p/100)'}</text>
    <text x="129" y="164" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#059669">${s==='latn'?'Poskupljenje p%: × (1 + p/100)':'Поскупљење p%: × (1 + p/100)'}</text>
    <text x="129" y="196" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#e11d48">${s==='latn'?'Razmera: a : b = c : d ⇒ ad = bc':'Размера: a : b = c : d ⇒ ad = bc'}</text>
    <text x="129" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">−20% ${s==='latn'?'pa':'па'} −10% ⇒ × 0,72 (${s==='latn'?'NE':'НЕ'} −30%!)</text>
    <rect x="248" y="54" width="206" height="190" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="351" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'STEPENI I KORENI':'СТЕПЕНИ И КОРЕНИ'}</text>
    <text x="351" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="var(--ppt-svg-ink)">aᵐ · aⁿ = aᵐ⁺ⁿ   |   a⁻ⁿ = 1/aⁿ</text>
    <text x="351" y="138" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">a · 10ⁿ   (1 ≤ a &lt; 10)</text>
    <text x="351" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">√(a²) = |a|   |   √(ab) = √a·√b</text>
    <text x="351" y="198" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">√(a² + b²) ≠ a + b !</text>
    <text x="351" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">a⁰ = 1 (${s==='latn'?'za':'за'} a ≠ 0)</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Domen Brojevi nosi 4–5 lakih i srednjih bodova — čista preciznost!':'Домен Бројеви носи 4–5 лаких и средњих бодова — чиста прецизност!'}</text>
  `,'Mala matura — Brojevi i operacije'),

  'g8-mm-algebra':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Mala matura — Polinomi, funkcije i sistemi':'Мала матура — Полиноми, функције и системи'}</text>
    <rect x="26" y="54" width="206" height="190" rx="14" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="129" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'POLINOMI I JEDNAČINE':'ПОЛИНОМИ И ЈЕДНАЧИНЕ'}</text>
    <text x="129" y="110" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="var(--ppt-svg-ink)">(a ± b)² = a² ± 2ab + b²</text>
    <text x="129" y="140" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">a² − b² = (a − b)(a + b)</text>
    <text x="129" y="172" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#0d6e7a">${s==='latn'?'Nejednačina: ÷(−) OKREĆE znak!':'Неједначина: ÷(−) ОКРЕЋЕ знак!'}</text>
    <text x="129" y="204" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Razlomci ⇒ množi sa NZS!':'Разломци ⇒ множи са НЗС!'}</text>
    <text x="129" y="228" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="#059669">${s==='latn'?'Uvek uradi proveru u početnoj!':'Увек уради проверу у почетној!'}</text>
    <rect x="248" y="54" width="206" height="190" rx="14" fill="rgba(5,150,105,0.08)" stroke="#059669" stroke-width="1.8"/>
    <text x="351" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'FUNKCIJA I SISTEMI':'ФУНКЦИЈА И СИСТЕМИ'}</text>
    <text x="351" y="110" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">y = kx + n</text>
    <text x="351" y="140" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.2" font-weight="700" fill="#5528c9">k &gt; 0 ↗ | k &lt; 0 ↘ | x₀ = −n/k</text>
    <text x="351" y="170" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#0d6e7a">${s==='latn'?'Paralelne: k₁ = k₂, n₁ ≠ n₂':'Паралелне: k₁ = k₂, n₁ ≠ n₂'}</text>
    <text x="351" y="200" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#e11d48">${s==='latn'?'Sistem: zamena ili suprotni':'Систем: замена или супротни'}</text>
    <text x="351" y="228" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Presek pravih = rešenje (x, y)':'Пресек правих = решење (x, y)'}</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Algebra + funkcije nose oko 5 bodova — zamena broja proverava sve!':'Алгебра + функције носе око 5 бодова — замена броја проверава све!'}</text>
  `,'Mala matura — Algebra i funkcije'),

  'g8-mm-planimetrija':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Mala matura — Geometrija u ravni (5–8. razred)':'Мала матура — Геометрија у равни (5–8. разред)'}</text>
    <rect x="26" y="54" width="136" height="190" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="94" y="78" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='latn'?'UGLOVI I △':'УГЛОВИ И △'}</text>
    <text x="94" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-ink)">α + β + γ = 180°</text>
    <text x="94" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#e11d48">a² + b² = c²</text>
    <text x="94" y="164" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#0d6e7a">h<tspan dy="3" font-size="8.5">c</tspan><tspan dy="-3"> = ab / c</tspan></text>
    <text x="94" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">S<tspan dy="3" font-size="8.5">n</tspan><tspan dy="-3"> = (n−2)·180°</tspan></text>
    <text x="94" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">D<tspan dy="3" font-size="8">n</tspan><tspan dy="-3"> = n(n−3)/2</tspan></text>
    <rect x="172" y="54" width="136" height="190" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="240" y="78" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">${s==='latn'?'POVRŠINE I KRUG':'ПОВРШИНЕ И КРУГ'}</text>
    <text x="240" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-ink)">P<tspan dy="3" font-size="8">△</tspan><tspan dy="-3"> = ah/2</tspan></text>
    <text x="240" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-ink)">P<tspan dy="3" font-size="8">${s==='latn'?'tr':'тр'}</tspan><tspan dy="-3"> = (a+b)h/2</tspan></text>
    <text x="240" y="164" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#5528c9">P<tspan dy="3" font-size="8">${s==='latn'?'romb':'ромб'}</tspan><tspan dy="-3"> = d₁d₂/2</tspan></text>
    <text x="240" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">O=2rπ | P=r²π</text>
    <text x="240" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="#e11d48">α<tspan dy="3" font-size="7.5">${s==='latn'?'c':'ц'}</tspan><tspan dy="-3"> = 2·β</tspan><tspan dy="3" font-size="7.5">${s==='latn'?'p':'п'}</tspan></text>
    <rect x="318" y="54" width="136" height="190" rx="14" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="386" y="78" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'SLIČNOST':'СЛИЧНОСТ'}</text>
    <text x="386" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'UU | SUS | SSS':'УУ | СУС | ССС'}</text>
    <text x="386" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#0d6e7a">O₁ / O₂ = k</text>
    <text x="386" y="164" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">P₁ / P₂ = k²</text>
    <text x="386" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#5528c9">h² = p · q</text>
    <text x="386" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">a² = c·p, b² = c·q</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Uvek nacrtaj skicu, upiši prave uglove i potraži Pitagorinu trojku!':'Увек нацртај скицу, упиши праве углове и потражи Питагорину тројку!'}</text>
  `,'Mala matura — Geometrija u ravni'),

  'g8-mm-stereometrija':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Mala matura — 3D tela i pretvaranje jedinica':'Мала матура — 3D тела и претварање јединица'}</text>
    <rect x="26" y="54" width="210" height="190" rx="14" fill="rgba(5,150,105,0.08)" stroke="#059669" stroke-width="1.8"/>
    <text x="131" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'3D TELA (SAŽETAK)':'3D ТЕЛА (САЖЕТАК)'}</text>
    <text x="131" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Prizma':'Призма'}: 2B+M | B·H</text>
    <text x="131" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'Piramida':'Пирамида'}: B+M | B·H/3</text>
    <text x="131" y="164" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='latn'?'Valjak':'Ваљак'}: 2rπ(r+H) | r²πH</text>
    <text x="131" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">${s==='latn'?'Kupa':'Купа'}: rπ(r+s) | r²πH/3</text>
    <text x="131" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">${s==='latn'?'Lopta':'Лопта'}: 4R²π | (4/3)R³π</text>
    <rect x="248" y="54" width="206" height="190" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="351" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'PRETVARANJE JEDINICA':'ПРЕТВАРАЊЕ ЈЕДИНИЦА'}</text>
    <text x="351" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">1 m = 10 dm = 100 cm</text>
    <text x="351" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">1 m² = 100 dm² | 1 ha = 100 a</text>
    <text x="351" y="164" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">1 dm³ = 1 l = 1 000 cm³</text>
    <text x="351" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">1 m³ = 1 000 l</text>
    <text x="351" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">1 h = 60 min | 3,6 km/h = 1 m/s</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Pre računanja SVE mere pretvori u ISTU jedinicu (npr. dm za litre)!':'Пре рачунања СВЕ мере претвори у ИСТУ јединицу (нпр. dm за литре)!'}</text>
  `,'Mala matura — Stereometrija i merenje'),

  'g8-mm-podaci':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Mala matura — Obrada podataka i dijagrami':'Мала матура — Обрада података и дијаграми'}</text>
    <line x1="46" y1="214" x2="220" y2="214" stroke="var(--ppt-svg-ink)" stroke-width="2"/>
    <line x1="46" y1="74" x2="46" y2="214" stroke="var(--ppt-svg-ink)" stroke-width="2"/>
    <rect x="64" y="164" width="28" height="50" rx="4" fill="#5528c9" opacity="0.85"/>
    <rect x="104" y="114" width="28" height="100" rx="4" fill="#0d6e7a" opacity="0.85"/>
    <rect x="144" y="90" width="28" height="124" rx="4" fill="#e11d48" opacity="0.85"/>
    <rect x="184" y="138" width="28" height="76" rx="4" fill="#059669" opacity="0.85"/>
    <text x="78" y="158" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="800" fill="#5528c9">4</text>
    <text x="118" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="800" fill="#0d6e7a">8</text>
    <text x="158" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="800" fill="#e11d48">10</text>
    <text x="198" y="132" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="800" fill="#059669">6</text>
    <text x="78" y="230" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">2</text>
    <text x="118" y="230" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">3</text>
    <text x="158" y="230" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">4</text>
    <text x="198" y="230" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">5</text>
    <rect x="242" y="54" width="212" height="190" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="348" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'TRI MERE SREDINE':'ТРИ МЕРЕ СРЕДИНЕ'}</text>
    <text x="348" y="110" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Prosek: zbir / broj podataka':'Просек: збир / број података'}</text>
    <text x="348" y="140" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='latn'?'Medijana: SREDNJI (sortirano!)':'Медијана: СРЕДЊИ (сортирано!)'}</text>
    <text x="348" y="170" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'Mod: NAJČEŠĆA vrednost':'Мод: НАЈЧЕШЋА вредност'}</text>
    <line x1="262" y1="186" x2="434" y2="186" stroke="var(--ppt-svg-border)" stroke-width="1.3"/>
    <text x="348" y="210" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">${s==='latn'?'Kružni dijagram: 1% = 3,6°':'Кружни дијаграм: 1% = 3,6°'}</text>
    <text x="348" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">25% = 90° | 50% = 180°</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Kod medijane UVEK prvo poređaj brojeve od najmanjeg ka najvećem!':'Код медијане УВЕК прво поређај бројеве од најмањег ка највећем!'}</text>
  `,'Mala matura — Obrada podataka'),

  'g8-mm-strategija':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Strategija Male mature (120 min · 20 zadataka)':'Стратегија Мале матуре (120 мин · 20 задатака)'}</text>
    <rect x="26" y="54" width="136" height="190" rx="14" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.8"/>
    <text x="94" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'1. PROLAZ (35 min)':'1. ПРОЛАЗ (35 мин)'}</text>
    <text x="94" y="110" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Osnovni nivo':'Основни ниво'}</text>
    <text x="94" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#059669">${s==='latn'?'8–9 zadataka':'8–9 задатака'}</text>
    <text x="94" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Sigurni bodovi':'Сигурни бодови'}</text>
    <text x="94" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Bez žurbe!':'Без журбе!'}</text>
    <text x="94" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">${s==='latn'?'✓ 45% testa!':'✓ 45% теста!'}</text>
    <rect x="172" y="54" width="136" height="190" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="240" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'2. PROLAZ (50 min)':'2. ПРОЛАЗ (50 мин)'}</text>
    <text x="240" y="110" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Srednji nivo':'Средњи ниво'}</text>
    <text x="240" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#5528c9">${s==='latn'?'7–8 zadataka':'7–8 задатака'}</text>
    <text x="240" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Piši postupak':'Пиши поступак'}</text>
    <text x="240" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Crtaj skice!':'Цртај скице!'}</text>
    <text x="240" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#5528c9">${s==='latn'?'✓ do 80%!':'✓ до 80%!'}</text>
    <rect x="318" y="54" width="136" height="190" rx="14" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="386" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'3. PROLAZ (35 min)':'3. ПРОЛАЗ (35 мин)'}</text>
    <text x="386" y="110" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Napredni + Provera':'Напредни + Провера'}</text>
    <text x="386" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#e11d48">3–4 + 15 min</text>
    <text x="386" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Prepiši hemijskom':'Препиши хемијском'}</text>
    <text x="386" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Proveri jedinice!':'Провери јединице!'}</text>
    <text x="386" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#e11d48">★ 100%!</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Nikad ne gubi 20 min na 1 zadatku — preskoči, pa se vrati na kraju!':'Никад не губи 20 мин на 1 задатку — прескочи, па се врати на крају!'}</text>
  `,'Strategija polaganja Male mature')
};

R({
  /* ======================== 1. MALA MATURA: BROJEVI I OPERACIJE ======================== */
  'g8-mm-brojevi':{
    richMode:true,
    svg:SVGS['g8-mm-brojevi'],
    summary:'Prvi maturski domen obuhvata skupove N ⊂ Z ⊂ Q ⊂ R, redosled operacija sa razlomcima i decimalnim brojevima, procente i uzastopna sniženja, razmeru i proporciju, stepene sa celim izložiocem, standardni zapis i kvadratne korene!',
    realLife:'Popusti u radnjama, porez (PDV 20%), razmera mape, kamata, naučni zapis ogromnih i sićušnih brojeva — to su najsigurniji zadaci za brze i čiste bodove na Završnom ispitu!',
    goals:[
      'Da bez greške izračunaš mešovite brojevne izraze (razlomci, negativni brojevi, stepeni i koreni)',
      'Da rešiš probleme sa procentima (stara cena pre sniženja, dva uzastopna popusta) i proporcijom',
      'Da sigurno koristiš pravila za stepene sa celim izložiocem, standardni zapis a · 10ⁿ i racionalisanje'
    ],
    keyIdea:'U domenu Brojevi većina grešaka nije iz neznanja, već iz brzopletosti: zaboravljen minus, pogrešan redosled operacija ili sabiranje dva uzastopna procenta (−20% pa −10% NIJE −30%, već 0,8 · 0,9 = 0,72 ⇒ ukupno −28%)!',
    formula:'N ⊂ Z ⊂ Q ⊂ R   |   p%: ×(1 ± p/100)   |   a⁻ⁿ = 1/aⁿ   |   √(a²) = |a|',
    keyFacts:[
      'Redosled operacija: 1) zagrade, 2) stepeni i koreni, 3) množenje i deljenje sleva nadesno, 4) sabiranje i oduzimanje.',
      'Uzastopne promene procenata se MNOŽE kao koeficijenti (npr. +25% pa −20% daje 1,25 · 0,80 = 1,00 ⇒ cena se vraća na početnu!).',
      'Kod standardnog zapisa a · 10ⁿ OBAVEZNO važi 1 ≤ a < 10 (npr. 0,0045 = 4,5 · 10⁻³, a 340 000 = 3,4 · 10⁵).',
      'PAŽNJA kod korena: √(a² + b²) NIKADA nije a + b! Prvo izračunaj zbir pod korenom (npr. √(9 + 16) = √25 = 5, NE 3 + 4 = 7!).'
    ],
    visualTitle:'Četiri najčešća maturska zadatka iz Brojeva',
    visualLead:'Prepoznaj tip zadatka i odmah primeni provereni algoritam:',
    cases:[
      {label:'Razlomci i decimalni',rule:'Pretvori sve u razlomke ili sve u decimale — pa tek računaj!',example:'(1/2 + 0,25) : 3/4 = (3/4) · (4/3) = 1'},
      {label:'Stara cena i dva popusta',rule:'Stara cena x: nova = x · (1 − p₁/100) · (1 − p₂/100)!',example:'Posle −20% košta 3 200 ⇒ 0,8x = 3 200 ⇒ x = 4 000'},
      {label:'Stepeni i standardni zapis',rule:'Svedi na istu osnovu (2, 3, 5, 10) i saberi/oduzmi izložioce!',example:'(2⁵ · 2⁻²) / 2⁴ = 2⁻¹ = 1/2 = 0,5'},
      {label:'Kvadratni koreni',rule:'Izvuci potpuni kvadrat (√50 = 5√2), pa sabiraj slične!',example:'√50 − √18 + √8 = 5√2 − 3√2 + 2√2 = 4√2'}
    ],
    strategy:[
      'Kod brojevnog izraza pre računanja zaokruži sve minuse ispred zagrada i razlomačkih crta!',
      'Kod procenata uvek odredi ŠTA je 100% (osnovica): kod poskupljenja/sniženja 100% je UVEK POČETNA cena!',
      'Kod negativnog izložioca pamti: (a/b)⁻ⁿ = (b/a)ⁿ — negativan izložilac OKREĆE razlomak, NE menja znak broja!',
      'Proveri približnu veličinu rezultata: ako dobiješ da je cena posle popusta VEĆA od početne, odmah znaš da je greška!'
    ],
    checkTip:'Brza provera: za 20% popusta nova cena je 4/5 stare, pa je stara cena 5/4 (tj. +25%!) nove — nikad nemoj samo dodati 20% na sniženu cenu!',
    pitfall:'Tri najskuplje zamke u Brojevima: 1) −3² = −9, a (−3)² = +9; 2) 2⁻³ = 1/8 (NE −8!); 3) √(3² + 4²) = 5 (NE 7!).',
    wrongRight:[
      {wrong:'Jakna je pojeftinila 20% i sad košta 4 000 din ⇒ bila je 4 000 + 20% = 4 800 din.',right:'4 000 din je 80% stare cene ⇒ 0,8x = 4 000 ⇒ x = 5 000 din!',why:'20% od 5 000 je 1 000 (5 000 − 1 000 = 4 000), a 20% od 4 000 je samo 800!'},
      {wrong:'(−2)⁻³ = +8  ili  −3² = +9.',right:'(−2)⁻³ = 1 / (−2)³ = −1/8;   −3² = −(3 · 3) = −9!',why:'Minus bez zagrade se ne kvadrira, a negativan izložilac daje recipročan broj!'}
    ],
    quickChecks:[
      {q:'Koliko je (−3)² − 3² + 2⁻² · 8?',a:'9 − 9 + (1/4) · 8 = 0 + 2 = 2.'},
      {q:'Cena je snižena za 20%, a zatim još za 25%. Za koliko je procenata ukupno snižena?',a:'0,80 · 0,75 = 0,60 ⇒ snižena je ukupno za 40% (NE 45%!).'}
    ],
    remember:'Procenti se množe (0,8·0,75=0,60); −3² = −9; a⁻ⁿ = 1/aⁿ; √(a²+b²) ≠ a+b!',
    examples:[
      {
        title:'Mešoviti brojevni izraz sa stepenima (Osnovni)',
        statement:'Izračunaj tačnu vrednost izraza: A = (3/4 − 0,5) : (1/2)² + (−2)³ · (1/4).',
        steps:[
          '3/4 − 0,5 = 3/4 − 2/4 = 1/4;  (1/2)² = 1/4 ⇒ prvi deo je (1/4) : (1/4) = 1.',
          '(−2)³ · (1/4) = (−8) · (1/4) = −2 ⇒ A = 1 + (−2) = −1.'
        ],
        answer:'A = −1.'
      },
      {
        title:'Dva uzastopna sniženja i stara cena (Srednji)',
        statement:'Bicikl je najpre pojeftinio 20%, a zatim je nova cena snižena za još 10% i iznosi 21 600 din. Kolika je bila početna cena bicikla?',
        steps:[
          'Ukupni koeficijent cene je 0,80 · 0,90 = 0,72 (ukupno sniženje je 28%).',
          '0,72 · x = 21 600 ⇒ x = 21 600 / 0,72 = 30 000 dinara.'
        ],
        answer:'30 000 dinara.'
      },
      {
        title:'Koreni i racionalisanje (Napredni)',
        statement:'Izračunaj tačnu vrednost izraza: B = √75 − √27 + 6/√3.',
        steps:[
          '√75 = √(25·3) = 5√3;  √27 = √(9·3) = 3√3.',
          'Racionališemo: 6/√3 = (6√3)/3 = 2√3.',
          'B = 5√3 − 3√3 + 2√3 = 4√3.'
        ],
        answer:'B = 4√3.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: (1/3 + 1/6) · 4 − 1,5.',hint:'1/3 + 1/6 = 1/2!',steps:['(1/2)·4 − 1,5 = 2 − 1,5 = 0,5.'],answer:'0,5 (ili 1/2).'},
      {level:'basic',prompt:'Zapiši u standardnom zapisu i izračunaj: (4 · 10⁵) · (3 · 10⁻²).',hint:'4 · 3 = 12 = 1,2 · 10¹!',steps:['12 · 10³ = 1,2 · 10⁴ (= 12 000).'],answer:'1,2 · 10⁴.'},
      {level:'medium',prompt:'Posle poskupljenja od 25% ulaznica košta 1 500 din. Koliko je koštala pre poskupljenja?',hint:'1,25 · x = 1 500!',steps:['x = 1 500 / 1,25 = 1 200 din.'],answer:'1 200 din.'},
      {level:'medium',prompt:'Izračunaj vrednost izraza: (3⁴ · 9⁻¹) / 3² + 5⁰.',hint:'9⁻¹ = 3⁻² i 5⁰ = 1!',steps:['(3⁴ · 3⁻²)/3² + 1 = 3²/3² + 1 = 1 + 1 = 2.'],answer:'2.'},
      {level:'advanced',prompt:'Izračunaj: √50 + √32 − 10/√2.',hint:'√50 = 5√2, √32 = 4√2, 10/√2 = 5√2!',steps:['5√2 + 4√2 − 5√2 = 4√2.'],answer:'4√2.'},
      {level:'advanced',prompt:'Tri broja su u razmeri 2 : 3 : 5, a njihov zbir je 180. Odredi razliku najvećeg i najmanjeg broja.',hint:'2k + 3k + 5k = 180 ⇒ 10k = 180 ⇒ k = 18!',steps:['Brojevi su 36, 54 i 90 ⇒ 90 − 36 = 54.'],answer:'54.'}
    ]
  },

  /* ======================== 2. MALA MATURA: ALGEBRA I FUNKCIJE ======================== */
  'g8-mm-algebra':{
    richMode:true,
    svg:SVGS['g8-mm-algebra'],
    summary:'Drugi maturski domen povezuje 7. i 8. razred: polinome, kvadrat binoma (a ± b)², razliku kvadrata a² − b², rastavljanje na činioce, linearne jednačine i nejednačine, linearnu funkciju y = kx + n i sisteme dve jednačine!',
    realLife:'Modeliranje cena i tarifa (y = kx + n), susreti vozila, računanje brzina i broja ulaznica pomoću sistema — sve to je srce algebre na Završnom ispitu!',
    goals:[
      'Da sigurno sređuješ polinome pomoću (a ± b)² i a² − b² i rastavljaš ih na činioce',
      'Da rešiš linearnu jednačinu/nejednačinu sa razlomcima i sistem dve jednačine sa dve nepoznate',
      'Da očitaš i nacrtaš linearnu funkciju y = kx + n (tok, nula, preseci sa osama, paralelnost i površina trougla)'
    ],
    keyIdea:'Algebra na Maloj maturi ima ogromnu prednost: svako rešenje jednačine, sistema ili funkcije možeš za 10 sekundi PROVERITI prostim uvrštavanjem broja! A kod polinoma pazi samo na dve stvari: srednji član ±2ab i minus ispred zagrade!',
    formula:'(a±b)² = a²±2ab+b²   |   a²−b² = (a−b)(a+b)   |   y = kx + n   |   x₀ = −n/k',
    keyFacts:[
      'Kod sređivanja izraza tipa (x + 3)² − (x − 2)(x + 2) OBAVEZNO stavi zagradu posle minusa: x² + 6x + 9 − (x² − 4) = 6x + 13!',
      'Kod jednačina sa razlomcima pomnoži SVE članove (uključujući cele brojeve!) sa NZS imenilaca.',
      'Linearna funkcija y = kx + n: n je presek sa Oy (0, n), nula x₀ = −n/k je presek sa Ox (x₀, 0), a paralelne prave imaju isto k!',
      'Sistem linearnih jednačina: ako jedna promenljiva ima koeficijent ±1, radi ZAMENU; ako su koeficijenti već suprotni (ili lako postaju), radi SUPROTNE KOEFICIJENTE!'
    ],
    visualTitle:'Četiri glavna maturska zadatka iz Algebre',
    visualLead:'Izaberi najkraći put do tačnog rešenja:',
    cases:[
      {label:'Polinomi i formule',rule:'(a ± b)² i a² − b² + pažnja na minus ispred zagrade!',example:'(2x − 1)² − (2x − 3)(2x + 3) = −4x + 10'},
      {label:'Jednačina/nejednačina',rule:'Pomnoži sa NZS; deljenje negativnim brojem OKREĆE znak!',example:'(x+1)/2 − (x−1)/3 = 2 ⇒ 3x+3−2x+2 = 12 ⇒ x = 7'},
      {label:'Linearna funkcija',rule:'Iz dve tačke k = (y₂−y₁)/(x₂−x₁), pa n iz jedne tačke!',example:'A(0, 4), B(2, 0) ⇒ k = −2, n = 4 ⇒ y = −2x + 4'},
      {label:'Sistem jednačina',rule:'Reši (x, y) i proveri u OBE početne jednačine!',example:'x + y = 12, x − y = 4 ⇒ x = 8, y = 4'}
    ],
    strategy:[
      'U zadacima „izračunaj vrednost izraza za x = ...“ PRVO sredi polinom (često se x² potpuno skrati!), pa tek na kraju ubaci broj!',
      'Kada rastavljaš na činioce: 1) uvek prvo izvuci zajednički činilac ispred zagrade; 2) zatim traži razliku kvadrata ili kvadrat binoma!',
      'Kod tekstualnog zadatka jasno napiši „Neka je x = ...“ i proveri da li pitanje traži x, y ili njihov zbir/razliku!',
      'Kod grafika prave y = kx + n: tačka M(x₁, y₁) pripada grafiku AKO I SAMO AKO je y₁ = k·x₁ + n!'
    ],
    checkTip:'Brza provera za polinome: ubaci x = 1 u početni i u sređeni izraz — ako dobiješ isti broj, nisi napravio grešku u znakovima!',
    pitfall:'Najčešće greške: (a − b)² = a² − b² (zaboravljen −2ab!), nepromenjen znak posle minusa ispred razlomačke crte, i neokrenut znak nejednakosti pri deljenju sa −2!',
    wrongRight:[
      {wrong:'(x − 4)² = x² − 16.',right:'(x − 4)² = x² − 8x + 16  (razlika kvadrata je (x−4)(x+4) = x² − 16)!',why:'Kvadrat binoma UVEK ima tri člana (ne zaboravi dvostruki proizvod −2·x·4 = −8x)!'},
      {wrong:'−3x > 12 ⇒ x > −4.',right:'Delimo sa −3 < 0 ⇒ znak se OKREĆE: x < −4!',why:'Negativan delilac uvek obrće smer nejednakosti!'}
    ],
    quickChecks:[
      {q:'Rastavi potpuno na činioce: 3x² − 27.',a:'3(x² − 9) = 3(x − 3)(x + 3).'},
      {q:'Odredi nulu i tok funkcije y = −2x + 6.',a:'k = −2 < 0 (opadajuća);  −2x + 6 = 0 ⇒ nula je x₀ = 3.'}
    ],
    remember:'Prvo sredi polinom pa ubaci broj; kod razlomaka množi sve sa NZS; uvek proveri rešenje u početnoj jednačini!',
    examples:[
      {
        title:'Sređivanje polinoma i računanje vrednosti (Osnovni)',
        statement:'Sredi izraz P(x) = (x + 3)² − (x − 2)(x + 2), pa izračunaj P(−2).',
        steps:[
          'P(x) = (x² + 6x + 9) − (x² − 4) = x² + 6x + 9 − x² + 4 = 6x + 13.',
          'P(−2) = 6 · (−2) + 13 = −12 + 13 = 1.'
        ],
        answer:'P(x) = 6x + 13;  P(−2) = 1.'
      },
      {
        title:'Linearna funkcija i trougao sa osama (Srednji)',
        statement:'Data je prava 2x + y − 6 = 0. Prevedi je u oblik y = kx + n, odredi preseke sa osama i površinu trougla koji gradi sa koordinatnim osama.',
        steps:[
          'y = −2x + 6 ⇒ presek sa Oy je B(0, 6); nula: −2x + 6 = 0 ⇒ x₀ = 3, presek sa Ox je A(3, 0).',
          'Katete pravouglog trougla △OAB su 3 i 6 ⇒ P = (3 · 6) / 2 = 9.'
        ],
        answer:'y = −2x + 6,  A(3, 0),  B(0, 6),  P = 9.'
      },
      {
        title:'Sistem jednačina u tekstualnom zadatku (Napredni)',
        statement:'U jednoj kutiji ima 24 olovke i flomastera ukupne vrednosti 1 940 din. Olovka košta 60 din, a flomaster 110 din. Koliko ima olovaka, a koliko flomastera?',
        steps:[
          'Neka je x broj olovaka, y broj flomastera: x + y = 24  i  60x + 110y = 1 940 (÷10 ⇒ 6x + 11y = 194).',
          'Pomnožimo prvu sa (−6): −6x − 6y = −144. Sabiranjem: 5y = 50 ⇒ y = 10 flomastera, x = 24 − 10 = 14 olovaka.',
          'Provera: 14 · 60 + 10 · 110 = 840 + 1 100 = 1 940 din ✓.'
        ],
        answer:'14 olovaka i 10 flomastera.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Sredi izraz: (x − 5)² + 10x.',hint:'(x − 5)² = x² − 10x + 25!',steps:['x² − 10x + 25 + 10x = x² + 25.'],answer:'x² + 25.'},
      {level:'basic',prompt:'Rastavi potpuno na činioce: 5a² − 20.',hint:'Prvo izvuci 5, pa razliku kvadrata!',steps:['5(a² − 4) = 5(a − 2)(a + 2).'],answer:'5(a − 2)(a + 2).'},
      {level:'medium',prompt:'Reši nejednačinu i napiši najveći ceo broj rešenja: 5 − 2x > 11.',hint:'−2x > 6 ⇒ x < −3!',steps:['x < −3 ⇒ najveći ceo broj je −4.'],answer:'x < −3 (najveći ceo: −4).'},
      {level:'medium',prompt:'Odredi linearnu funkciju paralelnu pravoj y = 3x − 1 koja prolazi kroz tačku M(2, 8).',hint:'Paralelna ⇒ k = 3 ⇒ 8 = 3·2 + n!',steps:['8 = 6 + n ⇒ n = 2 ⇒ y = 3x + 2.'],answer:'y = 3x + 2.'},
      {level:'advanced',prompt:'Reši sistem: 2x + 3y = 12  i  5x − 3y = 9.',hint:'Saberi jednačine direktno (+3y − 3y = 0)!',steps:['7x = 21 ⇒ x = 3;  6 + 3y = 12 ⇒ y = 2.'],answer:'(3, 2).'},
      {level:'advanced',prompt:'Reši jednačinu: (x + 2)/3 − (x − 1)/4 = 2.',hint:'Pomnoži sve sa NZS(3, 4) = 12!',steps:['4(x+2) − 3(x−1) = 24 ⇒ x + 11 = 24 ⇒ x = 13.'],answer:'x = 13.'}
    ]
  },

  /* ======================== 3. MALA MATURA: GEOMETRIJA U RAVNI ======================== */
  'g8-mm-planimetrija':{
    richMode:true,
    svg:SVGS['g8-mm-planimetrija'],
    summary:'Treći maturski domen obuhvata celu planimetriju 5–8. razreda: uglove na paralelnim pravama, trouglove i Pitagorinu teoremu, četvorouglove i mnogouglove, krug (tangenta, centralni/periferijski ugao, luk i isečak) i sličnost (Tales, Euklid, k²)!',
    realLife:'Merenje površina parcela, visina zgrada pomoću senki, proračun dužine rampe i ograde, površine kružnih staza i prstenova — geometrija nosi najveći deo srednjih i naprednih bodova na Maloj maturi!',
    goals:[
      'Da sigurno izračunaš uglove u trouglu, paralelogramu, trapezu, mnogouglu i kružnici (α_c = 2·β_p)',
      'Da kombinuješ Pitagorinu teoremu sa površinama trougla, romba, trapeza i jednakostraničnog trougla',
      'Da primeniš Talesovu teoremu, Euklidove teoreme i odnos površina sličnih figura (P₁ / P₂ = k²)'
    ],
    keyIdea:'U planimetriji na Maloj maturi 80% zadataka rešava JEDAN pomoćni potez: spusti visinu u trapezu ili jednakokrakom trouglu (pa primeni Pitagoru!), spoji poluprečnik sa tačkom dodira tangente (90°!), ili uoči par sličnih trouglova (UU)!',
    formula:'a² + b² = c²   |   P_tr = (a+b)h/2   |   O = 2rπ, P = r²π   |   P₁/P₂ = k²',
    keyFacts:[
      'Zapamti ključne Pitagorine trojke: (3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (7, 24, 25) i specijalne uglove 30°–60°–90° (kateta naspram 30° je c/2!) i 45°–45°–90° (d = a√2)!',
      'Kod jednakokrakog trapeza: spuštanjem obe visine dobijaš dva pravougla trougla sa katetom (a − b) / 2!',
      'Krug: centralni ugao je DVAPUT veći od periferijskog nad istim lukom (α = 2β), a ugao nad prečnikom (Talesova kružnica) je UVEK 90°!',
      'Kod sličnih figura: ako je odnos stranica (ili obima) k = a₁/a₂, onda je odnos POVRŠINA k² (nikad samo k!).'
    ],
    visualTitle:'Četiri omiljena planimetrijska zadatka na maturi',
    visualLead:'Prvo označi na skici sve poznate dužine i prave uglove:',
    cases:[
      {label:'Jednakokraki trapez + Pitagora',rule:'x = (a − b)/2 ⇒ h = √(c² − x²) ⇒ P = (a+b)h/2!',example:'a = 16, b = 10, c = 5 ⇒ x = 3, h = 4 ⇒ P = 52'},
      {label:'Romb i pravougli trougao',rule:'Polovine dijagonala d₁/2 i d₂/2 čine pravougli trougao sa a!',example:'d₁ = 12, d₂ = 16 ⇒ a = 10, O = 40, P = 96'},
      {label:'Krug, luk i uglovi',rule:'α_c = 2β_p;  l = (rπα)/180°;  P_is = (r²πα)/360°!',example:'r = 6, α = 60° ⇒ l = 2π, P_is = 6π'},
      {label:'Sličnost i Euklid',rule:'O₁/O₂ = k, P₁/P₂ = k²;  h² = p·q, a² = c·p!',example:'p = 4, q = 9 ⇒ h = 6;  k = 3 ⇒ P₁ = 9·P₂'}
    ],
    strategy:[
      'Uvek nacrtaj dovoljno veliku i preglednu skicu (ne sićušnu od 2 cm!) i obeleži jednake stranice i prave uglove.',
      'Ako zadatak pominje ugao od 60° ili 30°, odmah potraži polovinu jednakostraničnog trougla (kateta naspram 30° = polovina hipotenuze)!',
      'Kod pravilnog šestougla podeli ga na 6 jednakostraničnih trouglova stranice a (R = a, P = 6 · (a²√3)/4)!',
      'Kod odnosa površina sličnih trouglova proveri da li si KVADRIRAO koeficijent k (k = 2/3 ⇒ P₁/P₂ = 4/9)!'
    ],
    checkTip:'Brza provera: površina trougla/trapeza ne može biti veća od opisanog pravougaonika, a zbir unutrašnjih uglova n-tougla je (n−2)·180°!',
    pitfall:'Najčešće greške: zaboravljanje /2 u P_romb = (d₁d₂)/2 i P_△ = ah/2, mešanje centralnog i periferijskog ugla (α = 2β, NE β = 2α!), i P₁/P₂ = k umesto k²!',
    wrongRight:[
      {wrong:'Dva slična trougla imaju odnos stranica 2 : 5, pa je odnos njihovih površina 2 : 5.',right:'Odnos obima je 2 : 5, ali odnos POVRŠINA je 2² : 5² = 4 : 25!',why:'Površina je 2D veličina — množe se i baza i visina sa k, pa raste k² puta!'},
      {wrong:'Dijagonale romba su 12 i 16 ⇒ P = 12 · 16 = 192.',right:'P_romb = (d₁ · d₂) / 2 = (12 · 16) / 2 = 96!',why:'Proizvod dijagonala je površina opisanog pravougaonika, a romb je tačno POLOVINA!'}
    ],
    quickChecks:[
      {q:'Koliko dijagonala ima pravilni osmougao i koliki je zbir njegovih unutrašnjih uglova?',a:'D₈ = 8·5/2 = 20 dijagonala;  S₈ = (8−2)·180° = 1 080°.'},
      {q:'U pravouglom trouglu visina deli hipotenuzu na p = 4 cm i q = 9 cm. Kolika je visina h?',a:'h² = p · q = 36 ⇒ h = 6 cm.'}
    ],
    remember:'Spusti visinu u trapezu, traži Pitagoru, α_c = 2β_p, P_romb = d₁d₂/2 i P₁/P₂ = k²!',
    examples:[
      {
        title:'Jednakokraki trapez — obim i površina (Osnovni)',
        statement:'Osnovice jednakokrakog trapeza su a = 18 cm i b = 6 cm, a krak c = 10 cm. Izračunaj visinu h i površinu P trapeza.',
        steps:[
          'Odsečak na većoj osnovici je x = (18 − 6) / 2 = 6 cm.',
          'h = √(10² − 6²) = √(100 − 36) = 8 cm.',
          'P = ((18 + 6) / 2) · 8 = 12 · 8 = 96 cm².'
        ],
        answer:'h = 8 cm,  P = 96 cm².'
      },
      {
        title:'Kružni prsten i ugao u kružnici (Srednji)',
        statement:'a) Periferijski ugao nad lukom AB iznosi 38°. Koliki je centralni ugao nad tim lukom?  b) Izračunaj površinu kružnog prstena poluprečnika R = 10 cm i r = 6 cm.',
        steps:[
          'a) α = 2 · 38° = 76°.',
          'b) P = (R² − r²)π = (100 − 36)π = 64π cm².'
        ],
        answer:'a) 76°;  b) 64π cm².'
      },
      {
        title:'Sličnost trouglova i odnos površina (Napredni)',
        statement:'Dva slična trougla imaju obime O₁ = 24 cm i O₂ = 36 cm. Ako je površina manjeg trougla P₁ = 20 cm², izračunaj površinu većeg trougla P₂.',
        steps:[
          'Koeficijent sličnosti je k = O₁ / O₂ = 24 / 36 = 2 / 3.',
          'P₁ / P₂ = k² = 4 / 9 ⇒ 20 / P₂ = 4 / 9 ⇒ 4P₂ = 180 ⇒ P₂ = 45 cm².'
        ],
        answer:'P₂ = 45 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Romb ima dijagonale d₁ = 10 cm i d₂ = 24 cm. Izračunaj stranicu a, obim O i površinu P.',hint:'Polovine dijagonala su 5 i 12 ⇒ a = 13 cm!',steps:['a = 13 cm, O = 52 cm, P = (10·24)/2 = 120 cm².'],answer:'a = 13 cm,  O = 52 cm,  P = 120 cm².'},
      {level:'basic',prompt:'Kružni isečak ima poluprečnik r = 6 cm i centralni ugao 120°. Izračunaj dužinu luka l i površinu isečka P_is.',hint:'120° / 360° = 1/3 celog kruga!',steps:['l = (12π)/3 = 4π cm;  P_is = (36π)/3 = 12π cm².'],answer:'l = 4π cm,  P_is = 12π cm².'},
      {level:'medium',prompt:'Pravougli trougao ima katete 6 cm i 8 cm. Izračunaj hipotenuzu c i visinu na hipotenuzu h_c.',hint:'c = 10 cm ⇒ h_c = (a · b) / c!',steps:['c = 10 cm, h_c = 48 / 10 = 4,8 cm.'],answer:'c = 10 cm,  h_c = 4,8 cm.'},
      {level:'medium',prompt:'Drvo baca senku od 12 m u trenutku kada štap visok 1,5 m baca senku od 2 m. Koliko je visoko drvo?',hint:'Slični trouglovi: H / 1,5 = 12 / 2!',steps:['H = 6 · 1,5 = 9 m.'],answer:'9 m.'},
      {level:'advanced',prompt:'Odnos površina dva slična trougla je 9 : 25. Ako je obim manjeg 21 cm, koliki je obim većeg?',hint:'k² = 9/25 ⇒ k = 3/5 ⇒ 21 / O₂ = 3/5!',steps:['O₂ = 21 · 5 / 3 = 35 cm.'],answer:'35 cm.'},
      {level:'advanced',prompt:'U pravouglom trouglu visina na hipotenuzu deli hipotenuzu na odsečke p = 9 cm i q = 16 cm. Izračunaj katete a, b i površinu P.',hint:'c = 25; a² = c·p = 225, b² = c·q = 400!',steps:['a = 15 cm, b = 20 cm ⇒ P = 150 cm².'],answer:'a = 15 cm,  b = 20 cm,  P = 150 cm².'}
    ]
  },

  /* ======================== 4. MALA MATURA: STEREOMETRIJA I MERENJE ======================== */
  'g8-mm-stereometrija':{
    richMode:true,
    svg:SVGS['g8-mm-stereometrija'],
    summary:'Četvrti maturski domen spaja pretvaranje mernih jedinica (dužina, površina, zapremina, litri, masa, vreme, brzina) i stereometriju 8. razreda: kocku, kvadar, prizmu, piramidu, valjak, kupu i loptu!',
    realLife:'Koliko litara vode staje u bazen ili cilindrični bojler, koliko m² keramičkih pločica ili farbe treba za sobu, koliko vremena traje putovanje brzinom 72 km/h — ovo je praktična matematika u čistom obliku!',
    goals:[
      'Da bez greške pretvaraš merne jedinice: cm² ↔ dm² ↔ m² ↔ a ↔ ha, cm³ ↔ dm³ (l) ↔ m³ i km/h ↔ m/s',
      'Da brzo izabereš tačnu formulu za P i V svih poliedara (prizma, piramida) i obrtnih tela (valjak, kupa, lopta)',
      'Da rešiš praktične maturske zadatke sa litrima, procentom napunjenosti posude i pretapanjem tela'
    ],
    keyIdea:'Na Maloj maturi merne jedinice ruše najviše poena kod brzopletih učenika! Zapamti skokove: za DUŽINU ×10, za POVRŠINU ×100 (10²), za ZAPREMINU ×1 000 (10³)! I čim zadatak pita „koliko litara“, ODMAH pretvori sve dužine u DECIMETRE (jer 1 dm³ = 1 litar)!',
    formula:'1 m² = 100 dm²   |   1 ha = 100 a = 10 000 m²   |   1 dm³ = 1 l = 1 000 cm³   |   1 m/s = 3,6 km/h',
    keyFacts:[
      'Dužina: 1 km = 1 000 m, 1 m = 10 dm = 100 cm = 1 000 mm.',
      'Površina: 1 m² = 100 dm² = 10 000 cm²;  1 a = 100 m²;  1 ha = 100 a = 10 000 m².',
      'Zapremina i tečnost: 1 m³ = 1 000 dm³ = 1 000 l;  1 dm³ = 1 l = 1 000 cm³ = 1 000 ml (dakle 1 cm³ = 1 ml!).',
      'Vreme: 1 h = 60 min (PAŽNJA: 1,5 h = 1 h 30 min, NE 1 h 50 min!; 2 h 15 min = 2,25 h!).'
    ],
    visualTitle:'Četiri omiljena zadatka iz Merenja i 3D tela',
    visualLead:'Prvo uskladi jedinice, pa tek onda računaj P ili V:',
    cases:[
      {label:'Pretvaranje u litre',rule:'Pretvori mere u dm ⇒ V u dm³ je ODMAH u litrima!',example:'Akvarijum 80×50×40 cm = 8×5×4 dm = 160 dm³ = 160 l'},
      {label:'Prizma i piramida',rule:'Prizma: 2B + M, B·H;  Piramida: B + M, B·H/3!',example:'Kocka a = 6 ⇒ V = 216; piramida iste B i H ⇒ V = 72'},
      {label:'Valjak, Kupa, Lopta',rule:'Valjak r²πH, Kupa r²πH/3, Lopta (4/3)R³π!',example:'r = 3, H = 4 ⇒ V_valj = 36π, V_kup = 12π, V_lop(R=3) = 36π'},
      {label:'Vreme i brzina',rule:'s = v · t;  15 min = 0,25 h;  30 min = 0,5 h;  45 min = 0,75 h!',example:'72 km/h za 20 min (1/3 h) ⇒ s = 72 · (1/3) = 24 km'}
    ],
    strategy:[
      'Čim vidiš različite jedinice u istom zadatku (npr. cm i dm, ili m i cm), PODVUCI ih i odmah pretvori u istu jedinicu!',
      'Kod vremena nikad ne piši 1 h 30 min = 1,30 h — uvek podeli minute sa 60 (30/60 = 0,5 ⇒ 1,5 h)!',
      'Za površinu prostorije/bazena proveri koje strane se kreče ili oblažu (pod + 4 zida bez plafona = ab + 2ac + 2bc)!',
      'Kod 3D tela na špic (piramida, kupa) i lopte uvek proveri da li si podelio sa 3!'
    ],
    checkTip:'Brza provera: 1 m³ vode je 1 000 litara (1 tona), a 1 dm³ je tačno 1 litar (kao tetrapak mleka 10 cm × 10 cm × 10 cm)!',
    pitfall:'Najskuplje greške na maturi: 1 m² = 100 cm² (POGREŠNO, ima 10 000 cm²!), 1 h 20 min = 1,2 h (POGREŠNO, 1 i 1/3 h!), i zaboravljeno /3 kod kupe/piramide!',
    wrongRight:[
      {wrong:'1 h 45 min = 1,45 h.',right:'45 min = 45/60 h = 3/4 h = 0,75 h ⇒ 1 h 45 min = 1,75 h!',why:'Sat ima 60 minuta, a ne 100!'},
      {wrong:'2,5 m² = 250 cm².',right:'1 m² = 10 000 cm² ⇒ 2,5 m² = 25 000 cm²!',why:'1 m = 100 cm ⇒ 1 m² = 100 · 100 = 10 000 cm²!'}
    ],
    quickChecks:[
      {q:'Koliko litara vode staje u akvarijum dimenzija 50 cm × 40 cm × 30 cm?',a:'5 dm × 4 dm × 3 dm = 60 dm³ = 60 litara!'},
      {q:'Pretvori 2,4 ha u m² i 90 km/h u m/s.',a:'2,4 ha = 24 000 m²;  90 / 3,6 = 25 m/s.'}
    ],
    remember:'1 dm³ = 1 l = 1 000 cm³; 1 m² = 10 000 cm²; 1 ha = 10 000 m²; minute deli sa 60; za piramidu/kupu/loptu deli sa 3!',
    examples:[
      {
        title:'Akvarijum i procentualna napunjenost (Osnovni)',
        statement:'Akvarijum oblika kvadra ima dimenzije 80 cm × 50 cm × 40 cm. Koliko litara vode treba sipati da bude napunjen do 75% zapremine?',
        steps:[
          'Pretvorimo u decimetre: 8 dm × 5 dm × 4 dm ⇒ puna zapremina V = 8 · 5 · 4 = 160 dm³ = 160 litara.',
          '75% od 160 l je (3/4) · 160 = 120 litara.'
        ],
        answer:'120 litara.'
      },
      {
        title:'Četvorostrana piramida — P i V (Srednji)',
        statement:'Pravilna četvorostrana piramida ima osnovnu ivicu a = 12 cm i visinu H = 8 cm. Izračunaj površinu P i zapreminu V.',
        steps:[
          'a/2 = 6 cm ⇒ apotema h = √(8² + 6²) = 10 cm.',
          'P = a² + 2ah = 144 + 240 = 384 cm²;  V = (144 · 8) / 3 = 384 cm³.'
        ],
        answer:'P = 384 cm²,  V = 384 cm³.'
      },
      {
        title:'Valjak, kupa i brzina (Napredni)',
        statement:'a) Kupa ima r = 6 cm i H = 8 cm. Izračunaj P i V.  b) Biciklista vozi 18 km/h tačno 1 h 40 min. Koliki put je prešao?',
        steps:[
          'a) s = 10 cm ⇒ P = 6π(6 + 10) = 96π cm²;  V = (36π · 8)/3 = 96π cm³.',
          'b) t = 1 h 40 min = 1 + 40/60 = 5/3 h ⇒ s = 18 · (5/3) = 30 km.'
        ],
        answer:'a) P = 96π cm², V = 96π cm³;  b) 30 km.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Pretvori u tražene jedinice: a) 3,5 dm³ = ___ ml;  b) 0,4 ha = ___ m².',hint:'1 dm³ = 1 000 ml;  1 ha = 10 000 m²!',steps:['a) 3 500 ml;  b) 4 000 m².'],answer:'a) 3 500 ml;  b) 4 000 m².'},
      {level:'basic',prompt:'Kvadar ima ivice 3 cm, 4 cm i 12 cm. Izračunaj prostornu dijagonalu D i zapreminu V.',hint:'D = √(9 + 16 + 144)!',steps:['D = 13 cm, V = 144 cm³.'],answer:'D = 13 cm,  V = 144 cm³.'},
      {level:'medium',prompt:'Bazen dimenzija 10 m × 4 m × 1,5 m napunjen je do 80% visine. Koliko litara vode je u bazenu?',hint:'V_vode = 10 · 4 · 1,2 = 48 m³; 1 m³ = 1 000 l!',steps:['48 m³ = 48 000 litara.'],answer:'48 000 litara.'},
      {level:'medium',prompt:'Voz ide brzinom 108 km/h. Izrazi brzinu u m/s i izračunaj put za 25 minuta.',hint:'108 / 3,6 = 30 m/s;  25 min = 25/60 = 5/12 h!',steps:['30 m/s;  s = 108 · (5/12) = 45 km.'],answer:'30 m/s;  45 km.'},
      {level:'advanced',prompt:'Valjak ima prečnik 10 cm i visinu 8 cm. Izračunaj P i V (ostavi π).',hint:'r = 5 cm ⇒ P = 2rπ(r + H), V = r²πH!',steps:['P = 10π · 13 = 130π cm²;  V = 25π · 8 = 200π cm³.'],answer:'P = 130π cm²,  V = 200π cm³.'},
      {level:'advanced',prompt:'Površina sfere je 144π cm². Izračunaj zapreminu lopte V.',hint:'4R² = 144 ⇒ R = 6 cm ⇒ V = (4/3)R³π!',steps:['R = 6 cm ⇒ V = 288π cm³.'],answer:'288π cm³.'}
    ]
  },

  /* ======================== 5. MALA MATURA: OBRADA PODATAKA ======================== */
  'g8-mm-podaci':{
    richMode:true,
    svg:SVGS['g8-mm-podaci'],
    summary:'Peti maturski domen obuhvata čitanje i tumačenje tabela, stubičastih, linijskih i kružnih dijagrama (1% = 3,6°), računanje aritmetičke sredine (proseka), medijane, moda i osnovnih zadataka sa prebrojavanjem!',
    realLife:'Ankete, tabela ocena u odeljenju, grafikon temperature tokom nedelje, rezultati izbora ili sportskih utakmica — zadaci iz Obrade podataka su obično brzi i donose 2–3 sigurna boda na Maloj maturi!',
    goals:[
      'Da tačno pročitaš podatke iz tabela, stubičastih, linijskih i kružnih dijagrama',
      'Da bez greške izračunaš prosek (i iz tabele frekvencija!), medijanu (sortirano!) i mod',
      'Da prevedeš procente u uglove kružnog dijagrama (α = p · 3,6°) i rešiš zadatak „koja ocena fali za prosek“'
    ],
    keyIdea:'Obrada podataka je zlatni rudnik bodova ako poštuješ 3 jednostavna pravila: 1) kod tabele frekvencija množi vrednost sa brojem pojavljivanja (ne deli samo brojem redova!); 2) za MEDIJANU uvek prvo POREĐAJ podatke od najmanjeg ka najvećem; 3) u kružnom dijagramu 100% = 360° ⇒ 1% = 3,6°!',
    formula:'Prosek = Σ(xᵢ·fᵢ) / Σfᵢ   |   Medijana = srednji (sortirano!)   |   Krug: 1% = 3,6°',
    keyFacts:[
      'Aritmetička sredina (prosek) n brojeva: x̄ = (x₁ + x₂ + … + xₙ) / n ⇒ zbir svih brojeva je UVEK n · x̄!',
      'Medijana: poređaj brojeve rastuće! Za neparan n to je srednji broj; za paran n to je PROSEK dva srednja broja!',
      'Mod je vrednost koja se pojavljuje NAJČEŠĆE (najveća frekvencija — pazi: mod je OCENA/VREDNOST, a ne njena frekvencija!).',
      'Kružni dijagram: α = (deo / ukupno) · 360° = procenat · 3,6° (npr. 25% = 90°, 20% = 72°, 15% = 54°, 10% = 36°)!'
    ],
    visualTitle:'Četiri tipična maturska zadatka iz Podataka',
    visualLead:'Pažljivo pročitaj skalu na osama i naslov svake kolone:',
    cases:[
      {label:'Prosek iz tabele frekvencija',rule:'Saberi (ocena · broj učenika) i podeli UKUPNIM brojem učenika!',example:'2×4 + 3×8 + 4×10 + 5×6 = 102; ukupno 28 ⇒ ≈ 3,64'},
      {label:'„Koliko fali za prosek?“',rule:'Ukupan zbir = (novi broj ocena) · (ciljani prosek)!',example:'Iz 4 kontrolna prosek 4,25 (zbir 17) ⇒ za 4,4 iz 5 (zbir 22) treba 5!'},
      {label:'Medijana i mod',rule:'Sortiraj rastuće! Za paran broj uzmi prosek 2 srednja!',example:'3, 5, 5, 7, 8, 12 ⇒ Medijana = (5+7)/2 = 6, Mod = 5'},
      {label:'Kružni dijagram',rule:'1% = 3,6°;  ako je dat ugao α ⇒ procenat = α / 3,6!',example:'Ugao 108° ⇒ 108 / 3,6 = 30% učenika!'}
    ],
    strategy:[
      'Uvek prvo proveri JEDINICU i KORAK skale na y-osi (npr. da li jedan podeok znači 1, 2, 5 ili 10 učenika, ili hiljade dinara!).',
      'Kod zadatka „koja ocena je mod“ ne upisuj broj učenika (frekvenciju), već samu OCENU koja se najviše puta pojavila!',
      'Kada tražiš medijanu iz tabele frekvencija, nađi ukupno N i poziciju srednjeg učenika ((N+1)/2), pa sabiraj frekvencije redom!',
      'Kod zadataka sa „najmanje 4“ pazi: to znači 4 ILI 5 (uključuje 4!); „više od 3“ takođe znači 4 ili 5 (ne uključuje 3!).'
    ],
    checkTip:'Brza provera: prosek i medijana UVEK moraju ležati između najmanjeg i najvećeg podatka u nizu!',
    pitfall:'Najčešće greške: traženje medijane BEZ sortiranja niza, zamena moda sa njegovom frekvencijom, i pomešano „najmanje 4“ (≥ 4) sa „manje od 4“ (< 4)!',
    wrongRight:[
      {wrong:'Za niz 8, 2, 10, 4, 6 medijana je srednji broj 10.',right:'Prvo sortiraj: 2, 4, 6, 8, 10 ⇒ medijana je 6!',why:'Medijana je srednji član UREĐENOG (sortiranog) niza!'},
      {wrong:'Ocene 5 ima 12 učenika (najviše) ⇒ mod je 12.',right:'Mod je vrednost podatka (ocena 5), dok je 12 njena frekvencija!',why:'Pitanje pita KOJA OCENA je najčešća, a ne koliko učenika je ima!'}
    ],
    quickChecks:[
      {q:'Odredi medijanu i mod niza: 7, 4, 9, 4, 12, 6.',a:'Sortirano: 4, 4, 6, 7, 9, 12 ⇒ Medijana = (6 + 7)/2 = 6,5;  Mod = 4.'},
      {q:'Koliki ugao na kružnom dijagramu odgovara udelu od 35%?',a:'35 · 3,6° = 126°.'}
    ],
    remember:'Prosek = zbir / broj; Medijana = srednji posle sortiranja; Mod = najčešća vrednost; 1% = 3,6°!',
    examples:[
      {
        title:'Prosek iz tabele frekvencija (Osnovni)',
        statement:'U odeljenju su učenici na testu dobili ocene: peticu 8 učenika, četvorku 10 učenika, trojku 5 učenika i dvojku 2 učenika. Izračunaj prosečnu ocenu i mod.',
        steps:[
          'Ukupan broj učenika: 8 + 10 + 5 + 2 = 25.',
          'Zbir svih ocena: 5·8 + 4·10 + 3·5 + 2·2 = 40 + 40 + 15 + 4 = 99.',
          'Prosek = 99 / 25 = 3,96;  najčešća ocena je 4 (10 učenika) ⇒ Mod = 4.'
        ],
        answer:'Prosek = 3,96;  Mod = 4.'
      },
      {
        title:'Koja ocena nedostaje za željeni prosek? (Srednji)',
        statement:'Ana ima prosek 4,2 iz 5 predmeta. Koju najmanju ocenu mora dobiti iz 6. predmeta da bi joj prosek bio bar 4,3?',
        steps:[
          'Trenutni zbir 5 ocena je 5 · 4,2 = 21.',
          'Za prosek 4,3 iz 6 predmeta potreban zbir je 6 · 4,3 = 25,8 ⇒ 6. ocena mora biti bar 25,8 − 21 = 4,8 ⇒ najmanja cela ocena je 5!'
        ],
        answer:'Ocenu 5 (novi prosek biće 26 / 6 ≈ 4,33).'
      },
      {
        title:'Kružni dijagram i broj učenika (Napredni)',
        statement:'Anketirano je 120 učenika o omiljenom sportu. Na kružnom dijagramu sektor za košarku ima ugao 108°, a za odbojku 72°. Koliko je učenika izabralo košarku, a koliko procenata odbojku?',
        steps:[
          'Košarka: (108° / 360°) · 120 = (3/10) · 120 = 36 učenika.',
          'Odbojka: 72° / 3,6° = 20% učenika (= 24 učenika).'
        ],
        answer:'Košarka: 36 učenika;  Odbojka: 20%.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi prosek, medijanu i mod niza: 12, 8, 15, 8, 17.',hint:'Sortiraj: 8, 8, 12, 15, 17!',steps:['Prosek = 60/5 = 12; Medijana = 12; Mod = 8.'],answer:'Prosek = 12,  Medijana = 12,  Mod = 8.'},
      {level:'basic',prompt:'Odredi medijanu niza: 14, 9, 20, 11, 16, 10.',hint:'Sortirano: 9, 10, 11, 14, 16, 20 — prosek dva srednja!',steps:['(11 + 14) / 2 = 12,5.'],answer:'12,5.'},
      {level:'medium',prompt:'Na kružnom dijagramu sektor ima ugao 144°. Koji je to procenat celine?',hint:'Podeli ugao sa 3,6°!',steps:['144 / 3,6 = 40%.'],answer:'40%.'},
      {level:'medium',prompt:'Prosek 4 broja je 15, a prosek druga 2 broja je 21. Koliki je prosek svih 6 brojeva zajedno?',hint:'Prvi zbir = 60, drugi zbir = 42 ⇒ ukupno 102 / 6!',steps:['(4·15 + 2·21) / 6 = 102 / 6 = 17.'],answer:'17.'},
      {level:'advanced',prompt:'Od 30 učenika njih 18 trenira fudbal, 12 košarku, a 6 oba sporta. Koliko učenika ne trenira NIJEDAN od ta dva sporta?',hint:'|F ∪ K| = 18 + 12 − 6 = 24!',steps:['30 − 24 = 6 učenika.'],answer:'6 učenika.'},
      {level:'advanced',prompt:'Koliko različitih dvocifrenih brojeva možeš sastaviti od cifara 1, 2, 3, 4 ako se cifre NE smeju ponavljati?',hint:'Za desetice 4 izbora, za jedinice ostaju 3 izbora!',steps:['4 · 3 = 12 dvocifrenih brojeva.'],answer:'12.'}
    ]
  },

  /* ======================== 6. STRATEGIJA POLAGANJA MALE MATURE ======================== */
  'g8-mm-strategija':{
    richMode:true,
    svg:SVGS['g8-mm-strategija'],
    summary:'Završni ispit iz matematike traje 120 minuta i sadrži 20 zadataka (osnovni, srednji i napredni nivo · ukupno 20 bodova, koji se množe koeficijentom na upisu). Pametna strategija u 3 prolaza i 15 minuta završne provere donosi i do +3 do +4 boda više!',
    realLife:'Na samom ispitu trema i loše raspoređeno vreme koštaju više poena nego nepoznavanje gradiva. Plan „3 prolaza + 6 provera“ drži te mirnim od 1. do 120. minuta!',
    goals:[
      'Da rasporediš 120 minuta u 3 mirna prolaza (osnovni → srednji → napredni + završna kontrola)',
      'Da prepoznaš i izbegneš 6 najskupljih tehničkih grešaka na Završnom ispitu',
      'Da koristiš brze tehnike provere (procena reda veličine, uvrštavanje rešenja, provera mernih jedinica)'
    ],
    keyIdea:'Svaki od 20 zadataka na Maloj maturi nosi 1 ispitni bod — zadatak broj 1 (laka računica) vredi ISTO koliko i najteži 20. zadatak! Zato je zlatno pravilo: PRVO pokupi svih 8–9 osnovnih i 7 srednjih bodova bez greške, a tek onda napadaj najteže zadatke!',
    formula:'120 min = 35 min (osnovni) + 50 min (srednji) + 20 min (napredni) + 15 min (provera)',
    keyFacts:[
      'Pravilo 3 minuta: ako kod nekog zadatka posle 3 minuta nemaš jasnu ideju, stavi zvezdicu pored broja i ODMAH idi dalje — mozak će ga „krčkati“ u pozadini!',
      'Prvo radi grafitnom olovkom (pažljivo i uredno), a u poslednjih 15 minuta sve konačne odgovore i postupke PREPIŠI PLAVOM HEMIJSKOM OLOVKOM!',
      'Kod zadataka sa zaokruživanjem: nikada ne ostavljaj prazno polje! Eliminacijom nemogućih odgovora (pogrešan znak ili red veličine) ogromno povećavaš šansu.',
      'Kod otvorenih zadataka obavezno piši POSTUPAK (skica + formula + zamena brojeva) — često se na maturi dobija i 0,5 boda za započet tačan postupak!'
    ],
    visualTitle:'6 obaveznih provera pre predaje testa',
    visualLead:'U poslednjih 15 minuta prođi svaki zadatak kroz ovih 6 filtera:',
    cases:[
      {label:'1. Šta tačno pita zadatak?',rule:'Da li traži r ili 2r, x ili y, popust u dinarima ili novu cenu?',example:'Dobio si x = 12 (jabuke), a pitanje je „koliko ima krušaka (2x)“ ⇒ 24!'},
      {label:'2. Merne jedinice',rule:'Da li je tražen odgovor u m, cm, litrima, satima ili minutima?',example:'Dobio si 1,5 h, a linija piše „___ min“ ⇒ upiši 90!'},
      {label:'3. Znak (+ / −) i zagrade',rule:'Proveri svaki minus ispred zagrade, razlomka i deljenje nejednačine!',example:'Uvrsti rešenje x nazad u početnu jednačinu da potvrdiš!'},
      {label:'4. Red veličine & hemijska',rule:'Da li je odgovor smislen i da li je SVAKI odgovor prepisan hemijskom?',example:'Ugao trougla ne može biti 210°, ni projekcija duža od duži!'}
    ],
    strategy:[
      'Prolaz 1 (0–35. min): Reši sve zadatke koji su ti odmah jasni (osnovni nivo). Ovim obezbeđuješ sigurnu osnovu i smanjuješ tremu na nulu.',
      'Prolaz 2 (35–85. min): Rešavaj srednji nivo sa skicama i urednim postupkom. Ne preskači pisanje formula.',
      'Prolaz 3 (85–105. min): Posveti se naprednim i preskočenim zadacima sa zvezdicom.',
      'Završna kontrola (105–120. min): Prepiši hemijskom, proveri svako pitanje još jednom i uveri se da nijedna linija za odgovor nije prazna!'
    ],
    checkTip:'Zlatno pravilo pre predaje: pročitaj POSLEDNJU rečenicu svakog zadatka („Izračunaj…“) i uporedi je sa onim što stoji na tvojoj liniji za odgovor!',
    pitfall:'Najskuplje tehničke greške: 1) ostavljen odgovor samo grafitnom olovkom (ne priznaje se!); 2) upisan poluprečnik r kad je tražen prečnik d; 3) zaboravljeno zaokruživanje na dve decimale ili ostavljanje π!',
    wrongRight:[
      {wrong:'Zastao sam na 14. zadatku 25 minuta pa nisam stigao ni da pročitam 18. i 19.!',right:'Posle 3 minuta stavi zvezdicu i idi dalje — 18. zadatak može biti mnogo lakši za tebe!',why:'Svi zadaci nose po 1 bod, bez obzira na redni broj!'},
      {wrong:'Rešio sam tačno u svesci za koncept, ali nisam prepisao hemijskom na liniju.',right:'U poslednjih 15 minuta UVEK prepiši sve odgovore i ključne korake plavom hemijskom!',why:'Pregledači boduju isključivo ono što je napisano hemijskom olovkom!'}
    ],
    quickChecks:[
      {q:'Dobio si u zadatku t = 1,25 h, a na liniji za odgovor piše „___ h ___ min“. Šta upisuješ?',a:'0,25 h = 15 min ⇒ upisuješ: 1 h 15 min!'},
      {q:'U jednačini si dobio x = 4, a zadatak kaže „Odredi obim kvadrata stranice 2x + 1“. Šta je konačan odgovor?',a:'Stranica je a = 2·4 + 1 = 9 ⇒ obim O = 4 · 9 = 36 (NE 4 i NE 9!).'}
    ],
    remember:'3 prolaza + pravilo 3 minuta + 6 provera + plava hemijska = maksimalan rezultat bez treme!',
    examples:[
      {
        title:'Lov na skrivenu zamku u tekstu (Osnovni)',
        statement:'Marko je kupio 3 sveske po 120 din i 2 olovke po 75 din. Dao je novčanicu od 1 000 din. Koliki kusur je dobio?',
        steps:[
          'Račun: 3 · 120 + 2 · 75 = 360 + 150 = 510 din (PAŽNJA: to NIJE odgovor!).',
          'Pitanje traži KUSUR: 1 000 − 510 = 490 dinara.'
        ],
        answer:'490 dinara.'
      },
      {
        title:'Eliminacija i brza provera (Srednji)',
        statement:'Bez potpunog množenja odredi koje rešenje je jedino moguće za jednačinu 3(x − 2) + 5 = 20:  a) x = −7;  b) x = 5;  c) x = 7;  d) x = 9.',
        steps:[
          'Uvrstimo x = 7: 3(7 − 2) + 5 = 3 · 5 + 5 = 20 ✓ (provera traje 3 sekunde!).',
          'Rešavanjem: 3x − 1 = 20 ⇒ 3x = 21 ⇒ x = 7.'
        ],
        answer:'c) x = 7.'
      },
      {
        title:'Kombinovani maturski zadatak (Napredni)',
        statement:'Bazen u obliku valjka ima prečnik 4 m i dubinu 1,5 m. Koliko litara vode staje u bazen ako je napunjen do 10 cm ispod ivice (uzmi π ≈ 3,14)?',
        steps:[
          'PAZI na 3 zamke odjednom: 1) prečnik 4 m ⇒ r = 2 m = 20 dm; 2) dubina 1,5 m minus 10 cm = 1,4 m = 14 dm!',
          'V = r²πH = 20² · 3,14 · 14 = 400 · 14 · 3,14 = 5 600 · 3,14 = 17 584 dm³ = 17 584 litara.'
        ],
        answer:'17 584 litara.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'U zadatku si dobio t = 2,75 h. Zapiši to vreme u satima i minutima.',hint:'0,75 · 60 = 45 min!',steps:['2 h 45 min.'],answer:'2 h 45 min.'},
      {level:'basic',prompt:'Jakna košta 6 000 din i snižena je 15%. Koliko dinara IZNOSI POPUST (pazi šta pita!)?',hint:'Pita popust, a NE novu cenu!',steps:['15% od 6 000 = 0,15 · 6 000 = 900 din.'],answer:'900 din.'},
      {level:'medium',prompt:'Proveri uvrštavanjem koji par je rešenje sistema 2x − y = 7 i x + 2y = 11: (4, 1) ili (5, 3)?',hint:'Uvrsti u OBE jednačine!',steps:['Za (5, 3): 10 − 3 = 7 ✓ i 5 + 6 = 11 ✓!'],answer:'(5, 3).'},
      {level:'medium',prompt:'Pravougaonik ima obim 36 cm, a dužina je 2 puta veća od širine. Izračunaj POVRŠINU pravougaonika.',hint:'2(2x + x) = 36 ⇒ x = 6, dužina 12 ⇒ P = 6 · 12!',steps:['x = 6 cm, 2x = 12 cm ⇒ P = 72 cm².'],answer:'72 cm².'},
      {level:'advanced',prompt:'Kocka ivice 10 cm napunjena je vodom do 80% visine. Koliko mililitara vode treba DOLITI da bude puna?',hint:'Prazno je 20% od 1 000 cm³ = 200 cm³ = 200 ml!',steps:['0,20 · 1 000 = 200 ml.'],answer:'200 ml.'},
      {level:'advanced',prompt:'Ako je a + b = 10 i a · b = 21, izračunaj vrednost izraza a² + b² bez traženja pojedinačnih brojeva.',hint:'a² + b² = (a + b)² − 2ab!',steps:['10² − 2 · 21 = 100 − 42 = 58.'],answer:'58.'}
    ]
  }
});

const items=[
  ['g8-mm-brojevi',null,L('Mala matura — Brojevi i operacije','Мала матура — Бројеви и операције')],
  ['g8-mm-algebra',null,L('Mala matura — Algebra i funkcije','Мала матура — Алгебра и функције')],
  ['g8-mm-planimetrija',null,L('Mala matura — Geometrija u ravni','Мала матура — Геометрија у равни')],
  ['g8-mm-stereometrija',null,L('Mala matura — Geometrija u prostoru i merenje','Мала матура — Геометрија у простору и мерење')],
  ['g8-mm-podaci',null,L('Mala matura — Obrada podataka i dijagrami','Мала матура — Обрада података и дијаграми')],
  ['g8-mm-strategija',null,L('Strategija polaganja Male mature i najčešće zamke','Стратегија полагања Мале матуре и најчешће замке')],
  ['g8-probni-mala-matura',null,L('Probni završni ispit — Mala matura (Komplet A i B)','Пробни завршни испит — Мала матура (Комплет А и Б)'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Kompletan probni završni ispit za Malu maturu (Komplet A i Komplet B · 120 min · 100 poena / 20 maturskih bodova · A4 štampa).','Комплетан пробни завршни испит за Малу матуру (Комплет А и Комплет Б · 120 мин · 100 поена / 20 матурских бодова · А4 штампа).')
      : L('Sistematizacija za Malu maturu (9 slajdova), interaktivni Maturski trenažer, 3 rešena primera i 6 zadataka za svesku.','Систематизација за Малу матуру (9 слајдова), интерактивни Матурски тренажер, 3 решена примера и 6 задатака за свеску.')
  };
});

G8.registerAreaModule('mala-matura',{items,lessons});
})();
