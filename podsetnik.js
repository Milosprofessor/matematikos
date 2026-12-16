(function(){
const AREA_KEYS=['prirodni','deljivost','skupovi','razlomci','geometrija'];
const EXTENDED=new Set(['centralna-simetrija','vektori','translacija','paralelogram']);
const CYR_TO_LAT={
  'а':'a','б':'b','в':'v','г':'g','д':'d','ђ':'dj','е':'e','ж':'z','з':'z','и':'i','ј':'j','к':'k',
  'л':'l','љ':'lj','м':'m','н':'n','њ':'nj','о':'o','п':'p','р':'r','с':'s','т':'t','ћ':'c','у':'u',
  'ф':'f','х':'h','ц':'c','ч':'c','џ':'dz','ш':'s'
};
function norm(str){
  let out='';
  for(const ch of String(str||'').toLowerCase()){
    if(CYR_TO_LAT[ch])out+=CYR_TO_LAT[ch];
    else if(ch==='č'||ch==='ć')out+='c';
    else if(ch==='ž')out+='z';
    else if(ch==='š')out+='s';
    else if(ch==='đ')out+='dj';
    else out+=ch;
  }
  return out.replace(/\s+/g,' ').trim();
}

const params=new URLSearchParams(location.search);
let activeArea=params.get('oblast')||'all';
let compactMode=false;
let query='';

function sc(){return window.getSiteScript&&window.getSiteScript()==='latn'?'latn':'cyrl'}
function tx(lat,cyrl){return sc()==='latn'?lat:cyrl}
function pick(pair){if(Array.isArray(pair))return sc()==='latn'?pair[0]:pair[1];return String(pair||'')}
function fmt(str,isFormula){
  const fn=window.MatematikONLessonStudio?.formatMath;
  return fn?fn(str,Boolean(isFormula)):String(str||'');
}

function getAllGroups(grade=5){
  if(grade!==5&&window.MatematikONPodsetnikByGrade?.[grade]?.getGroups){
    return window.MatematikONPodsetnikByGrade[grade].getGroups();
  }
  const cat=window.MatematikONCatalog;
  const wbs=window.MatematikONWorkbooks||{};
  if(!cat)return[];
  return AREA_KEYS.map((key,aIdx)=>{
    const area=cat.areas[key];
    if(!area)return null;
    const lessons=(area.items||[])
      .filter(it=>!it[3]&&wbs[it[0]])
      .map((it,idx)=>({
        id:it[0],
        num:String(idx+1).padStart(2,'0'),
        title:it[2],
        extended:EXTENDED.has(it[0]),
        wb:wbs[it[0]]
      }));
    return{key,code:String(aIdx+1).padStart(2,'0'),title:area.title,intro:area.intro,lessons};
  }).filter(Boolean);
}

function matchesQuery(lesson,qNorm){
  if(!qNorm)return true;
  const parts=[
    lesson.title[0],lesson.title[1],
    lesson.wb.formula?.[0],lesson.wb.formula?.[1],
    lesson.wb.keyIdea?.[0],lesson.wb.keyIdea?.[1],
    lesson.wb.remember?.[0],lesson.wb.remember?.[1],
    lesson.wb.pitfall?.[0],lesson.wb.pitfall?.[1],
    ...(lesson.wb.keyFacts||[]).flat()
  ];
  const hay=norm(parts.join(' '));
  return qNorm.split(' ').filter(Boolean).every(tok=>hay.includes(tok));
}

function render(){
  const main=document.getElementById('podsetnik-root');
  if(!main)return;
  const G=window.MatematikONGrades;
  const grade=G?G.getActiveGrade():5;
  const gradeMod=grade!==5?window.MatematikONPodsetnikByGrade?.[grade]:null;
  if(grade!==5&&!gradeMod){
    document.title=tx(`Podsetnik formula ${grade}. razreda — MatematikOS`,`Подсетник формула ${grade}. разреда — МатематикОШ`);
    document.querySelectorAll('.site-menu a').forEach(a=>a.classList.toggle('active',a.dataset.shell==='formulas'));
    main.innerHTML=`<section class="area-overview"><nav class="breadcrumbs"><a href="${G.buildUrl('/index.html',{},grade)}">${tx('Početna','Почетна')}</a><span>›</span><strong>${tx('Podsetnik formula','Подсетник формула')} (${grade}. ${tx('razred','разред')})</strong></nav><div class="grade-soon-panel"><p class="eyebrow">${tx(`MATEMATIKA ZA ${grade}. RAZRED`,`МАТЕМАТИКА ЗА ${grade}. РАЗРЕД`)}</p><h1>${tx(`Podsetnik svih formula ${grade}. razreda`,`Подсетник свих формула ${grade}. разреда`)}</h1><p>${tx(`Gradivo i podsetnik formula za ${grade}. razred su u pripremi.`, `Градиво и подсетник формула за ${grade}. разред су у припреми.`)}</p><div class="grade-soon-actions"><a class="cta" href="/podsetnik.html?razred=6">${tx('Podsetnik za 6. razred →','Подсетник за 6. разред →')}</a><a class="cta-secondary" href="/podsetnik.html">${tx('Podsetnik za 5. razred →','Подсетник за 5. разред →')}</a><a class="cta-secondary" href="${G.buildUrl('/index.html',{},grade)}">${tx(`← Nazad na ${grade}. razred`,`← Назад на ${grade}. разред`)}</a></div></div></section>`;
    return;
  }
  if(gradeMod&&!gradeMod.isLoaded()){
    main.innerHTML=`<section class="area-overview"><div class="grade-soon-panel"><p class="eyebrow">${pick(gradeMod.eyebrow)}</p><h1>${tx(`Učitavanje formula ${grade}. razreda…`,`Учитавање формула ${grade}. разреда…`)}</h1></div></section>`;
    gradeMod.ensureLoaded().then(()=>render());
    return;
  }
  const groups=getAllGroups(grade);
  const validKeys=new Set(groups.map(g=>g.key));
  if(activeArea!=='all'&&!validKeys.has(activeArea))activeArea='all';
  const totalAll=groups.reduce((s,g)=>s+g.lessons.length,0);
  const qNorm=norm(query);

  const filteredGroups=groups
    .filter(g=>activeArea==='all'||g.key===activeArea)
    .map(g=>Object.assign({},g,{lessons:g.lessons.filter(l=>matchesQuery(l,qNorm))}))
    .filter(g=>g.lessons.length>0);
  const shownCount=filteredGroups.reduce((s,g)=>s+g.lessons.length,0);

  document.title=tx(`Podsetnik svih formula ${grade}. razreda — MatematikOS`,`Подсетник свих формула ${grade}. разреда — МатематикОШ`);
  document.querySelectorAll('.site-menu a').forEach(a=>a.classList.toggle('active',a.dataset.shell==='formulas'));

  const activeGroupObj=groups.find(g=>g.key===activeArea);
  const printScope=activeGroupObj?pick(activeGroupObj.title):tx(`Sve oblasti (${grade}. razred)`,`Све области (${grade}. разред)`);
  const homeUrl=G?G.buildUrl('/index.html',{},grade):'/index.html';
  const eyebrowText=gradeMod?pick(gradeMod.eyebrow):tx('PODSETNIK ZA 5. RAZRED · SVE NA JEDNOM MESTU','ПОДСЕТНИК ЗА 5. РАЗРЕД · СВЕ НА ЈЕДНОМ МЕСТУ');
  const leadText=gradeMod?pick(gradeMod.lead):tx('Pregled najvažnijih formula, pravila i čestih zamki za sve oblasti matematike u 5. razredu — idealno za brzo ponavljanje pred kontrolni i pismeni zadatak ili štampu u PDF.','Преглед најважнијих формула, правила и честих замки за све области математике у 5. разреду — идеално за брзо понављање пред контролни и писмени задатак или штампу у PDF.');
  const searchPlaceholder=gradeMod?pick(gradeMod.searchPlaceholder):tx('Filtriraj formulu ili pojam (npr. NZS, recipročan, simetrala, razlomak)...','Филтрирај формулу или појам (нпр. НЗС, реципрочан, симетрала, разломак)...');

  const host=main.closest('.podsetnik-main');
  if(host)host.classList.toggle('is-compact',compactMode);

  main.innerHTML=`
    <div class="podsetnik-print-head">
      <strong>${tx('MatematikOS','МатематикОШ')} (${grade}.) — ${tx(`Podsetnik svih formula ${grade}. razreda`,`Подсетник свих формула ${grade}. разреда`)}</strong>
      <p>${tx('Oblast','Област')}: ${printScope} · ${tx('Ukupno formula','Укупно формула')}: ${shownCount}</p>
    </div>

    <nav class="breadcrumbs" aria-label="${tx('Putanja stranice','Путања странице')}">
      <a href="${homeUrl}">${tx('Početna','Почетна')}</a>
      <span>›</span>
      <strong>${tx('Podsetnik formula','Подсетник формула')}${grade!==5?` (${grade}. ${tx('razred','разред')})`:''}</strong>
    </nav>

    <section class="podsetnik-hero">
      <div class="podsetnik-hero-copy">
        <p class="eyebrow">${eyebrowText}</p>
        <h1>${tx('Podsetnik svih formula i pravila','Подсетник свих формула и правила')}</h1>
        <p>${leadText}</p>
        <div class="podsetnik-hero-stats">
          <span>📐 ${totalAll} ${tx('lekcija sa formulama','лекција са формулама')}</span>
          <span>📚 ${groups.length} ${tx(`oblasti ${grade}. razreda`,`области ${grade}. разреда`)}</span>
          <span>🖨️ ${tx('Spremno za A4 štampu','Спремно за А4 штампу')}</span>
        </div>
      </div>
      <div class="podsetnik-hero-actions">
        <button type="button" class="podsetnik-print-btn" data-podsetnik-print>🖨️ ${tx('Odštampaj podsetnik (PDF)','Одштампај подсетник (PDF)')}</button>
        <div class="podsetnik-mode-switch" role="group" aria-label="${tx('Način prikaza formula','Начин приказа формула')}">
          <button type="button" class="podsetnik-mode-btn ${!compactMode?'active':''}" data-podsetnik-mode="full">${tx('Detaljno','Детаљно')}</button>
          <button type="button" class="podsetnik-mode-btn ${compactMode?'active':''}" data-podsetnik-mode="compact">${tx('Samo formule','Само формуле')}</button>
        </div>
      </div>
    </section>

    <section class="podsetnik-controls" aria-label="${tx('Filteri i pretraga formula','Филтери и претрага формула')}">
      <div class="podsetnik-filter-row" role="tablist" aria-label="${tx('Izbor oblasti','Избор области')}">
        <button type="button" role="tab" aria-selected="${activeArea==='all'}" class="podsetnik-tab ${activeArea==='all'?'active':''}" data-podsetnik-area="all">${tx('Sve oblasti','Све области')} <small>(${totalAll})</small></button>
        ${groups.map(g=>`<button type="button" role="tab" aria-selected="${activeArea===g.key}" class="podsetnik-tab ${activeArea===g.key?'active':''}" data-podsetnik-area="${g.key}">${g.code} ${pick(g.title)} <small>(${g.lessons.length})</small></button>`).join('')}
      </div>
      <div class="podsetnik-search-row">
        <div class="podsetnik-search-box">
          <span aria-hidden="true">🔍</span>
          <input type="search" class="podsetnik-search-input" data-podsetnik-query value="${query.replace(/"/g,'&quot;')}" placeholder="${searchPlaceholder}" aria-label="${tx('Pretraži formule','Претражи формуле')}">
          ${query?`<button type="button" class="podsetnik-search-clear" data-podsetnik-clear aria-label="${tx('Obriši pretragu','Обриши претрагу')}">✕</button>`:''}
        </div>
        <span class="podsetnik-result-count">${tx('Prikazano','Приказано')}: <b>${shownCount}</b> / ${totalAll}</span>
      </div>
    </section>

    <div id="podsetnik-sections">
      ${renderSectionsHtml(filteredGroups,grade,gradeMod)}
    </div>
  `;

  bindControls(main,groups,totalAll,grade,gradeMod);
}

function renderSectionsHtml(filteredGroups,grade=5,gradeMod=null){
  const G=window.MatematikONGrades;
  if(!filteredGroups.length){
    const hint=gradeMod?pick(gradeMod.emptyHint):tx('Pokušaj sa drugim pojmom (npr. deljivost, skup, razlomak, ugao) ili izaberi „Sve oblasti”.','Покушај са другим појмом (нпр. дељивост, скуп, разломак, угао) или изабери „Све области”.');
    return `<div class="podsetnik-empty"><strong>${tx('Nema formula za zadatu pretragu','Нема формула за задату претрагу')}</strong><p>${hint}</p></div>`;
  }
  return filteredGroups.map(g=>{
    const areaHref=G?G.areaUrl(g.key,grade):`/oblast.html?oblast=${encodeURIComponent(g.key)}`;
    return `
    <section class="podsetnik-area-section" data-area="${g.key}">
      <div class="podsetnik-area-head">
        <div class="podsetnik-area-title">
          <span class="podsetnik-area-num">${g.code}</span>
          <div>
            <h2>${pick(g.title)}</h2>
            <p>${pick(g.intro)}</p>
          </div>
        </div>
        <a class="podsetnik-area-link" href="${areaHref}">${tx('Sve lekcije oblasti','Све лекције области')} →</a>
      </div>
      <div class="podsetnik-grid">
        ${g.lessons.map(l=>{
          const lessonHref=G?G.lessonUrl(l.id,grade):`/lekcija.html?id=${encodeURIComponent(l.id)}`;
          return `
          <article class="formula-card">
            <div class="formula-card-top">
              <div class="formula-card-title-wrap">
                <span class="formula-card-num">${g.code}.${l.num}${l.extended?' · '+tx('PROŠIRENO','ПРОШИРЕНО'):''}</span>
                <h3>${pick(l.title)}</h3>
              </div>
              <a class="formula-card-open" href="${lessonHref}">${tx('Lekcija','Лекција')} →</a>
            </div>
            <div class="formula-box">${fmt(pick(l.wb.formula),true)}</div>
            <p class="formula-idea">${fmt(pick(l.wb.keyIdea))}</p>
            <ul class="formula-facts">${(l.wb.keyFacts||[]).slice(0,2).map(f=>`<li>${fmt(pick(f))}</li>`).join('')}</ul>
            <p class="formula-remember"><b>✓ ${tx('Zapamti','Запамти')}:</b> ${fmt(pick(l.wb.remember))}</p>
            <p class="formula-pitfall"><b>⚠️ ${tx('Česta greška','Честа грешка')}:</b> ${fmt(pick(l.wb.pitfall))}</p>
          </article>
        `}).join('')}
      </div>
    </section>
  `}).join('');
}

function bindControls(main,groups,totalAll,grade=5,gradeMod=null){
  main.querySelector('[data-podsetnik-print]')?.addEventListener('click',()=>window.print());
  main.querySelectorAll('[data-podsetnik-mode]').forEach(btn=>btn.addEventListener('click',()=>{
    compactMode=btn.dataset.podsetnikMode==='compact';
    render();
  }));
  main.querySelectorAll('[data-podsetnik-area]').forEach(btn=>btn.addEventListener('click',()=>{
    activeArea=btn.dataset.podsetnikArea;
    render();
  }));
  const input=main.querySelector('[data-podsetnik-query]');
  const sectionsWrap=main.querySelector('#podsetnik-sections');
  const countEl=main.querySelector('.podsetnik-result-count');
  input?.addEventListener('input',()=>{
    query=input.value;
    const qNorm=norm(query);
    const fg=groups
      .filter(g=>activeArea==='all'||g.key===activeArea)
      .map(g=>Object.assign({},g,{lessons:g.lessons.filter(l=>matchesQuery(l,qNorm))}))
      .filter(g=>g.lessons.length>0);
    const shown=fg.reduce((s,g)=>s+g.lessons.length,0);
    if(sectionsWrap)sectionsWrap.innerHTML=renderSectionsHtml(fg,grade,gradeMod);
    if(countEl)countEl.innerHTML=`${tx('Prikazano','Приказано')}: <b>${shown}</b> / ${totalAll}`;
    const printMeta=main.querySelector('.podsetnik-print-head p');
    if(printMeta){
      const ag=groups.find(g=>g.key===activeArea);
      const scope=ag?pick(ag.title):tx(`Sve oblasti (${grade}. razred)`,`Све области (${grade}. разред)`);
      printMeta.textContent=`${tx('Oblast','Област')}: ${scope} · ${tx('Ukupno formula','Укупно формула')}: ${shown}`;
    }
    let clr=main.querySelector('[data-podsetnik-clear]');
    if(query&&!clr){
      clr=document.createElement('button');
      clr.type='button';
      clr.className='podsetnik-search-clear';
      clr.setAttribute('data-podsetnik-clear','');
      clr.setAttribute('aria-label',tx('Obriši pretragu','Обриши претрагу'));
      clr.textContent='✕';
      input.insertAdjacentElement('afterend',clr);
      clr.addEventListener('click',()=>{query='';render();document.querySelector('[data-podsetnik-query]')?.focus()});
    }else if(!query&&clr){
      clr.remove();
    }
  });
  main.querySelector('[data-podsetnik-clear]')?.addEventListener('click',()=>{
    query='';
    render();
    document.querySelector('[data-podsetnik-query]')?.focus();
  });
}

window.renderPodsetnik=render;
window.renderRouteText=render;
if(document.getElementById('podsetnik-root'))render();
window.MatematikONPodsetnik={render,getAllGroups,matchesQuery,norm};
})();
