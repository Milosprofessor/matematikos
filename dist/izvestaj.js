(function(){
const KEYS_BY_GRADE={
  5:{
    learning:'matematikon-learning-v1',
    notebook:'matematikon-notebook-v1',
    exams:'matematikon-exams-v1',
    olympiad:'matematikon-olympiad-v1',
    mistakes:'matematikon-mistakes-v1',
    student:'matematikon-student-name'
  },
  6:{
    learning:'matematikon-g6-learning-v1',
    notebook:'matematikon-g6-notebook-v1',
    exams:'matematikon-g6-exams-v1',
    olympiad:'matematikon-g6-olympiad-v1',
    mistakes:'matematikon-g6-mistakes-v1',
    student:'matematikon-student-name'
  },
  7:{
    learning:'matematikon-g7-learning-v1',
    notebook:'matematikon-g7-notebook-v1',
    exams:'matematikon-g7-exams-v1',
    olympiad:'matematikon-g7-olympiad-v1',
    mistakes:'matematikon-g7-mistakes-v1',
    student:'matematikon-student-name'
  },
  8:{
    learning:'matematikon-g8-learning-v1',
    notebook:'matematikon-g8-notebook-v1',
    exams:'matematikon-g8-exams-v1',
    olympiad:'matematikon-g8-olympiad-v1',
    mistakes:'matematikon-g8-mistakes-v1',
    student:'matematikon-student-name'
  }
};

const ALL_BACKUP_KEYS=Array.from(new Set([
  ...Object.values(KEYS_BY_GRADE[5]),
  ...Object.values(KEYS_BY_GRADE[6]),
  ...Object.values(KEYS_BY_GRADE[7]),
  ...Object.values(KEYS_BY_GRADE[8])
]));

const EXAM_LIST_BY_GRADE={
  5:[
    {id:'inicijalni-test',title:['Inicijalni test','Иницијални тест']},
    {id:'zavrsni-test',title:['Završni test — Prirodni i deljivost','Завршни тест — Природни и дељивост']},
    {id:'test-skupovi',title:['Završni test — Skupovi','Завршни тест — Скупови']},
    {id:'test-razlomci',title:['Završni test — Razlomci','Завршни тест — Разломци']},
    {id:'test-geometrija',title:['Završni test — Geometrija','Завршни тест — Геометрија']}
  ],
  6:[
    {id:'g6-inicijalni-test',title:['Inicijalni test (6. razred)','Иницијални тест (6. разред)']},
    {id:'g6-test-celi',title:['Završni test — Celi brojevi','Завршни тест — Цели бројеви']},
    {id:'g6-test-trougao',title:['Završni test — Trougao','Завршни тест — Троугао']},
    {id:'g6-test-racionalni',title:['Završni test — Racionalni brojevi','Завршни тест — Рационални бројеви']},
    {id:'g6-test-cetvorougao',title:['Završni test — Četvorougao i preslikavanja','Завршни тест — Четвороугао и пресликавања']},
    {id:'g6-test-povrsina',title:['Završni test — Površina trougla i četvorouglova','Завршни тест — Површина троугла и четвороуглова']},
    {id:'g6-test-proporcionalnost',title:['Završni test — Koordinate, proporcionalnost i procenti','Завршни тест — Координате, пропорционалност и проценти']}
  ],
  7:[
    {id:'g7-inicijalni-test',title:['Inicijalni test (7. razred)','Иницијални тест (7. разред)']},
    {id:'g7-test-realni',title:['Završni test — Realni brojevi i kvadratni koren','Завршни тест — Реални бројеви и квадратни корен']},
    {id:'g7-test-pitagora',title:['Završni test — Pitagorina teorema','Завршни тест — Питагорина теорема']},
    {id:'g7-test-stepeni',title:['Završni test — Stepeni i standardni zapis','Завршни тест — Степени и стандардни запис']},
    {id:'g7-test-mnogougao',title:['Završni test — Mnogougao','Завршни тест — Многоугао']},
    {id:'g7-test-polinomi',title:['Završni test — Polinomi','Завршни тест — Полиноми']},
    {id:'g7-test-krug-podaci',title:['Završni test — Krug, rotacija i obrada podataka','Завршни тест — Круг, ротација и обрада података']}
  ],
  8:[
    {id:'g8-inicijalni-test',title:['Inicijalni test (8. razred)','Иницијални тест (8. разред)']},
    {id:'g8-test-slicnost',title:['Završni test — Sličnost i Talesova teorema','Завршни тест — Сличност и Талесова теорема']},
    {id:'g8-test-linearne',title:['Završni test — Linearne jednačine i funkcija','Завршни тест — Линеарне једначине и функција']},
    {id:'g8-test-sistemi',title:['Završni test — Sistemi linearnih jednačina','Завршни тест — Системи линеарних једначина']},
    {id:'g8-test-prizma-piramida',title:['Završni test — Prizma i piramida','Завршни тест — Призма и пирамида']},
    {id:'g8-test-obrtna-tela',title:['Završni test — Obrtna tela','Завршни тест — Обртна тела']},
    {id:'g8-probni-mala-matura',title:['Probni završni ispit — Mala matura','Пробни завршни испит — Мала матура']}
  ]
};

const G8_LESSON_IDS={
  'slicnost':['g8-proporcionalnost-duzi','g8-talesova-teorema','g8-slicnost-trouglova','g8-euklidove-teoreme','g8-obim-povrsina-slicnih','g8-primena-slicnosti'],
  'linearne-funkcije':['g8-linearne-jednacine','g8-linearne-nejednacine','g8-tekstualni-zadaci-jednacine','g8-pojam-funkcije','g8-linearna-funkcija','g8-grafik-nula-znak','g8-tok-paralelne-prave','g8-primena-linearne-funkcije'],
  'sistemi':['g8-jednacina-dve-nepoznate','g8-metoda-zamene','g8-metoda-suprotnih','g8-slozeni-sistemi','g8-diskusija-sistema','g8-primena-sistema'],
  'prizma-piramida':['g8-tacka-prava-ravan','g8-kocka-kvadar','g8-prava-prizma','g8-pravilna-prizma','g8-piramida-elementi','g8-cetvorostrana-piramida','g8-trostrana-sestostrana-piramida','g8-slozeni-prizma-piramida'],
  'obrtna-tela':['g8-valjak','g8-valjak-presek','g8-kupa','g8-kupa-presek','g8-lopta','g8-slozena-obrtna'],
  'mala-matura':['g8-mm-brojevi','g8-mm-algebra','g8-mm-planimetrija','g8-mm-stereometrija','g8-mm-podaci','g8-mm-strategija']
};

const G7_LESSON_IDS={
  'realni-brojevi':['g7-kvadrat-broja','g7-kvadratni-koren','g7-iracionalni-realni','g7-priblizne-vrednosti','g7-mnozenje-deljenje-korena','g7-delimicno-korenovanje','g7-racionalisanje-izrazi','g7-jednacine-koren'],
  'pitagora':['g7-pitagora-dokaz','g7-pitagora-racunanje','g7-obrnuta-konstrukcija','g7-pitagora-pravougaonik-kvadrat','g7-pitagora-trougao','g7-pitagora-romb','g7-pitagora-trapez','g7-pitagora-koordinate'],
  'stepeni':['g7-stepen-prirodni','g7-mnozenje-deljenje-stepena','g7-stepenovanje-stepena','g7-stepen-celi','g7-standardni-zapis','g7-izrazi-stepeni'],
  'mnogougao':['g7-mnogougao-dijagonale','g7-mnogougao-uglovi','g7-pravilni-mnogougao','g7-kruznice-mnogougla','g7-konstrukcija-mnogougla','g7-povrsina-mnogougla'],
  'polinomi':['g7-algebarski-izrazi','g7-monomi','g7-polinomi-sabiranje','g7-polinomi-mnozenje','g7-kvadrat-binoma','g7-razlika-kvadrata','g7-rastavljanje-izvlacenje','g7-rastavljanje-formule'],
  'krug-podaci':['g7-krug-tangenta','g7-centralni-periferijski','g7-obim-kruga-luk','g7-povrsina-kruga','g7-isecak-prsten','g7-rotacija','g7-prosek-medijana-mod','g7-tabele-frekvencija']
};

const G6_LESSON_IDS={
  'celi-brojevi':['g6-skup-celih','g6-suprotni-apsolutna','g6-uporedjivanje-celih','g6-sabiranje-celih','g6-oduzimanje-celih','g6-zagrade-celi','g6-mnozenje-celih','g6-deljenje-celih','g6-izrazi-celi','g6-jednacine-celi'],
  'trougao':['g6-pojam-vrste-trougla','g6-zbir-uglova-trougla','g6-spoljasnji-uglovi-trougla','g6-uglovi-transverzala','g6-odnos-stranica-nejednakost','g6-podudarnost-trouglova','g6-znacajne-tacke-trougla','g6-konstrukcije-trouglova'],
  'racionalni-brojevi':['g6-skup-racionalnih','g6-suprotni-apsolutna-q','g6-ekvivalentni-decimalni','g6-uporedjivanje-q','g6-sabiranje-oduzimanje-q','g6-mnozenje-q','g6-deljenje-q','g6-izrazi-q','g6-jednacine-q','g6-nejednacine-q'],
  'cetvorougao':['g6-cetvorougao-uglovi','g6-paralelogram-osobine','g6-pravougaonik-romb-kvadrat','g6-trapez-srednja-linija','g6-deltoid','g6-osna-centralna-simetrija','g6-vektori-translacija','g6-konstrukcije-cetvorouglova'],
  'povrsina':['g6-merenje-povrsine-jedinice','g6-povrsina-pravougaonika-paralelograma','g6-povrsina-trougla','g6-povrsina-trapeza','g6-povrsina-romba-deltoida','g6-povrsina-slozenih-figura'],
  'proporcionalnost':['g6-koordinatni-sistem','g6-razmera-proporcija','g6-direktna-proporcionalnost','g6-obrnuta-proporcionalnost','g6-procenti-primena','g6-tabele-dijagrami-podaci']
};

const PREP_IDS_BY_GRADE={
  5:['priprema-prvi-pismeni','priprema-drugi-pismeni','priprema-treci-pismeni','priprema-cetvrti-pismeni'],
  6:['g6-priprema-pismeni-1','g6-priprema-pismeni-2','g6-priprema-pismeni-3','g6-priprema-pismeni-4'],
  7:['g7-priprema-pismeni-1','g7-priprema-pismeni-2','g7-priprema-pismeni-3','g7-priprema-pismeni-4'],
  8:['g8-priprema-pismeni-1','g8-priprema-pismeni-2','g8-priprema-pismeni-3','g8-priprema-pismeni-4']
};

const EXAM_POINTS=[12,14,16,18,20,20];
const AREAS_BY_GRADE={
  5:['prirodni','deljivost','skupovi','razlomci','geometrija'],
  6:['celi-brojevi','trougao','racionalni-brojevi','cetvorougao','povrsina','proporcionalnost'],
  7:['realni-brojevi','pitagora','stepeni','mnogougao','polinomi','krug-podaci'],
  8:['slicnost','linearne-funkcije','sistemi','prizma-piramida','obrtna-tela','mala-matura']
};
let statusBanner=null;

function script(){return window.getSiteScript&&window.getSiteScript()==='latn'?'latn':'cyrl'}
function tx(l,c){return script()==='latn'?l:c}
function pick(p){return Array.isArray(p)?p[script()==='latn'?0:1]:(p||'')}
function escHtml(str){return String(str||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function readJson(key,fallback){try{const v=JSON.parse(localStorage.getItem(key));return v&&typeof v==='object'?v:fallback}catch(e){return fallback}}

function summarizeExamMap(m){
  m=m||{};
  let earned=0,graded=0;
  EXAM_POINTS.forEach((pts,i)=>{
    const v=m[String(i)];
    if(v==='full'){earned+=pts;graded++}
    else if(v==='half'){earned+=Math.round(pts/2);graded++}
    else if(v==='zero'){graded++}
  });
  const grade=earned>=85?5:earned>=70?4:earned>=55?3:earned>=40?2:1;
  return {earned,graded,total:EXAM_POINTS.length,complete:graded===EXAM_POINTS.length,grade};
}

function pluralMistakes(n){
  const m10=n%10,m100=n%100;
  if(m10===1&&m100!==11)return tx('greška','грешка');
  if(m10>=2&&m10<=4&&(m100<12||m100>14))return tx('greške','грешке');
  return tx('grešaka','грешака');
}
function formatExamCell(sum){
  if(!sum.graded)return `<span class="report-grade none">${tx('Nije rađeno','Није рађено')}</span>`;
  if(!sum.complete)return `<span class="report-grade mid">${tx('U toku','У току')}: ${sum.graded}/6 (${sum.earned}${tx('p','п')})</span>`;
  const cls=sum.grade>=4?'':sum.grade>=2?'mid':'low';
  return `<span class="report-grade ${cls}">${tx('Ocena','Оцена')} ${sum.grade} · ${sum.earned}/100</span>`;
}

function collectReportData(grade=5){
  const g=KEYS_BY_GRADE[grade]?grade:5;
  const KEYS=KEYS_BY_GRADE[g];
  const learning=readJson(KEYS.learning,{version:1,completed:{},tests:{},practice:{areas:{}}});
  const notebook=readJson(KEYS.notebook,{done:{}});
  const exams=readJson(KEYS.exams,{scores:{}});
  const olympiad=readJson(KEYS.olympiad,{done:{}});
  const mistakesRaw=readJson(KEYS.mistakes,[]);
  const mistakes=Array.isArray(mistakesRaw)?mistakesRaw:[];
  let studentName='';
  try{studentName=localStorage.getItem(KEYS.student)||''}catch(e){}
  const cat=g===5?window.MatematikONCatalog:(window.MatematikONGrades?.getCatalogFor(g)||window.MatematikONG6Catalog);
  const AREAS=AREAS_BY_GRADE[g];
  const EXAM_LIST=EXAM_LIST_BY_GRADE[g];

  let totalLessons=0,doneLessons=0,totalNbTasks=0,doneNbTasks=0;
  const areaRows=AREAS.map(aid=>{
    const area=cat?.areas?.[aid];
    let lessonIds,nbLessonIds;
    if(g===5){
      const items=area?.items||[];
      lessonIds=items.filter(x=>!x[3]).map(x=>x[0]);
      nbLessonIds=items.filter(x=>x[3]!=='test').map(x=>x[0]);
    }else{
      lessonIds=(g===8?G8_LESSON_IDS:(g===7?G7_LESSON_IDS:G6_LESSON_IDS))[aid]||[];
      nbLessonIds=lessonIds;
    }
    const doneL=lessonIds.filter(id=>learning.completed?.[id]).length;
    const areaNbTotal=nbLessonIds.length*6;
    let areaNbDone=0;
    nbLessonIds.forEach(lid=>{for(let i=0;i<6;i++)if(notebook.done?.[`${lid}:${i}`])areaNbDone++});

    const pArea=learning.practice?.areas?.[aid]||{};
    const pTopics=pArea.topics||{};
    let pAtt=0,pCor=0;
    Object.values(pTopics).forEach(t=>{pAtt+=t.attempted||0;pCor+=t.correct||0});
    const pAcc=pAtt?Math.round((pCor/pAtt)*100):null;
    const areaMistakes=mistakes.filter(m=>m.area===aid).length;

    totalLessons+=lessonIds.length;
    doneLessons+=doneL;
    totalNbTasks+=areaNbTotal;
    doneNbTasks+=areaNbDone;
    return {
      id:aid,
      title:area?.title||[aid,aid],
      doneL,totalL:lessonIds.length,
      pctL:lessonIds.length?Math.round((doneL/lessonIds.length)*100):0,
      doneNb:areaNbDone,totalNb:areaNbTotal,
      pAtt,pCor,pAcc,areaMistakes
    };
  });

  let prepNbTotal=0,prepNbDone=0;
  (PREP_IDS_BY_GRADE[g]||[]).forEach(pid=>{
    prepNbTotal+=6;
    totalNbTasks+=6;
    for(let i=0;i<6;i++)if(notebook.done?.[`${pid}:${i}`]){doneNbTasks++;prepNbDone++}
  });

  let examsComplete=0,gradeSum=0;
  const examRows=EXAM_LIST.map(e=>{
    const a=summarizeExamMap(exams.scores?.[e.id]);
    const b=summarizeExamMap(exams.scores?.[e.id+':B']);
    const best=a.complete&&b.complete?(b.earned>a.earned?b:a):a.complete?a:b.complete?b:null;
    if(best){examsComplete++;gradeSum+=best.grade}
    return {id:e.id,title:e.title,a,b,best};
  });
  const avgGrade=examsComplete?(gradeSum/examsComplete).toFixed(2).replace('.',','):null;
  const olympDone=Object.keys(olympiad.done||{}).length;

  return {grade:g,studentName,totalLessons,doneLessons,totalNbTasks,doneNbTasks,prepNbTotal,prepNbDone,areaRows,examRows,examsComplete,examsTotal:EXAM_LIST.length,avgGrade,olympDone,mistakesCount:mistakes.length};
}

function exportBackup(){
  const payload={
    app:'matematikos',
    schemaVersion:2,
    grades:[5,6,7,8],
    exportedAt:new Date().toISOString(),
    data:{}
  };
  ALL_BACKUP_KEYS.forEach(k=>{
    try{
      const raw=localStorage.getItem(k);
      if(raw!==null)payload.data[k]=raw;
    }catch(e){}
  });
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  const stamp=new Date().toISOString().slice(0,10);
  a.href=url;
  a.download=`matematikos-napredak-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
  statusBanner={ok:true,msg:tx('Kopija napretka (5–8. razred) je uspešno preuzeta (.json). Možeš je učitati na bilo kom drugom uređaju!','Копија напретка (5–8. разред) је успешно преузета (.json). Можеш је учитати на било ком другом уређају!')};
  render();
}

function importBackup(file){
  if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const parsed=JSON.parse(String(reader.result||''));
      if(!parsed||(parsed.app!=='matematikos'&&parsed.app!=='matematikon-5')||!parsed.data||typeof parsed.data!=='object'){
        throw new Error('invalid');
      }
      const allowed=new Set(ALL_BACKUP_KEYS);
      const validEntries=[];
      Object.entries(parsed.data).forEach(([k,val])=>{
        if(!allowed.has(k)||typeof val!=='string')return;
        if(k!=='matematikon-student-name'){
          try{const obj=JSON.parse(val);if(obj===null||typeof obj!=='object')return}catch(e){return}
        }
        validEntries.push([k,val]);
      });
      if(!validEntries.length){
        statusBanner={ok:false,msg:tx('Izabrani fajl ne sadrži nijedan ispravan zapis napretka.','Изабрани фајл не садржи ниједан исправан запис напретка.')};
        render();
        return;
      }
      validEntries.forEach(([k,val])=>{try{localStorage.setItem(k,val)}catch(e){}});
      const restored=validEntries.length;
      statusBanner={ok:true,msg:tx(`Napredak je uspešno učitan (${restored} sačuvanih celina). Svi rezultati su osveženi!`,`Напредак је успешно учитан (${restored} сачуваних целина). Сви резултати су освежени!`)};
    }catch(e){
      statusBanner={ok:false,msg:tx('Izabrani fajl nije ispravna kopija napretka sa MatematikOS platforme.','Изабрани фајл није исправна копија напретка са МатематикОШ платформе.')};
    }
    render();
  };
  reader.readAsText(file);
}

function render(){
  const root=document.getElementById('report-root');
  if(!root)return;
  const G=window.MatematikONGrades;
  const grade=G?G.getActiveGrade():5;
  if(!KEYS_BY_GRADE[grade]){
    document.title=tx(`Moj izveštaj napretka (${grade}. razred) — MatematikOS`,`Мој извештај напретка (${grade}. разред) — МатематикОШ`);
    root.innerHTML=`<section class="area-overview"><nav class="breadcrumbs"><a href="${G.buildUrl('/index.html',{},grade)}">${tx('Početna','Почетна')}</a><span>›</span><strong>${tx('Moj izveštaj napretka','Мој извештај напретка')} (${grade}. ${tx('razred','разред')})</strong></nav><div class="grade-soon-panel"><p class="eyebrow">${tx(`MATEMATIKA ZA ${grade}. RAZRED`,`МАТЕМАТИКА ЗА ${grade}. РАЗРЕД`)}</p><h1>📊 ${tx(`Moj izveštaj napretka — ${grade}. razred`,`Мој извештај напретка — ${grade}. разред`)}</h1><p>${tx(`Izveštaj napretka za ${grade}. razred biće dostupan čim objavimo prve lekcije za taj razred.`, `Извештај напретка за ${grade}. разред биће доступан чим објавимо прве лекције за тај разред.`)}</p><div class="grade-soon-actions"><a class="cta" href="/izvestaj.html?razred=6">${tx('Izveštaj za 6. razred →','Извештај за 6. разред →')}</a><a class="cta-secondary" href="/izvestaj.html">${tx('Izveštaj za 5. razred →','Извештај за 5. разред →')}</a></div></div></section>`;
    return;
  }
  const d=collectReportData(grade);
  const todayStr=new Date().toLocaleDateString(script()==='latn'?'sr-Latn-RS':'sr-Cyrl-RS');
  const homeUrl=G?G.buildUrl('/index.html',{},grade):'/index.html';
  const olympUrl=G?G.buildUrl('/takmicenje.html',{},grade):'/takmicenje.html';
  const rep5Url=G?G.buildUrl('/izvestaj.html',{},5):'/izvestaj.html';
  const rep6Url=G?G.buildUrl('/izvestaj.html',{},6):'/izvestaj.html?razred=6';
  const rep7Url=G?G.buildUrl('/izvestaj.html',{},7):'/izvestaj.html?razred=7';
  const rep8Url=G?G.buildUrl('/izvestaj.html',{},8):'/izvestaj.html?razred=8';
  const hasOlymp=true;

  document.title=tx(`Moj izveštaj napretka (${grade}. razred) — MatematikOS`,`Мој извештај напретка (${grade}. разред) — МатематикОШ`);

  root.innerHTML=`
    <div class="report-print-head">
      <strong>${tx('MatematikOS','МатематикОШ')} (${grade}.) — ${tx(`Izveštaj napretka učenika (${grade}. razred)`,`Извештај напретка ученика (${grade}. разред)`)}</strong>
      <p>${tx('Učenik:','Ученик:')} <b>${d.studentName?escHtml(d.studentName):tx('____________________________','____________________________')}</b> · ${tx('Datum:','Датум:')} ${todayStr}</p>
    </div>

    <nav class="breadcrumbs" aria-label="${tx('Putanja stranice','Путања странице')}">
      <a href="${homeUrl}">${tx('Početna','Почетна')}</a><span>›</span><strong>${tx('Moj izveštaj napretka','Мој извештај напретка')} (${grade}. ${tx('razred','разред')})</strong>
    </nav>

    <section class="report-hero">
      <div>
        <p class="eyebrow">${tx(`PREGLED RADA ZA UČENIKA, RODITELJA I NASTAVNIKA · ${grade}. RAZRED`,`ПРЕГЛЕД РАДА ЗА УЧЕНИКА, РОДИТЕЉА И НАСТАВНИКА · ${grade}. РАЗРЕД`)}</p>
        <h1>📊 ${tx('Moj izveštaj napretka','Мој извештај напретка')}</h1>
        <p>${tx(`Na jednom mestu prati sve završene lekcije ${grade}. razreda, zadatke urađene u svesci, ocene sa pismenih testova, takmičarske zadatke i greške za ponavljanje. Kopija (.json) čuva napredak za sve razrede (5–8.) odjednom!`,`На једном месту прати све завршене лекције ${grade}. разреда, задатке урађене у свесци, оцене са писмених тестова, такмичарске задатке и грешке за понављање. Копија (.json) чува напредак за све разреде (5–8.) одједном!`)}</p>
      </div>
      <div class="report-student-box">
        <label for="report-student-name">${tx('Ime učenika (za A4 štampu)','Име ученика (за А4 штампу)')}</label>
        <input id="report-student-name" type="text" maxlength="60" value="${escHtml(d.studentName)}" placeholder="${grade===8?tx('Npr. Luka Marković, VIII-2','Нпр. Лука Марковић, VIII-2'):grade===7?tx('Npr. Jovana Ilić, VII-1','Нпр. Јована Илић, VII-1'):grade===6?tx('Npr. Ana Nikolić, VI-2','Нпр. Ана Николић, VI-2'):tx('Npr. Marko Petrović, V-2','Нпр. Марко Петровић, V-2')}">
      </div>
    </section>

    <div class="report-toolbar">
      <div class="report-toolbar-actions">
        <a class="report-btn ${grade===5?'primary':''}" href="${rep5Url}">5. ${tx('razred','разред')}</a>
        <a class="report-btn ${grade===6?'primary':''}" href="${rep6Url}">6. ${tx('razred','разред')}</a>
        <a class="report-btn ${grade===7?'primary':''}" href="${rep7Url}">7. ${tx('razred','разред')}</a>
        <a class="report-btn ${grade===8?'primary':''}" href="${rep8Url}">8. ${tx('razred','разред')}</a>
        <button type="button" class="report-btn primary" data-report-print>🖨 ${tx('Odštampaj A4 izveštaj (PDF)','Одштампај А4 извештај (PDF)')}</button>
        <button type="button" class="report-btn" data-report-export>⬇ ${tx('Sačuvaj kopiju (.json)','Сачувај копију (.json)')}</button>
        <label class="report-btn" style="margin:0">
          ⬆ ${tx('Učitaj kopiju','Учитај копију')}
          <input type="file" accept=".json,application/json" data-report-import hidden>
        </label>
      </div>
      ${hasOlymp?`<a class="report-btn" href="${olympUrl}">🏆 ${tx('Takmičarski kutak','Такмичарски кутак')} (${d.olympDone}/15)</a>`:''}
    </div>

    ${statusBanner?`<div class="report-status ${statusBanner.ok?'ok':'err'}" role="status">${statusBanner.msg}</div>`:''}

    <section class="report-kpi-grid" aria-label="${tx('Ključni pokazatelji napretka','Кључни показатељи напретка')}">
      <article class="report-kpi">
        <span>📘 ${tx('Završene lekcije','Завршене лекције')}</span>
        <strong>${d.doneLessons}/${d.totalLessons}</strong>
        <small>${d.totalLessons?Math.round((d.doneLessons/d.totalLessons)*100):0}% ${tx(`gradiva ${grade}. razreda`,`градива ${grade}. разреда`)}</small>
      </article>
      <article class="report-kpi">
        <span>📓 ${tx('Zadaci u svesci','Задаци у свесци')}</span>
        <strong>${d.doneNbTasks}/${d.totalNbTasks}</strong>
        <small>${d.totalNbTasks?Math.round((d.doneNbTasks/d.totalNbTasks)*100):0}% · ${tx(`uklj. ${d.prepNbDone}/${d.prepNbTotal} iz priprema`,`укљ. ${d.prepNbDone}/${d.prepNbTotal} из припрема`)}</small>
      </article>
      <article class="report-kpi">
        <span>📝 ${tx('Pismeni testovi','Писмени тестови')}</span>
        <strong>${d.examsComplete}/${d.examsTotal}</strong>
        <small>${d.avgGrade?tx('Prosečna ocena: ','Просечна оцена: ')+d.avgGrade:tx('Još nema završenih pismenih','Још нема завршених писмених')}</small>
      </article>
      <article class="report-kpi">
        <span>${hasOlymp?'🏆 '+tx('Takmičenje & Greške','Такмичење & Грешке'):'🔁 '+tx('Greške za ponavljanje','Грешке за понављање')}</span>
        <strong>${hasOlymp?d.olympDone+'/15':d.mistakesCount}</strong>
        <small>${d.mistakesCount?`🔁 ${d.mistakesCount} ${pluralMistakes(d.mistakesCount)} ${tx('za ponavljanje','за понављање')}`:`✓ ${tx('0 otvorenih grešaka','0 отворених грешака')}`}</small>
      </article>
    </section>

    <section class="report-section">
      <h2>📚 ${tx(`Napredak po oblastima ${grade}. razreda`,`Напредак по областима ${grade}. разреда`)}</h2>
      <p>${tx('Pregled završenih lekcija, rada u svesci, tačnosti u Pametnom vežbanju i sačuvanih grešaka za ponavljanje.','Преглед завршених лекција, рада у свесци, тачности у Паметном вежбању и сачуваних грешака за понављање.')}</p>
      <div class="report-area-list">
        ${d.areaRows.map(a=>{
          const areaHref=G?G.areaUrl(a.id,grade):`/oblast.html?oblast=${a.id}`;
          const mistakesHref=G?G.practiceUrl(a.id,{mode:'mistakes'},grade):`/pametno-vezbanje.html?oblast=${a.id}&mode=mistakes`;
          return `
          <article class="report-area-row">
            <div>
              <h3>${pick(a.title)}</h3>
              <div class="report-bar" aria-hidden="true"><i style="width:${a.pctL}%"></i></div>
            </div>
            <div class="report-pills">
              <span class="report-pill">📘 ${a.doneL}/${a.totalL} ${tx('lekcija','лекција')}</span>
              <span class="report-pill">📓 ${a.doneNb}/${a.totalNb} ${tx('u svesci','у свесци')}</span>
              ${a.pAcc!==null?`<span class="report-pill ${a.pAcc>=80?'good':''}">✦ ${a.pAcc}% (${a.pCor}/${a.pAtt})</span>`:''}
              ${a.areaMistakes?`<span class="report-pill warn">🔁 ${a.areaMistakes} ${pluralMistakes(a.areaMistakes)}</span>`:''}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${a.areaMistakes?`<a class="report-btn" href="${mistakesHref}">🔁 ${tx('Ponovi greške','Понови грешке')}</a>`:''}
              <a class="report-btn" href="${areaHref}">${tx('Otvori oblast','Отвори област')} →</a>
            </div>
          </article>
        `}).join('')}
      </div>
    </section>

    <section class="report-section">
      <h2>📝 ${tx('Rezultati školskih pismenih testova (Grupa A i Grupa B)','Резултати школских писмених тестова (Група А и Група Б)')}</h2>
      <p>${tx('Skala ocenjivanja: 85–100p (5) · 70–84p (4) · 55–69p (3) · 40–54p (2) · 0–39p (1).','Скала оцењивања: 85–100п (5) · 70–84п (4) · 55–69п (3) · 40–54п (2) · 0–39п (1).')}</p>
      <div class="report-table-wrap">
        <table class="report-table">
          <thead>
            <tr>
              <th>${tx('Pismeni test','Писмени тест')}</th>
              <th>${tx('Grupa A','Група А')}</th>
              <th>${tx('Grupa B','Група Б')}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${d.examRows.map(e=>{
              const examHref=G?G.lessonUrl(e.id,grade):`/lekcija.html?id=${e.id}`;
              return `
              <tr>
                <td><strong>${pick(e.title)}</strong></td>
                <td>${formatExamCell(e.a)}</td>
                <td>${formatExamCell(e.b)}</td>
                <td><a class="report-btn" href="${examHref}">${tx('Otvori test','Отвори тест')} →</a></td>
              </tr>
            `}).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;

  root.querySelector('#report-student-name')?.addEventListener('input',e=>{
    try{localStorage.setItem(KEYS_BY_GRADE[5].student,e.target.value)}catch(err){}
    const printName=root.querySelector('.report-print-head b');
    if(printName)printName.textContent=e.target.value||tx('____________________________','____________________________');
  });
  root.querySelector('[data-report-print]')?.addEventListener('click',()=>window.print());
  root.querySelector('[data-report-export]')?.addEventListener('click',exportBackup);
  root.querySelector('[data-report-import]')?.addEventListener('change',e=>{
    const f=e.target.files?.[0];
    if(f)importBackup(f);
  });
}

window.renderRouteText=render;
window.MatematikONReport={collectReportData,render,KEYS:KEYS_BY_GRADE[5],KEYS_BY_GRADE};
if(document.getElementById('report-root'))render();
})();
