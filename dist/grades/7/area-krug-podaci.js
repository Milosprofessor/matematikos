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
  'g7-krug-tangenta':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Kružnica, tetiva, sečica i tangenta (OT ⊥ t)':'Кружница, тетива, сечица и тангента (OT ⊥ t)'}</text>
    <circle cx="150" cy="146" r="72" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="2.4"/>
    <circle cx="150" cy="146" r="3.5" fill="#5528c9"/>
    <text x="136" y="142" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">O</text>
    <line x1="150" y1="146" x2="222" y2="146" stroke="#059669" stroke-width="2.4"/>
    <text x="186" y="138" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">r</text>
    <line x1="222" y1="54" x2="222" y2="238" stroke="#e11d48" stroke-width="2.5"/>
    <circle cx="222" cy="146" r="4" fill="#e11d48"/>
    <text x="234" y="142" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">T</text>
    <text x="234" y="74" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">t</text>
    <rect x="211" y="135" width="11" height="11" fill="none" stroke="#e11d48" stroke-width="1.8"/>
    <line x1="94" y1="191" x2="188" y2="207" stroke="#0d6e7a" stroke-width="2.2"/>
    <text x="138" y="213" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'tetiva AB':'тетива AB'}</text>
    <rect x="266" y="58" width="190" height="176" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.6"/>
    <text x="361" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'ODNOS PRAVE I KRUGA':'ОДНОС ПРАВЕ И КРУГА'}</text>
    <text x="361" y="112" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'d &lt; r ⇒ sečica (2 tačke)':'d &lt; r ⇒ сечица (2 тачке)'}</text>
    <text x="361" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'d = r ⇒ tangenta (1 tačka)':'d = r ⇒ тангента (1 тачка)'}</text>
    <text x="361" y="172" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'d &gt; r ⇒ spoljašnja (0)':'d &gt; r ⇒ спољашња (0)'}</text>
    <text x="361" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">OT ⊥ t  (∠OTM = 90°)</text>
    <text x="240" y="270" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">${s==='latn'?'Tangentne duži iz iste tačke M su jednake: |MT₁| = |MT₂|!':'Тангентне дужи из исте тачке M су једнаке: |MT₁| = |MT₂|!'}</text>
  `,'Kružnica, krug i tangenta'),

  'g7-centralni-periferijski':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Centralni (α) i periferijski ugao (β): α = 2β':'Централни (α) и периферијски угао (β): α = 2β'}</text>
    <circle cx="136" cy="148" r="74" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="2.2"/>
    <circle cx="136" cy="148" r="3.5" fill="#5528c9"/>
    <line x1="136" y1="148" x2="86" y2="202" stroke="#e11d48" stroke-width="2.2"/>
    <line x1="136" y1="148" x2="186" y2="202" stroke="#e11d48" stroke-width="2.2"/>
    <line x1="136" y1="74" x2="86" y2="202" stroke="#059669" stroke-width="2.2"/>
    <line x1="136" y1="74" x2="186" y2="202" stroke="#059669" stroke-width="2.2"/>
    <path d="M 86 202 A 74 74 0 0 0 186 202" fill="none" stroke="#0d6e7a" stroke-width="3.6"/>
    <text x="136" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">α = 2β</text>
    <text x="136" y="106" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">β</text>
    <text x="72" y="214" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">A</text>
    <text x="192" y="214" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">B</text>
    <text x="136" y="66" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">C</text>
    <circle cx="352" cy="148" r="74" fill="rgba(5,150,105,0.07)" stroke="#059669" stroke-width="2.2"/>
    <line x1="278" y1="148" x2="426" y2="148" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="278" y1="148" x2="332" y2="77" stroke="#e11d48" stroke-width="2.2"/>
    <line x1="426" y1="148" x2="332" y2="77" stroke="#e11d48" stroke-width="2.2"/>
    <circle cx="352" cy="148" r="3.5" fill="#5528c9"/>
    <text x="334" y="102" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">90°</text>
    <text x="352" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='latn'?'Prečnik (180°)':'Пречник (180°)'}</text>
    <text x="352" y="238" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.8" font-weight="800" fill="#e11d48">${s==='latn'?'Tales: nad prečnikom je 90°!':'Талес: над пречником је 90°!'}</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">${s==='latn'?'Svi periferijski uglovi nad ISTIM lukom AB su jednaki!':'Сви периферијски углови над ИСТИМ луком AB су једнаки!'}</text>
  `,'Centralni i periferijski ugao'),

  'g7-obim-kruga-luk':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Obim kruga (O = 2rπ) i dužina kružnog luka (l)':'Обим круга (O = 2rπ) и дужина кружног лука (l)'}</text>
    <circle cx="136" cy="146" r="70" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="2.2"/>
    <line x1="136" y1="146" x2="206" y2="146" stroke="#5528c9" stroke-width="2.2"/>
    <line x1="136" y1="146" x2="171" y2="85.4" stroke="#5528c9" stroke-width="2.2"/>
    <path d="M 206 146 A 70 70 0 0 0 171 85.4" fill="none" stroke="#e11d48" stroke-width="5"/>
    <text x="168" y="138" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">α</text>
    <text x="174" y="162" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">r</text>
    <text x="206" y="106" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#e11d48">l</text>
    <text x="136" y="238" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">π = O / d ≈ 3,14</text>
    <rect x="240" y="58" width="216" height="172" rx="14" fill="rgba(5,150,105,0.09)" stroke="#059669" stroke-width="1.8"/>
    <text x="348" y="86" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'OBIM KRUGA:':'ОБИМ КРУГА:'}</text>
    <text x="348" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="18" font-weight="800" fill="var(--ppt-svg-ink)">O = 2rπ = dπ</text>
    <text x="348" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='latn'?'DUŽINA LUKA (α°):':'ДУЖИНА ЛУКА (α°):'}</text>
    <text x="348" y="180" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">l = (r · π · α) / 180°</text>
    <text x="348" y="210" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'α = 60° ⇒ 1/6 obima;  90° ⇒ 1/4':'α = 60° ⇒ 1/6 обима;  90° ⇒ 1/4'}</text>
    <text x="240" y="272" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#5528c9">${s==='latn'?'Tačan rezultat ostavljaj sa π (3,14 samo kad se traži)!':'Тачан резултат остављај са π (3,14 само кад се тражи)!'}</text>
  `,'Obim kruga i dužina kružnog luka'),

  'g7-povrsina-kruga':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Površina kruga: P = r²π (krug → pravougaonik)':'Површина круга: P = r²π (круг → правоугаоник)'}</text>
    <circle cx="118" cy="144" r="66" fill="rgba(85,40,201,0.16)" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="118" y1="144" x2="184" y2="144" stroke="#e11d48" stroke-width="2.4"/>
    <line x1="118" y1="78" x2="118" y2="210" stroke="rgba(85,40,201,0.35)" stroke-width="1.3"/>
    <line x1="52" y1="144" x2="184" y2="144" stroke="rgba(85,40,201,0.35)" stroke-width="1.3"/>
    <line x1="71" y1="97" x2="165" y2="191" stroke="rgba(85,40,201,0.35)" stroke-width="1.3"/>
    <line x1="71" y1="191" x2="165" y2="97" stroke="rgba(85,40,201,0.35)" stroke-width="1.3"/>
    <text x="150" y="136" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">r</text>
    <text x="212" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="22" font-weight="800" fill="#0d6e7a">⇒</text>
    <rect x="242" y="98" width="192" height="92" rx="8" fill="rgba(5,150,105,0.16)" stroke="#059669" stroke-width="2.2"/>
    <text x="338" y="88" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">${s==='latn'?'polovina obima = rπ':'половина обима = rπ'}</text>
    <text x="448" y="149" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">r</text>
    <text x="338" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="20" font-weight="800" fill="#059669">P = rπ · r = r²π</text>
    <text x="338" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-ink)">r = √(P / π)</text>
    <text x="240" y="242" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'Primer: r = 6 cm ⇒ O = 12π cm,  P = 36π cm²':'Пример: r = 6 cm ⇒ O = 12π cm,  P = 36π cm²'}</text>
    <text x="240" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'Ako se poluprečnik udvostruči (2r), površina raste 4 puta!':'Ако се полупречник удвостручи (2r), површина расте 4 пута!'}</text>
  `,'Površina kruga'),

  'g7-isecak-prsten':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Kružni isečak i kružni prsten':'Кружни исечак и кружни прстен'}</text>
    <circle cx="122" cy="142" r="64" fill="rgba(85,40,201,0.06)" stroke="rgba(85,40,201,0.4)" stroke-width="1.6" stroke-dasharray="4 3"/>
    <path d="M 122 142 L 186 142 A 64 64 0 0 0 122 78 Z" fill="rgba(5,150,105,0.24)" stroke="#059669" stroke-width="2.4"/>
    <text x="148" y="128" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">α</text>
    <text x="122" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'ISEČAK (parče pice)':'ИСЕЧАК (парче пице)'}</text>
    <text x="122" y="248" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">Pᵢ = (r² · π · α) / 360°</text>
    <text x="122" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#0d6e7a">Pᵢ = (l · r) / 2</text>
    <circle cx="356" cy="142" r="64" fill="rgba(85,40,201,0.22)" stroke="#5528c9" stroke-width="2.4"/>
    <circle cx="356" cy="142" r="34" fill="var(--ppt-svg-bg)" stroke="#e11d48" stroke-width="2.2"/>
    <line x1="356" y1="142" x2="390" y2="142" stroke="#e11d48" stroke-width="2"/>
    <line x1="356" y1="142" x2="356" y2="78" stroke="#5528c9" stroke-width="2"/>
    <text x="373" y="136" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">r</text>
    <text x="344" y="106" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">R</text>
    <text x="356" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='latn'?'PRSTEN (R &gt; r)':'ПРСТЕН (R &gt; r)'}</text>
    <text x="356" y="248" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">Pₚ = (R² − r²) · π</text>
    <text x="356" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#e11d48">= (R − r)(R + r) · π</text>
  `,'Kružni isečak i kružni prsten'),

  'g7-rotacija':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Rotacija R(O, α): centar O, ugao α i smer (+ / −)':'Ротација R(O, α): центар O, угао α и смер (+ / −)'}</text>
    <circle cx="152" cy="156" r="68" fill="none" stroke="rgba(85,40,201,0.28)" stroke-width="1.6" stroke-dasharray="4 4"/>
    <circle cx="152" cy="156" r="4" fill="#5528c9"/>
    <text x="138" y="170" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">O</text>
    <line x1="152" y1="156" x2="220" y2="156" stroke="#0d6e7a" stroke-width="2.4"/>
    <circle cx="220" cy="156" r="4.5" fill="#0d6e7a"/>
    <text x="230" y="161" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">A</text>
    <line x1="152" y1="156" x2="152" y2="88" stroke="#059669" stroke-width="2.4"/>
    <circle cx="152" cy="88" r="4.5" fill="#059669"/>
    <text x="152" y="76" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">A′</text>
    <path d="M 192 156 A 40 40 0 0 0 152 116" fill="none" stroke="#e11d48" stroke-width="2.4"/>
    <text x="190" y="122" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">+90°</text>
    <rect x="262" y="58" width="194" height="174" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.6"/>
    <text x="359" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'ROTACIJA OKO O(0, 0)':'РОТАЦИЈА ОКО O(0, 0)'}</text>
    <text x="359" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">+90°: (x, y) → (−y, x)</text>
    <text x="359" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">−90°: (x, y) → (y, −x)</text>
    <text x="359" y="170" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">180°: (x, y) → (−x, −y)</text>
    <text x="359" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'+ smer: suprotno od sata':'+ смер: супротно од сата'}</text>
    <text x="240" y="272" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">${s==='latn'?'Izometrija: čuva dužine, uglove i površinu (|OA′| = |OA|)!':'Изометрија: чува дужине, углове и површину (|OA′| = |OA|)!'}</text>
  `,'Rotacija u ravni'),

  'g7-prosek-medijana-mod':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Tri glavne mere: Prosek, Medijana i Mod':'Три главне мере: Просек, Медијана и Мод'}</text>
    <rect x="34" y="52" width="412" height="54" rx="12" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="240" y="75" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'UREĐENI PODACI (od najmanjeg ka najvećem):':'УРЕЂЕНИ ПОДАЦИ (од најмањег ка највећем):'}</text>
    <text x="240" y="97" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">2,  3,  4,  [4],  4,  5,  6</text>
    <rect x="26" y="124" width="134" height="114" rx="12" fill="rgba(13,110,122,0.10)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="93" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">${s==='latn'?'PROSEK (x̄)':'ПРОСЕК (x̄)'}</text>
    <text x="93" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-ink)">${s==='latn'?'zbir : broj':'збир : број'}</text>
    <text x="93" y="202" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#0d6e7a">28 : 7 = 4</text>
    <rect x="173" y="124" width="134" height="114" rx="12" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.8"/>
    <text x="240" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'MEDIJANA (Me)':'МЕДИЈАНА (Me)'}</text>
    <text x="240" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-ink)">${s==='latn'?'srednji član':'средњи члан'}</text>
    <text x="240" y="202" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#059669">Me = 4</text>
    <rect x="320" y="124" width="134" height="114" rx="12" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="387" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='latn'?'MOD (Mo)':'МОД (Mo)'}</text>
    <text x="387" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-ink)">${s==='latn'?'najčešći broj':'најчешћи број'}</text>
    <text x="387" y="202" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#e11d48">Mo = 4 (3×)</text>
    <text x="240" y="270" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='latn'?'Za medijanu UVEK prvo poređaj podatke od najmanjeg ka najvećem!':'За медијану УВЕК прво поређај податке од најмањег ка највећем!'}</text>
  `,'Prosek, medijana i mod'),

  'g7-tabele-frekvencija':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Frekvencija (f), procenti (%) i dijagrami':'Фреквенција (f), проценти (%) и дијаграми'}</text>
    <line x1="46" y1="214" x2="226" y2="214" stroke="var(--ppt-svg-ink)" stroke-width="2"/>
    <line x1="46" y1="74" x2="46" y2="214" stroke="var(--ppt-svg-ink)" stroke-width="2"/>
    <rect x="64" y="164" width="28" height="50" rx="4" fill="#e11d48"/>
    <rect x="104" y="124" width="28" height="90" rx="4" fill="#0d6e7a"/>
    <rect x="144" y="88" width="28" height="126" rx="4" fill="#5528c9"/>
    <rect x="184" y="114" width="28" height="100" rx="4" fill="#059669"/>
    <text x="78" y="156" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#e11d48">2</text>
    <text x="118" y="116" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#0d6e7a">4</text>
    <text x="158" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#5528c9">8</text>
    <text x="198" y="106" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">6</text>
    <text x="78" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-ink)">2</text>
    <text x="118" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-ink)">3</text>
    <text x="158" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-ink)">4</text>
    <text x="198" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-ink)">5</text>
    <rect x="252" y="64" width="204" height="168" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.6"/>
    <text x="354" y="90" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'N = 20 UČENIKA':'N = 20 УЧЕНИКА'}</text>
    <text x="354" y="120" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="var(--ppt-svg-ink)">r = (f / N) · 100%</text>
    <text x="354" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'Ugao sektora:':'Угао сектора:'}</text>
    <text x="354" y="172" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">α = (f / N) · 360°</text>
    <text x="354" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#e11d48">${s==='latn'?'f = 8 ⇒ 40% ⇒ α = 144°':'f = 8 ⇒ 40% ⇒ α = 144°'}</text>
    <text x="240" y="272" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">${s==='latn'?'Zbir frekvencija = N, zbir procenata = 100%, zbir uglova = 360°!':'Збир фреквенција = N, збир процената = 100%, збир углова = 360°!'}</text>
  `,'Tabele frekvencija i statistički dijagrami')
};

R({
  'g7-krug-tangenta':{
    richMode:true,
    svg:SVGS['g7-krug-tangenta'],
    summary:'Kružnica je skup tačaka na rastojanju r od centra O, a tangenta je prava koja kružnicu dodiruje u jednoj tački T i UVEK je normalna na poluprečnik dodira (OT ⊥ t)!',
    realLife:'Kad točak bicikla dodiruje asfalt ili kad se kamenčić iz praćke pusti da odleti — pravac dodira sa putem i pravac leta su upravo tangenta kružnice, pod pravim uglom na poluprečnik!',
    goals:[
      'Da razlikuješ kružnicu (rub) i krug (unutrašnjost + rub), poluprečnik r, prečnik d = 2r i tetivu',
      'Da odrediš međusobni položaj prave i kružnice (sečica, tangenta, spoljašnja) i dve kružnice',
      'Da primeniš osobinu OT ⊥ t i jednakost tangentnih duži |MT₁| = |MT₂| uz Pitagorinu teoremu'
    ],
    keyIdea:'Najvažnije pravilo u zadacima sa tangentom: poluprečnik povučen do dodirne tačke T UVEK gradi prav ugao (90°) sa tangentom (OT ⊥ t) — tu se odmah krije pravougli trougao △OTM za Pitagorinu teoremu!',
    formula:'d = 2r   |   d(O, t) = r (T ∈ k) ⇔ OT ⊥ t   |   |MT₁| = |MT₂|   |   |OM|² = r² + |MT|²',
    keyFacts:[
      'Kružnica k(O, r) je samo linija (|OX| = r), a krug K(O, r) uključuje i unutrašnjost (|OX| ≤ r).',
      'Najduža tetiva svake kružnice je njen prečnik d = 2r; svaka druga tetiva kraća je od prečnika.',
      'Poluprečnik normalan na tetivu POLOVI tu tetivu — pa opet dobijamo pravougli trougao: r² = h² + (a/2)²!',
      'Dve tangentne duži povučene iz spoljašnje tačke M do kružnice jednake su (|MT₁| = |MT₂|), a prava OM je simetrala ugla ∠T₁MT₂!'
    ],
    visualTitle:'Prava, tetiva i tangenta kružnice',
    visualLead:'Četiri situacije koje rešavaš u svakom zadatku o kružnici:',
    cases:[
      {label:'Prava i kružnica',rule:'Uporedi rastojanje centra d(O, p) sa poluprečnikom r.',example:'r = 5 cm: d = 3 ⇒ sečica; d = 5 ⇒ tangenta; d = 7 ⇒ spoljašnja'},
      {label:'Tangenta + Pitagora',rule:'U △OTM je ∠OTM = 90°, pa je OM hipotenuza!',example:'r = 6 cm, |OM| = 10 cm ⇒ |MT| = √(100 − 36) = 8 cm'},
      {label:'Tetiva + Pitagora',rule:'Rastojanje h centra do tetive a deli tetivu na polovine a/2!',example:'r = 13 cm, h = 5 cm ⇒ a/2 = 12 ⇒ tetiva a = 24 cm'},
      {label:'Dve kružnice',rule:'Uporedi rastojanje centara d sa zbirom R + r i razlikom |R − r|.',example:'d = R + r (spoljašnji dodir);  d = R − r (unutrašnji dodir)'}
    ],
    strategy:[
      'Čim u zadatku pročitaš reč „tangenta” u tački T, nacrtaj poluprečnik OT i obeleži prav ugao 90°!',
      'Kod zadatka sa tetivom nacrtaj visinu h iz centra O na tetivu — ona polovi tetivu na a/2 i pravi pravougli trougao sa hipotenuzom r!',
      'Za položaj dve kružnice poluprečnika R i r (R > r) proveri da li je d veće od R + r, jednako R + r, između R − r i R + r, jednako R − r ili manje od R − r.'
    ],
    checkTip:'U pravouglom trouglu △OTM hipotenuza je UVEK rastojanje |OM| (nikad tangenta ni poluprečnik!), pa mora važiti |OM| > r i |OM| > |MT|!',
    pitfall:'Učenici često stave r kao hipotenuzu u tangentnom trouglu △OTM (umesto |OM|), ili zaborave da kod tetive pomnože dobijenu katetu sa 2 da dobiju celu dužinu tetive!',
    wrongRight:[
      {wrong:'Tangenta iz M (|OM| = 10, r = 6): |MT| = √(10² + 6²)',right:'∠OTM = 90° ⇒ OM je hipotenuza ⇒ |MT| = √(10² − 6²) = 8 cm!',why:'Prav ugao je kod dodirne tačke T, pa je najduža stranica uvek OM!'},
      {wrong:'r = 10, h = 6 ⇒ tetiva a = √(10² − 6²) = 8 cm',right:'a/2 = √(10² − 6²) = 8 cm ⇒ cela tetiva a = 2 · 8 = 16 cm!',why:'Pitagora u polovini trougla daje samo POLOVINU tetive (a/2)!'}
    ],
    quickChecks:[
      {q:'Kružnica ima poluprečnik r = 9 cm, a prava je na rastojanju 9 cm od centra. Šta je ta prava?',a:'Tangenta kružnice (jer je d = r = 9 cm).'},
      {q:'Koliko iznosi rastojanje centara dve kružnice poluprečnika 7 cm i 4 cm koje se dodiruju spolja?',a:'d = R + r = 7 + 4 = 11 cm.'}
    ],
    remember:'OT ⊥ t (90° u tački dodira) + |OM|² = r² + |MT|² + rastojanje centra polovi tetivu (r² = h² + (a/2)²) = rešen svaki zadatak o kružnici!',
    examples:[
      {
        title:'Tangenta iz spoljašnje tačke (Osnovni/Srednji)',
        statement:'Iz tačke M na rastojanju 17 cm od centra kružnice poluprečnika r = 8 cm povučene su dve tangente MT₁ i MT₂. Izračunaj dužinu tangentne duži i obim četvorougla OT₁MT₂.',
        steps:[
          'Pošto je OT₁ ⊥ MT₁, u pravouglom △OT₁M hipotenuza je |OM| = 17 cm.',
          '|MT₁| = √(17² − 8²) = √(289 − 64) = √225 = 15 cm.',
          'Pošto je |MT₂| = |MT₁| = 15 cm i |OT₁| = |OT₂| = 8 cm, obim je O = 8 + 15 + 15 + 8 = 46 cm.'
        ],
        answer:'|MT₁| = |MT₂| = 15 cm;  O(OT₁MT₂) = 46 cm.'
      },
      {
        title:'Dužina tetive i njeno rastojanje od centra (Srednji)',
        statement:'U kružnici poluprečnika r = 13 cm nalazi se tetiva dužine a = 24 cm. Izračunaj rastojanje te tetive od centra kružnice O.',
        steps:[
          'Visina h iz centra O na tetivu deli tetivu na dva jednaka dela: a/2 = 24 : 2 = 12 cm.',
          'U pravouglom trouglu hipotenuza je r = 13 cm, a jedna kateta a/2 = 12 cm.',
          'h = √(13² − 12²) = √(169 − 144) = √25 = 5 cm.'
        ],
        answer:'Rastojanje tetive od centra je h = 5 cm.'
      },
      {
        title:'Dve kružnice i zajednička spoljašnja tangenta (Napredni)',
        statement:'Dve kružnice poluprečnika R = 9 cm i r = 4 cm dodiruju se spolja. Izračunaj dužinu duži AB njihove zajedničke spoljašnje tangente (A i B su tačke dodira).',
        steps:[
          'Rastojanje centara je |O₁O₂| = R + r = 9 + 4 = 13 cm.',
          'Iz centra O₂ spustimo normalu na poluprečnik O₁A — dobijamo pravougli trougao sa hipotenuzom d = 13 cm i katetom R − r = 9 − 4 = 5 cm.',
          'Druga kateta jednaka je dužini tangente: |AB| = √(13² − 5²) = √144 = 12 cm.'
        ],
        answer:'|AB| = 12 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Kružnica ima prečnik d = 16 cm. Odredi položaj prave p u odnosu na kružnicu ako je njeno rastojanje od centra: a) 6 cm; b) 8 cm; c) 11 cm.',hint:'Prvo izračunaj poluprečnik r = d : 2 = 8 cm!',steps:['r = 8 cm ⇒ a) 6 < 8 (sečica);  b) 8 = 8 (tangenta);  c) 11 > 8 (spoljašnja prava).'],answer:'a) sečica;  b) tangenta;  c) spoljašnja prava.'},
      {level:'basic',prompt:'Dve kružnice imaju poluprečnike R = 10 cm i r = 4 cm. Odredi njihov međusobni položaj ako je rastojanje njihovih centara: a) 14 cm; b) 6 cm; c) 10 cm.',hint:'Uporedi d sa R + r = 14 cm i R − r = 6 cm!',steps:['a) d = R + r ⇒ dodiruju se spolja;  b) d = R − r ⇒ dodiruju se iznutra;  c) 6 < 10 < 14 ⇒ seku se u 2 tačke.'],answer:'a) dodiruju se spolja;  b) dodiruju se iznutra;  c) seku se.'},
      {level:'medium',prompt:'Iz tačke M na rastojanju 13 cm od centra kružnice povučena je tangenta dužine 12 cm. Izračunaj poluprečnik r te kružnice.',hint:'U △OTM hipotenuza je |OM| = 13 cm!',steps:['r = √(13² − 12²) = √(169 − 144) = 5 cm.'],answer:'r = 5 cm.'},
      {level:'medium',prompt:'Tetiva kružnice poluprečnika r = 10 cm udaljena je od centra 6 cm. Izračunaj dužinu te tetive.',hint:'Nađi polovinu tetive a/2, pa pomnoži sa 2!',steps:['a/2 = √(10² − 6²) = 8 cm ⇒ a = 16 cm.'],answer:'a = 16 cm.'},
      {level:'advanced',prompt:'Iz tačke M udaljene 10 cm od centra kružnice r = 6 cm povučene su tangente MT₁ i MT₂. Izračunaj površinu četvorougla OT₁MT₂.',hint:'Četvorougao se sastoji od DVA podudarna pravougla trougla △OT₁M i △OT₂M!',steps:['|MT₁| = √(10² − 6²) = 8 cm.','P = 2 · (6 · 8)/2 = 48 cm².'],answer:'P = 48 cm².'},
      {level:'advanced',prompt:'U kružnici poluprečnika r = 5 cm nacrtane su dve paralelne tetive sa iste strane centra, dužina 6 cm i 8 cm. Izračunaj rastojanje između tih tetiva.',hint:'Izračunaj rastojanja h₁ i h₂ svake tetive od centra, pa ih oduzmi (jer su sa iste strane)!',steps:['Za a₁ = 6: a₁/2 = 3 ⇒ h₁ = √(25 − 9) = 4 cm.','Za a₂ = 8: a₂/2 = 4 ⇒ h₂ = √(25 − 16) = 3 cm ⇒ rastojanje = 4 − 3 = 1 cm.'],answer:'1 cm.'}
    ]
  },

  'g7-centralni-periferijski':{
    richMode:true,
    svg:SVGS['g7-centralni-periferijski'],
    summary:'Centralni ugao (teme u centru O) DVA PUTA je veći od svakog periferijskog ugla (teme na kružnici) nad istim lukom (α = 2β), a svaki periferijski ugao nad prečnikom je PRAV (90°)!',
    realLife:'U sportu i fotografiji svi gledaoci sa istog kružnog luka vide fudbalski gol pod potpuno ISTIM uglom — upravo zato su tribine stadiona i antički amfiteatri kružnog oblika!',
    goals:[
      'Da prepoznaš centralni ugao (teme u O) i periferijski ugao (teme na kružnici) nad istim lukom AB',
      'Da primeniš osnovnu teoremu α = 2β (tj. β = α / 2) i jednakost periferijskih uglova nad istim lukom',
      'Da koristiš Talesovu teoremu (ugao nad prečnikom je 90°) i osobinu tetivnog četvorougla (α + γ = 180°)'
    ],
    keyIdea:'Pogledaj gde leže krajnje tačke luka AB: ako i centralni ugao ∠AOB i periferijski ugao ∠ACB „gledaju“ na ISTI luk AB, onda je ugao u centru UVEK duplo veći od ugla na obodu (α = 2β)!',
    formula:'α = 2β   |   β = α / 2   |   ∠ACB (nad prečnikom AB) = 90°   |   Tetivni četvorougao: α + γ = 180°',
    keyFacts:[
      'Centralni ugao ∠AOB ima teme u centru O, a kraci su mu poluprečnici OA i OB (△AOB je UVEK jednakokrak!).',
      'Periferijski ugao ∠ACB ima teme C na kružnici, a kraci su mu tetive CA i CB.',
      'Talesova teorema (poseban slučaj α = 180°): svaki trougao upisan u kružnicu čija je jedna stranica prečnik je PRAVOUGLI (β = 180° : 2 = 90°)!',
      'U tetivnom (upisanom) četvorouglu ABCD zbir naspramnih uglova je uvek 180° (α + γ = β + δ = 180°), jer odgovarajući centralni uglovi zajedno čine pun ugao 360°!'
    ],
    visualTitle:'Teorema o uglovima u krugu i Talesova teorema',
    visualLead:'Četiri najčešće situacije na pismenom zadatku:',
    cases:[
      {label:'Centralni ↔ Periferijski',rule:'α = 2β nad istim lukom AB.',example:'α = 110° ⇒ β = 55°;  β = 38° ⇒ α = 76°'},
      {label:'Isti luk AB',rule:'Dva periferijska ugla nad istim lukom su jednaka.',example:'∠ACB = ∠ADB = 42°'},
      {label:'Talesova teorema',rule:'AB je prečnik ⇒ ∠ACB = 90°.',example:'∠CAB = 35° ⇒ ∠CBA = 90° − 35° = 55°'},
      {label:'Tetivni četvorougao',rule:'Sva 4 temena na kružnici ⇒ naspramni uglovi daju 180°!',example:'∠A = 72° ⇒ ∠C = 180° − 72° = 108°'}
    ],
    strategy:[
      'Prstom prati krajeve oba kraka ugla — pronađi luk kružnice koji ugao „hvata“!',
      'Proveri da li je neka stranica u zadatku PREČNIK (prolazi kroz centar O): ako jeste, odmah upiši 90° kod naspramnog temena na kružnici!',
      'U trouglu △AOB sa centrom O uvek iskoristi da su OA = OB = r (jednakokraki trougao → uglovi na osnovici su jednaki!).'
    ],
    checkTip:'Brza provera: ako su centralni i periferijski ugao nad istim lukom, centralni (α) je UVEK VEĆI od periferijskog (β)!',
    pitfall:'Najčešća greška: učenici pomnože sa 2 pogrešan ugao (pišu β = 2α umesto α = 2β), ili zamene manji i veći luk kod tupog/ispupčenog centralnog ugla!',
    wrongRight:[
      {wrong:'Centralni ugao je 80°, pa je periferijski 160°.',right:'Periferijski je POLOVINA centralnog: β = 80° : 2 = 40°!',why:'Ugao u centru je širi (α = 2β), a ugao na obodu je uži (β = α/2)!'},
      {wrong:'Tačke A, B, C, D na kružnici: ∠A = 70° ⇒ ∠C = 70°.',right:'Naspramni uglovi su na SUPROTNIM lukovima: ∠C = 180° − 70° = 110°!',why:'Zbir lukova je 360°, pa je zbir naspramnih periferijskih uglova 360° : 2 = 180°!'}
    ],
    quickChecks:[
      {q:'Zbir centralnog i odgovarajućeg periferijskog ugla iznosi 150°. Koliki je svaki od njih?',a:'2β + β = 150° ⇒ 3β = 150° ⇒ β = 50°, α = 100°.'},
      {q:'U trouglu upisanom u kružnicu stranica AB je prečnik, a ∠BAC = 28°. Koliki je ∠ABC?',a:'∠ACB = 90° ⇒ ∠ABC = 90° − 28° = 62°.'}
    ],
    remember:'Centralni = 2 × periferijski (α = 2β), nad prečnikom je uvek 90°, a u tetivnom četvorouglu α + γ = 180°!',
    examples:[
      {
        title:'Razlika centralnog i periferijskog ugla (Osnovni/Srednji)',
        statement:'Centralni ugao nad lukom AB za 46° je veći od odgovarajućeg periferijskog ugla. Izračunaj oba ugla.',
        steps:[
          'Važi α = 2β i α − β = 46°.',
          'Zamenimo α = 2β: 2β − β = 46° ⇒ β = 46°.',
          'Centralni ugao: α = 2 · 46° = 92°.'
        ],
        answer:'Periferijski β = 46°, centralni α = 92°.'
      },
      {
        title:'Trougao nad prečnikom + Pitagora (Srednji)',
        statement:'Prečnik kružnice je AB = 10 cm, a tačka C leži na kružnici tako da je |AC| = 6 cm. Izračunaj dužinu tetive BC i površinu △ABC.',
        steps:[
          'Po Talesovoj teoremi (AB je prečnik), ugao kod temena C je prav: ∠ACB = 90°.',
          'U pravouglom △ABC hipotenuza je AB = 10 cm ⇒ |BC| = √(10² − 6²) = 8 cm.',
          'Površina: P = (6 · 8) / 2 = 24 cm².'
        ],
        answer:'|BC| = 8 cm,  P = 24 cm².'
      },
      {
        title:'Jednakokraki △AOB i periferijski ugao (Napredni)',
        statement:'Tačke A, B, C leže na kružnici sa centrom O, pri čemu je ∠OAB = 32°. Izračunaj centralni ugao ∠AOB i periferijski ugao ∠ACB (ako su O i C sa iste strane tetive AB).',
        steps:[
          'Pošto je |OA| = |OB| = r, trougao △AOB je jednakokraki, pa je ∠OBA = ∠OAB = 32°.',
          'Centralni ugao: ∠AOB = 180° − 2 · 32° = 116°.',
          'Periferijski ugao nad manjim lukom AB: ∠ACB = 116° : 2 = 58°.'
        ],
        answer:'∠AOB = 116°,  ∠ACB = 58°.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj nepoznati ugao nad istim lukom AB: a) α = 124°, β = ?;  b) β = 37°, α = ?.',hint:'α = 2β i β = α / 2!',steps:['a) β = 124° : 2 = 62°.','b) α = 2 · 37° = 74°.'],answer:'a) β = 62°;  b) α = 74°.'},
      {level:'basic',prompt:'Zbir centralnog i odgovarajućeg periferijskog ugla iznosi 162°. Odredi oba ugla.',hint:'α + β = 2β + β = 3β = 162°!',steps:['3β = 162° ⇒ β = 54°;  α = 2 · 54° = 108°.'],answer:'β = 54°,  α = 108°.'},
      {level:'medium',prompt:'Tačke A, B, C, D leže redom na kružnici. Ako je ∠BAD = 78° i ∠ABC = 105°, izračunaj preostala dva ugla četvorougla ABCD.',hint:'U tetivnom četvorouglu zbir naspramnih uglova je 180°!',steps:['∠BCD = 180° − 78° = 102°;  ∠ADC = 180° − 105° = 75°.'],answer:'∠C = 102°,  ∠D = 75°.'},
      {level:'medium',prompt:'U kružnicu prečnika 13 cm upisan je trougao ABC čija je stranica AB prečnik, a |AC| = 5 cm. Izračunaj obim i površinu △ABC.',hint:'∠ACB = 90° ⇒ |BC| = √(13² − 5²) = 12 cm!',steps:['|BC| = 12 cm ⇒ O = 5 + 12 + 13 = 30 cm;  P = (5 · 12)/2 = 30 cm².'],answer:'O = 30 cm,  P = 30 cm².'},
      {level:'advanced',prompt:'U trouglu △AOB (O je centar kružnice) ugao ∠OBA iznosi 27°. Izračunaj oba moguća periferijska ugla nad tetivom AB.',hint:'Prvo nađi ∠AOB = 180° − 54° = 126°, pa β₁ = α/2 i β₂ = 180° − β₁!',steps:['∠AOB = 180° − 54° = 126° ⇒ β₁ = 63° (na većem luku).','Na manjem luku: β₂ = 180° − 63° = 117°.'],answer:'63° i 117°.'},
      {level:'advanced',prompt:'Na kružnici prečnika AB leži tačka C tako da luk AC odgovara centralnom uglu od 70°. Izračunaj uglove △ABC.',hint:'∠ACB = 90° (nad prečnikom AB), a ∠ABC je periferijski nad lukom AC!',steps:['∠ACB = 90°;  ∠ABC = 70° : 2 = 35°;  ∠BAC = 90° − 35° = 55°.'],answer:'35°, 55° i 90°.'}
    ]
  },

  'g7-obim-kruga-luk':{
    richMode:true,
    svg:SVGS['g7-obim-kruga-luk'],
    summary:'Količnik obima i prečnika SVAKOG kruga je isti iracionalan broj π ≈ 3,14! Zato je obim kruga O = 2rπ = dπ, a dužina kružnog luka ugla α iznosi l = (r · π · α) / 180°.',
    realLife:'Koliko metara pređe bicikl kad mu se točak prečnika 70 cm okrene 100 puta? Jedan pun okret točka je tačno jedan obim kruga dπ ≈ 2,2 m, pa je 100 okreta oko 220 metara!',
    goals:[
      'Da razumeš značenje broja π = O / d ≈ 3,14 (ili 22/7) i da računaš obim O = 2rπ i poluprečnik r = O / (2π)',
      'Da računaš dužinu kružnog luka l = (r · π · α) / 180° i centralni ugao α kad su poznati r i l',
      'Da rešavaš praktične zadatke sa brojem obrtaja točka, polukrugom i složenim obimima'
    ],
    keyIdea:'Ceo krug (360°) ima obim 2rπ, pa luk od 1° ima dužinu 2rπ / 360° = rπ / 180°. Zato luk ugla α ima dužinu l = (r · π · α) / 180° — uvek prvo skrati α i 180°!',
    formula:'O = 2rπ = dπ   |   r = O / (2π)   |   l = (r · π · α) / 180°   |   π ≈ 3,14',
    keyFacts:[
      'Broj π (pi) je iracionalan broj (π = 3,14159265...) — beskonačan neperiodičan decimalni zapis.',
      'Ako zadatak ne traži približnu vrednost (π ≈ 3,14 ili 22/7), TAČAN rezultat uvek ostavljaj izražen preko π (npr. 12π cm)!',
      'Brzi uglovi za luk: 180° ⇒ polovina obima (rπ), 90° ⇒ četvrtina (rπ/2), 60° ⇒ šestina (rπ/3), 120° ⇒ trećina (2rπ/3).',
      'Obim polukruga NIJE samo rπ — moraš dodati i prečnik d = 2r: O_polukruga = rπ + 2r!'
    ],
    visualTitle:'Obim kruga i dužina kružnog luka',
    visualLead:'Četiri najčešća tipa zadataka:',
    cases:[
      {label:'Obim iz r ili d',rule:'O = 2rπ = dπ.',example:'r = 7 cm ⇒ O = 14π cm (≈ 43,96 cm)'},
      {label:'Poluprečnik iz O',rule:'Podeli obim sa 2π!',example:'O = 24π cm ⇒ r = 24π / (2π) = 12 cm'},
      {label:'Dužina luka l',rule:'l = (r · π · α) / 180° — prvo skrati α i 180°!',example:'r = 9 cm, α = 40° ⇒ l = (9π · 40)/180 = 2π cm'},
      {label:'Obrtaji točka',rule:'Pređeni put s = n · O = n · 2rπ.',example:'d = 0,5 m, n = 200 ⇒ s = 100π m ≈ 314 m'}
    ],
    strategy:[
      'Uvek prvo proveri da li je dat poluprečnik r ili prečnik d — prečnik odmah podeli sa 2 ako ti treba r!',
      'U formuli l = (r · π · α) / 180° OBAVEZNO prvo skraćuj α i 180° (nikad ne množi velike brojeve pa onda deli!).',
      'Kad tražiš ugao α iz l i r, koristi obrnutu formulu: α = (180° · l) / (r · π) — π se odmah skrati!'
    ],
    checkTip:'Brza provera za dužinu luka: pošto je α < 360°, dužina luka l mora biti STROGO MANJA od celog obima 2rπ!',
    pitfall:'Učenici u formuli za luk često dele sa 360° umesto sa 180° (zaborave da se 2 iz 2rπ već skratilo sa 360°!), ili pomešaju prečnik d sa poluprečnikom r!',
    wrongRight:[
      {wrong:'l = (r · π · α) / 360°',right:'l = (2r · π · α) / 360° = (r · π · α) / 180°!',why:'U obimu je 2rπ; kad podeliš sa 360°, dvojka skrati 360° na 180°!'},
      {wrong:'Obim polukruga poluprečnika 5 cm je 5π cm.',right:'Obim polukruga = luk + prečnik = 5π + 10 cm!',why:'Polukrug je zatvorena figura — granicu čine i polukružnica i prečnik 2r!'}
    ],
    quickChecks:[
      {q:'Koliki je poluprečnik kruga čiji je obim 18π cm?',a:'2rπ = 18π ⇒ r = 9 cm.'},
      {q:'Kolika je dužina luka kružnice poluprečnika 12 cm koji odgovara centralnom uglu od 60°?',a:'l = (12π · 60°) / 180° = 4π cm.'}
    ],
    remember:'O = 2rπ = dπ,  l = (r · π · α) / 180° — prvo skraćuj α sa 180°, a π menjaj sa 3,14 samo kad zadatak traži!',
    examples:[
      {
        title:'Obim i poluprečnik (Osnovni)',
        statement:'a) Izračunaj obim kruga poluprečnika r = 15 cm (tačno sa π i približno za π ≈ 3,14).  b) Obim kruga iznosi 31,4 cm. Izračunaj poluprečnik r (π ≈ 3,14).',
        steps:[
          'a) O = 2 · 15 · π = 30π cm ≈ 30 · 3,14 = 94,2 cm.',
          'b) 2 · r · 3,14 = 31,4 ⇒ 6,28 · r = 31,4 ⇒ r = 31,4 : 6,28 = 5 cm.'
        ],
        answer:'a) 30π cm (≈ 94,2 cm);  b) r = 5 cm.'
      },
      {
        title:'Dužina luka i određivanje centralnog ugla (Srednji)',
        statement:'a) Izračunaj dužinu luka kružnice poluprečnika r = 18 cm za α = 50°.  b) Luk dužine 5π cm pripada kružnici r = 15 cm. Odredi centralni ugao α.',
        steps:[
          'a) l = (18 · π · 50°) / 180° = (π · 50) / 10 = 5π cm.',
          'b) (15 · π · α) / 180° = 5π ⇒ (α / 12) = 5 ⇒ α = 60°.'
        ],
        answer:'a) l = 5π cm;  b) α = 60°.'
      },
      {
        title:'Točak bicikla i broj obrtaja (Napredni)',
        statement:'Prečnik točka bicikla iznosi 70 cm. Koliko punih obrtaja napravi točak na putu dužine 220 m? (Uzmi π ≈ 22/7.)',
        steps:[
          'Obim jednog okreta: O = d · π ≈ 70 · (22/7) = 220 cm = 2,2 m.',
          'Broj obrtaja: n = 220 m : 2,2 m = 100 obrtaja.'
        ],
        answer:'Tačno 100 obrtaja.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj obim kruga (izražen preko π) ako je: a) r = 8 cm;  b) d = 14 cm.',hint:'O = 2rπ = dπ!',steps:['a) O = 16π cm.','b) O = 14π cm.'],answer:'a) 16π cm;  b) 14π cm.'},
      {level:'basic',prompt:'Obim kruga iznosi 26π cm. Izračunaj njegov poluprečnik r i prečnik d.',hint:'2rπ = 26π ⇒ podeli sa 2π!',steps:['r = 13 cm;  d = 26 cm.'],answer:'r = 13 cm,  d = 26 cm.'},
      {level:'medium',prompt:'Izračunaj dužinu kružnog luka kružnice poluprečnika r = 12 cm ako je centralni ugao: a) 45°;  b) 150°.',hint:'l = (r · π · α) / 180° — skrati 12 i 180 na 1 i 15!',steps:['a) (12π · 45)/180 = 3π cm.','b) (12π · 150)/180 = 10π cm.'],answer:'a) 3π cm;  b) 10π cm.'},
      {level:'medium',prompt:'Dužina kružnog luka je 6π cm, a njegov centralni ugao je 72°. Izračunaj poluprečnik r te kružnice.',hint:'72° / 180° = 2 / 5 ⇒ (2/5) · rπ = 6π!',steps:['r · (2/5) = 6 ⇒ r = 15 cm.'],answer:'r = 15 cm.'},
      {level:'advanced',prompt:'Izračunaj obim polukruga čiji je prečnik d = 12 cm (tačno preko π i približno za π ≈ 3,14).',hint:'Obim polukruga = rπ + d (luk + prečnik)!',steps:['r = 6 cm ⇒ O = (6π + 12) cm ≈ 18,84 + 12 = 30,84 cm.'],answer:'(6π + 12) cm (≈ 30,84 cm).'},
      {level:'advanced',prompt:'Kružnica je upisana u kvadrat čiji je obim 48 cm. Izračunaj obim te kružnice.',hint:'Stranica kvadrata a = 12 cm jednaka je PREČNIKU upisane kružnice (d = a)!',steps:['a = 48 : 4 = 12 cm ⇒ d = 12 cm ⇒ O = 12π cm.'],answer:'12π cm.'}
    ]
  },

  'g7-povrsina-kruga':{
    richMode:true,
    svg:SVGS['g7-povrsina-kruga'],
    summary:'Površina kruga poluprečnika r jednaka je proizvodu kvadrata poluprečnika i broja π: P = r²π! Kad znamo površinu P, poluprečnik dobijamo kao r = √(P / π).',
    realLife:'Zašto porodična pica prečnika 40 cm ima ČETIRI puta više testa nego mala pica prečnika 20 cm? Zato što površina kruga zavisi od r² (kvadrata poluprečnika), a 2² = 4!',
    goals:[
      'Da bez greške računaš površinu kruga P = r²π iz poluprečnika r, prečnika d ili obima O',
      'Da iz poznate površine kruga P pronađeš poluprečnik r = √(P / π) i obim O = 2rπ',
      'Da računaš površine kombinovanih figura (krug upisan/opisan oko kvadrata, trougla, šestougla)'
    ],
    keyIdea:'Ako krug isečeš na mnogo tankih kriški i složiš ih naizmenično, dobijaš pravougaonik čija je jedna stranica polovina obima (rπ), a druga poluprečnik (r) — otuda P = rπ · r = r²π!',
    formula:'P = r²π   |   P = (d²π) / 4   |   r = √(P / π)   |   r → k·r ⇒ P → k²·P',
    keyFacts:[
      'Nikada ne mešaj obim O = 2rπ (cm) i površinu P = r²π (cm²) — u površini je poluprečnik na KVADRAT!',
      'Ako je dat prečnik d, UVEK prvo podeli sa 2 da dobiješ r = d/2, pa tek onda kvadriraj (npr. d = 10 ⇒ r = 5 ⇒ P = 25π)!',
      'Veza obima i površine: ako znaš O, prvo nađi r = O / (2π), pa ubaci u P = r²π (i obrnuto)!',
      'Ako se poluprečnik poveća k puta, obim se poveća k puta, a površina k² puta (za 3r → površina je 9 puta veća)!'
    ],
    visualTitle:'Površina kruga i veza sa kvadratom i obimom',
    visualLead:'Četiri najčešća zadatka:',
    cases:[
      {label:'Iz poluprečnika r',rule:'Kvadriraj r i dopiši π!',example:'r = 9 cm ⇒ P = 81π cm²'},
      {label:'Iz prečnika d',rule:'Prvo r = d / 2, pa P = r²π!',example:'d = 12 cm ⇒ r = 6 cm ⇒ P = 36π cm²'},
      {label:'Iz obima O u P',rule:'O = 2rπ ⇒ r ⇒ P = r²π.',example:'O = 16π ⇒ r = 8 ⇒ P = 64π cm²'},
      {label:'Iz P u O',rule:'r = √(P / π) ⇒ O = 2rπ.',example:'P = 49π ⇒ r = 7 ⇒ O = 14π cm'}
    ],
    strategy:[
      'Čim vidiš zadatak sa površinom kruga, zapiši prvo r = ... (čak i ako je zadat d ili O).',
      'Kod složenih figura (npr. kvadrat minus upisani krug) izračunaj posebno P_kvadrata i P_kruga, pa oduzmi — rezultat ostavi u obliku a − bπ ako π nije zadato!',
      'Kod kruga opisanog oko kvadrata stranice a koristi R = (a√2)/2 (polovina dijagonale!), a kod upisanog r = a/2!'
    ],
    checkTip:'Proveri jedinice i kvadrat: za r = 6 cm, obim je 12π cm (linearno), a površina 36π cm² (kvadratno)!',
    pitfall:'Najčešća greška: učenici u formulu P = r²π ubace PREČNIK d umesto poluprečnika r (dobiju 4 puta veću površinu!), ili pomešaju 2rπ i r²π!',
    wrongRight:[
      {wrong:'d = 10 cm ⇒ P = 10²π = 100π cm²',right:'d = 10 cm ⇒ r = 5 cm ⇒ P = 5²π = 25π cm²!',why:'U formuli P = r²π stoji POLUPREČNIK r, a ne prečnik d!'},
      {wrong:'P = 36π cm² ⇒ r = 36 : 2 = 18 cm',right:'r² = 36 ⇒ r = √36 = 6 cm!',why:'Suprotno od kvadriranja (r²) je kvadratni koren (√), a ne deljenje sa 2!'}
    ],
    quickChecks:[
      {q:'Površina kruga je 64π cm². Koliki je njegov obim?',a:'r = √64 = 8 cm ⇒ O = 16π cm.'},
      {q:'Koliko puta se poveća površina kruga ako mu se poluprečnik poveća 3 puta?',a:'3² = 9 puta!'}
    ],
    remember:'P = r²π (uvek prvo nađi r = d/2!) · O ↔ r ↔ P · kad r poraste k puta, P poraste k² puta!',
    examples:[
      {
        title:'Iz obima u površinu i obrnuto (Osnovni/Srednji)',
        statement:'a) Obim kruga iznosi 20π cm. Izračunaj njegovu površinu.  b) Površina kruga je 78,5 cm². Izračunaj njegov poluprečnik i obim (π ≈ 3,14).',
        steps:[
          'a) 2rπ = 20π ⇒ r = 10 cm ⇒ P = 10²π = 100π cm².',
          'b) r² · 3,14 = 78,5 ⇒ r² = 78,5 : 3,14 = 25 ⇒ r = 5 cm.',
          'b) O = 2 · 5 · 3,14 = 31,4 cm.'
        ],
        answer:'a) P = 100π cm²;  b) r = 5 cm,  O = 31,4 cm.'
      },
      {
        title:'Krug upisan u kvadrat — osenčena površina (Srednji)',
        statement:'U kvadrat stranice a = 10 cm upisan je krug. Izračunaj površinu dela kvadrata koji leži IZVAN kruga (tačno preko π i približno za π ≈ 3,14).',
        steps:[
          'Površina kvadrata: P_kv = 10² = 100 cm².',
          'Upisani krug ima poluprečnik r = a / 2 = 5 cm ⇒ P_kr = 25π cm².',
          'Osenčena površina: P = (100 − 25π) cm² ≈ 100 − 78,5 = 21,5 cm².'
        ],
        answer:'P = (100 − 25π) cm² (≈ 21,5 cm²).'
      },
      {
        title:'Krug opisan oko pravougaonika (Napredni)',
        statement:'Oko pravougaonika stranica a = 6 cm i b = 8 cm opisan je krug. Izračunaj površinu tog kruga.',
        steps:[
          'Dijagonala pravougaonika je PREČNIK opisanog kruga: d = √(6² + 8²) = √100 = 10 cm.',
          'Poluprečnik opisanog kruga: R = d / 2 = 5 cm.',
          'Površina opisanog kruga: P = 5²π = 25π cm².'
        ],
        answer:'P = 25π cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj površinu kruga (preko π) ako je: a) r = 7 cm;  b) d = 16 cm.',hint:'U b) prvo r = 16 : 2 = 8 cm!',steps:['a) P = 49π cm².','b) r = 8 cm ⇒ P = 64π cm².'],answer:'a) 49π cm²;  b) 64π cm².'},
      {level:'basic',prompt:'Površina kruga iznosi 121π cm². Izračunaj njegov poluprečnik r, prečnik d i obim O.',hint:'r = √121 = 11 cm!',steps:['r = 11 cm;  d = 22 cm;  O = 22π cm.'],answer:'r = 11 cm,  d = 22 cm,  O = 22π cm.'},
      {level:'medium',prompt:'Obim kruga iznosi 18π cm. Izračunaj njegovu površinu P.',hint:'2rπ = 18π ⇒ r = 9 cm!',steps:['r = 9 cm ⇒ P = 81π cm².'],answer:'81π cm².'},
      {level:'medium',prompt:'Dva kruga imaju poluprečnike r₁ = 6 cm i r₂ = 8 cm. Odredi poluprečnik trećeg kruga čija je površina jednaka ZBIRU površina prva dva kruga.',hint:'R²π = r₁²π + r₂²π ⇒ R² = 6² + 8²!',steps:['R² = 36 + 64 = 100 ⇒ R = 10 cm.'],answer:'R = 10 cm.'},
      {level:'advanced',prompt:'Oko kvadrata stranice a = 8 cm opisan je krug. Izračunaj površinu tog kruga.',hint:'Prečnik opisanog kruga je dijagonala d = a√2 ⇒ R = 4√2 cm!',steps:['R = 4√2 cm ⇒ R² = 32 ⇒ P = 32π cm².'],answer:'32π cm².'},
      {level:'advanced',prompt:'Izračunaj površinu kruga opisanog oko pravilnog šestougla čiji je obim 36 cm.',hint:'Za pravilan šestougao važi R = a!',steps:['a = 36 : 6 = 6 cm ⇒ R = 6 cm ⇒ P = 36π cm².'],answer:'36π cm².'}
    ]
  },

  'g7-isecak-prsten':{
    richMode:true,
    svg:SVGS['g7-isecak-prsten'],
    summary:'Kružni isečak je deo kruga ograničen sa dva poluprečnika i lukom (Pᵢ = (r²πα)/360° = (l·r)/2), a kružni prsten je oblast između dve koncentrične kružnice (Pₚ = (R² − r²)π)!',
    realLife:'Parče pice ili torte i sektor na kružnom dijagramu su kružni isečci, dok su CD disk, podloška za šraf i kružna staza oko fontane pravi primeri kružnog prstena!',
    goals:[
      'Da računaš površinu i obim kružnog isečka (Pᵢ = (r²πα)/360° i Oᵢ = 2r + l)',
      'Da koristiš elegantnu vezu između površine isečka i dužine luka: Pᵢ = (l · r) / 2',
      'Da računaš površinu kružnog prstena Pₚ = (R² − r²)π = (R − r)(R + r)π i širinu prstena R − r'
    ],
    keyIdea:'Kod isečka: prvo skrati α / 360° (deo celog kruga!). Kod prstena: oduzmi površinu manjeg kruga od većeg — i iskoristi razliku kvadrata R² − r² = (R − r)(R + r) za munjevito računanje!',
    formula:'Pᵢ = (r² · π · α) / 360°   |   Pᵢ = (l · r) / 2   |   Oᵢ = 2r + l   |   Pₚ = (R² − r²) · π',
    keyFacts:[
      'Za površinu isečka delimo sa 360° (Pᵢ = r²π · α / 360°), dok za dužinu luka delimo sa 180° (l = rπ · α / 180°)!',
      'Formula Pᵢ = (l · r) / 2 liči na površinu trougla (a · h) / 2 — i odmah povezuje luk l, poluprečnik r i površinu isečka Pᵢ bez računanja ugla α!',
      'Obim isečka čine DVA poluprečnika i kružni luk: Oᵢ = 2r + l (nikad ne zaboravi 2r!).',
      'Kružni prsten ima širinu d = R − r; ako je dat manji poluprečnik r i širina staze d, onda je spoljašnji poluprečnik R = r + d!'
    ],
    visualTitle:'Kružni isečak i kružni prsten',
    visualLead:'Četiri glavne formule u akciji:',
    cases:[
      {label:'Površina isečka',rule:'Pᵢ = (r² · π · α) / 360° — prvo skrati α i 360°!',example:'r = 6 cm, α = 60° ⇒ Pᵢ = 36π · (1/6) = 6π cm²'},
      {label:'Veza sa lukom l',rule:'Pᵢ = (l · r) / 2 (kad znaš luk i poluprečnik!).',example:'r = 10 cm, l = 4π cm ⇒ Pᵢ = (4π · 10)/2 = 20π cm²'},
      {label:'Površina prstena',rule:'Pₚ = (R² − r²)π = (R − r)(R + r)π.',example:'R = 13, r = 5 ⇒ (169 − 25)π = 144π cm²'},
      {label:'Staza oko bazena',rule:'R = r + širina staze ⇒ P_staze = (R² − r²)π.',example:'r = 8 m, staza 2 m ⇒ R = 10 m ⇒ P = 36π m²'}
    ],
    strategy:[
      'Kod isečka uvek proveri koji su podaci zadati: ako imaš α → koristi (r²πα)/360°; ako imaš luk l → koristi (l·r)/2!',
      'Kod prstena NIKAD ne piši (R − r)²π — to je pogrešno! Prsten je razlika DVA kvadrata: (R² − r²)π!',
      'Ako je zadata tetiva većeg kruga koja dodiruje manji krug (tangenta na manji!), onda je R² − r² = (a/2)², pa je Pₚ = (a/2)² · π!'
    ],
    checkTip:'Brza provera za prsten: R² − r² je UVEK VEĆE od (R − r)² (npr. 5² − 3² = 16, dok je (5 − 3)² = 4)!',
    pitfall:'Najčešća greška na pismenom: Pₚ = (R − r)²π umesto (R² − r²)π, i deljenje sa 180° umesto 360° u formuli za površinu isečka!',
    wrongRight:[
      {wrong:'R = 7, r = 3 ⇒ Pₚ = (7 − 3)²π = 16π cm²',right:'Pₚ = (7² − 3²)π = (49 − 9)π = 40π cm²!',why:'Prsten je RAZLIKA površina dva kruga (R²π − r²π), a ne krug poluprečnika R − r!'},
      {wrong:'Obim isečka (r = 6, l = 2π) je samo 2π cm.',right:'Oᵢ = 2r + l = 12 + 2π cm!',why:'Isečak ograničavaju i DVA prava poluprečnika (r + r = 2r) i luk l!'}
    ],
    quickChecks:[
      {q:'Kolika je površina kružnog isečka poluprečnika 6 cm i centralnog ugla 120°?',a:'120° / 360° = 1/3 ⇒ Pᵢ = 36π / 3 = 12π cm².'},
      {q:'Izračunaj površinu kružnog prstena za R = 10 cm i r = 6 cm.',a:'Pₚ = (100 − 36)π = 64π cm².'}
    ],
    remember:'Isečak: Pᵢ = (r²πα)/360° = (l·r)/2 · Prsten: Pₚ = (R² − r²)π (NIKAD (R − r)²π)!',
    examples:[
      {
        title:'Površina i obim kružnog isečka (Osnovni/Srednji)',
        statement:'Izračunaj površinu Pᵢ i obim Oᵢ kružnog isečka poluprečnika r = 12 cm i centralnog ugla α = 75°.',
        steps:[
          'Pᵢ = (12² · π · 75°) / 360° = (144π · 5) / 24 = 6π · 5 = 30π cm².',
          'Dužina luka: l = (12 · π · 75°) / 180° = (12π · 5) / 12 = 5π cm (provera: l·r/2 = 5π·12/2 = 30π ✓).',
          'Obim isečka: Oᵢ = 2r + l = (24 + 5π) cm.'
        ],
        answer:'Pᵢ = 30π cm²,  Oᵢ = (24 + 5π) cm.'
      },
      {
        title:'Kružni prsten — staza oko fontane (Srednji)',
        statement:'Oko kružne fontane poluprečnika 6 m izgrađena je kružna staza širine 2 m. Izračunaj površinu te staze (tačno preko π i približno za π ≈ 3,14).',
        steps:[
          'Unutrašnji poluprečnik je r = 6 m, a spoljašnji R = 6 + 2 = 8 m.',
          'Pₚ = (R² − r²)π = (8² − 6²)π = (64 − 36)π = 28π m².',
          'Približno: 28 · 3,14 = 87,92 m².'
        ],
        answer:'28π m² (≈ 87,92 m²).'
      },
      {
        title:'Određivanje ugla i poluprečnika iz Pᵢ i l (Napredni)',
        statement:'Kružni isečak ima površinu Pᵢ = 24π cm² i dužinu luka l = 4π cm. Izračunaj njegov poluprečnik r i centralni ugao α.',
        steps:[
          'Iz formule Pᵢ = (l · r) / 2 dobijamo: 24π = (4π · r) / 2 = 2π · r ⇒ r = 12 cm.',
          'Iz formule l = (r · π · α) / 180°: 4π = (12 · π · α) / 180° = (π · α) / 15 ⇒ α = 60°.'
        ],
        answer:'r = 12 cm,  α = 60°.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj površinu kružnog isečka ako je r = 10 cm i α = 72°.',hint:'72° / 360° = 1 / 5!',steps:['Pᵢ = 100π · (1/5) = 20π cm².'],answer:'20π cm².'},
      {level:'basic',prompt:'Izračunaj površinu kružnog prstena ako je R = 9 cm i r = 5 cm.',hint:'Pₚ = (R² − r²)π!',steps:['Pₚ = (81 − 25)π = 56π cm².'],answer:'56π cm².'},
      {level:'medium',prompt:'Kružni isečak ima poluprečnik r = 8 cm i luk dužine l = 5π cm. Izračunaj njegovu površinu Pᵢ i obim Oᵢ.',hint:'Pᵢ = (l · r) / 2,  Oᵢ = 2r + l!',steps:['Pᵢ = (5π · 8)/2 = 20π cm²;  Oᵢ = (16 + 5π) cm.'],answer:'Pᵢ = 20π cm²,  Oᵢ = (16 + 5π) cm.'},
      {level:'medium',prompt:'Površina kružnog prstena iznosi 45π cm², a manji poluprečnik je r = 6 cm. Izračunaj veći poluprečnik R i širinu prstena.',hint:'R² − 36 = 45 ⇒ R² = 81!',steps:['R² = 81 ⇒ R = 9 cm;  širina = 9 − 6 = 3 cm.'],answer:'R = 9 cm, širina 3 cm.'},
      {level:'advanced',prompt:'Kružni isečak ima površinu 18π cm² i centralni ugao 45°. Izračunaj poluprečnik r i dužinu luka l.',hint:'45° / 360° = 1/8 ⇒ r²/8 = 18 ⇒ r² = 144!',steps:['r = 12 cm ⇒ l = (12π · 45)/180 = 3π cm.'],answer:'r = 12 cm,  l = 3π cm.'},
      {level:'advanced',prompt:'Tetiva većeg od dva koncentrična kruga dužine a = 16 cm dodiruje manji krug. Izračunaj površinu kružnog prstena!',hint:'Tangenta na manji krug je normalna na r, pa je R² − r² = (a/2)²!',steps:['a/2 = 8 cm ⇒ R² − r² = 8² = 64 ⇒ Pₚ = 64π cm².'],answer:'Pₚ = 64π cm².'}
    ]
  },

  'g7-rotacija':{
    richMode:true,
    svg:SVGS['g7-rotacija'],
    summary:'Rotacija R(O, α) je izometrijsko preslikavanje koje svaku tačku A okreće oko centra O za ugao α u zadatom smeru (+ suprotno od sata, − u smeru kazaljke na satu), čuvajući dužine i uglove!',
    realLife:'Kazaljke sata (smer −), vetrenjača, panoramski točak i okretanje slike u programu za crtanje za 90° ili 180° — sve su to tačne matematičke rotacije!',
    goals:[
      'Da prepoznaš tri elementa rotacije: centar O, ugao rotacije α i smer (+ suprotno od sata / − u smeru sata)',
      'Da konstruišeš sliku tačke, duži i trougla pri rotaciji R(O, α) lenjirom, šestarom i uglomerom',
      'Da odrediš koordinate slike tačke pri rotaciji oko koordinatnog početka O(0, 0) za +90°, −90° i 180°'
    ],
    keyIdea:'Kod svake rotacije R(O, α) važe dva uslova: (1) slika A′ leži na istom rastojanju od centra (|OA′| = |OA|), i (2) ugao ∠AOA′ iznosi tačno α u zadatom smeru (+ suprotno od kazaljke sata, − u smeru kazaljke)!',
    formula:'|OA′| = |OA|   |   ∠AOA′ = α   |   R(O, +90°): (x,y) → (−y, x)   |   R(O, −90°): (x,y) → (y, −x)   |   R(O, 180°) = S_O',
    keyFacts:[
      'Pozitivan smer (+) u matematici je SUPROTAN smeru kazaljke na satu (CCW); negativan smer (−) je u smeru kazaljke na satu (CW)!',
      'Centar rotacije O je JEDINA nepokretna (fiksna) tačka rotacije (za 0° < |α| < 360°): R(O) = O.',
      'Rotacija za 180° (bilo +180° ili −180°) ista je kao CENTRALNA SIMETRIJA S_O: (x, y) → (−x, −y)!',
      'Rotacija je izometrija (podudarno preslikavanje): čuva dužine stranica, veličine uglova, obim, površinu i orijentaciju figure!'
    ],
    visualTitle:'Rotacija oko centra O i koordinate za ±90° i 180°',
    visualLead:'Četiri ključna pravila koja moraš znati napamet:',
    cases:[
      {label:'R(O, +90°)',rule:'Suprotno od sata: zameni koordinate i promeni znak PRVOJ!',example:'A(3, 2) → A′(−2, 3);  B(−1, 4) → B′(−4, −1)'},
      {label:'R(O, −90°)',rule:'U smeru sata: zameni koordinate i promeni znak DRUGOJ!',example:'A(3, 2) → A′(2, −3);  B(−1, 4) → B′(4, 1)'},
      {label:'R(O, 180°)',rule:'Centralna simetrija S_O: promeni OBA znaka!',example:'A(3, 2) → A′(−3, −2)'},
      {label:'Rotaciona simetrija',rule:'Pravilan n-ugao se poklapa sa sobom za ugao 360° / n!',example:'Kvadrat: 90°;  Šestougao: 60°;  Jednakostranični △: 120°'}
    ],
    strategy:[
      'Kod koordinatne rotacije za +90° ili −90° UVEK nacrtaj brzu skicu u kvadrantima: tačka iz I kvadranta za +90° ide u II (−, +), a za −90° ide u IV (+, −)!',
      'Kad rotiraš ceo trougao △ABC oko tačke O, rotiraj posebno svako teme (A → A′, B → B′, C → C′), pa ih spoji — i proveri da su stranice ostale iste dužine!',
      'Zapamti da je R(O, +270°) isto što i R(O, −90°), a R(O, −270°) isto što i R(O, +90°)!'
    ],
    checkTip:'Brza provera koordinata posle rotacije oko O(0, 0): zbir kvadrata x² + y² (rastojanje od O) MORA ostati identičan!',
    pitfall:'Najčešća greška: učenici zamene smer (+ i −) pa tačku zarotiraju u smeru sata kad zadatak traži pozitivan smer (+90°), ili zaborave da zamene mesta x i y!',
    wrongRight:[
      {wrong:'Rotacija A(4, 1) za +90° daje A′(1, −4).',right:'A(4, 1) je u I kvadrantu; za +90° (suprotno od sata!) ide u II kvadrant: A′(−1, 4)!',why:'+90° ide suprotno od sata (I → II kvadrant), gde je x negativno, a y pozitivno!'},
      {wrong:'Rotacija za 90° menja površinu figure.',right:'Rotacija je IZOMETRIJA — slika je potpuno podudarna originalu (ista površina i obim)!',why:'Rotacija samo okreće figuru bez istezanja ili smanjivanja.'}
    ],
    quickChecks:[
      {q:'Koje su koordinate slike tačke A(5, 2) pri rotaciji R(O, +90°)?',a:'(x, y) → (−y, x) ⇒ A′(−2, 5).'},
      {q:'Za koji najmanji pozitivan ugao se pravilan petougao poklapa sam sa sobom?',a:'360° : 5 = 72°.'}
    ],
    remember:'+ je SUPROTNO od sata · +90°: (x,y)→(−y,x) · −90°: (x,y)→(y,−x) · 180°: (−x,−y) · čuva dužine i uglove!',
    examples:[
      {
        title:'Rotacija tačaka oko O(0, 0) (Osnovni)',
        statement:'Odredi koordinate slika tačke A(4, −3) pri rotacijama oko koordinatnog početka O(0, 0) za: a) +90°;  b) −90°;  c) 180°.',
        steps:[
          'a) +90°: (x, y) → (−y, x) ⇒ A₁(−(−3), 4) = A₁(3, 4).',
          'b) −90°: (x, y) → (y, −x) ⇒ A₂(−3, −4).',
          'c) 180°: (x, y) → (−x, −y) ⇒ A₃(−4, 3).'
        ],
        answer:'a) (3, 4);  b) (−3, −4);  c) (−4, 3).'
      },
      {
        title:'Rotacija trougla u koordinatnom sistemu (Srednji)',
        statement:'Trougao ima temena A(1, 1), B(5, 1) i C(1, 4). Odredi koordinate slika A′, B′, C′ pri rotaciji R(O, +90°) i izračunaj površinu △A′B′C′.',
        steps:[
          'Pravilo (x, y) → (−y, x): A′(−1, 1), B′(−1, 5), C′(−4, 1).',
          'Pošto je rotacija izometrija, P(△A′B′C′) = P(△ABC).',
          '△ABC je pravougli sa katetama 5 − 1 = 4 i 4 − 1 = 3 ⇒ P = (4 · 3) / 2 = 6.'
        ],
        answer:'A′(−1, 1), B′(−1, 5), C′(−4, 1);  P = 6.'
      },
      {
        title:'Rotacija oko tačke van koordinatnog početka (Napredni)',
        statement:'Kvadrat ABCD ima stranicu a = 6 cm i centar O. Tačka A se rotira oko tačke O za ugao +90°, a zatim dobijena tačka za još +90°. U koje teme kvadrata stiže tačka A i koliko iznosi rastojanje |AA′| posle prve rotacije?',
        steps:[
          'U kvadratu centralni ugao je 360° : 4 = 90°, pa prva rotacija za +90° (ako su A, B, C, D u pozitivnom smeru) preslikava A → B, a druga B → C (ukupno +180° → naspramno teme C).',
          'Rastojanje |AA′| posle prve rotacije je dužina stranice kvadrata: |AB| = 6 cm.'
        ],
        answer:'Posle dve rotacije (+180°) stiže u naspramno teme C; |AA′| = 6 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi sliku tačke P(2, 5) pri rotaciji oko O(0, 0) za: a) +90°;  b) −90°;  c) 180°.',hint:'+90°: (−y, x);  −90°: (y, −x);  180°: (−x, −y)!',steps:['a) (−5, 2);  b) (5, −2);  c) (−2, −5).'],answer:'a) (−5, 2);  b) (5, −2);  c) (−2, −5).'},
      {level:'basic',prompt:'Za koji najmanji pozitivan ugao se pri rotaciji oko svog centra poklapa sa sobom: a) jednakostranični trougao;  b) kvadrat;  c) pravilan osmougao?',hint:'Podeli 360° brojem stranica n!',steps:['a) 360° : 3 = 120°;  b) 360° : 4 = 90°;  c) 360° : 8 = 45°.'],answer:'a) 120°;  b) 90°;  c) 45°.'},
      {level:'medium',prompt:'Tačka M(−3, 4) rotira se oko O(0, 0) za +270°. Koje su koordinate njene slike M′?',hint:'+270° u pozitivnom smeru isto je što i −90°!',steps:['R(O, −90°): (x, y) → (y, −x) ⇒ M′(4, 3).'],answer:'M′(4, 3).'},
      {level:'medium',prompt:'Duž AB sa krajevima A(2, 0) i B(2, 6) rotira se oko O(0, 0) za −90°. Odredi koordinate A′ i B′ i dužinu duži A′B′.',hint:'−90°: (x, y) → (y, −x)!',steps:['A′(0, −2), B′(6, −2);  dužina |A′B′| = |AB| = 6.'],answer:'A′(0, −2), B′(6, −2),  |A′B′| = 6.'},
      {level:'advanced',prompt:'Tačka A(3, 0) rotira se oko O(0, 0) za ugao +90° u tačku A′. Izračunaj dužinu duži AA′.',hint:'A(3, 0) → A′(0, 3) ⇒ pravougli trougao sa katetama 3 i 3!',steps:['A′(0, 3) ⇒ |AA′| = √(3² + 3²) = √18 = 3√2.'],answer:'3√2.'},
      {level:'advanced',prompt:'Tačka K(5, 2) rotira se oko tačke S(1, 2) za ugao +90°. Odredi koordinate slike K′.',hint:'Nacrtaj S(1, 2) i K(5, 2): duž SK leži horizontalno udesno od S i ima dužinu 4 — okreni je za +90° (suprotno od sata) uspravno nagore iznad S!',steps:['Tačka K je na istoj visini y = 2 kao S, na rastojanju 5 − 1 = 4 udesno od S.','Rotacijom za +90° (suprotno od sata) duž SK prelazi u vertikalnu duž dužine 4 nagore iznad S ⇒ K′(1, 2 + 4) = K′(1, 6).'],answer:'K′(1, 6).'}
    ]
  },

  'g7-prosek-medijana-mod':{
    richMode:true,
    svg:SVGS['g7-prosek-medijana-mod'],
    summary:'Statistički skup podataka opisujemo trima merama centralne tendencije: aritmetičkom sredinom (prosekom x̄), medijanom (srednjim članom uređenog niza Me) i modom (najčešćom vrednošću Mo)!',
    realLife:'Kad u firmi devet radnika ima platu 80 000 din, a direktor 980 000 din, prosek ispadne 170 000 din (što vara!) — dok MEDIJANA (80 000 din) pošteno pokazuje stvarnu sliku!',
    goals:[
      'Da bez greške izračunaš aritmetičku sredinu (prosek) i iz proseka pronađeš zbir ili nedostajući podatak',
      'Da odrediš medijanu (Me) i za neparan i za paran broj podataka (obavezno posle ređanja!)',
      'Da prepoznaš mod (Mo), raspon (max − min) i razumeš kada ekstremna vrednost menja prosek a ne menja medijanu'
    ],
    keyIdea:'Tri različita pogleda na isti skup podataka: Prosek x̄ deli zbir jednako svima, Medijana Me stoji tačno na sredini UREĐENOG niza, a Mod Mo je vrednost koja se pojavljuje NAJVIŠE puta!',
    formula:'x̄ = (x₁ + x₂ + … + xₙ) / n   |   Me (neparan n): srednji član   |   Me (paran n): prosek dva srednja   |   Raspon = max − min',
    keyFacts:[
      'Za MEDIJANU je APSOLUTNO OBAVEZNO prvo poređati sve podatke od najmanjeg ka najvećem (uključujući i ponovljene brojeve)!',
      'Ako je broj podataka n neparan (npr. 7), medijana je tačno ((n + 1)/2)-ti član (4. član); ako je paran (npr. 8), medijana je aritmetička sredina 4. i 5. člana!',
      'Mod (Mo) je vrednost sa najvećom frekvencijom: niz može imati jedan mod, više modova (bimodalan) ili NIJEDAN mod ako se svi brojevi javljaju podjednak broj puta!',
      'Prosek je veoma osetljiv na ekstremne vrednosti (izuzetke), dok je medijana otporna na njih!'
    ],
    visualTitle:'Prosek, Medijana i Mod na istom primeru',
    visualLead:'Četiri situacije koje moraš razlikovati:',
    cases:[
      {label:'Prosek (x̄)',rule:'Saberi sve podatke i podeli sa brojem podataka n.',example:'3, 4, 4, 5, 4 ⇒ x̄ = 20 : 5 = 4'},
      {label:'Medijana (neparan n)',rule:'Poređaj po veličini i uzmi tačno srednji član!',example:'2, 5, [7], 9, 12 ⇒ Me = 7'},
      {label:'Medijana (paran n)',rule:'Poređaj po veličini i uzmi prosek DVA srednja člana!',example:'2, 4, [6, 8], 10, 14 ⇒ Me = (6 + 8)/2 = 7'},
      {label:'Nedostajući podatak',rule:'Zbir = prosek · n ⇒ oduzmi poznate članove!',example:'4 ocene, prosek 4,5 ⇒ zbir 18; 4+5+4+x=18 ⇒ x = 5'}
    ],
    strategy:[
      'Na početku svakog statističkog zadatka ODMAH poređaj podatke u rastući niz i prebroj n (da ne preskočiš nijedan broj!).',
      'Kad zadatak traži koja ocena treba da se dobije za željeni prosek, radi preko ZBIRA: novi_zbir = željeni_prosek · (n + 1)!',
      'Kod moda pažljivo izbroj ponavljanja svake različite vrednosti — i ne mešaj mod (sam podatak) sa frekvencijom (koliko puta se javio)!'
    ],
    checkTip:'Brza provera: i prosek i medijana i mod UVEK moraju ležati između najmanje (min) i najveće (max) vrednosti u nizu!',
    pitfall:'Najčešća greška učenika: uzmu srednji broj iz NEUREĐENOG niza kao medijanu, ili kod parnog broja podataka izaberu samo jedan od dva srednja broja!',
    wrongRight:[
      {wrong:'Niz 9, 2, 10, 4, 5 ⇒ medijana je 10 (jer stoji u sredini).',right:'Prvo poređaj: 2, 4, [5], 9, 10 ⇒ medijana je Me = 5!',why:'Medijana se UVEK traži u UREĐENOM nizu (od najmanjeg ka najvećem)!'},
      {wrong:'U nizu 3, 5, 5, 5, 4 mod je 3 (jer se 5 javlja 3 puta).',right:'Mod je vrednost 5 (a broj 3 je njena frekvencija)!',why:'Mod je PODATAK koji se najčešće javlja, a ne broj njegovih ponavljanja!'}
    ],
    quickChecks:[
      {q:'Odredi medijanu niza podataka: 12, 5, 8, 20, 6, 9.',a:'Uređeno: 5, 6, [8, 9], 12, 20 ⇒ Me = (8 + 9)/2 = 8,5.'},
      {q:'Prosek pet brojeva je 14. Koliki je njihov zbir?',a:'Zbir = 5 · 14 = 70.'}
    ],
    remember:'Poređaj niz! · x̄ = zbir/n · Me = sredina uređenog niza · Mo = najčešći podatak · za nedostajući broj idi preko zbira!',
    examples:[
      {
        title:'Prosek, medijana, mod i raspon (Osnovni/Srednji)',
        statement:'Učenik je na kontrolnim zadacima dobio sledeće bodove: 14, 18, 12, 18, 20, 14, 18, 14. Odredi prosek, medijanu, mod i raspon.',
        steps:[
          'Poređamo 8 podataka: 12, 14, 14, [14, 18], 18, 18, 20.',
          'Prosek: x̄ = (12 + 14 + 14 + 14 + 18 + 18 + 18 + 20) : 8 = 128 : 8 = 16.',
          'Medijana (paran n = 8): prosek 4. i 5. člana ⇒ Me = (14 + 18) : 2 = 16.',
          'Mod: i 14 i 18 se javljaju po 3 puta ⇒ dva moda: Mo₁ = 14, Mo₂ = 18. Raspon: 20 − 12 = 8.'
        ],
        answer:'x̄ = 16,  Me = 16,  Mo ∈ {14, 18},  raspon = 8.'
      },
      {
        title:'Koja ocena nedostaje za prosek 4,50? (Srednji)',
        statement:'Marko iz matematike ima ocene 4, 5, 3, 5 i 5. Koju ocenu mora dobiti na sledećem testu da bi mu prosek bio tačno 4,5?',
        steps:[
          'Posle novog testa imaće n = 6 ocena.',
          'Za prosek 4,5 potreban zbir svih 6 ocena je 6 · 4,5 = 27.',
          'Dosadašnji zbir je 4 + 5 + 3 + 5 + 5 = 22 ⇒ potrebna ocena je x = 27 − 22 = 5.'
        ],
        answer:'Mora dobiti ocenu 5.'
      },
      {
        title:'Spajanje proseka dve grupe (Napredni)',
        statement:'U odeljenju 7-1 ima 20 učenika sa prosečnom ocenom 4,2, a u odeljenju 7-2 ima 30 učenika sa prosečnom ocenom 3,7. Izračunaj prosečnu ocenu za oba odeljenja zajedno.',
        steps:[
          'PAŽNJA: Ne uzimamo prost prosek (4,2 + 3,7)/2 jer odeljenja nemaju isti broj učenika!',
          'Zbir ocena u 7-1: 20 · 4,2 = 84;  zbir ocena u 7-2: 30 · 3,7 = 111.',
          'Ukupan zbir: 84 + 111 = 195 za ukupno 20 + 30 = 50 učenika ⇒ x̄ = 195 : 50 = 3,9.'
        ],
        answer:'Ukupna prosečna ocena je 3,9.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Za podatke 8, 5, 11, 5, 6 odredi: a) prosek x̄;  b) medijanu Me;  c) mod Mo.',hint:'Poređaj: 5, 5, 6, 8, 11!',steps:['x̄ = 35 : 5 = 7;  Me = 6;  Mo = 5.'],answer:'x̄ = 7,  Me = 6,  Mo = 5.'},
      {level:'basic',prompt:'Odredi medijanu i raspon niza: 22, 15, 18, 30, 12, 25.',hint:'Poređaj 6 brojeva i uzmi prosek 3. i 4. člana!',steps:['12, 15, [18, 22], 25, 30 ⇒ Me = (18 + 22)/2 = 20;  raspon = 30 − 12 = 18.'],answer:'Me = 20,  raspon = 18.'},
      {level:'medium',prompt:'Aritmetička sredina četiri broja je 15. Kada se doda peti broj, prosek postane 17. Koji broj je dodat?',hint:'Zbir prvih 4 je 60, a zbir svih 5 je 85!',steps:['5 · 17 − 4 · 15 = 85 − 60 = 25.'],answer:'25.'},
      {level:'medium',prompt:'Temperature u 6 dana bile su: 18°, 20°, 19°, 21°, 20° i x°. Ako je prosečna temperatura bila 20°, odredi x, medijanu i mod.',hint:'6 · 20 = 120 ⇒ saberi poznatih pet temperatura (98) i oduzmi!',steps:['x = 120 − 98 = 22°. Uređeno: 18, 19, [20, 20], 21, 22 ⇒ Me = 20°, Mo = 20°.'],answer:'x = 22°,  Me = 20°,  Mo = 20°.'},
      {level:'advanced',prompt:'U jednoj grupi 12 učenika ima prosečnu visinu 160 cm, a u drugoj grupi 8 učenika ima prosečnu visinu 170 cm. Kolika je prosečna visina svih 20 učenika?',hint:'Saberi ukupne zbirove visina (12·160 + 8·170) pa podeli sa 20!',steps:['(1920 + 1360) : 20 = 3280 : 20 = 164 cm.'],answer:'164 cm.'},
      {level:'advanced',prompt:'Odredi pet celih brojeva čiji je jedinstveni mod 4, medijana 6, raspon 7, a prosek 7.',hint:'Uređeno: a ≤ b ≤ 6 ≤ d ≤ e; pošto je mod 4, najmanje dva broja su 4 (a = b = 4), a iz raspona je e = 4 + 7 = 11!',steps:['a = 4, b = 4, c = 6, e = 4 + 7 = 11.','Zbir svih pet je 5 · 7 = 35 ⇒ d = 35 − (4 + 4 + 6 + 11) = 10. Provera: 4, 4, 6, 10, 11 (mod 4, Me = 6, raspon 7, x̄ = 7 ✓).'],answer:'4, 4, 6, 10 i 11.'}
    ]
  },

  'g7-tabele-frekvencija':{
    richMode:true,
    svg:SVGS['g7-tabele-frekvencija'],
    summary:'Veliki broj podataka sređujemo u tabelu frekvencija: frekvencija f broji ponavljanja, relativna frekvencija je f / N (ili u procentima), a ugao kružnog dijagrama je α = (f / N) · 360°!',
    realLife:'Svaki izveštaj o anketi, izbornim rezultatima, uspehu odeljenja ili potrošnji baterije na telefonu koristi upravo tabelu frekvencija, stubičasti ili kružni dijagram!',
    goals:[
      'Da iz sirovih podataka sastaviš tabelu frekvencija (f) i relativnih frekvencija (f / N i %)',
      'Da iz tabele frekvencija direktno izračunaš prosek (težinska sredina), medijanu i mod',
      'Da pretvaraš podatke iz tabele u kružni dijagram (ugao α = (f / N) · 360°) i čitaš stubičaste i linijske dijagrame'
    ],
    keyIdea:'Tabela frekvencija sažima desetine podataka u nekoliko redova! Tri zlatne provere svake tabele: zbir svih frekvencija = N, zbir relativnih frekvencija = 1 (tj. 100%), a zbir uglova na kružnom dijagramu = 360°!',
    formula:'N = f₁ + f₂ + … + fₖ   |   rᵢ = (fᵢ / N) · 100%   |   αᵢ = (fᵢ / N) · 360°   |   x̄ = (x₁f₁ + … + xₖfₖ) / N',
    keyFacts:[
      'Frekvencija (učestalost) fᵢ pokazuje KOLIKO PUTA se vrednost xᵢ pojavljuje u skupu podataka.',
      'Relativna frekvencija u procentima je rᵢ = (fᵢ / N) · 100%, a za kružni dijagram 1% odgovara uglu od 3,6°!',
      'Prosek iz tabele frekvencija računaš množenjem svake vrednosti njenom frekvencijom (xᵢ · fᵢ), pa deljenjem sa N (nikad sa brojem redova k!).',
      'Stubičasti dijagram najbolje poredi kategorije, kružni pokazuje udele u celini (100%), a linijski prati promenu kroz vreme!'
    ],
    visualTitle:'Tabela frekvencija, procenti i kružni dijagram',
    visualLead:'Četiri koraka za savršenu obradu podataka:',
    cases:[
      {label:'Relativna frekvencija',rule:'r = (f / N) · 100%.',example:'f = 6 od N = 25 ⇒ (6/25)·100% = 24%'},
      {label:'Ugao kružnog dijagrama',rule:'α = (f / N) · 360° = procenat · 3,6°.',example:'25% ⇒ 90°;  40% ⇒ 144°;  f = 5 od 20 ⇒ 90°'},
      {label:'Prosek iz tabele',rule:'x̄ = Σ(xᵢ · fᵢ) / Σfᵢ — deli sa N, ne sa brojem redova!',example:'Ocene (f): 3(4), 4(10), 5(6) ⇒ (12+40+30)/20 = 4,1'},
      {label:'Obrnuti zadatak (N)',rule:'Ako znaš ugao α i frekvenciju f: N = (f · 360°) / α!',example:'α = 72°, f = 6 ⇒ N = (6 · 360) / 72 = 30'}
    ],
    strategy:[
      'Kad čitaš tabelu frekvencija, PRVO saberi kolonu frekvencija da dobiješ ukupan broj N!',
      'Za mod u tabeli frekvencija samo pronađi red sa NAJVEĆOM frekvencijom f — odgovor je vrednost x iz tog reda!',
      'Za ugao kružnog dijagrama prvo podeli 360° sa N (npr. za N = 20, svaki učenik nosi 360° : 20 = 18°!), pa pomnoži sa f!'
    ],
    checkTip:'Tri provere bez greške: Σf = N,  Σr = 100%  i  Σα = 360°! Ako se zbir ne slaže — odmah nađi grešku!',
    pitfall:'Najčešća greška: učenici pri računanju proseka iz tabele podele sa brojem različitih ocena (npr. 5) umesto sa ukupnim brojem učenika N (npr. 25)!',
    wrongRight:[
      {wrong:'Ocene 3 (2×), 4 (5×), 5 (3×) ⇒ x̄ = (3 + 4 + 5) : 3 = 4.',right:'Ukupno ima N = 2 + 5 + 3 = 10 učenika ⇒ x̄ = (3·2 + 4·5 + 5·3) : 10 = 4,1!',why:'Svaka ocena mora se pomnožiti svojom frekvencijom i podeliti sa ukupnim N!'},
      {wrong:'Udeo 30% na kružnom dijagramu ima ugao 30°.',right:'1% je 3,6°, pa je 30% jednako 30 · 3,6° = 108°!',why:'Ceo krug ima 360°, a ne 100°!'}
    ],
    quickChecks:[
      {q:'U anketi od N = 40 učenika, njih 10 trenira košarku. Koliki su relativna frekvencija (%) i ugao na kružnom dijagramu?',a:'10/40 = 25% ⇒ ugao 25 · 3,6° = 90°.'},
      {q:'Sektor na kružnom dijagramu ima ugao 54° i predstavlja 6 učenika. Koliko ukupno učenika ima u anketi?',a:'54° / 360° = 3/20 ⇒ N = 6 : (3/20) = 40 učenika.'}
    ],
    remember:'N = Σf · procenat = (f/N)·100% · ugao = (f/N)·360° (1% = 3,6°) · prosek iz tabele: Σ(x·f) / N!',
    examples:[
      {
        title:'Ocene odeljenja — tabela frekvencija i prosek (Osnovni/Srednji)',
        statement:'Na pismenom zadatku u odeljenju 7-1 ocene su bile: 1 (2 učenika), 2 (4 učenika), 3 (6 učenika), 4 (8 učenika) i 5 (5 učenika). Odredi N, mod, procenat petica i prosečnu ocenu.',
        steps:[
          'Ukupan broj učenika: N = 2 + 4 + 6 + 8 + 5 = 25.',
          'Najveća frekvencija je f = 8 za ocenu 4 ⇒ Mod Mo = 4.',
          'Procenat petica: (5 / 25) · 100% = 20%.',
          'Prosek: x̄ = (1·2 + 2·4 + 3·6 + 4·8 + 5·5) : 25 = (2 + 8 + 18 + 32 + 25) : 25 = 85 : 25 = 3,4.'
        ],
        answer:'N = 25,  Mo = 4,  petice 20%,  x̄ = 3,4.'
      },
      {
        title:'Izrada kružnog dijagrama (Srednji)',
        statement:'Od 30 učenika u anketi o omiljenom sportu: fudbal voli 12, košarku 9, odbojku 6, a plivanje 3 učenika. Izračunaj procente i centralne uglove za kružni dijagram.',
        steps:[
          'Pošto je N = 30, svaki učenik nosi 360° : 30 = 12°!',
          'Fudbal: 12/30 = 40% ⇒ 12 · 12° = 144°;  Košarka: 9/30 = 30% ⇒ 108°.',
          'Odbojka: 6/30 = 20% ⇒ 72°;  Plivanje: 3/30 = 10% ⇒ 36°.',
          'Provera: 40% + 30% + 20% + 10% = 100%;  144° + 108° + 72° + 36° = 360° ✓!'
        ],
        answer:'Fudbal 40% (144°), košarka 30% (108°), odbojka 20% (72°), plivanje 10% (36°).'
      },
      {
        title:'Medijana iz tabele frekvencija (Napredni)',
        statement:'U tabeli iz Primera 1 (N = 25 učenika: ocene 1(2), 2(4), 3(6), 4(8), 5(5)) odredi medijanu ocena.',
        steps:[
          'Za neparan N = 25 medijana je tačno ((25 + 1)/2) = 13. ocena u uređenom nizu!',
          'Sabiramo kumulativne frekvencije: jedinice (1.–2.), dvojke (3.–6.), trojke (7.–12.), četvorke (13.–20.).',
          'Pošto je 13. učenik prvi u grupi četvorki, medijana je Me = 4!'
        ],
        answer:'Me = 4.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'U odeljenju od 20 učenika 7 nosi naočare. Izračunaj relativnu frekvenciju (u %) i ugao sektora na kružnom dijagramu.',hint:'1 učenik = 5% = 18°!',steps:['(7/20)·100% = 35%;  ugao = 7 · 18° = 126°.'],answer:'35% i ugao 126°.'},
      {level:'basic',prompt:'Broj knjiga koje su učenici pročitali za mesec dana dat je tabelom: 0(3), 1(5), 2(8), 3(4). Izračunaj N, mod i prosečan broj knjiga.',hint:'N = 20; zbir knjiga = 0·3 + 1·5 + 2·8 + 3·4!',steps:['N = 20;  Mo = 2;  x̄ = (0 + 5 + 16 + 12) : 20 = 33 : 20 = 1,65.'],answer:'N = 20,  Mo = 2,  x̄ = 1,65.'},
      {level:'medium',prompt:'Na kružnom dijagramu sektor „Matematika“ ima ugao 108° i predstavlja 12 učenika. Koliko je ukupno učenika učestvovalo u anketi i koliki je to procenat?',hint:'108° : 360° = 3 : 10 = 30%!',steps:['30% učenika je 12 ⇒ N = 12 : 0,3 = 40 učenika.'],answer:'N = 40 učenika (30%).'},
      {level:'medium',prompt:'Za tabelu iz Zadatka 2 (0(3), 1(5), 2(8), 3(4), N = 20) odredi medijanu.',hint:'Za N = 20 medijana je prosek 10. i 11. podatka!',steps:['Kumulativno: 0 (1.–3.), 1 (4.–8.), 2 (9.–16.) ⇒ i 10. i 11. su 2 ⇒ Me = 2.'],answer:'Me = 2.'},
      {level:'advanced',prompt:'U anketi od 60 učenika: 15% bira tenis, 1/3 bira fudbal, sektor za košarku ima ugao 126°, a ostali biraju plivanje. Koliko učenika bira svaku aktivnost?',hint:'15% od 60 = 9; 1/3 od 60 = 20; 126°/360° = 7/20!',steps:['Tenis: 9;  Fudbal: 20;  Košarka: (126/360)·60 = 21;  Plivanje: 60 − 50 = 10.'],answer:'Tenis 9, fudbal 20, košarka 21, plivanje 10.'},
      {level:'advanced',prompt:'U tabeli ocena 2(3), 3(5), 4(x), 5(4) prosečna ocena iznosi tačno 3,65. Odredi nepoznatu frekvenciju x (broj četvorki).',hint:'(6 + 15 + 4x + 20) / (12 + x) = 3,65 ⇒ reši jednačinu po x!',steps:['41 + 4x = 3,65 · (12 + x) = 43,8 + 3,65x ⇒ 0,35x = 2,8 ⇒ x = 8.'],answer:'x = 8 učenika.'}
    ]
  }
});

const items=[
  ['g7-krug-tangenta',null,L('Kružnica, krug i tangenta','Кружница, круг и тангента')],
  ['g7-centralni-periferijski',null,L('Centralni i periferijski ugao','Централни и периферијски угао')],
  ['g7-obim-kruga-luk',null,L('Obim kruga i dužina kružnog luka','Обим круга и дужина кружног лука')],
  ['g7-povrsina-kruga',null,L('Površina kruga','Површина круга')],
  ['g7-isecak-prsten',null,L('Kružni isečak i kružni prsten','Кружни исечак и кружни прстен')],
  ['g7-rotacija',null,L('Rotacija u ravni','Ротација у равни')],
  ['g7-prosek-medijana-mod',null,L('Obrada podataka — prosek, medijana i mod','Обрада података — просек, медијана и мод')],
  ['g7-tabele-frekvencija',null,L('Tabele frekvencija i statistički dijagrami','Табеле фреквенција и статистички дијаграми')],
  ['g7-priprema-pismeni-4',null,L('Priprema za 4. pismeni zadatak (Krug, rotacija i podaci)','Припрема за 4. писмени задатак (Круг, ротација и подаци)'),'practice'],
  ['g7-test-krug-podaci',null,L('Završni test — Krug, rotacija i obrada podataka','Завршни тест — Круг, ротација и обрада података'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Krug, rotacija i obrada podataka (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Круг, ротација и обрада података (Група А и Група Б · 100 поена · А4 штампа).')
      : kind==='practice'
        ? L('Opširna priprema za 4. pismeni zadatak: 9 slajdova strategije, 3 rešena primera i 6 zadataka za svesku.','Опширна припрема за 4. писмени задатак: 9 слајдова стратегије, 3 решена примера и 6 задатака за свеску.')
        : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G7.registerAreaModule('krug-podaci',{items,lessons});
})();
