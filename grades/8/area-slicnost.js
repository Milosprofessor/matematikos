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
  'g8-proporcionalnost-duzi':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Razmera i proporcionalnost duži':'Размера и пропорционалност дужи'}</text>
    <line x1="48" y1="84" x2="128" y2="84" stroke="#5528c9" stroke-width="5" stroke-linecap="round"/>
    <circle cx="48" cy="84" r="4" fill="#5528c9"/><circle cx="128" cy="84" r="4" fill="#5528c9"/>
    <text x="88" y="72" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">a = 4 cm</text>
    <line x1="48" y1="130" x2="168" y2="130" stroke="#0d6e7a" stroke-width="5" stroke-linecap="round"/>
    <circle cx="48" cy="130" r="4" fill="#0d6e7a"/><circle cx="168" cy="130" r="4" fill="#0d6e7a"/>
    <text x="108" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">b = 6 cm</text>
    <line x1="48" y1="184" x2="168" y2="184" stroke="#e11d48" stroke-width="5" stroke-linecap="round"/>
    <circle cx="48" cy="184" r="4" fill="#e11d48"/><circle cx="168" cy="184" r="4" fill="#e11d48"/>
    <text x="108" y="172" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">c = 6 cm</text>
    <line x1="48" y1="230" x2="198" y2="230" stroke="#059669" stroke-width="5" stroke-linecap="round"/>
    <circle cx="48" cy="230" r="4" fill="#059669"/><circle cx="198" cy="230" r="4" fill="#059669"/>
    <text x="123" y="218" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">d = 9 cm</text>
    <rect x="230" y="56" width="224" height="184" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="342" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">${s==='latn'?'PROPORCIJA DUŽI':'ПРОПОРЦИЈА ДУЖИ'}</text>
    <text x="342" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">a : b = c : d</text>
    <text x="342" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">4 : 6 = 6 : 9 = 2 : 3</text>
    <text x="342" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='latn'?'Srednja proporcionala:':'Средња пропорционала:'}</text>
    <text x="342" y="202" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">x = √(a · d) = √36 = 6</text>
    <text x="342" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">a · d = b · c  (4·9 = 6·6 = 36)</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Uvek prvo prevedi duži u ISTU mernu jedinicu (npr. sve u cm)!':'Увек прво преведи дужи у ИСТУ мерну јединицу (нпр. све у cm)!'}</text>
  `,'Razmera i proporcionalnost duži'),

  'g8-talesova-teorema':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Talesova teorema (paralelne prave a ∥ b)':'Талесова теорема (паралелне праве a ∥ b)'}</text>
    <line x1="46" y1="234" x2="218" y2="66" stroke="var(--ppt-svg-ink)" stroke-width="2.4"/>
    <line x1="46" y1="234" x2="230" y2="234" stroke="var(--ppt-svg-ink)" stroke-width="2.4"/>
    <line x1="126" y1="156" x2="126" y2="234" stroke="#e11d48" stroke-width="2.8"/>
    <line x1="186" y1="97" x2="186" y2="234" stroke="#0d6e7a" stroke-width="2.8"/>
    <circle cx="46" cy="234" r="4" fill="#5528c9"/>
    <circle cx="126" cy="156" r="4" fill="#e11d48"/><circle cx="126" cy="234" r="4" fill="#e11d48"/>
    <circle cx="186" cy="97" r="4" fill="#0d6e7a"/><circle cx="186" cy="234" r="4" fill="#0d6e7a"/>
    <text x="34" y="246" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">O</text>
    <text x="112" y="148" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">A</text>
    <text x="172" y="90" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">B</text>
    <text x="122" y="252" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">A₁</text>
    <text x="182" y="252" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">B₁</text>
    <text x="132" y="198" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">a</text>
    <text x="192" y="176" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">b</text>
    <rect x="242" y="58" width="214" height="178" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="349" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'AKO JE AA₁ ∥ BB₁:':'АКО ЈЕ AA₁ ∥ BB₁:'}</text>
    <text x="349" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">|OA| : |AB| = |OA₁| : |A₁B₁|</text>
    <text x="349" y="144" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'Za paralelne odsečke:':'За паралелне одсечке:'}</text>
    <text x="349" y="172" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#5528c9">|OA| : |OB| = |AA₁| : |BB₁|</text>
    <text x="349" y="204" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">${s==='latn'?'Uvek od vrha O: mali / ceo!':'Увек од врха O: мали / цео!'}</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Zamka: |AA₁| : |BB₁| je |OA| : |OB|, NIKADA |OA| : |AB|!':'Замка: |AA₁| : |BB₁| је |OA| : |OB|, НИКАДА |OA| : |AB|!'}</text>
  `,'Talesova teorema'),

  'g8-slicnost-trouglova':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Slični trouglovi (△ABC ∼ △A₁B₁C₁)':'Слични троуглови (△ABC ∼ △A₁B₁C₁)'}</text>
    <polygon points="48,214 146,214 82,126" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="2.4"/>
    <text x="42" y="228" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">A</text>
    <text x="148" y="228" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">B</text>
    <text x="78" y="116" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">C</text>
    <text x="97" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">c</text>
    <text x="54" y="170" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">b</text>
    <text x="122" y="168" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">a</text>
    <text x="180" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="22" font-weight="800" fill="#e11d48">∼</text>
    <polygon points="212,214 358,214 263,82" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="2.4"/>
    <text x="202" y="228" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">A₁</text>
    <text x="360" y="228" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">B₁</text>
    <text x="259" y="72" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">C₁</text>
    <text x="285" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">k·c</text>
    <text x="220" y="148" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">k·b</text>
    <text x="318" y="146" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">k·a</text>
    <rect x="372" y="76" width="88" height="138" rx="12" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.6"/>
    <text x="416" y="102" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'STAVOVI':'СТАВОВИ'}</text>
    <text x="416" y="132" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'1. UU':'1. УУ'}</text>
    <text x="416" y="162" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'2. SUS':'2. СУС'}</text>
    <text x="416" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'3. SSS':'3. ССС'}</text>
    <text x="240" y="272" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.2" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Jednaki uglovi + proporcionalne stranice: a₁/a = b₁/b = c₁/c = k':'Једнаки углови + пропорционалне странице: a₁/a = b₁/b = c₁/c = k'}</text>
  `,'Stavovi sličnosti trouglova'),

  'g8-euklidove-teoreme':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Euklidove teoreme u pravouglom trouglu':'Еуклидове теореме у правоуглом троуглу'}</text>
    <polygon points="44,218 244,218 116,122" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="116" y1="122" x2="116" y2="218" stroke="#e11d48" stroke-width="2.8"/>
    <rect x="116" y="206" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="1.8"/>
    <text x="36" y="232" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">A</text>
    <text x="246" y="232" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">B</text>
    <text x="112" y="112" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">C (90°)</text>
    <text x="112" y="236" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">D</text>
    <text x="68" y="164" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">b</text>
    <text x="188" y="164" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">a</text>
    <text x="124" y="176" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">h</text>
    <text x="78" y="212" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">q</text>
    <text x="180" y="212" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">p</text>
    <text x="144" y="252" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="var(--ppt-svg-ink)">c = p + q</text>
    <rect x="266" y="58" width="192" height="178" rx="14" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="362" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'VISINSKA TEOREMA':'ВИСИНСКА ТЕОРЕМА'}</text>
    <text x="362" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="18" font-weight="800" fill="var(--ppt-svg-ink)">h² = p · q</text>
    <text x="362" y="146" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'KATETSKE TEOREME':'КАТЕТСКЕ ТЕОРЕМЕ'}</text>
    <text x="362" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="#059669">a² = c · p</text>
    <text x="362" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="#0d6e7a">b² = c · q</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Primer (9, 16): c = 25, h = 12, a = 15, b = 20!':'Пример (9, 16): c = 25, h = 12, a = 15, b = 20!'}</text>
  `,'Euklidove teoreme u pravouglom trouglu'),

  'g8-obim-povrsina-slicnih':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Odnos obima (k) i površina (k²)':'Однос обима (k) и површина (k²)'}</text>
    <polygon points="48,208 118,208 83,148" fill="rgba(85,40,201,0.18)" stroke="#5528c9" stroke-width="2.4"/>
    <text x="83" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">P</text>
    <text x="83" y="228" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">k = 1</text>
    <polygon points="150,208 290,208 220,88" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="2.4"/>
    <line x1="185" y1="148" x2="255" y2="148" stroke="#0d6e7a" stroke-width="1.6" stroke-dasharray="4 3"/>
    <line x1="185" y1="148" x2="220" y2="208" stroke="#0d6e7a" stroke-width="1.6" stroke-dasharray="4 3"/>
    <line x1="255" y1="148" x2="220" y2="208" stroke="#0d6e7a" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="220" y="134" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">1</text>
    <text x="184" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">2</text>
    <text x="220" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">3</text>
    <text x="256" y="192" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">4</text>
    <text x="220" y="228" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">k = 2 ⇒ 4·P</text>
    <rect x="308" y="62" width="152" height="168" rx="14" fill="rgba(5,150,105,0.09)" stroke="#059669" stroke-width="1.8"/>
    <text x="384" y="90" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'OBIMI I VISINE':'ОБИМИ И ВИСИНЕ'}</text>
    <text x="384" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">O₁ : O = k</text>
    <text x="384" y="152" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'POVRŠINE':'ПОВРШИНЕ'}</text>
    <text x="384" y="182" text-anchor="middle" font-family="Manrope,sans-serif" font-size="18" font-weight="800" fill="#e11d48">P₁ : P = k²</text>
    <text x="384" y="212" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#059669">k = √(P₁ / P)</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'2× duže stranice ⇒ 2× veći obim, ali 2² = 4× veća površina!':'2× дуже странице ⇒ 2× већи обим, али 2² = 4× већа површина!'}</text>
  `,'Odnos obima i površina sličnih trouglova'),

  'g8-primena-slicnosti':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Primena sličnosti: merenje visine senkom':'Примена сличности: мерење висине сенком'}</text>
    <line x1="36" y1="226" x2="296" y2="226" stroke="var(--ppt-svg-ink)" stroke-width="2.4"/>
    <line x1="84" y1="226" x2="84" y2="86" stroke="#059669" stroke-width="5"/>
    <circle cx="84" cy="84" r="24" fill="rgba(5,150,105,0.22)" stroke="#059669" stroke-width="2"/>
    <line x1="84" y1="86" x2="196" y2="226" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 3"/>
    <line x1="224" y1="226" x2="224" y2="170" stroke="#5528c9" stroke-width="4"/>
    <line x1="224" y1="170" x2="269" y2="226" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 3"/>
    <text x="68" y="160" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">H</text>
    <text x="140" y="244" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">S (${s==='latn'?'senka':'сенка'})</text>
    <text x="210" y="202" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">h</text>
    <text x="247" y="244" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">s</text>
    <rect x="306" y="64" width="154" height="164" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="383" y="90" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'PARALELNI ZRACI':'ПАРАЛЕЛНИ ЗРАЦИ'}</text>
    <text x="383" y="116" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'Slični pravougli (UU):':'Слични правоугли (УУ):'}</text>
    <text x="383" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">H : h = S : s</text>
    <text x="383" y="180" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">H = (h · S) / s</text>
    <text x="383" y="210" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'+ ogledalo, reka, karta':'+ огледало, река, карта'}</text>
    <text x="240" y="276" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'U isto doba dana odnos visine i senke je ISTI za sve objekte!':'У исто доба дана однос висине и сенке је ИСТИ за све објекте!'}</text>
  `,'Primena sličnosti u praksi')
};

/* Registracija 6 opširnih 9-slajdnih lekcija oblasti Sličnost i Talesova teorema */
R({
  /* ======================== 1. RAZMERA I PROPORCIONALNOST DUŽI ======================== */
  'g8-proporcionalnost-duzi':{
    richMode:true,
    svg:SVGS['g8-proporcionalnost-duzi'],
    summary:'Razmera dve duži je količnik njihovih dužina izraženih u ISTOJ mernoj jedinici, a četiri duži su proporcionalne kada važi a : b = c : d (odnosno a · d = b · c)!',
    realLife:'Razmera fotografije (16 : 9), makete zgrada, planovi stanova (1 : 100) i recepti rade po istom zakonu — ako se sve dužine uvećaju k puta, oblik ostaje isti!',
    goals:[
      'Da tačno izračunaš razmeru dve duži u različitim mernim jedinicama (mm, cm, dm, m)',
      'Da proveriš proporcionalnost četiri duži i pronađeš nepoznatu duž ili geometrijsku sredinu x = √(a · b)',
      'Da podeliš duž ili obim u zadatoj (i produženoj) razmeri pomoću koeficijenta k'
    ],
    keyIdea:'Razmera a : b je čist broj BEZ merne jedinice — zato prvo obe duži prevedi u istu jedinicu! Ako važi a : b = c : d, onda je proizvod spoljašnjih članova jednak proizvodu unutrašnjih: a · d = b · c.',
    formula:'a : b = c : d ⇔ a · d = b · c   |   x = √(a · b)   |   a : b : c = m : n : p ⇒ a = m·k',
    keyFacts:[
      'Razmera duži a i b ne zavisi od izabrane merne jedinice, pod uslovom da su OBE duži merene istom jedinicom!',
      'Kod proporcije a : b = c : d važi i zamena srednjih članova (a : c = b : d) i dodavanje (a + b) : b = (c + d) : d.',
      'Duž x je geometrijska sredina (srednja proporcionala) duži a i b ako je a : x = x : b ⇒ x² = a · b ⇒ x = √(a · b).',
      'Za produženu proporciju a : b : c = m : n : p uvek uvedi jedan koeficijent k > 0: a = mk, b = nk, c = pk.'
    ],
    visualTitle:'Četiri osnovna tipa zadataka sa razmerom duži',
    visualLead:'Prepoznaj model i odmah postavi pravu jednačinu:',
    cases:[
      {label:'Razmera sa jedinicama',rule:'Prvo prevedi u istu jedinicu, pa skrati razlomak do nesvodivog oblika!',example:'24 cm : 0,6 m = 24 cm : 60 cm = 2 : 5'},
      {label:'Četvrta proporcionala',rule:'Unakrsno pomnoži spoljašnje i unutrašnje članove: a · d = b · c.',example:'x : 12 = 15 : 18 ⇒ 18x = 180 ⇒ x = 10 cm'},
      {label:'Geometrijska sredina',rule:'Iz a : x = x : b sledi x² = a · b ⇒ x = √(a · b).',example:'a = 4 cm, b = 9 cm ⇒ x = √(4 · 9) = √36 = 6 cm'},
      {label:'Produžena razmera (k)',rule:'Zapiši a = mk, b = nk, c = pk, uvrsti u zbir ili obim i nađi k!',example:'a:b:c = 3:4:5, O = 60 ⇒ 12k = 60 ⇒ k = 5 (15, 20, 25)'}
    ],
    strategy:[
      'Prvo proveri merne jedinice — ako su jedna duž u cm, a druga u dm ili m, odmah ih izjednači!',
      'Kod proporcije sa zbirom ili razlikom (npr. a : b = 3 : 5 i a + b = 56) uvek uvedi a = 3k, b = 5k — to je najbrže i bez greške!',
      'Kada imaš dve povezane razmere (a : b = 2 : 3 i b : c = 4 : 5), izjednači zajedničku duž b na NZS(3, 4) = 12!',
      'Kod geometrijske sredine proveri da li je x strogo između a i b (za a < b uvek je a < √(ab) < b!).'
    ],
    checkTip:'Brza provera proporcije: ako je a : b = c : d, proizvod spoljašnjih a · d mora biti TAČNO jednak proizvodu unutrašnjih b · c!',
    pitfall:'Učenici zaborave da prevedu metre u centimetre (napišu 24 : 0,6 = 40 : 1 umesto 24 : 60 = 2 : 5) ili pomešaju geometrijsku sredinu √(a·b) sa aritmetičkom (a + b)/2!',
    wrongRight:[
      {wrong:'Razmera duži a = 15 cm i b = 0,5 m je 15 : 0,5 = 30 : 1.',right:'Prvo 0,5 m = 50 cm ⇒ razmera je 15 : 50 = 3 : 10!',why:'Razmera ima smisla samo kada su obe dužine u ISTOJ jedinici mere!'},
      {wrong:'Geometrijska sredina duži 4 cm i 9 cm je (4 + 9) / 2 = 6,5 cm.',right:'Geometrijska sredina je x = √(4 · 9) = √36 = 6 cm!',why:'(a + b)/2 je aritmetička sredina, a srednja proporcionala ispunjava a : x = x : b ⇒ x² = ab!'}
    ],
    quickChecks:[
      {q:'Odredi nesvodivu razmeru duži a = 18 cm i b = 3 dm.',a:'b = 30 cm ⇒ 18 : 30 = 3 : 5.'},
      {q:'Izračunaj geometrijsku sredinu duži a = 3 cm i b = 12 cm.',a:'x = √(3 · 12) = √36 = 6 cm.'}
    ],
    remember:'Uvek iste jedinice! Proporcija: a · d = b · c; srednja proporcionala: x = √(a · b); podela u razmeri: uvedi k!',
    examples:[
      {
        title:'Razmera u različitim jedinicama i četvrta proporcionala (Osnovni)',
        statement:'a) Odredi razmeru duži a = 24 cm i b = 0,6 m.  b) Odredi duž x ako je x : 12 = 15 : 18.',
        steps:[
          'a) Prevedemo metre u centimetre: b = 0,6 m = 60 cm.',
          'a) Skratimo razmeru sa 12: a : b = 24 : 60 = 2 : 5.',
          'b) Proizvod spoljašnjih = proizvod unutrašnjih: 18 · x = 12 · 15 = 180 ⇒ x = 180 : 18 = 10 cm.'
        ],
        answer:'a) 2 : 5;  b) x = 10 cm.'
      },
      {
        title:'Geometrijska sredina i produžena proporcija (Srednji)',
        statement:'a) Izračunaj srednju proporcionalu duži a = 4 cm i b = 9 cm.  b) Stranice trougla su u razmeri 3 : 4 : 5, a njegov obim je 60 cm. Odredi dužine stranica.',
        steps:[
          'a) Iz 4 : x = x : 9 sledi x² = 4 · 9 = 36 ⇒ x = √36 = 6 cm.',
          'b) Uvedemo k > 0: a = 3k, b = 4k, c = 5k ⇒ 3k + 4k + 5k = 60 ⇒ 12k = 60 ⇒ k = 5 cm.',
          'b) Stranice su a = 15 cm, b = 20 cm, c = 25 cm (provera: 15 + 20 + 25 = 60 cm ✓).'
        ],
        answer:'a) x = 6 cm;  b) 15 cm, 20 cm i 25 cm.'
      },
      {
        title:'Povezivanje dve razmere preko zajedničke duži (Napredni)',
        statement:'Stranice trougla a, b, c zadovoljavaju razmere a : b = 2 : 3 i b : c = 4 : 5, a obim trougla je 70 cm. Izračunaj sve tri stranice.',
        steps:[
          'Zajednička stranica je b (u prvoj razmeri 3, u drugoj 4). NZS(3, 4) = 12.',
          'Proširimo prvu razmeru sa 4, a drugu sa 3: a : b = 8 : 12 i b : c = 12 : 15 ⇒ a : b : c = 8 : 12 : 15.',
          'Uvedemo k: 8k + 12k + 15k = 70 ⇒ 35k = 70 ⇒ k = 2 ⇒ a = 16 cm, b = 24 cm, c = 30 cm (16 + 24 > 30 ✓).'
        ],
        answer:'a = 16 cm,  b = 24 cm,  c = 30 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi nesvodivu razmeru duži a i b ako je: a) a = 16 cm, b = 24 cm;  b) a = 45 mm, b = 1,5 dm.',hint:'b) 1,5 dm = 150 mm, pa skrati sa 15!',steps:['a) 16 : 24 = 2 : 3.','b) 45 mm : 150 mm = 3 : 10.'],answer:'a) 2 : 3;  b) 3 : 10.'},
      {level:'basic',prompt:'Izračunaj duž x iz proporcije: a) 8 : x = 12 : 15;  b) 9 : 12 = x : 20.',hint:'Spoljašnji · spoljašnji = unutrašnji · unutrašnji.',steps:['a) 12x = 120 ⇒ x = 10.','b) 12x = 180 ⇒ x = 15.'],answer:'a) x = 10;  b) x = 15.'},
      {level:'medium',prompt:'Duž AB dužine 45 cm podeljena je tačkom M u razmeri |AM| : |MB| = 4 : 5. Izračunaj dužine delova |AM| i |MB|.',hint:'4k + 5k = 45 ⇒ 9k = 45!',steps:['9k = 45 ⇒ k = 5 ⇒ |AM| = 20 cm, |MB| = 25 cm.'],answer:'|AM| = 20 cm,  |MB| = 25 cm.'},
      {level:'medium',prompt:'Izračunaj geometrijsku sredinu duži: a) a = 2 cm, b = 18 cm;  b) a = 5 cm, b = 20 cm.',hint:'x = √(a · b).',steps:['a) x = √36 = 6 cm.','b) x = √100 = 10 cm.'],answer:'a) 6 cm;  b) 10 cm.'},
      {level:'advanced',prompt:'Razmera dve duži je a : b = 3 : 7, a njihova razlika b − a = 24 cm. Izračunaj dužine obe duži i njihovu geometrijsku sredinu.',hint:'a = 3k, b = 7k ⇒ 7k − 3k = 24 ⇒ k = 6!',steps:['4k = 24 ⇒ k = 6 ⇒ a = 18 cm, b = 42 cm.','x = √(18 · 42) = √(9 · 2 · 2 · 21) = 6√21 cm.'],answer:'a = 18 cm,  b = 42 cm,  x = 6√21 cm.'},
      {level:'advanced',prompt:'Ako je a : b = 3 : 5 i b : c = 2 : 3, a c − a = 18 cm, izračunaj a, b i c.',hint:'Izjednači b na NZS(5, 2) = 10: a : b : c = 6 : 10 : 15!',steps:['a : b : c = 6 : 10 : 15 ⇒ 15k − 6k = 18 ⇒ 9k = 18 ⇒ k = 2.','a = 12 cm, b = 20 cm, c = 30 cm.'],answer:'a = 12 cm,  b = 20 cm,  c = 30 cm.'}
    ]
  },

  /* ======================== 2. TALESOVA TEOREMA ======================== */
  'g8-talesova-teorema':{
    richMode:true,
    svg:SVGS['g8-talesova-teorema'],
    summary:'Ako paralelne prave seku krake ugla, one na kracima odsecaju proporcionalne duži — a odnos samih paralelnih odsečaka jednak je odnosu duži merenih od temena ugla!',
    realLife:'Tales iz Mileta je pre više od 2 600 godina iskoristio ovu ideju da izmeri visinu Keopsove piramide bez penjanja, a danas je ista teorema osnova perspektivnog crtanja i geodezije!',
    goals:[
      'Da tačno zapišeš Talesove proporcije za odsečke na kracima ugla i za same paralelne odsečke',
      'Da primeniš obrnutu Talesovu teoremu za proveru da li su dve prave paralelne',
      'Da konstruišeš podelu duži na n jednakih delova ili u zadatoj razmeri m : n'
    ],
    keyIdea:'Kada je AA₁ ∥ BB₁ na kracima ugla sa vrhom O, važe DVA pravila: 1) odsečci na kracima su proporcionalni (|OA| : |AB| = |OA₁| : |A₁B₁|); 2) paralelni odsečci idu preko dužina od vrha O (|OA| : |OB| = |AA₁| : |BB₁|)!',
    formula:'|OA| : |AB| = |OA₁| : |A₁B₁|   |   |OA| : |OB| = |OA₁| : |OB₁| = |AA₁| : |BB₁|',
    keyFacts:[
      'Teorema važi i u „leptir” položaju (kada paralelne prave leže sa SUPROTNIH strana temena O): |OA| : |OB| = |OA₁| : |OB₁| = |AA₁| : |BB₁|.',
      'U trouglu ABC: ako je MN ∥ BC (M ∈ AB, N ∈ AC), tada je |AM| : |MB| = |AN| : |NC| i |AM| : |AB| = |MN| : |BC|.',
      'Obrnuta Talesova teorema: ako je |AM| : |MB| = |AN| : |NC| (u istom rasporedu tačaka), onda je MN ∥ BC!',
      'Konstrukcija podele duži AB u razmeri m : n: povuci pomoćnu polupravu iz A, nanesi m + n jednakih odsečaka, spoji poslednju tačku sa B i povuci paralelu kroz m-tu tačku.'
    ],
    visualTitle:'Tri oblika Talesove teoreme',
    visualLead:'Pazi koje odsečke stavljaš u proporciju:',
    cases:[
      {label:'Odsečci na kracima',rule:'Gornji prema donjem levo = gornji prema donjem desno.',example:'|OA|=6, |AB|=9, |OA₁|=8 ⇒ 6:9 = 8:x ⇒ x = 12'},
      {label:'Paralelni odsečci',rule:'UVEK uzmi ceo krak |OB| = |OA| + |AB|, NIKADA samo |AB|!',example:'|OA|=4, |AB|=6 ⇒ |OB|=10; |AA₁|=6 ⇒ 4:10 = 6:|BB₁| ⇒ 15'},
      {label:'„Leptir” položaj',rule:'Tačka O je IZMEĐU paralelnih pravih — proporcija ide kroz O!',example:'|OA|=5, |OB|=15, |AA₁|=6 ⇒ 5:15 = 6:|BB₁| ⇒ |BB₁|=18'},
      {label:'Obrnuti Tales (provera ∥)',rule:'Izračunaj obe razmere: ako su jednake, prave su PARALELNE!',example:'4/6 = 2/3 i 6/9 = 2/3 ⇒ MN ∥ BC ✓'}
    ],
    strategy:[
      'Prvo obeleži teme ugla O (ili teme A trougla) i proveri da li zadatak traži odsečak na KRAKU ili PARALELNI odsečak!',
      'Ako zadatak uključuje paralelne duži (|AA₁| i |BB₁| ili |MN| i |BC|), odmah izračunaj celu stranicu |OB| = |OA| + |AB|!',
      'Uvek uparuj odgovarajuće delove u istom smeru: (mali : veliki) = (mali : veliki).',
      'Za proveru paralelnosti (obrnuta teorema) skrati oba razlomka do kraja — ako su jednaki, prave su paralelne!'
    ],
    checkTip:'Zdravorazumska provera: duži paralelni odsečak |BB₁| mora uvek biti VEĆI od kraćeg |AA₁| (u istom odnosu kao |OB| prema |OA|)!',
    pitfall:'Najčešća greška na pismenom je pisanje |OA| : |AB| = |AA₁| : |BB₁|! Paralelni odsečci su stranice dva trougla (△OAA₁ i △OBB₁), pa UVEK idu u odnosu celih stranica |OA| : |OB|!',
    wrongRight:[
      {wrong:'Ako je |OA| = 4, |AB| = 6 i |AA₁| = 6, onda 4 : 6 = 6 : |BB₁| ⇒ |BB₁| = 9.',right:'Ceo krak je |OB| = 4 + 6 = 10 ⇒ 4 : 10 = 6 : |BB₁| ⇒ |BB₁| = 15 cm!',why:'|AB| je deo kraka (stranica trapeza), a ne stranica trougla △OBB₁ — mora se uzeti ceo |OB|!'},
      {wrong:'U razmeri 2 : 3 na pomoćnom polupravcu nanosimo 3 jednaka odsečka.',right:'Nanosimo m + n = 2 + 3 = 5 jednakih odsečaka, pa paralelom kroz 2. tačku delimo duž!',why:'Prvi deo ima 2, a drugi 3 jednake jedinice, pa cela duž odgovara zbiru 2 + 3 = 5 delova!'}
    ],
    quickChecks:[
      {q:'U △ABC je MN ∥ BC, |AM| = 6 cm, |MB| = 3 cm, |AN| = 8 cm. Koliko je |NC|?',a:'6 : 3 = 8 : |NC| ⇒ |NC| = 4 cm.'},
      {q:'U istom trouglu (|AM| = 6, |MB| = 3) ako je |BC| = 12 cm, koliko je |MN|?',a:'|AB| = 9 cm ⇒ |MN| : 12 = 6 : 9 ⇒ |MN| = 8 cm.'}
    ],
    remember:'Na kracima: |OA| : |AB| = |OA₁| : |A₁B₁|. Za paralele UVEK ceo krak: |OA| : |OB| = |AA₁| : |BB₁|!',
    examples:[
      {
        title:'Odsečci na kracima ugla (Osnovni)',
        statement:'Paralelne prave a i b seku krake ugla sa vrhom O u tačkama A, B i A₁, B₁. Ako je |OA| = 6 cm, |AB| = 9 cm i |OA₁| = 8 cm, izračunaj |A₁B₁| i |OB₁|.',
        steps:[
          'Po Talesovoj teoremi: |OA| : |AB| = |OA₁| : |A₁B₁|.',
          '6 : 9 = 8 : |A₁B₁| ⇒ 6 · |A₁B₁| = 72 ⇒ |A₁B₁| = 12 cm.',
          'Ceo krak: |OB₁| = |OA₁| + |A₁B₁| = 8 + 12 = 20 cm.'
        ],
        answer:'|A₁B₁| = 12 cm,  |OB₁| = 20 cm.'
      },
      {
        title:'Paralelni odsečci u trouglu — pazimo na celu stranicu! (Srednji)',
        statement:'U trouglu ABC prava paralelna stranici BC seče AB u tački M i AC u tački N. Ako je |AM| = 4 cm, |MB| = 6 cm i |MN| = 6 cm, izračunaj |BC|.',
        steps:[
          'Prvo izračunamo celu stranicu |AB| = |AM| + |MB| = 4 + 6 = 10 cm.',
          'Primeni Talesovu teoremu za paralelne odsečke: |AM| : |AB| = |MN| : |BC|.',
          '4 : 10 = 6 : |BC| ⇒ 4 · |BC| = 60 ⇒ |BC| = 15 cm.'
        ],
        answer:'|BC| = 15 cm.'
      },
      {
        title:'„Leptir” položaj i provera paralelnosti (Napredni)',
        statement:'a) Prave AA₁ i BB₁ su paralelne, a duži AB i A₁B₁ se seku u tački O. Ako je |OA| = 5 cm, |OB| = 15 cm i |AA₁| = 6 cm, odredi |BB₁|.  b) U △ABC je |AM| = 4, |MB| = 6, |AN| = 6, |NC| = 9. Da li je MN ∥ BC?',
        steps:[
          'a) U unakrsnom („leptir”) položaju: |OA| : |OB| = |AA₁| : |BB₁| ⇒ 5 : 15 = 6 : |BB₁| ⇒ |BB₁| = 18 cm.',
          'b) Proverimo razmere odsečaka: |AM| : |MB| = 4 : 6 = 2 : 3;  |AN| : |NC| = 6 : 9 = 2 : 3.',
          'b) Pošto su razmere jednake, po obrnutoj Talesovoj teoremi važi MN ∥ BC!'
        ],
        answer:'a) |BB₁| = 18 cm;  b) Da, MN ∥ BC.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Paralelne prave seku krake ugla tako da je |OA| = 5 cm, |AB| = 10 cm i |OA₁| = 7 cm. Izračunaj |A₁B₁|.',hint:'5 : 10 = 7 : |A₁B₁|.',steps:['|A₁B₁| = (10 · 7) / 5 = 14 cm.'],answer:'14 cm.'},
      {level:'basic',prompt:'U △ABC je MN ∥ BC, |AM| = 8 cm, |AB| = 12 cm i |BC| = 18 cm. Izračunaj |MN|.',hint:'|AM| : |AB| = |MN| : |BC|.',steps:['8 : 12 = |MN| : 18 ⇒ |MN| = (8 · 18) / 12 = 12 cm.'],answer:'12 cm.'},
      {level:'medium',prompt:'U △ABC je MN ∥ BC, |AM| = 9 cm, |MB| = 6 cm i |MN| = 12 cm. Izračunaj |BC|.',hint:'Prvo izračunaj ceo |AB| = 9 + 6 = 15 cm!',steps:['9 : 15 = 12 : |BC| ⇒ 3 : 5 = 12 : |BC| ⇒ |BC| = 20 cm.'],answer:'20 cm.'},
      {level:'medium',prompt:'U △ABC je |AB| = 18 cm, |AM| = 6 cm, |AC| = 24 cm i |AN| = 8 cm (M ∈ AB, N ∈ AC). Da li je MN ∥ BC?',hint:'Uporedi |AM| : |AB| i |AN| : |AC|!',steps:['6 : 18 = 1 : 3 i 8 : 24 = 1 : 3 ⇒ razmere su jednake ⇒ MN ∥ BC.'],answer:'Da, MN ∥ BC.'},
      {level:'advanced',prompt:'Prave AB i CD su paralelne, a duži AD i BC se seku u tački S. Ako je |AB| = 12 cm, |CD| = 18 cm i |BC| = 25 cm, izračunaj dužine |BS| i |SC|.',hint:'|BS| : |SC| = |AB| : |CD| = 12 : 18 = 2 : 3, a |BS| + |SC| = 25!',steps:['2k + 3k = 25 ⇒ k = 5 ⇒ |BS| = 10 cm, |SC| = 15 cm.'],answer:'|BS| = 10 cm,  |SC| = 15 cm.'},
      {level:'advanced',prompt:'U △ABC je MN ∥ BC, |AB| = 15 cm, |BC| = 20 cm i |MN| = 12 cm. Izračunaj |AM| i |MB|.',hint:'Iz |AM| : 15 = 12 : 20 prvo nađi |AM|, pa |MB| = 15 − |AM|!',steps:['|AM| = (15 · 12) / 20 = 9 cm ⇒ |MB| = 15 − 9 = 6 cm.'],answer:'|AM| = 9 cm,  |MB| = 6 cm.'}
    ]
  },

  /* ======================== 3. SLIČNOST TROUGLOVA ======================== */
  'g8-slicnost-trouglova':{
    richMode:true,
    svg:SVGS['g8-slicnost-trouglova'],
    summary:'Dva trougla su slična (△ABC ∼ △A₁B₁C₁) ako imaju isti oblik — jednake odgovarajuće uglove i proporcionalne odgovarajuće stranice sa koeficijentom sličnosti k!',
    realLife:'Zumiranje slike na telefonu ili zum objektiva foto-aparata stvara slične figure: uglovi se uopšte ne menjaju, a sve dužine rastu ili se smanjuju isti broj puta (k)!',
    goals:[
      'Da prepoznaš i primeniš sva tri stava sličnosti trouglova: UU, SUS i SSS',
      'Da pravilno upariš odgovarajuća temena i stranice (naspram jednakih uglova stoje odgovarajuće stranice!)',
      'Da izračunaš koeficijent sličnosti k i nepoznate stranice trouglova u trapezu i složenim figurama'
    ],
    keyIdea:'Ne moramo proveravati svih 6 elemenata (3 ugla + 3 stranice)! Dovoljan je JEDAN od tri stava: UU (dva jednaka ugla — treći je automatski jednak!), SUS (dve proporcionalne stranice + jednak ugao IZMEĐU njih) ili SSS (sve tri stranice proporcionalne).',
    formula:L('△ABC ∼ △A₁B₁C₁ ⇔ α=α₁, β=β₁, γ=γ₁   |   a₁/a = b₁/b = c₁/c = k   |   Stavovi: UU, SUS, SSS','△ABC ∼ △A₁B₁C₁ ⇔ α=α₁, β=β₁, γ=γ₁   |   a₁/a = b₁/b = c₁/c = k   |   Ставови: УУ, СУС, ССС'),
    keyFacts:[
      'Zapis △ABC ∼ △DEF ZNAČI tačan redosled temena: ∠A = ∠D, ∠B = ∠E, ∠C = ∠F i AB/DE = BC/EF = CA/FD!',
      'Stav UU je ubedljivo najčešći u zadacima — posebno kod pravouglih trouglova (dovoljan je JEDAN jednak oštar ugao!) i paralelnih pravih (saglasni/naizmenični uglovi).',
      'Svi jednakostranični trouglovi su međusobno slični (svi uglovi su 60°); dva jednakokraka trougla su slična ako imaju jednak ugao pri vrhu (ili pri osnovici).',
      'Podudarnost (≅) je samo poseban slučaj sličnosti kod kojeg je koeficijent sličnosti k = 1.'
    ],
    visualTitle:'Tri stava sličnosti trouglova',
    visualLead:'Izaberi stav prema tome šta je zadato u zadatku:',
    cases:[
      {label:'Stav UU (ugao–ugao)',rule:'Dva para jednakih uglova ⇒ trouglovi su slični!',example:'△ABC (50°, 65°) i △DEF (65°, 65°): treći ugao je 65° i 50° ⇒ slični (UU)!'},
      {label:'Stav SUS',rule:'Dve stranice proporcionalne i ZAHVAĆENI ugao jednak!',example:'4/6 = 6/9 = 2/3 i ugao između njih 50° = 50° ⇒ slični (SUS)!'},
      {label:'Stav SSS',rule:'Sve tri stranice poređane po veličini daju isti količnik k!',example:'(6, 9, 12) i (10, 15, 20): 6/10 = 9/15 = 12/20 = 3/5 ⇒ slični (SSS)!'},
      {label:'Trapez i dijagonale',rule:'Dijagonale trapeza (AB ∥ CD) grade slične trouglove △ABS ∼ △CDS (UU)!',example:'|AB|=15, |CD|=10, |SA|=9 ⇒ |SC| = 9 · (10/15) = 6 cm'}
    ],
    strategy:[
      'Kod zadatka sa uglovima UVEK prvo izračunaj treći ugao (180° − α − β) pre nego što zaključiš da trouglovi nisu slični!',
      'Kod stava SSS uvek prvo poređaj stranice OBA trougla od najkraće do najduže, pa tek onda deli par po par!',
      'Kod postavljanja proporcije stranica uvek pitaj: „Koja stranica leži NASPRAM istog ugla?” — tako nikada nećeš pomešati parove!',
      'U trapezu (AB ∥ CD) sa presekom dijagonala S uvek koristi naizmenične uglove: ∠SAB = ∠SCD i ∠SBA = ∠SDC ⇒ △ABS ∼ △CDS!'
    ],
    checkTip:'Za proveru sličnosti po SSS podeli najkraću sa najkraćom, srednju sa srednjom i najdužu sa najdužom — sva tri količnika moraju biti JEDNAKA!',
    pitfall:'Učenici kod stava SUS zaborave da jednaki ugao mora biti IZMEĐU proporcionalnih stranica, ili u zapisu △ABC ∼ △DEF upare pogrešne stranice!',
    wrongRight:[
      {wrong:'△ABC (40°, 60°) i △DEF (40°, 80°) nisu slični jer 60° ≠ 80°.',right:'Treći ugao u △ABC je 180° − 100° = 80° ⇒ oba trougla imaju 40°, 60°, 80° ⇒ SLIČNI (UU)!',why:'Uvek izračunaj i treći ugao pre poređenja!'},
      {wrong:'U △ABC ∼ △DEF ako je a = 6, b = 8, c = 10 i e = 12, onda je k = 12 / 6 = 2.',right:'Teme E odgovara temenu B ⇒ stranica e odgovara stranici b = 8 ⇒ k = 12 / 8 = 1,5!',why:'Stranica a ide uz d, b uz e, c uz f — uvek prati redosled temena!'}
    ],
    quickChecks:[
      {q:'Da li su trouglovi sa stranicama (6, 9, 12) i (10, 15, 20) slični?',a:'Da (SSS), jer je 6/10 = 9/15 = 12/20 = 3/5.'},
      {q:'△ABC ∼ △DEF, stranice △ABC su 5, 7, 9 cm, a najkraća stranica △DEF je 15 cm. Kolike su ostale dve?',a:'k = 15/5 = 3 ⇒ 21 cm i 27 cm.'}
    ],
    remember:'UU (dva ugla), SUS (dve stranice + ugao između), SSS (sve tri stranice proporcionalne). Uvek uparuj stranice naspram jednakih uglova!',
    examples:[
      {
        title:'Računanje stranica sličnih trouglova (Osnovni)',
        statement:'Dat je trougao △ABC sa stranicama a = 6 cm, b = 8 cm, c = 10 cm. Trougao △DEF je sličan △ABC (△ABC ∼ △DEF), a njegova stranica d = 9 cm. Izračunaj stranice e i f.',
        steps:[
          'Stranica d odgovara stranici a, pa je koeficijent sličnosti k = d / a = 9 / 6 = 3/2 = 1,5.',
          'Izračunamo ostale stranice množenjem sa k = 1,5: e = 1,5 · 8 = 12 cm;  f = 1,5 · 10 = 15 cm.',
          'Provera: 9/6 = 12/8 = 15/10 = 1,5 i važi nejednakost 9 + 12 > 15 ✓.'
        ],
        answer:'e = 12 cm,  f = 15 cm.'
      },
      {
        title:'Provera sličnosti po UU i SSS (Srednji)',
        statement:'a) Proveri da li su slični △ABC (α = 50°, β = 65°) i △DEF (δ = 65°, ε = 65°).  b) Proveri da li su slični trouglovi sa stranicama (8, 12, 16) i (10, 15, 20).',
        steps:[
          'a) U △ABC je γ = 180° − 50° − 65° = 65°. Oba trougla imaju uglove 65° i 65° (i treći 50°) ⇒ slični su po stavu UU!',
          'b) Poređamo stranice po veličini i delimo: 8/10 = 4/5;  12/15 = 4/5;  16/20 = 4/5.',
          'b) Sve tri razmere su jednake 4/5 ⇒ trouglovi su slični po stavu SSS!'
        ],
        answer:'a) Da, po stavu UU;  b) Da, po stavu SSS (k = 4/5).'
      },
      {
        title:'Slični trouglovi u trapezu (Napredni)',
        statement:'Osnovice trapeza ABCD su |AB| = 15 cm i |CD| = 10 cm, a dijagonale AC i BD se seku u tački S. Ako je |SA| = 9 cm i |BD| = 20 cm, izračunaj |SC|, |SB| i |SD|.',
        steps:[
          'Pošto je AB ∥ CD, naizmenični uglovi su jednaki: ∠SAB = ∠SCD i ∠SBA = ∠SDC ⇒ △ABS ∼ △CDS (UU).',
          'Koeficijent sličnosti je |AB| / |CD| = 15 / 10 = 3 / 2.',
          'Za |SC|: |SA| / |SC| = 3 / 2 ⇒ 9 / |SC| = 3 / 2 ⇒ |SC| = 6 cm.',
          'Za |SB| i |SD|: |SB| : |SD| = 3 : 2 i |SB| + |SD| = 20 ⇒ 5t = 20 ⇒ t = 4 ⇒ |SB| = 12 cm, |SD| = 8 cm.'
        ],
        answer:'|SC| = 6 cm,  |SB| = 12 cm,  |SD| = 8 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Trouglovi △ABC i △A₁B₁C₁ su slični. Stranice prvog su 4 cm, 6 cm i 8 cm, a najduža stranica drugog je 20 cm. Izračunaj ostale dve stranice drugog trougla.',hint:'k = 20 / 8 = 2,5!',steps:['k = 2,5 ⇒ 4 · 2,5 = 10 cm i 6 · 2,5 = 15 cm.'],answer:'10 cm i 15 cm.'},
      {level:'basic',prompt:'U pravouglom △ABC jedan oštar ugao je 38°, a u pravouglom △DEF jedan oštar ugao je 52°. Da li su ovi trouglovi slični?',hint:'Izračunaj drugi oštar ugao u △ABC: 90° − 38° = ?!',steps:['90° − 38° = 52° ⇒ oba trougla imaju 90° i 52° ⇒ slični po UU!'],answer:'Da, po stavu UU.'},
      {level:'medium',prompt:'Stranice trougla su 9 cm, 12 cm i 15 cm. Izračunaj stranice njemu sličnog trougla čiji je obim 24 cm.',hint:'Obim prvog je 36 cm ⇒ k = 24 / 36 = 2/3!',steps:['O₁ = 9 + 12 + 15 = 36 cm ⇒ k = 24/36 = 2/3.','Stranice: 6 cm, 8 cm i 10 cm.'],answer:'6 cm, 8 cm i 10 cm.'},
      {level:'medium',prompt:'Proveri da li su slični trouglovi sa stranicama: a) (6, 8, 10) i (9, 12, 16);  b) (5, 7, 9) i (15, 21, 27).',hint:'Poređaj po veličini i proveri sva tri količnika!',steps:['a) 6/9 = 2/3, 8/12 = 2/3, ali 10/16 = 5/8 ≠ 2/3 ⇒ NISU slični.','b) 5/15 = 7/21 = 9/27 = 1/3 ⇒ JESU slični (SSS).'],answer:'a) Ne;  b) Da (SSS, k = 1/3).'},
      {level:'advanced',prompt:'U trapezu ABCD (AB ∥ CD) dijagonale se seku u tački S. Ako je |AB| = 18 cm, |CD| = 12 cm i |AC| = 25 cm, odredi |AS| i |SC|.',hint:'△ABS ∼ △CDS ⇒ |AS| : |SC| = 18 : 12 = 3 : 2!',steps:['3t + 2t = 25 ⇒ t = 5 ⇒ |AS| = 15 cm, |SC| = 10 cm.'],answer:'|AS| = 15 cm,  |SC| = 10 cm.'},
      {level:'advanced',prompt:'U △ABC tačka D leži na stranici AB tako da je ∠ACD = ∠ABC. Ako je |AD| = 4 cm i |AB| = 9 cm, izračunaj |AC|.',hint:'Uporedi △ACD i △ABC: imaju zajednički ugao kod A i ∠ACD = ∠B ⇒ UU!',steps:['△ACD ∼ △ABC ⇒ |AC| / |AB| = |AD| / |AC| ⇒ |AC|² = 4 · 9 = 36 ⇒ |AC| = 6 cm.'],answer:'|AC| = 6 cm.'}
    ]
  },

  /* ======================== 4. EUKLIDOVE TEOREME ======================== */
  'g8-euklidove-teoreme':{
    richMode:true,
    svg:SVGS['g8-euklidove-teoreme'],
    summary:'Visina h na hipotenuzu deli pravougli trougao na dva slična pravougla trougla, odakle slede Euklidove teoreme: h² = p · q, a² = c · p i b² = c · q!',
    realLife:'Euklidove teoreme omogućavaju konstrukciju kvadratnog korena √n samo šestarom i lenjirom (konstruišemo polukrug prečnika n + 1, pa je visina h = √(n · 1) = √n) i koriste se u statičkim proračunima krovnih nosača!',
    goals:[
      'Da razumeš zašto visina na hipotenuzu daje tri međusobno slična pravougla trougla',
      'Da primeniš visinsku (h² = p · q) i katetske Euklidove teoreme (a² = c · p, b² = c · q)',
      'Da iz bilo koja dva elementa pravouglog trougla (npr. p i q, ili a i c, ili h i p) izračunaš sve ostale'
    ],
    keyIdea:'Visina CD = h na hipotenuzu AB = c deli hipotenuzu na odsečke (ortogonalne projekcije kateta) p = |BD| (uz katetu a) i q = |AD| (uz katetu b), gde je c = p + q. Iz sličnosti △ACD ∼ △CBD ∼ △ABC odmah dobijamo sve tri Euklidove formule!',
    formula:'h² = p · q   |   a² = c · p   |   b² = c · q   |   c = p + q   |   a · b = c · h',
    keyFacts:[
      'Svaka Euklidova teorema je geometrijska sredina: h je srednja proporcionala za p i q; a za c i p; b za c i q!',
      'Sabiranjem katetskih teorema dobijamo dokaz Pitagorine teoreme: a² + b² = c·p + c·q = c·(p + q) = c²!',
      'Uvek zapamti uparivanje: kateta a ide sa SVOJOM projekcijom p (bliži odsečak!), a kateta b sa SVOJOM projekcijom q!',
      'Veza sa površinom trougla daje četvrtu korisnu formulu: P = (a · b)/2 = (c · h)/2 ⇒ h = (a · b) / c.'
    ],
    visualTitle:'Četiri najčešća zadatka sa Euklidovim teoremama',
    visualLead:'Izaberi formulu prema poznatim podacima:',
    cases:[
      {label:'Dati p i q',rule:'c = p + q, h = √(pq), a = √(cp), b = √(cq).',example:'p = 9, q = 16 ⇒ c = 25, h = 12, a = 15, b = 20'},
      {label:'Dati h i p',rule:'Iz h² = p · q odmah nađi q = h² / p, pa c = p + q!',example:'h = 6, p = 3 ⇒ q = 36/3 = 12 ⇒ c = 15, P = 45'},
      {label:'Dati a i c',rule:'Iz a² = c · p nađi p = a² / c, pa q = c − p!',example:'a = 6, c = 10 ⇒ p = 3,6; q = 6,4; h = 4,8'},
      {label:'Dati b i q',rule:'Iz b² = c · q nađi celu hipotenuzu c = b² / q!',example:'b = 12, q = 9 ⇒ c = 144/9 = 16; p = 7'}
    ],
    strategy:[
      'Uvek nacrtaj skicu pravouglog trougla sa visinom h i jasno upiši koja je projekcija uz katetu a (p), a koja uz katetu b (q)!',
      'Zapiši c = p + q — čim znaš dva od tri broja (c, p, q), treći je odmah poznat!',
      'Ako su poznati a i b, najbrže je c = √(a² + b²), zatim h = ab/c, pa p = a²/c i q = b²/c.',
      'Na kraju UVEK uradi brzu proveru: da li je a · b = c · h i p + q = c?'
    ],
    checkTip:'Zlatna provera: u svakom pravouglom trouglu mora istovremeno važiti p + q = c, a² + b² = c² i a · b = c · h!',
    pitfall:'Učenici u formulu a² = c · p ubace q umesto p, ili za h² = p · q ubace hipotenuzu c umesto drugog odsečka!',
    wrongRight:[
      {wrong:'Ako je p = 4 i q = 9, onda je h = (4 + 9) / 2 = 6,5.',right:'h = √(p · q) = √(4 · 9) = √36 = 6 cm!',why:'Visina na hipotenuzu je GEOMETRIJSKA sredina odsečaka p i q, a ne aritmetička!'},
      {wrong:'Ako je a = 15 i c = 25, onda je a² = p · q ⇒ p = 15.',right:'Katetska teorema je a² = c · p ⇒ 225 = 25 · p ⇒ p = 9 cm!',why:'U katetskoj teoremi stoji CELA hipotenuza c i pripadna projekcija p!'}
    ],
    quickChecks:[
      {q:'Projekcije kateta na hipotenuzu su p = 4 cm i q = 9 cm. Kolika je visina h na hipotenuzu?',a:'h = √(4 · 9) = √36 = 6 cm.'},
      {q:'Visina na hipotenuzu je h = 6 cm, a jedan odsečak p = 4 cm. Koliki je drugi odsečak q?',a:'36 = 4 · q ⇒ q = 9 cm.'}
    ],
    remember:'h² = p · q (visina), a² = c · p i b² = c · q (katete), c = p + q. Uvek proveri a · b = c · h!',
    examples:[
      {
        title:'Dati odsečci p i q — nađi ceo trougao (Osnovni)',
        statement:'Visina na hipotenuzu pravouglog trougla deli hipotenuzu na odsečke p = 9 cm i q = 16 cm. Izračunaj hipotenuzu c, visinu h, katete a i b i površinu P.',
        steps:[
          'Hipotenuza: c = p + q = 9 + 16 = 25 cm.',
          'Visina: h = √(p · q) = √(9 · 16) = √144 = 12 cm.',
          'Katete: a = √(c · p) = √(25 · 9) = 15 cm;  b = √(c · q) = √(25 · 16) = 20 cm.',
          'Površina: P = (c · h)/2 = (25 · 12)/2 = 150 cm² (provera: a·b/2 = 300/2 = 150 ✓).'
        ],
        answer:'c = 25 cm,  h = 12 cm,  a = 15 cm,  b = 20 cm,  P = 150 cm².'
      },
      {
        title:'Obrnuti zadatak — dati h i p (Srednji)',
        statement:'Visina na hipotenuzu pravouglog trougla iznosi h = 6 cm, a projekcija jedne katete je p = 3 cm. Izračunaj drugi odsečak q, hipotenuzu c i površinu P trougla.',
        steps:[
          'Iz visinske teoreme h² = p · q imamo 6² = 3 · q ⇒ 36 = 3q ⇒ q = 12 cm.',
          'Hipotenuza je c = p + q = 3 + 12 = 15 cm.',
          'Površina: P = (c · h) / 2 = (15 · 6) / 2 = 45 cm².'
        ],
        answer:'q = 12 cm,  c = 15 cm,  P = 45 cm².'
      },
      {
        title:'Određivanje projekcija iz kateta 6 i 8 cm (Napredni)',
        statement:'Katete pravouglog trougla iznose a = 6 cm i b = 8 cm. Izračunaj hipotenuzu c, visinu h i projekcije p i q kateta na hipotenuzu.',
        steps:[
          'Pitagorina teorema: c = √(6² + 8²) = √100 = 10 cm.',
          'Katetske teoreme: p = a² / c = 36 / 10 = 3,6 cm;  q = b² / c = 64 / 10 = 6,4 cm.',
          'Visina: h = (a · b) / c = 48 / 10 = 4,8 cm (provera: p · q = 3,6 · 6,4 = 23,04 = 4,8² ✓!).'
        ],
        answer:'c = 10 cm,  h = 4,8 cm,  p = 3,6 cm,  q = 6,4 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odsečci na hipotenuzi su p = 2 cm i q = 8 cm. Izračunaj visinu h na hipotenuzu, hipotenuzu c i površinu P trougla.',hint:'h = √(2 · 8), c = 2 + 8, P = (c · h)/2.',steps:['h = √16 = 4 cm;  c = 10 cm;  P = (10 · 4)/2 = 20 cm².'],answer:'h = 4 cm,  c = 10 cm,  P = 20 cm².'},
      {level:'basic',prompt:'Odsečci na hipotenuzi su p = 4 cm i q = 9 cm. Izračunaj visinu h, hipotenuzu c i katete a i b.',hint:'c = 13, h = √36, a = √(13·4), b = √(13·9).',steps:['c = 13 cm; h = 6 cm; a = 2√13 cm; b = 3√13 cm.'],answer:'c = 13 cm,  h = 6 cm,  a = 2√13 cm,  b = 3√13 cm.'},
      {level:'medium',prompt:'Visina na hipotenuzu iznosi h = 12 cm, a odsečak q = 16 cm. Izračunaj p, c i katetu a.',hint:'p = h² / q = 144 / 16 = 9 cm!',steps:['p = 9 cm ⇒ c = 25 cm ⇒ a = √(25 · 9) = 15 cm.'],answer:'p = 9 cm,  c = 25 cm,  a = 15 cm.'},
      {level:'medium',prompt:'Kateta pravouglog trougla je b = 12 cm, a njena projekcija na hipotenuzu je q = 9 cm. Izračunaj hipotenuzu c i drugi odsečak p.',hint:'b² = c · q ⇒ 144 = 9c!',steps:['c = 144 / 9 = 16 cm ⇒ p = 16 − 9 = 7 cm.'],answer:'c = 16 cm,  p = 7 cm.'},
      {level:'advanced',prompt:'Katete pravouglog trougla su a = 15 cm i b = 20 cm. Izračunaj hipotenuzu c, visinu h i projekcije p i q.',hint:'c = 25 cm, pa p = a²/c, q = b²/c, h = ab/c!',steps:['c = √(225 + 400) = 25 cm.','p = 225/25 = 9 cm; q = 400/25 = 16 cm; h = 300/25 = 12 cm.'],answer:'c = 25 cm,  h = 12 cm,  p = 9 cm,  q = 16 cm.'},
      {level:'advanced',prompt:'Projekcije kateta na hipotenuzu su u razmeri p : q = 1 : 4, a visina na hipotenuzu je h = 8 cm. Izračunaj površinu P trougla.',hint:'Uvedi p = k, q = 4k ⇒ h² = 4k² = 64 ⇒ k = 4!',steps:['4k² = 64 ⇒ k² = 16 ⇒ k = 4 ⇒ p = 4 cm, q = 16 cm, c = 20 cm.','P = (20 · 8) / 2 = 80 cm².'],answer:'P = 80 cm².'}
    ]
  },

  /* ======================== 5. ODNOS OBIMA I POVRŠINA SLIČNIH TROUGLOVA ======================== */
  'g8-obim-povrsina-slicnih':{
    richMode:true,
    svg:SVGS['g8-obim-povrsina-slicnih'],
    summary:'Ako su dva trougla slična sa koeficijentom k, njihovi obimi i visine odnose se kao k, dok se njihove POVRŠINE odnose kao k²!',
    realLife:'Ako picu prečnika 20 cm zameniš sličnom picom duplo većeg prečnika (40 cm, k = 2), dobijaš 2² = 4 PUTA više pice — a ne samo duplo! Isto važi za boju za krečenje i planove parcela!',
    goals:[
      'Da razlikuješ linearne mere (stranice, visine, težišne duži, obimi → k) od površina (→ k²)',
      'Da iz odnosa površina P₁ : P pronađeš koeficijent sličnosti k = √(P₁ / P) i odnos obima',
      'Da rešiš zadatke sa pravom paralelnom osnovici koja deli trougao na manji trougao i trapez'
    ],
    keyIdea:'Površina je proizvod DVE dužine: P₁ = (a₁ · h₁)/2 = (k·a · k·h)/2 = k² · (a·h/2) = k² · P! Zato svako povećanje stranica k puta povećava obim k puta, a površinu k² puta!',
    formula:'O₁ : O = h₁ : h = k   |   P₁ : P = k²   |   k = √(P₁ / P)',
    keyFacts:[
      'Sve linearne dužine sličnih trouglova (stranice, visine, težišne duži, simetrale, obim, poluprečnici R i r) imaju ISTI odnos k!',
      'Odnos površina je UVEK kvadrat koeficijenta sličnosti: P₁ : P = k².',
      'Obrnuto: ako je P₁ : P = 9 : 16, onda je k = √(9/16) = 3/4 ⇒ O₁ : O = 3 : 4!',
      'Srednja linija trougla (k = 1/2) odseca mali trougao površine 1/4 celog, pa trapez ispod ima 3/4 (odnos delova 1 : 3!).'
    ],
    visualTitle:'Četiri ključne primene zakona k i k²',
    visualLead:'Prvo uvek utvrdi da li zadatak daje k ili k²:',
    cases:[
      {label:'Dato k → nađi O₁ i P₁',rule:'Obim množi sa k, a površinu sa k²!',example:'k = 3, O = 24, P = 20 ⇒ O₁ = 72 cm, P₁ = 9·20 = 180 cm²'},
      {label:'Dato P₁ : P → nađi k',rule:'Izvuci kvadratni koren: k = √(P₁ / P)!',example:'P₁ = 16, P₂ = 36 ⇒ k² = 4/9 ⇒ k = 2/3 ⇒ O₁ : O₂ = 2 : 3'},
      {label:'Zbir/razlika površina',rule:'Ako je O₁ : O₂ = m : n, stavi P₁ = m²t, P₂ = n²t!',example:'O₁:O₂ = 2:5, P₁+P₂ = 116 ⇒ 4t + 25t = 116 ⇒ t = 4 (16 i 100)'},
      {label:'Trougao + trapez (MN ∥ BC)',rule:'Mali △ ima k² celog, a trapez ima (1 − k²) celog!',example:'|AM|:|MB| = 2:1 ⇒ k = 2/3 ⇒ P(△):P(trapez) = 4 : 5!'}
    ],
    strategy:[
      'Uvek na vrhu rešenja napiši dve linije: „Linearno (O, a, h) → k” i „Površina (P) → k²”!',
      'Kada je zadat odnos P₁ : P₂, odmah izračunaj k = √(P₁ / P₂) pre nego što tražiš stranice ili obim.',
      'Kod podele trougla pravom MN ∥ BC, pazi da li je dato |AM| : |AB| (to je odmah k) ili |AM| : |MB| (tada je k = |AM| / (|AM| + |MB|))!',
      'Površina trapeza MBCN uvek se dobija kao razlika: P(MBCN) = P(△ABC) − P(△AMN)!'
    ],
    checkTip:'Brza provera: ako je k > 1 (uvećanje), onda k² mora biti VEĆE od k; ako je k < 1 (umanjenje), onda k² mora biti MANJE od k (npr. k = 1/2 ⇒ k² = 1/4)!',
    pitfall:'Najčešća greška je da se površina pomnoži sa k umesto sa k², ili da se u zadatku sa trapezom k² uzme kao odnos trougla i trapeza umesto trougla i celog trougla!',
    wrongRight:[
      {wrong:'Ako su stranice sličnog trougla 3 puta veće, njegova površina je 3 puta veća.',right:'Površina je 3² = 9 puta veća (obim je 3 puta veći)!',why:'I osnovica i visina se uvećavaju po 3 puta: 3 · 3 = 9!'},
      {wrong:'Ako je P₁ : P₂ = 4 : 9, onda je odnos obima O₁ : O₂ = 4 : 9.',right:'Odnos obima je k = √(4/9) = 2 : 3!',why:'4 : 9 je k², pa za obim (k) moramo korenovati!'}
    ],
    quickChecks:[
      {q:'Koeficijent sličnosti dva trougla je k = 4, a površina manjeg je 15 cm². Kolika je površina većeg?',a:'k² = 16 ⇒ P₁ = 16 · 15 = 240 cm².'},
      {q:'Površine dva slična trougla su 25 cm² i 49 cm². Koliki je odnos njihovih obima?',a:'k = √(25/49) = 5 : 7.'}
    ],
    remember:'Obim, stranice i visine idu sa k; POVRŠINE UVEK idu sa k²! Srednja linija deli površinu trougla u odnosu 1 : 3!',
    examples:[
      {
        title:'Iz koeficijenta k do obima i površine (Osnovni)',
        statement:'Dva trougla su slična sa koeficijentom sličnosti k = 3. Manji trougao ima obim O = 24 cm i površinu P = 20 cm². Izračunaj obim O₁ i površinu P₁ većeg trougla.',
        steps:[
          'Obimi se odnose kao k: O₁ = k · O = 3 · 24 = 72 cm.',
          'Površine se odnose kao k² = 3² = 9: P₁ = 9 · 20 = 180 cm².'
        ],
        answer:'O₁ = 72 cm,  P₁ = 180 cm².'
      },
      {
        title:'Iz odnosa površina do obima (Srednji)',
        statement:'Površine dva slična trougla su P₁ = 16 cm² i P₂ = 36 cm². Ako je obim većeg trougla O₂ = 45 cm, izračunaj obim manjeg trougla O₁.',
        steps:[
          'Iz P₁ / P₂ = k² imamo k² = 16 / 36 = 4 / 9.',
          'Korenujemo: k = √(4/9) = 2/3.',
          'O₁ = k · O₂ = (2/3) · 45 = 30 cm.'
        ],
        answer:'O₁ = 30 cm.'
      },
      {
        title:'Zbir površina i podela trougla pravom paralelnom osnovici (Napredni)',
        statement:'a) Odnos obima dva slična trougla je 2 : 5, a zbir njihovih površina 116 cm². Odredi površinu svakog.  b) U △ABC površine 72 cm² prava MN ∥ BC deli AB tako da je |AM| : |MB| = 2 : 1. Izračunaj površinu trapeza MBCN.',
        steps:[
          'a) k = 2/5 ⇒ P₁ : P₂ = 4 : 25 ⇒ P₁ = 4t, P₂ = 25t ⇒ 29t = 116 ⇒ t = 4 ⇒ P₁ = 16 cm², P₂ = 100 cm².',
          'b) |AM| : |AB| = 2 : (2 + 1) = 2 : 3 ⇒ k = 2/3 ⇒ P(△AMN) = (4/9) · 72 = 32 cm².',
          'b) Površina trapeza: P(MBCN) = 72 − 32 = 40 cm² (odnos 32 : 40 = 4 : 5 ✓).'
        ],
        answer:'a) 16 cm² i 100 cm²;  b) P(MBCN) = 40 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Dva trougla su slična sa koeficijentom k = 2,5. Ako je površina manjeg 16 cm², izračunaj površinu većeg trougla.',hint:'k² = (5/2)² = 25/4 = 6,25.',steps:['P₁ = 6,25 · 16 = 100 cm².'],answer:'100 cm².'},
      {level:'basic',prompt:'Površine dva slična trougla su 9 cm² i 64 cm². Izračunaj odnos njihovih visina i odnos obima.',hint:'k = √(9/64)!',steps:['k = 3/8 ⇒ i visine i obimi se odnose kao 3 : 8.'],answer:'3 : 8.'},
      {level:'medium',prompt:'Površina trougla ABC je 64 cm². Srednja linija MN (paralelna BC) odseca manji trougao AMN. Izračunaj površinu △AMN i površinu trapeza MBCN.',hint:'Za srednju liniju je k = 1/2 ⇒ k² = 1/4!',steps:['P(△AMN) = 64 / 4 = 16 cm²;  P(MBCN) = 64 − 16 = 48 cm².'],answer:'P(△AMN) = 16 cm²,  P(MBCN) = 48 cm².'},
      {level:'medium',prompt:'Stranice dva slična trougla odnose se kao 3 : 4, a razlika njihovih površina iznosi 28 cm². Izračunaj obe površine.',hint:'P₁ = 9t, P₂ = 16t ⇒ 16t − 9t = 28!',steps:['7t = 28 ⇒ t = 4 ⇒ P₁ = 36 cm², P₂ = 64 cm².'],answer:'36 cm² i 64 cm².'},
      {level:'advanced',prompt:'U △ABC površine 100 cm² povučena je prava MN ∥ BC tako da je |MN| : |BC| = 3 : 5. Izračunaj površinu △AMN i površinu trapeza MBCN.',hint:'k = 3/5 ⇒ k² = 9/25!',steps:['P(△AMN) = (9/25) · 100 = 36 cm²;  P(MBCN) = 100 − 36 = 64 cm².'],answer:'P(△AMN) = 36 cm²,  P(MBCN) = 64 cm².'},
      {level:'advanced',prompt:'Prava paralelna osnovici BC deli △ABC na manji trougao i trapez JEDNAKIH površina. Ako je |BC| = 10√2 cm, izračunaj dužinu odsečka |MN|.',hint:'P(△AMN) = (1/2) · P(△ABC) ⇒ k² = 1/2 ⇒ k = 1/√2!',steps:['|MN| = |BC| / √2 = (10√2) / √2 = 10 cm.'],answer:'|MN| = 10 cm.'}
    ]
  },

  /* ======================== 6. PRIMENA SLIČNOSTI U PRAKSI ======================== */
  'g8-primena-slicnosti':{
    richMode:true,
    svg:SVGS['g8-primena-slicnosti'],
    summary:'Sličnost pravouglih trouglova omogućava merenje nepristupačnih visina i daljina (pomoću senke, ogledala ili obale reke), kao i preračunavanje stvarnih dužina i površina na karti!',
    realLife:'Arhitekte, geodete, astronomi i dizajneri mapa svakodnevno koriste sličnost: od merenja visine tornja bez penjanja do preračunavanja površine parka na urbanističkom planu!',
    goals:[
      'Da izračunaš visinu drveta, zgrade ili tornja pomoću dužine senke ili ogledala na tlu',
      'Da izračunaš širinu reke ili jezera pomoću unakrsnih sličnih pravouglih trouglova',
      'Da razlikuješ razmeru dužina (1 : R) i razmeru površina (1 : R²) na geografskoj karti i planu'
    ],
    keyIdea:'Kod svih praktičnih zadataka skiciraj DVA pravougla trougla, proveri da imaju još jedan jednak oštar ugao (paralelni Sunčevi zraci, zakon odbijanja svetlosti ili unakrsni uglovi) ⇒ slični su po stavu UU ⇒ postavi proporciju!',
    formula:'H : h = S : s   |   d_stvarno = d_karta · R   |   P_stvarno = P_karta · R²',
    keyFacts:[
      'Sunčevi zraci u isto doba dana padaju pod ISTIM uglom na tlo ⇒ svaki vertikalni objekat i njegova senka grade slične pravougle trouglove (H : h = S : s)!',
      'Kod merenja ogledalom na tlu, ugao upadanja jednak je uglu odbijanja ⇒ pravougli trouglovi (učenik–ogledalo i zgrada–ogledalo) su slični (UU)!',
      'Kod merenja širine reke biramo pomoćnu tačku C na obali ⇒ unakrsni uglovi kod C i pravi uglovi daju sličnost po UU!',
      'Na planu razmere 1 : R dužina 1 cm odgovara R cm u prirodi, ali površina 1 cm² odgovara R² cm² u prirodi!'
    ],
    visualTitle:'Četiri praktična modela sličnosti',
    visualLead:'Svaki realni problem svodi se na jednostavnu proporciju:',
    cases:[
      {label:'Merenje senkom',rule:'Paralelni Sunčevi zraci ⇒ H : h = S : s.',example:'h = 1,5 m, s = 2 m, S = 14 m ⇒ H = 1,5 · 7 = 10,5 m'},
      {label:'Ogledalo na tlu',rule:'Ugao upadanja = ugao odbijanja ⇒ H : h = D : d.',example:'Oči h = 1,6 m na d = 2 m, zgrada na D = 15 m ⇒ H = 12 m'},
      {label:'Širina reke',rule:'Unakrsni pravougli trouglovi (UU) ⇒ x : a = b : c.',example:'a = 8 m, c = 4 m, b = 18 m ⇒ x = 8 · (18/4) = 36 m'},
      {label:'Karta i plan (1 : R)',rule:'Dužina × R, ali POVRŠINA × R² (pa prevedi u m² ili ha)!',example:'Plan 1 : 1 000 (1 cm ↦ 10 m): 6 cm² ↦ 6 · 100 = 600 m²'}
    ],
    strategy:[
      'Uvek nacrtaj jednostavnu skicu sa dva pravougla trougla i upiši sve poznate brojeve U ISTIM JEDINICAMA (npr. sve u metrima)!',
      'Kod zadataka sa planom/kartom prvo napiši „1 cm na karti = ... m (ili km) u prirodi” — time odmah izbegavaš greške sa nulama!',
      'Kada računaš POVRŠINU sa karte, kvadriraj odnos jedinica: ako je 1 cm ↦ 10 m, onda je 1 cm² ↦ 10² = 100 m²!',
      'Na kraju proveri realnost odgovora: visina drveta od 10,5 m ima smisla; visina od 105 m ili 0,1 m znači grešku u proporciji!'
    ],
    checkTip:'Za kartu 1 : R skloni dve nule da dobiješ metre za 1 cm (npr. 1 : 50 000 ⇒ 1 cm = 500 m = 0,5 km), a za površinu taj broj metara KVADRIRAJ!',
    pitfall:'Najčešća greška na Maloj maturi je množenje površine na planu sa R umesto sa R² (npr. za 1 : 1 000 pomnože 6 cm² sa 1 000 umesto sa 1 000² = 1 000 000 cm² = 100 m²)!',
    wrongRight:[
      {wrong:'Na planu 1 : 1 000 parcela od 6 cm² ima stvarnu površinu 6 · 1 000 = 6 000 cm² = 0,6 m².',right:'1 cm ↦ 10 m ⇒ 1 cm² ↦ 100 m² ⇒ 6 cm² ↦ 600 m²!',why:'Površina raste sa KVADRATOM razmere R², ne sa R!'},
      {wrong:'Štap od 150 cm baca senku 2 m, pa je H / 150 = 14 / 2.',right:'Prevedi 150 cm = 1,5 m ⇒ H / 1,5 = 14 / 2 ⇒ H = 10,5 m!',why:'Mešanje cm i m daje 100 puta pogrešan rezultat!'}
    ],
    quickChecks:[
      {q:'Stub visok 2 m baca senku 1,5 m. Koliku senku u isto vreme baca zgrada visoka 12 m?',a:'12 : 2 = S : 1,5 ⇒ S = 6 · 1,5 = 9 m.'},
      {q:'Na planu razmere 1 : 500 (1 cm ↦ 5 m) kvadratna soba ima površinu 4 cm². Kolika je stvarna površina sobe?',a:'1 cm² ↦ 25 m² ⇒ 4 · 25 = 100 m².'}
    ],
    remember:'Senka, ogledalo i reka = slični pravougli trouglovi (UU)! Karta 1 : R ⇒ dužine × R, površine × R²!',
    examples:[
      {
        title:'Merenje visine drveta senkom i zgrade ogledalom (Osnovni)',
        statement:'a) Štap visine 1,5 m baca senku 2 m, a drvo u isto vreme baca senku 14 m. Koliko je visoko drvo?  b) Učenik (visina očiju 1,6 m) stoji 2 m od ogledala na tlu i u njemu vidi vrh zgrade udaljene 15 m od ogledala. Izračunaj visinu zgrade.',
        steps:[
          'a) Slični pravougli trouglovi: H : 1,5 = 14 : 2 = 7 ⇒ H = 7 · 1,5 = 10,5 m.',
          'b) Zbog jednakih uglova kod ogledala (UU): H : 1,6 = 15 : 2 = 7,5 ⇒ H = 1,6 · 7,5 = 12 m.'
        ],
        answer:'a) 10,5 m;  b) 12 m.'
      },
      {
        title:'Merenje širine reke bez prelaska (Srednji)',
        statement:'Da bi izmerili širinu reke |DE|, učenici su na svojoj obali obeležili tačke A, B, C tako da je AB ⊥ BD, DE ⊥ BD, tačka C je na preseku AE i BD, i izmerili |AB| = 8 m, |BC| = 4 m i |CD| = 18 m. Izračunaj širinu reke |DE|.',
        steps:[
          'U pravouglim trouglovima △ABC i △EDC uglovi kod C su unakrsni (jednaki) ⇒ △ABC ∼ △EDC (UU).',
          'Odgovarajuće stranice: |DE| : |AB| = |CD| : |BC|.',
          '|DE| : 8 = 18 : 4 ⇒ |DE| = 8 · 4,5 = 36 m.'
        ],
        answer:'Širina reke je 36 m.'
      },
      {
        title:'Razmera geografske karte i površina na planu (Napredni)',
        statement:'a) Na karti razmere 1 : 50 000 rastojanje dva sela je 6 cm. Koliko je stvarno rastojanje u kilometrima?  b) Na urbanističkom planu razmere 1 : 1 000 parcela ima površinu 6 cm². Izračunaj stvarnu površinu parcele u m² i arima.',
        steps:[
          'a) 1 cm ↦ 50 000 cm = 500 m = 0,5 km ⇒ 6 cm ↦ 6 · 0,5 = 3 km.',
          'b) Za razmeru 1 : 1 000 važi 1 cm ↦ 1 000 cm = 10 m.',
          'b) Kvadriramo za površinu: 1 cm² ↦ 10² = 100 m² ⇒ 6 cm² ↦ 6 · 100 = 600 m² = 6 ari (jer je 1 ar = 100 m²).'
        ],
        answer:'a) 3 km;  b) 600 m² (6 ari).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Čovek visok 1,8 m baca senku 1,2 m. Koliko je visok toranj koji u istom trenutku baca senku 16 m?',hint:'H : 1,8 = 16 : 1,2 (1,8 : 1,2 = 1,5)!',steps:['H = (1,8 · 16) / 1,2 = 1,5 · 16 = 24 m.'],answer:'24 m.'},
      {level:'basic',prompt:'Na karti razmere 1 : 200 000 rastojanje dva grada je 7,5 cm. Koliko je stvarno rastojanje u kilometrima?',hint:'1 cm ↦ 200 000 cm = 2 000 m = 2 km!',steps:['7,5 · 2 km = 15 km.'],answer:'15 km.'},
      {level:'medium',prompt:'Ulična svetiljka je na visini 6 m. Učenik visok 1,5 m stoji 4,5 m od stuba svetiljke. Izračunaj dužinu učenikove senke x.',hint:'Nacrtaj veliki trougao (visina 6, osnovica 4,5 + x) i mali (visina 1,5, osnovica x)!',steps:['6 : 1,5 = (4,5 + x) : x ⇒ 4x = 4,5 + x ⇒ 3x = 4,5 ⇒ x = 1,5 m.'],answer:'1,5 m.'},
      {level:'medium',prompt:'Pri merenju širine kanala izmereno je |AB| = 6 m, |BC| = 3 m i |CD| = 14 m (△ABC ∼ △EDC). Kolika je širina kanala |DE|?',hint:'|DE| : 6 = 14 : 3!',steps:['|DE| = (6 · 14) / 3 = 28 m.'],answer:'28 m.'},
      {level:'advanced',prompt:'Na planu razmere 1 : 500 pravougaono dvorište ima dimenzije 4 cm × 6 cm. Izračunaj stvarnu površinu dvorišta u m².',hint:'1 cm ↦ 5 m ⇒ 1 cm² ↦ 25 m², a površina na planu je 24 cm²!',steps:['P_plan = 24 cm² ⇒ P_stvarno = 24 · 25 = 600 m² (provera: 20 m · 30 m = 600 m² ✓).'],answer:'600 m².'},
      {level:'advanced',prompt:'Stvarna površina parka je 3 hektara (30 000 m²). Kolika je njegova površina (u cm²) na planu razmere 1 : 2 500?',hint:'1 cm ↦ 25 m ⇒ 1 cm² ↦ 625 m² ⇒ podeli 30 000 sa 625!',steps:['30 000 : 625 = 48 cm².'],answer:'48 cm².'}
    ]
  }
});

const items=[
  ['g8-proporcionalnost-duzi',null,L('Razmera i proporcionalnost duži','Размера и пропорционалност дужи')],
  ['g8-talesova-teorema',null,L('Talesova teorema i podela duži u datoj razmeri','Талесова теорема и подела дужи у датој размери')],
  ['g8-slicnost-trouglova',null,L('Sličnost trouglova — stavovi sličnosti (UU, SUS, SSS)','Сличност троуглова — ставови сличности (УУ, СУС, ССС)')],
  ['g8-euklidove-teoreme',null,L('Euklidove teoreme u pravouglom trouglu','Еуклидове теореме у правоуглом троуглу')],
  ['g8-obim-povrsina-slicnih',null,L('Odnos obima i površina sličnih trouglova','Однос обима и површина сличних троуглова')],
  ['g8-primena-slicnosti',null,L('Primena sličnosti u praksi (visine, senke, razmera)','Примена сличности у пракси (висине, сенке, размера)')],
  ['g8-test-slicnost',null,L('Završni test — Sličnost i Talesova teorema','Завршни тест — Сличност и Талесова теорема'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Sličnost i Talesova teorema (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Сличност и Талесова теорема (Група А и Група Б · 100 поена · А4 штампа).')
      : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G8.registerAreaModule('slicnost',{items,lessons});
})();
