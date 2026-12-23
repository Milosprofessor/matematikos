(function(){
const G8=window.MatematikONG8Catalog;
if(!G8)return;
const L=(lat,cyrl)=>[lat,cyrl];

const topicTitles={
  'g8-proporcionalnost-duzi':L('Razmera i proporcionalnost duži','Размера и пропорционалност дужи'),
  'g8-talesova-teorema':L('Talesova teorema','Талесова теорема'),
  'g8-slicnost-trouglova':L('Sličnost trouglova (UU, SUS, SSS)','Сличност троуглова (УУ, СУС, ССС)'),
  'g8-euklidove-teoreme':L('Euklidove teoreme','Еуклидове теореме'),
  'g8-obim-povrsina-slicnih':L('Odnos obima i površina sličnih trouglova','Однос обима и површина сличних троуглова'),
  'g8-primena-slicnosti':L('Primena sličnosti u praksi','Примена сличности у пракси')
};

const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});

const STAV_CHOICES=[
  {value:'UU',label:L('Stav UU (dva jednaka ugla)','Став УУ (два једнака угла)')},
  {value:'SUS',label:L('Stav SUS (dve stranice i ugao između)','Став СУС (две странице и угао између)')},
  {value:'SSS',label:L('Stav SSS (sve tri stranice proporcionalne)','Став ССС (све три странице пропорционалне)')},
  {value:'Nisu slični',label:L('Trouglovi nisu slični','Троуглови нису слични')}
];

const PAR_CHOICES=[
  {value:'Da',label:L('Da, MN ∥ BC (jednake razmere)','Да, MN ∥ BC (једнаке размере)')},
  {value:'Ne',label:L('Ne, MN nije paralelna BC','Не, MN није паралелна BC')},
  {value:'Samo ako je trougao pravougli',label:L('Samo ako je trougao pravougli','Само ако је троугао правоугли')}
];

const templates=[
  /* 1. Razmera i proporcionalnost duži (15 varijanti) */
  N('sl1-b-prop','basic','g8-proporcionalnost-duzi',[
    [6,9,8,12],
    [4,6,10,15],
    [8,12,10,15],
    [9,12,15,20],
    [5,8,15,24]
  ],v=>({
    prompt:L(`Izračunaj dužinu duži <b>x</b> (u cm) iz proporcije: <b>${v[0]} : ${v[1]} = ${v[2]} : x</b>.`,
             `Израчунај дужину дужи <b>x</b> (у cm) из пропорције: <b>${v[0]} : ${v[1]} = ${v[2]} : x</b>.`),
    answer:v[3],
    hint:L('Proizvod spoljašnjih članova jednak je proizvodu unutrašnjih: a · x = b · c!','Производ спољашњих чланова једнак је производу унутрашњих: a · x = b · c!'),
    steps:[L(`${v[0]} · x = ${v[1]} · ${v[2]} = ${v[1]*v[2]} ⇒ x = ${v[1]*v[2]} : ${v[0]} = ${v[3]} cm.`,`${v[0]} · x = ${v[1]} · ${v[2]} = ${v[1]*v[2]} ⇒ x = ${v[1]*v[2]} : ${v[0]} = ${v[3]} cm.`)]
  })),
  N('sl1-m-geom','medium','g8-proporcionalnost-duzi',[
    [4,9,6],
    [2,18,6],
    [3,12,6],
    [4,16,8],
    [5,20,10]
  ],v=>({
    prompt:L(`Izračunaj geometrijsku sredinu (srednju proporcionalu) <b>x</b> duži <b>a = ${v[0]} cm</b> i <b>b = ${v[1]} cm</b>.`,
             `Израчунај геометријску средину (средњу пропорционалу) <b>x</b> дужи <b>a = ${v[0]} cm</b> и <b>b = ${v[1]} cm</b>.`),
    answer:v[2],
    hint:L('Iz a : x = x : b sledi x² = a · b ⇒ x = √(a · b)!','Из a : x = x : b следи x² = a · b ⇒ x = √(a · b)!'),
    steps:[L(`x = √(${v[0]} · ${v[1]}) = √${v[0]*v[1]} = ${v[2]} cm.`,`x = √(${v[0]} · ${v[1]}) = √${v[0]*v[1]} = ${v[2]} cm.`)]
  })),
  N('sl1-a-split','advanced','g8-proporcionalnost-duzi',[
    [3,5,56,21],
    [4,5,45,20],
    [2,7,63,14],
    [3,4,49,21],
    [5,6,66,30]
  ],v=>({
    prompt:L(`Duž AB dužine <b>${v[2]} cm</b> podeljena je tačkom M u razmeri <b>|AM| : |MB| = ${v[0]} : ${v[1]}</b>. Izračunaj dužinu kraćeg dela <b>|AM|</b> (u cm).`,
             `Дуж AB дужине <b>${v[2]} cm</b> подељена је тачком M у размери <b>|AM| : |MB| = ${v[0]} : ${v[1]}</b>. Израчунај дужину краћег дела <b>|AM|</b> (у cm).`),
    answer:v[3],
    hint:L(`Uvedi k: ${v[0]}k + ${v[1]}k = ${v[2]} ⇒ nađi k, pa pomnoži sa ${v[0]}!`,`Уведи k: ${v[0]}k + ${v[1]}k = ${v[2]} ⇒ нађи k, па помножи са ${v[0]}!`),
    steps:[L(`(${v[0]} + ${v[1]})k = ${v[2]} ⇒ k = ${v[2]/(v[0]+v[1])} ⇒ |AM| = ${v[0]} · ${v[2]/(v[0]+v[1])} = ${v[3]} cm.`,`(${v[0]} + ${v[1]})k = ${v[2]} ⇒ k = ${v[2]/(v[0]+v[1])} ⇒ |AM| = ${v[0]} · ${v[2]/(v[0]+v[1])} = ${v[3]} cm.`)]
  })),

  /* 2. Talesova teorema (15 varijanti) */
  N('sl2-b-krak','basic','g8-talesova-teorema',[
    [6,9,8,12],
    [5,10,7,14],
    [4,6,6,9],
    [8,12,10,15],
    [6,15,4,10]
  ],v=>({
    prompt:L(`Paralelne prave seku krake ugla sa vrhom O tako da je <b>|OA| = ${v[0]} cm</b>, <b>|AB| = ${v[1]} cm</b> i <b>|OA₁| = ${v[2]} cm</b>. Izračunaj dužinu <b>|A₁B₁|</b> (u cm).`,
             `Паралелне праве секу краке угла са врхом O тако да је <b>|OA| = ${v[0]} cm</b>, <b>|AB| = ${v[1]} cm</b> и <b>|OA₁| = ${v[2]} cm</b>. Израчунај дужину <b>|A₁B₁|</b> (у cm).`),
    answer:v[3],
    hint:L('Talesova teorema za odsečke na kracima: |OA| : |AB| = |OA₁| : |A₁B₁|!','Талесова теорема за одсечке на крацима: |OA| : |AB| = |OA₁| : |A₁B₁|!'),
    steps:[L(`${v[0]} : ${v[1]} = ${v[2]} : |A₁B₁| ⇒ |A₁B₁| = (${v[1]} · ${v[2]}) / ${v[0]} = ${v[3]} cm.`,`${v[0]} : ${v[1]} = ${v[2]} : |A₁B₁| ⇒ |A₁B₁| = (${v[1]} · ${v[2]}) / ${v[0]} = ${v[3]} cm.`)]
  })),
  N('sl2-m-par','medium','g8-talesova-teorema',[
    [4,6,6,15],
    [6,3,8,12],
    [9,6,12,20],
    [5,10,6,18],
    [8,4,10,15]
  ],v=>({
    prompt:L(`U △ABC prava MN je paralelna stranici BC (M ∈ AB, N ∈ AC). Ako je <b>|AM| = ${v[0]} cm</b>, <b>|MB| = ${v[1]} cm</b> i <b>|MN| = ${v[2]} cm</b>, izračunaj <b>|BC|</b> (u cm).`,
             `У △ABC права MN је паралелна страници BC (M ∈ AB, N ∈ AC). Ако је <b>|AM| = ${v[0]} cm</b>, <b>|MB| = ${v[1]} cm</b> и <b>|MN| = ${v[2]} cm</b>, израчунај <b>|BC|</b> (у cm).`),
    answer:v[3],
    hint:L('Pazi na zamku! Za paralelne odsečke UVEK uzmi celu stranicu |AB| = |AM| + |MB|: |AM| : |AB| = |MN| : |BC|!','Пази на замку! За паралелне одсечке УВЕК узми целу страницу |AB| = |AM| + |MB|: |AM| : |AB| = |MN| : |BC|!'),
    steps:[L(`|AB| = ${v[0]} + ${v[1]} = ${v[0]+v[1]} cm ⇒ ${v[0]} : ${v[0]+v[1]} = ${v[2]} : |BC| ⇒ |BC| = ${v[3]} cm.`,`|AB| = ${v[0]} + ${v[1]} = ${v[0]+v[1]} cm ⇒ ${v[0]} : ${v[0]+v[1]} = ${v[2]} : |BC| ⇒ |BC| = ${v[3]} cm.`)]
  })),
  C('sl2-a-conv','advanced','g8-talesova-teorema',[
    [4,6,6,9,'Da'],
    [6,9,8,12,'Da'],
    [5,8,10,15,'Ne'],
    [3,6,5,10,'Da'],
    [4,10,6,12,'Ne']
  ],v=>({
    prompt:L(`Na stranicama AB i AC trougla ABC date su tačke M i N tako da je <b>|AM| = ${v[0]}</b>, <b>|MB| = ${v[1]}</b>, <b>|AN| = ${v[2]}</b> i <b>|NC| = ${v[3]}</b>. Da li je <b>MN ∥ BC</b>?`,
             `На страницама AB и AC троугла ABC дате су тачке M и N тако да је <b>|AM| = ${v[0]}</b>, <b>|MB| = ${v[1]}</b>, <b>|AN| = ${v[2]}</b> и <b>|NC| = ${v[3]}</b>. Да ли је <b>MN ∥ BC</b>?`),
    answer:v[4],
    choices:PAR_CHOICES,
    hint:L('Obrnuta Talesova teorema: proveri da li važi |AM| · |NC| = |MB| · |AN|!','Обрнута Талесова теорема: провери да ли важи |AM| · |NC| = |MB| · |AN|!'),
    steps:[L(`|AM| · |NC| = ${v[0]*v[3]}, a |MB| · |AN| = ${v[1]*v[2]} ⇒ ${v[4]==='Da'?'jednake su razmere ⇒ MN ∥ BC!':'razmere NISU jednake ⇒ nisu paralelne!'}`,`|AM| · |NC| = ${v[0]*v[3]}, а |MB| · |AN| = ${v[1]*v[2]} ⇒ ${v[4]==='Da'?'једнаке су размере ⇒ MN ∥ BC!':'размере НИСУ једнаке ⇒ нису паралелне!'}`)]
  })),

  /* 3. Sličnost trouglova (15 varijanti) */
  C('sl3-b-stav','basic','g8-slicnost-trouglova',[
    ['△ABC ima uglove 50° i 65°, a △DEF ima uglove 65° i 65°','△ABC има углове 50° и 65°, а △DEF има углове 65° и 65°','UU','Treći ugao u △ABC je 180° − 115° = 65° ⇒ dva para jednakih uglova (UU).','Трећи угао у △ABC је 180° − 115° = 65° ⇒ два пара једнаких углова (УУ).'],
    ['Stranice △ABC su (6, 9, 12), a stranice △DEF su (10, 15, 20)','Странице △ABC су (6, 9, 12), а странице △DEF су (10, 15, 20)','SSS','6/10 = 9/15 = 12/20 = 3/5 ⇒ sve tri stranice proporcionalne (SSS).','6/10 = 9/15 = 12/20 = 3/5 ⇒ све три странице пропорционалне (ССС).'],
    ['Kod △ABC je a = 6, b = 8, γ = 50°, a kod △DEF je d = 9, e = 12, φ = 50°','Код △ABC је a = 6, b = 8, γ = 50°, а код △DEF је d = 9, e = 12, φ = 50°','SUS','6/9 = 8/12 = 2/3 i zahvaćeni ugao 50° = 50° ⇒ stav SUS.','6/9 = 8/12 = 2/3 и захваћени угао 50° = 50° ⇒ став СУС.'],
    ['Stranice △ABC su (6, 8, 10), a stranice △DEF su (9, 12, 16)','Странице △ABC су (6, 8, 10), а странице △DEF су (9, 12, 16)','Nisu slični','6/9 = 8/12 = 2/3, ali 10/16 = 5/8 ≠ 2/3 ⇒ nisu slični.','6/9 = 8/12 = 2/3, али 10/16 = 5/8 ≠ 2/3 ⇒ нису слични.'],
    ['Pravougli △ABC ima oštar ugao 38°, a pravougli △DEF ima oštar ugao 52°','Правоугли △ABC има оштар угао 38°, а правоугли △DEF има оштар угао 52°','UU','Drugi oštar ugao u △ABC je 90° − 38° = 52° ⇒ jednaki uglovi (UU).','Други оштар угао у △ABC је 90° − 38° = 52° ⇒ једнаки углови (УУ).']
  ],v=>({
    prompt:L(`Po kom stavu sličnosti su sledeći trouglovi slični? <b>${v[0]}</b>.`,
             `По ком ставу сличности су следећи троуглови слични? <b>${v[1]}</b>.`),
    answer:v[2],
    choices:STAV_CHOICES,
    hint:L('Proveri treći ugao (180° − zbir) za UU, zahvaćeni ugao za SUS i sva tri količnika stranica za SSS!','Провери трећи угао (180° − збир) за УУ, захваћени угао за СУС и сва три количника страница за ССС!'),
    steps:[L(v[3],v[4])]
  })),
  N('sl3-m-side','medium','g8-slicnost-trouglova',[
    [6,8,10,9,15],
    [4,6,8,10,20],
    [5,7,9,15,27],
    [8,10,12,12,18],
    [9,12,15,6,10]
  ],v=>({
    prompt:L(`Trouglovi △ABC i △DEF su slični (△ABC ∼ △DEF). Stranice △ABC su <b>${v[0]} cm, ${v[1]} cm i ${v[2]} cm</b>, a najkraća stranica △DEF je <b>${v[3]} cm</b>. Izračunaj najdužu stranicu △DEF (u cm).`,
             `Троуглови △ABC и △DEF су слични (△ABC ∼ △DEF). Странице △ABC су <b>${v[0]} cm, ${v[1]} cm и ${v[2]} cm</b>, а најкраћа страница △DEF је <b>${v[3]} cm</b>. Израчунај најдужу страницу △DEF (у cm).`),
    answer:v[4],
    hint:L(`Nađi koeficijent sličnosti k = ${v[3]} / ${v[0]}, pa pomnoži najdužu stranicu ${v[2]} sa k!`,`Нађи коефицијент сличности k = ${v[3]} / ${v[0]}, па помножи најдужу страницу ${v[2]} са k!`),
    steps:[L(`k = ${v[3]} / ${v[0]} ⇒ najduža = ${v[2]} · (${v[3]} / ${v[0]}) = ${v[4]} cm.`,`k = ${v[3]} / ${v[0]} ⇒ најдужа = ${v[2]} · (${v[3]} / ${v[0]}) = ${v[4]} cm.`)]
  })),
  N('sl3-a-trap','advanced','g8-slicnost-trouglova',[
    [15,10,9,6],
    [18,12,15,10],
    [20,8,15,6],
    [14,7,12,6],
    [24,16,18,12]
  ],v=>({
    prompt:L(`U trapezu ABCD (AB ∥ CD) dijagonale AC i BD seku se u tački S. Ako je <b>|AB| = ${v[0]} cm</b>, <b>|CD| = ${v[1]} cm</b> i <b>|SA| = ${v[2]} cm</b>, izračunaj <b>|SC|</b> (u cm).`,
             `У трапезу ABCD (AB ∥ CD) дијагонале AC и BD секу се у тачки S. Ако је <b>|AB| = ${v[0]} cm</b>, <b>|CD| = ${v[1]} cm</b> и <b>|SA| = ${v[2]} cm</b>, израчунај <b>|SC|</b> (у cm).`),
    answer:v[3],
    hint:L('Zbog AB ∥ CD važi △ABS ∼ △CDS (UU) ⇒ |SA| : |SC| = |AB| : |CD|!','Због AB ∥ CD важи △ABS ∼ △CDS (УУ) ⇒ |SA| : |SC| = |AB| : |CD|!'),
    steps:[L(`${v[2]} : |SC| = ${v[0]} : ${v[1]} ⇒ |SC| = (${v[2]} · ${v[1]}) / ${v[0]} = ${v[3]} cm.`,`${v[2]} : |SC| = ${v[0]} : ${v[1]} ⇒ |SC| = (${v[2]} · ${v[1]}) / ${v[0]} = ${v[3]} cm.`)]
  })),

  /* 4. Euklidove teoreme (15 varijanti) */
  N('sl4-b-h','basic','g8-euklidove-teoreme',[
    [4,9,6],
    [9,16,12],
    [2,8,4],
    [3,12,6],
    [4,16,8]
  ],v=>({
    prompt:L(`Visina na hipotenuzu pravouglog trougla deli hipotenuzu na odsečke <b>p = ${v[0]} cm</b> i <b>q = ${v[1]} cm</b>. Izračunaj visinu <b>h</b> (u cm).`,
             `Висина на хипотенузу правоуглог троугла дели хипотенузу на одсечке <b>p = ${v[0]} cm</b> и <b>q = ${v[1]} cm</b>. Израчунај висину <b>h</b> (у cm).`),
    answer:v[2],
    hint:L('Visinska Euklidova teorema: h² = p · q ⇒ h = √(p · q)!','Висинска Еуклидова теорема: h² = p · q ⇒ h = √(p · q)!'),
    steps:[L(`h = √(${v[0]} · ${v[1]}) = √${v[0]*v[1]} = ${v[2]} cm.`,`h = √(${v[0]} · ${v[1]}) = √${v[0]*v[1]} = ${v[2]} cm.`)]
  })),
  N('sl4-m-kat','medium','g8-euklidove-teoreme',[
    [9,16,15],
    [16,9,20],
    [4,5,6],
    [5,15,10],
    [4,12,8]
  ],v=>({
    prompt:L(`Odsečci koje visina na hipotenuzu pravi u pravouglom trouglu iznose <b>p = ${v[0]} cm</b> (projekcija katete a) i <b>q = ${v[1]} cm</b>. Izračunaj dužinu katete <b>a</b> (u cm).`,
             `Одсечци које висина на хипотенузу прави у правоуглом троуглу износе <b>p = ${v[0]} cm</b> (пројекција катете a) и <b>q = ${v[1]} cm</b>. Израчунај дужину катете <b>a</b> (у cm).`),
    answer:v[2],
    hint:L('Prvo c = p + q, pa katetska teorema a² = c · p ⇒ a = √(c · p)!','Прво c = p + q, па катетска теорема a² = c · p ⇒ a = √(c · p)!'),
    steps:[L(`c = ${v[0]} + ${v[1]} = ${v[0]+v[1]} cm ⇒ a = √(${v[0]+v[1]} · ${v[0]}) = √${(v[0]+v[1])*v[0]} = ${v[2]} cm.`,`c = ${v[0]} + ${v[1]} = ${v[0]+v[1]} cm ⇒ a = √(${v[0]+v[1]} · ${v[0]}) = √${(v[0]+v[1])*v[0]} = ${v[2]} cm.`)]
  })),
  N('sl4-a-rev','advanced','g8-euklidove-teoreme',[
    [6,3,45],
    [6,4,39],
    [12,9,150],
    [4,2,20],
    [8,4,80]
  ],v=>({
    prompt:L(`Visina na hipotenuzu pravouglog trougla iznosi <b>h = ${v[0]} cm</b>, a jedan odsečak na hipotenuzi je <b>p = ${v[1]} cm</b>. Izračunaj <b>površinu P</b> trougla (u cm²).`,
             `Висина на хипотенузу правоуглог троугла износи <b>h = ${v[0]} cm</b>, а један одсечак на хипотенузи је <b>p = ${v[1]} cm</b>. Израчунај <b>површину P</b> троугла (у cm²).`),
    answer:v[2],
    hint:L('Iz h² = p · q nađi q = h² / p, zatim c = p + q, pa P = (c · h) / 2!','Из h² = p · q нађи q = h² / p, затим c = p + q, па P = (c · h) / 2!'),
    steps:[L(`q = ${v[0]*v[0]} / ${v[1]} = ${(v[0]*v[0])/v[1]} cm ⇒ c = ${v[1] + (v[0]*v[0])/v[1]} cm ⇒ P = (c · ${v[0]}) / 2 = ${v[2]} cm².`,`q = ${v[0]*v[0]} / ${v[1]} = ${(v[0]*v[0])/v[1]} cm ⇒ c = ${v[1] + (v[0]*v[0])/v[1]} cm ⇒ P = (c · ${v[0]}) / 2 = ${v[2]} cm².`)]
  })),

  /* 5. Odnos obima i površina sličnih trouglova (15 varijanti) */
  N('sl5-b-area','basic','g8-obim-povrsina-slicnih',[
    [3,20,180],
    [4,15,240],
    [2,35,140],
    [5,12,300],
    [3,16,144]
  ],v=>({
    prompt:L(`Dva trougla su slična sa koeficijentom sličnosti <b>k = ${v[0]}</b>. Ako je površina manjeg trougla <b>P = ${v[1]} cm²</b>, izračunaj površinu većeg trougla <b>P₁</b> (u cm²).`,
             `Два троугла су слична са коефицијентом сличности <b>k = ${v[0]}</b>. Ако је површина мањег троугла <b>P = ${v[1]} cm²</b>, израчунај површину већег троугла <b>P₁</b> (у cm²).`),
    answer:v[2],
    hint:L('Odnos površina je k² (KVADRAT koeficijenta!), pa je P₁ = k² · P!','Однос површина је k² (КВАДРАТ коефицијента!), па је P₁ = k² · P!'),
    steps:[L(`k² = ${v[0]}² = ${v[0]*v[0]} ⇒ P₁ = ${v[0]*v[0]} · ${v[1]} = ${v[2]} cm².`,`k² = ${v[0]}² = ${v[0]*v[0]} ⇒ P₁ = ${v[0]*v[0]} · ${v[1]} = ${v[2]} cm².`)]
  })),
  N('sl5-m-perim','medium','g8-obim-povrsina-slicnih',[
    [16,36,45,30],
    [9,25,40,24],
    [4,9,36,24],
    [25,49,56,40],
    [9,16,48,36]
  ],v=>({
    prompt:L(`Površine dva slična trougla su <b>P₁ = ${v[0]} cm²</b> i <b>P₂ = ${v[1]} cm²</b>. Ako je obim većeg trougla <b>O₂ = ${v[2]} cm</b>, izračunaj obim manjeg trougla <b>O₁</b> (u cm).`,
             `Површине два слична троугла су <b>P₁ = ${v[0]} cm²</b> и <b>P₂ = ${v[1]} cm²</b>. Ако је обим већег троугла <b>O₂ = ${v[2]} cm</b>, израчунај обим мањег троугла <b>O₁</b> (у cm).`),
    answer:v[3],
    hint:L('Prvo izvuci koren k = √(P₁ / P₂), pa onda O₁ = k · O₂!','Прво извуци корен k = √(P₁ / P₂), па онда O₁ = k · O₂!'),
    steps:[L(`k = √(${v[0]}/${v[1]}) = ${Math.sqrt(v[0])}/${Math.sqrt(v[1])} ⇒ O₁ = (${Math.sqrt(v[0])}/${Math.sqrt(v[1])}) · ${v[2]} = ${v[3]} cm.`,`k = √(${v[0]}/${v[1]}) = ${Math.sqrt(v[0])}/${Math.sqrt(v[1])} ⇒ O₁ = (${Math.sqrt(v[0])}/${Math.sqrt(v[1])}) · ${v[2]} = ${v[3]} cm.`)]
  })),
  N('sl5-a-trap','advanced','g8-obim-povrsina-slicnih',[
    [64,1,2,48],
    [72,2,3,40],
    [100,3,5,64],
    [81,2,3,45],
    [125,2,5,105]
  ],v=>({
    prompt:L(`Površina △ABC iznosi <b>${v[0]} cm²</b>. Prava MN ∥ BC odseca △AMN tako da je <b>|AM| : |AB| = ${v[1]} : ${v[2]}</b>. Izračunaj površinu trapeza <b>MBCN</b> (u cm²).`,
             `Површина △ABC износи <b>${v[0]} cm²</b>. Права MN ∥ BC одсеца △AMN тако да је <b>|AM| : |AB| = ${v[1]} : ${v[2]}</b>. Израчунај површину трапеза <b>MBCN</b> (у cm²).`),
    answer:v[3],
    hint:L(`k = ${v[1]}/${v[2]} ⇒ P(△AMN) = k² · ${v[0]}, a P(MBCN) = ${v[0]} − P(△AMN)!`,`k = ${v[1]}/${v[2]} ⇒ P(△AMN) = k² · ${v[0]}, а P(MBCN) = ${v[0]} − P(△AMN)!`),
    steps:[L(`P(△AMN) = (${v[1]*v[1]}/${v[2]*v[2]}) · ${v[0]} = ${v[0]-v[3]} cm² ⇒ P(MBCN) = ${v[0]} − ${v[0]-v[3]} = ${v[3]} cm².`,`P(△AMN) = (${v[1]*v[1]}/${v[2]*v[2]}) · ${v[0]} = ${v[0]-v[3]} cm² ⇒ P(MBCN) = ${v[0]} − ${v[0]-v[3]} = ${v[3]} cm².`)]
  })),

  /* 6. Primena sličnosti u praksi (15 varijanti) */
  N('sl6-b-shadow','basic','g8-primena-slicnosti',[
    [2,3,18,12],
    [1.5,2,14,10.5],
    [1.8,1.2,16,24],
    [2,1.5,12,16],
    [1.6,2,15,12]
  ],v=>({
    prompt:L(`Štap visine <b>${String(v[0]).replace('.',',')} m</b> baca senku dužine <b>${String(v[1]).replace('.',',')} m</b>. Koliko je visoko drvo (u metrima) koje u isto vreme baca senku dužine <b>${v[2]} m</b>?`,
             `Штап висине <b>${String(v[0]).replace('.',',')} m</b> баца сенку дужине <b>${String(v[1]).replace('.',',')} m</b>. Колико је високо дрво (у метрима) које у исто време баца сенку дужине <b>${v[2]} m</b>?`),
    answer:v[3],
    hint:L('Paralelni Sunčevi zraci grade slične pravougle trouglove: H : h = S : s!','Паралелни Сунчеви зраци граде сличне правоугле троуглове: H : h = S : s!'),
    steps:[L(`H = (${String(v[0]).replace('.',',')} · ${v[2]}) / ${String(v[1]).replace('.',',')} = ${String(v[3]).replace('.',',')} m.`,`H = (${String(v[0]).replace('.',',')} · ${v[2]}) / ${String(v[1]).replace('.',',')} = ${String(v[3]).replace('.',',')} m.`)]
  })),
  N('sl6-m-river','medium','g8-primena-slicnosti',[
    [8,4,18,36],
    [6,3,14,28],
    [9,3,11,33],
    [10,5,17,34],
    [12,4,15,45]
  ],v=>({
    prompt:L(`Pri merenju širine reke dobijeni su slični pravougli trouglovi △ABC ∼ △EDC sa <b>|AB| = ${v[0]} m</b>, <b>|BC| = ${v[1]} m</b> i <b>|CD| = ${v[2]} m</b>. Izračunaj širinu reke <b>|DE|</b> (u m).`,
             `При мерењу ширине реке добијени су слични правоугли троуглови △ABC ∼ △EDC са <b>|AB| = ${v[0]} m</b>, <b>|BC| = ${v[1]} m</b> и <b>|CD| = ${v[2]} m</b>. Израчунај ширину реке <b>|DE|</b> (у m).`),
    answer:v[3],
    hint:L('Postavi proporciju odgovarajućih kateta: |DE| : |AB| = |CD| : |BC|!','Постави пропорцију одговарајућих катета: |DE| : |AB| = |CD| : |BC|!'),
    steps:[L(`|DE| = (${v[0]} · ${v[2]}) / ${v[1]} = ${v[3]} m.`,`|DE| = (${v[0]} · ${v[2]}) / ${v[1]} = ${v[3]} m.`)]
  })),
  N('sl6-a-map','advanced','g8-primena-slicnosti',[
    [1000,6,600],
    [500,8,200],
    [2000,5,2000],
    [1000,12,1200],
    [500,24,600]
  ],v=>({
    prompt:L(`Na planu razmere <b>1 : ${v[0]}</b> parcela ima površinu <b>${v[1]} cm²</b>. Kolika je stvarna površina parcele (u <b>m²</b>)?`,
             `На плану размере <b>1 : ${v[0]}</b> парцела има површину <b>${v[1]} cm²</b>. Колика је стварна површина парцеле (у <b>m²</b>)?`),
    answer:v[2],
    hint:L(`Prvo 1 cm ↦ ${v[0]/100} m, pa kvadriraj: 1 cm² ↦ ${(v[0]/100)*(v[0]/100)} m²!`,`Прво 1 cm ↦ ${v[0]/100} m, па квадрирај: 1 cm² ↦ ${(v[0]/100)*(v[0]/100)} m²!`),
    steps:[L(`1 cm ↦ ${v[0]/100} m ⇒ 1 cm² ↦ ${(v[0]/100)*(v[0]/100)} m² ⇒ ${v[1]} · ${(v[0]/100)*(v[0]/100)} = ${v[2]} m².`,`1 cm ↦ ${v[0]/100} m ⇒ 1 cm² ↦ ${(v[0]/100)*(v[0]/100)} m² ⇒ ${v[1]} · ${(v[0]/100)*(v[0]/100)} = ${v[2]} m².`)]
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

G8.registerAreaModule('slicnost',{
  practice:{
    id:'slicnost',
    grade:8,
    area:'slicnost',
    title:L('Pametno vežbanje — Sličnost i Talesova teorema (8. razred)','Паметно вежбање — Сличност и Талесова теорема (8. разред)'),
    topics:topicTitles,
    topicTitles,
    testId:'g8-test-slicnost',
    templates,
    build,
    validate
  }
});
})();
