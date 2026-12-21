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
  'g7-kvadrat-broja':s=>svgBase(`
    <text x="240" y="42" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Kvadrat broja: a² = a · a ≥ 0':'Квадрат броја: a² = a · a ≥ 0'}</text>
    <rect x="26" y="64" width="196" height="104" rx="14" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="1.8"/>
    <text x="124" y="96" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">${s==='latn'?'SA ZAGRADOM':'СА ЗАГРАДОМ'}</text>
    <text x="124" y="128" text-anchor="middle" font-family="Manrope,sans-serif" font-size="19" font-weight="800" fill="var(--ppt-svg-ink)">(−5)² = +25</text>
    <text x="124" y="152" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">(−5) · (−5) = +25</text>
    <rect x="258" y="64" width="196" height="104" rx="14" fill="rgba(225,29,72,0.12)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="356" y="96" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">${s==='latn'?'BEZ ZAGRADE!':'БЕЗ ЗАГРАДЕ!'}</text>
    <text x="356" y="128" text-anchor="middle" font-family="Manrope,sans-serif" font-size="19" font-weight="800" fill="var(--ppt-svg-ink)">−5² = −25</text>
    <text x="356" y="152" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">−(5 · 5) = −25</text>
    <rect x="26" y="188" width="428" height="78" rx="14" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.5"/>
    <text x="240" y="218" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">(a/b)² = a² / b²;   (0,3)² = 0,09</text>
    <text x="240" y="246" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Broj decimala se pri kvadriranju UDVOSTRUČAVA!':'Број децимала се при квадрирању УДВОСТРУЧАВА!'}</text>
  `,'Kvadrat racionalnog broja'),

  'g7-kvadratni-koren':s=>svgBase(`
    <text x="240" y="42" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Kvadratni koren = obrnuta operacija (x ≥ 0)':'Квадратни корен = обрнута операција (x ≥ 0)'}</text>
    <rect x="34" y="76" width="128" height="64" rx="14" fill="rgba(85,40,201,0.14)" stroke="#5528c9" stroke-width="2"/>
    <text x="98" y="115" text-anchor="middle" font-family="Manrope,sans-serif" font-size="22" font-weight="800" fill="#5528c9">7</text>
    <rect x="318" y="76" width="128" height="64" rx="14" fill="rgba(5,150,105,0.14)" stroke="#059669" stroke-width="2"/>
    <text x="382" y="115" text-anchor="middle" font-family="Manrope,sans-serif" font-size="22" font-weight="800" fill="#059669">49</text>
    <path d="M 168 92 Q 240 58 312 92" fill="none" stroke="#5528c9" stroke-width="2.6"/>
    <polygon points="314,93 302,84 305,96" fill="#5528c9"/>
    <text x="240" y="70" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">7² = 49</text>
    <path d="M 312 124 Q 240 158 168 124" fill="none" stroke="#059669" stroke-width="2.6"/>
    <polygon points="166,123 178,132 175,120" fill="#059669"/>
    <text x="240" y="158" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">√49 = 7 (≥ 0)</text>
    <rect x="26" y="184" width="428" height="84" rx="14" fill="rgba(225,29,72,0.10)" stroke="#e11d48" stroke-width="1.5"/>
    <text x="240" y="216" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="#e11d48">√(a²) = |a|   ⇒   √((−7)²) = |−7| = 7</text>
    <text x="240" y="246" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Kvadratni koren NIKAD nije negativan; √(−9) ∉ R!':'Квадратни корен НИКАД није негативан; √(−9) ∉ R!'}</text>
  `,'Kvadratni koren'),

  'g7-iracionalni-realni':s=>svgBase(`
    <text x="240" y="36" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Skup realnih brojeva: R = Q ∪ I':'Скуп реалних бројева: R = Q ∪ I'}</text>
    <rect x="24" y="54" width="432" height="178" rx="18" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="2.2"/>
    <text x="42" y="78" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">R (${s==='latn'?'Realni':'Реални'})</text>
    <rect x="40" y="92" width="236" height="124" rx="14" fill="rgba(85,40,201,0.11)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="56" y="114" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">Q (${s==='latn'?'Racionalni':'Рационални'})</text>
    <text x="158" y="146" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">N ⊂ Z ⊂ Q</text>
    <text x="158" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-muted)">−3,  0,  2/5,  0,(3),  √9</text>
    <text x="158" y="198" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.2" font-weight="700" fill="#5528c9">${s==='latn'?'konačan ili periodičan':'коначан или периодичан'}</text>
    <rect x="292" y="92" width="148" height="124" rx="14" fill="rgba(225,29,72,0.11)" stroke="#e11d48" stroke-width="1.8"/>
    <text x="366" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">I (${s==='latn'?'Iracionalni':'Ирационални'})</text>
    <text x="366" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">√2,  √3,  −√5</text>
    <text x="366" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="var(--ppt-svg-ink)">π ≈ 3,14159…</text>
    <text x="366" y="198" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11" font-weight="700" fill="#e11d48">${s==='latn'?'beskonačan neperiodičan':'бесконачан непериодичан'}</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">Q ∩ I = ∅;   N ⊂ Z ⊂ Q ⊂ R</text>
  `,'Iracionalni i realni brojevi'),

  'g7-priblizne-vrednosti':s=>svgBase(`
    <text x="240" y="42" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Smeštanje √10 između dva uzastopna cela broja':'Смештање √10 између два узастопна цела броја'}</text>
    <rect x="44" y="64" width="392" height="52" rx="12" fill="rgba(85,40,201,0.11)" stroke="#5528c9" stroke-width="1.5"/>
    <text x="240" y="96" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#5528c9">9 &lt; 10 &lt; 16   ⇒   3 &lt; √10 &lt; 4</text>
    <line x1="48" y1="186" x2="432" y2="186" stroke="var(--ppt-svg-ink)" stroke-width="2.6"/>
    <polygon points="438,186 426,180 426,192" fill="var(--ppt-svg-ink)"/>
    <line x1="112" y1="176" x2="112" y2="196" stroke="#0d6e7a" stroke-width="2.6"/><text x="112" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">3 (= √9)</text>
    <line x1="368" y1="176" x2="368" y2="196" stroke="#0d6e7a" stroke-width="2.6"/><text x="368" y="220" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">4 (= √16)</text>
    <circle cx="153" cy="186" r="8" fill="#e11d48" stroke="#fff" stroke-width="2.2"/>
    <text x="153" y="160" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">√10 ≈ 3,16</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">${s==='latn'?'Bliži je broju 3 jer je 10 mnogo bliže 9 nego 16!':'Ближи је броју 3 јер је 10 много ближе 9 него 16!'}</text>
  `,'Približne vrednosti kvadratnog korena'),

  'g7-mnozenje-deljenje-korena':s=>svgBase(`
    <text x="240" y="42" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Množenje i deljenje korena (a ≥ 0, b &gt; 0)':'Множење и дељење корена (a ≥ 0, b &gt; 0)'}</text>
    <rect x="28" y="64" width="424" height="62" rx="13" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="1.6"/>
    <text x="240" y="92" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="#059669">√a · √b = √(a · b)   ⇒   √2 · √8 = √16 = 4</text>
    <text x="240" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Spajaj pod jedan koren ili razdvajaj na kvadrate!':'Спајај под један корен или раздвајај на квадрате!'}</text>
    <rect x="28" y="140" width="424" height="54" rx="13" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="1.6"/>
    <text x="240" y="173" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="#5528c9">√a : √b = √(a / b)   ⇒   √50 : √2 = √25 = 5</text>
    <rect x="28" y="210" width="424" height="58" rx="13" fill="rgba(225,29,72,0.12)" stroke="#e11d48" stroke-width="1.6"/>
    <text x="240" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#e11d48">${s==='latn'?'PAZI! NE VAŽI ZA SABIRANJE:':'ПАЗИ! НЕ ВАЖИ ЗА САБИРАЊЕ:'}</text>
    <text x="240" y="258" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">√(9 + 16) = √25 = 5   ≠   √9 + √16 = 7</text>
  `,'Množenje i deljenje korena'),

  'g7-delimicno-korenovanje':s=>svgBase(`
    <text x="240" y="42" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Izvlačenje ispred korena i slični koreni':'Извлачење испред корена и слични корени'}</text>
    <rect x="28" y="64" width="424" height="72" rx="14" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="1.6"/>
    <text x="240" y="94" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#5528c9">√72 = √(36 · 2) = √36 · √2 = 6√2</text>
    <text x="240" y="122" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Traži NAJVEĆI potpun kvadrat (4, 9, 16, 25, 36, 49…)':'Тражи НАЈВЕЋИ потпун квадрат (4, 9, 16, 25, 36, 49…)'}</text>
    <rect x="28" y="152" width="424" height="52" rx="14" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="1.6"/>
    <text x="240" y="184" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#0d6e7a">${s==='latn'?'Obrnuto (unošenje):':'Обрнуто (уношење):'}  3√5 = √(9 · 5) = √45</text>
    <rect x="28" y="218" width="424" height="52" rx="14" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="1.6"/>
    <text x="240" y="250" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="#059669">3√2 + 5√2 − √2 = (3 + 5 − 1)√2 = 7√2</text>
  `,'Delimično korenovanje'),

  'g7-racionalisanje-izrazi':s=>svgBase(`
    <text x="240" y="42" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Racionalisanje imenioca: skloni √ iz imenioca!':'Рационалисање имениоца: склони √ из имениоца!'}</text>
    <rect x="28" y="68" width="424" height="82" rx="14" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="1.6"/>
    <text x="240" y="102" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="#5528c9">a / √b  =  (a · √b) / (√b · √b)  =  (a√b) / b</text>
    <text x="240" y="132" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Proširujemo razlomak sa √b jer je √b · √b = b!':'Проширујемо разломак са √b јер је √b · √b = b!'}</text>
    <rect x="28" y="168" width="424" height="92" rx="14" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="1.6"/>
    <text x="240" y="202" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#059669">6 / √3  =  (6√3) / 3  =  2√3</text>
    <text x="240" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">1 / √2  =  √2 / 2</text>
  `,'Racionalisanje imenioca'),

  'g7-jednacine-koren':s=>svgBase(`
    <text x="240" y="40" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Jednačine x² = a i √x = a u skupu R':'Једначине x² = a и √x = a у скупу R'}</text>
    <rect x="26" y="60" width="428" height="106" rx="14" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="1.6"/>
    <text x="240" y="88" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">x² = a</text>
    <text x="240" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.2" font-weight="800" fill="#059669">${s==='latn'?'a &gt; 0 ⇒ DVA rešenja: x₁ = +√a,  x₂ = −√a':'a &gt; 0 ⇒ ДВА решења: x₁ = +√a,  x₂ = −√a'}</text>
    <text x="240" y="136" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">a = 0 ⇒ x = 0</text>
    <text x="240" y="156" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">a &lt; 0 ⇒ S = ∅ (${s==='latn'?'nema rešenja u R':'нема решења у R'})</text>
    <rect x="26" y="182" width="428" height="86" rx="14" fill="rgba(13,110,122,0.11)" stroke="#0d6e7a" stroke-width="1.6"/>
    <text x="240" y="210" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">√x = a</text>
    <text x="240" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.2" font-weight="800" fill="#059669">${s==='latn'?'a ≥ 0 ⇒ x = a²   (npr. √x = 5 ⇒ x = 25)':'a ≥ 0 ⇒ x = a²   (нпр. √x = 5 ⇒ x = 25)'}</text>
    <text x="240" y="258" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">a &lt; 0 ⇒ S = ∅   (${s==='latn'?'koren ne može biti negativan!':'корен не може бити негативан!'})</text>
  `,'Jednačine x² = a i √x = a')
};

/* Registracija 8 opširnih 9-slajdnih lekcija oblasti Realni brojevi i kvadratni koren */
R({
  'g7-kvadrat-broja':{
    richMode:true,
    svg:SVGS['g7-kvadrat-broja'],
    summary:'Kvadrat bilo kog racionalnog broja a jeste proizvod tog broja sa samim sobom: a² = a · a. Zbog pravila znakova, kvadrat svakog broja je UVEK nenegativan (a² ≥ 0)!',
    realLife:'Kada računaš površinu kvadratne sobe stranice 4,5 m (P = 4,5² = 20,25 m²) ili kada u fizici računaš put slobodnog pada s = (g · t²)/2, koristiš upravo kvadrat broja!',
    goals:[
      'Da bez greške kvadriraš cele brojeve, razlomke, mešovite i decimalne brojeve',
      'Da nepogrešivo razlikuješ (−a)² = +a² od −a² = −(a²) i znaš da je a² ≥ 0 za svaki a',
      'Da primeniš tablicu kvadrata do 20² i pravilo udvostručavanja decimalnih mesta'
    ],
    keyIdea:'Kvadrat broja a² znači a · a (NIKAD a · 2!). Zagrada kod negativnog broja menja sve: (−4)² = (−4)·(−4) = +16, dok −4² znači minus ispred 4², pa je −4² = −16!',
    formula:'a² = a · a ≥ 0   |   (−a)² = a² ≠ −a² (a ≠ 0)   |   (a/b)² = a² / b² (b ≠ 0)   |   (a · b)² = a² · b²',
    keyFacts:[
      'Suprotni brojevi imaju JEDNAKE kvadrate: (−a)² = a² (npr. (−7)² = 7² = 49).',
      'Kvadrat razlomka dobijaš kvadriranjem i brojioca i imenioca: (3/5)² = 9/25; mešoviti broj prvo pretvori u nepravi!',
      'Pri kvadriranju decimalnog broja broj decimalnih mesta se UDVOSTRUČAVA: 0,3² = 0,09 (1 → 2 decimale), 0,04² = 0,0016 (2 → 4 decimale)!',
      'Tablica kvadrata 11² = 121, 12² = 144, 13² = 169, 14² = 196, 15² = 225, 16² = 256, 17² = 289, 18² = 324, 19² = 361, 20² = 400 štedi pola vremena u 7. razredu!'
    ],
    visualTitle:'Četiri pravila za kvadriranje bez greške',
    visualLead:'Pazi na zagrade, razlomke i broj decimala:',
    cases:[
      {label:'Negativan broj u zagradi',rule:'Minus se množi samim sobom i postaje plus!',example:'(−6)² = (−6)·(−6) = +36'},
      {label:'Minus ispred kvadrata',rule:'Prvo kvadriraj broj, pa tek onda stavi minus!',example:'−6² = −(6 · 6) = −36'},
      {label:'Razlomak i mešoviti broj',rule:'Mešoviti pretvori u nepravi, pa kvadriraj gore i dole.',example:'(−1 2/3)² = (−5/3)² = 25/9'},
      {label:'Decimalni broj',rule:'Kvadriraj bez zareza i udvostruči broj decimala!',example:'(0,12)² = 0,0144 (2 → 4 decimale)'}
    ],
    strategy:[
      'Uvek prvo proveri da li je minus UNUTAR zagrade ili ISPRED kvadrata.',
      'Kod mešovitog broja (npr. 2 1/2) NIKAD ne kvadriraj ceo deo i razlomak odvojeno — prvo pretvori u 5/2!',
      'Kod decimalnih brojeva izbroj decimale i pomnoži njihov broj sa 2 (pazi na vodeće nule: 0,2² = 0,04, ne 0,4!).',
      'U složenim izrazima kvadriranje ima prednost nad množenjem, deljenjem, sabiranjem i oduzimanjem.'
    ],
    checkTip:'Brza provera: poslednja cifra kvadrata celog broja može biti SAMO 0, 1, 4, 5, 6 ili 9 — kvadrat celog broja se NIKAD ne završava ciframa 2, 3, 7 ili 8!',
    pitfall:'Tri najčešće greške: (1) pisanje 5² = 10 umesto 25, (2) pisanje (0,3)² = 0,9 umesto 0,09, (3) pisanje (1 1/2)² = 1 1/4 umesto (3/2)² = 9/4 = 2 1/4!',
    wrongRight:[
      {wrong:'(0,3)² = 0,9  i  −4² = +16',right:'(0,3)² = 0,09  i  −4² = −16',why:'0,3 · 0,3 ima DVE decimale (0,09), a kod −4² kvadrat ne obuhvata znak minus!'},
      {wrong:'(2 1/3)² = 4 1/9',right:'(2 1/3)² = (7/3)² = 49/9 = 5 4/9',why:'Mešoviti broj MORA se prvo pretvoriti u nepravi razlomak pre kvadriranja!'}
    ],
    quickChecks:[
      {q:'Izračunaj: (−0,5)² − 0,5².',a:'0,25 − 0,25 = 0.'},
      {q:'Koliko je (−1 1/4)²?',a:'(−5/4)² = 25/16 (= 1 9/16).'}
    ],
    remember:'(−a)² = +a², ali −a² = −(a²); decimala je duplo više; mešoviti broj uvek prvo u nepravi razlomak!',
    examples:[
      {
        title:'Kvadriranje razlomaka i decimalnih brojeva (Osnovni)',
        statement:'Izračunaj: a) (−13)²;  b) −13²;  c) (−3/4)²;  d) (0,07)².',
        steps:[
          'a) (−13)² = (−13) · (−13) = +169.',
          'b) −13² = −(13 · 13) = −169.',
          'c) (−3/4)² = +(3² / 4²) = 9/16.',
          'd) 7² = 49, a 0,07 ima 2 decimale ⇒ kvadrat ima 4 decimale: 0,0049.'
        ],
        answer:'a) 169;  b) −169;  c) 9/16;  d) 0,0049.'
      },
      {
        title:'Izraz sa kvadratima i mešovitim brojevima (Srednji)',
        statement:'Izračunaj vrednost izraza: (−1 1/2)² − (0,5)² + (−2/3)² · 9/4.',
        steps:[
          '(−1 1/2)² = (−3/2)² = 9/4.',
          '(0,5)² = (1/2)² = 1/4.',
          '(−2/3)² · 9/4 = (4/9) · (9/4) = 1.',
          'Ukupno: 9/4 − 1/4 + 1 = 8/4 + 1 = 2 + 1 = 3.'
        ],
        answer:'3.'
      },
      {
        title:'Najmanja vrednost izraza sa kvadratom (Napredni)',
        statement:'Za koju vrednost realnog broja x izraz A = (x − 4)² + 7 ima NAJMANJU vrednost, i kolika je ta najmanja vrednost?',
        steps:[
          'Za svaki broj x važi osobina kvadrata: (x − 4)² ≥ 0.',
          'Zato je (x − 4)² + 7 ≥ 0 + 7 = 7.',
          'Najmanja vrednost 7 postiže se tačno kada je kvadrat jednak nuli: x − 4 = 0 ⇒ x = 4.'
        ],
        answer:'Najmanja vrednost je 7 i postiže se za x = 4.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) 14²;  b) (−15)²;  c) −12²;  d) (0,4)².',hint:'Pazi na minus u c) i dve decimale u d)!',steps:['a) 196;  b) 225;  c) −144;  d) 0,16.'],answer:'a) 196;  b) 225;  c) −144;  d) 0,16.'},
      {level:'basic',prompt:'Izračunaj: a) (5/6)²;  b) (−2 1/5)²;  c) (−0,03)².',hint:'U b) prvo pretvori −2 1/5 = −11/5; u c) 2 decimale → 4 decimale.',steps:['a) 25/36.','b) (−11/5)² = 121/25 = 4 21/25.','c) +0,0009.'],answer:'a) 25/36;  b) 121/25;  c) 0,0009.'},
      {level:'medium',prompt:'Izračunaj vrednost izraza: (−3/2)² · 4/9 − (−0,2)² · 25.',hint:'Prvo izračunaj oba kvadrata pa skraćuj!',steps:['(9/4) · (4/9) = 1.','(0,04) · 25 = 1.','1 − 1 = 0.'],answer:'0.'},
      {level:'medium',prompt:'Izračunaj: (−4)² − 4² + (1 1/3)² : (−8/9).',hint:'(−4)² − 4² = 16 − 16 = 0;  1 1/3 = 4/3.',steps:['0 + (16/9) · (−9/8) = −2.'],answer:'−2.'},
      {level:'advanced',prompt:'Ako je a = −1,5 i b = 0,5, izračunaj vrednost izraza: a² − 2 · a · b + b² i uporedi sa (a − b)².',hint:'Negativan broj a = −1,5 obavezno stavi u zagradu!',steps:['a² − 2ab + b² = (−1,5)² − 2·(−1,5)·0,5 + (0,5)² = 2,25 + 1,5 + 0,25 = 4.','(a − b)² = (−1,5 − 0,5)² = (−2)² = 4 — vrednosti su jednake!'],answer:'Oba izraza iznose 4.'},
      {level:'advanced',prompt:'Odredi vrednosti x i y za koje važi jednakost (x + 3)² + (y − 5)² = 0.',hint:'Zbir dva nenegativna broja je 0 SAMO ako je svaki od njih jednak 0!',steps:['Pošto su (x + 3)² ≥ 0 i (y − 5)² ≥ 0, mora biti x + 3 = 0 i y − 5 = 0.','x = −3 i y = 5.'],answer:'x = −3,  y = 5.'}
    ]
  },

  'g7-kvadratni-koren':{
    richMode:true,
    svg:SVGS['g7-kvadratni-koren'],
    summary:'Kvadratni koren nenegativnog broja a (zapisujemo √a) jeste NENEGATIVAN broj x čiji je kvadrat jednak a (x² = a i x ≥ 0)!',
    realLife:'Ako znaš da kvadratni plac ima površinu 225 m², kolika mu je ograda sa jedne strane? Upravo kvadratni koren daje stranicu: a = √225 = 15 m!',
    goals:[
      'Da razumeš definiciju kvadratnog korena √a (uslov a ≥ 0 i rezultat √a ≥ 0)',
      'Da napamet i brzo računaš kvadratne korene potpunih kvadrata, razlomaka i decimalnih brojeva',
      'Da nepogrešivo primeniš ključnu formulu √(a²) = |a| za pozitivne i negativne brojeve'
    ],
    keyIdea:'Kvadratni koren √a je UVEK nenegativan (≥ 0)! Zato je √16 = 4 (NE ±4!), i zato za negativan broj u kvadratu važi √((−5)²) = √25 = 5 = |−5|!',
    formula:'√a = x  ⇔  x² = a  i  x ≥ 0 (a ≥ 0)   |   (√a)² = a (a ≥ 0)   |   √(a²) = |a|',
    keyFacts:[
      'Pod znakom kvadratnog korena u skupu realnih brojeva NE SME stajati negativan broj: √(−16) ne postoji u R!',
      'Koren razlomka: √(a/b) = √a / √b (npr. √(49/81) = 7/9); mešoviti broj OBAVEZNO prvo pretvori u nepravi!',
      'Koren decimalnog broja: broj decimalnih mesta mora biti PARAN i pri korenovanju se PREPOLOVLJAVA (√0,09 = 0,3; √0,0016 = 0,04)!',
      'Razlikuj √(−9) (ne postoji!) od −√9 = −3 (minus je ISPRED korena!).'
    ],
    visualTitle:'Četiri pravila kvadratnog korena',
    visualLead:'Uvek proveri znak pod korenom i parnost broja decimala:',
    cases:[
      {label:'Potpuni kvadrati',rule:'Prepoznaj kvadrat celog broja (do 20² = 400).',example:'√169 = 13;  √256 = 16;  √400 = 20'},
      {label:'Razlomak i mešoviti',rule:'Mešoviti prvo u nepravi, pa korenuj gore i dole!',example:'√(2 7/9) = √(25/9) = 5/3'},
      {label:'Decimalni broj',rule:'Paran broj decimala → duplo manje decimala!',example:'√0,0064 = 0,08 (4 → 2 decimale)'},
      {label:'Formula √(a²) = |a|',rule:'Rezultat korena je UVEK nenegativan (apsolutna vrednost)!',example:'√((−9)²) = |−9| = 9'}
    ],
    strategy:[
      'Prvo proveri da li je potkorena veličina nenegativna (≥ 0) — inače izraz nema smisla u R.',
      'Ako je ispod korena mešoviti broj, odmah ga pretvori u nepravi razlomak.',
      'Ako je ispod korena zbir ili razlika (npr. √(16 + 9)), PRVO izračunaj vrednost ispod korena (√25 = 5), NIKAD ne korenuj posebno!',
      'Kod √(a²) gde je a negativan broj, napiši |a| pa tek onda oslobodi apsolutnu vrednost.'
    ],
    checkTip:'Provera za svaki kvadratni koren: kvadriraj svoj rezultat i proveri da li je ≥ 0! Ako si dobio √0,4 = 0,2, provera 0,2² = 0,04 ≠ 0,4 odmah otkriva grešku!',
    pitfall:'Najčešća greška u 7. razredu: učenici napišu √0,9 = 0,3 ili √((−6)²) = −6 ili √(9 + 16) = 3 + 4 = 7 — SVE TRI SU NETAČNE!',
    wrongRight:[
      {wrong:'√0,9 = 0,3  i  √((−6)²) = −6',right:'√0,09 = 0,3  i  √((−6)²) = |−6| = 6',why:'0,3² = 0,09 (dve decimale!), a kvadratni koren je UVEK ≥ 0!'},
      {wrong:'√(1 9/16) = 1 3/4',right:'√(1 9/16) = √(25/16) = 5/4 = 1 1/4',why:'Mešoviti broj je zbir 1 + 9/16 — mora se prvo pretvoriti u nepravi razlomak!'}
    ],
    quickChecks:[
      {q:'Koliko je √0,0121?',a:'0,11 (jer je 11² = 121 i 4 decimale → 2 decimale).'},
      {q:'Izračunaj: √((−8)²) − √64.',a:'|−8| − 8 = 8 − 8 = 0.'}
    ],
    remember:'√a ≥ 0 UVEK! √(a²) = |a|! Mešoviti broj u nepravi, a zbir ispod korena prvo saberi!',
    examples:[
      {
        title:'Korenovanje razlomaka, mešovitih i decimalnih brojeva (Osnovni)',
        statement:'Izračunaj: a) √289;  b) √(64/121);  c) √(2 1/4);  d) √0,0036.',
        steps:[
          'a) 17² = 289 ⇒ √289 = 17.',
          'b) √(64/121) = √64 / √121 = 8/11.',
          'c) 2 1/4 = 9/4 ⇒ √(9/4) = 3/2 = 1,5.',
          'd) 36 = 6², a 4 decimale se prepolove na 2 decimale: √0,0036 = 0,06.'
        ],
        answer:'a) 17;  b) 8/11;  c) 3/2;  d) 0,06.'
      },
      {
        title:'Izraz sa korenima i zbirom pod korenom (Srednji)',
        statement:'Izračunaj vrednost izraza: 3 · √(1 7/9) − 5 · √0,16 + √(3² + 4²).',
        steps:[
          '√(1 7/9) = √(16/9) = 4/3 ⇒ 3 · (4/3) = 4.',
          '√0,16 = 0,4 ⇒ 5 · 0,4 = 2.',
          '√(3² + 4²) = √(9 + 16) = √25 = 5.',
          'Ukupno: 4 − 2 + 5 = 7.'
        ],
        answer:'7.'
      },
      {
        title:'Ugnježdeni koreni i √(a²) = |a| (Napredni)',
        statement:'Izračunaj: √(13 + √(7 + √4)) − √((−3,5)²).',
        steps:[
          'Krećemo od najunutrašnjijeg korena: √4 = 2.',
          'Sledeći koren: √(7 + 2) = √9 = 3.',
          'Spoljašnji koren: √(13 + 3) = √16 = 4.',
          'Drugi član: √((−3,5)²) = |−3,5| = 3,5. Konačno: 4 − 3,5 = 0,5.'
        ],
        answer:'0,5 (ili 1/2).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) √144;  b) √324;  c) √(25/49);  d) −√0,81.',hint:'U d) minus je ispred korena, pa je rezultat negativan!',steps:['a) 12;  b) 18;  c) 5/7;  d) −0,9.'],answer:'a) 12;  b) 18;  c) 5/7;  d) −0,9.'},
      {level:'basic',prompt:'Izračunaj: a) √(3 1/16);  b) √0,0225;  c) √((−11)²).',hint:'3 1/16 = 49/16;  15² = 225;  √(a²) = |a|.',steps:['a) √(49/16) = 7/4 = 1,75.','b) 0,15.','c) |−11| = 11.'],answer:'a) 7/4;  b) 0,15;  c) 11.'},
      {level:'medium',prompt:'Izračunaj: 2 · √(2 1/4) + √(10² − 6²) − 10 · √0,09.',hint:'Prvo izračunaj 10² − 6² = 100 − 36 = 64 ispod korena!',steps:['2 · (3/2) + √64 − 10 · 0,3 = 3 + 8 − 3 = 8.'],answer:'8.'},
      {level:'medium',prompt:'Za koje vrednosti broja a izraz √(a − 5) ima smisla u skupu realnih brojeva?',hint:'Potkorena veličina mora biti nenegativna (≥ 0).',steps:['a − 5 ≥ 0 ⇒ a ≥ 5.'],answer:'Za sve realne brojeve a ≥ 5.'},
      {level:'advanced',prompt:'Izračunaj ugnježdeni koren: √(31 + √(21 + √(13 + √9))).',hint:'Rešavaj iznutra ka spolja: √9 = 3 → 13 + 3 = 16…',steps:['√9 = 3 ⇒ √(13 + 3) = √16 = 4.','√(21 + 4) = √25 = 5 ⇒ √(31 + 5) = √36 = 6.'],answer:'6.'},
      {level:'advanced',prompt:'Izračunaj: √((2 − 5)²) + √((−4)² − 7) − (−√(0,25))².',hint:'2 − 5 = −3 ⇒ √((−3)²) = 3;  (−0,5)² = +0,25.',steps:['3 + √(16 − 7) − 0,25 = 3 + 3 − 0,25 = 5,75.'],answer:'5,75 (ili 23/4).' }
    ]
  },

  'g7-iracionalni-realni':{
    richMode:true,
    svg:SVGS['g7-iracionalni-realni'],
    summary:'Iracionalni brojevi su brojevi koji se NE mogu zapisati kao razlomak a/b — imaju beskonačan, neperiodičan decimalni zapis (npr. √2, √3, π). Unija racionalnih i iracionalnih brojeva čini skup realnih brojeva R!',
    realLife:'Dijagonala kvadrata stranice 1 m iznosi tačno √2 m ≈ 1,4142135… m, a odnos obima i prečnika svakog točka je π ≈ 3,1415926… — priroda je puna iracionalnih brojeva!',
    goals:[
      'Da razlikuješ racionalne (Q) i iracionalne brojeve (I) po decimalnom zapisu i obliku korena',
      'Da razumeš hijerarhiju brojevnih skupova N ⊂ Z ⊂ Q ⊂ R i vezu R = Q ∪ I, Q ∩ I = ∅',
      'Da prepoznaš prividne korene (poput √16 ili √0,25) koji su zapravo racionalni brojevi'
    ],
    keyIdea:'Svaki broj je ili RACIONALAN (konačan ili beskonačan PERIODIČAN decimalni zapis, npr. 0,25 ili 0,(3) = 1/3) ili IRACIONALAN (beskonačan NEPERIODIČAN zapis, npr. √2 = 1,41421356… ili 0,1010010001…). Zajedno čine ceo skup R!',
    formula:'R = Q ∪ I   |   Q ∩ I = ∅   |   N ⊂ Z ⊂ Q ⊂ R   |   |x| ≥ 0 za svaki x ∈ R',
    keyFacts:[
      'Ako prirodan broj n NIJE potpun kvadrat (npr. 2, 3, 5, 6, 7, 8, 10…), tada je √n uvek IRACIONALAN broj!',
      'Koren potpunog kvadrata (√0 = 0, √1 = 1, √4 = 2, √(9/16) = 3/4, √0,36 = 0,6) je RACIONALAN broj — nemoj da te znak √ prevari!',
      'Beskonačan PERIODIČAN zapis (npr. 2,171717… = 2,(17)) je RACIONALAN; beskonačan NEPERIODIČAN (npr. 0,121121112…) je IRACIONALAN!',
      'Svakoj tački brojevne prave odgovara tačno jedan realan broj i obrnuto — realni brojevi u potpunosti popunjavaju brojevnu pravu bez „rupa“!'
    ],
    visualTitle:'Klasifikacija brojeva u skupu R',
    visualLead:'Brzi test: da li pripada skupu Q ili skupu I?',
    cases:[
      {label:'Konačan decimalni / razlomak',rule:'Može se zapisati kao a/b ⇒ RACIONALAN (∈ Q).',example:'−3/7,  0,125,  −4 ∈ Q'},
      {label:'Periodičan decimalni',rule:'Cifre se ponavljaju u periodu ⇒ RACIONALAN (∈ Q)!',example:'0,333… = 1/3 ∈ Q;  1,(24) ∈ Q'},
      {label:'Koren potpunog kvadrata',rule:'Izračunaj prvo vrednost korena!',example:'√49 = 7 ∈ N ⊂ Q;  √0,04 = 0,2 ∈ Q'},
      {label:'Neperiodičan / √(ne-kvadrat)',rule:'Beskonačan bez ponavljanja ⇒ IRACIONALAN (∈ I)!',example:'√2, −√7, π, 0,1010010001… ∈ I'}
    ],
    strategy:[
      'Čim vidiš koren, prvo proveri da li može da se izračuna tačno (npr. √(16/25) = 4/5 ∈ Q, a √(16/20) = √(4/5) ∈ I).',
      'Kod decimalnog zapisa sa tri tačke (…) proveri da li se ista grupa cifara ponavlja (periodičan → Q) ili se obrazac menja (neperiodičan → I).',
      'Pamti da je √(ne-kvadrat) iracionalan i kada ga sabereš sa celim brojem (npr. 3 + √2 ∈ I), ALI √2 · √2 = 2 ∈ Q i √2 − √2 = 0 ∈ Q!',
      'Za svaki realan broj x važe ista pravila za suprotan broj (−x) i apsolutnu vrednost (|x|).'
    ],
    checkTip:'Pazi na zamku: zbir ili proizvod dva iracionalna broja NE MORA biti iracionalan! Primer: √2 · √8 = √16 = 4 ∈ Q, i (2 + √3) + (5 − √3) = 7 ∈ Q!',
    pitfall:'Učenici često misle da je svaki beskonačan decimalni broj iracionalan (pa 0,333… = 1/3 pogrešno stave u I) ili da je svaki broj sa znakom √ iracionalan (pa √0,25 = 0,5 stave u I)!',
    wrongRight:[
      {wrong:'0,666… ∈ I  i  √0,25 ∈ I',right:'0,666… = 2/3 ∈ Q  i  √0,25 = 0,5 ∈ Q',why:'0,666… je periodičan (= 2/3), a √0,25 = 0,5 je konačan decimalni — oba su RACIONALNA!'},
      {wrong:'√2 · √8 ∈ I (jer su oba iracionalna)',right:'√2 · √8 = √16 = 4 ∈ N ⊂ Q',why:'Proizvod dva iracionalna broja može biti ceo (racionalan) broj!'}
    ],
    quickChecks:[
      {q:'Da li je broj √0,4 racionalan ili iracionalan?',a:'Iracionalan! 0,4 = 4/10 = 2/5 nije kvadrat racionalnog broja (0,2² = 0,04, ne 0,4!).'},
      {q:'Da li je broj 5,121212… racionalan ili iracionalan?',a:'Racionalan (periodičan decimalni zapis 5,(12) ∈ Q).'}
    ],
    remember:'Periodičan ili potpun kvadrat → Q; beskonačan NEPERIODIČAN ili koren broja koji nije kvadrat → I!',
    examples:[
      {
        title:'Razvrstavanje brojeva na Q i I (Osnovni)',
        statement:'Razvrstaj brojeve na racionalne (Q) i iracionalne (I): −5;  √7;  √36;  0,(4);  −√0,09;  π;  0,2020020002…',
        steps:[
          'Izračunamo prividne korene: √36 = 6 ∈ Q i −√0,09 = −0,3 ∈ Q.',
          'Periodičan broj 0,(4) = 4/9 ∈ Q, a ceo broj −5 ∈ Q.',
          'Preostali su iracionalni: √7, π i neperiodičan zapis 0,2020020002… ∈ I.'
        ],
        answer:'Q: −5, √36, 0,(4), −√0,09;   I: √7, π, 0,2020020002…'
      },
      {
        title:'Apsolutna vrednost izraza sa iracionalnim brojem (Srednji)',
        statement:'Oslobodi se apsolutne vrednosti: a) |√5 − 2|;  b) |√5 − 3|.',
        steps:[
          'Uporedimo √5 sa 2 = √4 i sa 3 = √9: važi 2 < √5 < 3.',
          'a) Pošto je √5 > 2, razlika √5 − 2 je POZITIVNA ⇒ |√5 − 2| = √5 − 2.',
          'b) Pošto je √5 < 3, razlika √5 − 3 je NEGATIVNA ⇒ |√5 − 3| = −(√5 − 3) = 3 − √5.'
        ],
        answer:'a) √5 − 2;  b) 3 − √5.'
      },
      {
        title:'Operacije sa iracionalnim brojevima koje daju racionalan rezultat (Napredni)',
        statement:'Ispitaj da li su sledeći brojevi racionalni ili iracionalni: a) √0,4;  b) √(8/50);  c) (3 − √7) + (1 + √7).',
        steps:[
          'a) 0,4 = 4/10 = 2/5 — ni 2 ni 5 nisu potpuni kvadrati ⇒ √0,4 ∈ I (iracionalan).',
          'b) Prvo skratimo razlomak: 8/50 = 4/25 ⇒ √(4/25) = 2/5 ∈ Q (racionalan!).',
          'c) Oslobodimo zagrade: 3 − √7 + 1 + √7 = 4 ∈ N ⊂ Q (racionalan!).'
        ],
        answer:'a) Iracionalan (I);  b) Racionalan (Q, jednak 2/5);  c) Racionalan (Q, jednak 4).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izdvoj iracionalne brojeve iz skupa: {−8; √11; √64; 3/7; −√2; 0,777…; √0,16; π}.',hint:'Izračunaj √64 i √0,16, a 0,777… je periodičan!',steps:['√64 = 8 ∈ Q;  √0,16 = 0,4 ∈ Q;  0,777… = 7/9 ∈ Q.','Iracionalni su samo: √11, −√2 i π.'],answer:'√11,  −√2  i  π.'},
      {level:'basic',prompt:'Odredi istinitost tvrdnji (TAČNO/NETAČNO): a) Z ⊂ R;  b) √0,9 ∈ Q;  c) 0 ∈ I;  d) Q ∩ I = ∅.',hint:'Proveri da li je 0,9 = 9/10 kvadrat racionalnog broja.',steps:['a) TAČNO;  b) NETAČNO (0,9 = 9/10, 10 nije kvadrat!);  c) NETAČNO (0 ∈ Q);  d) TAČNO.'],answer:'a) TAČNO;  b) NETAČNO;  c) NETAČNO;  d) TAČNO.'},
      {level:'medium',prompt:'Oslobodi se znaka apsolutne vrednosti: a) |√10 − 3|;  b) |2 − √7|.',hint:'Uporedi 3 = √9 sa √10, i 2 = √4 sa √7.',steps:['a) √10 > √9 = 3 ⇒ √10 − 3 > 0 ⇒ |√10 − 3| = √10 − 3.','b) 2 = √4 < √7 ⇒ 2 − √7 < 0 ⇒ |2 − √7| = √7 − 2.'],answer:'a) √10 − 3;  b) √7 − 2.'},
      {level:'medium',prompt:'Ispitaj da li je broj racionalan ili iracionalan: a) √(18/32);  b) √(27/12);  c) √(20/45).',hint:'OBAVEZNO prvo skrati razlomke pre korenovanja!',steps:['a) √(9/16) = 3/4 ∈ Q.','b) √(9/4) = 3/2 ∈ Q.','c) √(4/9) = 2/3 ∈ Q — sva tri su RACIONALNA!'],answer:'Sva tri broja su racionalna (3/4, 3/2 i 2/3).'},
      {level:'advanced',prompt:'Napiši jedan racionalan i jedan iracionalan broj koji leže između 2 i 2,1.',hint:'Racionalan: npr. 2,05; za iracionalan kvadriraj granice: 2² = 4 i 2,1² = 4,41 ⇒ npr. √4,2 ili 2,010010001…',steps:['Racionalan: 2,05 (jer je 2 < 2,05 < 2,1).','Iracionalan: npr. 2,01001000100001… (ili √4,1, jer je 4 < 4,1 < 4,41).'],answer:'Npr. racionalan 2,05; iracionalan 2,010010001… (ili √4,1).'},
      {level:'advanced',prompt:'Izračunaj vrednost izraza bez apsolutnih zagrada: |√3 − 2| + |√3 − 1|.',hint:'1 < √3 < 2 ⇒ prvi izraz u apsolutnoj je negativan, a drugi pozitivan!',steps:['|√3 − 2| = 2 − √3;  |√3 − 1| = √3 − 1.','(2 − √3) + (√3 − 1) = 1 (racionalan broj!).'],answer:'1.'}
    ]
  },

  'g7-priblizne-vrednosti':{
    richMode:true,
    svg:SVGS['g7-priblizne-vrednosti'],
    summary:'Da bismo procenili ili uporedili kvadratne korene bez digitrona, smeštamo ih između dva uzastopna potpuna kvadrata i koristimo pravilo: za a, b ≥ 0 važi a < b ⇔ √a < √b!',
    realLife:'Ako stolar treba da iseče letvu dužine √50 cm, brza procena (49 < 50 < 64 ⇒ malo više od 7 cm, tačnije ~7,07 cm) odmah sprečava grubu grešku pri merenju!',
    goals:[
      'Da za svaki koren √n brzo odrediš između koja dva uzastopna cela broja leži',
      'Da upoređuješ realne brojeve oblika a√b, −√n i cele/decimalne brojeve unošenjem pod koren',
      'Da određuješ približnu vrednost √n na 1 ili 2 decimale (sa manjkom i viškom)'
    ],
    keyIdea:'Što je broj pod korenom veći, to je i njegov kvadratni koren veći (za nenegativne brojeve: 0 ≤ a < b ⇔ √a < √b)! Kod negativnih brojeva poredak se OBRĆE: −√10 < −√8!',
    formula:'0 ≤ a < b  ⇔  √a < √b   |   k² < n < (k + 1)²  ⇒  k < √n < k + 1   |   √2 ≈ 1,41; √3 ≈ 1,73; √5 ≈ 2,24',
    keyFacts:[
      'Tri najvažnije približne vrednosti na 2 decimale za pamćenje: √2 ≈ 1,41;  √3 ≈ 1,73;  √5 ≈ 2,24!',
      'Da bi uporedio npr. 3√5 i 4√3 bez digitrona, UNESI ceo broj pod koren: 3√5 = √45 i 4√3 = √48 ⇒ 3√5 < 4√3!',
      'Približna vrednost sa manjkom je uvek manja od tačne (npr. 1,4 < √2), a sa viškom veća (√2 < 1,5).',
      'Kod zaokruživanja na 1 decimalu: ako je 2. decimala ≥ 5 povećaj 1. decimalu za 1 (√3 ≈ 1,732 → 1,7; √7 ≈ 2,645 → 2,6).'
    ],
    visualTitle:'Četiri tehnike procene i upoređivanja u R',
    visualLead:'Bez digitrona za nekoliko sekundi:',
    cases:[
      {label:'Između dva cela broja',rule:'Nađi susedne potpune kvadrate oko broja pod korenom!',example:'36 < 40 < 49 ⇒ 6 < √40 < 7'},
      {label:'Unošenje pod koren',rule:'Za a > 0 je a√b = √(a² · b) — pa uporedi brojeve pod korenom!',example:'2√7 = √28; 5 = √25 ⇒ 2√7 > 5'},
      {label:'Negativni koreni!',rule:'Veći broj pod korenom sa minusom je MANJI (dalje levo od 0)!',example:'−√15 < −√12 (jer je √15 > √12)'},
      {label:'Približno na 1 decimalu',rule:'Proveri kvadrate desetih delova (npr. 2,6² = 6,76 < 7 < 7,29 = 2,7²).',example:'2,6 < √7 < 2,7 (zaokruženo: 2,6)'}
    ],
    strategy:[
      'Za smeštanje √n između dva cela broja pronađi najbliži manji i najbliži veći kvadrat iz tablice (1, 4, 9, 16, 25, 36, 49, 64, 81, 100…).',
      'Za upoređivanje celog broja i korena, ceo broj napiši kao koren njegovog kvadrata (npr. 7 = √49).',
      'Za upoređivanje dva broja oblika a√b, unesi koeficijente pod koren (kvadriraj ih!).',
      'Kod negativnih brojeva prvo uporedi apsolutne vrednosti, pa OBRNI znak nejednakosti!'
    ],
    checkTip:'Za brzu procenu kojem celom broju je √n bliži: za 9 < 11 < 16 izračunaj 3,5² = 12,25. Pošto je 11 < 12,25, √11 je MANJI od 3,5 ⇒ bliži je broju 3!',
    pitfall:'Kod upoređivanja −3√2 i −2√5 učenici često zaborave minus i napišu −√18 < −√20 (NETAČNO — na brojevnoj pravoj je −√20 levo od −√18, pa je −√20 < −√18)!',
    wrongRight:[
      {wrong:'−√18 < −√20 (jer je 18 < 20)',right:'−√20 < −√18 (tj. −2√5 < −3√2)',why:'Kod negativnih brojeva važi obrnuti poredak: veća apsolutna vrednost znači MANJI broj!'},
      {wrong:'3√2 = √6',right:'3√2 = √(3² · 2) = √18',why:'Kada unosiš broj 3 pod koren, MORAŠ da ga kvadriraš (3² = 9, ne 3)!'}
    ],
    quickChecks:[
      {q:'Između koja dva uzastopna cela broja leži √53?',a:'Između 7 i 8 (jer je 49 < 53 < 64).'},
      {q:'Koji je broj veći: 3√5 ili 7?',a:'7 je veći! (3√5 = √45, a 7 = √49 ⇒ √45 < √49.)'}
    ],
    remember:'Unesi pod koren kvadriranjem (a√b = √(a²b)); za negativne brojeve okreni poredak; √2 ≈ 1,41, √3 ≈ 1,73, √5 ≈ 2,24!',
    examples:[
      {
        title:'Smeštanje između uzastopnih celih brojeva (Osnovni)',
        statement:'Odredi između koja dva uzastopna cela broja leže: a) √75;  b) −√20.',
        steps:[
          'a) 64 < 75 < 81 ⇒ √64 < √75 < √81 ⇒ 8 < √75 < 9.',
          'b) Prvo za pozitivan: 16 < 20 < 25 ⇒ 4 < √20 < 5.',
          'Množenjem sa −1 okrećemo znak: −5 < −√20 < −4.'
        ],
        answer:'a) Između 8 i 9;  b) Između −5 i −4.'
      },
      {
        title:'Upoređivanje realnih brojeva unošenjem pod koren (Srednji)',
        statement:'Poređaj od najmanjeg do najvećeg: 5;  2√6;  3√3;  √26.',
        steps:[
          'Zapišemo sve brojeve kao korene: 5 = √25;  2√6 = √(4·6) = √24;  3√3 = √(9·3) = √27;  √26.',
          'Uporedimo potkorene brojeve: 24 < 25 < 26 < 27.',
          'Rastući poredak: 2√6 < 5 < √26 < 3√3.'
        ],
        answer:'2√6 < 5 < √26 < 3√3.'
      },
      {
        title:'Broj celih brojeva između dva korena (Napredni)',
        statement:'Koliko celih brojeva leži na brojevnoj pravoj između −√18 i √30?',
        steps:[
          'Procenimo levu granicu: 16 < 18 < 25 ⇒ 4 < √18 < 5 ⇒ −5 < −√18 < −4.',
          'Procenimo desnu granicu: 25 < 30 < 36 ⇒ 5 < √30 < 6.',
          'Celi brojevi u tom intervalu su: −4, −3, −2, −1, 0, 1, 2, 3, 4, 5.',
          'Ukupno ih ima: 4 negativna + nula + 5 pozitivnih = 10 celih brojeva.'
        ],
        answer:'10 celih brojeva (od −4 do 5).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi između koja dva uzastopna cela broja leže: a) √32;  b) √110;  c) −√7.',hint:'Potraži susedne potpune kvadrate (25 i 36; 100 i 121; 4 i 9).',steps:['a) 5 < √32 < 6.','b) 10 < √110 < 11.','c) −3 < −√7 < −2.'],answer:'a) 5 i 6;  b) 10 i 11;  c) −3 i −2.'},
      {level:'basic',prompt:'Uporedi (<, = ili >): a) √35 i 6;  b) 3√2 i √17;  c) −√10 i −3.',hint:'Zapiši 6 = √36, 3√2 = √18 i −3 = −√9.',steps:['a) √35 < √36 ⇒ √35 < 6.','b) √18 > √17 ⇒ 3√2 > √17.','c) −√10 < −√9 ⇒ −√10 < −3.'],answer:'a) <;  b) >;  c) <.'},
      {level:'medium',prompt:'Poređaj u rastući poredak: −2√5;  −4;  −√19;  −3√2.',hint:'Unesi pod koren (zadrži minus ispred!): −√20, −√16, −√19, −√18.',steps:['Pošto je 20 > 19 > 18 > 16, za negativne važi obrnuto!','−2√5 < −√19 < −3√2 < −4.'],answer:'−2√5 < −√19 < −3√2 < −4.'},
      {level:'medium',prompt:'Odredi približnu vrednost broja √11 na jednu decimalu (sa manjkom i viškom).',hint:'Isprobaj 3,3² = 10,89 i 3,4² = 11,56!',steps:['3,3² = 10,89 < 11 < 11,56 = 3,4² ⇒ 3,3 < √11 < 3,4.','Približna vrednost sa manjkom: 3,3; sa viškom: 3,4.'],answer:'3,3 < √11 < 3,4 (zaokruženo: 3,3).'},
      {level:'advanced',prompt:'Odredi sve cele brojeve x za koje važi −√10 < x < √27 i izračunaj njihov zbir.',hint:'−4 < −√10 < −3 i 5 < √27 < 6.',steps:['Celi brojevi su −3, −2, −1, 0, 1, 2, 3, 4, 5.','Suprotni od −3 do 3 se poništavaju ⇒ ostaje 4 + 5 = 9.'],answer:'x ∈ {−3, −2, −1, 0, 1, 2, 3, 4, 5};  zbir je 9.'},
      {level:'advanced',prompt:'Kojem celom broju je bliži broj √42: broju 6 ili broju 7? Dokaži bez digitrona!',hint:'Uporedi 42 sa kvadratom sredine 6,5² = 42,25!',steps:['6,5² = 42,25.','Pošto je 42 < 42,25, sledi √42 < 6,5 ⇒ √42 je bliži broju 6!'],answer:'Bliži je broju 6 (jer je 42 < 42,25 = 6,5²).'}
    ]
  },

  'g7-mnozenje-deljenje-korena':{
    richMode:true,
    svg:SVGS['g7-mnozenje-deljenje-korena'],
    summary:'Koren proizvoda nenegativnih brojeva jednak je proizvodu njihovih korena (√(a·b) = √a · √b), a koren količnika jednak je količniku korena (√(a/b) = √a / √b). Ova pravila rade u OBA smera!',
    realLife:'Kod računanja površine pravougaonika sa iracionalnim stranicama (npr. a = √6 m i b = √24 m) proizvod korena odmah daje čist racionalan rezultat: P = √144 = 12 m²!',
    goals:[
      'Da primeniš pravila √(a·b) = √a · √b i √(a/b) = √a / √b u oba smera',
      'Da bez množenja velikih brojeva rastaviš potkorenu veličinu na potpune kvadrate',
      'Da čvrsto zapamtiš da ovo pravilo NE važi za sabiranje i oduzimanje pod korenom'
    ],
    keyIdea:'Nikada ne množi velike brojeve pod korenom ako možeš da ih rastaviš na kvadrate! Npr. √(16 · 49) = √16 · √49 = 4 · 7 = 28, a obrnuto √3 · √12 = √36 = 6!',
    formula:'√(a · b) = √a · √b (a, b ≥ 0)   |   √(a / b) = √a / √b (a ≥ 0, b > 0)   |   (√a)² = a',
    keyFacts:[
      'Smer razdvajanja (za velike brojeve): √(25 · 36 · 4) = 5 · 6 · 2 = 60 — bez računanja 3600!',
      'Smer spajanja (kad pojedinačni koreni nisu celi): √2 · √18 = √36 = 6;  √75 : √3 = √25 = 5!',
      'Koren istog broja pomnožen samim sobom briše koren: √a · √a = a (npr. √7 · √7 = 7)!',
      'OPASNA ZAMKA: √(a + b) ≠ √a + √b i √(a − b) ≠ √a − √b (npr. √(36 + 64) = √100 = 10, a NE 6 + 8 = 14)!'
    ],
    visualTitle:'Četiri zlatna poteza sa korenima',
    visualLead:'Izaberi smer (spajanje ili razdvajanje) koji najbrže daje čist broj:',
    cases:[
      {label:'Razdvajanje velikog proizvoda',rule:'Razdvoji na kvadrate umesto da množiš velike brojeve!',example:'√(9 · 16 · 25) = 3 · 4 · 5 = 60'},
      {label:'Spajanje dva korena (·)',rule:'Pomnoži pod jednim korenom da dobiješ potpun kvadrat!',example:'√3 · √27 = √81 = 9'},
      {label:'Spajanje pri deljenju (:)',rule:'Podeli pod jednim korenom i skrati razlomak!',example:'√98 : √2 = √(98/2) = √49 = 7'},
      {label:'Koeficijent uz koren',rule:'Spoljašnji sa spoljašnjim, pod korenom sa pod korenom!',example:'(2√3) · (5√12) = 10 · √36 = 60'}
    ],
    strategy:[
      'Ako su činioci pod korenom već potpuni kvadrati, razdvoji koren odmah (√(a·b) = √a · √b).',
      'Ako činilac nije kvadrat (npr. √(18 · 8)), rastavi ga na parove: √(9·2 · 2·4) = √(9 · 4 · 4) = 3 · 2 · 2 = 12!',
      'Kod deljenja √a / √b uvek prvo zapiši pod jedan koren √(a/b) i skrati razlomak.',
      'Kod množenja brojeva sa koeficijentima (m√a · n√b = m·n·√(a·b)) množi odvojeno brojeve ispred i brojeve pod korenom.'
    ],
    checkTip:'Zapamti trik sa parovima: √(12 · 27) = √((4·3) · (3·9)) = √4 · √9 · √9 = 2 · 3 · 3 = 18 — bez ikakvog množenja 12 · 27 = 324!',
    pitfall:'Najčešća greška: √(a² + b²) = a + b (npr. √(6² + 8²) = 6 + 8 = 14). UVEK prvo izračunaj zbir pod korenom: √(36 + 64) = √100 = 10!',
    wrongRight:[
      {wrong:'√(36 + 64) = √36 + √64 = 14',right:'√(36 + 64) = √100 = 10',why:'Koren se može razdvojiti SAMO kod množenja i deljenja — NIKAD kod sabiranja ili oduzimanja!'},
      {wrong:'(2√3) · (3√3) = 6√3',right:'(2√3) · (3√3) = 6 · 3 = 18',why:'√3 · √3 = 3 (koren nestaje!), pa je 6 · 3 = 18!'}
    ],
    quickChecks:[
      {q:'Izračunaj: √5 · √20.',a:'√(5 · 20) = √100 = 10.'},
      {q:'Izračunaj: √108 : √3.',a:'√(108 : 3) = √36 = 6.'}
    ],
    remember:'Množenje i deljenje korena spajaju se pod JEDAN koren; sabiranje i oduzimanje NIKAD!',
    examples:[
      {
        title:'Spajanje i razdvajanje korena (Osnovni)',
        statement:'Izračunaj bez množenja velikih brojeva: a) √(49 · 0,04);  b) √8 · √18;  c) √128 : √2.',
        steps:[
          'a) √49 · √0,04 = 7 · 0,2 = 1,4.',
          'b) √(8 · 18) = √144 = 12 (ili √(4·2 · 2·9) = 2 · 2 · 3 = 12).',
          'c) √(128 : 2) = √64 = 8.'
        ],
        answer:'a) 1,4;  b) 12;  c) 8.'
      },
      {
        title:'Trik rastavljanja na kvadrate (Srednji)',
        statement:'Izračunaj: a) √(12 · 27 · 16);  b) (3√6) · (2√24) : √9.',
        steps:[
          'a) Rastavimo: 12 = 4 · 3 i 27 = 3 · 9 ⇒ √(4 · 3 · 3 · 9 · 16) = √4 · √9 · √9 · √16 = 2 · 3 · 3 · 4 = 72.',
          'b) (3 · 2) · √(6 · 24) : 3 = 6 · √144 : 3 = 6 · 12 : 3 = 24.'
        ],
        answer:'a) 72;  b) 24.'
      },
      {
        title:'Složeni razlomak sa korenima (Napredni)',
        statement:'Izračunaj vrednost izraza: (√45 · √20) / √100 − √(0,18 · 0,5).',
        steps:[
          'Brojilac prvog razlomka: √(45 · 20) = √900 = 30; imenilac: √100 = 10 ⇒ 30 / 10 = 3.',
          'Drugi koren: 0,18 · 0,5 = 0,09 ⇒ √0,09 = 0,3.',
          'Razlika: 3 − 0,3 = 2,7.'
        ],
        answer:'2,7 (ili 27/10).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) √(25 · 64);  b) √2 · √32;  c) √75 : √3.',hint:'U a) razdvoji; u b) i c) spoji pod jedan koren!',steps:['a) 5 · 8 = 40.','b) √64 = 8.','c) √25 = 5.'],answer:'a) 40;  b) 8;  c) 5.'},
      {level:'basic',prompt:'Izračunaj: a) √(0,09 · 16);  b) (√7)² + √3 · √12.',hint:'(√7)² = 7;  √(3·12) = √36 = 6.',steps:['a) 0,3 · 4 = 1,2.','b) 7 + 6 = 13.'],answer:'a) 1,2;  b) 13.'},
      {level:'medium',prompt:'Izračunaj bez množenja velikih brojeva: a) √(18 · 32);  b) √(45 · 80).',hint:'a) 18 = 9·2, 32 = 2·16;  b) 45 = 9·5, 80 = 5·16.',steps:['a) √(9 · 4 · 16) = 3 · 2 · 4 = 24.','b) √(9 · 25 · 16) = 3 · 5 · 4 = 60.'],answer:'a) 24;  b) 60.'},
      {level:'medium',prompt:'Izračunaj: (4√5) · (3√20) : (2√25).',hint:'Množi koeficijente sa koeficijentima i korene sa korenima!',steps:['(12 · √100) : (2 · 5) = (12 · 10) : 10 = 12.'],answer:'12.'},
      {level:'advanced',prompt:'Izračunaj: √(2 2/5) · √(1 2/3) + √(1,8) : √(0,2).',hint:'Pretvori mešovite u neprave (12/5 i 5/3) pa spoji pod jedan koren!',steps:['√((12/5) · (5/3)) = √4 = 2.','√(1,8 : 0,2) = √9 = 3.','2 + 3 = 5.'],answer:'5.'},
      {level:'advanced',prompt:'Izračunaj: √(13² − 12²) · √(10² − 6²) : √(16 · 0,25).',hint:'Prvo izračunaj razlike ispod prvih korena (169 − 144 = 25; 100 − 36 = 64)!',steps:['√25 · √64 : √4 = 5 · 8 : 2 = 20.'],answer:'20.'}
    ]
  },

  'g7-delimicno-korenovanje':{
    richMode:true,
    svg:SVGS['g7-delimicno-korenovanje'],
    summary:'Delimično korenovanje (izvlačenje činioca ispred korena) razbija potkoreni broj na NAJVEĆI potpun kvadrat i ostatak (√(a²·b) = a√b). Tek tada otkrivamo slične korene koje možemo sabirati i oduzimati!',
    realLife:'U Pitagorinoj teoremi i geometriji stranice često ispadnu √18 + √32 — tek kad izvučeš ispred korena (3√2 + 4√2 = 7√2), dobijaš čist, jednostavan obim!',
    goals:[
      'Da svaki kvadratni koren uprostiš izvlačenjem najvećeg potpunog kvadrata ispred znaka korena',
      'Da uneseš pozitivan ili negativan činilac pod znak korena (pazeći na znak minus!)',
      'Da sabiraš i oduzimaš slične korene (poput 3√2 + 5√2 − √2 = 7√2)'
    ],
    keyIdea:'Slični koreni imaju ISTI broj pod korenom (npr. 4√3 i −7√3) i sabiraju se kao jabuke: 4√3 − 7√3 = −3√3! Različiti koreni (√2 + √3) NE mogu se sabrati u jedan koren!',
    formula:'√(a² · b) = a√b (a ≥ 0, b ≥ 0)   |   m√c + n√c = (m + n)√c   |   −a√b = −√(a² · b) (a > 0)',
    keyFacts:[
      'Uvek traži NAJVEĆI potpun kvadrat (4, 9, 16, 25, 36, 49, 64, 81, 100) koji deli broj pod korenom: √72 = √(36·2) = 6√2!',
      'Najčešći koreni koje vredi znati „iz glave“: √8 = 2√2, √12 = 2√3, √18 = 3√2, √20 = 2√5, √27 = 3√3, √32 = 4√2, √50 = 5√2!',
      'Kada unosiš NEGATIVAN broj pod koren, znak MINUS OSTAJE ISPRED korena: −3√2 = −√(9·2) = −√18 (NIKAD √(−18)!).',
      'Sam koren √2 znači 1√2! Zato je 5√2 − √2 = 4√2 (a NE 5!).'
    ],
    visualTitle:'Četiri koraka za uprošćavanje izraza sa korenima',
    visualLead:'Prvo izvuci ispred korena, pa tek onda sabiraj slične:',
    cases:[
      {label:'Izvlačenje (parovi)',rule:'Podeli broj na najveći kvadrat × ostatak.',example:'√48 = √(16 · 3) = 4√3'},
      {label:'Unošenje (pozitivan)',rule:'Kvadriraj spoljašnji broj i pomnoži pod korenom.',example:'4√5 = √(16 · 5) = √80'},
      {label:'Unošenje (negativan!)',rule:'Minus OBAVEZNO ostaje ispred znaka korena!',example:'−2√7 = −√(4 · 7) = −√28'},
      {label:'Sabiranje sličnih korena',rule:'Saberi/oduzmi koeficijente, a koren prepiši!',example:'√18 + √50 − √8 = 3√2 + 5√2 − 2√2 = 6√2'}
    ],
    strategy:[
      'Iz svakog korena u izrazu prvo izvuci najveći potpun kvadrat (dok pod korenom ne ostane broj bez kvadratnih činilaca).',
      'Podvuci slične korene istim brojem linija (npr. sve sa √2 jednom linijom, sve sa √3 dvema linijama).',
      'Saberi/oduzmi koeficijente uz iste korene (pazi: √a = 1√a, −√a = −1√a!).',
      'Različite korene (npr. 5√2 + 2√3) ostavi kao zbir — to je konačan uprošćen oblik!'
    ],
    checkTip:'Brza provera izvlačenja: kvadriraj broj ispred korena i pomnoži sa brojem pod korenom — moraš dobiti polazni broj! Npr. 6√2 → 36 · 2 = 72 ✓!',
    pitfall:'Dve česte greške: (1) 5√2 − √2 = 5 (zaboravljen koeficijent 1 uz √2!), (2) −3√2 = √((−3)²·2) = +√18 (izgubljen znak minus ispred korena!).',
    wrongRight:[
      {wrong:'√8 + √18 = √26',right:'√8 + √18 = 2√2 + 3√2 = 5√2',why:'Koreni se NE sabiraju pod jednim korenom — izvuci ispred korena pa saberi slične!'},
      {wrong:'−3√5 = √45',right:'−3√5 = −√45',why:'Polazni broj je NEGATIVAN, pa i rezultat posle unošenja mora imati minus ispred korena!'}
    ],
    quickChecks:[
      {q:'Uprosti: √27 + √12.',a:'3√3 + 2√3 = 5√3.'},
      {q:'Unesi činilac pod koren: −4√3.',a:'−√(16 · 3) = −√48.'}
    ],
    remember:'Izvuci najveći kvadrat → grupiši slične korene → saberi koeficijente; minus pri unošenju ostaje ispred korena!',
    examples:[
      {
        title:'Izvlačenje i unošenje činioca (Osnovni)',
        statement:'a) Izvuci činilac ispred korena: √75 i √98.  b) Unesi činilac pod koren: 5√2 i −3√6.',
        steps:[
          'a) √75 = √(25 · 3) = 5√3;   √98 = √(49 · 2) = 7√2.',
          'b) 5√2 = √(25 · 2) = √50.',
          'b) −3√6 = −√(9 · 6) = −√54 (minus ostaje ispred!).'
        ],
        answer:'a) 5√3 i 7√2;  b) √50 i −√54.'
      },
      {
        title:'Sabiranje i oduzimanje sličnih korena (Srednji)',
        statement:'Uprosti izraz: 2√18 − √50 + 3√8 − √2.',
        steps:[
          'Izvlačimo ispred svakog korena: √18 = 3√2, √50 = 5√2, √8 = 2√2.',
          'Zamenimo u izraz: 2·(3√2) − 5√2 + 3·(2√2) − 1√2 = 6√2 − 5√2 + 6√2 − 1√2.',
          'Saberemo koeficijente: (6 − 5 + 6 − 1)√2 = 6√2.'
        ],
        answer:'6√2.'
      },
      {
        title:'Mešoviti koreni i množenje zagradom (Napredni)',
        statement:'Uprosti izraz: √2 · (√8 + √18) − √3 · (√27 − √12).',
        steps:[
          'Prva zagrada: √2 · (2√2 + 3√2) = √2 · 5√2 = 5 · 2 = 10.',
          'Druga zagrada: √3 · (3√3 − 2√3) = √3 · √3 = 3.',
          'Razlika: 10 − 3 = 7.'
        ],
        answer:'7.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izvuci činilac ispred korena: a) √20;  b) √45;  c) √72;  d) √125.',hint:'Najveći kvadrati su 4, 9, 36 i 25.',steps:['a) 2√5;  b) 3√5;  c) 6√2;  d) 5√5.'],answer:'a) 2√5;  b) 3√5;  c) 6√2;  d) 5√5.'},
      {level:'basic',prompt:'Unesi činilac pod znak korena: a) 3√7;  b) 6√2;  c) −5√3.',hint:'U c) minus OBAVEZNO ostaje ispred korena!',steps:['a) √63;  b) √72;  c) −√75.'],answer:'a) √63;  b) √72;  c) −√75.'},
      {level:'medium',prompt:'Uprosti izraz: √32 + √50 − √98.',hint:'Sva tri korena svode se na √2!',steps:['4√2 + 5√2 − 7√2 = 2√2.'],answer:'2√2.'},
      {level:'medium',prompt:'Uprosti izraz: 3√12 − 2√27 + √48 − √3.',hint:'√12 = 2√3, √27 = 3√3, √48 = 4√3.',steps:['6√3 − 6√3 + 4√3 − √3 = 3√3.'],answer:'3√3.'},
      {level:'advanced',prompt:'Uprosti izraz sa dve vrste korena: √20 − √24 + √45 + √54 − 5√5.',hint:'Grupiši posebno korene sa √5 i posebno korene sa √6!',steps:['(2√5 + 3√5 − 5√5) + (−2√6 + 3√6) = 0 + √6 = √6.'],answer:'√6.'},
      {level:'advanced',prompt:'Izračunaj vrednost izraza: √5 · (√20 + √45) − √2 · (√50 − √32).',hint:'Prvo uprosti korene u zagradama!',steps:['√5 · (2√5 + 3√5) − √2 · (5√2 − 4√2) = √5 · 5√5 − √2 · √2 = 25 − 2 = 23.'],answer:'23.'}
    ]
  },

  'g7-racionalisanje-izrazi':{
    richMode:true,
    svg:SVGS['g7-racionalisanje-izrazi'],
    summary:'Racionalisanje imenioca jeste postupak kojim uklanjamo kvadratni koren iz imenioca razlomka proširivanjem razlomka tim istim korenom: a / √b = (a√b) / b!',
    realLife:'U fizici, građevinarstvu i matematici lakše je i tačnije računati sa √2 / 2 ≈ 0,707 nego deliti brojem 1,414213… — zato se koren uvek prebacuje iz imenioca u brojilac!',
    goals:[
      'Da racionališeš imenilac razlomka oblika a / √b i a / (c√b)',
      'Da posle racionalisanja skratiš razlomak i uprostiš korene u imeniocu pre proširivanja',
      'Da rešavaš složenije izraze koji spajaju racionalisanje, delimično korenovanje i sabiranje sličnih korena'
    ],
    keyIdea:'Pošto je √b · √b = b (koren nestaje!), dovoljno je da i brojilac i imenilac pomnožiš sa √b: vrednost razlomka ostaje ista, a imenilac postaje čist racionalan broj b!',
    formula:'a / √b = (a√b) / b (b > 0)   |   a / (c√b) = (a√b) / (c · b) (b > 0, c ≠ 0)   |   √b · √b = b',
    keyFacts:[
      'Osnovno pravilo: 1 / √2 = √2 / 2;   1 / √3 = √3 / 3;   6 / √3 = (6√3)/3 = 2√3.',
      'Kada u imeniocu stoji npr. 2√5, proširi SAMO sa √5 (NE moraš sa 2√5!): 10 / (2√5) = (10√5)/(2·5) = √5!',
      'Ako imenilac može prvo da se uprosti (npr. √8 = 2√2), prvo izvuci ispred korena pa tek onda racionališi sa √2!',
      'Na kraju UVEK skrati spoljašnji koeficijent u brojiocu sa imeniocem — NIKAD ne skraćuj broj ISPOD korena sa brojem ISPRED korena!'
    ],
    visualTitle:'Četiri koraka za savršeno racionalisanje',
    visualLead:'Ukloni koren iz imenioca i skrati:',
    cases:[
      {label:'Osnovni tip a / √b',rule:'Pomnoži gore i dole sa √b, pa skrati a i b.',example:'12 / √6 = (12√6) / 6 = 2√6'},
      {label:'Koeficijent u imeniocu',rule:'Proširi samo sa korenom √b (ne sa celim imeniocem!).',example:'15 / (2√5) = (15√5) / (2·5) = (3√5) / 2'},
      {label:'Složeni koren dole',rule:'Prvo izvuci ispred korena, pa proširi manjim korenom!',example:'4 / √8 = 4 / (2√2) = 2 / √2 = √2'},
      {label:'Zbir sa racionalisanjem',rule:'Prvo racionališi razlomke, pa saberi slične korene!',example:'6/√3 + √12 = 2√3 + 2√3 = 4√3'}
    ],
    strategy:[
      'Ako u imeniocu ima veliki koren (npr. √12, √18, √20), prvo ga uprosti (2√3, 3√2, 2√5).',
      'Proširi razlomak (pomnoži i brojilac i imenilac) samo korenom iz imenioca.',
      'U imeniocu zameni √b · √b sa b i pomnoži sa eventualnim koeficijentom ispred.',
      'Skrati broj ispred korena u brojiocu sa imeniocem (nikad ne skraćuj broj ispod korena sa celim brojem!).'
    ],
    checkTip:'Brza provera: kad skraćuješ (6√3) / 3, skraćuju se SPOLJAŠNJA 6 i 3 ⇒ 2√3 (broj 3 ispod korena ostaje netaknut!).',
    pitfall:'Velika greška: skraćivanje broja POD korenom sa imeniocem (npr. (√6) / 3 = √2 — NETAČNO! Jer je √6 / 3 ≈ 0,82, a √2 ≈ 1,41)!',
    wrongRight:[
      {wrong:'(√6) / 3 = √2',right:'(√6) / 3 ostaje (√6) / 3 (ne može se skratiti!)',why:'Broj POD korenom i broj VAN korena ne mogu se direktno skraćivati!'},
      {wrong:'6 / (2√3) = 3√3',right:'6 / (2√3) = 3 / √3 = (3√3) / 3 = √3',why:'Skraćivanjem 6 i 2 dobija se 3 / √3 (koren je još u imeniocu!), pa tek racionalisanjem dobijamo √3!'}
    ],
    quickChecks:[
      {q:'Racionališi imenilac: 10 / √5.',a:'(10√5) / 5 = 2√5.'},
      {q:'Racionališi imenilac: 6 / √12.',a:'√12 = 2√3 ⇒ 6 / (2√3) = 3 / √3 = √3.'}
    ],
    remember:'Proširi sa √b → dole dobijaš b → skrati samo spoljašnje brojeve (nikad broj ispod korena)!',
    examples:[
      {
        title:'Osnovno racionalisanje imenioca (Osnovni)',
        statement:'Racionališi imenilac: a) 1 / √5;  b) 8 / √2;  c) 9 / (2√3).',
        steps:[
          'a) (1 · √5) / (√5 · √5) = √5 / 5.',
          'b) (8 · √2) / (√2 · √2) = (8√2) / 2 = 4√2.',
          'c) Proširujemo sa √3: (9√3) / (2 · 3) = (9√3) / 6 = (3√3) / 2.'
        ],
        answer:'a) √5 / 5;  b) 4√2;  c) (3√3) / 2.'
      },
      {
        title:'Uprošćavanje pa racionalisanje (Srednji)',
        statement:'Racionališi imenilac i skrati: a) 12 / √18;  b) √5 / √20.',
        steps:[
          'a) √18 = 3√2 ⇒ 12 / (3√2) = 4 / √2 = (4√2) / 2 = 2√2.',
          'b) Prvo spojimo pod jedan koren i skratimo: √(5/20) = √(1/4) = 1/2 (racionalisanje nije ni bilo potrebno!).'
        ],
        answer:'a) 2√2;  b) 1/2.'
      },
      {
        title:'Izraz sa racionalisanjem i sličnim korenima (Napredni)',
        statement:'Izračunaj i uprosti: 10 / √2 + √50 − 6 / √8.',
        steps:[
          '10 / √2 = (10√2) / 2 = 5√2.',
          '√50 = 5√2.',
          '6 / √8 = 6 / (2√2) = 3 / √2 = (3√2) / 2 = 1,5√2.',
          'Ukupno: 5√2 + 5√2 − (3/2)√2 = (20/2 − 3/2)√2 = (17√2) / 2 (= 8,5√2).'
        ],
        answer:'(17√2) / 2 (ili 8,5√2).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Racionališi imenilac: a) 1 / √7;  b) 14 / √7;  c) 12 / √3.',hint:'Pomnoži brojilac i imenilac istim korenom pa skrati!',steps:['a) √7 / 7.','b) (14√7)/7 = 2√7.','c) (12√3)/3 = 4√3.'],answer:'a) √7 / 7;  b) 2√7;  c) 4√3.'},
      {level:'basic',prompt:'Racionališi imenilac: a) 15 / (3√5);  b) 4 / (3√2).',hint:'U a) prvo skrati 15 i 3, pa racionališi!',steps:['a) 5 / √5 = (5√5)/5 = √5.','b) (4√2)/(3·2) = (2√2)/3.'],answer:'a) √5;  b) (2√2) / 3.'},
      {level:'medium',prompt:'Uprosti koren u imeniocu pa racionališi: a) 10 / √50;  b) 18 / √27.',hint:'√50 = 5√2;  √27 = 3√3.',steps:['a) 10 / (5√2) = 2 / √2 = √2.','b) 18 / (3√3) = 6 / √3 = 2√3.'],answer:'a) √2;  b) 2√3.'},
      {level:'medium',prompt:'Izračunaj i uprosti: 6 / √3 + √27 − 12 / √3.',hint:'Racionališi oba razlomka i izvuci iz √27 = 3√3.',steps:['2√3 + 3√3 − 4√3 = √3.'],answer:'√3.'},
      {level:'advanced',prompt:'Izračunaj vrednost izraza: (√12 + 6 / √3) · √3.',hint:'Racionališi 6/√3 = 2√3 i uprosti √12 = 2√3, pa pomnoži sa √3!',steps:['(2√3 + 2√3) · √3 = 4√3 · √3 = 4 · 3 = 12.'],answer:'12.'},
      {level:'advanced',prompt:'Izračunaj: 8 / √2 + √32 − 16 / √8 − 4√2.',hint:'Svi članovi svode se na √2!',steps:['8/√2 = 4√2;  √32 = 4√2;  16/√8 = 16/(2√2) = 8/√2 = 4√2.','4√2 + 4√2 − 4√2 − 4√2 = 0.'],answer:'0.'}
    ]
  },

  'g7-jednacine-koren':{
    richMode:true,
    svg:SVGS['g7-jednacine-koren'],
    summary:'Jednačina x² = a za a > 0 ima DVA suprotna rešenja (x₁ = √a i x₂ = −√a), za a = 0 jedno (x = 0), a za a < 0 nema rešenja u R. Kod jednačine √x = a mora biti a ≥ 0 i tada je x = a²!',
    realLife:'Ako kvadratna bašta ima površinu 50 m², jednačina a² = 50 daje a = ±√50 = ±5√2 — u geometriji biramo samo pozitivno rešenje a = 5√2 m ≈ 7,07 m!',
    goals:[
      'Da nepogrešivo rešavaš jednačine oblika x² = a, (x − p)² = a i k · x² + b = c u skupu R',
      'Da nikada ne zaboraviš negativno rešenje jednačine x² = a (za a > 0)',
      'Da rešavaš osnovne jednačine sa korenom √x = a i √(x + p) = a uz proveru uslova a ≥ 0'
    ],
    keyIdea:'Kod x² = 9 OBA broja (+3 i −3) daju kvadrat 9 ⇒ S = {−3, 3}! Ali kod √x = −3 jednačina NEMA rešenja (S = ∅) jer kvadratni koren nikad ne može biti negativan!',
    formula:'x² = a (a > 0) ⇒ x = ±√a   |   x² = a (a < 0) ⇒ S = ∅   |   √x = a (a ≥ 0) ⇒ x = a²',
    keyFacts:[
      'Zapamti ključnu razliku: √16 = 4 (jedno pozitivno rešenje), ali jednačina x² = 16 ima DVA rešenja: x₁ = 4, x₂ = −4!',
      'Kod složenije jednačine 3 · x² − 12 = 15 prvo odvoji x² (3x² = 27 ⇒ x² = 9), pa tek onda korenuj (x = ±3)!',
      'Kod (x − 2)² = 25 dobijamo DVA slučaja: x − 2 = 5 (⇒ x₁ = 7) i x − 2 = −5 (⇒ x₂ = −3)!',
      'Kod √(x + 4) = 5 prvo proveri da je desna strana ≥ 0, pa kvadriraj obe strane: x + 4 = 25 ⇒ x = 21!'
    ],
    visualTitle:'Četiri tipa jednačina sa kvadratom i korenom',
    visualLead:'Prvo odvoji kvadrat ili koren, pa proveri znak desne strane:',
    cases:[
      {label:'x² = a (a > 0)',rule:'Uvek DVA suprotna rešenja (+√a i −√a)!',example:'x² = 18 ⇒ x₁ = 3√2,  x₂ = −3√2'},
      {label:'x² = a (a < 0)',rule:'Kvadrat ne može biti negativan → prazan skup!',example:'x² + 9 = 0 ⇒ x² = −9 ⇒ S = ∅'},
      {label:'(x + p)² = a',rule:'Razdvoji na DVA slučaja (+√a i −√a)!',example:'(x − 1)² = 16 ⇒ x − 1 = ±4 ⇒ x ∈ {−3, 5}'},
      {label:'√(x + p) = a (a ≥ 0)',rule:'Kvadriraj obe strane (samo ako je a ≥ 0) i proveri!',example:'√(x − 3) = 4 ⇒ x − 3 = 16 ⇒ x = 19'}
    ],
    strategy:[
      'Prvo odvoji ceo kvadrat (x² ili (x + p)²) odnosno ceo koren (√x ili √(x + p)) na levoj strani.',
      'Pogledaj znak broja a na desnoj strani: ako je a < 0, ODMAH napiši S = ∅ (nema rešenja u R)!',
      'Za x² = a (a > 0) obavezno zapiši OBA rešenja x₁ = +√a i x₂ = −√a (uprosti koren ako može!).',
      'Za √(x + p) = a (a ≥ 0) kvadriraj obe strane, reši po x i uvek uradi brzu proveru u početnoj jednačini!'
    ],
    checkTip:'Za jednačinu (x − 3)² = 16 česta je zamka napisati samo x − 3 = 4 ⇒ x = 7. Provera za x = −1: (−1 − 3)² = (−4)² = 16 ✓ — uvek postoje DVA rešenja!',
    pitfall:'Dve najveće zamke: (1) pisanje samo pozitivnog rešenja kod x² = 25, (2) kvadriranje jednačine √x = −4 da se dobije x = 16 (ali √16 = +4 ≠ −4 ⇒ tačno je S = ∅)!',
    wrongRight:[
      {wrong:'x² = 25 ⇒ x = 5',right:'x² = 25 ⇒ x₁ = 5,  x₂ = −5  (S = {−5, 5})',why:'I (−5)² = 25 i 5² = 25 — jednačina x² = a za a > 0 UVEK ima dva rešenja!'},
      {wrong:'√x = −4 ⇒ x = (−4)² = 16',right:'√x = −4 ⇒ S = ∅ (nema rešenja!)',why:'Kvadratni koren je UVEK nenegativan (≥ 0), pa nikad ne može biti jednak −4!'}
    ],
    quickChecks:[
      {q:'Reši u R: 2 · x² − 50 = 0.',a:'x² = 25 ⇒ x₁ = 5, x₂ = −5.'},
      {q:'Reši u R: √(x + 5) = −2.',a:'Nema rešenja (S = ∅), jer √(x + 5) ≥ 0 ne može biti −2!'}
    ],
    remember:'x² = a (a > 0) → DVA rešenja (±√a); x² < 0 ili √x < 0 → NEMA REŠENJA (S = ∅)!',
    examples:[
      {
        title:'Jednačine oblika k · x² + b = c (Osnovni)',
        statement:'Reši u skupu R jednačine: a) 4 · x² − 9 = 0;  b) 2 · x² + 14 = 6.',
        steps:[
          'a) 4 · x² = 9 ⇒ x² = 9/4 ⇒ x₁ = +3/2,  x₂ = −3/2 (tj. ±1,5).',
          'b) 2 · x² = 6 − 14 = −8 ⇒ x² = −4.',
          'Pošto je x² ≥ 0 za svaki realan broj x, jednačina b) nema rešenja: S = ∅.'
        ],
        answer:'a) x ∈ {−3/2, 3/2};  b) S = ∅.'
      },
      {
        title:'Jednačina sa kvadratom zagrade (Srednji)',
        statement:'Reši u skupu R jednačinu i proveri oba rešenja: (x + 3)² − 1 = 35.',
        steps:[
          'Odvojimo kvadrat: (x + 3)² = 35 + 1 = 36.',
          'Dva slučaja: x + 3 = 6 ili x + 3 = −6.',
          'x₁ = 6 − 3 = 3;   x₂ = −6 − 3 = −9.',
          'Provera: (3 + 3)² − 1 = 35 ✓;  (−9 + 3)² − 1 = (−6)² − 1 = 35 ✓.'
        ],
        answer:'x₁ = 3,  x₂ = −9  (S = {−9, 3}).'
      },
      {
        title:'Jednačine sa kvadratnim korenom (Napredni)',
        statement:'Reši u skupu R jednačine: a) 3 · √(2 · x − 1) = 15;  b) √(x + 7) + 4 = 2.',
        steps:[
          'a) Prvo odvojimo koren: √(2 · x − 1) = 15 : 3 = 5 (≥ 0 ✓).',
          'a) Kvadriramo obe strane: 2 · x − 1 = 25 ⇒ 2 · x = 26 ⇒ x = 13. Provera: 3 · √25 = 15 ✓.',
          'b) Odvojimo koren: √(x + 7) = 2 − 4 = −2. Pošto koren ne može biti negativan, S = ∅!'
        ],
        answer:'a) x = 13;  b) S = ∅ (nema rešenja).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Reši u R: a) x² = 121;  b) x² = 12;  c) x² + 5 = 0.',hint:'U b) uprosti √12 = 2√3 i ne zaboravi minus!',steps:['a) x ∈ {−11, 11}.','b) x = ±√12 = ±2√3.','c) x² = −5 ⇒ S = ∅.'],answer:'a) ±11;  b) ±2√3;  c) S = ∅.'},
      {level:'basic',prompt:'Reši u R: a) √x = 9;  b) √x = 0,4;  c) √x = −5.',hint:'Proveri da li je desna strana ≥ 0 pre kvadriranja!',steps:['a) x = 81.','b) x = 0,16.','c) S = ∅ (koren ne može biti negativan).'],answer:'a) x = 81;  b) x = 0,16;  c) S = ∅.'},
      {level:'medium',prompt:'Reši u R: a) 3 · x² − 27 = 0;  b) 5 · x² − 1 = 19.',hint:'Prvo odvoji x², pa uzmi oba rešenja (+ i −)!',steps:['a) x² = 9 ⇒ x ∈ {−3, 3}.','b) 5x² = 20 ⇒ x² = 4 ⇒ x ∈ {−2, 2}.'],answer:'a) x ∈ {−3, 3};  b) x ∈ {−2, 2}.'},
      {level:'medium',prompt:'Reši u R: (x − 4)² = 49.',hint:'Razdvoji na x − 4 = 7 i x − 4 = −7!',steps:['x − 4 = 7 ⇒ x₁ = 11.','x − 4 = −7 ⇒ x₂ = −3.'],answer:'x ∈ {−3, 11}.'},
      {level:'advanced',prompt:'Reši u R jednačinu i proveri rešenje: 2 · √(3 · x + 4) − 3 = 7.',hint:'Odvoji √(3 · x + 4) = 5, pa kvadriraj obe strane!',steps:['2 · √(3x + 4) = 10 ⇒ √(3x + 4) = 5.','3x + 4 = 25 ⇒ 3x = 21 ⇒ x = 7. Provera: 2·√25 − 3 = 7 ✓.'],answer:'x = 7.'},
      {level:'advanced',prompt:'Površina kvadratnog igrališta iznosi 162 m². Izračunaj dužinu stranice a i obim igrališta (u uprošćenom obliku sa korenom).',hint:'a² = 162 ⇒ a = √162 = √(81 · 2) (uzimamo a > 0!).',steps:['a = √162 = 9√2 m (stranica je pozitivna!).','Obim: O = 4 · a = 4 · 9√2 = 36√2 m.'],answer:'a = 9√2 m,  O = 36√2 m.'}
    ]
  }
});

const items=[
  ['g7-kvadrat-broja',null,L('Kvadrat racionalnog broja i osobine kvadrata','Квадрат рационалног броја и особине квадрата')],
  ['g7-kvadratni-koren',null,L('Kvadratni koren racionalnog broja','Квадратни корен рационалног броја')],
  ['g7-iracionalni-realni',null,L('Iracionalni brojevi i skup realnih brojeva (R)','Ирационални бројеви и скуп реалних бројева (R)')],
  ['g7-priblizne-vrednosti',null,L('Približne vrednosti kvadratnog korena i brojevna prava','Приближне вредности квадратног корена и бројевна права')],
  ['g7-mnozenje-deljenje-korena',null,L('Množenje i deljenje kvadratnih korena','Множење и дељење квадратних корена')],
  ['g7-delimicno-korenovanje',null,L('Delimično korenovanje i sabiranje sličnih korena','Делимично кореновање и сабирање сличних корена')],
  ['g7-racionalisanje-izrazi',null,L('Racionalisanje imenioca i izrazi sa korenima','Рационалисање имениоца и изрази са коренима')],
  ['g7-jednacine-koren',null,L('Jednačine oblika x² = a i √x = a u skupu R','Једначине облика x² = a и √x = a у скупу R')],
  ['g7-test-realni',null,L('Završni test — Realni brojevi i kvadratni koren','Завршни тест — Реални бројеви и квадратни корен'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Realni brojevi i kvadratni koren (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Реални бројеви и квадратни корен (Група А и Група Б · 100 поена · А4 штампа).')
      : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G7.registerAreaModule('realni-brojevi',{items,lessons});
})();
