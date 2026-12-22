(function(){
const L=(lat,cyrl)=>[lat,cyrl];

const AREA_KEYS=['slicnost','linearne-funkcije','sistemi'];

let loaded=false;
let loadingPromise=null;

function ensureLoaded(){
  if(loaded)return Promise.resolve();
  if(loadingPromise)return loadingPromise;
  const G=window.MatematikONGrades;
  const cat=G?.getCatalogFor(8)||window.MatematikONG8Catalog;
  if(!G||!cat)return Promise.resolve();
  const scripts=AREA_KEYS.map(k=>cat.areas?.[k]?.script).filter(Boolean);
  loadingPromise=Promise.all(scripts.map(src=>G.loadModuleScript(src).catch(()=>null))).then(()=>{
    loaded=true;
  });
  return loadingPromise;
}

function getGroups(){
  const cat=window.MatematikONGrades?.getCatalogFor(8)||window.MatematikONG8Catalog;
  const wbs=window.MatematikONWorkbooks||{};
  if(!cat)return[];
  return AREA_KEYS.map((key,aIdx)=>{
    const area=cat.areas?.[key];
    if(!area)return null;
    const lessons=(area.items||[])
      .filter(it=>!it[3]&&wbs[it[0]])
      .map((it,idx)=>({
        id:it[0],
        num:String(idx+1).padStart(2,'0'),
        title:it[2],
        extended:false,
        wb:wbs[it[0]]
      }));
    return{key,code:String(aIdx+1).padStart(2,'0'),title:area.title,intro:area.intro,lessons};
  }).filter(Boolean);
}

window.MatematikONPodsetnikByGrade=window.MatematikONPodsetnikByGrade||{};
window.MatematikONPodsetnikByGrade[8]={
  grade:8,
  areaKeys:AREA_KEYS,
  eyebrow:L('PODSETNIK ZA 8. RAZRED · SVE NA JEDNOM MESTU','ПОДСЕТНИК ЗА 8. РАЗРЕД · СВЕ НА ЈЕДНОМ МЕСТУ'),
  lead:L('Pregled najvažnijih formula, pravila i čestih zamki za aktivne oblasti 8. razreda (trenutno 20 lekcija: Sličnost, Linearne jednačine i funkcija, Sistemi linearnih jednačina). Idealno za brzo ponavljanje ili A4 štampu.','Преглед најважнијих формула, правила и честих замки за активне области 8. разреда (тренутно 20 лекција: Сличност, Линеарне једначине и функција, Системи линеарних једначина). Идеално за брзо понављање или А4 штампу.'),
  searchPlaceholder:L('Filtriraj formulu ili pojam (npr. Tales, Euklid, y = kx + n, zamena, suprotni, diskusija)...','Филтрирај формулу или појам (нпр. Талес, Еуклид, y = kx + n, замена, супротни, дискусија)...'),
  emptyHint:L('Pokušaj sa drugim pojmom (npr. Tales, Euklid, interval, y = kx + n, zamena, suprotni, čamac) ili izaberi „Sve oblasti”.','Покушај са другим појмом (нпр. Талес, Еуклид, интервал, y = kx + n, замена, супротни, чамац) или изабери „Све области”.'),
  ensureLoaded,
  getGroups,
  isLoaded:()=>loaded
};
})();
