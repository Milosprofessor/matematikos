(function(){
const L=(lat,cyrl)=>[lat,cyrl];
const G=window.MatematikONGrades;
const areas={
prirodni:{title:L('Prirodni brojevi','Природни бројеви'),intro:L('Deljenje sa ostatkom, jednačine, nejednačine i pridruživanje.','Дељење са остатком, једначине, неједначине и придруживање.'),items:[
['ostatak','vezbanje-ostatak',L('Deljenje sa ostatkom','Дељење са остатком')],['jednacine','vezbanje-jednacine',L('Jednačine i nejednačine','Једначине и неједначине')],['pridruzivanje','vezbanje-pridruzivanje',L('Pridruživanje','Придруживање')]]},
deljivost:{title:L('Deljivost','Дељивост'),intro:L('Pravila deljivosti, prosti brojevi, rastavljanje, NZD, NZS i Euklidov algoritam.','Правила дељивости, прости бројеви, растављање, НЗД, НЗС и Еуклидов алгоритам.'),items:[
['skupovi-ds','vezbanje-skupovi-ds',L('Skupovi delilaca i sadržalaca','Скупови делилаца и садржалаца')],['lekcija','vezbanje',L('Deljivost prirodnih brojeva','Дељивост природних бројева')],['kriterijumi-2-5-10','mini-kriterijumi-2-5-10',L('Deljivost sa 2, 5 i dekadnim jedinicama','Дељивост са 2, 5 и декадним јединицама')],['kriterijumi-4-25','mini-kriterijumi-4-25',L('Deljivost sa 4 i 25','Дељивост са 4 и 25')],['kriterijumi-3-9','mini-kriterijumi-3-9',L('Deljivost sa 3 i 9','Дељивост са 3 и 9')],['kriterijumi-pregled','mini-kriterijumi-pregled',L('Uslovi deljivosti — pregled','Услови дељивости — преглед')],['prosti','vezbanje-prosti',L('Prosti i složeni brojevi','Прости и сложени бројеви')],['sito','vezbanje-sito',L('Eratostenovo sito','Ератостеново сито')],['cinioci','vezbanje-cinioci',L('Rastavljanje na proste činioce','Растављање на просте чиниоце')],['nzd','vezbanje-nzd',L('Najveći zajednički delilac','Највећи заједнички делилац')],['euklid','vezbanje-euklid',L('Euklidov algoritam','Еуклидов алгоритам')],['nzs','vezbanje-nzs',L('Najmanji zajednički sadržalac','Најмањи заједнички садржалац')],['veza-nzd-nzs','mini-veza-nzd-nzs',L('Veza između NZD i NZS','Веза између НЗД и НЗС')],['zavrsni-test',null,L('Završni test — Prirodni brojevi i deljivost','Завршни тест — Природни бројеви и дељивост'),'test']]},
skupovi:{title:L('Skupovi','Скупови'),intro:L('Elementi, podskupovi, skupovne operacije i tekstualni zadaci.','Елементи, подскупови, скуповне операције и текстуални задаци.'),items:[
['skupovi','vezbanje-skupovi',L('Skup i elementi skupa','Скуп и елементи скупа')],['podskup','vezbanje-podskup',L('Podskup i jednakost skupova','Подскуп и једнакост скупова')],['unija-presek','vezbanje-unija-presek',L('Unija i presek skupova','Унија и пресек скупова')],['razlika-skupova','vezbanje-razlika-skupova',L('Razlika skupova i Venovi dijagrami','Разлика скупова и Венови дијаграми')],['primena-skupova','vezbanje-primena-skupova',L('Primena skupova','Примена скупова')],['test-skupovi',null,L('Završni test — Skupovi','Завршни тест — Скупови'),'test']]},
razlomci:{title:L('Razlomci','Разломци'),intro:L('Razlomci, decimalni zapisi i sve računske operacije — od osnova do složenijih izraza.','Разломци, децимални записи и све рачунске операције — од основа до сложенијих израза.'),items:[
['pojam-razlomka','vezbanje-pojam-razlomka',L('Pojam i delovi razlomka','Појам и делови разломка')],['vrste-razlomaka','vezbanje-vrste-razlomaka',L('Vrste razlomaka i mešoviti brojevi','Врсте разломака и мешовити бројеви')],['brojevna-poluprava','mini-brojevna-poluprava',L('Razlomci na brojevnoj polupravoj','Разломци на бројевној полуправој')],['prosirivanje-skracivanje','vezbanje-prosirivanje-skracivanje',L('Proširivanje i skraćivanje','Проширивање и скраћивање')],['uporedjivanje-razlomaka','vezbanje-uporedjivanje-razlomaka',L('Upoređivanje razlomaka','Упоређивање разломака')],['decimalni-zapis','vezbanje-decimalni-zapis',L('Decimalni zapis razlomka','Децимални запис разломка')],['zaokruzivanje-decimalnih','mini-zaokruzivanje-decimalnih',L('Zaokruživanje decimalnih brojeva','Заокруживање децималних бројева')],['sabiranje-razlomaka','vezbanje-sabiranje-razlomaka',L('Sabiranje razlomaka','Сабирање разломака')],['oduzimanje-razlomaka','vezbanje-oduzimanje-razlomaka',L('Oduzimanje razlomaka','Одузимање разломака')],['mnozenje-razlomaka','vezbanje-mnozenje-razlomaka',L('Množenje razlomaka','Множење разломака')],['deljenje-razlomaka','vezbanje-deljenje-razlomaka',L('Deljenje razlomaka','Дељење разломака')],['sabiranje-decimalnih','vezbanje-sabiranje-decimalnih',L('Sabiranje decimalnih brojeva','Сабирање децималних бројева')],['oduzimanje-decimalnih','vezbanje-oduzimanje-decimalnih',L('Oduzimanje decimalnih brojeva','Одузимање децималних бројева')],['mnozenje-decimalnih','vezbanje-mnozenje-decimalnih',L('Množenje decimalnih brojeva','Множење децималних бројева')],['deljenje-decimalnih','vezbanje-deljenje-decimalnih',L('Deljenje decimalnih brojeva','Дељење децималних бројева')],['izrazi-razlomci-decimalni','vezbanje-izrazi-razlomci-decimalni',L('Brojevni izrazi','Бројевни изрази')],['test-razlomci',null,L('Završni test — Razlomci','Завршни тест — Разломци'),'test']]},
geometrija:{title:L('Geometrija','Геометрија'),intro:L('Prave, uglovi, kružnice, simetrije, vektori, translacija, paralelogram i konstrukcije.','Праве, углови, кружнице, симетрије, вектори, транслација, паралелограм и конструкције.'),items:[
['osnovni-geometrijski-pojmovi','vezbanje-osnovni-geometrijski-pojmovi',L('Tačke i prave u ravni','Тачке и праве у равни')],['polozaj-pravih','vezbanje-polozaj-pravih',L('Odnos dve prave u ravni','Однос две праве у равни')],['duz-i-duzina','mini-duz-i-duzina',L('Duž i dužina duži','Дуж и дужина дужи')],['kruznica-i-krug','vezbanje-41',L('Kružnica i krug','Кружница и круг')],['prenos-racunanje-duzi','mini-prenos-racunanje-duzi',L('Prenošenje, sabiranje i oduzimanje duži','Преношење, сабирање и одузимање дужи')],['centralna-simetrija','vezbanje-48',L('Centralna simetrija','Централна симетрија')],['vektori','vezbanje-49',L('Vektori','Вектори')],['translacija','vezbanje-50',L('Translacija','Транслација')],['paralelogram','vezbanje-51',L('Paralelogram','Паралелограм')],['ugao-vrste-uglova','vezbanje-ugao-vrste-uglova',L('Ugao i vrste uglova','Угао и врсте углова')],['merenje-crtanje-uglova','vezbanje-38',L('Merenje i crtanje uglova','Мерење и цртање углова')],['racunanje-uglovima','vezbanje-39',L('Računanje sa uglovima','Рачунање са угловима')],['mnogougaona-linija-oblast','vezbanje-40',L('Mnogougaona linija i oblast','Многоугаона линија и област')],['polozaj-prave-i-kruznice','vezbanje-42',L('Položaj prave i kružnice','Положај праве и кружнице')],['osna-simetrija','vezbanje-43',L('Osna simetrija','Осна симетрија')],['simetrala-duzi','vezbanje-44',L('Simetrala duži','Симетрала дужи')],['simetrala-ugla','vezbanje-45',L('Simetrala ugla i konstrukcije','Симетрала угла и конструкције')],['mesovito-geometrija','vezbanje-46',L('Mešovito vežbanje','Мешовито вежбање'),'practice'],['test-geometrija',null,L('Završni test — Geometrija','Завршни тест — Геометрија'),'test']]}
};
const EXTENDED_LESSONS=new Set(['centralna-simetrija','vektori','translacija','paralelogram']);
const initial=['inicijalni-test',null,L('Inicijalni test','Иницијални тест'),'test'];
areas.testovi={title:L('Vežbanje i testovi','Вежбање и тестови'),intro:L('Svaki završni test sada ima pravi pismeni deo za rad u svesci (45 min · 100 poena · ocena 1\u20115) i brzi kviz, uz pripreme za sve pismene zadatke.','Сваки завршни тест сада има прави писмени део за рад у свесци (45 мин · 100 поена · оцена 1\u20115) и брзи квиз, уз припреме за све писмене задатке.'),items:[initial,['priprema-prvi-pismeni','mini-priprema-prvi-pismeni',L('Priprema i analiza prvog pismenog zadatka','Припрема и анализа првог писменог задатка'),'practice'],['priprema-drugi-pismeni','mini-priprema-drugi-pismeni',L('Priprema i analiza drugog pismenog zadatka','Припрема и анализа другог писменог задатка'),'practice'],['priprema-treci-pismeni','mini-priprema-treci-pismeni',L('Priprema i analiza trećeg pismenog zadatka','Припрема и анализа трећег писменог задатка'),'practice'],['priprema-cetvrti-pismeni','mini-priprema-cetvrti-pismeni',L('Priprema i analiza četvrtog pismenog zadatka','Припрема и анализа четвртог писменог задатка'),'practice'],['zavrsni-test',null,L('Završni test — Prirodni brojevi i deljivost','Завршни тест — Природни бројеви и дељивост'),'test'],['test-skupovi',null,L('Završni test — Skupovi','Завршни тест — Скупови'),'test'],['test-razlomci',null,L('Završni test — Razlomci','Завршни тест — Разломци'),'test'],['test-geometrija',null,L('Završni test — Geometrija','Завршни тест — Геометрија'),'test']]};
const allEntries=Object.entries(areas).flatMap(([area,data])=>data.items.map((item,index)=>({area,index,item,grade:5})));
window.MatematikONCatalog={areas,allEntries,initial};

const params=new URLSearchParams(location.search),page=document.body.dataset.page,main=document.querySelector('#page-main');
const grade=G?G.getActiveGrade():5;
function currentScript(){return window.getSiteScript?window.getSiteScript():'cyrl'}
function t(pair,script=currentScript()){return Array.isArray(pair)?pair[script==='latn'?0:1]:String(pair||'')}
function tx(lat,cyrl,script=currentScript()){return script==='latn'?lat:cyrl}
function areaUrl(area,g=grade){return G?G.areaUrl(area,g):`/oblast.html?oblast=${encodeURIComponent(area)}`}
function lessonUrl(id,g=grade){return G?G.lessonUrl(id,g):`/lekcija.html?id=${encodeURIComponent(id)}`}
function homeUrl(g=grade){return g===5?'/index.html':(G?G.buildUrl('/index.html',{},g):'/index.html')}

function activeHeader(area){
  document.querySelectorAll('.site-menu a').forEach(a=>a.classList.remove('active'));
  if(grade===5){
    const key={prirodni:'natural',deljivost:'divisibility',skupovi:'sets',razlomci:'fractions',geometrija:'geometry',testovi:'tests'}[area];
    if(key)document.querySelector(`.site-menu [data-shell="${key}"]`)?.classList.add('active');
  }else{
    document.querySelector(`.site-menu [data-area-nav="${area}"]`)?.classList.add('active');
  }
}

async function ensureGradeAreaLoaded(g,areaKey){
  if(g===5||!G)return null;
  const cat=G.getCatalogFor(g);
  const areaObj=cat?.areas?.[areaKey];
  if(areaObj?.script&&!areaObj.loaded){
    if(window.MatematikONWorkbookHelpers===undefined){
      try{await G.loadModuleScript('/workbook-helpers.js?v=20261223b')}catch(e){}
    }
    try{await G.loadModuleScript(areaObj.script)}catch(e){}
  }
  if(areaObj?.practiceScript&&!window.MatematikONPracticeAreas?.[areaKey]){
    try{await G.loadModuleScript(areaObj.practiceScript)}catch(e){}
  }
  return cat;
}

function renderComingSoonArea(g,areaKey,data){
  activeHeader(areaKey);
  const planned=(data?.plannedLessons||[]).map((item,i)=>`<div class="lesson-card soon-lesson"><span>${String(i+1).padStart(2,'0')}</span><div><small>${tx('PLANIRANA LEKCIJA','ПЛАНИРАНА ЛЕКЦИЈА')}</small><h2 data-planned="${i}"></h2></div><b>⏳</b></div>`).join('');
  main.innerHTML=`<section class="area-overview"><div class="wrap"><nav class="breadcrumbs"><a href="${homeUrl(g)}" data-route="home">Почетна</a><span>›</span><strong data-route="area"></strong></nav><div class="area-overview-head"><p class="eyebrow" data-route="eyebrow"></p><h1 data-route="title"></h1><p data-route="intro"></p></div><div class="grade-soon-banner"><strong data-route="soonTitle"></strong><p data-route="soonText"></p><div class="grade-soon-actions"><a class="cta" href="${homeUrl(g)}" data-route="backGrade"></a><a class="cta-secondary" href="/index.html?razred=5" data-route="goFive"></a></div></div><div class="lesson-card-grid">${planned}</div></div></section>`;
  window.renderRouteText=function(script){
    activeHeader(areaKey);
    document.querySelector('[data-route="home"]').textContent=tx('Početna','Почетна',script);
    document.querySelector('[data-route="eyebrow"]').textContent=tx(`MATEMATIKA ZA ${g}. RAZRED · FAZA ${data?.phase||1}`,`МАТЕМАТИКА ЗА ${g}. РАЗРЕД · ФАЗА ${data?.phase||1}`,script);
    document.querySelector('[data-route="area"]').textContent=t(data.title,script);
    document.querySelector('[data-route="title"]').textContent=t(data.title,script);
    document.querySelector('[data-route="intro"]').textContent=t(data.intro,script);
    document.querySelector('[data-route="soonTitle"]').textContent=tx('Ova oblast je u aktivnoj izradi','Ова област је у активној изради',script);
    document.querySelector('[data-route="soonText"]').textContent=tx('Ispod je tačan raspored lekcija koje pripremamo — sa PowerPoint studijom, Radom u svesci, interaktivnom laboratorijom i Pametnim vežbanjem na 3 nivoa.','Испод је тачан распоред лекција које припремамо — са PowerPoint студиом, Радом у свесци, интерактивном лабораторијом и Паметним вежбањем на 3 нивоа.',script);
    document.querySelector('[data-route="backGrade"]').textContent=tx(`← Nazad na ${g}. razred`,`← Назад на ${g}. разред`,script);
    const goAlt=document.querySelector('[data-route="goFive"]');
    if(g===7){
      goAlt.setAttribute('href',G.areaUrl('realni-brojevi',7));
      goAlt.textContent=tx('Otvori aktivne oblasti 7. razreda →','Отвори активне области 7. разреда →',script);
    }else if(g===8){
      goAlt.setAttribute('href',G.areaUrl('slicnost',8));
      goAlt.textContent=tx('Otvori aktivne oblasti 8. razreda →','Отвори активне области 8. разреда →',script);
    }else{
      goAlt.textContent=tx('Otvori 5. razred →','Отвори 5. разред →',script);
    }
    document.querySelectorAll('[data-planned]').forEach(el=>{
      const item=data.plannedLessons[+el.dataset.planned];
      el.textContent=t(item,script);
      const sm=el.parentElement.querySelector('small');
      if(sm)sm.textContent=tx('PLANIRANA LEKCIJA','ПЛАНИРАНА ЛЕКЦИЈА',script);
    });
    document.title=`${t(data.title,script)} (${g}. ${tx('razred','разред',script)}) — ${tx('MatematikOS','МатематикОШ',script)}`;
  };
  window.renderRouteText(currentScript());
}

async function overview(area){
  if(grade!==5&&G){
    const cat=G.getCatalogFor(grade);
    if(!cat){location.replace(homeUrl(grade));return}
    const actualArea=area in cat.areas?area:(cat.areaOrder?.[0]||'celi-brojevi');
    await ensureGradeAreaLoaded(grade,actualArea);
    const data=cat.areas[actualArea];
    if(!data||data.status!=='ready'||!data.items?.length){
      renderComingSoonArea(grade,actualArea,data||{title:L(`${grade}. razred`,`${grade}. разред`),intro:L('U pripremi.','У припреми.'),plannedLessons:[]});
      return;
    }
    activeHeader(actualArea);
    main.innerHTML=`<section class="area-overview"><div class="wrap"><nav class="breadcrumbs"><a href="${homeUrl(grade)}" data-route="home">Почетна</a><span>›</span><strong data-route="area"></strong></nav><div class="area-overview-head"><p class="eyebrow" data-route="eyebrow"></p><h1 data-route="title"></h1><p data-route="intro"></p></div><div data-progress-area></div><div data-smart-practice-area></div><div class="lesson-card-grid">${data.items.map((x,i)=>`<a class="lesson-card ${x[3]||''}" data-lesson-id="${x[0]}" href="${lessonUrl(x[0],grade)}"><span>${x[3]==='test'?'★':x[3]==='practice'?'✓':String(i+1).padStart(2,'0')}</span><div><small>${x[3]==='test'?'ТЕСТ':x[3]==='practice'?'ВЕЖБАЊЕ':'ЛЕКЦИЈА'}</small><h2 data-item="${i}"></h2><em class="completion-badge" hidden></em></div><b>→</b></a>`).join('')}</div></div></section>`;
    window.renderRouteText=function(script){
      activeHeader(actualArea);
      document.querySelector('[data-route="home"]').textContent=tx('Početna','Почетна',script);
      document.querySelector('[data-route="eyebrow"]').textContent=tx(`MATEMATIKA ZA ${grade}. RAZRED`,`МАТЕМАТИКА ЗА ${grade}. РАЗРЕД`,script);
      document.querySelector('[data-route="area"]').textContent=t(data.title,script);
      document.querySelector('[data-route="title"]').textContent=t(data.title,script);
      document.querySelector('[data-route="intro"]').textContent=t(data.intro,script);
      document.querySelectorAll('[data-item]').forEach(el=>{const item=data.items[+el.dataset.item];el.textContent=t(item[2],script);const small=el.parentElement.querySelector('small');if(small){if(item[3]==='test')small.textContent=tx('TEST','ТЕСТ',script);else if(item[3]==='practice')small.textContent=tx('VEŽBANJE','ВЕЖБАЊЕ',script);else small.textContent=tx('LEKCIJA','ЛЕКЦИЈА',script)}});
      document.title=`${t(data.title,script)} — ${tx('MatematikOS','МатематикОШ',script)}`;
      window.MatematikONProgress?.enhanceArea(actualArea,data);
      window.MatematikONSmartPractice?.enhanceArea(actualArea);
    };
    window.renderRouteText(currentScript());
    return;
  }

  const actualArea=area in areas?area:'geometrija',data=areas[actualArea];activeHeader(actualArea);main.innerHTML=`<section class="area-overview"><div class="wrap"><nav class="breadcrumbs"><a href="/" data-route="home">Почетна</a><span>›</span><strong data-route="area"></strong></nav><div class="area-overview-head"><p class="eyebrow" data-route="eyebrow">МАТЕМАТИКА ЗА 5. РАЗРЕД</p><h1 data-route="title"></h1><p data-route="intro"></p></div><div data-progress-area></div><div data-smart-practice-area></div><div class="lesson-card-grid">${data.items.map((x,i)=>`<a class="lesson-card ${x[3]||''}${EXTENDED_LESSONS.has(x[0])?' extended-topic':''}" data-lesson-id="${x[0]}" href="${lessonUrl(x[0],5)}"><span>${x[3]==='test'?'★':x[3]==='practice'?'✓':String(i+1).padStart(2,'0')}</span><div><small>${x[3]==='test'?'ТЕСТ':x[3]==='practice'?'ВЕЖБАЊЕ':'ЛЕКЦИЈА'}</small>${EXTENDED_LESSONS.has(x[0])?'<em class="extended-badge" data-extended-badge>ПРОШИРЕНО</em>':''}<h2 data-item="${i}"></h2><em class="completion-badge" hidden></em></div><b>→</b></a>`).join('')}</div></div></section>`;window.renderRouteText=function(script){document.querySelector('[data-route="home"]').textContent=script==='latn'?'Početna':'Почетна';document.querySelector('[data-route="eyebrow"]').textContent=script==='latn'?'MATEMATIKA ZA 5. RAZRED':'МАТЕМАТИКА ЗА 5. РАЗРЕД';document.querySelector('[data-route="area"]').textContent=t(data.title,script);document.querySelector('[data-route="title"]').textContent=t(data.title,script);document.querySelector('[data-route="intro"]').textContent=t(data.intro,script);document.querySelectorAll('[data-extended-badge]').forEach(el=>el.textContent=script==='latn'?'PROŠIRENO GRADIVO':'ПРОШИРЕНО ГРАДИВО');document.querySelectorAll('[data-item]').forEach(el=>{const item=data.items[+el.dataset.item];el.textContent=t(item[2],script);const small=el.parentElement.querySelector('small');if(small){if(item[3]==='test')small.textContent=script==='latn'?'TEST':'ТЕСТ';else if(item[3]==='practice')small.textContent=script==='latn'?'VEŽBANJE':'ВЕЖБАЊЕ';else small.textContent=script==='latn'?'LEKCIJA':'ЛЕКЦИЈА'}});document.title=`${t(data.title,script)} — ${tx('MatematikOS','МатематикОШ',script)}`;window.MatematikONProgress?.enhanceArea(actualArea,data);window.MatematikONSmartPractice?.enhanceArea(actualArea)};window.renderRouteText(currentScript())
}

async function loadScript(src){const isApp=src.startsWith('/app.js')||src.includes('/app.js?');if(isApp&&!window.MatematikONGeometryNewLoaded)await loadScript('/geometry-new-lessons.js');return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=()=>{if(!isApp){resolve();return}const term=document.createElement('script');term.src='/term-lessons.js?v=20261216h';term.onload=()=>{const extra=document.createElement('script');extra.src='/september-lessons.js';extra.onload=resolve;extra.onerror=reject;document.body.appendChild(extra)};term.onerror=reject;document.body.appendChild(term)};s.onerror=reject;document.body.appendChild(s)})}

function navMarkup(entry,catalogObj=areas,g=grade){
  const data=catalogObj[entry.area],prev=data?.items?.[entry.index-1],next=data?.items?.[entry.index+1];
  return `<nav class="lesson-nav" aria-label="Навигација кроз лекције"><a class="${prev?'':'disabled'}" ${prev?`href="${lessonUrl(prev[0],g)}"`:''} data-ln="prev">← Претходна лекција</a><a class="lesson-overview-link" href="${areaUrl(entry.area,g)}"><span data-ln="area"></span><small data-ln="overview">Преглед лекција</small></a><a class="${next?'':'disabled'}" ${next?`href="${lessonUrl(next[0],g)}"`:''} data-ln="next">Следећа лекција →</a></nav>`;
}

function renderModularLessonMarkup(entry,lessonData,script){
  const isTest=entry.item[3]==='test';
  const cat=G?.getCatalogFor(grade);
  const areaObj=cat?.areas?.[entry.area];
  const areaLbl=areaObj?t(areaObj.title,script):'';
  const sub=lessonData?.tagline?t(lessonData.tagline,script):(isTest?tx('Pravi školski pismeni test u dve grupe (Grupa A i Grupa B · 100 poena · A4 štampa).','Прави школски писмени тест у две групе (Група А и Група Б · 100 поена · А4 штампа).'):tx('Prođi kroz opširnu prezentaciju korak po korak, istraži laboratoriju i provežbaj u svesci.','Прођи кроз опширну презентацију корак по корак, истражи лабораторију и провежбај у свесци.'));
  return `<section class="lesson modular-lesson-head" id="${entry.item[0]}"><div class="wrap"><p class="eyebrow">${tx(`${grade}. RAZRED · ${areaLbl.toUpperCase()}`,`${grade}. РАЗРЕД · ${areaLbl.toUpperCase()}`,script)}</p><h1>${t(entry.item[2],script)}</h1><p class="lead">${sub}</p></div></section>`;
}

async function renderModularLesson(id){
  const cat=G?.getCatalogFor(grade);
  if(!cat){location.replace(homeUrl(grade));return}
  if(cat.labsScript&&!cat._labsLoaded){
    try{await G.loadModuleScript(cat.labsScript);cat._labsLoaded=true}catch(e){}
  }
  if(cat.examsScript&&!window.MatematikONWrittenExams?.[id]){
    try{await G.loadModuleScript(cat.examsScript)}catch(e){}
  }
  let entry=cat.allEntries.find(x=>x.item[0]===id);
  if(!entry){
    for(const key of Object.keys(cat.areas)){
      if(cat.areas[key].script&&!cat.areas[key].loaded){
        try{await G.loadModuleScript(cat.areas[key].script)}catch(e){}
        entry=cat.allEntries.find(x=>x.item[0]===id);
        if(entry)break;
      }
    }
    if(!entry)entry=cat.allEntries.find(x=>x.item[0]===id);
  }
  if(!entry){location.replace(homeUrl(grade));return}
  if(entry.area&&cat.areas[entry.area]?.script&&!cat.areas[entry.area].loaded){
    try{await G.loadModuleScript(cat.areas[entry.area].script)}catch(e){}
  }
  activeHeader(entry.area);
  main.innerHTML='<div id="source-stage" class="source-stage"></div>';
  const stage=document.querySelector('#source-stage');
  const lessonData=cat.lessonsData?.[id];
  const nav=navMarkup(entry,cat.areas,grade);

  function paint(script){
    activeHeader(entry.area);
    stage.innerHTML=nav+renderModularLessonMarkup(entry,lessonData,script)+nav;
    document.querySelectorAll('.lesson-nav').forEach(el=>el.setAttribute('aria-label',tx('Navigacija kroz lekcije','Навигација кроз лекције',script)));
    document.querySelectorAll('[data-ln="prev"]').forEach(el=>el.textContent=tx('← Prethodna lekcija','← Претходна лекција',script));
    document.querySelectorAll('[data-ln="next"]').forEach(el=>el.textContent=tx('Sledeća lekcija →','Следећа лекција →',script));
    document.querySelectorAll('[data-ln="area"]').forEach(el=>el.textContent=t(cat.areas[entry.area].title,script));
    document.querySelectorAll('[data-ln="overview"]').forEach(el=>el.textContent=tx('Pregled lekcija','Преглед лекција',script));
    document.title=`${t(entry.item[2],script)} — ${tx('MatematikOS','МатематикОШ',script)}`;
    window.MatematikONLessonStudio?.mount(entry,stage);
    window.MatematikONProgress?.refreshLesson?.();
  }

  window.renderRouteText=function(script){paint(script)};
  paint(currentScript());
  window.MatematikONProgress?.bindLessonPage?.(entry);
  if(!location.hash)window.scrollTo(0,0);
}

async function lesson(id){
  if(grade!==5){
    await renderModularLesson(id);
    return;
  }
  let entry=allEntries.find(x=>x.item[0]===id);if(id==='inicijalni-test')entry={area:null,index:0,item:initial,grade:5};if(!entry){location.replace('/');return}if(entry.area)activeHeader(entry.area);main.innerHTML='<div id="source-stage" class="source-stage preparing"></div>';const stage=document.querySelector('#source-stage');try{const response=await fetch('/content.html?v=20261216h');if(!response.ok)throw new Error('content');const html=await response.text(),doc=new DOMParser().parseFromString(html,'text/html');stage.innerHTML=doc.querySelector('main').innerHTML;[...stage.children].forEach(el=>el.classList.add('route-hidden'));await loadScript('/geometry-more.js?v=20261216f');await loadScript('/app.js?v=20261216h');const show=[];const lessonEl=stage.querySelector(`#${CSS.escape(entry.item[0])}`);if(lessonEl)show.push(lessonEl);if(entry.item[1]){const quizEl=stage.querySelector(`#${CSS.escape(entry.item[1])}`);if(quizEl)show.push(quizEl)}show.forEach(el=>{el.classList.remove('route-hidden');let p=el.parentElement;while(p&&p!==stage){p.classList.remove('route-hidden');p=p.parentElement}});stage.querySelectorAll('#geometry-more-root>section').forEach(el=>{if(!show.includes(el))el.classList.add('route-hidden')});const nav=entry.area?navMarkup(entry,areas,5):`<nav class="lesson-nav single"><a href="/" data-ln="home">← Почетна</a></nav>`;stage.insertAdjacentHTML('afterbegin',nav);stage.insertAdjacentHTML('beforeend',nav);stage.classList.remove('preparing');window.renderRouteText=function(script){const title=t(entry.item[2],script);document.querySelectorAll('.lesson-nav').forEach(el=>el.setAttribute('aria-label',script==='latn'?'Navigacija kroz lekcije':'Навигација кроз лекције'));document.querySelectorAll('[data-ln="prev"]').forEach(el=>el.textContent=script==='latn'?'← Prethodna lekcija':'← Претходна лекција');document.querySelectorAll('[data-ln="next"]').forEach(el=>el.textContent=script==='latn'?'Sledeća lekcija →':'Следећа лекција →');document.querySelectorAll('[data-ln="area"]').forEach(el=>el.textContent=entry.area?t(areas[entry.area].title,script):'');document.querySelectorAll('[data-ln="overview"]').forEach(el=>el.textContent=script==='latn'?'Pregled lekcija':'Преглед лекција');document.querySelectorAll('[data-ln="home"]').forEach(el=>el.textContent=script==='latn'?'← Početna':'← Почетна');document.title=`${title} — ${tx('MatematikOS','МатематикОШ',script)}`;window.MatematikONProgress?.refreshLesson();window.MatematikONLessonStudio?.render()};window.MatematikONLessonStudio?.mount(entry,stage);window.renderRouteText(currentScript());if(window.renderSiteShell)window.renderSiteShell();window.MatematikONProgress?.bindLessonPage(entry);if(!location.hash)window.scrollTo(0,0)}catch(error){const s=currentScript();main.innerHTML=`<section class="load-error wrap"><h1>${s==='latn'?'Sadržaj trenutno nije dostupan':'Садржај тренутно није доступан'}</h1><p>${s==='latn'?'Vrati se na početnu stranu i pokušaj ponovo.':'Врати се на почетну страну и покушај поново.'}</p><a class="cta" href="/">${s==='latn'?'Početna':'Почетна'}</a></section>`}
}
if(page==='home'){window.renderRouteText=()=>window.MatematikONProgress?.enhanceHome();window.MatematikONProgress?.enhanceHome()}else if(page==='area')overview(params.get('oblast'));else if(page==='lesson')lesson(params.get('id'));
})();
