(function(){
const H=window.MatematikONWorkbookHelpers;
if(!H)return;
const {pair,pairs}=H;

const STORE_KEY='matematikon-g7-olympiad-v1';

const AREA_LABELS={
  'realni-brojevi':pair('Realni brojevi i koren','Реални бројеви и корен'),
  'pitagora':pair('Pitagorina teorema','Питагорина теорема'),
  'stepeni':pair('Stepeni i standardni zapis','Степени и стандардни запис'),
  'mnogougao':pair('Mnogougao','Многоугао'),
  'polinomi':pair('Polinomi i rastavljanje','Полиноми и растављање'),
  'krug-podaci':pair('Krug, rotacija i podaci','Круг, ротација и подаци')
};

const RAW_TASKS=[
  {
    id:'g7-ol-01',area:'realni-brojevi',rank:'opstinsko',
    title:'Dvostruki kvadratni koreni i magičan zbir',
    prompt:'Izračunaj bez digitrona tačnu vrednost realnog broja:<br>A = √(7 + 4√3) + √(7 − 4√3).',
    hint1:'Pokušaj da izraz 7 + 4√3 zapišeš kao kvadrat binoma (a + b√3)², ili kvadriraj ceo izraz A!',
    hint2:'Primetite da je (2 + √3)² = 4 + 4√3 + 3 = 7 + 4√3 i (2 − √3)² = 7 − 4√3 (pri čemu je 2 > √3)!',
    steps:[
      'Zapišemo potkorene izraze kao kvadrate binoma: 7 + 4√3 = 2² + 2·2·√3 + (√3)² = (2 + √3)² i 7 − 4√3 = (2 − √3)².',
      'Primenimo pravilo √(t²) = |t|: √((2 + √3)²) = 2 + √3 i √((2 − √3)²) = |2 − √3| = 2 − √3 (jer je 2 = √4 > √3).',
      'Saberemo: A = (2 + √3) + (2 − √3) = 4.',
      'Drugi način (kvadriranjem): A² = (7 + 4√3) + (7 − 4√3) + 2√(49 − 48) = 14 + 2 = 16 ⇒ pošto je A > 0, dobijamo A = 4.'
    ],
    answer:'A = 4.'
  },
  {
    id:'g7-ol-02',area:'realni-brojevi',rank:'opstinsko',
    title:'Teleskopski zbir od 99 razlomaka sa korenima',
    prompt:'Izračunaj tačnu vrednost zbira:<br>S = 1/(√1 + √2) + 1/(√2 + √3) + 1/(√3 + √4) + … + 1/(√99 + √100).',
    hint1:'Racionališi prvi razlomak 1/(√1 + √2) množenjem i brojioca i imenioca sa (√2 − √1)!',
    hint2:'Svaki sabirak 1/(√k + √(k+1)) postaje razlika √(k + 1) − √k, pa se svi srednji koreni međusobno poništavaju!',
    steps:[
      'Racionališemo opšti sabirak koristeći razliku kvadrata: 1/(√k + √(k+1)) = (√(k+1) − √k) / ((k + 1) − k) = √(k+1) − √k.',
      'Zapišemo zbir svih 99 sabiraka: S = (√2 − √1) + (√3 − √2) + (√4 − √3) + … + (√100 − √99).',
      'Svi unutrašnji koreni (+√2 i −√2, +√3 i −√3, …, +√99 i −√99) međusobno se potiru (teleskopsko skraćivanje)!',
      'Ostaju samo prvi i poslednji član: S = √100 − √1 = 10 − 1 = 9.'
    ],
    answer:'S = 9.'
  },
  {
    id:'g7-ol-03',area:'realni-brojevi',rank:'okruzno',
    title:'Zbir nenegativnih izraza jednak nuli',
    prompt:'Odredi realne brojeve x, y i z koji zadovoljavaju jednačinu:<br>(x − 3)² + |y + 2| + √(z − 5) = 0, a zatim izračunaj vrednost izraza x² + y² + z².',
    hint1:'Može li kvadrat (x − 3)², apsolutna vrednost |y + 2| ili kvadratni koren √(z − 5) ikada biti negativan u skupu R?',
    hint2:'Zbir tri nenegativna broja jednak je 0 AKO I SAMO AKO je svaki od njih pojedinačno jednak 0!',
    steps:[
      'U skupu realnih brojeva R uvek važi: (x − 3)² ≥ 0, |y + 2| ≥ 0 i √(z − 5) ≥ 0.',
      'Da bi zbir tri nenegativna broja bio 0, svaki sabirak mora biti tačno 0: (x − 3)² = 0, |y + 2| = 0 i √(z − 5) = 0.',
      'Odatle dobijamo jedinstveno rešenje: x = 3, y = −2 i z = 5.',
      'Tražena vrednost: x² + y² + z² = 3² + (−2)² + 5² = 9 + 4 + 25 = 38.'
    ],
    answer:'x = 3, y = −2, z = 5;  x² + y² + z² = 38.'
  },
  {
    id:'g7-ol-04',area:'pitagora',rank:'opstinsko',
    title:'Najkraći put sa odbijanjem od x-ose',
    prompt:'U koordinatnom sistemu date su tačke A(1, 2) i B(7, 6). Izračunaj najmanju moguću dužinu prelomljene linije |AP| + |PB|, gde je P proizvoljna tačka na x-osi.',
    hint1:'Preslikaj tačku B(7, 6) osnom simetrijom u odnosu na x-osu u tačku B′(7, −6).',
    hint2:'Za svaku tačku P na x-osi važi |PB| = |PB′|, pa je |AP| + |PB| = |AP| + |PB′| ≥ |AB′|!',
    steps:[
      'Tačka B′ simetrična tački B(7, 6) u odnosu na x-osu ima koordinate B′(7, −6).',
      'Pošto je x-osa simetrala duži BB′, za svaku tačku P na x-osi važi |PB| = |PB′|.',
      'Po nejednakosti trougla, |AP| + |PB| = |AP| + |PB′| najmanje je kada A, P i B′ leže na istoj pravoj, tj. iznosi tačno |AB′|.',
      'Pitagorinom teoremom u koordinatama: Δx = 7 − 1 = 6, Δy = −6 − 2 = −8 ⇒ |AB′| = √(6² + (−8)²) = √100 = 10.'
    ],
    answer:'Najmanja dužina iznosi 10 (postiže se za P(2,5; 0)).'
  },
  {
    id:'g7-ol-05',area:'pitagora',rank:'opstinsko',
    title:'Površina pravouglog trougla iz obima i hipotenuze',
    prompt:'Pravougli trougao ima hipotenuzu c = 13 cm i obim O = 30 cm. Izračunaj površinu P tog trougla bez pojedinačnog traženja kateta.',
    hint1:'Iz obima dobijaš zbir kateta a + b = 17 cm, a iz Pitagorine teoreme a² + b² = 169.',
    hint2:'Kvadriraj jednakost a + b = 17 pomoću kvadrata binoma (a + b)² = a² + 2ab + b²!',
    steps:[
      'Iz obima a + b + c = 30 sledi a + b = 30 − 13 = 17 cm.',
      'Iz Pitagorine teoreme za pravougli trougao važi a² + b² = c² = 13² = 169.',
      'Kvadriramo zbir kateta: (a + b)² = 17² ⇒ a² + 2ab + b² = 289.',
      'Zamenimo a² + b² = 169: 169 + 2ab = 289 ⇒ 2ab = 120 ⇒ ab = 60 ⇒ P = (a · b) / 2 = 30 cm².'
    ],
    answer:'P = 30 cm².'
  },
  {
    id:'g7-ol-06',area:'pitagora',rank:'okruzno',
    title:'Hipokratovi polumeseci nad pravouglim trouglom',
    prompt:'Nad katetama a = 6 cm i b = 8 cm pravouglog trougla ABC konstruisani su polukrugovi spolja, a nad hipotenuzom c = 10 cm polukrug ka strani trougla (koji prolazi kroz teme C). Izračunaj zbir površina dva polumeseca izvan velikog polukruga.',
    hint1:'Ukupna površina figure je P_△ + P_polukrug(a) + P_polukrug(b), a od toga oduzimaš P_polukrug(c)!',
    hint2:'Uporedi zbir površina dva manja polukruga sa površinom velikog polukruga koristeći a² + b² = c²!',
    steps:[
      'Površina polukruga nad prečnikom d iznosi (1/2) · (d/2)² · π = (d² · π) / 8.',
      'Zbir površina dva polumeseca je: P_m = P_△ + (a²π)/8 + (b²π)/8 − (c²π)/8 = P_△ + ((a² + b² − c²) · π) / 8.',
      'Po Pitagorinoj teoremi u pravouglom △ABC važi a² + b² − c² = 0, pa se SVI članovi sa brojem π potpuno potiru!',
      'Zato je zbir površina polumeseca jednak tačno površini trougla: P_m = P_△ = (6 · 8) / 2 = 24 cm².'
    ],
    answer:'Tačno 24 cm² (jednako površini trougla, bez broja π!).'
  },
  {
    id:'g7-ol-07',area:'stepeni',rank:'opstinsko',
    title:'Poslednja cifra zbira velikih stepena',
    prompt:'Odredi poslednju cifru (cifru jedinica) prirodnog broja:<br>N = 3²⁰²⁷ + 7²⁰²⁷ + 2²⁰²⁶.',
    hint1:'Ispiši poslednje cifre prvih pet stepena za osnove 3, 7 i 2 — uočićeš da se svaka ponavlja u ciklusu od 4!',
    hint2:'Podeli izložioce 2027 i 2026 brojem 4 i pogledaj ostatke (2027 = 4 · 506 + 3; 2026 = 4 · 506 + 2)!',
    steps:[
      'Poslednje cifre stepena broja 3 ponavljaju se u ciklusu od 4: (3, 9, 7, 1). Pošto je 2027 = 4 · 506 + 3, broj 3²⁰²⁷ završava se cifrom 7.',
      'Poslednje cifre stepena broja 7 imaju ciklus (7, 9, 3, 1). Za ostatak 3, broj 7²⁰²⁷ završava se cifrom 3.',
      'Poslednje cifre stepena broja 2 imaju ciklus (2, 4, 8, 6). Pošto je 2026 = 4 · 506 + 2, broj 2²⁰²⁶ završava se cifrom 4.',
      'Saberemo poslednje cifre: 7 + 3 + 4 = 14 ⇒ poslednja cifra broja N je 4.'
    ],
    answer:'Poslednja cifra je 4.'
  },
  {
    id:'g7-ol-08',area:'stepeni',rank:'okruzno',
    title:'Koliko cifara ima ogroman proizvod stepena?',
    prompt:'Bez korišćenja digitrona odredi tačan broj cifara prirodnog broja:<br>A = 4¹⁵ · 5²⁸.',
    hint1:'Pretvori osnovu 4 u stepen broja 2 (4¹⁵ = 2³⁰), a zatim upari dvojke i petice u stepene broja 10!',
    hint2:'Izdvoji (2 · 5)²⁸ = 10²⁸ — šta ostaje ispred kao prvi činilac?',
    steps:[
      'Zapišemo 4¹⁵ kao stepen broja 2: 4¹⁵ = (2²)¹⁵ = 2³⁰.',
      'Rastavimo 2³⁰ = 2² · 2²⁸ da bismo izjednačili izložioce sa 5²⁸.',
      'A = 2² · 2²⁸ · 5²⁸ = 4 · (2 · 5)²⁸ = 4 · 10²⁸.',
      'Broj 4 · 10²⁸ zapisuje se kao cifra 4 praćena sa tačno 28 nula ⇒ ima ukupno 1 + 28 = 29 cifara!'
    ],
    answer:'Broj A ima tačno 29 cifara.'
  },
  {
    id:'g7-ol-09',area:'mnogougao',rank:'opstinsko',
    title:'Dva pravilna mnogougla i razlika uglova od 15°',
    prompt:'Unutrašnji ugao pravilnog (n + 2)-ugla za 15° je veći od unutrašnjeg ugla pravilnog n-ugla. Odredi broj stranica n i nazive oba mnogougla.',
    hint1:'Umesto komplikovane formule za unutrašnji ugao, pređi na SPOLJAŠNJE uglove: ako je unutrašnji veći za 15°, spoljašnji je MANJI za 15°!',
    hint2:'Postavi jednačinu 360°/n − 360°/(n + 2) = 15° i podeli celu jednačinu sa 15°!',
    steps:[
      'Pošto je αₙ + α₁ = 180°, razlika unutrašnjih uglova jednaka je razlici spoljašnjih (u obrnutom redosledu): 360°/n − 360°/(n + 2) = 15°.',
      'Podelimo celu jednačinu sa 15°: 24/n − 24/(n + 2) = 1.',
      'Svedemo levu stranu na zajednički imenilac n(n + 2): [24(n + 2) − 24n] / [n(n + 2)] = 1 ⇒ 48 = n(n + 2).',
      'Tražimo dva prirodna broja razlike 2 čiji je proizvod 48: 6 · 8 = 48 ⇒ n = 6 (pravilan šestougao, α₆ = 120°) i n + 2 = 8 (pravilan osmougao, α₈ = 135°).'
    ],
    answer:'n = 6 (pravilan šestougao i pravilan osmougao).'
  },
  {
    id:'g7-ol-10',area:'mnogougao',rank:'okruzno',
    title:'Zaboravljeni ugao konveksnog mnogougla',
    prompt:'Učenik je sabrao sve unutrašnje uglove jednog konveksnog mnogougla osim jednog ugla i dobio zbir 1700°. Koliko stranica ima taj mnogougao i koliki je zaboravljeni ugao?',
    hint1:'U svakom konveksnom mnogouglu svaki unutrašnji ugao φ je strogo između 0° i 180° (0° < φ < 180°)!',
    hint2:'Zbir Sₙ = 1700° + φ mora biti umnožak broja 180° — koji je JEDINI sadržalac broja 180° između 1700° i 1880°?',
    steps:[
      'Neka je φ zaboravljeni unutrašnji ugao. Pošto je mnogougao konveksan, važi 0° < φ < 180°.',
      'Ukupan zbir svih unutrašnjih uglova je Sₙ = 1700° + φ, pa važi 1700° < Sₙ < 1880°.',
      'Znamo da je Sₙ = (n − 2) · 180° (deljivo sa 180°). Jedini sadržalac broja 180° u intervalu (1700°, 1880°) je 10 · 180° = 1800°!',
      'Zato je n − 2 = 10 ⇒ n = 12 (dvanaestougao), a zaboravljeni ugao iznosi φ = 1800° − 1700° = 100°.'
    ],
    answer:'Dvanaestougao (n = 12), zaboravljeni ugao iznosi 100°.'
  },
  {
    id:'g7-ol-11',area:'polinomi',rank:'opstinsko',
    title:'Čuveni trik sa x + 1/x',
    prompt:'Za realan broj x ≠ 0 važi x + 1/x = 5. Bez rešavanja jednačine po x izračunaj tačne vrednosti:<br>a) x² + 1/x²;   b) x⁴ + 1/x⁴.',
    hint1:'Kvadriraj obe strane jednakosti x + 1/x = 5 pomoću kvadrata binoma (a + b)²!',
    hint2:'Primetite da je dvostruki proizvod 2 · x · (1/x) = 2 — promenljiva x se potpuno skraćuje!',
    steps:[
      'Kvadriramo jednakost x + 1/x = 5: (x + 1/x)² = 5² ⇒ x² + 2 · x · (1/x) + 1/x² = 25.',
      'Pošto je x · (1/x) = 1, dobijamo x² + 2 + 1/x² = 25 ⇒ x² + 1/x² = 23.',
      'Sada na isti način kvadriramo x² + 1/x² = 23: x⁴ + 2 · x² · (1/x²) + 1/x⁴ = 23² = 529.',
      'Odatle je x⁴ + 1/x⁴ = 529 − 2 = 527.'
    ],
    answer:'a) 23;  b) 527.'
  },
  {
    id:'g7-ol-12',area:'polinomi',rank:'opstinsko',
    title:'Dokaz deljivosti rastavljanjem na činioce',
    prompt:'Rastavljanjem polinoma na činioce dokaži:<br>a) Za svaki ceo broj n broj n³ − n je deljiv sa 6.<br>b) Za svaki neparan ceo broj n broj n² − 1 je deljiv sa 8.',
    hint1:'U a) izvuci n pa primeni razliku kvadrata — dobićeš proizvod TRI uzastopna cela broja!',
    hint2:'U b) zapiši neparan broj kao n = 2k + 1 i rastavi n² − 1 = (n − 1)(n + 1)!',
    steps:[
      'a) Rastavljamo: n³ − n = n(n² − 1) = (n − 1) · n · (n + 1).',
      'a) Ovo je proizvod tri uzastopna cela broja: bar jedan od njih je paran (deljiv sa 2), a tačno jedan je deljiv sa 3 ⇒ proizvod je uvek deljiv sa 2 · 3 = 6!',
      'b) Neka je n = 2k + 1 (k ∈ Z). Tada je n² − 1 = (n − 1)(n + 1) = 2k · (2k + 2) = 4 · k · (k + 1).',
      'b) Brojevi k i k + 1 su dva uzastopna cela broja, pa je jedan od njih paran ⇒ k(k + 1) je deljivo sa 2 ⇒ 4 · k(k + 1) je uvek deljivo sa 4 · 2 = 8!'
    ],
    answer:'Dokazano rastavljanjem: n³ − n = (n−1)n(n+1) deljivo sa 6; (2k+1)² − 1 = 4k(k+1) deljivo sa 8.'
  },
  {
    id:'g7-ol-13',area:'polinomi',rank:'okruzno',
    title:'Diofantova jednačina sa razlikom kvadrata',
    prompt:'Odredi sve parove prirodnih brojeva (x, y) koji zadovoljavaju jednačinu:<br>x² − y² = 24.',
    hint1:'Rastavi levu stranu pomoću razlike kvadrata: (x − y)(x + y) = 24.',
    hint2:'Brojevi (x − y) i (x + y) su iste parnosti (njihov zbir je paran 2x!) — zato OBA činioca broja 24 moraju biti PARNA, uz x − y < x + y!',
    steps:[
      'Rastavljamo: (x − y)(x + y) = 24. Kako su x, y ∈ N, važi x + y > 0, pa i x − y > 0 i x − y < x + y.',
      'Zbir činilaca je (x − y) + (x + y) = 2x (paran broj), pa su (x − y) i (x + y) ISTE PARNOSTI — kako im je proizvod 24 (paran), oba moraju biti PARNA!',
      'Svi parovi parnih činilaca broja 24 (manji · veći) su: 2 · 12 i 4 · 6.',
      'Slučaj 1: x − y = 2, x + y = 12 ⇒ 2x = 14 ⇒ x = 7, y = 5 (49 − 25 = 24 ✓). Slučaj 2: x − y = 4, x + y = 6 ⇒ x = 5, y = 1 (25 − 1 = 24 ✓).'
    ],
    answer:'Postoje tačno dva para prirodnih brojeva: (7, 5) i (5, 1).'
  },
  {
    id:'g7-ol-14',area:'krug-podaci',rank:'opstinsko',
    title:'Krug upisan u pravougli trougao',
    prompt:'Katete pravouglog trougla iznose a = 6 cm i b = 8 cm. Izračunaj poluprečnik r upisane kružnice tog trougla i površinu upisanog kruga.',
    hint1:'Prvo izračunaj hipotenuzu c = 10 cm, a zatim iskoristi jednakost tangentnih duži iz temena A, B i C (ili P = r · s)!',
    hint2:'Kod pravouglog trougla u temenu pravog ugla nastaje kvadrat stranice r, pa važi formula r = (a + b − c) / 2!',
    steps:[
      'Pitagorinom teoremom nalazimo hipotenuzu: c = √(6² + 8²) = √100 = 10 cm.',
      'Poluprečnici do dodirnih tačaka na katetama prave kvadrat stranice r kod temena pravog ugla, pa su preostali delovi kateta (a − r) i (b − r).',
      'Pošto su tangentne duži iz istog temena jednake, hipotenuza je c = (a − r) + (b − r) ⇒ 2r = a + b − c ⇒ r = (6 + 8 − 10) / 2 = 2 cm.',
      'Površina upisanog kruga: P = r²π = 2²π = 4π cm² (provera preko P_△ = r·s: 24 = 2 · 12 ✓).'
    ],
    answer:'r = 2 cm,  P = 4π cm².'
  },
  {
    id:'g7-ol-15',area:'krug-podaci',rank:'okruzno',
    title:'Tri dodirna kruga i prostor između njih',
    prompt:'Tri podudarna kruga poluprečnika r = 6 cm dodiruju se spolja dva po dva. Izračunaj tačnu površinu zatvorene oblasti između ta tri kruga.',
    hint1:'Spoji centre O₁, O₂ i O₃ ta tri kruga — kakav trougao dobijaš i kolika je njegova stranica?',
    hint2:'Od površine jednakostraničnog trougla stranice 2r oduzmi površine TRI kružna isečka ugla po 60° (zajedno 180° = polukrug)!',
    steps:[
      'Rastojanje svaka dva centra iznosi r + r = 2r = 12 cm, pa centri O₁, O₂, O₃ grade jednakostranični trougao stranice a = 12 cm.',
      'Površina trougla △O₁O₂O₃ iznosi: P_△ = (a²√3) / 4 = (144√3) / 4 = 36√3 cm².',
      'Unutar trougla leže tri kružna isečka poluprečnika r = 6 cm sa uglovima od po 60°. Zajedno čine ugao 3 · 60° = 180° — tačno POLOVINU kruga!',
      'Površina tri isečka: P_3i = (r²π) / 2 = 18π cm² ⇒ tražena površina je P = 36√3 − 18π cm² (≈ 5,8 cm²).'
    ],
    answer:'P = (36√3 − 18π) cm² (ili 18(2√3 − π) cm²).'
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
window.MatematikONOlympiadByGrade[7]={
  grade:7,
  storeKey:STORE_KEY,
  areaLabels:AREA_LABELS,
  tasks:TASKS
};
})();
