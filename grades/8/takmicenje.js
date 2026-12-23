(function(){
const H=window.MatematikONWorkbookHelpers;
if(!H)return;
const {pair,pairs}=H;

const STORE_KEY='matematikon-g8-olympiad-v1';

const AREA_LABELS={
  'slicnost':pair('Sličnost i Talesova teorema','Сличност и Талесова теорема'),
  'linearne-funkcije':pair('Jednačine, nejednačine i funkcija','Једначине, неједначине и функција'),
  'sistemi':pair('Sistemi linearnih jednačina','Системи линеарних једначина'),
  'prizma-piramida':pair('Prostor, prizma i piramida','Простор, призма и пирамида'),
  'obrtna-tela':pair('Obrtna tela (valjak, kupa, lopta)','Обртна тела (ваљак, купа, лопта)'),
  'mala-matura':pair('Složeni zadaci (Mala matura)','Сложени задаци (Мала матура)')
};

const RAW_TASKS=[
  {
    id:'g8-ol-01',area:'slicnost',rank:'opstinsko',
    title:'Duž kroz presek dijagonala trapeza',
    prompt:'Osnovice trapeza ABCD su a = 12 cm i b = 4 cm. Kroz presek dijagonala O povučena je prava paralelna osnovicama koja seče krake u tačkama M i N. Izračunaj dužinu duži MN.',
    hint1:'Uoči sličnost trouglova △AOB ∼ △COD (stav UU) — u kom odnosu tačka O deli dijagonalu AC?',
    hint2:'Zatim primeni Talesovu teoremu u trouglu △CAB na duž ON (ON / a = CO / CA) i u trouglu △DAB na duž MO (MO / a = DO / DB)!',
    steps:[
      'Pošto je AB ∥ CD, trouglovi △AOB i △COD su slični (UU), pa je AO : OC = a : b = 12 : 4 = 3 : 1.',
      'U trouglu △CAB je ON ∥ AB ⇒ ON / AB = CO / CA = b / (a + b) = 4 / 16 = 1/4 ⇒ ON = 12/4 = 3 cm.',
      'Potpuno analogno u △DAB: MO ∥ AB ⇒ MO / AB = DO / DB = b / (a + b) = 1/4 ⇒ MO = 3 cm.',
      'Dakle MN = MO + ON = 3 + 3 = 6 cm (opšta harmonijska formula: MN = 2ab / (a + b) = 96 / 16 = 6 cm!).'
    ],
    answer:'MN = 6 cm (opšta formula: 2ab / (a + b)).'
  },
  {
    id:'g8-ol-02',area:'slicnost',rank:'okruzno',
    title:'Kvadrat upisan u pravougli trougao',
    prompt:'U pravougli trougao kateta a = 12 cm i b = 6 cm upisan je kvadrat čija dva susedna temena leže na katetama, jedno u temenu pravog ugla, a četvrto na hipotenuzi. Izračunaj stranicu x tog kvadrata.',
    hint1:'Obeleži stranicu kvadrata sa x. Gornji mali pravougli trougao iznad kvadrata ima katete (b − x) i x!',
    hint2:'Gornji mali trougao je sličan celom pravouglom trouglu (stav UU) ⇒ (b − x) / b = x / a!',
    steps:[
      'U pravouglom △ABC sa pravim uglom kod C (katete CA = a = 12, CB = b = 6) neka kvadrat CDEF (D ∈ CA, F ∈ CB, E ∈ AB) ima stranicu x.',
      'Gornji trougao △FBE ima katete |FB| = 6 − x i |FE| = x i sličan je celom △ABC (stav UU, jer je FE ∥ CA).',
      'Postavimo proporciju: (6 − x) / 6 = x / 12 ⇒ 12(6 − x) = 6x ⇒ 72 − 12x = 6x ⇒ 18x = 72 ⇒ x = 4 cm.',
      'Provera: opšta formula je x = (a · b) / (a + b) = (12 · 6) / 18 = 4 cm ✓.'
    ],
    answer:'x = 4 cm.'
  },
  {
    id:'g8-ol-03',area:'slicnost',rank:'opstinsko',
    title:'Podela trougla na dva dela jednake površine',
    prompt:'Prava paralelna osnovici AB = 10√2 cm trougla △ABC deli taj trougao na mali gornji trougao i donji trapez JEDNAKIH površina. Izračunaj dužinu odsečka MN te prave unutar trougla.',
    hint1:'Mali gornji trougao △MNC ima TAČNO polovinu površine velikog trougla △ABC (P_MNC / P_ABC = 1/2)!',
    hint2:'Pošto su △MNC i △ABC slični, odnos površina je k² = 1/2 ⇒ koliki je koeficijent sličnosti k = MN / AB?',
    steps:[
      'Pošto je MN ∥ AB, važi △MNC ∼ △ABC (stav UU).',
      'Gornji trougao i donji trapez imaju jednake površine, pa je P(△MNC) / P(△ABC) = 1 / 2.',
      'Odnos površina sličnih trouglova jednak je kvadratu koeficijenta sličnosti: (MN / AB)² = 1/2 ⇒ MN / AB = 1 / √2.',
      'Zato je MN = (10√2) / √2 = 10 cm.'
    ],
    answer:'MN = 10 cm.'
  },
  {
    id:'g8-ol-04',area:'linearne-funkcije',rank:'opstinsko',
    title:'Jednačina sa apsolutnim vrednostima i zbirom rastojanja',
    prompt:'Odredi sva realna rešenja jednačine:<br>|x − 1| + |x − 5| = 4, a zatim i jednačine |x − 1| + |x − 5| = 8.',
    hint1:'Zamisli brojevnu pravu: |x − 1| je rastojanje tačke x od 1, a |x − 5| rastojanje od 5 (rastojanje između 1 i 5 je tačno 4!).',
    hint2:'Za svako x između 1 i 5 zbir rastojanja je TAČNO 4; van intervala [1, 5] zbir raste za po 2 za svaku jedinicu udaljenja!',
    steps:[
      'Tačke 1 i 5 na brojevnoj pravoj udaljene su za |5 − 1| = 4 jedinice.',
      'Za svako x ∈ [1, 5] važi (x − 1) + (5 − x) = 4, pa je skup rešenja prve jednačine ceo zatvoreni interval [1, 5] (beskonačno mnogo rešenja!).',
      'Za drugu jednačinu |x − 1| + |x − 5| = 8: ako je x > 5, dobijamo (x − 1) + (x − 5) = 8 ⇒ 2x = 14 ⇒ x = 7.',
      'Ako je x < 1, dobijamo (1 − x) + (5 − x) = 8 ⇒ 6 − 2x = 8 ⇒ x = −1. Provera: |−2| + |−6| = 8 ✓.'
    ],
    answer:'Prva: x ∈ [1, 5];  druga: x ∈ {−1, 7}.'
  },
  {
    id:'g8-ol-05',area:'linearne-funkcije',rank:'okruzno',
    title:'Površina trougla između tri prave u koordinatnom sistemu',
    prompt:'Izračunaj površinu trougla ograničenog pravama:<br>y = 2x + 2,  y = −x + 8  i  x-osom (y = 0).',
    hint1:'Odredi sva tri temena trougla: dve nule (preseke sa x-osom) i presek prve dve prave!',
    hint2:'Osnovica trougla leži na x-osi (dužina |x₂ − x₁|), a visina je y-koordinata gornjeg preseka!',
    steps:[
      'Presek prve prave sa x-osom (y = 0): 2x + 2 = 0 ⇒ x = −1 ⇒ A(−1, 0).',
      'Presek druge prave sa x-osom (y = 0): −x + 8 = 0 ⇒ x = 8 ⇒ B(8, 0). Dužina osnovice |AB| = 8 − (−1) = 9.',
      'Presek dve prave: 2x + 2 = −x + 8 ⇒ 3x = 6 ⇒ x = 2, y = 2·2 + 2 = 6 ⇒ teme C(2, 6).',
      'Visina trougla na osnovicu AB iznosi h = y_C = 6 ⇒ P = (9 · 6) / 2 = 27.'
    ],
    answer:'P = 27.'
  },
  {
    id:'g8-ol-06',area:'sistemi',rank:'opstinsko',
    title:'Ciklični sistem tri jednačine sa tri nepoznate',
    prompt:'Odredi realne brojeve x, y i z iz sistema:<br>x + y = 13,   y + z = 17,   z + x = 16.',
    hint1:'Ne moraš odmah da zamenjuješ — SABERI sve tri jednačine odjednom!',
    hint2:'Dobićeš 2(x + y + z) = 46 ⇒ x + y + z = 23, odakle svaku promenljivu dobijaš jednim oduzimanjem!',
    steps:[
      'Saberemo leve i desne strane sve tri jednačine: 2x + 2y + 2z = 13 + 17 + 16 = 46.',
      'Podelimo sa 2: x + y + z = 23.',
      'Oduzmemo po jednu početnu jednačinu: z = 23 − 13 = 10;  x = 23 − 17 = 6;  y = 23 − 16 = 7.',
      'Provera: 6 + 7 = 13 ✓,  7 + 10 = 17 ✓,  10 + 6 = 16 ✓.'
    ],
    answer:'x = 6,  y = 7,  z = 10.'
  },
  {
    id:'g8-ol-07',area:'sistemi',rank:'okruzno',
    title:'Sistem sa recipročnim nepoznatama (uvedena smena)',
    prompt:'Reši sistem jednačina (za x ≠ 0, y ≠ 0):<br>3/x + 2/y = 13   i   5/x − 2/y = 11.',
    hint1:['Uvedi smenu u = 1/x i v = 1/y — sistem postaje običan linearni sistem za u i v!','Уведи смену u = 1/x и v = 1/y — систем постаје обичан линеарни систем за u и v!'],
    hint2:['Sabiranjem jednačina 3u + 2v = 13 i 5u − 2v = 11 odmah nestaje v ⇒ 8u = 24!','Сабирањем једначина 3u + 2v = 13 и 5u − 2v = 11 одмах нестаје v ⇒ 8u = 24!'],
    steps:[
      ['Uvedimo smene u = 1/x i v = 1/y. Sistem postaje: 3u + 2v = 13  i  5u − 2v = 11.','Уведимо смене u = 1/x и v = 1/y. Систем постаје: 3u + 2v = 13  и  5u − 2v = 11.'],
      ['Sabiranjem dobijamo 8u = 24 ⇒ u = 3 ⇒ 1/x = 3 ⇒ x = 1/3.','Сабирањем добијамо 8u = 24 ⇒ u = 3 ⇒ 1/x = 3 ⇒ x = 1/3.'],
      ['Uvrstimo u = 3 u prvu: 9 + 2v = 13 ⇒ 2v = 4 ⇒ v = 2 ⇒ 1/y = 2 ⇒ y = 1/2.','Уврстимо u = 3 у прву: 9 + 2v = 13 ⇒ 2v = 4 ⇒ v = 2 ⇒ 1/y = 2 ⇒ y = 1/2.'],
      ['Provera: 3/(1/3) + 2/(1/2) = 9 + 4 = 13 ✓;  5/(1/3) − 2/(1/2) = 15 − 4 = 11 ✓.','Провера: 3/(1/3) + 2/(1/2) = 9 + 4 = 13 ✓;  5/(1/3) − 2/(1/2) = 15 − 4 = 11 ✓.']
    ],
    answer:'x = 1/3,  y = 1/2.'
  },
  {
    id:'g8-ol-08',area:'sistemi',rank:'opstinsko',
    title:'Trocifreni broj i zagonetka sa ciframa',
    prompt:'Zbir cifara dvocifrenog broja je 12. Ako između njegovih cifara ubacimo cifru 0, dobijamo trocifreni broj koji je za 630 veći od početnog dvocifrenog broja. Odredi početni broj.',
    hint1:'Dekadni zapis dvocifrenog broja je 10a + b, a posle ubacivanja nule u sredinu dobija se 100a + b!',
    hint2:'Razlika (100a + b) − (10a + b) = 90a = 630 odmah daje cifru desetica a!',
    steps:[
      'Neka je početni broj 10a + b (a + b = 12). Ubacivanjem nule dobijamo trocifreni broj 100a + 0·10 + b = 100a + b.',
      'Postavimo jednačinu: (100a + b) − (10a + b) = 630 ⇒ 90a = 630 ⇒ a = 7.',
      'Iz a + b = 12 sledi b = 12 − 7 = 5, pa je traženi broj 75.',
      'Provera: 705 − 75 = 630 ✓.'
    ],
    answer:'75.'
  },
  {
    id:'g8-ol-09',area:'prizma-piramida',rank:'opstinsko',
    title:'Najkraći put mrava po površini kocke',
    prompt:'Mrav se nalazi u jednom temenu A kocke ivice a = 6 cm i želi da po površini kocke dođe do suprotnog temena C₁ najkraćim mogućim putem. Izračunaj dužinu tog puta.',
    hint1:'Mrav ne može leteti kroz unutrašnjost kocke — razvij dve susedne strane kocke u JEDNU RAVAN!',
    hint2:'Dve susedne kvadratne strane čine pravougaonik dimenzija 2a × a = 12 cm × 6 cm, a najkraći put je njegova dijagonala!',
    steps:[
      'Razvijanjem prednje i gornje (ili desne) strane kocke u istu ravan dobijamo pravougaonik stranica 2a = 12 cm i a = 6 cm.',
      'Najkraći put u ravni između temena A i suprotnog temena C₁ je prava duž — dijagonala tog pravougaonika.',
      'Pitagorinom teoremom: d = √((2a)² + a²) = √(5a²) = a√5.',
      'Za a = 6 cm dobijamo d = 6√5 cm (≈ 13,42 cm — kraće od puta po ivicama 3a = 18 cm!).'
    ],
    answer:'6√5 cm.'
  },
  {
    id:'g8-ol-10',area:'prizma-piramida',rank:'okruzno',
    title:'Zapremina kvadra iz površina tri različite strane',
    prompt:'Površine tri strane kvadra koje se sastaju u jednom temenu iznose 24 cm², 32 cm² i 48 cm². Izračunaj zapreminu V i sve tri ivice a, b, c tog kvadra.',
    hint1:'Imamo sistem: ab = 24, bc = 32, ac = 48. Pomnoži sve tri jednakosti odjednom!',
    hint2:'(ab) · (bc) · (ac) = (abc)² = V² ⇒ odmah dobijaš V bez nagađanja ivica!',
    steps:[
      'Pomnožimo sve tri jednačine: (ab)(bc)(ac) = a²b²c² = V² = 24 · 32 · 48.',
      'Rastavimo radi lakšeg korenovanja: 24 · 32 · 48 = 24 · 32 · (2 · 24) = 24² · 64 = (24 · 8)² = 192²!',
      'Zato je V = 192 cm³.',
      'Ivice odmah deljenjem: c = V / (ab) = 192 / 24 = 8 cm;  a = 192 / 32 = 6 cm;  b = 192 / 48 = 4 cm (provera: 6·4=24, 4·8=32, 6·8=48 ✓).'
    ],
    answer:'V = 192 cm³  (ivice: a = 6 cm, b = 4 cm, c = 8 cm).'
  },
  {
    id:'g8-ol-11',area:'prizma-piramida',rank:'okruzno',
    title:'Zarubljena (presečena) piramida preko sličnosti',
    prompt:'Pravilna četvorostrana piramida visine H = 12 cm i osnovne ivice a = 8 cm presečena je ravni paralelnom osnovi na polovini visine (na 6 cm od vrha). Izračunaj zapreminu donjeg dela (zarubljene piramide).',
    hint1:'Mala gornja piramida slična je celoj piramidi sa koeficijentom sličnosti k = 6 / 12 = 1 / 2!',
    hint2:'Za slična 3D tela odnos zapremina je k³ = (1/2)³ = 1/8 ⇒ donjem delu ostaje 7/8 cele zapremine!',
    steps:[
      'Zapremina cele piramide iznosi: V_cel = (a² · H) / 3 = (64 · 12) / 3 = 256 cm³.',
      'Presek na polovini visine daje gornju piramidu sa osnovnom ivicom a₁ = a / 2 = 4 cm i visinom H₁ = 6 cm.',
      'Zapremina gornje piramide: V_gor = (4² · 6) / 3 = 32 cm³ (tačno 1/8 od 256 cm³!).',
      'Zapremina donjeg dela (zarubljene piramide): V_donj = 256 − 32 = 224 cm³.'
    ],
    answer:'V_donj = 224 cm³.'
  },
  {
    id:'g8-ol-12',area:'obrtna-tela',rank:'opstinsko',
    title:'Arhimedov odnos: kupa, lopta i valjak',
    prompt:'U ravnostrani valjak (H = 2R) upisane su lopta poluprečnika R i kupa iste osnove i visine kao valjak. Odredi tačan odnos njihovih zapremina V_kup : V_lop : V_valj.',
    hint1:'U sve tri formule zameni H = 2R i podeli sve sa (R³π / 3)!',
    hint2:'Dobićeš čuveni Arhimedov odnos koji je bio uklesan i na njegovom spomeniku — tri mala uzastopna prirodna broja!',
    steps:[
      'Za valjak (H = 2R): V_valj = R²π · (2R) = 2R³π = (6/3)R³π.',
      'Za loptu poluprečnika R: V_lop = (4/3)R³π.',
      'Za kupu (r = R, H = 2R): V_kup = (R²π · 2R) / 3 = (2/3)R³π.',
      'Podelimo sva tri izraza sa (2/3)R³π: dobijamo čuveni odnos V_kup : V_lop : V_valj = 1 : 2 : 3!'
    ],
    answer:'V_kup : V_lop : V_valj = 1 : 2 : 3.'
  },
  {
    id:'g8-ol-13',area:'obrtna-tela',rank:'okruzno',
    title:'Rotacija pravouglog trougla oko hipotenuze',
    prompt:'Pravougli trougao kateta a = 6 cm i b = 8 cm obrće se za 360° oko svoje HIPOTENUZE c. Izračunaj površinu P i zapreminu V dobijenog tela (dve spojene kupe).',
    hint1:'Visina na hipotenuzu h_c = (a · b) / c postaje ZAJEDNIČKI POLUPREČNIK r obe kupe, a katete a i b postaju njihove izvodnice!',
    hint2:'Zbir visina dve kupe je tačno hipotenuza c = H₁ + H₂ = 10 cm ⇒ V = (r²π · (H₁ + H₂)) / 3 = (r²π · c) / 3!',
    steps:[
      'Hipotenuza je c = √(6² + 8²) = 10 cm. Zajednički poluprečnik obe kupe je visina h_c = (6 · 8) / 10 = 4,8 cm.',
      'Telo čine dve kupe spojene bazom, sa izvodnicama s₁ = 6 cm i s₂ = 8 cm, pa u površinu P ulaze SAMO oba omotača!',
      'P = rπs₁ + rπs₂ = rπ(s₁ + s₂) = 4,8 · π · (6 + 8) = 4,8 · 14π = 67,2π cm².',
      'V = (r²πH₁)/3 + (r²πH₂)/3 = (r²π · c) / 3 = (4,8² · 10 · π) / 3 = (230,4 / 3)π = 76,8π cm³.'
    ],
    answer:'P = 67,2π cm²,  V = 76,8π cm³.'
  },
  {
    id:'g8-ol-14',area:'mala-matura',rank:'opstinsko',
    title:'Olimpijska algebra: iz x + 1/x do x² + 1/(x²) i x⁴ + 1/(x⁴)',
    prompt:'Ako za realan broj x ≠ 0 važi x + 1/x = 4, izračunaj bez rešavanja po x tačnu vrednost:<br>a) x² + 1/(x²);   b) x⁴ + 1/(x⁴).',
    hint1:'Kvadriraj obe strane jednakosti x + 1/x = 4 pomoću kvadrata binoma — srednji član 2 · x · (1/x) je samo broj 2!',
    hint2:'Zatim isti trik ponovi još jednom na dobijenoj vrednosti za x² + 1/(x²)!',
    steps:[
      'Kvadriramo x + 1/x = 4: (x + 1/x)² = 16 ⇒ x² + 2 · x · (1/x) + 1/(x²) = 16.',
      'Pošto je x · (1/x) = 1, dobijamo x² + 2 + 1/(x²) = 16 ⇒ x² + 1/(x²) = 14.',
      'Ponovimo kvadriranje: (x² + 1/(x²))² = 14² = 196 ⇒ x⁴ + 2 + 1/(x⁴) = 196.',
      'Odatle dobijamo x⁴ + 1/(x⁴) = 194.'
    ],
    answer:'a) 14;  b) 194.'
  },
  {
    id:'g8-ol-15',area:'mala-matura',rank:'okruzno',
    title:'Koliko kuglica staje u valjak sa vodom (nivo vode)',
    prompt:'U cilindričnoj posudi poluprečnika r = 6 cm nalazi se voda do visine 10 cm. U posudu se ubace 3 metalne kugle poluprečnika R = 3 cm koje potpuno potonu. Za koliko centimetara će se podići nivo vode?',
    hint1:'Po Arhimedovom zakonu zapremina podignutog sloja vode (valjak poluprečnika r = 6 i visine Δh) jednaka je ukupnoj zapremini 3 kugle!',
    hint2:'Jednačina: 6² · π · Δh = 3 · (4/3) · 3³ · π — odmah skrati π i trojke!',
    steps:[
      'Zapremina jedne metalne kugle poluprečnika R = 3 cm je V₁ = (4/3) · 3³ · π = 36π cm³.',
      'Ukupna zapremina 3 kugle iznosi V_3 = 3 · 36π = 108π cm³.',
      'Podignuti sloj vode je valjak poluprečnika r = 6 cm i visine Δh: V_sloj = 6² · π · Δh = 36π · Δh.',
      'Izjednačimo: 36π · Δh = 108π ⇒ Δh = 108 / 36 = 3 cm (novi nivo vode je 13 cm).'
    ],
    answer:'Nivo vode će se podići za tačno 3 cm.'
  }
];

const TASKS=RAW_TASKS.map(t=>({
  id:t.id,
  area:t.area,
  rank:t.rank,
  title:pair(t.title),
  prompt:pair(t.prompt),
  hint1:pair(t.hint1),
  hint2:pair(t.hint2),
  steps:pairs(t.steps),
  answer:pair(t.answer)
}));

window.MatematikONOlympiadByGrade=window.MatematikONOlympiadByGrade||{};
window.MatematikONOlympiadByGrade[8]={
  grade:8,
  storeKey:STORE_KEY,
  areaLabels:AREA_LABELS,
  tasks:TASKS
};
})();
