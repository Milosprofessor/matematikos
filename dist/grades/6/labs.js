(function(){
const INTEGER_LAB_LESSONS=new Set([
  'g6-skup-celih',
  'g6-suprotni-apsolutna',
  'g6-uporedjivanje-celih',
  'g6-sabiranje-celih',
  'g6-oduzimanje-celih',
  'g6-zagrade-celi',
  'g6-mnozenje-celih',
  'g6-deljenje-celih',
  'g6-izrazi-celi',
  'g6-jednacine-celi'
]);

const TRIANGLE_LAB_LESSONS=new Set([
  'g6-pojam-vrste-trougla',
  'g6-zbir-uglova-trougla',
  'g6-spoljasnji-uglovi-trougla',
  'g6-uglovi-transverzala',
  'g6-odnos-stranica-nejednakost',
  'g6-podudarnost-trouglova',
  'g6-znacajne-tacke-trougla',
  'g6-konstrukcije-trouglova'
]);

const RATIONAL_LAB_LESSONS=new Set([
  'g6-skup-racionalnih',
  'g6-suprotni-apsolutna-q',
  'g6-ekvivalentni-decimalni',
  'g6-uporedjivanje-q',
  'g6-sabiranje-oduzimanje-q',
  'g6-mnozenje-q',
  'g6-deljenje-q',
  'g6-izrazi-q',
  'g6-jednacine-q',
  'g6-nejednacine-q'
]);

const QUAD_LAB_LESSONS=new Set([
  'g6-cetvorougao-uglovi',
  'g6-paralelogram-osobine',
  'g6-pravougaonik-romb-kvadrat',
  'g6-trapez-srednja-linija',
  'g6-deltoid',
  'g6-osna-centralna-simetrija',
  'g6-vektori-translacija',
  'g6-konstrukcije-cetvorouglova'
]);

const AREA_LAB_LESSONS=new Set([
  'g6-merenje-povrsine-jedinice',
  'g6-povrsina-pravougaonika-paralelograma',
  'g6-povrsina-trougla',
  'g6-povrsina-trapeza',
  'g6-povrsina-romba-deltoida',
  'g6-povrsina-slozenih-figura'
]);

const PROP_LAB_LESSONS=new Set([
  'g6-koordinatni-sistem',
  'g6-razmera-proporcija',
  'g6-direktna-proporcionalnost',
  'g6-obrnuta-proporcionalnost',
  'g6-procenti-primena',
  'g6-tabele-dijagrami-podaci'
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

  function nextChallenge(keepFeedback=false){
    const ops=['+','-'];
    const op=ops[Math.floor(Math.random()*2)];
    const a=Math.floor(Math.random()*15)-7;
    const b=Math.floor(Math.random()*13)-6;
    const ans=op==='+'?a+b:a-b;
    challenge={a,b,op,ans};
    if(!keepFeedback)chFeedback='';
  }
  nextChallenge();

  function buildSvg(a,b,curMode){
    const rawRes=curMode==='opposite'?-a:(curMode==='add'?a+b:a-b);
    const lim=Math.max(12,Math.ceil(Math.max(Math.abs(a),Math.abs(rawRes))/2)*2);
    const min=-lim,max=lim,x0=32,x1=608,y=124;
    const px=v=>Math.round(x0+((v-min)/(max-min))*(x1-x0));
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
      const closePts=Math.abs(xa-xr)<42;
      overlay+=`<circle cx="${xa}" cy="${y}" r="7.5" fill="#5528c9" stroke="#fff" stroke-width="2"/><text x="${xa}" y="${closePts?y-36:y-20}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5528c9">${fmt(a)}</text>`;
      overlay+=`<circle cx="${xr}" cy="${y}" r="8.5" fill="${col}" stroke="#fff" stroke-width="2.5"/><text x="${xr}" y="${y-20}" text-anchor="middle" font-size="13" font-weight="800" fill="${col}">${fmt(res)}</text>`;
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
                <button type="button" role="tab" aria-selected="${mode==='opposite'}" class="g6-lab-btn ${mode==='opposite'?'active':''}" data-lab-mode="opposite">${tx('Suprotni i |x|','Супротни и |x|')}</button>
                <button type="button" role="tab" aria-selected="${mode==='add'}" class="g6-lab-btn ${mode==='add'?'active':''}" data-lab-mode="add">${tx('Sabiranje a + b','Сабирање a + b')}</button>
                <button type="button" role="tab" aria-selected="${mode==='sub'}" class="g6-lab-btn ${mode==='sub'?'active':''}" data-lab-mode="sub">${tx('Oduzimanje a − b','Одузимање a − b')}</button>
                <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-lab-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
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
        nextChallenge(true);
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

  function nextTriChallenge(keepFeedback=false){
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
    if(!keepFeedback)chFeedback='';
  }
  nextTriChallenge();

  function buildAnglesSvg(aDeg,bDeg){
    const gDeg=180-aDeg-bDeg;
    const rad=d=>d*Math.PI/180;
    let baseLen=260;
    const sinG=Math.sin(rad(gDeg));
    let bSide=baseLen*Math.sin(rad(bDeg))/sinG;
    let h=bSide*Math.sin(rad(aDeg));
    let dxC=bSide*Math.cos(rad(aDeg));
    const ay=168,minY=26,maxH=ay-minY;
    if(h>maxH){
      const sc=maxH/h;
      baseLen*=sc;
      bSide*=sc;
      h*=sc;
      dxC*=sc;
    }
    const minRelX=Math.min(0,dxC),maxRelX=Math.max(baseLen,dxC);
    const spanW=maxRelX-minRelX;
    if(spanW>440){
      const sc=440/spanW;
      baseLen*=sc;
      h*=sc;
      dxC*=sc;
    }
    const ax=Math.round(280-((Math.min(0,dxC)+Math.max(baseLen,dxC))/2));
    const bx=ax+baseLen,by=ay;
    const cx=ax+dxC,cy=ay-h;
    const extLine=`<line x1="${bx.toFixed(1)}" y1="${by}" x2="${Math.min(620,bx+100).toFixed(1)}" y2="${by}" stroke="#e11d48" stroke-width="2.4" stroke-dasharray="6 4"/>`;
    const tri=`<polygon points="${ax},${ay} ${bx.toFixed(1)},${by} ${cx.toFixed(1)},${cy.toFixed(1)}" fill="rgba(13,110,122,0.16)" stroke="#0d6e7a" stroke-width="3" stroke-linejoin="round"/>`;
    const dots=`<circle cx="${ax}" cy="${ay}" r="5" fill="#0d6e7a"/><circle cx="${bx.toFixed(1)}" cy="${by}" r="5" fill="#5528c9"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="#e11d48"/>`;
    const lbls=`
      <text x="${ax-14}" y="${ay+18}" font-size="13" font-weight="800" fill="currentColor">A (α = ${aDeg}°)</text>
      <text x="${(bx-24).toFixed(1)}" y="${by+18}" font-size="13" font-weight="800" fill="currentColor">B (β = ${bDeg}°)</text>
      <text x="${cx.toFixed(1)}" y="${Math.max(18,cy-10).toFixed(1)}" text-anchor="middle" font-size="13.5" font-weight="800" fill="#e11d48">C (γ = ${gDeg}°)</text>
      <text x="${Math.min(585,bx+54).toFixed(1)}" y="${by-10}" text-anchor="middle" font-size="13" font-weight="800" fill="#e11d48">β₁ = ${180-bDeg}°</text>
    `;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 205" role="img" aria-label="${tx('Interaktivni trougao — uglovi','Интерактивни троугао — углови')}">${extLine}${tri}${dots}${lbls}</svg>`;
  }

  function buildSidesSvg(a,b,c){
    const valid=(a+b>c)&&(a+c>b)&&(b+c>a);
    const scale=22;
    const ay=166;
    if(valid){
      const ax=Math.round(320-(c*scale)/2),bx=ax+c*scale,by=ay;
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
    const sides=[{n:'a',v:a,col:'#e11d48'},{n:'b',v:b,col:'#5528c9'},{n:'c',v:c,col:'#0d6e7a'}].sort((x,y)=>y.v-x.v);
    const longest=sides[0],s1=sides[1],s2=sides[2];
    const baseW=longest.v*scale;
    const ax=Math.round(320-baseW/2),bx=ax+baseW,by=ay;
    const leftEndX=ax+s1.v*scale*0.92,leftEndY=ay-s1.v*scale*0.35;
    const rightEndX=bx-s2.v*scale*0.92,rightEndY=by-s2.v*scale*0.35;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 205" role="img" aria-label="${tx('Trougao ne postoji','Троугао не постоји')}">
      <line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${longest.col}" stroke-width="3.4"/>
      <line x1="${ax}" y1="${ay}" x2="${leftEndX.toFixed(1)}" y2="${leftEndY.toFixed(1)}" stroke="${s1.col}" stroke-width="3.2" stroke-dasharray="6 4"/>
      <line x1="${bx}" y1="${by}" x2="${rightEndX.toFixed(1)}" y2="${rightEndY.toFixed(1)}" stroke="${s2.col}" stroke-width="3.2" stroke-dasharray="6 4"/>
      <circle cx="${leftEndX.toFixed(1)}" cy="${leftEndY.toFixed(1)}" r="5" fill="${s1.col}"/>
      <circle cx="${rightEndX.toFixed(1)}" cy="${rightEndY.toFixed(1)}" r="5" fill="${s2.col}"/>
      <text x="${((ax+bx)/2).toFixed(1)}" y="${ay+20}" text-anchor="middle" font-size="13.5" font-weight="800" fill="${longest.col}">${longest.n} = ${longest.v} cm</text>
      <text x="${leftEndX.toFixed(1)}" y="${(leftEndY-10).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="800" fill="${s1.col}">${s1.n} = ${s1.v}</text>
      <text x="${rightEndX.toFixed(1)}" y="${(rightEndY-10).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="800" fill="${s2.col}">${s2.n} = ${s2.v}</text>
      <text x="320" y="38" text-anchor="middle" font-size="14" font-weight="800" fill="#e11d48">✕ ${tx('NE POSTOJI — dve kraće stranice ne mogu da se spoje!','НЕ ПОСТОЈИ — две краће странице не могу да се споје!')}</text>
    </svg>`;
  }

  function buildTransSvg(aDeg){
    const bDeg=180-aDeg;
    const rad=aDeg*Math.PI/180;
    const cx=320,y1=68,y2=142,yMid=105;
    const dx=Math.cos(rad)/Math.sin(rad);
    const xTop=cx+dx*(yMid-22),xBot=cx-dx*(188-yMid);
    const x1=cx+dx*(yMid-y1),x2=cx+dx*(yMid-y2);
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
                <button type="button" role="tab" aria-selected="${mode==='angles'}" class="g6-lab-btn ${mode==='angles'?'active':''}" data-tlab-mode="angles">${tx('Uglovi (180°)','Углови (180°)')}</button>
                <button type="button" role="tab" aria-selected="${mode==='sides'}" class="g6-lab-btn ${mode==='sides'?'active':''}" data-tlab-mode="sides">${tx('Nejednakost stranica','Неједнакост страница')}</button>
                <button type="button" role="tab" aria-selected="${mode==='trans'}" class="g6-lab-btn ${mode==='trans'?'active':''}" data-tlab-mode="trans">${tx('Transverzala p ∥ q','Трансверзала p ∥ q')}</button>
                <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-tlab-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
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
        nextTriChallenge(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Podseti se pravila 180° i spoljašnjeg ugla.','❌ Покушај поново! Подсети се правила 180° и спољашњег угла.');
      }
      paint();
    });
  }

  paint();
}

function mountRationalLab(lessonId,slot){
  if(!slot)return;
  let mode=lessonId==='g6-uporedjivanje-q'?'compare':(lessonId==='g6-ekvivalentni-decimalni'?'reduce':'line');
  let numA=-5,denA=4;
  let cNum1=-3,cDen1=4,cNum2=-2,cDen2=3;
  let redBase=0,redK=4;
  const bases=[[-3,4],[-2,5],[5,6],[-3,8],[4,7]];
  let ch=null,streak=0,chFeedback='';

  const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t}return a||1};
  const lcm=(a,b)=>Math.abs(a*b)/gcd(a,b);
  const fStr=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?fmt(n):`${n<0?'−':''}${Math.abs(n)}/${d}`};

  function nextQChallenge(keepFeedback=false){
    const pool=[
      {qLat:'Izračunaj: −3/4 + 1/2 = ? (upiši razlomak npr. -1/4 ili -0,25)',qCyrl:'Израчунај: −3/4 + 1/2 = ? (упиши разломак нпр. -1/4 или -0,25)',ans:-0.25},
      {qLat:'Izračunaj: (−2/3) · (−3/4) = ?',qCyrl:'Израчунај: (−2/3) · (−3/4) = ?',ans:0.5},
      {qLat:'Izračunaj: (−5/6) : (5/3) = ?',qCyrl:'Израчунај: (−5/6) : (5/3) = ?',ans:-0.5},
      {qLat:'Izračunaj: −|−7/4| + 3/4 = ?',qCyrl:'Израчунај: −|−7/4| + 3/4 = ?',ans:-1},
      {qLat:'Zapiši −3/8 kao decimalni broj (npr. -0,375):',qCyrl:'Запиши −3/8 као децимални број (нпр. -0,375):',ans:-0.375},
      {qLat:'Izračunaj: −1,5 − (−2,25) = ?',qCyrl:'Израчунај: −1,5 − (−2,25) = ?',ans:0.75}
    ];
    ch=pool[Math.floor(Math.random()*pool.length)];
    if(!keepFeedback)chFeedback='';
  }
  nextQChallenge();

  function isTerminatingDec(n,d){
    const g=gcd(n,d);
    let r=Math.abs(d/g);
    while(r%2===0)r/=2;
    while(r%5===0)r/=5;
    return r===1;
  }

  function buildLineSvg(n,d){
    const val=n/d;
    const lim=Math.max(3,Math.ceil(Math.abs(val))+1);
    const x0=36,x1=604,y=118;
    const px=v=>Math.round(x0+((v+lim)/(2*lim))*(x1-x0));
    let ticks='';
    for(let v=-lim;v<=lim;v++){
      const x=px(v);
      ticks+=`<line x1="${x}" y1="${v===0?y-14:y-8}" x2="${x}" y2="${v===0?y+14:y+8}" stroke="${v===0?'#0d6e7a':'currentColor'}" stroke-width="${v===0?3:1.5}" opacity="${v===0?1:.65}"/>`;
      ticks+=`<text x="${x}" y="${y+28}" text-anchor="middle" font-size="12" font-weight="${v===0?800:700}" fill="${v<0?'#e11d48':v===0?'#0d6e7a':'#059669'}">${fmt(v)}</text>`;
    }
    const xq=px(val),xo=px(-val),xz=px(0);
    const col=val<0?'#e11d48':val>0?'#059669':'#0d6e7a';
    const arcs=val!==0?`<path d="M ${xz} ${y-8} Q ${Math.round((xz+xq)/2)} 48 ${xq} ${y-8}" fill="none" stroke="${col}" stroke-width="3"/><path d="M ${xz} ${y-8} Q ${Math.round((xz+xo)/2)} 48 ${xo} ${y-8}" fill="none" stroke="#5528c9" stroke-width="2.4" stroke-dasharray="5 4"/>`:'';
    const closeQ=Math.abs(xq-xo)<86;
    const dots=`<circle cx="${xq}" cy="${y}" r="8" fill="${col}" stroke="#fff" stroke-width="2.2"/><text x="${xq}" y="${closeQ?22:28}" text-anchor="middle" font-size="13.5" font-weight="800" fill="${col}">q = ${fStr(n,d)}</text>`+
      (val!==0?`<circle cx="${xo}" cy="${y}" r="6.5" fill="#5528c9" stroke="#fff" stroke-width="2"/><text x="${xo}" y="${closeQ?40:28}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5528c9">−q = ${fStr(-n,d)}</text>`:'');
    return `<svg class="g6-lab-svg" viewBox="0 0 640 175" role="img" aria-label="${tx('Brojevna prava racionalnih brojeva','Бројевна права рационалних бројева')}"><line x1="18" y1="${y}" x2="622" y2="${y}" stroke="currentColor" stroke-width="2.2" opacity=".75"/>${ticks}${arcs}${dots}</svg>`;
  }

  function buildCompareSvg(n1,d1,n2,d2){
    const v1=n1/d1,v2=n2/d2;
    const lim=Math.max(2,Math.ceil(Math.max(Math.abs(v1),Math.abs(v2)))+1);
    const x0=36,x1=604,y=118;
    const px=v=>Math.round(x0+((v+lim)/(2*lim))*(x1-x0));
    let ticks='';
    for(let v=-lim;v<=lim;v++){
      const x=px(v);
      ticks+=`<line x1="${x}" y1="${v===0?y-13:y-8}" x2="${x}" y2="${v===0?y+13:y+8}" stroke="${v===0?'#0d6e7a':'currentColor'}" stroke-width="${v===0?2.8:1.4}" opacity=".7"/>`;
      ticks+=`<text x="${x}" y="${y+28}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" opacity=".8">${fmt(v)}</text>`;
    }
    const xA=px(v1),xB=px(v2);
    const cmp=v1<v2?'&lt;':(v1>v2?'&gt;':'=');
    return `<svg class="g6-lab-svg" viewBox="0 0 640 175" role="img" aria-label="${tx('Upoređivanje racionalnih brojeva','Упоређивање рационалних бројева')}">
      <line x1="18" y1="${y}" x2="622" y2="${y}" stroke="currentColor" stroke-width="2.2" opacity=".75"/>${ticks}
      <circle cx="${xA}" cy="${y}" r="8" fill="#5528c9" stroke="#fff" stroke-width="2.2"/>
      <text x="${xA}" y="42" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5528c9">A = ${fmt(n1)}/${d1}</text>
      <line x1="${xA}" y1="48" x2="${xA}" y2="${y-10}" stroke="#5528c9" stroke-width="1.6" stroke-dasharray="3 3"/>
      <circle cx="${xB}" cy="${y}" r="8" fill="#0d6e7a" stroke="#fff" stroke-width="2.2"/>
      <text x="${xB}" y="76" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0d6e7a">B = ${fmt(n2)}/${d2}</text>
      <line x1="${xB}" y1="82" x2="${xB}" y2="${y-10}" stroke="#0d6e7a" stroke-width="1.6" stroke-dasharray="3 3"/>
      <text x="320" y="24" text-anchor="middle" font-size="15" font-weight="800" fill="#e11d48">${fmt(n1)}/${d1}  ${cmp}  ${fmt(n2)}/${d2}</text>
    </svg>`;
  }

  function buildReduceSvg(baseIdx,k){
    const [bn,bd]=bases[baseIdx];
    const en=bn*k,ed=bd*k;
    const sign=bn<0?'−':'';
    const term=isTerminatingDec(bn,bd);
    const decTxt=(term?'':'≈ ')+(bn/bd).toFixed(3).replace(/\.?0+$/,'').replace('.',',').replace('-','−')+(term?'':'…');
    return `<svg class="g6-lab-svg" viewBox="0 0 640 175" role="img" aria-label="${tx('Vizuelno skraćivanje razlomka u dve boje','Визуелно скраћивање разломка у две боје')}">
      <text x="148" y="66" text-anchor="middle" font-size="28" font-weight="800" fill="currentColor">${sign}${Math.abs(en)}</text>
      <line x1="112" y1="78" x2="184" y2="78" stroke="currentColor" stroke-width="3"/>
      <text x="148" y="112" text-anchor="middle" font-size="28" font-weight="800" fill="currentColor">${ed}</text>
      <line x1="122" y1="68" x2="174" y2="42" stroke="#e11d48" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="122" y1="114" x2="174" y2="88" stroke="#0d6e7a" stroke-width="3.2" stroke-linecap="round"/>
      <text x="198" y="46" font-size="14" font-weight="800" fill="#e11d48">: ${k}</text>
      <text x="198" y="116" font-size="14" font-weight="800" fill="#0d6e7a">: ${k}</text>
      <text x="275" y="88" text-anchor="middle" font-size="26" font-weight="800" fill="currentColor">=</text>
      <text x="366" y="66" text-anchor="middle" font-size="28" font-weight="800" fill="#e11d48">${sign}${Math.abs(bn)}</text>
      <line x1="334" y1="78" x2="398" y2="78" stroke="currentColor" stroke-width="3"/>
      <text x="366" y="112" text-anchor="middle" font-size="28" font-weight="800" fill="#0d6e7a">${bd}</text>
      <text x="515" y="76" text-anchor="middle" font-size="15" font-weight="800" fill="#059669">${tx('NZD','НЗД')} = ${k}</text>
      <text x="515" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor" opacity=".8">${decTxt}</text>
      <text x="320" y="154" text-anchor="middle" font-size="13.5" font-weight="700" fill="currentColor" opacity=".8">${tx('Precrtavanjem istog faktora k vrednost racionalnog broja ostaje 100% ista!','Прецртавањем истог фактора k вредност рационалног броја остаје 100% иста!')}</text>
    </svg>`;
  }

  function paint(){
    const isChallenge=mode==='challenge';
    const termA=isTerminatingDec(numA,denA);
    const decA=(numA/denA).toFixed(4).replace(/\.?0+$/,'').replace('.',',').replace('-','−');
    const nzs=lcm(cDen1,cDen2),ln1=cNum1*(nzs/cDen1),ln2=cNum2*(nzs/cDen2);
    const cmpSym=ln1<ln2?'<':(ln1>ln2?'>':'=');
    const [bn,bd]=bases[redBase];
    const readout=mode==='line'
      ? `q = ${fmt(numA)}/${denA} = <strong>${fStr(numA,denA)}</strong> ${termA?'=':'≈'} <strong>${decA}</strong> · |q| = <strong>${fStr(Math.abs(numA),denA)}</strong> · ${tx('Suprotan:','Супротан:')} <strong>${fStr(-numA,denA)}</strong>`
      : mode==='compare'
        ? `${tx('NZS','НЗС')}(${cDen1}, ${cDen2}) = ${nzs} ⇒ ${fmt(ln1)}/${nzs} <strong>${cmpSym}</strong> ${fmt(ln2)}/${nzs} ⇒ <strong>${fmt(cNum1)}/${cDen1} ${cmpSym} ${fmt(cNum2)}/${cDen2}</strong>.`
        : `${fmt(bn*redK)}/${bd*redK} = (${fmt(bn)}·${redK})/(${bd}·${redK}) = <strong>${fStr(bn,bd)}</strong> (${tx('neskrativ oblik, NZD =','нескратив облик, НЗД =')} ${redK}).`;

    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija: Racionalni brojevi','Интерактивна лабораторија: Рационални бројеви')}">
        <div class="wrap">
          <div class="g6-lab-card">
            <div class="g6-lab-head">
              <div>
                <p class="eyebrow">🧪 ${tx('INTERAKTIVNA LABORATORIJA · 6. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 6. РАЗРЕД')}</p>
                <h2>${tx('Laboratorija racionalnih brojeva (Q)','Лабораторија рационалних бројева (Q)')}</h2>
              </div>
              <div class="g6-lab-tabs" role="tablist">
                <button type="button" role="tab" aria-selected="${mode==='line'}" class="g6-lab-btn ${mode==='line'?'active':''}" data-qlab-mode="line">${tx('Brojevna prava Q','Бројевна права Q')}</button>
                <button type="button" role="tab" aria-selected="${mode==='compare'}" class="g6-lab-btn ${mode==='compare'?'active':''}" data-qlab-mode="compare">${tx('Upoređivanje','Упоређивање')}</button>
                <button type="button" role="tab" aria-selected="${mode==='reduce'}" class="g6-lab-btn ${mode==='reduce'?'active':''}" data-qlab-mode="reduce">${tx('Skraćivanje','Скраћивање')}</button>
                <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-qlab-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
              </div>
            </div>
            ${!isChallenge?`
              ${mode==='line'?buildLineSvg(numA,denA):(mode==='compare'?buildCompareSvg(cNum1,cDen1,cNum2,cDen2):buildReduceSvg(redBase,redK))}
              <div class="g6-lab-controls">
                ${mode==='line'?`
                  <label><span>${tx('Brojilac','Бројилац')} a = <b>${fmt(numA)}</b></span><input type="range" min="-12" max="12" value="${numA}" data-qlab-na></label>
                  <label><span>${tx('Imenilac','Именилац')} b = <b>${denA}</b></span><input type="range" min="1" max="8" value="${denA}" data-qlab-da></label>
                `:mode==='compare'?`
                  <label><span>A = <b>${cNum1}/${cDen1}</b></span><input type="range" min="-8" max="8" value="${cNum1}" data-qlab-cn1></label>
                  <label><span>B = <b>${cNum2}/${cDen2}</b></span><input type="range" min="-8" max="8" value="${cNum2}" data-qlab-cn2></label>
                `:`
                  <label><span>${tx('Faktor skraćivanja','Фактор скраћивања')} k = <b>${redK}</b></span><input type="range" min="2" max="9" value="${redK}" data-qlab-rk></label>
                  <button type="button" class="g6-lab-btn" data-qlab-rnext>↻ ${tx('Drugi razlomak','Други разломак')}</button>
                `}
              </div>
              <p class="g6-lab-readout">${readout}</p>
            `:`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q">${tx(ch.qLat,ch.qCyrl)}</p>
                <form class="g6-lab-ch-form" data-qlab-ch-form>
                  <input type="text" inputmode="text" autocomplete="off" placeholder="${tx('npr. -1/4 ili -0,25','нпр. -1/4 или -0,25')}" data-qlab-ch-input>
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-qlab-ch-next>↻ ${tx('Novi zadatak','Нови задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Niz tačnih pogodaka: ${streak}`,`Низ тачних погодака: ${streak}`)}</p>
              </div>
            `}
          </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-qlab-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.qlabMode;paint()}));
    slot.querySelector('[data-qlab-na]')?.addEventListener('input',e=>{numA=Number(e.target.value);paint()});
    slot.querySelector('[data-qlab-da]')?.addEventListener('input',e=>{denA=Number(e.target.value);paint()});
    slot.querySelector('[data-qlab-cn1]')?.addEventListener('input',e=>{cNum1=Number(e.target.value);paint()});
    slot.querySelector('[data-qlab-cn2]')?.addEventListener('input',e=>{cNum2=Number(e.target.value);paint()});
    slot.querySelector('[data-qlab-rk]')?.addEventListener('input',e=>{redK=Number(e.target.value);paint()});
    slot.querySelector('[data-qlab-rnext]')?.addEventListener('click',()=>{redBase=(redBase+1)%bases.length;paint()});
    slot.querySelector('[data-qlab-ch-next]')?.addEventListener('click',()=>{nextQChallenge();paint()});
    slot.querySelector('[data-qlab-ch-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-qlab-ch-input]')?.value||'').trim().replace(/[−–—]/g,'-').replace(',','.');
      let val=NaN;
      if(/^(-?\d+)\s*\/\s*(\d+)$/.test(raw)){const m=raw.match(/^(-?\d+)\s*\/\s*(\d+)$/);val=Number(m[1])/Number(m[2])}
      else if(raw!=='')val=Number(raw);
      if(!Number.isFinite(val)){
        chFeedback=tx('Unesi razlomak (npr. -1/4) ili decimalni broj (npr. -0,25).','Унеси разломак (нпр. -1/4) или децимални број (нпр. -0,25).');
      }else if(Math.abs(val-ch.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! Niz pogodaka: ${streak}`,`✅ Тачно! Низ погодака: ${streak}`);
        nextQChallenge(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri znak i svedi na zajednički imenilac.','❌ Покушај поново! Провери знак и сведи на заједнички именилац.');
      }
      paint();
    });
  }

  paint();
}

function mountQuadTransformLab(lessonId,slot){
  if(!slot)return;
  let mode=lessonId==='g6-vektori-translacija'?'translate':'axial';
  let axis='x';
  let ptX=3,ptY=2;
  let vx=3,vy=-2;
  let ch=null,streak=0,chFeedback='';

  function nextQuadChallenge(keepFeedback=false){
    const pool=[
      {qLat:'Jedan ugao paralelograma je 64°. Koliki je njemu SUSEDNI ugao (u stepenima)?',qCyrl:'Један угао паралелограма је 64°. Колики је њему СУСЕДНИ угао (у степенима)?',ans:116},
      {qLat:'Osnovice trapeza su 17 cm i 9 cm. Kolika je dužina srednje linije m (u cm)?',qCyrl:'Основице трапеза су 17 cm и 9 cm. Колика је дужина средње линије m (у cm)?',ans:13},
      {qLat:'Jedna dijagonala romba gradi sa stranicom ugao 34°. Koliki je ceo taj unutrašnji ugao romba?',qCyrl:'Једна дијагонала ромба гради са страницом угао 34°. Колики је цео тај унутрашњи угао ромба?',ans:68},
      {qLat:'Srednja linija trapeza je 15 cm, a manja osnovica 11 cm. Kolika je veća osnovica (u cm)?',qCyrl:'Средња линија трапеза је 15 cm, а мања основица 11 cm. Колика је већа основица (у cm)?',ans:19},
      {qLat:'Tačka A(−3, 4) translira se za vektor v(7, −2). Kolika je x-koordinata slike A₁?',qCyrl:'Тачка A(−3, 4) транслира се за вектор v(7, −2). Колика је x-координата слике A₁?',ans:4}
    ];
    ch=pool[Math.floor(Math.random()*pool.length)];
    if(!keepFeedback)chFeedback='';
  }
  nextQuadChallenge();

  function gridBase(inner,aria){
    const cx=320,cy=108,step=36;
    let lines='';
    for(let gx=-7;gx<=7;gx++){
      const x=cx+gx*step;
      lines+=`<line x1="${x}" y1="14" x2="${x}" y2="202" stroke="currentColor" stroke-width="${gx===0?2.2:1}" opacity="${gx===0?.7:.14}"/>`;
      if(gx!==0&&Math.abs(gx)<=6)lines+=`<text x="${x}" y="${cy+15}" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor" opacity=".65">${fmt(gx)}</text>`;
    }
    for(let gy=-2;gy<=2;gy++){
      const y=cy-gy*step;
      lines+=`<line x1="48" y1="${y}" x2="592" y2="${y}" stroke="currentColor" stroke-width="${gy===0?2.2:1}" opacity="${gy===0?.7:.14}"/>`;
      if(gy!==0)lines+=`<text x="${cx-12}" y="${y+4}" text-anchor="end" font-size="10.5" font-weight="700" fill="currentColor" opacity=".65">${fmt(gy)}</text>`;
    }
    lines+=`<text x="586" y="${cy-8}" font-size="12" font-weight="800" fill="currentColor" opacity=".8">x</text><text x="${cx+10}" y="24" font-size="12" font-weight="800" fill="currentColor" opacity=".8">y</text>`;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 215" role="img" aria-label="${aria}">${lines}${inner}</svg>`;
  }

  function buildSymSvg(curMode){
    const cx=320,cy=108,step=36;
    const px=v=>cx+v*step,py=v=>cy-v*step;
    const tx2=curMode==='central'?-ptX:(axis==='y'?-ptX:ptX);
    const ty2=curMode==='central'?-ptY:(axis==='x'?-ptY:ptY);
    const x1=px(ptX),y1=py(ptY),x2=px(tx2),y2=py(ty2);
    const axisHighlight=curMode==='axial'
      ? (axis==='x'?`<line x1="48" y1="${cy}" x2="592" y2="${cy}" stroke="#e11d48" stroke-width="3.2"/>`:`<line x1="${cx}" y1="14" x2="${cx}" y2="202" stroke="#e11d48" stroke-width="3.2"/>`)
      : `<circle cx="${cx}" cy="${cy}" r="6" fill="#e11d48" stroke="#fff" stroke-width="2"/><text x="${cx+10}" y="${cy-8}" font-size="12" font-weight="800" fill="#e11d48">O(0,0)</text>`;
    const seg=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#5528c9" stroke-width="2.2" stroke-dasharray="5 4"/>`;
    const dots=`<circle cx="${x1}" cy="${y1}" r="7.5" fill="#0d6e7a" stroke="#fff" stroke-width="2.2"/><text x="${x1+10}" y="${y1-8}" font-size="13" font-weight="800" fill="#0d6e7a">A(${fmt(ptX)}, ${fmt(ptY)})</text>
      <circle cx="${x2}" cy="${y2}" r="7.5" fill="#5528c9" stroke="#fff" stroke-width="2.2"/><text x="${x2+10}" y="${y2+16}" font-size="13" font-weight="800" fill="#5528c9">A₁(${fmt(tx2)}, ${fmt(ty2)})</text>`;
    return gridBase(axisHighlight+seg+dots,tx('Koordinatna mreža i simetrija','Координатна мрежа и симетрија'));
  }

  function buildTransSvg(){
    const cx=320,cy=108,step=36;
    const px=v=>cx+v*step,py=v=>cy-v*step;
    const basePts=[[-3,0],[-1,0],[-2,2]];
    const imgPts=basePts.map(([x,y])=>[x+vx,y+vy]);
    const poly1=basePts.map(([x,y])=>`${px(x)},${py(y)}`).join(' ');
    const poly2=imgPts.map(([x,y])=>`${px(x)},${py(y)}`).join(' ');
    const arrows=basePts.map(([x,y],i)=>{
      const [nx,ny]=imgPts[i];
      return `<line x1="${px(x)}" y1="${py(y)}" x2="${px(nx)}" y2="${py(ny)}" stroke="#e11d48" stroke-width="${i===2?2.6:1.6}" stroke-dasharray="${i===2?'':'4 3'}"/>`;
    }).join('');
    const inner=`
      <polygon points="${poly1}" fill="rgba(13,110,122,0.2)" stroke="#0d6e7a" stroke-width="2.6"/>
      <polygon points="${poly2}" fill="rgba(85,40,201,0.2)" stroke="#5528c9" stroke-width="2.6"/>
      ${arrows}
      <text x="${px(-2)}" y="${py(2)-10}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d6e7a">△ABC</text>
      <text x="${px(-2+vx)}" y="${Math.max(16,py(2+vy)-10)}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5528c9">△A₁B₁C₁</text>
    `;
    return gridBase(inner,tx('Translacija figure vektorom','Транслација фигуре вектором'));
  }

  function paint(){
    const isChallenge=mode==='challenge';
    const tx2=mode==='central'?-ptX:(axis==='y'?-ptX:ptX);
    const ty2=mode==='central'?-ptY:(axis==='x'?-ptY:ptY);
    const readout=mode==='axial'
      ? tx(`Osna simetrija u odnosu na ${axis}-osu: A(${fmt(ptX)}, ${fmt(ptY)}) → `,`Осна симетрија у односу на ${axis}-осу: A(${fmt(ptX)}, ${fmt(ptY)}) → `)+`<strong>A₁(${fmt(tx2)}, ${fmt(ty2)})</strong>.`
      : mode==='central'
        ? tx(`Centralna simetrija u odnosu na O(0, 0): A(${fmt(ptX)}, ${fmt(ptY)}) → `,`Централна симетрија у односу на O(0, 0): A(${fmt(ptX)}, ${fmt(ptY)}) → `)+`<strong>A₁(${fmt(-ptX)}, ${fmt(-ptY)})</strong> (${tx('oba znaka se menjaju','оба знака се мењају')}).`
        : tx(`Translacija za vektor v(${fmt(vx)}, ${fmt(vy)}): svako teme (x, y) prelazi u `,`Транслација за вектор v(${fmt(vx)}, ${fmt(vy)}): свако теме (x, y) прелази у `)+`<strong>(x ${vx>=0?'+':'−'} ${Math.abs(vx)}, y ${vy>=0?'+':'−'} ${Math.abs(vy)})</strong>.`;

    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija: Koordinatna mreža, simetrija i vektori','Интерактивна лабораторија: Координатна мрежа, симетрија и вектори')}">
        <div class="wrap">
          <div class="g6-lab-card">
            <div class="g6-lab-head">
              <div>
                <p class="eyebrow">🧭 ${tx('INTERAKTIVNA LABORATORIJA · 6. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 6. РАЗРЕД')}</p>
                <h2>${tx('Koordinatna mreža, simetrija i vektori','Координатна мрежа, симетрија и вектори')}</h2>
              </div>
              <div class="g6-lab-tabs" role="tablist">
                <button type="button" role="tab" aria-selected="${mode==='axial'}" class="g6-lab-btn ${mode==='axial'?'active':''}" data-clab-mode="axial">${tx('Osna simetrija','Осна симетрија')}</button>
                <button type="button" role="tab" aria-selected="${mode==='central'}" class="g6-lab-btn ${mode==='central'?'active':''}" data-clab-mode="central">${tx('Centralna (O)','Централна (O)')}</button>
                <button type="button" role="tab" aria-selected="${mode==='translate'}" class="g6-lab-btn ${mode==='translate'?'active':''}" data-clab-mode="translate">${tx('Translacija v','Транслација v')}</button>
                <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-clab-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
              </div>
            </div>
            ${!isChallenge?`
              ${mode==='translate'?buildTransSvg():buildSymSvg(mode)}
              <div class="g6-lab-controls">
                ${mode!=='translate'?`
                  <label><span>x = <b>${fmt(ptX)}</b></span><input type="range" min="-5" max="5" value="${ptX}" data-clab-x></label>
                  <label><span>y = <b>${fmt(ptY)}</b></span><input type="range" min="-2" max="2" value="${ptY}" data-clab-y></label>
                  ${mode==='axial'?`<button type="button" class="g6-lab-btn active" data-clab-axis>${tx(`Osa: ${axis}-osa (⇄)`,`Оса: ${axis}-оса (⇄)`)}</button>`:''}
                `:`
                  <label><span>vx = <b>${fmt(vx)}</b></span><input type="range" min="-3" max="5" value="${vx}" data-clab-vx></label>
                  <label><span>vy = <b>${fmt(vy)}</b></span><input type="range" min="-2" max="1" value="${vy}" data-clab-vy></label>
                `}
              </div>
              <p class="g6-lab-readout">${readout}</p>
            `:`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q">${tx(ch.qLat,ch.qCyrl)}</p>
                <form class="g6-lab-ch-form" data-clab-ch-form>
                  <input type="text" inputmode="text" autocomplete="off" placeholder="${tx('Upiši broj…','Упиши број…')}" data-clab-ch-input>
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-clab-ch-next>↻ ${tx('Novi zadatak','Нови задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Niz tačnih pogodaka: ${streak}`,`Низ тачних погодака: ${streak}`)}</p>
              </div>
            `}
          </div>
        </div>
      </section>
    `;

    slot.querySelectorAll('[data-clab-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.clabMode;paint()}));
    slot.querySelector('[data-clab-x]')?.addEventListener('input',e=>{ptX=Number(e.target.value);paint()});
    slot.querySelector('[data-clab-y]')?.addEventListener('input',e=>{ptY=Number(e.target.value);paint()});
    slot.querySelector('[data-clab-axis]')?.addEventListener('click',()=>{axis=axis==='x'?'y':'x';paint()});
    slot.querySelector('[data-clab-vx]')?.addEventListener('input',e=>{vx=Number(e.target.value);paint()});
    slot.querySelector('[data-clab-vy]')?.addEventListener('input',e=>{vy=Number(e.target.value);paint()});
    slot.querySelector('[data-clab-ch-next]')?.addEventListener('click',()=>{nextQuadChallenge();paint()});
    slot.querySelector('[data-clab-ch-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-clab-ch-input]')?.value||'').trim().replace(/[°−–—]/g,m=>m==='°'?'':'-');
      const num=Number(raw);
      if(!Number.isFinite(num)||raw===''){
        chFeedback=tx('Unesi broj (npr. 116).','Унеси број (нпр. 116).');
      }else if(num===ch.ans){
        streak++;
        chFeedback=tx(`✅ Tačno! Odgovor je ${ch.ans} · Niz: ${streak}`,`✅ Тачно! Одговор је ${ch.ans} · Низ: ${streak}`);
        nextQuadChallenge(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri osobine četvorougla ili koordinate.','❌ Покушај поново! Провери особине четвороугла или координате.');
      }
      paint();
    });
  }

  paint();
}

function mountAreaRearrangeLab(lessonId,slot){
  if(!slot)return;
  let mode=lessonId==='g6-povrsina-trougla'?'triangle':(lessonId==='g6-povrsina-trapeza'?'trapezoid':'parallelogram');
  let baseA=10,baseB=6,heightH=5,slidePct=50,showDouble=true;
  let ch=null,streak=0,chFeedback='';

  function nextAreaCh(keepFeedback=false){
    const pool=[
      {qLat:'Paralelogram ima a = 14 cm i visinu hₐ = 6 cm. Kolika je njegova površina (u cm²)?',qCyrl:'Паралелограм има a = 14 cm и висину hₐ = 6 cm. Колика је његова површина (у cm²)?',ans:84},
      {qLat:'Trougao ima osnovicu a = 16 cm i visinu hₐ = 7 cm. Kolika je njegova površina (u cm²)?',qCyrl:'Троугао има основицу a = 16 cm и висину hₐ = 7 cm. Колика је његова површина (у cm²)?',ans:56},
      {qLat:'Trapez ima osnovice a = 13 cm i b = 7 cm i visinu h = 8 cm. Kolika je njegova površina (u cm²)?',qCyrl:'Трапез има основице a = 13 cm и b = 7 cm и висину h = 8 cm. Колика је његова површина (у cm²)?',ans:80},
      {qLat:'Romb ima dijagonale d₁ = 14 cm i d₂ = 9 cm. Kolika je njegova površina (u cm²)?',qCyrl:'Ромб има дијагонале d₁ = 14 cm и d₂ = 9 cm. Колика је његова површина (у cm²)?',ans:63},
      {qLat:'Kvadrat ima dijagonalu d = 12 cm. Kolika je njegova površina (u cm²)?',qCyrl:'Квадрат има дијагоналу d = 12 cm. Колика је његова површина (у cm²)?',ans:72}
    ];
    ch=pool[Math.floor(Math.random()*pool.length)];
    if(!keepFeedback)chFeedback='';
  }
  nextAreaCh();

  function fmtDec(n){return String(Math.round(n*10)/10).replace('.',',')}

  function buildAreaSvg(){
    const scale=22;
    if(mode==='parallelogram'){
      const w=baseA*scale,h=heightH*scale,skew=46;
      const x0=165,yBot=186,yTop=yBot-h;
      const shift=(slidePct/100)*w;
      const body=`<polygon points="${x0+skew},${yBot} ${x0+w},${yBot} ${x0+w+skew},${yTop} ${x0+skew},${yTop}" fill="rgba(13,110,122,0.18)" stroke="#0d6e7a" stroke-width="2.5"/>`;
      const cutTri=`<polygon points="${x0+shift},${yBot} ${x0+skew+shift},${yBot} ${x0+skew+shift},${yTop}" fill="rgba(225,29,72,0.28)" stroke="#e11d48" stroke-width="2.4"/>`;
      const cutLine=`<line x1="${x0+skew}" y1="${yTop}" x2="${x0+skew}" y2="${yBot}" stroke="#5528c9" stroke-width="2" stroke-dasharray="5 4"/>`;
      const labels=`<text x="${x0+skew+w/2-20}" y="${yBot+20}" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">a = ${baseA} cm</text>
        <text x="${x0+skew-8}" y="${(yTop+yBot)/2+4}" text-anchor="end" font-size="13" font-weight="800" fill="#5528c9">h = ${heightH}</text>
        <text x="320" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="#0d6e7a">${slidePct===100?tx('Presloženo u pravougaonik a × h!','Пресложено у правоугаоник a × h!'):tx('Pomeraj klizač da presložiš trougao na desnu stranu →','Померај клизач да пресложиш троугао на десну страну →')}</text>`;
      return `<svg class="g6-lab-svg" viewBox="0 0 640 215" role="img" aria-label="${tx('Preslaganje paralelograma u pravougaonik','Преслагање паралелограма у правоугаоник')}">${body}${cutTri}${cutLine}${labels}</svg>`;
    }
    if(mode==='triangle'){
      const w=baseA*scale,h=heightH*scale,x0=170,yBot=186,yTop=yBot-h,apex=x0+w*0.62;
      const tri1=`<polygon points="${x0},${yBot} ${x0+w},${yBot} ${apex},${yTop}" fill="rgba(13,110,122,0.22)" stroke="#0d6e7a" stroke-width="2.6"/>`;
      const tri2=showDouble?`<polygon points="${x0+w},${yBot} ${x0+w+(apex-x0)},${yTop} ${apex},${yTop}" fill="rgba(85,40,201,0.14)" stroke="#5528c9" stroke-width="2.2" stroke-dasharray="6 4"/>`:'';
      const hLine=`<line x1="${apex}" y1="${yTop}" x2="${apex}" y2="${yBot}" stroke="#e11d48" stroke-width="2.3" stroke-dasharray="5 3"/>`;
      const labels=`<text x="${x0+w/2}" y="${yBot+20}" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">a = ${baseA} cm</text>
        <text x="${apex+10}" y="${(yTop+yBot)/2+4}" font-size="13" font-weight="800" fill="#e11d48">h = ${heightH} cm</text>
        <text x="320" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="#5528c9">${showDouble?tx('2 podudarna trougla = paralelogram (a · h), pa je 1 trougao POLOVINA!','2 подударна троугла = паралелограм (a · h), па је 1 троугао ПОЛОВИНА!'):tx('Uključi ×2 da vidiš ceo paralelogram','Укључи ×2 да видиш цео паралелограм')}</text>`;
      return `<svg class="g6-lab-svg" viewBox="0 0 640 215" role="img" aria-label="${tx('Površina trougla','Површина троугла')}">${tri2}${tri1}${hLine}${labels}</svg>`;
    }
    const wA=baseA*scale,wB=baseB*scale,h=heightH*scale,cx=320,yBot=186,yTop=yBot-h;
    const xA1=cx-wA/2,xA2=cx+wA/2,xB1=cx-wB/2,xB2=cx+wB/2;
    const mX1=(xA1+xB1)/2,mX2=(xA2+xB2)/2,mY=(yTop+yBot)/2;
    const poly=`<polygon points="${xA1},${yBot} ${xA2},${yBot} ${xB2},${yTop} ${xB1},${yTop}" fill="rgba(5,150,105,0.18)" stroke="#059669" stroke-width="2.6"/>`;
    const mid=`<line x1="${mX1}" y1="${mY}" x2="${mX2}" y2="${mY}" stroke="#5528c9" stroke-width="2.6" stroke-dasharray="7 4"/>`;
    const hLine=`<line x1="${xB1}" y1="${yTop}" x2="${xB1}" y2="${yBot}" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 3"/>`;
    const labels=`<text x="${cx}" y="${yBot+20}" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">a = ${baseA} cm</text>
      <text x="${cx}" y="${yTop-10}" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">b = ${baseB} cm</text>
      <text x="${cx}" y="${mY-8}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5528c9">m = ${fmtDec((baseA+baseB)/2)} cm</text>
      <text x="${xB1+8}" y="${yBot-16}" font-size="12.5" font-weight="800" fill="#e11d48">h = ${heightH}</text>`;
    return `<svg class="g6-lab-svg" viewBox="0 0 640 215" role="img" aria-label="${tx('Površina trapeza','Површина трапеза')}">${poly}${mid}${hLine}${labels}</svg>`;
  }

  function paint(){
    const isCh=mode==='challenge';
    const readout=mode==='parallelogram'
      ? `P = a · h = ${baseA} · ${heightH} = <strong>${baseA*heightH} cm²</strong> (${tx('preslaganjem se površina ne menja','преслагањем се површина не мења')}).`
      : mode==='triangle'
        ? `P = (a · h) / 2 = (${baseA} · ${heightH}) / 2 = <strong>${fmtDec((baseA*heightH)/2)} cm²</strong>.`
        : `m = (${baseA} + ${baseB}) / 2 = ${fmtDec((baseA+baseB)/2)} cm  ⇒  P = m · h = <strong>${fmtDec(((baseA+baseB)*heightH)/2)} cm²</strong>.`;
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija: Preslaganje površina','Интерактивна лабораторија: Преслагање површина')}">
        <div class="wrap">
          <div class="g6-lab-card">
            <div class="g6-lab-head">
              <div>
                <p class="eyebrow">📐 ${tx('INTERAKTIVNA LABORATORIJA · 6. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 6. РАЗРЕД')}</p>
                <h2>${tx('Preslaganje površina','Преслагање површина')}</h2>
              </div>
              <div class="g6-lab-tabs" role="tablist">
                <button type="button" role="tab" aria-selected="${mode==='parallelogram'}" class="g6-lab-btn ${mode==='parallelogram'?'active':''}" data-alab-mode="parallelogram">${tx('Paralelogram','Паралелограм')}</button>
                <button type="button" role="tab" aria-selected="${mode==='triangle'}" class="g6-lab-btn ${mode==='triangle'?'active':''}" data-alab-mode="triangle">${tx('Trougao','Троугао')}</button>
                <button type="button" role="tab" aria-selected="${mode==='trapezoid'}" class="g6-lab-btn ${mode==='trapezoid'?'active':''}" data-alab-mode="trapezoid">${tx('Trapez','Трапез')}</button>
                <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-alab-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
              </div>
            </div>
            ${!isCh?`
              ${buildAreaSvg()}
              <div class="g6-lab-controls">
                <label><span>a = <b>${baseA} cm</b></span><input type="range" min="6" max="14" value="${baseA}" data-alab-a></label>
                ${mode==='trapezoid'?`<label><span>b = <b>${baseB} cm</b></span><input type="range" min="3" max="10" value="${baseB}" data-alab-b></label>`:''}
                <label><span>h = <b>${heightH} cm</b></span><input type="range" min="3" max="6" value="${heightH}" data-alab-h></label>
                ${mode==='parallelogram'?`<label><span>${tx('Presloži','Пресложи')}: <b>${slidePct}%</b></span><input type="range" min="0" max="100" step="10" value="${slidePct}" data-alab-slide></label>`:''}
                ${mode==='triangle'?`<button type="button" class="g6-lab-btn ${showDouble?'active':''}" data-alab-dbl>${showDouble?tx('Sakrij kopiju (×2)','Сакриј копију (×2)'):tx('Dupliraj u paralelogram (×2)','Дуплирај у паралелограм (×2)')}</button>`:''}
              </div>
              <p class="g6-lab-readout">${readout}</p>
            `:`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q">${tx(ch.qLat,ch.qCyrl)}</p>
                <form class="g6-lab-ch-form" data-alab-ch-form>
                  <input type="text" inputmode="numeric" autocomplete="off" placeholder="${tx('Upiši broj…','Упиши број…')}" data-alab-ch-input>
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-alab-ch-next>↻ ${tx('Novi zadatak','Нови задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Niz tačnih pogodaka: ${streak}`,`Низ тачних погодака: ${streak}`)}</p>
              </div>
            `}
          </div>
        </div>
      </section>
    `;
    slot.querySelectorAll('[data-alab-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.alabMode;paint()}));
    slot.querySelector('[data-alab-a]')?.addEventListener('input',e=>{baseA=Number(e.target.value);paint()});
    slot.querySelector('[data-alab-b]')?.addEventListener('input',e=>{baseB=Number(e.target.value);paint()});
    slot.querySelector('[data-alab-h]')?.addEventListener('input',e=>{heightH=Number(e.target.value);paint()});
    slot.querySelector('[data-alab-slide]')?.addEventListener('input',e=>{slidePct=Number(e.target.value);paint()});
    slot.querySelector('[data-alab-dbl]')?.addEventListener('click',()=>{showDouble=!showDouble;paint()});
    slot.querySelector('[data-alab-ch-next]')?.addEventListener('click',()=>{nextAreaCh();paint()});
    slot.querySelector('[data-alab-ch-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-alab-ch-input]')?.value||'').trim().replace(',','.');
      const num=Number(raw);
      if(!Number.isFinite(num)||raw===''){
        chFeedback=tx('Unesi broj (npr. 84).','Унеси број (нпр. 84).');
      }else if(Math.abs(num-ch.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! Odgovor je ${ch.ans} cm² · Niz: ${streak}`,`✅ Тачно! Одговор је ${ch.ans} cm² · Низ: ${streak}`);
        nextAreaCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri formulu i deljenje sa 2 gde treba.','❌ Покушај поново! Провери формулу и дељење са 2 где треба.');
      }
      paint();
    });
  }
  paint();
}

function mountPropPercentLab(lessonId,slot){
  if(!slot)return;
  let mode=lessonId==='g6-direktna-proporcionalnost'?'direct':(lessonId==='g6-obrnuta-proporcionalnost'?'inverse':'percent');
  let basePrice=4000,pctDelta=-20;
  let kDir=3,kInv=24;
  let ch=null,streak=0,chFeedback='';

  function nextPropCh(keepFeedback=false){
    const pool=[
      {qLat:'Reši proporciju: 6 : x = 9 : 15. Koliko je x?',qCyrl:'Реши пропорцију: 6 : x = 9 : 15. Колико је x?',ans:10},
      {qLat:'Ako 4 kg jabuka košta 520 din, koliko dinara košta 7 kg?',qCyrl:'Ако 4 kg јабука кошта 520 дин, колико динара кошта 7 kg?',ans:910},
      {qLat:'6 radnika završi posao za 12 dana. Za koliko dana će završiti 9 radnika?',qCyrl:'6 радника заврши посао за 12 дана. За колико дана ће завршити 9 радника?',ans:8},
      {qLat:'Posle popusta od 25%, ranac košta 3 600 din. Kolika je bila stara cena (u dinarima)?',qCyrl:'После попуста од 25%, ранац кошта 3 600 дин. Колика је била стара цена (у динарима)?',ans:4800},
      {qLat:'Koliki je centralni ugao u kružnom dijagramu za isečak od 35% (u stepenima)?',qCyrl:'Колики је централни угао у кружном дијаграму за исечак од 35% (у степенима)?',ans:126}
    ];
    ch=pool[Math.floor(Math.random()*pool.length)];
    if(!keepFeedback)chFeedback='';
  }
  nextPropCh();

  function buildPropSvg(){
    if(mode==='percent'){
      const newPrice=Math.round(basePrice*(1+pctDelta/100));
      const ratio=Math.max(0.15,Math.min(1.5,1+pctDelta/100));
      const baseW=300,newW=Math.round(baseW*ratio);
      const col=pctDelta>=0?'#059669':'#e11d48';
      const trapPrice=Math.round(basePrice*1.2*0.8);
      const dinU=tx('din','дин');
      return `<svg class="g6-lab-svg" viewBox="0 0 640 215" role="img" aria-label="${tx('Skala procenata i popusta','Скала процената и попуста')}">
        <text x="48" y="42" font-size="12.5" font-weight="800" fill="currentColor" opacity=".8">${tx('Početna cena (100%):','Почетна цена (100%):')} ${basePrice} ${dinU}</text>
        <rect x="48" y="52" width="${baseW}" height="32" rx="8" fill="rgba(13,110,122,0.22)" stroke="#0d6e7a" stroke-width="2"/>
        <text x="${48+baseW/2}" y="73" text-anchor="middle" font-size="13" font-weight="800" fill="#0d6e7a">100% = ${basePrice} ${dinU}</text>
        <text x="48" y="114" font-size="12.5" font-weight="800" fill="${col}">${tx('Posle promene','После промене')} (${pctDelta>=0?'+':''}${pctDelta}% ⇒ ${100+pctDelta}%): ${newPrice} ${dinU}</text>
        <rect x="48" y="124" width="${newW}" height="32" rx="8" fill="${pctDelta>=0?'rgba(5,150,105,0.24)':'rgba(225,29,72,0.24)'}" stroke="${col}" stroke-width="2"/>
        <text x="${48+Math.min(newW,baseW*1.45)/2}" y="145" text-anchor="middle" font-size="13" font-weight="800" fill="${col}">${100+pctDelta}% = ${newPrice} ${dinU}</text>
        <text x="48" y="192" font-size="12.5" font-weight="800" fill="#5528c9">💡 ${tx('Zamka: +20% pa −20% na','Замка: +20% па −20% на')} ${basePrice} ${dinU} = ${trapPrice} ${dinU} (96%, ${tx('ne','не')} 100%!)</text>
      </svg>`;
    }
    if(mode==='direct'){
      const ox=86,oy=184,sx=85,sy=7.5;
      const pts=[1,2,3,4,5].map(x=>({x,y:kDir*x}));
      const dots=pts.map(p=>`<circle cx="${ox+p.x*sx}" cy="${oy-p.y*sy}" r="5.5" fill="#059669" stroke="#fff" stroke-width="1.8"/><text x="${ox+p.x*sx+8}" y="${oy-p.y*sy-6}" font-size="11.5" font-weight="800" fill="#059669">(${p.x}, ${p.y})</text>`).join('');
      const last=pts[pts.length-1];
      return `<svg class="g6-lab-svg" viewBox="0 0 640 215" role="img" aria-label="${tx('Grafik direktne proporcionalnosti','График директне пропорционалности')}">
        <line x1="60" y1="${oy}" x2="584" y2="${oy}" stroke="currentColor" stroke-width="2" opacity=".75"/>
        <line x1="${ox}" y1="22" x2="${ox}" y2="198" stroke="currentColor" stroke-width="2" opacity=".75"/>
        <line x1="${ox}" y1="${oy}" x2="${ox+last.x*sx}" y2="${oy-last.y*sy}" stroke="#059669" stroke-width="3"/>
        <circle cx="${ox}" cy="${oy}" r="5" fill="#e11d48"/>
        ${dots}
        <text x="${ox+12}" y="34" font-size="12.5" font-weight="800" fill="#059669">y = ${kDir} · x   (y / x = ${kDir} = const)</text>
      </svg>`;
    }
    const ox=86,oy=184,sx=38,sy=5.2;
    const xs=[1,2,3,4,6,8,12].filter(x=>kInv%x===0||x<=8);
    const curvePts=[];
    for(let x=1;x<=12;x+=0.5){
      const y=kInv/x;
      if(y<=28)curvePts.push(`${ox+x*sx},${oy-y*sy}`);
    }
    const dots=xs.filter(x=>kInv/x<=26).map(x=>{
      const y=Math.round((kInv/x)*10)/10;
      return `<circle cx="${ox+x*sx}" cy="${oy-y*sy}" r="5.5" fill="#e11d48" stroke="#fff" stroke-width="1.8"/><text x="${ox+x*sx+6}" y="${oy-y*sy-7}" font-size="11" font-weight="800" fill="#e11d48">(${x}, ${String(y).replace('.',',')})</text>`;
    }).join('');
    return `<svg class="g6-lab-svg" viewBox="0 0 640 215" role="img" aria-label="${tx('Grafik obrnute proporcionalnosti','График обрнуте пропорционалности')}">
      <line x1="60" y1="${oy}" x2="584" y2="${oy}" stroke="currentColor" stroke-width="2" opacity=".75"/>
      <line x1="${ox}" y1="22" x2="${ox}" y2="198" stroke="currentColor" stroke-width="2" opacity=".75"/>
      <polyline fill="none" stroke="#e11d48" stroke-width="3" points="${curvePts.join(' ')}"/>
      ${dots}
      <text x="340" y="40" font-size="13" font-weight="800" fill="#e11d48">x · y = ${kInv} = const   (y = ${kInv} / x)</text>
    </svg>`;
  }

  function paint(){
    const isCh=mode==='challenge';
    const newPrice=Math.round(basePrice*(1+pctDelta/100));
    const readout=mode==='percent'
      ? `${basePrice} ${tx('din','дин')} ${pctDelta>=0?'+':'−'} ${Math.abs(pctDelta)}% = <strong>${newPrice} ${tx('din','дин')}</strong> (${tx('faktor','фактор')} ${String((1+pctDelta/100).toFixed(2)).replace('.',',')}).`
      : mode==='direct'
        ? `${tx('Direktna proporcionalnost','Директна пропорционалност')}: <strong>y = ${kDir} · x</strong> — ${tx('svaki par ima isti količnik','сваки пар има исти количник')} y / x = ${kDir}, ${tx('prava uvek prolazi kroz O(0, 0)','права увек пролази кроз O(0, 0)')}!`
        : `${tx('Obrnuta proporcionalnost','Обрнута пропорционалност')}: <strong>x · y = ${kInv}</strong> — ${tx('npr.','нпр.')} 2 · ${kInv/2} = 4 · ${kInv/4} = 6 · ${kInv/6} = ${kInv} (${tx('hiperbola nikad ne seče ose','хипербола никад не сече осе')})!`;
    slot.innerHTML=`
      <section id="lekcija-lab" class="studio-section" aria-label="${tx('Interaktivna laboratorija: Proporcija i procenti u praksi','Интерактивна лабораторија: Пропорција и проценти у пракси')}">
        <div class="wrap">
          <div class="g6-lab-card">
            <div class="g6-lab-head">
              <div>
                <p class="eyebrow">📊 ${tx('INTERAKTIVNA LABORATORIJA · 6. RAZRED','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · 6. РАЗРЕД')}</p>
                <h2>${tx('Proporcija i procenti u praksi','Пропорција и проценти у пракси')}</h2>
              </div>
              <div class="g6-lab-tabs" role="tablist">
                <button type="button" role="tab" aria-selected="${mode==='percent'}" class="g6-lab-btn ${mode==='percent'?'active':''}" data-plab-mode="percent">${tx('Procenti (%)','Проценти (%)')}</button>
                <button type="button" role="tab" aria-selected="${mode==='direct'}" class="g6-lab-btn ${mode==='direct'?'active':''}" data-plab-mode="direct">${tx('Direktna (y=kx)','Директна (y=kx)')}</button>
                <button type="button" role="tab" aria-selected="${mode==='inverse'}" class="g6-lab-btn ${mode==='inverse'?'active':''}" data-plab-mode="inverse">${tx('Obrnuta (xy=k)','Обрнута (xy=k)')}</button>
                <button type="button" role="tab" aria-selected="${mode==='challenge'}" class="g6-lab-btn ${mode==='challenge'?'active':''}" data-plab-mode="challenge">🎯 ${tx('Mini-izazov','Мини-изазов')}</button>
              </div>
            </div>
            ${!isCh?`
              ${buildPropSvg()}
              <div class="g6-lab-controls">
                ${mode==='percent'?`
                  <label><span>${tx('Cena','Цена')} = <b>${basePrice} ${tx('din','дин')}</b></span><input type="range" min="1000" max="10000" step="500" value="${basePrice}" data-plab-price></label>
                  <label><span>${tx('Promena','Промена')} = <b>${pctDelta>=0?'+':''}${pctDelta}%</b></span><input type="range" min="-50" max="50" step="5" value="${pctDelta}" data-plab-pct></label>
                `:mode==='direct'?`
                  <label><span>k = <b>${kDir}</b></span><input type="range" min="1" max="4" step="1" value="${kDir}" data-plab-kdir></label>
                `:`
                  <label><span>k = x · y = <b>${kInv}</b></span><input type="range" min="12" max="48" step="12" value="${kInv}" data-plab-kinv></label>
                `}
              </div>
              <p class="g6-lab-readout">${readout}</p>
            `:`
              <div class="g6-lab-challenge">
                <p class="g6-lab-ch-q">${tx(ch.qLat,ch.qCyrl)}</p>
                <form class="g6-lab-ch-form" data-plab-ch-form>
                  <input type="text" inputmode="numeric" autocomplete="off" placeholder="${tx('Upiši broj…','Упиши број…')}" data-plab-ch-input>
                  <button type="submit" class="g6-lab-btn active">${tx('Proveri','Провери')}</button>
                  <button type="button" class="g6-lab-btn" data-plab-ch-next>↻ ${tx('Novi zadatak','Нови задатак')}</button>
                </form>
                <p class="g6-lab-readout">${chFeedback||tx(`Niz tačnih pogodaka: ${streak}`,`Низ тачних погодака: ${streak}`)}</p>
              </div>
            `}
          </div>
        </div>
      </section>
    `;
    slot.querySelectorAll('[data-plab-mode]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.plabMode;paint()}));
    slot.querySelector('[data-plab-price]')?.addEventListener('input',e=>{basePrice=Number(e.target.value);paint()});
    slot.querySelector('[data-plab-pct]')?.addEventListener('input',e=>{pctDelta=Number(e.target.value);paint()});
    slot.querySelector('[data-plab-kdir]')?.addEventListener('input',e=>{kDir=Number(e.target.value);paint()});
    slot.querySelector('[data-plab-kinv]')?.addEventListener('input',e=>{kInv=Number(e.target.value);paint()});
    slot.querySelector('[data-plab-ch-next]')?.addEventListener('click',()=>{nextPropCh();paint()});
    slot.querySelector('[data-plab-ch-form]')?.addEventListener('submit',e=>{
      e.preventDefault();
      const raw=(slot.querySelector('[data-plab-ch-input]')?.value||'').trim().replace(/[°%]/g,'').replace(',','.');
      const num=Number(raw);
      if(!Number.isFinite(num)||raw===''){
        chFeedback=tx('Unesi broj (npr. 10).','Унеси број (нпр. 10).');
      }else if(Math.abs(num-ch.ans)<1e-6){
        streak++;
        chFeedback=tx(`✅ Tačno! Odgovor je ${ch.ans} · Niz: ${streak}`,`✅ Тачно! Одговор је ${ch.ans} · Низ: ${streak}`);
        nextPropCh(true);
      }else{
        streak=0;
        chFeedback=tx('❌ Pokušaj ponovo! Proveri da li je zavisnost direktna ili obrnuta.','❌ Покушај поново! Провери да ли је зависност директна или обрнута.');
      }
      paint();
    });
  }
  paint();
}

const g6LabsApi={
  hasLab(id){return INTEGER_LAB_LESSONS.has(id)||TRIANGLE_LAB_LESSONS.has(id)||RATIONAL_LAB_LESSONS.has(id)||QUAD_LAB_LESSONS.has(id)||AREA_LAB_LESSONS.has(id)||PROP_LAB_LESSONS.has(id)},
  mount(id,slot){
    if(INTEGER_LAB_LESSONS.has(id))mountIntegerLineLab(id,slot);
    else if(TRIANGLE_LAB_LESSONS.has(id))mountTriangleLab(id,slot);
    else if(RATIONAL_LAB_LESSONS.has(id))mountRationalLab(id,slot);
    else if(QUAD_LAB_LESSONS.has(id))mountQuadTransformLab(id,slot);
    else if(AREA_LAB_LESSONS.has(id))mountAreaRearrangeLab(id,slot);
    else if(PROP_LAB_LESSONS.has(id))mountPropPercentLab(id,slot);
  }
};
if(window.MatematikONGrades?.registerGradeLabs)window.MatematikONGrades.registerGradeLabs(6,g6LabsApi);
else window.MatematikONGradeLabs=g6LabsApi;
})();
