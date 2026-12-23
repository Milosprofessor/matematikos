(function(){
const G8=window.MatematikONG8Catalog;
if(!G8)return;
const L=(lat,cyrl)=>[lat,cyrl];

const topicTitles={
  'g8-tacka-prava-ravan':L('Tačka, prava i ravan u prostoru','Тачка, права и раван у простору'),
  'g8-kocka-kvadar':L('Kocka i kvadar (D, P i V)','Коцка и квадар (D, P и V)'),
  'g8-prava-prizma':L('Prava prizma','Права призма'),
  'g8-pravilna-prizma':L('Pravilna prizma (n = 3, 4, 6)','Правилна призма (n = 3, 4, 6)'),
  'g8-piramida-elementi':L('Piramida — elementi i karakteristični trouglovi','Пирамида — елементи и карактеристични троуглови'),
  'g8-cetvorostrana-piramida':L('Pravilna četvorostrana piramida','Правилна четворострана пирамида'),
  'g8-trostrana-sestostrana-piramida':L('Pravilna trostrana i šestostrana piramida','Правилна тространа и шестострана пирамида'),
  'g8-slozeni-prizma-piramida':L('Složeni zadaci sa prizmom i piramidom','Сложени задаци са призмом и пирамидом')
};

const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});

const REL_CHOICES=[
  {value:'Paralelne',label:L('Paralelne (leže u istoj ravni, bez preseka)','Паралелне (леже у истој равни, без пресека)')},
  {value:'Seku se',label:L('Seku se u jednoj tački','Секу се у једној тачки')},
  {value:'Mimoilazne',label:L('Mimoilazne (ne leže u istoj ravni)','Мимоилазне (не леже у истој равни)')}
];

const templates=[
  /* 1. Tačka, prava i ravan u prostoru (15 varijanti) */
  C('pp1-b-rel','basic','g8-tacka-prava-ravan',[
    ['AB i C₁D₁','Paralelne','AB ∥ CD i CD ∥ C₁D₁ ⇒ paralelne prave.','AB ∥ CD и CD ∥ C₁D₁ ⇒ паралелне праве.'],
    ['AB i CC₁','Mimoilazne','Ne leže u istoj ravni, ne seku se i nisu paralelne ⇒ mimoilazne!','Не леже у истој равни, не секу се и нису паралелне ⇒ мимоилазне!'],
    ['AB i BC','Seku se','Imaju zajedničko teme B ⇒ seku se pod pravim uglom.','Имају заједничко теме B ⇒ секу се под правим углом.'],
    ['AA₁ i CD','Mimoilazne','Vertikalna AA₁ i suprotna donja CD ne leže u istoj ravni ⇒ mimoilazne!','Вертикална AA₁ и супротна доња CD не леже у истој равни ⇒ мимоилазне!'],
    ['AD i B₁C₁','Paralelne','AD ∥ BC i BC ∥ B₁C₁ ⇒ paralelne prave.','AD ∥ BC и BC ∥ B₁C₁ ⇒ паралелне праве.']
  ],v=>({
    prompt:L(`Na kocki ABCDA₁B₁C₁D₁ kakav je međusobni položaj pravih <b>${v[0]}</b>?`,
             `На коцки ABCDA₁B₁C₁D₁ какав је међусобни положај правих <b>${v[0].replace(' i ',' и ')}</b>?`),
    answer:v[1],
    choices:REL_CHOICES,
    hint:L('Zamisli kocku (učionicu): proveri da li imaju zajedničko teme, da li su istog pravca ili su u različitim ravnima!','Замисли коцку (учионицу): провери да ли имају заједничко теме, да ли су истог правца или су у различитим равнима!'),
    steps:[L(v[2],v[3])]
  })),
  N('pp1-m-proj','medium','g8-tacka-prava-ravan',[
    [13,5,12],
    [15,9,12],
    [17,8,15],
    [10,6,8],
    [25,7,24]
  ],v=>({
    prompt:L(`Kraj A duži AB dužine <b>${v[0]} cm</b> leži u ravni α, a kraj B je na rastojanju <b>${v[1]} cm</b> od ravni α. Izračunaj dužinu ortogonalne projekcije duži AB na α (u cm).`,
             `Крај A дужи AB дужине <b>${v[0]} cm</b> лежи у равни α, а крај B је на растојању <b>${v[1]} cm</b> од равни α. Израчунај дужину ортогоналне пројекције дужи AB на α (у cm).`),
    answer:v[2],
    hint:L('Duž d je hipotenuza, rastojanje h je kateta ⇒ projekcija p = √(d² − h²)!','Дуж d је хипотенуза, растојање h је катета ⇒ пројекција p = √(d² − h²)!'),
    steps:[L(`p = √(${v[0]}² − ${v[1]}²) = √(${v[0]*v[0]} − ${v[1]*v[1]}) = ${v[2]} cm.`,`p = √(${v[0]}² − ${v[1]}²) = √(${v[0]*v[0]} − ${v[1]*v[1]}) = ${v[2]} cm.`)]
  })),
  N('pp1-a-proj2','advanced','g8-tacka-prava-ravan',[
    [10,2,8,8],
    [13,3,8,12],
    [25,4,11,24],
    [17,2,10,15],
    [15,1,10,12]
  ],v=>({
    prompt:L(`Krajevi duži AB dužine <b>${v[0]} cm</b> nalaze se sa <b>iste strane</b> ravni α na rastojanjima <b>${v[1]} cm</b> i <b>${v[2]} cm</b> od α. Izračunaj dužinu njene projekcije na α (u cm).`,
             `Крајеви дужи AB дужине <b>${v[0]} cm</b> налазе се са <b>исте стране</b> равни α на растојањима <b>${v[1]} cm</b> и <b>${v[2]} cm</b> од α. Израчунај дужину њене пројекције на α (у cm).`),
    answer:v[3],
    hint:L(`Razlika visina je Δh = ${v[2]} − ${v[1]} = ${v[2]-v[1]} cm ⇒ p = √(d² − Δh²)!`,`Разлика висина је Δh = ${v[2]} − ${v[1]} = ${v[2]-v[1]} cm ⇒ p = √(d² − Δh²)!`),
    steps:[L(`Δh = ${v[2]-v[1]} cm ⇒ p = √(${v[0]}² − ${v[2]-v[1]}²) = ${v[3]} cm.`,`Δh = ${v[2]-v[1]} cm ⇒ p = √(${v[0]}² − ${v[2]-v[1]}²) = ${v[3]} cm.`)]
  })),

  /* 2. Kocka i kvadar (15 varijanti) */
  N('pp2-b-cube','basic','g8-kocka-kvadar',[
    [4,96],
    [5,150],
    [6,216],
    [7,294],
    [8,384]
  ],v=>({
    prompt:L(`Prostorna dijagonala kocke iznosi <b>D = ${v[0]}√3 cm</b>. Izračunaj <b>površinu P</b> kocke (u cm²).`,
             `Просторна дијагонала коцке износи <b>D = ${v[0]}√3 cm</b>. Израчунај <b>површину P</b> коцке (у cm²).`),
    answer:v[1],
    hint:L('D = a√3 ⇒ odmah očitaj a, pa P = 6 · a²!','D = a√3 ⇒ одмах очитај a, па P = 6 · a²!'),
    steps:[L(`a = ${v[0]} cm ⇒ P = 6 · ${v[0]}² = ${v[1]} cm².`,`a = ${v[0]} cm ⇒ P = 6 · ${v[0]}² = ${v[1]} cm².`)]
  })),
  N('pp2-m-diag','medium','g8-kocka-kvadar',[
    [2,3,6,7],
    [3,4,12,13],
    [4,4,7,9],
    [6,6,7,11],
    [2,6,9,11]
  ],v=>({
    prompt:L(`Ivice kvadra iznose <b>a = ${v[0]} cm, b = ${v[1]} cm, c = ${v[2]} cm</b>. Izračunaj <b>prostornu dijagonalu D</b> kvadra (u cm).`,
             `Ивице квадра износе <b>a = ${v[0]} cm, b = ${v[1]} cm, c = ${v[2]} cm</b>. Израчунај <b>просторну дијагоналу D</b> квадра (у cm).`),
    answer:v[3],
    hint:L('Formula za prostornu dijagonalu kvadra: D = √(a² + b² + c²)!','Формула за просторну дијагоналу квадра: D = √(a² + b² + c²)!'),
    steps:[L(`D = √(${v[0]*v[0]} + ${v[1]*v[1]} + ${v[2]*v[2]}) = √${v[3]*v[3]} = ${v[3]} cm.`,`D = √(${v[0]*v[0]} + ${v[1]*v[1]} + ${v[2]*v[2]}) = √${v[3]*v[3]} = ${v[3]} cm.`)]
  })),
  N('pp2-a-aqua','advanced','g8-kocka-kvadar',[
    [8,4,5,152],
    [6,3,4,90],
    [10,5,4,170],
    [5,3,4,79],
    [7,4,5,138]
  ],v=>({
    prompt:L(`Otvoreni akvarijum (bez poklopca) ima dimenzije <b>${v[0]} dm × ${v[1]} dm × ${v[2]} dm</b> (visina ${v[2]} dm). Izračunaj <b>površinu stakla</b> (u dm²).`,
             `Отворени акваријум (без поклопца) има димензије <b>${v[0]} dm × ${v[1]} dm × ${v[2]} dm</b> (висина ${v[2]} dm). Израчунај <b>површину стакла</b> (у dm²).`),
    answer:v[3],
    hint:L('Nema poklopca ⇒ samo 1 dno: P = a·b + 2·a·c + 2·b·c!','Нема поклопца ⇒ само 1 дно: P = a·b + 2·a·c + 2·b·c!'),
    steps:[L(`P = ${v[0]*v[1]} + 2·${v[0]*v[2]} + 2·${v[1]*v[2]} = ${v[3]} dm².`,`P = ${v[0]*v[1]} + 2·${v[0]*v[2]} + 2·${v[1]*v[2]} = ${v[3]} dm².`)]
  })),

  /* 3. Prava prizma (15 varijanti) */
  N('pp3-b-el','basic','g8-prava-prizma',[
    [15,7],
    [18,8],
    [24,10],
    [9,5],
    [12,6]
  ],v=>({
    prompt:L(`Prava prizma ima ukupno <b>${v[0]} ivica</b>. Koliko <b>strana</b> ima ta prizma (baze + bočne strane)?`,
             `Права призма има укупно <b>${v[0]} ивица</b>. Колико <b>страна</b> има та призма (базе + бочне стране)?`),
    answer:v[1],
    hint:L('n-tostrana prizma ima 3n ivica i n + 2 strane!','n-тострана призма има 3n ивица и n + 2 стране!'),
    steps:[L(`3n = ${v[0]} ⇒ n = ${v[0]/3} ⇒ strana = ${v[0]/3} + 2 = ${v[1]}.`,`3n = ${v[0]} ⇒ n = ${v[0]/3} ⇒ страна = ${v[0]/3} + 2 = ${v[1]}.`)]
  })),
  N('pp3-m-rt','medium','g8-prava-prizma',[
    [6,8,10,12,336],
    [5,12,13,10,360],
    [3,4,5,8,108],
    [9,12,15,10,468],
    [6,8,10,5,168]
  ],v=>({
    prompt:L(`Osnova prave prizme je pravougli trougao kateta <b>${v[0]} cm</b> i <b>${v[1]} cm</b>, a visina prizme je <b>H = ${v[3]} cm</b>. Izračunaj <b>površinu P</b> prizme (u cm²).`,
             `Основа праве призме је правоугли троугао катета <b>${v[0]} cm</b> и <b>${v[1]} cm</b>, а висина призме је <b>H = ${v[3]} cm</b>. Израчунај <b>површину P</b> призме (у cm²).`),
    answer:v[4],
    hint:L(`Hipotenuza c = ${v[2]} cm, B = ab/2, O_B = a + b + c, P = 2B + O_B · H!`,`Хипотенуза c = ${v[2]} cm, B = ab/2, O_B = a + b + c, P = 2B + O_B · H!`),
    steps:[L(`B = ${v[0]*v[1]/2}, O_B = ${v[0]+v[1]+v[2]}, M = ${(v[0]+v[1]+v[2])*v[3]} ⇒ P = ${v[4]} cm².`,`B = ${v[0]*v[1]/2}, O_B = ${v[0]+v[1]+v[2]}, M = ${(v[0]+v[1]+v[2])*v[3]} ⇒ P = ${v[4]} cm².`)]
  })),
  N('pp3-a-rhomb','advanced','g8-prava-prizma',[
    [12,16,10,960],
    [10,24,8,960],
    [6,8,15,360],
    [12,16,5,480],
    [16,30,4,960]
  ],v=>({
    prompt:L(`Osnova prave prizme je romb dijagonala <b>d₁ = ${v[0]} cm</b> i <b>d₂ = ${v[1]} cm</b>, a visina prizme je <b>H = ${v[2]} cm</b>. Izračunaj <b>zapreminu V</b> prizme (u cm³).`,
             `Основа праве призме је ромб дијагонала <b>d₁ = ${v[0]} cm</b> и <b>d₂ = ${v[1]} cm</b>, а висина призме је <b>H = ${v[2]} cm</b>. Израчунај <b>запремину V</b> призме (у cm³).`),
    answer:v[3],
    hint:L('B = (d₁ · d₂) / 2, pa V = B · H!','B = (d₁ · d₂) / 2, па V = B · H!'),
    steps:[L(`B = (${v[0]} · ${v[1]}) / 2 = ${v[0]*v[1]/2} cm² ⇒ V = ${v[0]*v[1]/2} · ${v[2]} = ${v[3]} cm³.`,`B = (${v[0]} · ${v[1]}) / 2 = ${v[0]*v[1]/2} cm² ⇒ V = ${v[0]*v[1]/2} · ${v[2]} = ${v[3]} cm³.`)]
  })),

  /* 4. Pravilna prizma (15 varijanti) */
  N('pp4-b-sq','basic','g8-pravilna-prizma',[
    [5,10,250],
    [6,8,264],
    [4,9,176],
    [7,5,238],
    [3,12,162]
  ],v=>({
    prompt:L(`Izračunaj <b>površinu P</b> pravilne četvorostrane prizme (u cm²) čija je osnovna ivica <b>a = ${v[0]} cm</b>, a visina <b>H = ${v[1]} cm</b>.`,
             `Израчунај <b>површину P</b> правилне четворостране призме (у cm²) чија је основна ивица <b>a = ${v[0]} cm</b>, а висина <b>H = ${v[1]} cm</b>.`),
    answer:v[2],
    hint:L('P = 2a² + 4aH!','P = 2a² + 4aH!'),
    steps:[L(`P = 2 · ${v[0]*v[0]} + 4 · ${v[0]} · ${v[1]} = ${v[2]} cm².`,`P = 2 · ${v[0]*v[0]} + 4 · ${v[0]} · ${v[1]} = ${v[2]} cm².`)]
  })),
  N('pp4-m-rev','medium','g8-pravilna-prizma',[
    [160,8,200],
    [192,8,288],
    [240,10,360],
    [120,6,150],
    [280,10,490]
  ],v=>({
    prompt:L(`Omotač pravilne četvorostrane prizme iznosi <b>M = ${v[0]} cm²</b>, a visina prizme je <b>H = ${v[1]} cm</b>. Izračunaj <b>zapreminu V</b> prizme (u cm³).`,
             `Омотач правилне четворостране призме износи <b>M = ${v[0]} cm²</b>, а висина призме је <b>H = ${v[1]} cm</b>. Израчунај <b>запремину V</b> призме (у cm³).`),
    answer:v[2],
    hint:L('Iz M = 4aH nađi a, pa V = a² · H!','Из M = 4aH нађи a, па V = a² · H!'),
    steps:[L(`a = ${v[0]} / (4 · ${v[1]}) = ${v[0]/(4*v[1])} cm ⇒ V = ${v[0]/(4*v[1])}² · ${v[1]} = ${v[2]} cm³.`,`a = ${v[0]} / (4 · ${v[1]}) = ${v[0]/(4*v[1])} cm ⇒ V = ${v[0]/(4*v[1])}² · ${v[1]} = ${v[2]} cm³.`)]
  })),
  N('pp4-a-hex','advanced','g8-pravilna-prizma',[
    [4,10,6],
    [6,13,5],
    [3,10,8],
    [5,26,24],
    [4,17,15]
  ],v=>({
    prompt:L(`Pravilna šestostrana prizma ima osnovnu ivicu <b>a = ${v[0]} cm</b> i najdužu prostornu dijagonalu <b>D = ${v[1]} cm</b>. Izračunaj <b>visinu H</b> prizme (u cm).`,
             `Правилна шестострана призма има основну ивицу <b>a = ${v[0]} cm</b> и најдужу просторну дијагоналу <b>D = ${v[1]} cm</b>. Израчунај <b>висину H</b> призме (у cm).`),
    answer:v[2],
    hint:L('Najduža dijagonala šestougla u osnovi je d_d = 2a ⇒ H = √(D² − (2a)²)!' ,'Најдужа дијагонала шестоугла у основи је d_d = 2a ⇒ H = √(D² − (2a)²)!' ),
    steps:[L(`d_d = 2 · ${v[0]} = ${2*v[0]} cm ⇒ H = √(${v[1]}² − ${2*v[0]}²) = ${v[2]} cm.`,`d_d = 2 · ${v[0]} = ${2*v[0]} cm ⇒ H = √(${v[1]}² − ${2*v[0]}²) = ${v[2]} cm.`)]
  })),

  /* 5. Piramida — elementi i karakteristični trouglovi (15 varijanti) */
  N('pp5-b-vol','basic','g8-piramida-elementi',[
    [48,7,112],
    [60,11,220],
    [45,8,120],
    [36,10,120],
    [75,9,225]
  ],v=>({
    prompt:L(`Piramida ima površinu osnove <b>B = ${v[0]} cm²</b> i visinu <b>H = ${v[1]} cm</b>. Izračunaj <b>zapreminu V</b> piramide (u cm³).`,
             `Пирамида има површину основе <b>B = ${v[0]} cm²</b> и висину <b>H = ${v[1]} cm</b>. Израчунај <b>запремину V</b> пирамиде (у cm³).`),
    answer:v[2],
    hint:L('Zapremina piramide je V = (B · H) / 3 (ne zaboravi deljenje sa 3)!','Запремина пирамиде је V = (B · H) / 3 (не заборави дељење са 3)!'),
    steps:[L(`V = (${v[0]} · ${v[1]}) / 3 = ${v[2]} cm³.`,`V = (${v[0]} · ${v[1]}) / 3 = ${v[2]} cm³.`)]
  })),
  N('pp5-m-tri1','medium','g8-piramida-elementi',[
    [4,3,5],
    [12,5,13],
    [8,6,10],
    [15,8,17],
    [24,7,25]
  ],v=>({
    prompt:L(`Pravilna piramida ima visinu <b>H = ${v[0]} cm</b> i poluprečnik upisane kružnice osnove <b>r = ${v[1]} cm</b>. Izračunaj <b>apotemu h</b> (u cm).`,
             `Правилна пирамида има висину <b>H = ${v[0]} cm</b> и полупречник уписане кружнице основе <b>r = ${v[1]} cm</b>. Израчунај <b>апотему h</b> (у cm).`),
    answer:v[2],
    hint:L('Prvi karakteristični trougao: h = √(H² + r²)!','Први карактеристични троугао: h = √(H² + r²)!'),
    steps:[L(`h = √(${v[0]}² + ${v[1]}²) = √${v[2]*v[2]} = ${v[2]} cm.`,`h = √(${v[0]}² + ${v[1]}²) = √${v[2]*v[2]} = ${v[2]} cm.`)]
  })),
  N('pp5-a-lat','advanced','g8-piramida-elementi',[
    [16,17,120],
    [10,13,60],
    [12,10,48],
    [14,25,168],
    [6,5,12]
  ],v=>({
    prompt:L(`Bočna strana pravilne piramide ima osnovnu ivicu <b>a = ${v[0]} cm</b> i bočnu ivicu <b>s = ${v[1]} cm</b>. Izračunaj površinu <b>jedne bočne strane</b> (u cm²).`,
             `Бочна страна правилне пирамиде има основну ивицу <b>a = ${v[0]} cm</b> и бочну ивицу <b>s = ${v[1]} cm</b>. Израчунај површину <b>једне бочне стране</b> (у cm²).`),
    answer:v[2],
    hint:L('Prvo nađi apotemu h = √(s² − (a/2)²), pa P₁ = (a · h) / 2!','Прво нађи апотему h = √(s² − (a/2)²), па P₁ = (a · h) / 2!'),
    steps:[L(`h = √(${v[1]}² − ${v[0]/2}²) = ${Math.round(Math.sqrt(v[1]*v[1]-(v[0]/2)*(v[0]/2)))} cm ⇒ P₁ = (${v[0]} · h) / 2 = ${v[2]} cm².`,`h = √(${v[1]}² − ${v[0]/2}²) = ${Math.round(Math.sqrt(v[1]*v[1]-(v[0]/2)*(v[0]/2)))} cm ⇒ P₁ = (${v[0]} · h) / 2 = ${v[2]} cm².`)]
  })),

  /* 6. Pravilna četvorostrana piramida (15 varijanti) */
  N('pp6-b-p','basic','g8-cetvorostrana-piramida',[
    [6,4,96],
    [10,12,360],
    [12,8,384],
    [16,6,576],
    [16,15,800]
  ],v=>({
    prompt:L(`Pravilna četvorostrana piramida ima osnovnu ivicu <b>a = ${v[0]} cm</b> i visinu <b>H = ${v[1]} cm</b>. Izračunaj <b>površinu P</b> piramide (u cm²).`,
             `Правилна четворострана пирамида има основну ивицу <b>a = ${v[0]} cm</b> и висину <b>H = ${v[1]} cm</b>. Израчунај <b>површину P</b> пирамиде (у cm²).`),
    answer:v[2],
    hint:L('h = √(H² + (a/2)²), pa P = a² + 2 · a · h!','h = √(H² + (a/2)²), па P = a² + 2 · a · h!'),
    steps:[L(`h = √(${v[1]}² + ${v[0]/2}²) = ${Math.round(Math.sqrt(v[1]*v[1]+(v[0]/2)*(v[0]/2)))} cm ⇒ P = ${v[0]*v[0]} + 2·${v[0]}·h = ${v[2]} cm².`,`h = √(${v[1]}² + ${v[0]/2}²) = ${Math.round(Math.sqrt(v[1]*v[1]+(v[0]/2)*(v[0]/2)))} cm ⇒ P = ${v[0]*v[0]} + 2·${v[0]}·h = ${v[2]} cm².`)]
  })),
  N('pp6-m-v','medium','g8-cetvorostrana-piramida',[
    [6,5,48],
    [10,13,400],
    [12,10,384],
    [16,10,512],
    [16,17,1280]
  ],v=>({
    prompt:L(`Pravilna četvorostrana piramida ima osnovnu ivicu <b>a = ${v[0]} cm</b> i apotemu <b>h = ${v[1]} cm</b>. Izračunaj <b>zapreminu V</b> piramide (u cm³).`,
             `Правилна четворострана пирамида има основну ивицу <b>a = ${v[0]} cm</b> и апотему <b>h = ${v[1]} cm</b>. Израчунај <b>запремину V</b> пирамиде (у cm³).`),
    answer:v[2],
    hint:L('Prvo H = √(h² − (a/2)²), zatim V = (a² · H) / 3!','Прво H = √(h² − (a/2)²), затим V = (a² · H) / 3!'),
    steps:[L(`H = √(${v[1]}² − ${v[0]/2}²) = ${Math.round(Math.sqrt(v[1]*v[1]-(v[0]/2)*(v[0]/2)))} cm ⇒ V = (${v[0]*v[0]} · H) / 3 = ${v[2]} cm³.`,`H = √(${v[1]}² − ${v[0]/2}²) = ${Math.round(Math.sqrt(v[1]*v[1]-(v[0]/2)*(v[0]/2)))} cm ⇒ V = (${v[0]*v[0]} · H) / 3 = ${v[2]} cm³.`)]
  })),
  N('pp6-a-rev','advanced','g8-cetvorostrana-piramida',[
    [144,240,384],
    [100,260,400],
    [36,60,48],
    [256,320,512],
    [256,544,1280]
  ],v=>({
    prompt:L(`Površina osnove pravilne četvorostrane piramide je <b>B = ${v[0]} cm²</b>, a površina omotača <b>M = ${v[1]} cm²</b>. Izračunaj <b>zapreminu V</b> (u cm³).`,
             `Површина основе правилне четворостране пирамиде је <b>B = ${v[0]} cm²</b>, а површина омотача <b>M = ${v[1]} cm²</b>. Израчунај <b>запремину V</b> (у cm³).`),
    answer:v[2],
    hint:L('Nađi a = √B, zatim h = M / (2a), pa H = √(h² − (a/2)²) i V = (B · H) / 3!','Нађи a = √B, затим h = M / (2a), па H = √(h² − (a/2)²) и V = (B · H) / 3!'),
    steps:[L(`a = ${Math.sqrt(v[0])}, h = ${v[1]/(2*Math.sqrt(v[0]))}, H = ${Math.round(Math.sqrt((v[1]/(2*Math.sqrt(v[0])))**2 - v[0]/4))} ⇒ V = ${v[2]} cm³.`,`a = ${Math.sqrt(v[0])}, h = ${v[1]/(2*Math.sqrt(v[0]))}, H = ${Math.round(Math.sqrt((v[1]/(2*Math.sqrt(v[0])))**2 - v[0]/4))} ⇒ V = ${v[2]} cm³.`)]
  })),

  /* 7. Trostrana i šestostrana piramida (15 varijanti) */
  N('pp7-b-hexs','basic','g8-trostrana-sestostrana-piramida',[
    [4,3,5],
    [6,8,10],
    [5,12,13],
    [8,15,17],
    [9,12,15]
  ],v=>({
    prompt:L(`Pravilna šestostrana piramida ima osnovnu ivicu <b>a = ${v[0]} cm</b> i visinu <b>H = ${v[1]} cm</b>. Izračunaj dužinu <b>bočne ivice s</b> (u cm).`,
             `Правилна шестострана пирамида има основну ивицу <b>a = ${v[0]} cm</b> и висину <b>H = ${v[1]} cm</b>. Израчунај дужину <b>бочне ивице s</b> (у cm).`),
    answer:v[2],
    hint:L('Kod pravilnog šestougla je R = a ⇒ s = √(a² + H²)!','Код правилног шестоугла је R = a ⇒ s = √(a² + H²)!'),
    steps:[L(`R = a = ${v[0]} cm ⇒ s = √(${v[0]}² + ${v[1]}²) = ${v[2]} cm.`,`R = a = ${v[0]} cm ⇒ s = √(${v[0]}² + ${v[1]}²) = ${v[2]} cm.`)]
  })),
  N('pp7-m-tet','medium','g8-trostrana-sestostrana-piramida',[
    [36,6],
    [49,7],
    [64,8],
    [100,10],
    [25,5]
  ],v=>({
    prompt:L(`Površina pravilnog tetraedra iznosi <b>P = ${v[0]}√3 cm²</b>. Izračunaj dužinu njegove ivice <b>a</b> (u cm).`,
             `Површина правилног тетраедра износи <b>P = ${v[0]}√3 cm²</b>. Израчунај дужину његове ивице <b>a</b> (у cm).`),
    answer:v[1],
    hint:L('Za pravilni tetraedar (4 jednakostranična trougla) je P = a²√3!','За правилни тетраедар (4 једнакостранична троугла) је P = a²√3!'),
    steps:[L(`a²√3 = ${v[0]}√3 ⇒ a² = ${v[0]} ⇒ a = ${v[1]} cm.`,`a²√3 = ${v[0]}√3 ⇒ a² = ${v[0]} ⇒ a = ${v[1]} cm.`)]
  })),
  N('pp7-a-hexh','advanced','g8-trostrana-sestostrana-piramida',[
    [4,4,2],
    [8,8,4],
    [6,6,3],
    [10,10,5],
    [12,12,6]
  ],v=>({
    prompt:L(`Pravilna šestostrana piramida ima osnovnu ivicu <b>a = ${v[0]} cm</b> i apotemu <b>h = ${v[1]} cm</b>. Izračunaj <b>visinu H</b> piramide (u cm).`,
             `Правилна шестострана пирамида има основну ивицу <b>a = ${v[0]} cm</b> и апотему <b>h = ${v[1]} cm</b>. Израчунај <b>висину H</b> пирамиде (у cm).`),
    answer:v[2],
    hint:L('Upisani poluprečnik šestougla je r = (a√3)/2 ⇒ r² = 3a²/4 ⇒ H = √(h² − r²)!','Уписани полупречник шестоугла је r = (a√3)/2 ⇒ r² = 3a²/4 ⇒ H = √(h² − r²)!'),
    steps:[L(`r² = 3 · ${v[0]*v[0]} / 4 = ${3*v[0]*v[0]/4} ⇒ H = √(${v[1]*v[1]} − ${3*v[0]*v[0]/4}) = ${v[2]} cm.`,`r² = 3 · ${v[0]*v[0]} / 4 = ${3*v[0]*v[0]/4} ⇒ H = √(${v[1]*v[1]} − ${3*v[0]*v[0]/4}) = ${v[2]} cm.`)]
  })),

  /* 8. Složeni zadaci sa prizmom i piramidom (15 varijanti) */
  N('pp8-b-ratio','basic','g8-slozeni-prizma-piramida',[
    [42,126],
    [35,105],
    [50,150],
    [28,84],
    [64,192]
  ],v=>({
    prompt:L(`Prizma i piramida imaju istu osnovu i istu visinu. Ako je zapremina piramide <b>V_pir = ${v[0]} cm³</b>, kolika je zapremina prizme (u cm³)?`,
             `Призма и пирамида имају исту основу и исту висину. Ако је запремина пирамиде <b>V_pir = ${v[0]} cm³</b>, колика је запремина призме (у cm³)?`),
    answer:v[1],
    hint:L('V_priz = 3 · V_pir!','V_priz = 3 · V_pir!'),
    steps:[L(`V_priz = 3 · ${v[0]} = ${v[1]} cm³.`,`V_priz = 3 · ${v[0]} = ${v[1]} cm³.`)]
  })),
  N('pp8-m-house','medium','g8-slozeni-prizma-piramida',[
    [6,4,240],
    [10,12,760],
    [12,8,960],
    [16,6,1600],
    [16,15,1824]
  ],v=>({
    prompt:L(`Na kocku ivice <b>a = ${v[0]} cm</b> postavljena je pravilna četvorostrana piramida iste osnove i visine <b>H = ${v[1]} cm</b>. Izračunaj <b>površinu P</b> složenog tela (u cm²).`,
             `На коцку ивице <b>a = ${v[0]} cm</b> постављена је правилна четворострана пирамида исте основе и висине <b>H = ${v[1]} cm</b>. Израчунај <b>површину P</b> сложеног тела (у cm²).`),
    answer:v[2],
    hint:L('Spojena osnova se NE računa ⇒ P = 5a² + 2ah (gde je h = √(H² + (a/2)²))!','Спојена основа се НЕ рачуна ⇒ P = 5a² + 2ah (где је h = √(H² + (a/2)²))!'),
    steps:[L(`h = ${Math.round(Math.sqrt(v[1]*v[1]+(v[0]/2)*(v[0]/2)))} ⇒ P = 5·${v[0]*v[0]} + 2·${v[0]}·h = ${v[2]} cm².`,`h = ${Math.round(Math.sqrt(v[1]*v[1]+(v[0]/2)*(v[0]/2)))} ⇒ P = 5·${v[0]*v[0]} + 2·${v[0]}·h = ${v[2]} cm².`)]
  })),
  N('pp8-a-pour','advanced','g8-slozeni-prizma-piramida',[
    [45,12,30,6],
    [60,9,36,5],
    [48,15,40,6],
    [90,10,50,6],
    [72,12,36,8]
  ],v=>({
    prompt:L(`Voda iz pune piramide (<b>B = ${v[0]} cm²</b>, <b>H = ${v[1]} cm</b>) prespe se u prazan kvadar čija osnova ima površinu <b>B₂ = ${v[2]} cm²</b>. Do koje visine <b>h</b> (u cm) će doći voda?`,
             `Вода из пуне пирамиде (<b>B = ${v[0]} cm²</b>, <b>H = ${v[1]} cm</b>) преспе се у празан квадар чија основа има површину <b>B₂ = ${v[2]} cm²</b>. До које висине <b>h</b> (у cm) ће доћи вода?`),
    answer:v[3],
    hint:L('V_vode = (B · H) / 3 ostaje ista ⇒ h = V_vode / B₂!','V_vode = (B · H) / 3 остаје иста ⇒ h = V_vode / B₂!'),
    steps:[L(`V = (${v[0]} · ${v[1]}) / 3 = ${v[0]*v[1]/3} cm³ ⇒ h = ${v[0]*v[1]/3} / ${v[2]} = ${v[3]} cm.`,`V = (${v[0]} · ${v[1]}) / 3 = ${v[0]*v[1]/3} cm³ ⇒ h = ${v[0]*v[1]/3} / ${v[2]} = ${v[3]} cm.`)]
  }))
];

function build(t,vi){
  const d=t.make(t.variants[vi]);
  return {
    key:`${t.id}:${vi}`,
    id:t.id,
    topic:t.topic,
    topicTitle:topicTitles[t.topic],
    level:t.level,
    kind:t.kind,
    prompt:d.prompt,
    answer:d.answer,
    choices:d.choices,
    hint:d.hint,
    steps:d.steps
  };
}

function validate(q){
  if(!q||!q.prompt||!q.hint||!Array.isArray(q.steps)||!q.steps.length)return false;
  if(q.kind==='number')return Number.isFinite(q.answer);
  if(q.kind==='choice')return Array.isArray(q.choices)&&q.choices.length>=3&&q.choices.some(c=>c.value===q.answer);
  return true;
}

G8.registerAreaModule('prizma-piramida',{
  practice:{
    id:'prizma-piramida',
    grade:8,
    area:'prizma-piramida',
    title:L('Pametno vežbanje — Prostor, prizma i piramida (8. razred)','Паметно вежбање — Простор, призма и пирамида (8. разред)'),
    topics:topicTitles,
    topicTitles,
    testId:'g8-test-prizma-piramida',
    templates,
    build,
    validate
  }
});
})();
