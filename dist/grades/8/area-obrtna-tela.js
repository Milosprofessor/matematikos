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
  'g8-valjak':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Valjak — elementi, mreža, P i V':'Ваљак — елементи, мрежа, P и V'}</text>
    <ellipse cx="122" cy="90" rx="58" ry="18" fill="rgba(13,110,122,0.18)" stroke="#0d6e7a" stroke-width="2.2"/>
    <path d="M64,90 L64,206 A58,18 0 0,0 180,206 L180,90" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="2.2"/>
    <path d="M64,206 A58,18 0 0,1 180,206" fill="none" stroke="#5528c9" stroke-width="1.5" stroke-dasharray="4 3"/>
    <line x1="122" y1="90" x2="122" y2="206" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 3"/>
    <line x1="122" y1="206" x2="180" y2="206" stroke="#059669" stroke-width="2.4"/>
    <circle cx="122" cy="90" r="3" fill="#e11d48"/>
    <circle cx="122" cy="206" r="3" fill="#e11d48"/>
    <text x="114" y="152" text-anchor="end" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">H</text>
    <text x="150" y="199" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">r</text>
    <text x="190" y="152" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">H</text>
    <rect x="234" y="56" width="224" height="190" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="346" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'FORMULE ZA VALJAK':'ФОРМУЛЕ ЗА ВАЉАК'}</text>
    <text x="346" y="110" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">B = r²π   |   M = 2rπH</text>
    <text x="346" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">P = 2B + M = 2rπ(r + H)</text>
    <text x="346" y="176" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#059669">V = B · H = r²πH</text>
    <line x1="254" y1="194" x2="438" y2="194" stroke="var(--ppt-svg-border)" stroke-width="1.3"/>
    <text x="346" y="218" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Omotač je pravougaonik 2rπ × H!':'Омотач је правоугаоник 2rπ × H!'}</text>
    <text x="346" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="#e11d48">r = 3, H = 5 ⇒ P = 48π, V = 45π</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Valjak nastaje obrtanjem pravougaonika oko jedne stranice!':'Ваљак настаје обртањем правоугаоника око једне странице!'}</text>
  `,'Valjak — mreža, površina i zapremina'),

  'g8-valjak-presek':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Osni presek valjka i ravnostrani valjak':'Осни пресек ваљка и равнострани ваљак'}</text>
    <ellipse cx="122" cy="86" rx="58" ry="17" fill="rgba(13,110,122,0.14)" stroke="#0d6e7a" stroke-width="2"/>
    <path d="M64,86 L64,204 A58,17 0 0,0 180,204 L180,86" fill="rgba(85,40,201,0.06)" stroke="#5528c9" stroke-width="2"/>
    <rect x="64" y="86" width="116" height="118" fill="rgba(225,29,72,0.16)" stroke="#e11d48" stroke-width="2.4"/>
    <line x1="64" y1="204" x2="180" y2="86" stroke="#059669" stroke-width="2.4" stroke-dasharray="5 3"/>
    <text x="122" y="222" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">2r</text>
    <text x="52" y="150" text-anchor="end" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">H</text>
    <text x="134" y="142" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">d</text>
    <rect x="224" y="56" width="234" height="190" rx="14" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="341" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'OSNI PRESEK (PRAVOUGAONIK)':'ОСНИ ПРЕСЕК (ПРАВОУГАОНИК)'}</text>
    <text x="341" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">P<tspan dy="3" font-size="9">op</tspan><tspan dy="-3"> = 2r · H</tspan></text>
    <text x="341" y="132" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="#059669">d² = (2r)² + H²   |   M = P<tspan dy="3" font-size="8.5">op</tspan><tspan dy="-3"> · π</tspan></text>
    <line x1="244" y1="148" x2="438" y2="148" stroke="var(--ppt-svg-border)" stroke-width="1.3"/>
    <text x="341" y="172" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'RAVNOSTRANI VALJAK (KVADRAT)':'РАВНОСТРАНИ ВАЉАК (КВАДРАТ)'}</text>
    <text x="341" y="198" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">H = 2r</text>
    <text x="341" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">P = 6r²π   |   V = 2r³π</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Zlatna prečica: omotač valjka je UVEK M = P':'Златна пречица: омотач ваљка је УВЕК M = P'}<tspan dy="2.5" font-size="8.5">op</tspan><tspan dy="-2.5"> · π!</tspan></text>
  `,'Osni presek valjka i ravnostrani valjak'),

  'g8-kupa':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Kupa — izvodnica s, površina P i zapremina V':'Купа — изводница s, површина P и запремина V'}</text>
    <ellipse cx="122" cy="206" rx="64" ry="18" fill="rgba(13,110,122,0.16)" stroke="#0d6e7a" stroke-width="2.2"/>
    <polygon points="122,68 122,206 186,206" fill="rgba(225,29,72,0.18)" stroke="#e11d48" stroke-width="2.4"/>
    <line x1="122" y1="68" x2="58" y2="206" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="122" y1="68" x2="186" y2="206" stroke="#e11d48" stroke-width="2.6"/>
    <rect x="122" y="194" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="1.6"/>
    <text x="114" y="146" text-anchor="end" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">H</text>
    <text x="154" y="200" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">r</text>
    <text x="166" y="136" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">s</text>
    <rect x="224" y="56" width="234" height="190" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="341" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'PITAGORA U KUPI (r, H, s)':'ПИТАГОРА У КУПИ (r, H, s)'}</text>
    <text x="341" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">s² = r² + H²</text>
    <line x1="244" y1="122" x2="438" y2="122" stroke="var(--ppt-svg-border)" stroke-width="1.3"/>
    <text x="341" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">B = r²π   |   M = rπs</text>
    <text x="341" y="180" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">P = B + M = rπ(r + s)</text>
    <text x="341" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#059669">V = (r²πH) / 3</text>
    <text x="341" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">r = 3, H = 4 ⇒ s = 5, P = 24π, V = 12π</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Uvek važi s &gt; H i s &gt; r, a zapremina je 1/3 valjka iste baze!':'Увек важи s &gt; H и s &gt; r, а запремина је 1/3 ваљка исте базе!'}</text>
  `,'Kupa — izvodnica, površina i zapremina'),

  'g8-kupa-presek':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Osni presek kupe, ravnostrana kupa i omotač':'Осни пресек купе, равнострана купа и омотач'}</text>
    <polygon points="108,74 44,202 172,202" fill="rgba(225,29,72,0.14)" stroke="#e11d48" stroke-width="2.4"/>
    <line x1="108" y1="74" x2="108" y2="202" stroke="#059669" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="66" y="138" text-anchor="end" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">s</text>
    <text x="150" y="138" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">s</text>
    <text x="102" y="152" text-anchor="end" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">H</text>
    <text x="108" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">2r</text>
    <rect x="202" y="56" width="256" height="190" rx="14" fill="rgba(13,110,122,0.08)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="330" y="80" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'OSNI PRESEK = JEDNAKOKRAKI △':'ОСНИ ПРЕСЕК = ЈЕДНАКОКРАКИ △'}</text>
    <text x="330" y="104" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">P<tspan dy="3" font-size="9">op</tspan><tspan dy="-3"> = (2r · H) / 2 = r · H</tspan></text>
    <line x1="222" y1="118" x2="438" y2="118" stroke="var(--ppt-svg-border)" stroke-width="1.3"/>
    <text x="330" y="140" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='latn'?'RAVNOSTRANA KUPA (s = 2r)':'РАВНОСТРАНА КУПА (s = 2r)'}</text>
    <text x="330" y="164" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="var(--ppt-svg-ink)">H = r√3   |   P = 3r²π</text>
    <line x1="222" y1="178" x2="438" y2="178" stroke="var(--ppt-svg-border)" stroke-width="1.3"/>
    <text x="330" y="200" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">${s==='latn'?'RAZVIJENI OMOTAČ (ISEČAK)':'РАЗВИЈЕНИ ОМОТАЧ (ИСЕЧАК)'}</text>
    <text x="330" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">R<tspan dy="3" font-size="9">${s==='latn'?'is':'ис'}</tspan><tspan dy="-3"> = s   |   α = (r / s) · 360°</tspan></text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Za ravnostranu kupu (s = 2r) omotač je tačno POLUKRUG (α = 180°)!':'За равнострану купу (s = 2r) омотач је тачно ПОЛУКРУГ (α = 180°)!'}</text>
  `,'Osni presek kupe i razvijeni omotač'),

  'g8-lopta':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Lopta i sfera — presek ravni, P i V':'Лопта и сфера — пресек равни, P и V'}</text>
    <circle cx="122" cy="150" r="76" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="2.4"/>
    <ellipse cx="122" cy="150" rx="76" ry="20" fill="none" stroke="#5528c9" stroke-width="1.4" stroke-dasharray="4 3"/>
    <ellipse cx="122" cy="108" rx="63" ry="15" fill="rgba(13,110,122,0.22)" stroke="#0d6e7a" stroke-width="2"/>
    <polygon points="122,150 122,108 185,108" fill="rgba(225,29,72,0.20)" stroke="#e11d48" stroke-width="2.2"/>
    <circle cx="122" cy="150" r="3.5" fill="#e11d48"/>
    <text x="114" y="132" text-anchor="end" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">d</text>
    <text x="154" y="102" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">r<tspan dy="3" font-size="8.5">p</tspan></text>
    <text x="162" y="142" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">R</text>
    <rect x="224" y="56" width="234" height="190" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="341" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'POVRŠINA I ZAPREMINA LOPTE':'ПОВРШИНА И ЗАПРЕМИНА ЛОПТЕ'}</text>
    <text x="341" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">P = 4R²π</text>
    <text x="341" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#059669">V = (4/3)R³π</text>
    <line x1="244" y1="166" x2="438" y2="166" stroke="var(--ppt-svg-border)" stroke-width="1.3"/>
    <text x="341" y="190" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">${s==='latn'?'PRESEK LOPTE RAVNI (KRUG)':'ПРЕСЕК ЛОПТЕ РАВНИ (КРУГ)'}</text>
    <text x="341" y="216" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">R² = d² + r<tspan dy="3" font-size="9">p</tspan><tspan dy="-3">²</tspan></text>
    <text x="341" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">R = 5, d = 3 ⇒ r<tspan dy="2.5" font-size="8">p</tspan><tspan dy="-2.5"> = 4, P</tspan><tspan dy="2.5" font-size="8">p</tspan><tspan dy="-2.5"> = 16π</tspan></text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Površina sfere je tačno 4 puta površina velikog kruga (4 · R²π)!':'Површина сфере је тачно 4 пута површина великог круга (4 · R²π)!'}</text>
  `,'Lopta i sfera — presek, površina i zapremina'),

  'g8-slozena-obrtna':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Složena obrtna tela (silos, kapsula, pretapanje)':'Сложена обртна тела (силос, капсула, претапање)'}</text>
    <polygon points="116,58 68,118 164,118" fill="rgba(225,29,72,0.16)" stroke="#e11d48" stroke-width="2.2"/>
    <rect x="68" y="118" width="96" height="92" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="2.2"/>
    <ellipse cx="116" cy="210" rx="48" ry="13" fill="rgba(13,110,122,0.20)" stroke="#0d6e7a" stroke-width="2"/>
    <ellipse cx="116" cy="118" rx="48" ry="12" fill="none" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="4 3"/>
    <text x="116" y="112" text-anchor="middle" font-family="Manrope,sans-serif" font-size="10.5" font-weight="800" fill="#e11d48">${s==='latn'?'SPOJ (NE u P!)':'СПОЈ (НЕ у P!)'}</text>
    <text x="174" y="92" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">M<tspan dy="3" font-size="8.5">${s==='latn'?'kup':'куп'}</tspan></text>
    <text x="174" y="168" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">M<tspan dy="3" font-size="8.5">${s==='latn'?'valj':'ваљ'}</tspan></text>
    <text x="116" y="238" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">1 · B</text>
    <rect x="230" y="56" width="228" height="190" rx="14" fill="rgba(5,150,105,0.08)" stroke="#059669" stroke-width="1.8"/>
    <text x="344" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'ZLATNO PRAVILO SLOŽENIH TELA':'ЗЛАТНО ПРАВИЛО СЛОЖЕНИХ ТЕЛА'}</text>
    <text x="344" y="110" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">V = V₁ + V₂   (${s==='latn'?'ili':'или'} V₁ − V₂)</text>
    <text x="344" y="138" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">P = B + M<tspan dy="3" font-size="8.5">${s==='latn'?'valj':'ваљ'}</tspan><tspan dy="-3"> + M</tspan><tspan dy="3" font-size="8.5">${s==='latn'?'kup':'куп'}</tspan></text>
    <line x1="250" y1="154" x2="438" y2="154" stroke="var(--ppt-svg-border)" stroke-width="1.3"/>
    <text x="344" y="178" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">${s==='latn'?'PRELIVANJE / PRETAPANJE':'ПРЕЛИВАЊЕ / ПРЕТАПАЊЕ'}</text>
    <text x="344" y="204" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="var(--ppt-svg-ink)">V = const!</text>
    <text x="344" y="230" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#0d6e7a">n = V₁ / V₂</text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Kod površine P sabiraš SAMO spoljašnje zidove — nikad spoj!':'Код површине P сабираш САМО спољашње зидове — никад спој!'}</text>
  `,'Složena obrtna tela'),

  'g8-priprema-pismeni-4':s=>svgBase(`
    <text x="240" y="32" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Plan za 5 na 4. pismenom (Obrtna tela)':'План за 5 на 4. писменом (Обртна тела)'}</text>
    <rect x="26" y="54" width="136" height="190" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="94" y="78" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'1. VALJAK':'1. ВАЉАК'}</text>
    <text x="94" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">P = 2rπ(r + H)</text>
    <text x="94" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">V = r²πH</text>
    <text x="94" y="166" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#0d6e7a">P<tspan dy="2.5" font-size="8">op</tspan><tspan dy="-2.5"> = 2rH</tspan></text>
    <text x="94" y="196" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#e11d48">H = 2r ⇒</text>
    <text x="94" y="216" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">P=6r²π, V=2r³π</text>
    <rect x="172" y="54" width="136" height="190" rx="14" fill="rgba(225,29,72,0.09)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="240" y="78" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'2. KUPA':'2. КУПА'}</text>
    <text x="240" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">P = rπ(r + s)</text>
    <text x="240" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">V = r²πH / 3</text>
    <text x="240" y="166" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#e11d48">s² = r² + H²</text>
    <text x="240" y="196" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#0d6e7a">α = (r/s)·360°</text>
    <text x="240" y="216" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">s = 2r ⇒ P=3r²π</text>
    <rect x="318" y="54" width="136" height="190" rx="14" fill="rgba(5,150,105,0.09)" stroke="#059669" stroke-width="1.8"/>
    <text x="386" y="78" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'3. LOPTA':'3. ЛОПТА'}</text>
    <text x="386" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">P = 4R²π</text>
    <text x="386" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#059669">V = (4/3)R³π</text>
    <text x="386" y="166" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#e11d48">R² = d² + r<tspan dy="2.5" font-size="8">p</tspan><tspan dy="-2.5">²</tspan></text>
    <text x="386" y="196" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="#5528c9">${s==='latn'?'Ostavi tačno π!':'Остави тачно π!'}</text>
    <text x="386" y="216" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="var(--ppt-svg-muted)">V<tspan dy="2.5" font-size="8">${s==='latn'?'valj':'ваљ'}</tspan><tspan dy="-2.5"> = 3·V</tspan><tspan dy="2.5" font-size="8">${s==='latn'?'kup':'куп'}</tspan></text>
    <text x="240" y="274" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Uvek proveri r i 2r, Pitagoru za s i /3 kod kupe i lopte!':'Увек провери r и 2r, Питагору за s и /3 код купе и лопте!'}</text>
  `,'Priprema za 4. pismeni zadatak')
};

R({
  /* ======================== 1. VALJAK ======================== */
  'g8-valjak':{
    richMode:true,
    svg:SVGS['g8-valjak'],
    summary:'Pravi kružni valjak nastaje obrtanjem pravougaonika oko jedne stranice: osnove su dva kruga B = r²π, omotač je pravougaonik M = 2rπH, površina P = 2rπ(r + H), a zapremina V = r²πH!',
    realLife:'Limenke, cevi, bunari, rezervoari za vodu, valjak za krečenje (površina koju pređe za jedan okret je tačno njegov omotač M = 2rπH!) — sve su to pravi kružni valjci!',
    goals:[
      'Da prepoznaš mrežu valjka (2 kruga + pravougaonik stranica 2rπ i H) i kako nastaje rotacijom pravougaonika',
      'Da sigurno izračunaš B, M, P = 2B + M = 2rπ(r + H) i V = B · H = r²πH ostavljajući tačno π',
      'Da rešiš obrnute zadatke (iz M, P ili V pronađi r ili H) i zadatke sa valjkom za krečenje i litrima'
    ],
    keyIdea:'Valjak ima potpuno istu logiku kao prizma (P = 2B + M i V = B · H), samo što je osnova krug! Kad rasečeš omotač valjka i razviješ ga u ravan, dobijaš PRAVOUGAONIK čija je jedna stranica obim osnove O = 2rπ, a druga visina H!',
    formula:'B = r²π   |   M = 2rπH   |   P = 2rπ(r + H)   |   V = r²πH',
    keyFacts:[
      'Valjak nastaje obrtanjem pravougaonika oko jedne njegove stranice: ta stranica postaje visina H, a druga stranica postaje poluprečnik r!',
      'PAŽNJA: rotacijom pravougaonika 4 cm × 6 cm oko kraće stranice dobija se r = 6, H = 4, a oko duže stranice r = 4, H = 6 (DVA RAZLIČITA VALJKA!).',
      'Ako je zadat PREČNIK d = 2r, OBAVEZNO prvo podeli sa 2 da dobiješ poluprečnik r = d / 2!',
      'Otvorena čaša ili šerpa (bez poklopca) ima površinu P = B + M = r²π + 2rπH (samo JEDNA baza!); cev (bez oba dna) ima samo omotač M = 2rπH!'
    ],
    visualTitle:'Četiri ključne primene formula za valjak',
    visualLead:'Prvo uvek odredi poluprečnik r i visinu H:',
    cases:[
      {label:'Direktni račun (r, H)',rule:'B = r²π, M = 2rπH ⇒ P = 2B + M, V = r²πH.',example:'r = 3, H = 5 ⇒ B = 9π, M = 30π, P = 48π, V = 45π'},
      {label:'Rotacija pravougaonika',rule:'Stranica koja miruje je osa (H), a ona koja se vrti je poluprečnik r!',example:'4 × 6 oko 6 ⇒ H = 6, r = 4 ⇒ V = 96π'},
      {label:'Obrnuti iz M ili V',rule:'Iz M = 2rπH i V = r²πH odmah podeli V/M = r/2 ⇒ r = 2V/M!',example:'V = 90π, M = 30π ⇒ r = 6 cm, H = 2,5 cm'},
      {label:'Valjak za krečenje / cev',rule:'1 okret valjka za krečenje oboji površinu omotača M = 2rπH!',example:'r = 5 cm, H = 20 cm ⇒ 1 okret = 200π cm²'}
    ],
    strategy:[
      'Uvek na početku zapiši r = ? i H = ? (ako je dat prečnik d, ODMAH napiši r = d / 2!).',
      'Ostavi tačan rezultat sa brojem π (npr. 48π cm²), osim ako zadatak izričito traži približnu vrednost sa π ≈ 3,14 ili 22/7!',
      'Proveri da li valjak ima oba dna (2B + M), samo jedno dno (B + M) ili je cev/valjak za krečenje (samo M)!',
      'Kod zadataka gde su dati i M i V, podeli zapreminu omotačem: V / M = (r²πH) / (2rπH) = r / 2 ⇒ odmah dobijaš r!'
    ],
    checkTip:'Brza provera: za valjak sa oba dna uvek mora biti P > M (jer dodajemo 2r²π), i nikad ne spajaj 2r²π i 2rπH bez π!',
    pitfall:'Najčešća greška je ubacivanje prečnika d umesto poluprečnika r u formulu r²π (rezultat ispadne 4 puta veći!), ili zaboravljanje faktora 2 kod 2B!',
    wrongRight:[
      {wrong:'Prečnik baze valjka je 10 cm ⇒ B = 10²π = 100π cm².',right:'Prečnik d = 10 cm ⇒ r = 5 cm ⇒ B = 5²π = 25π cm²!',why:'U svim formulama stoji poluprečnik r, a ne prečnik d = 2r!'},
      {wrong:'Pravougaonik 3 cm × 5 cm obrće se oko duže stranice ⇒ r = 5, H = 3.',right:'Osa obrtanja je duža stranica ⇒ H = 5 cm, r = 3 cm!',why:'Stranica oko koje se obrće ostaje nepomična (to je visina H)!'}
    ],
    quickChecks:[
      {q:'Valjak ima poluprečnik r = 4 cm i visinu H = 5 cm. Koliki su M, P i V?',a:'B = 16π, M = 40π ⇒ P = 32π + 40π = 72π cm²;  V = 16π · 5 = 80π cm³.'},
      {q:'Valjak ima zapreminu V = 100π cm³ i visinu H = 4 cm. Koliki je poluprečnik r?',a:'r²π · 4 = 100π ⇒ r² = 25 ⇒ r = 5 cm.'}
    ],
    remember:'Valjak: B = r²π, M = 2rπH, P = 2rπ(r + H), V = r²πH — osa obrtanja je H, druga stranica je r!',
    examples:[
      {
        title:'Površina i zapremina valjka (Osnovni)',
        statement:'Izračunaj površinu P i zapreminu V valjka poluprečnika r = 4 cm i visine H = 7 cm.',
        steps:[
          'B = r²π = 4²π = 16π cm²;  M = 2rπH = 2 · 4 · 7 · π = 56π cm².',
          'P = 2B + M = 32π + 56π = 88π cm²;  V = B · H = 16π · 7 = 112π cm³.'
        ],
        answer:'P = 88π cm²,  V = 112π cm³.'
      },
      {
        title:'Obrtanje pravougaonika oko duže i kraće stranice (Srednji)',
        statement:'Pravougaonik stranica 3 cm i 5 cm obrće se: a) oko duže stranice; b) oko kraće stranice. Uporedi zapremine dobijenih valjaka!',
        steps:[
          'a) Oko duže (5 cm): H = 5 cm, r = 3 cm ⇒ V₁ = 3²π · 5 = 45π cm³.',
          'b) Oko kraće (3 cm): H = 3 cm, r = 5 cm ⇒ V₂ = 5²π · 3 = 75π cm³. Veću zapreminu daje obrtanje oko kraće stranice (jer r ulazi na kvadrat!).'
        ],
        answer:'V₁ = 45π cm³,  V₂ = 75π cm³ (V₂ > V₁).'
      },
      {
        title:'Obrnuti zadatak iz M i V (Napredni)',
        statement:'Površina omotača valjka je M = 60π cm², a zapremina V = 150π cm³. Izračunaj r, H i ukupnu površinu P valjka.',
        steps:[
          'Podelimo zapreminu omotačem: V / M = (r²πH) / (2rπH) = r / 2 ⇒ 150π / 60π = r / 2 ⇒ 2,5 = r / 2 ⇒ r = 5 cm.',
          'Iz M = 2rπH: 60π = 10πH ⇒ H = 6 cm.',
          'B = 25π cm² ⇒ P = 2 · 25π + 60π = 110π cm².'
        ],
        answer:'r = 5 cm,  H = 6 cm,  P = 110π cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj P i V valjka čiji je poluprečnik r = 5 cm, a visina H = 8 cm.',hint:'B = 25π, M = 80π!',steps:['P = 50π + 80π = 130π cm²;  V = 25π · 8 = 200π cm³.'],answer:'P = 130π cm²,  V = 200π cm³.'},
      {level:'basic',prompt:'Prečnik osnove valjka je 12 cm, a visina 10 cm. Izračunaj P i V.',hint:'Prvo r = 12 / 2 = 6 cm!',steps:['B = 36π, M = 120π ⇒ P = 192π cm², V = 360π cm³.'],answer:'P = 192π cm²,  V = 360π cm³.'},
      {level:'medium',prompt:'Pravougaonik stranica 4 cm i 7 cm obrće se oko duže stranice. Izračunaj P i V nastalog valjka.',hint:'Oko duže ⇒ H = 7 cm, r = 4 cm!',steps:['P = 2 · 4 · π · (4 + 7) = 88π cm²;  V = 16π · 7 = 112π cm³.'],answer:'P = 88π cm²,  V = 112π cm³.'},
      {level:'medium',prompt:'Površina baze valjka je B = 36π cm², a omotač M = 84π cm². Izračunaj r, H i V.',hint:'r = √36 = 6 cm ⇒ H = 84 / 12 = 7 cm!',steps:['r = 6 cm, H = 7 cm ⇒ V = 36π · 7 = 252π cm³.'],answer:'r = 6 cm,  H = 7 cm,  V = 252π cm³.'},
      {level:'advanced',prompt:'Zapremina valjka je V = 180π cm³, a omotač M = 60π cm². Izračunaj r, H i P.',hint:'r / 2 = V / M = 3 ⇒ r = 6 cm!',steps:['r = 6 cm; 2 · 6 · π · H = 60π ⇒ H = 5 cm; P = 72π + 60π = 132π cm².'],answer:'r = 6 cm,  H = 5 cm,  P = 132π cm².'},
      {level:'advanced',prompt:'Otvorena limena kanta (bez poklopca) ima poluprečnik r = 10 cm i visinu H = 25 cm. Koliko cm² lima treba (ostavi π)?',hint:'Bez poklopca ⇒ samo 1 baza: P = r²π + 2rπH!',steps:['P = 100π + 500π = 600π cm².'],answer:'600π cm².'}
    ]
  },

  /* ======================== 2. OSNI PRESEK VALJKA I RAVNOSTRANI VALJAK ======================== */
  'g8-valjak-presek':{
    richMode:true,
    svg:SVGS['g8-valjak-presek'],
    summary:'Osni presek valjka je pravougaonik stranica 2r i H (površina P_op = 2rH, dijagonala d² = (2r)² + H², i prečica M = P_op · π). Ako je osni presek KVADRAT (H = 2r), valjak je RAVNOSTRANI: P = 6r²π i V = 2r³π!',
    realLife:'Kada presečeš limenku tačno uzduž kroz centar oba poklopca dobijaš osni presek! Na testovima i Maloj maturi ravnostrani valjak (H = 2r) je jedan od najomiljenijih zadataka jer cela figura zavisi samo od r!',
    goals:[
      'Da izračunaš površinu, obim i dijagonalu osnog preseka valjka (pravougaonik 2r × H)',
      'Da koristiš zlatnu vezu M = P_op · π i Pitagorinu teoremu d² = (2r)² + H²',
      'Da prepoznaš ravnostrani valjak (H = 2r) i brzo izračunaš P = 6r²π i V = 2r³π'
    ],
    keyIdea:'Osni presek valjka je presek ravni koja sadrži osu valjka — to je PRAVOUGAONIK širine 2r (prečnik!) i visine H. Zato je P_op = 2rH, a pošto je M = 2rπH, odmah vidimo čudesnu vezu: M = P_op · π! Kada je osni presek kvadrat (H = 2r), valjak zovemo RAVNOSTRANI.',
    formula:'P_op = 2rH   |   M = P_op · π   |   d² = 4r² + H²   |   H = 2r ⇒ P = 6r²π, V = 2r³π',
    keyFacts:[
      'Stranice osnog preseka valjka su PREČNIK 2r i visina H (NIKADA samo r i H!).',
      'Obim osnog preseka je O_op = 2(2r + H) = 4r + 2H, a dijagonala d = √((2r)² + H²).',
      'Zlatna prečica: ako zadatak daje površinu osnog preseka P_op, omotač je ODMAH M = P_op · π (bez ikakvog računanja r i H!).',
      'Kod ravnostranog valjka (H = 2r): osni presek je kvadrat stranice a = 2r (P_op = 4r², d = 2r√2), M = 4r²π, P = 6r²π, V = 2r³π!'
    ],
    visualTitle:'Četiri najčešća zadatka sa osnim presekom valjka',
    visualLead:'Prvo nacrtaj pravougaonik 2r × H (ili kvadrat 2r × 2r):',
    cases:[
      {label:'Iz P_op direktno M',rule:'M = 2rπH = (2rH) · π = P_op · π!',example:'P_op = 48 cm² ⇒ M = 48π cm² za 1 sekund!'},
      {label:'Dijagonala osnog preseka',rule:'d² = (2r)² + H² (Pitagorina teorema)!',example:'r = 3 (2r = 6), d = 10 ⇒ H = √(100 − 36) = 8 cm'},
      {label:'Ravnostrani valjak (H = 2r)',rule:'Osni presek je kvadrat stranice 2r ⇒ P = 6r²π, V = 2r³π!',example:'r = 5 ⇒ H = 10, P = 150π, V = 250π'},
      {label:'Iz P_op ravnostranog',rule:'P_op = (2r)² = 4r² ⇒ odmah r = √(P_op) / 2!',example:'P_op = 64 cm² ⇒ 2r = 8 ⇒ r = 4, H = 8'}
    ],
    strategy:[
      'Čim pročitaš „osni presek valjka“, nacrtaj PRAVOUGAONIK i napiši dole 2r, a sa strane H!',
      'Čim pročitaš „ravnostrani valjak“ ili „osni presek je kvadrat“, ODMAH zapiši H = 2r!',
      'Ako su zadati dijagonala d i jedna dimenzija (r ili H), pazi da kvadriraš 2r (a ne samo r!) u d² = (2r)² + H²!',
      'Za M uvek proveri vezu M = P_op · π — štedi pola računa na pismenom!'
    ],
    checkTip:'Brza provera za ravnostrani valjak: pošto je H = 2r, površina P je uvek deljiva sa 6π (6r²π), a zapremina sa 2π (2r³π)!',
    pitfall:'Najčešća greška na 4. pismenom: učenici u Pitagori pišu d² = r² + H² umesto d² = (2r)² + H², ili za površinu osnog preseka napišu r · H umesto 2r · H!',
    wrongRight:[
      {wrong:'Osni presek valjka ima površinu P_op = r · H.',right:'Osni presek ima osnovu 2r (ceo prečnik!) ⇒ P_op = 2r · H!',why:'Presek ide kroz celu bazu sa jedne na drugu stranu — širina je 2r!'},
      {wrong:'Ravnostrani valjak ima H = r.',right:'Ravnostrani valjak ima osni presek KVADRAT ⇒ H = 2r!',why:'Visina mora biti jednaka PREČNIKU baze 2r, ne poluprečniku r!'}
    ],
    quickChecks:[
      {q:'Površina osnog preseka valjka je 60 cm². Kolika je površina omotača M?',a:'M = P_op · π = 60π cm²!'},
      {q:'Ravnostrani valjak ima poluprečnik r = 4 cm. Koliki su H, P i V?',a:'H = 2r = 8 cm;  P = 6 · 16π = 96π cm²;  V = 2 · 64π = 128π cm³.'}
    ],
    remember:'Osni presek valjka: 2r × H, P_op = 2rH, M = P_op · π, d² = (2r)² + H²; ravnostrani: H = 2r ⇒ P = 6r²π, V = 2r³π!',
    examples:[
      {
        title:'Osni presek i Pitagora (Osnovni)',
        statement:'Poluprečnik osnove valjka je r = 3 cm, a dijagonala osnog preseka d = 10 cm. Izračunaj H, P_op, P i V valjka.',
        steps:[
          'Prečnik baze je 2r = 6 cm. Iz pravouglog trougla u osnom preseku: H = √(10² − 6²) = √(100 − 36) = 8 cm.',
          'P_op = 2r · H = 6 · 8 = 48 cm² ⇒ M = 48π cm²;  B = 9π cm².',
          'P = 18π + 48π = 66π cm²;  V = 9π · 8 = 72π cm³.'
        ],
        answer:'H = 8 cm,  P_op = 48 cm²,  P = 66π cm²,  V = 72π cm³.'
      },
      {
        title:'Ravnostrani valjak iz površine osnog preseka (Srednji)',
        statement:'Površina osnog preseka ravnostranog valjka iznosi 100 cm². Izračunaj P i V valjka.',
        steps:[
          'Osni presek je kvadrat stranice 2r ⇒ (2r)² = 100 ⇒ 2r = 10 cm ⇒ r = 5 cm, H = 10 cm.',
          'P = 6r²π = 6 · 25π = 150π cm²;  V = 2r³π = 2 · 125π = 250π cm³.'
        ],
        answer:'P = 150π cm²,  V = 250π cm³.'
      },
      {
        title:'Dijagonala kvadrata osnog preseka (Napredni)',
        statement:'Dijagonala osnog preseka ravnostranog valjka iznosi d = 8√2 cm. Izračunaj P i V valjka.',
        steps:[
          'Kod kvadrata stranice a = 2r dijagonala je d = a√2 = 8√2 ⇒ 2r = 8 cm ⇒ r = 4 cm, H = 8 cm.',
          'P = 6 · 4² · π = 96π cm²;  V = 2 · 4³ · π = 128π cm³.'
        ],
        answer:'P = 96π cm²,  V = 128π cm³.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Površina osnog preseka valjka je 72 cm². Kolika je površina omotača M?',hint:'M = P_op · π!',steps:['M = 72π cm².'],answer:'72π cm².'},
      {level:'basic',prompt:'Ravnostrani valjak ima poluprečnik r = 3 cm. Izračunaj P i V.',hint:'H = 6 cm ⇒ P = 6r²π, V = 2r³π!',steps:['P = 54π cm²;  V = 54π cm³.'],answer:'P = 54π cm²,  V = 54π cm³.'},
      {level:'medium',prompt:'Visina valjka je H = 12 cm, a dijagonala osnog preseka d = 13 cm. Izračunaj r, P i V.',hint:'2r = √(13² − 12²) = 5 ⇒ r = 2,5 cm!',steps:['2r = 5 ⇒ r = 2,5 cm; B = 6,25π, M = 60π ⇒ P = 72,5π cm², V = 75π cm³.'],answer:'r = 2,5 cm,  P = 72,5π cm²,  V = 75π cm³.'},
      {level:'medium',prompt:'Površina ravnostranog valjka je P = 216π cm². Izračunaj poluprečnik r i zapreminu V.',hint:'6r²π = 216π ⇒ r² = 36 ⇒ r = 6 cm!',steps:['r = 6 cm, H = 12 cm ⇒ V = 2 · 216π = 432π cm³.'],answer:'r = 6 cm,  V = 432π cm³.'},
      {level:'advanced',prompt:'Dijagonala osnog preseka ravnostranog valjka je d = 12√2 cm. Izračunaj P i V.',hint:'2r = 12 ⇒ r = 6 cm!',steps:['r = 6 cm, H = 12 cm ⇒ P = 216π cm², V = 432π cm³.'],answer:'P = 216π cm²,  V = 432π cm³.'},
      {level:'advanced',prompt:'Zapremina ravnostranog valjka je V = 54π cm³. Izračunaj površinu P i dijagonalu osnog preseka d.',hint:'2r³π = 54π ⇒ r³ = 27 ⇒ r = 3 cm!',steps:['r = 3 cm, H = 6 cm ⇒ P = 54π cm², d = 6√2 cm.'],answer:'P = 54π cm²,  d = 6√2 cm.'}
    ]
  },

  /* ======================== 3. KUPA ======================== */
  'g8-kupa':{
    richMode:true,
    svg:SVGS['g8-kupa'],
    summary:'Prava kružna kupa nastaje obrtanjem pravouglog trougla oko jedne katete: izvodnica s zadovoljava s² = r² + H², omotač je M = rπs, površina P = rπ(r + s), a zapremina V = (r²πH)/3!',
    realLife:'Kornet za sladoled, saobraćajni čunj, rođendanska kapica, levak — sve su to prave kupe! Tri pune čaše u obliku kupe tačno napune valjak iste baze i visine!',
    goals:[
      'Da nacrtaš karakteristični pravougli trougao kupe (katete r i H, hipotenuza izvodnica s: s² = r² + H²)',
      'Da sigurno izračunaš B = r²π, M = rπs, P = rπ(r + s) i V = (r²πH) / 3',
      'Da rešiš zadatke sa obrtanjem pravouglog trougla oko katete i odnosom V_valj = 3 · V_kup'
    ],
    keyIdea:'Kupa je „obla sestra“ piramide: ima JEDNU osnovu (B = r²π), pa je zapremina V = (B · H) / 3 = (r²πH) / 3! Ključ svakog zadatka je pravougli trougao čije su katete poluprečnik r i visina H, a hipotenuza izvodnica s (s² = r² + H²)!',
    formula:'s² = r² + H²   |   B = r²π   |   M = rπs   |   P = rπ(r + s)   |   V = (r²πH) / 3',
    keyFacts:[
      'Izvodnica s je HIPOTENUZA u trouglu (r, H, s) ⇒ uvek mora biti s > r i s > H!',
      'Najčešće Pitagorine trojke (r, H, s) na testovima: (3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15)!',
      'Zapremina kupe je TAČNO jedna trećina zapremine valjka iste osnove i iste visine: V_valj = 3 · V_kup!',
      'Ako pravougli trougao kateta a i b rotira oko katete a: H = a, r = b, a hipotenuza c postaje izvodnica s = c!'
    ],
    visualTitle:'Četiri osnovna tipa zadataka sa kupom',
    visualLead:'Prvo iz trougla (r, H, s) odredi treću veličinu koja nedostaje:',
    cases:[
      {label:'Dati r i H ⇒ traži s',rule:'s = √(r² + H²) ⇒ P = rπ(r + s), V = r²πH/3!',example:'r = 6, H = 8 ⇒ s = 10, P = 96π, V = 96π'},
      {label:'Dati r i s ⇒ traži H',rule:'H = √(s² − r²) ⇒ tek onda zapremina V!',example:'r = 5, s = 13 ⇒ H = 12 ⇒ V = 100π'},
      {label:'Obrtanje pravouglog △',rule:'Oko katete a: H = a, r = b, s = c (hipotenuza)!',example:'Katete 3 i 4 oko 4 ⇒ H = 4, r = 3, s = 5'},
      {label:'Obrnuti iz B i M',rule:'Iz B = r²π nađi r, zatim s = M / (rπ), pa H = √(s² − r²)!',example:'B = 36π, M = 60π ⇒ r = 6, s = 10, H = 8'}
    ],
    strategy:[
      'Uvek nacrtaj pravougli trougao (r, H, s) i odmah proveri koje DVE od te tri veličine su poznate!',
      'Za površinu P treba ti IZVODNICA s (P = rπ(r + s)), a za zapreminu V treba ti VISINA H (V = r²πH / 3) — nikad ih ne mešaj!',
      'Ne zaboravi deljenje sa 3 u zapremini kupe — proveri da li se r² ili H skraćuje sa 3 pre množenja!',
      'Kod rotacije pravouglog trougla oko katete, skiciraj trougao i zaokruži osu (to je H!).'
    ],
    checkTip:'Brza provera: izvodnica s MORA biti strogo veća i od r i od H! Ako dobiješ s < H, pogrešio si + i − u Pitagori!',
    pitfall:'Najčešća greška: učenici u formulu za omotač M stave visinu H umesto izvodnice s (pišu rπH umesto rπs), ili zaborave /3 kod zapremine V!',
    wrongRight:[
      {wrong:'Kupa ima r = 3 cm, H = 4 cm ⇒ M = 3 · 4 · π = 12π cm².',right:'Prvo s = √(3² + 4²) = 5 cm ⇒ M = rπs = 3 · 5 · π = 15π cm²!',why:'U formuli M = rπs stoji kosa izvodnica s, a ne vertikalna visina H!'},
      {wrong:'V = r²πH = 9π · 4 = 36π cm³.',right:'Kupa ima špic ⇒ V = (r²πH) / 3 = (9π · 4) / 3 = 12π cm³!',why:'Zapremina svake kupe i piramide deli se sa 3!'}
    ],
    quickChecks:[
      {q:'Kupa ima r = 6 cm i H = 8 cm. Koliki su s, P i V?',a:'s = 10 cm;  B = 36π, M = 60π ⇒ P = 96π cm²;  V = (36π · 8) / 3 = 96π cm³.'},
      {q:'Kupa ima r = 5 cm i izvodnicu s = 13 cm. Kolika je njena zapremina V?',a:'H = √(13² − 5²) = 12 cm ⇒ V = (25π · 12) / 3 = 100π cm³.'}
    ],
    remember:'Kupa: s² = r² + H², B = r²π, M = rπs, P = rπ(r + s), V = (r²πH)/3 — uvek s > H i s > r!',
    examples:[
      {
        title:'Površina i zapremina kupe (Osnovni)',
        statement:'Poluprečnik osnove kupe je r = 6 cm, a visina H = 8 cm. Izračunaj s, P i V kupe.',
        steps:[
          'Iz pravouglog trougla: s = √(6² + 8²) = √(36 + 64) = 10 cm.',
          'B = 36π cm², M = 6 · 10 · π = 60π cm² ⇒ P = 96π cm².',
          'V = (36π · 8) / 3 = 12π · 8 = 96π cm³.'
        ],
        answer:'s = 10 cm,  P = 96π cm²,  V = 96π cm³.'
      },
      {
        title:'Obrnuti zadatak iz B i M (Srednji)',
        statement:'Površina osnove kupe je B = 25π cm², a površina omotača M = 65π cm². Izračunaj r, s, H i V kupe.',
        steps:[
          'r²π = 25π ⇒ r = 5 cm;  rπs = 65π ⇒ 5s = 65 ⇒ s = 13 cm.',
          'H = √(13² − 5²) = √(169 − 25) = 12 cm.',
          'V = (25π · 12) / 3 = 100π cm³.'
        ],
        answer:'r = 5 cm,  s = 13 cm,  H = 12 cm,  V = 100π cm³.'
      },
      {
        title:'Rotacija pravouglog trougla oko katete (Napredni)',
        statement:'Pravougli trougao ima katete 9 cm i 12 cm. Izračunaj P i V kupe koja nastaje njegovim obrtanjem oko duže katete.',
        steps:[
          'Osa je duža kateta ⇒ H = 12 cm, r = 9 cm, a izvodnica je hipotenuza s = √(9² + 12²) = 15 cm.',
          'P = rπ(r + s) = 9π(9 + 15) = 216π cm².',
          'V = (81π · 12) / 3 = 81π · 4 = 324π cm³.'
        ],
        answer:'P = 216π cm²,  V = 324π cm³.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Kupa ima r = 3 cm i H = 4 cm. Izračunaj s, P i V.',hint:'s = 5 cm ⇒ P = rπ(r + s), V = r²πH / 3!',steps:['s = 5 cm;  P = 3π · 8 = 24π cm²;  V = (9π · 4) / 3 = 12π cm³.'],answer:'s = 5 cm,  P = 24π cm²,  V = 12π cm³.'},
      {level:'basic',prompt:'Kupa ima r = 8 cm i izvodnicu s = 17 cm. Izračunaj visinu H i zapreminu V.',hint:'H = √(17² − 8²) = 15 cm!',steps:['H = 15 cm ⇒ V = (64π · 15) / 3 = 320π cm³.'],answer:'H = 15 cm,  V = 320π cm³.'},
      {level:'medium',prompt:'Pravougli trougao kateta 5 cm i 12 cm obrće se oko duže katete. Izračunaj P i V dobijene kupe.',hint:'H = 12, r = 5, s = 13!',steps:['P = 5π(5 + 13) = 90π cm²;  V = (25π · 12) / 3 = 100π cm³.'],answer:'P = 90π cm²,  V = 100π cm³.'},
      {level:'medium',prompt:'Površina osnove kupe je B = 64π cm², a omotač M = 80π cm². Izračunaj r, s, H i V.',hint:'r = 8, s = 10 ⇒ H = 6 cm!',steps:['r = 8 cm, s = 10 cm, H = 6 cm ⇒ V = (64π · 6) / 3 = 128π cm³.'],answer:'r = 8 cm,  s = 10 cm,  H = 6 cm,  V = 128π cm³.'},
      {level:'advanced',prompt:'Kupa ima visinu H = 12 cm i zapreminu V = 100π cm³. Izračunaj r, s i površinu P.',hint:'(r²π · 12) / 3 = 100π ⇒ 4r² = 100 ⇒ r = 5 cm!',steps:['r = 5 cm ⇒ s = 13 cm ⇒ P = 5π(5 + 13) = 90π cm².'],answer:'r = 5 cm,  s = 13 cm,  P = 90π cm².'},
      {level:'advanced',prompt:'Valjak i kupa imaju jednake baze i jednake visine. Ako je V_valj + V_kup = 120π cm³, izračunaj svaku zapreminu.',hint:'V_valj = 3 · V_kup ⇒ 4 · V_kup = 120π!',steps:['V_kup = 30π cm³,  V_valj = 90π cm³.'],answer:'V_kup = 30π cm³,  V_valj = 90π cm³.'}
    ]
  },

  /* ======================== 4. OSNI PRESEK KUPE, RAVNOSTRANA KUPA I OMOTAČ ======================== */
  'g8-kupa-presek':{
    richMode:true,
    svg:SVGS['g8-kupa-presek'],
    summary:'Osni presek kupe je jednakokraki trougao osnovice 2r, kraka s i visine H (P_op = r · H). Kod RAVNOSTRANE kupe osni presek je jednakostranični trougao (s = 2r, H = r√3, P = 3r²π). Razvijeni omotač je kružni isečak poluprečnika s i ugla α = (r/s) · 360°!',
    realLife:'Kad rasečeš papirnu rođendansku kapicu duž jedne izvodnice s i raširiš je na stolu, dobijaš tačno KRUŽNI ISEČAK! Za ravnostranu kupu (s = 2r) dobija se tačno POLUKRUG (180°)!',
    goals:[
      'Da rešiš zadatke sa osnim presekom kupe (jednakokraki trougao osnovice 2r, P_op = r · H)',
      'Da koristiš formule za ravnostranu kupu (s = 2r, H = r√3, P = 3r²π, V = (r³π√3)/3)',
      'Da povežeš razvijeni omotač kupe (kružni isečak poluprečnika s i centralnog ugla α) sa osnovom kupe: 2rπ = (sπ·α)/180° ⇒ r/s = α/360°'
    ],
    keyIdea:'Osni presek kupe je jednakokraki trougao osnovice 2r i visine H ⇒ njegova površina je P_op = (2r · H) / 2 = r · H! Kada razvijemo omotač kupe u ravan, dobijamo kružni isečak poluprečnika R_is = s čiji luk ima dužinu obima baze (2rπ), odakle odmah sledi čarobna proporcija: α / 360° = r / s!',
    formula:'P_op = r · H   |   s = 2r ⇒ H = r√3, P = 3r²π   |   α = (r / s) · 360°',
    keyFacts:[
      'Osni presek kupe ima obim O_op = 2r + 2s i površinu P_op = r · H (dvojka se skrati sa 2r / 2!).',
      'Ravnostrana kupa ima osni presek jednakostranični trougao stranice a = 2r = s ⇒ H = (2r√3)/2 = r√3, M = 2r²π, P = 3r²π, V = (r³π√3)/3!',
      'Kod razvijenog omotača kupe: poluprečnik isečka je IZVODNICA s (NE r!), a dužina luka isečka je obim osnove 2rπ!',
      'Zlatna proporcija za ugao omotača: α / 360° = r / s! Specijalno: ako je isečak POLUKRUG (α = 180°), onda je r / s = 1/2 ⇒ s = 2r (RAVNOSTRANA KUPA!).'
    ],
    visualTitle:'Četiri omiljena zadatka (presek, ravnostrana, isečak)',
    visualLead:'Poveži 3D kupu i njen 2D presek ili razvijenu mrežu:',
    cases:[
      {label:'Osni presek kupe',rule:'P_op = r · H  i  O_op = 2r + 2s!',example:'P_op = 48, r = 6 ⇒ H = 8 ⇒ s = 10'},
      {label:'Ravnostrana kupa (s = 2r)',rule:'H = r√3, M = 2r²π, P = 3r²π, V = (r³π√3)/3!',example:'r = 6 ⇒ s = 12, H = 6√3, P = 108π'},
      {label:'Iz isečka (s, α) u kupu',rule:'r = s · (α / 360°), zatim H = √(s² − r²)!',example:'s = 12, α = 120° ⇒ r = 4 cm'},
      {label:'Polukrug (α = 180°) u kupu',rule:'Polukrug poluprečnika R daje kupu sa s = R, r = R/2!',example:'Polukrug R = 10 ⇒ s = 10, r = 5, H = 5√3'}
    ],
    strategy:[
      'Čim vidiš „ravnostrana kupa“, odmah napiši s = 2r i H = r√3!',
      'Čim vidiš „razvijeni omotač je kružni isečak poluprečnika R i ugla α“, ODMAH prevedi u rečnik kupe: s = R i r = s · (α / 360°)!',
      'Proveri da ugao α uvek bude strogo manji od 360° (jer je r < s, pa je r/s < 1)!',
      'Ako je dat ugao pri vrhu osnog preseka 90° (pravougli osni presek), onda je r = H i s = r√2!'
    ],
    checkTip:'Brza provera: za centralni ugao isečka uvek mora biti 0° < α < 360° (za ravnostranu kupu tačno 180°, za r = 3, s = 12 tačno 90°)!',
    pitfall:'Najčešća greška: učenici pomešaju poluprečnik kružnog isečka sa poluprečnikom osnove r (zapamti: poluprečnik isečka je IZVODNICA s, a r je MANJI od s!).',
    wrongRight:[
      {wrong:'Kružni isečak poluprečnika 10 cm i ugla 180° savijen je u kupu ⇒ r = 10 cm.',right:'Poluprečnik isečka je IZVODNICA s = 10 cm ⇒ r = 10 · (180°/360°) = 5 cm!',why:'Kada saviješ polukrug u fišek, obim donjeg kruga je upola manji od celog kruga!'},
      {wrong:'Ravnostrana kupa ima H = 2r.',right:'Ravnostrana kupa ima s = 2r (kraci = osnovica = 2r), dok je visina H = r√3!',why:'Kod jednakostraničnog trougla visina je (stranica · √3)/2 = r√3!'}
    ],
    quickChecks:[
      {q:'Kupa ima poluprečnik r = 3 cm i izvodnicu s = 12 cm. Koliki je centralni ugao α razvijenog omotača?',a:'α = (3 / 12) · 360° = (1/4) · 360° = 90°!'},
      {q:'Površina ravnostrane kupe je P = 75π cm². Koliki su r i s?',a:'3r²π = 75π ⇒ r² = 25 ⇒ r = 5 cm, s = 2r = 10 cm.'}
    ],
    remember:'Osni presek kupe: P_op = rH; ravnostrana kupa: s = 2r, H = r√3, P = 3r²π; omotač: R_is = s, α = (r/s) · 360°!',
    examples:[
      {
        title:'Iz osnog preseka do P i V (Osnovni)',
        statement:'Površina osnog preseka kupe je P_op = 60 cm², a poluprečnik baze r = 5 cm. Izračunaj H, s, P i V kupe.',
        steps:[
          'P_op = r · H ⇒ 60 = 5 · H ⇒ H = 12 cm.',
          's = √(5² + 12²) = 13 cm ⇒ P = 5π(5 + 13) = 90π cm²;  V = (25π · 12) / 3 = 100π cm³.'
        ],
        answer:'H = 12 cm,  s = 13 cm,  P = 90π cm²,  V = 100π cm³.'
      },
      {
        title:'Ravnostrana kupa iz poluprečnika (Srednji)',
        statement:'Ravnostrana kupa ima osnovni poluprečnik r = 6 cm. Izračunaj s, H, P i V kupe.',
        steps:[
          's = 2r = 12 cm;  H = r√3 = 6√3 cm.',
          'P = 3r²π = 3 · 36π = 108π cm²;  V = (36π · 6√3) / 3 = 72π√3 cm³.'
        ],
        answer:'s = 12 cm,  H = 6√3 cm,  P = 108π cm²,  V = 72π√3 cm³.'
      },
      {
        title:'Savijanje kružnog isečka u kupu (Napredni)',
        statement:'Kružni isečak poluprečnika 15 cm i centralnog ugla α = 216° savijen je u omotač kupe. Izračunaj r, H, P i V kupe.',
        steps:[
          'Poluprečnik isečka je izvodnica: s = 15 cm.  r = s · (216° / 360°) = 15 · (3/5) = 9 cm!',
          'H = √(15² − 9²) = √(225 − 81) = 12 cm.',
          'P = 9π(9 + 15) = 216π cm²;  V = (81π · 12) / 3 = 324π cm³.'
        ],
        answer:'r = 9 cm,  H = 12 cm,  P = 216π cm²,  V = 324π cm³.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Kupa ima r = 4 cm i s = 12 cm. Izračunaj centralni ugao α razvijenog omotača.',hint:'α = (r / s) · 360°!',steps:['α = (4 / 12) · 360° = 120°.'],answer:'120°.'},
      {level:'basic',prompt:'Površina osnog preseka kupe je 48 cm², a visina H = 8 cm. Izračunaj r, s i P.',hint:'r · 8 = 48 ⇒ r = 6 cm ⇒ s = 10 cm!',steps:['r = 6 cm, s = 10 cm ⇒ P = 6π(6 + 10) = 96π cm².'],answer:'r = 6 cm,  s = 10 cm,  P = 96π cm².'},
      {level:'medium',prompt:'Površina ravnostrane kupe je P = 48π cm². Izračunaj r, s, H i V.',hint:'3r²π = 48π ⇒ r = 4 cm!',steps:['r = 4 cm, s = 8 cm, H = 4√3 cm ⇒ V = (64π√3) / 3 cm³.'],answer:'r = 4 cm,  s = 8 cm,  H = 4√3 cm,  V = (64π√3)/3 cm³.'},
      {level:'medium',prompt:'Polukrug poluprečnika 12 cm savijen je u omotač kupe. Izračunaj r, s i površinu P kupe.',hint:'s = 12 cm, α = 180° ⇒ r = 6 cm (ravnostrana kupa)!',steps:['r = 6 cm, s = 12 cm ⇒ P = 3 · 36π = 108π cm².'],answer:'r = 6 cm,  s = 12 cm,  P = 108π cm².'},
      {level:'advanced',prompt:'Kružni isečak poluprečnika 10 cm i ugla 288° savijen je u omotač kupe. Izračunaj r, H i V.',hint:'288 / 360 = 4/5 ⇒ r = 8 cm ⇒ H = 6 cm!',steps:['r = 8 cm, s = 10 cm, H = 6 cm ⇒ V = (64π · 6) / 3 = 128π cm³.'],answer:'r = 8 cm,  H = 6 cm,  V = 128π cm³.'},
      {level:'advanced',prompt:'Osni presek kupe je pravougli jednakokraki trougao sa pravim uglom pri vrhu i visinom H = 6 cm. Izračunaj r, s i V.',hint:'Kod pravouglog jednakokrakog trougla visina na hipotenuzu jednaka je polovini hipotenuze ⇒ r = H = 6 cm!',steps:['r = 6 cm, s = 6√2 cm ⇒ V = (36π · 6) / 3 = 72π cm³.'],answer:'r = 6 cm,  s = 6√2 cm,  V = 72π cm³.'}
    ]
  },

  /* ======================== 5. LOPTA I SFERA ======================== */
  'g8-lopta':{
    richMode:true,
    svg:SVGS['g8-lopta'],
    summary:'Sfera je površ lopte (P = 4R²π), a lopta je puno telo (V = (4/3)R³π). Presek lopte ravni na rastojanju d od centra je krug poluprečnika r_p za koji važi Pitagora: R² = d² + r_p²!',
    realLife:'Fudbalska i košarkaška lopta, planeta Zemlja (ekvator je VELIKI krug, a paralele su MALI krugovi!), kugle sladoleda, baloni — svuda važe Arhimedove formule P = 4R²π i V = (4/3)R³π!',
    goals:[
      'Da razlikuješ sferu (površinu) i loptu (puno telo) i sigurno primeniš P = 4R²π i V = (4/3)R³π',
      'Da izračunaš poluprečnik i površinu preseka lopte ravni na rastojanju d od centra (R² = d² + r_p²)',
      'Da rešiš obrnute zadatke (iz P ili V pronađi R) i zadatke sa promenom poluprečnika (2R ⇒ 4P, 8V)'
    ],
    keyIdea:'Lopta ima samo JEDNU meru — poluprečnik R! Površina sfere je tačno 4 puta veća od površine njenog velikog kruga (P = 4R²π), a zapremina lopte je V = (4/3)R³π. Kad loptu presečemo ravni na rastojanju d < R od centra O, dobijamo krug poluprečnika r_p = √(R² − d²)!',
    formula:'P = 4R²π   |   V = (4/3)R³π   |   Presek: R² = d² + r_p²   |   P_vel = R²π',
    keyFacts:[
      'Veliki krug lopte dobija se presekom kroz centar O (d = 0): poluprečnik je R, a površina P_vel = R²π = P / 4!',
      'Kod preseka lopte ravni (d > 0): poluprečnik lopte R je UVEK HIPOTENUZA, a d i r_p su katete (R² = d² + r_p²)!',
      'Polulopta (puna!) ima zapreminu V = (2/3)R³π, ali njena površina je P = 2R²π + R²π = 3R²π (NE zaboravi ravno dno R²π!).',
      'Ako se poluprečnik lopte uveća k puta: površina P se uveća k² puta, a zapremina V čak k³ puta (za 2R ⇒ 4P i 8V)!'
    ],
    visualTitle:'Četiri glavna tipa zadataka sa loptom',
    visualLead:'Sve se svodi na poluprečnik R i Pitagorinu teoremu za presek:',
    cases:[
      {label:'Direktni (dat R)',rule:'P = 4R²π,  V = (4/3)R³π (skrati sa 3 ako može!).',example:'R = 3 ⇒ P = 36π, V = 36π;  R = 6 ⇒ P = 144π, V = 288π'},
      {label:'Obrnuti iz P ili V',rule:'Iz P = 4R²π nađi R = √(P / 4π); iz V nađi R³ = 3V / (4π)!',example:'P = 100π ⇒ R² = 25 ⇒ R = 5 ⇒ V = (500/3)π'},
      {label:'Presek ravni (d, r_p)',rule:'R² = d² + r_p² ⇒ P_preseka = r_p²π!',example:'R = 10, d = 6 ⇒ r_p = 8 ⇒ P_p = 64π'},
      {label:'Polulopta (puna!)',rule:'V_polu = (2/3)R³π, ali P_polu = 2R²π + R²π = 3R²π!',example:'R = 6 ⇒ P_polu = 108π, V_polu = 144π'}
    ],
    strategy:[
      'Ako zadatak daje PREČNIK lopte D = 2R, ODMAH napiši R = D / 2 pre bilo kog kvadriranja ili kubiranja!',
      'Za R deljivo sa 3 (3, 6, 9, 12...) zapremina (4/3)R³π daje ceo broj uz π — uvek skrati JEDNO R sa 3 pre množenja!',
      'Kod preseka lopte ravni, skiciraj krug i pravougli trougao (d, r_p, R) sa R kao hipotenuzom!',
      'Za punu poluloptu proveri da li traže samo površinu svoda (2R²π) ili cele pune polulopte (3R²π)!'
    ],
    checkTip:'Brza provera: za R = 3 cm površina (36π cm²) i zapremina (36π cm³) imaju ISTI broj 36π! Kod preseka uvek mora biti r_p < R!',
    pitfall:'Najčešća greška: učenici zaborave 4/3 u zapremini lopte (pišu 4R³π/3 bez kubiranja ili R² umesto R³), ili za punu poluloptu napišu 2R²π umesto 3R²π!',
    wrongRight:[
      {wrong:'Puna polulopta poluprečnika R ima površinu P = (4R²π)/2 = 2R²π.',right:'Puna polulopta ima i ravan krug na preseku ⇒ P = 2R²π + R²π = 3R²π!',why:'Kad presečeš lubenicu napola, pojavljuje se nova ravna kružna površina R²π!'},
      {wrong:'Ako udvostručimo poluprečnik lopte, zapremina se poveća 2 puta (ili 4 puta).',right:'Zapremina zavisi od R³ ⇒ za 2R se poveća 2³ = 8 puta!',why:'(2R)³ = 8R³ — u loptu poluprečnika 2R staje čak 8 loptica poluprečnika R!'}
    ],
    quickChecks:[
      {q:'Izračunaj P i V lopte poluprečnika R = 6 cm.',a:'P = 4 · 36π = 144π cm²;  V = (4/3) · 216π = 288π cm³.'},
      {q:'Lopta poluprečnika R = 13 cm presečena je ravni na rastojanju d = 5 cm od centra. Kolika je površina preseka?',a:'r_p = √(13² − 5²) = 12 cm ⇒ P_p = 144π cm².'}
    ],
    remember:'Lopta: P = 4R²π, V = (4/3)R³π; presek: R² = d² + r_p²; puna polulopta: P = 3R²π; za 2R ⇒ 4P i 8V!',
    examples:[
      {
        title:'Površina i zapremina lopte iz P (Osnovni)',
        statement:'Površina sfere iznosi P = 144π cm². Izračunaj poluprečnik R i zapreminu V te lopte.',
        steps:[
          '4R²π = 144π ⇒ R² = 36 ⇒ R = 6 cm.',
          'V = (4/3) · 6³ · π = (4/3) · 216π = 4 · 72π = 288π cm³.'
        ],
        answer:'R = 6 cm,  V = 288π cm³.'
      },
      {
        title:'Presek lopte ravni (Srednji)',
        statement:'Lopta poluprečnika R = 10 cm presečena je ravni na rastojanju d = 6 cm od centra. Izračunaj poluprečnik r_p, obim i površinu tog preseka.',
        steps:[
          'Iz pravouglog trougla: r_p = √(10² − 6²) = √(100 − 36) = 8 cm.',
          'O_p = 2 · 8 · π = 16π cm;  P_p = 8²π = 64π cm².'
        ],
        answer:'r_p = 8 cm,  O_p = 16π cm,  P_p = 64π cm².'
      },
      {
        title:'Iz preseka do površine i zapremine lopte (Napredni)',
        statement:'Površina preseka lopte ravni udaljenoj 8 cm od centra iznosi 225π cm². Izračunaj P i V cele lopte.',
        steps:[
          'r_p²π = 225π ⇒ r_p = 15 cm.',
          'R = √(d² + r_p²) = √(8² + 15²) = √(64 + 225) = √289 = 17 cm.',
          'P = 4 · 17² · π = 1 156π cm²;  V = (4/3) · 17³ · π = (19 652 / 3)π cm³.'
        ],
        answer:'R = 17 cm,  P = 1 156π cm²,  V = (19 652/3)π cm³.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj P i V lopte poluprečnika R = 3 cm.',hint:'P = 4R²π, V = (4/3)R³π!',steps:['P = 36π cm²;  V = 36π cm³.'],answer:'P = 36π cm²,  V = 36π cm³.'},
      {level:'basic',prompt:'Površina velikog kruga lopte je 81π cm². Izračunaj R, P i V lopte.',hint:'R²π = 81π ⇒ R = 9 cm!',steps:['R = 9 cm ⇒ P = 324π cm², V = (4/3)·729π = 972π cm³.'],answer:'R = 9 cm,  P = 324π cm²,  V = 972π cm³.'},
      {level:'medium',prompt:'Lopta poluprečnika R = 13 cm presečena je ravni na rastojanju 5 cm od centra. Izračunaj površinu preseka.',hint:'r_p = √(13² − 5²) = 12 cm!',steps:['r_p = 12 cm ⇒ P_p = 144π cm².'],answer:'144π cm².'},
      {level:'medium',prompt:'Zapremina lopte je V = 288π cm³. Izračunaj poluprečnik R i površinu sfere P.',hint:'(4/3)R³ = 288 ⇒ R³ = 216 ⇒ R = 6 cm!',steps:['R = 6 cm ⇒ P = 4 · 36π = 144π cm².'],answer:'R = 6 cm,  P = 144π cm².'},
      {level:'advanced',prompt:'Površina preseka lopte ravni na rastojanju 6 cm od centra iznosi 64π cm². Izračunaj površinu P cele lopte.',hint:'r_p = 8 ⇒ R = √(6² + 8²) = 10 cm!',steps:['R = 10 cm ⇒ P = 4 · 100π = 400π cm².'],answer:'400π cm².'},
      {level:'advanced',prompt:'Koliko olovnih kuglica poluprečnika 2 cm može da se izlije pretapanjem jedne velike kugle poluprečnika 6 cm?',hint:'n = V_vel / V_mal = (6 / 2)³ = 3³!',steps:['n = 6³ / 2³ = 216 / 8 = 27 kuglica.'],answer:'27 kuglica.'}
    ]
  },

  /* ======================== 6. SLOŽENA OBRTNA TELA ======================== */
  'g8-slozena-obrtna':{
    richMode:true,
    svg:SVGS['g8-slozena-obrtna'],
    summary:'Kod složenih obrtnih tela (silos = valjak + kupa, kapsula = valjak + polulopta, pretapanje, rotacija trapeza) zapremina je zbir ili razlika delova (V₁ ± V₂), dok u površinu P ulaze SAMO spoljašnje površi — spojena baza se NE računa!',
    realLife:'Silosi za žito (valjak + kupa), medicinske kapsule (valjak + dve polulopte = valjak + lopta!), zaoštrena olovka, rezervoari, topljenje metalnih kugli u valjak — omiljeni napredni zadaci na 4. pismenom i Maloj maturi!',
    goals:[
      'Da izračunaš P i V složenog tela „valjak + kupa“ (silos/olovka) i „valjak + polulopta/dve polulopte“ (kapsula)',
      'Da rešiš zadatke pretapanja i prelivanja (očuvanje zapremine V₁ = V₂ ⇒ nova visina ili broj tela n)',
      'Da izračunaš P i V tela dobijenog rotacijom pravouglog trapeza oko normalnog kraka ili veće osnovice'
    ],
    keyIdea:'Zapremina se uvek ponaša jednostavno (dodati deo sabiraš, izdubljeni oduzimaš: V = V₁ ± V₂). Ali za POVRŠINU P zamisli da farbaš telo četkicom: sve unutrašnje spojene kružne osnove su ZATVORENE i ne farbaju se! Kod pretapanja metala ili prelivanja vode zapremina V ostaje ista!',
    formula:'Silos: P = B + M_valj + M_kup   |   Kapsula: P = M_valj + 4r²π   |   Pretapanje: V₁ = V₂',
    keyFacts:[
      'Silos / olovka (valjak + kupa istog r): P = r²π + 2rπH₁ + rπs  (samo 1 baza!);  V = r²πH₁ + (r²πH₂)/3.',
      'Kapsula (valjak + po jedna polulopta na oba kraja): dve polulopte zajedno čine celu loptu ⇒ P = 2rπH + 4r²π, V = r²πH + (4/3)r³π!',
      'Valjak sa JEDNOM poluloptom na vrhu: P = r²π + 2rπH + 2r²π = 3r²π + 2rπH;  V = r²πH + (2/3)r³π.',
      'Ako pravougli trapez (osnovice a > b, visina h) rotira oko veće osnovice a, dobija se VALJAK (r = h, H = b) + KUPA (r = h, H = a − b)!'
    ],
    visualTitle:'Četiri najčešća složena obrtna tela',
    visualLead:'Razdvoj telo na poznate delove i pazi šta je „spolja“:',
    cases:[
      {label:'Silos (valjak + kupa)',rule:'1 dno + omotač valjka + omotač kupe!',example:'r = 3, H_v = 5, H_k = 4 (s = 5) ⇒ P = 9π+30π+15π = 54π'},
      {label:'Kapsula (valjak + 2 polulopte)',rule:'Dve polulopte = 1 lopta (nema dna valjka)!',example:'r = 3, H = 8 ⇒ P = 48π + 36π = 84π, V = 72π + 36π = 108π'},
      {label:'Pretapanje metala',rule:'V_staro = V_novo (π se odmah skrati sa obe strane)!',example:'Kugla R = 3 u valjak r = 3 ⇒ 36π = 9πH ⇒ H = 4 cm'},
      {label:'Rotacija pravouglog trapeza',rule:'Oko veće osnovice a ⇒ valjak (H₁=b) + kupa (H₂=a−b)!',example:'a = 10, b = 6, h = 3 ⇒ r = 3, H₁ = 6, H₂ = 4, s = 5'}
    ],
    strategy:[
      'Uvek nacrtaj skicu preseka i jasno označi r, H₁, H₂ i izvodnicu s!',
      'Za površinu P napravi spisak SPOLJAŠNJIH delova pre računanja (npr. dno + zid valjka + krov kupe) da nikada ne dodaš spoj!',
      'Kod pretapanja napiši jednačinu V₁ = V₂ i ODMAH skrati π na obe strane — račun postaje lak za 5 sekundi!',
      'Ako je iz valjka IZVAĐENA (izdubljena) kupa, zapremina se ODUZIMA (V_valj − V_kup), ali se u površini P omotač kupe SABIRA jer je to novi zid koji se vidi iznutra!'
    ],
    checkTip:'Brza provera za izdubljeno telo: rupa SMANJUJE zapreminu (−), ali POVEĆAVA površinu (+) jer stvara nove unutrašnje zidove!',
    pitfall:'Najčešća greška: učenici saberu P_valj + P_kup (pa dva puta uračunaju skrivenu spojenu bazu 2r²π!), ili kod izdubljene kupe oduzmu M_kup umesto da ga saberu!',
    wrongRight:[
      {wrong:'Površina silosa (valjak + kupa) je P_valj + P_kup.',right:'Spojena baza je unutra ⇒ P = B + M_valj + M_kup (oduzmi 2B)!',why:'Gornje dno valjka i donje dno kupe su zalepljeni jedno za drugo!'},
      {wrong:'Ako iz valjka izdubimo kupu, površina je P_valj − M_kup.',right:'V = V_valj − V_kup, ali P = B + M_valj + M_kup (unutrašnji zid kupe je otvoren)!',why:'Kada napraviš udubljenje, četkicom možeš ofarbati i unutrašnji zid kupe!'}
    ],
    quickChecks:[
      {q:'Olovna kugla poluprečnika R = 3 cm pretopi se u valjak poluprečnika r = 3 cm. Kolika je visina H valjka?',a:'V_lop = 36π = r²πH = 9πH ⇒ H = 4 cm!'},
      {q:'Kapsula se sastoji od valjka (r = 3 cm, H = 10 cm) i dve polulopte istog poluprečnika na krajevima. Kolika je površina P?',a:'P = M_valj + P_lopte = 2·3·10·π + 4·9π = 60π + 36π = 96π cm².'}
    ],
    remember:'Složena tela: V = V₁ ± V₂, u P samo spoljašnje površi (bez spoja!); pretapanje: V₁ = V₂ (skrati π)!',
    examples:[
      {
        title:'Silos — valjak + kupa (Osnovni)',
        statement:'Silos se sastoji od valjka (r = 3 m, H₁ = 6 m) i krova u obliku kupe iste baze i visine H₂ = 4 m. Izračunaj ukupnu površinu P i zapreminu V silosa.',
        steps:[
          'Izvodnica krova (kupe): s = √(3² + 4²) = 5 m.',
          'P = B + M_valj + M_kup = 9π + 2·3·6·π + 3·5·π = 9π + 36π + 15π = 60π m².',
          'V = V_valj + V_kup = 9π · 6 + (9π · 4) / 3 = 54π + 12π = 66π m³.'
        ],
        answer:'P = 60π m²,  V = 66π m³.'
      },
      {
        title:'Kapsula — valjak + dve polulopte (Srednji)',
        statement:'Rezervoar ima oblik valjka (r = 3 m, H = 8 m) sa po jednom poluloptom poluprečnika 3 m na oba kraja. Izračunaj P i V.',
        steps:[
          'Dve polulopte čine jednu celu loptu (R = 3 m): P_lop = 36π m², V_lop = 36π m³.',
          'P = M_valj + P_lop = 2·3·8·π + 36π = 48π + 36π = 84π m².',
          'V = V_valj + V_lop = 9π · 8 + 36π = 72π + 36π = 108π m³.'
        ],
        answer:'P = 84π m²,  V = 108π m³.'
      },
      {
        title:'Rotacija pravouglog trapeza (Napredni)',
        statement:'Pravougli trapez ima osnovice a = 10 cm, b = 6 cm i normalni krak h = 3 cm. Izračunaj P i V tela dobijenog njegovim obrtanjem oko veće osnovice a.',
        steps:[
          'Telo čine valjak (r = 3 cm, H₁ = 6 cm) i kupa (r = 3 cm, H₂ = 10 − 6 = 4 cm ⇒ s = 5 cm).',
          'P = B + M_valj + M_kup = 9π + 36π + 15π = 60π cm².',
          'V = 9π · 6 + (9π · 4) / 3 = 54π + 12π = 66π cm³.'
        ],
        answer:'P = 60π cm²,  V = 66π cm³.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Kugla poluprečnika R = 6 cm pretopi se u valjak poluprečnika r = 6 cm. Kolika je visina H valjka?',hint:'(4/3)·6³π = 6²π·H ⇒ H = (4/3)·6!',steps:['288π = 36πH ⇒ H = 8 cm.'],answer:'8 cm.'},
      {level:'basic',prompt:'Silos čine valjak (r = 6 m, H₁ = 10 m) i kupa (r = 6 m, H₂ = 8 m). Izračunaj zapreminu V.',hint:'V = 36π·10 + (36π·8)/3!',steps:['V = 360π + 96π = 456π m³.'],answer:'456π m³.'},
      {level:'medium',prompt:'Za taj isti silos (r = 6 m, H₁ = 10 m, H₂ = 8 m) izračunaj ukupnu površinu P (sa dnom).',hint:'s = 10 m ⇒ P = B + M_valj + M_kup!',steps:['P = 36π + 120π + 60π = 216π m².'],answer:'216π m².'},
      {level:'medium',prompt:'Kapsula ima cilindrični deo r = 3 cm, H = 7 cm i dve polulopte na krajevima. Izračunaj P i V.',hint:'P = 2rπH + 4r²π;  V = r²πH + (4/3)r³π!',steps:['P = 42π + 36π = 78π cm²;  V = 63π + 36π = 99π cm³.'],answer:'P = 78π cm²,  V = 99π cm³.'},
      {level:'advanced',prompt:'Iz punog valjka (r = 6 cm, H = 8 cm) izdubljena je kupa iste baze i visine. Izračunaj P i V preostalog tela.',hint:'s = 10 cm; V = (2/3)V_valj; P = B + M_valj + M_kup!',steps:['V = 288π − 96π = 192π cm³;  P = 36π + 96π + 60π = 192π cm².'],answer:'P = 192π cm²,  V = 192π cm³.'},
      {level:'advanced',prompt:'Pravougli trapez (a = 14 cm, b = 6 cm, h = 6 cm) obrće se oko veće osnovice a. Izračunaj P i V.',hint:'Valjak r = 6, H₁ = 6 + kupa r = 6, H₂ = 8 (s = 10)!',steps:['P = 36π + 72π + 60π = 168π cm²;  V = 216π + 96π = 312π cm³.'],answer:'P = 168π cm²,  V = 312π cm³.'}
    ]
  },

  /* ======================== PRIPREMA ZA 4. PISMENI ZADATAK ======================== */
  'g8-priprema-pismeni-4':{
    richMode:true,
    svg:SVGS['g8-priprema-pismeni-4'],
    summary:'Kompletna priprema za 4. školski pismeni zadatak u 8. razredu: valjak i ravnostrani valjak (H = 2r), kupa (s² = r² + H²) i kružni isečak omotača, lopta i presek ravni (R² = d² + r_p²), i složena obrtna tela!',
    realLife:'Četvrti pismeni zadatak zaokružuje stereometriju 8. razreda i direktno te priprema za zadatke iz oblasti „Geometrija i merenje“ na Maloj maturi!',
    goals:[
      'Da bez greške primeniš formule za valjak, kupu i loptu i ostaviš tačan zapis sa π',
      'Da rešiš zadatke sa osnim presekom, ravnostranim telima i razvijenim omotačem kupe',
      'Da sigurno izračunaš P i V preseka lopte, složenog tela i pretapanja u roku od 45 minuta'
    ],
    keyIdea:'Na 4. pismenom gotovo svako telo se svodi na JEDAN pravougli trougao: kod valjka (2r, H, d), kod kupe (r, H, s), kod preseka lopte (d, r_p, R)! Čim nacrtaš taj trougao i proveriš da li je dat poluprečnik r ili prečnik 2r, pola zadatka je rešeno!',
    formula:'Valjak: 2rπ(r+H), r²πH   |   Kupa: rπ(r+s), r²πH/3   |   Lopta: 4R²π, (4/3)R³π',
    keyFacts:[
      '1. zadatak (Valjak): najčešće direktan račun, rotacija pravougaonika ili osni presek (M = P_op · π, H = 2r za ravnostrani).',
      '2. zadatak (Kupa): Pitagora s² = r² + H², ravnostrana kupa (s = 2r, P = 3r²π) ili savijanje kružnog isečka (r = s · α/360°).',
      '3. zadatak (Lopta): iz P ili V nađi R, ili presek ravni na rastojanju d (R² = d² + r_p²).',
      '4. zadatak (Složeno telo / pretapanje): silos (valjak + kupa), kapsula, izdubljeni valjak ili pretapanje (V₁ = V₂, skrati π!).'
    ],
    visualTitle:'4 stuba za peticu na 4. pismenom zadatku',
    visualLead:'Podeli 45 minuta pametno na sva 4 tipa zadataka:',
    cases:[
      {label:'1. Valjak & osni presek',rule:'P = 2rπ(r+H), V = r²πH, M = P_op · π, ravnostrani H = 2r.',example:'P_op = 64 (kvadrat) ⇒ r = 4, H = 8 ⇒ P = 96π, V = 128π'},
      {label:'2. Kupa & isečak',rule:'s² = r² + H², P = rπ(r+s), V = r²πH/3, α = (r/s)·360°.',example:'s = 15, α = 216° ⇒ r = 9, H = 12 ⇒ V = 324π'},
      {label:'3. Lopta & presek',rule:'P = 4R²π, V = (4/3)R³π, R² = d² + r_p².',example:'R = 10, d = 6 ⇒ r_p = 8 ⇒ P_p = 64π'},
      {label:'4. Složena tela',rule:'V = V₁ ± V₂; u P samo spoljašnji zidovi (bez spoja)!',example:'Silos r=3, H₁=6, H₂=4 ⇒ P = 60π, V = 66π'}
    ],
    strategy:[
      'Prvo pročitaj ceo tekst i podvuci da li je zadat POLUPREČNIK r ili PREČNIK 2r!',
      'Kod svake formule proveri stepen poluprečnika: u površini P je uvek r² (ili r·H, r·s), a u zapremini V uvek r³ (ili r²·H)!',
      'Ostavi tačan rezultat sa π sve do kraja — nikada ne množiti sa 3,14 ako se to ne traži!',
      'Na kraju proveri dve stvari: da li si podelio sa 3 kod kupe i lopte, i da li si izbacio spojenu bazu kod složenog tela!'
    ],
    checkTip:'Brza provera jedinica: P je uvek u cm² (m²), V u cm³ (m³), i kod svakog rezultata sa π proveri da π nije „ispalo“ u poslednjem redu!',
    pitfall:'Najčešće greške na 4. pismenom: 1) prečnik umesto r; 2) zaboravljeno /3 kod kupe/lopte; 3) pomešano s i H kod kupe; 4) sabrana skrivena baza kod složenog tela!',
    wrongRight:[
      {wrong:'Ravnostrani valjak i ravnostrana kupa imaju iste uslove (H = 2r).',right:'Valjak: H = 2r;  Kupa: s = 2r (pa je H = r√3)!',why:'Kod kupe je osni presek jednakostranični trougao — stranice su 2r, s i s!'},
      {wrong:'Kružni isečak ugla 90° i poluprečnika 12 cm daje kupu sa r = 12 cm.',right:'s = 12 cm ⇒ r = 12 · (90°/360°) = 3 cm!',why:'Poluprečnik isečka je UVEK izvodnica s kupe!'}
    ],
    quickChecks:[
      {q:'Koliko je M valjka čiji osni presek ima površinu 50 cm²?',a:'M = P_op · π = 50π cm²!'},
      {q:'Lopta ima površinu P = 100π cm². Koliki je njen poluprečnik R?',a:'4R²π = 100π ⇒ R² = 25 ⇒ R = 5 cm.'}
    ],
    remember:'Valjak: 2rπ(r+H), r²πH | Kupa: rπ(r+s), r²πH/3 | Lopta: 4R²π, (4/3)R³π — nacrtaj trougao i ostavi π!',
    examples:[
      {
        title:'Tipski 1: Ravnostrani valjak iz dijagonale (Osnovni)',
        statement:'Dijagonala osnog preseka ravnostranog valjka je d = 10√2 cm. Izračunaj P i V valjka.',
        steps:[
          'Osni presek je kvadrat stranice 2r ⇒ 2r = 10 ⇒ r = 5 cm, H = 10 cm.',
          'P = 6r²π = 150π cm²;  V = 2r³π = 250π cm³.'
        ],
        answer:'P = 150π cm²,  V = 250π cm³.'
      },
      {
        title:'Tipski 2: Kupa iz kružnog isečka (Srednji)',
        statement:'Kružni isečak poluprečnika 10 cm i ugla 216° savijen je u omotač kupe. Izračunaj r, H, P i V kupe.',
        steps:[
          's = 10 cm;  r = 10 · (216° / 360°) = 10 · (3/5) = 6 cm.',
          'H = √(10² − 6²) = 8 cm;  P = 6π(6 + 10) = 96π cm²;  V = (36π · 8) / 3 = 96π cm³.'
        ],
        answer:'r = 6 cm,  H = 8 cm,  P = 96π cm²,  V = 96π cm³.'
      },
      {
        title:'Tipski 3: Lopta (presek) i silos (Napredni)',
        statement:'a) Lopta je presečena ravni na rastojanju 5 cm od centra i presek ima površinu 144π cm². Izračunaj P lopte.  b) Silos čine valjak (r = 3 m, H₁ = 5 m) i kupa (r = 3 m, H₂ = 4 m). Izračunaj P i V.',
        steps:[
          'a) r_p = 12 ⇒ R = √(5² + 12²) = 13 cm ⇒ P = 4 · 169π = 676π cm².',
          'b) s = 5 m ⇒ P = 9π + 30π + 15π = 54π m²;  V = 45π + 12π = 57π m³.'
        ],
        answer:'a) P = 676π cm²;  b) P = 54π m², V = 57π m³.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj P i V valjka poluprečnika r = 4 cm i visine H = 9 cm.',hint:'P = 2rπ(r + H), V = r²πH!',steps:['P = 8π · 13 = 104π cm²;  V = 16π · 9 = 144π cm³.'],answer:'P = 104π cm²,  V = 144π cm³.'},
      {level:'basic',prompt:'Površina ravnostranog valjka je P = 150π cm². Izračunaj r i V.',hint:'6r²π = 150π ⇒ r = 5 cm!',steps:['r = 5 cm, H = 10 cm ⇒ V = 250π cm³.'],answer:'r = 5 cm,  V = 250π cm³.'},
      {level:'medium',prompt:'Kupa ima r = 5 cm i izvodnicu s = 13 cm. Izračunaj H, P i V.',hint:'H = 12 cm!',steps:['P = 5π · 18 = 90π cm²;  V = (25π · 12) / 3 = 100π cm³.'],answer:'H = 12 cm,  P = 90π cm²,  V = 100π cm³.'},
      {level:'medium',prompt:'Kružni isečak poluprečnika 15 cm i ugla 216° savijen je u kupu. Izračunaj r, H i V.',hint:'216/360 = 3/5 ⇒ r = 9 cm, H = 12 cm!',steps:['V = (81π · 12) / 3 = 324π cm³.'],answer:'r = 9 cm,  H = 12 cm,  V = 324π cm³.'},
      {level:'advanced',prompt:'Lopta je presečena ravni na rastojanju 6 cm od centra; površina preseka je 64π cm². Izračunaj R i P lopte.',hint:'r_p = 8 ⇒ R = 10 cm!',steps:['R = 10 cm ⇒ P = 400π cm².'],answer:'R = 10 cm,  P = 400π cm².'},
      {level:'advanced',prompt:'Kapsula se sastoji od valjka (r = 3 cm, H = 8 cm) i dve polulopte istog poluprečnika. Izračunaj P i V.',hint:'P = 2rπH + 4r²π, V = r²πH + (4/3)r³π!',steps:['P = 48π + 36π = 84π cm²;  V = 72π + 36π = 108π cm³.'],answer:'P = 84π cm²,  V = 108π cm³.'}
    ]
  }
});

const items=[
  ['g8-valjak',null,L('Valjak — mreža, površina i zapremina','Ваљак — мрежа, површина и запремина')],
  ['g8-valjak-presek',null,L('Osni presek valjka i ravnostrani valjak','Осни пресек ваљка и равнострани ваљак')],
  ['g8-kupa',null,L('Kupa — izvodnica, površina i zapremina','Купа — изводница, површина и запремина')],
  ['g8-kupa-presek',null,L('Osni presek kupe, ravnostrana kupa i omotač','Осни пресек купе, равнострана купа и омотач')],
  ['g8-lopta',null,L('Lopta i sfera — presek ravni, P i V','Лопта и сфера — пресек равни, P и V')],
  ['g8-slozena-obrtna',null,L('Složena obrtna tela i praktični zadaci','Сложена обртна тела и практични задаци')],
  ['g8-priprema-pismeni-4',null,L('Priprema za 4. pismeni zadatak (Obrtna tela)','Припрема за 4. писмени задатак (Обртна тела)'),'practice'],
  ['g8-test-obrtna-tela',null,L('Završni test — Obrtna tela','Завршни тест — Обртна тела'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Obrtna tela (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Обртна тела (Група А и Група Б · 100 поена · А4 штампа).')
      : kind==='practice'
        ? L('Opširna priprema za 4. pismeni zadatak: 9 slajdova strategije, 3 rešena primera i 6 zadataka za svesku.','Опширна припрема за 4. писмени задатак: 9 слајдова стратегије, 3 решена примера и 6 задатака за свеску.')
        : L('Opširna prezentacija (9 slajdova), interaktivna 3D laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна 3D лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G8.registerAreaModule('obrtna-tela',{items,lessons});
})();
