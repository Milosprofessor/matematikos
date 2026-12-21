(function(){
const L=(lat,cyrl)=>[lat,cyrl];

const AREA_KEYS=['realni-brojevi','pitagora','stepeni','mnogougao'];

let loaded=false;
let loadingPromise=null;

function ensureLoaded(){
  if(loaded)return Promise.resolve();
  if(loadingPromise)return loadingPromise;
  const G=window.MatematikONGrades;
  const cat=G?.getCatalogFor(7)||window.MatematikONG7Catalog;
  if(!G||!cat)return Promise.resolve();
  const scripts=AREA_KEYS.map(k=>cat.areas?.[k]?.script).filter(Boolean);
  loadingPromise=Promise.all(scripts.map(src=>G.loadModuleScript(src).catch(()=>null))).then(()=>{
    loaded=true;
  });
  return loadingPromise;
}

function getGroups(){
  const cat=window.MatematikONGrades?.getCatalogFor(7)||window.MatematikONG7Catalog;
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
window.MatematikONPodsetnikByGrade[7]={
  grade:7,
  areaKeys:AREA_KEYS,
  eyebrow:L('PODSETNIK ZA 7. RAZRED · SVE NA JEDNOM MESTU','ПОДСЕТНИК ЗА 7. РАЗРЕД · СВЕ НА ЈЕДНОМ МЕСТУ'),
  lead:L('Pregled najvažnijih formula, pravila i čestih zamki za aktivne oblasti 7. razreda (Realni brojevi, Pitagorina teorema, Stepeni i standardni zapis, Mnogougao) — nove oblasti se dodaju čim budu objavljene. Idealno za brzo ponavljanje pred pismeni zadatak ili štampu u PDF.','Преглед најважнијих формула, правила и честих замки за активне области 7. разреда (Реални бројеви, Питагорина теорема, Степени и стандардни запис, Многоугао) — нове области се додају чим буду објављене. Идеално за брзо понављање пред писмени задатак или штампу у PDF.'),
  searchPlaceholder:L('Filtriraj formulu ili pojam (npr. koren, hipotenuza, stepen, dijagonale, šestougao)...','Филтрирај формулу или појам (нпр. корен, хипотенуза, степен, дијагонале, шестоугао)...'),
  emptyHint:L('Pokušaj sa drugim pojmom (npr. koren, racionalisanje, Pitagora, trapez, stepen, izložilac) ili izaberi „Sve oblasti”.','Покушај са другим појмом (нпр. корен, рационалисање, Питагора, трапез, степен, изложилац) или изабери „Све области”.'),
  ensureLoaded,
  getGroups,
  isLoaded:()=>loaded
};
})();
