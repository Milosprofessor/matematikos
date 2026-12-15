(function(){
const INTEGER_LAB_LESSONS=new Set([
  'g6-skup-celih',
  'g6-suprotni-apsolutna',
  'g6-uporedjivanje-celih',
  'g6-sabiranje-celih',
  'g6-oduzimanje-celih',
  'g6-zagrade-celi'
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

window.MatematikONGradeLabs={
  hasLab(id){return INTEGER_LAB_LESSONS.has(id)},
  mount(id,slot){
    if(INTEGER_LAB_LESSONS.has(id))mountIntegerLineLab(id,slot);
  }
};
})();
