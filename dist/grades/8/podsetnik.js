(function(){
const L=(lat,cyrl)=>[lat,cyrl];

const AREA_KEYS=['slicnost'];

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
  lead:L('Pregled najvažnijih formula, pravila i čestih zamki za aktivne oblasti 8. razreda (trenutno: Sličnost i Talesova teorema — 6 lekcija; nove oblasti dodajemo po fazama do Male mature). Idealno za brzo ponavljanje ili A4 štampu.','Преглед најважнијих формула, правила и честих замки за активне области 8. разреда (тренутно: Сличност и Талесова теорема — 6 лекција; нове области додајемо по фазама до Мале матуре). Идеално за брзо понављање или А4 штампу.'),
  searchPlaceholder:L('Filtriraj formulu ili pojam (npr. Tales, sličnost, Euklid, h² = p·q, k², razmera)...','Филтрирај формулу или појам (нпр. Талес, сличност, Еуклид, h² = p·q, k², размера)...'),
  emptyHint:L('Pokušaj sa drugim pojmom (npr. razmera, Tales, UU, Euklid, površina, senka) ili izaberi „Sve oblasti”.','Покушај са другим појмом (нпр. размера, Талес, УУ, Еуклид, површина, сенка) или изабери „Све области”.'),
  ensureLoaded,
  getGroups,
  isLoaded:()=>loaded
};
})();
