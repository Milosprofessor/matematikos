(function(){
const H=window.MatematikONWorkbookHelpers;
if(!H)return;
const {pair,pairs}=H;

const STORE_KEY='matematikon-g6-olympiad-v1';

const AREA_LABELS={
  'celi-brojevi':pair('Celi brojevi','Цели бројеви'),
  'trougao':pair('Trougao','Троугао'),
  'racionalni-brojevi':pair('Racionalni brojevi','Рационални бројеви'),
  'cetvorougao':pair('Četvorougao','Четвороугао'),
  'povrsina':pair('Površina','Површина'),
  'proporcionalnost':pair('Proporcionalnost i procenti','Пропорционалност и проценти')
};

const RAW_TASKS=[
  {
    id:'g6-ol-01',area:'celi-brojevi',rank:'opstinsko',
    title:'Ugneždena apsolutna vrednost i zbir rešenja',
    prompt:'Reši u skupu celih brojeva jednačinu ||x − 3| − 5| = 2, a zatim izračunaj zbir svih njenih rešenja.',
    hint1:'Skidaj apsolutne zagrade spolja ka unutra: ako je |A| = 2, onda je A = 2 ili A = −2.',
    hint2:'Dobijaš dve jednačine: |x − 3| = 7 i |x − 3| = 3 — svaka daje po dva cela rešenja.',
    steps:[
      'Iz ||x − 3| − 5| = 2 sledi da je |x − 3| − 5 = 2 ili |x − 3| − 5 = −2.',
      'Prvi slučaj: |x − 3| = 7 ⇒ x − 3 = 7 ili x − 3 = −7 ⇒ x₁ = 10, x₂ = −4.',
      'Drugi slučaj: |x − 3| = 3 ⇒ x − 3 = 3 ili x − 3 = −3 ⇒ x₃ = 6, x₄ = 0.',
      'Zbir svih rešenja: (−4) + 0 + 6 + 10 = 12 (lepa provera: sva četiri rešenja su simetrična oko broja 3, pa je zbir 4 · 3 = 12).'
    ],
    answer:'Rešenja su −4, 0, 6 i 10; njihov zbir je 12.'
  },
  {
    id:'g6-ol-02',area:'celi-brojevi',rank:'opstinsko',
    title:'Proizvod pet različitih celih brojeva',
    prompt:'Proizvod pet međusobno različitih celih brojeva iznosi −12. Odredi tih pet brojeva i izračunaj njihov zbir.',
    hint1:'Broj 12 rastavi na činioce koristeći i jedinicu i negativne brojeve: 1, −1, 2, −2, 3, −3...',
    hint2:'Da bi proizvod pet različitih celih brojeva imao apsolutnu vrednost 12, najveći činioci ne mogu biti veliki — probaj parove suprotnih brojeva {−1, 1} i {−2, 2}!',
    steps:[
      'Da bismo dobili 5 različitih celih činilaca sa što manjim proizvodom apsolutnih vrednosti, najmanjih 5 celih brojeva po apsolutnoj vrednosti čiji proizvod nije 0 su: 1, −1, 2, −2 i 3 (ili −3).',
      'Proizvod apsolutnih vrednosti je 1 · 1 · 2 · 2 · 3 = 12 — čim bismo bilo koji činilac zamenili većim, apsolutna vrednost proizvoda bila bi veća od 12!',
      'Pošto je proizvod negativan (−12), broj negativnih činilaca mora biti neparan (dakle 3 negativna): −1, 1, −2, 2 i −3. Provera: (−1) · 1 · (−2) · 2 · (−3) = −12.',
      'Zbir tih pet brojeva je (−1) + 1 + (−2) + 2 + (−3) = −3.'
    ],
    answer:'Brojevi su −3, −2, −1, 1 i 2; njihov zbir je −3.'
  },
  {
    id:'g6-ol-03',area:'celi-brojevi',rank:'okruzno',
    title:'Naizmenični zbir do 2027',
    prompt:'Izračunaj bez digitrona vrednost izraza:<br>1 − 2 + 3 − 4 + 5 − 6 + ... + 2025 − 2026 + 2027.',
    hint1:'Grupiši uzastopne brojeve u parove počevši od 1 − 2, 3 − 4, ..., 2025 − 2026.',
    hint2:'Koliko parova ima do 2026? Svaki par vredi −1, a na kraju ostaje sam +2027!',
    steps:[
      'Prvih 2026 brojeva podelimo u parove: (1 − 2) + (3 − 4) + ... + (2025 − 2026) + 2027.',
      'Ukupno ima 2026 : 2 = 1013 parova, i svaki par ima vrednost −1.',
      'Zbir svih 1013 parova iznosi −1013.',
      'Dodamo poslednji sabirak: −1013 + 2027 = 1014 (provera grupisanjem od drugog člana: 1 + (−2+3) + ... + (−2026+2027) = 1 + 1013 = 1014).'
    ],
    answer:'1014.'
  },
  {
    id:'g6-ol-04',area:'trougao',rank:'opstinsko',
    title:'Ugao između simetrala dva ugla trougla',
    prompt:'U trouglu ABC ugao kod temena C iznosi γ = 64°. Simetrale unutrašnjih uglova kod temena A i B seku se u tački S. Izračunaj ugao ∠ASB.',
    hint1:'Ne moraš znati pojedinačno uglove α i β — dovoljan ti je njihov ZBIR α + β!',
    hint2:'U △ABS važi ∠ASB = 180° − (α/2 + β/2) = 180° − (α + β)/2.',
    steps:[
      'U △ABC zbir uglova je 180°, pa je α + β = 180° − γ = 180° − 64° = 116°.',
      'Simetrale dele uglove α i β na polovine, pa u △ABS uglovi kod A i B iznose α/2 i β/2.',
      'Njihov zbir je α/2 + β/2 = (α + β) / 2 = 116° : 2 = 58°.',
      'Zato je ∠ASB = 180° − 58° = 122° (opšta formula: ∠ASB = 90° + γ/2).'
    ],
    answer:'∠ASB = 122°.'
  },
  {
    id:'g6-ol-05',area:'trougao',rank:'opstinsko',
    title:'Koliko postoji celobrojnih jednakokrakih trouglova?',
    prompt:'Koliko postoji nepodudarnih jednakokrakih trouglova čije su sve dužine stranica celi brojevi (u cm), a obim im je tačno 20 cm?',
    hint1:'Neka je osnovica a i krak b: iz a + 2b = 20 sledi da je a = 20 − 2b (uvek paran broj!).',
    hint2:'Primeni nejednakost trougla: zbir dva kraka mora biti STROGO veći od osnovice (2b > a) i osnovica mora biti pozitivna (a > 0)!',
    steps:[
      'Iz obima a + 2b = 20 dobijamo a = 20 − 2b.',
      'Iz uslova da je osnovica pozitivna (a > 0): 20 − 2b > 0 ⇒ 2b < 20 ⇒ b < 10.',
      'Iz nejednakosti trougla (2b > a): 2b > 20 − 2b ⇒ 4b > 20 ⇒ b > 5.',
      'Celi brojevi b za koje važi 5 < b < 10 su b ∈ {6, 7, 8, 9}, što daje 4 trougla: (8, 6, 6), (6, 7, 7), (4, 8, 8) i (2, 9, 9).'
    ],
    answer:'Postoje tačno 4 takva jednakokraka trougla.'
  },
  {
    id:'g6-ol-06',area:'trougao',rank:'okruzno',
    title:'Ugao između visine i simetrale ugla trougla',
    prompt:'U trouglu ABC uglovi iznose α = 76° i β = 34°. Iz temena C povučene su visina CD i simetrala unutrašnjeg ugla CS. Izračunaj ugao ∠DCS.',
    hint1:'Prvo izračunaj ceo ugao γ kod temena C i njegovu polovinu ∠ACS = γ / 2.',
    hint2:'U pravouglom △ADC lako nalaziš ∠ACD = 90° − α, a zatim oduzmeš ∠ACS − ∠ACD!',
    steps:[
      'Izračunamo ugao kod temena C: γ = 180° − (76° + 34°) = 70°.',
      'Pošto je CS simetrala ugla γ, važi ∠ACS = 70° : 2 = 35°.',
      'U pravouglom trouglu △ADC (∠ADC = 90°) je ∠ACD = 90° − α = 90° − 76° = 14°.',
      'Traženi ugao je ∠DCS = ∠ACS − ∠ACD = 35° − 14° = 21° (opšta olimpijska formula: |α − β| / 2 = |76° − 34°| / 2 = 21°).'
    ],
    answer:'∠DCS = 21°.'
  },
  {
    id:'g6-ol-07',area:'racionalni-brojevi',rank:'opstinsko',
    title:'Lančani proizvod 2025 zagrada',
    prompt:'Izračunaj vrednost proizvoda:<br>(1 − 1/2) · (1 − 1/3) · (1 − 1/4) · ... · (1 − 1/2026).',
    hint1:'Izračunaj vrednost u prve četiri zagrade kao obične razlomke.',
    hint2:'Zapiši proizvod 1/2 · 2/3 · 3/4 · ... · 2025/2026 i primeti koje se brojke unakrsno skraćuju!',
    steps:[
      'Svaku zagradu zapišemo kao jedan razlomak: 1 − 1/2 = 1/2, 1 − 1/3 = 2/3, 1 − 1/4 = 3/4, ..., 1 − 1/2026 = 2025/2026.',
      'Dobijamo proizvod: (1/2) · (2/3) · (3/4) · ... · (2024/2025) · (2025/2026).',
      'Imenilac svakog razlomka skraćuje se sa brojiocem sledećeg (2 sa 2, 3 sa 3, ..., 2025 sa 2025).',
      'Ostaju samo prvi brojilac (1) i poslednji imenilac (2026): rezultat je 1/2026.'
    ],
    answer:'1/2026.'
  },
  {
    id:'g6-ol-08',area:'racionalni-brojevi',rank:'okruzno',
    title:'Dvojni razlomak u jednačini',
    prompt:'Reši jednačinu u skupu racionalnih brojeva (x ≠ 0):<br>1 − 2 / (3 − 4 / x) = −1.',
    hint1:'Posmatraj ceo razlomak 2 / (3 − 4/x) kao jednu nepoznatu: 1 − A = −1 ⇒ A = 2.',
    hint2:'Iz 2 / (3 − 4/x) = 2 dobijaš da imenilac mora biti jednak 1!',
    steps:[
      'Prebacimo 1 na desnu stranu (ili uočimo): 2 / (3 − 4/x) = 1 − (−1) = 2.',
      'Pošto je 2 podeljeno imeniteljem jednako 2, sam imenilac mora biti 1: 3 − 4/x = 1.',
      'Odavde je 4/x = 3 − 1 = 2.',
      'Zato je x = 4 : 2 = 2. Provera: 4/2 = 2 ⇒ 3 − 2 = 1 ⇒ 2/1 = 2 ⇒ 1 − 2 = −1 ✓.'
    ],
    answer:'x = 2.'
  },
  {
    id:'g6-ol-09',area:'racionalni-brojevi',rank:'okruzno',
    title:'Olimpijska jednačina sa velikim imeniocima',
    prompt:'Reši jednačinu u skupu racionalnih brojeva bez traženja NZS za imenioce:<br>(x + 1)/2024 + (x + 2)/2023 + (x + 3)/2022 = −3.',
    hint1:'Prebaci −3 na levu stranu i podeli ga kao +1 + 1 + 1 (po jedno +1 za svaki razlomak!).',
    hint2:'Saberi svaki razlomak sa 1: npr. (x + 1)/2024 + 1 = (x + 2025)/2024 — isti brojilac u sva tri razlomka!',
    steps:[
      'Prebacimo −3 na levu stranu kao 1 + 1 + 1: ((x + 1)/2024 + 1) + ((x + 2)/2023 + 1) + ((x + 3)/2022 + 1) = 0.',
      'Svaku zagradu svedemo na jedan razlomak: (x + 2025)/2024 + (x + 2025)/2023 + (x + 2025)/2022 = 0.',
      'Izvučemo zajednički činilac ispred zagrade: (x + 2025) · (1/2024 + 1/2023 + 1/2022) = 0.',
      'Pošto je zbir u drugoj zagradi strogo pozitivan (različit od 0), mora biti x + 2025 = 0 ⇒ x = −2025!'
    ],
    answer:'x = −2025.'
  },
  {
    id:'g6-ol-10',area:'cetvorougao',rank:'opstinsko',
    title:'Simetrala ugla u paralelogramu',
    prompt:'U paralelogramu ABCD stranica AB iznosi 7 cm. Simetrala unutrašnjeg ugla ∠BAD seče stranicu BC u tački E tako da je EC = 4 cm. Izračunaj obim paralelograma ABCD.',
    hint1:'Iskoristi da je AD ∥ BC i pronađi naizmenične uglove uz transverzalu AE!',
    hint2:'Dokazom da je ∠BEA = ∠BAE dobijaš da je △ABE jednakokraki sa BE = AB = 7 cm!',
    steps:[
      'Pošto je AE simetrala ugla ∠BAD, važi ∠BAE = ∠EAD.',
      'Zbog AD ∥ BC, uglovi ∠EAD i ∠BEA su naizmenični na transverzali AE, pa su jednaki: ∠BEA = ∠EAD = ∠BAE.',
      'Dakle △ABE ima dva jednaka ugla, pa je jednakokraki: BE = AB = 7 cm.',
      'Stranica BC = BE + EC = 7 + 4 = 11 cm ⇒ obim je O = 2 · (7 + 11) = 36 cm.'
    ],
    answer:'O = 36 cm.'
  },
  {
    id:'g6-ol-11',area:'cetvorougao',rank:'okruzno',
    title:'Rastojanje između središta dijagonala trapeza',
    prompt:'Osnovice trapeza ABCD (AB ∥ CD) iznose a = 17 cm i b = 9 cm. Tačke P i Q su redom središta dijagonala AC i BD. Izračunaj dužinu duži PQ.',
    hint1:'Povuci srednju liniju trapeza MN (M je središte AD, N je središte BC) — ona prolazi tačno kroz P i Q!',
    hint2:'U △ADC duž MP je srednja linija (pa je MP = b/2), a u △BCD je QN = b/2!',
    steps:[
      'Neka su M i N središta krakova AD i BC. Srednja linija MN = (a + b) / 2 = (17 + 9) / 2 = 13 cm paralelna je osnovicama i polovi obe dijagonale (prolazi kroz P i Q).',
      'U △ADC duž MP spaja središta stranica AD i AC, pa je MP = b / 2 = 4,5 cm.',
      'Slično, u △BCD je QN = b / 2 = 4,5 cm.',
      'Zato je PQ = MN − MP − QN = 13 − 4,5 − 4,5 = 4 cm (opšta formula: PQ = (a − b) / 2).'
    ],
    answer:'PQ = 4 cm.'
  },
  {
    id:'g6-ol-12',area:'povrsina',rank:'opstinsko',
    title:'Četiri trougla nastala dijagonalama četvorougla',
    prompt:'Dijagonale konveksnog četvorougla ABCD seku se u tački O. Površine tri nastala trougla su P(△AOB) = 12 cm², P(△BOC) = 18 cm² i P(△COD) = 27 cm². Izračunaj površinu △AOD i ukupnu površinu četvorougla.',
    hint1:'Trouglovi △AOB i △BOC imaju ZAJEDNIČKU visinu iz temena B — odnos njihovih površina jednak je odnosu osnovica AO : OC!',
    hint2:'Isto važi za △AOD i △COD (zajednička visina iz D), pa važi P(△AOB) · P(△COD) = P(△BOC) · P(△AOD)!',
    steps:[
      '△AOB i △BOC imaju zajedničku visinu spuštenu iz B na AC, pa je AO : OC = P(△AOB) : P(△BOC) = 12 : 18 = 2 : 3.',
      '△AOD i △COD imaju zajedničku visinu iz D na AC, pa je P(△AOD) : P(△COD) = AO : OC = 2 : 3.',
      'Odavde je P(△AOD) : 27 = 2 : 3 ⇒ P(△AOD) = (2 · 27) / 3 = 18 cm² (provera: 12 · 27 = 18 · 18 = 324 ✓).',
      'Ukupna površina četvorougla: P = 12 + 18 + 27 + 18 = 75 cm².'
    ],
    answer:'P(△AOD) = 18 cm², a ukupna površina je 75 cm².'
  },
  {
    id:'g6-ol-13',area:'povrsina',rank:'okruzno',
    title:'Četiri pravougaonika i magija obima',
    prompt:'Veliki pravougaonik podeljen je dvema pravama (jednom paralelnom dužini, drugom širini) na četiri manja pravougaonika. Obimi tri od njih iznose 18 cm, 24 cm i 30 cm, pri čemu su pravougaonici obima 18 cm i 30 cm dijagonalno naspramni. Odredi obim četvrtog pravougaonika i obim velikog pravougaonika.',
    hint1:'Obeleži odsečke na dužini sa a₁, a₂ i na širini sa b₁, b₂ — napiši zbir obima dva dijagonalno naspramna pravougaonika!',
    hint2:'Primetiti da je O₁ + O₃ = 2(a₁ + b₁) + 2(a₂ + b₂) = 2(a₁ + a₂ + b₁ + b₂) = obim celog velikog pravougaonika!',
    steps:[
      'Neka prave dele dužinu na a₁ i a₂, a širinu na b₁ i b₂. Tada su obimi četiri mala pravougaonika 2(a₁ + b₁), 2(a₂ + b₁), 2(a₂ + b₂) i 2(a₁ + b₂).',
      'Zbir obima dva dijagonalno naspramna pravougaonika jednak je 2(a₁ + b₁ + a₂ + b₂) = O_vel!',
      'Pošto su pravougaonici od 18 cm i 30 cm dijagonalno naspramni, obim velikog pravougaonika je O_vel = 18 + 30 = 48 cm.',
      'Isti zbir moraju imati i preostala dva dijagonalno naspramna: 24 + O₄ = 48 ⇒ O₄ = 24 cm.'
    ],
    answer:'Obim četvrtog pravougaonika je 24 cm, a velikog 48 cm.'
  },
  {
    id:'g6-ol-14',area:'proporcionalnost',rank:'opstinsko',
    title:'Sušenje pečuraka (zamka procenta vode)',
    prompt:'Sveže pečurke sadrže 90% vode. Posle sušenja, suve pečurke sadrže samo 20% vode. Koliko kilograma suvih pečuraka se dobije sušenjem 16 kg svežih pečuraka?',
    hint1:'Voda isparava, ali SUVA MATERIJA (ono što nije voda) ostaje POTPUNO ISTA po masi!',
    hint2:'U 16 kg svežih pečuraka suva materija čini 10% (= 1,6 kg), a u suvim pečurkama ta ista masa čini 80%!',
    steps:[
      'U svežim pečurkama ima 90% vode, što znači da suva materija čini 100% − 90% = 10%.',
      'Masa suve materije u 16 kg svežih pečuraka je 10% od 16 kg = 1,6 kg.',
      'Pri sušenju isparava samo voda — masa suve materije ostaje 1,6 kg, a u suvim pečurkama ona čini 100% − 20% = 80%!',
      'Ako je 80% mase suvih pečuraka jednako 1,6 kg, onda je 100% jednako 1,6 : 0,80 = 2 kg.'
    ],
    answer:'Dobije se tačno 2 kg suvih pečuraka.'
  },
  {
    id:'g6-ol-15',area:'proporcionalnost',rank:'okruzno',
    title:'Dve slavine pune, treća prazni bazen',
    prompt:'Prva slavina sama napuni prazan bazen za 6 sati, druga sama za 4 sata, dok treća (odvodna) slavina potpuno isprazni pun bazen za 12 sati. Za koliko sati će se napuniti prazan bazen ako se sve tri slavine otvore istovremeno?',
    hint1:'Odredi koliki deo celog bazena svaka slavina napuni (ili isprazni) za TAČNO 1 SAT!',
    hint2:'Za 1 sat zajedno napune 1/6 + 1/4 − 1/12 bazena — izračunaj taj razlomak!',
    steps:[
      'Za 1 sat prva slavina napuni 1/6 bazena, druga 1/4 bazena, a odvodna isprazni 1/12 bazena.',
      'Kada su sve tri otvorene istovremeno, za 1 sat u bazenu ostane: 1/6 + 1/4 − 1/12.',
      'Svedemo na zajednički imenilac 12: (2 + 3 − 1) / 12 = 4 / 12 = 1/3 bazena za 1 sat.',
      'Pošto se za 1 sat napuni trećina bazena, ceo bazen (3/3) napuniće se za tačno 3 sata.'
    ],
    answer:'Za tačno 3 sata.'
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
window.MatematikONOlympiadByGrade[6]={
  grade:6,
  storeKey:STORE_KEY,
  areaLabels:AREA_LABELS,
  tasks:TASKS
};
})();
