(function(){
const INTEGER_LAB_LESSONS=new Set([
  'g6-skup-celih',
  'g6-suprotni-apsolutna',
  'g6-uporedjivanje-celih',
  'g6-sabiranje-celih',
  'g6-oduzimanje-celih',
  'g6-zagrade-celi'
]);

const TRIANGLE_LAB_LESSONS=new Set([
  'g6-pojam-vrste-trougla',
  'g6-zbir-uglova-trougla',
  'g6-spoljasnji-uglovi-trougla',
  'g6-uglovi-transverzala',
  'g6-odnos-stranica-nejednakost',
  'g6-znacajne-tacke-trougla'
]);

function sc(){return window.getSiteScript?.()==='latn'?'latn':'cyrl'}
function tx(l,c){return sc()==='latn'?l:c}
function fmt(n){return n<0?'−'+Math.abs(n):String(n)}
function par(n){return n<0?'(−'+Math.abs(n)+')':String(n)}

function mountIntegerLineLab(lessonId,slot){
  if(!slot)return;
  let mode=lessonId==='g6-suprotni-apsolutna'?'opposite':(lessonId==='g6-oduzimanje-celih'?'sub':'add');
  let valA=-4,valB=6;
  let challenge=null,streak=0,chFeedback='';

  function nextChallenge(){
    const ops=['+','-'];
    const op=ops[Math.floor(Math.random()*2)];
    const a=Math.floor(Math.random()*15)-7;
    const b=Math.floor(Math.random()*13)-6;
    const ans=op==='+'?a+b:a-b;
    challenge={a,b,op,ans};
    chFeedback='';
  }
  nextChallenge();

  function buildSvg(a,b,curMode){
    const min=-12,max=12,x0=32,x1=608,y=124;
    const px=v=>Math.round(x0+((Math.max(min,Math.min(max,v))-min)/(max-min))*(x1-x0));
    let ticks='';
    for(let v=min;v<=max;v++){
      const x=px(v);
      const major=v===0||v%2===0;
      ticks+=`<line x1="${x}" y1="${v===0?y-14:major?y-9:y-5}" x2="${x}" y2="${v===0?y+14:major?y+9:y+5}" stroke="${v===0?'#5528c9':'currentColor'}" stroke-width="${v===0?3:1.4}" opacity="${v===0?1:.6}"/>`;
      if(major)ticks+=`<text x="${x}" y="${y+28}" text-anchor="middle" font-size="11.5" font-weight="${v===0?800:700}" fill="${v<0?'#e11d48':v===0?'#5528c9':'#059669'}">${fmt(v)}</text>`;
    }
    const axis=`<line x1="16" y1="${y}" x2="624" y2="${y}" stroke="currentColor" stroke-width="2.2" opacity=".75"/>`;
    let overlay='';
    if(curMode==='opposite'){
      const xa=px(a),xo=px(-a),xz=px(0);
      overlay+=`<path d="M ${xz} ${y-10} Q ${Math.round((xz+xa)/2)} 48 ${xa} ${y-10}" fill="none" stroke="#5528c9" stroke-width="3"/>`;
      overlay+=`<path d="M ${xz} ${y-10} Q ${Math.round((xz+xo)/2)} 48 ${xo} ${y-10}" fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4"/>`;
      overlay+=`<circle cx="${xa}" cy="${y}" r="8" fill="#5528c9" stroke="#fff" stroke-width="2.5"/><text x="${xa}" y="${y-22}" text-anchor="middle" font-size="13" font-weight="800" fill="#5528c9">A(${fmt(a)})</text>`;
      overlay+=`<circle cx="${xo}" cy="${y}" r="8" fill="#10b981" stroke="#fff" stroke-width="2.5"/><text x="${xo}" y="${y-38}" text-anchor="middle" font-size="13" font-weight="800" fill="#10b981">−a = ${fmt(-a)}</text>`;
    }else{
      const step=curMode==='add'?b:-b;
      const res=a+step;
      const xa=px(a),xr=px(res),mx=Math.round((xa+xr)/2);
      const col=step>=0?'#059669':'#e11d48';
      overlay+=`<path d="M ${xa} ${y-10} Q ${mx} 36 ${xr} ${y-10}" fill="none" stroke="${col}" stroke-width="3.4"/>`;
      overlay+=`<circle cx="${xa}" cy="${y}" r="7.5" fill="#5528c9" stroke="#fff" stroke-width="2"/><text x="${xa}" y="${y-20}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5528c9">${fmt(a)}</text>`;
      overlay+=`<circle cx="${xr}" cy="${y}" r="8.5" fill="${col}" stroke="#fff" stroke-width="2.5"/><text x="${xr}" y="${y-22}" text-anchor="middle" font-size="13" font-weight="800" fill="${col}">${fmt(res)}</text>`;
      overlay+=`<text x="${mx}" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="${col}">${step>=0?'+'+step:'−'+Math.abs(step)} (${step>=0?tx('udesno','удесно'):tx('ulevo','улево')})</text>`;
    }
    return `<svg class="g6-lab-svg" viewBox="0 0 640 175" role="img" aria-label="${tx('Interaktivna brojevna prava celih brojeva','Интерактивна бројевна права целих бројева')}">${axis}${ticks}${overlay}</svg>`;
  }

  function paint(){
    const resAdd=valA+valB,resSub=valA-valB;
    const isChallenge=mode==='challenge';
    const explanation=mode==='opposite'
      ? tx(`Suprotan broj od ${fmt(valA)} je ${fmt(-valA)}. Oba su na istom rastojanju od nule: |${fmt(valA)}| = |${fmt(-valA)}| = ${Math.abs(valA)}.`,`Супротан број од ${fmt(valA)} је ${fmt(-valA)}. Оба су на истом растојању од нуле: |${fmt(valA)}| = |${fmt(-valA)}| = ${Math.abs(valA)}.`)
      : mode==='add'
        ? `${par(valA)} + ${par(valB)} = <strong>${fmt(resAdd)}</strong> · ${tx(`Od ${fmt(valA)} krećemo ${Math.abs(valB)} koraka ${valB>=0?'udesno':'ulevo'}.`,`Од ${fmt(valA)} крећемо ${Math.abs(valB)} корака ${valB>=0?'удесно':'улево'}.`)}`
        : `${par(valA)} − ${par(valB)} = ${par(valA)} + ${par(-valB)} = <strong>${fmt(resSub)}</strong> · ${tx(`Rastojanje d(A, B) = |${fmt(valA)} − ${par(valB)}| = ${Math.abs(resSub)}.`,`Растојање d(A, B) = |${fmt(valA)} − ${par(valB)}| = ${Math.abs(resSub)}.`)}`;

    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija: Brojevna prava celih brojeva','Интерактивна лабораторија: Бројевна права целих бројева')}">
        <div class="wrap">
          <div class="g6-lab-card">
            <div class="g6-lab-head">
              <div>
                <p class="eyebrow">🧪 ${tx('INTERAKTIVNA LABORATORIJA · 6. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 6. РАЗРЕД')}</p>
                <h2>${tx('Brojevna prava celih brojeva','Бројевна права целих бројева')}</h2>
              </div>
              <div class="g6-lab-tabs" role="tablist">
                <button type="button" class="g6-lab-btn ${mode==='opposite'?'active':''}" data-lab-mode="opposite">${tx('Suprotni i |x|','Супротни и |x|')}</button>
                <button type="button" class="g6-lab-btn ${mode==='add'?'active':''}" data-lab-mode="add">${tx('Sabiranje a + b','Сабирање a + b')}</button>
                <button type="button" class="g6-lab-btn ${mode==='sub'?'active':''}" data-lab-mode="sub">${tx('Oduzimanje a − b','Одузимање a − b')}</button>
                <button type="button" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-lab-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
              </div>
            </div>
            ${!isChallenge?`
              ${buildSvg(valA,valB,mode)}
              <div class="g6-lab-controls">
                <label><span>a = <b>${fmt(valA)}</b></span><input type="range" min="-8" max="8" value="${valA}" data-lab-a></label>
                ${mode!=='opposite'?`<label><span>b = <b>${fmt(valB)}</b></span><input type="range" min="-8" max="8" value="${valB}" data-lab-b></label>`:''}
              </div>
              <p class="g6-lab-readout">${explanation}</p>
            `:`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q">${tx('Izračunaj u glavi pomoću brojevne prave:','Израчунај у глави помоћу бројевне праве:')} <strong>${par(challenge.a)} ${challenge.op==='+'?'+':'−'} ${par(challenge.b)} = ?</strong></p>
                <form class="g6-lab-ch-form" data-lab-ch-form>
                  <input type="text" inputmode="text" autocomplete="off" placeholder="${tx('Upiši ceo broj…','Упиши цео број…')}" data-lab-ch-input>
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-lab-ch-next>↻ ${tx('Novi zadatak','Нови задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Niz tačnih pogodaka: ${streak}`,`Низ тачних погодака: ${streak}`)}</p>
              </div>
            `}
          </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-lab-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.labMode;paint()}));
    slot.querySelector('[data-lab-a]')?.addEventListener('input',e=>{valA=Number(e.target.value);paint()});
    slot.querySelector('[data-lab-b]')?.addEventListener('input',e=>{valB=Number(e.target.value);paint()});
    slot.querySelector('[data-lab-ch-next]')?.addEventListener('click',()=>{nextChallenge();paint()});
    slot.querySelector('[data-lab-ch-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-lab-ch-input]')?.value||'').trim().replace(/[−–—]/g,'-');
      const num=Number(raw);
      if(!Number.isFinite(num)||raw===''){
        chFeedback=tx('Unesi ceo broj (npr. -5 ili 3).','Унеси цео број (нпр. -5 или 3).');
      }else if(num===challenge.ans){
        streak++;
        chFeedback=tx(`✅ Tačno! ${par(challenge.a)} ${challenge.op==='+'?'+':'−'} ${par(challenge.b)} = ${fmt(challenge.ans)} · Niz: ${streak}`,`✅ Тачно! ${par(challenge.a)} ${challenge.op==='+'?'+':'−'} ${par(challenge.b)} = ${fmt(challenge.ans)} · Низ: ${streak}`);
        nextChallenge();
      }else{
        streak=0;
        chFeedback=tx(`❌ Pokušaj ponovo! Zamisli skok od ${fmt(challenge.a)} na brojevnoj pravoj.`,`❌ Покушај поново! Замисли скок од ${fmt(challenge.a)} на бројевној правој.`);
      }
      paint();
    });
  }

  paint();
}

function mountTriangleLab(lessonId,slot){
  if(!slot)return;
  let mode=lessonId==='g6-odnos-stranica-nejednakost'?'sides':(lessonId==='g6-uglovi-transverzala'?'trans':'angles');
  let alpha=55,beta=65;
  let sA=6,sB=8,sC=10;
  let tAng=62;
  let ch=null,streak=0,chFeedback='';

  function nextTriChallenge(){
    const kind=Math.floor(Math.random()*3);
    if(kind===0){
      const a=25+Math.floor(Math.random()*55);
      const b=25+Math.floor(Math.random()*55);
      ch={qLat:`Dva ugla trougla su ${a}° i ${b}°. Koliki je treći ugao γ (u stepenima)?`,qCyrl:`Два угла троугла су ${a}° и ${b}°. Колики је трећи угао γ (у степенима)?`,ans:180-a-b};
    }else if(kind===1){
      const a=30+Math.floor(Math.random()*50);
      const b=30+Math.floor(Math.random()*50);
      ch={qLat:`Unutrašnji uglovi su α = ${a}° i γ = ${b}°. Koliki je spoljašnji ugao β₁?`,qCyrl:`Унутрашњи углови су α = ${a}° и γ = ${b}°. Колики је спољашњи угао β₁?`,ans:a+b};
    }else{
      const a=35+Math.floor(Math.random()*110);
      ch={qLat:`Na paralelnim pravama p ∥ q jedan unutrašnji ugao je ${a}°. Koliki je njemu SUPROTAN unutrašnji ugao?`,qCyrl:`На паралелним правама p ∥ q један унутрашњи угао је ${a}°. Колики је њему СУПРОТАН унутрашњи угао?`,ans:180-a};
    }
    chFeedback='';
  }
  nextTriChallenge();

  function buildAnglesSvg(aDeg,bDeg){
    const gDeg=180-aDeg-bDeg;
    const rad=d=>d*Math.PI/180;
    const baseLen=260;
    const ax=130,ay=168,bx=ax+baseLen,by=ay;
    const sinG=Math.sin(rad(gDeg));
    const bSide=baseLen*Math.sin(rad(bDeg))/sinG;
    let cx=ax+bSide*Math.cos(rad(aDeg));
    let cy=ay-bSide*Math.sin(rad(aDeg));
    // Clamp nicely inside viewBox while keeping clean shape
    const minY=26;
    if(cy<minY){
      const scale=(ay-minY)/(ay-cy);
      cx=ax+(cx-ax)*scale;
      cy=minY;
    }
    if(cx<36)cx=36;
    if(cx>540)cx=540;
    const extLine=`<line x1="${bx}" y1="${by}" x2="${bx+110}" y2="${by}" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="6 4"/>`;
    const tri=`<polygon points="${ax},${ay} ${bx},${by} ${cx.toFixed(1)},${cy.toFixed(1)}" fill="rgba(13,110,122,0.16)" stroke="#0d6e7a" stroke-width="3" stroke-linejoin="round"/>`;
    const dots=`<circle cx="${ax}" cy="${ay}" r="5" fill="#0d6e7a"/><circle cx="${bx}" cy="${by}" r="5" fill="#5528c9"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="#e11d48"/>`;
    const lbls=`
      <text x="${ax-14}" y="${ay+18}" font-size="13" font-weight="800" fill="currentColor">A (α = ${aDeg}°)</text>
      <text x="${bx-24}" y="${by+18}" font-size="13" font-weight="800" fill="currentColor">B (β = ${bDeg}°)</text>
      <text x="${cx.toFixed(1)}" y="${Math.max(18,cy-10).toFixed(1)}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#e11d48">C (γ = ${gDeg}°)</text>
      <text x="${bx+58}" y="${by-10}" text-anchor="middle" font-size="13" font-weight="800" fill="#e11d48">β₁ = ${180-bDeg}°</text>
    `;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 205" role="img" aria-label="${tx('Interaktivni trougao — uglovi','Интерактивни троугао — углови')}">${extLine}${tri}${dots}${lbls}</svg>`;
  }

  function buildSidesSvg(a,b,c){
    const valid=(a+b>c)&&(a+c>b)&&(b+c>a);
    const scale=22;
    const ax=150,ay=166,bx=ax+c*scale,by=ay;
    if(valid){
      const cosA=(b*b+c*c-a*a)/(2*b*c);
      const sinA=Math.sqrt(Math.max(0,1-cosA*cosA));
      const cx=ax+b*scale*cosA;
      const cy=ay-b*scale*sinA;
      const clampedY=Math.max(24,cy);
      return `<svg class="g6-lab-svg" viewBox="0 0 640 205" role="img" aria-label="${tx('Test nejednakosti trougla','Тест неједнакости троугла')}">
        <polygon points="${ax},${ay} ${bx},${by} ${cx.toFixed(1)},${clampedY.toFixed(1)}" fill="rgba(5,150,105,0.16)" stroke="#059669" stroke-width="3" stroke-linejoin="round"/>
        <text x="${((ax+bx)/2).toFixed(1)}" y="${ay+20}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0d6e7a">c = ${c} cm</text>
        <text x="${((ax+cx)/2-14).toFixed(1)}" y="${((ay+clampedY)/2).toFixed(1)}" text-anchor="end" font-size="13.5" font-weight="800" fill="#5528c9">b = ${b} cm</text>
        <text x="${((bx+cx)/2+14).toFixed(1)}" y="${((by+clampedY)/2).toFixed(1)}" text-anchor="start" font-size="13.5" font-weight="800" fill="#e11d48">a = ${a} cm</text>
        <text x="530" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">✓ ${tx('POSTOJI','ПОСТОЈИ')}</text>
      </svg>`;
    }
    const leftEndX=ax+b*scale*0.92,leftEndY=ay-b*scale*0.35;
    const rightEndX=bx-a*scale*0.92,rightEndY=by-a*scale*0.35;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 205" role="img" aria-label="${tx('Trougao ne postoji','Троугао не постоји')}">
      <line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#0d6e7a" stroke-width="3.4"/>
      <line x1="${ax}" y1="${ay}" x2="${leftEndX.toFixed(1)}" y2="${leftEndY.toFixed(1)}" stroke="#5528c9" stroke-width="3.2" stroke-dasharray="6 4"/>
      <line x1="${bx}" y1="${by}" x2="${rightEndX.toFixed(1)}" y2="${rightEndY.toFixed(1)}" stroke="#e11d48" stroke-width="3.2" stroke-dasharray="6 4"/>
      <circle cx="${leftEndX.toFixed(1)}" cy="${leftEndY.toFixed(1)}" r="5" fill="#5528c9"/>
      <circle cx="${rightEndX.toFixed(1)}" cy="${rightEndY.toFixed(1)}" r="5" fill="#e11d48"/>
      <text x="${((ax+bx)/2).toFixed(1)}" y="${ay+20}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0d6e7a">c = ${c} cm</text>
      <text x="320" y="38" text-anchor="middle" font-size="14" font-weight="800" fill="#e11d48">✕ ${tx('NE POSTOJI — dve kraće stranice ne mogu da se spoje!','НЕ ПОСТОЈИ — две краће странице не могу да се споје!')}</text>
    </svg>`;
  }

  function buildTransSvg(aDeg){
    const bDeg=180-aDeg;
    const rad=aDeg*Math.PI/180;
    const cx=320,y1=68,y2=142;
    const dx=Math.cos(rad)/Math.sin(rad);
    const xTop=cx+dx*58,xBot=cx-dx*100;
    const x1=cx+dx*(105-y1),x2=cx+dx*(105-y2);
    return `<svg class="g6-lab-svg" viewBox="0 0 640 205" role="img" aria-label="${tx('Uglovi na transverzali','Углови на трансверзали')}">
      <line x1="60" y1="${y1}" x2="580" y2="${y1}" stroke="#0d6e7a" stroke-width="3"/>
      <line x1="60" y1="${y2}" x2="580" y2="${y2}" stroke="#0d6e7a" stroke-width="3"/>
      <line x1="${xTop.toFixed(1)}" y1="22" x2="${xBot.toFixed(1)}" y2="188" stroke="#5528c9" stroke-width="3"/>
      <text x="72" y="${y1-10}" font-size="13.5" font-weight="800" fill="#0d6e7a">p ∥ q</text>
      <text x="72" y="${y2-10}" font-size="13.5" font-weight="800" fill="#0d6e7a">q</text>
      <text x="${(x1+24).toFixed(1)}" y="${y1-10}" font-size="14" font-weight="800" fill="#e11d48">${aDeg}°</text>
      <text x="${(x1-46).toFixed(1)}" y="${y1-10}" font-size="14" font-weight="800" fill="#059669">${bDeg}°</text>
      <text x="${(x1-46).toFixed(1)}" y="${y1+20}" font-size="14" font-weight="800" fill="#e11d48">${aDeg}°</text>
      <text x="${(x1+24).toFixed(1)}" y="${y1+20}" font-size="14" font-weight="800" fill="#059669">${bDeg}°</text>
      <text x="${(x2+24).toFixed(1)}" y="${y2-10}" font-size="14" font-weight="800" fill="#e11d48">${aDeg}°</text>
      <text x="${(x2-46).toFixed(1)}" y="${y2-10}" font-size="14" font-weight="800" fill="#059669">${bDeg}°</text>
      <text x="${(x2-46).toFixed(1)}" y="${y2+20}" font-size="14" font-weight="800" fill="#e11d48">${aDeg}°</text>
      <text x="${(x2+24).toFixed(1)}" y="${y2+20}" font-size="14" font-weight="800" fill="#059669">${bDeg}°</text>
    </svg>`;
  }

  function paint(){
    const gamma=180-alpha-beta;
    const maxA=Math.max(alpha,beta,gamma);
    const kindAng=maxA===90?tx('pravougli','правоугли'):(maxA>90?tx('tupougli','тупоугли'):tx('oštrougli','оштроугли'));
    const kindSide=(alpha===beta&&beta===gamma)?tx('jednakostranični','једнакостранични'):((alpha===beta||beta===gamma||alpha===gamma)?tx('jednakokraki','једнакокраки'):tx('raznostranični','разностранични'));
    const sidesArr=[sA,sB,sC].sort((x,y)=>x-y);
    const sidesOk=sidesArr[0]+sidesArr[1]>sidesArr[2];
    const isChallenge=mode==='challenge';

    const readout=mode==='angles'
      ? `α + β + γ = ${alpha}° + ${beta}° + ${gamma}° = <strong>180°</strong> · ${tx('Vrsta:','Врста:')} <strong>${kindAng}, ${kindSide}</strong> · β₁ = α + γ = <strong>${alpha+gamma}°</strong>.`
      : mode==='sides'
        ? (sidesOk
            ? `✅ ${sidesArr[0]} + ${sidesArr[1]} = ${sidesArr[0]+sidesArr[1]} > ${sidesArr[2]} ⇒ <strong>${tx('Trougao postoji!','Троугао постоји!')}</strong> ${tx('Obim:','Обим:')} O = ${sA+sB+sC} cm.`
            : `❌ ${sidesArr[0]} + ${sidesArr[1]} = ${sidesArr[0]+sidesArr[1]} ≤ ${sidesArr[2]} ⇒ <strong>${tx('Trougao NE postoji!','Троугао НЕ постоји!')}</strong> ${tx('Zbir dve kraće stranice mora biti strogo veći od najduže.','Збир две краће странице мора бити строго већи од најдуже.')}`)
        : `${tx('Saglasni i naizmenični:','Сагласни и наизменични:')} <strong>${tAng}°</strong> · ${tx('Suprotni (suplementni):','Супротни (суплементни):')} <strong>${180-tAng}°</strong> (${tAng}° + ${180-tAng}° = 180°).`;

    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija: Interaktivni trougao','Интерактивна лабораторија: Интерактивни троугао')}">
        <div class="wrap">
          <div class="g6-lab-card">
            <div class="g6-lab-head">
              <div>
                <p class="eyebrow">📐 ${tx('INTERAKTIVNA LABORATORIJA · 6. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 6. РАЗРЕД')}</p>
                <h2>${tx('Interaktivni trougao i uglovi','Интерактивни троугао и углови')}</h2>
              </div>
              <div class="g6-lab-tabs" role="tablist">
                <button type="button" class="g6-lab-btn ${mode==='angles'?'active':''}" data-tlab-mode="angles">${tx('Uglovi (180°)','Углови (180°)')}</button>
                <button type="button" class="g6-lab-btn ${mode==='sides'?'active':''}" data-tlab-mode="sides">${tx('Nejednakost stranica','Неједнакост страница')}</button>
                <button type="button" class="g6-lab-btn ${mode==='trans'?'active':''}" data-tlab-mode="trans">${tx('Transverzala p ∥ q','Трансверзала p ∥ q')}</button>
                <button type="button" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-tlab-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
              </div>
            </div>
            ${!isChallenge?`
              ${mode==='angles'?buildAnglesSvg(alpha,beta):(mode==='sides'?buildSidesSvg(sA,sB,sC):buildTransSvg(tAng))}
              <div class="g6-lab-controls">
                ${mode==='angles'?`
                  <label><span>α = <b>${alpha}°</b></span><input type="range" min="15" max="140" value="${alpha}" data-tlab-a></label>
                  <label><span>β = <b>${beta}°</b></span><input type="range" min="15" max="${Math.max(15,165-alpha)}" value="${beta}" data-tlab-b></label>
                `:mode==='sides'?`
                  <label><span>a = <b>${sA} cm</b></span><input type="range" min="2" max="12" value="${sA}" data-tlab-sa></label>
                  <label><span>b = <b>${sB} cm</b></span><input type="range" min="2" max="12" value="${sB}" data-tlab-sb></label>
                  <label><span>c = <b>${sC} cm</b></span><input type="range" min="2" max="12" value="${sC}" data-tlab-sc></label>
                `:`
                  <label><span>α = <b>${tAng}°</b></span><input type="range" min="25" max="155" value="${tAng}" data-tlab-t></label>
                `}
              </div>
              <p class="g6-lab-readout">${readout}</p>
            `:`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q">${tx(ch.qLat,ch.qCyrl)}</p>
                <form class="g6-lab-ch-form" data-tlab-ch-form>
                  <input type="text" inputmode="numeric" autocomplete="off" placeholder="${tx('Upiši ugao u stepenima…','Упиши угао у степенима…')}" data-tlab-ch-input>
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-tlab-ch-next>↻ ${tx('Novi zadatak','Нови задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Niz tačnih pogodaka: ${streak}`,`Низ тачних погодака: ${streak}`)}</p>
              </div>
            `}
          </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-tlab-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.tlabMode;paint()}));
    slot.querySelector('[data-tlab-a]')?.addEventListener('input',e=>{alpha=Number(e.target.value);if(alpha+beta>165)beta=165-alpha;paint()});
    slot.querySelector('[data-tlab-b]')?.addEventListener('input',e=>{beta=Number(e.target.value);paint()});
    slot.querySelector('[data-tlab-sa]')?.addEventListener('input',e=>{sA=Number(e.target.value);paint()});
    slot.querySelector('[data-tlab-sb]')?.addEventListener('input',e=>{sB=Number(e.target.value);paint()});
    slot.querySelector('[data-tlab-sc]')?.addEventListener('input',e=>{sC=Number(e.target.value);paint()});
    slot.querySelector('[data-tlab-t]')?.addEventListener('input',e=>{tAng=Number(e.target.value);paint()});
    slot.querySelector('[data-tlab-ch-next]')?.addEventListener('click',()=>{nextTriChallenge();paint()});
    slot.querySelector('[data-tlab-ch-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-tlab-ch-input]')?.value||'').trim().replace(/°/g,'');
      const num=Number(raw);
      if(!Number.isFinite(num)||raw===''){
        chFeedback=tx('Unesi broj stepeni (npr. 65).','Унеси број степени (нпр. 65).');
      }else if(num===ch.ans){
        streak++;
        chFeedback=tx(`✅ Tačno! Odgovor je ${ch.ans}° · Niz: ${streak}`,`✅ Тачно! Одговор је ${ch.ans}° · Низ: ${streak}`);
        nextTriChallenge();
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Podseti se pravila 180° i spoljašnjeg ugla.','❌ Покушај поново! Подсети се правила 180° и спољашњег угла.');
      }
      paint();
    });
  }

  paint();
}

window.MatematikONGradeLabs={
  hasLab(id){return INTEGER_LAB_LESSONS.has(id)||TRIANGLE_LAB_LESSONS.has(id)},
  mount(id,slot){
    if(INTEGER_LAB_LESSONS.has(id))mountIntegerLineLab(id,slot);
    else if(TRIANGLE_LAB_LESSONS.has(id))mountTriangleLab(id,slot);
  }
};
})();
