(function(){
const L=(lat,cyrl)=>[lat,cyrl];
const ACTIVE_GRADE_KEY='matematikon-active-grade';
const VALID_GRADES=[5,6,7,8];

const STORAGE_MAP_G5={
  learning:'matematikon-learning-v1',
  notebook:'matematikon-notebook-v1',
  exams:'matematikon-exams-v1',
  mistakes:'matematikon-mistakes-v1',
  olympiad:'matematikon-olympiad-v1',
  student:'matematikon-student-name'
};

const registry={
  5:{
    id:5,
    status:'ready',
    short:L('5. razred','5. разред'),
    eyebrow:L('MATEMATIKA ZA 5. RAZRED','МАТЕМАТИКА ЗА 5. РАЗРЕД'),
    heroTitle:L('Izaberi oblast.<br><em>Uči korak po korak.</em>','Изабери област.<br><em>Учи корак по корак.</em>'),
    heroLead:L('Svaka oblast ima svoj pregled, jasne lekcije, rešene primere i interaktivne zadatke.','Свака област има свој преглед, јасне лекције, решене примере и интерактивне задатке.'),
    heroCta:L('Započni inicijalni test <span>→</span>','Започни иницијални тест <span>→</span>'),
    heroCtaHref:'/lekcija.html?id=inicijalni-test',
    symbols:['∠','frac:3/4','∑','5.'],
    navAreas:[
      {key:'prirodni',shell:'natural',label:L('Prirodni brojevi','Природни бројеви')},
      {key:'deljivost',shell:'divisibility',label:L('Deljivost','Дељивост')},
      {key:'skupovi',shell:'sets',label:L('Skupovi','Скупови')},
      {key:'razlomci',shell:'fractions',label:L('Razlomci','Разломци')},
      {key:'geometrija',shell:'geometry',label:L('Geometrija','Геометрија')},
      {key:'testovi',shell:'tests',label:L('Testovi','Тестови')}
    ]
  },
  6:{
    id:6,
    status:'ready',
    short:L('6. razred','6. разред'),
    eyebrow:L('MATEMATIKA ZA 6. RAZRED','МАТЕМАТИКА ЗА 6. РАЗРЕД'),
    heroTitle:L('Šesti razred.<br><em>Korak po korak.</em>','Шести разред.<br><em>Корак по корак.</em>'),
    heroLead:L('Celi i racionalni brojevi, trougao, četvorougao, površine, proporcionalnost i procenti — po standardu platforme MatematikOS.','Цели и рационални бројеви, троугао, четвороугао, површине, пропорционалност и проценти — по стандарду платформе МатематикОШ.'),
    heroCta:L('Pregledaj oblasti 6. razreda <span>↓</span>','Прегледај области 6. разреда <span>↓</span>'),
    heroCtaHref:'#oblasti',
    symbols:['ℤ','frac:-3/4','△','6.'],
    navAreas:[
      {key:'celi-brojevi',shell:'g6-celi',label:L('Celi brojevi','Цели бројеви')},
      {key:'trougao',shell:'g6-trougao',label:L('Trougao','Троугао')},
      {key:'racionalni-brojevi',shell:'g6-racionalni',label:L('Racionalni brojevi','Рационални бројеви')},
      {key:'cetvorougao',shell:'g6-cetvorougao',label:L('Četvorougao','Четвороугао')},
      {key:'povrsina',shell:'g6-povrsina',label:L('Površina','Површина')},
      {key:'proporcionalnost',shell:'g6-proporcionalnost',label:L('Proporcionalnost','Пропорционалност')},
      {key:'testovi',shell:'tests',label:L('Testovi','Тестови')}
    ]
  },
  7:{
    id:7,
    status:'ready',
    short:L('7. razred','7. разред'),
    eyebrow:L('MATEMATIKA ZA 7. RAZRED','МАТЕМАТИКА ЗА 7. РАЗРЕД'),
    heroTitle:L('Sedmi razred.<br><em>Korak po korak.</em>','Седми разред.<br><em>Корак по корак.</em>'),
    heroLead:L('Realni brojevi i kvadratni koren, Pitagorina teorema, stepeni, mnogougao, polinomi, krug, rotacija i obrada podataka — po standardu platforme MatematikOS.','Реални бројеви и квадратни корен, Питагорина теорема, степени, многоугао, полиноми, круг, ротација и обрада података — по стандарду платформе МатематикОШ.'),
    heroCta:L('Pregledaj oblasti 7. razreda <span>↓</span>','Прегледај области 7. разреда <span>↓</span>'),
    heroCtaHref:'#oblasti',
    symbols:['√','x²','π','7.'],
    navAreas:[
      {key:'realni-brojevi',shell:'g7-realni',label:L('Realni brojevi','Реални бројеви')},
      {key:'pitagora',shell:'g7-pitagora',label:L('Pitagora','Питагора')},
      {key:'stepeni',shell:'g7-stepeni',label:L('Stepeni','Степени')},
      {key:'mnogougao',shell:'g7-mnogougao',label:L('Mnogougao','Многоугао')},
      {key:'polinomi',shell:'g7-polinomi',label:L('Polinomi','Полиноми')},
      {key:'krug-podaci',shell:'g7-krug',label:L('Krug i podaci','Круг и подаци')},
      {key:'testovi',shell:'tests',label:L('Testovi','Тестови')}
    ]
  },
  8:{
    id:8,
    status:'ready',
    short:L('8. razred','8. разред'),
    eyebrow:L('MATEMATIKA ZA 8. RAZRED','МАТЕМАТИКА ЗА 8. РАЗРЕД'),
    heroTitle:L('Osmi razred.<br><em>Korak po korak do Male mature.</em>','Осми разред.<br><em>Корак по корак до Мале матуре.</em>'),
    heroLead:L('Sličnost i Talesova teorema, linearne jednačine i funkcije, sistemi, prizma, piramida, obrtna tela i kompletna priprema za Završni ispit — po standardu platforme MatematikOS.','Сличност и Талесова теорема, линеарне једначине и функције, системи, призма, пирамида, обртна тела и комплетна припрема за Завршни испит — по стандарду платформе МатематикОШ.'),
    heroCta:L('Pregledaj oblasti 8. razreda <span>↓</span>','Прегледај области 8. разреда <span>↓</span>'),
    heroCtaHref:'#oblasti',
    symbols:['∼','f(x)','V','8.'],
    navAreas:[
      {key:'slicnost',shell:'g8-slicnost',label:L('Sličnost','Сличност')},
      {key:'linearne-funkcije',shell:'g8-linearne',label:L('Funkcije','Функције')},
      {key:'sistemi',shell:'g8-sistemi',label:L('Sistemi','Системи')},
      {key:'prizma-piramida',shell:'g8-prizma',label:L('Prizma','Призма')},
      {key:'obrtna-tela',shell:'g8-obrtna',label:L('Obrtna','Обртна')},
      {key:'mala-matura',shell:'g8-matura',label:L('Matura','Матура')},
      {key:'testovi',shell:'tests',label:L('Testovi','Тестови')}
    ]
  }
};

function parseGrade(raw){
  const n=Number(raw);
  return VALID_GRADES.includes(n)?n:null;
}

function getActiveGrade(){
  try{
    const params=new URLSearchParams(location.search);
    const fromUrl=parseGrade(params.get('razred'));
    if(fromUrl){
      try{localStorage.setItem(ACTIVE_GRADE_KEY,String(fromUrl))}catch(e){}
      return fromUrl;
    }
    const page=document.body?.dataset?.page;
    if(page==='home'){
      const stored=parseGrade(localStorage.getItem(ACTIVE_GRADE_KEY));
      if(stored)return stored;
    }else if(page){
      try{localStorage.setItem(ACTIVE_GRADE_KEY,'5')}catch(e){}
    }
  }catch(e){}
  return 5;
}

function setActiveGrade(grade){
  const g=parseGrade(grade)||5;
  try{localStorage.setItem(ACTIVE_GRADE_KEY,String(g))}catch(e){}
  return g;
}

function storageKey(kind,grade=getActiveGrade()){
  if(kind==='student')return STORAGE_MAP_G5.student;
  const g=parseGrade(grade)||5;
  if(g===5)return STORAGE_MAP_G5[kind]||`matematikon-${kind}-v1`;
  return `matematikon-g${g}-${kind}-v1`;
}

function buildUrl(path,paramsObj,grade=getActiveGrade()){
  const g=parseGrade(grade)||5;
  const sp=new URLSearchParams();
  if(g!==5)sp.set('razred',String(g));
  if(paramsObj){
    Object.entries(paramsObj).forEach(([k,v])=>{
      if(v!==undefined&&v!==null&&v!=='')sp.set(k,String(v));
    });
  }
  const qs=sp.toString();
  return qs?`${path}?${qs}`:path;
}

function homeUrl(grade=getActiveGrade()){
  const g=parseGrade(grade)||5;
  return g===5?'/index.html':`/index.html?razred=${g}`;
}

function areaUrl(areaId,grade=getActiveGrade()){
  return buildUrl('/oblast.html',{oblast:areaId},grade);
}

function lessonUrl(lessonId,grade=getActiveGrade()){
  return buildUrl('/lekcija.html',{id:lessonId},grade);
}

function practiceUrl(areaId,extra,grade=getActiveGrade()){
  return buildUrl('/pametno-vezbanje.html',Object.assign({oblast:areaId},extra||{}),grade);
}

function registerGradeCatalog(grade,catalogData){
  const g=parseGrade(grade);
  if(!g||!registry[g])return;
  registry[g].catalog=catalogData;
  if(catalogData?.status)registry[g].status=catalogData.status;
  if(catalogData?.heroCta)registry[g].heroCta=catalogData.heroCta;
  if(catalogData?.heroCtaHref)registry[g].heroCtaHref=catalogData.heroCtaHref;
}

function getGrade(grade=getActiveGrade()){
  return registry[parseGrade(grade)||5]||registry[5];
}

function getCatalogFor(grade=getActiveGrade()){
  const g=parseGrade(grade)||5;
  if(g===5)return window.MatematikONCatalog||null;
  return registry[g]?.catalog||null;
}

const loadedScripts=new Map();
function loadModuleScript(src){
  if(loadedScripts.has(src))return loadedScripts.get(src);
  const promise=new Promise((resolve,reject)=>{
    const s=document.createElement('script');
    s.src=src;
    s.onload=()=>resolve(true);
    s.onerror=()=>reject(new Error('Failed to load '+src));
    document.body.appendChild(s);
  });
  loadedScripts.set(src,promise);
  return promise;
}

const gradeLabsByGrade={};
function registerGradeLabs(grade,api){
  const g=parseGrade(grade);
  if(!g||!api)return;
  gradeLabsByGrade[g]=api;
  window.MatematikONGradeLabs={
    hasLab(id){return Object.values(gradeLabsByGrade).some(a=>Boolean(a?.hasLab?.(id)))},
    mount(id,slot){const a=Object.values(gradeLabsByGrade).find(x=>x?.hasLab?.(id));if(a)a.mount(id,slot)}
  };
}

window.MatematikONGrades={
  VALID_GRADES,
  registry,
  parseGrade,
  getActiveGrade,
  setActiveGrade,
  storageKey,
  buildUrl,
  homeUrl,
  areaUrl,
  lessonUrl,
  practiceUrl,
  registerGradeCatalog,
  registerGradeLabs,
  getGrade,
  getCatalogFor,
  loadModuleScript
};
})();
