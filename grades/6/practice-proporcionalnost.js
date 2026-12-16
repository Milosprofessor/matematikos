(function(){
const L=(a,b)=>[a,b];
const ch=(value,a,b)=>({value:String(value),label:L(String(a),String(b))});
const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});
const P=(id,level,topic,variants,make)=>({id,level,topic,kind:'coords',variants,make});
const fmt=n=>n<0?`−${Math.abs(n)}`:String(n);
const fmtDec=n=>String(n).replace('.',',');

const quadChoices=[
  ch('I','I kvadrant','I квадрант'),
  ch('II','II kvadrant','II квадрант'),
  ch('III','III kvadrant','III квадрант'),
  ch('IV','IV kvadrant','IV квадрант')
];

const topics={
  'g6-koordinatni-sistem':L('Pravougli koordinatni sistem (4 kvadranta)','Правоугли координатни систем (4 квадранта)'),
  'g6-razmera-proporcija':L('Razmera i proporcija','Размера и пропорција'),
  'g6-direktna-proporcionalnost':L('Direktna proporcionalnost','Директна пропорционалност'),
  'g6-obrnuta-proporcionalnost':L('Obrnuta proporcionalnost','Обрнута пропорционалност'),
  'g6-procenti-primena':L('Procenti i primena u praksi','Проценти и примена у пракси'),
  'g6-tabele-dijagrami-podaci':L('Tabele, dijagrami i tumačenje podataka','Табеле, дијаграми и тумачење података')
};

const templates=[
  /* 1. Koordinatni sistem */
  C('pr1-b-quad','basic','g6-koordinatni-sistem',[[-3,5,'II'],[4,-2,'IV'],[-6,-1,'III'],[7,3,'I'],[-2,8,'II']],v=>({
    prompt:L(`U kom kvadrantu leži tačka <b>A(${fmt(v[0])}, ${fmt(v[1])})</b>?`,`У ком квадранту лежи тачка <b>A(${fmt(v[0])}, ${fmt(v[1])})</b>?`),
    answer:v[2],choices:quadChoices,
    hint:L('Znaci kvadranata: I(+,+), II(−,+), III(−,−), IV(+,−).','Знаци квадраната: I(+,+), II(−,+), III(−,−), IV(+,−).'),
    steps:[L(`Znaci su (${v[0]>0?'+':'−'}, ${v[1]>0?'+':'−'}) ⇒ ${v[2]} kvadrant.`,`Знаци су (${v[0]>0?'+':'−'}, ${v[1]>0?'+':'−'}) ⇒ ${v[2]} квадрант.`)]
  })),
  P('pr1-m-rectd','medium','g6-koordinatni-sistem',[[-2,-1,5,3],[-3,1,4,5],[1,-2,6,2],[-4,-3,2,1],[-1,-4,3,2]],v=>({
    prompt:L(`Tačke <b>A(${fmt(v[0])}, ${fmt(v[1])})</b>, <b>B(${fmt(v[2])}, ${fmt(v[1])})</b> i <b>C(${fmt(v[2])}, ${fmt(v[3])})</b> su tri temena pravougaonika ABCD. Zapiši koordinate četvrtog temena D kao <b>(x, y)</b>.`,`Тачке <b>A(${fmt(v[0])}, ${fmt(v[1])})</b>, <b>B(${fmt(v[2])}, ${fmt(v[1])})</b> и <b>C(${fmt(v[2])}, ${fmt(v[3])})</b> су три темена правоугаоника ABCD. Запиши координате четвртог темена D као <b>(x, y)</b>.`),
    answer:[v[0],v[3]],
    hint:L('Teme D ima istu x-koordinatu kao A i istu y-koordinatu kao C!','Теме D има исту x-координату као A и исту y-координату као C!'),
    steps:[L(`D = (x_A, y_C) = (${fmt(v[0])}, ${fmt(v[3])}).`,`D = (x_A, y_C) = (${fmt(v[0])}, ${fmt(v[3])}).`)]
  })),
  N('pr1-a-triarea','advanced','g6-koordinatni-sistem',[[-3,2,5,-4],[-2,-1,6,5],[-4,1,2,-3],[0,2,8,-2],[-5,-2,3,4]],v=>{
    const base=Math.abs(v[2]-v[0]),h=Math.abs(v[3]-v[1]),P=(base*h)/2;
    return{
      prompt:L(`Izračunaj površinu trougla sa temenima <b>A(${fmt(v[0])}, ${fmt(v[1])})</b>, <b>B(${fmt(v[2])}, ${fmt(v[1])})</b> i <b>C(1, ${fmt(v[3])})</b>.`,`Израчунај површину троугла са теменима <b>A(${fmt(v[0])}, ${fmt(v[1])})</b>, <b>B(${fmt(v[2])}, ${fmt(v[1])})</b> и <b>C(1, ${fmt(v[3])})</b>.`),
      answer:P,unit:'',
      hint:L('Stranica AB je horizontalna (dužina |x_B − x_A|), a visina je |y_C − y_A|!','Страница AB је хоризонтална (дужина |x_B − x_A|), а висина је |y_C − y_A|!'),
      steps:[
        L(`AB = |${fmt(v[2])} − (${fmt(v[0])})| = ${base};  h = |${fmt(v[3])} − (${fmt(v[1])})| = ${h}.`,`AB = |${fmt(v[2])} − (${fmt(v[0])})| = ${base};  h = |${fmt(v[3])} − (${fmt(v[1])})| = ${h}.`),
        L(`P = (${base} · ${h}) / 2 = ${P}.`,`P = (${base} · ${h}) / 2 = ${P}.`)
      ]
    };
  }),

  /* 2. Razmera i proporcija */
  N('pr2-b-prop','basic','g6-razmera-proporcija',[[6,9,15],[4,6,12],[5,10,14],[8,12,9],[3,7,21]],v=>{
    const x=(v[0]*v[2])/v[1];
    return{
      prompt:L(`Reši proporciju: <b>${v[0]} : x = ${v[1]} : ${v[2]}</b>. Koliko je x?`,`Реши пропорцију: <b>${v[0]} : x = ${v[1]} : ${v[2]}</b>. Колико је x?`),
      answer:x,unit:'',
      hint:L('Spoljašnji · spoljašnji = unutrašnji · unutrašnji: a · d = b · c!','Спољашњи · спољашњи = унутрашњи · унутрашњи: a · d = b · c!'),
      steps:[L(`${v[1]} · x = ${v[0]} · ${v[2]} = ${v[0]*v[2]} ⇒ x = ${x}.`,`${v[1]} · x = ${v[0]} · ${v[2]} = ${v[0]*v[2]} ⇒ x = ${x}.`)]
    };
  }),
  N('pr2-m-split','medium','g6-razmera-proporcija',[[180,4,5],[120,3,5],[210,2,5],[160,3,7],[144,5,7]],v=>{
    const k=v[0]/(v[1]+v[2]),big=Math.max(v[1],v[2])*k;
    return{
      prompt:L(`Broj <b>${v[0]}</b> podeljen je u razmeri <b>${v[1]} : ${v[2]}</b>. Koliki je VEĆI deo?`,`Број <b>${v[0]}</b> подељен је у размери <b>${v[1]} : ${v[2]}</b>. Колики је ВЕЋИ део?`),
      answer:big,unit:'',
      hint:L('Saberi delove razmere: (m + n)k = S, nađi k pa pomnoži sa većim delom!','Сабери делове размере: (m + n)k = S, нађи k па помножи са већим делом!'),
      steps:[
        L(`${v[1]+v[2]}k = ${v[0]} ⇒ k = ${k}.`,`${v[1]+v[2]}k = ${v[0]} ⇒ k = ${k}.`),
        L(`Veći deo = ${Math.max(v[1],v[2])} · ${k} = ${big}.`,`Већи део = ${Math.max(v[1],v[2])} · ${k} = ${big}.`)
      ]
    };
  }),
  N('pr2-a-map','advanced','g6-razmera-proporcija',[[200000,4.5],[250000,6],[500000,3.4],[1000000,7.5],[300000,5]],v=>{
    const kmPerCm=v[0]/100000,ans=Math.round(kmPerCm*v[1]*100)/100;
    return{
      prompt:L(`Na karti razmere <b>1 : ${v[0].toLocaleString('sr-RS')}</b> dva grada udaljena su <b>${fmtDec(v[1])} cm</b>. Koliko je njihovo stvarno rastojanje u kilometrima?`,`На карти размере <b>1 : ${v[0].toLocaleString('sr-RS')}</b> два града удаљена су <b>${fmtDec(v[1])} cm</b>. Колико је њихово стварно растојање у километрима?`),
      answer:ans,unit:' km',
      hint:L('Skini 5 nula iz razmere (1 km = 100 000 cm) da dobiješ koliko km vredi 1 cm na karti!','Скини 5 нула из размере (1 km = 100 000 cm) да добијеш колико km вреди 1 cm на карти!'),
      steps:[
        L(`1 cm na karti = ${fmtDec(kmPerCm)} km u prirodi.`,`1 cm на карти = ${fmtDec(kmPerCm)} km у природи.`),
        L(`${fmtDec(v[1])} · ${fmtDec(kmPerCm)} = ${fmtDec(ans)} km.`,`${fmtDec(v[1])} · ${fmtDec(kmPerCm)} = ${fmtDec(ans)} km.`)
      ]
    };
  }),

  /* 3. Direktna proporcionalnost */
  N('pr3-b-apples','basic','g6-direktna-proporcionalnost',[[4,520,7],[5,750,8],[3,420,9],[6,840,5],[4,600,9]],v=>{
    const unitPrice=v[1]/v[0],ans=unitPrice*v[2];
    return{
      prompt:L(`Ako <b>${v[0]} kg</b> jabuka košta <b>${v[1]} dinara</b>, koliko dinara košta <b>${v[2]} kg</b> istih jabuka?`,`Ако <b>${v[0]} kg</b> јабука кошта <b>${v[1]} динара</b>, колико динара кошта <b>${v[2]} kg</b> истих јабука?`),
      answer:ans,unit:' din',
      hint:L('Nađi cenu za 1 kg pa pomnoži sa traženom masom!','Нађи цену за 1 kg па помножи са траженом масом!'),
      steps:[
        L(`1 kg = ${v[1]} : ${v[0]} = ${unitPrice} din.`,`1 kg = ${v[1]} : ${v[0]} = ${unitPrice} din.`),
        L(`${v[2]} kg = ${v[2]} · ${unitPrice} = ${ans} din.`,`${v[2]} kg = ${v[2]} · ${unitPrice} = ${ans} din.`)
      ]
    };
  }),
  N('pr3-m-k','medium','g6-direktna-proporcionalnost',[[6,21,10],[4,18,12],[8,20,14],[5,17.5,8],[4,14,10]],v=>{
    const k=v[1]/v[0],ans=k*v[2];
    return{
      prompt:L(`Veličine x i y su <b>direktno proporcionalne</b>. Za x = ${v[0]} je y = ${fmtDec(v[1])}. Koliko je y za x = ${v[2]}?`,`Величине x и y су <b>директно пропорционалне</b>. За x = ${v[0]} је y = ${fmtDec(v[1])}. Колико је y за x = ${v[2]}?`),
      answer:ans,unit:'',
      hint:L('Izračunaj k = y / x, a zatim y = k · x!','Израчунај k = y / x, а затим y = k · x!'),
      steps:[
        L(`k = ${fmtDec(v[1])} : ${v[0]} = ${fmtDec(k)}.`,`k = ${fmtDec(v[1])} : ${v[0]} = ${fmtDec(k)}.`),
        L(`y = ${fmtDec(k)} · ${v[2]} = ${fmtDec(ans)}.`,`y = ${fmtDec(k)} · ${v[2]} = ${fmtDec(ans)}.`)
      ]
    };
  }),
  N('pr3-a-fuel','advanced','g6-direktna-proporcionalnost',[[6.4,375],[7.2,250],[8,325],[6,450],[5.6,250]],v=>{
    const ans=Math.round((v[0]*v[1])/100*100)/100;
    return{
      prompt:L(`Automobil troši <b>${fmtDec(v[0])} l</b> goriva na 100 km. Koliko litara goriva će potrošiti na putu dugom <b>${v[1]} km</b>?`,`Аутомобил троши <b>${fmtDec(v[0])} l</b> горива на 100 km. Колико литара горива ће потрошити на путу дугом <b>${v[1]} km</b>?`),
      answer:ans,unit:' l',
      hint:L('Direktna proporcionalnost: 100 : s = potrošnja : x!','Директна пропорционалност: 100 : s = потрошња : x!'),
      steps:[L(`x = (${fmtDec(v[0])} · ${v[1]}) / 100 = ${fmtDec(ans)} l.`,`x = (${fmtDec(v[0])} · ${v[1]}) / 100 = ${fmtDec(ans)} l.`)]
    };
  }),

  /* 4. Obrnuta proporcionalnost */
  N('pr4-b-workers','basic','g6-obrnuta-proporcionalnost',[[6,12,9],[8,15,10],[4,12,6],[5,16,8],[10,9,15]],v=>{
    const ans=(v[0]*v[1])/v[2];
    return{
      prompt:L(`Ekipa od <b>${v[0]} radnika</b> završi posao za <b>${v[1]} dana</b>. Za koliko dana će isti posao završiti <b>${v[2]} radnika</b>?`,`Екипа од <b>${v[0]} радника</b> заврши посао за <b>${v[1]} дана</b>. За колико дана ће исти посао завршити <b>${v[2]} радника</b>?`),
      answer:ans,unit:L(' dana',' дана'),
      hint:L('Obrnuta proporcionalnost: x₁ · y₁ = x₂ · y₂! Više radnika ⇒ manje dana!','Обрнута пропорционалност: x₁ · y₁ = x₂ · y₂! Више радника ⇒ мање дана!'),
      steps:[L(`${v[0]} · ${v[1]} = ${v[2]} · x ⇒ ${v[0]*v[1]} = ${v[2]}x ⇒ x = ${ans} dana.`,`${v[0]} · ${v[1]} = ${v[2]} · x ⇒ ${v[0]*v[1]} = ${v[2]}x ⇒ x = ${ans} дана.`)]
    };
  }),
  N('pr4-m-speed','medium','g6-obrnuta-proporcionalnost',[[90,4,3],[80,5,4],[75,4,5],[60,6,4],[100,3,5]],v=>{
    const ans=(v[0]*v[1])/v[2];
    return{
      prompt:L(`Voz brzinom <b>${v[0]} km/h</b> pređe put za <b>${v[1]} h</b>. Kolikom brzinom (u km/h) treba da se kreće da bi isti put prešao za <b>${v[2]} h</b>?`,`Воз брзином <b>${v[0]} km/h</b> пређе пут за <b>${v[1]} h</b>. Коликом брзином (у km/h) треба да се креће да би исти пут прешао за <b>${v[2]} h</b>?`),
      answer:ans,unit:' km/h',
      hint:L('Put je isti: v₁ · t₁ = v₂ · t₂!','Пут је исти: v₁ · t₁ = v₂ · t₂!'),
      steps:[L(`s = ${v[0]} · ${v[1]} = ${v[0]*v[1]} km ⇒ v₂ = ${v[0]*v[1]} : ${v[2]} = ${ans} km/h.`,`s = ${v[0]} · ${v[1]} = ${v[0]*v[1]} km ⇒ v₂ = ${v[0]*v[1]} : ${v[2]} = ${ans} km/h.`)]
    };
  }),
  N('pr4-a-after','advanced','g6-obrnuta-proporcionalnost',[[18,14,4,3],[12,20,5,-3],[15,16,4,3],[20,13,3,4],[16,15,3,4]],v=>{
    const remDays=v[1]-v[2],newCnt=v[0]-v[3],ans=(v[0]*remDays)/newCnt;
    const actionLat=v[3]>0?`otišlo je ${v[3]}`:`pridružilo se još ${Math.abs(v[3])}`;
    const actionCyrl=v[3]>0?`отишло је ${v[3]}`:`придружило се још ${Math.abs(v[3])}`;
    return{
      prompt:L(`Zaliha hrane dovoljna je za <b>${v[0]} planinara</b> na <b>${v[1]} dana</b>. Posle <b>${v[2]} dana</b> ${actionLat} planinara. Koliko dana će preostala hrana trajati preostaloj grupi?`,`Залиха хране довољна је за <b>${v[0]} планинара</b> на <b>${v[1]} дана</b>. После <b>${v[2]} дана</b> ${actionCyrl} планинара. Колико дана ће преостала храна трајати преосталој групи?`),
      answer:ans,unit:L(' dana',' дана'),
      hint:L('Prvo oduzmi protekle dane da nađeš preostali broj dana za staru grupu, pa primeni x₁·y₁ = x₂·y₂!','Прво одузми протекле дане да нађеш преостали број дана за стару групу, па примени x₁·y₁ = x₂·y₂!'),
      steps:[
        L(`Preostali dani za ${v[0]} planinara: ${v[1]} − ${v[2]} = ${remDays}; novi broj planinara: ${newCnt}.`,`Преостали дани за ${v[0]} планинара: ${v[1]} − ${v[2]} = ${remDays}; нови број планинара: ${newCnt}.`),
        L(`${v[0]} · ${remDays} = ${newCnt} · x ⇒ x = ${String(ans).replace('.',',')} dana.`,`${v[0]} · ${remDays} = ${newCnt} · x ⇒ x = ${String(ans).replace('.',',')} дана.`)
      ]
    };
  }),

  /* 5. Procenti i primena */
  N('pr5-b-of','basic','g6-procenti-primena',[[20,450],[15,800],[25,360],[35,240],[40,350]],v=>({
    prompt:L(`Koliko iznosi <b>${v[0]}%</b> od broja <b>${v[1]}</b>?`,`Колико износи <b>${v[0]}%</b> од броја <b>${v[1]}</b>?`),
    answer:(v[0]*v[1])/100,unit:'',
    hint:L('Pomnoži broj sa p / 100!','Помножи број са p / 100!'),
    steps:[L(`(${v[0]} / 100) · ${v[1]} = ${(v[0]*v[1])/100}.`,`(${v[0]} / 100) · ${v[1]} = ${(v[0]*v[1])/100}.`)]
  })),
  N('pr5-m-old','medium','g6-procenti-primena',[[25,3600],[20,4000],[15,2550],[30,4900],[10,5400]],v=>{
    const pct=100-v[0],orig=(v[1]*100)/pct;
    return{
      prompt:L(`Posle sniženja od <b>${v[0]}%</b> artikal košta <b>${v[1]} dinara</b>. Kolika je bila cena PRE sniženja (u dinarima)?`,`После снижења од <b>${v[0]}%</b> артикал кошта <b>${v[1]} динара</b>. Колика је била цена ПРЕ снижења (у динарима)?`),
      answer:orig,unit:' din',
      hint:L(`Nova cena čini ${pct}% stare cene! Podeli sa ${pct} pa pomnoži sa 100!`,`Нова цена чини ${pct}% старе цене! Подели са ${pct} па помножи са 100!`),
      steps:[
        L(`${pct}% = ${v[1]} din ⇒ 1% = ${v[1]/pct} din.`,`${pct}% = ${v[1]} din ⇒ 1% = ${v[1]/pct} din.`),
        L(`100% = ${orig} din.`,`100% = ${orig} din.`)
      ]
    };
  }),
  N('pr5-a-double','advanced','g6-procenti-primena',[[8000,20,-25],[5000,20,-20],[4000,-10,-10],[6000,10,-10],[10000,25,-20]],v=>{
    const f1=1+v[1]/100,f2=1+v[2]/100,fin=Math.round(v[0]*f1*f2);
    const t1Lat=v[1]>0?`poskupela za ${v[1]}%`:`pojeftinila za ${Math.abs(v[1])}%`;
    const t1Cyrl=v[1]>0?`поскупела за ${v[1]}%`:`појефтинила за ${Math.abs(v[1])}%`;
    return{
      prompt:L(`Cena jakne je <b>${v[0]} din</b>. Prvo je ${t1Lat}, a zatim je nova cena snižena za <b>${Math.abs(v[2])}%</b>. Kolika je konačna cena (u dinarima)?`,`Цена јакне је <b>${v[0]} din</b>. Прво је ${t1Cyrl}, а затим је нова цена снижена за <b>${Math.abs(v[2])}%</b>. Колика је коначна цена (у динарима)?`),
      answer:fin,unit:' din',
      hint:L('Primeni procente redom — drugi procenat se računa na NOVU cenu!','Примени проценте редом — други проценат се рачуна на НОВУ цену!'),
      steps:[
        L(`Posle prve promene: ${v[0]} · ${fmtDec(f1)} = ${Math.round(v[0]*f1)} din.`,`После прве промене: ${v[0]} · ${fmtDec(f1)} = ${Math.round(v[0]*f1)} din.`),
        L(`Posle druge promene: ${Math.round(v[0]*f1)} · ${fmtDec(f2)} = ${fin} din.`,`После друге промене: ${Math.round(v[0]*f1)} · ${fmtDec(f2)} = ${fin} din.`)
      ]
    };
  }),

  /* 6. Tabele, dijagrami i podaci */
  N('pr6-b-angle','basic','g6-tabele-dijagrami-podaci',[15,20,25,35,40],p=>({
    prompt:L(`Na kružnom dijagramu jedna kategorija čini <b>${p}%</b> ukupnog broja ispitanika. Koliki je centralni ugao njenog isečka (u stepenima)?`,`На кружном дијаграму једна категорија чини <b>${p}%</b> укупног броја испитаника. Колики је централни угао њеног исечка (у степенима)?`),
    answer:Math.round(p*3.6),unit:'°',
    hint:L('1% u kružnom dijagramu je 360° : 100 = 3,6°!','1% у кружном дијаграму је 360° : 100 = 3,6°!'),
    steps:[L(`α = ${p} · 3,6° = ${Math.round(p*3.6)}°.`,`α = ${p} · 3,6° = ${Math.round(p*3.6)}°.`)]
  })),
  N('pr6-m-avg','medium','g6-tabele-dijagrami-podaci',[[12,18,15,21,14],[10,14,16,22,18],[8,12,15,19,26],[20,24,18,22,16],[11,13,17,19,25]],v=>{
    const s=v.reduce((a,b)=>a+b,0),avg=s/v.length;
    return{
      prompt:L(`Izračunaj aritmetičku sredinu (prosek) brojeva: <b>${v.join(', ')}</b>.`,`Израчунај аритметичку средину (просек) бројева: <b>${v.join(', ')}</b>.`),
      answer:avg,unit:'',
      hint:L('Saberi svih 5 brojeva i podeli sa 5!','Сабери свих 5 бројева и подели са 5!'),
      steps:[L(`Zbir = ${s} ⇒ prosek = ${s} : 5 = ${fmtDec(avg)}.`,`Збир = ${s} ⇒ просек = ${s} : 5 = ${fmtDec(avg)}.`)]
    };
  }),
  N('pr6-a-sixth','advanced','g6-tabele-dijagrami-podaci',[[5,18,20],[4,15,18],[5,12,14],[4,25,28],[5,20,23]],v=>{
    const s1=v[0]*v[1],s2=(v[0]+1)*v[2],ans=s2-s1;
    return{
      prompt:L(`Aritmetička sredina <b>${v[0]} brojeva</b> iznosi <b>${v[1]}</b>. Kada im se doda još jedan broj, prosek postaje <b>${v[2]}</b>. Koji broj je dodat?`,`Аритметичка средина <b>${v[0]} бројева</b> износи <b>${v[1]}</b>. Када им се дода још један број, просек постаје <b>${v[2]}</b>. Који број је додат?`),
      answer:ans,unit:'',
      hint:L('Zbir = prosek · broj podataka! Oduzmi stari zbir od novog zbira!','Збир = просек · број података! Одузми стари збир од новог збира!'),
      steps:[
        L(`Stari zbir: ${v[0]} · ${v[1]} = ${s1};  novi zbir: ${v[0]+1} · ${v[2]} = ${s2}.`,`Стари збир: ${v[0]} · ${v[1]} = ${s1};  нови збир: ${v[0]+1} · ${v[2]} = ${s2}.`),
        L(`Dodati broj: ${s2} − ${s1} = ${ans}.`,`Додати број: ${s2} − ${s1} = ${ans}.`)
      ]
    };
  })
];

function build(t,i){
  const v=t.variants[((i%t.variants.length)+t.variants.length)%t.variants.length];
  const q=t.make(v);
  return Object.assign(q,{templateId:t.id,level:t.level,topic:t.topic,kind:t.kind,variantIndex:i});
}
function validate(q){
  if(!q?.prompt||!q?.hint||!q?.steps?.length)return false;
  if(q.kind==='number')return Number.isFinite(q.answer);
  if(q.kind==='coords')return Array.isArray(q.answer)&&q.answer.length===2&&Number.isFinite(q.answer[0])&&Number.isFinite(q.answer[1]);
  return Boolean(q.choices?.some(x=>String(x.value)===String(q.answer)));
}

window.MatematikONPracticeAreas=window.MatematikONPracticeAreas||{};
window.MatematikONPracticeAreas['proporcionalnost']={
  id:'proporcionalnost',
  grade:6,
  title:L('Koordinate, proporcionalnost i procenti','Координате, пропорционалност и проценти'),
  topics,
  templates,
  testId:'g6-test-proporcionalnost',
  build,
  validate
};
})();
