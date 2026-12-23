(function(){
function sc(){return window.getSiteScript&&window.getSiteScript()==='latn'?'latn':'cyrl'}
function tx(l,c){return sc()==='latn'?l:c}
function fmtDec(n,digits=2){
  const rounded=Math.round(n*Math.pow(10,digits))/Math.pow(10,digits);
  if(Math.abs(rounded-Math.round(rounded))<1e-9)return String(Math.round(rounded));
  return String(rounded).replace('.',',');
}
function fmtSqrt(n){
  const r=Math.round(Math.sqrt(n));
  if(r*r===n)return String(r);
  let out=1,rem=n;
  for(let f=2;f*f<=rem;f++){
    while(rem%(f*f)===0){out*=f;rem/=f*f}
  }
  return out===1?`√${rem}`:`${out}√${rem}`;
}

/* ==================== 1. LABORATORIJA: SLIČNOST, TALES I EUKLID (8. razred) ==================== */
const SIM_LAB_LESSONS=new Set([
  'g8-proporcionalnost-duzi',
  'g8-talesova-teorema',
  'g8-slicnost-trouglova',
  'g8-euklidove-teoreme',
  'g8-obim-povrsina-slicnih',
  'g8-primena-slicnosti'
]);

function mountSimilarityLab(lessonId,slot){
  if(!slot)return;
  let mode=lessonId==='g8-euklidove-teoreme'?'euclid':'sim';
  let k=2;
  let baseKey='345';
  const BASES={
    '345':{a:3,b:4,c:5,P:6,label:'3–4–5'},
    '6810':{a:6,b:8,c:10,P:24,label:'6–8–10'},
    '51213':{a:5,b:12,c:13,P:30,label:'5–12–13'}
  };
  let p=9,q=16;
  let streak=0,ch=null,chFeedback='';

  const POOL=[
    {q:tx('Dva trougla su slična sa k = 3, a površina manjeg je 15 cm². Kolika je površina većeg (u cm²)?','Два троугла су слична са k = 3, а површина мањег је 15 cm². Колика је површина већег (у cm²)?'),ans:135},
    {q:tx('U pravouglom trouglu odsečci na hipotenuzi su p = 4 cm i q = 9 cm. Kolika je visina h (u cm)?','У правоуглом троуглу одсечци на хипотенузи су p = 4 cm и q = 9 cm. Колика је висина h (у cm)?'),ans:6},
    {q:tx('Odsečci na hipotenuzi su p = 9 cm i q = 16 cm. Kolika je kateta a uz odsečak p (u cm)?','Одсечци на хипотенузи су p = 9 cm и q = 16 cm. Колика је катета a уз одсечак p (у cm)?'),ans:15},
    {q:tx('U △ABC je MN ∥ BC, |AM| = 4, |MB| = 6 i |MN| = 6. Koliko je |BC|?','У △ABC је MN ∥ BC, |AM| = 4, |MB| = 6 и |MN| = 6. Колико је |BC|?'),ans:15},
    {q:tx('Površine dva slična trougla su 16 cm² i 36 cm². Ako je obim većeg 45 cm, koliki je obim manjeg?','Површине два слична троугла су 16 cm² и 36 cm². Ако је обим већег 45 cm, колики је обим мањег?'),ans:30},
    {q:tx('Štap visok 2 m baca senku 3 m. Koliko je visoko drvo koje u isto vreme baca senku 18 m?','Штап висок 2 m баца сенку 3 m. Колико је високо дрво које у исто време баца сенку 18 m?'),ans:12},
    {q:tx('Izračunaj geometrijsku sredinu duži a = 3 cm i b = 12 cm.','Израчунај геометријску средину дужи a = 3 cm и b = 12 cm.'),ans:6},
    {q:tx('Površina △ABC je 64 cm². Kolika je površina trapeza ispod srednje linije MN (u cm²)?','Површина △ABC је 64 cm². Колика је површина трапеза испод средње линије MN (у cm²)?'),ans:48}
  ];

  function nextSimCh(keepFeedback=false){
    const prev=ch;
    let pick=POOL[Math.floor(Math.random()*POOL.length)];
    if(prev&&POOL.length>1&&pick.q===prev.q)pick=POOL[(POOL.indexOf(prev)+1)%POOL.length];
    ch=pick;
    if(!keepFeedback)chFeedback='';
  }
  nextSimCh();

  function buildSimSvg(){
    const bs=BASES[baseKey];
    const O=bs.a+bs.b+bs.c;
    const O1=O*k,P1=bs.P*k*k;
    const h1=46,w1=60;
    const scaleVis=Math.min(Math.max(k,0.5),3);
    const h2=Math.min(138,Math.round(h1*scaleVis*0.95));
    const w2=Math.min(180,Math.round(w1*scaleVis*0.95));
    const x1=42,yBase=192;
    const x2=174;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 228" role="img" aria-label="${tx('Interaktivni slični trouglovi','Интерактивни слични троуглови')}">
      <polygon points="${x1},${yBase} ${x1+w1},${yBase} ${x1},${yBase-h1}" fill="rgba(85,40,201,0.16)" stroke="#5528c9" stroke-width="2.4"/>
      <text x="${x1+w1/2}" y="${yBase+18}" text-anchor="middle" font-size="12" font-weight="800" fill="#5528c9">b = ${bs.b}</text>
      <text x="${x1-14}" y="${yBase-h1/2+4}" text-anchor="middle" font-size="12" font-weight="800" fill="#5528c9">a = ${bs.a}</text>
      <text x="${x1+w1/2+12}" y="${yBase-h1/2-6}" font-size="11.5" font-weight="800" fill="#5528c9">c = ${bs.c}</text>
      <text x="136" y="160" text-anchor="middle" font-size="22" font-weight="800" fill="#e11d48">∼</text>
      <polygon points="${x2},${yBase} ${x2+w2},${yBase} ${x2},${yBase-h2}" fill="rgba(13,110,122,0.16)" stroke="#0d6e7a" stroke-width="2.6"/>
      <text x="${x2+w2/2}" y="${yBase+18}" text-anchor="middle" font-size="12" font-weight="800" fill="#0d6e7a">b′ = ${fmtDec(bs.b*k)}</text>
      <text x="${x2-6}" y="${yBase-h2-8}" font-size="12" font-weight="800" fill="#0d6e7a">a′ = ${fmtDec(bs.a*k)} | c′ = ${fmtDec(bs.c*k)}</text>
      <rect x="380" y="18" width="242" height="192" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.6"/>
      <text x="501" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="#5528c9">k = ${fmtDec(k)}   |   k² = ${fmtDec(k*k,4)}</text>
      <text x="501" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">O = ${O}  →  O′ = ${fmtDec(O1)}</text>
      <text x="501" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#e11d48">P = ${bs.P}  →  P′ = ${fmtDec(P1,3)}</text>
      <text x="501" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#0d6e7a">O′ / O = ${fmtDec(k)}</text>
      <text x="501" y="168" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">P′ / P = ${fmtDec(k*k,4)}</text>
      <text x="501" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${tx('Obim × k, površina × k²!','Обим × k, површина × k²!')}</text>
    </svg>`;
  }

  function buildEuclidSvg(){
    const c=p+q;
    const hVal=Math.sqrt(p*q),aVal=Math.sqrt(c*p),bVal=Math.sqrt(c*q);
    const Pval=(c*hVal)/2;
    const xA=44,xB=344,yBase=188;
    const span=xB-xA;
    const xD=xA+span*(q/c);
    const rVis=span/2;
    const hVis=Math.min(126,Math.max(36,Math.sqrt(Math.max(1,(xD-xA)*(xB-xD)))));
    const yC=yBase-hVis;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 228" role="img" aria-label="${tx('Euklidove teoreme u pravouglom trouglu','Еуклидове теореме у правоуглом троуглу')}">
      <polygon points="${xA},${yBase} ${xB},${yBase} ${xD.toFixed(1)},${yC.toFixed(1)}" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="2.4"/>
      <line x1="${xD.toFixed(1)}" y1="${yC.toFixed(1)}" x2="${xD.toFixed(1)}" y2="${yBase}" stroke="#e11d48" stroke-width="2.6"/>
      <rect x="${xD.toFixed(1)}" y="${yBase-11}" width="11" height="11" fill="none" stroke="#e11d48" stroke-width="1.6"/>
      <text x="${xA-14}" y="${yBase+4}" text-anchor="end" font-size="12" font-weight="800" fill="#0d6e7a">A</text>
      <text x="${xB+8}" y="${yBase+4}" font-size="12" font-weight="800" fill="#0d6e7a">B</text>
      <text x="${xD.toFixed(1)}" y="${(yC-10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#5528c9">C (90°)</text>
      <text x="${Math.max(xA+18,(xA+xD)/2).toFixed(1)}" y="${yBase+18}" text-anchor="middle" font-size="12" font-weight="800" fill="#0d6e7a">q = ${q}</text>
      <text x="${Math.min(xB-18,(xD+xB)/2).toFixed(1)}" y="${yBase+18}" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">p = ${p}</text>
      <text x="${(xD+10).toFixed(1)}" y="${((yC+yBase)/2).toFixed(1)}" font-size="12.5" font-weight="800" fill="#e11d48">h</text>
      <rect x="372" y="18" width="250" height="192" rx="14" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="1.6"/>
      <text x="497" y="44" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5528c9">c = p + q = ${c}</text>
      <text x="497" y="74" text-anchor="middle" font-size="13.5" font-weight="800" fill="#e11d48">h = √(${p}·${q}) = ${fmtSqrt(p*q)}</text>
      <text x="497" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">a = √(${c}·${p}) = ${fmtSqrt(c*p)}</text>
      <text x="497" y="134" text-anchor="middle" font-size="13" font-weight="800" fill="#0d6e7a">b = √(${c}·${q}) = ${fmtSqrt(c*q)}</text>
      <text x="497" y="164" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">P = c·h/2 ${Math.abs(hVal-Math.round(hVal))<1e-9?'=':'≈'} ${fmtDec(Pval,2)}</text>
      <text x="497" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">a² + b² = ${c*p} + ${c*q} = ${c*c} = c² ✓</text>
    </svg>`;
  }

  function paint(){
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija — Sličnost i Euklid','Интерактивна лабораторија — Сличност и Еуклид')}">
        <div class="wrap">
        <div class="g6-lab-card">
          <div class="g6-lab-head">
            <div>
              <p class="eyebrow">🧪 ${tx('INTERAKTIVNA LABORATORIJA · 8. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 8. РАЗРЕД')}</p>
              <h2>${tx('Slični trouglovi, koeficijent k i Euklidove teoreme','Слични троуглови, коефицијент k и Еуклидове теореме')}</h2>
            </div>
            <div class="g6-lab-tabs" role="tablist">
              <button type="button" role="tab" aria-selected="${mode==='sim'}" class="g6-lab-btn ${mode==='sim'?'active':''}" data-s8-mode="sim">${tx('Sličnost (k i k²)','Сличност (k и k²)')}</button>
              <button type="button" role="tab" aria-selected="${mode==='euclid'}" class="g6-lab-btn ${mode==='euclid'?'active':''}" data-s8-mode="euclid">${tx('Euklidove teoreme','Еуклидове теореме')}</button>
              <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-s8-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
            </div>
          </div>
          <div class="g6-lab-body">
            ${mode==='sim'?`
              ${buildSimSvg()}
              <div class="g6-lab-controls">
                <label class="g6-lab-slider">
                  <span>${tx('Koeficijent sličnosti k','Коефицијент сличности k')}: <b>${fmtDec(k)}</b></span>
                  <input type="range" min="0.5" max="3" step="0.25" value="${k}" data-s8-k>
                </label>
                <div class="g6-lab-tabs" style="margin-top:8px">
                  ${[0.5,1,1.5,2,2.5,3].map(val=>`<button type="button" class="g6-lab-btn ${Math.abs(k-val)<1e-6?'active':''}" data-s8-kp="${val}">k = ${fmtDec(val)}</button>`).join('')}
                </div>
                <div class="g6-lab-tabs" style="margin-top:6px">
                  ${Object.entries(BASES).map(([bk,bv])=>`<button type="button" class="g6-lab-btn ${baseKey===bk?'active':''}" data-s8-base="${bk}">△ ${bv.label}</button>`).join('')}
                </div>
              </div>
              <p class="g6-lab-readout">${tx('Prati kako obim raste k puta, dok površina raste čak k² puta (za k = 2 površina je 4× veća, a za k = 3 čak 9× veća)!','Прати како обим расте k пута, док површина расте чак k² пута (за k = 2 површина је 4× већа, а за k = 3 чак 9× већа)!')}</p>
            `:mode==='euclid'?`
              ${buildEuclidSvg()}
              <div class="g6-lab-controls">
                <label class="g6-lab-slider">
                  <span>${tx('Projekcija p','Пројекција p')}: <b>${p}</b></span>
                  <input type="range" min="1" max="16" step="1" value="${p}" data-s8-p>
                </label>
                <label class="g6-lab-slider">
                  <span>${tx('Projekcija q','Пројекција q')}: <b>${q}</b></span>
                  <input type="range" min="1" max="16" step="1" value="${q}" data-s8-q>
                </label>
                <div class="g6-lab-tabs" style="margin-top:8px">
                  ${[[4,9,'(4, 9) ⇒ h=6'],[9,16,'(9, 16) ⇒ 15–20–25'],[2,8,'(2, 8) ⇒ h=4'],[3,12,'(3, 12) ⇒ h=6'],[4,16,'(4, 16) ⇒ h=8']].map(([pp,qq,lbl])=>`<button type="button" class="g6-lab-btn ${p===pp&&q===qq?'active':''}" data-s8-ep="${pp},${qq}">${lbl}</button>`).join('')}
                </div>
              </div>
              <p class="g6-lab-readout">${tx('Za svaki par (p, q) važe sve tri Euklidove teoreme i Pitagorina provera a² + b² = c²!','За сваки пар (p, q) важе све три Еуклидове теореме и Питагорина провера a² + b² = c²!')}</p>
            `:`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q"><strong>${tx('Zadatak:','Задатак:')}</strong> ${ch.q}</p>
                <form class="g6-lab-ch-form" data-s8-form>
                  <input type="text" class="g6-lab-input" inputmode="decimal" autocomplete="off" placeholder="${tx('Unesi broj (npr. 15)','Унеси број (нпр. 15)')}" data-s8-input>
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-s8-next>↻ ${tx('Sledeći zadatak','Следећи задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Tačan niz pogodaka: ${streak}`,`Тачан низ погодака: ${streak}`)}</p>
              </div>
            `}
          </div>
        </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-s8-mode]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.s8Mode;paint()}));
    slot.querySelector('[data-s8-k]')?.addEventListener('input',e=>{k=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-s8-kp]').forEach(b=>b.addEventListener('click',()=>{k=Number(b.dataset.s8Kp);paint()}));
    slot.querySelectorAll('[data-s8-base]').forEach(b=>b.addEventListener('click',()=>{baseKey=b.dataset.s8Base;paint()}));
    slot.querySelector('[data-s8-p]')?.addEventListener('input',e=>{p=Number(e.target.value);paint()});
    slot.querySelector('[data-s8-q]')?.addEventListener('input',e=>{q=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-s8-ep]').forEach(b=>b.addEventListener('click',()=>{const [pp,qq]=b.dataset.s8Ep.split(',').map(Number);p=pp;q=qq;paint()}));
    slot.querySelector('[data-s8-next]')?.addEventListener('click',()=>{nextSimCh();paint()});
    slot.querySelector('[data-s8-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-s8-input]')?.value||'').trim().replace(',','.').replace('−','-');
      const val=Number(raw);
      if(!raw||!Number.isFinite(val)){
        chFeedback=tx('Unesi broj (npr. 15).','Унеси број (нпр. 15).');
      }else if(Math.abs(val-ch.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! (Prethodni zadatak: ${fmtDec(ch.ans)}) · Niz: ${streak} — Probaj sledeći!`,`✅ Тачно! (Претходни задатак: ${fmtDec(ch.ans)}) · Низ: ${streak} — Пробај следећи!`);
        nextSimCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri da li ide k ili k² i da li si uzeo celu stranicu |AB|.','❌ Покушај поново! Провери да ли иде k или k² и да ли си узео целу страницу |AB|.');
      }
      paint();
    });
  }
  paint();
}

/* ==================== 2. LABORATORIJA: LINEARNA FUNKCIJA y = kx + n I NEJEDNAČINE ==================== */
const LIN_LAB_LESSONS=new Set([
  'g8-linearne-jednacine',
  'g8-linearne-nejednacine',
  'g8-tekstualni-zadaci-jednacine',
  'g8-pojam-funkcije',
  'g8-linearna-funkcija',
  'g8-grafik-nula-znak',
  'g8-tok-paralelne-prave',
  'g8-primena-linearne-funkcije',
  'g8-priprema-pismeni-1'
]);

function mountLinearFuncLab(lessonId,slot){
  if(!slot)return;
  let mode=(lessonId==='g8-linearne-nejednacine'||lessonId==='g8-linearne-jednacine')?'ineq':'graph';
  let k=2,n=-4;
  let a=-2,b=6,op='>=';
  let streak=0,ch=null,chFeedback='';
  const fmtS=v=>v<0?`−${fmtDec(Math.abs(v))}`:fmtDec(v);

  const POOL=[
    {q:tx('Izračunaj nulu x₀ funkcije y = 2x − 6.','Израчунај нулу x₀ функције y = 2x − 6.'),ans:3},
    {q:tx('Izračunaj površinu trougla koji grafik y = −2x + 8 gradi sa osama.','Израчунај површину троугла који график y = −2x + 8 гради са осама.'),ans:16},
    {q:tx('Reši jednačinu: 5x − 9 = 2x + 6.','Реши једначину: 5x − 9 = 2x + 6.'),ans:5},
    {q:tx('Odredi koeficijent pravca k prave kroz A(1, 2) i B(3, 8).','Одреди коефицијент правца k праве кроз A(1, 2) и B(3, 8).'),ans:3},
    {q:tx('Za funkciju f(x) = 3x − 5 izračunaj f(4).','За функцију f(x) = 3x − 5 израчунај f(4).'),ans:7},
    {q:tx('Odredi najveći ceo broj x za koji važi 4 − 3x ≥ 19.','Одреди највећи цео број x за који важи 4 − 3x ≥ 19.'),ans:-5},
    {q:tx('Rezervoar od 120 l prazni se 15 l/min. Posle koliko minuta je prazan?','Резервоар од 120 l празни се 15 l/min. После колико минута је празан?'),ans:8},
    {q:tx('Odredi parametar m tako da y = (m + 1)x − 3 bude paralelna y = 2x + 5.','Одреди параметар m тако да y = (m + 1)x − 3 буде паралелна y = 2x + 5.'),ans:1}
  ];

  function nextLinCh(keepFeedback=false){
    const prev=ch;
    let pick=POOL[Math.floor(Math.random()*POOL.length)];
    if(prev&&POOL.length>1&&pick.q===prev.q)pick=POOL[(POOL.indexOf(prev)+1)%POOL.length];
    ch=pick;
    if(!keepFeedback)chFeedback='';
  }
  nextLinCh();

  function eqLabel(kv,nv){
    if(kv===0)return `y = ${fmtS(nv)}`;
    const kPart=kv===1?'x':kv===-1?'−x':`${fmtS(kv)}x`;
    if(nv===0)return `y = ${kPart}`;
    return `y = ${kPart} ${nv>0?'+ '+fmtDec(nv):'− '+fmtDec(Math.abs(nv))}`;
  }

  function buildGraphSvg(){
    const ox=175,oy=114,unit=16;
    const toX=x=>ox+x*unit;
    const toY=y=>oy-y*unit;
    let grid='';
    for(let i=-6;i<=6;i++){
      grid+=`<line x1="${toX(i)}" y1="${toY(6)}" x2="${toX(i)}" y2="${toY(-6)}" stroke="currentColor" stroke-width="0.6" opacity="0.16"/>`;
      grid+=`<line x1="${toX(-6)}" y1="${toY(i)}" x2="${toX(6)}" y2="${toY(i)}" stroke="currentColor" stroke-width="0.6" opacity="0.16"/>`;
    }
    const x1=-6,x2=6;
    const y1=k*x1+n,y2=k*x2+n;
    const hasZero=Math.abs(k)>1e-9;
    const x0=hasZero?(-n/k):null;
    const triArea=(hasZero&&Math.abs(n)>1e-9)?(Math.abs(x0)*Math.abs(n))/2:0;
    const triPoly=(hasZero&&Math.abs(n)>1e-9&&Math.abs(x0)<=6.2&&Math.abs(n)<=6.2)
      ? `<polygon points="${ox},${oy} ${toX(x0).toFixed(1)},${oy} ${ox},${toY(n).toFixed(1)}" fill="rgba(13,110,122,0.22)" stroke="none"/>`
      : '';
    const tokTxt=k>0?tx('Rastuća ↗ (k > 0)','Растућа ↗ (k > 0)'):k<0?tx('Opadajuća ↘ (k < 0)','Опадајућа ↘ (k < 0)'):tx('Konstantna → (k = 0)','Константна → (k = 0)');
    const tokCol=k>0?'#059669':k<0?'#e11d48':'#0d6e7a';
    const signTxt=!hasZero
      ? (n>0?tx('y > 0 (svaki x)','y > 0 (сваки x)'):n<0?tx('y < 0 (svaki x)','y < 0 (сваки x)'):tx('y = 0 (svaki x)','y = 0 (сваки x)'))
      : (k>0?`y > 0 ${tx('za','за')} x > ${fmtS(x0)}`:`y > 0 ${tx('za','за')} x < ${fmtS(x0)}`);
    const x0Exact=!hasZero||Math.abs(x0*100-Math.round(x0*100))<1e-9;
    const areaExact=Math.abs(triArea*100-Math.round(triArea*100))<1e-9;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 228" role="img" aria-label="${tx('Interaktivni grafik linearne funkcije','Интерактивни график линеарне функције')}">
      <defs><clipPath id="lin8-clip"><rect x="${toX(-6)}" y="${toY(6)}" width="${12*unit}" height="${12*unit}"/></clipPath></defs>
      ${grid}
      <line x1="${toX(-6.3)}" y1="${oy}" x2="${toX(6.3)}" y2="${oy}" stroke="currentColor" stroke-width="1.6" opacity="0.65"/>
      <line x1="${ox}" y1="${toY(6.3)}" x2="${ox}" y2="${toY(-6.3)}" stroke="currentColor" stroke-width="1.6" opacity="0.65"/>
      <text x="${toX(6.1)}" y="${oy-5}" font-size="11" font-weight="800" fill="currentColor">x</text>
      <text x="${ox+7}" y="${toY(5.6)}" font-size="11" font-weight="800" fill="currentColor">y</text>
      <g clip-path="url(#lin8-clip)">
        ${triPoly}
        <line x1="${toX(x1).toFixed(1)}" y1="${toY(y1).toFixed(1)}" x2="${toX(x2).toFixed(1)}" y2="${toY(y2).toFixed(1)}" stroke="#5528c9" stroke-width="2.8"/>
      </g>
      <circle cx="${ox}" cy="${toY(n).toFixed(1)}" r="4.5" fill="#0d6e7a"/>
      ${hasZero&&Math.abs(x0)<=6?`<circle cx="${toX(x0).toFixed(1)}" cy="${oy}" r="4.5" fill="#e11d48"/>`:''}
      <rect x="318" y="16" width="304" height="196" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.6"/>
      <text x="470" y="44" text-anchor="middle" font-size="15.5" font-weight="800" fill="#5528c9">${eqLabel(k,n)}</text>
      <text x="470" y="72" text-anchor="middle" font-size="12.5" font-weight="800" fill="${tokCol}">${tokTxt.replace(/>/g,'&gt;').replace(/</g,'&lt;')}</text>
      <text x="470" y="100" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0d6e7a">Oy: (0, ${fmtS(n)})   |   Ox: ${hasZero?`(${x0Exact?'':'≈'}${fmtS(x0)}, 0)`:'—'}</text>
      <text x="470" y="128" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">${tx('Nula','Нула')}: ${hasZero?`x₀ ${x0Exact?'=':'≈'} ${fmtS(x0)}`:tx('nema (k = 0)','нема (k = 0)')}</text>
      <text x="470" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">${signTxt.replace(/>/g,'&gt;').replace(/</g,'&lt;')}</text>
      <text x="470" y="186" text-anchor="middle" font-size="13" font-weight="800" fill="#e11d48">${tx('Trougao sa osama','Троугао са осама')}: P ${areaExact?'=':'≈'} ${fmtDec(triArea,2)}</text>
    </svg>`;
  }

  function buildIneqSvg(){
    const flip=a<0;
    const flippedOp=flip?({'>':'<','>=':'<=','<':'>','<=':'>='}[op]):op;
    const bound=b/a;
    const isRight=flippedOp==='>'||flippedOp==='>=';
    const isClosed=flippedOp==='>='||flippedOp==='<=';
    const symMap={'>':'>','>=':'≥','<':'<','<=':'≤'};
    const origSym=symMap[op], resSym=symMap[flippedOp];
    const intervalStr=isRight
      ? `${isClosed?'[':'('}${fmtS(bound)}, +∞)`
      : `(−∞, ${fmtS(bound)}${isClosed?']':')'}`;
    const bx=Math.max(54,Math.min(586,320+bound*24));
    const shadeX1=isRight?bx:44;
    const shadeX2=isRight?596:bx;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 216" role="img" aria-label="${tx('Brojevna prava i interval nejednačine','Бројевна права и интервал неједначине')}">
      <text x="320" y="34" text-anchor="middle" font-size="16" font-weight="800" fill="#5528c9">${fmtS(a)} · x ${origSym.replace('>','&gt;').replace('<','&lt;')} ${fmtS(b)}   ⇒   x ${resSym.replace('>','&gt;').replace('<','&lt;')} ${fmtS(bound)}</text>
      <text x="320" y="60" text-anchor="middle" font-size="13" font-weight="800" fill="${flip?'#e11d48':'#059669'}">${flip?tx('⚠️ Deljenje NEGATIVNIM brojem OKRENULO je znak nejednakosti!','⚠️ Дељење НЕГАТИВНИМ бројем ОКРЕНУЛО је знак неједнакости!'):tx('✓ Deljenje pozitivnim brojem — znak ostaje ISTI!','✓ Дељење позитивним бројем — знак остаје ИСТИ!')}</text>
      <line x1="44" y1="124" x2="596" y2="124" stroke="currentColor" stroke-width="2.2" opacity="0.7"/>
      <line x1="${shadeX1.toFixed(1)}" y1="124" x2="${shadeX2.toFixed(1)}" y2="124" stroke="${flip?'#e11d48':'#059669'}" stroke-width="7" opacity="0.75"/>
      <circle cx="${bx.toFixed(1)}" cy="124" r="7" fill="${isClosed?(flip?'#e11d48':'#059669'):'var(--paper,#faf9fe)'}" stroke="${flip?'#e11d48':'#059669'}" stroke-width="3"/>
      <text x="${bx.toFixed(1)}" y="154" text-anchor="middle" font-size="13.5" font-weight="800" fill="${flip?'#e11d48':'#059669'}">${fmtS(bound)}</text>
      <text x="320" y="192" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">${tx('Interval rešenja','Интервал решења')}:  x ∈ ${intervalStr}</text>
    </svg>`;
  }

  function paint(){
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija — Linearna funkcija i nejednačine','Интерактивна лабораторија — Линеарна функција и неједначине')}">
        <div class="wrap">
        <div class="g6-lab-card">
          <div class="g6-lab-head">
            <div>
              <p class="eyebrow">🧪 ${tx('INTERAKTIVNA LABORATORIJA · 8. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 8. РАЗРЕД')}</p>
              <h2>${tx('Grafik funkcije y = kx + n, nula, znak i intervali','График функције y = kx + n, нула, знак и интервали')}</h2>
            </div>
            <div class="g6-lab-tabs" role="tablist">
              <button type="button" role="tab" aria-selected="${mode==='graph'}" class="g6-lab-btn ${mode==='graph'?'active':''}" data-l8-mode="graph">${tx('Grafik y = kx + n','График y = kx + n')}</button>
              <button type="button" role="tab" aria-selected="${mode==='ineq'}" class="g6-lab-btn ${mode==='ineq'?'active':''}" data-l8-mode="ineq">${tx('Nejednačine i intervali','Неједначине и интервали')}</button>
              <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-l8-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
            </div>
          </div>
          <div class="g6-lab-body">
            ${mode==='graph'?`
              ${buildGraphSvg()}
              <div class="g6-lab-controls">
                <label class="g6-lab-slider">
                  <span>${tx('Nagib k','Нагиб k')}: <b>${fmtS(k)}</b></span>
                  <input type="range" min="-3" max="3" step="0.5" value="${k}" data-l8-k>
                </label>
                <label class="g6-lab-slider">
                  <span>${tx('Odsečak n','Одсечак n')}: <b>${fmtS(n)}</b></span>
                  <input type="range" min="-5" max="5" step="1" value="${n}" data-l8-n>
                </label>
                <div class="g6-lab-tabs" style="margin-top:8px">
                  ${[[2,-4,'y = 2x − 4'],[-2,4,'y = −2x + 4'],[1,3,'y = x + 3'],[-1,-2,'y = −x − 2'],[0,3,'y = 3']].map(([pk,pn,lbl])=>`<button type="button" class="g6-lab-btn ${k===pk&&n===pn?'active':''}" data-l8-gp="${pk},${pn}">${lbl}</button>`).join('')}
                </div>
              </div>
              <p class="g6-lab-readout">${tx('Pomeraj k i n: k menja nagib (rast/pad), a n pomera pravu gore-dole i menja površinu trougla P = |x₀|·|n|/2!','Померај k и n: k мења нагиб (раст/пад), а n помера праву горе-доле и мења површину троугла P = |x₀|·|n|/2!')}</p>
            `:mode==='ineq'?`
              ${buildIneqSvg()}
              <div class="g6-lab-controls">
                <div class="g6-lab-tabs">
                  ${[-3,-2,-1,1,2,3].map(val=>`<button type="button" class="g6-lab-btn ${a===val?'active':''}" data-l8-a="${val}">a = ${fmtS(val)}</button>`).join('')}
                </div>
                <div class="g6-lab-tabs" style="margin-top:6px">
                  ${[['>','>'],['>=','≥'],['<','<'],['<=','≤']].map(([code,sym])=>`<button type="button" class="g6-lab-btn ${op===code?'active':''}" data-l8-op="${code}">${sym}</button>`).join('')}
                  ${[-6,0,6,12].map(val=>`<button type="button" class="g6-lab-btn ${b===val?'active':''}" data-l8-b="${val}">b = ${fmtS(val)}</button>`).join('')}
                </div>
              </div>
              <p class="g6-lab-readout">${tx('Isprobaj negativno a (npr. a = −2) i posmatraj kako se strelica i zagrada intervala odmah okreću!','Испробај негативно a (нпр. a = −2) и посматрај како се стрелица и заграда интервала одмах окрећу!')}</p>
            `:`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q"><strong>${tx('Zadatak:','Задатак:')}</strong> ${ch.q}</p>
                <form class="g6-lab-ch-form" data-l8-form>
                  <input type="text" class="g6-lab-input" inputmode="decimal" autocomplete="off" placeholder="${tx('Unesi broj (npr. 3)','Унеси број (нпр. 3)')}" data-l8-input>
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-l8-next>↻ ${tx('Sledeći zadatak','Следећи задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Tačan niz pogodaka: ${streak}`,`Тачан низ погодака: ${streak}`)}</p>
              </div>
            `}
          </div>
        </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-l8-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.l8Mode;paint()}));
    slot.querySelector('[data-l8-k]')?.addEventListener('input',e=>{k=Number(e.target.value);paint()});
    slot.querySelector('[data-l8-n]')?.addEventListener('input',e=>{n=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-l8-gp]').forEach(btn=>btn.addEventListener('click',()=>{const [pk,pn]=btn.dataset.l8Gp.split(',').map(Number);k=pk;n=pn;paint()}));
    slot.querySelectorAll('[data-l8-a]').forEach(btn=>btn.addEventListener('click',()=>{a=Number(btn.dataset.l8A);paint()}));
    slot.querySelectorAll('[data-l8-b]').forEach(btn=>btn.addEventListener('click',()=>{b=Number(btn.dataset.l8B);paint()}));
    slot.querySelectorAll('[data-l8-op]').forEach(btn=>btn.addEventListener('click',()=>{op=btn.dataset.l8Op;paint()}));
    slot.querySelector('[data-l8-next]')?.addEventListener('click',()=>{nextLinCh();paint()});
    slot.querySelector('[data-l8-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-l8-input]')?.value||'').trim().replace(',','.').replace('−','-');
      const val=Number(raw);
      if(!raw||!Number.isFinite(val)){
        chFeedback=tx('Unesi broj (npr. 3 ili -5).','Унеси број (нпр. 3 или -5).');
      }else if(Math.abs(val-ch.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! (Prethodni zadatak: ${fmtS(ch.ans)}) · Niz: ${streak} — Probaj sledeći!`,`✅ Тачно! (Претходни задатак: ${fmtS(ch.ans)}) · Низ: ${streak} — Пробај следећи!`);
        nextLinCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri znak k, formulu x₀ = −n/k i obrtanje znaka kod nejednačina.','❌ Покушај поново! Провери знак k, формулу x₀ = −n/k и обртање знака код неједначина.');
      }
      paint();
    });
  }
  paint();
}

/* ==================== 3. LABORATORIJA: SISTEMI LINEARNIH JEDNAČINA (PRESEK 2 PRAVE) ==================== */
const SYS_LAB_LESSONS=new Set([
  'g8-jednacina-dve-nepoznate',
  'g8-metoda-zamene',
  'g8-metoda-suprotnih',
  'g8-slozeni-sistemi',
  'g8-diskusija-sistema',
  'g8-primena-sistema',
  'g8-priprema-pismeni-2'
]);

function mountSystemsLab(lessonId,slot){
  if(!slot)return;
  let mode=(lessonId==='g8-metoda-zamene'||lessonId==='g8-metoda-suprotnih'||lessonId==='g8-slozeni-sistemi')?'steps':'intersect';
  let k1=1,n1=-1,k2=-1,n2=5;
  let stepIdx=0;
  let streak=0,ch=null,chFeedback='';
  const fmtS=v=>v<0?`−${fmtDec(Math.abs(v))}`:fmtDec(v);
  const eqLabel=(kv,nv)=>{
    if(kv===0)return `y = ${fmtS(nv)}`;
    const kp=kv===1?'x':kv===-1?'−x':`${fmtS(kv)}x`;
    if(nv===0)return `y = ${kp}`;
    return `y = ${kp} ${nv>0?'+ '+fmtDec(nv):'− '+fmtDec(Math.abs(nv))}`;
  };

  const STEP_DEMOS=[
    {
      title:tx('Zamena (koef. 1)','Замена (коеф. 1)'),
      eq1:'x − 2y = 1', eq2:'3x + 4y = 13',
      method:tx('Metoda zamene','Метода замене'),
      lines:[
        tx('Iz prve izrazimo x: x = 2y + 1','Из прве изразимо x: x = 2y + 1'),
        tx('Zamenimo u drugu: 3(2y + 1) + 4y = 13 ⇒ 10y = 10 ⇒ y = 1','Заменимо у другу: 3(2y + 1) + 4y = 13 ⇒ 10y = 10 ⇒ y = 1'),
        tx('Vratimo: x = 2·1 + 1 = 3 ⇒ Rešenje (3, 1) ✓','Вратимо: x = 2·1 + 1 = 3 ⇒ Решење (3, 1) ✓')
      ]
    },
    {
      title:tx('Suprotni (+2y, −2y)','Супротни (+2y, −2y)'),
      eq1:'3x + 2y = 13', eq2:'5x − 2y = 11',
      method:tx('Metoda suprotnih koeficijenata','Метода супротних коефицијената'),
      lines:[
        tx('Sabiramo direktno (+2y − 2y = 0): 8x = 24 ⇒ x = 3','Сабирамо директно (+2y − 2y = 0): 8x = 24 ⇒ x = 3'),
        tx('Vratimo u prvu: 3·3 + 2y = 13 ⇒ 2y = 4 ⇒ y = 2','Вратимо у прву: 3·3 + 2y = 13 ⇒ 2y = 4 ⇒ y = 2'),
        tx('Provera: 5·3 − 2·2 = 11 ✓ ⇒ Rešenje (3, 2)','Провера: 5·3 − 2·2 = 11 ✓ ⇒ Решење (3, 2)')
      ]
    },
    {
      title:tx('Razlomci (×NZS)','Разломци (×НЗС)'),
      eq1:'x/2 + y/3 = 5', eq2:'x/4 − y/6 = 1/2',
      method:tx('Oslobađanje od razlomaka','Ослобађање од разломака'),
      lines:[
        tx('I (·6) ⇒ 3x + 2y = 30;   II (·12) ⇒ 3x − 2y = 6','I (·6) ⇒ 3x + 2y = 30;   II (·12) ⇒ 3x − 2y = 6'),
        tx('Sabiranjem: 6x = 36 ⇒ x = 6;   18 + 2y = 30 ⇒ y = 6','Сабирањем: 6x = 36 ⇒ x = 6;   18 + 2y = 30 ⇒ y = 6'),
        tx('Provera: 6/2 + 6/3 = 5 ✓  i  6/4 − 6/6 = 0,5 ✓','Провера: 6/2 + 6/3 = 5 ✓  и  6/4 − 6/6 = 0,5 ✓')
      ]
    },
    {
      title:tx('Diskusija (∅)','Дискусија (∅)'),
      eq1:'2x + 3y = 5', eq2:'4x + 6y = 7',
      method:tx('Diskusija koeficijenata','Дискусија коефицијената'),
      lines:[
        tx('Uporedimo: a₁/a₂ = 2/4 = 1/2  i  b₁/b₂ = 3/6 = 1/2','Упоредимо: a₁/a₂ = 2/4 = 1/2  и  b₁/b₂ = 3/6 = 1/2'),
        tx('Slobodni članovi: c₁/c₂ = 5/7 ≠ 1/2','Слободни чланови: c₁/c₂ = 5/7 ≠ 1/2'),
        tx('Prave su PARALELNE ⇒ sistem NEMA REŠENJA (S = ∅)!','Праве су ПАРАЛЕЛНЕ ⇒ систем НЕМА РЕШЕЊА (S = ∅)!')
      ]
    }
  ];

  const POOL=[
    {q:tx('Zbir dva broja je 48, a razlika 14. Koliki je veći broj?','Збир два броја је 48, а разлика 14. Колики је већи број?'),ans:31},
    {q:tx('Reši sistem 3x + 2y = 13 i 5x − 2y = 11. Koliko je x?','Реши систем 3x + 2y = 13 и 5x − 2y = 11. Колико је x?'),ans:3},
    {q:tx('Za koje m sistem 3x + 2y = 7 i 6x + my = 10 nema rešenja?','За које m систем 3x + 2y = 7 и 6x + my = 10 нема решења?'),ans:4},
    {q:tx('Čamac niz reku ide 22 km/h, a uz reku 14 km/h. Kolika je brzina čamca v?','Чамац низ реку иде 22 km/h, а уз реку 14 km/h. Колика је брзина чамца v?'),ans:18},
    {q:tx('Reši sistem y = 2x − 1 i 3x + y = 14. Koliko je y?','Реши систем y = 2x − 1 и 3x + y = 14. Колико је y?'),ans:5},
    {q:tx('Zbir cifara dvocifrenog broja je 11, a zamenom cifara dobija se za 27 veći broj. Koji je to broj?','Збир цифара двоцифреног броја је 11, а заменом цифара добија се за 27 већи број. Који је то број?'),ans:47},
    {q:tx('Na parkingu ima 20 bicikala i auta sa ukupno 56 točkova. Koliko ima automobila?','На паркингу има 20 бицикала и аута са укупно 56 точкова. Колико има аутомобила?'),ans:8},
    {q:tx('Za koje m sistem 2x + my = 6 i 4x − 10y = 12 ima beskonačno rešenja?','За које m систем 2x + my = 6 и 4x − 10y = 12 има бесконачно решења?'),ans:-5}
  ];

  function nextSysCh(keepFeedback=false){
    const prev=ch;
    let pick=POOL[Math.floor(Math.random()*POOL.length)];
    if(prev&&POOL.length>1&&pick.q===prev.q)pick=POOL[(POOL.indexOf(prev)+1)%POOL.length];
    ch=pick;
    if(!keepFeedback)chFeedback='';
  }
  nextSysCh();

  function buildIntersectSvg(){
    const ox=175,oy=114,unit=16;
    const toX=x=>ox+x*unit, toY=y=>oy-y*unit;
    let grid='';
    for(let i=-6;i<=6;i++){
      grid+=`<line x1="${toX(i)}" y1="${toY(6)}" x2="${toX(i)}" y2="${toY(-6)}" stroke="currentColor" stroke-width="0.6" opacity="0.16"/>`;
      grid+=`<line x1="${toX(-6)}" y1="${toY(i)}" x2="${toX(6)}" y2="${toY(i)}" stroke="currentColor" stroke-width="0.6" opacity="0.16"/>`;
    }
    const sameK=Math.abs(k1-k2)<1e-9;
    const sameN=Math.abs(n1-n2)<1e-9;
    let statusTitle,statusCol,solText,dotSvg='';
    if(!sameK){
      const sx=(n2-n1)/(k1-k2), sy=k1*sx+n1;
      const sxEx=Math.abs(sx*100-Math.round(sx*100))<1e-9;
      const syEx=Math.abs(sy*100-Math.round(sy*100))<1e-9;
      const sep=(!Number.isInteger(sx)||!Number.isInteger(sy))?'; ':', ';
      statusTitle=tx('1 JEDINSTVENO REŠENJE','1 ЈЕДИНСТВЕНО РЕШЕЊЕ');
      statusCol='#059669';
      solText=`S${sxEx&&syEx?'':' ≈ '}(${fmtS(sx)}${sep}${fmtS(sy)})`;
      if(Math.abs(sx)<=6&&Math.abs(sy)<=6){
        dotSvg=`<circle cx="${toX(sx).toFixed(1)}" cy="${toY(sy).toFixed(1)}" r="5.5" fill="#e11d48"/>`;
      }
    }else if(sameN){
      statusTitle=tx('BESKONAČNO REŠENJA (∞)','БЕСКОНАЧНО РЕШЕЊА (∞)');
      statusCol='#5528c9';
      solText=tx('Prave se POKLAPAJU!','Праве се ПОКЛАПАЈУ!');
    }else{
      statusTitle=tx('NEMA REŠENJA (S = ∅)','НЕМА РЕШЕЊА (S = ∅)');
      statusCol='#e11d48';
      solText=tx('Prave su PARALELNE!','Праве су ПАРАЛЕЛНЕ!');
    }
    return `<svg class="g6-lab-svg" viewBox="0 0 640 228" role="img" aria-label="${tx('Grafičko rešavanje sistema dve prave','Графичко решавање система две праве')}">
      <defs><clipPath id="sys8-clip"><rect x="${toX(-6)}" y="${toY(6)}" width="${12*unit}" height="${12*unit}"/></clipPath></defs>
      ${grid}
      <line x1="${toX(-6.3)}" y1="${oy}" x2="${toX(6.3)}" y2="${oy}" stroke="currentColor" stroke-width="1.6" opacity="0.65"/>
      <line x1="${ox}" y1="${toY(6.3)}" x2="${ox}" y2="${toY(-6.3)}" stroke="currentColor" stroke-width="1.6" opacity="0.65"/>
      <text x="${toX(6.1)}" y="${oy-5}" font-size="11" font-weight="800" fill="currentColor">x</text>
      <text x="${ox+7}" y="${toY(5.6)}" font-size="11" font-weight="800" fill="currentColor">y</text>
      <g clip-path="url(#sys8-clip)">
        <line x1="${toX(-6).toFixed(1)}" y1="${toY(k1*-6+n1).toFixed(1)}" x2="${toX(6).toFixed(1)}" y2="${toY(k1*6+n1).toFixed(1)}" stroke="#5528c9" stroke-width="2.8"/>
        <line x1="${toX(-6).toFixed(1)}" y1="${toY(k2*-6+n2).toFixed(1)}" x2="${toX(6).toFixed(1)}" y2="${toY(k2*6+n2).toFixed(1)}" stroke="#0d6e7a" stroke-width="2.8" stroke-dasharray="${sameK&&sameN?'6 4':'none'}"/>
      </g>
      ${dotSvg}
      <rect x="318" y="16" width="304" height="196" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.6"/>
      <text x="470" y="46" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5528c9">p₁: ${eqLabel(k1,n1)}</text>
      <text x="470" y="74" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0d6e7a">p₂: ${eqLabel(k2,n2)}</text>
      <line x1="342" y1="92" x2="598" y2="92" stroke="currentColor" stroke-width="1" opacity="0.25"/>
      <text x="470" y="124" text-anchor="middle" font-size="13" font-weight="800" fill="${statusCol}">${statusTitle}</text>
      <text x="470" y="160" text-anchor="middle" font-size="16" font-weight="800" fill="currentColor">${solText}</text>
      <text x="470" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">${sameK?`k₁ = k₂ = ${fmtS(k1)}`:`k₁ = ${fmtS(k1)} ≠ ${fmtS(k2)} = k₂`}</text>
    </svg>`;
  }

  function paint(){
    const demo=STEP_DEMOS[stepIdx];
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija — Sistemi linearnih jednačina','Интерактивна лабораторија — Системи линеарних једначина')}">
        <div class="wrap">
        <div class="g6-lab-card">
          <div class="g6-lab-head">
            <div>
              <p class="eyebrow">🧪 ${tx('INTERAKTIVNA LABORATORIJA · 8. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 8. РАЗРЕД')}</p>
              <h2>${tx('Presek dve prave, metode rešavanja i diskusija sistema','Пресек две праве, методе решавања и дискусија система')}</h2>
            </div>
            <div class="g6-lab-tabs" role="tablist">
              <button type="button" role="tab" aria-selected="${mode==='intersect'}" class="g6-lab-btn ${mode==='intersect'?'active':''}" data-sy8-mode="intersect">${tx('Presek 2 prave','Пресек 2 праве')}</button>
              <button type="button" role="tab" aria-selected="${mode==='steps'}" class="g6-lab-btn ${mode==='steps'?'active':''}" data-sy8-mode="steps">${tx('Korak po korak','Корак по корак')}</button>
              <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-sy8-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
            </div>
          </div>
          <div class="g6-lab-body">
            ${mode==='intersect'?`
              ${buildIntersectSvg()}
              <div class="g6-lab-controls">
                <label class="g6-lab-slider">
                  <span>p₁: k₁ = <b>${fmtS(k1)}</b></span>
                  <input type="range" min="-2" max="2" step="1" value="${k1}" data-sy8-k1>
                </label>
                <label class="g6-lab-slider">
                  <span>p₁: n₁ = <b>${fmtS(n1)}</b></span>
                  <input type="range" min="-4" max="4" step="1" value="${n1}" data-sy8-n1>
                </label>
                <label class="g6-lab-slider">
                  <span>p₂: k₂ = <b>${fmtS(k2)}</b></span>
                  <input type="range" min="-2" max="2" step="1" value="${k2}" data-sy8-k2>
                </label>
                <label class="g6-lab-slider">
                  <span>p₂: n₂ = <b>${fmtS(n2)}</b></span>
                  <input type="range" min="-4" max="5" step="1" value="${n2}" data-sy8-n2>
                </label>
                <div class="g6-lab-tabs" style="margin-top:8px">
                  ${[[1,-1,-1,5,tx('Presek (3, 2)','Пресек (3, 2)')],[2,-1,-1,5,tx('Presek (2, 3)','Пресек (2, 3)')],[2,-1,2,3,tx('Paralelne (∅)','Паралелне (∅)')],[-1,2,-1,2,tx('Poklapaju se (∞)','Поклапају се (∞)')]].map(([a1,b1,a2,b2,lbl])=>`<button type="button" class="g6-lab-btn ${k1===a1&&n1===b1&&k2===a2&&n2===b2?'active':''}" data-sy8-p="${a1},${b1},${a2},${b2}">${lbl}</button>`).join('')}
                </div>
              </div>
              <p class="g6-lab-readout">${tx('Uporedi sva 3 slučaja: različiti nagibi k₁ ≠ k₂ daju tačan presek S(x, y), a isti nagibi paralelne prave (∅) ili poklapanje (∞)!','Упореди сва 3 случаја: различити нагиби k₁ ≠ k₂ дају тачан пресек S(x, y), а исти нагиби паралелне праве (∅) или поклапање (∞)!')}</p>
            `:mode==='steps'?`
              <div class="g6-lab-tabs" style="margin-bottom:12px">
                ${STEP_DEMOS.map((d,i)=>`<button type="button" class="g6-lab-btn ${stepIdx===i?'active':''}" data-sy8-step="${i}">${d.title}</button>`).join('')}
              </div>
              <div class="g6-lab-readout" style="text-align:left;line-height:1.7">
                <strong>${demo.method}:</strong> &nbsp; <code>${demo.eq1}</code> &nbsp;|&nbsp; <code>${demo.eq2}</code>
                <ol style="margin:8px 0 0;padding-left:20px">${demo.lines.map(ln=>`<li>${ln}</li>`).join('')}</ol>
              </div>
            `:`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q"><strong>${tx('Zadatak:','Задатак:')}</strong> ${ch.q}</p>
                <form class="g6-lab-ch-form" data-sy8-form>
                  <input type="text" class="g6-lab-input" inputmode="decimal" autocomplete="off" placeholder="${tx('Unesi broj (npr. 31 ili -5)','Унеси број (нпр. 31 или -5)')}" data-sy8-input>
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-sy8-next>↻ ${tx('Sledeći zadatak','Следећи задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Tačan niz pogodaka: ${streak}`,`Тачан низ погодака: ${streak}`)}</p>
              </div>
            `}
          </div>
        </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-sy8-mode]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.sy8Mode;paint()}));
    slot.querySelector('[data-sy8-k1]')?.addEventListener('input',e=>{k1=Number(e.target.value);paint()});
    slot.querySelector('[data-sy8-n1]')?.addEventListener('input',e=>{n1=Number(e.target.value);paint()});
    slot.querySelector('[data-sy8-k2]')?.addEventListener('input',e=>{k2=Number(e.target.value);paint()});
    slot.querySelector('[data-sy8-n2]')?.addEventListener('input',e=>{n2=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-sy8-p]').forEach(b=>b.addEventListener('click',()=>{const [a1,b1,a2,b2]=b.dataset.sy8P.split(',').map(Number);k1=a1;n1=b1;k2=a2;n2=b2;paint()}));
    slot.querySelectorAll('[data-sy8-step]').forEach(b=>b.addEventListener('click',()=>{stepIdx=Number(b.dataset.sy8Step);paint()}));
    slot.querySelector('[data-sy8-next]')?.addEventListener('click',()=>{nextSysCh();paint()});
    slot.querySelector('[data-sy8-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-sy8-input]')?.value||'').trim().replace(',','.').replace('−','-');
      const val=Number(raw);
      if(!raw||!Number.isFinite(val)){
        chFeedback=tx('Unesi broj (npr. 31 ili -5).','Унеси број (нпр. 31 или -5).');
      }else if(Math.abs(val-ch.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! (Prethodni zadatak: ${fmtS(ch.ans)}) · Niz: ${streak} — Probaj sledeći!`,`✅ Тачно! (Претходни задатак: ${fmtS(ch.ans)}) · Низ: ${streak} — Пробај следећи!`);
        nextSysCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri znakove i uvrsti rešenje u obe jednačine.','❌ Покушај поново! Провери знакове и уврсти решење у обе једначине.');
      }
      paint();
    });
  }
  paint();
}

/* ==================== 4. LABORATORIJA: 3D PRIZMA I PIRAMIDA ==================== */
const PRISM_LAB_LESSONS=new Set([
  'g8-tacka-prava-ravan',
  'g8-kocka-kvadar',
  'g8-prava-prizma',
  'g8-pravilna-prizma',
  'g8-piramida-elementi',
  'g8-cetvorostrana-piramida',
  'g8-trostrana-sestostrana-piramida',
  'g8-slozeni-prizma-piramida',
  'g8-priprema-pismeni-3'
]);

function mountPrismPyramidLab(lessonId,slot){
  if(!slot)return;
  let mode=(lessonId.includes('piramida')&&lessonId!=='g8-slozeni-prizma-piramida')?'pyramid':'prism';
  let solid='kvadar';
  let a=3,b=4,H=12;
  let pa=6,pH=4;
  let streak=0,ch=null,chFeedback='';

  const POOL=[
    {q:tx('Ivice kvadra su 3, 4 i 12 cm. Kolika je prostorna dijagonala D (u cm)?','Ивице квадра су 3, 4 и 12 cm. Колика је просторна дијагонала D (у cm)?'),ans:13},
    {q:tx('Prostorna dijagonala kocke je 5√3 cm. Kolika je njena površina P (u cm²)?','Просторна дијагонала коцке је 5√3 cm. Колика је њена површина P (у cm²)?'),ans:150},
    {q:tx('Pravilna četvorostrana piramida ima a = 6 cm i H = 4 cm. Kolika je njena površina P (u cm²)?','Правилна четворострана пирамида има a = 6 cm и H = 4 cm. Колика је њена површина P (у cm²)?'),ans:96},
    {q:tx('Kolika je zapremina V te piramide (a = 6 cm, H = 4 cm) u cm³?','Колика је запремина V те пирамиде (a = 6 cm, H = 4 cm) у cm³?'),ans:48},
    {q:tx('Prizma i piramida imaju istu osnovu i visinu. Ako je V<sub>priz</sub> = 150 cm³, kolika je V<sub>pir</sub>?','Призма и пирамида имају исту основу и висину. Ако је V<sub>приз</sub> = 150 cm³, колика је V<sub>пир</sub>?'),ans:50},
    {q:tx('Pravilna šestostrana piramida ima a = 6 cm i H = 8 cm. Kolika je bočna ivica s (u cm)?','Правилна шестострана пирамида има a = 6 cm и H = 8 cm. Колика је бочна ивица s (у cm)?'),ans:10},
    {q:tx('Duž AB = 13 cm (A ∈ α) ima kraj B na visini 5 cm od α. Kolika je projekcija AB na α?','Дуж AB = 13 cm (A ∈ α) има крај B на висини 5 cm од α. Колика је пројекција AB на α?'),ans:12},
    {q:tx('Na kocku ivice 6 cm postavljena je piramida iste baze i visine 4 cm. Kolika je površina P tela?','На коцку ивице 6 cm постављена је пирамида исте базе и висине 4 cm. Колика је површина P тела?'),ans:240}
  ];

  function nextPpCh(keepFeedback=false){
    const prev=ch;
    let pick=POOL[Math.floor(Math.random()*POOL.length)];
    if(prev&&POOL.length>1&&pick.q===prev.q)pick=POOL[(POOL.indexOf(prev)+1)%POOL.length];
    ch=pick;
    if(!keepFeedback)chFeedback='';
  }
  nextPpCh();

  function buildPrismSvg(){
    let title,bStr,mStr,pStr,vStr,dStr;
    if(solid==='kocka'){
      title=tx(`Kocka (a = ${a})`,`Коцка (a = ${a})`);
      bStr=`B = ${a*a}`; mStr=`M = ${4*a*a}`; pStr=`P = 6a² = ${6*a*a}`; vStr=`V = a³ = ${a*a*a}`; dStr=`D = ${a}√3`;
    }else if(solid==='kvadar'){
      const Dsq=a*a+b*b+H*H;
      title=tx(`Kvadar (${a} × ${b} × ${H})`,`Квадар (${a} × ${b} × ${H})`);
      bStr=`B = ${a*b}`; mStr=`M = ${2*(a+b)*H}`; pStr=`P = ${2*(a*b+a*H+b*H)}`; vStr=`V = ${a*b*H}`; dStr=`D = ${fmtSqrt(Dsq)}`;
    }else if(solid==='p3'){
      title=tx(`Pravilna trostrana (a = ${a}, H = ${H})`,`Правилна тространа (a = ${a}, H = ${H})`);
      const bCoef=a*a/4;
      bStr=`B = ${fmtDec(bCoef)}√3`; mStr=`M = ${3*a*H}`; pStr=`P = ${fmtDec(2*bCoef)}√3 + ${3*a*H}`; vStr=`V = ${fmtDec(bCoef*H)}√3`; dStr=`O<tspan dy="3" font-size="9">B</tspan><tspan dy="-3"> = ${3*a}</tspan>`;
    }else{
      title=tx(`Pravilna šestostrana (a = ${a}, H = ${H})`,`Правилна шестострана (a = ${a}, H = ${H})`);
      const bCoef=(3*a*a)/2;
      bStr=`B = ${fmtDec(bCoef)}√3`; mStr=`M = ${6*a*H}`; pStr=`P = ${fmtDec(2*bCoef)}√3 + ${6*a*H}`; vStr=`V = ${fmtDec(bCoef*H)}√3`; dStr=`D<tspan dy="3" font-size="9">d</tspan><tspan dy="-3"> = ${fmtSqrt(4*a*a+H*H)}</tspan>`;
    }
    return `<svg class="g6-lab-svg" viewBox="0 0 640 228" role="img" aria-label="${tx('3D prizma','3D призма')}">
      <rect x="66" y="88" width="136" height="106" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="2.2"/>
      <polygon points="66,88 122,46 258,46 202,88" fill="rgba(13,110,122,0.18)" stroke="#0d6e7a" stroke-width="2.2"/>
      <polygon points="202,88 258,46 258,152 202,194" fill="rgba(85,40,201,0.14)" stroke="#5528c9" stroke-width="2.2"/>
      <line x1="122" y1="46" x2="122" y2="152" stroke="#5528c9" stroke-width="1.4" stroke-dasharray="4 3"/>
      <line x1="66" y1="194" x2="122" y2="152" stroke="#5528c9" stroke-width="1.4" stroke-dasharray="4 3"/>
      <line x1="122" y1="152" x2="258" y2="152" stroke="#5528c9" stroke-width="1.4" stroke-dasharray="4 3"/>
      ${(solid==='kocka'||solid==='kvadar')?`<line x1="66" y1="194" x2="258" y2="46" stroke="#e11d48" stroke-width="2.8"/><text x="152" y="114" font-size="13.5" font-weight="800" fill="#e11d48">D</text>`:''}
      <text x="134" y="212" text-anchor="middle" font-size="12" font-weight="800" fill="#5528c9">a = ${a}</text>
      <text x="270" y="106" font-size="12" font-weight="800" fill="#0d6e7a">${solid==='kocka'?`a = ${a}`:`H = ${H}`}</text>
      <rect x="318" y="16" width="304" height="196" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.6"/>
      <text x="470" y="44" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5528c9">${title}</text>
      <text x="470" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#0d6e7a">${bStr}   |   ${mStr}</text>
      <text x="470" y="108" text-anchor="middle" font-size="13.5" font-weight="800" fill="currentColor">${pStr}</text>
      <text x="470" y="140" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">${vStr}</text>
      <text x="470" y="176" text-anchor="middle" font-size="13.5" font-weight="800" fill="#e11d48">${dStr}</text>
      <text x="470" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">P = 2B + M   |   V = B · H</text>
    </svg>`;
  }

  function buildPyramidSvg(){
    const r=pa/2;
    const hSq=pH*pH+r*r, sSq=hSq+r*r;
    const hVal=Math.sqrt(hSq), hExact=Math.abs(hVal-Math.round(hVal))<1e-9;
    const B=pa*pa, M=2*pa*hVal, P=B+M, V=(B*pH)/3, vExact=(B*pH)%3===0;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 228" role="img" aria-label="${tx('3D pravilna četvorostrana piramida','3D правилна четворострана пирамида')}">
      <polygon points="56,196 196,196 250,148 110,148" fill="rgba(13,110,122,0.12)" stroke="#0d6e7a" stroke-width="2.2"/>
      <polygon points="153,42 153,172 223,172" fill="rgba(225,29,72,0.20)" stroke="#e11d48" stroke-width="2.4"/>
      <line x1="153" y1="42" x2="56" y2="196" stroke="#5528c9" stroke-width="2.2"/>
      <line x1="153" y1="42" x2="196" y2="196" stroke="#5528c9" stroke-width="2.2"/>
      <line x1="153" y1="42" x2="250" y2="148" stroke="#5528c9" stroke-width="2.2"/>
      <line x1="153" y1="42" x2="110" y2="148" stroke="#5528c9" stroke-width="1.4" stroke-dasharray="4 3"/>
      <text x="126" y="214" text-anchor="middle" font-size="12" font-weight="800" fill="#0d6e7a">a = ${pa}</text>
      <text x="146" y="122" text-anchor="end" font-size="12.5" font-weight="800" fill="#e11d48">H=${pH}</text>
      <text x="188" y="191" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">a/2 = ${fmtDec(r)}</text>
      <text x="198" y="110" font-size="12.5" font-weight="800" fill="#e11d48">h</text>
      <rect x="318" y="16" width="304" height="196" rx="14" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="1.6"/>
      <text x="470" y="42" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5528c9">${tx('Četvorostrana piramida','Четворострана пирамида')} (a=${pa}, H=${pH})</text>
      <text x="470" y="72" text-anchor="middle" font-size="13" font-weight="800" fill="#e11d48">h = √(${pH}² + ${fmtDec(r)}²) ${hExact?'=':'≈'} ${fmtDec(hVal,2)}</text>
      <text x="470" y="100" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0d6e7a">B = ${B}   |   M = 2ah ${hExact?'=':'≈'} ${fmtDec(M,2)}</text>
      <text x="470" y="130" text-anchor="middle" font-size="13.5" font-weight="800" fill="currentColor">P = B + M ${hExact?'=':'≈'} ${fmtDec(P,2)}</text>
      <text x="470" y="160" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">V = a²H / 3 ${vExact?'=':'≈'} ${fmtDec(V,2)}</text>
      <text x="470" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">H (${pH}) &lt; h (${fmtDec(hVal,2)}) &lt; s (${fmtDec(Math.sqrt(sSq),2)}) ✓</text>
    </svg>`;
  }

  function paint(){
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna 3D laboratorija — Prizma i piramida','Интерактивна 3D лабораторија — Призма и пирамида')}">
        <div class="wrap">
        <div class="g6-lab-card">
          <div class="g6-lab-head">
            <div>
              <p class="eyebrow">🧪 ${tx('INTERAKTIVNA 3D LABORATORIJA · 8. RAZRED','ИНТЕРАКТИВНА 3D ЛАБОРАТОРИЈА · 8. РАЗРЕД')}</p>
              <h2>${tx('Kocka, kvadar, pravilna prizma i četvorostrana piramida','Коцка, квадар, правилна призма и четворострана пирамида')}</h2>
            </div>
            <div class="g6-lab-tabs" role="tablist">
              <button type="button" role="tab" aria-selected="${mode==='prism'}" class="g6-lab-btn ${mode==='prism'?'active':''}" data-pp8-mode="prism">${tx('Kocka, kvadar i prizma','Коцка, квадар и призма')}</button>
              <button type="button" role="tab" aria-selected="${mode==='pyramid'}" class="g6-lab-btn ${mode==='pyramid'?'active':''}" data-pp8-mode="pyramid">${tx('Četvorostrana piramida','Четворострана пирамида')}</button>
              <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-pp8-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
            </div>
          </div>
          <div class="g6-lab-body">
            ${mode==='prism'?`
              ${buildPrismSvg()}
              <div class="g6-lab-controls">
                <div class="g6-lab-tabs">
                  ${[['kocka',tx('Kocka','Коцка')],['kvadar',tx('Kvadar','Квадар')],['p3',tx('Trostrana','Тространа')],['p6',tx('Šestostrana','Шестострана')]].map(([id,lbl])=>`<button type="button" class="g6-lab-btn ${solid===id?'active':''}" data-pp8-solid="${id}">${lbl}</button>`).join('')}
                </div>
                <label class="g6-lab-slider">
                  <span>a = <b>${a}</b></span>
                  <input type="range" min="2" max="10" step="1" value="${a}" data-pp8-a>
                </label>
                ${solid==='kvadar'?`<label class="g6-lab-slider"><span>b = <b>${b}</b></span><input type="range" min="2" max="10" step="1" value="${b}" data-pp8-b></label>`:''}
                ${solid!=='kocka'?`<label class="g6-lab-slider"><span>H = <b>${H}</b></span><input type="range" min="2" max="12" step="1" value="${H}" data-pp8-h></label>`:''}
                ${solid==='kvadar'?`<div class="g6-lab-tabs" style="margin-top:6px">
                  ${[[3,4,12,'(3, 4, 12) ⇒ D=13'],[2,3,6,'(2, 3, 6) ⇒ D=7'],[6,6,7,'(6, 6, 7) ⇒ D=11']].map(([xa,xb,xh,lbl])=>`<button type="button" class="g6-lab-btn ${a===xa&&b===xb&&H===xh?'active':''}" data-pp8-kp="${xa},${xb},${xh}">${lbl}</button>`).join('')}
                </div>`:''}
              </div>
              <p class="g6-lab-readout">${tx('Uporedi B, M, P = 2B + M i V = B · H za kocku, kvadar i pravilne prizme (n = 3, 6)!','Упореди B, M, P = 2B + M и V = B · H за коцку, квадар и правилне призме (n = 3, 6)!')}</p>
            `:mode==='pyramid'?`
              ${buildPyramidSvg()}
              <div class="g6-lab-controls">
                <label class="g6-lab-slider">
                  <span>${tx('Osnovna ivica a','Основна ивица a')}: <b>${pa}</b></span>
                  <input type="range" min="4" max="16" step="2" value="${pa}" data-pp8-pa>
                </label>
                <label class="g6-lab-slider">
                  <span>${tx('Visina piramide H','Висина пирамиде H')}: <b>${pH}</b></span>
                  <input type="range" min="3" max="15" step="1" value="${pH}" data-pp8-ph>
                </label>
                <div class="g6-lab-tabs" style="margin-top:8px">
                  ${[[6,4,'(a=6, H=4) ⇒ h=5'],[10,12,'(a=10, H=12) ⇒ h=13'],[12,8,'(a=12, H=8) ⇒ h=10'],[16,6,'(a=16, H=6) ⇒ h=10'],[16,15,'(a=16, H=15) ⇒ h=17']].map(([xa,xh,lbl])=>`<button type="button" class="g6-lab-btn ${pa===xa&&pH===xh?'active':''}" data-pp8-pyr="${xa},${xh}">${lbl}</button>`).join('')}
                </div>
              </div>
              <p class="g6-lab-readout">${tx('Crveni trougao (H, a/2, h) odmah daje apotemu h — uvek važi H < h < s i V = a²H / 3!','Црвени троугао (H, a/2, h) одмах даје апотему h — увек важи H < h < s и V = a²H / 3!')}</p>
            `:`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q"><strong>${tx('Zadatak:','Задатак:')}</strong> ${ch.q}</p>
                <form class="g6-lab-ch-form" data-pp8-form>
                  <input type="text" class="g6-lab-input" inputmode="decimal" autocomplete="off" placeholder="${tx('Unesi broj (npr. 96)','Унеси број (нпр. 96)')}" data-pp8-input>
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-pp8-next>↻ ${tx('Sledeći zadatak','Следећи задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Tačan niz pogodaka: ${streak}`,`Тачан низ погодака: ${streak}`)}</p>
              </div>
            `}
          </div>
        </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-pp8-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.pp8Mode;paint()}));
    slot.querySelectorAll('[data-pp8-solid]').forEach(btn=>btn.addEventListener('click',()=>{solid=btn.dataset.pp8Solid;paint()}));
    slot.querySelector('[data-pp8-a]')?.addEventListener('input',e=>{a=Number(e.target.value);paint()});
    slot.querySelector('[data-pp8-b]')?.addEventListener('input',e=>{b=Number(e.target.value);paint()});
    slot.querySelector('[data-pp8-h]')?.addEventListener('input',e=>{H=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-pp8-kp]').forEach(btn=>btn.addEventListener('click',()=>{const [xa,xb,xh]=btn.dataset.pp8Kp.split(',').map(Number);a=xa;b=xb;H=xh;paint()}));
    slot.querySelector('[data-pp8-pa]')?.addEventListener('input',e=>{pa=Number(e.target.value);paint()});
    slot.querySelector('[data-pp8-ph]')?.addEventListener('input',e=>{pH=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-pp8-pyr]').forEach(btn=>btn.addEventListener('click',()=>{const [xa,xh]=btn.dataset.pp8Pyr.split(',').map(Number);pa=xa;pH=xh;paint()}));
    slot.querySelector('[data-pp8-next]')?.addEventListener('click',()=>{nextPpCh();paint()});
    slot.querySelector('[data-pp8-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-pp8-input]')?.value||'').trim().replace(',','.').replace('−','-');
      const val=Number(raw);
      if(!raw||!Number.isFinite(val)){
        chFeedback=tx('Unesi broj (npr. 96).','Унеси број (нпр. 96).');
      }else if(Math.abs(val-ch.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! (Prethodni zadatak: ${fmtDec(ch.ans)}) · Niz: ${streak} — Probaj sledeći!`,`✅ Тачно! (Претходни задатак: ${fmtDec(ch.ans)}) · Низ: ${streak} — Пробај следећи!`);
        nextPpCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri da li je prizma (2B, B·H) ili piramida (1B, B·H/3).','❌ Покушај поново! Провери да ли је призма (2B, B·H) или пирамида (1B, B·H/3).');
      }
      paint();
    });
  }
  paint();
}

/* ==================== 5. LABORATORIJA: OBRTNA TELA (VALJAK, KUPA, LOPTA) ==================== */
const ROT_LAB_LESSONS=new Set([
  'g8-valjak',
  'g8-valjak-presek',
  'g8-kupa',
  'g8-kupa-presek',
  'g8-lopta',
  'g8-slozena-obrtna',
  'g8-priprema-pismeni-4'
]);

function mountRotationalLab(lessonId,slot){
  if(!slot)return;
  let mode=lessonId==='g8-lopta'?'sphere':(lessonId.includes('kupa')?'cone':'cylinder');
  let cr=4,cH=8;
  let kr=6,kH=8;
  let sR=10,sd=6;
  let streak=0,ch=null,chFeedback='';

  const POOL=[
    {q:tx('Valjak ima r = 3 cm i H = 5 cm. Ako je P = k·π cm², koliki je broj k?','Ваљак има r = 3 cm и H = 5 cm. Ако је P = k·π cm², колики је број k?'),ans:48},
    {q:tx('Površina osnog preseka valjka je 60 cm². Ako je omotač M = k·π cm², koliko je k?','Површина осног пресека ваљка је 60 cm². Ако је омотач M = k·π cm², колико је k?'),ans:60},
    {q:tx('Ravnostrani valjak ima r = 5 cm. Ako je zapremina V = k·π cm³, koliko je k?','Равнострани ваљак има r = 5 cm. Ако је запремина V = k·π cm³, колико је k?'),ans:250},
    {q:tx('Kupa ima r = 6 cm i H = 8 cm. Kolika je njena izvodnica s (u cm)?','Купа има r = 6 cm и H = 8 cm. Колика је њена изводница s (у cm)?'),ans:10},
    {q:tx('Kupa ima r = 3 cm i izvodnicu s = 12 cm. Koliki je centralni ugao α omotača (u °)?','Купа има r = 3 cm и изводницу s = 12 cm. Колики је централни угао α омотача (у °)?'),ans:90},
    {q:tx('Lopta poluprečnika R = 10 cm presečena je ravni na rastojanju d = 6 cm. Koliki je r<sub>p</sub> preseka?','Лопта полупречника R = 10 cm пресечена је равни на растојању d = 6 cm. Колики је r<sub>p</sub> пресека?'),ans:8},
    {q:tx('Lopta ima R = 6 cm. Ako je njena zapremina V = k·π cm³, koliki je broj k?','Лопта има R = 6 cm. Ако је њена запремина V = k·π cm³, колики је број k?'),ans:288},
    {q:tx('Koliko olovnih kuglica r = 2 cm može da se izlije od jedne kugle R = 6 cm?','Колико оловних куглица r = 2 cm може да се излије од једне кугле R = 6 cm?'),ans:27}
  ];

  function nextRotCh(keepFeedback=false){
    const prev=ch;
    let pick=POOL[Math.floor(Math.random()*POOL.length)];
    if(prev&&POOL.length>1&&pick.q===prev.q)pick=POOL[(POOL.indexOf(prev)+1)%POOL.length];
    ch=pick;
    if(!keepFeedback)chFeedback='';
  }
  nextRotCh();

  function buildCylSvg(){
    const isEq=cH===2*cr;
    const B=cr*cr, M=2*cr*cH, P=2*B+M, V=B*cH, Pop=2*cr*cH;
    const dSq=4*cr*cr+cH*cH;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 228" role="img" aria-label="${tx('3D valjak i osni presek','3D ваљак и осни пресек')}">
      <ellipse cx="144" cy="54" rx="68" ry="18" fill="rgba(13,110,122,0.16)" stroke="#0d6e7a" stroke-width="2.2"/>
      <path d="M76,54 L76,184 A68,18 0 0,0 212,184 L212,54" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="2.2"/>
      <rect x="76" y="54" width="136" height="130" fill="rgba(225,29,72,0.15)" stroke="#e11d48" stroke-width="2.2"/>
      <line x1="76" y1="184" x2="212" y2="54" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 3"/>
      <line x1="144" y1="184" x2="212" y2="184" stroke="#0d6e7a" stroke-width="2.4"/>
      <text x="178" y="178" text-anchor="middle" font-size="12" font-weight="800" fill="#0d6e7a">r=${cr}</text>
      <text x="66" y="124" text-anchor="end" font-size="12.5" font-weight="800" fill="#e11d48">H=${cH}</text>
      <text x="144" y="216" text-anchor="middle" font-size="12" font-weight="800" fill="#5528c9">2r = ${2*cr}${isEq?' (= H!)':''}</text>
      <rect x="306" y="14" width="318" height="200" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.6"/>
      <text x="465" y="40" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5528c9">${isEq?tx('Ravnostrani valjak (H = 2r)','Равнострани ваљак (H = 2r)'):tx('Pravi kružni valjak','Прави кружни ваљак')} (r=${cr}, H=${cH})</text>
      <text x="465" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0d6e7a">B = ${B}π   |   M = 2rπH = ${M}π</text>
      <text x="465" y="102" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor">P = 2rπ(r + H) = ${P}π</text>
      <text x="465" y="134" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">V = r²πH = ${V}π</text>
      <line x1="330" y1="150" x2="600" y2="150" stroke="currentColor" stroke-width="1" opacity="0.22"/>
      <text x="465" y="176" text-anchor="middle" font-size="12.5" font-weight="800" fill="#e11d48">${tx('Osni presek','Осни пресек')}: P<tspan dy="3" font-size="9">op</tspan><tspan dy="-3"> = ${Pop}   |   d = ${fmtSqrt(dSq)}</tspan></text>
      <text x="465" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">M = P<tspan dy="3" font-size="8.5">op</tspan><tspan dy="-3"> · π = ${Pop}π ✓</tspan></text>
    </svg>`;
  }

  function buildConeSvg(){
    const sSq=kr*kr+kH*kH, sVal=Math.sqrt(sSq), sExact=Math.abs(sVal-Math.round(sVal))<1e-9;
    const isEq=sExact&&Math.round(sVal)===2*kr;
    const B=kr*kr, Mval=kr*sVal, Pval=B+Mval, Vnum=B*kH, vExact=Vnum%3===0;
    const alpha=(kr/sVal)*360, aExact=Math.abs(alpha-Math.round(alpha))<1e-6;
    const sStr=sExact?String(Math.round(sVal)):fmtDec(sVal,2);
    const vStr=vExact?`${Vnum/3}π`:`(${Vnum}/3)π ≈ ${fmtDec(Vnum/3,2)}π`;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 228" role="img" aria-label="${tx('3D kupa i trougao (r, H, s)','3D купа и троугао (r, H, s)')}">
      <ellipse cx="144" cy="186" rx="74" ry="18" fill="rgba(13,110,122,0.16)" stroke="#0d6e7a" stroke-width="2.2"/>
      <polygon points="144,34 144,186 218,186" fill="rgba(225,29,72,0.20)" stroke="#e11d48" stroke-width="2.4"/>
      <line x1="144" y1="34" x2="70" y2="186" stroke="#5528c9" stroke-width="2.4"/>
      <line x1="144" y1="34" x2="218" y2="186" stroke="#e11d48" stroke-width="2.6"/>
      <rect x="144" y="174" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="1.6"/>
      <text x="136" y="122" text-anchor="end" font-size="12.5" font-weight="800" fill="#e11d48">H=${kH}</text>
      <text x="180" y="180" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">r=${kr}</text>
      <text x="194" y="108" font-size="12.5" font-weight="800" fill="#e11d48">s${sExact?'=':'≈'}${sStr}</text>
      <rect x="306" y="14" width="318" height="200" rx="14" fill="rgba(225,29,72,0.08)" stroke="#e11d48" stroke-width="1.6"/>
      <text x="465" y="40" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5528c9">${isEq?tx('Ravnostrana kupa (s = 2r)','Равнострана купа (s = 2r)'):tx('Prava kružna kupa','Права кружна купа')} (r=${kr}, H=${kH})</text>
      <text x="465" y="68" text-anchor="middle" font-size="13" font-weight="800" fill="#e11d48">s = √(${kr}² + ${kH}²) ${sExact?'=':'≈'} ${sStr}</text>
      <text x="465" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0d6e7a">B = ${B}π   |   M = rπs ${sExact?'=':'≈'} ${fmtDec(Mval,2)}π</text>
      <text x="465" y="126" text-anchor="middle" font-size="13.5" font-weight="800" fill="currentColor">P = rπ(r + s) ${sExact?'=':'≈'} ${fmtDec(Pval,2)}π</text>
      <text x="465" y="156" text-anchor="middle" font-size="13.5" font-weight="800" fill="#059669">V = r²πH / 3 = ${vStr}</text>
      <text x="465" y="188" text-anchor="middle" font-size="12" font-weight="800" fill="currentColor">P<tspan dy="3" font-size="9">op</tspan><tspan dy="-3"> = rH = ${kr*kH}   |   α ${aExact?'=':'≈'} ${fmtDec(alpha,1)}°</tspan></text>
    </svg>`;
  }

  function buildSphereSvg(){
    const dUse=Math.min(sd,sR-1);
    const rpSq=sR*sR-dUse*dUse, rpVal=Math.sqrt(rpSq), rpExact=Math.abs(rpVal-Math.round(rpVal))<1e-9;
    const P=4*sR*sR, Vnum=4*sR*sR*sR, vExact=Vnum%3===0;
    const vStr=vExact?`${Vnum/3}π`:`(${Vnum}/3)π ≈ ${fmtDec(Vnum/3,2)}π`;
    const cutY=114-(dUse/sR)*68;
    const cutRx=Math.max(12,(rpVal/sR)*82);
    return `<svg class="g6-lab-svg" viewBox="0 0 640 228" role="img" aria-label="${tx('3D lopta i presek ravni','3D лопта и пресек равни')}">
      <circle cx="144" cy="114" r="82" fill="rgba(85,40,201,0.10)" stroke="#5528c9" stroke-width="2.4"/>
      <ellipse cx="144" cy="114" rx="82" ry="20" fill="none" stroke="#5528c9" stroke-width="1.3" stroke-dasharray="4 3"/>
      <ellipse cx="144" cy="${cutY.toFixed(1)}" rx="${cutRx.toFixed(1)}" ry="${Math.max(6,cutRx*0.22).toFixed(1)}" fill="rgba(13,110,122,0.24)" stroke="#0d6e7a" stroke-width="2"/>
      ${dUse>0?`<polygon points="144,114 144,${cutY.toFixed(1)} ${(144+cutRx).toFixed(1)},${cutY.toFixed(1)}" fill="rgba(225,29,72,0.22)" stroke="#e11d48" stroke-width="2.2"/>`:`<line x1="144" y1="114" x2="226" y2="114" stroke="#e11d48" stroke-width="2.4"/>`}
      <circle cx="144" cy="114" r="3.5" fill="#e11d48"/>
      <text x="134" y="${(dUse>0?(cutY+114)/2-2:110).toFixed(1)}" text-anchor="end" font-size="12" font-weight="800" fill="#e11d48">${dUse>0?`d=${dUse}`:'O'}</text>
      <text x="${(144+cutRx/2).toFixed(1)}" y="${(cutY-Math.max(12,cutRx*0.24+5)).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0d6e7a">r<tspan dy="2.5" font-size="8.5">p</tspan><tspan dy="-2.5">${rpExact?'=':'≈'}${fmtDec(rpVal,2)}</tspan></text>
      <text x="144" y="214" text-anchor="middle" font-size="12" font-weight="800" fill="#5528c9">R = ${sR}</text>
      <rect x="306" y="14" width="318" height="200" rx="14" fill="rgba(5,150,105,0.08)" stroke="#059669" stroke-width="1.6"/>
      <text x="465" y="40" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5528c9">${tx('Lopta i presek ravni','Лопта и пресек равни')} (R=${sR}, d=${dUse})</text>
      <text x="465" y="72" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor">P = 4R²π = ${P}π</text>
      <text x="465" y="104" text-anchor="middle" font-size="13.5" font-weight="800" fill="#059669">V = (4/3)R³π = ${vStr}</text>
      <line x1="330" y1="122" x2="600" y2="122" stroke="currentColor" stroke-width="1" opacity="0.22"/>
      <text x="465" y="150" text-anchor="middle" font-size="13" font-weight="800" fill="#e11d48">r<tspan dy="3" font-size="9">p</tspan><tspan dy="-3"> = √(${sR}² − ${dUse}²) ${rpExact?'=':'≈'} ${fmtDec(rpVal,2)}</tspan></text>
      <text x="465" y="180" text-anchor="middle" font-size="13" font-weight="800" fill="#0d6e7a">${dUse===0?tx('VELIKI KRUG','ВЕЛИКИ КРУГ'):tx('Presek','Пресек')}: P<tspan dy="3" font-size="9">p</tspan><tspan dy="-3"> = r</tspan><tspan dy="3" font-size="9">p</tspan><tspan dy="-3">²π = ${rpSq}π</tspan></text>
      <text x="465" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${tx('Sfera = 4 · veliki krug','Сфера = 4 · велики круг')} = 4 · ${sR*sR}π ✓</text>
    </svg>`;
  }

  function paint(){
    const dUse=Math.min(sd,sR-1);
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna 3D laboratorija — Obrtna tela','Интерактивна 3D лабораторија — Обртна тела')}">
        <div class="wrap">
        <div class="g6-lab-card">
          <div class="g6-lab-head">
            <div>
              <p class="eyebrow">🧪 ${tx('INTERAKTIVNA 3D LABORATORIJA · 8. RAZRED','ИНТЕРАКТИВНА 3D ЛАБОРАТОРИЈА · 8. РАЗРЕД')}</p>
              <h2>${tx('Valjak, kupa i lopta — preseci, P i V preko π','Ваљак, купа и лопта — пресеци, P и V преко π')}</h2>
            </div>
            <div class="g6-lab-tabs" role="tablist">
              <button type="button" role="tab" aria-selected="${mode==='cylinder'}" class="g6-lab-btn ${mode==='cylinder'?'active':''}" data-ot8-mode="cylinder">${tx('Valjak','Ваљак')}</button>
              <button type="button" role="tab" aria-selected="${mode==='cone'}" class="g6-lab-btn ${mode==='cone'?'active':''}" data-ot8-mode="cone">${tx('Kupa','Купа')}</button>
              <button type="button" role="tab" aria-selected="${mode==='sphere'}" class="g6-lab-btn ${mode==='sphere'?'active':''}" data-ot8-mode="sphere">${tx('Lopta','Лопта')}</button>
              <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-ot8-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
            </div>
          </div>
          <div class="g6-lab-body">
            ${mode==='cylinder'?`
              ${buildCylSvg()}
              <div class="g6-lab-controls">
                <label class="g6-lab-slider"><span>r = <b>${cr}</b></span><input type="range" min="2" max="10" step="1" value="${cr}" data-ot8-cr></label>
                <label class="g6-lab-slider"><span>H = <b>${cH}</b></span><input type="range" min="2" max="16" step="1" value="${cH}" data-ot8-ch></label>
                <div class="g6-lab-tabs" style="margin-top:6px">
                  ${[[5,10,tx('Ravnostrani (r=5, H=10)','Равнострани (r=5, H=10)')],[3,8,'(r=3, H=8) ⇒ d=10'],[4,6,'(r=4, H=6) ⇒ d=10'],[6,5,'(r=6, H=5) ⇒ d=13']].map(([xr,xh,lbl])=>`<button type="button" class="g6-lab-btn ${cr===xr&&cH===xh?'active':''}" data-ot8-cp="${xr},${xh}">${lbl}</button>`).join('')}
                </div>
              </div>
              <p class="g6-lab-readout">${tx('Primetite zlatnu prečicu: površina omotača valjka je UVEK M = P<sub>op</sub> · π, a za H = 2r valjak je ravnostrani!','Приметите златну пречицу: површина омотача ваљка је УВЕК M = P<sub>op</sub> · π, а за H = 2r ваљак је равнострани!')}</p>
            `:mode==='cone'?`
              ${buildConeSvg()}
              <div class="g6-lab-controls">
                <label class="g6-lab-slider"><span>r = <b>${kr}</b></span><input type="range" min="3" max="12" step="1" value="${kr}" data-ot8-kr></label>
                <label class="g6-lab-slider"><span>H = <b>${kH}</b></span><input type="range" min="4" max="15" step="1" value="${kH}" data-ot8-kh></label>
                <div class="g6-lab-tabs" style="margin-top:6px">
                  ${[[3,4,'(r=3, H=4) ⇒ s=5'],[6,8,'(r=6, H=8) ⇒ s=10'],[5,12,'(r=5, H=12) ⇒ s=13'],[8,15,'(r=8, H=15) ⇒ s=17']].map(([xr,xh,lbl])=>`<button type="button" class="g6-lab-btn ${kr===xr&&kH===xh?'active':''}" data-ot8-kp="${xr},${xh}">${lbl}</button>`).join('')}
                </div>
              </div>
              <p class="g6-lab-readout">${tx('Crveni trougao (r, H, s) daje izvodnicu s = √(r² + H²), a centralni ugao razvijenog omotača je α = (r/s) · 360°!','Црвени троугао (r, H, s) даје изводницу s = √(r² + H²), а централни угао развијеног омотача је α = (r/s) · 360°!')}</p>
            `:mode==='sphere'?`
              ${buildSphereSvg()}
              <div class="g6-lab-controls">
                <label class="g6-lab-slider"><span>R = <b>${sR}</b></span><input type="range" min="3" max="13" step="1" value="${sR}" data-ot8-sr></label>
                <label class="g6-lab-slider"><span>d = <b>${dUse}</b></span><input type="range" min="0" max="${sR-1}" step="1" value="${dUse}" data-ot8-sd></label>
                <div class="g6-lab-tabs" style="margin-top:6px">
                  ${[[5,3,'(R=5, d=3) ⇒ r<sub>p</sub>=4'],[10,6,'(R=10, d=6) ⇒ r<sub>p</sub>=8'],[13,5,'(R=13, d=5) ⇒ r<sub>p</sub>=12'],[6,0,tx('Veliki krug (R=6, d=0)','Велики круг (R=6, d=0)')]].map(([xr,xd,lbl])=>`<button type="button" class="g6-lab-btn ${sR===xr&&dUse===xd?'active':''}" data-ot8-sp="${xr},${xd}">${lbl}</button>`).join('')}
                </div>
              </div>
              <p class="g6-lab-readout">${tx('Presek lopte ravni na rastojanju d od centra uvek je krug poluprečnika r<sub>p</sub> = √(R² − d²), a za d = 0 dobijaš veliki krug!','Пресек лопте равни на растојању d од центра увек је круг полупречника r<sub>p</sub> = √(R² − d²), а за d = 0 добијаш велики круг!')}</p>
            `:`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q"><strong>${tx('Zadatak:','Задатак:')}</strong> ${ch.q}</p>
                <form class="g6-lab-ch-form" data-ot8-form>
                  <input type="text" class="g6-lab-input" inputmode="decimal" autocomplete="off" placeholder="${tx('Unesi broj (npr. 48)','Унеси број (нпр. 48)')}" data-ot8-input>
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-ot8-next>↻ ${tx('Sledeći zadatak','Следећи задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Tačan niz pogodaka: ${streak}`,`Тачан низ погодака: ${streak}`)}</p>
              </div>
            `}
          </div>
        </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-ot8-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.ot8Mode;paint()}));
    slot.querySelector('[data-ot8-cr]')?.addEventListener('input',e=>{cr=Number(e.target.value);paint()});
    slot.querySelector('[data-ot8-ch]')?.addEventListener('input',e=>{cH=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-ot8-cp]').forEach(btn=>btn.addEventListener('click',()=>{const [xr,xh]=btn.dataset.ot8Cp.split(',').map(Number);cr=xr;cH=xh;paint()}));
    slot.querySelector('[data-ot8-kr]')?.addEventListener('input',e=>{kr=Number(e.target.value);paint()});
    slot.querySelector('[data-ot8-kh]')?.addEventListener('input',e=>{kH=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-ot8-kp]').forEach(btn=>btn.addEventListener('click',()=>{const [xr,xh]=btn.dataset.ot8Kp.split(',').map(Number);kr=xr;kH=xh;paint()}));
    slot.querySelector('[data-ot8-sr]')?.addEventListener('input',e=>{sR=Number(e.target.value);if(sd>=sR)sd=sR-1;paint()});
    slot.querySelector('[data-ot8-sd]')?.addEventListener('input',e=>{sd=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-ot8-sp]').forEach(btn=>btn.addEventListener('click',()=>{const [xr,xd]=btn.dataset.ot8Sp.split(',').map(Number);sR=xr;sd=xd;paint()}));
    slot.querySelector('[data-ot8-next]')?.addEventListener('click',()=>{nextRotCh();paint()});
    slot.querySelector('[data-ot8-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-ot8-input]')?.value||'').trim().replace(',','.').replace('−','-');
      const val=Number(raw);
      if(!raw||!Number.isFinite(val)){
        chFeedback=tx('Unesi broj (npr. 48).','Унеси број (нпр. 48).');
      }else if(Math.abs(val-ch.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! (Prethodni zadatak: ${fmtDec(ch.ans)}) · Niz: ${streak} — Probaj sledeći!`,`✅ Тачно! (Претходни задатак: ${fmtDec(ch.ans)}) · Низ: ${streak} — Пробај следећи!`);
        nextRotCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri poluprečnik r, Pitagoru za s ili faktor /3.','❌ Покушај поново! Провери полупречник r, Питагору за s или фактор /3.');
      }
      paint();
    });
  }
  paint();
}

/* ==================== 6. LABORATORIJA: TRENAŽER ZA MALU MATURU ==================== */
const MM_LAB_LESSONS=new Set([
  'g8-mm-brojevi',
  'g8-mm-algebra',
  'g8-mm-planimetrija',
  'g8-mm-stereometrija',
  'g8-mm-podaci',
  'g8-mm-strategija'
]);

function mountMalaMaturaLab(lessonId,slot){
  if(!slot)return;
  let mode=lessonId==='g8-mm-strategija'?'sim':'trainer';
  let domFilter=lessonId==='g8-mm-brojevi'?'brojevi':lessonId==='g8-mm-algebra'?'algebra':lessonId==='g8-mm-planimetrija'?'geo':lessonId==='g8-mm-stereometrija'?'3d':lessonId==='g8-mm-podaci'?'podaci':'all';
  let sBasic=8,sMed=6,sAdv=3;
  let streak=0,solvedTotal=0,ch=null,chFeedback='';
  const checks=[false,false,false,false,false,false];

  const DOM_LABELS={
    all:tx('Sve oblasti','Све области'),
    brojevi:tx('Brojevi','Бројеви'),
    algebra:tx('Algebra','Алгебра'),
    geo:tx('Geometrija','Геометрија'),
    '3d':tx('3D i mere','3D и мере'),
    podaci:tx('Podaci','Подаци')
  };

  const BANK=[
    {dom:'brojevi',q:tx('Posle popusta od 20% jakna košta 4 000 din. Kolika je bila početna cena (u din)?','После попуста од 20% јакна кошта 4 000 дин. Колика је била почетна цена (у дин)?'),ans:5000},
    {dom:'brojevi',q:tx('Cena je snižena 20%, pa još 10%. Za koliko % je ukupno snižena?','Цена је снижена 20%, па још 10%. За колико % је укупно снижена?'),ans:28},
    {dom:'brojevi',q:tx('Izračunaj tačnu vrednost: (2⁶ · 2⁻¹) / 2².','Израчунај тачну вредност: (2⁶ · 2⁻¹) / 2².'),ans:8},
    {dom:'algebra',q:tx('Odredi nulu x₀ linearne funkcije y = 3x − 15.','Одреди нулу x₀ линеарне функције y = 3x − 15.'),ans:5},
    {dom:'algebra',q:tx('Ako je a + b = 10 i ab = 21, koliko je a² + b²?','Ако је a + b = 10 и ab = 21, колико је a² + b²?'),ans:58},
    {dom:'algebra',q:tx('Površina trougla koji prava y = −2x + 6 gradi sa koordinatnim osama je:','Површина троугла који права y = −2x + 6 гради са координатним осама је:'),ans:9},
    {dom:'geo',q:tx('Dijagonale romba su 12 cm i 16 cm. Kolika je površina P romba (u cm²)?','Дијагонале ромба су 12 cm и 16 cm. Колика је површина P ромба (у cm²)?'),ans:96},
    {dom:'geo',q:tx('Odnos stranica dva slična trougla je 2 : 3. Ako je P₁ = 20 cm², kolika je P₂?','Однос страница два слична троугла је 2 : 3. Ако је P₁ = 20 cm², колика је P₂?'),ans:45},
    {dom:'geo',q:tx('U pravouglom trouglu visina deli hipotenuzu na p = 4 i q = 9. Kolika je visina h?','У правоуглом троуглу висина дели хипотенузу на p = 4 и q = 9. Колика је висина h?'),ans:6},
    {dom:'3d',q:tx('Koliko litara vode staje u akvarijum 80 cm × 50 cm × 40 cm?','Колико литара воде стаје у акваријум 80 cm × 50 cm × 40 cm?'),ans:160},
    {dom:'3d',q:tx('Pravilna četvorostrana piramida ima a = 10 cm i H = 12 cm. Kolika je V (u cm³)?','Правилна четворострана пирамида има a = 10 cm и H = 12 cm. Колика је V (у cm³)?'),ans:400},
    {dom:'3d',q:tx('Izrazi brzinu 90 km/h u m/s.','Изрази брзину 90 km/h у m/s.'),ans:25},
    {dom:'podaci',q:tx('Odredi medijanu niza: 14, 7, 19, 11, 15.','Одреди медијану низа: 14, 7, 19, 11, 15.'),ans:14},
    {dom:'podaci',q:tx('Na kružnom dijagramu sektor ima ugao 108°. Koji je to procenat celine?','На кружном дијаграму сектор има угао 108°. Који је то проценат целине?'),ans:30},
    {dom:'podaci',q:tx('Prosek 4 broja je 15, a druga 2 broja 21. Koliki je prosek svih 6 brojeva?','Просек 4 броја је 15, а друга 2 броја 21. Колики је просек свих 6 бројева?'),ans:17}
  ];

  const CHECKLIST=[
    tx('Pročitao sam POSLEDNJU rečenicu svakog zadatka (r ili 2r, popust ili cena, x ili y)','Прочитао сам ПОСЛЕДЊУ реченицу сваког задатка (r или 2r, попуст или цена, x или y)'),
    tx('Proverio sam sve merne jedinice (cm/dm/m, litri, sati u minute ×60)','Проверио сам све мерне јединице (cm/dm/m, литри, сати у минуте ×60)'),
    tx('Proverio sam znakove (− ispred zagrade, obrtanje znaka kod nejednačine)','Проверио сам знакове (− испред заграде, обртање знака код неједначине)'),
    tx('Uvrstio sam rešenja jednačina i sistema nazad u početni tekst','Уврстио сам решења једначина и система назад у почетни текст'),
    tx('Proverio sam faktor /3 kod piramide, kupe i lopte i tačan zapis sa π','Проверио сам фактор /3 код пирамиде, купе и лопте и тачан запис са π'),
    tx('Svi konačni odgovori su čitko prepisani PLAVOM HEMIJSKOM olovkom','Сви коначни одговори су читко преписани ПЛАВОМ ХЕМИЈСКОМ оловком')
  ];

  function filteredBank(){return domFilter==='all'?BANK:BANK.filter(x=>x.dom===domFilter)}
  function nextMmCh(keepFeedback=false){
    const pool=filteredBank();
    const prev=ch;
    let pick=pool[Math.floor(Math.random()*pool.length)];
    if(prev&&pool.length>1&&pick.q===prev.q)pick=pool[(pool.indexOf(prev)+1)%pool.length];
    ch=pick;
    if(!keepFeedback)chFeedback='';
  }
  nextMmCh();

  function buildSimSvg(){
    const total=sBasic+sMed+sAdv;
    const pct=Math.round((total/20)*100);
    const barW=Math.round((total/20)*260);
    const status=total>=18?tx('ODLIČNA SPREMNOST (18–20/20)!','ОДЛИЧНА СПРЕМНОСТ (18–20/20)!'):total>=14?tx('VRLO DOBRA SPREMNOST (14–17/20)!','ВРЛО ДОБРА СПРЕМНОСТ (14–17/20)!'):total>=10?tx('SOLIDNA OSNOVA — VEŽBAJ SREDNJI NIVO!','СОЛИДНА ОСНОВА — ВЕЖБАЈ СРЕДЊИ НИВО!'):tx('FOKUSIRAJ SE PRVO NA OSNOVNI NIVO!','ФОКУСИРАЈ СЕ ПРВО НА ОСНОВНИ НИВО!');
    const col=total>=18?'#059669':total>=14?'#0d6e7a':total>=10?'#5528c9':'#e11d48';
    return `<svg class="g6-lab-svg" viewBox="0 0 640 216" role="img" aria-label="${tx('Simulacija rezultata na Maloj maturi','Симулација резултата на Малој матури')}">
      <rect x="20" y="18" width="280" height="180" rx="14" fill="rgba(85,40,201,0.08)" stroke="#5528c9" stroke-width="1.6"/>
      <text x="160" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="#5528c9">${tx('RASPORED 20 MATURSKIH ZADATAKA','РАСПОРЕД 20 МАТУРСКИХ ЗАДАТАКА')}</text>
      <text x="40" y="84" font-size="12.5" font-weight="800" fill="#059669">${tx('Osnovni','Основни')}: ${sBasic} / 9</text>
      <rect x="160" y="72" width="120" height="14" rx="7" fill="rgba(5,150,105,0.16)"/><rect x="160" y="72" width="${Math.round((sBasic/9)*120)}" height="14" rx="7" fill="#059669"/>
      <text x="40" y="122" font-size="12.5" font-weight="800" fill="#5528c9">${tx('Srednji','Средњи')}: ${sMed} / 7</text>
      <rect x="160" y="110" width="120" height="14" rx="7" fill="rgba(85,40,201,0.16)"/><rect x="160" y="110" width="${Math.round((sMed/7)*120)}" height="14" rx="7" fill="#5528c9"/>
      <text x="40" y="160" font-size="12.5" font-weight="800" fill="#e11d48">${tx('Napredni','Напредни')}: ${sAdv} / 4</text>
      <rect x="160" y="148" width="120" height="14" rx="7" fill="rgba(225,29,72,0.16)"/><rect x="160" y="148" width="${Math.round((sAdv/4)*120)}" height="14" rx="7" fill="#e11d48"/>
      <rect x="318" y="18" width="302" height="180" rx="14" fill="rgba(5,150,105,0.08)" stroke="${col}" stroke-width="1.8"/>
      <text x="469" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">${tx('PROCENJENI REZULTAT','ПРОЦЕЊЕНИ РЕЗУЛТАТ')}</text>
      <text x="469" y="102" text-anchor="middle" font-size="30" font-weight="800" fill="${col}">${total} / 20  (${pct}%)</text>
      <rect x="339" y="120" width="260" height="16" rx="8" fill="rgba(128,128,128,0.18)"/><rect x="339" y="120" width="${barW}" height="16" rx="8" fill="${col}"/>
      <text x="469" y="166" text-anchor="middle" font-size="11.8" font-weight="800" fill="${col}">${status}</text>
      <text x="469" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${tx('Svaki zadatak = 1 bod (5% testa) · 120 min','Сваки задатак = 1 бод (5% теста) · 120 мин')}</text>
    </svg>`;
  }

  function paint(){
    const checkedCnt=checks.filter(Boolean).length;
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivni trenažer za Malu maturu','Интерактивни тренажер за Малу матуру')}">
        <div class="wrap">
        <div class="g6-lab-card">
          <div class="g6-lab-head">
            <div>
              <p class="eyebrow">🎓 ${tx('MATURSKI TRENAŽER · 8. RAZRED','МАТУРСКИ ТРЕНАЖЕР · 8. РАЗРЕД')}</p>
              <h2>${tx('Završni ispit — brzi trenažer svih 5 oblasti i simulator bodova','Завршни испит — брзи тренажер свих 5 области и симулатор бодова')}</h2>
            </div>
            <div class="g6-lab-tabs" role="tablist">
              <button type="button" role="tab" aria-selected="${mode==='trainer'}" class="g6-lab-btn ${mode==='trainer'?'active':''}" data-mm8-mode="trainer">🎯 ${tx('Brzi trenažer','Брзи тренажер')}</button>
              <button type="button" role="tab" aria-selected="${mode==='sim'}" class="g6-lab-btn ${mode==='sim'?'active':''}" data-mm8-mode="sim">📊 ${tx('Simulator bodova','Симулатор бодова')}</button>
              <button type="button" role="tab" aria-selected="${mode==='check'}" class="g6-lab-btn ${mode==='check'?'active':''}" data-mm8-mode="check">✓ ${tx('Kontrolna lista','Контролна листа')}</button>
            </div>
          </div>
          <div class="g6-lab-body">
            ${mode==='trainer'?`
              <div class="g6-lab-tabs" style="margin-bottom:12px">
                ${Object.entries(DOM_LABELS).map(([k,lbl])=>`<button type="button" class="g6-lab-btn ${domFilter===k?'active':''}" data-mm8-dom="${k}">${lbl}</button>`).join('')}
              </div>
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q"><strong>[${DOM_LABELS[ch.dom]}]</strong> ${ch.q}</p>
                <form class="g6-lab-ch-form" data-mm8-form>
                  <input type="text" class="g6-lab-input" inputmode="decimal" autocomplete="off" placeholder="${tx('Unesi broj (npr. 28)','Унеси број (нпр. 28)')}" data-mm8-input>
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-mm8-next>↻ ${tx('Sledeći zadatak','Следећи задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Tačan niz pogodaka: ${streak} · Ukupno rešeno u sesiji: ${solvedTotal}`,`Тачан низ погодака: ${streak} · Укупно решено у сесији: ${solvedTotal}`)}</p>
              </div>
            `:mode==='sim'?`
              ${buildSimSvg()}
              <div class="g6-lab-controls">
                <label class="g6-lab-slider"><span>${tx('Osnovni nivo','Основни ниво')} (0–9): <b>${sBasic}</b></span><input type="range" min="0" max="9" step="1" value="${sBasic}" data-mm8-b></label>
                <label class="g6-lab-slider"><span>${tx('Srednji nivo','Средњи ниво')} (0–7): <b>${sMed}</b></span><input type="range" min="0" max="7" step="1" value="${sMed}" data-mm8-m></label>
                <label class="g6-lab-slider"><span>${tx('Napredni nivo','Напредни ниво')} (0–4): <b>${sAdv}</b></span><input type="range" min="0" max="4" step="1" value="${sAdv}" data-mm8-a></label>
              </div>
              <p class="g6-lab-readout">${tx('Primetite koliko vredi savršen osnovni + srednji nivo: 9 + 7 = 16/20 (80%) čak i pre naprednih zadataka!','Приметите колико вреди савршен основни + средњи ниво: 9 + 7 = 16/20 (80%) чак и пре напредних задатака!')}</p>
            `:`
              <div class="g6-lab-readout" style="text-align:left;line-height:1.8">
                <strong>${tx(`Kontrolna lista pre predaje testa (${checkedCnt}/6):`,`Контролна листа пре предаје теста (${checkedCnt}/6):`)}</strong>
                <div style="margin-top:8px;display:grid;gap:8px">
                  ${CHECKLIST.map((txt,idx)=>`<label style="display:flex;align-items:flex-start;gap:10px;cursor:pointer"><input type="checkbox" data-mm8-chk="${idx}" ${checks[idx]?'checked':''} style="margin-top:4px;width:18px;height:18px"><span>${txt}</span></label>`).join('')}
                </div>
              </div>
            `}
          </div>
        </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-mm8-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.mm8Mode;paint()}));
    slot.querySelectorAll('[data-mm8-dom]').forEach(btn=>btn.addEventListener('click',()=>{domFilter=btn.dataset.mm8Dom;nextMmCh();paint()}));
    slot.querySelector('[data-mm8-b]')?.addEventListener('input',e=>{sBasic=Number(e.target.value);paint()});
    slot.querySelector('[data-mm8-m]')?.addEventListener('input',e=>{sMed=Number(e.target.value);paint()});
    slot.querySelector('[data-mm8-a]')?.addEventListener('input',e=>{sAdv=Number(e.target.value);paint()});
    slot.querySelectorAll('[data-mm8-chk]').forEach(el=>el.addEventListener('change',e=>{checks[Number(e.target.dataset.mm8Chk)]=e.target.checked;paint()}));
    slot.querySelector('[data-mm8-next]')?.addEventListener('click',()=>{nextMmCh();paint()});
    slot.querySelector('[data-mm8-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-mm8-input]')?.value||'').trim().replace(',','.').replace('−','-');
      const val=Number(raw);
      if(!raw||!Number.isFinite(val)){
        chFeedback=tx('Unesi broj (npr. 28).','Унеси број (нпр. 28).');
      }else if(Math.abs(val-ch.ans)<1e-6){
        streak++; solvedTotal++;
        chFeedback=tx(`✅ Tačno! (Prethodni zadatak: ${fmtDec(ch.ans)}) · Niz: ${streak} · Ukupno: ${solvedTotal} — Probaj sledeći!`,`✅ Тачно! (Претходни задатак: ${fmtDec(ch.ans)}) · Низ: ${streak} · Укупно: ${solvedTotal} — Пробај следећи!`);
        nextMmCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri formulu, merne jedinice i šta tačno pita zadatak.','❌ Покушај поново! Провери формулу, мерне јединице и шта тачно пита задатак.');
      }
      paint();
    });
  }
  paint();
}

const g8LabsApi={
  hasLab(id){return SIM_LAB_LESSONS.has(id)||LIN_LAB_LESSONS.has(id)||SYS_LAB_LESSONS.has(id)||PRISM_LAB_LESSONS.has(id)||ROT_LAB_LESSONS.has(id)||MM_LAB_LESSONS.has(id)},
  mount(id,slot){
    if(SIM_LAB_LESSONS.has(id))mountSimilarityLab(id,slot);
    else if(LIN_LAB_LESSONS.has(id))mountLinearFuncLab(id,slot);
    else if(SYS_LAB_LESSONS.has(id))mountSystemsLab(id,slot);
    else if(PRISM_LAB_LESSONS.has(id))mountPrismPyramidLab(id,slot);
    else if(ROT_LAB_LESSONS.has(id))mountRotationalLab(id,slot);
    else if(MM_LAB_LESSONS.has(id))mountMalaMaturaLab(id,slot);
  }
};
if(window.MatematikONGrades?.registerGradeLabs)window.MatematikONGrades.registerGradeLabs(8,g8LabsApi);
else window.MatematikONGradeLabs=g8LabsApi;
})();
