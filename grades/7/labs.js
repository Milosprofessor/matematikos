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
      <text x="320" y="96" text-anchor="middle" font-size="27" font-weight="800" fill="currentColor">√${valN}  =  ${finalTxt}</text>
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
                <button type="button" class="g6-lab-btn ${mode==='estimate'?'active':''}" data-r7-mode="estimate">${tx('Brojevna prava √n','Бројевна права √n')}</button>
                <button type="button" class="g6-lab-btn ${mode==='simplify'?'active':''}" data-r7-mode="simplify">${tx('Izvlačenje ispred √','Извлачење испред √')}</button>
                <button type="button" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-r7-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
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
              <p class="g6-lab-readout"><strong>√${n} = ${simpText}</strong> &nbsp;|&nbsp; ${tx('Približno','Приближно')}: <strong>≈ ${fmtDec(r,3)}</strong> &nbsp;|&nbsp; ${ratText}<br>💡 ${factorDetail}</p>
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
        chFeedback=tx(`✅ Tačno! Odgovor je ${challenge.ans} · Niz: ${streak}`,`✅ Тачно! Одговор је ${challenge.ans} · Низ: ${streak}`);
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
      <text x="486" y="126" text-anchor="middle" font-size="16" font-weight="800" fill="#e11d48">c = √${c2} = ${cExact}</text>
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
      <circle cx="${px(bx)}" cy="${py(by)}" r="5.5" fill="#e11d48"/><text x="${px(bx)+7}" y="${py(by)+4}" font-size="12" font-weight="800" fill="#e11d48">B(${fmtInt(bx)},${fmtInt(by)})</text>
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
                <button type="button" class="g6-lab-btn ${mode==='tri'?'active':''}" data-p7-mode="tri">${tx('Pravougli trougao','Правоугли троугао')}</button>
                <button type="button" class="g6-lab-btn ${mode==='coords'?'active':''}" data-p7-mode="coords">${tx('Rastojanje d(A, B)','Растојање d(A, B)')}</button>
                <button type="button" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-p7-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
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
              <p class="g6-lab-readout"><strong>c = √(${a}² + ${b}²) = ${cExact}</strong> &nbsp;|&nbsp; ${tx('Površina','Површина')}: <strong>P = ${fmtDec((a*b)/2,1)}</strong> &nbsp;|&nbsp; ${tx('Obim','Обим')}: <strong>O ≈ ${fmtDec(a+b+Math.sqrt(c2),2)}</strong></p>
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
        chFeedback=tx(`✅ Tačno! Odgovor je ${challenge.ans} · Niz: ${streak}`,`✅ Тачно! Одговор је ${challenge.ans} · Низ: ${streak}`);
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
                <button type="button" class="g6-lab-btn ${mode==='rules'?'active':''}" data-s7-mode="rules">${tx('Pravila stepena','Правила степена')}</button>
                <button type="button" class="g6-lab-btn ${mode==='sci'?'active':''}" data-s7-mode="sci">${tx('Standardni zapis','Стандардни запис')}</button>
                <button type="button" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-s7-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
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
        chFeedback=tx(`✅ Tačno! Odgovor je ${fmtInt(challenge.ans)} · Niz: ${streak}`,`✅ Тачно! Одговор је ${fmtInt(challenge.ans)} · Низ: ${streak}`);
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

const g7LabsApi={
  hasLab(id){return REAL_LAB_LESSONS.has(id)||PYTH_LAB_LESSONS.has(id)||POW_LAB_LESSONS.has(id)},
  mount(id,slot){
    if(REAL_LAB_LESSONS.has(id))mountRealRootLab(id,slot);
    else if(PYTH_LAB_LESSONS.has(id))mountPythagorasLab(id,slot);
    else if(POW_LAB_LESSONS.has(id))mountPowersLab(id,slot);
  }
};
if(window.MatematikONGrades?.registerGradeLabs)window.MatematikONGrades.registerGradeLabs(7,g7LabsApi);
else window.MatematikONGradeLabs=g7LabsApi;
})();
