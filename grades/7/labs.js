(function(){
const REAL_LAB_LESSONS=new Set([
  'g7-kvadrat-broja',
  'g7-kvadratni-koren',
  'g7-iracionalni-realni',
  'g7-priblizne-vrednosti',
  'g7-mnozenje-deljenje-korena',
  'g7-delimicno-korenovanje',
  'g7-racionalisanje-izrazi',
  'g7-jednacine-koren'
]);

const PYTH_LAB_LESSONS=new Set([
  'g7-pitagora-dokaz',
  'g7-pitagora-racunanje',
  'g7-obrnuta-konstrukcija',
  'g7-pitagora-pravougaonik-kvadrat',
  'g7-pitagora-trougao',
  'g7-pitagora-romb',
  'g7-pitagora-trapez',
  'g7-pitagora-koordinate'
]);

const POW_LAB_LESSONS=new Set([
  'g7-stepen-prirodni',
  'g7-mnozenje-deljenje-stepena',
  'g7-stepenovanje-stepena',
  'g7-stepen-celi',
  'g7-standardni-zapis',
  'g7-izrazi-stepeni'
]);

const POLY_LAB_LESSONS=new Set([
  'g7-mnogougao-dijagonale',
  'g7-mnogougao-uglovi',
  'g7-pravilni-mnogougao',
  'g7-kruznice-mnogougla',
  'g7-konstrukcija-mnogougla',
  'g7-povrsina-mnogougla'
]);

const POLY_ALG_LAB_LESSONS=new Set([
  'g7-algebarski-izrazi',
  'g7-monomi',
  'g7-polinomi-sabiranje',
  'g7-polinomi-mnozenje',
  'g7-kvadrat-binoma',
  'g7-razlika-kvadrata',
  'g7-rastavljanje-izvlacenje',
  'g7-rastavljanje-formule'
]);

const CIRCLE_DATA_LAB_LESSONS=new Set([
  'g7-krug-tangenta',
  'g7-centralni-periferijski',
  'g7-obim-kruga-luk',
  'g7-povrsina-kruga',
  'g7-isecak-prsten',
  'g7-rotacija',
  'g7-prosek-medijana-mod',
  'g7-tabele-frekvencija'
]);

function sc(){return window.getSiteScript?.()==='latn'?'latn':'cyrl'}
function tx(l,c){return sc()==='latn'?l:c}

function simplifyRadical(n){
  if(n===0)return {out:0,rem:1};
  let out=1,rem=n;
  for(let k=Math.floor(Math.sqrt(n));k>=2;k--){
    if(rem%(k*k)===0){out=k;rem=n/(k*k);break}
  }
  return {out,rem};
}

function fmtInt(x){return x<0?`−${Math.abs(x)}`:String(x)}
function fmtDec(x,digits=2){
  return Number(x).toFixed(digits).replace('.',',').replace('-','−');
}

function mountRealRootLab(lessonId,slot){
  if(!slot)return;
  let mode=lessonId==='g7-delimicno-korenovanje'||lessonId==='g7-racionalisanje-izrazi'?'simplify':'estimate';
  let n=lessonId==='g7-delimicno-korenovanje'?72:lessonId==='g7-priblizne-vrednosti'?10:50;
  let challenge=null,streak=0,chFeedback='';

  function nextChallenge(keepFeedback=false){
    const pool=[
      {q:tx('Izračunaj (−13)²:','Израчунај (−13)²:'),ans:169},
      {q:tx('Izračunaj √225:','Израчунај √225:'),ans:15},
      {q:tx('Izračunaj √((−8)²):','Израчунај √((−8)²):'),ans:8},
      {q:tx('Izračunaj √2 · √18:','Израчунај √2 · √18:'),ans:6},
      {q:tx('Izračunaj √75 : √3:','Израчунај √75 : √3:'),ans:5},
      {q:tx('Koji ceo broj k zadovoljava k < √53 < k + 1?','Који цео број k задовољава k < √53 < k + 1?'),ans:7},
      {q:tx('Koji ceo broj k zadovoljava k < √30 < k + 1?','Који цео број k задовољава k < √30 < k + 1?'),ans:5},
      {q:tx('Ako je √72 = a√2, koliko je a?','Ако је √72 = a√2, колико је a?'),ans:6},
      {q:tx('Ako je √45 = a√5, koliko je a?','Ако је √45 = a√5, колико је a?'),ans:3},
      {q:tx('Ako je √x = 7, koliko je x?','Ако је √x = 7, колико је x?'),ans:49},
      {q:tx('Ako je 12 / √3 = a√3, koliko je a?','Ако је 12 / √3 = a√3, колико је a?'),ans:4}
    ];
    challenge=pool[Math.floor(Math.random()*pool.length)];
    if(!keepFeedback)chFeedback='';
  }
  nextChallenge();

  function buildLineSvg(valN){
    const r=Math.sqrt(valN);
    const lo=Math.floor(r),hi=lo===r?lo+1:lo+1;
    const min=Math.max(0,lo-1),max=Math.min(11,hi+1);
    const span=Math.max(2,max-min);
    const x0=44,x1=596,y=118;
    const px=v=>Math.round(x0+((v-min)/span)*(x1-x0));
    let ticks='';
    for(let v=min;v<=max;v++){
      const x=px(v);
      const isBound=v===lo||v===Math.ceil(r);
      ticks+=`<line x1="${x}" y1="${y-10}" x2="${x}" y2="${y+10}" stroke="${isBound?'#5528c9':'currentColor'}" stroke-width="${isBound?2.8:1.5}" opacity="${isBound?1:0.6}"/>`;
      ticks+=`<text x="${x}" y="${y+30}" text-anchor="middle" font-size="13" font-weight="${isBound?800:700}" fill="${isBound?'#5528c9':'currentColor'}">${v}</text>`;
      ticks+=`<text x="${x}" y="${y+48}" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor" opacity="0.65">(√${v*v})</text>`;
    }
    const rx=px(r);
    const exact=lo*lo===valN;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 205" role="img" aria-label="${tx('Brojevna prava za kvadratni koren','Бројевна права за квадратни корен')}">
      <line x1="26" y1="${y}" x2="614" y2="${y}" stroke="currentColor" stroke-width="2.4"/>
      <polygon points="622,${y} 610,${y-6} 610,${y+6}" fill="currentColor"/>
      ${ticks}
      ${!exact?`<line x1="${px(lo)}" y1="${y}" x2="${px(lo+1)}" y2="${y}" stroke="#5528c9" stroke-width="6" opacity="0.22"/>`:''}
      <circle cx="${rx}" cy="${y}" r="8.5" fill="${exact?'#059669':'#e11d48'}" stroke="#fff" stroke-width="2.4"/>
      <text x="${rx}" y="${y-22}" text-anchor="middle" font-size="15" font-weight="800" fill="${exact?'#059669':'#e11d48'}">√${valN} ${exact?'= '+lo:'≈ '+fmtDec(r,2)}</text>
      <text x="320" y="34" text-anchor="middle" font-size="14" font-weight="800" fill="#0d6e7a">${exact?tx(`√${valN} = ${lo} — RACIONALAN (potpun kvadrat!)`,`√${valN} = ${lo} — РАЦИОНАЛАН (потпун квадрат!)`):`${lo}² (${lo*lo}) &lt; ${valN} &lt; ${lo+1}² (${(lo+1)*(lo+1)})   ⇒   ${lo} &lt; √${valN} &lt; ${lo+1}`}</text>
    </svg>`;
  }

  function buildSimplifySvg(valN){
    const {out,rem}=simplifyRadical(valN);
    const exact=rem===1;
    const finalTxt=exact?String(out):(out===1?`√${rem}`:`${out}√${rem}`);
    const stepTxt=exact
      ? `√${valN}  =  √(${out}²)  =  ${out}`
      : out===1
        ? tx(`Broj ${valN} nema delilac potpun kvadrat &gt; 1`,`Број ${valN} нема делилац потпун квадрат &gt; 1`)
        : `√${valN}  =  √(${out*out} · ${rem})  =  √${out*out} · √${rem}  =  ${out}√${rem}`;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 205" role="img" aria-label="${tx('Delimično korenovanje — izvlačenje ispred korena','Делимично кореновање — извлачење испред корена')}">
      <rect x="24" y="18" width="592" height="168" rx="16" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.6"/>
      <text x="320" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="#5528c9">${tx('IZVLAČENJE NAJVEĆEG POTPUNOG KVADRATA ISPRED KORENA','ИЗВЛАЧЕЊЕ НАЈВЕЋЕГ ПОТПУНОГ КВАДРАТА ИСПРЕД КОРЕНА')}</text>
      <text x="320" y="96" text-anchor="middle" font-size="27" font-weight="800" fill="currentColor">${exact||out>1?`√${valN}  =  ${finalTxt}`:`√${valN}`}</text>
      <text x="320" y="132" text-anchor="middle" font-size="15" font-weight="700" fill="#0d6e7a">${stepTxt}</text>
      <text x="320" y="164" text-anchor="middle" font-size="13" font-weight="800" fill="${exact?'#059669':out>1?'#059669':'#e11d48'}">${exact?tx('Potpun kvadrat — koren nestaje potpuno!','Потпун квадрат — корен нестаје потпуно!'):out>1?tx(`Ispred korena izlazi ${out}, ispod ostaje ${rem}!`,`Испред корена излази ${out}, испод остаје ${rem}!`):tx('Već u najjednostavnijem obliku!','Већ у најједноставнијем облику!')}</text>
    </svg>`;
  }

  function paint(){
    const r=Math.sqrt(n);
    const {out,rem}=simplifyRadical(n);
    const exact=rem===1;
    const simpText=exact?String(out):(out===1?`√${rem}`:`${out}√${rem}`);
    const ratText=exact?tx(`Racionalan broj (${out} ∈ N ⊂ Q)`,`Рационалан број (${out} ∈ N ⊂ Q)`):tx(`Iracionalan broj (√${n} ∈ I ⊂ R)`,`Ирационалан број (√${n} ∈ I ⊂ R)`);
    const factorDetail=exact?`√${n} = √(${out}²) = ${out}`:(out===1?tx(`Nema potpunih kvadrata > 1 koji dele ${n} — √${n} je već uprošćen!`,`Нема потпуних квадрата > 1 који деле ${n} — √${n} је већ упрошћен!`):`√${n} = √(${out*out} · ${rem}) = √${out*out} · √${rem} = ${out}√${rem}`);

    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija: Kvadratni koren i brojevna prava','Интерактивна лабораторија: Квадратни корен и бројевна права')}">
        <div class="wrap">
          <div class="g6-lab-card">
            <div class="g6-lab-head">
              <div>
                <p class="eyebrow">🧪 ${tx('INTERAKTIVNA LABORATORIJA · 7. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 7. РАЗРЕД')}</p>
                <h2>${tx('Kvadratni koren, brojevna prava i delimično korenovanje','Квадратни корен, бројевна права и делимично кореновање')}</h2>
              </div>
              <div class="g6-lab-tabs" role="tablist">
                <button type="button" role="tab" aria-selected="${mode==='estimate'}" class="g6-lab-btn ${mode==='estimate'?'active':''}" data-r7-mode="estimate">${tx('Brojevna prava √n','Бројевна права √n')}</button>
                <button type="button" role="tab" aria-selected="${mode==='simplify'}" class="g6-lab-btn ${mode==='simplify'?'active':''}" data-r7-mode="simplify">${tx('Izvlačenje ispred √','Извлачење испред √')}</button>
                <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-r7-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
              </div>
            </div>
            ${mode==='challenge'?`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q">${challenge.q}</p>
                <form class="g6-lab-ch-form" data-r7-form>
                  <input type="text" inputmode="decimal" data-r7-input placeholder="${tx('Upiši broj…','Упиши број…')}" autocomplete="off">
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-r7-next>↻ ${tx('Novi zadatak','Нови задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Niz tačnih pogodaka: ${streak}`,`Низ тачних погодака: ${streak}`)}</p>
              </div>
            `:`
              ${mode==='simplify'?buildSimplifySvg(n):buildLineSvg(n)}
              <div class="g6-lab-controls">
                <label><span>${tx('Broj pod korenom','Број под кореном')} <b>n = ${n}</b></span><input type="range" min="1" max="100" value="${n}" data-r7-n></label>
              </div>
              <div class="g6-lab-tabs" style="margin-top:8px">
                ${[2,8,10,18,25,45,50,72,98].map(p=>`<button type="button" class="g6-lab-btn ${n===p?'active':''}" data-r7-preset="${p}">√${p}</button>`).join('')}
              </div>
              <p class="g6-lab-readout"><strong>${exact||out>1?`√${n} = ${simpText}`:`√${n}`}</strong> &nbsp;|&nbsp; ${exact?`${tx('Tačna vrednost','Тачна вредност')}: <strong>${out}</strong>`:`${tx('Približno','Приближно')}: <strong>≈ ${fmtDec(r,3)}</strong>`} &nbsp;|&nbsp; ${ratText}<br>💡 ${factorDetail}</p>
            `}
          </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-r7-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.r7Mode;paint()}));
    slot.querySelector('[data-r7-n]')?.addEventListener('input',e=>{n=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-r7-preset]').forEach(btn=>btn.addEventListener('click',()=>{n=Number(btn.dataset.r7Preset);paint()}));
    slot.querySelector('[data-r7-next]')?.addEventListener('click',()=>{nextChallenge();paint()});
    slot.querySelector('[data-r7-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-r7-input]')?.value||'').trim().replace(',','.');
      const val=Number(raw);
      if(!raw||!Number.isFinite(val)){
        chFeedback=tx('Unesi broj (npr. 15).','Унеси број (нпр. 15).');
      }else if(Math.abs(val-challenge.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! (Prethodni zadatak: ${challenge.ans}) · Niz: ${streak} — Probaj sledeći!`,`✅ Тачно! (Претходни задатак: ${challenge.ans}) · Низ: ${streak} — Пробај следећи!`);
        nextChallenge(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri kvadrat ili najveći potpun kvadrat pod korenom.','❌ Покушај поново! Провери квадрат или највећи потпун квадрат под кореном.');
      }
      paint();
    });
  }
  paint();
}

function mountPythagorasLab(lessonId,slot){
  if(!slot)return;
  let mode=lessonId==='g7-pitagora-koordinate'?'coords':'tri';
  let a=3,b=4;
  let x1=-2,y1=1,x2=4,y2=-7;
  let challenge=null,streak=0,chFeedback='';

  function nextPythCh(keepFeedback=false){
    const pool=[
      {q:tx('Katete pravouglog trougla su 6 cm i 8 cm. Kolika je hipotenuza c?','Катете правоуглог троугла су 6 cm и 8 cm. Колика је хипотенуза c?'),ans:10},
      {q:tx('Hipotenuza je 13 cm, a jedna kateta 5 cm. Kolika je druga kateta?','Хипотенуза је 13 cm, а једна катета 5 cm. Колика је друга катета?'),ans:12},
      {q:tx('Hipotenuza je 17 cm, a jedna kateta 8 cm. Kolika je druga kateta?','Хипотенуза је 17 cm, а једна катета 8 cm. Колика је друга катета?'),ans:15},
      {q:tx('Dijagonale romba su 16 cm i 12 cm. Kolika je stranica a romba?','Дијагонале ромба су 16 cm и 12 cm. Колика је страница a ромба?'),ans:10},
      {q:tx('Jednakokraki trougao ima osnovicu 12 cm i krak 10 cm. Kolika je visina hₐ?','Једнакокраки троугао има основицу 12 cm и крак 10 cm. Колика је висина hₐ?'),ans:8},
      {q:tx('Pravougli trapez ima a = 15, b = 9, c = 10. Kolika je visina h?','Правоугли трапез има a = 15, b = 9, c = 10. Колика је висина h?'),ans:8},
      {q:tx('Koliko je rastojanje tačke A(−3, 4) od koordinatnog početka O(0, 0)?','Колико је растојање тачке A(−3, 4) од координатног почетка O(0, 0)?'),ans:5},
      {q:tx('Stranica kvadrata je 5√2 cm. Kolika je njegova dijagonala d?','Страница квадрата је 5√2 cm. Колика је његова дијагонала d?'),ans:10}
    ];
    challenge=pool[Math.floor(Math.random()*pool.length)];
    if(!keepFeedback)chFeedback='';
  }
  nextPythCh();

  function buildTriSvg(ca,cb){
    const c2=ca*ca+cb*cb;
    const {out,rem}=simplifyRadical(c2);
    const cExact=rem===1?String(out):(out===1?`√${rem}`:`${out}√${rem}`);
    const scale=Math.min(185/Math.max(cb,1),135/Math.max(ca,1));
    const w=Math.round(cb*scale),h=Math.round(ca*scale);
    const x0=110,y0=180;
    const x1=x0+w,y1=y0-h;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 220" role="img" aria-label="${tx('Interaktivni pravougli trougao','Интерактивни правоугли троугао')}">
      <polygon points="${x0},${y0} ${x1},${y0} ${x0},${y1}" fill="rgba(85,40,201,0.14)" stroke="#5528c9" stroke-width="2.6"/>
      <rect x="${x0}" y="${y0-14}" width="14" height="14" fill="none" stroke="#e11d48" stroke-width="2"/>
      <text x="${x0-16}" y="${Math.round((y0+y1)/2)+5}" text-anchor="end" font-size="15" font-weight="800" fill="#5528c9">a = ${ca}</text>
      <text x="${Math.round((x0+x1)/2)}" y="${y0+22}" text-anchor="middle" font-size="15" font-weight="800" fill="#0d6e7a">b = ${cb}</text>
      <text x="${Math.round((x0+x1)/2)+18}" y="${Math.round((y0+y1)/2)-8}" font-size="15.5" font-weight="800" fill="#e11d48">c = ${cExact}</text>
      <rect x="358" y="34" width="256" height="152" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.6"/>
      <text x="486" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#0d6e7a">c² = a² + b²</text>
      <text x="486" y="94" text-anchor="middle" font-size="15.5" font-weight="800" fill="currentColor">${ca}² + ${cb}² = ${ca*ca} + ${cb*cb} = ${c2}</text>
      <text x="486" y="126" text-anchor="middle" font-size="16" font-weight="800" fill="#e11d48">${rem===1||out>1?`c = √${c2} = ${cExact}`:`c = √${c2}`}</text>
      <text x="486" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="${rem===1?'#059669':'currentColor'}">${rem===1?tx('★ Pitagorina trojka!','★ Питагорина тројка!'):`≈ ${fmtDec(Math.sqrt(c2),2)}`}</text>
    </svg>`;
  }

  function buildCoordSvg(ax,ay,bx,by){
    const dx=bx-ax,dy=by-ay,d2=dx*dx+dy*dy;
    const {out,rem}=simplifyRadical(d2);
    const dExact=rem===1?String(out):(out===1?`√${rem}`:`${out}√${rem}`);
    const ox=210,oy=114,u=11;
    const px=v=>ox+v*u,py=v=>oy-v*u;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 228" role="img" aria-label="${tx('Rastojanje dve tačke u koordinatama','Растојање две тачке у координатама')}">
      <line x1="86" y1="${oy}" x2="334" y2="${oy}" stroke="currentColor" stroke-width="1.6" opacity="0.55"/>
      <line x1="${ox}" y1="18" x2="${ox}" y2="210" stroke="currentColor" stroke-width="1.6" opacity="0.55"/>
      <polygon points="${px(ax)},${py(ay)} ${px(bx)},${py(ay)} ${px(bx)},${py(by)}" fill="rgba(85,40,201,0.13)"/>
      <line x1="${px(ax)}" y1="${py(ay)}" x2="${px(bx)}" y2="${py(ay)}" stroke="#0d6e7a" stroke-width="2.2" stroke-dasharray="5 3"/>
      <line x1="${px(bx)}" y1="${py(ay)}" x2="${px(bx)}" y2="${py(by)}" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 3"/>
      <line x1="${px(ax)}" y1="${py(ay)}" x2="${px(bx)}" y2="${py(by)}" stroke="#e11d48" stroke-width="2.8"/>
      <circle cx="${px(ax)}" cy="${py(ay)}" r="5.5" fill="#5528c9"/><text x="${px(ax)-6}" y="${py(ay)-8}" text-anchor="end" font-size="12" font-weight="800" fill="#5528c9">A(${fmtInt(ax)},${fmtInt(ay)})</text>
      <circle cx="${px(bx)}" cy="${py(by)}" r="5.5" fill="#e11d48"/><text x="${bx>=5?px(bx)-7:px(bx)+7}" y="${py(by)+4}" text-anchor="${bx>=5?'end':'start'}" font-size="12" font-weight="800" fill="#e11d48">B(${fmtInt(bx)},${fmtInt(by)})</text>
      <rect x="358" y="28" width="258" height="170" rx="14" fill="rgba(85,40,201,0.09)" stroke="#5528c9" stroke-width="1.6"/>
      <text x="487" y="58" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5528c9">d(A, B) = √(Δx² + Δy²)</text>
      <text x="487" y="88" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">Δx = ${fmtInt(bx)} − (${fmtInt(ax)}) = ${fmtInt(dx)}</text>
      <text x="487" y="112" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">Δy = ${fmtInt(by)} − (${fmtInt(ay)}) = ${fmtInt(dy)}</text>
      <text x="487" y="144" text-anchor="middle" font-size="15.5" font-weight="800" fill="#e11d48">d = √(${dx*dx} + ${dy*dy}) = ${dExact}</text>
      <text x="487" y="172" text-anchor="middle" font-size="12.5" font-weight="700" fill="#059669">${rem===1?tx('Tačan ceo broj!','Тачан цео број!'):`≈ ${fmtDec(Math.sqrt(d2),2)}`}</text>
    </svg>`;
  }

  function paint(){
    const c2=a*a+b*b;
    const {out,rem}=simplifyRadical(c2);
    const cExact=rem===1?String(out):(out===1?`√${rem}`:`${out}√${rem}`);
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija: Pitagorina teorema','Интерактивна лабораторија: Питагорина теорема')}">
        <div class="wrap">
          <div class="g6-lab-card">
            <div class="g6-lab-head">
              <div>
                <p class="eyebrow">🧪 ${tx('INTERAKTIVNA LABORATORIJA · 7. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 7. РАЗРЕД')}</p>
                <h2>${tx('Pitagorina teorema i rastojanje u koordinatama','Питагорина теорема и растојање у координатама')}</h2>
              </div>
              <div class="g6-lab-tabs" role="tablist">
                <button type="button" role="tab" aria-selected="${mode==='tri'}" class="g6-lab-btn ${mode==='tri'?'active':''}" data-p7-mode="tri">${tx('Pravougli trougao','Правоугли троугао')}</button>
                <button type="button" role="tab" aria-selected="${mode==='coords'}" class="g6-lab-btn ${mode==='coords'?'active':''}" data-p7-mode="coords">${tx('Rastojanje d(A, B)','Растојање d(A, B)')}</button>
                <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-p7-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
              </div>
            </div>
            ${mode==='challenge'?`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q">${challenge.q}</p>
                <form class="g6-lab-ch-form" data-p7-form>
                  <input type="text" inputmode="decimal" data-p7-input placeholder="${tx('Upiši broj…','Упиши број…')}" autocomplete="off">
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-p7-next>↻ ${tx('Novi zadatak','Нови задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Niz tačnih pogodaka: ${streak}`,`Низ тачних погодака: ${streak}`)}</p>
              </div>
            `:mode==='tri'?`
              ${buildTriSvg(a,b)}
              <div class="g6-lab-controls">
                <label><span>a = <b>${a}</b></span><input type="range" min="1" max="15" value="${a}" data-p7-a></label>
                <label><span>b = <b>${b}</b></span><input type="range" min="1" max="15" value="${b}" data-p7-b></label>
              </div>
              <div class="g6-lab-tabs" style="margin-top:8px">
                ${[[3,4],[5,12],[6,8],[8,15],[5,5],[1,2]].map(([pa,pb])=>`<button type="button" class="g6-lab-btn ${a===pa&&b===pb?'active':''}" data-p7-pair="${pa},${pb}">${pa}, ${pb}</button>`).join('')}
              </div>
              <p class="g6-lab-readout"><strong>c = √(${a}² + ${b}²) = ${cExact}</strong> &nbsp;|&nbsp; ${tx('Površina','Површина')}: <strong>P = ${fmtDec((a*b)/2,1)}</strong> &nbsp;|&nbsp; ${tx('Obim','Обим')}: <strong>O ${rem===1?'=':'≈'} ${rem===1?(a+b+out):fmtDec(a+b+Math.sqrt(c2),2)}</strong></p>
            `:`
              ${buildCoordSvg(x1,y1,x2,y2)}
              <div class="g6-lab-controls">
                <label><span>x₁ = <b>${x1}</b></span><input type="range" min="-8" max="8" value="${x1}" data-p7-x1></label>
                <label><span>y₁ = <b>${y1}</b></span><input type="range" min="-8" max="8" value="${y1}" data-p7-y1></label>
                <label><span>x₂ = <b>${x2}</b></span><input type="range" min="-8" max="8" value="${x2}" data-p7-x2></label>
                <label><span>y₂ = <b>${y2}</b></span><input type="range" min="-8" max="8" value="${y2}" data-p7-y2></label>
              </div>
              <p class="g6-lab-readout">${tx('Katete pravouglog trougla u mreži su','Катете правоуглог троугла у мрежи су')} |Δx| = <strong>${Math.abs(x2-x1)}</strong> ${tx('i','и')} |Δy| = <strong>${Math.abs(y2-y1)}</strong>!</p>
            `}
          </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-p7-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.p7Mode;paint()}));
    slot.querySelector('[data-p7-a]')?.addEventListener('input',e=>{a=Number(e.target.value);paint()});
    slot.querySelector('[data-p7-b]')?.addEventListener('input',e=>{b=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-p7-pair]').forEach(btn=>btn.addEventListener('click',()=>{const [pa,pb]=btn.dataset.p7Pair.split(',').map(Number);a=pa;b=pb;paint()}));
    slot.querySelector('[data-p7-x1]')?.addEventListener('input',e=>{x1=Number(e.target.value);paint()});
    slot.querySelector('[data-p7-y1]')?.addEventListener('input',e=>{y1=Number(e.target.value);paint()});
    slot.querySelector('[data-p7-x2]')?.addEventListener('input',e=>{x2=Number(e.target.value);paint()});
    slot.querySelector('[data-p7-y2]')?.addEventListener('input',e=>{y2=Number(e.target.value);paint()});
    slot.querySelector('[data-p7-next]')?.addEventListener('click',()=>{nextPythCh();paint()});
    slot.querySelector('[data-p7-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-p7-input]')?.value||'').trim().replace(',','.');
      const val=Number(raw);
      if(!raw||!Number.isFinite(val)){
        chFeedback=tx('Unesi broj (npr. 10).','Унеси број (нпр. 10).');
      }else if(Math.abs(val-challenge.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! (Prethodni zadatak: ${challenge.ans}) · Niz: ${streak} — Probaj sledeći!`,`✅ Тачно! (Претходни задатак: ${challenge.ans}) · Низ: ${streak} — Пробај следећи!`);
        nextPythCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri da li sabiraš (hipotenuza) ili oduzimaš (kateta).','❌ Покушај поново! Провери да ли сабираш (хипотенуза) или одузимаш (катета).');
      }
      paint();
    });
  }
  paint();
}

function sup(n){
  return String(n).replace(/-/g,'⁻').replace(/[0-9]/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
}

function fmtPowVal(base,exp){
  if(exp===0)return '1';
  if(exp>0){
    const val=Math.pow(base,exp);
    if(Math.abs(val)>1e9)return `${base<0?`(${base})`:base}${sup(exp)}`;
    return val<0?`−${Math.abs(val).toLocaleString('sr-RS')}`:val.toLocaleString('sr-RS');
  }
  const denom=Math.pow(Math.abs(base),-exp);
  const neg=base<0&&((-exp)%2===1);
  if(denom>1e7)return `${neg?'−':''}1 / ${Math.abs(base)}${sup(-exp)}`;
  return `${neg?'−':''}1 / ${denom.toLocaleString('sr-RS')}`;
}

function expandSci(aTenths,n){
  const a=aTenths/10;
  const aStr=a.toFixed(1).replace('.',',');
  if(n>=0){
    const digits=String(aTenths);
    if(n===0)return aStr;
    if(n===1)return digits;
    const raw=digits+'0'.repeat(n-1);
    return raw.replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  }
  const zeros=-n-1;
  const digits=String(aTenths).replace(/0$/,'');
  return '0,'+'0'.repeat(zeros)+digits;
}

function mountPowersLab(lessonId,slot){
  if(!slot)return;
  let mode=lessonId==='g7-standardni-zapis'?'sci':'rules';
  let base=2,m=3,n=2,op='mul';
  let sciA=45,sciN=5;
  let streak=0,challenge=null,chFeedback='';

  function nextPowCh(keepFeedback=false){
    const pool=[
      {q:tx('Izračunaj: (−2)⁴ − 2³','Израчунај: (−2)⁴ − 2³'),ans:8},
      {q:tx('Koliko je 2⁵ · 2³ : 2⁶?','Колико је 2⁵ · 2³ : 2⁶?'),ans:4},
      {q:tx('Izračunaj: (3²)³ : 3⁴','Израчунај: (3²)³ : 3⁴'),ans:9},
      {q:tx('Koliko je (1/3)⁻² + (−5)⁰?','Колико је (1/3)⁻² + (−5)⁰?'),ans:10},
      {q:tx('Izračunaj: 2⁻³ : 2⁻⁶','Израчунај: 2⁻³ : 2⁻⁶'),ans:8},
      {q:tx('U standardnom zapisu 450 000 = 4,5 · 10ⁿ, koliko je n?','У стандардном запису 450 000 = 4,5 · 10ⁿ, колико је n?'),ans:5},
      {q:tx('U standardnom zapisu 0,0007 = 7 · 10ⁿ, koliko je n?','У стандардном запису 0,0007 = 7 · 10ⁿ, колико је n?'),ans:-4},
      {q:tx('Izračunaj: (2¹⁰ + 2¹⁰) : 2⁹','Израчунај: (2¹⁰ + 2¹⁰) : 2⁹'),ans:4}
    ];
    challenge=pool[Math.floor(Math.random()*pool.length)];
    if(!keepFeedback)chFeedback='';
  }
  nextPowCh();

  function buildRulesSvg(){
    const bTxt=base<0?`(−${Math.abs(base)})`:String(base);
    const resExp=op==='mul'?m+n:(op==='div'?m-n:m*n);
    const leftExpr=op==='mul'?`${bTxt}${sup(m)} · ${bTxt}${sup(n)}`:(op==='div'?`${bTxt}${sup(m)} : ${bTxt}${sup(n)}`:`(${bTxt}${sup(m)})${sup(n)}`);
    const expRule=op==='mul'?`${fmtInt(m)} + (${fmtInt(n)}) = ${fmtInt(resExp)}`:(op==='div'?`${fmtInt(m)} − (${fmtInt(n)}) = ${fmtInt(resExp)}`:`${fmtInt(m)} · (${fmtInt(n)}) = ${fmtInt(resExp)}`);
    const ruleLabel=op==='mul'?tx('MNOŽENJE → SABERI IZLOŽIOCE','МНОЖЕЊЕ → САБЕРИ ИЗЛОЖИОЦЕ'):(op==='div'?tx('DELJENJE → ODUZMI IZLOŽIOCE','ДЕЉЕЊЕ → ОДУЗМИ ИЗЛОЖИОЦЕ'):tx('STEPEN STEPENA → MNOŽI IZLOŽIOCE','СТЕПЕН СТЕПЕНА → МНОЖИ ИЗЛОЖИОЦЕ'));
    const exactVal=fmtPowVal(base,resExp);
    return `<svg class="g6-lab-svg" viewBox="0 0 640 210" role="img" aria-label="${tx('Simulator pravila stepenovanja','Симулатор правила степеновања')}">
      <rect x="24" y="20" width="592" height="170" rx="16" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.6"/>
      <text x="320" y="50" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5528c9">${ruleLabel}</text>
      <text x="320" y="96" text-anchor="middle" font-size="25" font-weight="800" fill="currentColor">${leftExpr}  =  ${bTxt}${sup(resExp)}</text>
      <text x="320" y="130" text-anchor="middle" font-size="14" font-weight="700" fill="#0d6e7a">${tx('Izložilac','Изложилац')}: ${expRule}</text>
      <text x="320" y="166" text-anchor="middle" font-size="17" font-weight="800" fill="#059669">${tx('Tačna vrednost','Тачна вредност')}:  ${exactVal}</text>
    </svg>`;
  }

  function buildSciSvg(){
    const aStr=(sciA/10).toFixed(1).replace('.',',');
    const expanded=expandSci(sciA,sciN);
    const dirTxt=sciN>0
      ? tx(`Zarez se pomera ${sciN} ${sciN===1?'mesto':'mesta'} UDESNO (veliki broj)`, `Зарез се помера ${sciN} ${sciN===1?'место':'места'} УДЕСНО (велики број)`)
      : sciN<0
        ? tx(`Zarez se pomera ${-sciN} ${-sciN===1?'mesto':'mesta'} ULEVO (mali broj &lt; 1)`, `Зарез се помера ${-sciN} ${-sciN===1?'место':'места'} УЛЕВО (мали број &lt; 1)`)
        : tx('Izložilac 0 ⇒ broj ostaje nepromenjen (10⁰ = 1)','Изложилац 0 ⇒ број остаје непромењен (10⁰ = 1)');
    return `<svg class="g6-lab-svg" viewBox="0 0 640 210" role="img" aria-label="${tx('Pretvarač standardnog zapisa broja','Претварач стандардног записа броја')}">
      <rect x="24" y="20" width="592" height="170" rx="16" fill="rgba(13,110,122,0.08)" stroke="#0d6e7a" stroke-width="1.6"/>
      <text x="320" y="48" text-anchor="middle" font-size="13" font-weight="800" fill="#0d6e7a">${tx('STANDARDNI ZAPIS (1 ≤ a &lt; 10)  ⇄  OBIČAN DECIMALNI ZAPIS','СТАНДАРДНИ ЗАПИС (1 ≤ a &lt; 10)  ⇄  ОБИЧАН ДЕЦИМАЛНИ ЗАПИС')}</text>
      <text x="320" y="96" text-anchor="middle" font-size="26" font-weight="800" fill="#5528c9">${aStr} · 10${sup(sciN)}</text>
      <text x="320" y="138" text-anchor="middle" font-size="22" font-weight="800" fill="#059669">=  ${expanded}</text>
      <text x="320" y="170" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${dirTxt}</text>
    </svg>`;
  }

  function paint(){
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija: Stepeni i standardni zapis','Интерактивна лабораторија: Степени и стандардни запис')}">
        <div class="wrap">
          <div class="g6-lab-card">
            <div class="g6-lab-head">
              <div>
                <p class="eyebrow">🧪 ${tx('INTERAKTIVNA LABORATORIJA · 7. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 7. РАЗРЕД')}</p>
                <h2>${tx('Stepeni i standardni (naučni) zapis','Степени и стандардни (научни) запис')}</h2>
              </div>
              <div class="g6-lab-tabs" role="tablist">
                <button type="button" role="tab" aria-selected="${mode==='rules'}" class="g6-lab-btn ${mode==='rules'?'active':''}" data-s7-mode="rules">${tx('Pravila stepena','Правила степена')}</button>
                <button type="button" role="tab" aria-selected="${mode==='sci'}" class="g6-lab-btn ${mode==='sci'?'active':''}" data-s7-mode="sci">${tx('Standardni zapis','Стандардни запис')}</button>
                <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-s7-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
              </div>
            </div>
            ${mode==='challenge'?`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q">${challenge.q}</p>
                <form class="g6-lab-ch-form" data-s7-form>
                  <input type="text" inputmode="decimal" data-s7-input placeholder="${tx('Upiši ceo broj…','Упиши цео број…')}" autocomplete="off">
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-s7-next>↻ ${tx('Novi zadatak','Нови задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Niz tačnih pogodaka: ${streak}`,`Низ тачних погодака: ${streak}`)}</p>
              </div>
            `:mode==='rules'?`
              ${buildRulesSvg()}
              <div class="g6-lab-tabs" style="margin-bottom:8px">
                <button type="button" class="g6-lab-btn ${op==='mul'?'active':''}" data-s7-op="mul">aᵐ · aⁿ</button>
                <button type="button" class="g6-lab-btn ${op==='div'?'active':''}" data-s7-op="div">aᵐ : aⁿ</button>
                <button type="button" class="g6-lab-btn ${op==='pow'?'active':''}" data-s7-op="pow">(aᵐ)ⁿ</button>
                ${[2,3,5,-2,-3].map(b=>`<button type="button" class="g6-lab-btn ${base===b?'active':''}" data-s7-base="${b}">a = ${b<0?`−${-b}`:b}</button>`).join('')}
              </div>
              <div class="g6-lab-controls">
                <label><span>m = <b>${m<0?`−${-m}`:m}</b></span><input type="range" min="-3" max="5" value="${m}" data-s7-m></label>
                <label><span>n = <b>${n<0?`−${-n}`:n}</b></span><input type="range" min="-3" max="4" value="${n}" data-s7-n></label>
              </div>
              <p class="g6-lab-readout">${tx('Primetite: osnova a ostaje ISTA, a menjamo samo izložilac prema izabranom pravilu!','Приметите: основа a остаје ИСТА, а мењамо само изложилац према изабраном правилу!')}</p>
            `:`
              ${buildSciSvg()}
              <div class="g6-lab-controls">
                <label><span>a = <b>${(sciA/10).toFixed(1).replace('.',',')}</b></span><input type="range" min="10" max="99" value="${sciA}" data-s7-scia></label>
                <label><span>n = <b>${sciN<0?`−${-sciN}`:sciN}</b></span><input type="range" min="-6" max="8" value="${sciN}" data-s7-scin></label>
              </div>
              <div class="g6-lab-tabs" style="margin-top:8px">
                ${[
                  [30,8,tx('Brzina svetlosti (m/s)','Брзина светлости (m/s)')],
                  [15,8,tx('Zemlja–Sunce (km)','Земља–Сунце (km)')],
                  [45,5,'450 000'],
                  [32,-4,'0,00032'],
                  [25,-6,tx('Ćelija (m)','Ћелија (m)')]
                ].map(([pa,pn,lbl])=>`<button type="button" class="g6-lab-btn ${sciA===pa&&sciN===pn?'active':''}" data-s7-preset="${pa},${pn}">${lbl}</button>`).join('')}
              </div>
              <p class="g6-lab-readout">${tx('Standardni zapis uvek drži mantisu a u intervalu 1 ≤ a < 10!','Стандардни запис увек држи мантису a у интервалу 1 ≤ a < 10!')}</p>
            `}
          </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-s7-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.s7Mode;paint()}));
    slot.querySelectorAll('[data-s7-op]').forEach(btn=>btn.addEventListener('click',()=>{op=btn.dataset.s7Op;paint()}));
    slot.querySelectorAll('[data-s7-base]').forEach(btn=>btn.addEventListener('click',()=>{base=Number(btn.dataset.s7Base);paint()}));
    slot.querySelector('[data-s7-m]')?.addEventListener('input',e=>{m=Number(e.target.value);paint()});
    slot.querySelector('[data-s7-n]')?.addEventListener('input',e=>{n=Number(e.target.value);paint()});
    slot.querySelector('[data-s7-scia]')?.addEventListener('input',e=>{sciA=Number(e.target.value);paint()});
    slot.querySelector('[data-s7-scin]')?.addEventListener('input',e=>{sciN=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-s7-preset]').forEach(btn=>btn.addEventListener('click',()=>{const [pa,pn]=btn.dataset.s7Preset.split(',').map(Number);sciA=pa;sciN=pn;paint()}));
    slot.querySelector('[data-s7-next]')?.addEventListener('click',()=>{nextPowCh();paint()});
    slot.querySelector('[data-s7-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-s7-input]')?.value||'').trim().replace(',','.').replace('−','-');
      const val=Number(raw);
      if(!raw||!Number.isFinite(val)){
        chFeedback=tx('Unesi ceo broj (npr. 8 ili -4).','Унеси цео број (нпр. 8 или -4).');
      }else if(Math.abs(val-challenge.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! (Prethodni zadatak: ${fmtInt(challenge.ans)}) · Niz: ${streak} — Probaj sledeći!`,`✅ Тачно! (Претходни задатак: ${fmtInt(challenge.ans)}) · Низ: ${streak} — Пробај следећи!`);
        nextPowCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri znak i pravilo za izložioce.','❌ Покушај поново! Провери знак и правило за изложиоце.');
      }
      paint();
    });
  }
  paint();
}

function mountPolygonLab(lessonId,slot){
  if(!slot)return;
  let mode=(lessonId==='g7-kruznice-mnogougla'||lessonId==='g7-povrsina-mnogougla')?'circles':'poly';
  let n=lessonId==='g7-mnogougao-dijagonale'?5:lessonId==='g7-mnogougao-uglovi'?6:6;
  let diagView=lessonId==='g7-pravilni-mnogougao'?'char':lessonId==='g7-mnogougao-dijagonale'?'all':'one';
  let cN=6,sideA=6;
  let streak=0,challenge=null,chFeedback='';

  function nextPolyCh(keepFeedback=false){
    const pool=[
      {q:tx('Koliko ukupno dijagonala ima osmougao (n = 8)?','Колико укупно дијагонала има осмоугао (n = 8)?'),ans:20},
      {q:tx('Koliki je zbir unutrašnjih uglova šestougla (u °)?','Колики је збир унутрашњих углова шестоугла (у °)?'),ans:720},
      {q:tx('Koliki je unutrašnji ugao pravilnog osmougla (u °)?','Колики је унутрашњи угао правилног осмоугла (у °)?'),ans:135},
      {q:tx('Unutrašnji ugao pravilnog mnogougla je 144°. Koliko stranica n ima?','Унутрашњи угао правилног многоугла је 144°. Колико страница n има?'),ans:10},
      {q:tx('Obim pravilnog šestougla je 48 cm. Koliki je poluprečnik opisane kružnice R?','Обим правилног шестоугла је 48 cm. Колики је полупречник описане кружнице R?'),ans:8},
      {q:tx('Poluprečnik opisane kružnice kvadrata je R = 5√2 cm (r = 5 cm). Kolika je stranica a?','Полупречник описане кружнице квадрата је R = 5√2 cm (r = 5 cm). Колика је страница a?'),ans:10},
      {q:tx('Obim kvadrata je O = 48 cm, a upisani poluprečnik r = 6 cm. Kolika je površina P?','Обим квадрата је O = 48 cm, а уписани полупречник r = 6 cm. Колика је површина P?'),ans:144},
      {q:tx('Koliki je centralni ugao pravilnog dvanaestougla (u °)?','Колики је централни угао правилног дванаестоугла (у °)?'),ans:30}
    ];
    challenge=pool[Math.floor(Math.random()*pool.length)];
    if(!keepFeedback)chFeedback='';
  }
  nextPolyCh();

  function polyPts(sides,cx,cy,rad,rotDeg=-90){
    const arr=[];
    for(let i=0;i<sides;i++){
      const ang=(rotDeg+i*(360/sides))*Math.PI/180;
      arr.push([cx+rad*Math.cos(ang),cy+rad*Math.sin(ang)]);
    }
    return arr;
  }

  function buildPolySvg(sides){
    const cx=168,cy=114,rad=84;
    const pts=polyPts(sides,cx,cy,rad,-90);
    const polyStr=pts.map(p=>`${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    let overlay='';
    if(diagView==='one'&&sides>3){
      for(let i=2;i<sides-1;i++){
        overlay+=`<line x1="${pts[0][0].toFixed(1)}" y1="${pts[0][1].toFixed(1)}" x2="${pts[i][0].toFixed(1)}" y2="${pts[i][1].toFixed(1)}" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 3"/>`;
      }
    }else if(diagView==='all'&&sides>3){
      for(let i=0;i<sides;i++){
        for(let j=i+2;j<sides;j++){
          if(i===0&&j===sides-1)continue;
          overlay+=`<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[j][0].toFixed(1)}" y2="${pts[j][1].toFixed(1)}" stroke="#0d6e7a" stroke-width="1.2" opacity="0.55"/>`;
        }
      }
    }else if(diagView==='char'){
      overlay+=`<polygon points="${cx},${cy} ${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)} ${pts[1][0].toFixed(1)},${pts[1][1].toFixed(1)}" fill="rgba(225,29,72,0.22)" stroke="#e11d48" stroke-width="2.2"/>`;
      overlay+=`<circle cx="${cx}" cy="${cy}" r="4" fill="#e11d48"/>`;
    }
    const dots=pts.map((p,i)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i===0&&diagView==='one'?5:3.5}" fill="${i===0&&diagView==='one'?'#e11d48':'#5528c9'}"/>`).join('');
    const d1=sides-3,D=(sides*(sides-3))/2,Sn=(sides-2)*180;
    const phi=360/sides,alpha=180-phi;
    const fmtAng=v=>Number.isInteger(v)?`= ${v}°`:`≈ ${fmtDec(v,1)}°`;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 228" role="img" aria-label="${tx('Interaktivni pravilni mnogougao','Интерактивни правилни многоугао')}">
      <circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.3"/>
      <polygon points="${polyStr}" fill="rgba(85,40,201,0.12)" stroke="#5528c9" stroke-width="2.4"/>
      ${overlay}${dots}
      <rect x="318" y="20" width="298" height="188" rx="14" fill="rgba(13,110,122,0.09)" stroke="#0d6e7a" stroke-width="1.6"/>
      <text x="467" y="48" text-anchor="middle" font-size="14.5" font-weight="800" fill="#5528c9">${tx(`Pravilan ${sides}-ugao`,`Правилан ${sides}-угао`)}</text>
      <text x="467" y="78" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">dₙ = ${d1}   |   Dₙ = ${D}</text>
      <text x="467" y="106" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">Sₙ = (${sides} − 2)·180° = ${Sn}°</text>
      <text x="467" y="136" text-anchor="middle" font-size="14" font-weight="800" fill="#e11d48">${tx('Centralni','Централни')}: φ ${fmtAng(phi)}</text>
      <text x="467" y="164" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">${tx('Unutrašnji','Унутрашњи')}: α ${fmtAng(alpha)}</text>
      <text x="467" y="192" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" opacity="0.8">${tx('Zbir spoljašnjih','Збир спољашњих')}: S′ₙ = 360°</text>
    </svg>`;
  }

  function buildCirclesSvg(sides,aVal){
    const cx=168,cy=114,rad=80;
    const inRad=rad*Math.cos(Math.PI/sides);
    const rot=sides===4?-45:-90;
    const pts=polyPts(sides,cx,cy,rad,rot);
    const polyStr=pts.map(p=>`${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    const midX=(pts[0][0]+pts[1][0])/2,midY=(pts[0][1]+pts[1][1])/2;
    const fmtRad=(coef,sym)=>coef==='1'||coef===1?sym:`${coef}${sym}`;
    let rExact='',Rexact='',pExact='';
    if(sides===6){
      Rexact=`${aVal} cm`;
      rExact=`${fmtRad(aVal%2===0?aVal/2:`${aVal}/2`,'√3')} cm`;
      const num=3*aVal*aVal;
      pExact=`${fmtRad(num%2===0?num/2:`${num}/2`,'√3')} cm²`;
    }else if(sides===4){
      Rexact=`${fmtRad(aVal%2===0?aVal/2:`${aVal}/2`,'√2')} cm`;
      rExact=`${aVal%2===0?aVal/2:fmtDec(aVal/2,1)} cm`;
      pExact=`${aVal*aVal} cm²`;
    }else{
      Rexact=`${fmtRad(aVal%3===0?aVal/3:`${aVal}/3`,'√3')} cm`;
      rExact=`${fmtRad(aVal%6===0?aVal/6:aVal%3===0?`${aVal/3}/2`:aVal%2===0?`${aVal/2}/3`:`${aVal}/6`,'√3')} cm`;
      const a2=aVal*aVal;
      pExact=`${fmtRad(a2%4===0?a2/4:a2%2===0?`${a2/2}/2`:`${a2}/4`,'√3')} cm²`;
    }
    const name=sides===6?tx('Pravilan šestougao (n = 6)','Правилан шестоугао (n = 6)'):sides===4?tx('Kvadrat (n = 4)','Квадрат (n = 4)'):tx('Jednakostranični △ (n = 3)','Једнакостранични △ (n = 3)');
    return `<svg class="g6-lab-svg" viewBox="0 0 640 228" role="img" aria-label="${tx('Opisana i upisana kružnica pravilnog mnogougla','Описана и уписана кружница правилног многоугла')}">
      <circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="#5528c9" stroke-width="2" stroke-dasharray="5 3"/>
      <circle cx="${cx}" cy="${cy}" r="${inRad.toFixed(1)}" fill="none" stroke="#059669" stroke-width="2"/>
      <polygon points="${polyStr}" fill="rgba(85,40,201,0.10)" stroke="currentColor" stroke-width="2.2"/>
      <line x1="${cx}" y1="${cy}" x2="${pts[0][0].toFixed(1)}" y2="${pts[0][1].toFixed(1)}" stroke="#5528c9" stroke-width="2.4"/>
      <line x1="${cx}" y1="${cy}" x2="${midX.toFixed(1)}" y2="${midY.toFixed(1)}" stroke="#059669" stroke-width="2.4"/>
      <circle cx="${cx}" cy="${cy}" r="3.5" fill="#e11d48"/>
      <rect x="318" y="20" width="298" height="188" rx="14" fill="rgba(5,150,105,0.09)" stroke="#059669" stroke-width="1.6"/>
      <text x="467" y="48" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">${name}</text>
      <text x="467" y="78" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor">a = ${aVal} cm   |   O = ${sides*aVal} cm</text>
      <text x="467" y="108" text-anchor="middle" font-size="14" font-weight="800" fill="#5528c9">${tx('Opisana','Описана')}: R = ${Rexact}</text>
      <text x="467" y="138" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">${tx('Upisana','Уписана')}: r = ${rExact}</text>
      <text x="467" y="168" text-anchor="middle" font-size="14.5" font-weight="800" fill="#e11d48">${tx('Površina','Површина')}: P = ${pExact}</text>
      <text x="467" y="194" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" opacity="0.8">R² = r² + (a/2)²   |   P = (O · r) / 2</text>
    </svg>`;
  }

  function paint(){
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija: Pravilni mnogougao','Интерактивна лабораторија: Правилни многоугао')}">
        <div class="wrap">
          <div class="g6-lab-card">
            <div class="g6-lab-head">
              <div>
                <p class="eyebrow">🧪 ${tx('INTERAKTIVNA LABORATORIJA · 7. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 7. РАЗРЕД')}</p>
                <h2>${tx('Generator pravilnih mnogouglova, kružnica i površine','Генератор правилних многоуглова, кружница и површине')}</h2>
              </div>
              <div class="g6-lab-tabs" role="tablist">
                <button type="button" role="tab" aria-selected="${mode==='poly'}" class="g6-lab-btn ${mode==='poly'?'active':''}" data-m7-mode="poly">${tx('Pravilni n-ugao','Правилни n-угао')}</button>
                <button type="button" role="tab" aria-selected="${mode==='circles'}" class="g6-lab-btn ${mode==='circles'?'active':''}" data-m7-mode="circles">${tx('Kružnice R, r i P','Кружнице R, r и P')}</button>
                <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-m7-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
              </div>
            </div>
            ${mode==='challenge'?`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q">${challenge.q}</p>
                <form class="g6-lab-ch-form" data-m7-form>
                  <input type="text" inputmode="decimal" data-m7-input placeholder="${tx('Upiši broj…','Упиши број…')}" autocomplete="off">
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-m7-next>↻ ${tx('Novi zadatak','Нови задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Niz tačnih pogodaka: ${streak}`,`Низ тачних погодака: ${streak}`)}</p>
              </div>
            `:mode==='poly'?`
              ${buildPolySvg(n)}
              <div class="g6-lab-tabs" style="margin-bottom:8px">
                <button type="button" class="g6-lab-btn ${diagView==='one'?'active':''}" data-m7-dv="one">${tx('Dijagonale iz 1 temena','Дијагонале из 1 темена')}</button>
                <button type="button" class="g6-lab-btn ${diagView==='all'?'active':''}" data-m7-dv="all">${tx('Sve dijagonale','Све дијагонале')}</button>
                <button type="button" class="g6-lab-btn ${diagView==='char'?'active':''}" data-m7-dv="char">${tx('Karakteristični △','Карактеристични △')}</button>
              </div>
              <div class="g6-lab-controls">
                <label><span>${tx('Broj stranica','Број страница')} <b>n = ${n}</b></span><input type="range" min="3" max="12" value="${n}" data-m7-n></label>
              </div>
              <div class="g6-lab-tabs" style="margin-top:8px">
                ${[3,4,5,6,8,10,12].map(k=>`<button type="button" class="g6-lab-btn ${n===k?'active':''}" data-m7-np="${k}">n = ${k}</button>`).join('')}
              </div>
              <p class="g6-lab-readout">${tx('Primetite: kako n raste, centralni ugao φ = 360°/n opada, a unutrašnji α = 180° − φ se približava 180°!','Приметите: како n расте, централни угао φ = 360°/n опада, а унутрашњи α = 180° − φ се приближава 180°!')}</p>
            `:`
              ${buildCirclesSvg(cN,sideA)}
              <div class="g6-lab-tabs" style="margin-bottom:8px">
                <button type="button" class="g6-lab-btn ${cN===3?'active':''}" data-m7-cn="3">${tx('Trougao (n = 3)','Троугао (n = 3)')}</button>
                <button type="button" class="g6-lab-btn ${cN===4?'active':''}" data-m7-cn="4">${tx('Kvadrat (n = 4)','Квадрат (n = 4)')}</button>
                <button type="button" class="g6-lab-btn ${cN===6?'active':''}" data-m7-cn="6">${tx('Šestougao (n = 6)','Шестоугао (n = 6)')}</button>
              </div>
              <div class="g6-lab-controls">
                <label><span>${tx('Stranica','Страница')} <b>a = ${sideA} cm</b></span><input type="range" min="2" max="12" value="${sideA}" data-m7-a></label>
              </div>
              <p class="g6-lab-readout">${tx('Pravilan šestougao je poseban: poluprečnik opisane kružnice jednak je stranici (R = a), a površina je 6 jednakostraničnih trouglova!','Правилан шестоугао је посебан: полупречник описане кружнице једнак је страници (R = a), а површина је 6 једнакостраничних троуглова!')}</p>
            `}
          </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-m7-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.m7Mode;paint()}));
    slot.querySelectorAll('[data-m7-dv]').forEach(btn=>btn.addEventListener('click',()=>{diagView=btn.dataset.m7Dv;paint()}));
    slot.querySelector('[data-m7-n]')?.addEventListener('input',e=>{n=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-m7-np]').forEach(btn=>btn.addEventListener('click',()=>{n=Number(btn.dataset.m7Np);paint()}));
    slot.querySelectorAll('[data-m7-cn]').forEach(btn=>btn.addEventListener('click',()=>{cN=Number(btn.dataset.m7Cn);paint()}));
    slot.querySelector('[data-m7-a]')?.addEventListener('input',e=>{sideA=Number(e.target.value);paint()});
    slot.querySelector('[data-m7-next]')?.addEventListener('click',()=>{nextPolyCh();paint()});
    slot.querySelector('[data-m7-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-m7-input]')?.value||'').trim().replace(',','.').replace('−','-');
      const val=Number(raw);
      if(!raw||!Number.isFinite(val)){
        chFeedback=tx('Unesi broj (npr. 135).','Унеси број (нпр. 135).');
      }else if(Math.abs(val-challenge.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! (Prethodni zadatak: ${fmtInt(challenge.ans)}) · Niz: ${streak} — Probaj sledeći!`,`✅ Тачно! (Претходни задатак: ${fmtInt(challenge.ans)}) · Низ: ${streak} — Пробај следећи!`);
        nextPolyCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri formulu za dijagonale, uglove ili površinu.','❌ Покушај поново! Провери формулу за дијагонале, углове или површину.');
      }
      paint();
    });
  }
  paint();
}

function mountPolynomialLab(lessonId,slot){
  if(!slot)return;
  let mode=(lessonId==='g7-razlika-kvadrata'||lessonId==='g7-rastavljanje-formule')?'diff':'sq';
  let a=6,b=3;
  let da=9,db=4;
  let streak=0,chFeedback='';
  const challenges=[
    {q:()=>tx('Izračunaj brojevnu vrednost izraza A(x) = 3x² − 2x + 1 za x = −2.','Израчунај бројевну вредност израза A(x) = 3x² − 2x + 1 за x = −2.'),ans:17},
    {q:()=>tx('Koji je stepen monoma −7x³y⁴z?','Који је степен монома −7x³y⁴z?'),ans:8},
    {q:()=>tx('Koji je koeficijent uz x u razvoju kvadrata binoma (x + 6)²?','Који је коефицијент уз x у развоју квадрата бинома (x + 6)²?'),ans:12},
    {q:()=>tx('Izračunaj pomoću razlike kvadrata: 25² − 15².','Израчунај помоћу разлике квадрата: 25² − 15².'),ans:400},
    {q:()=>tx('Izračunaj brzo: 51 · 49 = (50 + 1)(50 − 1).','Израчунај брзо: 51 · 49 = (50 + 1)(50 − 1).'),ans:2499},
    {q:()=>tx('Ako je a + b = 8 i ab = 15, izračunaj a² + b².','Ако је a + b = 8 и ab = 15, израчунај a² + b².'),ans:34},
    {q:()=>tx('Uprosti izraz (x + 4)² − (x − 4)² − 16x + 9. Koji broj dobijaš?','Упрости израз (x + 4)² − (x − 4)² − 16x + 9. Који број добијаш?'),ans:9},
    {q:()=>tx('Koliki je najveći broj koji može da se izvuče ispred zagrade iz 18x³ − 24x² + 30x?','Колики је највећи број који може да се извуче испред заграде из 18x³ − 24x² + 30x?'),ans:6}
  ];
  let chIdx=0;
  function nextAlgCh(keepFeedback=false){
    chIdx=(chIdx+1)%challenges.length;
    if(!keepFeedback)chFeedback='';
  }

  function buildSquareSvg(va,vb){
    const size=154,ox=28,oy=24;
    const ratio=Math.max(0.28,Math.min(0.72,va/(va+vb)));
    const wA=Math.round(size*ratio);
    const wB=size-wA;
    const sum=va+vb,sqSum=sum*sum,a2=va*va,ab=va*vb,b2=vb*vb,diffSq=(va-vb)*(va-vb);
    return `<svg class="g6-lab-svg" viewBox="0 0 420 220" role="img" aria-label="${tx('Geometrijski model kvadrata binoma','Геометријски модел квадрата бинома')}">
      <rect x="${ox}" y="${oy}" width="${wA}" height="${wA}" fill="rgba(85,40,201,0.18)" stroke="#5528c9" stroke-width="2"/>
      <text x="${ox+wA/2}" y="${oy+wA/2-4}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5528c9">a²</text>
      <text x="${ox+wA/2}" y="${oy+wA/2+13}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5528c9">${a2}</text>

      <rect x="${ox+wA}" y="${oy}" width="${wB}" height="${wA}" fill="rgba(5,150,105,0.18)" stroke="#059669" stroke-width="2"/>
      <text x="${ox+wA+wB/2}" y="${oy+wA/2-4}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#059669">ab</text>
      <text x="${ox+wA+wB/2}" y="${oy+wA/2+12}" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">${ab}</text>

      <rect x="${ox}" y="${oy+wA}" width="${wA}" height="${wB}" fill="rgba(5,150,105,0.18)" stroke="#059669" stroke-width="2"/>
      <text x="${ox+wA/2}" y="${oy+wA+wB/2-3}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#059669">ab</text>
      <text x="${ox+wA/2}" y="${oy+wA+wB/2+12}" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">${ab}</text>

      <rect x="${ox+wA}" y="${oy+wA}" width="${wB}" height="${wB}" fill="rgba(225,29,72,0.18)" stroke="#e11d48" stroke-width="2"/>
      <text x="${ox+wA+wB/2}" y="${oy+wA+wB/2-3}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#e11d48">b²</text>
      <text x="${ox+wA+wB/2}" y="${oy+wA+wB/2+12}" text-anchor="middle" font-size="11" font-weight="700" fill="#e11d48">${b2}</text>

      <text x="${ox+wA/2}" y="${oy+size+18}" text-anchor="middle" font-size="12" font-weight="800" fill="#5528c9">a = ${va}</text>
      <text x="${ox+wA+wB/2}" y="${oy+size+18}" text-anchor="middle" font-size="12" font-weight="800" fill="#e11d48">b = ${vb}</text>

      <rect x="204" y="20" width="200" height="162" rx="12" fill="rgba(85,40,201,0.08)" stroke="rgba(85,40,201,0.28)" stroke-width="1.5"/>
      <text x="304" y="44" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5528c9">(a + b)² = (${va} + ${vb})² = ${sqSum}</text>
      <text x="218" y="70" font-size="12" font-weight="700" fill="#5528c9">a² = ${va}² = ${a2}</text>
      <text x="218" y="92" font-size="12" font-weight="700" fill="#059669">2ab = 2·${va}·${vb} = ${2*ab}</text>
      <text x="218" y="114" font-size="12" font-weight="700" fill="#e11d48">b² = ${vb}² = ${b2}</text>
      <text x="218" y="140" font-size="12" font-weight="800" fill="var(--ink)">${a2} + ${2*ab} + ${b2} = ${sqSum}</text>
      <text x="218" y="166" font-size="11.5" font-weight="700" fill="#0d6e7a">(a − b)² = ${a2} − ${2*ab} + ${b2} = ${diffSq}</text>

      <text x="210" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e11d48">${tx(`Uočite: a² + b² = ${a2+b2}, a nedostaje 2ab = ${2*ab}!`,`Уочите: a² + b² = ${a2+b2}, а недостаје 2ab = ${2*ab}!`)}</text>
    </svg>`;
  }

  function buildDiffSvg(va,vb){
    const size=128,ox=26,oy=28;
    const cut=Math.max(30,Math.min(82,Math.round(size*(vb/va))));
    const a2=va*va,b2=vb*vb,diff=a2-b2,amB=va-vb,apB=va+vb;
    const rectW=166,rectH=Math.max(46,Math.min(110,Math.round(128*(amB/va))));
    const ry=oy+Math.round((size-rectH)/2);
    return `<svg class="g6-lab-svg" viewBox="0 0 420 220" role="img" aria-label="${tx('Geometrijski model razlike kvadrata','Геометријски модел разлике квадрата')}">
      <rect x="${ox}" y="${oy}" width="${size}" height="${size}" fill="rgba(85,40,201,0.16)" stroke="#5528c9" stroke-width="2"/>
      <rect x="${ox+size-cut}" y="${oy}" width="${cut}" height="${cut}" fill="var(--paper)" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="${ox+size-cut/2}" y="${oy+cut/2+4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#e11d48">−${b2}</text>
      <text x="${ox+(size-cut)/2+8}" y="${oy+size-22}" text-anchor="middle" font-size="13" font-weight="800" fill="#5528c9">a² − b² = ${diff}</text>
      <text x="${ox+size/2}" y="${oy+size+18}" text-anchor="middle" font-size="12" font-weight="800" fill="#5528c9">a = ${va}  |  b = ${vb}</text>

      <text x="184" y="${oy+size/2+6}" text-anchor="middle" font-size="22" font-weight="800" fill="#0d6e7a">=</text>

      <rect x="212" y="${ry}" width="${rectW}" height="${rectH}" fill="rgba(5,150,105,0.16)" stroke="#059669" stroke-width="2.2"/>
      <text x="${212+rectW/2}" y="${ry+rectH/2-4}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#059669">(a − b)(a + b)</text>
      <text x="${212+rectW/2}" y="${ry+rectH/2+14}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#059669">${amB} · ${apB} = ${diff}</text>
      <text x="${212+rectW/2}" y="${ry+rectH+18}" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">a + b = ${apB}</text>
      <text x="396" y="${ry+rectH/2+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#0d6e7a">${amB}</text>

      <text x="210" y="206" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--ink)">${va}²−${vb}² = ${a2}−${b2} = ${diff}  |  (${va}−${vb})(${va}+${vb}) = ${amB}·${apB} = ${diff}</text>
    </svg>`;
  }

  function paint(){
    if(db>=da)db=da-1;
    const ch=challenges[chIdx];
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija: Polinomi','Интерактивна лабораторија: Полиноми')}">
      <div class="wrap">
      <div class="g6-lab-card">
        <div class="g6-lab-head">
          <div>
            <p class="eyebrow">🧪 ${tx('INTERAKTIVNA LABORATORIJA · 7. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 7. РАЗРЕД')}</p>
            <h2>${tx('Polinomi: (a + b)² i razlika kvadrata a² − b²','Полиноми: (a + b)² и разлика квадрата a² − b²')}</h2>
          </div>
          <div class="g6-lab-tabs" role="tablist">
            <button type="button" role="tab" aria-selected="${mode==='sq'}" class="g6-lab-btn ${mode==='sq'?'active':''}" data-p7-mode="sq">${tx('Kvadrat binoma','Квадрат бинома')}</button>
            <button type="button" role="tab" aria-selected="${mode==='diff'}" class="g6-lab-btn ${mode==='diff'?'active':''}" data-p7-mode="diff">${tx('Razlika kvadrata','Разлика квадрата')}</button>
            <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-p7-mode="challenge">${tx('Mini-izazov','Мини-изазов')}</button>
          </div>
        </div>
        <div class="g6-lab-body">
          <div class="g6-lab-stage">
            ${mode==='challenge'?`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q">${ch.q()}</p>
                <form class="g6-lab-ch-form" data-p7-form>
                  <input type="text" inputmode="decimal" data-p7-input placeholder="${tx('Upiši broj…','Упиши број…')}" autocomplete="off">
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-p7-next>↻ ${tx('Novi zadatak','Нови задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Niz tačnih pogodaka: ${streak}`,`Низ тачних погодака: ${streak}`)}</p>
              </div>
            `:mode==='sq'?`
              ${buildSquareSvg(a,b)}
              <div class="g6-lab-controls">
                <label><span>${tx('Prvi član','Први члан')} <b>a = ${a}</b></span><input type="range" min="2" max="10" value="${a}" data-p7-a></label>
                <label><span>${tx('Drugi član','Други члан')} <b>b = ${b}</b></span><input type="range" min="1" max="6" value="${b}" data-p7-b></label>
              </div>
              <p class="g6-lab-readout">${tx('Pomeraj klizače a i b i prati kako je površina celog kvadrata (a + b)² uvek jednaka zbiru sva četiri dela: a² + ab + ab + b²!','Померај клизаче a и b и прати како је површина целог квадрата (a + b)² увек једнака збиру сва четири дела: a² + ab + ab + b²!')}</p>
            `:`
              ${buildDiffSvg(da,db)}
              <div class="g6-lab-controls">
                <label><span>${tx('Veći kvadrat','Већи квадрат')} <b>a = ${da}</b></span><input type="range" min="4" max="12" value="${da}" data-p7-da></label>
                <label><span>${tx('Isečeni ugao','Исечени угао')} <b>b = ${db}</b></span><input type="range" min="1" max="${da-1}" value="${db}" data-p7-db></label>
              </div>
              <div class="g6-lab-tabs" style="margin-top:8px">
                ${[[7,3],[9,4],[10,2],[12,5]].map(([pa,pb])=>`<button type="button" class="g6-lab-btn ${da===pa&&db===pb?'active':''}" data-p7-dp="${pa},${pb}">${pa}² − ${pb}²</button>`).join('')}
              </div>
              <p class="g6-lab-readout">${tx('Kad iz kvadrata a² isečeš ugao b², preostali L-oblik se uvek preklapa u pravougaonik stranica (a − b) i (a + b)!','Кад из квадрата a² исечеш угао b², преостали L-облик се увек преклапа у правоугаоник страница (a − b) и (a + b)!')}</p>
            `}
          </div>
        </div>
      </div>
      </div>
      </section>
    `;

    slot.querySelectorAll('[data-p7-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.p7Mode;paint()}));
    slot.querySelector('[data-p7-a]')?.addEventListener('input',e=>{a=Number(e.target.value);paint()});
    slot.querySelector('[data-p7-b]')?.addEventListener('input',e=>{b=Number(e.target.value);paint()});
    slot.querySelector('[data-p7-da]')?.addEventListener('input',e=>{da=Number(e.target.value);if(db>=da)db=da-1;paint()});
    slot.querySelector('[data-p7-db]')?.addEventListener('input',e=>{db=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-p7-dp]').forEach(btn=>btn.addEventListener('click',()=>{const [pa,pb]=btn.dataset.p7Dp.split(',').map(Number);da=pa;db=pb;paint()}));
    slot.querySelector('[data-p7-next]')?.addEventListener('click',()=>{nextAlgCh();paint()});
    slot.querySelector('[data-p7-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-p7-input]')?.value||'').trim().replace(',','.').replace('−','-');
      const val=Number(raw);
      if(!raw||!Number.isFinite(val)){
        chFeedback=tx('Unesi broj (npr. 400).','Унеси број (нпр. 400).');
      }else if(Math.abs(val-ch.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! (Prethodni zadatak: ${fmtInt(ch.ans)}) · Niz: ${streak} — Probaj sledeći!`,`✅ Тачно! (Претходни задатак: ${fmtInt(ch.ans)}) · Низ: ${streak} — Пробај следећи!`);
        nextAlgCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri znak, dvostruki proizvod 2ab ili formulu a² − b².','❌ Покушај поново! Провери знак, двоструки производ 2ab или формулу a² − b².');
      }
      paint();
    });
  }
  paint();
}

function mountCircleDataLab(lessonId,slot){
  if(!slot)return;
  let mode=(lessonId==='g7-prosek-medijana-mod'||lessonId==='g7-tabele-frekvencija')?'stats':'circle';
  let r=6,alpha=90;
  let vals=[3,4,4,5,4];
  let streak=0,chFeedback='';
  const challenges=[
    {q:()=>tx('Centralni ugao je α = 128°. Koliko stepeni iznosi odgovarajući periferijski ugao β?','Централни угао је α = 128°. Колико степени износи одговарајући периферијски угао β?'),ans:64},
    {q:()=>tx('Iz tačke M na rastojanju 13 cm od centra kružnice r = 5 cm povučena je tangenta MT. Koliko je |MT| (u cm)?','Из тачке M на растојању 13 cm од центра кружнице r = 5 cm повучена је тангента MT. Колико је |MT| (у cm)?'),ans:12},
    {q:()=>tx('Dužina luka kružnice poluprečnika r = 12 cm za α = 60° iznosi k · π cm. Koliki je broj k?','Дужина лука кружнице полупречника r = 12 cm за α = 60° износи k · π cm. Колики је број k?'),ans:4},
    {q:()=>tx('Površina kružnog prstena za R = 10 cm i r = 6 cm iznosi k · π cm². Koliki je broj k?','Површина кружног прстена за R = 10 cm и r = 6 cm износи k · π cm². Колики је број k?'),ans:64},
    {q:()=>tx('Površina kružnog isečka za r = 10 cm i α = 72° iznosi k · π cm². Koliki je broj k?','Површина кружног исечка за r = 10 cm и α = 72° износи k · π cm². Колики је број k?'),ans:20},
    {q:()=>tx('Za koji najmanji pozitivan ugao se pravilan petougao pri rotaciji poklapa sam sa sobom?','За који најмањи позитиван угао се правилан петоугао при ротацији поклапа сам са собом?'),ans:72},
    {q:()=>tx('Odredi medijanu niza podataka: 14, 5, 9, 20, 7.','Одреди медијану низа података: 14, 5, 9, 20, 7.'),ans:9},
    {q:()=>tx('U anketi od N = 20 učenika frekvencija je f = 7. Koliki je centralni ugao sektora (u stepenima)?','У анкети од N = 20 ученика фреквенција је f = 7. Колики је централни угао сектора (у степенима)?'),ans:126}
  ];
  let chIdx=0;
  function nextCdCh(keepFeedback=false){
    chIdx=(chIdx+1)%challenges.length;
    if(!keepFeedback)chFeedback='';
  }

  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=b;b=a%b;a=t}return a||1}
  function fmtPiFrac(num,den){
    const g=gcd(num,den);
    const n=num/g,d=den/g;
    if(d===1)return n===1?'π':`${n}π`;
    return `(${n}/${d})π`;
  }

  function buildCircleSvg(vr,va){
    const cx=108,cy=108,rad=72;
    const radAng=va*Math.PI/180;
    const x1=cx+rad,y1=cy;
    const x2=cx+rad*Math.cos(-radAng),y2=cy+rad*Math.sin(-radAng);
    const largeArc=va>180?1:0;
    const sectorD=`M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rad} ${rad} 0 ${largeArc} 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
    const arcD=`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rad} ${rad} 0 ${largeArc} 0 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    const lStr=fmtPiFrac(vr*va,180);
    const piStr=fmtPiFrac(vr*vr*va,360);
    const lDec=fmtDec((vr*Math.PI*va)/180,2);
    const pDec=fmtDec((vr*vr*Math.PI*va)/360,2);
    const beta=va/2;
    return `<svg class="g6-lab-svg" viewBox="0 0 420 220" role="img" aria-label="${tx('Interaktivni model kruga, luka i isečka','Интерактивни модел круга, лука и исечка')}">
      <circle cx="${cx}" cy="${cy}" r="${rad}" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="2"/>
      <path d="${sectorD}" fill="rgba(5,150,105,0.22)" stroke="#059669" stroke-width="2"/>
      <path d="${arcD}" fill="none" stroke="#e11d48" stroke-width="4.2"/>
      <circle cx="${cx}" cy="${cy}" r="3.5" fill="#5528c9"/>
      <text x="${cx}" y="${cy+rad+18}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5528c9">r = ${vr} cm  |  α = ${va}°</text>

      <rect x="200" y="16" width="206" height="176" rx="12" fill="rgba(85,40,201,0.07)" stroke="rgba(85,40,201,0.28)" stroke-width="1.5"/>
      <text x="303" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#5528c9">${tx('TAČNE VREDNOSTI (π)','ТАЧНЕ ВРЕДНОСТИ (π)')}</text>
      <text x="214" y="66" font-size="12" font-weight="700" fill="var(--ink)">O = 2rπ = ${2*vr}π cm</text>
      <text x="214" y="88" font-size="12" font-weight="700" fill="var(--ink)">P = r²π = ${vr*vr}π cm²</text>
      <text x="214" y="114" font-size="12" font-weight="800" fill="#e11d48">l = ${lStr} ≈ ${lDec} cm</text>
      <text x="214" y="138" font-size="12" font-weight="800" fill="#059669">Pᵢ = ${piStr} ≈ ${pDec} cm²</text>
      <text x="214" y="166" font-size="11.5" font-weight="700" fill="#0d6e7a">${tx('Periferijski ugao','Периферијски угао')}: β = ${fmtDec(beta,beta%1?1:0)}°</text>
    </svg>`;
  }

  function buildStatsSvg(arr){
    const sorted=[...arr].sort((x,y)=>x-y);
    const sum=arr.reduce((a,b)=>a+b,0);
    const mean=sum/arr.length;
    const med=sorted[2];
    const raspon=sorted[sorted.length-1]-sorted[0];
    const freq={};
    arr.forEach(x=>{freq[x]=(freq[x]||0)+1});
    const maxF=Math.max(...Object.values(freq));
    const modes=maxF>1?Object.keys(freq).filter(k=>freq[k]===maxF).join(', '):tx('nema','нема');
    const colors=['#5528c9','#0d6e7a','#059669','#e11d48','#d97706'];
    const bars=arr.map((v,i)=>{
      const h=Math.round((v/10)*122);
      const bx=30+i*34;
      const by=172-h;
      return `<rect x="${bx}" y="${by}" width="24" height="${h}" rx="4" fill="${colors[i]}"/><text x="${bx+12}" y="${by-5}" text-anchor="middle" font-size="11" font-weight="800" fill="${colors[i]}">${v}</text><text x="${bx+12}" y="188" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--muted)">x${'₁₂₃₄₅'[i]}</text>`;
    }).join('');
    return `<svg class="g6-lab-svg" viewBox="0 0 420 220" role="img" aria-label="${tx('Statistički stubičasti dijagram','Статистички стубичасти дијаграм')}">
      <line x1="22" y1="172" x2="202" y2="172" stroke="var(--ink)" stroke-width="1.8"/>
      <line x1="22" y1="36" x2="22" y2="172" stroke="var(--ink)" stroke-width="1.8"/>
      ${bars}
      <rect x="216" y="18" width="190" height="174" rx="12" fill="rgba(5,150,105,0.08)" stroke="rgba(5,150,105,0.32)" stroke-width="1.5"/>
      <text x="311" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">${tx('MERE PODATAKA (n = 5)','МЕРЕ ПОДАТАКА (n = 5)')}</text>
      <text x="228" y="68" font-size="11.5" font-weight="700" fill="var(--muted)">${tx('Uređeno','Уређено')}: ${sorted.join(', ')}</text>
      <text x="228" y="94" font-size="12.5" font-weight="800" fill="#0d6e7a">${tx('Prosek','Просек')} x̄ = ${fmtDec(mean,2)}</text>
      <text x="228" y="118" font-size="12.5" font-weight="800" fill="#059669">${tx('Medijana','Медијана')} Me = ${med}</text>
      <text x="228" y="142" font-size="12.5" font-weight="800" fill="#e11d48">${tx('Mod','Мод')} Mo = ${modes}</text>
      <text x="228" y="166" font-size="12" font-weight="700" fill="#5528c9">${tx('Raspon','Распон')} = ${raspon}</text>
      <text x="210" y="210" text-anchor="middle" font-size="10.8" font-weight="700" fill="#5528c9">${tx('Pomeri x₅ na 10: prosek skoči, medijana ostaje ista!','Помери x₅ на 10: просек скочи, медијана остаје иста!')}</text>
    </svg>`;
  }

  function paint(){
    const ch=challenges[chIdx];
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija: Krug i obrada podataka','Интерактивна лабораторија: Круг и обрада података')}">
      <div class="wrap">
      <div class="g6-lab-card">
        <div class="g6-lab-head">
          <div>
            <p class="eyebrow">🧪 ${tx('INTERAKTIVNA LABORATORIJA · 7. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 7. РАЗРЕД')}</p>
            <h2>${tx('Krug, luk, isečak i obrada podataka','Круг, лук, исечак и обрада података')}</h2>
          </div>
          <div class="g6-lab-tabs" role="tablist">
            <button type="button" role="tab" aria-selected="${mode==='circle'}" class="g6-lab-btn ${mode==='circle'?'active':''}" data-cd7-mode="circle">${tx('Krug i isečak','Круг и исечак')}</button>
            <button type="button" role="tab" aria-selected="${mode==='stats'}" class="g6-lab-btn ${mode==='stats'?'active':''}" data-cd7-mode="stats">${tx('Prosek, medijana, mod','Просек, медијана, мод')}</button>
            <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-cd7-mode="challenge">${tx('Mini-izazov','Мини-изазов')}</button>
          </div>
        </div>
        <div class="g6-lab-body">
          <div class="g6-lab-stage">
            ${mode==='challenge'?`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q">${ch.q()}</p>
                <form class="g6-lab-ch-form" data-cd7-form>
                  <input type="text" inputmode="decimal" data-cd7-input placeholder="${tx('Upiši broj…','Упиши број…')}" autocomplete="off">
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-cd7-next>↻ ${tx('Novi zadatak','Нови задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Niz tačnih pogodaka: ${streak}`,`Низ тачних погодака: ${streak}`)}</p>
              </div>
            `:mode==='circle'?`
              ${buildCircleSvg(r,alpha)}
              <div class="g6-lab-controls">
                <label><span>${tx('Poluprečnik','Полупречник')} <b>r = ${r} cm</b></span><input type="range" min="2" max="12" value="${r}" data-cd7-r></label>
                <label><span>${tx('Centralni ugao','Централни угао')} <b>α = ${alpha}°</b></span><input type="range" min="30" max="330" step="15" value="${alpha}" data-cd7-a></label>
              </div>
              <div class="g6-lab-tabs" style="margin-top:8px">
                ${[60,90,120,180,270].map(ang=>`<button type="button" class="g6-lab-btn ${alpha===ang?'active':''}" data-cd7-ap="${ang}">α = ${ang}°</button>`).join('')}
              </div>
              <p class="g6-lab-readout">${tx('Primetite vezu: Pᵢ = (l · r) / 2 važi za svaki ugao α, a za α = 180° periferijski ugao nad prečnikom je tačno 90°!','Приметите везу: Pᵢ = (l · r) / 2 важи за сваки угао α, а за α = 180° периферијски угао над пречником је тачно 90°!')}</p>
            `:`
              ${buildStatsSvg(vals)}
              <div class="g6-lab-controls">
                ${vals.map((v,i)=>`<label><span>x<sub>${i+1}</sub> = <b>${v}</b></span><input type="range" min="1" max="10" value="${v}" data-cd7-v="${i}"></label>`).join('')}
              </div>
              <div class="g6-lab-tabs" style="margin-top:8px">
                <button type="button" class="g6-lab-btn" data-cd7-sp="3,4,4,5,4">${tx('Ocene (3,4,4,5,4)','Оцене (3,4,4,5,4)')}</button>
                <button type="button" class="g6-lab-btn" data-cd7-sp="2,3,3,4,10">${tx('Sa ekstremom (10)','Са екстремом (10)')}</button>
                <button type="button" class="g6-lab-btn" data-cd7-sp="2,2,5,8,8">${tx('Dva moda (2 i 8)','Два мода (2 и 8)')}</button>
              </div>
            `}
          </div>
        </div>
      </div>
      </div>
      </section>
    `;

    slot.querySelectorAll('[data-cd7-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.cd7Mode;paint()}));
    slot.querySelector('[data-cd7-r]')?.addEventListener('input',e=>{r=Number(e.target.value);paint()});
    slot.querySelector('[data-cd7-a]')?.addEventListener('input',e=>{alpha=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-cd7-ap]').forEach(btn=>btn.addEventListener('click',()=>{alpha=Number(btn.dataset.cd7Ap);paint()}));
    slot.querySelectorAll('[data-cd7-v]').forEach(inp=>inp.addEventListener('input',e=>{vals[Number(inp.dataset.cd7V)]=Number(e.target.value);paint()}));
    slot.querySelectorAll('[data-cd7-sp]').forEach(btn=>btn.addEventListener('click',()=>{vals=btn.dataset.cd7Sp.split(',').map(Number);paint()}));
    slot.querySelector('[data-cd7-next]')?.addEventListener('click',()=>{nextCdCh();paint()});
    slot.querySelector('[data-cd7-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-cd7-input]')?.value||'').trim().replace(',','.').replace('−','-');
      const val=Number(raw);
      if(!raw||!Number.isFinite(val)){
        chFeedback=tx('Unesi broj (npr. 64).','Унеси број (нпр. 64).');
      }else if(Math.abs(val-ch.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! (Prethodni zadatak: ${fmtInt(ch.ans)}) · Niz: ${streak} — Probaj sledeći!`,`✅ Тачно! (Претходни задатак: ${fmtInt(ch.ans)}) · Низ: ${streak} — Пробај следећи!`);
        nextCdCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri formulu za krug, rotaciju ili statistiku.','❌ Покушај поново! Провери формулу за круг, ротацију или статистику.');
      }
      paint();
    });
  }
  paint();
}

const g7LabsApi={
  hasLab(id){return REAL_LAB_LESSONS.has(id)||PYTH_LAB_LESSONS.has(id)||POW_LAB_LESSONS.has(id)||POLY_LAB_LESSONS.has(id)||POLY_ALG_LAB_LESSONS.has(id)||CIRCLE_DATA_LAB_LESSONS.has(id)},
  mount(id,slot){
    if(REAL_LAB_LESSONS.has(id))mountRealRootLab(id,slot);
    else if(PYTH_LAB_LESSONS.has(id))mountPythagorasLab(id,slot);
    else if(POW_LAB_LESSONS.has(id))mountPowersLab(id,slot);
    else if(POLY_LAB_LESSONS.has(id))mountPolygonLab(id,slot);
    else if(POLY_ALG_LAB_LESSONS.has(id))mountPolynomialLab(id,slot);
    else if(CIRCLE_DATA_LAB_LESSONS.has(id))mountCircleDataLab(id,slot);
  }
};
if(window.MatematikONGrades?.registerGradeLabs)window.MatematikONGrades.registerGradeLabs(7,g7LabsApi);
else window.MatematikONGradeLabs=g7LabsApi;
})();
