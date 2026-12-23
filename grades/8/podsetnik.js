(function(){
const L=(lat,cyrl)=>[lat,cyrl];

const AREA_KEYS=['slicnost','linearne-funkcije','sistemi','prizma-piramida','obrtna-tela','mala-matura'];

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
  lead:L('Kompletan pregled najvažnijih formula, pravila i čestih zamki za svih 6 oblasti 8. razreda (40 lekcija: Sličnost, Linearna funkcija, Sistemi, Prizma i piramida, Obrtna tela, Mala matura). Idealno za brzo ponavljanje ili A4 štampu.','Комплетан преглед најважнијих формула, правила и честих замки за свих 6 области 8. разреда (40 лекција: Сличност, Линеарна функција, Системи, Призма и пирамида, Обртна тела, Мала матура). Идеално за брзо понављање или А4 штампу.'),
  searchPlaceholder:L('Filtriraj formulu ili pojam (npr. Tales, y = kx + n, zamena, prizma, piramida, valjak, kupa, lopta, matura)...','Филтрирај формулу или појам (нпр. Талес, y = kx + n, замена, призма, пирамида, ваљак, купа, лопта, матура)...'),
  emptyHint:L('Pokušaj sa drugim pojmom (npr. Tales, y = kx + n, sistemi, prizma, piramida, valjak, kupa, lopta, matura) ili izaberi „Sve oblasti”.','Покушај са другим појмом (нпр. Талес, y = kx + n, системи, призма, пирамида, ваљак, купа, лопта, матура) или изабери „Све области”.'),
  ensureLoaded,
  getGroups,
  isLoaded:()=>loaded
};
})();
