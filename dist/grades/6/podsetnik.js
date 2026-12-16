(function(){
const L=(lat,cyrl)=>[lat,cyrl];

const AREA_KEYS=['celi-brojevi','trougao','racionalni-brojevi','cetvorougao','povrsina','proporcionalnost'];

let loaded=false;
let loadingPromise=null;

function ensureLoaded(){
  if(loaded)return Promise.resolve();
  if(loadingPromise)return loadingPromise;
  const G=window.MatematikONGrades;
  const cat=G?.getCatalogFor(6)||window.MatematikONG6Catalog;
  if(!G||!cat)return Promise.resolve();
  const scripts=AREA_KEYS.map(k=>cat.areas?.[k]?.script).filter(Boolean);
  loadingPromise=Promise.all(scripts.map(src=>G.loadModuleScript(src).catch(()=>null))).then(()=>{
    loaded=true;
  });
  return loadingPromise;
}

function getGroups(){
  const cat=window.MatematikONGrades?.getCatalogFor(6)||window.MatematikONG6Catalog;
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
window.MatematikONPodsetnikByGrade[6]={
  grade:6,
  areaKeys:AREA_KEYS,
  eyebrow:L('PODSETNIK ZA 6. RAZRED · SVE NA JEDNOM MESTU','ПОДСЕТНИК ЗА 6. РАЗРЕД · СВЕ НА ЈЕДНОМ МЕСТУ'),
  lead:L('Pregled najvažnijih formula, pravila i čestih zamki za svih 6 oblasti matematike u 6. razredu — idealno za brzo ponavljanje pred kontrolni i pismeni zadatak ili štampu u PDF.','Преглед најважнијих формула, правила и честих замки за свих 6 области математике у 6. разреду — идеално за брзо понављање пред контролни и писмени задатак или штампу у PDF.'),
  searchPlaceholder:L('Filtriraj formulu ili pojam (npr. apsolutna, transverzala, trapez, površina, procenat)...','Филтрирај формулу или појам (нпр. апсолутна, трансверзала, трапез, површина, проценат)...'),
  emptyHint:L('Pokušaj sa drugim pojmom (npr. celi, trougao, racionalni, paralelogram, površina, proporcija) ili izaberi „Sve oblasti”.','Покушај са другим појмом (нпр. цели, троугао, рационални, паралелограм, површина, пропорција) или изабери „Све области”.'),
  ensureLoaded,
  getGroups,
  isLoaded:()=>loaded
};
})();
