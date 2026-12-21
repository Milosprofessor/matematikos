(function(){
const L=(lat,cyrl)=>[lat,cyrl];
const fmt=n=>n<0?'−'+Math.abs(n):String(n);
const fmtDec=n=>String(n).replace('.',',').replace('-','−');
const sup=n=>String(n).replace(/-/g,'⁻').replace(/[0-9]/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);

const topics={
  'g7-stepen-prirodni':L('Stepen sa prirodnim izložiocem','Степен са природним изложиоцем'),
  'g7-mnozenje-deljenje-stepena':L('Množenje i deljenje stepena iste osnove','Множење и дељење степена исте основе'),
  'g7-stepenovanje-stepena':L('Stepenovanje proizvoda, količnika i stepena','Степеновање производа, количника и степена'),
  'g7-stepen-celi':L('Stepen sa celim izložiocem (a⁰ i a⁻ⁿ)','Степен са целим изложиоцем (a⁰ и a⁻ⁿ)'),
  'g7-standardni-zapis':L('Standardni (naučni) zapis broja','Стандардни (научни) запис броја'),
  'g7-izrazi-stepeni':L('Složeni izrazi sa stepenima','Сложени изрази са степенима')
};

const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});

const templates=[
  /* 1. Stepen sa prirodnim izložiocem */
  N('s1-b-val','basic','g7-stepen-prirodni',[[2,5,32],[3,4,81],[5,3,125],[2,6,64],[4,3,64]],v=>({
    prompt:L(`Izračunaj vrednost stepena <b>${v[0]}${sup(v[1])}</b>.`,`Израчунај вредност степена <b>${v[0]}${sup(v[1])}</b>.`),
    answer:v[2],
    hint:L(`Pomnoži osnovu ${v[0]} samu sa sobom ukupno ${v[1]} puta!`,`Помножи основу ${v[0]} саму са собом укупно ${v[1]} пута!`),
    steps:[L(`${v[0]}${sup(v[1])} = ${Array(v[1]).fill(v[0]).join(' · ')} = ${v[2]}.`,`${v[0]}${sup(v[1])} = ${Array(v[1]).fill(v[0]).join(' · ')} = ${v[2]}.`)]
  })),
  N('s1-m-sign','medium','g7-stepen-prirodni',[[-2,4,-2,3,8],[-3,3,2,4,-11],[-2,5,-3,2,-23],[-4,2,-2,3,8],[-5,2,-2,3,17]],v=>({
    prompt:L(`Izračunaj vrednost izraza: <b>(${fmt(v[0])})${sup(v[1])} + ${v[2]<0?`(${fmt(v[2])})`:v[2]}${sup(v[3])}</b>.`,`Израчунај вредност израза: <b>(${fmt(v[0])})${sup(v[1])} + ${v[2]<0?`(${fmt(v[2])})`:v[2]}${sup(v[3])}</b>.`),
    answer:v[4],
    hint:L('Pazi na znak: paran izložilac daje +, a neparan izložilac daje −!','Пази на знак: паран изложилац даје +, а непаран изложилац даје −!'),
    steps:[
      L(`(${fmt(v[0])})${sup(v[1])} = ${fmt(v[0]**v[1])};  ${v[2]<0?`(${fmt(v[2])})`:v[2]}${sup(v[3])} = ${fmt(v[2]**v[3])}.`,`(${fmt(v[0])})${sup(v[1])} = ${fmt(v[0]**v[1])};  ${v[2]<0?`(${fmt(v[2])})`:v[2]}${sup(v[3])} = ${fmt(v[2]**v[3])}.`),
      L(`${fmt(v[0]**v[1])} + ${v[2]**v[3]<0?`(${fmt(v[2]**v[3])})`:fmt(v[2]**v[3])} = ${fmt(v[4])}.`,`${fmt(v[0]**v[1])} + ${v[2]**v[3]<0?`(${fmt(v[2]**v[3])})`:fmt(v[2]**v[3])} = ${fmt(v[4])}.`)
    ]
  })),
  N('s1-a-paren','advanced','g7-stepen-prirodni',[[2,4,3,2,-7],[3,2,2,3,-17],[2,3,5,2,17],[4,2,3,3,-43],[5,2,2,4,-9]],v=>({
    prompt:L(`Pazi na zagrade! Izračunaj: <b>−${v[0]}${sup(v[1])} + (−${v[2]})${sup(v[3])}</b>.`,`Пази на заграде! Израчунај: <b>−${v[0]}${sup(v[1])} + (−${v[2]})${sup(v[3])}</b>.`),
    answer:v[4],
    hint:L(`U prvom sabirku nema zagrade: −${v[0]}${sup(v[1])} = −(${v[0]}${sup(v[1])}) = ${fmt(-(v[0]**v[1]))}!`,`У првом сабирку нема заграде: −${v[0]}${sup(v[1])} = −(${v[0]}${sup(v[1])}) = ${fmt(-(v[0]**v[1]))}!`),
    steps:[
      L(`−${v[0]}${sup(v[1])} = ${fmt(-(v[0]**v[1]))};  (−${v[2]})${sup(v[3])} = ${fmt((-v[2])**v[3])}.`,`−${v[0]}${sup(v[1])} = ${fmt(-(v[0]**v[1]))};  (−${v[2]})${sup(v[3])} = ${fmt((-v[2])**v[3])}.`),
      L(`Ukupno: ${fmt(-(v[0]**v[1]))} + (${fmt((-v[2])**v[3])}) = ${fmt(v[4])}.`,`Укупно: ${fmt(-(v[0]**v[1]))} + (${fmt((-v[2])**v[3])}) = ${fmt(v[4])}.`)
    ]
  })),

  /* 2. Množenje i deljenje stepena jednakih osnova */
  N('s2-b-muldiv','basic','g7-mnozenje-deljenje-stepena',[[2,5,4,6,8],[3,6,2,5,27],[5,7,3,8,25],[2,8,3,7,16],[4,5,2,5,16]],v=>({
    prompt:L(`Uprosti i izračunaj: <b>${v[0]}${sup(v[1])} · ${v[0]}${sup(v[2])} : ${v[0]}${sup(v[3])}</b>.`,`Упрости и израчунај: <b>${v[0]}${sup(v[1])} · ${v[0]}${sup(v[2])} : ${v[0]}${sup(v[3])}</b>.`),
    answer:v[4],
    hint:L('Osnova ostaje ista: saberi izložioce pri množenju i oduzmi pri deljenju!','Основа остаје иста: сабери изложиоце при множењу и одузми при дељењу!'),
    steps:[L(`${v[0]}${sup(v[1]+v[2]-v[3])} = ${v[4]}.`,`${v[0]}${sup(v[1]+v[2]-v[3])} = ${v[4]}.`)]
  })),
  N('s2-m-samebase','medium','g7-mnozenje-deljenje-stepena',[[16,2,5,8,2,3,8],[9,3,6,27,3,3,9],[32,2,4,4,2,5,4],[25,5,6,125,5,3,25],[8,2,7,16,2,3,8]],v=>({
    prompt:L(`Svedi na istu osnovu i izračunaj: <b>(${v[0]} · ${v[1]}${sup(v[2])}) : (${v[3]} · ${v[4]}${sup(v[5])})</b>.`,`Сведи на исту основу и израчунај: <b>(${v[0]} · ${v[1]}${sup(v[2])}) : (${v[3]} · ${v[4]}${sup(v[5])})</b>.`),
    answer:v[6],
    hint:L(`Zapiši brojeve ${v[0]} i ${v[3]} kao stepene broja ${v[1]}!`,`Запиши бројеве ${v[0]} и ${v[3]} као степене броја ${v[1]}!`),
    steps:[
      L(`Svedemo na osnovu ${v[1]} i saberemo izložioce u brojiocu i imeniocu.`,`Сведемо на основу ${v[1]} и саберемо изложиоце у бројиоцу и имениоцу.`),
      L(`Posle oduzimanja izložilaca dobijamo ${v[6]}.`,`После одузимања изложилаца добијамо ${v[6]}.`)
    ]
  })),
  N('s2-a-findn','advanced','g7-mnozenje-deljenje-stepena',[[2,4,11,7],[3,5,12,7],[5,3,9,6],[2,6,15,9],[3,2,10,8]],v=>({
    prompt:L(`Odredi prirodan broj <b>n</b> tako da važi: <b>${v[0]}ⁿ · ${v[0]}${sup(v[1])} = ${v[0]}${sup(v[2])}</b>.`,`Одреди природан број <b>n</b> тако да важи: <b>${v[0]}ⁿ · ${v[0]}${sup(v[1])} = ${v[0]}${sup(v[2])}</b>.`),
    answer:v[3],
    hint:L(`Saberi izložioce na levoj strani: n + ${v[1]} = ${v[2]}!`,`Сабери изложиоце на левој страни: n + ${v[1]} = ${v[2]}!`),
    steps:[L(`${v[0]}ⁿ⁺${sup(v[1])} = ${v[0]}${sup(v[2])} ⇒ n + ${v[1]} = ${v[2]} ⇒ n = ${v[3]}.`,`${v[0]}ⁿ⁺${sup(v[1])} = ${v[0]}${sup(v[2])} ⇒ n + ${v[1]} = ${v[2]} ⇒ n = ${v[3]}.`)]
  })),

  /* 3. Stepenovanje proizvoda, količnika i stepena */
  N('s3-b-powpow','basic','g7-stepenovanje-stepena',[[2,3,4,10,4],[3,2,3,4,9],[5,2,4,6,25],[2,2,5,7,8],[3,3,2,3,27]],v=>({
    prompt:L(`Izračunaj: <b>(${v[0]}${sup(v[1])})${sup(v[2])} : ${v[0]}${sup(v[3])}</b>.`,`Израчунај: <b>(${v[0]}${sup(v[1])})${sup(v[2])} : ${v[0]}${sup(v[3])}</b>.`),
    answer:v[4],
    hint:L('Kod stepenovanja stepena izložioci se MNOŽE: (aᵐ)ⁿ = aᵐ·ⁿ!','Код степеновања степена изложиоци се МНОЖЕ: (aᵐ)ⁿ = aᵐ·ⁿ!'),
    steps:[L(`${v[0]}${sup(v[1]*v[2])} : ${v[0]}${sup(v[3])} = ${v[0]}${sup(v[1]*v[2]-v[3])} = ${v[4]}.`,`${v[0]}${sup(v[1]*v[2])} : ${v[0]}${sup(v[3])} = ${v[0]}${sup(v[1]*v[2]-v[3])} = ${v[4]}.`)]
  })),
  N('s3-m-sameexp','medium','g7-stepenovanje-stepena',[[18,6,3,27],[14,7,4,16],[15,5,3,27],[24,6,2,16],[20,4,3,125]],v=>({
    prompt:L(`Izračunaj koristeći pravilo jednakih izložilaca: <b>${v[0]}${sup(v[2])} : ${v[1]}${sup(v[2])}</b>.`,`Израчунај користећи правило једнаких изложилаца: <b>${v[0]}${sup(v[2])} : ${v[1]}${sup(v[2])}</b>.`),
    answer:v[3],
    hint:L(`Podeli prvo osnove pod zajedničkim izložiocem: (${v[0]} : ${v[1]})${sup(v[2])}!`,`Подели прво основе под заједничким изложиоцем: (${v[0]} : ${v[1]})${sup(v[2])}!`),
    steps:[L(`(${v[0]} : ${v[1]})${sup(v[2])} = ${v[0]/v[1]}${sup(v[2])} = ${v[3]}.`,`(${v[0]} : ${v[1]})${sup(v[2])} = ${v[0]/v[1]}${sup(v[2])} = ${v[3]}.`)]
  })),
  N('s3-a-trick','advanced','g7-stepenovanje-stepena',[[2,7,5,5,400000],[2,6,5,4,40000],[5,5,2,3,25000],[2,5,5,4,20000],[5,4,2,3,5000]],v=>({
    prompt:L(`Izračunaj bez digitrona: <b>${v[0]}${sup(v[1])} · ${v[2]}${sup(v[3])}</b>.`,`Израчунај без дигитрона: <b>${v[0]}${sup(v[1])} · ${v[2]}${sup(v[3])}</b>.`),
    answer:v[4],
    hint:L('Razdvoj veći izložilac tako da dobiješ par (2 · 5)ᵏ = 10ᵏ!','Раздвој већи изложилац тако да добијеш пар (2 · 5)ᵏ = 10ᵏ!'),
    steps:[
      L(`Izdvojimo manji izložilac k = ${Math.min(v[1],v[3])} i spojimo (2 · 5)${sup(Math.min(v[1],v[3]))} = 10${sup(Math.min(v[1],v[3]))}.`,`Издвојимо мањи изложилац k = ${Math.min(v[1],v[3])} и спојимо (2 · 5)${sup(Math.min(v[1],v[3]))} = 10${sup(Math.min(v[1],v[3]))}.`),
      L(`Preostali činilac pomnožen sa 10${sup(Math.min(v[1],v[3]))} daje ${v[4]}.`,`Преостали чинилац помножен са 10${sup(Math.min(v[1],v[3]))} даје ${v[4]}.`)
    ]
  })),

  /* 4. Stepen sa celim izložiocem */
  N('s4-b-zero','basic','g7-stepen-celi',[[3,-2,10],[2,-3,9],[4,-2,17],[5,-2,26],[2,-4,17]],v=>({
    prompt:L(`Izračunaj vrednost izraza: <b>(1/${v[0]})${sup(v[1])} + (−7)⁰</b>.`,`Израчунај вредност израза: <b>(1/${v[0]})${sup(v[1])} + (−7)⁰</b>.`),
    answer:v[2],
    hint:L(`Okreni razlomak (1/${v[0]})${sup(v[1])} = ${v[0]}${sup(-v[1])}, a (−7)⁰ = 1!`,`Окрени разломак (1/${v[0]})${sup(v[1])} = ${v[0]}${sup(-v[1])}, а (−7)⁰ = 1!`),
    steps:[L(`${v[0]}${sup(-v[1])} + 1 = ${v[0]**(-v[1])} + 1 = ${v[2]}.`,`${v[0]}${sup(-v[1])} + 1 = ${v[0]**(-v[1])} + 1 = ${v[2]}.`)]
  })),
  N('s4-m-negexp','medium','g7-stepen-celi',[[2,-3,-6,8],[3,-2,-5,27],[5,-4,-6,25],[2,-5,-9,16],[4,-3,-5,16]],v=>({
    prompt:L(`Primeni pravilo deljenja i izračunaj: <b>${v[0]}${sup(v[1])} : ${v[0]}${sup(v[2])}</b>.`,`Примени правило дељења и израчунај: <b>${v[0]}${sup(v[1])} : ${v[0]}${sup(v[2])}</b>.`),
    answer:v[3],
    hint:L(`Oduzmi izložioce pazeći na dvostruki minus: ${fmt(v[1])} − (${fmt(v[2])}) = ${v[1]-v[2]}!`,`Одузми изложиоце пазећи на двоструки минус: ${fmt(v[1])} − (${fmt(v[2])}) = ${v[1]-v[2]}!`),
    steps:[L(`${v[0]}${sup(v[1]-v[2])} = ${v[3]}.`,`${v[0]}${sup(v[1]-v[2])} = ${v[3]}.`)]
  })),
  N('s4-a-sum','advanced','g7-stepen-celi',[[2,2,1],[4,12,3],[3,6,2],[2,6,1.5],[5,20,4]],v=>({
    prompt:L(`Izračunaj: <b>(${v[0]}⁻¹ + ${v[1]}⁻¹)⁻¹</b> (ako nije ceo broj, upiši decimalno, npr. 1,5).`,`Израчунај: <b>(${v[0]}⁻¹ + ${v[1]}⁻¹)⁻¹</b> (ако није цео број, упиши децимално, нпр. 1,5).`),
    answer:v[2],
    hint:L(`Prvo saberi razlomke 1/${v[0]} + 1/${v[1]} u zagradi, pa na kraju uzmi recipročnu vrednost!`,`Прво сабери разломке 1/${v[0]} + 1/${v[1]} у загради, па на крају узми реципрочну вредност!`),
    steps:[
      L(`1/${v[0]} + 1/${v[1]} = ${v[0]+v[1]}/${v[0]*v[1]}.`,`1/${v[0]} + 1/${v[1]} = ${v[0]+v[1]}/${v[0]*v[1]}.`),
      L(`Recipročna vrednost je ${v[0]*v[1]}/${v[0]+v[1]} = ${fmtDec(v[2])}.`,`Реципрочна вредност је ${v[0]*v[1]}/${v[0]+v[1]} = ${fmtDec(v[2])}.`)
    ]
  })),

  /* 5. Standardni (naučni) zapis broja */
  C('s5-b-big','basic','g7-standardni-zapis',[
    ['450 000','4,5 · 10⁵',['4,5 · 10⁵','45 · 10⁴','4,5 · 10⁶','0,45 · 10⁶']],
    ['7 200 000','7,2 · 10⁶',['7,2 · 10⁶','72 · 10⁵','7,2 · 10⁵','7,2 · 10⁷']],
    ['38 000','3,8 · 10⁴',['3,8 · 10⁴','38 · 10³','3,8 · 10³','3,8 · 10⁵']],
    ['910 000 000','9,1 · 10⁸',['9,1 · 10⁸','91 · 10⁷','9,1 · 10⁷','9,1 · 10⁹']],
    ['60 500','6,05 · 10⁴',['6,05 · 10⁴','60,5 · 10³','6,05 · 10⁵','6,5 · 10⁴']]
  ],v=>({
    prompt:L(`Koji zapis predstavlja <b>standardni (naučni) zapis</b> broja <b>${v[0]}</b>?`,`Који запис представља <b>стандардни (научни) запис</b> броја <b>${v[0]}</b>?`),
    answer:v[1],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('U standardnom zapisu a · 10ⁿ mora važiti 1 ≤ a < 10 — stavi zarez iza prve cifre i izbroj mesta ulevo!','У стандардном запису a · 10ⁿ мора важити 1 ≤ a < 10 — стави зарез иза прве цифре и изброј места улево!'),
    steps:[L(`${v[0]} = ${v[1]}.`,`${v[0]} = ${v[1]}.`)]
  })),
  C('s5-m-small','medium','g7-standardni-zapis',[
    ['0,00032','3,2 · 10⁻⁴',['3,2 · 10⁻⁴','3,2 · 10⁻³','32 · 10⁻⁵','3,2 · 10⁴']],
    ['0,0075','7,5 · 10⁻³',['7,5 · 10⁻³','7,5 · 10⁻²','75 · 10⁻⁴','7,5 · 10⁻⁴']],
    ['0,00008','8 · 10⁻⁵',['8 · 10⁻⁵','8 · 10⁻⁴','0,8 · 10⁻⁴','8 · 10⁻⁶']],
    ['0,0000041','4,1 · 10⁻⁶',['4,1 · 10⁻⁶','4,1 · 10⁻⁵','41 · 10⁻⁷','4,1 · 10⁻⁷']],
    ['0,056','5,6 · 10⁻²',['5,6 · 10⁻²','5,6 · 10⁻¹','56 · 10⁻³','5,6 · 10⁻³']]
  ],v=>({
    prompt:L(`Zapiši mali broj <b>${v[0]}</b> u standardnom (naučnom) zapisu:`,`Запиши мали број <b>${v[0]}</b> у стандардном (научном) запису:`),
    answer:v[1],
    choices:v[2].map(x=>({value:x,label:L(x,x)})),
    hint:L('Izbroj za koliko mesta pomeraš zarez UDESNO do iza prve nenulte cifre (taj broj sa minusom je izložilac)!','Изброј за колико места помераш зарез УДЕСНО до иза прве ненулте цифре (тај број са минусом је изложилац)!'),
    steps:[L(`${v[0]} = ${v[1]}.`,`${v[0]} = ${v[1]}.`)]
  })),
  N('s5-a-exp','advanced','g7-standardni-zapis',[[4,5,5,3,9],[6,4,5,2,7],[8,6,5,-2,5],[5,7,4,-3,5],[2.5,6,8,2,9]],v=>({
    prompt:L(`Proizvod <b>(${fmtDec(v[0])} · 10${sup(v[1])}) · (${v[2]} · 10${sup(v[3])})</b> zapiši u standardnom zapisu <b>a · 10ⁿ</b>. Koliko iznosi izložilac <b>n</b>?`,`Производ <b>(${fmtDec(v[0])} · 10${sup(v[1])}) · (${v[2]} · 10${sup(v[3])})</b> запиши у стандардном запису <b>a · 10ⁿ</b>. Колико износи изложилац <b>n</b>?`),
    answer:v[4],
    hint:L(`Pomnoži ${fmtDec(v[0])} · ${v[2]} = ${v[0]*v[2]} (= ${fmtDec((v[0]*v[2])/10)} · 10¹) i saberi sve izložioce desetke!`,`Помножи ${fmtDec(v[0])} · ${v[2]} = ${v[0]*v[2]} (= ${fmtDec((v[0]*v[2])/10)} · 10¹) и сабери све изложиоце десетке!`),
    steps:[
      L(`(${fmtDec(v[0])} · ${v[2]}) · 10${sup(v[1]+v[3])} = ${v[0]*v[2]} · 10${sup(v[1]+v[3])} = ${fmtDec((v[0]*v[2])/10)} · 10${sup(v[4])}.`,`(${fmtDec(v[0])} · ${v[2]}) · 10${sup(v[1]+v[3])} = ${v[0]*v[2]} · 10${sup(v[1]+v[3])} = ${fmtDec((v[0]*v[2])/10)} · 10${sup(v[4])}.`),
      L(`Traženi izložilac je n = ${v[4]}.`,`Тражени изложилац је n = ${v[4]}.`)
    ]
  })),

  /* 6. Složeni izrazi sa stepenima */
  N('s6-b-sum','basic','g7-izrazi-stepeni',[[2,9,8,4],[2,12,10,8],[3,8,7,9],[5,6,5,25],[2,15,12,16]],v=>({
    prompt:L(`Izračunaj vrednost izraza: <b>(${v[0]}${sup(v[1])} + ${v[0]}${sup(v[1])}${v[0]===3?' + '+v[0]+sup(v[1]):v[0]===5?' + '+v[0]+sup(v[1])+' + '+v[0]+sup(v[1])+' + '+v[0]+sup(v[1]):''}) : ${v[0]}${sup(v[2])}</b>.`,`Израчунај вредност израза: <b>(${v[0]}${sup(v[1])} + ${v[0]}${sup(v[1])}${v[0]===3?' + '+v[0]+sup(v[1]):v[0]===5?' + '+v[0]+sup(v[1])+' + '+v[0]+sup(v[1])+' + '+v[0]+sup(v[1]):''}) : ${v[0]}${sup(v[2])}</b>.`),
    answer:v[3],
    hint:L(`U zagradi imaš ${v[0]} ${v[0]===5?'jednakih sabiraka':'jednaka sabirka'}: to je ${v[0]} · ${v[0]}${sup(v[1])} = ${v[0]}${sup(v[1]+1)}!`,`У загради имаш ${v[0]} ${v[0]===5?'једнаких сабирака':'једнака сабирка'}: то је ${v[0]} · ${v[0]}${sup(v[1])} = ${v[0]}${sup(v[1]+1)}!`),
    steps:[L(`${v[0]}${sup(v[1]+1)} : ${v[0]}${sup(v[2])} = ${v[0]}${sup(v[1]+1-v[2])} = ${v[3]}.`,`${v[0]}${sup(v[1]+1)} : ${v[0]}${sup(v[2])} = ${v[0]}${sup(v[1]+1-v[2])} = ${v[3]}.`)]
  })),
  N('s6-m-factor','medium','g7-izrazi-stepeni',[[2,10,9,8,6],[3,9,8,7,12],[5,8,7,6,30],[2,12,11,9,12],[3,11,10,8,36]],v=>({
    prompt:L(`Izvuci zajednički stepen i izračunaj: <b>(${v[0]}${sup(v[1])} + ${v[0]}${sup(v[2])}) : ${v[0]}${sup(v[3])}</b>.`,`Извуци заједнички степен и израчунај: <b>(${v[0]}${sup(v[1])} + ${v[0]}${sup(v[2])}) : ${v[0]}${sup(v[3])}</b>.`),
    answer:v[4],
    hint:L(`U zagradi izvuci manji stepen ${v[0]}${sup(v[2])}: ${v[0]}${sup(v[2])} · (${v[0]} + 1)!`,`У загради извуци мањи степен ${v[0]}${sup(v[2])}: ${v[0]}${sup(v[2])} · (${v[0]} + 1)!`),
    steps:[L(`[${v[0]}${sup(v[2])} · (${v[0]} + 1)] : ${v[0]}${sup(v[3])} = ${v[0]}${sup(v[2]-v[3])} · ${v[0]+1} = ${v[4]}.`,`[${v[0]}${sup(v[2])} · (${v[0]} + 1)] : ${v[0]}${sup(v[3])} = ${v[0]}${sup(v[2]-v[3])} · ${v[0]+1} = ${v[4]}.`)]
  })),
  N('s6-a-prime','advanced','g7-izrazi-stepeni',[
    ['(6⁴ · 2⁻²) : (3⁴ · 2)',2],
    ['(4⁶ · 9⁴) : (6⁶ · 2⁴)',36],
    ['(12³ · 3²) : (6⁴ · 2²)',3],
    ['(10⁵ · 4²) : (5⁵ · 2⁷)',4],
    ['(15⁴ · 2³) : (3⁴ · 5³ · 2²)',10]
  ],v=>({
    prompt:L(`Razloži osnove na proste činioce (2, 3, 5) i izračunaj: <b>${v[0]}</b>.`,`Разложи основе на просте чиниоце (2, 3, 5) и израчунај: <b>${v[0]}</b>.`),
    answer:v[1],
    hint:L('Zameni 4=2², 6=2·3, 9=3², 10=2·5, 12=2²·3, 15=3·5, pa saberi i oduzmi izložioce za svaku prostu osnovu!','Замени 4=2², 6=2·3, 9=3², 10=2·5, 12=2²·3, 15=3·5, па сабери и одузми изложиоце за сваку просту основу!'),
    steps:[L(`Posle svođenja na proste osnove i skraćivanja izložilaca dobija se ${v[1]}.`,`После свођења на просте основе и скраћивања изложилаца добија се ${v[1]}.`)]
  }))
];

function build(t,i){
  const v=t.variants[((i%t.variants.length)+t.variants.length)%t.variants.length];
  const q=t.make(v);
  return Object.assign(q,{templateId:t.id,level:t.level,topic:t.topic,kind:t.kind,variantIndex:i});
}
function validate(q){
  if(!q?.prompt||!q?.hint||!q?.steps?.length)return false;
  if(q.kind==='number')return Number.isFinite(q.answer);
  return Boolean(q.choices?.some(x=>String(x.value)===String(q.answer)));
}

window.MatematikONPracticeAreas=window.MatematikONPracticeAreas||{};
window.MatematikONPracticeAreas['stepeni']={
  id:'stepeni',
  grade:7,
  title:L('Stepeni i standardni zapis','Степени и стандардни запис'),
  topics,
  templates,
  testId:'g7-test-stepeni',
  build,
  validate
};
})();
