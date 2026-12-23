(function(){
const H=window.MatematikONWorkbookHelpers;
const G6=window.MatematikONG6Catalog;
if(!H||!G6)return;
const L=(lat,cyrl)=>[lat,cyrl];
const R=H.register;

/* Pomoćni SVG generatori za 10 lekcija oblasti Racionalni brojevi — Light/Dark i PNG/PPTX spremni */
function svgBase(inner,aria){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-label="${aria}"><rect width="480" height="300" rx="18" fill="var(--ppt-svg-bg)"/><rect x="14" y="14" width="452" height="272" rx="14" fill="var(--ppt-svg-card)" stroke="#c7bdf2" stroke-width="1.5"/>${inner}</svg>`;
}

function qLineSvg(min,max,points,caption){
  const x0=44,x1=436,y=176,span=max-min;
  const px=v=>Math.round(x0+((v-min)/span)*(x1-x0));
  let ticks='';
  for(let v=min;v<=max;v++){
    const x=px(v);
    const isZero=v===0;
    ticks+=`<line x1="${x}" y1="${isZero?y-14:y-9}" x2="${x}" y2="${isZero?y+14:y+9}" stroke="${isZero?'#0d6e7a':'var(--ppt-svg-ink)'}" stroke-width="${isZero?3:2}"/>`;
    ticks+=`<text x="${x}" y="${y+32}" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="${isZero?800:700}" fill="${v<0?'#e11d48':isZero?'#0d6e7a':'#059669'}">${v<0?'−'+Math.abs(v):v}</text>`;
  }
  const dots=(points||[]).map(p=>{
    const x=px(p.v);
    const dy=p.dy||-22;
    return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y+dy+10}" stroke="${p.c||'#5528c9'}" stroke-width="1.8" stroke-dasharray="3 2"/><circle cx="${x}" cy="${y}" r="7" fill="${p.c||'#5528c9'}" stroke="#fff" stroke-width="2.2"/><text x="${x}" y="${y+dy}" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="${p.c||'#5528c9'}">${p.lbl}</text>`;
  }).join('');
  const axis=`<line x1="26" y1="${y}" x2="454" y2="${y}" stroke="var(--ppt-svg-ink)" stroke-width="2.6"/><polygon points="458,${y} 446,${y-6} 446,${y+6}" fill="var(--ppt-svg-ink)"/><polygon points="22,${y} 34,${y-6} 34,${y+6}" fill="var(--ppt-svg-ink)"/>`;
  const cap=caption?`<text x="240" y="256" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-muted)">${caption}</text>`:'';
  return svgBase(axis+ticks+dots+cap,caption||'Brojevna prava Q');
}

const SVGS={
  'g6-skup-racionalnih':s=>svgBase(`
    <ellipse cx="240" cy="146" rx="196" ry="96" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="2.4"/>
    <ellipse cx="214" cy="150" rx="134" ry="70" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="2.2"/>
    <ellipse cx="182" cy="154" rx="76" ry="44" fill="rgba(5,150,105,0.16)" stroke="#059669" stroke-width="2.2"/>
    <text x="182" y="144" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#059669">N</text>
    <text x="182" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">1, 2, 3, …</text>
    <text x="296" y="138" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="#5528c9">Z</text>
    <text x="296" y="162" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-ink)">0, −1, −5</text>
    <text x="392" y="132" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="#0d6e7a">Q</text>
    <text x="386" y="158" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="var(--ppt-svg-ink)">−3/4,  0,5</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#0d6e7a">N ⊂ Z ⊂ Q;   q = a/b  (a ∈ Z, b ∈ N)</text>
  `,'Skup racionalnih brojeva Q'),

  'g6-suprotni-apsolutna-q':s=>qLineSvg(-2,2,[{v:-1.25,c:'#e11d48',lbl:'−5/4 = −1,25',dy:-36},{v:1.25,c:'#059669',lbl:'+5/4 = +1,25',dy:-36}],s==='latn'?'Suprotni racionalni brojevi: |−5/4| = |+5/4| = 5/4':'Супротни рационални бројеви: |−5/4| = |+5/4| = 5/4'),

  'g6-ekvivalentni-decimalni':s=>svgBase(`
    <text x="240" y="48" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Skraćivanje i decimalni zapis':'Скраћивање и децимални запис'}</text>
    <rect x="26" y="72" width="428" height="78" rx="14" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="1.5"/>
    <text x="240" y="102" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'Skraćivanje sa NZD (vrednost ostaje ista!)':'Скраћивање са НЗД (вредност остаје иста!)'}</text>
    <text x="240" y="134" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" font-weight="800" fill="var(--ppt-svg-ink)">−18/24  =  −(18:6)/(24:6)  =  −3/4  =  −0,75</text>
    <rect x="26" y="168" width="428" height="86" rx="14" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="1.5"/>
    <text x="240" y="198" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">${s==='latn'?'Konačan vs Periodičan decimalni zapis':'Коначан vs Периодичан децимални запис'}</text>
    <text x="240" y="228" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-ink)">−3/8 = −0,375 (${s==='latn'?'samo 2 i 5':'само 2 и 5'});   −1/3 = −0,333… = −0,(3)</text>
  `,'Ekvivalentni razlomci i decimalni zapis'),

  'g6-uporedjivanje-q':s=>qLineSvg(-2,1,[{v:-1.5,c:'#e11d48',lbl:'−3/2',dy:-28},{v:-0.75,c:'#d97706',lbl:'−3/4',dy:-54},{v:-0.25,c:'#5528c9',lbl:'−1/4',dy:-28},{v:0.5,c:'#059669',lbl:'+1/2',dy:-36}],s==='latn'?'−3/2 &lt; −3/4 &lt; −1/4 &lt; 0 &lt; 1/2 (desnije = veći!)':'−3/2 &lt; −3/4 &lt; −1/4 &lt; 0 &lt; 1/2 (десније = већи!)'),

  'g6-sabiranje-oduzimanje-q':s=>svgBase(`
    <text x="240" y="48" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Sabiranje i oduzimanje u skupu Q':'Сабирање и одузимање у скупу Q'}</text>
    <rect x="26" y="72" width="428" height="62" rx="13" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a"/>
    <text x="240" y="109" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.8" font-weight="800" fill="var(--ppt-svg-ink)">1. ${s==='latn'?'NZS':'НЗС'}(4, 6) = 12  →  −3/4 + 5/6 = −9/12 + 10/12</text>
    <rect x="26" y="148" width="428" height="54" rx="13" fill="rgba(5,150,105,0.12)" stroke="#059669"/>
    <text x="240" y="181" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="#059669">2. (−9 + 10) / 12  =  +1/12</text>
    <rect x="26" y="216" width="428" height="44" rx="12" fill="rgba(225,29,72,0.11)" stroke="#e11d48"/>
    <text x="240" y="244" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'Oduzimanje: a − (−b) = a + b;  Na kraju UVEK skrati!':'Одузимање: a − (−b) = a + b;  На крају УВЕК скрати!'}</text>
  `,'Sabiranje i oduzimanje u Q'),

  'g6-mnozenje-q':s=>svgBase(`
    <text x="240" y="48" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Unakrsno skraćivanje PRE množenja':'Унакрсно скраћивање ПРЕ множења'}</text>
    <rect x="26" y="74" width="428" height="86" rx="14" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="1.5"/>
    <text x="240" y="106" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#5528c9">${s==='latn'?'1. Prvo odredi ZNAK: (−) · (−) = (+)':'1. Прво одреди ЗНАК: (−) · (−) = (+)'}</text>
    <text x="240" y="140" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.2" font-weight="800" fill="var(--ppt-svg-ink)">(−4/9) · (−3/8) = +(4·3)/(9·8) = +(1·1)/(3·2) = 1/6</text>
    <rect x="26" y="178" width="428" height="78" rx="14" fill="rgba(5,150,105,0.12)" stroke="#059669" stroke-width="1.5"/>
    <text x="240" y="208" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">${s==='latn'?'Recipročan broj (proizvod je uvek +1)':'Реципрочан број (производ је увек +1)'}</text>
    <text x="240" y="238" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">(−3/5) · (−5/3) = +1   (${s==='latn'?'isti znak!':'исти знак!'})</text>
  `,'Množenje racionalnih brojeva'),

  'g6-deljenje-q':s=>svgBase(`
    <text x="240" y="48" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Deljenje = množenje recipročnim brojem':'Дељење = множење реципрочним бројем'}</text>
    <rect x="26" y="74" width="428" height="84" rx="14" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="1.5"/>
    <text x="240" y="106" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.2" font-weight="800" fill="#0d6e7a">${s==='latn'?'Prvi OSTAVI  →  (:) promeni u (·)  →  Drugi OKRENI!':'Први ОСТАВИ  →  (:) промени у (·)  →  Други ОКРЕНИ!'}</text>
    <text x="240" y="138" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">(−5/6) : (10/9) = (−5/6) · (9/10) = −3/4</text>
    <rect x="26" y="176" width="428" height="80" rx="14" fill="rgba(225,29,72,0.11)" stroke="#e11d48" stroke-width="1.5"/>
    <text x="240" y="206" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">${s==='latn'?'Dvojni razlomak: spoljašnji gore, unutrašnji dole':'Двојни разломак: спољашњи горе, унутрашњи доле'}</text>
    <text x="240" y="236" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="var(--ppt-svg-ink)">(a/b) / (c/d) = (a · d) / (b · c)   (b, c, d ≠ 0)</text>
  `,'Deljenje racionalnih brojeva'),

  'g6-izrazi-q':s=>svgBase(`
    <text x="240" y="48" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Strategija za složene izraze u Q':'Стратегија за сложене изразе у Q'}</text>
    <rect x="24" y="68" width="432" height="44" rx="11" fill="rgba(13,110,122,0.14)" stroke="#0d6e7a"/><text x="240" y="96" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#0d6e7a">1. ${s==='latn'?'Ujednači zapis (sve u razlomke, mešovite u neprave)':'Уједначи запис (све у разломке, мешовите у неправе)'}</text>
    <rect x="24" y="122" width="432" height="44" rx="11" fill="rgba(85,40,201,0.14)" stroke="#5528c9"/><text x="240" y="150" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.2" font-weight="800" fill="#5528c9">2. ${s==='latn'?'Zagrade ( ) pa [ ], apsolutne | | i stepeni (−1/2)² = +1/4':'Заграде ( ) па [ ], апсолутне | | и степени (−1/2)² = +1/4'}</text>
    <rect x="24" y="176" width="432" height="44" rx="11" fill="rgba(5,150,105,0.14)" stroke="#059669"/><text x="240" y="204" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.2" font-weight="800" fill="#059669">3. ${s==='latn'?'Množenje i deljenje (uz skraćivanje!)':'Множење и дељење (уз скраћивање!)'}</text>
    <rect x="24" y="230" width="432" height="40" rx="11" fill="rgba(217,119,6,0.14)" stroke="#d97706"/><text x="240" y="256" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#b45309">4. ${s==='latn'?'Sabiranje i oduzimanje → konačan neskrativ oblik':'Сабирање и одузимање → коначан нескратив облик'}</text>
  `,'Složeni izrazi u Q'),

  'g6-jednacine-q':s=>svgBase(`
    <text x="240" y="48" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Trik za jednačine sa razlomcima: množenje sa NZS!':'Трик за једначине са разломцима: множење са НЗС!'}</text>
    <rect x="38" y="72" width="404" height="54" rx="12" fill="rgba(85,40,201,0.12)" stroke="#5528c9"/>
    <text x="240" y="105" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">x/2 − 1/3 = 5/6    |  · 6  (${s==='latn'?'NZS':'НЗС'} = 6)</text>
    <rect x="38" y="140" width="404" height="54" rx="12" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a"/>
    <text x="240" y="173" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="#0d6e7a">3x − 2 = 5   ⇒   3x = 7</text>
    <rect x="38" y="208" width="404" height="52" rx="12" fill="rgba(5,150,105,0.14)" stroke="#059669"/>
    <text x="240" y="240" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="#059669">x = 7/3 = 2 1/3   (${s==='latn'?'nema više razlomaka!':'нема више разломака!'})</text>
  `,'Jednačine u Q'),

  'g6-nejednacine-q':s=>svgBase(`
    <text x="240" y="48" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Nejednačine u Q i prikaz na brojevnoj pravoj':'Неједначине у Q и приказ на бројевној правој'}</text>
    <rect x="24" y="68" width="432" height="62" rx="12" fill="rgba(225,29,72,0.12)" stroke="#e11d48"/>
    <text x="240" y="96" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.2" font-weight="800" fill="#e11d48">−(2/3)x ≤ 4   |  · (−3/2)  ⇒  x ≥ −6  (${s==='latn'?'SMER SE OKREĆE!':'СМЕР СЕ ОКРЕЋЕ!'})</text>
    <text x="240" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Pun kružić ● za ≤, ≥;   Prazan kružić ○ za &lt;, &gt;':'Пун кружић ● за ≤, ≥;   Празан кружић ○ за &lt;, &gt;'}</text>
    <line x1="48" y1="198" x2="432" y2="198" stroke="var(--ppt-svg-ink)" stroke-width="2.6"/>
    <line x1="168" y1="198" x2="424" y2="198" stroke="#059669" stroke-width="6" opacity="0.55"/>
    <polygon points="436,198 424,192 424,204" fill="#059669"/>
    <circle cx="168" cy="198" r="7.5" fill="#059669" stroke="#fff" stroke-width="2"/>
    <text x="168" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#059669">−6</text>
    <line x1="312" y1="190" x2="312" y2="206" stroke="#5528c9" stroke-width="2.4"/>
    <text x="312" y="226" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14" font-weight="800" fill="#5528c9">0</text>
    <text x="240" y="262" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#059669">${s==='latn'?'Skup rešenja: svi racionalni brojevi x ≥ −6':'Скуп решења: сви рационални бројеви x ≥ −6'}</text>
  `,'Nejednačine u Q')
};

/* Registracija 10 opširnih 9-slajdnih lekcija oblasti Racionalni brojevi */
R({
  'g6-skup-racionalnih':{
    richMode:true,
    svg:SVGS['g6-skup-racionalnih'],
    summary:'Skup racionalnih brojeva Q čine svi brojevi koji se mogu zapisati kao razlomak a/b (gde je a ∈ Z, b ∈ N) — obuhvata sve cele brojeve, sve pozitivne i negativne razlomke i decimalne brojeve!',
    realLife:'Temperatura od −3,5 °C, pad cene akcije za −1/4 dinara ili dubina ronioca od −12,75 m nisu celi brojevi — upravo za takve precizne vrednosti nastao je skup racionalnih brojeva Q!',
    goals:[
      'Da razumeš definiciju skupa Q i vezu N ⊂ Z ⊂ Q',
      'Da odrediš da li dati broj pripada skupovima N, Z, Q⁻ ili Q⁺',
      'Da precizno predstaviš pozitivne i negativne racionalne brojeve na brojevnoj pravoj'
    ],
    keyIdea:'Svaki ceo broj n jeste racionalan (jer je n = n/1), ali racionalni brojevi popunjavaju i sav prostor između celih brojeva — uključujući i negativne razlomke levo od nule!',
    formula:'Q = { a/b | a ∈ Z, b ∈ N }   |   N ⊂ Z ⊂ Q   |   Q = Q⁻ ∪ {0} ∪ Q⁺',
    keyFacts:[
      'Slovo Q potiče od latinske reči „Quotient“ (količnik) — svaki racionalan broj je količnik dva cela broja (b ≠ 0).',
      'Svaki ceo broj je racionalan: −4 = −4/1 ∈ Q, 0 = 0/1 ∈ Q.',
      'Negativan mešoviti broj −2 1/4 nalazi se LEVO od −2 (između −3 i −2, NE između −2 i −1!).',
      'Između bilo koja dva racionalna broja postoji BESKONAČNO mnogo drugih racionalnih brojeva (gustina skupa Q).'
    ],
    visualTitle:'Odnosi skupova i položaj na brojevnoj pravoj',
    visualLead:'Četiri najvažnije činjenice o skupu Q:',
    cases:[
      {label:'N ⊂ Z ⊂ Q',rule:'Svaki prirodan je ceo, a svaki ceo je racionalan broj.',example:'5 ∈ N, Z, Q   ·   −3 ∈ Z, Q (ali −3 ∉ N)'},
      {label:'Pozitivni i negativni',rule:'Q⁺ su desno od 0, Q⁻ su levo od 0, a 0 nema znak.',example:'−2/3 ∈ Q⁻   ·   0,4 ∈ Q⁺   ·   0 ∉ Q⁻, 0 ∉ Q⁺'},
      {label:'Položaj −2 1/4',rule:'Od 0 ideš 2 jedinice ulevo do −2, pa JOŠ 1/4 ulevo ka −3!',example:'−3 < −2 1/4 < −2'},
      {label:'Deljenje nulom',rule:'Imenilac NIKADA ne sme biti 0 (izraz a/0 nije definisan!).',example:'0/5 = 0 ∈ Q, ali 5/0 NE POSTOJI'}
    ],
    strategy:[
      'Za određivanje pripadnosti skupu najpre sredi/skrati broj (npr. −12/4 = −3 jeste ceo broj: −3 ∈ Z!).',
      'Kada na brojevnoj pravoj crtaš negativan razlomak, pretvori ga u mešoviti broj pa idi od 0 ulevo za ceo deo, a onda JOŠ ulevo za razlomački deo!',
      'Podeok između dva susedna cela broja podeli na onoliko delova koliki je imenilac.',
      'Uvek proveri između koja dva susedna cela broja leži tvoja tačka.'
    ],
    checkTip:'Pazi na „prerušene“ cele brojeve! Razlomak −15/3 je zapravo −5, pa pripada i skupu Z i skupu Q!',
    pitfall:'Najčešća greška na brojevnoj pravoj: učenici stave −1 3/4 između −1 i 0 (umesto između −2 i −1)! Zapamti: minus važi za CEO broj −(1 + 3/4) = −1 − 3/4!',
    wrongRight:[
      {wrong:'Tačka −1 3/4 leži između −1 i 0.',right:'Tačka −1 3/4 leži između −2 i −1 (bliže broju −2)!',why:'Od −1 idemo još 3/4 ulevo ka −2.'},
      {wrong:'Broj −8/2 nije ceo broj jer je zapisan kao razlomak.',right:'−8/2 = −4 ∈ Z (i ∈ Q)!',why:'Pripadnost skupu zavisi od VREDNOSTI broja, a ne od načina zapisa.'}
    ],
    quickChecks:[
      {q:'Između koja dva uzastopna cela broja leži racionalan broj −11/4?',a:'−11/4 = −2 3/4, pa leži između −3 i −2.'},
      {q:'Da li je tačno da −12/3 ∈ Z?',a:'Da, jer je −12/3 = −4, a −4 jeste ceo broj.'}
    ],
    remember:'U skupu Q žive svi celi brojevi, razlomci i decimalni brojevi — a negativni mešoviti broj −a b/c uvek leži LEVO od −a!',
    examples:[
      {
        title:'Razvrstavanje brojeva u skupove N, Z, Q⁻ i Q⁺ (Osnovni)',
        statement:'Za brojeve −6/2, 0, 5/4, −0,7, 8/2 odredi kojim skupovima (N, Z, Q⁻, Q⁺, Q) pripadaju.',
        steps:[
          'Prvo pojednostavimo zapise: −6/2 = −3 i 8/2 = 4.',
          '−6/2 = −3 ∈ Z, Q⁻, Q (nije u N).  0 ∈ Z, Q (nije ni u Q⁻ ni u Q⁺).',
          '5/4 ∈ Q⁺, Q (nije u Z).  −0,7 ∈ Q⁻, Q.  8/2 = 4 ∈ N, Z, Q⁺, Q.'
        ],
        answer:'U N: {8/2}; u Z: {−6/2, 0, 8/2}; u Q⁻: {−6/2, −0,7}; u Q⁺: {5/4, 8/2}; svi su u Q.'
      },
      {
        title:'Susedni celi brojevi za negativan razlomak (Srednji)',
        statement:'Odredi dva uzastopna cela broja između kojih se nalaze brojevi: a) −17/5;  b) −0,35;  c) 19/6.',
        steps:[
          'a) −17/5 = −3 2/5 → ide ulevo iza −3, dakle −4 < −17/5 < −3.',
          'b) −0,35 je levo od 0 a desno od −1 → −1 < −0,35 < 0.',
          'c) 19/6 = 3 1/6 → 3 < 19/6 < 4.'
        ],
        answer:'a) između −4 i −3;  b) između −1 i 0;  c) između 3 i 4.'
      },
      {
        title:'Celi brojevi u racionalnom intervalu (Napredni)',
        statement:'Napiši skup svih celih brojeva x koji zadovoljavaju nejednakost −13/4 < x ≤ 7/3.',
        steps:[
          'Pretvorimo granice u mešovite brojeve: −13/4 = −3 1/4 = −3,25 i 7/3 = 2 1/3 ≈ 2,33.',
          'Prvi ceo broj desno od −3,25 je −3 (jer −3 > −3,25!).',
          'Poslednji ceo broj levo od 2,33 je 2.',
          'Dakle x ∈ {−3, −2, −1, 0, 1, 2} (ukupno 6 celih brojeva).'
        ],
        answer:'S = {−3, −2, −1, 0, 1, 2}.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Upiši znak ∈ ili ∉: a) −10/5 ___ Z;  b) −3/4 ___ Z;  c) 0 ___ Q⁺;  d) −2,5 ___ Q⁻.',hint:'U a) skrati −10/5 = −2; nula nema predznak!',steps:['a) −2 ∈ Z; b) −3/4 ∉ Z; c) 0 ∉ Q⁺; d) −2,5 ∈ Q⁻.'],answer:'a) ∈;  b) ∉;  c) ∉;  d) ∈.'},
      {level:'basic',prompt:'Između koja dva uzastopna cela broja leže brojevi: a) −7/2;  b) −5/6;  c) 11/4?',hint:'Pretvori neprave razlomke u mešovite brojeve.',steps:['a) −7/2 = −3 1/2 ⇒ između −4 i −3.','b) −5/6 ⇒ između −1 i 0.','c) 11/4 = 2 3/4 ⇒ između 2 i 3.'],answer:'a) −4 i −3;  b) −1 i 0;  c) 2 i 3.'},
      {level:'medium',prompt:'Na brojevnoj pravoj (jedinična duž 4 cm) označi tačke A(−3/4), B(1 1/2), C(−1 1/4) i D(−0,5).',hint:'1/4 jedinice je 1 cm, a 1/2 jedinice je 2 cm.',steps:['A je 3 cm levo od 0; D je 2 cm levo od 0; C je 5 cm levo od 0; B je 6 cm desno od 0.'],answer:'Poredak sleva nadesno: C(−1 1/4), A(−3/4), D(−0,5), 0, B(1 1/2).'},
      {level:'medium',prompt:'Odredi skup svih celih brojeva x za koje važi −9/2 < x < 5/2.',hint:'−9/2 = −4,5 i 5/2 = 2,5.',steps:['Celi brojevi strogo između −4,5 i 2,5 su −4, −3, −2, −1, 0, 1, 2.'],answer:'{−4, −3, −2, −1, 0, 1, 2}.'},
      {level:'advanced',prompt:'Za koje prirodne brojeve n je razlomak −18/n ceo broj? Ispiši sve te cele brojeve.',hint:'n mora biti delilac broja 18!',steps:['Delioci broja 18 su n ∈ {1, 2, 3, 6, 9, 18}.','Odgovarajući celi brojevi su −18, −9, −6, −3, −2, −1.'],answer:'n ∈ {1, 2, 3, 6, 9, 18} ⇒ vrednosti: −18, −9, −6, −3, −2, −1.'},
      {level:'advanced',prompt:'Odredi najveći ceo broj manji od −19/4 i najmanji ceo broj veći od −19/4.',hint:'−19/4 = −4,75 leži između −5 i −4.',steps:['−5 < −4,75 < −4.','Najveći ceo broj manji od −4,75 je −5, a najmanji ceo broj veći od −4,75 je −4.'],answer:'Manji: −5;  veći: −4.'}
    ]
  },

  'g6-suprotni-apsolutna-q':{
    richMode:true,
    svg:SVGS['g6-suprotni-apsolutna-q'],
    summary:'Suprotni racionalni brojevi imaju isti razlomak ali suprotan znak (zbir im je 0), a apsolutna vrednost |q| je rastojanje od nule i uvek je nenegativna (|q| ≥ 0)!',
    realLife:'Bilo da si 1,5 m iznad površine mora (+1,5) ili 1,5 m ispod površine (−1,5), tvoje rastojanje od nivoa mora je isto: |−1,5| = |+1,5| = 1,5 m!',
    goals:[
      'Da pravilno pomeraš minus kod razlomka: −(a/b) = (−a)/b = a/(−b)',
      'Da računaš apsolutne vrednosti racionalnih brojeva i izraze sa | |',
      'Da rešavaš jednačine oblika |x| = q i |x − a| = b u skupu Q'
    ],
    keyIdea:'Jedan znak minus u razlomku može stajati ispred razlomačke crte, u brojiocu ili u imeniocu — to je UVEK isti broj; dva minusa se poništavaju: (−a)/(−b) = +(a/b)!',
    formula:'−(a/b) = (−a)/b = a/(−b)   |   (−a)/(−b) = a/b   |   |−q| = |q| ≥ 0',
    keyFacts:[
      'Zbir dva suprotna racionalna broja uvek je nula: (−3/7) + (+3/7) = 0.',
      'Suprotan broj od −(−2/5) je −2/5 (jer je −(−2/5) = +2/5!).',
      'Jednačina |x| = 3/4 ima dva rešenja: x = −3/4 i x = 3/4.',
      'Jednačina |x| = −1/2 NEMA rešenja jer je |x| ≥ 0 za svaki x ∈ Q!'
    ],
    visualTitle:'Četiri pravila za znak i apsolutnu vrednost u Q',
    visualLead:'Bez zabune sa minusima u brojiocu i imeniocu:',
    cases:[
      {label:'Jedan minus',rule:'Ispred crte, u brojiocu ili u imeniocu — uvek je negativan broj.',example:'−3/5 = (−3)/5 = 3/(−5)'},
      {label:'Dva minusa',rule:'Minus u brojiocu i minus u imeniocu daju POZITIVAN razlomak.',example:'(−4)/(−7) = +4/7'},
      {label:'Apsolutna vrednost',rule:'Briše minus unutar | |, ali minus ISPRED crta ostaje!',example:'|−2,4| = 2,4   ·   −|−2,4| = −2,4'},
      {label:'Jednačina |x| = q',rule:'Za q > 0 dva rešenja (±q), za q = 0 jedno (0), za q < 0 nema rešenja.',example:'|x| = 5/3 ⇒ x ∈ {−5/3, 5/3}'}
    ],
    strategy:[
      'Uvek prebaci minus iz imenioca ispred razlomačke crte (npr. 4/(−9) = −4/9) — tako je najlakše računati!',
      'Kod izraza sa | | najpre izračunaj vrednost unutar apsolutnih crta, pa tek onda ukloni zagrade.',
      'Kod jednačina prvo izoluj |x| samo na jednoj strani, pa onda podeli na dva slučaja (+ i −).',
      'Proveri na kraju oba dobijena rešenja uvrštavanjem u početnu jednačinu!'
    ],
    checkTip:'Zapamti: −|−3/4| = −3/4 (minus ISPRED crta se ne briše!), dok je |−(−3/4)| = +3/4!',
    pitfall:'Učenici često zamene SUPROTAN broj (−3/4 → +3/4) sa RECIPROČNIM brojem (−3/4 → −4/3)! Suprotni se sabiraju na 0, a recipročni se množe na +1!',
    wrongRight:[
      {wrong:'Suprotan broj od −2/3 je −3/2.',right:'Suprotan broj od −2/3 je +2/3 (a −3/2 je RECIPROČAN!).',why:'Suprotni brojevi imaju zbir 0: (−2/3) + (+2/3) = 0.'},
      {wrong:'(−3)/(−5) = −3/5',right:'(−3)/(−5) = +3/5',why:'Količnik dva negativna broja je pozitivan!'}
    ],
    quickChecks:[
      {q:'Koliko je −|−7/2| + |−3/2|?',a:'−7/2 + 3/2 = −4/2 = −2.'},
      {q:'Koliko rešenja u Q ima jednačina |x| + 1/3 = 0?',a:'Nema rešenja (|x| = −1/3 < 0 je nemoguće).'}
    ],
    remember:'Jedan minus = negativan razlomak; dva minusa = pozitivan; |q| je uvek ≥ 0!',
    examples:[
      {
        title:'Izraz sa apsolutnim vrednostima (Osnovni)',
        statement:'Izračunaj vrednost izraza: |−3/5| + |−1,4| − |−4/5|.',
        steps:[
          'Uklonimo apsolutne crte: |−3/5| = 3/5 = 0,6;  |−1,4| = 1,4;  |−4/5| = 4/5 = 0,8.',
          'Izračunamo: 0,6 + 1,4 − 0,8 = 2,0 − 0,8 = 1,2 (odnosno 6/5 = 1 1/5).'
        ],
        answer:'1,2 (ili 6/5).'
      },
      {
        title:'Jednačina sa |x| u Q (Srednji)',
        statement:'Reši u skupu Q jednačinu: 2 · |x| − 1/2 = 3/2.',
        steps:[
          'Prebacimo −1/2 na desnu stranu: 2 · |x| = 3/2 + 1/2 = 4/2 = 2.',
          'Podelimo sa 2: |x| = 1.',
          'Rešenja su x₁ = −1 i x₂ = 1 (provera: 2·|−1| − 1/2 = 2 − 1/2 = 3/2 ✓).'
        ],
        answer:'x ∈ {−1, 1}.'
      },
      {
        title:'Pomerena apsolutna vrednost |x + 1/2| = 3/2 (Napredni)',
        statement:'Odredi sve racionalne brojeve x za koje važi |x + 1/2| = 3/2.',
        steps:[
          'Izraz unutar apsolutne vrednosti može biti +3/2 ili −3/2.',
          'Slučaj 1: x + 1/2 = 3/2 ⇒ x = 3/2 − 1/2 = 1.',
          'Slučaj 2: x + 1/2 = −3/2 ⇒ x = −3/2 − 1/2 = −4/2 = −2.'
        ],
        answer:'x ∈ {−2, 1}.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi suprotan broj i apsolutnu vrednost za: a) −4/7;  b) 2,35;  c) (−5)/(−8);  d) 0.',hint:'U c) najpre pojednostavi (−5)/(−8) = +5/8.',steps:['a) suprotan 4/7, | | = 4/7.','b) suprotan −2,35, | | = 2,35.','c) +5/8 → suprotan −5/8, | | = 5/8.','d) suprotan 0, |0| = 0.'],answer:'a) 4/7, 4/7; b) −2,35, 2,35; c) −5/8, 5/8; d) 0, 0.'},
      {level:'basic',prompt:'Izračunaj: |−2,5| + |−3,5| − |−1,2|.',hint:'Svi brojevi unutar | | postaju pozitivni.',steps:['2,5 + 3,5 − 1,2 = 6 − 1,2 = 4,8.'],answer:'4,8.'},
      {level:'medium',prompt:'Reši u skupu Q jednačine: a) |x| = 5/6;  b) 3 · |x| = 9/4;  c) |x| + 2/5 = 0.',hint:'U b) podeli sa 3; u c) proveri znak desne strane!',steps:['a) x ∈ {−5/6, 5/6}.','b) |x| = 3/4 ⇒ x ∈ {−3/4, 3/4}.','c) |x| = −2/5 ⇒ nema rešenja (∅).'],answer:'a) {−5/6, 5/6};  b) {−3/4, 3/4};  c) ∅.'},
      {level:'medium',prompt:'Izračunaj vrednost izraza −|a| + |−b| za a = −3/4 i b = −1/2.',hint:'|−3/4| = 3/4, pa je −|a| = −3/4.',steps:['−|−3/4| + |1/2| = −3/4 + 2/4 = −1/4.'],answer:'−1/4 (ili −0,25).'},
      {level:'advanced',prompt:'Reši jednačinu u Q: |x − 0,4| = 1,6.',hint:'Postavi dva slučaja: x − 0,4 = 1,6 i x − 0,4 = −1,6.',steps:['x − 0,4 = 1,6 ⇒ x = 2.','x − 0,4 = −1,6 ⇒ x = −1,2.'],answer:'x ∈ {−1,2; 2}.'},
      {level:'advanced',prompt:'Odredi zbir svih celih brojeva x za koje važi |x| < 9/2.',hint:'9/2 = 4,5, pa su rešenja svi celi brojevi od −4 do +4.',steps:['x ∈ {−4, −3, −2, −1, 0, 1, 2, 3, 4}.','Svaki pozitivan se poništi sa svojim suprotnim ⇒ zbir je 0.'],answer:'Zbir je 0.'}
    ]
  },

  'g6-ekvivalentni-decimalni':{
    richMode:true,
    svg:SVGS['g6-ekvivalentni-decimalni'],
    summary:'Svaki racionalan broj može se zapisati na beskonačno mnogo načina (proširivanjem i skraćivanjem) i kao konačan ili beskonačan periodičan decimalni broj!',
    realLife:'Na vagi piše −0,75 kg, u receptu 3/4 kg, a na mernoj čaši 750/1000 kg — sva tri zapisa predstavljaju isti racionalan broj!',
    goals:[
      'Da skratiš negativan ili pozitivan razlomak do neskrativog oblika pomoću NZD',
      'Da prepoznaš bez deljenja koji neskrativi razlomak daje konačan, a koji periodičan decimalni broj',
      'Da brzo pretvaraš decimalne brojeve u neskrative razlomke i obrnuto'
    ],
    keyIdea:'Neskrativi razlomak a/b ima KONAČAN decimalni zapis ako i samo ako njegov imenilac b među prostim činiocima ima SAMO brojeve 2 i/ili 5; u suprotnom zapis je BESKONAČAN PERIODIČAN!',
    formula:'a/b = (a·m)/(b·m)   |   Konačan decimalni ⇔ prosti činioci od b ∈ {2, 5}',
    keyFacts:[
      'Zapamti napamet zlatne parove: 1/2 = 0,5 · 1/4 = 0,25 · 3/4 = 0,75 · 1/5 = 0,2 · 1/8 = 0,125 · 3/8 = 0,375.',
      'Periodični primeri: 1/3 = 0,(3), 2/3 = 0,(6), 1/6 = 0,1(6), 1/9 = 0,(1).',
      'Konačan decimalni broj lako postaje razlomak: −0,35 = −35/100 = −7/20.',
      'Pre provere imenioca za konačan zapis OBAVEZNO prvo skrati razlomak! (Npr. 6/15 ima 3 u imeniocu, ali 6/15 = 2/5 = 0,4 jeste konačan!)'
    ],
    visualTitle:'Pretvaranja između razlomaka i decimalnih brojeva',
    visualLead:'Četiri osnovna postupka u skupu Q:',
    cases:[
      {label:'Skraćivanje (NZD)',rule:'Podeli i brojilac i imenilac njihovim NZD — znak ostaje isti!',example:'−24/36 = −(24:12)/(36:12) = −2/3'},
      {label:'Proširivanje na 10/100/1000',rule:'Pomnoži da dobiješ 10, 100 ili 1000 u imeniocu (brže od deljenja!).',example:'−3/20 = −15/100 = −0,15'},
      {label:'Periodičan zapis',rule:'Kad se ostatak pri deljenju ponovi, grupa cifara ide u zagradu ( ).',example:'−5/6 = −0,8333… = −0,8(3)'},
      {label:'Decimalni → razlomak',rule:'Zapiši preko 10, 100, 1000 i obavezno skrati do kraja.',example:'−1,25 = −125/100 = −5/4'}
    ],
    strategy:[
      'Kod svakog razlomka PRVO skrati do neskrativog oblika!',
      'Da bi pretvorio razlomak u decimalan, probaj da proširiš imenilac na 10 (×2, ×5), 100 (×4, ×25, ×20) ili 1000 (×8, ×125) pre pismenog deljenja.',
      'Ako imenilac neskrativog razlomka sadrži prost činilac 3, 7, 11…, podeli brojilac imeniocem dok se ostatak ne ponovi i označi periodu.',
      'Kod negativnog broja znak minus prepiši na početak i računaj sa apsolutnom vrednošću.'
    ],
    checkTip:'Brza provera: pomnoži 0,125 · 8 = 1 i 0,25 · 4 = 1 — ako znaš ove dve vrednosti, odmah znaš sve osmine i četvrtine!',
    pitfall:'Učenici često kažu da je 9/12 periodičan jer je 12 deljivo sa 3! Ali 9/12 NISU skratili — kad se skrati sa 3 dobije se 3/4 = 0,75 (KONAČAN)!',
    wrongRight:[
      {wrong:'−9/12 je periodičan decimalni broj jer 12 = 2² · 3.',right:'Prvo skrati! −9/12 = −3/4 = −0,75 (konačan decimalni broj!).',why:'Pravilo prostih činilaca {2, 5} važi SAMO za NESKRATIV razlomak!'},
      {wrong:'−0,4 = −1/4',right:'−0,4 = −4/10 = −2/5',why:'0,4 su četiri desetine (4/10), a 1/4 je 0,25!'}
    ],
    quickChecks:[
      {q:'Zapiši −0,75 kao neskrativ razlomak.',a:'−75/100 = −3/4.'},
      {q:'Da li −7/20 ima konačan ili periodičan decimalni zapis?',a:'Konačan, jer je 20 = 2² · 5 (samo činioci 2 i 5): −7/20 = −0,35.'}
    ],
    remember:'Prvo skrati razlomak! Ako u imeniocu ostanu samo činioci 2 i 5 → konačan decimalni; ako ostane bilo koji drugi prost broj → periodičan!',
    examples:[
      {
        title:'Skraćivanje i pretvaranje u decimalni broj (Osnovni)',
        statement:'Skrati razlomke i zapiši ih u decimalnom obliku: a) −14/35;  b) −15/24.',
        steps:[
          'a) NZD(14, 35) = 7 ⇒ −14/35 = −2/5 = −4/10 = −0,4.',
          'b) NZD(15, 24) = 3 ⇒ −15/24 = −5/8 = −625/1000 = −0,625.'
        ],
        answer:'a) −2/5 = −0,4;  b) −5/8 = −0,625.'
      },
      {
        title:'Pretvaranje decimalnog u neskrativ razlomak (Srednji)',
        statement:'Zapiši u obliku neskrativog razlomka: a) −0,36;  b) −2,125.',
        steps:[
          'a) −0,36 = −36/100; skratimo sa 4 ⇒ −9/25.',
          'b) −2,125 = −2125/1000; skratimo sa 125 (jer 125·8=1000, 125·17=2125) ⇒ −17/8 = −2 1/8.'
        ],
        answer:'a) −9/25;  b) −17/8 (ili −2 1/8).'
      },
      {
        title:'Periodičan zapis i 50. decimala (Napredni)',
        statement:'Zapiši razlomak −4/11 u periodičnom decimalnom obliku i odredi koja je 50. cifra iza zareza.',
        steps:[
          'Podelimo 4 : 11 = 0,363636… ⇒ −4/11 = −0,(36) (perioda ima 2 cifre: 3 na neparnim, 6 na parnim mestima!).',
          'Pošto je 50 paran broj (50 = 2 · 25), na 50. mestu iza zareza nalazi se druga cifra periode — cifra 6.'
        ],
        answer:'−4/11 = −0,(36);  50. cifra iza zareza je 6.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Skrati razlomke do neskrativog oblika: a) −18/27;  b) 24/(−40);  c) (−30)/(−45).',hint:'Pronađi NZD brojioca i imenioca i sredi znak.',steps:['a) :9 ⇒ −2/3.','b) :8 ⇒ −3/5.','c) oba minusa daju +, :15 ⇒ 2/3.'],answer:'a) −2/3;  b) −3/5;  c) 2/3.'},
      {level:'basic',prompt:'Zapiši u obliku neskrativog razlomka: a) −0,8;  b) −0,45;  c) 1,25.',hint:'Piši preko 10 ili 100 pa skrati.',steps:['a) −8/10 = −4/5.','b) −45/100 = −9/20.','c) 125/100 = 5/4.'],answer:'a) −4/5;  b) −9/20;  c) 5/4.'},
      {level:'medium',prompt:'Koji od sledećih razlomaka imaju KONAČAN decimalni zapis (proveri bez deljenja!): −7/25, −5/12, −9/15, −11/16.',hint:'Ne zaboravi da prvo skratiš −9/15!',steps:['−7/25 (25=5²) → KONAČAN.','−5/12 (neskrativ, 12=2²·3) → periodičan.','−9/15 = −3/5 (5) → KONAČAN!','−11/16 (16=2⁴) → KONAČAN.'],answer:'Konačan zapis imaju: −7/25, −9/15 i −11/16.'},
      {level:'medium',prompt:'Pretvori u decimalni zapis (konačan ili periodičan): a) −7/8;  b) −5/6;  c) −7/20.',hint:'Za osmine pomnoži sa 125; za 5/6 podeli 5 : 6.',steps:['a) −7/8 = −0,875.','b) −5/6 = −0,8333… = −0,8(3).','c) −7/20 = −35/100 = −0,35.'],answer:'a) −0,875;  b) −0,8(3);  c) −0,35.'},
      {level:'advanced',prompt:'Odredi nepoznati ceo broj x tako da važi −3/4 = x/28 = 18/y (odredi i x i y).',hint:'4 · 7 = 28, a (−3) · (−6) = 18!',steps:['−3/4 = (−3·7)/(4·7) = −21/28 ⇒ x = −21.','−3/4 = 18/(−24) ⇒ y = −24.'],answer:'x = −21,  y = −24.'},
      {level:'advanced',prompt:'Zapiši razlomak 5/7 kao periodičan decimalni broj i odredi 100. cifru iza zareza.',hint:'Perioda za 5/7 ima 6 cifara; nađi ostatak pri deljenju 100 : 6.',steps:['5 : 7 = 0,714285714285… = 0,(714285) (dužina periode je 6).','100 = 6 · 16 + 4 ⇒ 100. cifra je 4. cifra periode (7, 1, 4, 2) = 2.'],answer:'0,(714285);  100. cifra je 2.'}
    ]
  },

  'g6-uporedjivanje-q':{
    richMode:true,
    svg:SVGS['g6-uporedjivanje-q'],
    summary:'Kod upoređivanja dva negativna racionalna broja važi obrnuto pravilo: VEĆI je onaj koji ima MANJU apsolutnu vrednost (bliži je nuli na brojevnoj pravoj)!',
    realLife:'Ako jedan zamrzivač drži −18,5 °C a drugi −18,2 °C, drugi je topliji (−18,2 > −18,5). Isto važi i za razlomke: −1/3 > −1/2 jer je trećina manji dug od polovine!',
    goals:[
      'Da uporediš dva negativna razlomka svođenjem na isti imenilac ili unakrsnim množenjem',
      'Da uporediš razlomak i decimalni broj u oba predznaka',
      'Da pronađeš racionalne brojeve između bilo koja dva data racionalna broja (gustina Q)'
    ],
    keyIdea:'Svaki negativan racionalan broj je manji od 0 i svakog pozitivnog. Za dva negativna broja a i b: uporedi |a| i |b|, pa OBRNI znak nejednakosti!',
    formula:'a, b < 0:  |a| < |b| ⇒ a > b   |   (−a)/b > (−c)/d ⇔ a·d < b·c (a,b,c,d > 0)',
    keyFacts:[
      'Od dva negativna razlomka sa istim brojiocem (−1/3 i −1/5), VEĆI je onaj sa VEĆIM imeniocem: −1/5 > −1/3 (jer je 1/5 < 1/3)!',
      'Najbrži metod za dva razlomka sa različitim imeniocima je svođenje na zajednički imenilac (NZS) ili unakrsno množenje (minus uvek drži u brojiocu!).',
      'Između bilo koja dva racionalna broja p i q uvek leži njihova aritmetička sredina (p + q) / 2!',
      'Kod poređenja razlomka i decimalnog broja pretvori oba u isti oblik (oba u decimalni ili oba u razlomke).'
    ],
    visualTitle:'Četiri načina upoređivanja u Q',
    visualLead:'Izaberi najbrži metod prema zadatku:',
    cases:[
      {label:'Različiti znaci',rule:'Negativan < 0 < pozitivan — nema računanja!',example:'−9/2 < +1/100'},
      {label:'Zajednički imenilac',rule:'Svedi na NZS (sa minusom u brojiocu!) i uporedi brojioce kao cele brojeve.',example:'−3/4 = −9/12  <  −8/12 = −2/3'},
      {label:'Unakrsno množenje',rule:'Drži minus u brojiocu! Uporedi (−a)·d i (−c)·b (b, d > 0).',example:'−5/6 vs −7/8: (−5)·8 = −40 > −42 = (−7)·6 ⇒ −5/6 > −7/8'},
      {label:'Razlomak i decimalni',rule:'Pretvori razlomak u decimalni (ili obrnuto) pa uporedi cifru po cifru.',example:'−3/4 = −0,75  >  −0,80'}
    ],
    strategy:[
      'Prvo proveri predznake (negativan < 0 < pozitivan).',
      'Ako su oba negativna, zapiši minus U BROJIOCU i svedi na isti pozitivan imenilac (ili primeni unakrsno množenje).',
      'Za nalaženje brojeva IZMEĐU dva razlomka proširi oba razlomka sa 2, 3 ili 10 (npr. −2/5 = −20/50 i −1/5 = −10/50 → lako biraš −19/50, −15/50…).',
      'Pri ređanju više brojeva razdvoj ih na negativne i pozitivne pa posebno poredaj.'
    ],
    checkTip:'Kod poređenja −3/4 i −2/3: zamisli brojevnu pravu — 3/4 (0,75) je dalje levo od nule nego 2/3 (0,666…), zato je −3/4 < −2/3!',
    pitfall:'Najčešća greška: učenici napišu −0,2 < −0,15 jer misle da je 2 < 15! Ali −0,2 = −0,20, a −0,20 < −0,15 jeste tačno — greše kad napišu −0,2 > −0,15! Uvek dopiši nule na isti broj decimala!',
    wrongRight:[
      {wrong:'−0,3 > −0,25 (jer je 3 < 25)',right:'−0,30 < −0,25 (dopiši nulu: 30 > 25 ⇒ −0,30 < −0,25!)',why:'Uvek izjednači broj decimala pre upoređivanja!'},
      {wrong:'−3/4 > −2/3 (jer je 3/4 > 2/3)',right:'−3/4 < −2/3',why:'Sa znakom minus poredak se okreće!'}
    ],
    quickChecks:[
      {q:'Koji broj je veći: −5/6 ili −7/8?',a:'−5/6 = −20/24 > −21/24 = −7/8 ⇒ veći je −5/6.'},
      {q:'Koji znak stoji između −0,6 i −3/5?',a:'Jednako (=), jer je −3/5 = −6/10 = −0,6.'}
    ],
    remember:'Minus uvek drži u brojiocu, dopiši nule kod decimalnih brojeva i zapamti: bliži nuli = VEĆI negativan broj!',
    examples:[
      {
        title:'Upoređivanje negativnih razlomaka (Osnovni)',
        statement:'Uporedi parove brojeva: a) −4/5 i −5/6;  b) −0,75 i −7/9.',
        steps:[
          'a) NZS(5, 6) = 30 ⇒ −4/5 = −24/30 i −5/6 = −25/30. Pošto je −24 > −25, važi −4/5 > −5/6.',
          'b) −7/9 = −0,777…; poredimo −0,750 i −0,777… ⇒ −0,75 > −7/9.'
        ],
        answer:'a) −4/5 > −5/6;  b) −0,75 > −7/9.'
      },
      {
        title:'Ređanje mešovitog niza racionalnih brojeva (Srednji)',
        statement:'Poređaj u rastući poredak: −0,8;  1/4;  −5/6;  0;  −3/4;  −0,7.',
        steps:[
          'Pretvorimo negativne brojeve u decimalne: −5/6 = −0,833…, −0,8 = −0,80, −3/4 = −0,75, −0,7 = −0,70.',
          'Rastući poredak negativnih (od najudaljenijeg od nule ka nuli): −5/6 < −0,8 < −3/4 < −0,7.',
          'Dodamo 0 i 1/4 = 0,25.'
        ],
        answer:'−5/6 < −0,8 < −3/4 < −0,7 < 0 < 1/4.'
      },
      {
        title:'Racionalni brojevi između dva razlomka (Napredni)',
        statement:'Odredi tri racionalna broja koja leže strogo između −2/3 i −3/5.',
        steps:[
          'Svedemo na NZS(3, 5) = 15: −2/3 = −10/15 i −3/5 = −9/15 (trenutno nema celog brojioca između −10 i −9!).',
          'Proširimo oba razlomka sa 4 (ili 5): −10/15 = −40/60 i −9/15 = −36/60.',
          'Sada lako biramo tri broja između njih: −39/60 (= −13/20), −38/60 (= −19/30) i −37/60!'
        ],
        answer:'Npr. −13/20, −19/30 i −37/60 (ima ih beskonačno mnogo).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Upiši <, > ili =: a) −2/3 ___ −3/4;  b) −0,4 ___ −2/5;  c) −1/7 ___ −1/5.',hint:'Svedi na zajednički imenilac ili decimalni zapis.',steps:['a) −8/12 > −9/12 ⇒ >.','b) −0,4 = −0,4 ⇒ =.','c) 1/7 < 1/5 ⇒ −1/7 > −1/5 ⇒ >.'],answer:'a) >;  b) =;  c) >.'},
      {level:'basic',prompt:'Poređaj od najmanjeg do najvećeg: −0,5; −1,2; 0,3; −0,05; 0.',hint:'Dopiši nule: −1,20; −0,50; −0,05.',steps:['−1,2 < −0,5 < −0,05 < 0 < 0,3.'],answer:'−1,2 < −0,5 < −0,05 < 0 < 0,3.'},
      {level:'medium',prompt:'Poređaj u opadajući poredak (od najvećeg ka najmanjem): −3/5; −5/8; −0,62; −2/3.',hint:'−3/5 = −0,60; −5/8 = −0,625; −0,62 = −0,620; −2/3 = −0,666…',steps:['−0,60 > −0,620 > −0,625 > −0,666… ⇒ −3/5 > −0,62 > −5/8 > −2/3.'],answer:'−3/5 > −0,62 > −5/8 > −2/3.'},
      {level:'medium',prompt:'Napiši dva racionalna broja između −4/7 i −3/7.',hint:'Proširi oba razlomka sa 3: −12/21 i −9/21.',steps:['Između −12/21 i −9/21 leže −11/21 i −10/21.'],answer:'Npr. −11/21 i −10/21.'},
      {level:'advanced',prompt:'Za koje cele brojeve x važi dvostruka nejednakost −7/4 < x/4 < −1/2?',hint:'Svedi −1/2 = −2/4, pa uporedi brojioce: −7 < x < −2.',steps:['−7/4 < x/4 < −2/4 ⇒ −7 < x < −2.','x ∈ {−6, −5, −4, −3}.'],answer:'x ∈ {−6, −5, −4, −3}.'},
      {level:'advanced',prompt:'Odredi aritmetičku sredinu (tačnu sredinu na brojevnoj pravoj) brojeva −5/6 i −1/2.',hint:'Sredina je (a + b) : 2.',steps:['−5/6 + (−3/6) = −8/6 = −4/3.','(−4/3) : 2 = −2/3.'],answer:'−2/3.'}
    ]
  },

  'g6-sabiranje-oduzimanje-q':{
    richMode:true,
    svg:SVGS['g6-sabiranje-oduzimanje-q'],
    summary:'Sabiranje i oduzimanje u Q kombinuje pravilo znakova iz Z sa svođenjem razlomaka na zajednički imenilac (NZS) — a oduzimanje uvek svodimo na sabiranje sa suprotnim brojem!',
    realLife:'Ako ti je temperatura ujutro bila −2,4 °C, porasla je za 3,7 °C pa pala za 1,9 °C, konačnu temperaturu dobijaš sabiranjem i oduzimanjem racionalnih brojeva: −2,4 + 3,7 − 1,9 = −0,6 °C!',
    goals:[
      'Da sabiraš i oduzimaš pozitivne i negativne razlomke sa istim i različitim imeniocima',
      'Da računaš sa mešovitim brojevima i kombinacijom razlomaka i decimalnih brojeva',
      'Da pravilno skidaš zagrade i grupišeš brojeve sa istim imeniocem radi bržeg računa'
    ],
    keyIdea:'Pravilo znakova iz celih brojeva važi 100% IDENTIČNO u skupu Q: isti znaci → saberemo apsolutne vrednosti i prepišemo znak; različiti znaci → oduzmemo manju apsolutnu od veće i uzmemo znak „jačeg“!',
    formula:'a/c + b/c = (a + b)/c   |   p − q = p + (−q)   |   p − (−q) = p + q',
    keyFacts:[
      'Kod različitih imenilaca uvek nađi najmanji zajednički sadržalac (NZS) — izbegavaj nepotrebno velike imenioce.',
      'Kod negativnih mešovitih brojeva najbezbednije je pretvoriti ih u neprave razlomke: −2 1/3 = −7/3 (minus važi i za ceo deo i za razlomak!).',
      'Ako u izrazu ima i razlomaka i decimalnih brojeva: ako razlomci imaju konačan zapis (2, 4, 5, 8, 10), možeš sve u decimalne; ako imaju 3, 6, 7, 9 → SVE u razlomke!',
      'Konačan rezultat UVEK skrati do neskrativog razlomka!'
    ],
    visualTitle:'Četiri situacije pri sabiranju i oduzimanju u Q',
    visualLead:'Prati jasan redosled i nikada nećeš pogrešiti znak:',
    cases:[
      {label:'Isti imenioci',rule:'Zadrži imenilac, a brojioce saberi/oduzmi kao cele brojeve!',example:'−5/8 + 3/8 = (−5 + 3)/8 = −2/8 = −1/4'},
      {label:'Različiti imenioci',rule:'Svedi na NZS, prebaci minuse u brojioce, pa izračunaj.',example:'−2/3 + 1/4 = −8/12 + 3/12 = −5/12'},
      {label:'Dva minusa (zagrada)',rule:'Oduzimanje negativnog broja postaje sabiranje (+).',example:'−3/5 − (−4/5) = −3/5 + 4/5 = +1/5'},
      {label:'Grupisanje (komutativnost)',rule:'Prvo skini zagrade pa saberi parove sa istim imeniocem!',example:'(−2/7) + 1/3 − 5/7 = −7/7 + 1/3 = −1 + 1/3 = −2/3'}
    ],
    strategy:[
      'Prvo se oslobodi dvostrukih znakova i zagrada (+ ispred čuva znake, − ispred menja sve znake!).',
      'Pogledaj da li možeš da grupišeš razlomke istog imenioca ili suprotne brojeve koji daju 0.',
      'Pretvori mešovite brojeve u neprave razlomke (pažljivo: −1 3/5 = −8/5, NE −2/5!).',
      'Svedi na NZS, izračunaj brojilac i obavezno skrati krajnji razlomak.'
    ],
    checkTip:'Najčešća greška u celom 6. razredu je −2 1/4 + 1 = −1 1/4 (tačno!), a učenici napišu −1 3/4 ili −3 1/4! Kad nisi siguran, pretvori u neprave: −9/4 + 4/4 = −5/4 = −1 1/4 — 100% sigurno!',
    pitfall:'Učenici kod mešovitog broja −2 3/5 ponekad izračunaju (−2)·5 + 3 = −7/5 umesto −(2·5 + 3)/5 = −13/5! Minus stoji ISPRED celog mešovitog broja!',
    wrongRight:[
      {wrong:'−2 3/5 = (−2 · 5 + 3) / 5 = −7/5',right:'−2 3/5 = −(2 · 5 + 3) / 5 = −13/5',why:'−2 3/5 znači −(2 + 3/5) = −2 − 3/5 = −13/5!'},
      {wrong:'−1/3 + 1/2 = (−1 + 1) / (3 + 2) = 0/5',right:'−1/3 + 1/2 = −2/6 + 3/6 = +1/6',why:'Imenioci se NIKADA ne sabiraju — traži se NZS!'}
    ],
    quickChecks:[
      {q:'Izračunaj: −3/4 + 1/2.',a:'−3/4 + 2/4 = −1/4.'},
      {q:'Izračunaj: −1,3 − (−2,8).',a:'−1,3 + 2,8 = +1,5.'}
    ],
    remember:'Pretvori negativne mešovite brojeve u neprave razlomke, svedi na NZS, primeni pravilo znakova iz Z i na kraju skrati!',
    examples:[
      {
        title:'Sabiranje i oduzimanje razlomaka različitih imenilaca (Osnovni)',
        statement:'Izračunaj: −5/6 + 3/4 − (−1/3).',
        steps:[
          'Uklonimo dvostruki minus: −5/6 + 3/4 + 1/3.',
          'NZS(6, 4, 3) = 12 ⇒ −10/12 + 9/12 + 4/12.',
          'Izračunamo brojilac: (−10 + 9 + 4) / 12 = 3/12 = 1/4.'
        ],
        answer:'1/4 (ili 0,25).'
      },
      {
        title:'Kombinacija razlomka i decimalnog broja (Srednji)',
        statement:'Izračunaj: −1 1/3 + 0,5 − (−5/6).',
        steps:[
          'Pošto 1/3 i 5/6 nemaju konačan decimalni zapis, sve pretvorimo u razlomke: −1 1/3 = −4/3, 0,5 = 1/2.',
          'Izraz postaje: −4/3 + 1/2 + 5/6.',
          'NZS(3, 2, 6) = 6 ⇒ (−8 + 3 + 5) / 6 = 0/6 = 0.'
        ],
        answer:'0.'
      },
      {
        title:'Oslobađanje zagrada i pametno grupisanje (Napredni)',
        statement:'Izračunaj na najlakši način: (−3/7 + 2/5) − (4/7 − 3/5) + 1/2.',
        steps:[
          'Oslobodimo se zagrada (minus ispred druge zagrade menja oba znaka!): −3/7 + 2/5 − 4/7 + 3/5 + 1/2.',
          'Grupišemo iste imenioce: (−3/7 − 4/7) + (2/5 + 3/5) + 1/2 = −7/7 + 5/5 + 1/2.',
          '−1 + 1 + 1/2 = 0 + 1/2 = 1/2.'
        ],
        answer:'1/2.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj i skrati: a) −7/10 + 3/10;  b) −2/3 − 1/6;  c) 1/4 − 5/6.',hint:'Svedi na NZS (6 u b, 12 u c).',steps:['a) −4/10 = −2/5.','b) −4/6 − 1/6 = −5/6.','c) 3/12 − 10/12 = −7/12.'],answer:'a) −2/5;  b) −5/6;  c) −7/12.'},
      {level:'basic',prompt:'Izračunaj sa decimalnim brojevima: a) −4,6 + 1,9;  b) −2,35 − (−5,15).',hint:'U b) −(−) postaje +.',steps:['a) −(4,6 − 1,9) = −2,7.','b) −2,35 + 5,15 = +2,8.'],answer:'a) −2,7;  b) 2,8.'},
      {level:'medium',prompt:'Izračunaj: −2 1/4 + 1 5/6 − 1/12.',hint:'Pretvori −2 1/4 = −9/4 i 1 5/6 = 11/6, pa NZS = 12.',steps:['−27/12 + 22/12 − 1/12 = −6/12 = −1/2.'],answer:'−1/2.'},
      {level:'medium',prompt:'Izračunaj: −0,75 + 2/3 − (−1/4).',hint:'−0,75 = −3/4; odmah grupiši −3/4 + 1/4 = −1/2!',steps:['(−3/4 + 1/4) + 2/3 = −1/2 + 2/3 = −3/6 + 4/6 = 1/6.'],answer:'1/6.'},
      {level:'advanced',prompt:'Oslobodi se zagrada i izračunaj: 2/9 − (5/6 − 7/9) − (1/6 + 1).',hint:'Minus ispred zagrade menja oba znaka unutra; zatim grupiši devetine i šestine!',steps:['2/9 − 5/6 + 7/9 − 1/6 − 1 = (2/9 + 7/9) + (−5/6 − 1/6) − 1.','1 − 1 − 1 = −1.'],answer:'−1.'},
      {level:'advanced',prompt:'Izračunaj rastojanje između tačaka A(−2 3/5) i B(1,4) na brojevnoj pravoj.',hint:'d(A, B) = |B − A|; pretvori −2 3/5 = −2,6!',steps:['d = |1,4 − (−2,6)| = |1,4 + 2,6| = 4.'],answer:'4.'}
    ]
  },

  'g6-mnozenje-q':{
    richMode:true,
    svg:SVGS['g6-mnozenje-q'],
    summary:'Racionalne brojeve množimo tako što prvo odredimo znak rezultata, unakrsno skratimo sve što može, pa pomnožimo brojilac sa brojiocem i imenilac sa imeniocem!',
    realLife:'Ako planinar svakog sata gubi −3/4 °C temperature (hladnije na većoj visini), za 2 2/3 sata temperatura će se promeniti za (−3/4) · (8/3) = −2 °C!',
    goals:[
      'Da primeniš pravilo znakova i unakrsno skraćivanje pri množenju racionalnih brojeva',
      'Da odrediš recipročan broj svakom racionalnom broju različitom od nule',
      'Da primeniš zakon distributivnosti u skupu Q radi skraćivanja računa'
    ],
    keyIdea:'Nikada ne množi velike brojeve pa tek onda skraćuj! Uvek PRVO odredi znak rezultata, zatim unakrsno skrati brojioce sa imeniocima, i tek na kraju pomnoži male preostale brojeve!',
    formula:'(a/b) · (c/d) = (a · c) / (b · d)   |   Recipročan od a/b je b/a (isti znak!)',
    keyFacts:[
      'Pravilo znakova: paran broj negativnih činilaca daje (+), neparan broj negativnih činilaca daje (−).',
      'Mešoviti brojevi se pri množenju OBAVEZNO pretvaraju u neprave razlomke!',
      'Recipročan broj ima ISTI ZNAK kao polazni broj: recipročan od −3/5 je −5/3 (jer je (−3/5) · (−5/3) = +1!).',
      'Broj 0 NEMA recipročan broj, a brojevi +1 i −1 jednaki su sopstvenim recipročnim brojevima.'
    ],
    visualTitle:'Četiri pravila za brzo množenje u Q',
    visualLead:'Od znaka do distributivnosti:',
    cases:[
      {label:'Znak pa skraćivanje',rule:'Odredi znak (−)/(+), skrati unakrsno, pa pomnoži.',example:'(−6/7) · (14/9) = −(2·2)/(1·3) = −4/3'},
      {label:'Mešoviti brojevi',rule:'Pretvori u neprave razlomke pa tek onda množi!',example:'(−1 1/2) · (−2 2/3) = +(3/2)·(8/3) = +4'},
      {label:'Decimalni brojevi',rule:'Odredi znak, pomnoži bez zareza, pa odvoj ukupan broj decimala.',example:'(−0,4) · (−1,5) = +0,60 = 0,6'},
      {label:'Distributivnost',rule:'Izvuci zajednički činilac ispred zagrade!',example:'(−3/5)·7/4 + (−3/5)·1/4 = (−3/5)·2 = −6/5'}
    ],
    strategy:[
      'Prebroj koliko negativnih činilaca ima u proizvodu: paran → +, neparan → −.',
      'Sve mešovite brojeve (i po potrebi decimalne) zapiši kao neprave razlomke.',
      'Skraćuj BILO KOJI brojilac sa BILO KOJIM imeniocem dok više nemaju zajedničkog delioca.',
      'Kod zbira dva proizvoda proveri da li imaju zajednički činilac za distributivnost!'
    ],
    checkTip:'Brza provera za recipročan broj: pomnoži polazni i recipročan — rezultat MORA biti tačno +1 (nikad −1!).',
    pitfall:'Najčešća greška: učenici množe mešovite brojeve „ceo sa celim, razlomak sa razlomkom“ (npr. 1 1/2 · 2 2/3 ≠ 2 2/6)! Mešoviti brojevi MORAJU u neprave razlomke!',
    wrongRight:[
      {wrong:'(−1 1/2) · (2 2/3) = −(1·2) (1/2 · 2/3) = −2 1/3',right:'(−3/2) · (8/3) = −4',why:'1 1/2 je 1 + 1/2, pa moraš pretvoriti u 3/2 i 8/3 pre množenja!'},
      {wrong:'Recipročan broj od −2/5 je +5/2.',right:'Recipročan broj od −2/5 je −5/2!',why:'(−2/5) · (+5/2) = −1, a proizvod recipročnih brojeva mora biti +1!'}
    ],
    quickChecks:[
      {q:'Izračunaj: (−3/8) · (−4/9).',a:'+(3·4)/(8·9) = +1/6.'},
      {q:'Koji je recipročan broj od −0,4?',a:'−0,4 = −2/5 ⇒ recipročan je −5/2 = −2,5.'}
    ],
    remember:'Prvo znak, pa mešoviti u neprave, pa unakrsno skraćivanje — množenje u Q postaje igra sa malim brojevima!',
    examples:[
      {
        title:'Proizvod tri racionalna broja sa skraćivanjem (Osnovni)',
        statement:'Izračunaj: (−5/6) · (−9/10) · (−4/3).',
        steps:[
          'Tri negativna činioca (neparan broj) ⇒ znak rezultata je MINUS (−).',
          'Zapišemo pod jednu crtu: −(5 · 9 · 4) / (6 · 10 · 3).',
          'Skratimo 5 i 10 (→ 1 i 2), 9 i 3 (→ 3 i 1), 3 i 6 (→ 1 i 2), pa 4 sa 2·2 (= 4) ⇒ ostaje −1!'
        ],
        answer:'−1.'
      },
      {
        title:'Množenje mešovitog i decimalnog broja (Srednji)',
        statement:'Izračunaj: (−2 1/4) · 0,8 · (−5/3).',
        steps:[
          'Dva negativna činioca ⇒ znak je PLUS (+).',
          'Pretvorimo: 2 1/4 = 9/4 i 0,8 = 4/5.',
          '+(9/4) · (4/5) · (5/3): skrate se 4 i 4, 5 i 5, i 9 : 3 = 3 ⇒ rezultat je +3.'
        ],
        answer:'3.'
      },
      {
        title:'Distributivnost u skupu Q (Napredni)',
        statement:'Primenom distributivnosti izračunaj: (−5/7) · 2,35 + (−5/7) · 4,65.',
        steps:[
          'Izvučemo zajednički činilac (−5/7) ispred zagrade: (−5/7) · (2,35 + 4,65).',
          'Saberemo u zagradi: 2,35 + 4,65 = 7.',
          '(−5/7) · 7 = −5.'
        ],
        answer:'−5.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) (−4/5) · (15/8);  b) (−7/9) · (−3/14);  c) (−0,6) · 2,5.',hint:'Prvo odredi znak pa skrati unakrsno.',steps:['a) −(4·15)/(5·8) = −3/2.','b) +(7·3)/(9·14) = +1/6.','c) −(0,6 · 2,5) = −1,5.'],answer:'a) −3/2;  b) 1/6;  c) −1,5.'},
      {level:'basic',prompt:'Odredi recipročan broj za: a) −5/8;  b) −4;  c) 1 2/3;  d) −0,2.',hint:'Znak recipročnog broja ostaje ISTI!',steps:['a) −8/5.','b) −1/4.','c) 5/3 → 3/5.','d) −1/5 → −5.'],answer:'a) −8/5;  b) −1/4;  c) 3/5;  d) −5.'},
      {level:'medium',prompt:'Izračunaj: (−1 3/5) · (−2 1/2) · (−3/4).',hint:'Tri minusa daju −; pretvori u neprave 8/5 i 5/2.',steps:['−(8/5) · (5/2) · (3/4) = −3.'],answer:'−3.'},
      {level:'medium',prompt:'Izračunaj: (−2/3)² · (−9/8).',hint:'(−2/3)² = (−2/3) · (−2/3) = +4/9.',steps:['(+4/9) · (−9/8) = −4/8 = −1/2.'],answer:'−1/2.'},
      {level:'advanced',prompt:'Primenom distributivnosti izračunaj: (−4/9) · (7/8) − (−4/9) · (5/8) + (−4/9) · (1/2).',hint:'Izvuci (−4/9): u zagradi je 7/8 − 5/8 + 4/8!',steps:['(−4/9) · (7/8 − 5/8 + 4/8) = (−4/9) · (6/8) = (−4/9) · (3/4) = −1/3.'],answer:'−1/3.'},
      {level:'advanced',prompt:'Izračunaj vrednost izraza (a + b) · (a − b) za a = −3/4 i b = 1/4.',hint:'Prvo izračunaj svaku zagradu: a + b = −1/2, a − b = −1.',steps:['a + b = −3/4 + 1/4 = −1/2.','a − b = −3/4 − 1/4 = −1.','(−1/2) · (−1) = +1/2.'],answer:'1/2.'}
    ]
  },

  'g6-deljenje-q':{
    richMode:true,
    svg:SVGS['g6-deljenje-q'],
    summary:'Deljenje racionalnim brojem (različitim od nule) uvek svodimo na množenje njegovim recipročnim brojem — a dvojni razlomak rešavamo po pravilu „spoljašnji gore, unutrašnji dole“!',
    realLife:'Ako žica dužine 4,5 m treba da se iseče na jednake delove od po 3/4 m, tačan broj delova dobijamo deljenjem racionalnih brojeva: (9/2) : (3/4) = (9/2) · (4/3) = 6 delova!',
    goals:[
      'Da deliš pozitivne i negativne razlomke i mešovite brojeve pretvaranjem u množenje',
      'Da deliš decimalne brojeve pomeranjem zareza i sa pravilom znakova',
      'Da pojednostaviš dvojne razlomke oblika (a/b) / (c/d)'
    ],
    keyIdea:'Deljenje u Q je zapravo množenje: prvi broj ostaviš kakav jeste, znak (:) zameniš sa (·), a DRUGI broj okreneš u recipročan (sa istim znakom!) — onda skratiš i pomnožiš!',
    formula:'(a/b) : (c/d) = (a/b) · (d/c)   |   (a/b)/(c/d) = (a·d)/(b·c)   (b, c, d ≠ 0)',
    keyFacts:[
      'Pravilo znakova je isto kao kod množenja: isti znaci → (+), različiti znaci → (−).',
      'Deljenje NULOM (q : 0) je ZABRANJENO (nema rešenja), dok je 0 : q = 0 za svako q ≠ 0.',
      'Kod deljenja razlomka celim brojem: (−6/7) : 3 = (−6/7) · (1/3) = −2/7.',
      'Kod dvojnog razlomka OBAVEZNO pazi koja je GLAVNA (duža) razlomačka crta!'
    ],
    visualTitle:'Četiri najčešća tipa deljenja u Q',
    visualLead:'Pretvori u množenje i skrati:',
    cases:[
      {label:'Razlomak : Razlomak',rule:'Prvi ostaje, drugi se okreće (recipročan!).',example:'(−4/9) : (−2/3) = +(4/9)·(3/2) = +2/3'},
      {label:'Razlomak : Ceo broj',rule:'Ceo broj n piši kao n/1, pa mu je recipročan 1/n.',example:'(−10/7) : 5 = (−10/7)·(1/5) = −2/7'},
      {label:'Decimalni brojevi',rule:'Pomeri zarez udesno za isti broj mesta da delilac bude ceo broj!',example:'(−1,8) : 0,06 = (−180) : 6 = −30'},
      {label:'Dvojni razlomak',rule:'Glavna crta je znak deljenja (:): spoljašnji u brojilac, unutrašnji u imenilac.',example:'(−3/4) / (9/8) = −(3·8)/(4·9) = −2/3'}
    ],
    strategy:[
      'Pretvori sve mešovite brojeve u neprave razlomke PRE okretanja!',
      'Okreni ISKLJUČIVO delilac (drugi broj), nikada deljenik (prvi broj)!',
      'Pre množenja unakrsno skrati sve zajedničke činioce.',
      'Kod decimalnog deljenja proširi oba broja sa 10, 100 ili 1000 dok delilac ne postane ceo broj.'
    ],
    checkTip:'Brza provera: pomnoži dobijeni količnik sa deliocem — moraš dobiti tačno polazni deljenik!',
    pitfall:'Dve česte greške: (1) učenici skraćuju PRE nego što okrenu drugi razlomak! (Skraćivanje je dozvoljeno TEK kad postane MNOŽENJE!), (2) okrenu prvi razlomak umesto drugog!',
    wrongRight:[
      {wrong:'(3/4) : (9/4) → skratim 4 i 4 pre okretanja?',right:'Prvo okreni u MNOŽENJE: (3/4) · (4/9) = 3/9 = 1/3!',why:'Kod deljenja se prvo pretvara u množenje, pa tek onda unakrsno skraćuje!'},
      {wrong:'(−3/5) : 2 = (−3/5) · 2 = −6/5',right:'(−3/5) : 2 = (−3/5) · (1/2) = −3/10',why:'Recipročan broj od 2 (= 2/1) je 1/2, a ne 2!'}
    ],
    quickChecks:[
      {q:'Izračunaj: (−5/6) : (−10/9).',a:'+(5/6) · (9/10) = +3/4.'},
      {q:'Izračunaj: (−2,4) : 0,6.',a:'(−24) : 6 = −4.'}
    ],
    remember:'Prvo mešoviti u neprave → zatim (:) u (·) i OKRENI DRUGI → tek onda skraćuj!',
    examples:[
      {
        title:'Deljenje mešovitih negativnih brojeva (Osnovni)',
        statement:'Izračunaj: (−2 2/5) : (1 1/5).',
        steps:[
          'Pretvorimo u neprave razlomke: −2 2/5 = −12/5 i 1 1/5 = 6/5.',
          'Pretvorimo u množenje: (−12/5) · (5/6).',
          'Skratimo 5 i 5, i 12 : 6 = 2 ⇒ rezultat je −2.'
        ],
        answer:'−2.'
      },
      {
        title:'Deljenje decimalnog i razlomka (Srednji)',
        statement:'Izračunaj: (−0,75) : (−3/8).',
        steps:[
          'Dva negativna broja daju PLUS (+). Pretvorimo 0,75 = 3/4.',
          '(3/4) : (3/8) = (3/4) · (8/3).',
          'Skrate se 3 i 3, i 8 : 4 = 2 ⇒ rezultat je +2.'
        ],
        answer:'2.'
      },
      {
        title:'Dvojni razlomak sa zbirom u brojiocu i imeniocu (Napredni)',
        statement:'Izračunaj vrednost dvojnog razlomka: (1/2 − 3/4) / (1/3 + 1/6).',
        steps:[
          'Izračunamo gornji deo (brojilac): 1/2 − 3/4 = 2/4 − 3/4 = −1/4.',
          'Izračunamo donji deo (imenilac): 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2.',
          'Podelimo: (−1/4) : (1/2) = (−1/4) · 2 = −1/2.'
        ],
        answer:'−1/2.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: a) (−3/4) : (9/8);  b) (−5/7) : (−10/21);  c) (−8/9) : 4.',hint:'Pretvori deljenje u množenje recipročnim brojem.',steps:['a) −(3/4)·(8/9) = −2/3.','b) +(5/7)·(21/10) = +3/2.','c) (−8/9)·(1/4) = −2/9.'],answer:'a) −2/3;  b) 3/2;  c) −2/9.'},
      {level:'basic',prompt:'Izračunaj sa decimalnim brojevima: a) (−3,6) : 0,9;  b) (−4,5) : (−0,15).',hint:'Pomeri zarez da delilac bude ceo broj.',steps:['a) (−36) : 9 = −4.','b) 450 : 15 = +30.'],answer:'a) −4;  b) 30.'},
      {level:'medium',prompt:'Izračunaj: (−3 1/3) : (−1 2/3).',hint:'−10/3 i −5/3.',steps:['+(10/3) · (3/5) = +2.'],answer:'2.'},
      {level:'medium',prompt:'Izračunaj: (−1,2) : (3/5) + 0,5.',hint:'−1,2 = −6/5; prvo deljenje pa sabiranje!',steps:['(−6/5) · (5/3) = −2.','−2 + 0,5 = −1,5 (ili −3/2).'],answer:'−1,5 (ili −3/2).'},
      {level:'advanced',prompt:'Izračunaj dvojni razlomak: (−2/3 + 1/2) / (1/4 − 5/12).',hint:'Gornji izraz ima NZS 6, donji ima NZS 12.',steps:['Gore: −4/6 + 3/6 = −1/6.','Dole: 3/12 − 5/12 = −2/12 = −1/6.','(−1/6) : (−1/6) = +1.'],answer:'1.'},
      {level:'advanced',prompt:'Izračunaj: (−3/4) : (−9/16) : (−4/3).',hint:'Deljenje nije asocijativno — radi strogo SLEVA NADESNO (ili oba delioca pretvori u recipročne)!',steps:['Tri minusa ⇒ znak je −.','−(3/4) · (16/9) · (3/4) = −1.'],answer:'−1.'}
    ]
  },

  'g6-izrazi-q':{
    richMode:true,
    svg:SVGS['g6-izrazi-q'],
    summary:'Složeni brojevni izrazi u Q spajaju sve operacije, zagrade, stepene i decimalne brojeve — tajna tačnosti bez greške je strog redosled i ujednačavanje zapisa!',
    realLife:'U fizici, hemiji i finansijama formule skoro uvek kombinuju razlomke, negativne brojeve, zagrade i kvadrate — jedan pogrešan redosled menja ceo rezultat eksperimenta ili budžeta!',
    goals:[
      'Da poštuješ strog redosled operacija u skupu Q (zagrade, apsolutne, stepeni, ·/ :, +/−)',
      'Da prepoznaš kada je bolje sve pretvoriti u razlomke, a kada u decimalne brojeve',
      'Da precizno računaš kvadrate i kubove negativnih racionalnih brojeva'
    ],
    keyIdea:'Kod složenih izraza u Q radi mirno red po red: (1) ujednači zapis (mešovite u neprave, periodične/trećine u razlomke), (2) sredi zagrade i stepene, (3) množenje/deljenje uz skraćivanje, (4) sabiranje/oduzimanje!',
    formula:'(−a/b)² = +a²/b²   |   −(a/b)² = −a²/b²   |   (−a/b)³ = −a³/b³',
    keyFacts:[
      'Kvadrat negativnog razlomka u zagradi je pozitivan: (−2/3)² = +4/9, ali bez zagrade −(2/3)² = −4/9!',
      'Kub negativnog razlomka ostaje negativan: (−1/2)³ = −1/8.',
      'Ako u izrazu postoji 1/3, 1/6, 1/7 ili 1/9, SVE decimalne brojeve pretvori u razlomke!',
      'Uvek skraćuj međurezultate — manji brojevi znače manje šanse za grešku!'
    ],
    visualTitle:'Četiri zlatna pravila za složene izraze u Q',
    visualLead:'Proveri ova 4 detalja pre svakog računa:',
    cases:[
      {label:'Zagrade i koraci',rule:'Prvo okrugle ( ), zatim uglaste [ ], pa ostatak.',example:'[−1/2 + (3/4 − 1)] = [−1/2 − 1/4] = −3/4'},
      {label:'Stepeni u Q',rule:'Paran stepen u zagradi → (+), neparan → (−).',example:'(−3/2)² = +9/4   ·   (−2/3)³ = −8/27'},
      {label:'Mešani zapis',rule:'0,25 = 1/4, 0,5 = 1/2, 0,75 = 3/4, 0,2 = 1/5, 0,4 = 2/5.',example:'−0,75 : 3/2 = (−3/4)·(2/3) = −1/2'},
      {label:'Apsolutna vrednost',rule:'Izračunaj ceo izraz unutar | | pre skidanja crta!',example:'|1/3 − 5/6| = |−3/6| = +1/2'}
    ],
    strategy:[
      'Podvuci operacije koje imaju prednost (zagrade, stepeni, množenje/deljenje) pre nego što počneš.',
      'Svaki korak piši u novom redu ispod znaka = da lako pronađeš grešku ako je ima.',
      'Nikada ne sabiraj broj ispred zagrade sa brojem koji množi zagradu (npr. 1 − 2·(…) ≠ −1·(…)!).',
      'Na kraju proveri znak i skrati rezultat do neskrativog razlomka.'
    ],
    checkTip:'Najopasnija zamka u izrazima: u 1/2 − 3/2 · (4/3), PRVO se radi množenje 3/2 · 4/3 = 2, pa tek onda 1/2 − 2 = −3/2! Nikad ne oduzimaj 1/2 − 3/2 pre množenja!',
    pitfall:'Učenici najčešće greše na dve stvari: urade sabiranje/oduzimanje pre množenja i zaborave da (−1/2)² = +1/4 (a ne −1/4 ili −1/2)!',
    wrongRight:[
      {wrong:'1/2 − 1/2 · 4 = 0 · 4 = 0',right:'1/2 − (1/2 · 4) = 1/2 − 2 = −3/2',why:'Množenje ima prednost u odnosu na oduzimanje!'},
      {wrong:'(−2/3)² = −4/9',right:'(−2/3)² = (−2/3) · (−2/3) = +4/9',why:'Minus je unutar zagrade i kvadrira se zajedno sa razlomkom!'}
    ],
    quickChecks:[
      {q:'Izračunaj: 1/3 − 2/3 · (−3/4).',a:'Prvo množenje: −2/3 · (−3/4) = +1/2 ⇒ 1/3 + 1/2 = 5/6.'},
      {q:'Izračunaj: (−1/2)² − (−1/2)³.',a:'1/4 − (−1/8) = 2/8 + 1/8 = 3/8.'}
    ],
    remember:'Redosled je zakon: zagrade → stepeni i | | → množenje i deljenje → sabiranje i oduzimanje!',
    examples:[
      {
        title:'Izraz sa zagradom i deljenjem (Osnovni)',
        statement:'Izračunaj: (1/3 − 3/4) : (−5/6) + 1/2.',
        steps:[
          'Zagrada: 1/3 − 3/4 = 4/12 − 9/12 = −5/12.',
          'Deljenje: (−5/12) : (−5/6) = +(5/12) · (6/5) = +6/12 = +1/2.',
          'Sabiranje: 1/2 + 1/2 = 1.'
        ],
        answer:'1.'
      },
      {
        title:'Izraz sa stepenima i decimalnim brojevima (Srednji)',
        statement:'Izračunaj: (−1,5)² − 3/4 · (−2 2/3) + |−1/4|.',
        steps:[
          'Pretvorimo u razlomke: −1,5 = −3/2, −2 2/3 = −8/3.',
          '(−3/2)² = 9/4;  −3/4 · (−8/3) = +2;  |−1/4| = 1/4.',
          'Zbir: 9/4 + 2 + 1/4 = 10/4 + 2 = 5/2 + 2 = 9/2 = 4,5.'
        ],
        answer:'9/2 (ili 4,5).'
      },
      {
        title:'Izraz sa uglastim zagradama (Napredni)',
        statement:'Izračunaj: −2/5 · [ 1 1/4 − (0,75 − 2) : (−1/2) ] + 1.',
        steps:[
          'Okrugla zagrada: 0,75 − 2 = −1,25 = −5/4.',
          'Deljenje u uglastoj zagradi: (−5/4) : (−1/2) = +(5/4) · 2 = +5/2 = 10/4.',
          'Uglasta zagrada: 1 1/4 − 10/4 = 5/4 − 10/4 = −5/4.',
          'Množenje pa sabiranje: (−2/5) · (−5/4) + 1 = +1/2 + 1 = 3/2 = 1,5.'
        ],
        answer:'3/2 (ili 1,5).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj: (−1/2 + 2/3) · (−6).',hint:'Prvo zagrada (NZS = 6), pa množenje sa −6.',steps:['(−3/6 + 4/6) · (−6) = (1/6) · (−6) = −1.'],answer:'−1.'},
      {level:'basic',prompt:'Izračunaj: 3/4 − 5/4 · (−2/5).',hint:'Prvo množenje −5/4 · (−2/5) = +1/2!',steps:['3/4 + 1/2 = 3/4 + 2/4 = 5/4.'],answer:'5/4 (ili 1,25).'},
      {level:'medium',prompt:'Izračunaj: (−2/3)² : (−4/9) + 1,5.',hint:'(−2/3)² = +4/9; zatim 4/9 : (−4/9) = −1!',steps:['(4/9) : (−4/9) + 1,5 = −1 + 1,5 = 0,5.'],answer:'0,5 (ili 1/2).'},
      {level:'medium',prompt:'Izračunaj: |−3/5 + 0,2| · (−5/2) − 1.',hint:'0,2 = 1/5, pa je unutar apsolutne vrednosti −2/5.',steps:['|−2/5| = 2/5.','(2/5) · (−5/2) − 1 = −1 − 1 = −2.'],answer:'−2.'},
      {level:'advanced',prompt:'Izračunaj: [−1,2 + 3/5 : (−0,3)] · (−5/8).',hint:'3/5 = 0,6; prvo 0,6 : (−0,3) = −2!',steps:['[−1,2 − 2] · (−5/8) = (−3,2) · (−5/8).','+(16/5) · (5/8) = +2.'],answer:'2.'},
      {level:'advanced',prompt:'Izračunaj: (−1/2)³ · 4 + (3/4 − 1 1/2) : (−3/8).',hint:'(−1/2)³ = −1/8; zagrada je 3/4 − 6/4 = −3/4.',steps:['(−1/8) · 4 = −1/2.','(−3/4) : (−3/8) = +(3/4) · (8/3) = +2.','−1/2 + 2 = 3/2 = 1,5.'],answer:'3/2 (ili 1,5).'}
    ]
  },

  'g6-jednacine-q':{
    richMode:true,
    svg:SVGS['g6-jednacine-q'],
    summary:'U skupu Q svaka linearna jednačina oblika a·x + b = c (a ≠ 0) ima tačno jedno rešenje — a najbrži način za jednačine sa razlomcima je množenje cele jednačine sa NZS imenilaca!',
    realLife:'Ako je posle popusta od 1/4 cene jakna koštala 4.500 dinara (3/4 · x = 4500), jednačinom u Q odmah otkrivaš staru cenu: x = 4500 · 4/3 = 6.000 dinara!',
    goals:[
      'Da rešavaš osnovne i dvokoračne jednačine sa razlomcima i decimalnim brojevima u Q',
      'Da primeniš trik oslobađanja od imenilaca množenjem cele jednačine sa NZS',
      'Da postaviš i rešiš tekstualni zadatak pomoću linearne jednačine u Q'
    ],
    keyIdea:'Pomnožiš li SVAKI član (i levo i desno!) jednačine sa NZS svih imenilaca, svi razlomci nestaju u jednom jedinom potezu i ostaje jednostavna jednačina sa celim brojevima!',
    formula:'a·x = b ⇒ x = b : a = b · (1/a)   |   Množenje cele jednačine sa NZS čuva rešenje!',
    keyFacts:[
      'Prilikom prebacivanja člana sa jedne strane znaka = na drugu, menja mu se znak (+ ↔ −).',
      'Kada je (a/b) · x = c, najbrže dobijaš x tako što pomnožiš obe strane sa recipročnim brojem (b/a)!',
      'Kada množiš celu jednačinu sa NZS, NE ZABORAVI da pomnožiš i cele brojeve (članove bez razlomka)!',
      'Uvek uradi brzu proveru tako što dobijeni broj x vratiš u početnu jednačinu.'
    ],
    visualTitle:'Četiri koraka za jednačine u Q',
    visualLead:'Od razlomaka do čistog rešenja:',
    cases:[
      {label:'Sabiranje / oduzimanje',rule:'Prebaci poznati racionalan broj na drugu stranu uz promenu znaka.',example:'x + 3/4 = −1/2 ⇒ x = −2/4 − 3/4 = −5/4'},
      {label:'Koeficijent razlomak',rule:'Pomnoži obe strane recipročnim brojem koeficijenta!',example:'(−2/3)x = 4/5 ⇒ x = (4/5)·(−3/2) = −6/5'},
      {label:'Množenje sa NZS',rule:'Pomnoži SVAKI član jednačine sa NZS svih imenilaca!',example:'x/3 − 1/2 = 1 |·6 ⇒ 2x − 3 = 6 ⇒ x = 9/2'},
      {label:'Tekstualni zadatak',rule:'Nepoznatu označi sa x, prevedi reči u jednačinu, pa reši.',example:'Posle popusta od 1/3 ostane 2/3 cene: (2/3)·x = 12 ⇒ x = 18'}
    ],
    strategy:[
      'Ako jednačina ima razlomke sa različitim imeniocima, pronađi NZS i pomnoži SVAKI član leve i desne strane.',
      'Odvoji član sa nepoznatom x (ili zagradu sa x) na jednu stranu, a poznate brojeve prebaci na drugu uz promenu znaka.',
      'Ako je x unutar zagrade (npr. (3/4) · (x + 2/3) = 9/4), prvo podeli brojem ispred zagrade (pomnoži recipročnim), pa tek onda odvoji x.',
      'Skrati konačan razlomak i obavezno proveri rešenje u početnoj jednačini!'
    ],
    checkTip:'Najveća zamka kod množenja sa NZS: u x/2 + 3 = 5/4 (NZS = 4), MORAŠ da pomnožiš i broj 3 sa 4 → 2x + 12 = 5 (NE 2x + 3 = 5!).',
    pitfall:'Učenici zaborave da pri množenju sa NZS pomnože i cele brojeve (npr. +3 u x/2 + 3 = 5/4), ili pri rešavanju (−3/4)·x = 6 oduzmu −3/4 umesto da podele (pomnože recipročnim)!',
    wrongRight:[
      {wrong:'x/2 + 3 = 5/4  |·4  ⇒  2x + 3 = 5',right:'x/2 + 3 = 5/4  |·4  ⇒  2x + 12 = 5  ⇒  x = −7/2',why:'Svaki član jednačine (pa i +3!) mora se pomnožiti sa 4!'},
      {wrong:'(−3/4)x = 6  ⇒  x = 6 − (−3/4)',right:'x = 6 : (−3/4) = 6 · (−4/3) = −8',why:'Između (−3/4) i x stoji MNOŽENJE, pa se jednačina deli (množi recipročnim)!'}
    ],
    quickChecks:[
      {q:'Reši: (−3/5) · x = 6/5.',a:'x = (6/5) · (−5/3) = −2.'},
      {q:'Reši: x/2 − 1/3 = 1/6.',a:'Množimo sa 6: 3x − 2 = 1 ⇒ 3x = 3 ⇒ x = 1.'}
    ],
    remember:'Množenje cele jednačine sa NZS briše sve razlomke — samo ne zaboravi da pomnožiš SVAKI član!',
    examples:[
      {
        title:'Dvokoračna jednačina sa razlomcima (Osnovni)',
        statement:'Reši u skupu Q jednačinu: (2/3) · x − 1/2 = −5/6.',
        steps:[
          'Pomnožimo celu jednačinu sa NZS(3, 2, 6) = 6: 4x − 3 = −5.',
          'Prebacimo −3 na desnu stranu: 4x = −5 + 3 = −2.',
          'Podelimo sa 4: x = −2/4 = −1/2. Provera: (2/3)·(−1/2) − 1/2 = −1/3 − 1/2 = −5/6 ✓.'
        ],
        answer:'x = −1/2 (ili −0,5).'
      },
      {
        title:'Jednačina sa decimalnim brojevima i zagradom (Srednji)',
        statement:'Reši jednačinu: 0,4 · (x − 2,5) = −1,8.',
        steps:[
          'Posmatramo zagradu (x − 2,5) kao nepoznati činilac i delimo sa 0,4: x − 2,5 = (−1,8) : 0,4 = −18 : 4 = −4,5.',
          'Odredimo nepoznati umanjenik: x = −4,5 + 2,5 = −2.',
          'Provera: 0,4 · (−2 − 2,5) = 0,4 · (−4,5) = −1,8 ✓.'
        ],
        answer:'x = −2.'
      },
      {
        title:'Složenija jednačina sa zagradom i mešovitim brojevima (Napredni)',
        statement:'Reši u skupu Q jednačinu i proveri rešenje: 1 1/2 − (3/4) · (x + 2/3) = −3/4.',
        steps:[
          'Pretvorimo mešoviti broj: 1 1/2 = 3/2. Posmatramo proizvod (3/4) · (x + 2/3) kao nepoznati umanjilac: (3/4) · (x + 2/3) = 3/2 − (−3/4) = 6/4 + 3/4 = 9/4.',
          'Odredimo nepoznati činilac (x + 2/3) deljenjem (množenjem recipročnim): x + 2/3 = (9/4) : (3/4) = (9/4) · (4/3) = 3.',
          'Odredimo nepoznati sabirak: x = 3 − 2/3 = 9/3 − 2/3 = 7/3 = 2 1/3.',
          'Provera: 1 1/2 − (3/4) · (7/3 + 2/3) = 3/2 − (3/4) · 3 = 6/4 − 9/4 = −3/4 ✓.'
        ],
        answer:'x = 7/3 (ili 2 1/3).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Reši u Q: a) x + 2/5 = −3/10;  b) (−4/7) · x = 8/21.',hint:'U a) oduzmi 2/5 = 4/10; u b) pomnoži sa −7/4.',steps:['a) x = −3/10 − 4/10 = −7/10.','b) x = (8/21) · (−7/4) = −2/3.'],answer:'a) x = −7/10;  b) x = −2/3.'},
      {level:'basic',prompt:'Reši u Q: 1,5 · x + 2,4 = −0,6.',hint:'Prvo prebaci +2,4 na desnu stranu.',steps:['1,5x = −0,6 − 2,4 = −3 ⇒ x = −3 : 1,5 = −2.'],answer:'x = −2.'},
      {level:'medium',prompt:'Reši množenjem sa NZS: x/4 − 1/6 = 1/3.',hint:'NZS(4, 6, 3) = 12.',steps:['3x − 2 = 4 ⇒ 3x = 6 ⇒ x = 2.'],answer:'x = 2.'},
      {level:'medium',prompt:'Reši jednačinu: (3/4) · (x + 2/3) = −1/2.',hint:'Posmatraj zagradu kao nepoznati činilac i pomnoži obe strane sa 4/3.',steps:['x + 2/3 = (−1/2) · (4/3) = −2/3.','x = −2/3 − 2/3 = −4/3.'],answer:'x = −4/3.'},
      {level:'advanced',prompt:'Reši u skupu Q jednačinu i proveri rešenje: 2/3 − (4/5) · (x − 1/2) = 2 2/3.',hint:'Prvo odvoji proizvod (4/5) · (x − 1/2) kao nepoznati umanjilac (2 2/3 = 8/3), pa pomnoži recipročnim 5/4!',steps:['(4/5) · (x − 1/2) = 2/3 − 8/3 = −6/3 = −2.','x − 1/2 = (−2) · (5/4) = −5/2 ⇒ x = −5/2 + 1/2 = −4/2 = −2.','Provera: 2/3 − (4/5) · (−5/2) = 2/3 − (−2) = 2 2/3 ✓.'],answer:'x = −2.'},
      {level:'advanced',prompt:'Ako se dve trećine nekog racionalnog broja uvećaju za 2,5, dobije se 10,5. Koji je to broj?',hint:'Postavi jednačinu (2/3) · x + 2,5 = 10,5.',steps:['(2/3) · x = 10,5 − 2,5 = 8 ⇒ x = 8 · (3/2) = 12.','Provera: (2/3) · 12 + 2,5 = 8 + 2,5 = 10,5 ✓.'],answer:'Traženi broj je 12.'}
    ]
  },

  'g6-nejednacine-q':{
    richMode:true,
    svg:SVGS['g6-nejednacine-q'],
    summary:'Nejednačine u skupu Q rešavamo istim koracima kao jednačine — uz JEDNO zlatno pravilo: množenje ili deljenje NEGATIVNIM racionalnim brojem OBAVEZNO okreće smer nejednakosti!',
    realLife:'Ako budžet za gorivo ne sme preći 3.000 dinara, a litar košta 195,5 dinara, nejednačina 195,5·x ≤ 3000 pokazuje sve moguće količine goriva (beskonačno mnogo racionalnih vrednosti na intervalu)!',
    goals:[
      'Da rešavaš linearne nejednačine u Q sa razlomcima i decimalnim brojevima',
      'Da nepogrešivo okrećeš znak (< ↔ >, ≤ ↔ ≥) kada množiš/deliš negativnim brojem',
      'Da prikažeš rešenja na brojevnoj pravoj (pun ● vs prazan ○ kružić) i izdvojiš granični ceo broj'
    ],
    keyIdea:'U skupu Q nejednačina (npr. x < 3/2) ima BESKONAČNO MNOGO rešenja koja čine celu polupravu na brojevnoj pravoj! Zato rešenje zapisujemo kao nejednakost (npr. x ≥ −6) i crtamo šrafiranu polupravu.',
    formula:'a < 0:   a·x < b  ⇒  x > b/a   |   ≤, ≥ → pun kružić ●   |   <, > → prazan ○',
    keyFacts:[
      'Sabiranje i oduzimanje bilo kog broja (pa i negativnog!) NE menja smer znaka nejednakosti.',
      'Množenje ili deljenje POZITIVNIM brojem (npr. NZS > 0) NE menja smer znaka.',
      'Množenje ili deljenje NEGATIVNIM brojem (npr. · (−3/2) ili : (−0,5)) UVEK OKREĆE SMER znaka (< ↔ >, ≤ ↔ ≥)!',
      'Ako zadatak traži najveći/najmanji CEO broj iz skupa rešenja Q, pogledaj prvi ceo broj unutar šrafirane poluprave!'
    ],
    visualTitle:'Četiri pravila za nejednačine u Q',
    visualLead:'Pazi na znak koeficijenta uz x u poslednjem koraku:',
    cases:[
      {label:'Pozitivan koeficijent',rule:'Deliš/množiš pozitivnim → smer OSTAJE ISTI.',example:'(2/3)x < −4  |·(3/2) ⇒ x < −6'},
      {label:'Negativan koeficijent',rule:'Deliš/množiš negativnim → SMER SE OKREĆE!',example:'(−2/3)x ≤ 4  |·(−3/2) ⇒ x ≥ −6'},
      {label:'Množenje sa NZS',rule:'Pošto je NZS > 0, množenje sa NZS čuva smer nejednakosti!',example:'x/2 − 1/3 > 1/6 |·6 ⇒ 3x − 2 > 1 ⇒ x > 1'},
      {label:'Granični ceo broj',rule:'Za x < 7/2 (= 3,5) najveći ceo je 3; za x < 3 najveći ceo je 2!',example:'x ≤ −5/2 (= −2,5) ⇒ najveći ceo je −3'}
    ],
    strategy:[
      'Pomnoži celu nejednačinu pozitivnim NZS imenilaca (smer ostaje isti!).',
      'Odvoji član sa nepoznatom x (ili zagradu sa x) na levoj strani, a poznate brojeve prebaci desno (sabiranje/oduzimanje čuva smer).',
      'U poslednjem koraku pogledaj znak broja kojim deliš: ako je NEGATIVAN, OBAVEZNO okreni znak!',
      'Proveri rešenje jednim jednostavnim brojem (npr. x = 0): ako 0 zadovoljava tvoje rešenje, mora zadovoljiti i početnu nejednačinu!'
    ],
    checkTip:'Najbolji trik za proveru svake nejednačine: ubaci x = 0 u početnu nejednačinu! Ako za x = 0 važi tačna nejednakost, tvoja poluprava rešenja MORA sadržati nulu!',
    pitfall:'Dve najčešće greške: (1) zaboravljeno okretanje znaka pri deljenju sa −a, (2) za x < −2,5 učenici napišu da je najveći ceo broj −2 (ali −2 > −2,5 — tačno je −3!).',
    wrongRight:[
      {wrong:'−0,5x > 3 ⇒ x > −6',right:'−0,5x > 3  |: (−0,5) ⇒ x < −6',why:'Delimo negativnim brojem (−0,5), pa se > okreće u <! (Provera za x = 0: 0 > 3 je netačno ✓.)'},
      {wrong:'Najveći ceo broj za x < −2,5 je −2.',right:'Najveći ceo broj za x < −2,5 je −3!',why:'Na brojevnoj pravoj −3 je levo od −2,5, a −2 je desno (veće od −2,5)!'}
    ],
    quickChecks:[
      {q:'Reši u Q: −(1/3) · x ≥ 2.',a:'Množimo sa −3 i okrećemo znak: x ≤ −6.'},
      {q:'Koji je najmanji ceo broj koji zadovoljava x > −7/3?',a:'−7/3 = −2,33…, pa je prvi ceo broj desno od njega −2.'}
    ],
    remember:'Pozitivan delilac = smer isti; NEGATIVAN delilac = OKRENI SMER! Uvek testiraj nulom (x = 0)!',
    examples:[
      {
        title:'Nejednačina sa negativnim razlomkom (Osnovni)',
        statement:'Reši u skupu Q nejednačinu: −(3/4) · x + 1/2 ≤ 2.',
        steps:[
          'Prebacimo +1/2 desno: −(3/4)x ≤ 2 − 1/2 = 3/2.',
          'Pomnožimo obe strane sa −4/3 i OKRENEMO znak ≤ u ≥: x ≥ (3/2) · (−4/3) = −2.',
          'Provera sa x = 0 (koji zadovoljava 0 ≥ −2): 0 + 1/2 ≤ 2 ✓!'
        ],
        answer:'x ≥ −2.'
      },
      {
        title:'Oslobađanje imenilaca i najveći ceo broj (Srednji)',
        statement:'Reši u Q nejednačinu (2/3) · x − 1/2 < 5/6 i odredi najveći ceo broj koji je zadovoljava.',
        steps:[
          'Pomnožimo celu nejednačinu sa NZS(3, 2, 6) = 6 (pozitivan broj, pa smer ostaje isti!): 4x − 3 < 5.',
          'Prebacimo −3 na desnu stranu: 4x < 5 + 3 ⇒ 4x < 8.',
          'Podelimo sa 4 (pozitivan!): x < 2.',
          'Pošto je znak strogo < (broj 2 ne ulazi!), najveći ceo broj koji zadovoljava x < 2 je 1.'
        ],
        answer:'x < 2;  najveći ceo broj je 1.'
      },
      {
        title:'Nejednačina sa decimalnim brojevima i zagradom (Napredni)',
        statement:'Reši u skupu Q nejednačinu: 1,4 − 0,6 · (x + 2) ≥ 2,6.',
        steps:[
          'Prebacimo 1,4 na desnu stranu: −0,6 · (x + 2) ≥ 2,6 − 1,4 ⇒ −0,6 · (x + 2) ≥ 1,2.',
          'Podelimo obe strane sa −0,6 (NEGATIVAN broj!) i OBAVEZNO okrenemo znak ≥ u ≤: x + 2 ≤ 1,2 : (−0,6) = −2.',
          'Odvojimo x: x ≤ −2 − 2 ⇒ x ≤ −4.',
          'Provera za x = −4: 1,4 − 0,6 · (−4 + 2) = 1,4 + 1,2 = 2,6 ≥ 2,6 ✓.'
        ],
        answer:'x ≤ −4.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Reši u Q: a) x − 3/4 > −1/2;  b) (−2/5) · x < 4.',hint:'U b) pomnoži sa −5/2 i okreni < u >!',steps:['a) x > −2/4 + 3/4 ⇒ x > 1/4.','b) x > 4 · (−5/2) ⇒ x > −10.'],answer:'a) x > 1/4;  b) x > −10.'},
      {level:'basic',prompt:'Reši u Q: −0,4 · x ≥ 2,4.',hint:'Podeli sa −0,4 i okreni ≥ u ≤.',steps:['x ≤ 2,4 : (−0,4) = −6.'],answer:'x ≤ −6.'},
      {level:'medium',prompt:'Reši u Q množenjem sa NZS: x/3 + 1/2 ≤ 5/6.',hint:'Pomnoži sa 6 (pozitivan!).',steps:['2x + 3 ≤ 5 ⇒ 2x ≤ 2 ⇒ x ≤ 1.'],answer:'x ≤ 1.'},
      {level:'medium',prompt:'Odredi najveći ceo broj x koji zadovoljava nejednačinu: 2x + 3 < −2.',hint:'Reši u Q pa nađi prvi ceo broj levo od granice.',steps:['2x < −5 ⇒ x < −5/2 = −2,5.','Najveći ceo broj strogo manji od −2,5 je −3.'],answer:'x < −2,5;  najveći ceo broj je −3.'},
      {level:'advanced',prompt:'Reši u skupu Q nejednačinu: 5/6 − (2/3) · (x − 1) ≥ −1/2.',hint:'Prvo prebaci 5/6 desno, a zatim pomnoži sa −3/2 uz OBAVEZNO okretanje znaka ≥ u ≤!',steps:['−(2/3) · (x − 1) ≥ −1/2 − 5/6 = −3/6 − 5/6 = −8/6 = −4/3.','Množimo sa −3/2 i okrećemo znak: x − 1 ≤ (−4/3) · (−3/2) = 2.','x ≤ 2 + 1 ⇒ x ≤ 3. (Provera za x = 0: 5/6 + 2/3 = 3/2 ≥ −1/2 ✓.)'],answer:'x ≤ 3.'},
      {level:'advanced',prompt:'Odredi skup svih prirodnih brojeva n koji zadovoljavaju nejednačinu 3/2 − (1/4) · n > 0,5.',hint:'Prebaci 3/2 = 1,5 desno i pazi na okretanje znaka!',steps:['−0,25n > 0,5 − 1,5 = −1 ⇒ delimo sa −0,25 ⇒ n < 4.','Prirodni brojevi manji od 4 su n ∈ {1, 2, 3}.'],answer:'n ∈ {1, 2, 3}.'}
    ]
  }
});

const items=[
  ['g6-skup-racionalnih',null,L('Skup racionalnih brojeva (Q) i brojevna prava','Скуп рационалних бројева (Q) и бројевна права')],
  ['g6-suprotni-apsolutna-q',null,L('Suprotni racionalni brojevi i apsolutna vrednost','Супротни рационални бројеви и апсолутна вредност')],
  ['g6-ekvivalentni-decimalni',null,L('Ekvivalentni razlomci i decimalni zapis','Еквивалентни разломци и децимални запис')],
  ['g6-uporedjivanje-q',null,L('Upoređivanje racionalnih brojeva','Упоређивање рационалних бројева')],
  ['g6-sabiranje-oduzimanje-q',null,L('Sabiranje i oduzimanje racionalnih brojeva','Сабирање и одузимање рационалних бројева')],
  ['g6-mnozenje-q',null,L('Množenje racionalnih brojeva','Множење рационалних бројева')],
  ['g6-deljenje-q',null,L('Deljenje racionalnih brojeva','Дељење рационалних бројева')],
  ['g6-izrazi-q',null,L('Složeni brojevni izrazi u skupu Q','Сложени бројевни изрази у скупу Q')],
  ['g6-jednacine-q',null,L('Jednačine u skupu Q','Једначине у скупу Q')],
  ['g6-nejednacine-q',null,L('Nejednačine u skupu Q','Неједначине у скупу Q')],
  ['g6-priprema-pismeni-2',null,L('Priprema za 2. pismeni zadatak','Припрема за 2. писмени задатак'),'practice'],
  ['g6-test-racionalni',null,L('Završni test — Racionalni brojevi','Завршни тест — Рационални бројеви'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Racionalni brojevi (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Рационални бројеви (Група А и Група Б · 100 поена · А4 штампа).')
      : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G6.registerAreaModule('racionalni-brojevi',{items,lessons});

/* Registracija lekcija u globalnoj pretrazi */
if(window.MatematikONSearch?.registerItems){
  window.MatematikONSearch.registerItems(
    items.map(([id,,title,kind])=>({
      id,
      url:`/lekcija.html?razred=6&id=${id}`,
      area:'razred6',
      kind:kind==='test'?'test':'lesson',
      t:L(`6. razred: ${title[0]}`,`6. разред: ${title[1]}`),
      k:`6 razred sesti racionalni brojevi skup Q razlomci decimalni ${title[0].toLowerCase()}`
    }))
  );
}
})();
