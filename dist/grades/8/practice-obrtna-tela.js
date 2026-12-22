(function(){
const G8=window.MatematikONG8Catalog;
if(!G8)return;
const L=(lat,cyrl)=>[lat,cyrl];

const topicTitles={
  'g8-valjak':L('Valjak — mreža, površina i zapremina','Ваљак — мрежа, површина и запремина'),
  'g8-valjak-presek':L('Osni presek valjka i ravnostrani valjak','Осни пресек ваљка и равнострани ваљак'),
  'g8-kupa':L('Kupa — izvodnica, površina i zapremina','Купа — изводница, површина и запремина'),
  'g8-kupa-presek':L('Osni presek kupe, ravnostrana kupa i omotač','Осни пресек купе, равнострана купа и омотач'),
  'g8-lopta':L('Lopta i sfera — presek ravni, P i V','Лопта и сфера — пресек равни, P и V'),
  'g8-slozena-obrtna':L('Složena obrtna tela i praktični zadaci','Сложена обртна тела и практични задаци')
};

const N=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});

const templates=[
  /* 1. Valjak (15 varijanti) */
  N('ot1-b-p','basic','g8-valjak',[
    [3,5,48],
    [4,6,80],
    [5,7,120],
    [2,8,40],
    [6,4,120]
  ],v=>({
    prompt:L(`Valjak ima poluprečnik <b>r = ${v[0]} cm</b> i visinu <b>H = ${v[1]} cm</b>. Ako je površina valjka <b>P = k · π cm²</b>, unesi broj <b>k</b>.`,
             `Ваљак има полупречник <b>r = ${v[0]} cm</b> и висину <b>H = ${v[1]} cm</b>. Ако је површина ваљка <b>P = k · π cm²</b>, унеси број <b>k</b>.`),
    answer:v[2],
    unit:L('π cm²','π cm²'),
    hint:L('P = 2rπ(r + H) ⇒ k = 2 · r · (r + H)!','P = 2rπ(r + H) ⇒ k = 2 · r · (r + H)!'),
    steps:[L(`P = 2 · ${v[0]} · π · (${v[0]} + ${v[1]}) = ${v[2]}π cm² ⇒ k = ${v[2]}.`,`P = 2 · ${v[0]} · π · (${v[0]} + ${v[1]}) = ${v[2]}π cm² ⇒ k = ${v[2]}.`)]
  })),
  N('ot1-m-v','medium','g8-valjak',[
    [6,5,45],
    [8,7,112],
    [10,6,150],
    [12,5,180],
    [4,9,36]
  ],v=>({
    prompt:L(`Prečnik osnove valjka iznosi <b>d = ${v[0]} cm</b>, a visina <b>H = ${v[1]} cm</b>. Ako je zapremina <b>V = k · π cm³</b>, unesi broj <b>k</b>.`,
             `Пречник основе ваљка износи <b>d = ${v[0]} cm</b>, а висина <b>H = ${v[1]} cm</b>. Ако је запремина <b>V = k · π cm³</b>, унеси број <b>k</b>.`),
    answer:v[2],
    unit:L('π cm³','π cm³'),
    hint:L('Prvo prečnik podeli sa 2 da dobiješ r = d/2, pa k = r² · H!','Прво пречник подели са 2 да добијеш r = d/2, па k = r² · H!'),
    steps:[L(`r = ${v[0]/2} cm ⇒ V = ${v[0]/2}² · ${v[1]} · π = ${v[2]}π cm³ ⇒ k = ${v[2]}.`,`r = ${v[0]/2} cm ⇒ V = ${v[0]/2}² · ${v[1]} · π = ${v[2]}π cm³ ⇒ k = ${v[2]}.`)]
  })),
  N('ot1-a-rev','advanced','g8-valjak',[
    [150,60,5],
    [180,60,6],
    [128,64,4],
    [294,84,7],
    [320,80,8]
  ],v=>({
    prompt:L(`Zapremina valjka iznosi <b>V = ${v[0]}π cm³</b>, a površina njegovog omotača <b>M = ${v[1]}π cm²</b>. Izračunaj poluprečnik osnove <b>r</b> (u cm).`,
             `Запремина ваљка износи <b>V = ${v[0]}π cm³</b>, а површина његовог омотача <b>M = ${v[1]}π cm²</b>. Израчунај полупречник основе <b>r</b> (у cm).`),
    answer:v[2],
    unit:L('cm','cm'),
    hint:L('Podeli V sa M: V / M = (r²πH) / (2rπH) = r / 2 ⇒ r = 2 · (V / M)!','Подели V са M: V / M = (r²πH) / (2rπH) = r / 2 ⇒ r = 2 · (V / M)!'),
    steps:[L(`r / 2 = ${v[0]} / ${v[1]} ⇒ r = ${v[2]} cm.`,`r / 2 = ${v[0]} / ${v[1]} ⇒ r = ${v[2]} cm.`)]
  })),

  /* 2. Osni presek valjka i ravnostrani valjak (15 varijanti) */
  N('ot2-b-op','basic','g8-valjak-presek',[
    [48,48],
    [72,72],
    [60,60],
    [96,96],
    [84,84]
  ],v=>({
    prompt:L(`Površina osnog preseka valjka je <b>P_op = ${v[0]} cm²</b>. Ako je omotač valjka <b>M = k · π cm²</b>, unesi broj <b>k</b>.`,
             `Површина осног пресека ваљка је <b>P_op = ${v[0]} cm²</b>. Ако је омотач ваљка <b>M = k · π cm²</b>, унеси број <b>k</b>.`),
    answer:v[1],
    unit:L('π cm²','π cm²'),
    hint:L('Zlatna veza: P_op = 2rH, a M = 2rπH = P_op · π!','Златна веза: P_op = 2rH, а M = 2rπH = P_op · π!'),
    steps:[L(`M = P_op · π = ${v[1]}π cm² ⇒ k = ${v[1]}.`,`M = P_op · π = ${v[1]}π cm² ⇒ k = ${v[1]}.`)]
  })),
  N('ot2-m-eq','medium','g8-valjak-presek',[
    [3,54],
    [4,96],
    [5,150],
    [6,216],
    [7,294]
  ],v=>({
    prompt:L(`Ravnostrani valjak ima poluprečnik osnove <b>r = ${v[0]} cm</b>. Ako je njegova površina <b>P = k · π cm²</b>, unesi broj <b>k</b>.`,
             `Равнострани ваљак има полупречник основе <b>r = ${v[0]} cm</b>. Ако је његова површина <b>P = k · π cm²</b>, унеси број <b>k</b>.`),
    answer:v[1],
    unit:L('π cm²','π cm²'),
    hint:L('Ravnostrani valjak ima H = 2r ⇒ P = 6r²π!','Равнострани ваљак има H = 2r ⇒ P = 6r²π!'),
    steps:[L(`H = ${2*v[0]} cm ⇒ P = 6 · ${v[0]}² · π = ${v[1]}π cm² ⇒ k = ${v[1]}.`,`H = ${2*v[0]} cm ⇒ P = 6 · ${v[0]}² · π = ${v[1]}π cm² ⇒ k = ${v[1]}.`)]
  })),
  N('ot2-a-diag','advanced','g8-valjak-presek',[
    [3,10,8],
    [6,13,5],
    [4,17,15],
    [5,26,24],
    [6,15,9]
  ],v=>({
    prompt:L(`Poluprečnik osnove valjka je <b>r = ${v[0]} cm</b>, a dijagonala osnog preseka <b>d = ${v[1]} cm</b>. Izračunaj <b>visinu H</b> valjka (u cm).`,
             `Полупречник основе ваљка је <b>r = ${v[0]} cm</b>, а дијагонала осног пресека <b>d = ${v[1]} cm</b>. Израчунај <b>висину H</b> ваљка (у cm).`),
    answer:v[2],
    unit:L('cm','cm'),
    hint:L('Stranice osnog preseka su PREČNIK 2r i H ⇒ H = √(d² − (2r)²)!','Странице осног пресека су ПРЕЧНИК 2r и H ⇒ H = √(d² − (2r)²)!'),
    steps:[L(`2r = ${2*v[0]} cm ⇒ H = √(${v[1]}² − ${2*v[0]}²) = ${v[2]} cm.`,`2r = ${2*v[0]} cm ⇒ H = √(${v[1]}² − ${2*v[0]}²) = ${v[2]} cm.`)]
  })),

  /* 3. Kupa (15 varijanti) */
  N('ot3-b-p','basic','g8-kupa',[
    [3,4,24],
    [6,8,96],
    [5,12,90],
    [8,15,200],
    [9,12,216]
  ],v=>({
    prompt:L(`Kupa ima poluprečnik osnove <b>r = ${v[0]} cm</b> i visinu <b>H = ${v[1]} cm</b>. Ako je njena površina <b>P = k · π cm²</b>, unesi broj <b>k</b>.`,
             `Купа има полупречник основе <b>r = ${v[0]} cm</b> и висину <b>H = ${v[1]} cm</b>. Ако је њена површина <b>P = k · π cm²</b>, унеси број <b>k</b>.`),
    answer:v[2],
    unit:L('π cm²','π cm²'),
    hint:L('Prvo nađi izvodnicu s = √(r² + H²), pa k = r · (r + s)!','Прво нађи изводницу s = √(r² + H²), па k = r · (r + s)!'),
    steps:[L(`s = ${Math.round(Math.hypot(v[0],v[1]))} cm ⇒ P = ${v[0]}π(${v[0]} + ${Math.round(Math.hypot(v[0],v[1]))}) = ${v[2]}π cm² ⇒ k = ${v[2]}.`,
             `s = ${Math.round(Math.hypot(v[0],v[1]))} cm ⇒ P = ${v[0]}π(${v[0]} + ${Math.round(Math.hypot(v[0],v[1]))}) = ${v[2]}π cm² ⇒ k = ${v[2]}.`)]
  })),
  N('ot3-m-v','medium','g8-kupa',[
    [3,5,12],
    [5,13,100],
    [6,10,96],
    [8,17,320],
    [9,15,324]
  ],v=>({
    prompt:L(`Kupa ima poluprečnik osnove <b>r = ${v[0]} cm</b> i izvodnicu <b>s = ${v[1]} cm</b>. Ako je njena zapremina <b>V = k · π cm³</b>, unesi broj <b>k</b>.`,
             `Купа има полупречник основе <b>r = ${v[0]} cm</b> и изводницу <b>s = ${v[1]} cm</b>. Ако је њена запремина <b>V = k · π cm³</b>, унеси број <b>k</b>.`),
    answer:v[2],
    unit:L('π cm³','π cm³'),
    hint:L('Prvo H = √(s² − r²), pa V = (r²πH) / 3!','Прво H = √(s² − r²), па V = (r²πH) / 3!'),
    steps:[L(`H = ${Math.round(Math.sqrt(v[1]*v[1]-v[0]*v[0]))} cm ⇒ V = (${v[0]*v[0]}π · H) / 3 = ${v[2]}π cm³ ⇒ k = ${v[2]}.`,
             `H = ${Math.round(Math.sqrt(v[1]*v[1]-v[0]*v[0]))} cm ⇒ V = (${v[0]*v[0]}π · H) / 3 = ${v[2]}π cm³ ⇒ k = ${v[2]}.`)]
  })),
  N('ot3-a-rev','advanced','g8-kupa',[
    [25,65,100],
    [36,60,96],
    [64,80,128],
    [9,15,12],
    [81,135,324]
  ],v=>({
    prompt:L(`Površina osnove kupe je <b>B = ${v[0]}π cm²</b>, a površina omotača <b>M = ${v[1]}π cm²</b>. Ako je zapremina <b>V = k · π cm³</b>, unesi broj <b>k</b>.`,
             `Површина основе купе је <b>B = ${v[0]}π cm²</b>, а површина омотача <b>M = ${v[1]}π cm²</b>. Ако је запремина <b>V = k · π cm³</b>, унеси број <b>k</b>.`),
    answer:v[2],
    unit:L('π cm³','π cm³'),
    hint:L('Nađi r = √(B/π), s = M / (rπ), pa H = √(s² − r²) i V = (B · H) / 3!','Нађи r = √(B/π), s = M / (rπ), па H = √(s² − r²) и V = (B · H) / 3!'),
    steps:[L(`r = ${Math.sqrt(v[0])}, s = ${v[1]/Math.sqrt(v[0])}, H = ${Math.round(Math.sqrt((v[1]/Math.sqrt(v[0]))**2 - v[0]))} ⇒ V = ${v[2]}π cm³ ⇒ k = ${v[2]}.`,
             `r = ${Math.sqrt(v[0])}, s = ${v[1]/Math.sqrt(v[0])}, H = ${Math.round(Math.sqrt((v[1]/Math.sqrt(v[0]))**2 - v[0]))} ⇒ V = ${v[2]}π cm³ ⇒ k = ${v[2]}.`)]
  })),

  /* 4. Osni presek kupe, ravnostrana kupa i omotač (15 varijanti) */
  N('ot4-b-ang','basic','g8-kupa-presek',[
    [3,12,90],
    [4,12,120],
    [5,10,180],
    [6,10,216],
    [3,18,60]
  ],v=>({
    prompt:L(`Kupa ima poluprečnik osnove <b>r = ${v[0]} cm</b> i izvodnicu <b>s = ${v[1]} cm</b>. Izračunaj centralni ugao <b>α</b> razvijenog omotača kupe (u stepenima).`,
             `Купа има полупречник основе <b>r = ${v[0]} cm</b> и изводницу <b>s = ${v[1]} cm</b>. Израчунај централни угао <b>α</b> развијеног омотача купе (у степенима).`),
    answer:v[2],
    unit:L('°','°'),
    hint:L('Zlatna proporcija: α = (r / s) · 360°!','Златна пропорција: α = (r / s) · 360°!'),
    steps:[L(`α = (${v[0]} / ${v[1]}) · 360° = ${v[2]}°.`,`α = (${v[0]} / ${v[1]}) · 360° = ${v[2]}°.`)]
  })),
  N('ot4-m-eq','medium','g8-kupa-presek',[
    [48,4],
    [75,5],
    [108,6],
    [27,3],
    [147,7]
  ],v=>({
    prompt:L(`Ukupna površina <b>ravnostrane kupe</b> iznosi <b>P = ${v[0]}π cm²</b>. Izračunaj poluprečnik njene osnove <b>r</b> (u cm).`,
             `Укупна површина <b>равностране купе</b> износи <b>P = ${v[0]}π cm²</b>. Израчунај полупречник њене основе <b>r</b> (у cm).`),
    answer:v[1],
    unit:L('cm','cm'),
    hint:L('Kod ravnostrane kupe je s = 2r ⇒ P = 3r²π!','Код равностране купе је s = 2r ⇒ P = 3r²π!'),
    steps:[L(`3r²π = ${v[0]}π ⇒ r² = ${v[0]/3} ⇒ r = ${v[1]} cm.`,`3r²π = ${v[0]}π ⇒ r² = ${v[0]/3} ⇒ r = ${v[1]} cm.`)]
  })),
  N('ot4-a-sec','advanced','g8-kupa-presek',[
    [15,216,12],
    [10,216,8],
    [10,288,6],
    [5,216,4],
    [15,288,9]
  ],v=>({
    prompt:L(`Kružni isečak poluprečnika <b>${v[0]} cm</b> i centralnog ugla <b>α = ${v[1]}°</b> savijen je u omotač kupe. Izračunaj <b>visinu H</b> dobijene kupe (u cm).`,
             `Кружни исечак полупречника <b>${v[0]} cm</b> и централног угла <b>α = ${v[1]}°</b> савијен је у омотач купе. Израчунај <b>висину H</b> добијене купе (у cm).`),
    answer:v[2],
    unit:L('cm','cm'),
    hint:L('s = R_is, r = s · (α / 360°), zatim H = √(s² − r²)!','s = R_is, r = s · (α / 360°), затим H = √(s² − r²)!'),
    steps:[L(`r = ${v[0]} · (${v[1]}/360) = ${v[0]*v[1]/360} cm ⇒ H = √(${v[0]}² − ${v[0]*v[1]/360}²) = ${v[2]} cm.`,
             `r = ${v[0]} · (${v[1]}/360) = ${v[0]*v[1]/360} cm ⇒ H = √(${v[0]}² − ${v[0]*v[1]/360}²) = ${v[2]} cm.`)]
  })),

  /* 5. Lopta i sfera (15 varijanti) */
  N('ot5-b-pv','basic','g8-lopta',[
    [3,36],
    [6,288],
    [9,972],
    [12,2304],
    [15,4500]
  ],v=>({
    prompt:L(`Izračunaj zapreminu lopte poluprečnika <b>R = ${v[0]} cm</b>. Ako je <b>V = k · π cm³</b>, unesi broj <b>k</b>.`,
             `Израчунај запремину лопте полупречника <b>R = ${v[0]} cm</b>. Ако је <b>V = k · π cm³</b>, унеси број <b>k</b>.`),
    answer:v[1],
    unit:L('π cm³','π cm³'),
    hint:L('V = (4/3) · R³ · π — prvo skrati jedno R sa 3!','V = (4/3) · R³ · π — прво скрати једно R са 3!'),
    steps:[L(`V = (4/3) · ${v[0]}³ · π = ${v[1]}π cm³ ⇒ k = ${v[1]}.`,`V = (4/3) · ${v[0]}³ · π = ${v[1]}π cm³ ⇒ k = ${v[1]}.`)]
  })),
  N('ot5-m-cut','medium','g8-lopta',[
    [5,3,16],
    [10,6,64],
    [13,5,144],
    [17,8,225],
    [15,9,144]
  ],v=>({
    prompt:L(`Lopta poluprečnika <b>R = ${v[0]} cm</b> presečena je ravni na rastojanju <b>d = ${v[1]} cm</b> od centra. Ako je površina preseka <b>P_p = k · π cm²</b>, unesi broj <b>k</b>.`,
             `Лопта полупречника <b>R = ${v[0]} cm</b> пресечена је равни на растојању <b>d = ${v[1]} cm</b> од центра. Ако је површина пресека <b>P_p = k · π cm²</b>, унеси број <b>k</b>.`),
    answer:v[2],
    unit:L('π cm²','π cm²'),
    hint:L('r_p² = R² − d², pa je P_p = r_p² · π!','r_p² = R² − d², па је P_p = r_p² · π!'),
    steps:[L(`r_p² = ${v[0]}² − ${v[1]}² = ${v[2]} ⇒ P_p = ${v[2]}π cm² ⇒ k = ${v[2]}.`,`r_p² = ${v[0]}² − ${v[1]}² = ${v[2]} ⇒ P_p = ${v[2]}π cm² ⇒ k = ${v[2]}.`)]
  })),
  N('ot5-a-rev','advanced','g8-lopta',[
    [6,64,400],
    [3,16,100],
    [5,144,676],
    [8,225,1156],
    [9,144,900]
  ],v=>({
    prompt:L(`Presek lopte ravni na rastojanju <b>d = ${v[0]} cm</b> od centra ima površinu <b>${v[1]}π cm²</b>. Ako je površina cele sfere <b>P = k · π cm²</b>, unesi broj <b>k</b>.`,
             `Пресек лопте равни на растојању <b>d = ${v[0]} cm</b> од центра има површину <b>${v[1]}π cm²</b>. Ако је површина целе сфере <b>P = k · π cm²</b>, унеси број <b>k</b>.`),
    answer:v[2],
    unit:L('π cm²','π cm²'),
    hint:L('r_p² = P_p/π ⇒ R² = d² + r_p² ⇒ P = 4R²π!','r_p² = P_p/π ⇒ R² = d² + r_p² ⇒ P = 4R²π!'),
    steps:[L(`R² = ${v[0]}² + ${v[1]} = ${v[0]*v[0]+v[1]} ⇒ P = 4 · ${v[0]*v[0]+v[1]}π = ${v[2]}π cm² ⇒ k = ${v[2]}.`,
             `R² = ${v[0]}² + ${v[1]} = ${v[0]*v[0]+v[1]} ⇒ P = 4 · ${v[0]*v[0]+v[1]}π = ${v[2]}π cm² ⇒ k = ${v[2]}.`)]
  })),

  /* 6. Složena obrtna tela (15 varijanti) */
  N('ot6-b-melt','basic','g8-slozena-obrtna',[
    [6,2,27],
    [4,2,8],
    [8,2,64],
    [9,3,27],
    [10,2,125]
  ],v=>({
    prompt:L(`Koliko jednakih olovnih kuglica poluprečnika <b>r = ${v[1]} cm</b> može da se izlije pretapanjem jedne velike kugle poluprečnika <b>R = ${v[0]} cm</b>?`,
             `Колико једнаких оловних куглица полупречника <b>r = ${v[1]} cm</b> може да се излије претапањем једне велике кугле полупречника <b>R = ${v[0]} cm</b>?`),
    answer:v[2],
    hint:L('Odnos zapremina je n = (R / r)³!','Однос запремина је n = (R / r)³!'),
    steps:[L(`n = (${v[0]} / ${v[1]})³ = ${v[0]/v[1]}³ = ${v[2]}.`,`n = (${v[0]} / ${v[1]})³ = ${v[0]/v[1]}³ = ${v[2]}.`)]
  })),
  N('ot6-m-silos','medium','g8-slozena-obrtna',[
    [3,6,4,60],
    [3,5,4,54],
    [6,10,8,216],
    [6,5,8,156],
    [5,8,12,170]
  ],v=>({
    prompt:L(`Silos čine valjak (<b>r = ${v[0]} m, H₁ = ${v[1]} m</b>) i kupa iste osnove visine <b>H₂ = ${v[2]} m</b>. Ako je ukupna površina <b>P = k · π m²</b> (sa dnom, bez spoja), unesi broj <b>k</b>.`,
             `Силос чине ваљак (<b>r = ${v[0]} m, H₁ = ${v[1]} m</b>) и купа исте основе висине <b>H₂ = ${v[2]} m</b>. Ако је укупна површина <b>P = k · π m²</b> (са дном, без споја), унеси број <b>k</b>.`),
    answer:v[3],
    unit:L('π m²','π m²'),
    hint:L('s = √(r² + H₂²), pa P = r²π + 2rπH₁ + rπs!','s = √(r² + H₂²), па P = r²π + 2rπH₁ + rπs!'),
    steps:[L(`s = ${Math.round(Math.hypot(v[0],v[2]))} m ⇒ k = ${v[0]*v[0]} + ${2*v[0]*v[1]} + ${v[0]*Math.round(Math.hypot(v[0],v[2]))} = ${v[3]}.`,
             `s = ${Math.round(Math.hypot(v[0],v[2]))} m ⇒ k = ${v[0]*v[0]} + ${2*v[0]*v[1]} + ${v[0]*Math.round(Math.hypot(v[0],v[2]))} = ${v[3]}.`)]
  })),
  N('ot6-a-caps','advanced','g8-slozena-obrtna',[
    [3,8,108],
    [3,6,90],
    [3,10,126],
    [6,5,468],
    [6,10,648]
  ],v=>({
    prompt:L(`Kapsula se sastoji od valjka (<b>r = ${v[0]} cm, H = ${v[1]} cm</b>) i po jedne polulopte istog poluprečnika na oba kraja. Ako je zapremina <b>V = k · π cm³</b>, unesi broj <b>k</b>.`,
             `Капсула се састоји од ваљка (<b>r = ${v[0]} cm, H = ${v[1]} cm</b>) и по једне полулопте истог полупречника на оба краја. Ако је запремина <b>V = k · π cm³</b>, унеси број <b>k</b>.`),
    answer:v[2],
    unit:L('π cm³','π cm³'),
    hint:L('Dve polulopte = 1 lopta ⇒ V = r²πH + (4/3)r³π!','Две полулопте = 1 лопта ⇒ V = r²πH + (4/3)r³π!'),
    steps:[L(`V = ${v[0]*v[0]*v[1]}π + ${(4*v[0]*v[0]*v[0])/3}π = ${v[2]}π cm³ ⇒ k = ${v[2]}.`,
             `V = ${v[0]*v[0]*v[1]}π + ${(4*v[0]*v[0]*v[0])/3}π = ${v[2]}π cm³ ⇒ k = ${v[2]}.`)]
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
    unit:d.unit,
    choices:d.choices,
    hint:d.hint,
    steps:d.steps
  };
}

function validate(q){
  if(!q||!q.prompt||!q.hint||!Array.isArray(q.steps)||!q.steps.length)return false;
  if(q.kind==='number')return Number.isFinite(q.answer);
  return true;
}

G8.registerAreaModule('obrtna-tela',{
  practice:{
    id:'obrtna-tela',
    grade:8,
    area:'obrtna-tela',
    title:L('Pametno vežbanje — Obrtna tela (8. razred)','Паметно вежбање — Обртна тела (8. разред)'),
    topics:topicTitles,
    topicTitles,
    testId:'g8-test-obrtna-tela',
    templates,
    build,
    validate
  }
});
})();
