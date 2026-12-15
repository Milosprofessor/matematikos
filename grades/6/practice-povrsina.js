(function(){
const L=(a,b)=>[a,b];
const ch=(value,a,b)=>({value:String(value),label:L(String(a),String(b))});
const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const C=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});
const fmtDec=n=>String(n).replace('.',',');

const topics={
  'g6-merenje-povrsine-jedinice':L('Merenje površine i jedinice','Мерење површине и јединице'),
  'g6-povrsina-pravougaonika-paralelograma':L('Površina pravougaonika, kvadrata i paralelograma','Површина правоугаоника, квадрата и паралелограма'),
  'g6-povrsina-trougla':L('Površina trougla','Површина троугла'),
  'g6-povrsina-trapeza':L('Površina trapeza','Површина трапеза'),
  'g6-povrsina-romba-deltoida':L('Površina romba i deltoida','Површина ромба и делтоида'),
  'g6-povrsina-slozenih-figura':L('Površina složenih figura','Површина сложених фигура')
};

const templates=[
  /* 1. Merenje površine i jedinice */
  N('p1-b-dm2cm2','basic','g6-merenje-povrsine-jedinice',[3,4.5,7.2,12,0.85],v=>({
    prompt:L(`Pretvori <b>${fmtDec(v)} dm²</b> u kvadratne centimetre (cm²).`,`Претвори <b>${fmtDec(v)} dm²</b> у квадратне центиметре (cm²).`),
    answer:Math.round(v*100),unit:' cm²',
    hint:L('1 dm² = 100 cm², pa broj pomnoži sa 100!','1 dm² = 100 cm², па број помножи са 100!'),
    steps:[L(`${fmtDec(v)} · 100 = ${Math.round(v*100)} cm².`,`${fmtDec(v)} · 100 = ${Math.round(v*100)} cm².`)]
  })),
  N('p1-m-ha-a','medium','g6-merenje-povrsine-jedinice',[[1.5,40],[2.3,15],[0.8,65],[3.2,25],[1.2,90]],v=>{
    const ans=Math.round(v[0]*100+v[1]);
    return{
      prompt:L(`Izračunaj zbir <b>${fmtDec(v[0])} ha + ${v[1]} a</b> izražen u arima (a).`,`Израчунај збир <b>${fmtDec(v[0])} ha + ${v[1]} a</b> изражен у арима (a).`),
      answer:ans,unit:' a',
      hint:L('1 ha = 100 a — pretvori hektare u are pa saberi!','1 ha = 100 a — претвори хектаре у аре па сабери!'),
      steps:[
        L(`${fmtDec(v[0])} ha = ${Math.round(v[0]*100)} a.`,`${fmtDec(v[0])} ha = ${Math.round(v[0]*100)} a.`),
        L(`${Math.round(v[0]*100)} a + ${v[1]} a = ${ans} a.`,`${Math.round(v[0]*100)} a + ${v[1]} a = ${ans} a.`)
      ]
    };
  }),
  N('p1-a-tiles','advanced','g6-merenje-povrsine-jedinice',[[6,3,30],[4.5,3,30],[6,2.4,30],[4,3,20],[5,3.2,20]],v=>{
    const cnt=Math.round((v[0]*100/v[2])*(v[1]*100/v[2]));
    return{
      prompt:L(`Pod sobe dimenzija <b>${fmtDec(v[0])} m × ${fmtDec(v[1])} m</b> popločava se kvadratnim pločicama stranice <b>${v[2]} cm</b>. Koliko pločica je potrebno?`,`Под собе димензија <b>${fmtDec(v[0])} m × ${fmtDec(v[1])} m</b> поплочава се квадратним плочицама странице <b>${v[2]} cm</b>. Колико плочица је потребно?`),
      answer:cnt,unit:'',
      hint:L('Pretvori dimenzije sobe u centimetre, pa podeli površinu sobe površinom jedne pločice!','Претвори димензије собе у центиметре, па подели површину собе површином једне плочице!'),
      steps:[
        L(`${fmtDec(v[0])} m = ${v[0]*100} cm (${v[0]*100/v[2]} pločica); ${fmtDec(v[1])} m = ${v[1]*100} cm (${v[1]*100/v[2]} pločica).`,`${fmtDec(v[0])} m = ${v[0]*100} cm (${v[0]*100/v[2]} плочица); ${fmtDec(v[1])} m = ${v[1]*100} cm (${v[1]*100/v[2]} плочица).`),
        L(`Ukupno: ${v[0]*100/v[2]} · ${v[1]*100/v[2]} = ${cnt} pločica.`,`Укупно: ${v[0]*100/v[2]} · ${v[1]*100/v[2]} = ${cnt} плочица.`)
      ]
    };
  }),

  /* 2. Pravougaonik, kvadrat i paralelogram */
  N('p2-b-para','basic','g6-povrsina-pravougaonika-paralelograma',[[12,7],[15,6],[9,8],[14,5],[18,4]],v=>({
    prompt:L(`Stranica paralelograma je <b>a = ${v[0]} cm</b>, a odgovarajuća visina <b>hₐ = ${v[1]} cm</b>. Izračunaj površinu (u cm²).`,`Страница паралелограма је <b>a = ${v[0]} cm</b>, а одговарајућа висина <b>hₐ = ${v[1]} cm</b>. Израчунај површину (у cm²).`),
    answer:v[0]*v[1],unit:' cm²',
    hint:L('Za paralelogram važi P = a · hₐ (stranica × njena visina).','За паралелограм важи P = a · hₐ (страница × њена висина).'),
    steps:[L(`P = ${v[0]} · ${v[1]} = ${v[0]*v[1]} cm².`,`P = ${v[0]} · ${v[1]} = ${v[0]*v[1]} cm².`)]
  })),
  N('p2-m-hb','medium','g6-povrsina-pravougaonika-paralelograma',[[15,6,10],[12,5,10],[16,6,12],[18,4,9],[20,6,15]],v=>{
    const P=v[0]*v[1],hb=P/v[2];
    return{
      prompt:L(`Stranice paralelograma su <b>a = ${v[0]} cm</b> i <b>b = ${v[2]} cm</b>, a visina na stranicu a je <b>hₐ = ${v[1]} cm</b>. Izračunaj visinu h_b (u cm).`,`Странице паралелограма су <b>a = ${v[0]} cm</b> и <b>b = ${v[2]} cm</b>, а висина на страницу a је <b>hₐ = ${v[1]} cm</b>. Израчунај висину h_b (у cm).`),
      answer:hb,unit:' cm',
      hint:L('Izračunaj P = a · hₐ, pa podeli sa b jer je P = b · h_b!','Израчунај P = a · hₐ, па подели са b јер је P = b · h_b!'),
      steps:[
        L(`P = ${v[0]} · ${v[1]} = ${P} cm².`,`P = ${v[0]} · ${v[1]} = ${P} cm².`),
        L(`h_b = ${P} : ${v[2]} = ${hb} cm.`,`h_b = ${P} : ${v[2]} = ${hb} cm.`)
      ]
    };
  }),
  N('p2-a-30deg','advanced','g6-povrsina-pravougaonika-paralelograma',[[14,8],[16,10],[12,6],[18,12],[20,14]],v=>{
    const h=v[1]/2,P=v[0]*h;
    return{
      prompt:L(`Paralelogram ima stranice <b>a = ${v[0]} cm</b> i <b>b = ${v[1]} cm</b> i oštar ugao <b>α = 30°</b>. Izračunaj njegovu površinu (u cm²).`,`Паралелограм има странице <b>a = ${v[0]} cm</b> и <b>b = ${v[1]} cm</b> и оштар угао <b>α = 30°</b>. Израчунај његову површину (у cm²).`),
      answer:P,unit:' cm²',
      hint:L('Naspram ugla od 30° u pravouglom trouglu visina je TAČNO polovina kraka: hₐ = b / 2!','Наспрам угла од 30° у правоуглом троуглу висина је ТАЧНО половина крака: hₐ = b / 2!'),
      steps:[
        L(`hₐ = b : 2 = ${v[1]} : 2 = ${h} cm.`,`hₐ = b : 2 = ${v[1]} : 2 = ${h} cm.`),
        L(`P = a · hₐ = ${v[0]} · ${h} = ${P} cm².`,`P = a · hₐ = ${v[0]} · ${h} = ${P} cm².`)
      ]
    };
  }),

  /* 3. Površina trougla */
  N('p3-b-tri','basic','g6-povrsina-trougla',[[12,7],[14,9],[16,5],[10,11],[18,7]],v=>({
    prompt:L(`Stranica trougla je <b>a = ${v[0]} cm</b>, a odgovarajuća visina <b>hₐ = ${v[1]} cm</b>. Izračunaj površinu trougla (u cm²).`,`Страница троугла је <b>a = ${v[0]} cm</b>, а одговарајућа висина <b>hₐ = ${v[1]} cm</b>. Израчунај површину троугла (у cm²).`),
    answer:(v[0]*v[1])/2,unit:' cm²',
    hint:L('Ne zaboravi deljenje sa 2: P = (a · hₐ) / 2!','Не заборави дељење са 2: P = (a · hₐ) / 2!'),
    steps:[L(`P = (${v[0]} · ${v[1]}) / 2 = ${(v[0]*v[1])/2} cm².`,`P = (${v[0]} · ${v[1]}) / 2 = ${(v[0]*v[1])/2} cm².`)]
  })),
  N('p3-m-inv','medium','g6-povrsina-trougla',[[45,9],[56,8],[72,12],[60,15],[84,14]],v=>{
    const a=(2*v[0])/v[1];
    return{
      prompt:L(`Površina trougla je <b>P = ${v[0]} cm²</b>, a visina <b>hₐ = ${v[1]} cm</b>. Izračunaj dužinu stranice a (u cm).`,`Површина троугла је <b>P = ${v[0]} cm²</b>, а висина <b>hₐ = ${v[1]} cm</b>. Израчунај дужину странице a (у cm).`),
      answer:a,unit:' cm',
      hint:L('Prvo pomnoži površinu sa 2, pa podeli visinom: a = 2P : hₐ!','Прво помножи површину са 2, па подели висином: a = 2P : hₐ!'),
      steps:[L(`a = (2 · ${v[0]}) : ${v[1]} = ${2*v[0]} : ${v[1]} = ${a} cm.`,`a = (2 · ${v[0]}) : ${v[1]} = ${2*v[0]} : ${v[1]} = ${a} cm.`)]
    };
  }),
  N('p3-a-hc','advanced','g6-povrsina-trougla',[[6,8,10],[9,12,15],[12,16,20],[15,20,25],[3,4,5]],v=>{
    const hc=(v[0]*v[1])/v[2];
    return{
      prompt:L(`Pravougli trougao ima katete <b>a = ${v[0]} cm</b> i <b>b = ${v[1]} cm</b>, a hipotenuzu <b>c = ${v[2]} cm</b>. Izračunaj visinu h_c na hipotenuzu (u cm).`,`Правоугли троугао има катете <b>a = ${v[0]} cm</b> и <b>b = ${v[1]} cm</b>, а хипотенузу <b>c = ${v[2]} cm</b>. Израчунај висину h_c на хипотенузу (у cm).`),
      answer:hc,unit:' cm',
      hint:L('Iz 2P = a · b = c · h_c sledi h_c = (a · b) / c!','Из 2P = a · b = c · h_c следи h_c = (a · b) / c!'),
      steps:[
        L(`2P = ${v[0]} · ${v[1]} = ${v[0]*v[1]}.`,`2P = ${v[0]} · ${v[1]} = ${v[0]*v[1]}.`),
        L(`h_c = ${v[0]*v[1]} : ${v[2]} = ${fmtDec(hc)} cm.`,`h_c = ${v[0]*v[1]} : ${v[2]} = ${fmtDec(hc)} cm.`)
      ]
    };
  }),

  /* 4. Površina trapeza */
  N('p4-b-trap','basic','g6-povrsina-trapeza',[[14,8,6],[15,9,7],[16,10,5],[18,6,8],[13,7,9]],v=>({
    prompt:L(`Osnovice trapeza su <b>a = ${v[0]} cm</b> i <b>b = ${v[1]} cm</b>, a visina <b>h = ${v[2]} cm</b>. Izračunaj površinu trapeza (u cm²).`,`Основице трапеза су <b>a = ${v[0]} cm</b> и <b>b = ${v[1]} cm</b>, а висина <b>h = ${v[2]} cm</b>. Израчунај површину трапеза (у cm²).`),
    answer:((v[0]+v[1])*v[2])/2,unit:' cm²',
    hint:L('Prvo saberi osnovice u zagradi: P = ((a + b) · h) / 2!','Прво сабери основице у загради: P = ((a + b) · h) / 2!'),
    steps:[L(`P = ((${v[0]} + ${v[1]}) · ${v[2]}) / 2 = (${v[0]+v[1]} · ${v[2]}) / 2 = ${((v[0]+v[1])*v[2])/2} cm².`,`P = ((${v[0]} + ${v[1]}) · ${v[2]}) / 2 = (${v[0]+v[1]} · ${v[2]}) / 2 = ${((v[0]+v[1])*v[2])/2} cm².`)]
  })),
  N('p4-m-base','medium','g6-povrsina-trapeza',[[84,7,9],[78,6,17],[96,8,15],[65,5,10],[108,9,14]],v=>{
    const sum=(2*v[0])/v[1],other=sum-v[2];
    return{
      prompt:L(`Površina trapeza je <b>P = ${v[0]} cm²</b>, visina <b>h = ${v[1]} cm</b>, a jedna osnovica iznosi <b>${v[2]} cm</b>. Izračunaj drugu osnovicu (u cm).`,`Површина трапеза је <b>P = ${v[0]} cm²</b>, висина <b>h = ${v[1]} cm</b>, а једна основица износи <b>${v[2]} cm</b>. Израчунај другу основицу (у cm).`),
      answer:other,unit:' cm',
      hint:L('Nađi zbir osnovica a + b = 2P : h, pa oduzmi poznatu osnovicu!','Нађи збир основица a + b = 2P : h, па одузми познату основицу!'),
      steps:[
        L(`a + b = (2 · ${v[0]}) : ${v[1]} = ${sum} cm.`,`a + b = (2 · ${v[0]}) : ${v[1]} = ${sum} cm.`),
        L(`Druga osnovica = ${sum} − ${v[2]} = ${other} cm.`,`Друга основица = ${sum} − ${v[2]} = ${other} cm.`)
      ]
    };
  }),
  N('p4-a-isos','advanced','g6-povrsina-trapeza',[[56,10],[48,8],[64,12],[40,6],[72,14]],v=>{
    const ab=v[0]-2*v[1],h=v[1]/2,P=(ab*h)/2;
    return{
      prompt:L(`Obim jednakokrakog trapeza je <b>${v[0]} cm</b>, krak iznosi <b>${v[1]} cm</b>, a oštar ugao na većoj osnovici je <b>30°</b>. Izračunaj površinu trapeza (u cm²).`,`Обим једнакокраког трапеза је <b>${v[0]} cm</b>, крак износи <b>${v[1]} cm</b>, а оштар угао на већој основици је <b>30°</b>. Израчунај површину трапеза (у cm²).`),
      answer:P,unit:' cm²',
      hint:L('Iz obima odmah dobiješ a + b = O − 2c, a zbog ugla 30° visina je h = c / 2!','Из обима одмах добијеш a + b = O − 2c, а због угла 30° висина је h = c / 2!'),
      steps:[
        L(`a + b = ${v[0]} − 2 · ${v[1]} = ${ab} cm;  h = ${v[1]} : 2 = ${h} cm.`,`a + b = ${v[0]} − 2 · ${v[1]} = ${ab} cm;  h = ${v[1]} : 2 = ${h} cm.`),
        L(`P = (${ab} · ${h}) / 2 = ${P} cm².`,`P = (${ab} · ${h}) / 2 = ${P} cm².`)
      ]
    };
  }),

  /* 5. Površina romba i deltoida */
  N('p5-b-diag','basic','g6-povrsina-romba-deltoida',[[14,9],[12,8],[16,11],[18,7],[20,13]],v=>({
    prompt:L(`Dijagonale deltoida su <b>d₁ = ${v[0]} cm</b> i <b>d₂ = ${v[1]} cm</b>. Izračunaj njegovu površinu (u cm²).`,`Дијагонале делтоида су <b>d₁ = ${v[0]} cm</b> и <b>d₂ = ${v[1]} cm</b>. Израчунај његову површину (у cm²).`),
    answer:(v[0]*v[1])/2,unit:' cm²',
    hint:L('Pošto je d₁ ⊥ d₂, važi P = (d₁ · d₂) / 2!','Пошто је d₁ ⊥ d₂, важи P = (d₁ · d₂) / 2!'),
    steps:[L(`P = (${v[0]} · ${v[1]}) / 2 = ${(v[0]*v[1])/2} cm².`,`P = (${v[0]} · ${v[1]}) / 2 = ${(v[0]*v[1])/2} cm².`)]
  })),
  N('p5-m-rombh','medium','g6-povrsina-romba-deltoida',[[40,16,12],[20,8,6],[60,24,18],[80,32,24],[100,40,30]],v=>{
    const a=v[0]/4,P=(v[1]*v[2])/2,h=P/a;
    return{
      prompt:L(`Obim romba je <b>O = ${v[0]} cm</b>, a njegove dijagonale su <b>d₁ = ${v[1]} cm</b> i <b>d₂ = ${v[2]} cm</b>. Izračunaj visinu romba h (u cm).`,`Обим ромба је <b>O = ${v[0]} cm</b>, а његове дијагонале су <b>d₁ = ${v[1]} cm</b> и <b>d₂ = ${v[2]} cm</b>. Израчунај висину ромба h (у cm).`),
      answer:h,unit:' cm',
      hint:L('Nađi a = O : 4 i P = (d₁ · d₂) / 2, pa zatim h = P : a!','Нађи a = O : 4 и P = (d₁ · d₂) / 2, па затим h = P : a!'),
      steps:[
        L(`a = ${v[0]} : 4 = ${a} cm;  P = (${v[1]} · ${v[2]}) / 2 = ${P} cm².`,`a = ${v[0]} : 4 = ${a} cm;  P = (${v[1]} · ${v[2]}) / 2 = ${P} cm².`),
        L(`h = ${P} : ${a} = ${fmtDec(h)} cm.`,`h = ${P} : ${a} = ${fmtDec(h)} cm.`)
      ]
    };
  }),
  N('p5-a-sqd','advanced','g6-povrsina-romba-deltoida',[8,10,12,14,16],d=>({
    prompt:L(`Dijagonala kvadrata iznosi <b>d = ${d} cm</b>. Izračunaj površinu tog kvadrata (u cm²).`,`Дијагонала квадрата износи <b>d = ${d} cm</b>. Израчунај површину тог квадрата (у cm²).`),
    answer:(d*d)/2,unit:' cm²',
    hint:L('Kvadrat je romb sa jednakim normalnim dijagonalama: P = d² / 2!','Квадрат је ромб са једнаким нормалним дијагоналама: P = d² / 2!'),
    steps:[L(`P = ${d}² / 2 = ${d*d} / 2 = ${(d*d)/2} cm².`,`P = ${d}² / 2 = ${d*d} / 2 = ${(d*d)/2} cm².`)]
  })),

  /* 6. Površina složenih figura */
  N('p6-b-cut','basic','g6-povrsina-slozenih-figura',[[12,5],[14,6],[15,8],[10,4],[13,7]],v=>({
    prompt:L(`Iz kvadrata stranice <b>${v[0]} cm</b> isečen je manji kvadrat stranice <b>${v[1]} cm</b>. Kolika je površina preostalog dela (u cm²)?`,`Из квадрата странице <b>${v[0]} cm</b> исечен је мањи квадрат странице <b>${v[1]} cm</b>. Колика је површина преосталог дела (у cm²)?`),
    answer:v[0]*v[0]-v[1]*v[1],unit:' cm²',
    hint:L('Od površine velikog kvadrata oduzmi površinu isečenog kvadrata!','Од површине великог квадрата одузми површину исеченог квадрата!'),
    steps:[L(`P = ${v[0]}² − ${v[1]}² = ${v[0]*v[0]} − ${v[1]*v[1]} = ${v[0]*v[0]-v[1]*v[1]} cm².`,`P = ${v[0]}² − ${v[1]}² = ${v[0]*v[0]} − ${v[1]*v[1]} = ${v[0]*v[0]-v[1]*v[1]} cm².`)]
  })),
  N('p6-m-path','medium','g6-povrsina-slozenih-figura',[[10,6,1],[12,8,2],[15,10,1],[18,12,2],[20,10,2]],v=>{
    const outer=(v[0]+2*v[2])*(v[1]+2*v[2]),inner=v[0]*v[1],ans=outer-inner;
    return{
      prompt:L(`Oko pravougaone bašte dimenzija <b>${v[0]} m × ${v[1]} m</b> postavljena je staza širine <b>${v[2]} m</b> sa sve četiri strane. Kolika je površina SAME staze (u m²)?`,`Око правоугаоне баште димензија <b>${v[0]} m × ${v[1]} m</b> постављена је стаза ширине <b>${v[2]} m</b> са све четири стране. Колика је површина САМЕ стазе (у m²)?`),
      answer:ans,unit:' m²',
      hint:L('Spoljašnje dimenzije su (a + 2d) i (b + 2d) — dodaj stazu sa OBE strane!','Спољашње димензије су (a + 2d) и (b + 2d) — додај стазу са ОБЕ стране!'),
      steps:[
        L(`Spoljašnje: ${v[0]+2*v[2]} m × ${v[1]+2*v[2]} m ⇒ P_spolj = ${outer} m².`,`Спољашње: ${v[0]+2*v[2]} m × ${v[1]+2*v[2]} m ⇒ P_spolj = ${outer} m².`),
        L(`P_staza = ${outer} − ${inner} = ${ans} m².`,`P_staza = ${outer} − ${inner} = ${ans} m².`)
      ]
    };
  }),
  N('p6-a-diagquad','advanced','g6-povrsina-slozenih-figura',[[12,5,4],[14,6,3],[16,7,5],[10,8,5],[18,4,6]],v=>{
    const P=(v[0]*(v[1]+v[2]))/2;
    return{
      prompt:L(`Dijagonala AC četvorougla ABCD iznosi <b>${v[0]} cm</b>, a rastojanja temena B i D od nje su <b>${v[1]} cm</b> i <b>${v[2]} cm</b> (sa suprotnih strana). Izračunaj površinu četvorougla (u cm²).`,`Дијагонала AC четвороугла ABCD износи <b>${v[0]} cm</b>, а растојања темена B и D од ње су <b>${v[1]} cm</b> и <b>${v[2]} cm</b> (са супротних страна). Израчунај површину четвороугла (у cm²).`),
      answer:P,unit:' cm²',
      hint:L('Podeli četvorougao dijagonalom AC na dva trougla: P = (AC · h₁)/2 + (AC · h₂)/2!','Подели четвороугао дијагоналом AC на два троугла: P = (AC · h₁)/2 + (AC · h₂)/2!'),
      steps:[L(`P = (${v[0]} · (${v[1]} + ${v[2]})) / 2 = (${v[0]} · ${v[1]+v[2]}) / 2 = ${P} cm².`,`P = (${v[0]} · (${v[1]} + ${v[2]})) / 2 = (${v[0]} · ${v[1]+v[2]}) / 2 = ${P} cm².`)]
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
  return Boolean(q.choices?.some(x=>String(x.value)===String(q.answer)));
}

window.MatematikONPracticeAreas=window.MatematikONPracticeAreas||{};
window.MatematikONPracticeAreas['povrsina']={
  id:'povrsina',
  grade:6,
  title:L('Površina trougla i četvorouglova','Површина троугла и четвороуглова'),
  topics,
  templates,
  testId:'g6-test-povrsina',
  build,
  validate
};
})();
