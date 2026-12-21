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
  'g7-pitagora-dokaz':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Pitagorina teorema: c² = a² + b²':'Питагорина теорема: c² = a² + b²'}</text>
    <rect x="92" y="132" width="54" height="54" fill="rgba(85,40,201,0.14)" stroke="#5528c9" stroke-width="2"/>
    <text x="119" y="165" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#5528c9">a²</text>
    <rect x="146" y="186" width="72" height="72" fill="rgba(13,110,122,0.14)" stroke="#0d6e7a" stroke-width="2"/>
    <text x="182" y="228" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#0d6e7a">b²</text>
    <polygon points="146,186 146,132 218,186" fill="rgba(5,150,105,0.16)" stroke="var(--ppt-svg-ink)" stroke-width="2.4"/>
    <rect x="146" y="174" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="2"/>
    <circle cx="152" cy="180" r="1.8" fill="#e11d48"/>
    <text x="139" y="163" text-anchor="end" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">a</text>
    <text x="182" y="180" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">b</text>
    <text x="188" y="152" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">c</text>
    <rect x="274" y="68" width="178" height="148" rx="14" fill="rgba(225,29,72,0.10)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="363" y="98" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">${s==='latn'?'Kvadrat hipotenuze':'Квадрат хипотенузе'}</text>
    <text x="363" y="130" text-anchor="middle" font-family="Manrope,sans-serif" font-size="18" font-weight="800" fill="var(--ppt-svg-ink)">c² = a² + b²</text>
    <text x="363" y="160" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Primer: 3² + 4² = 5²':'Пример: 3² + 4² = 5²'}</text>
    <text x="363" y="184" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">9 + 16 = 25 ✓</text>
    <text x="240" y="284" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Hipotenuza c je UVEK najduža stranica (naspram 90°)!':'Хипотенуза c је УВЕК најдужа страница (наспрам 90°)!'}</text>
  `,'Pitagorina teorema'),

  'g7-pitagora-racunanje':s=>svgBase(`
    <text x="240" y="38" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Tražiš hipotenuzu (+) ili katetu (−)?':'Тражиш хипотенузу (+) или катету (−)?'}</text>
    <rect x="26" y="60" width="204" height="94" rx="14" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="1.8"/>
    <text x="128" y="88" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'HIPOTENUZA → SABIRAJ (+)':'ХИПОТЕНУЗА → САБИРАЈ (+)'}</text>
    <text x="128" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">c = √(a² + b²)</text>
    <text x="128" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">a=6, b=8 ⇒ c=10</text>
    <rect x="250" y="60" width="204" height="94" rx="14" fill="rgba(225,29,72,0.12)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="352" y="88" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='latn'?'KATETA → ODUZIMAJ (−)':'КАТЕТА → ОДУЗИМАЈ (−)'}</text>
    <text x="352" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">a = √(c² − b²)</text>
    <text x="352" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">c=13, b=12 ⇒ a=5</text>
    <rect x="26" y="172" width="428" height="96" rx="14" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.6"/>
    <text x="240" y="200" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">${s==='latn'?'Zlatne Pitagorine trojke (zapamti ih!)':'Златне Питагорине тројке (запамти их!)'}</text>
    <text x="240" y="230" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">(3, 4, 5);  (5, 12, 13);  (8, 15, 17);  (7, 24, 25)</text>
    <text x="240" y="254" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'I svi umnošci: (6, 8, 10), (9, 12, 15), (10, 24, 26)…':'И сви умношци: (6, 8, 10), (9, 12, 15), (10, 24, 26)…'}</text>
  `,'Izračunavanje hipotenuze i katete'),

  'g7-obrnuta-konstrukcija':s=>svgBase(`
    <text x="240" y="38" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Konstrukcija √2 i √5 na brojevnoj pravoj':'Конструкција √2 и √5 на бројевној правој'}</text>
    <line x1="42" y1="210" x2="438" y2="210" stroke="var(--ppt-svg-ink)" stroke-width="2.4"/>
    <polygon points="444,210 432,204 432,216" fill="var(--ppt-svg-ink)"/>
    <line x1="90" y1="202" x2="90" y2="218" stroke="var(--ppt-svg-ink)" stroke-width="2.2"/><text x="90" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">0</text>
    <line x1="210" y1="202" x2="210" y2="218" stroke="#5528c9" stroke-width="2.2"/><text x="210" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">1</text>
    <line x1="330" y1="202" x2="330" y2="218" stroke="#0d6e7a" stroke-width="2.2"/><text x="330" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">2</text>
    <polygon points="90,210 210,210 210,90" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="2.4"/>
    <rect x="196" y="196" width="14" height="14" fill="none" stroke="#e11d48" stroke-width="1.8"/>
    <text x="150" y="202" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">1</text>
    <text x="222" y="152" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">1</text>
    <text x="136" y="142" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">√2</text>
    <path d="M 210 90 A 169.7 169.7 0 0 1 259.7 210" fill="none" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="6 4"/>
    <circle cx="260" cy="210" r="6.5" fill="#e11d48" stroke="#fff" stroke-width="2"/>
    <text x="260" y="246" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">√2 ≈ 1,41</text>
    <rect x="278" y="64" width="172" height="96" rx="12" fill="rgba(5,150,105,0.11)" stroke="#059669" stroke-width="1.5"/>
    <text x="364" y="92" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'Tri zlatne konstrukcije:':'Три златне конструкције:'}</text>
    <text x="364" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-ink)">${s==='latn'?'√2: katete 1 i 1':'√2: катете 1 и 1'}</text>
    <text x="364" y="134" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-ink)">${s==='latn'?'√5: katete 2 i 1':'√5: катете 2 и 1'}</text>
    <text x="364" y="152" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-ink)">${s==='latn'?'√10: katete 3 i 1':'√10: катете 3 и 1'}</text>
    <text x="240" y="280" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'Obrnuta Pitagora: ako je a² + b² = c², trougao JE pravougli!':'Обрнута Питагора: ако је a² + b² = c², троугао ЈЕ правоугли!'}</text>
  `,'Obrnuta Pitagorina teorema i konstrukcija korena'),

  'g7-pitagora-pravougaonik-kvadrat':s=>svgBase(`
    <text x="240" y="36" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Dijagonala pravougaonika i kvadrata':'Дијагонала правоугаоника и квадрата'}</text>
    <rect x="38" y="72" width="190" height="114" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="38" y1="186" x2="228" y2="72" stroke="#e11d48" stroke-width="2.6"/>
    <rect x="214" y="172" width="14" height="14" fill="none" stroke="#5528c9" stroke-width="1.8"/>
    <text x="133" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">a</text>
    <text x="240" y="134" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">b</text>
    <text x="122" y="122" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#e11d48">d</text>
    <text x="133" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">d² = a² + b²</text>
    <rect x="304" y="72" width="114" height="114" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="2.4"/>
    <line x1="304" y1="186" x2="418" y2="72" stroke="#e11d48" stroke-width="2.6"/>
    <rect x="404" y="172" width="14" height="14" fill="none" stroke="#059669" stroke-width="1.8"/>
    <text x="361" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">a</text>
    <text x="430" y="134" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">a</text>
    <text x="352" y="120" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#e11d48">d = a√2</text>
    <text x="361" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">a = d√2 / 2</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.8" font-weight="800" fill="#0d6e7a">${s==='latn'?'Dijagonala deli pravougaonik na dva pravougla trougla!':'Дијагонала дели правоугаоник на два правоугла троугла!'}</text>
  `,'Primena Pitagorine teoreme na pravougaonik i kvadrat'),

  'g7-pitagora-trougao':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Jednakokraki i jednakostranični trougao':'Једнакокраки и једнакостранични троугао'}</text>
    <polygon points="44,206 130,68 216,206" fill="rgba(85,40,201,0.11)" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="130" y1="68" x2="130" y2="206" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="5 4"/>
    <rect x="130" y="192" width="12" height="14" fill="none" stroke="#e11d48" stroke-width="1.8"/>
    <text x="78" y="134" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">b</text>
    <text x="142" y="148" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">hₐ</text>
    <text x="172" y="224" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">a/2</text>
    <text x="130" y="252" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">b² = hₐ² + (a/2)²</text>
    <polygon points="274,206 352,72 430,206" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="2.4"/>
    <line x1="352" y1="72" x2="352" y2="206" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="5 4"/>
    <text x="304" y="136" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">a</text>
    <text x="364" y="150" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">h</text>
    <text x="390" y="224" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">a/2</text>
    <text x="352" y="252" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">h = a√3 / 2</text>
    <text x="240" y="282" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">${s==='latn'?'Jednakostranični: P = a²√3 / 4;   r = h / 3;   R = 2h / 3':'Једнакостранични: P = a²√3 / 4;   r = h / 3;   R = 2h / 3'}</text>
  `,'Pitagorina teorema u trouglu'),

  'g7-pitagora-romb':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Pitagorina teorema u rombu (d₁ ⊥ d₂)':'Питагорина теорема у ромбу (d₁ ⊥ d₂)'}</text>
    <polygon points="240,62 390,148 240,234 90,148" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="2.5"/>
    <line x1="90" y1="148" x2="390" y2="148" stroke="#0d6e7a" stroke-width="2.2" stroke-dasharray="6 4"/>
    <line x1="240" y1="62" x2="240" y2="234" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="6 4"/>
    <polygon points="240,62 390,148 240,148" fill="rgba(5,150,105,0.20)"/>
    <rect x="240" y="134" width="14" height="14" fill="none" stroke="#e11d48" stroke-width="2"/>
    <text x="326" y="96" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#5528c9">a</text>
    <text x="315" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">d₁ / 2</text>
    <text x="228" y="110" text-anchor="end" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">d₂ / 2</text>
    <text x="240" y="272" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">a² = (d₁/2)² + (d₂/2)²;   P = (d₁ · d₂) / 2 = a · h</text>
  `,'Pitagorina teorema u rombu'),

  'g7-pitagora-trapez':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Pitagorina teorema u trapezu':'Питагорина теорема у трапезу'}</text>
    <polygon points="36,204 36,92 146,92 212,204" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="2.4"/>
    <line x1="146" y1="92" x2="146" y2="204" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 4"/>
    <rect x="146" y="190" width="12" height="14" fill="none" stroke="#e11d48" stroke-width="1.8"/>
    <text x="90" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">b</text>
    <text x="136" y="152" text-anchor="end" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">h</text>
    <text x="190" y="144" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">c</text>
    <text x="179" y="222" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">a − b</text>
    <text x="124" y="250" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'Pravougli:':'Правоугли:'} c² = h² + (a−b)²</text>
    <polygon points="258,204 302,92 396,92 440,204" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="302" y1="92" x2="302" y2="204" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 4"/>
    <line x1="396" y1="92" x2="396" y2="204" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 4"/>
    <text x="349" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">b</text>
    <text x="408" y="152" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">h</text>
    <text x="428" y="144" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">c</text>
    <text x="420" y="222" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#e11d48">(a−b)/2</text>
    <text x="349" y="250" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'Jednakokraki:':'Једнакокраки:'} x = (a−b)/2</text>
    <text x="240" y="282" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Spusti visine iz kraće osnovice → nastaju pravougli trouglovi!':'Спусти висине из краће основице → настају правоугли троуглови!'}</text>
  `,'Pitagorina teorema u trapezu'),

  'g7-pitagora-koordinate':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Rastojanje tačaka A(x₁, y₁) i B(x₂, y₂)':'Растојање тачака A(x₁, y₁) и B(x₂, y₂)'}</text>
    <line x1="60" y1="214" x2="430" y2="214" stroke="var(--ppt-svg-muted)" stroke-width="1.8"/>
    <line x1="100" y1="54" x2="100" y2="236" stroke="var(--ppt-svg-muted)" stroke-width="1.8"/>
    <text x="434" y="218" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-muted)">x</text>
    <text x="108" y="62" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-muted)">y</text>
    <polygon points="154,182 354,182 354,82" fill="rgba(85,40,201,0.12)" stroke="none"/>
    <line x1="154" y1="182" x2="354" y2="182" stroke="#0d6e7a" stroke-width="2.4" stroke-dasharray="6 4"/>
    <line x1="354" y1="182" x2="354" y2="82" stroke="#059669" stroke-width="2.4" stroke-dasharray="6 4"/>
    <line x1="154" y1="182" x2="354" y2="82" stroke="#e11d48" stroke-width="3"/>
    <rect x="340" y="168" width="14" height="14" fill="none" stroke="#5528c9" stroke-width="1.8"/>
    <circle cx="154" cy="182" r="6" fill="#5528c9"/><text x="148" y="172" text-anchor="end" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">A(x₁, y₁)</text>
    <circle cx="354" cy="82" r="6" fill="#e11d48"/><text x="364" y="80" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">B(x₂, y₂)</text>
    <text x="254" y="202" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">|x₂ − x₁|</text>
    <text x="364" y="138" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">|y₂ − y₁|</text>
    <text x="242" y="122" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#e11d48">d</text>
    <text x="240" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">d(A, B) = √((x₂ − x₁)² + (y₂ − y₁)²)</text>
  `,'Rastojanje dve tačke u koordinatnom sistemu')
};

/* Registracija 8 opširnih 9-slajdnih lekcija oblasti Pitagorina teorema */
R({
  'g7-pitagora-dokaz':{
    richMode:true,
    svg:SVGS['g7-pitagora-dokaz'],
    summary:'Pitagorina teorema je najpoznatija teorema geometrije: u svakom pravouglom trouglu površina kvadrata nad hipotenuzom jednaka je zbiru površina kvadrata nad katetama: c² = a² + b²!',
    realLife:'Graditelji već hiljadama godina koriste kanap sa čvorovima dužine 3, 4 i 5 metara da bez ijednog uglomera naprave savršen prav ugao (90°) na uglu kuće!',
    goals:[
      'Da u svakom pravouglom trouglu nepogrešivo prepoznaš katete i hipotenuzu (stranicu naspram 90°)',
      'Da razumeš geometrijski smisao i dokaz Pitagorine teoreme (c² = a² + b²)',
      'Da primeniš Pitagorinu teoremu na pravougle trouglove bez obzira kako su okrenuti ili obeleženi'
    ],
    keyIdea:'Pitagorina teorema NE zavisi od slova a, b, c — uvek je kvadrat stranice NASPRAM PRAVOG UGLA (hipotenuze) jednak zbiru kvadrata druge dve stranice (kateta)!',
    formula:'c² = a² + b²   |   a² = c² − b²   |   b² = c² − a²   |   P = (a · b) / 2',
    keyFacts:[
      'Hipotenuza je UVEK najduža stranica pravouglog trougla i leži tačno naspram ugla od 90°.',
      'Ako je u △ABC prav ugao kod temena A (∠A = 90°), tada je hipotenuza a, pa glasi: a² = b² + c²!',
      'Geometrijski dokaz: veliki kvadrat stranice (a + b) ima površinu (a + b)² = 4 · (ab/2) + c² = 2ab + c² ⇒ a² + b² = c²!',
      'Pitagorina teorema važi ISKLJUČIVO za pravougle trouglove — za oštrougli ili tupougli trougao prvo moramo spustiti visinu da dobijemo prav ugao!'
    ],
    visualTitle:'Četiri situacije — pazi koje teme ima ugao 90°!',
    visualLead:'Prvo pronađi ugao 90°, pa tek onda napiši teoremu:',
    cases:[
      {label:'Standardni △ABC (∠C = 90°)',rule:'Hipotenuza je c (AB), katete su a i b.',example:'c² = a² + b²'},
      {label:'Okrenuti △ABC (∠A = 90°)',rule:'Naspram A leži stranica a ⇒ hipotenuza je a!',example:'a² = b² + c²'},
      {label:'△MNP sa ∠N = 90°',rule:'Naspram N leži stranica MP ⇒ hipotenuza je MP!',example:'MP² = MN² + NP²'},
      {label:'Površine kvadrata',rule:'P_c = P_a + P_b (površina kvadrata nad hipotenuzom = zbir)!',example:'P_a = 9 cm², P_b = 16 cm² ⇒ P_c = 25 cm² ⇒ c = 5 cm'}
    ],
    strategy:[
      'Nacrtaj urednu skicu pravouglog trougla i jasno obeleži znak pravog ugla (90°).',
      'Pokazivačem prsta idi pravo NASPRAM ugla od 90° — to je hipotenuza i ona ide SAMA na jednu stranu jednakosti!',
      'Napiši Pitagorinu teoremu slovima tog trougla pre zamene brojeva.',
      'Na kraju proveri smisao: hipotenuza MORA biti strogo duža od obe katete!'
    ],
    checkTip:'Najbrža provera: ako si za katetu dobio broj VEĆI od hipotenuze, odmah znaš da si sabirao umesto da oduzimaš!',
    pitfall:'Najčešća greška: učenici mehanički napišu c² = a² + b² čak i kad u zadatku piše ∠B = 90° (tada je b hipotenuza, pa mora biti b² = a² + c²)!',
    wrongRight:[
      {wrong:'Za ∠B = 90° pišem c² = a² + b².',right:'Za ∠B = 90° hipotenuza je b ⇒ b² = a² + c²!',why:'Hipotenuza je UVEK stranica naspram ugla od 90°, bez obzira kako se zove!'},
      {wrong:'c = a + b (zaboravljeni kvadrati!)',right:'c² = a² + b² ⇒ c = √(a² + b²)',why:'U svakom trouglu važi a + b > c, pa c nikad ne može biti jednako a + b!'}
    ],
    quickChecks:[
      {q:'U pravouglom △PQR je ∠Q = 90°. Napiši Pitagorinu teoremu za taj trougao.',a:'PR² = PQ² + QR² (hipotenuza je PR naspram temena Q!).'},
      {q:'Površine kvadrata nad katetama su 36 cm² i 64 cm². Kolika je hipotenuza?',a:'c² = 36 + 64 = 100 ⇒ c = √100 = 10 cm.'}
    ],
    remember:'Uvek prvo nađi ugao 90° → stranica naspram njega je hipotenuza i stoji sama u (hipotenuza)² = (kateta₁)² + (kateta₂)²!',
    examples:[
      {
        title:'Površine kvadrata nad stranicama (Osnovni)',
        statement:'Nad katetama pravouglog trougla konstruisani su kvadrati površina 25 cm² i 144 cm². Izračunaj površinu kvadrata nad hipotenuzom i obim trougla.',
        steps:[
          'Iz površina kvadrata dobijamo katete: a² = 25 ⇒ a = 5 cm;  b² = 144 ⇒ b = 12 cm.',
          'Površina kvadrata nad hipotenuzom: c² = a² + b² = 25 + 144 = 169 cm².',
          'Hipotenuza je c = √169 = 13 cm ⇒ obim O = 5 + 12 + 13 = 30 cm.'
        ],
        answer:'P_c = 169 cm²,  O = 30 cm.'
      },
      {
        title:'Pravougli trougao sa pravim uglom kod A (Srednji)',
        statement:'U trouglu ABC je ∠A = 90°, b = 8 cm i c = 15 cm. Izračunaj dužinu treće stranice i površinu trougla.',
        steps:[
          'Pošto je ∠A = 90°, hipotenuza je stranica a (BC), a katete su b i c!',
          'a² = b² + c² = 8² + 15² = 64 + 225 = 289 ⇒ a = √289 = 17 cm.',
          'Površina pravouglog trougla je polovina proizvoda kateta: P = (b · c) / 2 = (8 · 15) / 2 = 60 cm².'
        ],
        answer:'a = 17 cm,  P = 60 cm².'
      },
      {
        title:'Povezivanje površine i Pitagorine teoreme (Napredni)',
        statement:'Površina pravouglog trougla iznosi 24 cm², a jedna kateta je 6 cm. Izračunaj hipotenuzu i visinu na hipotenuzu h_c.',
        steps:[
          'Iz P = (a · b) / 2 dobijamo 24 = (6 · b) / 2 ⇒ 3b = 24 ⇒ b = 8 cm.',
          'Pitagorinom teoremom: c² = 6² + 8² = 36 + 64 = 100 ⇒ c = 10 cm.',
          'Visina na hipotenuzu: h_c = (a · b) / c = (6 · 8) / 10 = 4,8 cm.'
        ],
        answer:'c = 10 cm,  h_c = 4,8 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Napiši Pitagorinu teoremu za pravougli trougao: a) △ABC sa ∠C = 90°;  b) △DEF sa ∠E = 90°.',hint:'Stranica naspram 90° stoji sama!',steps:['a) c² = a² + b² (tj. AB² = AC² + BC²).','b) DF² = DE² + EF² (tj. e² = d² + f²).'],answer:'a) c² = a² + b²;  b) DF² = DE² + EF².'},
      {level:'basic',prompt:'Katete pravouglog trougla su a = 9 cm i b = 12 cm. Izračunaj hipotenuzu c i obim trougla.',hint:'c² = 9² + 12².',steps:['c² = 81 + 144 = 225 ⇒ c = 15 cm.','O = 9 + 12 + 15 = 36 cm.'],answer:'c = 15 cm,  O = 36 cm.'},
      {level:'medium',prompt:'Površina kvadrata nad hipotenuzom je 289 cm², a nad jednom katetom 64 cm². Izračunaj obim i površinu tog pravouglog trougla.',hint:'Druga kateta: b² = 289 − 64 = 225!',steps:['c = 17 cm, a = 8 cm, b = √225 = 15 cm.','O = 8 + 15 + 17 = 40 cm;  P = (8 · 15) / 2 = 60 cm².'],answer:'O = 40 cm,  P = 60 cm².'},
      {level:'medium',prompt:'U △ABC je ∠B = 90°, a = 7 cm i c = 24 cm. Izračunaj stranicu b i površinu trougla.',hint:'Ovde je b hipotenuza!',steps:['b² = 7² + 24² = 49 + 576 = 625 ⇒ b = 25 cm.','P = (7 · 24) / 2 = 84 cm².'],answer:'b = 25 cm,  P = 84 cm².'},
      {level:'advanced',prompt:'Površina pravouglog trougla je 30 cm², a jedna kateta je 5 cm. Izračunaj obim trougla i visinu na hipotenuzu.',hint:'Iz P = 30 nađi drugu katetu b = 12 cm.',steps:['b = 60 : 5 = 12 cm ⇒ c = √(25 + 144) = 13 cm.','O = 5 + 12 + 13 = 30 cm;  h_c = (5 · 12) / 13 = 60/13 cm.'],answer:'O = 30 cm,  h_c = 60/13 cm (≈ 4,62 cm).'},
      {level:'advanced',prompt:'Poluprečnik opisane kružnice pravouglog trougla je R = 10 cm, a jedna kateta iznosi 12 cm. Izračunaj drugu katetu i površinu trougla.',hint:'Seti se 6. razreda: kod pravouglog trougla je c = 2R!',steps:['c = 2 · 10 = 20 cm.','b² = 20² − 12² = 400 − 144 = 256 ⇒ b = 16 cm;  P = (12 · 16)/2 = 96 cm².'],answer:'b = 16 cm,  P = 96 cm².'}
    ]
  },

  'g7-pitagora-racunanje':{
    richMode:true,
    svg:SVGS['g7-pitagora-racunanje'],
    summary:'Kada tražiš hipotenuzu c, SABIRAŠ kvadrate kateta (c = √(a² + b²)). Kada tražiš katetu a ili b, ODUZIMAŠ kvadrat poznate katete od kvadrata hipotenuze (a = √(c² − b²))!',
    realLife:'Ako ekran televizora ima dijagonalu 50 inča i visinu 30 inča, Pitagorina trojka (3, 4, 5) × 10 za sekund otkriva širinu ekrana: 40 inča!',
    goals:[
      'Da nepogrešivo računaš i hipotenuzu i nepoznatu katetu (sa celim i iracionalnim rezultatima)',
      'Da prepoznaješ 4 zlatne Pitagorine trojke i njihove umnoške za munjevito računanje',
      'Da rešavaš zadatke kada su stranice zadate u razmeri (npr. a : b = 3 : 4)'
    ],
    keyIdea:'Zapamti pravilo prsta: HIPOTENUZA = najveća ⇒ SABIRAMO (c² = a² + b²); KATETA = manja ⇒ ODUZIMAMO (a² = c² − b²)! A kad rezultat nije potpun kvadrat, OBAVEZNO izvuci ispred korena (npr. √50 = 5√2)!',
    formula:'c = √(a² + b²)   |   a = √(c² − b²)   |   Trojke: (3,4,5), (5,12,13), (8,15,17), (7,24,25)',
    keyFacts:[
      'Četiri najčešće Pitagorine trojke u školi: (3, 4, 5), (5, 12, 13), (8, 15, 17) i (7, 24, 25).',
      'Svaki umnožak Pitagorine trojke je opet trojka: (3,4,5)·2 = (6,8,10); (3,4,5)·3 = (9,12,15); (3,4,5)·4 = (12,16,20); (5,12,13)·2 = (10,24,26)!',
      'Ako su stranice u razmeri npr. a : b = 3 : 4, obeleži a = 3k, b = 4k ⇒ c = √(9k² + 16k²) = √(25k²) = 5k!',
      'Kod iracionalnih rešenja rezultat uvek ostavi u TAČNOM uprošćenom obliku sa korenom (npr. 4√3 cm), osim ako zadatak ne traži približnu vrednost.'
    ],
    visualTitle:'Četiri najčešća tipa računanja u Pitagori',
    visualLead:'Prepoznaj tip zadatka za brži i sigurniji račun:',
    cases:[
      {label:'Traži se hipotenuza c',rule:'Kvadriraj obe katete, SABERI i korenuj.',example:'a = 4, b = 6 ⇒ c = √(16 + 36) = √52 = 2√13'},
      {label:'Traži se kateta a',rule:'Od kvadrata hipotenuze ODUZMI kvadrat poznate katete!',example:'c = 15, b = 9 ⇒ a = √(225 − 81) = √144 = 12'},
      {label:'Iracionalne katete',rule:'Kvadriraj (m√n)² = m² · n — koreni odmah nestaju!',example:'a = 2√3, b = 2 ⇒ c = √(12 + 4) = √16 = 4'},
      {label:'Razmera stranica',rule:'Uvedi k (npr. a = 5k, b = 12k ⇒ c = 13k)!',example:'a : b = 3 : 4, c = 25 ⇒ 5k = 25 ⇒ k = 5'}
    ],
    strategy:[
      'Proveri šta je dato: dve katete (sabiraj!) ili hipotenuza i jedna kateta (oduzimaj!).',
      'Pre kvadriranja proveri da li brojevi dele zajednički činilac — npr. 15 i 20 su 5·(3 i 4) ⇒ hipotenuza je odmah 5·5 = 25!',
      'Kada kvadriraš broj sa korenom (npr. (3√2)²), kvadriraj i spoljašnji broj i koren: 9 · 2 = 18.',
      'Na kraju obavezno uprosti dobijeni koren (izvuci najveći kvadrat ispred korena).'
    ],
    checkTip:'Brzi trik za c² − b² sa velikim brojevima (npr. 26² − 24²): pomnoži zbir i razliku (26 − 24)·(26 + 24) = 2 · 50 = 100 ⇒ a = 10!',
    pitfall:'Najčešća greška: pri računanju katete iz c = 13 i b = 5 učenici napišu a² = 13² + 5² = 194 umesto 13² − 5² = 144!',
    wrongRight:[
      {wrong:'c = 10, b = 6 ⇒ a = √(100 + 36) = √136',right:'c = 10, b = 6 ⇒ a = √(100 − 36) = √64 = 8',why:'Kateta je UVEK kraća od hipotenuze — oduzimamo c² − b²!'},
      {wrong:'(3√2)² = 3 · 2 = 6',right:'(3√2)² = 3² · (√2)² = 9 · 2 = 18',why:'Kvadrat deluje na OBA činioca proizvoda: i na 3 i na √2!'}
    ],
    quickChecks:[
      {q:'Hipotenuza je 25 cm, a jedna kateta 7 cm. Kolika je druga kateta?',a:'24 cm (Pitagorina trojka 7, 24, 25: √(625 − 49) = √576 = 24).'},
      {q:'Katete su a = 2√5 cm i b = 4 cm. Kolika je hipotenuza c?',a:'c = √((2√5)² + 4²) = √(20 + 16) = √36 = 6 cm.'}
    ],
    remember:'Hipotenuza = √(a² + b²); kateta = √(c² − b²); pamti trojke (3,4,5), (5,12,13), (8,15,17), (7,24,25)!',
    examples:[
      {
        title:'Hipotenuza i kateta sa uprošćavanjem korena (Osnovni)',
        statement:'Izračunaj nepoznatu stranicu pravouglog trougla: a) a = 6 cm, b = 6 cm;  b) c = 10 cm, a = 5 cm.',
        steps:[
          'a) Tražimo hipotenuzu: c = √(6² + 6²) = √(36 + 36) = √72 = 6√2 cm.',
          'b) Tražimo katetu: b = √(10² − 5²) = √(100 − 25) = √75 = 5√3 cm.'
        ],
        answer:'a) c = 6√2 cm;  b) b = 5√3 cm.'
      },
      {
        title:'Stranice zadate u razmeri (Srednji)',
        statement:'Katete pravouglog trougla odnose se kao a : b = 5 : 12, a hipotenuza iznosi 39 cm. Izračunaj obim i površinu trougla.',
        steps:[
          'Neka je a = 5k i b = 12k (k > 0).',
          'Po Pitagorinoj teoremi: c² = (5k)² + (12k)² = 25k² + 144k² = 169k² ⇒ c = 13k.',
          'Iz 13k = 39 dobijamo k = 3 ⇒ a = 15 cm, b = 36 cm.',
          'O = 15 + 36 + 39 = 90 cm;  P = (15 · 36) / 2 = 270 cm².'
        ],
        answer:'O = 90 cm,  P = 270 cm².'
      },
      {
        title:'Iracionalne stranice i visina na hipotenuzu (Napredni)',
        statement:'Katete pravouglog trougla iznose a = 2√6 cm i b = 2√3 cm. Izračunaj hipotenuzu c, površinu P i visinu h_c.',
        steps:[
          'c² = (2√6)² + (2√3)² = 4·6 + 4·3 = 24 + 12 = 36 ⇒ c = 6 cm.',
          'Površina: P = (2√6 · 2√3) / 2 = 2√18 = 2 · 3√2 = 6√2 cm².',
          'Visina na hipotenuzu: h_c = (2P) / c = (12√2) / 6 = 2√2 cm.'
        ],
        answer:'c = 6 cm,  P = 6√2 cm²,  h_c = 2√2 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj nepoznatu stranicu pravouglog trougla: a) a = 8, b = 15;  b) c = 17, a = 15;  c) c = 26, b = 10.',hint:'Prepoznaj trojke (8, 15, 17) i (5, 12, 13)·2!',steps:['a) c = √(64 + 225) = √289 = 17.','b) b = √(289 − 225) = √64 = 8.','c) a = √(676 − 100) = √576 = 24.'],answer:'a) c = 17;  b) b = 8;  c) a = 24.'},
      {level:'basic',prompt:'Izračunaj i uprosti koren: a) a = 4 cm, b = 8 cm (nađi c);  b) c = 12 cm, a = 6 cm (nađi b).',hint:'√80 = 4√5;  √108 = 6√3.',steps:['a) c = √(16 + 64) = √80 = 4√5 cm.','b) b = √(144 − 36) = √108 = 6√3 cm.'],answer:'a) c = 4√5 cm;  b) b = 6√3 cm.'},
      {level:'medium',prompt:'Katete pravouglog trougla odnose se kao 3 : 4, a obim trougla je 60 cm. Izračunaj površinu trougla.',hint:'a = 3k, b = 4k ⇒ c = 5k ⇒ O = 12k = 60!',steps:['12k = 60 ⇒ k = 5 ⇒ a = 15 cm, b = 20 cm, c = 25 cm.','P = (15 · 20) / 2 = 150 cm².'],answer:'P = 150 cm².'},
      {level:'medium',prompt:'Hipotenuza je c = 4√5 cm, a jedna kateta a = 4 cm. Izračunaj drugu katetu b i površinu trougla.',hint:'(4√5)² = 16 · 5 = 80.',steps:['b² = 80 − 16 = 64 ⇒ b = 8 cm.','P = (4 · 8) / 2 = 16 cm².'],answer:'b = 8 cm,  P = 16 cm².'},
      {level:'advanced',prompt:'U pravouglom trouglu je hipotenuza c = 25 cm, a katete se odnose kao a : b = 7 : 24. Izračunaj visinu na hipotenuzu h_c.',hint:'7k, 24k ⇒ c = 25k = 25 ⇒ k = 1!',steps:['a = 7 cm, b = 24 cm.','h_c = (7 · 24) / 25 = 168 / 25 = 6,72 cm.'],answer:'h_c = 6,72 cm.'},
      {level:'advanced',prompt:'Izračunaj hipotenuzu c pravouglog trougla čije su katete a = √12 + √3 cm i b = 3 cm.',hint:'Prvo uprosti katetu a delimičnim korenovanjem: √12 = 2√3 ⇒ a = 3√3!',steps:['a = 2√3 + √3 = 3√3 cm ⇒ a² = (3√3)² = 27.','c² = a² + b² = 27 + 9 = 36 ⇒ c = √36 = 6 cm.'],answer:'c = 6 cm.'}
    ]
  },

  'g7-obrnuta-konstrukcija':{
    richMode:true,
    svg:SVGS['g7-obrnuta-konstrukcija'],
    summary:'Obrnuta Pitagorina teorema kaže: ako za stranice trougla važi a² + b² = c², onda je taj trougao PRAVOUGLI (ugao 90° leži naspram najduže stranice c). Pomoću nje i šestara tačno konstruišemo iracionalne brojeve √2, √3, √5, √10… na brojevnoj pravoj!',
    realLife:'U geodeziji i stolarstvu proveravaš da li je okvir prozora savršeno pravougaoni tako što izmeriš stranice (60 cm, 80 cm) i dijagonalu: ako je dijagonala tačno 100 cm (60² + 80² = 100²), uglovi su tačno 90°!',
    goals:[
      'Da pomoću obrnute Pitagorine teoreme brzo proveriš da li je trougao sa tri date stranice pravougli',
      'Da razložiš broj pod korenom kao zbir dva kvadrata (npr. 5 = 2² + 1², 13 = 3² + 2²) radi konstrukcije na brojevnoj pravoj',
      'Da opišeš i izvedeš šestarom konstrukciju √2, √3, √5, √10 i −√5 na brojevnoj pravoj'
    ],
    keyIdea:'Za proveru pravouglog trougla UVEK kvadriraj NAJDUŽU stranicu odvojeno i uporedi je sa zbirom kvadrata dve kraće! A za konstrukciju √n napiši n kao zbir kvadrata (n = p² + q²), nacrtaj pravougli trougao sa katetama p i q, i šestarom prenesi hipotenuzu iz 0 na brojevnu pravu!',
    formula:'a² + b² = c²  ⇒  ∠C = 90°   |   √2 = √(1² + 1²)   |   √5 = √(2² + 1²)   |   √13 = √(3² + 2²)',
    keyFacts:[
      'Obrnuta Pitagora: za stranice 9, 12, 15 proveravamo 9² + 12² = 81 + 144 = 225 = 15² ✓ ⇒ trougao JE pravougli!',
      'Konstrukcija u 1 koraku (zbir dva kvadrata): √2 (1 i 1), √5 (2 i 1), √8 (2 i 2), √10 (3 i 1), √13 (3 i 2), √17 (4 i 1), √20 (4 i 2)!',
      'Konstrukcija √3 u 2 koraka: prvo konstruiši √2 (katete 1 i 1), a zatim podigni normalu dužine 1 iz √2 ⇒ hipotenuza je √((√2)² + 1²) = √3!',
      'Za negativan iracionalan broj (npr. −√5), isti otvor šestara iz nule prenesi ULEVO od 0!'
    ],
    visualTitle:'Četiri koraka za konstrukciju √n na brojevnoj pravoj',
    visualLead:'Od broja pod korenom do tačne tačke na pravoj:',
    cases:[
      {label:'Test pravouglog trougla',rule:'Uporedi kvadrat NAJDUŽE stranice sa zbirom kvadrata kraćih.',example:'6, 8, 10: 36 + 64 = 100 = 10² ✓ (pravougli!)'},
      {label:'Nije pravougli',rule:'Ako a² + b² ≠ c², trougao NIJE pravougli.',example:'5, 7, 9: 25 + 49 = 74 ≠ 81 ✗ (nije pravougli)'},
      {label:'Konstrukcija √5 i √13',rule:'Razloži na zbir dva kvadrata: 5 = 2²+1², 13 = 3²+2².',example:'Na 2 podigni normalu 1 → šestarom iz 0 spusti √5!'},
      {label:'Konstrukcija √3 (spirala)',rule:'3 = (√2)² + 1² ⇒ prvo √2, pa nad njim kateta 1!',example:'Od 0 do √2, pa normala 1 → hipotenuza = √3!'}
    ],
    strategy:[
      'Kod obrnute Pitagorine teoreme prvo POREĐAJ tri stranice od najmanje do najveće da najduža sigurno bude c!',
      'Za konstrukciju √n potraži dva kvadrata čiji je zbir n (npr. 10 = 9 + 1 = 3² + 1²).',
      'Na brojevnoj pravoj od 0 do p (npr. 3) uzmi prvu katetu, u tački p podigni normalu dužine q (npr. 1).',
      'Zabodi iglu šestara u 0, otvori do vrha normale (dužina √n) i opiši luk do preseka sa brojevnom pravom (udesno za +√n, ulevo za −√n)!'
    ],
    checkTip:'Za √n koji je razlika kvadrata (npr. √7 = √(4² − 3²)): kateta je 3, a šestarom iz njenog vrha poluprečnikom 4 preseci normalu u 0 — druga kateta je tačno √7!',
    pitfall:'Pri konstrukciji √5 učenici ponekad zabodu šestar u tačku 2 umesto u koordinatni početak 0 — tada umesto √5 dobiju 2 + √5! Igla šestara za ±√n UVEK ide u 0!',
    wrongRight:[
      {wrong:'Za 13, 5, 12 proveravam 13² + 5² = 12².',right:'Najduža je 13 ⇒ proveravam 5² + 12² = 25 + 144 = 169 = 13² ✓!',why:'Najduža stranica UVEK stoji sama na desnoj strani jednakosti!'},
      {wrong:'Za √5 uzimam katete 2 i 3 jer je 2 + 3 = 5.',right:'Uzimam katete 2 i 1 jer je 2² + 1² = 4 + 1 = 5!',why:'Pod korenom se sabiraju KVADRATI kateta, a ne same katete!'}
    ],
    quickChecks:[
      {q:'Da li je trougao sa stranicama 10 cm, 24 cm i 26 cm pravougli?',a:'DA! 10² + 24² = 100 + 576 = 676 = 26² ✓.'},
      {q:'Koje dve celobrojne katete biraš za konstrukciju √17?',a:'Katete 4 i 1, jer je 4² + 1² = 16 + 1 = 17!'}
    ],
    remember:'Najdužu stranicu stavi samu za test a² + b² = c²; za konstrukciju √n razloži n = p² + q² i zabodi šestar u 0!',
    examples:[
      {
        title:'Ispitivanje da li je trougao pravougli (Osnovni)',
        statement:'Ispitaj da li je trougao pravougli ako su mu stranice: a) 15 cm, 8 cm, 17 cm;  b) 6 cm, 9 cm, 11 cm.',
        steps:[
          'a) Najduža stranica je 17 cm. Proveravamo: 8² + 15² = 64 + 225 = 289 = 17² ✓ ⇒ JESTE pravougli (prav ugao je naspram 17 cm).',
          'b) Najduža stranica je 11 cm. Proveravamo: 6² + 9² = 36 + 81 = 117 ≠ 121 = 11² ✗ ⇒ NIJE pravougli.'
        ],
        answer:'a) DA, pravougli je;  b) NE, nije pravougli.'
      },
      {
        title:'Konstrukcija broja √13 i −√13 na brojevnoj pravoj (Srednji)',
        statement:'Opiši tačnu konstrukciju tačaka √13 i −√13 na brojevnoj pravoj.',
        steps:[
          'Zapišemo 13 kao zbir dva potpuna kvadrata: 13 = 9 + 4 = 3² + 2².',
          'Na brojevnoj pravoj označimo tačku A(3) i u njoj podignemo normalu dužine AB = 2 jedinice.',
          'Hipotenuza OB pravouglog trougla OAB iznosi OB = √(3² + 2²) = √13.',
          'Šestarom sa centrom u O(0) i poluprečnikom OB opišemo kružnicu: desni presek sa pravom je √13, a levi presek je −√13!'
        ],
        answer:'Pravougli trougao sa katetama 3 i 2 daje hipotenuzu √13; šestarom iz 0 dobijamo +√13 i −√13.'
      },
      {
        title:'Površina trougla preko obrnute Pitagorine teoreme (Napredni)',
        statement:'Izračunaj površinu trougla čije su stranice 9 cm, 40 cm i 41 cm.',
        steps:[
          'Proverimo da li je trougao pravougli: 9² + 40² = 81 + 1600 = 1681.',
          'Izračunamo kvadrat najduže stranice: 41² = 1681 ⇒ 9² + 40² = 41² ✓ ⇒ trougao JE pravougli!',
          'Katete su 9 cm i 40 cm, pa je površina P = (9 · 40) / 2 = 180 cm².'
        ],
        answer:'Trougao je pravougli;  P = 180 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Ispitaj da li su trouglovi sa datim stranicama pravougli: a) 7, 24, 25;  b) 5, 8, 10;  c) 12, 16, 20.',hint:'Uvek uporedi kvadrat najveće stranice sa zbirom kvadrata dve manje.',steps:['a) 49 + 576 = 625 = 25² ⇒ DA.','b) 25 + 64 = 89 ≠ 100 ⇒ NE.','c) 144 + 256 = 400 = 20² ⇒ DA.'],answer:'a) DA;  b) NE;  c) DA.'},
      {level:'basic',prompt:'Koje dve celobrojne katete biraš za konstrukciju: a) √10;  b) √20;  c) √29?',hint:'Razloži 10, 20 i 29 kao zbir dva potpuna kvadrata!',steps:['a) 10 = 3² + 1² (katete 3 i 1).','b) 20 = 4² + 2² (katete 4 i 2).','c) 29 = 5² + 2² (katete 5 i 2).'],answer:'a) 3 i 1;  b) 4 i 2;  c) 5 i 2.'},
      {level:'medium',prompt:'Opiši konstrukciju tačke 1 + √5 na brojevnoj pravoj.',hint:'Prvo konstruiši dužinu √5 (katete 2 i 1), pa je šestarom nanesi udesno počev od tačke 1!',steps:['Konstruišemo pravougli trougao sa katetama 2 i 1 (hipotenuza = √5).','Zabodemo šestar u tačku 1 (umesto u 0!) i otvorom √5 presečemo brojevnu pravu udesno → tačka 1 + √5!'],answer:'Katete 2 i 1 daju √5; šestarom iz tačke 1 udesno nanosimo dužinu √5.'},
      {level:'medium',prompt:'Ispitaj da li je trougao sa stranicama √5, √7 i 2√3 pravougli, pa ako jeste izračunaj njegovu površinu.',hint:'Kvadriraj sve tri: 5, 7 i 12!',steps:['(√5)² + (√7)² = 5 + 7 = 12 = (2√3)² ✓ ⇒ JESTE pravougli!','P = (√5 · √7) / 2 = √35 / 2.'],answer:'DA, pravougli je;  P = √35 / 2.'},
      {level:'advanced',prompt:'Opiši dvokoračnu konstrukciju broja √6 na brojevnoj pravoj (6 nije zbir dva cela kvadrata!).',hint:'6 = (√5)² + 1² (ili 6 = (√2)² + 2²)!',steps:['1. Konstruišemo √5 pomoću kateta 2 i 1 (ili √2 pomoću 1 i 1).','2. U tački √5 podignemo normalu dužine 1 ⇒ hipotenuza je √((√5)² + 1²) = √6, pa šestarom iz 0 spustimo na brojevnu pravu!'],answer:'Prvo √5 (katete 2 i 1), zatim nad √5 normala 1 → hipotenuza √6.'},
      {level:'advanced',prompt:'U konveksnom četvorouglu ABCD je AB = 3 cm, BC = 4 cm, ∠B = 90°, CD = 12 cm i AD = 13 cm. Dokaži da je ∠ACD = 90° i izračunaj površinu četvorougla ABCD.',hint:'Iz △ABC nađi AC = 5 cm, pa u △ACD primeni obrnutu Pitagorinu teoremu!',steps:['U pravouglom △ABC: AC = √(3² + 4²) = 5 cm; P₁ = (3 · 4)/2 = 6 cm².','U △ACD: 5² + 12² = 25 + 144 = 169 = 13² ⇒ ∠ACD = 90° ✓!','P₂ = (5 · 12)/2 = 30 cm² ⇒ P = 6 + 30 = 36 cm².'],answer:'∠ACD = 90°;  P = 36 cm².'}
    ]
  },

  'g7-pitagora-pravougaonik-kvadrat':{
    richMode:true,
    svg:SVGS['g7-pitagora-pravougaonik-kvadrat'],
    summary:'Dijagonala pravougaonika deli ga na dva podudarna pravougla trougla, pa važi d² = a² + b². Kod kvadrata (b = a) dobijamo čuvenu formulu: d = a√2, odnosno a = (d√2) / 2!',
    realLife:'Veličina svakog monitora i telefona meri se po DIJAGONALI (npr. 15,6 inča), a zahvaljujući d² = a² + b² odmah možeš izračunati tačnu širinu i visinu ekrana!',
    goals:[
      'Da pomoću Pitagorine teoreme izračunaš dijagonalu ili stranicu pravougaonika, kao i obim i površinu',
      'Da bez greške primenjuješ formule za kvadrat: d = a√2, a = d√2 / 2 i P = d² / 2',
      'Da rešavaš obrnute zadatke kada je data dijagonala i razmera stranica ili obim'
    ],
    keyIdea:'U pravougaoniku je dijagonala d HIPOTENUZA, a stranice a i b su KATETE (d² = a² + b²). U kvadratu je d = a√2 (množiš sa √2), a iz d dobijaš stranicu deljenjem sa √2: a = d / √2 = (d√2) / 2!',
    formula:'Pravougaonik: d² = a² + b², O = 2(a + b), P = a · b   |   Kvadrat: d = a√2, a = d√2 / 2, P = a² = d² / 2',
    keyFacts:[
      'Za pravougaonik sa a = 8 cm, b = 6 cm odmah dobijamo d = √(64 + 36) = 10 cm (trojka 6, 8, 10!).',
      'Kod kvadrata: ako je a = 5 cm ⇒ d = 5√2 cm; ako je a = 3√2 cm ⇒ d = 3√2 · √2 = 3 · 2 = 6 cm!',
      'Kod kvadrata: ako je data dijagonala d = 10 cm ⇒ a = 10 / √2 = 5√2 cm, a površina je P = d² / 2 = 100 / 2 = 50 cm²!',
      'Poluprečnik opisane kružnice pravougaonika i kvadrata iznosi tačno R = d / 2!'
    ],
    visualTitle:'Četiri najčešća zadatka za pravougaonik i kvadrat',
    visualLead:'Pravougaonik koristi a² + b² = d², a kvadrat skraćenu formulu d = a√2:',
    cases:[
      {label:'Dijagonala pravougaonika',rule:'Saberi kvadrate stranica a i b.',example:'a = 12, b = 5 ⇒ d = √(144 + 25) = 13 cm'},
      {label:'Nepoznata stranica',rule:'Oduzmi kvadrat poznate stranice od d²!',example:'d = 17, a = 15 ⇒ b = √(289 − 225) = 8 cm'},
      {label:'Kvadrat (a → d)',rule:'Samo pomnoži stranicu sa √2!',example:'a = 7 cm ⇒ d = 7√2 cm;  a = 4√2 ⇒ d = 8 cm'},
      {label:'Kvadrat (d → a, P)',rule:'a = d/√2 = (d√2)/2;  P = d²/2!',example:'d = 12 cm ⇒ a = 6√2 cm, P = 72 cm²'}
    ],
    strategy:[
      'Nacrtaj pravougaonik ili kvadrat sa jednom dijagonalom i obeleži prav ugao.',
      'U pravougaoniku uvek proveri da li su brojevi Pitagorina trojka (npr. 5, 12, 13 ili 9, 12, 15).',
      'U kvadratu koristi prečicu d = a√2 (i za površinu iz dijagonale odmah P = d² / 2!).',
      'Ako zadatak daje dijagonalu i razmeru stranica (a : b = 3 : 4), piši a = 3k, b = 4k ⇒ d = 5k!'
    ],
    checkTip:'Brza provera za kvadrat: kad nađeš stranicu a = 6√2 iz d = 12, pomnoži je sa √2 → 6√2 · √2 = 12 ✓!',
    pitfall:'Kod kvadrata sa d = 8 cm učenici često napišu a = 8√2 umesto a = 8 / √2 = 4√2 (zaborave da je dijagonala DUŽA od stranice, ne kraća)!',
    wrongRight:[
      {wrong:'Kvadrat ima d = 8 cm ⇒ a = 8√2 cm.',right:'d = 8 cm ⇒ a = 8 / √2 = 4√2 cm!',why:'Stranica kvadrata je KRAĆA od dijagonale: delimo sa √2, a ne množimo!'},
      {wrong:'Pravougaonik ima d = 13, a = 5 ⇒ b = √(169 + 25).',right:'b = √(169 − 25) = √144 = 12!',why:'Dijagonala je hipotenuza, pa pri traženju stranice ODUZIMAMO!'}
    ],
    quickChecks:[
      {q:'Stranica kvadrata je 5√2 cm. Kolika je njegova dijagonala d?',a:'d = 5√2 · √2 = 5 · 2 = 10 cm.'},
      {q:'Dijagonala pravougaonika je 25 cm, a jedna stranica 7 cm. Kolika je površina?',a:'Druga stranica je b = 24 cm ⇒ P = 7 · 24 = 168 cm².'}
    ],
    remember:'Pravougaonik: d² = a² + b²; Kvadrat: d = a√2, a = (d√2)/2, P = d²/2!',
    examples:[
      {
        title:'Stranica i površina pravougaonika iz dijagonale (Osnovni)',
        statement:'Dijagonala pravougaonika iznosi 20 cm, a jedna njegova stranica 12 cm. Izračunaj obim i površinu pravougaonika.',
        steps:[
          'b² = d² − a² = 20² − 12² = 400 − 144 = 256 ⇒ b = 16 cm.',
          'Obim: O = 2 · (12 + 16) = 56 cm.',
          'Površina: P = 12 · 16 = 192 cm².'
        ],
        answer:'O = 56 cm,  P = 192 cm².'
      },
      {
        title:'Kvadrat zadat dijagonalom ili površinom (Srednji)',
        statement:'a) Dijagonala kvadrata iznosi 14 cm. Izračunaj obim i površinu kvadrata.  b) Površina kvadrata je 50 cm². Izračunaj njegovu dijagonalu.',
        steps:[
          'a) a = d / √2 = 14 / √2 = 7√2 cm ⇒ O = 4 · 7√2 = 28√2 cm;  P = 14² / 2 = 98 cm².',
          'b) Iz P = d² / 2 sledi 50 = d² / 2 ⇒ d² = 100 ⇒ d = 10 cm!'
        ],
        answer:'a) O = 28√2 cm, P = 98 cm²;  b) d = 10 cm.'
      },
      {
        title:'Pravougaonik sa razmerom stranica (Napredni)',
        statement:'Stranice pravougaonika odnose se kao a : b = 8 : 15, a njegova dijagonala iznosi 34 cm. Izračunaj obim i površinu pravougaonika.',
        steps:[
          'Neka je a = 8k i b = 15k (k > 0).',
          'd² = (8k)² + (15k)² = 64k² + 225k² = 289k² ⇒ d = 17k.',
          '17k = 34 ⇒ k = 2 ⇒ a = 16 cm, b = 30 cm.',
          'O = 2 · (16 + 30) = 92 cm;  P = 16 · 30 = 480 cm².'
        ],
        answer:'O = 92 cm,  P = 480 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj dijagonalu pravougaonika sa stranicama: a) a = 9 cm, b = 12 cm;  b) a = 6 cm, b = 4 cm.',hint:'U b) uprosti √52 = 2√13.',steps:['a) d = √(81 + 144) = 15 cm.','b) d = √(36 + 16) = √52 = 2√13 cm.'],answer:'a) 15 cm;  b) 2√13 cm.'},
      {level:'basic',prompt:'Izračunaj dijagonalu kvadrata ako je: a) a = 9 cm;  b) a = 6√2 cm;  c) O = 20 cm.',hint:'d = a√2;  u c) prvo a = 20 : 4 = 5 cm.',steps:['a) d = 9√2 cm.','b) d = 6√2 · √2 = 12 cm.','c) a = 5 cm ⇒ d = 5√2 cm.'],answer:'a) 9√2 cm;  b) 12 cm;  c) 5√2 cm.'},
      {level:'medium',prompt:'Dijagonala pravougaonika je 13 cm, a jedna stranica 5 cm. Izračunaj obim i površinu pravougaonika.',hint:'Trojka (5, 12, 13)!',steps:['b = √(169 − 25) = 12 cm.','O = 2·(5 + 12) = 34 cm;  P = 5 · 12 = 60 cm².'],answer:'O = 34 cm,  P = 60 cm².'},
      {level:'medium',prompt:'Dijagonala kvadrata iznosi 18 cm. Izračunaj stranicu, obim i površinu kvadrata.',hint:'a = 18 / √2 = 9√2;  P = d² / 2.',steps:['a = 9√2 cm;  O = 36√2 cm;  P = 18² / 2 = 162 cm².'],answer:'a = 9√2 cm,  O = 36√2 cm,  P = 162 cm².'},
      {level:'advanced',prompt:'Obim pravougaonika iznosi 56 cm, a odnos stranica je a : b = 3 : 4. Izračunaj dužinu dijagonale d i poluprečnik opisane kružnice R.',hint:'a + b = O/2 = 28 ⇒ 7k = 28 ⇒ k = 4!',steps:['a = 12 cm, b = 16 cm ⇒ d = √(144 + 256) = 20 cm.','Poluprečnik opisane kružnice: R = d / 2 = 10 cm.'],answer:'d = 20 cm,  R = 10 cm.'},
      {level:'advanced',prompt:'Površina kvadrata iznosi 72 cm². Izračunaj obim i dijagonalu tog kvadrata.',hint:'a = √72 = 6√2;  d = a√2 (ili iz d² = 2P = 144)!',steps:['d² = 2 · 72 = 144 ⇒ d = 12 cm.','a = 6√2 cm ⇒ O = 24√2 cm.'],answer:'O = 24√2 cm,  d = 12 cm.'}
    ]
  },

  'g7-pitagora-trougao':{
    richMode:true,
    svg:SVGS['g7-pitagora-trougao'],
    summary:'Visina na osnovicu jednakokrakog trougla deli ga na dva podudarna pravougla trougla: b² = hₐ² + (a/2)². Za jednakostranični trougao dobijamo dve najvažnije formule geometrije: h = (a√3) / 2 i P = (a²√3) / 4!',
    realLife:'Krovovi kuća, saobraćajni znaci upozorenja (jednakostranični trougao!) i čelične rešetke mostova projektuju se tačno pomoću visine jednakokrakog i jednakostraničnog trougla!',
    goals:[
      'Da u jednakokrakom trouglu računaš visinu hₐ, krak b, osnovicu a i površinu pomoću b² = hₐ² + (a/2)²',
      'Da sigurno koristiš formule za jednakostranični trougao: h = (a√3)/2 i P = (a²√3)/4',
      'Da izračunaš visinu na krak h_b preko površine i poluprečnike r = h/3, R = 2h/3 kod jednakostraničnog trougla'
    ],
    keyIdea:'Kod jednakokrakog trougla visina na osnovicu POLOVI osnovicu na a/2 (NIKAD ne koristi celu osnovicu a u Pitagori!). Kod jednakostraničnog trougla sve zavisi samo od stranice a: h = (a√3)/2 i P = (a²√3)/4!',
    formula:'Jednakokraki: b² = hₐ² + (a/2)²   |   Jednakostranični: h = (a√3) / 2   |   P = (a²√3) / 4   |   r = h/3, R = 2h/3',
    keyFacts:[
      'U jednakokrakom trouglu hipotenuza pravouglog trougla je KRAK b, a katete su visina hₐ i POLOVINA osnovice a/2!',
      'Visinu na krak h_b uvek tražiš preko površine: P = (a · hₐ)/2 = (b · h_b)/2 ⇒ h_b = (a · hₐ) / b!',
      'U jednakostraničnom trouglu: ako je a = 8 cm ⇒ h = 4√3 cm i P = (64√3)/4 = 16√3 cm²!',
      'U jednakostraničnom trouglu težište deli visinu u razmeri 2 : 1, pa je poluprečnik upisane kružnice r = h/3 = (a√3)/6, a opisane R = 2h/3 = (a√3)/3!'
    ],
    visualTitle:'Četiri ključne primene u trouglu',
    visualLead:'Prvo spusti visinu, pa primeni Pitagorinu teoremu:',
    cases:[
      {label:'Jednakokraki (a, b → hₐ)',rule:'Podeli osnovicu sa 2, pa hₐ = √(b² − (a/2)²)!',example:'a = 12, b = 10 ⇒ a/2 = 6 ⇒ hₐ = √(100 − 36) = 8'},
      {label:'Jednakokraki (a, hₐ → b)',rule:'Saberi kvadrate hₐ i a/2 da dobiješ krak b.',example:'a = 10, hₐ = 12 ⇒ a/2 = 5 ⇒ b = 13'},
      {label:'Jednakostranični (a → h, P)',rule:'Direktno: h = (a√3)/2 i P = (a²√3)/4!',example:'a = 6 cm ⇒ h = 3√3 cm, P = 9√3 cm²'},
      {label:'Obrnuto (h ili P → a)',rule:'Iz h = a√3/2 dobijaš a = 2h/√3; iz P dobijaš a² = 4P/√3!',example:'P = 25√3 ⇒ a² = 100 ⇒ a = 10 cm'}
    ],
    strategy:[
      'Kod jednakokrakog trougla odmah napiši a/2 na skici pored polovine osnovice!',
      'Kada nađeš hₐ, za površinu UVEK koristi CELU osnovicu: P = (a · hₐ) / 2!',
      'Kod jednakostraničnog trougla kada je data površina npr. P = 16√3, skrati √3 sa obe strane: a²/4 = 16 ⇒ a² = 64 ⇒ a = 8!',
      'Kod trougla sa uglovima 30°–60°–90° (polovina jednakostraničnog!): naspram 30° je a/2, naspram 60° je (a√3)/2, hipotenuza je a!'
    ],
    checkTip:'Brza provera za jednakostranični trougao: P = (a · h) / 2 MORA dati isti broj kao P = (a²√3) / 4! Za a = 10: h = 5√3 ⇒ (10 · 5√3)/2 = 25√3 ✓!',
    pitfall:'Najčešća greška u jednakokrakom trouglu: učenici u Pitagori stave CELU osnovicu a umesto a/2 (ili obrnuto: kod površine zaborave da pomnože sa celom osnovicom a)!',
    wrongRight:[
      {wrong:'a = 12, b = 10 ⇒ hₐ = √(12² − 10²)',right:'a/2 = 6, b = 10 ⇒ hₐ = √(10² − 6²) = 8!',why:'U pravouglom trouglu krak b je hipotenuza, a kateta je POLOVINA osnovice a/2 = 6!'},
      {wrong:'Jednakostranični ima h = 6√3 ⇒ a = 6',right:'(a√3)/2 = 6√3 ⇒ a/2 = 6 ⇒ a = 12!',why:'Ne zaboravi podeljeno sa 2 u formuli h = (a√3)/2!'}
    ],
    quickChecks:[
      {q:'Jednakokraki trougao ima osnovicu 16 cm i krak 17 cm. Kolika je visina hₐ?',a:'a/2 = 8 cm ⇒ hₐ = √(17² − 8²) = √225 = 15 cm (trojka 8, 15, 17!).'},
      {q:'Površina jednakostraničnog trougla je 36√3 cm². Koliki je njegov obim?',a:'a²/4 = 36 ⇒ a² = 144 ⇒ a = 12 cm ⇒ O = 36 cm.'}
    ],
    remember:'Jednakokraki: b² = hₐ² + (a/2)²; Jednakostranični: h = (a√3)/2, P = (a²√3)/4!',
    examples:[
      {
        title:'Površina i visina na krak jednakokrakog trougla (Osnovni)',
        statement:'Osnovica jednakokrakog trougla je a = 12 cm, a krak b = 10 cm. Izračunaj visinu hₐ, površinu P i visinu na krak h_b.',
        steps:[
          'Polovina osnovice: a/2 = 6 cm.',
          'Visina na osnovicu: hₐ = √(10² − 6²) = √(100 − 36) = √64 = 8 cm.',
          'Površina: P = (a · hₐ) / 2 = (12 · 8) / 2 = 48 cm².',
          'Visina na krak: h_b = (2P) / b = 96 / 10 = 9,6 cm.'
        ],
        answer:'hₐ = 8 cm,  P = 48 cm²,  h_b = 9,6 cm.'
      },
      {
        title:'Jednakostranični trougao — obrnuti zadatak iz visine (Srednji)',
        statement:'Visina jednakostraničnog trougla iznosi h = 9 cm. Izračunaj dužinu stranice a, obim O i površinu P.',
        steps:[
          'Iz h = (a√3) / 2 imamo 9 = (a√3) / 2 ⇒ a√3 = 18.',
          'Racionališemo imenilac: a = 18 / √3 = (18√3) / 3 = 6√3 cm.',
          'Obim: O = 3 · 6√3 = 18√3 cm.',
          'Površina: P = (a · h) / 2 = (6√3 · 9) / 2 = 27√3 cm².'
        ],
        answer:'a = 6√3 cm,  O = 18√3 cm,  P = 27√3 cm².'
      },
      {
        title:'Obim jednakokrakog trougla i poluprečnici jednakostraničnog (Napredni)',
        statement:'a) Obim jednakokrakog trougla je 36 cm, a osnovica je 10 cm. Izračunaj površinu.  b) Za jednakostranični trougao stranice a = 12 cm nađi poluprečnike r i R.',
        steps:[
          'a) 2b = 36 − 10 = 26 ⇒ b = 13 cm;  a/2 = 5 cm ⇒ hₐ = √(169 − 25) = 12 cm ⇒ P = (10 · 12)/2 = 60 cm².',
          'b) h = (12√3) / 2 = 6√3 cm ⇒ r = h / 3 = 2√3 cm,  R = 2h / 3 = 4√3 cm.'
        ],
        answer:'a) P = 60 cm²;  b) r = 2√3 cm,  R = 4√3 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Jednakokraki trougao ima osnovicu a = 16 cm i krak b = 10 cm. Izračunaj visinu hₐ i površinu P.',hint:'a/2 = 8 cm ⇒ trojka (6, 8, 10)!',steps:['hₐ = √(100 − 64) = 6 cm.','P = (16 · 6) / 2 = 48 cm².'],answer:'hₐ = 6 cm,  P = 48 cm².'},
      {level:'basic',prompt:'Stranica jednakostraničnog trougla je a = 10 cm. Izračunaj visinu h i površinu P.',hint:'h = (a√3)/2, P = (a²√3)/4.',steps:['h = 5√3 cm;  P = (100√3)/4 = 25√3 cm².'],answer:'h = 5√3 cm,  P = 25√3 cm².'},
      {level:'medium',prompt:'Visina na osnovicu jednakokrakog trougla je 12 cm, a osnovica 10 cm. Izračunaj obim i površinu trougla.',hint:'a/2 = 5 cm ⇒ krak b = √(12² + 5²)!',steps:['b = √(144 + 25) = 13 cm.','O = 10 + 13 + 13 = 36 cm;  P = (10 · 12) / 2 = 60 cm².'],answer:'O = 36 cm,  P = 60 cm².'},
      {level:'medium',prompt:'Površina jednakostraničnog trougla je 16√3 cm². Izračunaj stranicu a, visinu h i obim O.',hint:'(a²√3)/4 = 16√3 ⇒ a² = 64.',steps:['a = 8 cm;  h = 4√3 cm;  O = 24 cm.'],answer:'a = 8 cm,  h = 4√3 cm,  O = 24 cm.'},
      {level:'advanced',prompt:'Visina jednakostraničnog trougla je h = 6 cm. Izračunaj stranicu a, površinu P i poluprečnik opisane kružnice R.',hint:'a = 12 / √3 = 4√3 cm;  R = (2/3) · h!',steps:['a = 12 / √3 = 4√3 cm.','P = (4√3 · 6) / 2 = 12√3 cm²;  R = (2/3) · 6 = 4 cm.'],answer:'a = 4√3 cm,  P = 12√3 cm²,  R = 4 cm.'},
      {level:'advanced',prompt:'U raznostranom △ABC stranice su AB = 14 cm, AC = 13 cm, BC = 15 cm, a visina na AB iznosi h = 12 cm (podnožje D leži na AB). Izračunaj odsečke AD i BD i proveri da je AD + BD = 14 cm.',hint:'Primeni Pitagoru u dva pravougla trougla: △ADC i △BDC!',steps:['AD = √(13² − 12²) = √25 = 5 cm.','BD = √(15² − 12²) = √81 = 9 cm ⇒ AD + BD = 5 + 9 = 14 cm ✓!'],answer:'AD = 5 cm,  BD = 9 cm.'}
    ]
  },

  'g7-pitagora-romb':{
    richMode:true,
    svg:SVGS['g7-pitagora-romb'],
    summary:'Dijagonale romba seku se pod pravim uglom (d₁ ⊥ d₂) i međusobno se polove! Zato dele romb na 4 podudarna pravougla trougla sa katetama d₁/2 i d₂/2 i hipotenuzom a: a² = (d₁/2)² + (d₂/2)²!',
    realLife:'Makazaste dizalice za automobile i pokretne kapije imaju oblik romba — Pitagorina veza između polovina dijagonala i stranice određuje tačnu visinu podizanja!',
    goals:[
      'Da u rombu iz obe dijagonale izračunaš stranicu a, obim O, površinu P i visinu h',
      'Da iz stranice (ili obima) i jedne dijagonale izračunaš drugu dijagonalu i površinu romba',
      'Da rešiš i zadatke sa rombom ugla 60° (dva jednakostranična trougla!) i deltoidom'
    ],
    keyIdea:'U rombu NIKAD ne koristi cele dijagonale u Pitagorinoj teoremi — uvek ih PRVO PODELI SA 2! Katete su d₁/2 i d₂/2, a stranica a je hipotenuza: a² = (d₁/2)² + (d₂/2)²!',
    formula:'a² = (d₁ / 2)² + (d₂ / 2)²   |   O = 4 · a   |   P = (d₁ · d₂) / 2 = a · h   |   h = P / a',
    keyFacts:[
      'Čim vidiš obe dijagonale romba (npr. d₁ = 16, d₂ = 12), odmah zapiši polovine: d₁/2 = 8, d₂/2 = 6 ⇒ a = 10 cm!',
      'Kad nađeš polovinu nepoznate dijagonale (d₂/2 = 12), NE ZABORAVI da pomnožiš sa 2 da dobiješ CELU dijagonalu (d₂ = 24)!',
      'Romb ima DVE formule za površinu: P = (d₁ · d₂)/2 i P = a · h — njihov spoj odmah daje visinu h = (d₁ · d₂) / (2a)!',
      'Specijalan slučaj: romb sa oštrim uglom 60° sastoji se od DVA jednakostranična trougla stranice a ⇒ kraća dijagonala d₂ = a, a duža d₁ = a√3!'
    ],
    visualTitle:'Četiri koraka za zadatke sa rombom i deltoidom',
    visualLead:'Polovine dijagonala + dve formule za površinu rešavaju sve:',
    cases:[
      {label:'Date d₁ i d₂ → a, O, h',rule:'Podeli obe sa 2, nađi a, pa P = d₁d₂/2 i h = P/a.',example:'d₁ = 24, d₂ = 10 ⇒ 12 i 5 ⇒ a = 13, P = 120'},
      {label:'Dati O i d₁ → d₂, P',rule:'a = O/4; nađi d₂/2 oduzimanjem, pa pomnoži sa 2!',example:'a = 17, d₁ = 16 ⇒ d₂/2 = 15 ⇒ d₂ = 30'},
      {label:'Romb sa uglom 60°',rule:'Kraća dijagonala je a, duža je a√3, P = (a²√3)/2!',example:'a = 8 cm, α = 60° ⇒ d₂ = 8, d₁ = 8√3'},
      {label:'Deltoid (d₁ ⊥ d₂)',rule:'Osa polovi samo JEDNU dijagonalu (d₂/2), druga je p + q!',example:'d₂ = 16 (polovina 8), a = 10, b = 17 ⇒ p = 6, q = 15, d₁ = 21'}
    ],
    strategy:[
      'Nacrtaj romb sa obe dijagonale i osenči jedan od 4 pravougla trougla sa katetama d₁/2 i d₂/2.',
      'Prvo proveri da li si podelio date dijagonale sa 2 pre kvadriranja.',
      'Ako računaš nepoznatu dijagonalu, posle korenovanja dobijaš d₂/2 — obavezno pomnoži sa 2!',
      'Za visinu romba h uvek prvo izračunaj površinu P = (d₁ · d₂) / 2, pa podeli stranicom a!'
    ],
    checkTip:'Brza provera za romb: visina h MORA biti strogo manja od stranice a (h < a), a zbir kvadrata celih dijagonala je d₁² + d₂² = 4a²!',
    pitfall:'Dve najčešće greške kod romba: (1) u Pitagoru se ubace cele dijagonale d₁ i d₂ umesto d₁/2 i d₂/2, (2) kad se izračuna d₂/2 = 8, zaboravi se pomnožiti sa 2 pa se u P = d₁·d₂/2 ubaci 8 umesto 16!',
    wrongRight:[
      {wrong:'d₁ = 16, d₂ = 12 ⇒ a = √(16² + 12²) = 20.',right:'d₁/2 = 8, d₂/2 = 6 ⇒ a = √(64 + 36) = 10!',why:'Katete u pravouglom trouglu romba su POLOVINE dijagonala, a ne cele dijagonale!'},
      {wrong:'a = 13, d₁ = 10 ⇒ d₂/2 = 12 ⇒ P = (10 · 12)/2 = 60.',right:'d₂ = 2 · 12 = 24 ⇒ P = (10 · 24)/2 = 120!',why:'U formulu za površinu P = (d₁ · d₂)/2 ide CELA dijagonala d₂ = 24!'}
    ],
    quickChecks:[
      {q:'Dijagonale romba su 30 cm i 16 cm. Koliki je obim romba?',a:'Polovine su 15 i 8 ⇒ a = 17 cm ⇒ O = 4 · 17 = 68 cm.'},
      {q:'Obim romba je 40 cm, a jedna dijagonala 12 cm. Kolika je druga dijagonala?',a:'a = 10 cm, d₁/2 = 6 cm ⇒ d₂/2 = 8 cm ⇒ d₂ = 16 cm.'}
    ],
    remember:'U rombu: polovine dijagonala d₁/2 i d₂/2 su katete, stranica a je hipotenuza; ne zaboravi ×2 za celu dijagonalu!',
    examples:[
      {
        title:'Stranica, obim, površina i visina romba (Osnovni)',
        statement:'Dijagonale romba iznose d₁ = 24 cm i d₂ = 10 cm. Izračunaj obim O, površinu P i visinu h romba.',
        steps:[
          'Polovine dijagonala: d₁/2 = 12 cm i d₂/2 = 5 cm.',
          'Stranica romba: a = √(12² + 5²) = √(144 + 25) = √169 = 13 cm ⇒ O = 4 · 13 = 52 cm.',
          'Površina: P = (24 · 10) / 2 = 120 cm².',
          'Visina: h = P / a = 120 / 13 cm (≈ 9,23 cm).'
        ],
        answer:'O = 52 cm,  P = 120 cm²,  h = 120/13 cm.'
      },
      {
        title:'Druga dijagonala iz obima i jedne dijagonale (Srednji)',
        statement:'Obim romba je 60 cm, a jedna njegova dijagonala iznosi 18 cm. Izračunaj drugu dijagonalu i površinu romba.',
        steps:[
          'Stranica romba: a = 60 : 4 = 15 cm;  polovina date dijagonale: d₁/2 = 9 cm.',
          'Polovina druge dijagonale: d₂/2 = √(15² − 9²) = √(225 − 81) = √144 = 12 cm.',
          'Cela druga dijagonala: d₂ = 2 · 12 = 24 cm.',
          'Površina: P = (18 · 24) / 2 = 216 cm².'
        ],
        answer:'d₂ = 24 cm,  P = 216 cm².'
      },
      {
        title:'Deltoid — Pitagorina teorema u dva trougla (Napredni)',
        statement:'Stranice deltoida iznose a = 10 cm i b = 17 cm, a kraća dijagonala (koju osa simetrije polovi) iznosi d₂ = 16 cm. Izračunaj dužu dijagonalu d₁ i površinu deltoida.',
        steps:[
          'Osa simetrije polovi kraću dijagonalu na d₂/2 = 8 cm i seče je pod 90°.',
          'Prvi deo duže dijagonale (uz a = 10): p = √(10² − 8²) = √36 = 6 cm.',
          'Drugi deo duže dijagonale (uz b = 17): q = √(17² − 8²) = √225 = 15 cm.',
          'Cela duža dijagonala: d₁ = p + q = 6 + 15 = 21 cm ⇒ P = (21 · 16) / 2 = 168 cm².'
        ],
        answer:'d₁ = 21 cm,  P = 168 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Dijagonale romba su 16 cm i 12 cm. Izračunaj obim, površinu i visinu h romba.',hint:'Polovine su 8 i 6 ⇒ a = 10 cm!',steps:['a = √(64 + 36) = 10 cm ⇒ O = 40 cm.','P = (16 · 12)/2 = 96 cm² ⇒ h = 96 : 10 = 9,6 cm.'],answer:'O = 40 cm,  P = 96 cm²,  h = 9,6 cm.'},
      {level:'basic',prompt:'Dijagonale romba su 8 cm i 6 cm. Izračunaj stranicu a, površinu P i visinu h.',hint:'Polovine su 4 i 3 ⇒ a = 5 cm.',steps:['a = 5 cm;  P = 24 cm²;  h = 24 : 5 = 4,8 cm.'],answer:'a = 5 cm,  P = 24 cm²,  h = 4,8 cm.'},
      {level:'medium',prompt:'Obim romba je 100 cm, a jedna njegova dijagonala je 14 cm. Izračunaj drugu dijagonalu i površinu.',hint:'a = 25 cm, d₁/2 = 7 cm ⇒ trojka (7, 24, 25)!',steps:['d₂/2 = √(625 − 49) = 24 cm ⇒ d₂ = 48 cm.','P = (14 · 48) / 2 = 336 cm².'],answer:'d₂ = 48 cm,  P = 336 cm².'},
      {level:'medium',prompt:'Oštar ugao romba iznosi 60°, a njegov obim je 32 cm. Izračunaj obe dijagonale i površinu romba.',hint:'a = 8 cm; kod 60° je kraća dijagonala d₂ = a, a duža 2 visine jednakostraničnog trougla!',steps:['d₂ = 8 cm;  d₁ = 2 · (8√3 / 2) = 8√3 cm.','P = (8 · 8√3) / 2 = 32√3 cm².'],answer:'d₂ = 8 cm,  d₁ = 8√3 cm,  P = 32√3 cm².'},
      {level:'advanced',prompt:'Dijagonale romba odnose se kao d₁ : d₂ = 3 : 4, a njegova stranica iznosi 20 cm. Izračunaj površinu romba.',hint:'Neka su polovine dijagonala 3k i 4k ⇒ a = 5k = 20!',steps:['5k = 20 ⇒ k = 4 ⇒ polovine su 12 cm i 16 cm.','Cele dijagonale su 24 cm i 32 cm ⇒ P = (24 · 32) / 2 = 384 cm².'],answer:'P = 384 cm².'},
      {level:'advanced',prompt:'Stranice deltoida su 15 cm i 20 cm, a kraća dijagonala (koju osa simetrije polovi) iznosi 24 cm. Izračunaj dužu dijagonalu i površinu deltoida.',hint:'Polovina kraće je 12 cm; primeni Pitagoru u oba trougla (15 i 12 → 9; 20 i 12 → 16)!',steps:['p = √(225 − 144) = 9 cm;  q = √(400 − 144) = 16 cm.','d₁ = 9 + 16 = 25 cm ⇒ P = (25 · 24) / 2 = 300 cm².'],answer:'d₁ = 25 cm,  P = 300 cm².'}
    ]
  },

  'g7-pitagora-trapez':{
    richMode:true,
    svg:SVGS['g7-pitagora-trapez'],
    summary:'Spuštanjem visina iz temena kraće osnovice b na veću osnovicu a trapez se deli na pravougaonik i jedan (kod pravouglog) ili dva podudarna (kod jednakokrakog) pravougla trougla!',
    realLife:'Nasipi pored reka, krovne ploče i bočni zidovi potkrovlja imaju oblik trapeza — pomoću Pitagorine teoreme iz širine osnove i kosine odmah izračunaš tačnu visinu i površinu!',
    goals:[
      'Da u pravouglom trapezu primeniš c² = h² + (a − b)² i izračunaš obim, površinu i dijagonale',
      'Da u jednakokrakom trapezu primeniš c² = h² + ((a − b)/2)² i za dijagonalu d² = h² + ((a + b)/2)²',
      'Da rešavaš obrnute zadatke kada su dati površina i osnovice ili visina i kraci'
    ],
    keyIdea:'Zapamti razliku između odsečaka na većoj osnovici: u PRAVOUGLOM trapezu odsečak je cela razlika (a − b), a u JEDNAKOKRAKOM trapezu postoje DVA jednaka odsečka pa je svaki (a − b) / 2!',
    formula:'Pravougli: c² = h² + (a − b)²   |   Jednakokraki: c² = h² + ((a − b)/2)²   |   d² = h² + ((a + b)/2)²   |   P = ((a + b)·h)/2',
    keyFacts:[
      'U pravouglom trapezu krak normalan na osnovice JEDNAK je visini h (pa je obim O = a + b + h + c)!',
      'U jednakokrakom trapezu spuštanjem obe normale nastaju dva podudarna trougla sa katetom x = (a − b) / 2!',
      'Dijagonala jednakokrakog trapeza je hipotenuza pravouglog trougla sa katetama h i (a − x) = (a + b) / 2 = m (srednja linija!): d² = h² + m²!',
      'Za površinu trapeza i dalje važi zlatna formula iz 6. razreda: P = ((a + b) · h) / 2 = m · h!'
    ],
    visualTitle:'Četiri zlatna pravougla trougla u trapezu',
    visualLead:'Spusti visinu iz temena C (i D) i odmah vidiš sve katete:',
    cases:[
      {label:'Pravougli (a, b, h → c)',rule:'Odsečak na a je x = a − b;  c = √(h² + (a − b)²).',example:'a = 14, b = 8, h = 8 ⇒ x = 6 ⇒ c = 10 cm'},
      {label:'Jednakokraki (a, b, c → h)',rule:'Odsečak je x = (a − b)/2;  h = √(c² − x²)!',example:'a = 20, b = 8, c = 10 ⇒ x = 6 ⇒ h = 8 cm'},
      {label:'Dijagonala jednakokrakog',rule:'Katete su h i m = (a + b)/2 ⇒ d = √(h² + m²)!',example:'m = 15, h = 8 ⇒ d = √(225 + 64) = 17 cm'},
      {label:'Pravougli — dijagonale',rule:'Kraća d₂ = √(b² + h²), duža d₁ = √(a² + h²)!',example:'a = 12, b = 6, h = 8 ⇒ d₂ = 10, d₁ = 4√13'}
    ],
    strategy:[
      'Uvek nacrtaj trapez i spusti visinu iz temena kraće osnovice (kod pravouglog jednu, kod jednakokrakog DVE!).',
      'Odmah izračunaj odsečak x: za pravougli x = a − b, za jednakokraki x = (a − b) / 2.',
      'Primeni Pitagorinu teoremu u bočnom pravouglom trouglu sa katetama h i x i hipotenuzom c.',
      'Tek kad imaš sve elemente (a, b, h, c), izračunaj obim O i površinu P = ((a + b)·h)/2!'
    ],
    checkTip:'Pazi na obim pravouglog trapeza: dva kraka NISU jednaka — jedan je h, a drugi kosi krak c, pa je O = a + b + h + c (dok je kod jednakokrakog O = a + b + 2c)!',
    pitfall:'U jednakokrakom trapezu učenici često zaborave da podele (a − b) sa 2 pa uzmu celu razliku a − b kao katetu (kao kod pravouglog trapeza)!',
    wrongRight:[
      {wrong:'Jednakokraki: a = 18, b = 6, c = 10 ⇒ x = 18 − 6 = 12.',right:'Jednakokraki ima DVA jednaka odsečka: x = (18 − 6)/2 = 6 ⇒ h = √(100 − 36) = 8!',why:'Kod jednakokrakog trapeza razlika a − b deli se na DVA jednaka dela sa leve i desne strane!'},
      {wrong:'Obim pravouglog trapeza: O = a + b + 2c.',right:'O = a + b + h + c!',why:'Kod pravouglog trapeza samo jedan krak je kos (c), a drugi je visina (h)!'}
    ],
    quickChecks:[
      {q:'U pravouglom trapezu je a = 17 cm, b = 9 cm, h = 6 cm. Koliki je kosi krak c?',a:'x = 17 − 9 = 8 cm ⇒ c = √(6² + 8²) = 10 cm.'},
      {q:'U jednakokrakom trapezu je a = 22 cm, b = 12 cm, c = 13 cm. Kolika je visina h?',a:'x = (22 − 12)/2 = 5 cm ⇒ h = √(13² − 5²) = 12 cm.'}
    ],
    remember:'Pravougli: x = a − b; Jednakokraki: x = (a − b)/2 i dijagonala d² = h² + m²!',
    examples:[
      {
        title:'Pravougli trapez — visina, obim i površina (Osnovni)',
        statement:'Osnovice pravouglog trapeza su a = 15 cm i b = 9 cm, a kosi krak iznosi c = 10 cm. Izračunaj visinu h, obim O i površinu P trapeza.',
        steps:[
          'Odsečak na većoj osnovici: x = a − b = 15 − 9 = 6 cm.',
          'Visina: h = √(c² − x²) = √(10² − 6²) = √64 = 8 cm.',
          'Obim: O = a + b + h + c = 15 + 9 + 8 + 10 = 42 cm.',
          'Površina: P = ((15 + 9) · 8) / 2 = 24 · 4 = 96 cm².'
        ],
        answer:'h = 8 cm,  O = 42 cm,  P = 96 cm².'
      },
      {
        title:'Jednakokraki trapez — visina, površina i dijagonala (Srednji)',
        statement:'Osnovice jednakokrakog trapeza su a = 24 cm i b = 10 cm, a krak je c = 25 cm. Izračunaj visinu h, površinu P i dijagonalu d.',
        steps:[
          'Odsečak: x = (24 − 10) / 2 = 7 cm.',
          'Visina: h = √(25² − 7²) = √(625 − 49) = √576 = 24 cm.',
          'Srednja linija: m = (24 + 10) / 2 = 17 cm ⇒ P = m · h = 17 · 24 = 408 cm².',
          'Dijagonala: d = √(h² + m²) = √(24² + 17²) = √(576 + 289) = √865 cm.'
        ],
        answer:'h = 24 cm,  P = 408 cm²,  d = √865 cm.'
      },
      {
        title:'Jednakokraki trapez zadat površinom i visinom (Napredni)',
        statement:'Površina jednakokrakog trapeza je 120 cm², visina h = 8 cm, a manja osnovica b = 9 cm. Izračunaj veću osnovicu a i obim trapeza.',
        steps:[
          'Iz P = ((a + b) · h) / 2 sledi a + 9 = 240 : 8 = 30 ⇒ a = 21 cm.',
          'Odsečak na većoj osnovici: x = (21 − 9) / 2 = 6 cm.',
          'Krak: c = √(h² + x²) = √(8² + 6²) = 10 cm.',
          'Obim: O = 21 + 9 + 2 · 10 = 50 cm.'
        ],
        answer:'a = 21 cm,  O = 50 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Pravougli trapez ima osnovice a = 18 cm i b = 10 cm, a visinu h = 15 cm. Izračunaj kosi krak c, obim O i površinu P.',hint:'x = 18 − 10 = 8 cm ⇒ trojka (8, 15, 17)!',steps:['c = √(15² + 8²) = 17 cm.','O = 18 + 10 + 15 + 17 = 60 cm;  P = ((18 + 10)·15)/2 = 210 cm².'],answer:'c = 17 cm,  O = 60 cm,  P = 210 cm².'},
      {level:'basic',prompt:'Jednakokraki trapez ima osnovice a = 18 cm i b = 6 cm, a krak c = 10 cm. Izračunaj visinu h i površinu P.',hint:'x = (18 − 6)/2 = 6 cm!',steps:['h = √(10² − 6²) = 8 cm.','P = ((18 + 6) · 8) / 2 = 96 cm².'],answer:'h = 8 cm,  P = 96 cm².'},
      {level:'medium',prompt:'Jednakokraki trapez ima osnovice a = 20 cm i b = 10 cm i visinu h = 12 cm. Izračunaj obim O i dijagonalu d.',hint:'x = 5 cm ⇒ c = 13 cm;  za d koristi m = (20 + 10)/2 = 15 cm!',steps:['c = √(12² + 5²) = 13 cm ⇒ O = 20 + 10 + 26 = 56 cm.','d = √(12² + 15²) = √369 = 3√41 cm.'],answer:'O = 56 cm,  d = 3√41 cm.'},
      {level:'medium',prompt:'U pravouglom trapezu osnovice su a = 12 cm i b = 4 cm, a kraća dijagonala iznosi 5 cm. Izračunaj visinu h i površinu trapeza.',hint:'Kraća dijagonala spaja vrh b sa suprotnim uglom 90°: d₂² = b² + h²!',steps:['h = √(5² − 4²) = 3 cm.','P = ((12 + 4) · 3) / 2 = 24 cm².'],answer:'h = 3 cm,  P = 24 cm².'},
      {level:'advanced',prompt:'Površina pravouglog trapeza je 144 cm², visina h = 12 cm, a veća osnovica a = 17 cm. Izračunaj manju osnovicu b i obim O.',hint:'a + b = 2P / h = 24 ⇒ b = 7 cm!',steps:['b = 24 − 17 = 7 cm;  x = 17 − 7 = 10 cm.','c = √(12² + 10²) = √244 = 2√61 cm ⇒ O = 36 + 2√61 cm.'],answer:'b = 7 cm,  O = (36 + 2√61) cm.'},
      {level:'advanced',prompt:'U jednakokrakom trapezu dijagonala je d = 17 cm, visina h = 8 cm, a krak c = 10 cm. Izračunaj površinu i obe osnovice trapeza.',hint:'Iz d² = h² + m² odmah dobijaš m = 15 cm, a iz c² = h² + x² dobijaš x = 6 cm; tada je a = m + x i b = m − x!',steps:['m = √(17² − 8²) = 15 cm ⇒ P = m · h = 15 · 8 = 120 cm².','x = √(10² − 8²) = 6 cm ⇒ a = m + x = 15 + 6 = 21 cm;  b = m − x = 15 − 6 = 9 cm.'],answer:'P = 120 cm²,  a = 21 cm,  b = 9 cm.'}
    ]
  },

  'g7-pitagora-koordinate':{
    richMode:true,
    svg:SVGS['g7-pitagora-koordinate'],
    summary:'Rastojanje bilo koje dve tačke A(x₁, y₁) i B(x₂, y₂) u koordinatnom sistemu jeste hipotenuza pravouglog trougla sa katetama |x₂ − x₁| i |y₂ − y₁|: d(A, B) = √((x₂ − x₁)² + (y₂ − y₁)²)!',
    realLife:'GPS navigacija, Google mape i svaka 2D video-igra hiljade puta u sekundi računaju rastojanje između igrača i cilja upravo ovom Pitagorinom formulom!',
    goals:[
      'Da bez greške računaš rastojanje dve tačke A(x₁, y₁) i B(x₂, y₂) u sva četiri kvadranta (i sa negativnim koordinatama!)',
      'Da izračunaš obim trougla u koordinatnom sistemu i proveriš da li je pravougli ili jednakokraki',
      'Da primeniš Pitagorinu teoremu u realnim tekstualnim zadacima (merdevine, drvo, najkraći put)'
    ],
    keyIdea:'Horizontalna kateta je razlika x-koordinata (x₂ − x₁), vertikalna kateta je razlika y-koordinata (y₂ − y₁). Pošto ih kvadriramo, znak razlike nestaje — pazi samo na dvostruki minus kod negativnih koordinata!',
    formula:'d(A, B) = √((x₂ − x₁)² + (y₂ − y₁)²)   |   d(O, A) = √(x² + y²)',
    keyFacts:[
      'Rastojanje tačke A(x, y) od koordinatnog početka O(0, 0) je najjednostavnije: d(O, A) = √(x² + y²)!',
      'Pazi na negativne koordinate: ako je A(−2, 1) i B(4, −7), tada je x₂ − x₁ = 4 − (−2) = 6 i y₂ − y₁ = −7 − 1 = −8 ⇒ d = √(36 + 64) = 10!',
      'U zadatku sa merdevinama naslonjenim na zid: merdevine su UVEK HIPOTENUZA, zid je vertikalna kateta, a rastojanje podnožja od zida je horizontalna kateta!',
      'U koordinatnom sistemu lako proveravaš da li je △ABC pravougli: izračunaš AB², BC², CA² i primeniš obrnutu Pitagorinu teoremu!'
    ],
    visualTitle:'Četiri primene u koordinatama i svakodnevnom životu',
    visualLead:'Pazi na dvostruke minuse i na to šta je hipotenuza:',
    cases:[
      {label:'Od početka O(0, 0)',rule:'Samo kvadriraj x i y tačke A(x, y), saberi i korenuj!',example:'A(−3, 4) ⇒ OA = √(9 + 16) = 5'},
      {label:'Dve tačke u 4 kvadranta',rule:'Pazi na oduzimanje negativnog broja: a − (−b) = a + b!',example:'A(−1, 2), B(5, −6) ⇒ Δx = 6, Δy = −8 ⇒ d = 10'},
      {label:'Merdevine uz zid',rule:'Merdevine = hipotenuza c; zid = h; tlo = b!',example:'c = 5 m, b = 3 m ⇒ zid h = 4 m'},
      {label:'Polomljeno stablo',rule:'Uspravni deo (kateta) + polomljeni deo (hipotenuza) = cela visina!',example:'Uspravni 3 m, vrh na 4 m ⇒ polomljeni 5 m ⇒ celo 8 m!'}
    ],
    strategy:[
      'Kod koordinata prvo izračunaj Δx = x₂ − x₁ i Δy = y₂ − y₁ posebno (stavi negativne u zagrade!).',
      'Kvadriraj Δx i Δy (oba kvadrata su UVEK nenegativna!), saberi i nađi koren.',
      'Kod tekstualnih zadataka (merdevine, drvo, brodovi sever–istok) OBAVEZNO nacrtaj skicu i označi ugao 90°.',
      'Kod polomljenog stabla na kraju NE ZABORAVI da sabereš uspravni deo i hipotenuzu za ukupnu visinu!'
    ],
    checkTip:'Redosled tačaka nije bitan: d(A, B) = d(B, A), jer je (x₁ − x₂)² = (x₂ − x₁)²!',
    pitfall:'Najčešća greška sa koordinatama: za A(−3, 2) i B(5, 2) učenici izračunaju 5 − 3 = 2 umesto 5 − (−3) = 8!',
    wrongRight:[
      {wrong:'A(−3, 1), B(5, 7) ⇒ Δx = 5 − 3 = 2.',right:'Δx = 5 − (−3) = 8,  Δy = 7 − 1 = 6 ⇒ d = √(64 + 36) = 10!',why:'Minus i negativna koordinata (−3) daju PLUS: 5 − (−3) = 8!'},
      {wrong:'Stablo se polomilo na 3 m, vrh pao na 4 m ⇒ visina stabla je 5 m.',right:'Polomljeni deo je 5 m, pa je CELA visina stabla 3 + 5 = 8 m!',why:'Hipotenuza je samo GORNJI polomljeni deo stabla — moraš dodati i donji deo od 3 m!'}
    ],
    quickChecks:[
      {q:'Koliko je rastojanje tačke P(−6, 8) od koordinatnog početka O(0, 0)?',a:'√((−6)² + 8²) = √(36 + 64) = 10.'},
      {q:'Merdevine duge 13 m oslonjene su na zid tako da im je dno 5 m od zida. Do koje visine dopiru?',a:'h = √(13² − 5²) = √144 = 12 m.'}
    ],
    remember:'d(A, B) = √((x₂ − x₁)² + (y₂ − y₁)²); pazi na dvostruki minus kod negativnih koordinata!',
    examples:[
      {
        title:'Rastojanje dve tačke u različitim kvadrantima (Osnovni)',
        statement:'Izračunaj rastojanje tačaka: a) A(−2, 3) i B(4, −5);  b) O(0, 0) i C(−5, −12).',
        steps:[
          'a) Δx = 4 − (−2) = 6;  Δy = −5 − 3 = −8.',
          'a) d(A, B) = √(6² + (−8)²) = √(36 + 64) = √100 = 10.',
          'b) d(O, C) = √((−5)² + (−12)²) = √(25 + 144) = √169 = 13.'
        ],
        answer:'a) 10;  b) 13.'
      },
      {
        title:'Obim i vrsta trougla u koordinatama (Srednji)',
        statement:'Data su temena trougla A(−1, 1), B(3, 1) i C(1, 5). Izračunaj dužine svih stranica, dokaži da je trougao jednakokraki i nađi njegov obim.',
        steps:[
          'AB = √((3 − (−1))² + (1 − 1)²) = √(4² + 0) = 4.',
          'AC = √((1 − (−1))² + (5 − 1)²) = √(2² + 4²) = √20 = 2√5.',
          'BC = √((1 − 3)² + (5 − 1)²) = √((−2)² + 4²) = √20 = 2√5.',
          'Pošto je AC = BC = 2√5, trougao JE jednakokraki, a obim je O = 4 + 4√5.'
        ],
        answer:'AB = 4, AC = BC = 2√5 (jednakokraki);  O = 4 + 4√5.'
      },
      {
        title:'Tekstualni problem — polomljeno drvo i brodovi (Napredni)',
        statement:'a) Vetar je polomio stablo na visini 5 m od zemlje, pa je vrh pao 12 m od podnožja stabla. Kolika je bila prvobitna visina stabla?  b) Dva broda krenu iz iste luke: prvi na sever (15 km), drugi na istok (20 km). Koliko su tada udaljeni?',
        steps:[
          'a) Polomljeni gornji deo je hipotenuza: c = √(5² + 12²) = 13 m.',
          'a) Prvobitna visina stabla je 5 + 13 = 18 m!',
          'b) Pravci sever i istok grade ugao 90° ⇒ rastojanje je d = √(15² + 20²) = √625 = 25 km.'
        ],
        answer:'a) 18 m;  b) 25 km.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj rastojanje tačaka: a) A(1, 2) i B(4, 6);  b) M(−3, 4) i O(0, 0).',hint:'Trojka (3, 4, 5)!',steps:['a) √(3² + 4²) = 5.','b) √((−3)² + 4²) = 5.'],answer:'a) 5;  b) 5.'},
      {level:'basic',prompt:'Izračunaj rastojanje tačaka P(−4, −1) i Q(4, 14).',hint:'Δx = 4 − (−4) = 8;  Δy = 14 − (−1) = 15!',steps:['d = √(8² + 15²) = √289 = 17.'],answer:'17.'},
      {level:'medium',prompt:'Merdevine dužine 10 m oslonjene su na zid tako da vrh dodiruje zid na visini 8 m. Koliko je podnožje merdevina udaljeno od zida?',hint:'Merdevine (10 m) su hipotenuza!',steps:['x = √(10² − 8²) = √36 = 6 m.'],answer:'6 m.'},
      {level:'medium',prompt:'Dokaži da je △ABC sa temenima A(0, 0), B(6, 0) i C(0, 8) pravougli i izračunaj dužinu hipotenuze BC i obim trougla.',hint:'AB leži na x-osi (6), AC na y-osi (8)!',steps:['AB = 6, AC = 8, ∠A = 90° (ose su normalne!).','BC = √(6² + 8²) = 10 ⇒ O = 6 + 8 + 10 = 24.'],answer:'BC = 10,  O = 24.'},
      {level:'advanced',prompt:'Ispitaj da li je trougao sa temenima A(1, 1), B(4, 5) i C(5, −2) pravougli (izračunaj AB², AC² i BC²).',hint:'AB² = 3² + 4² = 25; AC² = 4² + (−3)² = 25; BC² = 1² + (−7)² = 50!',steps:['AB² = 25, AC² = 25, BC² = 50.','AB² + AC² = 25 + 25 = 50 = BC² ⇒ DA, pravougli je (i jednakokraki!) sa pravim uglom kod A!'],answer:'DA, pravougli jednakokraki trougao (∠A = 90°).'},
      {level:'advanced',prompt:'Stub visine 9 m i stub visine 17 m udaljeni su međusobno 15 m. Kolika je dužina zategnutog kabla koji spaja njihove vrhove?',hint:'Povuci horizontalnu paralelu od vrha nižeg stuba: katete su 15 m i (17 − 9) = 8 m!',steps:['Razlika visina: 17 − 9 = 8 m; horizontalno rastojanje: 15 m.','Kabl = √(8² + 15²) = √289 = 17 m.'],answer:'17 m.'}
    ]
  }
});

const items=[
  ['g7-pitagora-dokaz',null,L('Pravougli trougao i Pitagorina teorema — dokaz','Правоугли троугао и Питагорина теорема — доказ')],
  ['g7-pitagora-racunanje',null,L('Izračunavanje hipotenuze i katete i Pitagorine trojke','Израчунавање хипотенузе и катете и Питагорине тројке')],
  ['g7-obrnuta-konstrukcija',null,L('Obrnuta Pitagorina teorema i konstrukcija √2, √3, √5','Обрнута Питагорина теорема и конструкција √2, √3, √5')],
  ['g7-pitagora-pravougaonik-kvadrat',null,L('Primena na pravougaonik i kvadrat','Примена на правоугаоник и квадрат')],
  ['g7-pitagora-trougao',null,L('Primena na jednakokraki i jednakostranični trougao','Примена на једнакокраки и једнакостранични троугао')],
  ['g7-pitagora-romb',null,L('Primena na romb i deltoid','Примена на ромб и делтоид')],
  ['g7-pitagora-trapez',null,L('Primena na pravougli i jednakokraki trapez','Примена на правоугли и једнакокраки трапез')],
  ['g7-pitagora-koordinate',null,L('Rastojanje dve tačke u koordinatnom sistemu','Растојање две тачке у координатном систему')],
  ['g7-priprema-pismeni-1',null,L('Priprema za 1. pismeni zadatak (Realni brojevi i Pitagora)','Припрема за 1. писмени задатак (Реални бројеви и Питагора)'),'practice'],
  ['g7-test-pitagora',null,L('Završni test — Pitagorina teorema','Завршни тест — Питагорина теорема'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Pitagorina teorema (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Питагорина теорема (Група А и Група Б · 100 поена · А4 штампа).')
      : kind==='practice'
        ? L('Opširna priprema za pismeni zadatak: 9 slajdova strategije, 3 rešena primera i 6 zadataka za svesku.','Опширна припрема за писмени задатак: 9 слајдова стратегије, 3 решена примера и 6 задатака за свеску.')
        : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G7.registerAreaModule('pitagora',{items,lessons});
})();
