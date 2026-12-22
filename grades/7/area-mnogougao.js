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
  'g7-mnogougao-dijagonale':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Konveksni petougao i njegove dijagonale':'Конвексни петоугао и његове дијагонале'}</text>
    <polygon points="130,68 202,120 175,204 85,204 58,120" fill="rgba(85,40,201,0.11)" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="130" y1="68" x2="175" y2="204" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 3"/>
    <line x1="130" y1="68" x2="85" y2="204" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 3"/>
    <line x1="202" y1="120" x2="58" y2="120" stroke="#0d6e7a" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.65"/>
    <line x1="202" y1="120" x2="85" y2="204" stroke="#0d6e7a" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.65"/>
    <line x1="58" y1="120" x2="175" y2="204" stroke="#0d6e7a" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.65"/>
    <circle cx="130" cy="68" r="5" fill="#e11d48"/>
    <text x="130" y="57" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">A</text>
    <text x="214" y="124" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">B</text>
    <text x="184" y="218" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">C</text>
    <text x="72" y="218" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">D</text>
    <text x="44" y="124" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">E</text>
    <rect x="248" y="58" width="206" height="162" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="351" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">${s==='latn'?'Iz JEDNOG temena:':'Из ЈЕДНОГ темена:'}</text>
    <text x="351" y="110" text-anchor="middle" font-family="Manrope,sans-serif" font-size="18" font-weight="800" fill="var(--ppt-svg-ink)">dₙ = n − 3</text>
    <text x="351" y="138" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#0d6e7a">${s==='latn'?'UKUPNO dijagonala:':'УКУПНО дијагонала:'}</text>
    <text x="351" y="168" text-anchor="middle" font-family="Manrope,sans-serif" font-size="18" font-weight="800" fill="#5528c9">Dₙ = n(n − 3) / 2</text>
    <text x="351" y="198" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#059669">${s==='latn'?'Za n = 5: d₅ = 2;  D₅ = 5':'За n = 5: d₅ = 2;  D₅ = 5'}</text>
    <text x="240" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Zašto −3? Ne spajamo teme sa sobom i 2 susedna; delimo sa 2!':'Зашто −3? Не спајамо теме са собом и 2 суседна; делимо са 2!'}</text>
  `,'Dijagonale mnogougla'),

  'g7-mnogougao-uglovi':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Triangulacija: (n − 2) trouglova u n-uglu':'Триангулација: (n − 2) троуглова у n-углу'}</text>
    <polygon points="118,68 194,108 184,198 76,208 46,126" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="118" y1="68" x2="184" y2="198" stroke="#e11d48" stroke-width="2.2"/>
    <line x1="118" y1="68" x2="76" y2="208" stroke="#e11d48" stroke-width="2.2"/>
    <text x="78" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">180°</text>
    <text x="128" y="164" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">180°</text>
    <text x="166" y="138" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">180°</text>
    <rect x="234" y="58" width="222" height="74" rx="14" fill="rgba(85,40,201,0.11)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="345" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'ZBIR UNUTRAŠNJIH UGLOVA':'ЗБИР УНУТРАШЊИХ УГЛОВА'}</text>
    <text x="345" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">Sₙ = (n − 2) · 180°</text>
    <rect x="234" y="148" width="222" height="74" rx="14" fill="rgba(5,150,105,0.11)" stroke="#059669" stroke-width="1.8"/>
    <text x="345" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'ZBIR SPOLJAŠNJIH UGLOVA':'ЗБИР СПОЉАШЊИХ УГЛОВА'}</text>
    <text x="345" y="204" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">S′ₙ = 360° (${s==='latn'?'UVEK!':'УВЕК!'})</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">α + α₁ = 180°   |   n=5: S₅ = 540°;  n=6: S₆ = 720°</text>
  `,'Zbir unutrašnjih i spoljašnjih uglova mnogougla'),

  'g7-pravilni-mnogougao':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Pravilni mnogougao i karakteristični trougao':'Правилни многоугао и карактеристични троугао'}</text>
    <polygon points="184,148 156,196 100,196 72,148 100,100 156,100" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="2.4"/>
    <polygon points="128,148 156,196 100,196" fill="rgba(225,29,72,0.17)" stroke="#e11d48" stroke-width="2.2"/>
    <circle cx="128" cy="148" r="4" fill="#e11d48"/>
    <text x="128" y="138" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">O</text>
    <text x="128" y="172" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#e11d48">φ</text>
    <text x="106" y="176" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#5528c9">R</text>
    <text x="128" y="214" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#0d6e7a">a</text>
    <text x="174" y="190" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">α</text>
    <rect x="234" y="58" width="222" height="164" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.8"/>
    <text x="345" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#e11d48">${s==='latn'?'Centralni = spoljašnji ugao:':'Централни = спољашњи угао:'}</text>
    <text x="345" y="112" text-anchor="middle" font-family="Manrope,sans-serif" font-size="17" font-weight="800" fill="var(--ppt-svg-ink)">φₙ = α₁ = 360° / n</text>
    <text x="345" y="142" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'Unutrašnji ugao:':'Унутрашњи угао:'}</text>
    <text x="345" y="170" text-anchor="middle" font-family="Manrope,sans-serif" font-size="16" font-weight="800" fill="var(--ppt-svg-ink)">αₙ = 180° − 360° / n</text>
    <text x="345" y="202" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="#0d6e7a">${s==='latn'?'Broj stranica: n = 360° / φₙ':'Број страница: n = 360° / φₙ'}</text>
    <text x="240" y="264" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.2" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Karakteristični trougao je JEDNAKOKRAKI (kraci R, osnovica a)!':'Карактеристични троугао је ЈЕДНАКОКРАКИ (краци R, основица a)!'}</text>
  `,'Pravilni mnogougao i karakteristični trougao'),

  'g7-kruznice-mnogougla':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Opisana (R) i upisana (r) kružnica':'Описана (R) и уписана (r) кружница'}</text>
    <circle cx="128" cy="148" r="70" fill="none" stroke="#5528c9" stroke-width="2.2" stroke-dasharray="5 3"/>
    <circle cx="128" cy="148" r="60.6" fill="none" stroke="#059669" stroke-width="2.2"/>
    <polygon points="198,148 163,208.6 93,208.6 58,148 93,87.4 163,87.4" fill="rgba(85,40,201,0.08)" stroke="var(--ppt-svg-ink)" stroke-width="2.2"/>
    <line x1="128" y1="148" x2="163" y2="208.6" stroke="#5528c9" stroke-width="2.4"/>
    <line x1="128" y1="148" x2="128" y2="208.6" stroke="#059669" stroke-width="2.4"/>
    <rect x="128" y="198" width="10" height="10" fill="none" stroke="#e11d48" stroke-width="1.6"/>
    <circle cx="128" cy="148" r="3.5" fill="#e11d48"/>
    <text x="155" y="182" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#5528c9">R</text>
    <text x="116" y="182" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="#059669">r</text>
    <text x="146" y="224" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">a/2</text>
    <rect x="226" y="56" width="230" height="174" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.8"/>
    <text x="341" y="82" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13.5" font-weight="800" fill="#e11d48">R² = r² + (a / 2)²</text>
    <text x="341" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'n = 6: R = a;  r = a√3 / 2':'n = 6: R = a;  r = a√3 / 2'}</text>
    <text x="341" y="144" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'n = 4: R = a√2 / 2;  r = a / 2':'n = 4: R = a√2 / 2;  r = a / 2'}</text>
    <text x="341" y="174" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'n = 3: R = a√3 / 3;  r = a√3 / 6':'n = 3: R = a√3 / 3;  r = a√3 / 6'}</text>
    <text x="341" y="208" text-anchor="middle" font-family="Manrope,sans-serif" font-size="11.5" font-weight="700" fill="var(--ppt-svg-muted)">${s==='latn'?'Oba kruga imaju ISTI centar O!':'Оба круга имају ИСТИ центар O!'}</text>
    <text x="240" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'r = h je visina karakterističnog trougla (apotema)!':'r = h је висина карактеристичног троугла (апотема)!'}</text>
  `,'Opisana i upisana kružnica pravilnog mnogougla'),

  'g7-konstrukcija-mnogougla':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Konstrukcija upisivanjem u kružnicu k(O, R)':'Конструкција уписивањем у кружницу k(O, R)'}</text>
    <circle cx="116" cy="144" r="64" fill="none" stroke="#5528c9" stroke-width="2"/>
    <polygon points="180,144 148,199.4 84,199.4 52,144 84,88.6 148,88.6" fill="rgba(85,40,201,0.11)" stroke="#5528c9" stroke-width="2.2"/>
    <polygon points="180,144 84,199.4 84,88.6" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 3"/>
    <circle cx="116" cy="144" r="3" fill="#5528c9"/>
    <text x="116" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#5528c9">${s==='latn'?'6-ugao (a = R) → 3-ugao':'6-угао (a = R) → 3-угао'}</text>
    <circle cx="354" cy="144" r="64" fill="none" stroke="#059669" stroke-width="2"/>
    <line x1="290" y1="144" x2="418" y2="144" stroke="#0d6e7a" stroke-width="1.6" stroke-dasharray="4 3"/>
    <line x1="354" y1="80" x2="354" y2="208" stroke="#0d6e7a" stroke-width="1.6" stroke-dasharray="4 3"/>
    <polygon points="418,144 354,208 290,144 354,80" fill="rgba(5,150,105,0.11)" stroke="#059669" stroke-width="2.2"/>
    <polygon points="418,144 399,189 354,208 309,189 290,144 309,99 354,80 399,99" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/>
    <text x="354" y="232" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.2" font-weight="800" fill="#059669">${s==='latn'?'4-ugao (AC ⊥ BD) → 8-ugao':'4-угао (AC ⊥ BD) → 8-угао'}</text>
    <text x="240" y="272" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Simetralama uglova udvostručujemo broj stranica: 3→6→12; 4→8→16!':'Симетралама углова удвостручујемо број страница: 3→6→12; 4→8→16!'}</text>
  `,'Konstrukcija pravilnih mnogouglova'),

  'g7-povrsina-mnogougla':s=>svgBase(`
    <text x="240" y="34" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="var(--ppt-svg-ink)">${s==='latn'?'Površina pravilnog mnogougla i šestougla':'Површина правилног многоугла и шестоугла'}</text>
    <polygon points="184,148 156,196 100,196 72,148 100,100 156,100" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="2.4"/>
    <line x1="128" y1="148" x2="184" y2="148" stroke="#5528c9" stroke-width="1.6"/>
    <line x1="128" y1="148" x2="156" y2="196" stroke="#5528c9" stroke-width="1.6"/>
    <line x1="128" y1="148" x2="100" y2="196" stroke="#5528c9" stroke-width="1.6"/>
    <line x1="128" y1="148" x2="72" y2="148" stroke="#5528c9" stroke-width="1.6"/>
    <line x1="128" y1="148" x2="100" y2="100" stroke="#5528c9" stroke-width="1.6"/>
    <line x1="128" y1="148" x2="156" y2="100" stroke="#5528c9" stroke-width="1.6"/>
    <text x="128" y="182" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="800" fill="#e11d48">6 × P△</text>
    <rect x="226" y="56" width="230" height="174" rx="14" fill="rgba(5,150,105,0.09)" stroke="#059669" stroke-width="1.8"/>
    <text x="341" y="84" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#0d6e7a">${s==='latn'?'Opšta formula (za svaki n):':'Општа формула (за сваки n):'}</text>
    <text x="341" y="114" text-anchor="middle" font-family="Manrope,sans-serif" font-size="14.5" font-weight="800" fill="var(--ppt-svg-ink)">P = n·(a·r)/2 = (O·r)/2</text>
    <text x="341" y="148" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.5" font-weight="800" fill="#059669">${s==='latn'?'Pravilan ŠESTOUGAO (6 × △):':'Правилан ШЕСТОУГАО (6 × △):'}</text>
    <text x="341" y="180" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15.5" font-weight="800" fill="#5528c9">P₆ = (3a²√3) / 2</text>
    <text x="341" y="212" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12" font-weight="700" fill="var(--ppt-svg-muted)">O = n · a   |   P₆ = (3R²√3) / 2</text>
    <text x="240" y="268" text-anchor="middle" font-family="Manrope,sans-serif" font-size="12.2" font-weight="800" fill="var(--ppt-svg-muted)">${s==='latn'?'Pravilan šestougao je zbir 6 jednakostraničnih trouglova!':'Правилан шестоугао је збир 6 једнакостраничних троуглова!'}</text>
  `,'Obim i površina pravilnog mnogougla')
};

/* Registracija 6 opširnih 9-slajdnih lekcija oblasti Mnogougao */
R({
  /* ======================== 1. POJAM MNOGOUGLA I BROJ DIJAGONALA ======================== */
  'g7-mnogougao-dijagonale':{
    richMode:true,
    svg:SVGS['g7-mnogougao-dijagonale'],
    summary:'Mnogougao sa n stranica ima n temena i n uglova; iz svakog temena polazi dₙ = n − 3 dijagonale, a ukupno ima Dₙ = n(n − 3)/2 dijagonala!',
    realLife:'Pčelinje saće (šestouglovi), saobraćajni znak STOP (osmougao), fudbalska lopta (petouglovi i šestouglovi) i rešetkasti mostovi sa dijagonalnim učvršćenjima — sve su to mnogouglovi!',
    goals:[
      'Da razlikuješ konveksan od nekonveksnog mnogougla i odrediš osnovne elemente (temena, stranice, dijagonale)',
      'Da izračunaš broj dijagonala iz jednog temena (dₙ = n − 3) i ukupan broj dijagonala (Dₙ = n(n − 3)/2)',
      'Da rešiš obrnuti zadatak: iz datog broja dijagonala odrediš broj stranica n mnogougla'
    ],
    keyIdea:'Iz jednog temena ne možemo povući dijagonalu ka njemu samom niti ka dva susedna temena (to su stranice!) ⇒ ostaje tačno n − 3 dijagonale. Pošto svaku dijagonalu AB brojimo dvaput (iz A i iz B), ukupan broj delimo sa 2!',
    formula:'dₙ = n − 3   |   Dₙ = n · (n − 3) / 2   |   trouglova = n − 2',
    keyFacts:[
      'Konveksan mnogougao leži ceo sa JEDNE strane prave koja sadrži bilo koju njegovu stranicu (svi unutrašnji uglovi su < 180°).',
      'Trougao (n = 3) je jedini mnogougao koji NEMA nijednu dijagonalu: d₃ = 0, D₃ = 0.',
      'Petougao (n = 5) je JEDINI mnogougao koji ima isti broj stranica i dijagonala: D₅ = 5 · 2 / 2 = 5!',
      'Dijagonale iz jednog temena dele konveksan n-ugao na tačno (n − 2) trouglova.'
    ],
    visualTitle:'Broj dijagonala za najčešće mnogouglove',
    visualLead:'Uporedi dₙ (iz jednog temena) i Dₙ (ukupno):',
    cases:[
      {label:'Četvorougao (n = 4)',rule:'Iz temena 1 dijagonala; ukupno 2 dijagonale.',example:'d₄ = 4 − 3 = 1;  D₄ = 4 · 1 / 2 = 2'},
      {label:'Petougao (n = 5)',rule:'Jedini mnogougao sa Dₙ = n!',example:'d₅ = 5 − 3 = 2;  D₅ = 5 · 2 / 2 = 5'},
      {label:'Šestougao (n = 6)',rule:'Iz temena 3 dijagonale; ukupno 9 dijagonala.',example:'d₆ = 6 − 3 = 3;  D₆ = 6 · 3 / 2 = 9'},
      {label:'Obrnuti zadatak (Dₙ → n)',rule:'Iz n(n − 3)/2 = Dₙ sledi n(n − 3) = 2 · Dₙ — nađi dva broja čija je razlika 3!',example:'Dₙ = 20 ⇒ n(n − 3) = 40 = 8 · 5 ⇒ n = 8'}
    ],
    strategy:[
      'Pažljivo pročitaj da li zadatak traži dijagonale IZ JEDNOG TEMENA (n − 3) ili UKUPAN BROJ dijagonala (n(n − 3)/2)!',
      'Kod računanja Dₙ = n(n − 3)/2 uvek prvo skrati paran činilac sa 2 (jedan od brojeva n i n − 3 je UVEK paran!).',
      'Kod obrnutog zadatka (dato Dₙ): pomnoži Dₙ sa 2 pa rastavi 2 · Dₙ na proizvod dva prirodna broja koji se razlikuju za 3!',
      'Proveri rešenje vraćanjem n u formulu n(n − 3)/2.'
    ],
    checkTip:'Brza provera: za svaki n ≥ 3 proizvod n · (n − 3) je UVEK paran broj (jer su n i n − 3 različite parnosti!), pa je Dₙ uvek ceo broj!',
    pitfall:'Najčešća greška na pismenom je zaboravljanje deljenja sa 2 u formuli Dₙ = n(n − 3)/2 (pa za šestougao dobiju 18 umesto 9)!',
    wrongRight:[
      {wrong:'Šestougao ima 6 · 3 = 18 dijagonala.',right:'Šestougao ima (6 · 3) / 2 = 9 dijagonala.',why:'Svaku dijagonalu (npr. AD i DA) brojimo dva puta iz oba njena kraja, zato OBAVEZNO delimo sa 2!'},
      {wrong:'Ako je dₙ = 7, onda je n = 4.',right:'n − 3 = 7 ⇒ n = 7 + 3 = 10 (desetougao)!',why:'Broj stranica n je UVEK za 3 VEĆI od broja dijagonala iz jednog temena!'}
    ],
    quickChecks:[
      {q:'Koliko ukupno dijagonala ima osmougao (n = 8)?',a:'D₈ = 8 · 5 / 2 = 20 dijagonala.'},
      {q:'Koji mnogougao ima 14 dijagonala?',a:'n(n − 3) = 28 = 7 · 4 ⇒ n = 7 (sedmougao).'}
    ],
    remember:'Iz jednog temena: n − 3; ukupno dijagonala: n(n − 3)/2; broj trouglova iz jednog temena: n − 2!',
    examples:[
      {
        title:'Dijagonale desetougla i dvanaestougla (Osnovni)',
        statement:'Izračunaj broj dijagonala iz jednog temena i ukupan broj dijagonala: a) desetougla (n = 10);  b) dvanaestougla (n = 12).',
        steps:[
          'a) d₁₀ = 10 − 3 = 7;  D₁₀ = (10 · 7) / 2 = 35.',
          'b) d₁₂ = 12 − 3 = 9;  D₁₂ = (12 · 9) / 2 = 54.'
        ],
        answer:'a) d₁₀ = 7, D₁₀ = 35;  b) d₁₂ = 9, D₁₂ = 54.'
      },
      {
        title:'Određivanje broja stranica iz broja dijagonala (Srednji)',
        statement:'a) Iz jednog temena mnogougla može se povući 8 dijagonala. Koliko ukupno dijagonala ima taj mnogougao?  b) Koji mnogougao ima ukupno 27 dijagonala?',
        steps:[
          'a) n − 3 = 8 ⇒ n = 11 ⇒ D₁₁ = (11 · 8) / 2 = 44.',
          'b) n(n − 3)/2 = 27 ⇒ n(n − 3) = 54. Tražimo dva broja razlike 3 čiji je proizvod 54: 9 · 6 = 54 ⇒ n = 9!'
        ],
        answer:'a) n = 11, D₁₁ = 44;  b) devetougao (n = 9).'
      },
      {
        title:'Odnos broja dijagonala i stranica (Napredni)',
        statement:'Koji mnogougao ima 3 puta više dijagonala nego stranica?',
        steps:[
          'Uslov zadatka je Dₙ = 3 · n ⇒ n(n − 3) / 2 = 3n.',
          'Pošto je n > 0, podelimo obe strane sa n: (n − 3) / 2 = 3.',
          'n − 3 = 6 ⇒ n = 9. Provera: D₉ = 9 · 6 / 2 = 27 = 3 · 9 ✓!'
        ],
        answer:'Devetougao (n = 9).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj dₙ i Dₙ za: a) sedmougao (n = 7);  b) devetougao (n = 9).',hint:'dₙ = n − 3;  Dₙ = n(n − 3)/2.',steps:['a) d₇ = 4, D₇ = 7·4/2 = 14.','b) d₉ = 6, D₉ = 9·6/2 = 27.'],answer:'a) d₇ = 4, D₇ = 14;  b) d₉ = 6, D₉ = 27.'},
      {level:'basic',prompt:'Iz jednog temena konveksnog mnogougla povučeno je 6 dijagonala. Kako se zove taj mnogougao i na koliko trouglova ga te dijagonale dele?',hint:'n = dₙ + 3; broj trouglova je n − 2!',steps:['n = 6 + 3 = 9 (devetougao); broj trouglova je 9 − 2 = 7.'],answer:'Devetougao (n = 9); 7 trouglova.'},
      {level:'medium',prompt:'Koji mnogougao ima ukupno 35 dijagonala?',hint:'n(n − 3) = 2 · 35 = 70 — dva broja razlike 3!',steps:['70 = 10 · 7 ⇒ n = 10 (desetougao).'],answer:'Desetougao (n = 10).'},
      {level:'medium',prompt:'Koji mnogougao ima 4 puta više dijagonala nego stranica?',hint:'n(n − 3)/2 = 4n ⇒ podeli sa n!',steps:['(n − 3)/2 = 4 ⇒ n − 3 = 8 ⇒ n = 11 (D₁₁ = 44 = 4·11 ✓).'],answer:'Jedanaestougao (n = 11).'},
      {level:'advanced',prompt:'Ako se broj stranica mnogougla poveća za 2, njegov ukupan broj dijagonala poveća se za 15. Koji je to mnogougao?',hint:'Prati tablicu Dₙ: 0, 2, 5, 9, 14, 20, 27, 35, 44… ili koristi Dₙ₊₂ − Dₙ = 2n − 1!',steps:['Dₙ₊₂ − Dₙ = [(n+2)(n−1) − n(n−3)] / 2 = (n² + n − 2 − n² + 3n)/2 = 2n − 1 = 15.','2n = 16 ⇒ n = 8 (provera: D₁₀ − D₈ = 35 − 20 = 15 ✓).'],answer:'Osmougao (n = 8).'},
      {level:'advanced',prompt:'Na turniru učestvuje 12 šahista i svako igra po jednu partiju sa svakim osim sa svojim klupskim partnerom (ima 6 parova). Koliko partija se odigra? (Veza sa mnogouglom!)',hint:'Ukupno parova je D₁₂ + 12 = 66, oduzmi 6 klupskih parova (ili 12 · 10 / 2)!',steps:['Svaki od 12 igrača igra sa 10 protivnika ⇒ (12 · 10) / 2 = 60 partija.'],answer:'60 partija.'}
    ]
  },

  /* ======================== 2. ZBIR UNUTRAŠNJIH I SPOLJAŠNJIH UGLOVA ======================== */
  'g7-mnogougao-uglovi':{
    richMode:true,
    svg:SVGS['g7-mnogougao-uglovi'],
    summary:'Zbir unutrašnjih uglova konveksnog n-ugla raste sa brojem stranica: Sₙ = (n − 2) · 180°, dok je zbir spoljašnjih uglova UVEK 360°!',
    realLife:'Ako obiđeš bilo koju zatvorenu ogradu u obliku mnogougla (trougao, petougao ili dvadesetougao), ukupno skreneš tačno jedan pun krug — 360°! To je upravo zbir spoljašnjih uglova!',
    goals:[
      'Da izračunaš zbir unutrašnjih uglova Sₙ = (n − 2) · 180° za bilo koji n-ugao',
      'Da primeniš činjenicu da je zbir spoljašnjih uglova S′ₙ = 360° nezavisan od broja stranica n',
      'Da iz poznatog zbira uglova Sₙ pronađeš broj stranica n i ukupan broj dijagonala Dₙ'
    ],
    keyIdea:'Dijagonale iz jednog temena dele n-ugao na (n − 2) trouglova, a svaki trougao ima zbir uglova 180° ⇒ Sₙ = (n − 2) · 180°. Zbir svih spoljašnjih uglova (po jedan kod svakog temena) UVEK je 360°!',
    formula:'Sₙ = (n − 2) · 180°   |   S′ₙ = 360°   |   α + α₁ = 180°   |   n = Sₙ / 180° + 2',
    keyFacts:[
      'Osnovne vrednosti za pamćenje: n=3 → 180°, n=4 → 360°, n=5 → 540°, n=6 → 720°, n=8 → 1080°, n=10 → 1440°.',
      'Kod svakog temena unutrašnji ugao α i odgovarajući spoljašnji ugao α₁ su uporedni: α + α₁ = 180°.',
      'Svaka dodatna stranica povećava zbir unutrašnjih uglova za tačno 180°.',
      'Konveksan mnogougao može imati najviše TRI oštra unutrašnja ugla (jer bi 4 oštra dala 4 tupa spoljašnja ugla čiji bi zbir bio > 360°!).'
    ],
    visualTitle:'Četiri tipična zadatka sa uglovima mnogougla',
    visualLead:'Od računanja zbira do nalaženja nepoznatog n:',
    cases:[
      {label:'Dato n → traži se Sₙ',rule:'Prvo oduzmi 2, pa pomnoži sa 180°!',example:'n = 7 ⇒ S₇ = (7 − 2) · 180° = 900°'},
      {label:'Dato Sₙ → traži se n',rule:'Podeli Sₙ sa 180° pa DODAJ 2!',example:'Sₙ = 1260° ⇒ 1260° : 180° = 7 ⇒ n = 9'},
      {label:'Zbir Sₙ + S′ₙ',rule:'Uvek je S′ₙ = 360°, pa Sₙ + S′ₙ = n · 180°!',example:'Sₙ + S′ₙ = 1800° ⇒ n = 1800° : 180° = 10'},
      {label:'Nepoznati ugao u n-uglu',rule:'Izračunaj Sₙ pa oduzmi poznate uglove!',example:'Petougao: 100°, 110°, 120°, 95° ⇒ peti = 540° − 425° = 115°'}
    ],
    strategy:[
      'Ako je dato n, izračunaj Sₙ = (n − 2) · 180° (ne zaboravi da oduzmeš 2!).',
      'Ako je dato Sₙ, podeli sa 180° i OBAVEZNO DODAJ 2 da dobiješ n.',
      'Kad zadatak pominje spoljašnje uglove, odmah napiši S′ₙ = 360° (nikad ne zavisi od n!).',
      'Ako zadatak traži proveru da li neki ugao može biti Sₙ (npr. 1000°), proveri da li je deljiv sa 180°!'
    ],
    checkTip:'Brza provera: zbir unutrašnjih uglova Sₙ MORA biti deljiv sa 180° i ≥ 180° (npr. 1000° nije deljivo sa 180° ⇒ takav mnogougao ne postoji!).',
    pitfall:'Najčešća greška kod obrnutog zadatka: učenik podeli Sₙ sa 180° (npr. 1080° : 180° = 6) i ZABORAVI da doda 2, pa napiše n = 6 umesto n = 8!',
    wrongRight:[
      {wrong:'Sₙ = 1080° ⇒ n = 1080° : 180° = 6.',right:'n − 2 = 1080° : 180° = 6 ⇒ n = 6 + 2 = 8 (osmougao)!',why:'Količnik Sₙ : 180° je broj trouglova (n − 2), a ne broj stranica n!'},
      {wrong:'Zbir spoljašnjih uglova osmougla je 8 · 180°.',right:'Zbir spoljašnjih uglova SVAKOG konveksnog mnogougla je tačno 360°!',why:'Bez obzira koliko stranica ima mnogougao, zbir spoljašnjih uglova je uvek 360°!'}
    ],
    quickChecks:[
      {q:'Koliki je zbir unutrašnjih uglova dvanaestougla?',a:'(12 − 2) · 180° = 10 · 180° = 1800°.'},
      {q:'Koji mnogougao ima zbir unutrašnjih uglova 1440°?',a:'1440° : 180° = 8 ⇒ n = 8 + 2 = 10 (desetougao).'}
    ],
    remember:'Sₙ = (n − 2) · 180°, S′ₙ = 360°, a pri računanju n iz Sₙ uvek podeli sa 180° pa DODAJ 2!',
    examples:[
      {
        title:'Zbir uglova i određivanje n i Dₙ (Osnovni)',
        statement:'Zbir unutrašnjih uglova konveksnog mnogougla iznosi 1080°. Odredi broj njegovih stranica n i ukupan broj dijagonala Dₙ.',
        steps:[
          '(n − 2) · 180° = 1080° ⇒ n − 2 = 1080° : 180° = 6.',
          'n = 6 + 2 = 8 (osmougao).',
          'Ukupan broj dijagonala: D₈ = 8 · 5 / 2 = 20.'
        ],
        answer:'n = 8 (osmougao),  D₈ = 20.'
      },
      {
        title:'Odnos zbira unutrašnjih i spoljašnjih uglova (Srednji)',
        statement:'Koji konveksan mnogougao ima zbir unutrašnjih uglova 4 puta veći od zbira spoljašnjih uglova?',
        steps:[
          'S′ₙ = 360° ⇒ Sₙ = 4 · 360° = 1440°.',
          'n − 2 = 1440° : 180° = 8 ⇒ n = 10 (ili kraće: (n − 2) · 180° = 4 · 360° ⇒ n − 2 = 8 ⇒ n = 10!).'
        ],
        answer:'Desetougao (n = 10).'
      },
      {
        title:'Nepoznati uglovi petougla u razmeri (Napredni)',
        statement:'Unutrašnji uglovi petougla odnose se kao 2 : 3 : 4 : 4 : 5. Izračunaj veličinu najmanjeg i najvećeg unutrašnjeg ugla, kao i najveći spoljašnji ugao.',
        steps:[
          'Zbir unutrašnjih uglova petougla: S₅ = (5 − 2) · 180° = 540°.',
          '2k + 3k + 4k + 4k + 5k = 18k = 540° ⇒ k = 30°.',
          'Najmanji unutrašnji: 2k = 60°; najveći unutrašnji: 5k = 150°.',
          'Najveći spoljašnji leži uz najmanji unutrašnji: 180° − 60° = 120°.'
        ],
        answer:'Najmanji 60°, najveći 150°; najveći spoljašnji 120°.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj zbir unutrašnjih uglova: a) šestougla;  b) devetougla;  c) petnaestougla.',hint:'Sₙ = (n − 2) · 180°.',steps:['a) 4 · 180° = 720°.','b) 7 · 180° = 1260°.','c) 13 · 180° = 2340°.'],answer:'a) 720°;  b) 1260°;  c) 2340°.'},
      {level:'basic',prompt:'Četiri ugla petougla iznose 95°, 110°, 125° i 100°. Izračunaj peti ugao petougla.',hint:'S₅ = 540°!',steps:['540° − (95° + 110° + 125° + 100°) = 540° − 430° = 110°.'],answer:'110°.'},
      {level:'medium',prompt:'Koji mnogougao ima zbir unutrašnjih uglova 1620°? Koliko dijagonala polazi iz jednog njegovog temena?',hint:'1620° : 180° = 9 ⇒ dodaj 2!',steps:['n − 2 = 9 ⇒ n = 11 ⇒ d₁₁ = 11 − 3 = 8.'],answer:'Jedanaestougao (n = 11),  d₁₁ = 8.'},
      {level:'medium',prompt:'Zbir svih unutrašnjih i spoljašnjih uglova nekog konveksnog mnogougla iznosi 1440°. Koji je to mnogougao?',hint:'Sₙ + S′ₙ = n · 180° (ili oduzmi 360° da dobiješ Sₙ)!',steps:['Sₙ = 1440° − 360° = 1080° ⇒ n − 2 = 6 ⇒ n = 8 (ili 1440° : 180° = 8).'],answer:'Osmougao (n = 8).'},
      {level:'advanced',prompt:'Da li postoji konveksan mnogougao čiji je zbir unutrašnjih uglova 2000°? Obrazloži!',hint:'Proveri da li je 2000° deljivo sa 180°!',steps:['2000 : 180 = 11 sa ostatkom 20 (nije ceo broj!) ⇒ NE postoji takav mnogougao.'],answer:'NE postoji (2000° nije deljivo sa 180°).'},
      {level:'advanced',prompt:'Dva ugla šestougla su prava (90°), a preostala četiri ugla su međusobno jednaka. Izračunaj veličinu svakog od ta četiri ugla.',hint:'S₆ = 720°; oduzmi 2 · 90° = 180° pa podeli sa 4!',steps:['720° − 180° = 540° ⇒ x = 540° : 4 = 135°.'],answer:'135°.'}
    ]
  },

  /* ======================== 3. PRAVILNI MNOGOUGLOVI I KARAKTERISTIČNI TROUGAO ======================== */
  'g7-pravilni-mnogougao':{
    richMode:true,
    svg:SVGS['g7-pravilni-mnogougao'],
    summary:'Pravilan mnogougao ima SVE stranice jednake i SVE uglove jednake! Njegov centralni ugao jednak je spoljašnjem: φₙ = α₁ = 360° / n, a unutrašnji je αₙ = 180° − φₙ!',
    realLife:'Matice i glave šrafova su pravilni šestouglovi jer ključ od 120° savršeno zahvata naspramne paralelne stranice pri svakom okretu za 60°!',
    goals:[
      'Da razlikuješ pravilan mnogougao od mnogougla koji ima samo jednake stranice (romb) ili samo jednake uglove (pravougaonik)',
      'Da munjevito računaš centralni (φₙ), spoljašnji (α₁) i unutrašnji ugao (αₙ) pravilnog n-ugla',
      'Da iz zadatog unutrašnjeg ili centralnog ugla odmah pronađeš broj stranica n = 360° / α₁'
    ],
    keyIdea:'Najbrži put za sve zadatke o pravilnim mnogouglovima vodi preko SPOLJAŠNJEG / CENTRALNOG ugla: φₙ = α₁ = 360° / n! Odatle je αₙ = 180° − φₙ, a obrnuto: n = 360° / (180° − αₙ)!',
    formula:'φₙ = α₁ = 360° / n   |   αₙ = 180° − 360° / n = ((n − 2)·180°) / n   |   n = 360° / α₁',
    keyFacts:[
      'Mnogougao je PRAVILAN samo ako ima ISTOVREMENO sve stranice jednake I sve uglove jednake (romb ima jednake stranice, ali nije pravilan osim kvadrata!).',
      'Pravilan n-ugao se deli na n podudarnih jednakokrakih KARAKTERISTIČNIH trouglova sa vrhom u centru O, uglom φₙ = 360°/n pri vrhu i uglovima αₙ/2 na osnovici a.',
      'Zlatna tablica uglova: n=3 (φ=120°, α=60°), n=4 (φ=90°, α=90°), n=5 (φ=72°, α=108°), n=6 (φ=60°, α=120°), n=8 (φ=45°, α=135°), n=10 (φ=36°, α=144°), n=12 (φ=30°, α=150°).',
      'Pravilan n-ugao ima tačno n osa simetrije (a za paran n ima i centar simetrije O!).'
    ],
    visualTitle:'Četiri zlatna pravila pravilnog mnogougla',
    visualLead:'Koristi prečicu preko spoljašnjeg ugla α₁ = 180° − αₙ:',
    cases:[
      {label:'Dato n → φₙ i αₙ',rule:'Prvo izračunaj φₙ = 360°/n, pa αₙ = 180° − φₙ!',example:'n = 8 ⇒ φ₈ = 45° ⇒ α₈ = 180° − 45° = 135°'},
      {label:'Dato αₙ → traži se n',rule:'Nađi spoljašnji α₁ = 180° − αₙ, pa n = 360° / α₁!',example:'αₙ = 150° ⇒ α₁ = 30° ⇒ n = 360°/30° = 12'},
      {label:'Karakteristični trougao',rule:'Ugao pri vrhu je φₙ, a dva ugla na osnovici su po αₙ/2!',example:'n = 6: φ = 60°, uglovi na osnovici 60° → jednakostranični!'},
      {label:'Popločavanje ravni',rule:'Samo pravilni 3-, 4- i 6-ugao mogu sami popločati ravan!',example:'6·60° = 360°;  4·90° = 360°;  3·120° = 360°'}
    ],
    strategy:[
      'Kad god ti treba unutrašnji ugao αₙ, MNOGO je brže uraditi 180° − (360°/n) nego ((n−2)·180°)/n!',
      'Kad god je dat unutrašnji ugao αₙ i traži se n, ODMAH oduzmi od 180° da dobiješ α₁, pa podeli 360° sa α₁!',
      'Kod karakterističnog trougla proveri zbir: φₙ + αₙ/2 + αₙ/2 = φₙ + αₙ = 180° ✓.',
      'Proveri da li je 360° deljivo sa α₁ — ako nije, takav pravilan mnogougao NE POSTOJI!'
    ],
    checkTip:'Najbrža provera za svaki pravilan mnogougao: zbir centralnog i unutrašnjeg ugla je UVEK tačno 180° (φₙ + αₙ = 180°)!',
    pitfall:'Česta zabluda: „Romb je pravilan četvorougao jer ima sve stranice jednake.“ NETAČNO — uglovi romba ne moraju biti jednaki; jedini pravilan četvorougao je KVADRAT!',
    wrongRight:[
      {wrong:'Unutrašnji ugao pravilnog 10-ugla: 360° : 10 = 36°.',right:'36° je CENTRALNI / SPOLJAŠNJI ugao; unutrašnji je 180° − 36° = 144°!',why:'360° / n uvek daje centralni/spoljašnji ugao φₙ, a ne unutrašnji αₙ!'},
      {wrong:'Za αₙ = 135° računam n = 360° : 135°.',right:'Prvo α₁ = 180° − 135° = 45° ⇒ n = 360° : 45° = 8!',why:'Broj 360° deliš SPOLJAŠNJIM uglom α₁, nikada unutrašnjim αₙ!'}
    ],
    quickChecks:[
      {q:'Koliki su centralni i unutrašnji ugao pravilnog devetougla?',a:'φ₉ = 360° : 9 = 40°;  α₉ = 180° − 40° = 140°.'},
      {q:'Koji pravilan mnogougao ima unutrašnji ugao 156°?',a:'α₁ = 180° − 156° = 24° ⇒ n = 360° : 24° = 15 (petnaestougao).'}
    ],
    remember:'Sve kreće od φₙ = α₁ = 360° / n: unutrašnji je 180° − φₙ, a broj stranica je n = 360° / α₁!',
    examples:[
      {
        title:'Uglovi pravilnog petougla i dvanaestougla (Osnovni)',
        statement:'Izračunaj centralni, unutrašnji i uglove karakterističnog trougla za: a) pravilan petougao;  b) pravilan dvanaestougao.',
        steps:[
          'a) φ₅ = 360° : 5 = 72°;  α₅ = 180° − 72° = 108°. Uglovi karakterističnog trougla: 72°, 54°, 54°.',
          'b) φ₁₂ = 360° : 12 = 30°;  α₁₂ = 180° − 30° = 150°. Uglovi karakterističnog trougla: 30°, 75°, 75°.'
        ],
        answer:'a) 72°, 108° (72°, 54°, 54°);  b) 30°, 150° (30°, 75°, 75°).'
      },
      {
        title:'Određivanje pravilnog mnogougla iz ugla (Srednji)',
        statement:'Unutrašnji ugao pravilnog mnogougla je za 108° veći od njegovog spoljašnjeg ugla. Koji je to mnogougao i koliko ukupno dijagonala ima?',
        steps:[
          'Važi αₙ + α₁ = 180° i αₙ − α₁ = 108° ⇒ 2α₁ = 180° − 108° = 72° ⇒ α₁ = 36°.',
          'n = 360° : 36° = 10 (pravilan desetougao).',
          'D₁₀ = 10 · 7 / 2 = 35 dijagonala.'
        ],
        answer:'Pravilan desetougao (n = 10),  D₁₀ = 35.'
      },
      {
        title:'Odnos unutrašnjeg i spoljašnjeg ugla (Napredni)',
        statement:'Unutrašnji ugao pravilnog mnogougla je 5 puta veći od njegovog spoljašnjeg ugla. Izračunaj n, φₙ, αₙ i broj osa simetrije.',
        steps:[
          'αₙ = 5 · α₁ i αₙ + α₁ = 180° ⇒ 6 · α₁ = 180° ⇒ α₁ = 30°.',
          'φₙ = 30°;  αₙ = 150°;  n = 360° : 30° = 12 (pravilan dvanaestougao).',
          'Broj osa simetrije jednak je broju stranica: 12.'
        ],
        answer:'n = 12,  φ₁₂ = 30°,  α₁₂ = 150°,  12 osa simetrije.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj centralni (φₙ) i unutrašnji (αₙ) ugao za: a) pravilan šestougao;  b) pravilan osmougao.',hint:'φₙ = 360°/n, αₙ = 180° − φₙ.',steps:['a) φ₆ = 60°, α₆ = 120°.','b) φ₈ = 45°, α₈ = 135°.'],answer:'a) 60° i 120°;  b) 45° i 135°.'},
      {level:'basic',prompt:'Koji pravilan mnogougao ima centralni ugao 24°? Koliki je njegov unutrašnji ugao?',hint:'n = 360° : 24°!',steps:['n = 15 (petnaestougao);  α₁₅ = 180° − 24° = 156°.'],answer:'n = 15,  α₁₅ = 156°.'},
      {level:'medium',prompt:'Unutrašnji ugao pravilnog mnogougla iznosi 144°. Odredi broj stranica n i ukupan broj dijagonala Dₙ.',hint:'α₁ = 180° − 144° = 36°!',steps:['n = 360° : 36° = 10;  D₁₀ = 10 · 7 / 2 = 35.'],answer:'n = 10,  D₁₀ = 35.'},
      {level:'medium',prompt:'Ugao na osnovici karakterističnog trougla pravilnog mnogougla iznosi 75°. Koji je to mnogougao?',hint:'Ugao na osnovici je αₙ/2 ⇒ αₙ = 150° (ili φₙ = 180° − 2·75° = 30°)!',steps:['φₙ = 180° − 150° = 30° ⇒ n = 360° : 30° = 12.'],answer:'Pravilan dvanaestougao (n = 12).'},
      {level:'advanced',prompt:'Unutrašnji ugao pravilnog mnogougla 3 puta je veći od njegovog spoljašnjeg ugla. Odredi n i broj dijagonala iz jednog temena.',hint:'3α₁ + α₁ = 180° ⇒ α₁ = 45°!',steps:['4α₁ = 180° ⇒ α₁ = 45° ⇒ n = 360° : 45° = 8 ⇒ d₈ = 5.'],answer:'n = 8 (osmougao),  d₈ = 5.'},
      {level:'advanced',prompt:'Da li postoji pravilan mnogougao čiji je unutrašnji ugao 145°? Obrazloži!',hint:'Nađi spoljašnji ugao α₁ = 180° − 145° = 35° i proveri deljivost 360° sa 35°!',steps:['360 : 35 nije ceo broj (10 · 35 = 350, ostatak 10) ⇒ NE postoji!'],answer:'NE postoji (360° nije deljivo sa 35°).'}
    ]
  },

  /* ======================== 4. OPISANA I UPISANA KRUŽNICA ======================== */
  'g7-kruznice-mnogougla':{
    richMode:true,
    svg:SVGS['g7-kruznice-mnogougla'],
    summary:'Oko svakog pravilnog mnogougla može se opisati kružnica (poluprečnik R) i u njega upisati kružnica (poluprečnik r), sa istim centrom O — a povezuje ih Pitagorina teorema R² = r² + (a/2)²!',
    realLife:'U mašinstvu se šestougaona matica izrađuje od okrugle čelične šipke prečnika 2R, a otvor viljuškastog ključa jednak je prečniku upisane kružnice 2r = a√3!',
    goals:[
      'Da razumeš odnos poluprečnika opisane kružnice R, upisane kružnice r (apoteme) i polovine stranice a/2: R² = r² + (a/2)²',
      'Da znaš i izvedeš tačne formule za R i r kod pravilnog šestougla (n = 6), kvadrata (n = 4) i jednakostraničnog trougla (n = 3)',
      'Da iz zadatog R ili r odrediš stranicu a i obim pravilnog 3-, 4- i 6-ugla'
    ],
    keyIdea:'Poluprečnik opisane kružnice R je KRAK karakterističnog trougla, a poluprečnik upisane kružnice r je njegova VISINA na osnovicu a! Visina deli karakteristični trougao na dva pravougla trougla: R² = r² + (a/2)²!',
    formula:'R² = r² + (a/2)²   |   n=6: R = a, r = a√3/2   |   n=4: R = a√2/2, r = a/2   |   n=3: R = a√3/3, r = a√3/6',
    keyFacts:[
      'Pravilan ŠESTOUGAO (n = 6): karakteristični trougao je JEDNAKOSTRANIČNI ⇒ R = a (stranica jednaka poluprečniku opisane kružnice!) i r = h = (a√3) / 2!',
      'KVADRAT (n = 4): prečnik opisane kružnice je dijagonala d = a√2 ⇒ R = (a√2) / 2, a prečnik upisane je stranica a ⇒ r = a / 2!',
      'JEDNAKOSTRANIČNI TROUGAO (n = 3): centar je težište koje deli visinu h = (a√3)/2 u razmeri 2 : 1 ⇒ R = (2/3)h = (a√3)/3, r = (1/3)h = (a√3)/6 (tj. R = 2r)!',
      'U svakom pravilnom mnogouglu uvek važi R > r (hipotenuza je duža od katete!).'
    ],
    visualTitle:'Tri najvažnija pravilna mnogougla (n = 3, 4, 6)',
    visualLead:'Izvedi sve iz Pitagorine teoreme R² = r² + (a/2)²:',
    cases:[
      {label:'Pravilan šestougao (n = 6)',rule:'R = a,  r = (a√3)/2  (karakteristični trougao je jednakostranični!).',example:'a = 8 cm ⇒ R = 8 cm,  r = 4√3 cm'},
      {label:'Kvadrat (n = 4)',rule:'R = d/2 = (a√2)/2,  r = a/2  (R = r√2!).',example:'a = 10 cm ⇒ R = 5√2 cm,  r = 5 cm'},
      {label:'Jednakostranični △ (n = 3)',rule:'R = (2/3)h = (a√3)/3,  r = (1/3)h = (a√3)/6,  R = 2r!',example:'a = 6 cm ⇒ h = 3√3 ⇒ R = 2√3, r = √3'},
      {label:'Opšta Pitagora u n-uglu',rule:'U karakterističnom trouglu važi (a/2)² = R² − r²!',example:'Za kvadrat: R = 5√2 cm, r = 5 cm ⇒ a/2 = 5 ⇒ a = 10 cm'}
    ],
    strategy:[
      'Uvek skiciraj jedan karakteristični trougao (kraci R, osnovica a, visina r) — to je sva geometrija ove lekcije!',
      'Ako je n = 6, ODMAH zapiši R = a; ako je n = 4, zapiši r = a/2; ako je n = 3, zapiši R = 2r!',
      'Ako je dato R i traži se a (npr. za n = 4: a = R√2, za n = 3: a = R√3), racionališi imenilac!',
      'Uvek proveri R > r pre pisanja konačnog odgovora!'
    ],
    checkTip:'Zapamti kratke obrnute formule za stranicu a preko R: za n = 6 je a₆ = R, za n = 4 je a₄ = R√2, a za n = 3 je a₃ = R√3 (1, √2, √3 — savršen niz!).',
    pitfall:'Učenici često pomešaju R i r kod kvadrata ili trougla — zapamti: Opisana kružnica je SPOLJA (veća → veliko R), Upisana je UNUTRA (manja → malo r)!',
    wrongRight:[
      {wrong:'Kod kvadrata stranice 8 cm je r = 8 cm.',right:'Kod kvadrata je prečnik upisane kružnice 2r = a = 8 cm ⇒ r = 4 cm!',why:'Poluprečnik r je POLOVINA stranice a, a ne cela stranica!'},
      {wrong:'Kod jednakostraničnog trougla je R = (a√3)/2.',right:'(a√3)/2 je cela visina h; opisani poluprečnik je R = (2/3)h = (a√3)/3!',why:'Centar kružnice je težište koje deli visinu na 2/3 (R) i 1/3 (r)!'}
    ],
    quickChecks:[
      {q:'Stranica pravilnog šestougla je 12 cm. Koliki su R i r?',a:'R = 12 cm;  r = 6√3 cm.'},
      {q:'Poluprečnik opisane kružnice je R = 10 cm. Kolike su stranice upisanog šestougla, kvadrata i trougla?',a:'a₆ = 10 cm;  a₄ = 10√2 cm;  a₃ = 10√3 cm.'}
    ],
    remember:'Uvek važi R² = r² + (a/2)², a za upisane u krug poluprečnika R: a₆ = R, a₄ = R√2, a₃ = R√3!',
    examples:[
      {
        title:'R i r za pravilan šestougao i kvadrat (Osnovni)',
        statement:'a) Stranica pravilnog šestougla je 10 cm. Nađi R i r.  b) Stranica kvadrata je 6√2 cm. Nađi R i r.',
        steps:[
          'a) Za n = 6: R = a = 10 cm;  r = (10√3) / 2 = 5√3 cm.',
          'b) Za n = 4: r = a / 2 = 3√2 cm;  R = (a√2) / 2 = (6√2 · √2) / 2 = 6 cm.'
        ],
        answer:'a) R = 10 cm, r = 5√3 cm;  b) R = 6 cm, r = 3√2 cm.'
      },
      {
        title:'Stranica iz poluprečnika upisane kružnice (Srednji)',
        statement:'Poluprečnik upisane kružnice pravilnog šestougla iznosi r = 9 cm. Izračunaj stranicu a, poluprečnik opisane kružnice R i obim O.',
        steps:[
          'Iz r = (a√3) / 2 sledi 9 = (a√3) / 2 ⇒ a√3 = 18.',
          'a = 18 / √3 = (18√3) / 3 = 6√3 cm.',
          'R = a = 6√3 cm;  O = 6a = 36√3 cm.'
        ],
        answer:'a = R = 6√3 cm,  O = 36√3 cm.'
      },
      {
        title:'Jednakostranični trougao i opšta Pitagora (Napredni)',
        statement:'a) U kružnicu poluprečnika R = 8 cm upisani su jednakostranični trougao i pravilan šestougao. Za koliko je obim šestougla veći od obima trougla?  b) Pravilan šestougao ima R = 10 cm i r = 5√3 cm. Pomoću Pitagorine teoreme izračunaj stranicu a.',
        steps:[
          'a) Za šestougao: a₆ = R = 8 cm ⇒ O₆ = 48 cm. Za trougao: a₃ = R√3 = 8√3 cm ⇒ O₃ = 24√3 cm.',
          'a) Razlika: O₆ − O₃ = (48 − 24√3) cm (≈ 6,43 cm).',
          'b) (a/2)² = R² − r² = 10² − (5√3)² = 100 − 75 = 25 ⇒ a/2 = 5 ⇒ a = 10 cm (potvrđuje R = a ✓).'
        ],
        answer:'a) (48 − 24√3) cm;  b) a = 10 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj R i r za pravilan šestougao čiji je obim O = 48 cm.',hint:'Prvo a = 48 : 6 = 8 cm!',steps:['a = 8 cm ⇒ R = 8 cm;  r = 4√3 cm.'],answer:'R = 8 cm,  r = 4√3 cm.'},
      {level:'basic',prompt:'Izračunaj R i r za jednakostranični trougao stranice a = 12 cm.',hint:'h = 6√3 cm; R = (2/3)h, r = (1/3)h!',steps:['R = 4√3 cm;  r = 2√3 cm.'],answer:'R = 4√3 cm,  r = 2√3 cm.'},
      {level:'medium',prompt:'Poluprečnik opisane kružnice kvadrata iznosi R = 7√2 cm. Izračunaj stranicu a, upisani poluprečnik r i obim kvadrata.',hint:'a = R√2!',steps:['a = 7√2 · √2 = 14 cm;  r = 7 cm;  O = 56 cm.'],answer:'a = 14 cm,  r = 7 cm,  O = 56 cm.'},
      {level:'medium',prompt:'Poluprečnik upisane kružnice jednakostraničnog trougla je r = 4 cm. Izračunaj R, visinu h i stranicu a.',hint:'R = 2r, h = 3r, a = 2r√3!',steps:['R = 8 cm;  h = 12 cm;  a = 24/√3 = 8√3 cm.'],answer:'R = 8 cm,  h = 12 cm,  a = 8√3 cm.'},
      {level:'advanced',prompt:'Poluprečnik upisane kružnice pravilnog šestougla je r = 6 cm. Izračunaj obim kvadrata upisanog u ISTU opisanu kružnicu tog šestougla.',hint:'Iz r = 6 nađi a₆ = R = 4√3 cm, pa a₄ = R√2!',steps:['a₆ = R = 12/√3 = 4√3 cm ⇒ a₄ = R√2 = 4√6 cm ⇒ O₄ = 16√6 cm.'],answer:'O₄ = 16√6 cm.'},
      {level:'advanced',prompt:'Pravilan mnogougao ima R = 8 cm, r = 4√3 cm i obim O = 48 cm. Odredi dužinu njegove stranice a i broj stranica n.',hint:'Prvo iz R² = r² + (a/2)² nađi a, pa n = O / a!',steps:['a/2 = √(8² − (4√3)²) = √(64 − 48) = √16 = 4 cm ⇒ a = 8 cm ⇒ n = 48 : 8 = 6.'],answer:'a = 8 cm, šestougao (n = 6).' }
    ]
  },

  /* ======================== 5. KONSTRUKCIJA PRAVILNIH MNOGOUGLOVA ======================== */
  'g7-konstrukcija-mnogougla':{
    richMode:true,
    svg:SVGS['g7-konstrukcija-mnogougla'],
    summary:'Pravilne mnogouglove sa 3, 4, 6, 8 i 12 stranica konstruišemo isključivo lenjirom i šestarom upisivanjem u kružnicu — a simetralama uglova uvek udvostručujemo broj stranica!',
    realLife:'Arhitekte i dizajneri logotipa i rozeta na crkvama vekovima konstruišu savršene šestouglove, osmouglove i dvanaestouglove samo šestarom i lenjirom!',
    goals:[
      'Da izvedeš konstrukciju pravilnog šestougla (a = R) i jednakostraničnog trougla upisanih u datu kružnicu k(O, R)',
      'Da konstruišeš kvadrat (pomoću dva normalna prečnika) i pravilan osmougao (simetralama centralnih uglova od 90°)',
      'Da razumeš princip udvostručavanja: od 6-ugla dobijamo 12-ugao, a od 4-ugla dobijamo 8-ugao i 16-ugao'
    ],
    keyIdea:'Konstrukcija pravilnog n-ugla svodi se na podelu kružnice k(O, R) na n jednakih lukova (odnosno punog ugla 360° na n jednakih centralnih uglova φₙ)! Za šestougao je dovoljno 6 puta naneti otvor šestara R po kružnici!',
    formula:'n=6: a = R (φ = 60°)   |   n=3: spajaj svako 2. teme 6-ugla   |   n=4: AC ⊥ BD   |   2n: simetrale centralnih uglova',
    keyFacts:[
      'PRAVILAN ŠESTOUGAO: nacrtaj kružnicu k(O, R), izaberi tačku A na njoj, i ISTIM otvorom šestara R nanosi tačke B, C, D, E, F po kružnici — poslednji korak vraća tačno u A!',
      'JEDNAKOSTRANIČNI TROUGAO: konstruiši 6 temena šestougla, pa spoji svako DRUGO teme (A, C, E)!',
      'KVADRAT: povuci prečnik AC kroz centar O, konstruiši njegovu simetralu (normalan prečnik BD ⊥ AC) i spoji A–B–C–D!',
      'PRAVILAN OSMOUGAO (i 12-UGAO): za 8-ugao konstruiši simetrale pravih uglova kvadrata (dobijaš 45°); za 12-ugao konstruiši simetrale uglova šestougla (dobijaš 30°)!'
    ],
    visualTitle:'Četiri standardne konstrukcije šestarom i lenjirom',
    visualLead:'Od dva osnovna jezgra (4-ugao i 6-ugao) nastaju svi ostali:',
    cases:[
      {label:'Šestougao (a = R)',rule:'Otvor šestara = R nanosiš 6 puta uzastopno po kružnici.',example:'6 lukova od 60° → 6 temena A, B, C, D, E, F'},
      {label:'Trougao (iz 6-ugla)',rule:'Spoji svako drugo teme pravilnog šestougla!',example:'△ACE ima centralne uglove po 120°'},
      {label:'Kvadrat → Osmougao',rule:'Dva normalna prečnika daju 4-ugao; njihove simetrale 8-ugao!',example:'90° → simetrala → 45° (8 jednakih lukova)'},
      {label:'Zadato a (ne R!)',rule:'Za šestougao je R = a odmah! Za kvadrat konstruiši prav ugao na duži a.',example:'Dato a = 4 cm ⇒ za 6-ugao uzmi R = 4 cm!'}
    ],
    strategy:[
      'Proveri šta je ZADATO: poluprečnik opisane kružnice R, ili dužina stranice a?',
      'Ako je zadato R: nacrtaj k(O, R) pa podeli kružnicu (6-ugao otvorom R, 4-ugao normalnim prečnicima).',
      'Za dvostruki broj stranica (6→12, 4→8) konstruiši simetrale dveju susednih stranica (ili dva susedna centralna ugla) i produži ih kroz centar O do suprotnih lukova!',
      'Na kraju proveri šestarom da su sve konstruisane stranice potpuno jednake dužine!'
    ],
    checkTip:'Brza provera pri crtanju 6-ugla: ako posle 6 koraka šestarom ne stigneš tačno nazad u početnu tačku A, proverite da ti se šestar nije pomerio!',
    pitfall:'Česta greška kod konstrukcije osmougla iz kvadrata: učenici umesto simetrale stranice koja seče KRUŽNICU spoje samo središta stranica kvadrata (tako dobiju manji kvadrat, a ne osmougao!).',
    wrongRight:[
      {wrong:'Središta stranica kvadrata sa temenima kvadrata daju pravilan osmougao.',right:'Simetrale stranica kvadrata PRODUŽI do preseka sa OPISANOM KRUŽNICOM — tih 8 tačaka na kružnici čine pravilan osmougao!',why:'Sva temena pravilnog mnogougla moraju ležati na ISTOJ opisanoj kružnici k(O, R)!'},
      {wrong:'Za jednakostranični trougao upisan u k(O, R) uzimam otvor šestara R i spajam susedne tačke.',right:'Otvor R daje 6 tačaka; za trougao spajaš SVAKU DRUGU tačku (A–C–E)!',why:'Tetiva dužine R odgovara uglu od 60°, a stranica trougla odgovara uglu od 120°!'}
    ],
    quickChecks:[
      {q:'Koliki centralni ugao konstruišemo za pravilan dvanaestougao?',a:'φ₁₂ = 360° : 12 = 30° (polovljenjem ugla 60° iz šestougla).'},
      {q:'Kako iz konstruisanog kvadrata dobijamo pravilan osmougao?',a:'Konstruišemo simetrale dva susedna centralna ugla od 90° (ili dve susedne stranice) i produžimo ih kroz centar O do preseka sa opisanom kružnicom.'}
    ],
    remember:'Jezgro 1: šestougao (otvor R) → 3-ugao i 12-ugao. Jezgro 2: kvadrat (AC ⊥ BD) → 8-ugao i 16-ugao!',
    examples:[
      {
        title:'Konstrukcija pravilnog šestougla zadate stranice a (Osnovni)',
        statement:'Opiši korake konstrukcije pravilnog šestougla stranice a = 4 cm.',
        steps:[
          '1. Pošto je za pravilan šestougao R = a, nacrtamo kružnicu k(O, R = 4 cm).',
          '2. Označimo proizvoljnu tačku A na kružnici i otvorom šestara 4 cm iz A presečemo kružnicu u B, iz B u C, iz C u D, iz D u E, iz E u F.',
          '3. Lenjirom spojimo uzastopne tačke A–B–C–D–E–F–A.'
        ],
        answer:'Kružnica poluprečnika R = 4 cm podeljena otvorom 4 cm na 6 jednakih lukova.'
      },
      {
        title:'Konstrukcija pravilnog osmougla upisanog u k(O, 5 cm) (Srednji)',
        statement:'Opiši konstrukciju pravilnog osmougla upisanog u kružnicu poluprečnika R = 5 cm.',
        steps:[
          '1. Nacrtamo kružnicu k(O, 5 cm) i povučemo jedan njen prečnik AE.',
          '2. Konstruišemo simetralu duži AE — ona je drugi prečnik CG ⊥ AE (dobili smo temena kvadrata A, C, E, G).',
          '3. Konstruišemo simetralu pravog ugla ∠AOC (dobijamo 45°) i produžimo je kroz O: seče kružnicu u B i F.',
          '4. Konstruišemo simetralu ugla ∠COE i produžimo je kroz O: seče kružnicu u D i H. Spojimo A–B–C–D–E–F–G–H–A!'
        ],
        answer:'Dva normalna prečnika + dve simetrale pravih uglova kroz centar O.'
      },
      {
        title:'Konstrukcija pravilnog dvanaestougla i ugao dijagonale (Napredni)',
        statement:'a) Kako iz konstrukcije pravilnog šestougla dobijaš pravilan dvanaestougao?  b) Kolika je dužina najkraće dijagonale (koja spaja svako drugo teme) pravilnog dvanaestougla upisanog u kružnicu poluprečnika R = 6 cm?',
        steps:[
          'a) Konstruišemo 6 temena šestougla (A₁, A₃, A₅, A₇, A₉, A₁₁), zatim simetrale tri susedne stranice (ili 3 centralna ugla od 60°) i produžimo ih kroz centar O do preseka sa kružnicom — dobijamo preostalih 6 temena!',
          'b) Svako drugo teme dvanaestougla čini temena pravilnog ŠESTOUGLA upisanog u istu kružnicu!',
          'b) Zato je tražena najkraća dijagonala jednaka stranici šestougla: d = a₆ = R = 6 cm!'
        ],
        answer:'a) Simetrale 3 susedna ugla 6-ugla kroz O;  b) d = R = 6 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Opiši kako šestarom i lenjirom konstruišeš jednakostranični trougao upisan u kružnicu poluprečnika R = 4,5 cm.',hint:'Prvo obeleži 6 tačaka otvorom R = 4,5 cm, pa spoji svaku drugu!',steps:['Nacrtaj k(O, 4,5 cm), nanesi otvorom 4,5 cm tačke A, B, C, D, E, F, pa spoji △ACE.'],answer:'6 lukova otvorom R = 4,5 cm, zatim spajanje svake druge tačke.'},
      {level:'basic',prompt:'Koliki je centralni ugao pri konstrukciji: a) 6-ugla;  b) 8-ugla;  c) 12-ugla;  d) 16-ugla?',hint:'φₙ = 360° / n.',steps:['a) 60°;  b) 45°;  c) 30°;  d) 22,5° (= 22°30′).'],answer:'a) 60°;  b) 45°;  c) 30°;  d) 22°30′.'},
      {level:'medium',prompt:'Konstruisan je pravilan šestougao ABCDEF upisan u k(O, 8 cm). Kolika je dužina kraće dijagonale AC, a kolika duže dijagonale AD?',hint:'AC je stranica upisanog jednakostraničnog trougla (R√3), a AD je prečnik (2R)!',steps:['AC = a₃ = R√3 = 8√3 cm;  AD = 2R = 16 cm.'],answer:'AC = 8√3 cm,  AD = 16 cm.'},
      {level:'medium',prompt:'Opiši kako da konstruišeš pravilan šestougao ako je zadata dužina njegove najduže dijagonale d = 10 cm.',hint:'Najduža dijagonala šestougla je prečnik opisane kružnice: d = 2R ⇒ R = 5 cm!',steps:['Nađemo središte O duži d (poluprečnik R = 5 cm), opišemo k(O, 5 cm) i otvorom 5 cm obeležimo ostala temena.'],answer:'R = d/2 = 5 cm, zatim standardna konstrukcija 6-ugla.'},
      {level:'advanced',prompt:'Pravilan osmougao upisan je u kružnicu poluprečnika R = 10 cm. Kolika je dužina dijagonale koja spaja svako drugo teme (npr. A₁A₃)?',hint:'Svako drugo teme osmougla čini KVADRAT upisan u istu kružnicu!',steps:['A₁A₃ je stranica kvadrata upisanog u k(O, 10 cm) ⇒ a₄ = R√2 = 10√2 cm.'],answer:'10√2 cm.'},
      {level:'advanced',prompt:'Ako od kvadrata stranice a = 10 cm na sva četiri ćoška odsečeš podudarne jednakokrake pravougle trouglove tako da ostane pravilan osmougao, koliki je zbir obeju kateta odsečenog trougla i stranice osmougla? (Opiši vezu sa a!)',hint:'Na svakoj stranici kvadrata leže dva odsečka x i jedna stranica s osmougla: a = 2x + s, pri čemu je s = x√2!',steps:['Na svakoj ivici kvadrata: s + 2x = 10 cm, gde je hipotenuza ugla s = x√2 ⇒ x(2 + √2) = 10.', 'Dužina 2x + s jednaka je tačno stranici kvadrata a = 10 cm!'],answer:'2x + s = 10 cm (uz s = x√2).'}
    ]
  },

  /* ======================== 6. OBIM I POVRŠINA PRAVILNOG MNOGOUGLA ======================== */
  'g7-povrsina-mnogougla':{
    richMode:true,
    svg:SVGS['g7-povrsina-mnogougla'],
    summary:'Svaki pravilan n-ugao sastoji se od n podudarnih karakterističnih trouglova (osnovica a, visina r), pa je P = n · (a · r) / 2 = (O · r) / 2 — a za pravilan šestougao P₆ = (3a²√3) / 2!',
    realLife:'Kada keramičar popločava pod šestougaonim pločicama stranice 10 cm, površina jedne pločice je P₆ = (3 · 100 · √3) / 2 = 150√3 ≈ 260 cm² — odmah zna koliko pločica ide u 1 m²!',
    goals:[
      'Da primeniš opštu formulu za površinu pravilnog mnogougla P = n · (a · r) / 2 = (O · r) / 2',
      'Da bez greške računaš obim i površinu pravilnog šestougla: O₆ = 6a, P₆ = 6 · (a²√3)/4 = (3a²√3) / 2',
      'Da rešavaš obrnute zadatke: iz zadate površine P₆ ili obima odrediš stranicu a, R, r i dijagonale'
    ],
    keyIdea:'Pravilan n-ugao podeljen iz centra O čini n jednakokrakih trouglova od kojih svaki ima površinu P△ = (a · r) / 2 ⇒ P = n · (a · r) / 2 = (O · r) / 2! Kod šestougla su to 6 jednakostraničnih trouglova ⇒ P₆ = 6 · (a²√3)/4 = (3a²√3)/2!',
    formula:'O = n · a   |   P = n · (a · r) / 2 = (O · r) / 2   |   P₆ = 6 · (a²√3) / 4 = (3a²√3) / 2',
    keyFacts:[
      'Formula P = (O · r) / 2 radi za SVAKI pravilan mnogougao (pa čak i za svaki mnogougao u koji se može upisati kružnica!): treba ti samo obim O i upisani poluprečnik r!',
      'Pravilan ŠESTOUGAO: P₆ = (3a²√3) / 2. Pošto je a = R, isto važi i P₆ = (3R²√3) / 2!',
      'Pravilan šestougao stranice a ima tačno 6 PUTA veću površinu od jednakostraničnog trougla iste stranice a (ali samo 2 PUTA veću od trougla upisanog u ISTU kružnicu k(O, R)!).',
      'Korisni oblici za površinu kvadrata: P₄ = a² = 2R² = 4r².'
    ],
    visualTitle:'Četiri najčešća tipa zadataka za površinu',
    visualLead:'Izaberi najkraću formulu na osnovu datih podataka:',
    cases:[
      {label:'Dati O i r (svaki n)',rule:'Odmah koristi P = (O · r) / 2 — ne moraš ni znati n!',example:'Kvadrat: O = 64 cm, r = 8 cm ⇒ P = (64 · 8)/2 = 256 cm²'},
      {label:'Šestougao (dato a ili R)',rule:'P₆ = (3a²√3) / 2 (jer je a = R!).',example:'a = 4 cm ⇒ P₆ = (3 · 16 · √3)/2 = 24√3 cm²'},
      {label:'Obrnuti zadatak (P₆ → a)',rule:'Pomnoži sa 2, podeli sa 3√3 da dobiješ a², pa korenuj!',example:'P₆ = 54√3 ⇒ 3a²/2 = 54 ⇒ a² = 36 ⇒ a = 6 cm'},
      {label:'Šestougao (dato r)',rule:'Prvo a = (2r)/√3 = (2r√3)/3, pa P₆ = 2r²√3!',example:'r = 3√3 ⇒ a = 6 ⇒ P₆ = 54√3 cm²'}
    ],
    strategy:[
      'Ako zadatak daje obim O i upisani poluprečnik r, odmah primeni P = (O · r) / 2!',
      'Za pravilan šestougao uvek napiši P₆ = (3a²√3) / 2 i zameni poznato (ili iz P₆ nađi a²).',
      'Ako je u šestouglu zadata kraća dijagonala d_k = a√3 ili duža d_d = 2a, prvo pronađi stranicu a!',
      'Proveri merne jedinice: obim u cm, površina u cm², a kod rezultata sa √3 ostavi tačan zapis (npr. 24√3 cm²).'
    ],
    checkTip:'Provera za šestougao: uporedi P₆ = (3a²√3)/2 ≈ 2,6 · a² — za a = 10 cm površina mora biti oko 260 cm² (150√3 ≈ 259,8 ✓)!',
    pitfall:'Učenici kod obrnutog zadatka za šestougao često zaborave faktor 3/2 (podele samo sa 6 umesto da reše (3a²√3)/2 = P₆)!',
    wrongRight:[
      {wrong:'Površina pravilnog šestougla stranice 6 cm je 6 · (36√3)/2 = 108√3.',right:'Jedan trougao je (a²√3)/4 = 9√3 ⇒ šest trouglova je 6 · 9√3 = 54√3 cm²!',why:'U formuli za jednakostranični trougao imenilac je 4, pa 6/4 skraćeno daje 3/2 (a ne 6/2)!'},
      {wrong:'Ako je P = (O · r)/2, za O = 40 i R = 7 je P = 140.',right:'U formulu ide UPISANI poluprečnik r (visina), NIKADA opisani poluprečnik R!',why:'Visina karakterističnog trougla je r, dok je R krak trougla!'}
    ],
    quickChecks:[
      {q:'Izračunaj površinu pravilnog šestougla stranice 8 cm.',a:'P₆ = (3 · 64 · √3) / 2 = 96√3 cm².'},
      {q:'Obim pravilnog desetougla je 50 cm, a poluprečnik upisane kružnice r ≈ 7,7 cm. Kolika je približna površina?',a:'P ≈ (50 · 7,7) / 2 = 25 · 7,7 = 192,5 cm².'}
    ],
    remember:'Opšta formula: P = (O · r) / 2; za pravilan šestougao: P₆ = (3a²√3) / 2 = (3R²√3) / 2!',
    examples:[
      {
        title:'Površina pravilnog šestougla i opšta formula (Osnovni)',
        statement:'a) Izračunaj obim i površinu pravilnog šestougla stranice a = 6 cm.  b) Pravilan osmougao ima stranicu a = 5 cm i poluprečnik upisane kružnice r ≈ 6 cm. Izračunaj njegovu približnu površinu.',
        steps:[
          'a) O₆ = 6 · 6 = 36 cm;  P₆ = (3 · 6² · √3) / 2 = (3 · 36 · √3) / 2 = 54√3 cm².',
          'b) O₈ = 8 · 5 = 40 cm ⇒ P₈ ≈ (O₈ · r) / 2 = (40 · 6) / 2 = 120 cm².'
        ],
        answer:'a) O = 36 cm, P = 54√3 cm²;  b) P ≈ 120 cm².'
      },
      {
        title:'Obrnuti zadatak — iz površine šestougla nađi O i r (Srednji)',
        statement:'Površina pravilnog šestougla iznosi 96√3 cm². Izračunaj njegovu stranicu a, obim O i poluprečnik upisane kružnice r.',
        steps:[
          '(3 · a² · √3) / 2 = 96√3 ⇒ podelimo obe strane sa √3: (3a²) / 2 = 96.',
          '3a² = 192 ⇒ a² = 64 ⇒ a = 8 cm.',
          'O = 6 · 8 = 48 cm;  r = (a√3) / 2 = 4√3 cm.'
        ],
        answer:'a = 8 cm,  O = 48 cm,  r = 4√3 cm.'
      },
      {
        title:'Površina šestougla iz kraće dijagonale i poređenje u istom krugu (Napredni)',
        statement:'a) Kraća dijagonala pravilnog šestougla iznosi 12 cm. Izračunaj njegovu površinu.  b) Odredi odnos površina pravilnog šestougla i jednakostraničnog trougla upisanih u ISTU kružnicu poluprečnika R.',
        steps:[
          'a) Kraća dijagonala je a√3 = 12 ⇒ a = 12 / √3 = 4√3 cm.',
          'a) a² = 16 · 3 = 48 ⇒ P₆ = (3 · 48 · √3) / 2 = 72√3 cm².',
          'b) P₆ = (3R²√3)/2; za trougao a₃ = R√3 ⇒ P₃ = ((R√3)² · √3)/4 = (3R²√3)/4 ⇒ P₆ : P₃ = 2 : 1!'
        ],
        answer:'a) P₆ = 72√3 cm²;  b) P₆ : P₃ = 2 : 1.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj obim i površinu pravilnog šestougla čija je stranica: a) a = 4 cm;  b) a = 10 cm.',hint:'P₆ = (3a²√3) / 2.',steps:['a) O = 24 cm;  P = (3 · 16 · √3)/2 = 24√3 cm².','b) O = 60 cm;  P = (3 · 100 · √3)/2 = 150√3 cm².'],answer:'a) O = 24 cm, P = 24√3 cm²;  b) O = 60 cm, P = 150√3 cm².'},
      {level:'basic',prompt:'Pravilan petougao ima obim 45 cm i poluprečnik upisane kružnice r ≈ 6,2 cm. Izračunaj njegovu približnu površinu.',hint:'P = (O · r) / 2!',steps:['P ≈ (45 · 6,2) / 2 = 45 · 3,1 = 139,5 cm².'],answer:'P ≈ 139,5 cm².'},
      {level:'medium',prompt:'Površina pravilnog šestougla iznosi 150√3 cm². Izračunaj njegov obim O i poluprečnik upisane kružnice r.',hint:'(3a²)/2 = 150 ⇒ a² = 100!',steps:['a = 10 cm ⇒ O = 60 cm;  r = 5√3 cm.'],answer:'O = 60 cm,  r = 5√3 cm.'},
      {level:'medium',prompt:'Najduža dijagonala pravilnog šestougla iznosi 16 cm. Izračunaj obim i površinu šestougla.',hint:'Najduža dijagonala je 2R = 2a = 16 cm ⇒ a = 8 cm!',steps:['a = 8 cm ⇒ O = 48 cm;  P₆ = (3 · 64 · √3)/2 = 96√3 cm².'],answer:'O = 48 cm,  P₆ = 96√3 cm².'},
      {level:'advanced',prompt:'Poluprečnik upisane kružnice pravilnog šestougla iznosi r = 6 cm. Izračunaj površinu tog šestougla.',hint:'a = 12/√3 = 4√3 cm ⇒ a² = 48!',steps:['a = 4√3 cm ⇒ P₆ = (3 · 48 · √3) / 2 = 72√3 cm².'],answer:'72√3 cm².'},
      {level:'advanced',prompt:'Pravilan mnogougao ima površinu P = 270 cm², a površina jednog njegovog karakterističnog trougla iznosi P△ = 27 cm². Koliko stranica ima taj mnogougao?',hint:'Pravilan n-ugao sastoji se od n podudarnih karakterističnih trouglova: P = n · P△!',steps:['270 = n · 27 ⇒ n = 270 : 27 = 10 (desetougao).'],answer:'Desetougao (n = 10).' }
    ]
  }
});

const items=[
  ['g7-mnogougao-dijagonale',null,L('Pojam mnogougla i broj dijagonala','Појам многоугла и број дијагонала')],
  ['g7-mnogougao-uglovi',null,L('Zbir unutrašnjih i spoljašnjih uglova mnogougla','Збир унутрашњих и спољашњих углова многоугла')],
  ['g7-pravilni-mnogougao',null,L('Pravilni mnogouglovi i karakteristični trougao','Правилни многоуглови и карактеристични троугао')],
  ['g7-kruznice-mnogougla',null,L('Opisana i upisana kružnica pravilnog mnogougla','Описана и уписана кружница правилног многоугла')],
  ['g7-konstrukcija-mnogougla',null,L('Konstrukcija pravilnih mnogouglova','Конструкција правилних многоуглова')],
  ['g7-povrsina-mnogougla',null,L('Obim i površina pravilnog mnogougla','Обим и површина правилног многоугла')],
  ['g7-priprema-pismeni-2',null,L('Priprema za 2. pismeni zadatak (Stepeni i Mnogougao)','Припрема за 2. писмени задатак (Степени и Многоугао)'),'practice'],
  ['g7-test-mnogougao',null,L('Završni test — Mnogougao','Завршни тест — Многоугао'),'test']
];

const lessons={};
items.forEach(([id,,,kind])=>{
  lessons[id]={
    tagline:kind==='test'
      ? L('Pravi školski pismeni test iz oblasti Mnogougao (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест из области Многоугао (Група А и Група Б · 100 поена · А4 штампа).')
      : kind==='practice'
        ? L('Opširna priprema za 2. pismeni zadatak: 9 slajdova strategije, 3 rešena primera i 6 zadataka za svesku.','Опширна припрема за 2. писмени задатак: 9 слајдова стратегије, 3 решена примера и 6 задатака за свеску.')
        : L('Opširna prezentacija (9 slajdova), interaktivna laboratorija, 3 rešena primera i 6 zadataka za svesku.','Опширна презентација (9 слајдова), интерактивна лабораторија, 3 решена примера и 6 задатака за свеску.')
  };
});

G7.registerAreaModule('mnogougao',{items,lessons});
})();
