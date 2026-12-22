(function(){
const G=window.MatematikONGrades;
const copy={
latn:{home:'Početna',natural:'Prirodni brojevi',divisibility:'Deljivost',sets:'Skupovi',fractions:'Razlomci',geometry:'Geometrija',tests:'Testovi',formulas:'Formule',footer:'Znanje raste svakim rešenim zadatkom.',eyebrow:'MATEMATIKA ZA 5. RAZRED',title:'Izaberi oblast.<br><em>Uči korak po korak.</em>',lead:'Svaka oblast ima svoj pregled, jasne lekcije, rešene primere i interaktivne zadatke.',start:'Započni inicijalni test <span>→</span>',curriculum:'GRADIVO',choose:'Izaberi oblast',chooseText:'Prvo otvori oblast, a zatim izaberi lekciju koju želiš da učiš.',initial:'Inicijalni test',initialText:'Provera najvažnijeg znanja iz četvrtog razreda.',naturalText:'Deljenje sa ostatkom, jednačine i pridruživanje.',divisibilityText:'Pravila deljivosti, prosti brojevi, NZD i NZS.',setsText:'Elementi, podskupovi, operacije i primena.',fractionsText:'Razlomci, decimalni brojevi i računske operacije.',geometryText:'Prave, uglovi, kružnice, simetrija i konstrukcije.',formulasTitle:'Podsetnik svih formula 5. razreda',formulasText:'Sve ključne formule, pravila i najčešće zamke iz 54 lekcije na jednoj stranici — sa filterom i A4 štampom (PDF).',formulasCta:'Otvori podsetnik →',olympTitle:'Takmičarski kutak (5. razred)',olympText:'15 autorskih zadataka ranga Opštinskog i Okružnog takmičenja sa po 2 nagoveštaja, kompletnim dokazima i A4 štampom.',olympCta:'Otvori takmičarski kutak →'},
cyrl:{home:'Почетна',natural:'Природни бројеви',divisibility:'Дељивост',sets:'Скупови',fractions:'Разломци',geometry:'Геометрија',tests:'Тестови',formulas:'Формуле',footer:'Знање расте сваким решеним задатком.',eyebrow:'МАТЕМАТИКА ЗА 5. РАЗРЕД',title:'Изабери област.<br><em>Учи корак по корак.</em>',lead:'Свака област има свој преглед, јасне лекције, решене примере и интерактивне задатке.',start:'Започни иницијални тест <span>→</span>',curriculum:'ГРАДИВО',choose:'Изабери област',chooseText:'Прво отвори област, а затим изабери лекцију коју желиш да учиш.',initial:'Иницијални тест',initialText:'Провера најважнијег знања из четвртог разреда.',naturalText:'Дељење са остатком, једначине и придруживање.',divisibilityText:'Правила дељивости, прости бројеви, НЗД и НЗС.',setsText:'Елементи, подскупови, операције и примена.',fractionsText:'Разломци, децимални бројеви и рачунске операције.',geometryText:'Праве, углови, кружнице, симетрија и конструкције.',formulasTitle:'Подсетник свих формула 5. разреда',formulasText:'Све кључне формуле, правила и најчешће замке из 54 лекције на једној страници — са филтером и А4 штампом (PDF).',formulasCta:'Отвори подсетник →',olympTitle:'Такмичарски кутак (5. разред)',olympText:'15 ауторских задатака ранга Општинског и Окружног такмичења са по 2 наговештаја, комплетним доказима и А4 штампом.',olympCta:'Отвори такмичарски кутак →'}};

const siteMenu=document.querySelector('.site-menu');
if(siteMenu&&!siteMenu.querySelector('[data-shell="tests"]'))siteMenu.insertAdjacentHTML('beforeend','<a href="/oblast.html?oblast=testovi" data-shell="tests">Тестови</a>');
if(siteMenu&&!siteMenu.querySelector('[data-shell="formulas"]'))siteMenu.insertAdjacentHTML('beforeend','<a href="/podsetnik.html" data-shell="formulas">Формуле</a>');

let script='cyrl';
try{script=localStorage.getItem('matematikon-script')==='latn'?'latn':'cyrl'}catch(e){}
const THEME_KEY='matematikon-theme';
let theme=null;
try{theme=localStorage.getItem(THEME_KEY)}catch(e){}
if(theme!=='dark'&&theme!=='light')theme=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';

let activeGrade=G?G.getActiveGrade():5;
const pageKind=document.body?.dataset?.page||'';
const originalHomeHtml=pageKind==='home'?document.getElementById('page-main')?.innerHTML||'':'';
const originalMenuHtml=siteMenu?siteMenu.innerHTML:'';

function tx(lat,cyrl){return script==='latn'?lat:cyrl}
function pick(pair){return Array.isArray(pair)?pair[script==='latn'?0:1]:String(pair||'')}

const switchEl=document.querySelector('.site-script-switch');
let themeBtn=document.querySelector('.theme-toggle');
if(switchEl&&!themeBtn){
  const wrap=document.createElement('div');
  wrap.className='site-controls';
  switchEl.parentNode.insertBefore(wrap,switchEl);
  themeBtn=document.createElement('button');
  themeBtn.type='button';
  themeBtn.className='theme-toggle';
  wrap.appendChild(themeBtn);
  wrap.appendChild(switchEl);
}

const headerEl=document.querySelector('.site-header');
let gradeBar=document.querySelector('.grade-bar');
if(headerEl&&!gradeBar&&G){
  gradeBar=document.createElement('div');
  gradeBar.className='grade-bar';
  headerEl.appendChild(gradeBar);
}

function renderGradeBar(){
  if(!gradeBar||!G)return;
  const grades=[
    {id:5,tag:null},
    {id:6,tag:tx('u izradi','у изради')},
    {id:7,tag:tx('uskoro','ускоро')},
    {id:8,tag:tx('uskoro','ускоро')}
  ];
  const g6Cat=G.getCatalogFor(6);
  const g6Ready=g6Cat&&g6Cat.areaOrder&&g6Cat.areaOrder.some(k=>g6Cat.areas[k]?.status==='ready');
  const g7Cat=G.getCatalogFor(7);
  const g7Ready=g7Cat&&g7Cat.areaOrder&&g7Cat.areaOrder.some(k=>g7Cat.areas[k]?.status==='ready');
  const g8Cat=G.getCatalogFor(8);
  const g8Ready=g8Cat&&g8Cat.areaOrder&&g8Cat.areaOrder.some(k=>g8Cat.areas[k]?.status==='ready');
  if(g6Ready)grades[1].tag=g7Ready?null:tx('novo','ново');
  if(g7Ready)grades[2].tag=g8Ready?null:tx('novo','ново');
  if(g8Ready)grades[3].tag=tx('novo','ново');

  gradeBar.innerHTML=`<div class="grade-bar-inner" role="navigation" aria-label="${tx('Izbor razreda','Избор разреда')}"><span class="grade-bar-label">${tx('Razred:','Разред:')}</span><div class="grade-pills">${grades.map(g=>{
    const active=g.id===activeGrade;
    const isSoon=(g.id===7&&!g7Ready)||(g.id===8&&!g8Ready);
    return `<button type="button" class="grade-pill${active?' active':''}${isSoon?' is-soon':''}" data-grade-pick="${g.id}" aria-pressed="${active}"><b>${g.id}.</b> <span>${tx('razred','разред')}</span>${g.tag?`<em class="grade-tag">${g.tag}</em>`:''}</button>`;
  }).join('')}</div></div>`;

  gradeBar.querySelectorAll('[data-grade-pick]').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const next=Number(btn.dataset.gradePick);
      if(!next)return;
      switchGrade(next);
    });
  });
}

function pageUrlForGrade(grade){
  if(!G)return '/index.html';
  if(pageKind==='podsetnik')return G.buildUrl('/podsetnik.html',{},grade);
  if(pageKind==='takmicenje')return G.buildUrl('/takmicenje.html',{},grade);
  if(pageKind==='izvestaj')return G.buildUrl('/izvestaj.html',{},grade);
  return grade===5?'/index.html':G.buildUrl('/index.html',{},grade);
}

function switchGrade(next){
  if(!G)return;
  const g=G.setActiveGrade(next);
  if(pageKind==='home'){
    activeGrade=g;
    try{
      const url=new URL(location.href);
      if(g===5)url.searchParams.delete('razred');
      else url.searchParams.set('razred',String(g));
      history.replaceState(null,'',url.pathname+(url.search||'')+(url.hash||''));
    }catch(e){}
    render();
    window.scrollTo({top:0,behavior:'smooth'});
    return;
  }
  location.href=pageUrlForGrade(g);
}

function renderSiteMenuForGrade(){
  if(!siteMenu||!G)return;
  if(activeGrade===5){
    if(siteMenu.dataset.gradeMenu!=='5'){
      siteMenu.innerHTML=originalMenuHtml;
      siteMenu.dataset.gradeMenu='5';
      bindMobileMenuClose();
    }
    return;
  }
  const prevActiveArea=siteMenu.querySelector('.active')?.dataset?.areaNav||'';
  siteMenu.dataset.gradeMenu=String(activeGrade);
  const homeHref=activeGrade===5?'/index.html':G.buildUrl('/index.html',{},activeGrade);
  const formulasHref=G.buildUrl('/podsetnik.html',{},activeGrade);
  const shortMenus={
    6:[
      {key:'celi-brojevi',lbl:tx('Celi','Цели')},
      {key:'trougao',lbl:tx('Trougao','Троугао')},
      {key:'racionalni-brojevi',lbl:tx('Racionalni','Рационални')},
      {key:'cetvorougao',lbl:tx('Četvorougao','Четвороугао')},
      {key:'povrsina',lbl:tx('Površina','Површина')},
      {key:'proporcionalnost',lbl:tx('Proporcije','Пропорције')},
      {key:'testovi',lbl:tx('Testovi','Тестови')}
    ],
    7:[
      {key:'realni-brojevi',lbl:tx('Realni','Реални')},
      {key:'pitagora',lbl:tx('Pitagora','Питагора')},
      {key:'stepeni',lbl:tx('Stepeni','Степени')},
      {key:'mnogougao',lbl:tx('Mnogougao','Многоугао')},
      {key:'polinomi',lbl:tx('Polinomi','Полиноми')},
      {key:'krug-podaci',lbl:tx('Krug','Круг')},
      {key:'testovi',lbl:tx('Testovi','Тестови')}
    ],
    8:[
      {key:'slicnost',lbl:tx('Sličnost','Сличност')},
      {key:'linearne-funkcije',lbl:tx('Funkcije','Функције')},
      {key:'sistemi',lbl:tx('Sistemi','Системи')},
      {key:'prizma-piramida',lbl:tx('Prizma','Призма')},
      {key:'obrtna-tela',lbl:tx('Obrtna','Обртна')},
      {key:'mala-matura',lbl:tx('Matura','Матура')},
      {key:'testovi',lbl:tx('Testovi','Тестови')}
    ]
  };
  const gradeMenuLinks=G.getCatalogFor(activeGrade)?shortMenus[activeGrade]:null;
  if(gradeMenuLinks){
    siteMenu.innerHTML=`<a href="${homeHref}" data-shell="home"${pageKind==='home'?' class="active"':''}>${tx('Početna','Почетна')}</a>`+
      gradeMenuLinks.map(x=>`<a href="${G.areaUrl(x.key,activeGrade)}" data-area-nav="${x.key}"${prevActiveArea===x.key?' class="active"':''}>${x.lbl}</a>`).join('')+
      `<a href="${formulasHref}" data-shell="formulas"${pageKind==='podsetnik'?' class="active"':''}>${tx('Formule','Формуле')}</a>`;
  }else{
    siteMenu.innerHTML=`<a href="${homeHref}" data-shell="home"${pageKind==='home'?' class="active"':''}>${tx('Početna','Почетна')}</a>`+
      `<a href="/index.html?razred=5">${tx('5. razred','5. разред')}</a>`+
      `<a href="${G.buildUrl('/index.html',{},6)}">${tx('6. razred','6. разред')}</a>`+
      `<a href="${G.buildUrl('/index.html',{},7)}">${tx('7. razred','7. разред')}</a>`+
      `<a href="${formulasHref}" data-shell="formulas"${pageKind==='podsetnik'?' class="active"':''}>${tx('Formule','Формуле')}</a>`;
  }
  bindMobileMenuClose();
}

function renderSymbolTile(sym){
  if(String(sym).startsWith('frac:')){
    const [a,b]=sym.slice(5).split('/');
    return `<span class="fraction-symbol"><b>${a}</b><i></i><b>${b}</b></span>`;
  }
  if(/^\d+\.$/.test(sym))return `<strong>${sym}</strong>`;
  return `<span>${sym}</span>`;
}

function renderHomeForGrade(){
  if(pageKind!=='home'||!G)return;
  const main=document.getElementById('page-main');
  if(!main)return;
  if(activeGrade===5){
    if(main.dataset.renderedGrade!=='5'){
      main.innerHTML=originalHomeHtml;
      main.dataset.renderedGrade='5';
    }
    document.querySelectorAll('[data-home]').forEach(el=>{const value=copy[script][el.dataset.home];if(value)el.innerHTML=value});
    document.title=tx('MatematikOS — Matematika za 5. razred','МатематикОШ — Математика за 5. разред');
    window.MatematikONProgress?.enhanceHome?.();
    return;
  }

  main.dataset.renderedGrade=String(activeGrade);
  const gInfo=G.getGrade(activeGrade);
  const syms=(gInfo.symbols||['∑','frac:1/2','△',activeGrade+'.']).map(renderSymbolTile).join('');

  const modCat=G.getCatalogFor(activeGrade);
  if(modCat&&modCat.areaOrder?.length){
    const g=activeGrade;
    const areaKeys=modCat.areaOrder;
    const readyCount=areaKeys.filter(k=>modCat.areas[k]?.status==='ready').length;
    const cardsHtml=areaKeys.map(k=>{
      const a=modCat.areas[k];
      const isReady=a.status==='ready';
      const badge=isReady
        ? `<em class="area-status-pill ready">${tx('Dostupno','Доступно')}</em>`
        : `<em class="area-status-pill soon">${tx('Faza '+a.phase+' · U izradi','Фаза '+a.phase+' · У изради')}</em>`;
      return `<a class="area-card ${a.accent||'natural'}${isReady?'':' soon-area'}" href="${G.areaUrl(k,g)}"><span>${a.code}</span><div><h3>${pick(a.title)}</h3><p>${pick(a.short||a.intro)}</p><div class="area-card-meta">${badge}</div></div><b>→</b></a>`;
    }).join('');
    const initReady=modCat.areas?.testovi?.status==='ready';
    const prevGrade=g-1;
    const initCard=`<a class="area-card initial${initReady?'':' soon-area'}" href="${G.areaUrl('testovi',g)}"><span>00</span><div><h3>${tx('Inicijalni test i pismeni zadaci','Иницијални тест и писмени задаци')}</h3><p>${tx(`Obnova ${prevGrade}. razreda, 1.–4. pismeni zadatak (Grupa A i B) i završni testovi oblasti.`,`Обнова ${prevGrade}. разреда, 1.–4. писмени задатак (Група А и Б) и завршни тестови области.`)}</p><div class="area-card-meta"><em class="area-status-pill ${initReady?'ready':'soon'}">${initReady?tx('Dostupno','Доступно'):tx('Faza 1 · U izradi','Фаза 1 · У изради')}</em></div></div><b>→</b></a>`;
    const statusNote=readyCount===areaKeys.length&&areaKeys.length>0
      ? (g===6
          ? tx(`✓ Kompletan 6. razred (${readyCount} od ${areaKeys.length} oblasti · 48 lekcija · 720 zadataka · 6 laboratorija · 4 pismena · Podsetnik i Takmičarski kutak).`, `✓ Комплетан 6. разред (${readyCount} од ${areaKeys.length} области · 48 лекција · 720 задатака · 6 лабораторија · 4 писмена · Подсетник и Такмичарски кутак).`)
          : g===7
            ? tx(`✓ Kompletan 7. razred (${readyCount} od ${areaKeys.length} oblasti · 44 lekcije · 660 zadataka · 6 laboratorija · 4 pismena · Podsetnik i Takmičarski kutak).`, `✓ Комплетан 7. разред (${readyCount} од ${areaKeys.length} области · 44 лекције · 660 задатака · 6 лабораторија · 4 писмена · Подсетник и Такмичарски кутак).`)
            : tx(`✓ Kompletan ${g}. razred (${readyCount} od ${areaKeys.length} oblasti spremno za učenje i vežbanje).`, `✓ Комплетан ${g}. разред (${readyCount} од ${areaKeys.length} области спремно за учење и вежбање).`))
      : tx(`Trenutno aktivnih oblasti (${g}. razred): ${readyCount} od ${areaKeys.length}. Ostale oblasti dodajemo redom po fazama.`, `Тренутно активних области (${g}. разред): ${readyCount} од ${areaKeys.length}. Остале области додајемо редом по фазама.`);
    const promoHtml=(g===6||g===7)
      ? `<a class="podsetnik-promo-card" href="${G.buildUrl('/podsetnik.html',{},g)}"><div class="podsetnik-promo-left"><span class="podsetnik-promo-icon" aria-hidden="true">📐</span><div><h3>${tx(`Podsetnik svih formula ${g}. razreda`,`Подсетник свих формула ${g}. разреда`)}</h3><p>${tx(`Sve ključne formule, pravila i zamke iz svih 6 oblasti ${g}. razreda na jednoj A4 stranici.`,`Све кључне формуле, правила и замке из свих 6 области ${g}. разреда на једној А4 страници.`)}</p></div></div><span class="podsetnik-promo-cta">${tx('Otvori podsetnik →','Отвори подсетник →')}</span></a>
  <a class="podsetnik-promo-card olymp-promo" href="${G.buildUrl('/takmicenje.html',{},g)}"><div class="podsetnik-promo-left"><span class="podsetnik-promo-icon olymp-icon" aria-hidden="true">🏆</span><div><h3>${tx(`Takmičarski kutak (${g}. razred)`,`Такмичарски кутак (${g}. разред)`)}</h3><p>${tx(`15 autorskih zadataka ranga Opštinskog i Okružnog takmičenja za ${g}. razred sa dokazima i A4 štampom.`,`15 ауторских задатака ранга Општинског и Окружног такмичења за ${g}. разред са доказима и А4 штампом.`)}</p></div></div><span class="podsetnik-promo-cta">${tx('Otvori takmičarski kutak →','Отвори такмичарски кутак →')}</span></a>`
      : g===8
        ? `<a class="podsetnik-promo-card" href="${G.buildUrl('/podsetnik.html',{},8)}"><div class="podsetnik-promo-left"><span class="podsetnik-promo-icon" aria-hidden="true">📐</span><div><h3>${tx('Podsetnik formula 8. razreda','Подсетник формула 8. разреда')}</h3><p>${tx('Sve ključne formule, pravila i zamke iz aktivnih oblasti 8. razreda na jednom mestu (A4 štampa).','Све кључне формуле, правила и замке из активних области 8. разреда на једном месту (А4 штампа).')}</p></div></div><span class="podsetnik-promo-cta">${tx('Otvori podsetnik →','Отвори подсетник →')}</span></a>`
        : '';

    main.innerHTML=`
<section class="home-hero"><div class="wrap home-hero-grid"><div>
  <p class="eyebrow">${pick(gInfo.eyebrow)}</p>
  <h1>${pick(gInfo.heroTitle)}</h1>
  <p class="lead">${pick(gInfo.heroLead)}</p>
  <a class="cta" href="${gInfo.heroCtaHref||'#oblasti'}">${pick(gInfo.heroCta)}</a>
  <p class="grade-roadmap-note">${statusNote}</p>
</div><div class="home-symbols" aria-hidden="true">${syms}</div></div></section>
<section class="wrap area-section" id="oblasti">
  <div class="section-head"><div><p class="eyebrow">${tx(`GRADIVO · ${g}. RAZRED`,`ГРАДИВО · ${g}. РАЗРЕД`)}</p><h2>${tx('Izaberi oblast','Изабери област')}</h2></div><p>${tx(`Svaka oblast ${g}. razreda prati isti standard: PowerPoint studio (9 slajdova), Rad u svesci, interaktivna laboratorija, Pametno vežbanje i pismeni testovi.`,`Свака област ${g}. разреда прати исти стандард: PowerPoint студио (9 слајдова), Рад у свесци, интерактивна лабораторија, Паметно вежбање и писмени тестови.`)}</p></div>
  <div class="area-card-grid">${initCard}${cardsHtml}</div>
  ${promoHtml}
</section>`;
    document.title=tx(`MatematikOS — Matematika za ${g}. razred`,`МатематикОШ — Математика за ${g}. разред`);
    window.MatematikONProgress?.enhanceHome?.();
    return;
  }

  // 7. i 8. razred — u pripremi
  const planned=(gInfo.plannedAreas||[]).map((a,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span><b>${pick(a)}</b></li>`).join('');
  main.innerHTML=`
<section class="home-hero"><div class="wrap home-hero-grid"><div>
  <p class="eyebrow">${pick(gInfo.eyebrow)}</p>
  <h1>${pick(gInfo.heroTitle)}</h1>
  <p class="lead">${pick(gInfo.heroLead)}</p>
  <div class="grade-soon-actions">
    <button type="button" class="cta" data-switch-to="5">${tx('Otvori 5. razred →','Отвори 5. разред →')}</button>
    <button type="button" class="cta-secondary" data-switch-to="6">${tx('Otvori 6. razred →','Отвори 6. разред →')}</button>
  </div>
</div><div class="home-symbols" aria-hidden="true">${syms}</div></div></section>
<section class="wrap area-section">
  <div class="grade-soon-panel">
    <p class="eyebrow">${tx('PLANIRANE OBLASTI','ПЛАНИРАНЕ ОБЛАСТИ')}</p>
    <h2>${tx(`Šta spremamo za ${activeGrade}. razred`, `Шта спремамо за ${activeGrade}. разред`)}</h2>
    <p>${tx('Gradimo razred po razred, bez žurbe i bez kompromisa u kvalitetu — po istom standardu kao 5. razred.','Градимо разред по разред, без журбе и без компромиса у квалитету — по истом стандарду као 5. разред.')}</p>
    <ol class="grade-planned-list">${planned}</ol>
  </div>
</section>`;
  main.querySelectorAll('[data-switch-to]').forEach(btn=>btn.addEventListener('click',()=>switchGrade(Number(btn.dataset.switchTo))));
  document.title=tx(`MatematikOS — ${activeGrade}. razred (u pripremi)`,`МатематикОШ — ${activeGrade}. разред (у припреми)`);
}

function renderBrand(){
  const html=script==='latn'?'<span aria-hidden="true">π</span>Matematik<span>OS</span>':'<span aria-hidden="true">π</span>Математик<span>ОШ</span>';
  const aria=script==='latn'?'MatematikOS — Početna':'МатематикОШ — Почетна';
  const brandHref=G?G.buildUrl('/index.html',{},activeGrade):'/index.html';
  document.querySelectorAll('.brand').forEach(el=>{
    el.innerHTML=html;
    el.setAttribute('aria-label',aria);
    if(el.tagName==='A')el.setAttribute('href',brandHref);
  });
}

function applyTheme(){
  document.documentElement.setAttribute('data-theme',theme);
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',theme==='dark'?'#0f1221':'#0d6e7a');
  if(themeBtn){
    const toDark=theme!=='dark';
    themeBtn.textContent=toDark?'🌙':'☀️';
    const lbl=script==='latn'?(toDark?'Prebaci na tamnu temu':'Prebaci na svetlu temu'):(toDark?'Пребаци на тамну тему':'Пребаци на светлу тему');
    themeBtn.setAttribute('aria-label',lbl);
    themeBtn.setAttribute('title',lbl);
    themeBtn.setAttribute('aria-pressed',String(theme==='dark'));
  }
}

if(themeBtn){
  themeBtn.addEventListener('click',()=>{
    document.documentElement.classList.add('theme-switching');
    theme=theme==='dark'?'light':'dark';
    try{localStorage.setItem(THEME_KEY,theme)}catch(e){}
    applyTheme();
    void document.documentElement.offsetHeight;
    requestAnimationFrame(()=>document.documentElement.classList.remove('theme-switching'));
  });
}

function bindMobileMenuClose(){
  const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('.site-menu');
  if(!toggle||!menu)return;
  menu.querySelectorAll('a').forEach(a=>{
    if(a.dataset.closeBound)return;
    a.dataset.closeBound='1';
    a.addEventListener('click',()=>{
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label',script==='latn'?'Otvori meni':'Отвори мени');
    });
  });
}

function render(){
  document.documentElement.lang=script==='latn'?'sr-Latn':'sr-Cyrl';
  renderBrand();
  renderGradeBar();
  renderSiteMenuForGrade();
  document.querySelectorAll('[data-shell]').forEach(el=>{const value=copy[script][el.dataset.shell];if(value)el.innerHTML=value});
  document.querySelectorAll('[data-site-script]').forEach(b=>b.classList.toggle('active',b.dataset.siteScript===script));
  const toggle=document.querySelector('.menu-toggle');
  if(toggle){
    const isOpen=toggle.getAttribute('aria-expanded')==='true';
    toggle.setAttribute('aria-label',script==='latn'?(isOpen?'Zatvori meni':'Otvori meni'):(isOpen?'Затвори мени':'Отвори мени'));
  }
  document.querySelectorAll('[data-skip]').forEach(el=>{el.textContent=script==='latn'?'Preskoči na sadržaj':'Прескочи на садржај'});
  document.querySelectorAll('.term-latn,.sept-latn').forEach(el=>el.setAttribute('aria-hidden',String(script!=='latn')));
  document.querySelectorAll('.term-cyrl,.sept-cyrl').forEach(el=>el.setAttribute('aria-hidden',String(script==='latn')));
  if(siteMenu)siteMenu.setAttribute('aria-label',script==='latn'?'Glavna navigacija':'Главна навигација');
  if(switchEl)switchEl.setAttribute('aria-label',script==='latn'?'Izbor pisma':'Избор писма');
  applyTheme();
  renderHomeForGrade();
  if(window.renderRouteText)window.renderRouteText(script);
  if(window.renderSiteSearch)window.renderSiteSearch(script);
  if(window.setMatematikonScript)window.setMatematikonScript(script);
}

document.querySelectorAll('[data-site-script]').forEach(b=>b.addEventListener('click',()=>{script=b.dataset.siteScript;try{localStorage.setItem('matematikon-script',script)}catch(e){}render()}));
const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('.site-menu');
if(toggle&&menu){
  toggle.addEventListener('click',()=>{
    const open=toggle.getAttribute('aria-expanded')==='true';
    const next=!open;
    toggle.setAttribute('aria-expanded',String(next));
    toggle.setAttribute('aria-label',script==='latn'?(next?'Zatvori meni':'Otvori meni'):(next?'Затвори мени':'Отвори мени'));
    menu.classList.toggle('open',next);
  });
  bindMobileMenuClose();
}
window.getSiteScript=()=>script;
window.getSiteTheme=()=>theme;
window.getActiveGrade=()=>activeGrade;
window.switchMatematikonGrade=switchGrade;
window.renderSiteShell=render;
render();
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(()=>{})});
}
})();
