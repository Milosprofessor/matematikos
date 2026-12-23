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
  'g8-tacka-prava-ravan':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Prava, ravan i ortogonalna projekcija':'Права, раван и ортогонална пројекција'}</text>
    <polygon points="34,218 194,218 242,158 82,158" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="2.2"/>
    <text x="54" y="206" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">α</text>
    <circle cx="88" cy="196" r="4" fill="#5528c9"/>
    <circle cx="192" cy="196" r="4" fill="#059669"/>
    <circle cx="192" cy="96" r="4.5" fill="#e11d48"/>
    <line x1="88" y1="196" x2="192" y2="96" stroke="#5528c9" stroke-width="2.8"/>
    <line x1="192" y1="96" x2="192" y2="196" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 3"/>
    <line x1="88" y1="196" x2="192" y2="196" stroke="#059669" stroke-width="2.8"/>
    <rect x="180" y="184" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="1.6"/>
    <text x="76" y="198" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">A</text>
    <text x="200" y="96" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">B</text>
    <text x="198" y="202" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">B₁</text>
    <text x="128" y="138" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">d</text>
    <text x="202" y="150" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">h</text>
    <text x="140" y="212" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">p</text>
    <rect x="256" y="58" width="202" height="184" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="357" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'2 PRAVE U PROSTORU':'2 ПРАВЕ У ПРОСТОРУ'}</text>
    <text x="357" y="110" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.8" font-weight="700" fill="var(--ppt-svg-ink)">${s==='latn'?'Seku se | Paralelne':'Секу се | Паралелне'}</text>
    <text x="357" y="132" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'+ MIMOILAZNE!':'+ МИМОИЛАЗНЕ!'}</text>
    <line x1="274" y1="148" x2="440" y2="148" stroke="var(--ppt-svg-border)" stroke-width="1.4"/>
    <text x="357" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'PROJEKCIJA DUŽI':'ПРОЈЕКЦИЈА ДУЖИ'}</text>
    <text x="357" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">d² = h² + p²</text>
    <text x="357" y="228" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.2" font-weight="700" fill="var(--ppt-svg-muted)">d = 13, h = 5 ⇒ p = 12</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Mimoilazne prave ne leže u istoj ravni i nemaju presek!':'Мимоилазне праве не леже у истој равни и немају пресек!'}</text>
  `,'Tačka, prava i ravan u prostoru'),

  'g8-kocka-kvadar':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Kvadar i kocka — prostorna dijagonala D':'Квадар и коцка — просторна дијагонала D'}</text>
    <rect x="48" y="114" width="128" height="106" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="2.2"/>
    <polygon points="48,114 94,78 222,78 176,114" fill="rgba(85,40,201,0.14)" stroke="#5528c9" stroke-width="2.2"/>
    <polygon points="176,114 222,78 222,184 176,220" fill="rgba(13,110,122,0.12)" stroke="#5528c9" stroke-width="2.2"/>
    <line x1="94" y1="78" x2="94" y2="184" stroke="#5528c9" stroke-width="1.4" stroke-dasharray="4 3"/>
    <line x1="48" y1="220" x2="94" y2="184" stroke="#5528c9" stroke-width="1.4" stroke-dasharray="4 3"/>
    <line x1="94" y1="184" x2="222" y2="184" stroke="#5528c9" stroke-width="1.4" stroke-dasharray="4 3"/>
    <line x1="48" y1="220" x2="222" y2="184" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 3"/>
    <line x1="48" y1="220" x2="222" y2="78" stroke="#e11d48" stroke-width="3"/>
    <text x="112" y="238" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">a</text>
    <text x="210" y="212" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">b</text>
    <text x="230" y="138" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">c</text>
    <text x="148" y="198" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">d</text>
    <text x="128" y="142" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">D</text>
    <rect x="252" y="58" width="206" height="184" rx="14" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="355" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'KOCKA (ivica a)':'КОЦКА (ивица a)'}</text>
    <text x="355" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">P = 6a²   |   V = a³</text>
    <text x="355" y="132" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">d = a√2   |   D = a√3</text>
    <line x1="272" y1="148" x2="438" y2="148" stroke="var(--ppt-svg-border)" stroke-width="1.4"/>
    <text x="355" y="172" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'KVADAR (a, b, c)':'КВАДАР (a, b, c)'}</text>
    <text x="355" y="196" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">P = 2(ab+bc+ac) | V = abc</text>
    <text x="355" y="222" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">D = √(a² + b² + c²)</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Lep kvadar: (3, 4, 12) ⇒ D = 13   |   (2, 3, 6) ⇒ D = 7!':'Леп квадар: (3, 4, 12) ⇒ D = 13   |   (2, 3, 6) ⇒ D = 7!'}</text>
  `,'Kocka i kvadar'),

  'g8-prava-prizma':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Prava prizma: 2 podudarne baze + omotač':'Права призма: 2 подударне базе + омотач'}</text>
    <polygon points="56,216 196,216 124,180" fill="rgba(13,110,122,0.16)" stroke="#0d6e7a" stroke-width="2.2"/>
    <polygon points="56,104 196,104 124,68" fill="rgba(13,110,122,0.20)" stroke="#0d6e7a" stroke-width="2.4"/>
    <line x1="56" y1="104" x2="56" y2="216" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="196" y1="104" x2="196" y2="216" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="124" y1="68" x2="124" y2="180" stroke="#5528c9" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="126" y="96" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">B</text>
    <text x="126" y="208" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">B</text>
    <text x="208" y="164" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">H</text>
    <rect x="246" y="58" width="212" height="184" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="352" y="86" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'OPŠTE FORMULE PRIZME':'ОПШТЕ ФОРМУЛЕ ПРИЗМЕ'}</text>
    <text x="352" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">P = 2 · B + M</text>
    <text x="352" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="#5528c9">M = O<tspan dy="3" font-size="10">B</tspan><tspan dy="-3"> · H</tspan></text>
    <text x="352" y="184" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#059669">V = B · H</text>
    <text x="352" y="218" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'n-tostrana: 2n tem., 3n ivica':'n-тострана: 2n тем., 3n ивица'}</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Razvijeni omotač prave prizme je pravougaonik stranica O':'Развијени омотач праве призме је правоугаоник страница O'}<tspan dy="2.5" font-size="8.5">B</tspan><tspan dy="-2.5"> ${s==='latn'?'i':'и'} H!</tspan></text>
  `,'Prava prizma'),

  'g8-pravilna-prizma':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Pravilne prizme: n = 3, n = 4 i n = 6':'Правилне призме: n = 3, n = 4 и n = 6'}</text>
    <rect x="24" y="58" width="136" height="176" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="92" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'TROSTRANA (3)':'ТРОСТРАНА (3)'}</text>
    <polygon points="92,102 66,144 118,144" fill="rgba(85,40,201,0.18)" stroke="#5528c9" stroke-width="2"/>
    <text x="92" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">B = a²√3 / 4</text>
    <text x="92" y="200" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">M = 3 · a · H</text>
    <text x="92" y="222" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">V = B · H</text>
    <rect x="172" y="58" width="136" height="176" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="240" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'ČETVOROSTR. (4)':'ЧЕТВОРОСТР. (4)'}</text>
    <rect x="218" y="102" width="44" height="44" fill="rgba(13,110,122,0.18)" stroke="#0d6e7a" stroke-width="2"/>
    <text x="240" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">B = a²</text>
    <text x="240" y="200" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">M = 4 · a · H</text>
    <text x="240" y="222" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#e11d48">D = √(2a² + H²)</text>
    <rect x="320" y="58" width="136" height="176" rx="14" fill="rgba(5,150,105,0.09)" stroke="#059669" stroke-width="1.8"/>
    <text x="388" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'ŠESTOSTRANA (6)':'ШЕСТОСТРАНА (6)'}</text>
    <polygon points="376,102 400,102 412,123 400,144 376,144 364,123" fill="rgba(5,150,105,0.18)" stroke="#059669" stroke-width="2"/>
    <text x="388" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">B = 3a²√3 / 2</text>
    <text x="388" y="200" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">M = 6 · a · H</text>
    <text x="388" y="222" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#e11d48">d<tspan dy="2.5" font-size="8">k</tspan><tspan dy="-2.5">=a√3 | d</tspan><tspan dy="2.5" font-size="8">d</tspan><tspan dy="-2.5">=2a</tspan></text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Za svaku pravilnu prizmu važi P = 2B + n·a·H i V = B·H!':'За сваку правилну призму важи P = 2B + n·a·H и V = B·H!'}</text>
  `,'Pravilne prizme'),

  'g8-piramida-elementi':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Piramida i 3 karakteristična pravougla trougla':'Пирамида и 3 карактеристична правоугла троугла'}</text>
    <polygon points="48,220 176,220 220,178 92,178" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="2"/>
    <line x1="134" y1="74" x2="48" y2="220" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="134" y1="74" x2="176" y2="220" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="134" y1="74" x2="220" y2="178" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="134" y1="74" x2="92" y2="178" stroke="#5528c9" stroke-width="1.5" stroke-dasharray="4 3"/>
    <line x1="134" y1="74" x2="134" y2="199" stroke="#e11d48" stroke-width="2.6"/>
    <line x1="134" y1="199" x2="198" y2="199" stroke="#059669" stroke-width="2.4"/>
    <line x1="134" y1="74" x2="198" y2="199" stroke="#0d6e7a" stroke-width="2.6"/>
    <text x="122" y="150" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">H</text>
    <text x="166" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">r</text>
    <text x="174" y="144" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">h</text>
    <text x="80" y="146" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">s</text>
    <rect x="242" y="58" width="216" height="184" rx="14" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="350" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'3 PITAGORINE VEZE':'3 ПИТАГОРИНЕ ВЕЗЕ'}</text>
    <text x="350" y="112" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">1)  h² = H² + r²</text>
    <text x="350" y="140" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">2)  s² = H² + R²</text>
    <text x="350" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">3)  s² = h² + (a/2)²</text>
    <line x1="262" y1="184" x2="438" y2="184" stroke="var(--ppt-svg-border)" stroke-width="1.4"/>
    <text x="350" y="212" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">P = B + M  |  V = B·H / 3</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'H je visina piramide (za V!), a h je apotema bočne strane (za M!)':'H је висина пирамиде (за V!), а h је апотема бочне стране (за M!)'}</text>
  `,'Elementi piramide i karakteristični trouglovi'),

  'g8-cetvorostrana-piramida':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Pravilna četvorostrana piramida':'Правилна четворострана пирамида'}</text>
    <polygon points="48,220 176,220 220,178 92,178" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="2.2"/>
    <polygon points="134,76 134,199 198,199" fill="rgba(225,29,72,0.18)" stroke="#e11d48" stroke-width="2.4"/>
    <line x1="134" y1="76" x2="48" y2="220" stroke="#5528c9" stroke-width="2.2"/>
    <line x1="134" y1="76" x2="176" y2="220" stroke="#5528c9" stroke-width="2.2"/>
    <line x1="134" y1="76" x2="220" y2="178" stroke="#5528c9" stroke-width="2.2"/>
    <text x="114" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">a</text>
    <text x="122" y="148" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">H</text>
    <text x="166" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">a/2</text>
    <text x="174" y="142" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">h</text>
    <rect x="242" y="58" width="216" height="184" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="350" y="86" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">B = a²   |   M = 2 · a · h</text>
    <text x="350" y="116" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">P = a² + 2ah</text>
    <text x="350" y="146" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">V = (a² · H) / 3</text>
    <line x1="262" y1="164" x2="438" y2="164" stroke="var(--ppt-svg-border)" stroke-width="1.4"/>
    <text x="350" y="190" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">h² = H² + (a/2)²</text>
    <text x="350" y="218" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#0d6e7a">a=6, H=4 ⇒ h=5, P=96, V=48</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Za kvadrat je r = a/2 i R = a√2/2 — najčešći zadatak na Maloj maturi!':'За квадрат је r = a/2 и R = a√2/2 — најчешћи задатак на Малој матури!'}</text>
  `,'Pravilna četvorostrana piramida'),

  'g8-trostrana-sestostrana-piramida':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Pravilna trostrana i šestostrana piramida':'Правилна тространа и шестострана пирамида'}</text>
    <rect x="28" y="58" width="204" height="178" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="130" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'TROSTRANA (n = 3)':'ТРОСТРАНА (n = 3)'}</text>
    <text x="130" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">B = a²√3 / 4</text>
    <text x="130" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">M = 3 · a · h / 2</text>
    <text x="130" y="170" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#e11d48">r = a√3/6 | R = a√3/3</text>
    <text x="130" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">${s==='latn'?'Tetraedar (s=a): P = a²√3':'Тетраедар (s=a): P = a²√3'}</text>
    <rect x="248" y="58" width="204" height="178" rx="14" fill="rgba(5,150,105,0.09)" stroke="#059669" stroke-width="1.8"/>
    <text x="350" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'ŠESTOSTRANA (n = 6)':'ШЕСТОСТРАНА (n = 6)'}</text>
    <text x="350" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">B = 3a²√3 / 2</text>
    <text x="350" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">M = 3 · a · h</text>
    <text x="350" y="170" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#e11d48">R = a   |   r = a√3 / 2</text>
    <text x="350" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">V = (a²√3 · H) / 2</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Kod šestostrane je R = a ⇒ s² = H² + a² (najlakša Pitagora!)':'Код шестостране је R = a ⇒ s² = H² + a² (најлакша Питагора!)'}</text>
  `,'Trostrana i šestostrana piramida'),

  'g8-slozeni-prizma-piramida':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Složeno telo (prizma + piramida) i preseci':'Сложено тело (призма + пирамида) и пресеци'}</text>
    <rect x="64" y="146" width="112" height="78" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="2.2"/>
    <polygon points="64,146 176,146 120,76" fill="rgba(225,29,72,0.14)" stroke="#e11d48" stroke-width="2.4"/>
    <line x1="64" y1="146" x2="176" y2="146" stroke="#0d6e7a" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="120" y="128" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#e11d48">M<tspan dy="2.5" font-size="8">${s==='latn'?'pir':'пир'}</tspan></text>
    <text x="120" y="190" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#5528c9">M<tspan dy="2.5" font-size="8">${s==='latn'?'priz':'приз'}</tspan></text>
    <text x="120" y="238" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#059669">B (${s==='latn'?'dno':'дно'})</text>
    <rect x="218" y="58" width="240" height="184" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="338" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'POVRŠINA SLOŽENOG TELA':'ПОВРШИНА СЛОЖЕНОГ ТЕЛА'}</text>
    <text x="338" y="112" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">P = B + M<tspan dy="3" font-size="8.5">${s==='latn'?'priz':'приз'}</tspan><tspan dy="-3"> + M</tspan><tspan dy="3" font-size="8.5">${s==='latn'?'pir':'пир'}</tspan></text>
    <text x="338" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="#e11d48">${s==='latn'?'(spojena baza se NE računa!)':'(спојена база се НЕ рачуна!)'}</text>
    <line x1="238" y1="152" x2="438" y2="152" stroke="var(--ppt-svg-border)" stroke-width="1.4"/>
    <text x="338" y="180" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">V = V<tspan dy="3" font-size="9">${s==='latn'?'priz':'приз'}</tspan><tspan dy="-3"> + V</tspan><tspan dy="3" font-size="9">${s==='latn'?'pir':'пир'}</tspan></text>
    <text x="338" y="212" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">V<tspan dy="2.5" font-size="8.5">${s==='latn'?'priz':'приз'}</tspan><tspan dy="-2.5"> = 3 · V</tspan><tspan dy="2.5" font-size="8.5">${s==='latn'?'pir':'пир'}</tspan><tspan dy="-2.5">  |  1 dm³ = 1 l</tspan></text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Zapremine se sabiraju, a kod površine oduzmi 2× spojenu stranu!':'Запремине се сабирају, а код површине одузми 2× спојену страну!'}</text>
  `,'Složena tela od prizme i piramide'),

  'g8-priprema-pismeni-3':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'3. pismeni zadatak (8. razred) — Prizma i Piramida':'3. писмени задатак (8. разред) — Призма и Пирамида'}</text>
    <rect x="28" y="58" width="204" height="176" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="130" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'1. KOCKA, KVADAR, PRIZMA':'1. КОЦКА, КВАДАР, ПРИЗМА'}</text>
    <text x="130" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">D = √(a² + b² + c²)</text>
    <text x="130" y="144" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="#0d6e7a">P = 2B + M  |  M = O·H</text>
    <text x="130" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">V = B · H</text>
    <text x="130" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">n = 3, 4, 6 + ${s==='latn'?'presek':'пресек'}</text>
    <rect x="248" y="58" width="204" height="176" rx="14" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="350" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'2. PIRAMIDA I SLOŽENA':'2. ПИРАМИДА И СЛОЖЕНА'}</text>
    <text x="350" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">P = B + M  |  V = B·H/3</text>
    <text x="350" y="144" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="#e11d48">h² = H² + r²</text>
    <text x="350" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="#5528c9">s² = H² + R²</text>
    <text x="350" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">1 dm³ = 1 l = 1 000 cm³</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Razlikuj visinu H i apotemu h — ne zaboravi /3 kod piramide!':'Разликуј висину H и апотему h — не заборави /3 код пирамиде!'}</text>
  `,'Priprema za 3. pismeni zadatak')
};

R({
  /* ======================== 1. TAČKA, PRAVA I RAVAN U PROSTORU ======================== */
  'g8-tacka-prava-ravan':{
    richMode:true,
    svg:SVGS['g8-tacka-prava-ravan'],
    summary:'U 3D prostoru dve prave mogu biti i MIMOILAZNE (ne leže u istoj ravni), ravan je određena sa 3 nekolinearne tačke, a duž d, njena visina h i ortogonalna projekcija p čine pravougli trougao d² = h² + p²!',
    realLife:'Ivice učionice i nameštaja (pod i plafon su paralelne ravni, ivica plafona i suprotna vertikalna ivica su mimoilazne prave!), a senka pod pravim uglom je ortogonalna projekcija!',
    goals:[
      'Da navedeš 4 načina kojima je jedinstveno određena ravan u prostoru',
      'Da razlikuješ sve međusobne položaje dve prave (seku se, paralelne, mimoilazne), prave i ravni, i dve ravni',
      'Da izračunaš dužinu ortogonalne projekcije duži na ravan pomoću Pitagorine teoreme (d² = h² + p²)'
    ],
    keyIdea:'U ravni (2D) prave koje se ne seku su OBAVEZNO paralelne — ali u prostoru (3D) postoji i treća mogućnost: MIMOILAZNE prave! Za rastojanje tačke od ravni spuštamo normalu h, pa sa duži d i projekcijom p dobijamo Pitagoru!',
    formula:'Ravan: 3 nekolin. tačke   |   2 prave: ∩, ∥, mimoilazne   |   d² = h² + p²',
    keyFacts:[
      'Ravan je jednoznačno određena: 1) trima nekolinearnim tačkama; 2) pravom i tačkom van nje; 3) dvema pravama koje se seku; 4) dvema paralelnim pravama.',
      'Prava p je normalna na ravan α (p ⊥ α) ako je normalna na DVE prave te ravni koje se seku u podnožju normale.',
      'Dve ravni koje se seku imaju za presek celu PRAVU (nikada samo jednu tačku!).',
      'Ortogonalna projekcija duži d na ravan je: d (ako je paralelna ravni), 0 (tačka, ako je normalna na ravan), ili p = √(d² − h²) (ako je kosa).'
    ],
    visualTitle:'Četiri osnovne relacije u 3D prostoru',
    visualLead:'Zamisli ivice i strane kocke (učionice) da sve odmah vidiš:',
    cases:[
      {label:'Mimoilazne prave',rule:'Niti se seku, niti su paralelne — ne leže u istoj ravni!',example:'Na kocki: ivica AB (dno) i ivica CC₁ (suprotna vertikalna)!'},
      {label:'Dve ravni',rule:'Paralelne (α ∥ β), seku se po pravoj (α ∩ β = p) ili se poklapaju.',example:'Pod i plafon su paralelni; pod i zid se seku po lajsni (pravoj)!'},
      {label:'Projekcija (1 kraj u α)',rule:'A ∈ α, B na visini h ⇒ projekcija p = √(d² − h²)!',example:'d = 13 cm, h = 5 cm ⇒ p = √(169 − 25) = 12 cm'},
      {label:'Projekcija (oba van α)',rule:'Ako su A i B sa iste strane α na visinama h₁, h₂: p = √(d² − |h₂ − h₁|²)!',example:'d = 10, h₁ = 2, h₂ = 8 ⇒ Δh = 6 ⇒ p = √(100 − 36) = 8 cm'}
    ],
    strategy:[
      'Kada proveravaš položaj ivica u prostoru, UVEK zamisli ili skiciraj kocku ABCDA₁B₁C₁D₁ — odmah vidiš paralelne, normalne i mimoilazne ivice!',
      'Kod ortogonalne projekcije proveri da li je jedan kraj duži U ravni α (tada je visina h) ili su oba iznad ravni (tada koristiš razliku visina |h₂ − h₁|)!',
      'Ako su tačke A i B sa SUPROTNIH strana ravni α na rastojanjima h₁ i h₂, onda se visine SABIRAJU (h₁ + h₂) u Pitagorinom trouglu!',
      'Zapamti da je projekcija p uvek MANJA ILI JEDNAKA samoj duži d (p ≤ d)!'
    ],
    checkTip:'Brza provera: projekcija duži p NIKADA ne može biti duža od same duži d (uvek je p ≤ d)!',
    pitfall:'Učenici misle da su dve prave bez preseka uvek paralelne (zaborave mimoilazne u 3D!), ili kod projekcije pomešaju hipotenuzu d i projekciju p!',
    wrongRight:[
      {wrong:'Dve prave u prostoru koje nemaju zajedničku tačku su uvek paralelne.',right:'Mogu biti paralelne (ako leže u istoj ravni) ILI MIMOILAZNE (ako ne leže u istoj ravni)!',why:'Paralelne prave po definiciji moraju ležati u JEDNOJ ravni!'},
      {wrong:'Duž d = 10 cm ima visinu h = 6 cm, pa je projekcija √(10² + 6²).',right:'Duž d je HIPOTENUZA ⇒ projekcija je kateta p = √(10² − 6²) = 8 cm!',why:'Projekcija p je uvek kraća ili jednaka kosoj duži d!'}
    ],
    quickChecks:[
      {q:'Koliko nekolinearnih tačaka jednoznačno određuje jednu ravan?',a:'Tačno 3 nekolinearne tačke (zato tronožac nikada ne klacka!).'},
      {q:'Tačka A leži u ravni α, tačka B je na rastojanju 8 cm od α, a |AB| = 17 cm. Kolika je projekcija AB na α?',a:'p = √(17² − 8²) = √(289 − 64) = 15 cm.'}
    ],
    remember:'3 nekolinearne tačke = 1 ravan; 2 prave bez preseka = paralelne ILI mimoilazne; projekcija p = √(d² − Δh²) ≤ d!',
    examples:[
      {
        title:'Položaj ivica i strana na kocki (Osnovni)',
        statement:'Na kocki ABCDA₁B₁C₁D₁ odredi položaj: a) pravih AB i C₁D₁; b) pravih AB i CC₁; c) ravni (ABCD) i (A₁B₁C₁D₁); d) prave AA₁ i ravni (ABCD).',
        steps:[
          'a) AB ∥ CD i CD ∥ C₁D₁ ⇒ AB ∥ C₁D₁ (paralelne prave).',
          'b) AB je na donjoj osnovi, CC₁ je vertikalna i ne seče AB niti joj je paralelna ⇒ MIMOILAZNE prave!',
          'c) Donja i gornja osnova kocke su PARALELNE ravni.  d) AA₁ ⊥ (ABCD) (prava normalna na ravan).'
        ],
        answer:'a) paralelne;  b) mimoilazne;  c) paralelne ravni;  d) normalna.'
      },
      {
        title:'Ortogonalna projekcija duži čiji je jedan kraj u ravni (Srednji)',
        statement:'Kraj A duži AB dužine 13 cm leži u ravni α, a kraj B je na rastojanju 5 cm od ravni α. Izračunaj dužinu ortogonalne projekcije duži AB na ravan α.',
        steps:[
          'Spustimo normalu BB₁ ⊥ α (|BB₁| = 5 cm). Trougao △ABB₁ je pravougli sa hipotenuzom |AB| = 13 cm.',
          'Projekcija je kateta |AB₁| = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.'
        ],
        answer:'12 cm.'
      },
      {
        title:'Projekcija duži čija su oba kraja van ravni (Napredni)',
        statement:'Krajevi A i B duži dužine 10 cm nalaze se sa ISTE strane ravni α na rastojanjima 2 cm i 8 cm od nje. Izračunaj dužinu njene ortogonalne projekcije na α.',
        steps:[
          'U pravouglom trapezu ABB₁A₁ povučemo paralelu kroz A ka BB₁: dobijamo pravougli trougao sa hipotenuzom d = 10 cm i katetom Δh = 8 − 2 = 6 cm.',
          'Projekcija je p = √(10² − 6²) = √(100 − 36) = √64 = 8 cm.'
        ],
        answer:'8 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Na kocki ABCDA₁B₁C₁D₁ nabroj sve 4 ivice koje su MIMOILAZNE sa ivicom AB.',hint:'Izbaci paralelne (CD, A₁B₁, C₁D₁) i one koje seku AB (AD, BC, AA₁, BB₁)!',steps:['Ostaju tačno 4 mimoilazne ivice: CC₁, DD₁, A₁D₁ i B₁C₁.'],answer:'CC₁, DD₁, A₁D₁ i B₁C₁.'},
      {level:'basic',prompt:'Duž AB dužine 15 cm ima kraj A u ravni α, a kraj B na rastojanju 9 cm od α. Izračunaj dužinu njene ortogonalne projekcije na α.',hint:'p = √(15² − 9²)!',steps:['p = √(225 − 81) = √144 = 12 cm.'],answer:'12 cm.'},
      {level:'medium',prompt:'Ortogonalna projekcija duži AB (A ∈ α) na ravan α iznosi 15 cm, a tačka B je na rastojanju 8 cm od α. Kolika je dužina duži AB?',hint:'Sada tražimo hipotenuzu d = √(15² + 8²)!',steps:['d = √(225 + 64) = √289 = 17 cm.'],answer:'17 cm.'},
      {level:'medium',prompt:'Iz tačke M na rastojanju 12 cm od ravni α povučene su dve kose duži MA = 13 cm i MB = 20 cm. Izračunaj dužine njihovih projekcija na α.',hint:'Spusti normalu MM₁ = 12 cm i primeni Pitagoru za oba trougla!',steps:['|M₁A| = √(13² − 12²) = 5 cm;  |M₁B| = √(20² − 12²) = √256 = 16 cm.'],answer:'5 cm i 16 cm.'},
      {level:'advanced',prompt:'Krajevi duži AB dužine 25 cm leže sa ISTE strane ravni α na rastojanjima 4 cm i 11 cm. Izračunaj njenu ortogonalnu projekciju na α.',hint:'Δh = 11 − 4 = 7 cm ⇒ p = √(25² − 7²)!',steps:['p = √(625 − 49) = √576 = 24 cm.'],answer:'24 cm.'},
      {level:'advanced',prompt:'Krajevi duži AB dužine 17 cm nalaze se sa SUPROTNIH strana ravni α na rastojanjima 3 cm i 5 cm od α. Izračunaj dužinu projekcije AB na α.',hint:'Sa suprotnih strana visine se SABIRAJU: h = 3 + 5 = 8 cm!',steps:['p = √(17² − 8²) = √(289 − 64) = √225 = 15 cm.'],answer:'15 cm.'}
    ]
  },

  /* ======================== 2. KOCKA I KVADAR ======================== */
  'g8-kocka-kvadar':{
    richMode:true,
    svg:SVGS['g8-kocka-kvadar'],
    summary:'Kocka ivice a ima P = 6a², V = a³, dijagonalu strane d = a√2 i prostornu dijagonalu D = a√3; kvadar ivica a, b, c ima P = 2(ab + bc + ac), V = abc i D = √(a² + b² + c²)!',
    realLife:'Pakovanje kutija, akvarijumi (bez gornje strane — pazi na 5 strana!), merenje da li dugačka letva ili kišobran staje dijagonalno u kofer/kutiju — to je upravo prostorna dijagonala D!',
    goals:[
      'Da sigurno izračunaš površinu P, zapreminu V i prostornu dijagonalu D kocke i kvadra',
      'Da rešavaš obrnute zadatke (iz D, d, P ili V kocke nađi ivicu a, pa sve ostalo)',
      'Da primeniš formule na praktične zadatke (akvarijum bez poklopca, litri 1 dm³ = 1 l)'
    ],
    keyIdea:'Prostornu dijagonalu kvadra D dobijamo DVOSTRUKOM Pitagorom: prvo u osnovi d² = a² + b², zatim u vertikalnom pravouglom trouglu D² = d² + c² = a² + b² + c²! Za kocku (a = b = c) to daje D² = 3a² ⇒ D = a√3!',
    formula:'Kocka: P = 6a² | V = a³ | D = a√3   |   Kvadar: P = 2(ab+bc+ac) | V = abc | D = √(a²+b²+c²)',
    keyFacts:[
      'Razlikuj dijagonalu STRANE kocke d = a√2 od PROSTORNE (glavne) dijagonale kocke D = a√3!',
      'Kocka ima 12 jednakih ivica (zbir 12a), 8 temena i 6 podudarnih kvadratnih strana.',
      'Ako akvarijum ili soba NEMA poklopac (ili pod), površina je ab + 2ac + 2bc (NE 2ab)!',
      'Pretvaranje zapremine: 1 dm³ = 1 litar = 1 000 cm³;  1 m³ = 1 000 dm³ = 1 000 litara!'
    ],
    visualTitle:'Četiri ključna tipa zadataka sa kockom i kvadrom',
    visualLead:'Prvo uvek odredi ivice a, (b, c), pa tek onda P, V i D:',
    cases:[
      {label:'Kocka iz D ili d',rule:'D = a√3 ⇒ a = D/√3;  d = a√2 ⇒ a = d/√2!',example:'D = 6√3 ⇒ a = 6 cm ⇒ P = 216 cm², V = 216 cm³'},
      {label:'Kocka iz P ili V',rule:'a = √(P/6)  ili  a = ∛V!',example:'P = 150 ⇒ a² = 25 ⇒ a = 5 cm ⇒ V = 125 cm³'},
      {label:'Kvadar (D, P, V)',rule:'D = √(a² + b² + c²), P = 2(ab + bc + ac), V = abc.',example:'(3, 4, 12) ⇒ D = 13, P = 192, V = 144'},
      {label:'Razmera ivica',rule:'a : b : c = 2 : 3 : 6 ⇒ a = 2k, b = 3k, c = 6k ⇒ D = 7k!',example:'D = 14 cm ⇒ k = 2 ⇒ ivice 4, 6, 12 cm'}
    ],
    strategy:[
      'Kod kocke UVEK prvo nađi osnovnu ivicu a — čim znaš a, jednim pogledom dobijaš d, D, P i V!',
      'Zapamti lepe kvadarske četvorke: (2, 3, 6 → D=7) i (3, 4, 12 → D=13) — veoma su česte na testovima!',
      'Kod praktičnih zadataka (akvarijum, krečenje sobe, bazen) pažljivo prebroj koliko strana se računa (5 ili 4, a ne 6)!',
      'Kod zapremine u litrima prevedi sve ivice u DECIMETRE pre množenja (jer je 1 dm³ = 1 litar)!'
    ],
    checkTip:'Brza provera za kocku: prostorna dijagonala D = a√3 ≈ 1,73a je UVEK duža od dijagonale strane d = a√2 ≈ 1,41a i od ivice a!',
    pitfall:'Učenici pomešaju d = a√2 (dijagonala strane) i D = a√3 (prostorna dijagonala), ili kod akvarijuma bez poklopca izračunaju svih 6 strana!',
    wrongRight:[
      {wrong:'Prostorna dijagonala kocke ivice 5 cm je 5√2 cm.',right:'5√2 cm je dijagonala JEDNE STRANE — prostorna dijagonala je D = 5√3 cm!',why:'U kocki je D² = a² + a² + a² = 3a² ⇒ D = a√3!'},
      {wrong:'Akvarijum 5 dm × 3 dm × 4 dm (otvoren odozgo) ima površinu stakla 2(15 + 12 + 20) = 94 dm².',right:'Nema poklopca (samo 1 dno 5·3 = 15): P = 15 + 2·12 + 2·20 = 79 dm²!',why:'Gornja strana akvarijuma je otvorena!'}
    ],
    quickChecks:[
      {q:'Kolika je prostorna dijagonala kvadra ivica 2 cm, 3 cm i 6 cm?',a:'D = √(4 + 9 + 36) = √49 = 7 cm.'},
      {q:'Površina kocke je 96 cm². Kolika je njena zapremina?',a:'6a² = 96 ⇒ a² = 16 ⇒ a = 4 cm ⇒ V = 4³ = 64 cm³.'}
    ],
    remember:'Kocka: 6a², a³, d=a√2, D=a√3. Kvadar: 2(ab+bc+ac), abc, D=√(a²+b²+c²). Za litre radi u dm (1 dm³ = 1 l)!',
    examples:[
      {
        title:'Kocka iz prostorne dijagonale (Osnovni)',
        statement:'Prostorna dijagonala kocke iznosi D = 6√3 cm. Izračunaj ivicu a, dijagonalu strane d, površinu P i zapreminu V kocke.',
        steps:[
          'Iz D = a√3 = 6√3 odmah dobijamo a = 6 cm.',
          'Dijagonala strane: d = 6√2 cm.',
          'P = 6 · 6² = 216 cm²;  V = 6³ = 216 cm³.'
        ],
        answer:'a = 6 cm,  d = 6√2 cm,  P = 216 cm²,  V = 216 cm³.'
      },
      {
        title:'Kvadar — prostorna dijagonala, P i V (Srednji)',
        statement:'Ivice kvadra su a = 3 cm, b = 4 cm i c = 12 cm. Izračunaj prostornu dijagonalu D, površinu P i zapreminu V kvadra.',
        steps:[
          'D = √(3² + 4² + 12²) = √(9 + 16 + 144) = √169 = 13 cm.',
          'P = 2(3·4 + 4·12 + 3·12) = 2(12 + 48 + 36) = 2 · 96 = 192 cm².',
          'V = 3 · 4 · 12 = 144 cm³.'
        ],
        answer:'D = 13 cm,  P = 192 cm²,  V = 144 cm³.'
      },
      {
        title:'Kvadar sa razmerom ivica i akvarijum (Napredni)',
        statement:'a) Ivice kvadra su u razmeri 2 : 3 : 6, a prostorna dijagonala je 14 cm. Izračunaj zapreminu V.  b) Koliko litara vode staje u akvarijum 60 cm × 40 cm × 50 cm?',
        steps:[
          'a) a = 2k, b = 3k, c = 6k ⇒ D = √(4k² + 9k² + 36k²) = 7k = 14 ⇒ k = 2 ⇒ ivice 4, 6, 12 cm.',
          'a) V = 4 · 6 · 12 = 288 cm³.',
          'b) Prevedemo u dm: 6 dm × 4 dm × 5 dm ⇒ V = 6 · 4 · 5 = 120 dm³ = 120 litara.'
        ],
        answer:'a) V = 288 cm³;  b) 120 litara.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj P, V, d i D kocke čija je ivica a = 5 cm.',hint:'P = 6a², V = a³, d = a√2, D = a√3.',steps:['P = 150 cm², V = 125 cm³, d = 5√2 cm, D = 5√3 cm.'],answer:'P = 150 cm², V = 125 cm³, d = 5√2 cm, D = 5√3 cm.'},
      {level:'basic',prompt:'Ivice kvadra su 2 cm, 3 cm i 6 cm. Izračunaj D, P i V.',hint:'D = √(4 + 9 + 36) = 7 cm!',steps:['D = 7 cm, P = 2(6+18+12) = 72 cm², V = 36 cm³.'],answer:'D = 7 cm,  P = 72 cm²,  V = 36 cm³.'},
      {level:'medium',prompt:'Dijagonala strane kocke iznosi d = 8√2 cm. Izračunaj površinu P i zapreminu V kocke.',hint:'d = a√2 ⇒ a = 8 cm!',steps:['a = 8 cm ⇒ P = 6 · 64 = 384 cm², V = 8³ = 512 cm³.'],answer:'P = 384 cm²,  V = 512 cm³.'},
      {level:'medium',prompt:'Zapremina kocke je 27 cm³. Izračunaj zbir svih njenih ivica i prostornu dijagonalu D.',hint:'a³ = 27 ⇒ a = 3 cm; kocka ima 12 ivica!',steps:['a = 3 cm ⇒ zbir ivica = 12 · 3 = 36 cm; D = 3√3 cm.'],answer:'36 cm;  D = 3√3 cm.'},
      {level:'advanced',prompt:'Otvoreni akvarijum oblika kvadra ima dimenzije 8 dm × 4 dm × 5 dm. Izračunaj površinu stakla (bez poklopca) i zapreminu u litrima.',hint:'P = ab + 2ac + 2bc (samo 1 dno)!',steps:['P = 32 + 80 + 40 = 152 dm²;  V = 8 · 4 · 5 = 160 litara.'],answer:'P = 152 dm²,  V = 160 l.'},
      {level:'advanced',prompt:'Prostorna dijagonala kvadra je D = 11 cm, a dve njegove ivice su a = 6 cm i b = 6 cm. Izračunaj treću ivicu c i zapreminu V.',hint:'c² = D² − a² − b² = 121 − 36 − 36 = 49!',steps:['c = √49 = 7 cm ⇒ V = 6 · 6 · 7 = 252 cm³.'],answer:'c = 7 cm,  V = 252 cm³.'}
    ]
  },

  /* ======================== 3. PRAVA PRIZMA ======================== */
  'g8-prava-prizma':{
    richMode:true,
    svg:SVGS['g8-prava-prizma'],
    summary:'Svaka prava prizma ima dve podudarne osnove površine B i bočne strane koje su pravougaonici visine H — zato uvek važi P = 2B + M, M = O_B · H i V = B · H!',
    realLife:'Toblerone čokoladica (trostrana prizma), kutije za mleko i lekove, bazen sa kosim dnom i šestougaona olovka — za sve njih važe iste tri opšte formule!',
    goals:[
      'Da odrediš broj temena (2n), ivica (3n) i strana (n + 2) za svaku n-tostranu prizmu',
      'Da izračunaš B, O_B, M = O_B · H, P = 2B + M i V = B · H kada je osnova pravougli trougao, romb ili trapez',
      'Da rešiš obrnute zadatke (iz zapremine V ili omotača M nađeš visinu H prizme)'
    ],
    keyIdea:'Kod prave prizme SVE počinje od njene OSNOVE (baze): nacrtaj 2D osnovu sa strane, izračunaj njenu površinu B i njen obim O_B (po potrebi Pitagorom!), a onda samo uvrsti u M = O_B · H, P = 2B + M i V = B · H!',
    formula:'P = 2B + M   |   M = O_B · H   |   V = B · H   |   Temena = 2n, Ivice = 3n, Strane = n + 2',
    keyFacts:[
      'U pravoj prizmi bočne ivice su NORMALNE na ravan osnove i sve su jednake visini H!',
      'Kada razvijemo omotač prave prizme u ravan, dobijamo JEDAN veliki pravougaonik širine O_B (obim osnove) i visine H.',
      'Kod prizme čija je osnova pravougli trougao (a, b, c): B = (a · b)/2, O_B = a + b + c (prvo nađi hipotenuzu c Pitagorom!).',
      'Kod prizme čija je osnova romb (dijagonale d₁, d₂): B = (d₁ · d₂)/2, a stranicu a nađi iz a² = (d₁/2)² + (d₂/2)²!'
    ],
    visualTitle:'Četiri najčešće osnove prave prizme',
    visualLead:'Prvo izračunaj B i O_B u ravni osnove:',
    cases:[
      {label:'Pravougli trougao',rule:'c = √(a² + b²), B = ab/2, O_B = a + b + c.',example:'Katete 6 i 8, H = 12 ⇒ c = 10, B = 24, M = 288, P = 336, V = 288'},
      {label:'Romb u osnovi',rule:'B = d₁d₂/2, a = √((d₁/2)² + (d₂/2)²), O_B = 4a.',example:'d₁=12, d₂=16, H=10 ⇒ a=10, B=96, M=400, P=592, V=960'},
      {label:'Jednakokraki trapez',rule:'B = (a + b)h/2, krak k Pitagorom, O_B = a + b + 2k.',example:'a=10, b=4, h=4 ⇒ k=5, B=28, O_B=24'},
      {label:'Obrnuti zadatak',rule:'H = V / B  ili  H = M / O_B!',example:'V = 360 cm³, B = 24 cm² ⇒ H = 360 : 24 = 15 cm'}
    ],
    strategy:[
      'Uvek na levoj strani sveske nacrtaj 2D OSNOVU (npr. pravougli trougao ili romb) i izračunaj samo B i O_B!',
      'Tek kada imaš B i O_B, na desnoj strani izračunaj M = O_B · H, P = 2B + M (pazi na DVOJKU ispred B!) i V = B · H!',
      'Ako je u zadatku dat broj ivica (npr. 18 ivica), odmah podeli sa 3 da saznaš n (18 : 3 = 6 ⇒ šestostrana prizma)!',
      'Proveri merne jedinice: B, M, P su u cm², a V u cm³!'
    ],
    checkTip:'Najlakša provera: kod P = 2B + M uvek proveri da li si pomnožio B sa 2 (prizma ima i DONJU i GORNJU osnovu)!',
    pitfall:'Učenici kod P zaborave faktor 2 (napišu B + M umesto 2B + M — to je za piramidu!), ili u obim osnove zaborave hipotenuzu c!',
    wrongRight:[
      {wrong:'Za prizmu sa B = 24 cm² i M = 288 cm² površina je P = 24 + 288 = 312 cm².',right:'Prizma ima DVE osnove ⇒ P = 2 · 24 + 288 = 336 cm²!',why:'B + M je formula za piramidu (1 baza), a prizma uvek ima 2 baze!'},
      {wrong:'Osnova prizme je romb dijagonala 12 i 16, pa je O_B = 2(12 + 16) = 56.',right:'Stranica romba je a = √(6² + 8²) = 10 ⇒ O_B = 4 · 10 = 40 cm!',why:'Dijagonale NISU stranice romba!'}
    ],
    quickChecks:[
      {q:'Koliko temena, ivica i strana ima petostrana prizma (n = 5)?',a:'10 temena (2·5), 15 ivica (3·5) i 7 strana (5 + 2).'},
      {q:'Osnova prave prizme ima površinu B = 30 cm², a zapremina je V = 270 cm³. Kolika je visina H?',a:'H = V / B = 270 / 30 = 9 cm.'}
    ],
    remember:'Prvo 2D osnova (B i O_B) → zatim M = O_B · H, P = 2B + M (DVE baze!), V = B · H!',
    examples:[
      {
        title:'Prava prizma sa pravouglim trouglom u osnovi (Osnovni)',
        statement:'Osnova prave prizme je pravougli trougao sa katetama 6 cm i 8 cm, a visina prizme je H = 12 cm. Izračunaj površinu P i zapreminu V prizme.',
        steps:[
          'U osnovi: c = √(6² + 8²) = 10 cm;  B = (6 · 8)/2 = 24 cm²;  O_B = 6 + 8 + 10 = 24 cm.',
          'Omotač: M = O_B · H = 24 · 12 = 288 cm².',
          'P = 2 · 24 + 288 = 336 cm²;  V = 24 · 12 = 288 cm³.'
        ],
        answer:'P = 336 cm²,  V = 288 cm³.'
      },
      {
        title:'Prava prizma čija je osnova romb (Srednji)',
        statement:'Osnova prave prizme je romb sa dijagonalama d₁ = 12 cm i d₂ = 16 cm, a visina prizme je H = 10 cm. Izračunaj P i V.',
        steps:[
          'U rombu: B = (12 · 16)/2 = 96 cm²;  a = √(6² + 8²) = 10 cm ⇒ O_B = 40 cm.',
          'M = 40 · 10 = 400 cm² ⇒ P = 2 · 96 + 400 = 592 cm².',
          'V = 96 · 10 = 960 cm³.'
        ],
        answer:'P = 592 cm²,  V = 960 cm³.'
      },
      {
        title:'Obrnuti zadatak sa omotačem i bazom (Napredni)',
        statement:'Osnova prave prizme je jednakokraki trougao osnovice 12 cm i kraka 10 cm. Ako je površina omotača M = 320 cm², izračunaj visinu H, površinu P i zapreminu V prizme.',
        steps:[
          'U osnovi: O_B = 12 + 10 + 10 = 32 cm; visina trougla h_a = √(10² − 6²) = 8 cm ⇒ B = (12 · 8)/2 = 48 cm².',
          'Iz M = O_B · H ⇒ 320 = 32 · H ⇒ H = 10 cm.',
          'P = 2 · 48 + 320 = 416 cm²;  V = 48 · 10 = 480 cm³.'
        ],
        answer:'H = 10 cm,  P = 416 cm²,  V = 480 cm³.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Prava prizma ima ukupno 24 ivice. Koliko ima temena i koliko strana?',hint:'3n = 24 ⇒ n = 8 (osmostrana)!',steps:['n = 8 ⇒ temena 2n = 16, strana n + 2 = 10.'],answer:'16 temena i 10 strana.'},
      {level:'basic',prompt:'Osnova prave prizme je pravougli trougao kateta 5 cm i 12 cm, a visina prizme H = 10 cm. Izračunaj P i V.',hint:'c = 13 cm, B = 30 cm², O_B = 30 cm!',steps:['M = 300 cm² ⇒ P = 60 + 300 = 360 cm²;  V = 300 cm³.'],answer:'P = 360 cm²,  V = 300 cm³.'},
      {level:'medium',prompt:'Osnova prave prizme je romb dijagonala 10 cm i 24 cm, a visina H = 8 cm. Izračunaj P i V.',hint:'a = √(5² + 12²) = 13 cm, B = 120 cm², O_B = 52 cm!',steps:['M = 52 · 8 = 416 cm² ⇒ P = 240 + 416 = 656 cm²;  V = 120 · 8 = 960 cm³.'],answer:'P = 656 cm²,  V = 960 cm³.'},
      {level:'medium',prompt:'Zapremina prave prizme sa pravouglim trouglom u osnovi (katete 9 cm i 12 cm) iznosi 540 cm³. Izračunaj visinu H i površinu P.',hint:'B = 54 cm² ⇒ H = 540 / 54 = 10 cm; c = 15 cm!',steps:['H = 10 cm, O_B = 36 cm, M = 360 cm² ⇒ P = 108 + 360 = 468 cm².'],answer:'H = 10 cm,  P = 468 cm².'},
      {level:'advanced',prompt:'Osnova prave prizme je jednakokraki trapez osnovica 14 cm i 6 cm i visine 3 cm. Ako je visina prizme H = 10 cm, izračunaj P i V.',hint:'(14 − 6)/2 = 4 cm ⇒ krak k = √(4² + 3²) = 5 cm!',steps:['B = ((14+6)/2)·3 = 30 cm²;  O_B = 14 + 6 + 10 = 30 cm;  M = 300 cm².','P = 60 + 300 = 360 cm²;  V = 300 cm³.'],answer:'P = 360 cm²,  V = 300 cm³.'},
      {level:'advanced',prompt:'Najveća bočna strana prave prizme sa pravouglim trouglom u osnovi (katete 6 cm i 8 cm) je KVADRAT. Izračunaj zapreminu V prizme.',hint:'Najveća bočna strana stoji nad hipotenuzom c = 10 cm — ako je kvadrat, onda je H = c = 10 cm!',steps:['c = 10 cm ⇒ H = 10 cm;  B = 24 cm² ⇒ V = 24 · 10 = 240 cm³.'],answer:'V = 240 cm³.'}
    ]
  },

  /* ======================== 4. PRAVILNA PRIZMA (n = 3, 4, 6) ======================== */
  'g8-pravilna-prizma':{
    richMode:true,
    svg:SVGS['g8-pravilna-prizma'],
    summary:'Pravilna prizma je prava prizma čija je osnova pravilan mnogougao (n = 3 jednakostranični trougao, n = 4 kvadrat, n = 6 pravilan šestougao) — sve njene bočne strane su podudarni pravougaonici!',
    realLife:'Šestostrane matice i šrafovi, betonski stubovi kvadratnog preseka, optičke prizme za razlaganje bele svetlosti u dugu — sve su to pravilne prizme!',
    goals:[
      'Da tačno računaš B, M, P i V pravilne trostrane, četvorostrane i šestostrane prizme',
      'Da računaš prostorne dijagonale pravilne četvorostrane (D = √(2a² + H²)) i šestostrane prizme (D_d = √(4a² + H²))',
      'Da rešavaš obrnute zadatke kada su zadati P, V, M ili dijagonala bočne strane'
    ],
    keyIdea:'Pravilna prizma zahteva samo da znaš formule baze iz 7. razreda: za n = 3 je B = a²√3/4, za n = 4 je B = a², za n = 6 je B = 3a²√3/2! Omotač je uvek M = n · a · H, a zapremina V = B · H!',
    formula:'n=3: B = a²√3/4   |   n=4: B = a²   |   n=6: B = 3a²√3/2   |   P = 2B + n·a·H   |   V = B·H',
    keyFacts:[
      'U pravilnoj trostranoj prizmi: 2B = (a²√3)/2 (dvojka skrati četvorku!), M = 3aH.',
      'U pravilnoj četvorostranoj prizmi (kvadratna osnova, visina H ≠ a): P = 2a² + 4aH, V = a²H, dijagonala osnove d = a√2, prostorna D = √(2a² + H²).',
      'U pravilnoj šestostranoj prizmi: 2B = 3a²√3 (dvojka skrati dvojku!), M = 6aH, najduža dijagonala osnove d_d = 2a, kraća d_k = a√3.',
      'Najduža prostorna dijagonala šestostrane prizme zadovoljava D_d² = (2a)² + H² = 4a² + H², a kraća D_k² = 3a² + H²!'
    ],
    visualTitle:'Tri pravilne prizme na jednom mestu',
    visualLead:'Poredi osnovu, omotač i zapreminu za n = 3, 4 i 6:',
    cases:[
      {label:'Trostrana (n = 3)',rule:'B = a²√3/4, M = 3aH, P = a²√3/2 + 3aH.',example:'a = 4, H = 10 ⇒ B = 4√3, P = 8√3 + 120, V = 40√3'},
      {label:'Četvorostrana (n = 4)',rule:'B = a², M = 4aH, P = 2a² + 4aH, V = a²H.',example:'a = 6, H = 8 ⇒ B = 36, M = 192, P = 264, V = 288'},
      {label:'Šestostrana (n = 6)',rule:'B = 3a²√3/2, M = 6aH, P = 3a²√3 + 6aH.',example:'a = 4, H = 6 ⇒ B = 24√3, P = 48√3 + 144, V = 144√3'},
      {label:'Dijagonale šestostrane',rule:'Duža D_d = √((2a)² + H²); kraća D_k = √((a√3)² + H²)!',example:'a = 4, H = 6 ⇒ 2a = 8 ⇒ D_d = √(64 + 36) = 10 cm!'}
    ],
    strategy:[
      'Kod n = 3 i n = 6 UVEK ostavi tačan zapis sa √3 (npr. P = 8√3 + 120 cm² — ne sabiraj 8√3 i 120 u 128√3!!).',
      'Kada zadatak za n = 6 daje najdužu dijagonalu prizme D_d i osnovnu ivicu a, odmah koristi d_d = 2a da Pitagorom nađeš H!',
      'Kod obrnutih zadataka iz V za n = 3 ili n = 6 podeli obe strane sa √3 — koren odmah nestane!',
      'Proveri da li je bočna strana kvadrat (tada je H = a!).'
    ],
    checkTip:'Pazi na čuvenu zamku: 8√3 + 120 SE NE SABIRA u 128√3! Ostavi kao 8√3 + 120 (ili 8(√3 + 15))!',
    pitfall:'Najčešće greške: sabiranje racionalnog i iracionalnog člana (8√3 + 120 = 128√3 pogrešno!) i mešanje duže dijagonale šestougla 2a sa kraćom a√3!',
    wrongRight:[
      {wrong:'Za trostranu prizmu (a = 4, H = 10): P = 8√3 + 120 = 128√3 cm².',right:'8√3 i 120 nisu slični sabirci — tačna površina je P = (8√3 + 120) cm²!',why:'8√3 ≈ 13,86, pa je 8√3 + 120 ≈ 133,86 (dok je 128√3 ≈ 221,7)!'},
      {wrong:'Za šestostranu prizmu B = 6 · (a²√3)/2 = 3a²√3.',right:'Jedan trougao je (a²√3)/4 ⇒ šest trouglova daje B = (3a²√3)/2 (a tek 2B = 3a²√3)!',why:'6/4 skraćeno je 3/2, ne 3!'}
    ],
    quickChecks:[
      {q:'Izračunaj zapreminu pravilne četvorostrane prizme za a = 5 cm i H = 8 cm.',a:'V = 5² · 8 = 200 cm³.'},
      {q:'Kolika je najduža dijagonala pravilne šestostrane prizme sa a = 4 cm i H = 6 cm?',a:'d_d = 2a = 8 cm ⇒ D_d = √(8² + 6²) = 10 cm.'}
    ],
    remember:'n=3: a²√3/4; n=4: a²; n=6: 3a²√3/2. Ne sabiraj broj i broj·√3! Za šestougao d_d = 2a, d_k = a√3!',
    examples:[
      {
        title:'Pravilna trostrana prizma (Osnovni)',
        statement:'Izračunaj površinu P i zapreminu V pravilne trostrane prizme čija je osnovna ivica a = 4 cm, a visina H = 10 cm.',
        steps:[
          'B = (4² · √3) / 4 = 4√3 cm² ⇒ 2B = 8√3 cm².',
          'M = 3 · 4 · 10 = 120 cm² ⇒ P = (8√3 + 120) cm².',
          'V = B · H = 4√3 · 10 = 40√3 cm³.'
        ],
        answer:'P = (8√3 + 120) cm²,  V = 40√3 cm³.'
      },
      {
        title:'Pravilna četvorostrana prizma i dijagonala (Srednji)',
        statement:'Pravilna četvorostrana prizma ima osnovnu ivicu a = 6 cm i dijagonalu bočne strane d_b = 10 cm. Izračunaj visinu H, površinu P i zapreminu V.',
        steps:[
          'Bočna strana je pravougaonik stranica a = 6 i H sa dijagonalom 10 ⇒ H = √(10² − 6²) = 8 cm.',
          'B = 6² = 36 cm²;  M = 4 · 6 · 8 = 192 cm² ⇒ P = 2 · 36 + 192 = 264 cm².',
          'V = 36 · 8 = 288 cm³.'
        ],
        answer:'H = 8 cm,  P = 264 cm²,  V = 288 cm³.'
      },
      {
        title:'Pravilna šestostrana prizma i najduža dijagonala (Napredni)',
        statement:'Pravilna šestostrana prizma ima osnovnu ivicu a = 4 cm i najdužu prostornu dijagonalu D = 10 cm. Izračunaj visinu H, površinu P i zapreminu V.',
        steps:[
          'Najduža dijagonala šestougla u osnovi je d_d = 2a = 8 cm.',
          'Iz D² = d_d² + H² ⇒ 100 = 64 + H² ⇒ H² = 36 ⇒ H = 6 cm.',
          'B = (3 · 16 · √3)/2 = 24√3 cm²;  M = 6 · 4 · 6 = 144 cm².',
          'P = (48√3 + 144) cm²;  V = 24√3 · 6 = 144√3 cm³.'
        ],
        answer:'H = 6 cm,  P = (48√3 + 144) cm²,  V = 144√3 cm³.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj P i V pravilne četvorostrane prizme sa a = 5 cm i H = 10 cm.',hint:'B = 25, M = 4 · 5 · 10 = 200!',steps:['P = 50 + 200 = 250 cm²;  V = 250 cm³.'],answer:'P = 250 cm²,  V = 250 cm³.'},
      {level:'basic',prompt:'Izračunaj P i V pravilne trostrane prizme čija je osnovna ivica a = 6 cm i visina H = 8 cm.',hint:'B = 9√3, M = 3 · 6 · 8 = 144!',steps:['P = (18√3 + 144) cm²;  V = 72√3 cm³.'],answer:'P = (18√3 + 144) cm²,  V = 72√3 cm³.'},
      {level:'medium',prompt:'Zapremina pravilne trostrane prizme visine H = 10 cm iznosi V = 90√3 cm³. Izračunaj osnovnu ivicu a i omotač M.',hint:'B = V / H = 9√3 ⇒ a²√3/4 = 9√3 ⇒ a² = 36!',steps:['a = 6 cm ⇒ M = 3 · 6 · 10 = 180 cm².'],answer:'a = 6 cm,  M = 180 cm².'},
      {level:'medium',prompt:'Pravilna četvorostrana prizma ima omotač M = 160 cm² i visinu H = 8 cm. Izračunaj a, P i V.',hint:'4a · 8 = 160 ⇒ 32a = 160 ⇒ a = 5 cm!',steps:['a = 5 cm ⇒ B = 25 cm² ⇒ P = 50 + 160 = 210 cm²;  V = 200 cm³.'],answer:'a = 5 cm,  P = 210 cm²,  V = 200 cm³.'},
      {level:'advanced',prompt:'Izračunaj P i V pravilne šestostrane prizme sa a = 6 cm i H = 10 cm.',hint:'B = (3 · 36 · √3)/2 = 54√3, M = 6 · 6 · 10 = 360!',steps:['P = (108√3 + 360) cm²;  V = 540√3 cm³.'],answer:'P = (108√3 + 360) cm²,  V = 540√3 cm³.'},
      {level:'advanced',prompt:'Najduža dijagonala pravilne šestostrane prizme je D = 13 cm, a visina prizme je H = 5 cm. Izračunaj osnovnu ivicu a i zapreminu V.',hint:'d_d = √(13² − 5²) = 12 cm ⇒ 2a = 12 ⇒ a = 6 cm!',steps:['a = 6 cm ⇒ B = 54√3 cm² ⇒ V = 54√3 · 5 = 270√3 cm³.'],answer:'a = 6 cm,  V = 270√3 cm³.'}
    ]
  },

  /* ======================== 5. PIRAMIDA — ELEMENTI I KARAKTERISTIČNI TROUGLOVI ======================== */
  'g8-piramida-elementi':{
    richMode:true,
    svg:SVGS['g8-piramida-elementi'],
    summary:'Piramida ima JEDNU osnovu B i bočne strane koje su trouglovi sa zajedničkim vrhom — zato važi P = B + M i V = (B · H)/3, a visinu H, apotemu h i bočnu ivicu s povezuju 3 pravougla trougla!',
    realLife:'Egipatske piramide u Gizi, staklena piramida ispred Luvra u Parizu, krovovi kula i šatori — svi su zasnovani na geometriji piramide!',
    goals:[
      'Da razlikuješ sve elemente piramide: osnovna ivica a, bočna ivica s, visina piramide H i apotema h',
      'Da prepoznaš i nacrtaš sva 3 karakteristična pravougla trougla (H-r-h, H-R-s, h-a/2-s)',
      'Da sigurno primenjuješ opšte formule P = B + M i V = (B · H) / 3'
    ],
    keyIdea:'Najvažnija razlika u celoj stereometriji: H je VISINA PIRAMIDE (pada iz vrha normalno na centar osnove i ide u V = B·H/3!), dok je h APOTEMA (visina bočnog trougla i ide u omotač M = n·a·h/2!).',
    formula:'P = B + M   |   V = (B · H) / 3   |   h² = H² + r²   |   s² = H² + R²   |   s² = h² + (a/2)²',
    keyFacts:[
      'n-tostrana piramida ima: n + 1 temena, 2n ivica (n osnovnih + n bočnih) i n + 1 strana (1 osnova + n bočnih trouglova).',
      'Piramida ima SAMO JEDNU bazu (zato P = B + M, nikad 2B + M!), a zapremina je tačno TREĆINA zapremine prizme iste baze i visine!',
      'Kod pravilne piramide uvek važi: H < h < s (bočna ivica s je NAJDUŽA, a visina piramide H je NAJKRAĆA od te tri duži!).',
      'Mreža pravilne piramide sastoji se od 1 pravilnog n-ugla i n podudarnih jednakokrakih trouglova (osnovice a, kraka s, visine h).'
    ],
    visualTitle:'Tri karakteristična pravougla trougla piramide',
    visualLead:'Izaberi trougao koji povezuje ono što ZNAŠ sa onim što TRAŽIŠ:',
    cases:[
      {label:'Trougao 1: (H, r, h)',rule:'Povezuje visinu H, upisani poluprečnik r i apotemu h: h² = H² + r²!',example:'H = 4, r = 3 ⇒ h = 5 cm (najčešći trougao!)'},
      {label:'Trougao 2: (H, R, s)',rule:'Povezuje visinu H, opisani poluprečnik R i bočnu ivicu s: s² = H² + R²!',example:'H = 12, R = 5 ⇒ s = 13 cm'},
      {label:'Trougao 3: (h, a/2, s)',rule:'U samoj bočnoj strani: s² = h² + (a/2)²!',example:'a = 12 (a/2 = 6), h = 8 ⇒ s = 10 cm'},
      {label:'Elementi n-tostrane',rule:'Temena: n + 1; ivice: 2n; strane: n + 1.',example:'Šestostrana (n=6): 7 temena, 12 ivica, 7 strana'}
    ],
    strategy:[
      'Pre svakog računa zapiši mali kontrolni redosled: H < h < s — ako ti u računu ispadne H > h, odmah znaš da si pogrešno postavio hipotenuzu!',
      'Za površinu omotača M uvek ti treba apotema h; za zapreminu V uvek ti treba visina piramide H!',
      'Kod 3. trougla (bočna strana) nikad ne zaboravi da podeliš a sa 2: kateta je a/2, a ne celo a!',
      'Kod zapremine V = (B · H) / 3 uvek prvo skrati B ili H sa 3 ako je neki od njih deljiv sa 3!'
    ],
    checkTip:'Zlatna provera piramide: u svakoj pravilnoj piramidi mora važiti H < h < s i V = (B · H) / 3 (ne zaboravi deljenje sa 3)!',
    pitfall:'Učenici u formulu za zapreminu ubace apotemu h umesto visine H, ili zaborave da podele sa 3 (izračunaju B · H kao za prizmu)!',
    wrongRight:[
      {wrong:'Piramida ima B = 36 cm² i H = 4 cm ⇒ V = 36 · 4 = 144 cm³.',right:'Zapremina piramide se DELI SA 3: V = (36 · 4) / 3 = 48 cm³!',why:'U prizmu iste osnove i visine staju tačno 3 takve piramide!'},
      {wrong:'Ako je h = 5 cm i r = 3 cm, onda je H = √(5² + 3²).',right:'h je HIPOTENUZA ⇒ H = √(h² − r²) = √(25 − 9) = 4 cm!',why:'Visina H je uvek kraća od apoteme h (H < h < s)!'}
    ],
    quickChecks:[
      {q:'Koliko ivica ima četvorostrana, a koliko šestostrana piramida?',a:'Četvorostrana 2·4 = 8 ivica; šestostrana 2·6 = 12 ivica.'},
      {q:'Ako je B = 45 cm² i H = 8 cm, kolika je zapremina piramide?',a:'V = (45 · 8) / 3 = 15 · 8 = 120 cm³.'}
    ],
    remember:'P = B + M (1 baza!), V = B·H/3 (deli sa 3!), i uvek važi H < h < s kroz 3 Pitagorina trougla!',
    examples:[
      {
        title:'Broj elemenata i opšta zapremina piramide (Osnovni)',
        statement:'a) Piramida ima 14 ivica. Koja je to piramida i koliko ima temena i strana?  b) Piramida ima osnovu površine B = 48 cm² i visinu H = 7 cm. Izračunaj V.',
        steps:[
          'a) 2n = 14 ⇒ n = 7 (sedmostrana piramida); temena = 7 + 1 = 8; strana = 7 + 1 = 8.',
          'b) V = (B · H) / 3 = (48 · 7) / 3 = 16 · 7 = 112 cm³.'
        ],
        answer:'a) Sedmostrana, 8 temena, 8 strana;  b) V = 112 cm³.'
      },
      {
        title:'Primena sva tri karakteristična trougla (Srednji)',
        statement:'Kod pravilne piramide osnovna ivica je a = 12 cm, visina H = 8 cm, a upisani poluprečnik osnove r = 6 cm. Izračunaj apotemu h i bočnu ivicu s.',
        steps:[
          'Iz 1. trougla (H, r, h): h = √(8² + 6²) = √(64 + 36) = √100 = 10 cm.',
          'Iz 3. trougla (h, a/2, s): a/2 = 6 cm ⇒ s = √(10² + 6²) = √136 = 2√34 cm.',
          'Provera redosleda: H = 8 < h = 10 < s ≈ 11,66 ✓!'
        ],
        answer:'h = 10 cm,  s = 2√34 cm.'
      },
      {
        title:'Obrnuti zadatak — iz s i a do h (Napredni)',
        statement:'Bočna strana pravilne piramide je jednakokraki trougao osnovice a = 16 cm i kraka s = 17 cm. Izračunaj apotemu h i površinu JEDNE bočne strane.',
        steps:[
          'U 3. trouglu (h, a/2, s): a/2 = 8 cm, hipotenuza s = 17 cm.',
          'h = √(17² − 8²) = √(289 − 64) = √225 = 15 cm.',
          'Površina jedne bočne strane: P₁ = (a · h) / 2 = (16 · 15) / 2 = 120 cm².'
        ],
        answer:'h = 15 cm,  P₁ = 120 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Piramida ima 9 temena. Koliko ima osnovnih ivica, a koliko ukupno ivica?',hint:'n + 1 = 9 ⇒ n = 8!',steps:['Osnovnih ivica n = 8; ukupno 2n = 16 ivica.'],answer:'8 osnovnih, 16 ukupno ivica.'},
      {level:'basic',prompt:'Izračunaj zapreminu piramide ako je B = 60 cm² i H = 11 cm.',hint:'V = (60 · 11) / 3!',steps:['V = 20 · 11 = 220 cm³.'],answer:'V = 220 cm³.'},
      {level:'medium',prompt:'Zapremina piramide je V = 160 cm³, a njena visina H = 12 cm. Izračunaj površinu osnove B.',hint:'B = (3 · V) / H!',steps:['B = (3 · 160) / 12 = 480 / 12 = 40 cm².'],answer:'B = 40 cm².'},
      {level:'medium',prompt:'U pravilnoj piramidi je H = 12 cm i upisani poluprečnik r = 5 cm. Izračunaj apotemu h.',hint:'h = √(12² + 5²)!',steps:['h = √169 = 13 cm.'],answer:'h = 13 cm.'},
      {level:'advanced',prompt:'Bočna ivica pravilne piramide je s = 13 cm, a osnovna ivica a = 10 cm. Izračunaj apotemu h i površinu jedne bočne strane.',hint:'a/2 = 5 cm ⇒ h = √(13² − 5²) = 12 cm!',steps:['h = 12 cm ⇒ P₁ = (10 · 12)/2 = 60 cm².'],answer:'h = 12 cm,  P₁ = 60 cm².'},
      {level:'advanced',prompt:'Pravilna piramida ima opisan poluprečnik osnove R = 6 cm i bočnu ivicu s = 10 cm. Izračunaj visinu piramide H.',hint:'Iz 2. trougla (H, R, s): H = √(s² − R²)!',steps:['H = √(100 − 36) = √64 = 8 cm.'],answer:'H = 8 cm.'}
    ]
  },

  /* ======================== 6. PRAVILNA ČETVOROSTRANA PIRAMIDA ======================== */
  'g8-cetvorostrana-piramida':{
    richMode:true,
    svg:SVGS['g8-cetvorostrana-piramida'],
    summary:'Pravilna četvorostrana piramida ima kvadrat u osnovi (B = a², r = a/2, R = a√2/2): njene formule su M = 2ah, P = a² + 2ah, V = (a² · H)/3 i ključna Pitagora h² = H² + (a/2)²!',
    realLife:'Keopsova piramida u Egiptu (a ≈ 230 m, H ≈ 146 m) je najpoznatija pravilna četvorostrana piramida na svetu — i najčešći geometrijski zadatak na završnom ispitu (Maloj maturi)!',
    goals:[
      'Da iz a i H (ili a i h) izračunaš sve elemente, površinu P i zapreminu V pravilne četvorostrane piramide',
      'Da rešiš obrnute zadatke kada su zadati P i a, ili V i H, ili M i a',
      'Da koristiš dijagonalni presek (trougao osnovice d = a√2 i visine H) i bočnu ivicu s'
    ],
    keyIdea:'Kod četvorostrane piramide SVE se vrti oko pravouglog trougla sa katetama H i a/2 i hipotenuzom h: h² = H² + (a/2)²! Čim znaš bilo koja DVA od brojeva (a, H, h), treći odmah dobijaš Pitagorom!',
    formula:'B = a²   |   M = 2·a·h   |   P = a² + 2ah   |   V = (a²·H)/3   |   h² = H² + (a/2)²',
    keyFacts:[
      'Omotač čine 4 podudarna trougla po (a · h)/2 ⇒ M = 4 · (a · h)/2 = 2 · a · h!',
      'Upisani poluprečnik kvadrata je r = a/2 (pola stranice!), a opisani R = d/2 = (a√2)/2 (pola dijagonale!).',
      'Površina dijagonalnog preseka (kroz vrh i dijagonalu osnove) je P_dp = (d · H)/2 = (a√2 · H)/2.',
      'Ako je bočna ivica s jednaka osnovnoj ivici a (bočne strane su jednakostranični trouglovi): h = (a√3)/2, a H = (a√2)/2!'
    ],
    visualTitle:'Četiri najčešća scenarija za četvorostranu piramidu',
    visualLead:'Prepoznaj šta je zadato i pronađi nedostajuću duž Pitagorom:',
    cases:[
      {label:'Dati a i H',rule:'h = √(H² + (a/2)²) ⇒ P = a² + 2ah, V = a²H/3.',example:'a = 6, H = 4 ⇒ h = 5 ⇒ P = 96 cm², V = 48 cm³'},
      {label:'Dati a i h',rule:'H = √(h² − (a/2)²) ⇒ P = a² + 2ah, V = a²H/3.',example:'a = 16, h = 10 ⇒ H = 6 ⇒ P = 576 cm², V = 512 cm³'},
      {label:'Dati V i H',rule:'B = 3V / H ⇒ a = √B ⇒ h Pitagorom!',example:'V = 400, H = 12 ⇒ B = 100 ⇒ a = 10, h = 13, P = 360'},
      {label:'Dati B i M',rule:'Iz B = a² nađi a; iz M = 2ah nađi h ⇒ H Pitagorom!',example:'B = 144, M = 240 ⇒ a = 12, h = 10, H = 8, V = 384'}
    ],
    strategy:[
      'Uvek na početku zapiši tablicu: a = ?, a/2 = ?, H = ?, h = ? — odmah vidiš koji broj fali!',
      'Pazi da za h² = H² + (a/2)² kvadriraš POLOVINU osnovne ivice (a/2), NIKADA celo a!',
      'Zapamti čuvene trojke (a/2, H, h): (3, 4, 5), (5, 12, 13), (6, 8, 10), (8, 6, 10), (8, 15, 17)!',
      'Kod obrnutih zadataka iz V UVEK prvo pomnoži V sa 3 (3V = a² · H)!'
    ],
    checkTip:'Brza provera: za a = 12, H = 8 ⇒ a/2 = 6 ⇒ h = 10: proveri H = 8 < h = 10 ✓ i P = 144 + 240 = 384, V = 144·8/3 = 384 ✓!',
    pitfall:'Najčešća greška na Maloj maturi: pisanje h² = H² + a² umesto h² = H² + (a/2)², ili M = 4ah umesto M = 2ah!',
    wrongRight:[
      {wrong:'Za a = 6 i H = 4 je h = √(4² + 6²) = √52.',right:'Kateta je POLA stranice a/2 = 3 ⇒ h = √(4² + 3²) = 5 cm!',why:'Podnožje visine H je u CENTRU kvadrata, na rastojanju a/2 od stranice!'},
      {wrong:'Omotač četvorostrane piramide je M = 4 · a · h.',right:'Svaka od 4 bočne strane je TROUGAO površine (a·h)/2 ⇒ M = 4 · (ah/2) = 2ah!',why:'Površina trougla se deli sa 2!'}
    ],
    quickChecks:[
      {q:'Osnovna ivica pravilne četvorostrane piramide je a = 10 cm, a visina H = 12 cm. Kolika je apotema h?',a:'a/2 = 5 ⇒ h = √(12² + 5²) = 13 cm.'},
      {q:'Kolika je površina P te piramide (a = 10, h = 13)?',a:'P = 100 + 2 · 10 · 13 = 360 cm².'}
    ],
    remember:'B = a², M = 2ah, P = a² + 2ah, V = a²H/3, i Pitagora sa POLA stranice: h² = H² + (a/2)²!',
    examples:[
      {
        title:'Iz a i H do P i V (Osnovni)',
        statement:'Pravilna četvorostrana piramida ima osnovnu ivicu a = 10 cm i visinu H = 12 cm. Izračunaj apotemu h, površinu P i zapreminu V.',
        steps:[
          'a/2 = 5 cm ⇒ h = √(H² + (a/2)²) = √(144 + 25) = √169 = 13 cm.',
          'B = 10² = 100 cm²;  M = 2 · 10 · 13 = 260 cm² ⇒ P = 100 + 260 = 360 cm².',
          'V = (100 · 12) / 3 = 400 cm³.'
        ],
        answer:'h = 13 cm,  P = 360 cm²,  V = 400 cm³.'
      },
      {
        title:'Iz a i h do H, P i V (Srednji)',
        statement:'Pravilna četvorostrana piramida ima osnovnu ivicu a = 16 cm i apotemu h = 10 cm. Izračunaj visinu H, površinu P i zapreminu V.',
        steps:[
          'a/2 = 8 cm ⇒ H = √(h² − (a/2)²) = √(100 − 64) = √36 = 6 cm.',
          'B = 16² = 256 cm²;  M = 2 · 16 · 10 = 320 cm² ⇒ P = 256 + 320 = 576 cm².',
          'V = (256 · 6) / 3 = 256 · 2 = 512 cm³.'
        ],
        answer:'H = 6 cm,  P = 576 cm²,  V = 512 cm³.'
      },
      {
        title:'Obrnuti zadatak — iz B i M do V (Napredni)',
        statement:'Površina osnove pravilne četvorostrane piramide je B = 144 cm², a površina omotača M = 240 cm². Izračunaj njenu zapreminu V.',
        steps:[
          'B = a² = 144 ⇒ a = 12 cm (a/2 = 6 cm).',
          'M = 2 · a · h ⇒ 240 = 24 · h ⇒ h = 10 cm.',
          'H = √(10² − 6²) = √64 = 8 cm ⇒ V = (144 · 8) / 3 = 48 · 8 = 384 cm³.'
        ],
        answer:'V = 384 cm³.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj P i V pravilne četvorostrane piramide ako je a = 6 cm i H = 4 cm.',hint:'a/2 = 3 ⇒ h = 5 cm!',steps:['B = 36, M = 60 ⇒ P = 96 cm²;  V = (36 · 4)/3 = 48 cm³.'],answer:'P = 96 cm²,  V = 48 cm³.'},
      {level:'basic',prompt:'Izračunaj P i V pravilne četvorostrane piramide sa a = 12 cm i H = 8 cm.',hint:'a/2 = 6 ⇒ h = 10 cm!',steps:['B = 144, M = 240 ⇒ P = 384 cm²;  V = (144 · 8)/3 = 384 cm³.'],answer:'P = 384 cm²,  V = 384 cm³.'},
      {level:'medium',prompt:'Pravilna četvorostrana piramida ima osnovnu ivicu a = 16 cm i apotemu h = 17 cm. Izračunaj H i V.',hint:'a/2 = 8 ⇒ H = √(17² − 8²) = 15 cm!',steps:['H = 15 cm ⇒ V = (256 · 15) / 3 = 256 · 5 = 1 280 cm³.'],answer:'H = 15 cm,  V = 1 280 cm³.'},
      {level:'medium',prompt:'Zapremina pravilne četvorostrane piramide je V = 48 cm³, a visina H = 4 cm. Izračunaj osnovnu ivicu a i površinu P.',hint:'a² = 3V / H = 144 / 4 = 36 ⇒ a = 6 cm!',steps:['a = 6 cm, h = 5 cm ⇒ P = 36 + 60 = 96 cm².'],answer:'a = 6 cm,  P = 96 cm².'},
      {level:'advanced',prompt:'Površina pravilne četvorostrane piramide je P = 360 cm², a osnovna ivica a = 10 cm. Izračunaj zapreminu V.',hint:'B = 100 ⇒ M = 260 = 20h ⇒ h = 13 cm ⇒ H = 12 cm!',steps:['h = 13 cm, H = 12 cm ⇒ V = (100 · 12)/3 = 400 cm³.'],answer:'V = 400 cm³.'},
      {level:'advanced',prompt:'Bočna ivica pravilne četvorostrane piramide je s = 10 cm, a osnovna ivica a = 12 cm. Izračunaj apotemu h i površinu P.',hint:'U bočnoj strani: a/2 = 6, s = 10 ⇒ h = 8 cm!',steps:['h = √(100 − 36) = 8 cm ⇒ P = 144 + 2 · 12 · 8 = 336 cm².'],answer:'h = 8 cm,  P = 336 cm².'}
    ]
  },

  /* ======================== 7. TROSTRANA I ŠESTOSTRANA PIRAMIDA ======================== */
  'g8-trostrana-sestostrana-piramida':{
    richMode:true,
    svg:SVGS['g8-trostrana-sestostrana-piramida'],
    summary:'Kod pravilne trostrane (n = 3) i šestostrane (n = 6) piramide koristimo iste 3 Pitagorine veze sa poluprečnicima R i r osnove — kod šestostrane je posebno lako jer je R = a!',
    realLife:'Pravilni tetraedar (4 jednakostranična trougla) je oblik molekula metana (CH₄) i stabilnih svemirskih konstrukcija, a šestostrane piramide nalaze se u kristalima kvarca i arhitekturi!',
    goals:[
      'Da tačno primeniš formule za pravilnu trostranu piramidu (B = a²√3/4, M = 3ah/2, r = a√3/6, R = a√3/3) i tetraedar (P = a²√3)',
      'Da tačno primeniš formule za pravilnu šestostranu piramidu (B = 3a²√3/2, M = 3ah, R = a, r = a√3/2)',
      'Da izračunaš visinu H ili bočnu ivicu s pomoću karakterističnih trouglova'
    ],
    keyIdea:'Kod n = 3 zapamti da je visina osnove h_o = a√3/2 podeljena težištem u odnosu 2 : 1 ⇒ R = a√3/3 i r = a√3/6! Kod n = 6 je još lakše: R = a (zato je s² = H² + a²!) i r = a√3/2 (zato je h² = H² + 3a²/4)!',
    formula:'n=3: B=a²√3/4, M=3ah/2, r=a√3/6   |   Tetraedar: P=a²√3   |   n=6: B=3a²√3/2, M=3ah, R=a',
    keyFacts:[
      'Pravilni tetraedar je trostrana piramida kojoj su SVE ivice jednake (s = a) ⇒ 4 podudarna jednakostranična trougla ⇒ P = 4 · (a²√3)/4 = a²√3!',
      'Kod šestostrane piramide omotač ima 6 trouglova po (ah)/2 ⇒ M = 6 · (ah)/2 = 3 · a · h!',
      'Kod šestostrane piramide R = a je velika olakšica: iz a i H odmah dobijaš bočnu ivicu s = √(a² + H²)!',
      'Kod zapremine šestostrane piramide: V = ((3a²√3/2) · H) / 3 = (a²√3 · H) / 2 (trojka se lepo skrati!).'
    ],
    visualTitle:'Poređenje trostrane i šestostrane piramide',
    visualLead:'Sve ključne formule za n = 3 i n = 6:',
    cases:[
      {label:'Pravilni tetraedar',rule:'4 jednakostranična trougla ⇒ P = a²√3!',example:'a = 6 cm ⇒ P = 36√3 cm²'},
      {label:'Trostrana (a, h ili H)',rule:'B = a²√3/4, M = 3ah/2, V = (a²√3 · H)/12.',example:'a = 6, h = 5 ⇒ P = 9√3 + 45;  a = 6, H = 4 ⇒ V = 12√3'},
      {label:'Šestostrana (a, H → s)',rule:'R = a ⇒ s = √(a² + H²), V = (a²√3 · H)/2!',example:'a = 4, H = 3 ⇒ s = 5 cm, B = 24√3, V = 24√3 cm³'},
      {label:'Šestostrana (a, h → H)',rule:'r = a√3/2 ⇒ H = √(h² − 3a²/4), M = 3ah!',example:'a = 4 (r = 2√3), h = 4 ⇒ H = √(16 − 12) = 2 ⇒ V = 16√3'}
    ],
    strategy:[
      'Čim vidiš reč „pravilni tetraedar” (sve ivice jednake a), odmah piši P = a²√3 — ne gubi vreme na posebno računanje M!',
      'Kod šestostrane piramide uvek prvo proveri da li zadatak daje a i H (odmah R = a ⇒ s = √(a² + H²)) ili a i h (odmah r = a√3/2 ⇒ H = √(h² − r²))!',
      'Pazi na kvadriranje korena: (2√3)² = 4 · 3 = 12 (NE 6!!).',
      'Kao i kod prizme, nikad ne sabiraj član sa √3 i racionalan broj (npr. ostavi P = 24√3 + 48 cm²)!'
    ],
    checkTip:'Za šestostranu piramidu: (a√3/2)² = 3a²/4 — za a = 4 to je r² = 12, pa za h = 4 lepo daje H = √(16 − 12) = 2 ✓!',
    pitfall:'Učenici kod šestostrane piramide zaborave da je M = 3ah (napišu 6ah), ili kod (2√3)² napišu 6 umesto 12!',
    wrongRight:[
      {wrong:'Za šestostranu piramidu sa a = 4 i h = 5 je M = 6 · 4 · 5 = 120.',right:'Svaka bočna strana je trougao (ah)/2 ⇒ M = 6 · (ah/2) = 3 · 4 · 5 = 60 cm²!',why:'6/2 = 3, ne 6!'},
      {wrong:'Za pravilni tetraedar ivice 6 cm površina je 3 · (36√3)/4.',right:'Tetraedar ima 4 podudarne strane (baza + 3 bočne) ⇒ P = 4 · 9√3 = 36√3 cm²!',why:'Ne zaboravi osnovu!'}
    ],
    quickChecks:[
      {q:'Kolika je površina pravilnog tetraedra ivice a = 8 cm?',a:'P = 8²√3 = 64√3 cm².'},
      {q:'Pravilna šestostrana piramida ima a = 6 cm i H = 8 cm. Kolika je njena bočna ivica s?',a:'R = a = 6 cm ⇒ s = √(6² + 8²) = 10 cm.'}
    ],
    remember:'Tetraedar: P = a²√3. Trostrana: B = a²√3/4, M = 3ah/2. Šestostrana: B = 3a²√3/2, M = 3ah, R = a, r = a√3/2!',
    examples:[
      {
        title:'Pravilni tetraedar i trostrana piramida (Osnovni)',
        statement:'a) Izračunaj površinu pravilnog tetraedra ivice a = 6 cm.  b) Izračunaj površinu pravilne trostrane piramide sa a = 6 cm i apotemom h = 5 cm.',
        steps:[
          'a) Tetraedar ima 4 podudarna jednakostranična trougla: P = a²√3 = 36√3 cm².',
          'b) B = (6²√3)/4 = 9√3 cm²;  M = (3 · 6 · 5)/2 = 45 cm² ⇒ P = (9√3 + 45) cm².'
        ],
        answer:'a) 36√3 cm²;  b) (9√3 + 45) cm².'
      },
      {
        title:'Pravilna šestostrana piramida — iz a i H do s i V (Srednji)',
        statement:'Pravilna šestostrana piramida ima osnovnu ivicu a = 4 cm i visinu H = 3 cm. Izračunaj bočnu ivicu s, površinu osnove B i zapreminu V.',
        steps:[
          'Za pravilan šestougao je R = a = 4 cm ⇒ s = √(R² + H²) = √(16 + 9) = 5 cm.',
          'B = (3 · 4² · √3)/2 = 24√3 cm².',
          'V = (B · H)/3 = (24√3 · 3)/3 = 24√3 cm³.'
        ],
        answer:'s = 5 cm,  B = 24√3 cm²,  V = 24√3 cm³.'
      },
      {
        title:'Pravilna šestostrana piramida — iz a i h do H, P i V (Napredni)',
        statement:'Pravilna šestostrana piramida ima osnovnu ivicu a = 4 cm i apotemu h = 4 cm. Izračunaj visinu H, površinu P i zapreminu V.',
        steps:[
          'Upisani poluprečnik šestougla je r = (a√3)/2 = 2√3 cm ⇒ r² = 12.',
          'H = √(h² − r²) = √(16 − 12) = √4 = 2 cm.',
          'B = 24√3 cm²;  M = 3 · 4 · 4 = 48 cm² ⇒ P = (24√3 + 48) cm².',
          'V = (24√3 · 2)/3 = 16√3 cm³.'
        ],
        answer:'H = 2 cm,  P = (24√3 + 48) cm²,  V = 16√3 cm³.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj površinu pravilnog tetraedra ivice a = 10 cm.',hint:'P = a²√3!',steps:['P = 100√3 cm².'],answer:'100√3 cm².'},
      {level:'basic',prompt:'Izračunaj zapreminu pravilne trostrane piramide čija je osnovna ivica a = 6 cm, a visina H = 8 cm.',hint:'B = 9√3 ⇒ V = (9√3 · 8) / 3!',steps:['V = 3√3 · 8 = 24√3 cm³.'],answer:'24√3 cm³.'},
      {level:'medium',prompt:'Pravilna šestostrana piramida ima a = 6 cm i H = 8 cm. Izračunaj bočnu ivicu s i zapreminu V.',hint:'R = a = 6 ⇒ s = 10 cm; B = 54√3!',steps:['s = √(36 + 64) = 10 cm;  V = (54√3 · 8)/3 = 144√3 cm³.'],answer:'s = 10 cm,  V = 144√3 cm³.'},
      {level:'medium',prompt:'Površina pravilnog tetraedra iznosi 49√3 cm². Izračunaj dužinu njegove ivice a i zbir svih 6 ivica.',hint:'a²√3 = 49√3 ⇒ a = 7 cm!',steps:['a = 7 cm ⇒ zbir 6 ivica = 42 cm.'],answer:'a = 7 cm,  zbir ivica 42 cm.'},
      {level:'advanced',prompt:'Pravilna šestostrana piramida ima osnovnu ivicu a = 8 cm i apotemu h = 8 cm. Izračunaj visinu H, P i V.',hint:'r = 4√3 (r² = 48) ⇒ H = √(64 − 48) = 4 cm!',steps:['H = 4 cm; B = 96√3 cm²; M = 3 · 8 · 8 = 192 cm² ⇒ P = (96√3 + 192) cm²; V = 128√3 cm³.'],answer:'H = 4 cm,  P = (96√3 + 192) cm²,  V = 128√3 cm³.'},
      {level:'advanced',prompt:'Bočna ivica pravilne šestostrane piramide je s = 13 cm, a osnovna ivica a = 5 cm. Izračunaj visinu H i zapreminu V.',hint:'R = a = 5 ⇒ H = √(13² − 5²) = 12 cm!',steps:['H = 12 cm; B = (75√3)/2 ⇒ V = ((75√3/2) · 12)/3 = 150√3 cm³.'],answer:'H = 12 cm,  V = 150√3 cm³.'}
    ]
  },

  /* ======================== 8. SLOŽENI ZADACI SA PRIZMOM I PIRAMIDOM ======================== */
  'g8-slozeni-prizma-piramida':{
    richMode:true,
    svg:SVGS['g8-slozeni-prizma-piramida'],
    summary:'Kod složenih tela (npr. prizma + krov piramida) zapremine se sabiraju (V = V₁ + V₂), dok u površinu ulaze SAMO spoljašnje vidljive strane (spojena baza se ne računa!) — a odnos zapremina prizme i piramide iste osnove i visine je 3 : 1!',
    realLife:'Arhitektura kula i kuća sa četvorovodnim krovom, silosi za žito, ambalaža i merenje količine farbe ili betona — to su omiljeni napredni zadaci na Maloj maturi!',
    goals:[
      'Da izračunaš površinu i zapreminu složenog tela sastavljenog od prizme (kocke/kvadra) i piramide',
      'Da koristiš dijagonalni presek pravilne četvorostrane prizme (P = a√2·H) i piramide (P = a√2·H/2)',
      'Da rešiš zadatke o odnosu zapremina (V_prizme = 3 · V_piramide) i prelivanju tečnosti'
    ],
    keyIdea:'Zapamti pravilo za složena tela: za ZAPREMINU prosto sabiraš (V = V₁ + V₂) ili oduzimaš ako je izdubljeno (V = V₁ − V₂)! Za POVRŠINU zamišljaj da farbaš telo četkicom spolja: sve što je SLEPLJENO unutra NE FARBAŠ!',
    formula:'V_slož = V₁ + V₂   |   P_kuće = B + M_priz + M_pir   |   V_priz = 3 · V_pir   |   P_dp(pir) = (d·H)/2',
    keyFacts:[
      'Kada na kocku ivice a postavimo četvorostranu piramidu iste osnove, gornja strana kocke i baza piramide su SKRIVENE unutra ⇒ P = 5a² + 2ah!',
      'Kada iz kocke izdubimo (izrežemo) piramidu iste osnove i visine: zapremina je V_ost = V_kocke − V_pir = (2/3)a³, a površina RASTE (5a² + M_pir)!',
      'Dijagonalni presek pravilne četvorostrane prizme je pravougaonik površine P_dp = a√2 · H.',
      'Dijagonalni presek pravilne četvorostrane piramide je jednakokraki trougao osnovice d = a√2 i visine H ⇒ P_dp = (a√2 · H)/2.'
    ],
    visualTitle:'Četiri napredna modela sa prizmom i piramidom',
    visualLead:'Prepoznaj geometrijski trik pre računanja:',
    cases:[
      {label:'Kocka + krov (piramida)',rule:'P = 5a² + 2ah (samo 5 strana kocke!), V = a³ + a²H/3!',example:'a = 6, H_pir = 4 (h = 5) ⇒ P = 180 + 60 = 240; V = 216 + 48 = 264'},
      {label:'Odnos 3 : 1',rule:'Ista osnova B i visina H ⇒ V_priz = 3 · V_pir!',example:'V_pir = 45 cm³ ⇒ V_priz = 135 cm³ (ostatak 90 cm³)'},
      {label:'Dijagonalni presek',rule:'Prizma: P = d · H;  Piramida: P = (d · H) / 2!',example:'Piramida a = 6, H = 4 ⇒ d = 6√2 ⇒ P_dp = 12√2 cm²'},
      {label:'Prelivanje vode',rule:'Zapremina vode ostaje ISTA: B₁ · h₁ = B₂ · h₂!',example:'Kocka a = 6 (V = 216) u kvadar B = 36 ⇒ h = 6 cm'}
    ],
    strategy:[
      'Za površinu složenog tela NABROJ naglas svaku spoljašnju površ (dno + zidovi + krov) — tako nikada nećeš sabrati skriveni spoj!',
      'Kod zadatka „iz prizme je izrezana najveća piramida” odmah koristi: V_pir = V_priz / 3, a ostatak materijala je 2/3 zapremine prizme!',
      'Kod prelivanja tečnosti iz jedne posude u drugu zapiši V_vode = const (isto u obe posude)!',
      'Uvek na kraju proveri jedinice (cm² za P, cm³ ili dm³ = l za V)!'
    ],
    checkTip:'Brza provera za „kuću” (kocka + piramida): P_kuće MORA biti MANJA od P_kocke + P_piramide tačno za 2B (dve slepljene baze)!',
    pitfall:'Najčešća greška je sabiranje P₁ + P₂ kod složenog tela (čime se unutrašnji spoj greškom uračuna DVA PUTA)!',
    wrongRight:[
      {wrong:'Na kocku (P₁ = 216) stavimo piramidu (P₂ = 96) ⇒ P = 216 + 96 = 312 cm².',right:'Spojene su dve baze po B = 36 cm² ⇒ P = 216 + 96 − 2·36 = 240 cm² (tj. 5·36 + 60)!',why:'Unutrašnji spoj između kocke i krova nije spoljašnja površina!'},
      {wrong:'Ako iz prizme zapremine 90 cm³ izrežemo piramidu iste baze i visine, ostaje 45 cm³.',right:'Piramida uzima 1/3 (= 30 cm³), pa ostaje 2/3 = 60 cm³!',why:'Odnos zapremina je 1 : 3, a ne 1 : 2!'}
    ],
    quickChecks:[
      {q:'Prizma i piramida imaju istu osnovu i istu visinu. Ako je V_prizme = 150 cm³, kolika je V_piramide?',a:'V_pir = 150 / 3 = 50 cm³.'},
      {q:'Kolika je površina dijagonalnog preseka pravilne četvorostrane piramide sa a = 8 cm i H = 5 cm?',a:'d = 8√2 ⇒ P_dp = (8√2 · 5) / 2 = 20√2 cm².'}
    ],
    remember:'Složeno telo: V = V₁ + V₂, ali P = P₁ + P₂ − 2B_spoja! Ista baza i visina: V_priz = 3 · V_pir!',
    examples:[
      {
        title:'Kula: kocka + pravilna četvorostrana piramida (Osnovni/Srednji)',
        statement:'Na kocku ivice a = 6 cm postavljena je pravilna četvorostrana piramida iste osnove i visine H = 4 cm. Izračunaj površinu P i zapreminu V dobijenog tela.',
        steps:[
          'Za piramidu: a/2 = 3, H = 4 ⇒ apotema h = 5 cm ⇒ M_pir = 2 · 6 · 5 = 60 cm².',
          'Spoljašnja površina (5 strana kocke + omotač piramide): P = 5 · 36 + 60 = 180 + 60 = 240 cm².',
          'Zapremina: V = V_kocke + V_pir = 6³ + (36 · 4)/3 = 216 + 48 = 264 cm³.'
        ],
        answer:'P = 240 cm²,  V = 264 cm³.'
      },
      {
        title:'Dijagonalni presek četvorostrane piramide (Srednji)',
        statement:'Površina dijagonalnog preseka pravilne četvorostrane piramide je 24√2 cm², a njena osnovna ivica je a = 6 cm. Izračunaj visinu H i zapreminu V piramide.',
        steps:[
          'Dijagonala osnove je d = a√2 = 6√2 cm.',
          'Iz P_dp = (d · H)/2 = 24√2 ⇒ (6√2 · H)/2 = 24√2 ⇒ 3H = 24 ⇒ H = 8 cm.',
          'V = (a² · H)/3 = (36 · 8)/3 = 96 cm³.'
        ],
        answer:'H = 8 cm,  V = 96 cm³.'
      },
      {
        title:'Izrezivanje piramide iz prizme i prelivanje vode (Napredni)',
        statement:'a) Iz pravilne četvorostrane prizme (a = 6 cm, H = 10 cm) izrezana je najveća moguća piramida iste osnove i visine. Kolika je zapremina otpadnog materijala?  b) Voda iz pune piramide (B = 45 cm², H = 12 cm) prespe se u kvadar osnove 30 cm². Do koje visine će doći voda?',
        steps:[
          'a) V_priz = 36 · 10 = 360 cm³; V_pir = 360 / 3 = 120 cm³ ⇒ otpad = 360 − 120 = 240 cm³ (= 2/3 prizme).',
          'b) V_vode = (45 · 12)/3 = 180 cm³ ⇒ u kvadru: 30 · h = 180 ⇒ h = 6 cm.'
        ],
        answer:'a) 240 cm³;  b) h = 6 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Prizma i piramida imaju istu osnovu i istu visinu. Ako je V_piramide = 42 cm³, izračunaj V_prizme i njihovu razliku.',hint:'V_priz = 3 · 42!',steps:['V_priz = 126 cm³;  razlika = 126 − 42 = 84 cm³.'],answer:'V_priz = 126 cm³, razlika 84 cm³.'},
      {level:'basic',prompt:'Na kocku ivice a = 10 cm postavljena je četvorostrana piramida iste osnove i visine H = 12 cm. Izračunaj površinu P i zapreminu V složenog tela.',hint:'h = 13 cm ⇒ P = 5a² + 2ah; V = a³ + a²H/3!',steps:['P = 500 + 260 = 760 cm²;  V = 1 000 + 400 = 1 400 cm³.'],answer:'P = 760 cm²,  V = 1 400 cm³.'},
      {level:'medium',prompt:'Dijagonalni presek pravilne četvorostrane prizme ima površinu 40√2 cm², a osnovna ivica je a = 5 cm. Izračunaj zapreminu V prizme.',hint:'d = 5√2 ⇒ 5√2 · H = 40√2 ⇒ H = 8 cm!',steps:['H = 8 cm ⇒ V = 25 · 8 = 200 cm³.'],answer:'V = 200 cm³.'},
      {level:'medium',prompt:'Dve podudarne pravilne četvorostrane piramide (a = 6 cm, H = 4 cm) slepljene su osnovama u oktaedarsko telo. Izračunaj P i V tog tela.',hint:'Baze su obe unutra ⇒ P = 2 · M_pir; V = 2 · V_pir!',steps:['h = 5 ⇒ M_pir = 60 ⇒ P = 120 cm²;  V = 2 · 48 = 96 cm³.'],answer:'P = 120 cm²,  V = 96 cm³.'},
      {level:'advanced',prompt:'U akvarijum dimenzija 20 cm × 15 cm × 20 cm sipano je 3,6 litara vode. Do koje visine h (u cm) je došla voda?',hint:'3,6 l = 3 600 cm³; površina dna B = 300 cm²!',steps:['300 · h = 3 600 ⇒ h = 12 cm.'],answer:'h = 12 cm.'},
      {level:'advanced',prompt:'Dijagonalni presek pravilne četvorostrane piramide je jednakostranični trougao stranice 6√2 cm. Izračunaj osnovnu ivicu a i zapreminu V piramide.',hint:'d = a√2 = 6√2 ⇒ a = 6 cm; visina jednakostraničnog trougla je H = (6√2 · √3)/2 = 3√6 cm!',steps:['a = 6 cm, H = 3√6 cm ⇒ V = (36 · 3√6)/3 = 36√6 cm³.'],answer:'a = 6 cm,  V = 36√6 cm³.'}
    ]
  },

  /* ======================== 9. PRIPREMA ZA 3. PISMENI ZADATAK ======================== */
  'g8-priprema-pismeni-3':{
    richMode:true,
    svg:SVGS['g8-priprema-pismeni-3'],
    summary:'Kompletna priprema za 3. školski pismeni zadatak u 8. razredu: prostorna geometrija, kocka i kvadar, prava i pravilna prizma (n = 3, 4, 6), pravilna piramida, karakteristični trouglovi i složena tela!',
    realLife:'Treći pismeni zadatak je najvažnija provera stereometrije u osnovnoj školi — skoro svaki završni ispit (Mala matura) ima bar 2 zadatka iz prizme i piramide!',
    goals:[
      'Da bez greške razlikuješ i primenjuješ formule za prizmu (2B + M, B·H) i piramidu (B + M, B·H/3)',
      'Da sigurno koristiš 3 karakteristična pravougla trougla piramide i prostornu dijagonalu D',
      'Da rešiš složen zadatak sa kombinovanim telom i pretvaranjem jedinica (dm³ = l)'
    ],
    keyIdea:'Pre svakog zadatka na 3. pismenom zaokruži DVE reči: 1) da li je PRIZMA (2B, bez /3) ili PIRAMIDA (1B, sa /3); 2) koja je OSNOVA (pravougli trougao, kvadrat, jednakostranični trougao, romb, šestougao)!',
    formula:'Prizma: 2B + O·H, B·H   |   Piramida: B + M, B·H/3   |   h² = H² + r²   |   D = √(a²+b²+c²)',
    keyFacts:[
      'Kocka: d = a√2, D = a√3, P = 6a², V = a³. Kvadar: D = √(a² + b² + c²).',
      'Trostrana: B = a²√3/4; Četvorostrana: B = a²; Šestostrana: B = 3a²√3/2 (i R = a!).',
      'Kod piramide uvek proveri H < h < s i nikad ne zaboravi podeliti sa 3 kod zapremine V!',
      'Kod složenih tela (kuća) spojena baza NE ide u površinu P, a zapremine se sabiraju!'
    ],
    visualTitle:'Četiri obavezna zadatka za 3. pismeni',
    visualLead:'Savladaj ove 4 šeme za sigurnu peticu:',
    cases:[
      {label:'1. Kocka / kvadar / projekcija',rule:'D = √(a² + b² + c²); projekcija p = √(d² − h²).',example:'Kvadar (3, 4, 12) ⇒ D = 13, P = 192, V = 144'},
      {label:'2. Pravilna prizma',rule:'n = 3, 4, 6 — izračunaj B i M = n·a·H, ostavi √3!',example:'n = 6, a = 4, D_d = 10 ⇒ H = 6, P = 48√3 + 144, V = 144√3'},
      {label:'3. Četvorostrana piramida',rule:'h² = H² + (a/2)², M = 2ah, V = a²H/3!',example:'a = 10, H = 12 ⇒ h = 13, P = 360, V = 400'},
      {label:'4. Složeno telo / šestostrana',rule:'P_kuće = 5a² + 2ah; šestostrana R = a ⇒ s² = a² + H²!',example:'Kocka (a=6) + piramida (H=4) ⇒ P = 240, V = 264'}
    ],
    strategy:[
      'Na početku svakog zadatka napiši tablicu datih podataka i skicu 2D osnove (ili karakterističnog trougla)!',
      'Kod n = 3 i n = 6 nikad ne zaokružuj √3 ako zadatak to ne traži — tačan zapis (npr. 48√3 + 144) je uvek najbolji!',
      'Kod zapremine piramide skrati sa 3 ODMAH pre množenja velikih brojeva!',
      'U poslednjih 5 minuta proveri: da li si kod prizme stavio 2B, kod piramide /3, i da li si za h² koristio (a/2)²!'
    ],
    checkTip:'Brza kontrola pred predaju: 1) Prizma = 2B + M, V = BH; 2) Piramida = B + M, V = BH/3; 3) H < h < s; 4) cm² za P, cm³ za V!',
    pitfall:'Najčešće greške na 3. pismenom: 1) zaboravljeno /3 u zapremini piramide; 2) h² = H² + a² umesto (a/2)²; 3) sabiranje 48√3 + 144 u 192√3!',
    wrongRight:[
      {wrong:'Četvorostrana piramida a = 12, H = 8 ⇒ V = 144 · 8 = 1 152 cm³.',right:'Zapremina piramide se deli sa 3: V = (144 · 8)/3 = 384 cm³!',why:'1 152 cm³ je zapremina cele prizme, a ne piramide!'},
      {wrong:'Trostrana prizma a = 6, H = 8 ⇒ P = 9√3 + 144.',right:'Prizma ima DVE osnove ⇒ P = 2 · 9√3 + 144 = (18√3 + 144) cm²!',why:'P = 2B + M!'}
    ],
    quickChecks:[
      {q:'Kolika je prostorna dijagonala kvadra ivica 3, 4 i 12 cm?',a:'D = √(9 + 16 + 144) = 13 cm.'},
      {q:'Osnovna ivica četvorostrane piramide je 12 cm, a apotema 10 cm. Kolika je visina H?',a:'a/2 = 6 ⇒ H = √(100 − 36) = 8 cm.'}
    ],
    remember:'Prizma (2B, B·H) naspram piramide (1B, B·H/3)! Karakteristični trouglovi: h²=H²+r², s²=H²+R², s²=h²+(a/2)²!',
    examples:[
      {
        title:'Kvadar i prava prizma za 3. pismeni (Osnovni/Srednji)',
        statement:'a) Prostorna dijagonala kocke je 4√3 cm. Nađi P i V.  b) Osnova prave prizme je romb dijagonala 12 cm i 16 cm, a visina prizme je 10 cm. Izračunaj P i V.',
        steps:[
          'a) a = 4 cm ⇒ P = 6 · 16 = 96 cm²;  V = 4³ = 64 cm³.',
          'b) B = 96 cm², a = √(6² + 8²) = 10 cm ⇒ O_B = 40 cm ⇒ M = 400 cm².',
          'b) P = 2 · 96 + 400 = 592 cm²;  V = 96 · 10 = 960 cm³.'
        ],
        answer:'a) P = 96 cm², V = 64 cm³;  b) P = 592 cm², V = 960 cm³.'
      },
      {
        title:'Pravilna četvorostrana piramida — obrnuti zadatak (Srednji)',
        statement:'Zapremina pravilne četvorostrane piramide iznosi 400 cm³, a njena visina je H = 12 cm. Izračunaj osnovnu ivicu a, apotemu h i površinu P.',
        steps:[
          'Iz V = (a² · H)/3 ⇒ 400 = (a² · 12)/3 = 4a² ⇒ a² = 100 ⇒ a = 10 cm (a/2 = 5 cm).',
          'h = √(12² + 5²) = 13 cm.',
          'M = 2 · 10 · 13 = 260 cm² ⇒ P = 100 + 260 = 360 cm².'
        ],
        answer:'a = 10 cm,  h = 13 cm,  P = 360 cm².'
      },
      {
        title:'Šestostrana prizma i složeno telo (Napredni)',
        statement:'a) Izračunaj P i V pravilne šestostrane prizme sa a = 4 cm i H = 5 cm.  b) Na kocku ivice 6 cm postavljena je četvorostrana piramida iste osnove i visine 4 cm. Nađi P i V tela.',
        steps:[
          'a) B = 24√3 cm², M = 6 · 4 · 5 = 120 cm² ⇒ P = (48√3 + 120) cm², V = 120√3 cm³.',
          'b) h = √(4² + 3²) = 5 cm ⇒ P = 5 · 36 + 2 · 6 · 5 = 240 cm²;  V = 216 + 48 = 264 cm³.'
        ],
        answer:'a) P = (48√3 + 120) cm², V = 120√3 cm³;  b) P = 240 cm², V = 264 cm³.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Duž AB = 13 cm (A ∈ α) ima kraj B na rastojanju 5 cm od α. Izračunaj njenu projekciju na α.',hint:'p = √(13² − 5²)!',steps:['p = √144 = 12 cm.'],answer:'12 cm.'},
      {level:'basic',prompt:'Ivice kvadra su 3 cm, 4 cm i 12 cm. Izračunaj D, P i V.',hint:'D = √(9 + 16 + 144) = 13 cm!',steps:['D = 13 cm, P = 192 cm², V = 144 cm³.'],answer:'D = 13 cm,  P = 192 cm²,  V = 144 cm³.'},
      {level:'medium',prompt:'Pravilna četvorostrana prizma ima a = 6 cm i dijagonalu bočne strane 10 cm. Izračunaj H, P i V.',hint:'H = √(100 − 36) = 8 cm!',steps:['H = 8 cm, P = 72 + 192 = 264 cm², V = 288 cm³.'],answer:'H = 8 cm,  P = 264 cm²,  V = 288 cm³.'},
      {level:'medium',prompt:'Pravilna četvorostrana piramida ima a = 16 cm i apotemu h = 10 cm. Izračunaj H, P i V.',hint:'a/2 = 8 ⇒ H = 6 cm!',steps:['H = 6 cm, P = 256 + 320 = 576 cm², V = 512 cm³.'],answer:'H = 6 cm,  P = 576 cm²,  V = 512 cm³.'},
      {level:'advanced',prompt:'Pravilna šestostrana piramida ima a = 6 cm i H = 8 cm. Izračunaj bočnu ivicu s i zapreminu V.',hint:'R = a = 6 ⇒ s = 10 cm; B = 54√3!',steps:['s = 10 cm, V = (54√3 · 8)/3 = 144√3 cm³.'],answer:'s = 10 cm,  V = 144√3 cm³.'},
      {level:'advanced',prompt:'Iz kocke ivice 6 cm izrezana je piramida iste osnove i visine. Izračunaj zapreminu preostalog dela.',hint:'V_ost = (2/3) · 6³!',steps:['V_kocke = 216, V_pir = 72 ⇒ V_ost = 144 cm³.'],answer:'144 cm³.'}
    ]
  }
});

const items=[
  ['g8-tacka-prava-ravan',null,L('Tačka, prava i ravan u prostoru','Тачка, права и раван у простору')],
  ['g8-kocka-kvadar',null,L('Kocka i kvadar — prostorna dijagonala, P i V','Коцка и квадар — просторна дијагонала, P и V')],
  ['g8-prava-prizma',null,L('Prava prizma — mreža, površina i zapremina','Права призма — мрежа, површина и запремина')],
  ['g8-pravilna-prizma',null,L('Pravilna trostrana, četvorostrana i šestostrana prizma','Правилна тространа, четворострана и шестострана призма')],
  ['g8-piramida-elementi',null,L('Piramida — elementi, mreža i karakteristični trouglovi','Пирамида — елементи, мрежа и карактеристични троуглови')],
  ['g8-cetvorostrana-piramida',null,L('Pravilna četvorostrana piramida','Правилна четворострана пирамида')],
  ['g8-trostrana-sestostrana-piramida',null,L('Pravilna trostrana i šestostrana piramida','Правилна тространа и шестострана пирамида')],
  ['g8-slozeni-prizma-piramida',null,L('Složeni zadaci sa prizmom i piramidom','Сложени задаци са призмом и пирамидом')],
  ['g8-priprema-pismeni-3',null,L('Priprema za 3. pismeni zadatak (Prizma i Piramida)','Припрема за 3. писмени задатак (Призма и Пирамида)'),'practice'],
  ['g8-test-prizma-piramida',null,L('Završni test — Prizma i piramida','Завршни тест — Призма и пирамида'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Prostor, prizma i piramida (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Простор, призма и пирамида (Група А и Група Б · 100 поена · А4 штампа).')
      : kind==='practice'
        ? L('Opširna priprema za 3. pismeni zadatak: 9 slajdova strategije, 3 rešena primera i 6 zadataka za svesku.','Опширна припрема за 3. писмени задатак: 9 слајдова стратегије, 3 решена примера и 6 задатака за свеску.')
        : L('Opširna prezentacija (9 slajdova), interaktivna 3D laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна 3D лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G8.registerAreaModule('prizma-piramida',{items,lessons});
})();
