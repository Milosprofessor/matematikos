(function(){
const H=window.MatematikONWorkbookHelpers;
const G6=window.MatematikONG6Catalog;
if(!H||!G6)return;
const L=(lat,cyrl)=>[lat,cyrl];
const R=H.register;

/* Pomoćni SVG generatori za 10 lekcija oblasti Celi brojevi — prilagođeni Svetloj, Tamnoj temi i PNG/PPTX izvozu */
function svgBase(inner,aria){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-label="${aria}"><rect width="480" height="300" rx="18" fill="var(--ppt-svg-bg)"/><rect x="14" y="14" width="452" height="272" rx="14" fill="var(--ppt-svg-card)" stroke="#c7bdf2" stroke-width="1.5"/>${inner}</svg>`;
}

function numberLineSvg(min,max,highlights,arrows,caption){
  const x0=44,x1=436,y=170,span=max-min;
  const px=v=>Math.round(x0+((v-min)/span)*(x1-x0));
  let ticks='';
  for(let v=min;v<=max;v++){
    const x=px(v);
    const isZero=v===0;
    ticks+=`<line x1="${x}" y1="${isZero?y-14:y-8}" x2="${x}" y2="${isZero?y+14:y+8}" stroke="${isZero?'#5528c9':'var(--ppt-svg-ink)'}" stroke-width="${isZero?3:1.8}"/>`;
    ticks+=`<text x="${x}" y="${y+32}" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="${isZero?800:700}" fill="${v<0?'#e11d48':isZero?'#5528c9':'#059669'}">${v<0?'−'+Math.abs(v):v}</text>`;
  }
  const dots=(highlights||[]).map(h=>{
    const x=px(h.v);
    return `<circle cx="${x}" cy="${y}" r="8" fill="${h.c||'#5528c9'}" stroke="#fff" stroke-width="2.5"/>`+
      (h.lbl?`<text x="${x}" y="${y-22}" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="${h.c||'#5528c9'}">${h.lbl}</text>`:'');
  }).join('');
  const arcs=(arrows||[]).map(a=>{
    const sx=px(a.from),ex=px(a.to),mx=Math.round((sx+ex)/2),cy=a.y||92;
    const col=a.c||'#5528c9';
    return `<path d="M ${sx} ${y-10} Q ${mx} ${cy} ${ex} ${y-10}" fill="none" stroke="${col}" stroke-width="3.2" stroke-linecap="round"/><circle cx="${ex}" cy="${y-10}" r="4.5" fill="${col}"/><text x="${mx}" y="${cy-4}" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="${col}">${a.lbl}</text>`;
  }).join('');
  const axis=`<line x1="26" y1="${y}" x2="454" y2="${y}" stroke="var(--ppt-svg-ink)" stroke-width="2.6"/><polygon points="458,${y} 446,${y-6} 446,${y+6}" fill="var(--ppt-svg-ink)"/><polygon points="22,${y} 34,${y-6} 34,${y+6}" fill="var(--ppt-svg-ink)"/>`;
  const cap=caption?`<text x="240" y="256" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="700" fill="var(--ppt-svg-muted)">${caption}</text>`:'';
  return svgBase(axis+ticks+arcs+dots+cap,caption||'Brojevna prava');
}

function signTableSvg(op,titleText){
  const rows=[
    ['(+)',op,'(+)','= (+)','#059669'],
    ['(−)',op,'(−)','= (+)','#059669'],
    ['(+)',op,'(−)','= (−)','#e11d48'],
    ['(−)',op,'(+)','= (−)','#e11d48']
  ];
  const body=rows.map((r,i)=>{
    const y=84+i*44;
    return `<rect x="44" y="${y}" width="392" height="36" rx="10" fill="${r[4]==='#059669'?'rgba(5,150,105,0.12)':'rgba(225,29,72,0.12)'}" stroke="${r[4]}" stroke-opacity="0.45"/><text x="240" y="${y+24}" text-anchor="middle" font-family="Manrope,sans-serif" font-size="18" font-weight="800" fill="${r[4]}">${r[0]}  ${r[1]}  ${r[2]}   ${r[3]}</text>`;
  }).join('');
  return svgBase(`<text x="240" y="54" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">${titleText}</text>${body}`,titleText);
}

const SVGS={
  'g6-skup-celih':s=>numberLineSvg(-5,5,[{v:-4,c:'#e11d48',lbl:'Z⁻'},{v:0,c:'#5528c9',lbl:'0'},{v:3,c:'#059669',lbl:'Z⁺'}],[],s==='latn'?'Negativni brojevi (levo) · 0 · Pozitivni brojevi (desno)':'Негативни бројеви (лево) · 0 · Позитивни бројеви (десно)'),
  'g6-suprotni-apsolutna':s=>numberLineSvg(-5,5,[{v:-4,c:'#e11d48',lbl:'−4'},{v:0,c:'#5528c9',lbl:'O(0)'},{v:4,c:'#059669',lbl:'+4'}],[{from:0,to:-4,c:'#e11d48',lbl:'|−4| = 4',y:88},{from:0,to:4,c:'#059669',lbl:'|+4| = 4',y:88}],s==='latn'?'Suprotni brojevi su na istom rastojanju od nule':'Супротни бројеви су на истом растојању од нуле'),
  'g6-uporedjivanje-celih':s=>numberLineSvg(-6,4,[{v:-5,c:'#e11d48',lbl:'−5'},{v:-2,c:'#f59e0b',lbl:'−2'},{v:3,c:'#059669',lbl:'+3'}],[{from:-5,to:-2,c:'#5528c9',lbl:'−5 &lt; −2 &lt; 3',y:86}],s==='latn'?'Desnije na brojevnoj pravoj = veći broj':'Десније на бројевној правој = већи број'),
  'g6-sabiranje-celih':s=>numberLineSvg(-6,5,[{v:-4,c:'#e11d48',lbl:'start −4'},{v:2,c:'#059669',lbl:'zbir +2'}],[{from:-4,to:2,c:'#5528c9',lbl:'+ (+6) → 6 udesno',y:84}],s==='latn'?'(−4) + (+6) = +2':'(−4) + (+6) = +2'),
  'g6-oduzimanje-celih':s=>numberLineSvg(-5,5,[{v:-3,c:'#e11d48',lbl:'A(−3)'},{v:4,c:'#059669',lbl:'B(+4)'}],[{from:-3,to:4,c:'#5528c9',lbl:'d(A,B) = |4 − (−3)| = 7',y:86}],s==='latn'?'Oduzeti b znači dodati suprotan broj (−b)':'Одузети b значи додати супротан број (−b)'),
  'g6-zagrade-celi':s=>svgBase(`
    <text x="240" y="54" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Oslobađanje od zagrada':'Ослобађање од заграда'}</text>
    <rect x="26" y="78" width="428" height="82" rx="14" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="1.5"/>
    <text x="240" y="108" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">${s==='latn'?'PLUS ispred zagrade — znaci OSTAJU ISTI':'ПЛУС испред заграде — знаци ОСТАЈУ ИСТИ'}</text>
    <text x="240" y="140" text-anchor="middle" font-family="Manrope,sans-serif" font-size="18.5" font-weight="800" fill="var(--ppt-svg-ink)">a + (b − c) = a + b − c</text>
    <rect x="26" y="178" width="428" height="82" rx="14" fill="rgba(225,29,72,0.12)" stroke="#e11d48" stroke-width="1.5"/>
    <text x="240" y="208" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">${s==='latn'?'MINUS ispred zagrade — SVAKI znak se MENJA':'МИНУС испред заграде — СВАКИ знак се МЕЊА'}</text>
    <text x="240" y="240" text-anchor="middle" font-family="Manrope,sans-serif" font-size="18.5" font-weight="800" fill="var(--ppt-svg-ink)">a − (b − c) = a − b + c</text>
  `,'Oslobađanje zagrada'),
  'g6-mnozenje-celih':s=>signTableSvg('·',s==='latn'?'Pravilo znakova pri množenju':'Правило знакова при множењу'),
  'g6-deljenje-celih':s=>signTableSvg(':',s==='latn'?'Pravilo znakova pri deljenju (b ≠ 0)':'Правило знакова при дељењу (b ≠ 0)'),
  'g6-izrazi-celi':s=>svgBase(`
    <text x="240" y="52" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Redosled računskih operacija u Z':'Редослед рачунских операција у Z'}</text>
    <rect x="30" y="72" width="420" height="44" rx="11" fill="rgba(85,40,201,0.14)" stroke="#5528c9"/><text x="240" y="100" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">1. ${s==='latn'?'Zagrade ( ) pa [ ] i apsolutne vrednosti | |':'Заграде ( ) па [ ] и апсолутне вредности | |'}</text>
    <rect x="30" y="128" width="420" height="44" rx="11" fill="rgba(14,165,233,0.14)" stroke="#0284c7"/><text x="240" y="156" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0284c7">2. ${s==='latn'?'Stepeni: (−3)² = +9, ali −3² = −9':'Степени: (−3)² = +9, али −3² = −9'}</text>
    <rect x="30" y="184" width="420" height="44" rx="11" fill="rgba(5,150,105,0.14)" stroke="#059669"/><text x="240" y="212" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">3. ${s==='latn'?'Množenje i deljenje (sleva nadesno)':'Множење и дељење (слева надесно)'}</text>
    <rect x="30" y="236" width="420" height="38" rx="11" fill="rgba(217,119,6,0.14)" stroke="#d97706"/><text x="240" y="260" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#b45309">4. ${s==='latn'?'Sabiranje i oduzimanje (sleva nadesno)':'Сабирање и одузимање (слева надесно)'}</text>
  `,'Redosled operacija'),
  'g6-jednacine-celi':s=>svgBase(`
    <text x="240" y="52" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Zlatno pravilo nejednačina u Z':'Златно правило неједначина у Z'}</text>
    <rect x="24" y="76" width="432" height="84" rx="14" fill="rgba(5,150,105,0.12)" stroke="#059669"/>
    <text x="240" y="106" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'Sabiranje/oduzimanje ili deljenje POZITIVNIM brojem':'Сабирање/одузимање или дељење ПОЗИТИВНИМ бројем'}</text>
    <text x="240" y="140" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">2x &lt; −8  ⇒  x &lt; −4  (${s==='latn'?'smer isti':'смер исти'})</text>
    <rect x="24" y="178" width="432" height="84" rx="14" fill="rgba(225,29,72,0.12)" stroke="#e11d48"/>
    <text x="240" y="208" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'Množenje ili deljenje NEGATIVNIM brojem MENJA SMER!':'Множење или дељење НЕГАТИВНИМ бројем МЕЊА СМЕР!'}</text>
    <text x="240" y="242" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">−2x &lt; 8  ⇒  x &gt; −4  (${s==='latn'?'smer se okreće!':'смер се окреће!'})</text>
  `,'Pravilo nejednačina')
};

/* Registracija 10 opširnih 9-slajdnih lekcija oblasti Celi brojevi */
R({
  'g6-skup-celih':{
    richMode:true,
    svg:SVGS['g6-skup-celih'],
    summary:'Skup celih brojeva Z proširuje prirodne brojeve nulom i negativnim celim brojevima, čime svako oduzimanje dobija rešenje.',
    realLife:'Zimi termometar pokazuje −7 °C, podzemna garaža ima spratove −1 i −2, a Mrtvo more leži na −430 m ispod nivoa mora. Sve su to celi brojevi u praksi!',
    goals:[
      'Da razlikuješ pozitivne cele brojeve (Z⁺), nulu (0) i negativne cele brojeve (Z⁻)',
      'Da precizno ucrtavaš cele brojeve na brojevnoj pravoj i čitaš koordinate tačaka',
      'Da pravilno koristiš oznake pripadnosti (∈, ∉) i podskupa (N ⊂ N₀ ⊂ Z)'
    ],
    keyIdea:'Skup celih brojeva Z sastoji se od pozitivnih celih brojeva, nule i negativnih celih brojeva. Nula nije ni pozitivan ni negativan broj!',
    formula:'Z = {…, −3, −2, −1, 0, 1, 2, 3, …}   |   N ⊂ N₀ ⊂ Z',
    keyFacts:[
      'Z = Z⁻ ∪ {0} ∪ Z⁺ — tri međusobno odvojena dela skupa celih brojeva.',
      'Skup Z nema ni najmanji ni najveći element — beskonačan je u oba smera.',
      'Svaki prirodan broj jeste ceo broj (N ⊂ Z), ali negativni brojevi nisu prirodni.',
      'Na brojevnoj pravoj pozitivan smer je udesno (strelica), a negativni brojevi su levo od nule.'
    ],
    visualTitle:'Tri dela skupa celih brojeva i primeri',
    visualLead:'Svaki ceo broj pripada tačno jednom od tri dela skupa Z:',
    cases:[
      {label:'Pozitivni celi brojevi (Z⁺ = N)',rule:'Nalaze se desno od nule; znak + se obično izostavlja.',example:'+1, +5, 12, 100 ∈ Z⁺'},
      {label:'Nula ({0})',rule:'Koordinatni početak O(0); deli pozitivne od negativnih brojeva.',example:'0 ∈ Z,  0 ∉ Z⁺,  0 ∉ Z⁻'},
      {label:'Negativni celi brojevi (Z⁻)',rule:'Nalaze se levo od nule; znak − je obavezan.',example:'−1, −4, −15, −200 ∈ Z⁻'},
      {label:'Nenegativni (Z₀⁺) i nepozitivni (Z₀⁻)',rule:'Uključuju i nulu zajedno sa pozitivnim, odnosno negativnim brojevima.',example:'0 ∈ Z₀⁺  i  0 ∈ Z₀⁻'}
    ],
    strategy:[
      'Za crtanje brojevne prave nacrtaj pravu sa strelicom na desnom kraju i označi koordinatni početak O(0).',
      'Izaberi pogodnu jediničnu duž (npr. 1 cm ili 2 kvadratića) i nanosi je jednako udesno (+) i ulevo (−).',
      'Za svaku tačku A(a) zapamti: broj a u zagradi je njena koordinata na brojevnoj pravoj.',
      'Za skupove Z, N, N₀ proveri znak broja i da li je broj ceo (razlomci poput −1/2 i 2,5 nisu u Z!).'
    ],
    checkTip:'Proveri da li su podeoci na brojevnoj pravoj jednaki i da negativni brojevi idu od nule ulevo: −1, −2, −3… (nikad obrnutim redom!).',
    pitfall:'Mnogi učenici pišu da je 0 pozitivan broj ili da je −1/2 ceo broj. Nula nije ni pozitivna ni negativna, a decimalni i razlomljeni brojevi (osim prividnih poput −6/2 = −3) ne pripadaju skupu Z.',
    wrongRight:[
      {wrong:'0 ∈ Z⁺  (0 je pozitivan broj)',right:'0 ∈ Z, ali 0 ∉ Z⁺ i 0 ∉ Z⁻',why:'Nula je granica između pozitivnih i negativnih brojeva — nema predznak.'},
      {wrong:'−2,5 ∈ Z',right:'−2,5 ∉ Z  (−2,5 je racionalan broj)',why:'U skupu Z nalaze se samo celi brojevi bez decimalnog ostatka.'}
    ],
    quickChecks:[
      {q:'Koji je najveći negativan ceo broj?',a:'−1 (nalazi se najbliže nuli sa leve strane).'},
      {q:'Da li broj −12/3 pripada skupu Z?',a:'Da! Jer je −12 : 3 = −4, a −4 jeste ceo broj (−4 ∈ Z).'}
    ],
    remember:'Z = Z⁻ ∪ {0} ∪ Z⁺; skup celih brojeva je beskonačan u oba smera i sadrži sve prirodne brojeve, nulu i njihove suprotne brojeve.',
    examples:[
      {
        title:'Pripadnost skupovima N, N₀, Z⁻ i Z',
        statement:'Iz skupa brojeva {−9; −2,4; 0; 7; −15/3; 1/2; 14} izdvoj one koji pripadaju skupu: a) N;  b) Z⁻;  c) Z.',
        steps:[
          'Prvo uprostimo −15/3 = −5 (ovo jeste ceo negativan broj!). Brojevi −2,4 i 1/2 nisu celi brojevi.',
          'a) Prirodni brojevi (N = Z⁺): 7 i 14.',
          'b) Negativni celi brojevi (Z⁻): −9 i −15/3 (= −5). Nula ne pripada Z⁻!',
          'c) Svi celi brojevi (Z): −9, −15/3, 0, 7 i 14.'
        ],
        answer:'a) {7, 14};  b) {−9, −15/3};  c) {−9, −15/3, 0, 7, 14}.'
      },
      {
        title:'Tačke na brojevnoj pravoj i pomeranje',
        statement:'Na brojevnoj pravoj data je tačka A(−3). Odredi koordinate tačke B koja je za 5 jediničnih duži desno od A, i tačke C koja je za 4 jedinične duži levo od A.',
        steps:[
          'Pomeranje udesno povećava koordinatu: od −3 idemo 5 koraka udesno (−2, −1, 0, 1, 2), pa je B(2).',
          'Pomeranje ulevo smanjuje koordinatu: od −3 idemo 4 koraka ulevo (−4, −5, −6, −7), pa je C(−7).',
          'Provera: između −3 i 2 ima 5 jedinica, a između −7 i −3 ima 4 jedinice.'
        ],
        answer:'B(2) i C(−7).'
      },
      {
        title:'Praktični problem sa temperaturama i spratovima',
        statement:'Ujutru je izmerena temperatura −6 °C. Do podneva je porasla za 9 °C, a uveče je opala za 5 °C. Zapiši celim brojevima temperaturu u podne i uveče.',
        steps:[
          'Početna temperatura je −6 °C.',
          'Porast za 9 °C znači 9 stepeni nagore (udesno na brojevnoj pravoj): od −6 do 0 je 6 stepeni, pa još 3 iznad nule → +3 °C.',
          'Pad za 5 °C od +3 °C: od +3 do 0 je 3 stepena, pa još 2 ispod nule → −2 °C.'
        ],
        answer:'U podne je +3 °C (3 °C), a uveče −2 °C.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Zapiši celim brojem sledeće podatke: a) temperatura od 8 stepeni ispod nule;  b) nadmorska visina od 1.250 m;  c) dug na kartici od 450 dinara;  d) treći podzemni nivo garaže.',hint:'Vrednosti ispod nule, dug i podzemni spratovi pišu se sa znakom minus.',steps:['a) −8 (°C).','b) +1.250 (ili 1.250 m).','c) −450 (dinara).','d) −3.'],answer:'a) −8;  b) +1.250;  c) −450;  d) −3.'},
      {level:'basic',prompt:'Umetni znak ∈ ili ∉ tako da tvrđenja budu tačna: a) −7 ___ N;  b) −7 ___ Z;  c) 0 ___ Z⁻;  d) 0 ___ Z.',hint:'Proveri da li skup sadrži negativne brojeve odnosno nulu.',steps:['a) −7 ∉ N jer prirodni brojevi nisu negativni.','b) −7 ∈ Z jer je −7 negativan ceo broj.','c) 0 ∉ Z⁻ jer nula nije negativna.','d) 0 ∈ Z jer nula pripada skupu celih brojeva.'],answer:'a) ∉;  b) ∈;  c) ∉;  d) ∈.'},
      {level:'medium',prompt:'Nacrtaj u svesci brojevnu pravu (jedinična duž 1 cm) i obeleži tačke A(−4), B(3), C(−1), D(0) i E(5). Koja od tačaka je najbliža nuli, a koja najdalja?',hint:'Prebroj koliko je jediničnih duži svaka tačka udaljena od O(0).',steps:['Udaljenosti od 0 (osim D(0) koja je sama nula): C(−1) je na 1 jed., B(3) na 3 jed., A(−4) na 4 jed., E(5) na 5 jed.','Najbliža tački O(0) među različitim od nule je C(−1) (a tačka D(0) leži na samoj nuli).','Najdalja od nule je tačka E(5) na udaljenosti 5.' ],answer:'D(0) je sama nula (najbliža nenulta je C(−1)), a najdalja od nule je E(5).'},
      {level:'medium',prompt:'Napiši skup svih celih brojeva koji na brojevnoj pravoj leže strogo između −4 i 3. Koliko ih ima?',hint:'„Strogo između“ znači da krajnje brojeve −4 i 3 NE uključujemo.',steps:['Krećemo od prvog celog broja desno od −4, a to je −3, i stajemo na broju 2 (levo od 3).','Skup je S = {−3, −2, −1, 0, 1, 2}.','Prebrojimo elemente: ukupno ih je 6.'],answer:'S = {−3, −2, −1, 0, 1, 2} (ima ih 6).'},
      {level:'advanced',prompt:'Koje tačke na brojevnoj pravoj su udaljene za tačno 6 jediničnih duži od tačke M(−2)?',hint:'Od tačke M(−2) možeš ići 6 jedinica udesno, ali i 6 jedinica ulevo!',steps:['6 jedinica udesno od −2: idemo −1, 0, 1, 2, 3, 4 → dobijamo tačku P(4).','6 jedinica ulevo od −2: idemo −3, −4, −5, −6, −7, −8 → dobijamo tačku Q(−8).','Postoje dve takve tačke: Q(−8) i P(4).'],answer:'Tačke sa koordinatama −8 i 4.'},
      {level:'advanced',prompt:'Podmornica se nalazi na dubini od −180 m. Prvo se spustila za 65 m, a zatim podigla za 110 m. Na kojoj dubini se sada nalazi podmornica?',hint:'Spuštanje ide dublje u minus, a podizanje ide ka nuli (površini).',steps:['Početna dubina je −180 m.','Posle spuštanja za 65 m dubina je −180 − 65 = −245 m.','Posle podizanja za 110 m bliže površini: −245 + 110 = −135 m.'],answer:'Na dubini od −135 m (135 m ispod površine mora).'}
    ]
  },

  'g6-suprotni-apsolutna':{
    richMode:true,
    svg:SVGS['g6-suprotni-apsolutna'],
    summary:'Suprotni brojevi leže simetrično u odnosu na nulu, a apsolutna vrednost meri rastojanje broja od nule na brojevnoj pravoj.',
    realLife:'Ako kreneš 400 m istočno (+400) ili 400 m zapadno (−400) od škole, u oba slučaja prešao si istih 400 m. Upravo to rastojanje bez obzira na smer jeste apsolutna vrednost!',
    goals:[
      'Da odrediš suprotan broj za svaki ceo broj i pojednostaviš zapis −(−a) = a',
      'Da izračunaš apsolutnu vrednost |a| i objasniš zašto je uvek |a| ≥ 0',
      'Da rešiš osnovne jednačine i nejednačine sa apsolutnom vrednošću (|x| = k, |x| < k)'
    ],
    keyIdea:'Brojevi a i −a su suprotni — jednako su udaljeni od nule sa suprotnih strana. Apsolutna vrednost |a| je rastojanje tačke A(a) od nule O(0), zato je uvek nenegativna.',
    formula:'−(−a) = a   |   |a| = a (a ≥ 0),  |a| = −a (a < 0)   |   |−a| = |a|',
    keyFacts:[
      'Suprotan broj od 0 je sama 0 (jedini broj jednak svom suprotnom broju).',
      'Zbir dva suprotna broja uvek je nula: a + (−a) = 0.',
      'Apsolutna vrednost nikada ne može biti negativna: |a| ≥ 0 za svako a ∈ Z.',
      'Jednačina |x| = k za k > 0 ima DVA rešenja (x = k i x = −k), za k = 0 jedno (x = 0), a za k < 0 NEMA rešenja!'
    ],
    visualTitle:'Svi slučajevi apsolutne vrednosti i suprotnog broja',
    visualLead:'Pažljivo razlikuj znak suprotnog broja (−a) od apsolutne vrednosti (|a|):',
    cases:[
      {label:'Pozitivan broj (a > 0)',rule:'Suprotan broj je negativan, a apsolutna vrednost je sam taj broj.',example:'Suprotan od 7 je −7;  |7| = 7'},
      {label:'Negativan broj (a < 0)',rule:'Suprotan broj je pozitivan (−(−a) = a), i apsolutna vrednost je pozitivna!',example:'−(−7) = +7;  |−7| = 7'},
      {label:'Jednačina |x| = k (k > 0)',rule:'Postoje dva broja na rastojanju k od nule.',example:'|x| = 5  ⇒  x = 5  ili  x = −5'},
      {label:'Jednačina |x| = −3',rule:'Rastojanje ne može biti negativno — prazan skup rešenja.',example:'|x| = −3  ⇒  x ∈ ∅ (nema rešenja)'}
    ],
    strategy:[
      'Kada vidiš dvostruki minus −(−a), zameni ga sa +a (suprotan od suprotnog je početni broj).',
      'Kod izraza sa |…| prvo izračunaj vrednost unutar uspravnih crta, a zatim uzmi njenu nenegativnu vrednost.',
      'Pazi na minus ISPRED apsolutne vrednosti: −|−6| = −(6) = −6! Minus ispred crta ostaje!',
      'Kod jednačine |x| = k uvek najpre proveri znak broja k (pozitivan, nula ili negativan).'
    ],
    checkTip:'Zapamti: uspravne crte | | „brišu“ samo minus UNUTAR sebe, nikada minus koji stoji ISPRED njih!',
    pitfall:'Najčešća greška na kontrolnom je pisanje −|−5| = +5. Tačno je: najpre |−5| = 5, a minus ispred ostaje, pa je −|−5| = −5!',
    wrongRight:[
      {wrong:'−|−8| = +8',right:'−|−8| = −8',why:'Prvo se računa |−8| = 8, a znak minus ispred apsolutne vrednosti ostaje.'},
      {wrong:'|x| = 4 ⇒ x = 4 (samo jedno rešenje)',right:'|x| = 4 ⇒ x ∈ {−4, 4}',why:'I −4 i +4 su na rastojanju 4 od nule — nikad ne zaboravi negativno rešenje!'}
    ],
    quickChecks:[
      {q:'Koliko je −(−(−9))?',a:'−9 (tri minusa: prva dva daju +, ostaje jedan minus).'},
      {q:'Koliko rešenja u skupu Z ima jednačina |x| = −2?',a:'Nijedno (∅), jer apsolutna vrednost nikada ne može biti negativna.'}
    ],
    remember:'Apsolutna vrednost je rastojanje od nule (|a| ≥ 0), a |x| = k za k > 0 uvek ima dva suprotna rešenja: −k i +k.',
    examples:[
      {
        title:'Izračunavanje izraza sa apsolutnom vrednošću',
        statement:'Izračunaj vrednost izraza: A = |−12| + |+5| − |−9| − |0|.',
        steps:[
          'Odredimo svaku apsolutnu vrednost posebno: |−12| = 12, |+5| = 5, |−9| = 9, |0| = 0.',
          'Zamenimo u izraz: A = 12 + 5 − 9 − 0.',
          'Izračunamo sleva nadesno: 17 − 9 = 8.'
        ],
        answer:'A = 8.'
      },
      {
        title:'Jednačine sa apsolutnom vrednošću',
        statement:'Reši u skupu Z jednačine: a) |x| = 7;  b) |x| − 4 = 5;  c) |x| + 6 = 2.',
        steps:[
          'a) Rastojanje od nule je 7 ⇒ x = 7 ili x = −7, tj. S = {−7, 7}.',
          'b) Prvo odvojimo |x|: |x| = 5 + 4 = 9 ⇒ x = 9 ili x = −9, tj. S = {−9, 9}.',
          'c) Odvojimo |x|: |x| = 2 − 6 = −4. Pošto je |x| ≥ 0, ova jednačina nema rešenja: S = ∅.'
        ],
        answer:'a) {−7, 7};  b) {−9, 9};  c) ∅ (nema rešenja).'
      },
      {
        title:'Nejednačina sa apsolutnom vrednošću u Z',
        statement:'Odredi skup svih celih brojeva x za koje važi 2 ≤ |x| < 5.',
        steps:[
          'Apsolutna vrednost |x| može biti ceo broj 2, 3 ili 4 (jer je ≥ 2 i strogo manja od 5).',
          'Za |x| = 2 dobijamo x ∈ {−2, 2}.',
          'Za |x| = 3 dobijamo x ∈ {−3, 3}; za |x| = 4 dobijamo x ∈ {−4, 4}.',
          'Poređamo sva rešenja od najmanjeg ka najvećem: S = {−4, −3, −2, 2, 3, 4}.'
        ],
        answer:'S = {−4, −3, −2, 2, 3, 4} (ukupno 6 brojeva).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi suprotan broj i apsolutnu vrednost za brojeve: −11, +6, 0, −25.',hint:'Suprotan broj menja znak (za 0 je 0), a apsolutna vrednost je uvek nenegativna.',steps:['Za −11: suprotan je 11, |−11| = 11.','Za +6: suprotan je −6, |+6| = 6.','Za 0: suprotan je 0, |0| = 0; za −25: suprotan je 25, |−25| = 25.'],answer:'Suprotni: 11, −6, 0, 25;  apsolutne vrednosti: 11, 6, 0, 25.'},
      {level:'basic',prompt:'Izračunaj: a) |−18| : |−3| + |−4|;  b) −|−10| + |−15|.',hint:'Prvo izračunaj apsolutne vrednosti, pa primeni redosled operacija. U b) pazi na minus ispred crta!',steps:['a) 18 : 3 + 4 = 6 + 4 = 10.','b) −|−10| = −10, a |−15| = 15, pa je −10 + 15 = 5.'],answer:'a) 10;  b) 5.'},
      {level:'medium',prompt:'Uprosti zapise: a) −(−14);  b) −(+(−8));  c) −(−(−5)).',hint:'Svaki par znakova minus poništava jedan drugi, a plus ne menja znak.',steps:['a) Dva minusa daju plus: +14.','b) −(−8) = +8.','c) Tri minusa (neparan broj): −(+(5)) = −5.'],answer:'a) 14;  b) 8;  c) −5.'},
      {level:'medium',prompt:'Reši jednačine u skupu Z: a) 3 · |x| = 21;  b) |x| + 9 = 9;  c) 12 − |x| = 4.',hint:'Prvo izračunaj koliko je samo |x|, pa onda odredi vrednosti za x.',steps:['a) |x| = 21 : 3 = 7 ⇒ x ∈ {−7, 7}.','b) |x| = 9 − 9 = 0 ⇒ x = 0.','c) |x| = 12 − 4 = 8 ⇒ x ∈ {−8, 8}.'],answer:'a) {−7, 7};  b) {0};  c) {−8, 8}.'},
      {level:'advanced',prompt:'Odredi skup svih celih brojeva x koji zadovoljavaju nejednačinu |x| ≤ 3, a zatim izračunaj zbir svih tih brojeva.',hint:'Ispiši sve cele brojeve na rastojanju najviše 3 od nule i primeti da dolaze u suprotnim parovima.',steps:['Rešenja su S = {−3, −2, −1, 0, 1, 2, 3} (ukupno 7 brojeva).','Zbir: (−3 + 3) + (−2 + 2) + (−1 + 1) + 0 = 0 + 0 + 0 + 0 = 0.'],answer:'S = {−3, −2, −1, 0, 1, 2, 3};  zbir je 0.'},
      {level:'advanced',prompt:'Ako je a < 0 (negativan ceo broj), odredi čemu je jednako: a) |a| + a;  b) |−a| − |a|.',hint:'Pošto je a < 0, po definiciji važi |a| = −a. Probaj najpre na primeru a = −5!',steps:['a) Za a < 0 je |a| = −a, pa je |a| + a = −a + a = 0 (provera za a = −5: |−5| + (−5) = 5 − 5 = 0).','b) Pošto je |−a| = |a| za svaki broj a, njihova razlika je uvek 0.'],answer:'a) 0;  b) 0.'}
    ]
  },

  'g6-uporedjivanje-celih':{
    richMode:true,
    svg:SVGS['g6-uporedjivanje-celih'],
    summary:'Na brojevnoj pravoj veći je onaj ceo broj koji se nalazi desnije — zato je kod dva negativna broja veći onaj čija je apsolutna vrednost manja!',
    realLife:'Kad je u Beogradu −2 °C, a na Kopaoniku −11 °C, u Beogradu je toplije: −2 > −11! Dug od 200 dinara (−200) je bolji od duga od 1.000 dinara (−1.000).',
    goals:[
      'Da tačno uporediš bilo koja dva cela broja koristeći brojevnu pravu i apsolutne vrednosti',
      'Da poređaš niz celih brojeva u rastući i opadajući poredak',
      'Da odrediš prethodnik, sledbenik i skup celih brojeva u zadatom intervalu'
    ],
    keyIdea:'Svaki pozitivan broj je veći od nule, nula je veća od svakog negativnog broja, a od dva negativna broja VEĆI je onaj koji je bliži nuli (ima MANJU apsolutnu vrednost).',
    formula:'a < b  ⇔  A(a) je levo od B(b)   |   a, b < 0:  |a| < |b| ⇒ a > b',
    keyFacts:[
      'Svaki negativan broj je manji od 0 i manji od svakog pozitivnog broja.',
      'Između −15 i −3 veći je −3, jer je |−3| = 3 < 15 = |−15|.',
      'Prethodnik celog broja n je n − 1 (levo), a sledbenik je n + 1 (desno).',
      'Prethodnik broja −5 je −6 (NE −4!), a sledbenik broja −5 je −4!'
    ],
    visualTitle:'Četiri zlatna pravila upoređivanja u Z',
    visualLead:'Pre nego što upišeš < ili >, uvek prvo pogledaj znake oba broja:',
    cases:[
      {label:'Pozitivan i negativan',rule:'Pozitivan broj je uvek veći od negativnog, kolike god bile cifre.',example:'+1 > −1.000'},
      {label:'Nula i negativan',rule:'Nula je uvek veća od svakog negativnog broja.',example:'0 > −50'},
      {label:'Dva negativna broja',rule:'Veći je onaj sa MANJOM apsolutnom vrednošću (bliži nuli)!',example:'−4 > −9  (jer 4 < 9)'},
      {label:'Prethodnik i sledbenik',rule:'Prethodnik je za 1 manji (ulevo), sledbenik za 1 veći (udesno).',example:'−8 < −7 < −6'}
    ],
    strategy:[
      'Najpre uporedi predznake: negativan < 0 < pozitivan.',
      'Ako su oba broja negativna, uporedi njihove apsolutne vrednosti i OBRNI znak nejednakosti!',
      'Kod ređanja većeg broja brojeva razdvoj ih najpre na negativne, nulu i pozitivne.',
      'Kod prethodnika i sledbenika zamisli brojevnu pravu: levo je uvek manji, desno je veći.'
    ],
    checkTip:'Kad nisi siguran za dva negativna broja, dodaj im „°C“ i pitaj se: koja temperatura je TOPLIJA? Toplija temperatura je uvek VEĆI broj!',
    pitfall:'Učenici često pogreše kod prethodnika negativnog broja pa napišu da je prethodnik od −10 broj −9. Ali −9 > −10, pa je −9 SLEDBENIK, a prethodnik od −10 je −11!',
    wrongRight:[
      {wrong:'−12 > −4  (jer je 12 > 4)',right:'−12 < −4',why:'Na brojevnoj pravoj −12 je daleko levo od −4; toplije je na −4 °C nego na −12 °C.'},
      {wrong:'Prethodnik broja −6 je −5',right:'Prethodnik broja −6 je −7',why:'Prethodnik je broj za 1 manji: −6 − 1 = −7.'}
    ],
    quickChecks:[
      {q:'Koji znak (< ili >) stoji između −101 i −99?',a:'−101 < −99 (jer je −99 bliži nuli).'},
      {q:'Koji je sledbenik broja −1?',a:'0 (jer je −1 + 1 = 0).'}
    ],
    remember:'Kod negativnih brojeva poredak je obrnut u odnosu na prirodne: što je broj bez znaka veći, sa minusom je MANJI!',
    examples:[
      {
        title:'Ređanje celih brojeva u rastući poredak',
        statement:'Poređaj od najmanjeg do najvećeg brojeve: 4, −7, 0, −12, 1, −1, 9, −4.',
        steps:[
          'Izdvojimo negativne brojeve: −7, −12, −1, −4. Najmanji je onaj sa najvećom apsolutnom vrednošću: −12 < −7 < −4 < −1.',
          'Zatim dolazi nula: 0.',
          'Na kraju pozitivni brojevi: 1 < 4 < 9.',
          'Spojimo sve: −12 < −7 < −4 < −1 < 0 < 1 < 4 < 9.'
        ],
        answer:'−12 < −7 < −4 < −1 < 0 < 1 < 4 < 9.'
      },
      {
        title:'Prethodnik, sledbenik i cifre u negativnom broju',
        statement:'Odredi sve cifre * za koje važi nejednakost: −47* > −474.',
        steps:[
          'Oba broja su negativna, pa je −47* > −474 tačno onda kada je apsolutna vrednost 47* MANJA od 474.',
          'Znači treba da bude 47* < 474.',
          'Cifra * na mestu jedinica mora biti manja od 4, tj. * ∈ {0, 1, 2, 3}.',
          'Provera: −470, −471, −472, −473 su svi veći od −474.'
        ],
        answer:'* ∈ {0, 1, 2, 3}.'
      },
      {
        title:'Određivanje skupa celih brojeva u dvostrukoj nejednakosti',
        statement:'Zapiši nabrajanjem skup A = {x ∈ Z | −6 < x ≤ −1} i odredi njegov najmanji i najveći element.',
        steps:[
          'Uslov −6 < x isključuje −6 (prvi veći ceo broj je −5).',
          'Uslov x ≤ −1 uključuje −1.',
          'Elementi skupa su A = {−5, −4, −3, −2, −1}.',
          'Najmanji element je −5, a najveći je −1.'
        ],
        answer:'A = {−5, −4, −3, −2, −1}; najmanji −5, najveći −1.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Uporedi parove brojeva (<, > ili =): a) −8 ___ −3;  b) 0 ___ −15;  c) |−9| ___ 9;  d) −20 ___ 2.',hint:'Pazi na apsolutnu vrednost u c) i na pravilo za dva negativna broja u a).',steps:['a) −8 < −3 jer je 8 > 3.','b) 0 > −15 jer je nula veća od svakog negativnog broja.','c) |−9| = 9, pa stoji =.','d) −20 < 2 jer je negativan uvek manji od pozitivnog.'],answer:'a) <;  b) >;  c) =;  d) <.'},
      {level:'basic',prompt:'Odredi prethodnik i sledbenik za brojeve: a) −9;  b) 0;  c) −1.',hint:'Prethodnik je n − 1 (ulevo), a sledbenik je n + 1 (udesno).',steps:['a) Za −9: prethodnik −10, sledbenik −8.','b) Za 0: prethodnik −1, sledbenik 1.','c) Za −1: prethodnik −2, sledbenik 0.'],answer:'a) −10 i −8;  b) −1 i 1;  c) −2 i 0.'},
      {level:'medium',prompt:'Poređaj u opadajući poredak (od najvećeg ka najmanjem): −3, |−5|, −11, 0, −|−2|, 4.',hint:'Prvo izračunaj |−5| = 5 i −|−2| = −2, pa tek onda ređaj.',steps:['Izračunamo vrednosti: |−5| = 5 i −|−2| = −2.','Pozitivni: 5 > 4; zatim 0; zatim negativni: −2 > −3 > −11.','Opadajući niz: |−5| > 4 > 0 > −|−2| > −3 > −11.'],answer:'|−5| > 4 > 0 > −|−2| > −3 > −11.'},
      {level:'medium',prompt:'Napiši sve cele brojeve x za koje važi −5 ≤ x < 2. Koliko je među njima negativnih brojeva?',hint:'Broj −5 se uključuje (≤), a broj 2 se ne uključuje (<).',steps:['S = {−5, −4, −3, −2, −1, 0, 1}.','Negativni su −5, −4, −3, −2, −1 — ukupno 5 negativnih brojeva (0 nije negativna!).'],answer:'S = {−5, −4, −3, −2, −1, 0, 1}; ima 5 negativnih.'},
      {level:'advanced',prompt:'Odredi sve cifre * tako da važi: a) −3*5 < −365;  b) −82* ≥ −823.',hint:'Za negativne brojeve nejednakost se za njihove apsolutne vrednosti okreće!',steps:['a) Potrebno je 3*5 > 365 ⇒ * ∈ {7, 8, 9}.','b) Potrebno je 82* ≤ 823 ⇒ * ∈ {0, 1, 2, 3}.'],answer:'a) {7, 8, 9};  b) {0, 1, 2, 3}.'},
      {level:'advanced',prompt:'Koji je najveći ceo broj manji od −14, a koji je najmanji ceo broj veći od −14? Kolika je razlika većeg i manjeg od ta dva broja?',hint:'To su upravo prethodnik i sledbenik broja −14.',steps:['Najveći ceo broj manji od −14 je −15.','Najmanji ceo broj veći od −14 je −13.','Razlika većeg i manjeg: −13 − (−15) = 2 (rastojanje na brojevnoj pravoj je 2).'],answer:'−15 i −13; razlika je 2.'}
    ]
  },

  'g6-sabiranje-celih':{
    richMode:true,
    svg:SVGS['g6-sabiranje-celih'],
    summary:'Sabiranje celih brojeva ima samo dva pravila: za iste znake sabiramo apsolutne vrednosti, a za različite znake ih oduzimamo i uzimamo znak „jačeg“ broja.',
    realLife:'Zamisli poene u igri ili novac na računu: ako dobiješ +5 i +3, imaš +8; ako izgubiš −5 i −3, u minusu si −8; ako imaš dug −7 i zaradiš +10, pokriješ dug i ostane ti +3!',
    goals:[
      'Da bez greške sabiraš cele brojeve istih znakova',
      'Da bez greške sabiraš cele brojeve različitih znakova',
      'Da koristiš komutativnost, asocijativnost i suprotne parove za brže sabiranje više sabiraka'
    ],
    keyIdea:'Isti znaci → SABERI apsolutne vrednosti i zadrži taj znak. Različiti znaci → ODUZMI manju apsolutnu vrednost od veće i uzmi znak broja sa većom apsolutnom vrednošću.',
    formula:'a + b = b + a   |   (a + b) + c = a + (b + c)   |   a + (−a) = 0',
    keyFacts:[
      'Zbir dva pozitivna broja je pozitivan; zbir dva negativna broja je uvek NEGATIVAN.',
      'Nula je neutralni element za sabiranje: a + 0 = 0 + a = a.',
      'Dva suprotna sabirka se poništavaju jer je njihov zbir 0 (npr. −17 + 17 = 0).',
      'Kod više sabiraka najlakše je grupisati sve pozitivne posebno i sve negativne posebno!'
    ],
    visualTitle:'Dva pravila sabiranja celih brojeva',
    visualLead:'Uvek najpre proveri da li sabirci imaju ISTE ili RAZLIČITE znake:',
    cases:[
      {label:'Oba pozitivna (+ i +)',rule:'Saberi apsolutne vrednosti, znak je +.',example:'(+7) + (+5) = +12'},
      {label:'Oba negativna (− i −)',rule:'Saberi apsolutne vrednosti, znak je −!',example:'(−7) + (−5) = −12'},
      {label:'Različiti znaci (+ veći)',rule:'Oduzmi apsolutne vrednosti; pobednik je +.',example:'(−4) + (+9) = +(9 − 4) = +5'},
      {label:'Različiti znaci (− veći)',rule:'Oduzmi apsolutne vrednosti; pobednik je −.',example:'(+4) + (−9) = −(9 − 4) = −5'}
    ],
    strategy:[
      'Pogledaj znake sabiraka: jesu li isti ili različiti?',
      'Isti znaci → zadrži znak, saberi apsolutne vrednosti.',
      'Različiti znaci → uzmi znak broja dalje od nule (veći po apsolutnoj vrednosti), pa oduzmi manju od veće.',
      'Za 3 i više sabiraka: prvo precrtaj suprotne parove, zatim saberi sve pozitivne zajedno i sve negativne zajedno.'
    ],
    checkTip:'Nikad ne mešaj sabiranje i množenje: (−5) + (−3) je −8 (dug + dug = veći dug), a NIKAKO +8!',
    pitfall:'Najčešća greška je „dva minusa daju plus“ pri SABIRANJU: (−6) + (−4) NIJE +10! To pravilo važi za množenje, a kod sabiranja dva negativna broja daju još negativniji broj (−10).',
    wrongRight:[
      {wrong:'(−6) + (−4) = +10',right:'(−6) + (−4) = −10',why:'Dug od 6 i dug od 4 zajedno čine dug od 10, a ne dobitak!'},
      {wrong:'(−8) + (+3) = −11',right:'(−8) + (+3) = −5',why:'Sabirci imaju RAZLIČITE znake, pa apsolutne vrednosti oduzimamo: 8 − 3 = 5, znak −.'}
    ],
    quickChecks:[
      {q:'Koliko je (−15) + (+9)?',a:'−6 (različiti znaci: 15 − 9 = 6, znak od −15 je minus).'},
      {q:'Koliko je (−12) + (−18)?',a:'−30 (isti znaci: 12 + 18 = 30, znak ostaje minus).'}
    ],
    remember:'Isti znaci → saberi i prepiši znak; različiti znaci → oduzmi i uzmi znak broja sa većom apsolutnom vrednošću.',
    examples:[
      {
        title:'Sabiranje dva cela broja (svi slučajevi)',
        statement:'Izračunaj: a) (−14) + (−9);  b) (−17) + (+25);  c) (+13) + (−21).',
        steps:[
          'a) Isti znaci (−): saberemo 14 + 9 = 23 i zadržimo minus → −23.',
          'b) Različiti znaci: |25| > |−17|, pa je znak +, a 25 − 17 = 8 → +8.',
          'c) Različiti znaci: |−21| > |13|, pa je znak −, a 21 − 13 = 8 → −8.'
        ],
        answer:'a) −23;  b) 8;  c) −8.'
      },
      {
        title:'Pametno grupisanje više sabiraka',
        statement:'Izračunaj na najlakši način: (−24) + (+17) + (−16) + (+23) + (+24).',
        steps:[
          'Primetimo suprotan par (−24) + (+24) = 0 — oni se poništavaju!',
          'Ostaje: (+17) + (+23) + (−16).',
          'Grupišemo pozitivne: 17 + 23 = 40.',
          'Na kraju saberemo različite znake: 40 + (−16) = +(40 − 16) = 24.'
        ],
        answer:'24.'
      },
      {
        title:'Tekstualni problem — stanje na računu',
        statement:'Na početku nedelje stanje na računu udruženja bilo je −3.500 dinara. U utorak je uplaćeno +8.200 dinara, u četvrtak je plaćen račun −6.100 dinara, a u petak uplaćeno +2.000 dinara. Koliko je završno stanje?',
        steps:[
          'Zapišemo ukupan zbir: (−3.500) + (+8.200) + (−6.100) + (+2.000).',
          'Saberemo sve uplate (+): 8.200 + 2.000 = +10.200.',
          'Saberemo sve troškove/dugove (−): (−3.500) + (−6.100) = −9.600.',
          'Konačno stanje: (+10.200) + (−9.600) = +600 dinara.'
        ],
        answer:'+600 dinara (u plusu 600 dinara).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) (−8) + (−13);  b) (+19) + (−7);  c) (−22) + (+15);  d) (−34) + (+34).',hint:'Za svaki zbir najpre odredi da li su znaci isti ili različiti.',steps:['a) Isti znaci (−): −(8 + 13) = −21.','b) Različiti znaci: +(19 − 7) = 12.','c) Različiti znaci: −(22 − 15) = −7.','d) Suprotni brojevi: 0.'],answer:'a) −21;  b) 12;  c) −7;  d) 0.'},
      {level:'basic',prompt:'Dopuni tako da jednakost bude tačna: a) (−9) + ___ = −15;  b) (+11) + ___ = 4;  c) (−17) + ___ = 0.',hint:'Zamisli kretanje na brojevnoj pravoj od prvog sabirka do rezultata.',steps:['a) Od −9 do −15 idemo 6 ulevo, pa fali −6.','b) Od +11 do +4 idemo 7 ulevo, pa fali −7.','c) Do 0 uvek dovodi suprotan broj: +17.'],answer:'a) −6;  b) −7;  c) 17.'},
      {level:'medium',prompt:'Izračunaj primenom osobina sabiranja: (−35) + (+48) + (−65) + (+52) + (−19).',hint:'Upari brojeve čiji zbir daje okruglu stotinu: (−35) + (−65) i (+48) + (+52).',steps:['(−35) + (−65) = −100 i (+48) + (+52) = +100.','(−100) + (+100) = 0.','Ostaje 0 + (−19) = −19.'],answer:'−19.'},
      {level:'medium',prompt:'Izračunaj vrednost izraza a + b + (−c) ako je a = −14, b = 27 i c = 19.',hint:'Zameni svako slovo zadatom vrednošću, pa grupiši negativne sabirke.',steps:['Uvrstimo: (−14) + (+27) + (−19).','Negativni zajedno: (−14) + (−19) = −33.','(−33) + (+27) = −(33 − 27) = −6.'],answer:'−6.'},
      {level:'advanced',prompt:'Izračunaj zbir svih celih brojeva x za koje važi −12 ≤ x ≤ 10.',hint:'Svi brojevi od −10 do +10 poništavaju se u suprotnim parovima!',steps:['Zbir parova (−10 + 10) + (−9 + 9) + … + (−1 + 1) + 0 = 0.','Jedini neupareni brojevi su −12 i −11.','Njihov zbir je (−12) + (−11) = −23.'],answer:'−23.'},
      {level:'advanced',prompt:'Zbir dva cela broja je −18. Ako prvi sabirak povećamo za 7, a drugi smanjimo za 12, koliki će biti novi zbir?',hint:'Promenu zbira dobijaš sabiranjem promena oba sabirka: (+7) + (−12).',steps:['Ukupna promena zbira je (+7) + (−12) = −5.','Novi zbir je (−18) + (−5) = −23.'],answer:'−23.'}
    ]
  },

  'g6-oduzimanje-celih':{
    richMode:true,
    svg:SVGS['g6-oduzimanje-celih'],
    summary:'Oduzimanje celog broja uvek pretvaramo u sabiranje sa njegovim suprotnim brojem, a rastojanje dve tačke na brojevnoj pravoj jednako je apsolutnoj vrednosti njihove razlike.',
    realLife:'Ako je u Moskvi −9 °C, a u Rimu +14 °C, temperaturna razlika je 14 − (−9) = 14 + 9 = 23 °C! Oduzimanje negativnog broja znači SABIRANJE njegovog suprotnog broja.',
    goals:[
      'Da svako oduzimanje a − b pretvoriš u sabiranje a + (−b)',
      'Da bez greške računaš slučajeve sa oduzimanjem negativnog broja: a − (−b) = a + b',
      'Da izračunaš rastojanje d(A, B) = |a − b| između dve tačke na brojevnoj pravoj'
    ],
    keyIdea:'Oduzeti broj b znači sabrati sa suprotnim brojem (−b). Rastojanje tačaka A(a) i B(b) na brojevnoj pravoj je d(A, B) = |a − b| = |b − a| i uvek je nenegativno.',
    formula:'a − b = a + (−b)   |   a − (−b) = a + b   |   d(A, B) = |a − b|',
    keyFacts:[
      'U skupu Z oduzimanje je UVEK moguće — čak i kad oduzimamo veći broj od manjeg (npr. 5 − 12 = −7).',
      'Oduzimanje NIJE komutativno: a − b i b − a su suprotni brojevi!',
      'Dva uzastopna minusa kod oduzimanja negativnog broja prelaze u plus: 4 − (−6) = 4 + 6 = 10.',
      'Rastojanje d(A, B) nikada ne može biti negativno (zato stoje apsolutne zagrade!).'
    ],
    visualTitle:'Četiri najvažnija slučaja oduzimanja u Z',
    visualLead:'Prvi broj (umanjenik) UVEK prepiši kakav jeste, a oduzimanje zameni sabiranjem sa suprotnim drugim brojem:',
    cases:[
      {label:'Manji minus veći pozitivan',rule:'5 − 12 = 5 + (−12)',example:'5 − 12 = −7'},
      {label:'Negativan minus pozitivan',rule:'(−5) − 4 = (−5) + (−4)',example:'−5 − 4 = −9'},
      {label:'Pozitivan minus negativan',rule:'6 − (−4) = 6 + (+4)',example:'6 − (−4) = +10'},
      {label:'Negativan minus negativan',rule:'(−6) − (−10) = (−6) + (+10)',example:'−6 − (−10) = +4'}
    ],
    strategy:[
      'Prepiši prvi broj bez ikakve promene.',
      'Znak oduzimanja (−) zameni znakom sabiranja (+), a drugom broju promeni znak u suprotan.',
      'Sada primeni pravila sabiranja celih brojeva.',
      'Za rastojanje tačaka A(a) i B(b) uvrsti u d(A, B) = |a − b| (ili oduzmi manju koordinatu od veće!).'
    ],
    checkTip:'Brza provera za oduzimanje: razlika + umanjilac mora dati umanjenik! (Ako je −5 − 4 = −9, proveri: −9 + 4 = −5 ✓)',
    pitfall:'Učenici često menjaju znak PRVOM broju umesto drugom, ili zaborave da −(−b) postaje +b. Prvi broj se NIKADA ne menja pri pretvaranju oduzimanja u sabiranje!',
    wrongRight:[
      {wrong:'(−7) − 3 = −4',right:'(−7) − 3 = (−7) + (−3) = −10',why:'Oduzimamo +3, tj. dodajemo −3, pa idemo još 3 koraka ulevo od −7!'},
      {wrong:'5 − (−8) = −3',right:'5 − (−8) = 5 + 8 = 13',why:'Oduzimanje negativnog broja (−8) jednako je dodavanju +8.'}
    ],
    quickChecks:[
      {q:'Koliko je (−4) − (−9)?',a:'+5 (jer je −4 + 9 = 5).'},
      {q:'Koliko je rastojanje tačaka A(−6) i B(5)?',a:'11 (jer je |5 − (−6)| = |5 + 6| = 11).'}
    ],
    remember:'a − b = a + (−b): prvi broj ostaje isti, minus postaje plus, drugi broj menja znak! Rastojanje je d(A, B) = |a − b|.',
    examples:[
      {
        title:'Oduzimanje celih brojeva (svi tipovi)',
        statement:'Izračunaj: a) 9 − 17;  b) (−8) − 11;  c) 12 − (−7);  d) (−15) − (−6).',
        steps:[
          'a) 9 − 17 = 9 + (−17) = −8.',
          'b) (−8) − 11 = (−8) + (−11) = −19.',
          'c) 12 − (−7) = 12 + 7 = 19.',
          'd) (−15) − (−6) = (−15) + 6 = −9.'
        ],
        answer:'a) −8;  b) −19;  c) 19;  d) −9.'
      },
      {
        title:'Rastojanje tačaka na brojevnoj pravoj',
        statement:'Izračunaj rastojanje između tačaka: a) A(−7) i B(8);  b) C(−14) i D(−3).',
        steps:[
          'a) d(A, B) = |−7 − 8| = |−15| = 15 (ili 8 − (−7) = 15).',
          'b) d(C, D) = |−14 − (−3)| = |−14 + 3| = |−11| = 11.',
          'Provera na brojevnoj pravoj: od −14 do −3 ima tačno 11 jediničnih duži.'
        ],
        answer:'a) 15;  b) 11.'
      },
      {
        title:'Istorijska razlika godina (p. n. e. i n. e.)',
        statement:'Grčki matematičar Arhimed rođen je 287. p. n. e. (−287), a umro 212. p. n. e. (−212). Koliko godina je živeo?',
        steps:[
          'Godine pre nove ere predstavljamo negativnim celim brojevima: rođenje −287, smrt −212.',
          'Starost je razlika novije i starije godine: (−212) − (−287).',
          'Pretvorimo u sabiranje: (−212) + 287 = 287 − 212 = 75 godina.'
        ],
        answer:'Arhimed je živeo 75 godina.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) 6 − 14;  b) (−9) − 5;  c) 8 − (−12);  d) (−10) − (−10).',hint:'Svako oduzimanje pretvori u sabiranje sa suprotnim brojem.',steps:['a) 6 + (−14) = −8.','b) (−9) + (−5) = −14.','c) 8 + 12 = 20.','d) (−10) + 10 = 0.'],answer:'a) −8;  b) −14;  c) 20;  d) 0.'},
      {level:'basic',prompt:'Izračunaj rastojanje d(A, B) ako je: a) A(−4), B(9);  b) A(−12), B(−5).',hint:'Koristi formulu d(A, B) = |a − b|.',steps:['a) |−4 − 9| = |−13| = 13.','b) |−12 − (−5)| = |−12 + 5| = |−7| = 7.'],answer:'a) 13;  b) 7.'},
      {level:'medium',prompt:'Izračunaj vrednost izraza: (−16) − (−23) − 14 − (−5).',hint:'Pretvori svako oduzimanje u sabiranje sa suprotnim brojem, pa grupiši pozitivne i negativne.',steps:['(−16) + 23 + (−14) + 5.','Pozitivni: 23 + 5 = 28; negativni: (−16) + (−14) = −30.','28 + (−30) = −2.'],answer:'−2.'},
      {level:'medium',prompt:'Odredi za koliko je broj −7 veći od broja −25, i za koliko je broj −18 manji od broja 11.',hint:'Uvek oduzmi manji broj od većeg.',steps:['(−7) − (−25) = −7 + 25 = 18.','11 − (−18) = 11 + 18 = 29.'],answer:'Za 18;  za 29.'},
      {level:'advanced',prompt:'Odredi sve cele brojeve x takve da je rastojanje tačke X(x) od tačke A(−3) jednako 7.',hint:'Postavi jednačinu |x − (−3)| = 7, odnosno idi 7 jedinica udesno i 7 ulevo od −3.',steps:['Od −3 idemo 7 jedinica udesno: −3 + 7 = 4.','Od −3 idemo 7 jedinica ulevo: −3 − 7 = −10.','Provera: |4 − (−3)| = 7 i |−10 − (−3)| = |−7| = 7.'],answer:'x = −10  ili  x = 4.'},
      {level:'advanced',prompt:'Tačka M(−2) je središte duži AB. Ako je A(−9), odredi koordinatu tačke B.',hint:'Rastojanje od A do M jednako je rastojanju od M do B.',steps:['Rastojanje d(A, M) = |−2 − (−9)| = 7.','Pošto je M desno od A, tačka B je 7 jedinica desno od M: −2 + 7 = 5.','Provera: d(M, B) = |5 − (−2)| = 7.'],answer:'B(5).'}
    ]
  },

  'g6-zagrade-celi':{
    richMode:true,
    svg:SVGS['g6-zagrade-celi'],
    summary:'Algebarski zbir i pravila oslobađanja od zagrada omogućavaju da složene izraze sa sabiranjem i oduzimanjem zapišemo kratko i rešimo bez greške.',
    realLife:'Ako imaš 1.000 dinara i od toga oduzimaš ceo račun u prodavnici (sok 180 + sendvič 320), oduzimaš OBA artikla: 1.000 − (180 + 320) = 1.000 − 180 − 320! Minus ispred zagrade menja znak SVAKOM članu unutra.',
    goals:[
      'Da pravilno oslobodiš zagradu ispred koje stoji znak plus: +(a − b) = a − b',
      'Da pravilno oslobodiš zagradu ispred koje stoji znak minus: −(a − b) = −a + b',
      'Da računaš algebarske zbirove sa ugnježdenim zagradama [ … ( … ) … ]'
    ],
    keyIdea:'Znak + ispred zagrade ne menja znake članova u zagradi. Znak − ispred zagrade menja znak SVAKOG člana unutar zagrade u suprotan!',
    formula:'+(a − b + c) = a − b + c   |   −(a − b + c) = −a + b − c',
    keyFacts:[
      'U algebarskom zbiru svaki broj „nosi“ svoj znak ispred sebe (npr. 5 − 9 + 3 = (+5) + (−9) + (+3)).',
      'Kada oslobađamo zagradu sa minusom ispred, nestaju i taj minus i sama zagrada, a SVI znaci unutra se menjaju.',
      'Kod ugnježdenih zagrada [ … ( … ) … ] uvek prvo sređujemo ili oslobađamo UNUTRAŠNJE zagrade ( ).',
      'Kod brojevnih izraza nekad je brže izračunati u zagradi, a nekad (kad se brojevi krate!) prvo osloboditi zagradu.'
    ],
    visualTitle:'Kada je pametnije osloboditi zagradu nego računati u njoj?',
    visualLead:'Uporedi četiri tipične situacije oslobađanja zagrada:',
    cases:[
      {label:'Plus ispred zagrade',rule:'Samo skloniš zagradu, znaci ostaju isti.',example:'14 + (−6 + 9) = 14 − 6 + 9 = 17'},
      {label:'Minus ispred zagrade (+, −)',rule:'Menjaš znak svakog člana u zagradi.',example:'14 − (6 − 9) = 14 − 6 + 9 = 17'},
      {label:'Minus ispred (−a − b)',rule:'Oba minusa u zagradi prelaze u plus!',example:'5 − (−7 − 3) = 5 + 7 + 3 = 15'},
      {label:'Poništavanje velikih brojeva',rule:'Oslobodi zagradu kad vidiš iste velike brojeve!',example:'347 − (347 − 19) = 347 − 347 + 19 = 19'}
    ],
    strategy:[
      'Kod ugnježdenih zagrada kreni od najunutrašnjije zagrade ( ) ka spoljašnjoj [ ].',
      'Pre oslobađanja pogledaj znak neposredno ISPRED zagrade (+ ili −).',
      'Ako je minus, obeleži svaki član u zagradi i svakom promeni znak (+ ↔ −).',
      'Kad nestanu sve zagrade, precrtaj suprotne parove i grupiši pozitivne i negativne.'
    ],
    checkTip:'Najbolja samoprovera: izračunaj kratak izraz na DVA načina (prvo u zagradi, pa oslobađanjem zagrade) — moraš dobiti isti broj!',
    pitfall:'Klasična greška: učenik promeni znak samo PRVOM broju u zagradi posle minusa, a drugom zaboravi! Npr. 10 − (6 − 4) napiše 10 − 6 − 4 = 0 umesto 10 − 6 + 4 = 8.',
    wrongRight:[
      {wrong:'20 − (12 − 5) = 20 − 12 − 5 = 3',right:'20 − (12 − 5) = 20 − 12 + 5 = 13',why:'Minus ispred zagrade menja i +12 u −12, i −5 u +5! Provera: 20 − 7 = 13.'},
      {wrong:'−(−8 + 3) = +8 + 3 = 11',right:'−(−8 + 3) = +8 − 3 = 5',why:'I znak +3 mora da se promeni u −3.'}
    ],
    quickChecks:[
      {q:'Koliko je 528 − (528 − 43)?',a:'43 (oslobodimo zagradu: 528 − 528 + 43 = 43).'},
      {q:'Uprosti: x − (x − 7).',a:'7 (jer je x − x + 7 = 7).'}
    ],
    remember:'Plus ispred zagrade čuva znake; minus ispred zagrade menja znak SVAKOG člana u zagradi!',
    examples:[
      {
        title:'Oslobađanje zagrada radi lakšeg računanja',
        statement:'Izračunaj na najlakši način: (245 − 89) − (145 − 89).',
        steps:[
          'Ispred prve zagrade podrazumeva se +, a ispred druge je −.',
          'Oslobodimo zagrade: 245 − 89 − 145 + 89.',
          'Suprotni brojevi −89 i +89 se poništavaju (= 0).',
          'Ostaje 245 − 145 = 100.'
        ],
        answer:'100.'
      },
      {
        title:'Ugnježdene zagrade [ … ( … ) … ]',
        statement:'Izračunaj: 12 − [18 − (7 − 15) + 4].',
        steps:[
          'Prvo izračunamo unutrašnju zagradu: 7 − 15 = −8.',
          'Zamenimo: 12 − [18 − (−8) + 4] = 12 − [18 + 8 + 4].',
          'Izračunamo uglastu zagradu: 18 + 8 + 4 = 30.',
          'Konačno: 12 − 30 = −18.'
        ],
        answer:'−18.'
      },
      {
        title:'Uprošćavanje izraza sa slovima',
        statement:'Oslobodi se zagrada i sredi izraz: A = (a − b + 12) − (a − b − 8).',
        steps:[
          'Prvu zagradu samo skinemo, a u drugoj svakom članu promenimo znak: A = a − b + 12 − a + b + 8.',
          'Primetimo suprotne parove: a − a = 0 i −b + b = 0.',
          'Ostaju samo brojevi: 12 + 8 = 20 (vrednost izraza ne zavisi od a i b!).'
        ],
        answer:'A = 20.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Oslobodi se zagrada i izračunaj: a) 15 + (8 − 19);  b) 15 − (8 − 19).',hint:'U a) znaci u zagradi ostaju isti; u b) oba znaka se menjaju.',steps:['a) 15 + 8 − 19 = 23 − 19 = 4.','b) 15 − 8 + 19 = 7 + 19 = 26.'],answer:'a) 4;  b) 26.'},
      {level:'basic',prompt:'Izračunaj bez mučenja oslobađanjem zagrada: 417 − (417 + 29) + 19.',hint:'Oslobodi zagradu pa prvo izračunaj 417 − 417.',steps:['417 − 417 − 29 + 19 = 0 − 29 + 19 = −10.'],answer:'−10.'},
      {level:'medium',prompt:'Izračunaj vrednost izraza: −24 − [−11 + (6 − 19)] + 8.',hint:'Prvo izračunaj (6 − 19) = −13, zatim uglastu zagradu.',steps:['Unutrašnja zagrada: 6 − 19 = −13.','Uglasta zagrada: −11 + (−13) = −24.','Konačno: −24 − (−24) + 8 = −24 + 24 + 8 = 8.'],answer:'8.'},
      {level:'medium',prompt:'Izračunaj na najlakši način: (312 − 178) − (212 − 78).',hint:'Oslobodi obe zagrade i upari 312 sa −212, a −178 sa +78.',steps:['312 − 178 − 212 + 78 = (312 − 212) + (−178 + 78).','= 100 + (−100) = 0.'],answer:'0.'},
      {level:'advanced',prompt:'Izračunaj: 15 − {10 − [5 − (2 − 9)]}.',hint:'Kreni iznutra: prvo (2 − 9), pa [ ], pa { }.',steps:['(2 − 9) = −7.','[5 − (−7)] = 5 + 7 = 12.','{10 − 12} = −2.','15 − (−2) = 15 + 2 = 17.'],answer:'17.'},
      {level:'advanced',prompt:'Ako je a − b = −14, odredi vrednost izraza: (a − 9) − (b − 25).',hint:'Oslobodi zagrade pa grupiši (a − b) zajedno!',steps:['(a − 9) − (b − 25) = a − 9 − b + 25 = (a − b) + 16.','Zamenimo a − b = −14: −14 + 16 = 2.'],answer:'2.'}
    ]
  },

  'g6-mnozenje-celih':{
    richMode:true,
    svg:SVGS['g6-mnozenje-celih'],
    summary:'Pri množenju celih brojeva proizvod apsolutnih vrednosti dobija znak + ako su znaci činilaca isti, a znak − ako su znaci različiti.',
    realLife:'Ako temperatura opada po −3 °C svakog sata, za 4 sata promena je 4 · (−3) = −12 °C. A pre 4 sata (−4 sata) bilo je (−4) · (−3) = +12 °C toplije nego sada!',
    goals:[
      'Da nepogrešivo primenjuješ pravilo znakova za množenje dva cela broja',
      'Da brzo odrediš znak proizvoda više činilaca prebrojavanjem negativnih činilaca',
      'Da koristiš distributivnost a · (b + c) = a · b + a · c za pametno računanje'
    ],
    keyIdea:'Proizvod dva broja ISTIH znakova je pozitivan (+), a RAZLIČITIH znakova je negativan (−). Kod više činilaca: paran broj minusa daje +, neparan broj minusa daje −!',
    formula:'(+)·(+)=(+)   |   (−)·(−)=(+)   |   (+)·(−)=(−)   |   (−)·(+)=(−)',
    keyFacts:[
      'Množenje sa 0 uvek daje 0: a · 0 = 0 (bez obzira na znak i broj ostalih činilaca!).',
      'Množenje sa −1 daje suprotan broj: (−1) · a = −a.',
      'Paran broj negativnih činilaca (2, 4, 6…) → pozitivan proizvod (+).',
      'Neparan broj negativnih činilaca (1, 3, 5…) → negativan proizvod (−).'
    ],
    visualTitle:'Pravilo znakova i broj negativnih činilaca',
    visualLead:'Prvo odredi ZNAK proizvoda, pa tek onda pomnoži apsolutne vrednosti:',
    cases:[
      {label:'Isti znaci (+·+ ili −·−)',rule:'Rezultat je uvek pozitivan (+).',example:'(−6) · (−7) = +42'},
      {label:'Različiti znaci (+·− ili −·+)',rule:'Rezultat je uvek negativan (−).',example:'(+6) · (−7) = −42'},
      {label:'Više činilaca (prebroj minuse)',rule:'Paran broj minusa → +; neparan → −.',example:'(−2)·(−3)·(−5) = −30 (3 minusa)'},
      {label:'Distributivnost / izvlačenje',rule:'Izvuci zajednički činilac ispred zagrade!',example:'(−7)·13 + (−7)·(−3) = (−7)·10 = −70'}
    ],
    strategy:[
      'Prvo proveri da li je neki činilac 0 — ako jeste, ceo proizvod je odmah 0!',
      'Prebroj negativne činioce: paran broj → zapiši +, neparan broj → zapiši −.',
      'Pomnoži apsolutne vrednosti (koristi parove 2·5=10, 4·25=100, 8·125=1000).',
      'Kad dva proizvoda imaju isti činilac, primeni distributivnost (izvlačenje ispred zagrade).'
    ],
    checkTip:'Za proizvod 3 ili više brojeva prvo na papir zapiši samo ZNAK (+ ili −), pa onda mirno množi pozitivne brojeve!',
    pitfall:'Pazi na razliku: (−4) + (−5) = −9 (sabiranje!), ali (−4) · (−5) = +20 (množenje!). Takođe 0 · (−999) = 0, a ne −999.',
    wrongRight:[
      {wrong:'(−3) · (−4) · (−2) = +24',right:'(−3) · (−4) · (−2) = −24',why:'Ima 3 (neparan broj!) negativna činioca: (+12) · (−2) = −24.'},
      {wrong:'(−5) · 0 = −5',right:'(−5) · 0 = 0',why:'Svaki broj pomnožen nulom daje 0.'}
    ],
    quickChecks:[
      {q:'Koji je znak proizvoda (−1) · (−2) · (−3) · (−4)?',a:'Pozitivan (+), jer su 4 (paran broj) negativna činioca; vrednost je +24.'},
      {q:'Izračunaj u glavi: (−17) · 84 + (−17) · 16.',a:'−1.700 (izvučemo −17: (−17) · (84 + 16) = (−17) · 100 = −1.700).'}
    ],
    remember:'Prvo ZNAK (isti znaci → +, različiti → −; paran broj minusa → +, neparan → −), pa onda proizvod apsolutnih vrednosti!',
    examples:[
      {
        title:'Množenje dva i više celih brojeva',
        statement:'Izračunaj: a) (−8) · 7;  b) (−9) · (−6);  c) (−4) · 7 · (−25) · (−3).',
        steps:[
          'a) Različiti znaci → minus: −(8 · 7) = −56.',
          'b) Isti znaci → plus: +(9 · 6) = 54.',
          'c) Ima 3 negativna činioca (neparan broj) → znak je −.',
          'c) Grupišemo 4 · 25 = 100 i 7 · 3 = 21 → −(100 · 21) = −2.100.'
        ],
        answer:'a) −56;  b) 54;  c) −2.100.'
      },
      {
        title:'Distributivnost — izvlačenje zajedničkog činioca',
        statement:'Izračunaj na najlakši način: (−23) · 47 + (−23) · (−37).',
        steps:[
          'Zajednički činilac je (−23) — izvučemo ga ispred zagrade.',
          '(−23) · (47 + (−37)) = (−23) · (47 − 37).',
          'U zagradi je 10, pa je (−23) · 10 = −230.'
        ],
        answer:'−230.'
      },
      {
        title:'Proizvod celih brojeva u intervalu',
        statement:'Izračunaj proizvod svih celih brojeva x za koje važi −7 < x < 5.',
        steps:[
          'Skup celih brojeva strogo između −7 i 5 je {−6, −5, −4, −3, −2, −1, 0, 1, 2, 3, 4}.',
          'Primetimo da se među činiocima nalazi broj 0!',
          'Pošto je jedan činilac nula, ceo proizvod jednak je 0.'
        ],
        answer:'0.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) (−6) · 9;  b) (−11) · (−8);  c) 15 · (−4);  d) (−1) · (−27).',hint:'Prvo odredi znak (+ za iste, − za različite), pa pomnoži brojeve.',steps:['a) Različiti znaci: −54.','b) Isti znaci: +88.','c) Različiti znaci: −60.','d) Isti znaci: +27.'],answer:'a) −54;  b) 88;  c) −60;  d) 27.'},
      {level:'basic',prompt:'Odredi znak i izračunaj proizvod: a) (−2) · (−5) · (−3);  b) (−4) · 3 · (−5) · 2.',hint:'Prebroj negativne činioce: paran broj daje +, neparan −.',steps:['a) 3 minusa (neparan) → −(2 · 5 · 3) = −30.','b) 2 minusa (paran) → +(4 · 5 · 3 · 2) = +120.'],answer:'a) −30;  b) 120.'},
      {level:'medium',prompt:'Primenom distributivnosti izračunaj: a) (−18) · 64 + (−18) · 36;  b) 35 · (−14) − 35 · (−24).',hint:'Izvuci zajednički činilac ispred zagrade.',steps:['a) (−18) · (64 + 36) = (−18) · 100 = −1.800.','b) 35 · (−14 − (−24)) = 35 · (−14 + 24) = 35 · 10 = 350.'],answer:'a) −1.800;  b) 350.'},
      {level:'medium',prompt:'Izračunaj proizvod svih celih brojeva x za koje važi 1 ≤ |x| ≤ 3.',hint:'Zapiši sve cele brojeve sa apsolutnom vrednošću 1, 2 ili 3 (nula nije uključena!).',steps:['Brojevi su −3, −2, −1, 1, 2, 3 (3 negativna činioca → znak je −).','Apsolutni proizvod: (1 · 2 · 3) · (1 · 2 · 3) = 6 · 6 = 36, sa znakom minus: −36.'],answer:'−36.'},
      {level:'advanced',prompt:'Ako je a · b = −24 i a · c = 16, izračunaj vrednost izraza a · (b − c) i a · (2b + 3c).',hint:'Oslobodi se zagrada distributivnošću pa uvrsti date proizvode!',steps:['a · (b − c) = a · b − a · c = −24 − 16 = −40.','a · (2b + 3c) = 2 · (a · b) + 3 · (a · c) = 2 · (−24) + 3 · 16 = −48 + 48 = 0.'],answer:'−40  i  0.'},
      {level:'advanced',prompt:'Odredi sve parove celih brojeva (a, b) takve da je a · b = −6 i a < b.',hint:'Pronađi sve pozitivne i negativne delioce broja 6 tako da jedan bude negativan, a drugi pozitivan.',steps:['Pošto je proizvod negativan i a < b, mora biti a < 0 i b > 0.','Mogući parovi: (−6, 1), (−3, 2), (−2, 3), (−1, 6).'],answer:'(−6, 1), (−3, 2), (−2, 3), (−1, 6).'}
    ]
  },

  'g6-deljenje-celih':{
    richMode:true,
    svg:SVGS['g6-deljenje-celih'],
    summary:'Deljenje celih brojeva prati isto pravilo znakova kao množenje, uz strogo pravilo da deljenje nulom nije definisano.',
    realLife:'Ako je temperatura za 6 sati ravnomerno pala za −18 °C, prosečna promena po satu je (−18) : 6 = −3 °C na sat.',
    goals:[
      'Da primenjuješ pravilo znakova pri deljenju dva cela broja',
      'Da razlikuješ 0 : a = 0 (za a ≠ 0) od nemogućeg deljenja a : 0',
      'Da koristiš vezu deljenja i množenja (a : b = c ⇔ a = b · c) za proveru i nepoznate'
    ],
    keyIdea:'Količnik dva cela broja ISTIH znakova je pozitivan (+), a RAZLIČITIH znakova je negativan (−). Delilac nikada ne sme biti nula (b ≠ 0)!',
    formula:'a : b = c  ⇔  a = b · c  (b ≠ 0)   |   0 : a = 0 (a ≠ 0)',
    keyFacts:[
      'Isti znaci → količnik je pozitivan: (−24) : (−6) = +4.',
      'Različiti znaci → količnik je negativan: (−24) : 6 = −4 i 24 : (−6) = −4.',
      'Nula podeljena bilo kojim nenultim brojem je 0: 0 : (−15) = 0.',
      'Deljenje nulom (a : 0) je ZABRANJENO (nije definisano)!'
    ],
    visualTitle:'Svi slučajevi deljenja u skupu Z',
    visualLead:'Pravilo znakova je identično množenju — samo pazi na nulu:',
    cases:[
      {label:'Isti znaci (+:+ ili −:−)',rule:'Količnik je pozitivan (+).',example:'(−36) : (−9) = +4'},
      {label:'Različiti znaci (+:− ili −:+)',rule:'Količnik je negativan (−).',example:'(−36) : 9 = −4'},
      {label:'Nula kao deljenik (0 : a, a ≠ 0)',rule:'Količnik je uvek 0.',example:'0 : (−7) = 0'},
      {label:'Nula kao delilac (a : 0)',rule:'Nije definisano (nema smisla)!',example:'(−7) : 0  — nemoguće!'}
    ],
    strategy:[
      'Prvo proveri da delilac nije 0.',
      'Odredi znak količnika (isti znaci → +, različiti → −).',
      'Podeli apsolutne vrednosti.',
      'Proveri množenjem: delilac · količnik mora dati tačno deljenik (sa sve znakom!).'
    ],
    checkTip:'Brza provera: pomnoži svoj rezultat deliocem! Ako dobiješ (−56) : (−7) = +8, proveri: (−7) · (+8) = −56 ✓',
    pitfall:'Deljenje NIJE asocijativno! Izraz (−48) : (−6) : (−2) mora se računati SLEVA NADESNO: prvo (−48) : (−6) = 8, pa 8 : (−2) = −4 (nikako prvo (−6) : (−2)!).',
    wrongRight:[
      {wrong:'(−48) : (−6) : (−2) = (−48) : 3 = −16',right:'(−48) : (−6) : (−2) = 8 : (−2) = −4',why:'Uzastopno deljenje se UVEK računa sleva nadesno!'},
      {wrong:'(−15) : 0 = 0',right:'(−15) : 0 nije definisano',why:'Nijedan broj pomnožen nulom ne daje −15 — deljenje nulom ne postoji.'}
    ],
    quickChecks:[
      {q:'Koliko je (−72) : (−8)?',a:'+9 (isti znaci → plus; provera: (−8) · 9 = −72).'},
      {q:'Koliko je (−60) : 5 : (−3)?',a:'+4 (sleva nadesno: (−60) : 5 = −12, zatim (−12) : (−3) = +4).'}
    ],
    remember:'Isti znaci → +, različiti znaci → −; uzastopno deljenje uvek sleva nadesno; nulom se NIKADA ne deli!',
    examples:[
      {
        title:'Deljenje celih brojeva i provera',
        statement:'Izračunaj i proveri množenjem: a) (−63) : 9;  b) (−84) : (−12);  c) 0 : (−19).',
        steps:[
          'a) Različiti znaci → −7. Provera: 9 · (−7) = −63 ✓.',
          'b) Isti znaci → +7. Provera: (−12) · 7 = −84 ✓.',
          'c) Nula podeljena nenultim brojem je 0. Provera: (−19) · 0 = 0 ✓.'
        ],
        answer:'a) −7;  b) 7;  c) 0.'
      },
      {
        title:'Uzastopno deljenje i množenje sleva nadesno',
        statement:'Izračunaj: (−96) : (−8) : (−4) · (−5).',
        steps:[
          'Računamo strogo sleva nadesno jer su sve operacije istog prioriteta:',
          '(−96) : (−8) = +12.',
          '12 : (−4) = −3.',
          '(−3) · (−5) = +15.'
        ],
        answer:'15.'
      },
      {
        title:'Prosečna temperatura za 5 dana',
        statement:'U pet zimskih dana izmerene su temperature: −8 °C, −5 °C, +1 °C, −6 °C i −2 °C. Odredi prosečnu temperaturu za tih 5 dana.',
        steps:[
          'Izračunamo zbir svih 5 temperatura: (−8) + (−5) + 1 + (−6) + (−2).',
          'Negativni zajedno: −8 − 5 − 6 − 2 = −21; sa +1 dobijamo −21 + 1 = −20 °C.',
          'Podelimo zbir brojem dana (5): (−20) : 5 = −4 °C.'
        ],
        answer:'Prosečna temperatura je −4 °C.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) (−45) : 5;  b) (−54) : (−6);  c) 72 : (−8);  d) 0 : (−13).',hint:'Prvo znak (isti → +, različiti → −), pa količnik.',steps:['a) −9.','b) +9.','c) −9.','d) 0.'],answer:'a) −9;  b) 9;  c) −9;  d) 0.'},
      {level:'basic',prompt:'Odredi nepoznati broj u jednakostima: a) ___ : (−6) = 8;  b) (−75) : ___ = 15.',hint:'Koristi vezu: deljenik = delilac · količnik, delilac = deljenik : količnik.',steps:['a) (−6) · 8 = −48.','b) (−75) : 15 = −5.'],answer:'a) −48;  b) −5.'},
      {level:'medium',prompt:'Izračunaj sleva nadesno: a) (−120) : 6 : (−4);  b) 144 : (−12) · (−3) : (−9).',hint:'Ne preskači redosled — radi tačno sleva nadesno!',steps:['a) (−120) : 6 = −20, pa (−20) : (−4) = +5.','b) 144 : (−12) = −12; (−12) · (−3) = 36; 36 : (−9) = −4.'],answer:'a) 5;  b) −4.'},
      {level:'medium',prompt:'Izračunaj na dva načina: (−42 + 28 − 14) : (−7).',hint:'Prvi način: izračunaj u zagradi pa podeli; drugi način: podeli svaki sabirak posebno sa −7.',steps:['1. način: (−42 + 28 − 14) = −28, pa (−28) : (−7) = 4.','2. način: (−42):(−7) + 28:(−7) − 14:(−7) = 6 − 4 + 2 = 4.'],answer:'4.'},
      {level:'advanced',prompt:'Odredi sve cele brojeve x za koje je količnik 12 : x ceo broj.',hint:'x mora biti delilac broja 12 — i pozitivan i negativan!',steps:['Pozitivni delioci broja 12 su 1, 2, 3, 4, 6, 12.','Negativni delioci su −1, −2, −3, −4, −6, −12.','Ukupno postoji 12 takvih celih brojeva.'],answer:'x ∈ {±1, ±2, ±3, ±4, ±6, ±12} (12 brojeva).'},
      {level:'advanced',prompt:'Za koji ceo broj a važi da je (a − 5) : (−4) = 7?',hint:'Prvo izračunaj vrednost cele zagrade (a − 5) množenjem (−4) · 7.',steps:['a − 5 = (−4) · 7 = −28.','a = −28 + 5 = −23.','Provera: (−23 − 5) : (−4) = (−28) : (−4) = 7 ✓.'],answer:'a = −23.'}
    ]
  },

  'g6-izrazi-celi':{
    richMode:true,
    svg:SVGS['g6-izrazi-celi'],
    summary:'U složenim brojevnim izrazima u Z ključ su tačan redosled operacija, pažljiv rad sa zagradama, apsolutnim vrednostima i razlika između (−a)² i −a².',
    realLife:'Svaki programski kod i digitron prate strog redosled operacija: jedna pogrešno shvaćena zagrada ili znak stepena potpuno menja konačan rezultat proračuna!',
    goals:[
      'Da poštuješ tačan redosled: zagrade i | | → stepeni → množenje/deljenje → sabiranje/oduzimanje',
      'Da nepogrešivo razlikuješ (−a)² = +a² od −a² = −(a²) i (−a)³ = −a³',
      'Da uredno zapisuješ složene izraze red po red u svesci bez preskakanja koraka'
    ],
    keyIdea:'Redosled operacija u Z je: 1) zagrade ( ), [ ] i apsolutne vrednosti | |; 2) stepeni; 3) množenje i deljenje sleva nadesno; 4) sabiranje i oduzimanje sleva nadesno.',
    formula:'(−a)² = +a² ≠ −a² = −(a²) (a ≠ 0)   |   (−a)³ = −a³',
    keyFacts:[
      'Paran stepen negativnog broja u zagradi je pozitivan: (−2)⁴ = +16.',
      'Neparan stepen negativnog broja je negativan: (−2)³ = −8.',
      'Bez zagrade, minus se NE stepenuje: −2⁴ = −(2⁴) = −16!',
      'Uvek podvuci operaciju koju radiš u tom redu — to smanjuje greške na minimum.'
    ],
    visualTitle:'Najvažnije razlike u brojevnim izrazima',
    visualLead:'Ove četiri situacije najčešće prave razliku između ocene 4 i čiste petice na pismenom:',
    cases:[
      {label:'(−3)² naspram −3²',rule:'Zagrada uključuje minus u kvadriranje; bez zagrade minus ostaje ispred.',example:'(−3)² = 9,  ali  −3² = −9'},
      {label:'Neparan stepen (−2)³',rule:'Tri minusa daju negativan rezultat.',example:'(−2)³ = (−2)·(−2)·(−2) = −8'},
      {label:'Oduzimanje pre množenja? NE!',rule:'U 10 − 3 · (−4) prvo se množi −3 · (−4) = +12!',example:'10 − 3·(−4) = 10 + 12 = 22'},
      {label:'Apsolutna vrednost u izrazu',rule:'Izračunaj ceo izraz unutar | | pre skidanja crta.',example:'|3 − 11| · (−2) = 8 · (−2) = −16'}
    ],
    strategy:[
      'Prepiši izraz uredno i u svakom redu podvuci šta računaš prvo.',
      'Prvo sredi najunutrašnjije zagrade ( ) i izraze unutar | |.',
      'Zatim izračunaj sve stepene pazeći na zagrade oko minusa.',
      'Tek posle svih množenja i deljenja (sleva nadesno) izračunaj konačan algebarski zbir.'
    ],
    checkTip:'Posle svakog reda proveri znakove! Posebno obrati pažnju na šablon „… − a · (−b)“ gde minus puta minus prelazi u +a·b.',
    pitfall:'Klasična greška: u izrazu 12 − 4 · (−3) učenici prvo oduzmu 12 − 4 = 8 pa množe sa −3 i dobiju −24. Tačno je: prvo množenje 4 · (−3) = −12, zatim 12 − (−12) = 24!',
    wrongRight:[
      {wrong:'12 − 4 · (−3) = 8 · (−3) = −24',right:'12 − 4 · (−3) = 12 − (−12) = 24',why:'Množenje ima prednost u odnosu na oduzimanje!'},
      {wrong:'−5² + (−5)² = 25 + 25 = 50',right:'−5² + (−5)² = −25 + 25 = 0',why:'Bez zagrade je −5² = −25, a sa zagradom (−5)² = +25.'}
    ],
    quickChecks:[
      {q:'Koliko je −2³ + (−2)²?',a:'−4 (jer je −2³ = −8, a (−2)² = +4, pa −8 + 4 = −4).'},
      {q:'Koliko je 6 − 2 · (3 − 8)?',a:'16 (zagrada: 3 − 8 = −5; množenje: −2 · (−5) = +10; 6 + 10 = 16).'}
    ],
    remember:'Zagrade i | | → stepeni (pazi na (−a)² vs −a²!) → množenje i deljenje → sabiranje i oduzimanje.',
    examples:[
      {
        title:'Izraz sa množenjem, deljenjem i zagradama',
        statement:'Izračunaj: 18 − 4 · (7 − 12) + (−36) : 9.',
        steps:[
          'Zagrada: 7 − 12 = −5.',
          'Množenje i deljenje: 4 · (−5) = −20  i  (−36) : 9 = −4.',
          'Uvrstimo: 18 − (−20) + (−4) = 18 + 20 − 4.',
          'Konačno: 38 − 4 = 34.'
        ],
        answer:'34.'
      },
      {
        title:'Izraz sa stepenima negativnih brojeva',
        statement:'Izračunaj: (−3)² − (−2)³ − 4² + (−1)⁵.',
        steps:[
          'Izračunamo svaki stepen pažljivo: (−3)² = 9;  (−2)³ = −8;  4² = 16 (pa −4² = −16);  (−1)⁵ = −1.',
          'Zamenimo u izraz: 9 − (−8) − 16 + (−1).',
          'Oslobodimo se duplih znakova: 9 + 8 − 16 − 1.',
          'Izračunamo: 17 − 17 = 0.'
        ],
        answer:'0.'
      },
      {
        title:'Složeniji izraz sa uglastom zagradom i apsolutnom vrednošću',
        statement:'Izračunaj: −2 · [15 − |4 − 13| · 3] + (−24) : (−6).',
        steps:[
          'Unutar apsolutne vrednosti: |4 − 13| = |−9| = 9.',
          'Unutar uglaste zagrade prvo množenje: 9 · 3 = 27, zatim 15 − 27 = −12.',
          'Spoljašnje množenje i deljenje: −2 · (−12) = +24  i  (−24) : (−6) = +4.',
          'Zbir: 24 + 4 = 28.'
        ],
        answer:'28.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) 14 − 5 · (−3);  b) (−28) : 7 − 6 · (−2).',hint:'Prvo množenje i deljenje, pa tek onda sabiranje i oduzimanje.',steps:['a) 5 · (−3) = −15, pa 14 − (−15) = 14 + 15 = 29.','b) (−28) : 7 = −4 i 6 · (−2) = −12, pa −4 − (−12) = −4 + 12 = 8.'],answer:'a) 29;  b) 8.'},
      {level:'basic',prompt:'Izračunaj: a) (−4)² − 4²;  b) (−3)³ + (−2)⁴.',hint:'Pazi na zagradu kod (−4)² i −4²!',steps:['a) (−4)² = 16, a 4² = 16, pa 16 − 16 = 0.','b) (−3)³ = −27 i (−2)⁴ = 16, pa −27 + 16 = −11.'],answer:'a) 0;  b) −11.'},
      {level:'medium',prompt:'Izračunaj: 25 − 3 · [8 − (2 − 7) · 2].',hint:'Prvo (2 − 7) = −5, pa množenje sa 2 unutar uglaste zagrade!',steps:['(2 − 7) = −5;  (−5) · 2 = −10.','Uglasta zagrada: 8 − (−10) = 18.','25 − 3 · 18 = 25 − 54 = −29.'],answer:'−29.'},
      {level:'medium',prompt:'Izračunaj: |−12 + 5| · (−4) − (−45) : |−9|.',hint:'Izračunaj obe apsolutne vrednosti prvo.',steps:['|−12 + 5| = |−7| = 7  i  |−9| = 9.','7 · (−4) = −28  i  (−45) : 9 = −5.','−28 − (−5) = −28 + 5 = −23.'],answer:'−23.'},
      {level:'advanced',prompt:'Izračunaj: [(−2)³ · 5 + 34]² : (−9) − (−1)¹⁰⁰.',hint:'Prvo izračunaj vrednost uglaste zagrade, pa je kvadriraj; (−1)¹⁰⁰ = +1 (paran izložilac!).',steps:['(−2)³ · 5 = −8 · 5 = −40;  −40 + 34 = −6.','(−6)² = 36;  36 : (−9) = −4.','(−1)¹⁰⁰ = 1, pa −4 − 1 = −5.'],answer:'−5.'},
      {level:'advanced',prompt:'Ako je x = −3 i y = 4, izračunaj vrednost izraza: x² − 2 · x · y − y².',hint:'Kada menjaš negativan broj x = −3, OBAVEZNO ga stavi u zagradu: (−3)²!',steps:['(−3)² − 2 · (−3) · 4 − 4² = 9 − (−24) − 16.','= 9 + 24 − 16 = 33 − 16 = 17.'],answer:'17.'}
    ]
  },

  'g6-jednacine-celi':{
    richMode:true,
    svg:SVGS['g6-jednacine-celi'],
    summary:'Rešavanje jednačina i nejednačina u skupu Z koristi prebacivanje članova sa promenom znaka i ključno pravilo: deljenje nejednačine negativnim brojem okreće znak nejednakosti!',
    realLife:'Ako u novčaniku imaš dug, pa posle 3 jednake uplate konačno izađeš u plus (3x − 1200 > 0), jednačine i nejednačine u Z ti tačno pokazuju najmanji iznos uplate!',
    goals:[
      'Da rešiš jednačine oblika a · x + b = c u skupu Z (uključujući slučaj kad rešenje nije ceo broj!)',
      'Da rešiš nejednačine u Z i zapišeš skup rešenja u vitičastim zagradama',
      'Da zapamtiš zlatno pravilo: množenje/deljenje nejednačine negativnim brojem MENJA SMER znaka'
    ],
    keyIdea:'U jednačini član koji prelazi na drugu stranu menja znak. U nejednačini važi isto, ALI ako obe strane množimo ili delimo NEGATIVNIM brojem, znak < prelazi u > (i ≤ u ≥)!',
    formula:'a·x + b = c ⇒ x = (c − b) : a   |   −a·x < b (a > 0) ⇒ x > −b : a',
    keyFacts:[
      'Jednačina u skupu Z ima rešenje samo ako je količnik (c − b) : a ceo broj; inače je S = ∅!',
      'Sabiranje ili oduzimanje istog broja sa obe strane NE menja smer nejednačine.',
      'Množenje ili deljenje POZITIVNIM brojem NE menja smer nejednačine.',
      'Množenje ili deljenje NEGATIVNIM brojem OBAVEZNO okreće smer znaka (< ↔ >, ≤ ↔ ≥)!'
    ],
    visualTitle:'Četiri situacije u jednačinama i nejednačinama u Z',
    visualLead:'Obrati posebnu pažnju na znak koeficijenta uz x i na to da tražimo rešenja u skupu Z:',
    cases:[
      {label:'Jednačina sa negativnim rešenjem',rule:'Prebaci stalni član sa promenom znaka, pa podeli.',example:'3x + 14 = −7 ⇒ 3x = −21 ⇒ x = −7'},
      {label:'Jednačina bez rešenja u Z',rule:'Ako deljenje ima ostatak, u skupu Z nema rešenja!',example:'4x = −10 ⇒ x ∉ Z ⇒ S = ∅'},
      {label:'Nejednačina (+ koeficijent)',rule:'Deljenje pozitivnim brojem čuva smer znaka.',example:'2x ≤ −6 ⇒ x ≤ −3;  S = {…, −5, −4, −3}'},
      {label:'Nejednačina (− koeficijent!)',rule:'Deljenje negativnim brojem OKREĆE smer znaka!',example:'−3x < 12 ⇒ x > −4;  S = {−3, −2, −1, …}'}
    ],
    strategy:[
      'Ako je nepoznata x unutar zagrade (npr. 4 · (x + 5) − 7 = −19), rešavaj korak po korak spolja ka unutra (veza između operacija).',
      'Odvoji član sa nepoznatom x na levoj strani, a poznate brojeve prebaci na desnu stranu (sa promenom znaka).',
      'Podeli obe strane brojem uz x — ako je taj broj NEGATIVAN i radiš nejednačinu, ODMAH okreni znak!',
      'Kod jednačine uradi proveru zamenom; kod nejednačine proveri bar jedan broj iz skupa rešenja!'
    ],
    checkTip:'Najbolja provera za nejednačinu: ubaci jedan broj iz tvog skupa rešenja (npr. x = 0 ako je u skupu!) u POČETNU nejednačinu — mora biti tačna!',
    pitfall:'Zaboravljanje okretanja znaka kod deljenja negativnim brojem: iz −2x < 6 učenici napišu x < −3. Brza provera sa x = −4 daje −2·(−4) = +8 < 6 — NETAČNO! Tačno je x > −3.',
    wrongRight:[
      {wrong:'−2x < 6  ⇒  x < −3',right:'−2x < 6  ⇒  x > −3',why:'Delimo sa −2 (negativan broj!), pa < obavezno prelazi u >.'},
      {wrong:'5x = −12 ima rešenje u Z',right:'S = ∅ u skupu Z',why:'−12 nije deljivo sa 5, pa u skupu celih brojeva Z jednačina nema rešenja.'}
    ],
    quickChecks:[
      {q:'Reši jednačinu: −4x + 5 = 21.',a:'x = −4 (jer je −4x = 16 ⇒ x = 16 : (−4) = −4).'},
      {q:'Koji je najmanji ceo broj koji zadovoljava −2x ≤ 8?',a:'−4 (delimo sa −2 i okrećemo znak: x ≥ −4, pa je najmanji ceo broj −4).'}
    ],
    remember:'Prebacivanjem član menja znak; kod nejednačine deljenje NEGATIVNIM brojem uvek okreće smer znaka!',
    examples:[
      {
        title:'Dvostepena jednačina sa zagradom u Z',
        statement:'Reši jednačinu u skupu Z i proveri: 4 · (x + 5) − 7 = −19.',
        steps:[
          'Prebacimo −7 na desnu stranu kao +7: 4 · (x + 5) = −19 + 7 = −12.',
          'Podelimo obe strane sa 4: x + 5 = (−12) : 4 = −3.',
          'Prebacimo +5 kao −5: x = −3 − 5 = −8.',
          'Provera: 4 · (−8 + 5) − 7 = 4 · (−3) − 7 = −12 − 7 = −19 ✓.'
        ],
        answer:'x = −8.'
      },
      {
        title:'Nejednačina sa negativnim koeficijentom',
        statement:'Reši nejednačinu u skupu Z: −3 · x + 4 ≥ 19 i odredi najveće rešenje.',
        steps:[
          'Prebacimo +4 na desnu stranu: −3 · x ≥ 19 − 4 ⇒ −3 · x ≥ 15.',
          'Delimo obe strane sa −3 (NEGATIVAN broj!) → znak ≥ se okreće u ≤!',
          'x ≤ 15 : (−3) ⇒ x ≤ −5.',
          'Skup rešenja: S = {…, −7, −6, −5}; najveće celobrojno rešenje je −5.'
        ],
        answer:'x ≤ −5;  S = {…, −7, −6, −5};  najveće rešenje je −5.'
      },
      {
        title:'Tekstualni problem sa celim brojevima',
        statement:'Ako od trostrukog zamišljenog celog broja oduzmemo 11, dobijamo broj −32. Koji broj je zamišljen?',
        steps:[
          'Neka je zamišljeni ceo broj x.',
          'Postavimo jednačinu: 3 · x − 11 = −32.',
          '3 · x = −32 + 11 = −21.',
          'x = (−21) : 3 = −7. Provera: 3 · (−7) − 11 = −21 − 11 = −32 ✓.'
        ],
        answer:'Zamišljeni broj je −7.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Reši jednačine u skupu Z i proveri: a) x + 13 = 4;  b) x − 9 = −17;  c) −6 · x = 42.',hint:'Pazi na znake pri prebacivanju i deljenju negativnim brojem.',steps:['a) x = 4 − 13 = −9.','b) x = −17 + 9 = −8.','c) x = 42 : (−6) = −7.'],answer:'a) x = −9;  b) x = −8;  c) x = −7.'},
      {level:'basic',prompt:'Reši nejednačine u skupu Z: a) x + 5 < 2;  b) 4 · x ≥ −12.',hint:'U b) deliš pozitivnim brojem 4, pa smer ostaje isti.',steps:['a) x < 2 − 5 ⇒ x < −3;  S = {…, −6, −5, −4}.','b) x ≥ −3;  S = {−3, −2, −1, 0, …}.'],answer:'a) x < −3;  b) x ≥ −3.'},
      {level:'medium',prompt:'Reši jednačine u skupu Z: a) 5 · x + 18 = −7;  b) 14 − 3 · x = 35.',hint:'U b) odvoji −3 · x = 35 − 14, pa podeli sa −3.',steps:['a) 5 · x = −25 ⇒ x = −5.','b) −3 · x = 21 ⇒ x = 21 : (−3) = −7.'],answer:'a) x = −5;  b) x = −7.'},
      {level:'medium',prompt:'Reši nejednačinu −4 · x − 5 < 11 u skupu Z i odredi najmanje rešenje.',hint:'Posle −4 · x < 16 podeli sa −4 i OBAVEZNO okreni znak < u >!',steps:['−4 · x < 11 + 5 ⇒ −4 · x < 16.','Delimo sa −4 i okrećemo znak: x > −4.','S = {−3, −2, −1, …}; najmanje rešenje je −3.'],answer:'x > −4;  najmanje rešenje je −3.'},
      {level:'advanced',prompt:'Reši u skupu Z jednačinu i proveri rešenje: 12 − 4 · (2 · x + 5) = 40.',hint:'Posmatraj ceo proizvod 4 · (2 · x + 5) kao nepoznati umanjilac, pa rešavaj korak po korak spolja ka unutra!',steps:['4 · (2 · x + 5) = 12 − 40 = −28.','Podelimo sa 4: 2 · x + 5 = (−28) : 4 = −7.','2 · x = −7 − 5 = −12 ⇒ x = (−12) : 2 = −6.','Provera: 12 − 4 · (2 · (−6) + 5) = 12 − 4 · (−7) = 12 + 28 = 40 ✓.'],answer:'x = −6.'},
      {level:'advanced',prompt:'Odredi sve cele brojeve x za koje istovremeno važe −2 · x ≤ 6 i x + 4 < 5.',hint:'Reši svaku nejednačinu posebno, pa nađi presek njihova dva skupa rešenja.',steps:['Iz −2 · x ≤ 6 deljenjem sa −2 dobijamo x ≥ −3.','Iz x + 4 < 5 dobijamo x < 1.','Zajednička celobrojna rešenja: −3 ≤ x < 1, tj. S = {−3, −2, −1, 0}.'],answer:'S = {−3, −2, −1, 0}.'}
    ]
  }
});

/* Registracija lekcija oblasti u katalogu 6. razreda */
const items=[
  ['g6-skup-celih',null,L('Skup celih brojeva i brojevna prava','Скуп целих бројева и бројевна права')],
  ['g6-suprotni-apsolutna',null,L('Suprotni brojevi i apsolutna vrednost','Супротни бројеви и апсолутна вредност')],
  ['g6-uporedjivanje-celih',null,L('Upoređivanje celih brojeva','Упоређивање целих бројева')],
  ['g6-sabiranje-celih',null,L('Sabiranje celih brojeva','Сабирање целих бројева')],
  ['g6-oduzimanje-celih',null,L('Oduzimanje celih brojeva i rastojanje','Одузимање целих бројева и растојање')],
  ['g6-zagrade-celi',null,L('Sabiranje i oduzimanje — zagrade','Сабирање и одузимање — заграде')],
  ['g6-mnozenje-celih',null,L('Množenje celih brojeva','Множење целих бројева')],
  ['g6-deljenje-celih',null,L('Deljenje celih brojeva','Дељење целих бројева')],
  ['g6-izrazi-celi',null,L('Brojevni izrazi u skupu Z','Бројевни изрази у скупу Z')],
  ['g6-jednacine-celi',null,L('Jednačine i nejednačine u skupu Z','Једначине и неједначине у скупу Z')],
  ['g6-priprema-pismeni-1',null,L('Priprema za 1. pismeni zadatak','Припрема за 1. писмени задатак'),'practice'],
  ['g6-test-celi',null,L('Završni test — Celi brojevi','Завршни тест — Цели бројеви'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test za rad u svesci (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест за рад у свесци (Група А и Група Б · 100 поена · А4 штампа).')
      : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G6.registerAreaModule('celi-brojevi',{items,lessons});

/* Registracija lekcija u globalnoj pretrazi */
if(window.MatematikONSearch?.registerItems){
  window.MatematikONSearch.registerItems(
    items.map(([id,,title,kind])=>({
      id,
      url:`/lekcija.html?razred=6&id=${id}`,
      area:'razred6',
      kind:kind==='test'?'test':'lesson',
      t:L(`6. razred: ${title[0]}`,`6. разред: ${title[1]}`),
      k:`6 razred sesti celi brojevi skup Z ${title[0].toLowerCase()}`
    }))
  );
}
})();
