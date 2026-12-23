(function(){
const DIGRAPHS=[
  ['DŽ','Џ'],['Dž','Џ'],['dž','џ'],
  ['LJ','Љ'],['Lj','Љ'],['lj','љ'],
  ['NJ','Њ'],['Nj','Њ'],['nj','њ']
];
const CHAR_MAP={
  A:'А',B:'Б',V:'В',G:'Г',D:'Д',Đ:'Ђ',E:'Е',Ž:'Ж',Z:'З',I:'И',J:'Ј',K:'К',L:'Л',M:'М',N:'Н',O:'О',P:'П',R:'Р',S:'С',T:'Т',Ć:'Ћ',U:'У',F:'Ф',H:'Х',C:'Ц',Č:'Ч',Š:'Ш',
  a:'а',b:'б',v:'в',g:'г',d:'д',đ:'ђ',e:'е',ž:'ж',z:'з',i:'и',j:'ј',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',r:'р',s:'с',t:'т',ć:'ћ',u:'у',f:'ф',h:'х',c:'ц',č:'ч',š:'ш'
};

/* Samo pravi HTML tagovi (ne matematički znaci < i >) */
const HTML_TAG_RE=/(<\/?(?:span|b|strong|i|em|sup|sub|br|code|small)\b[^>]*>)/gi;

/* Srpske reči koje se ponekad pišu VELIKIM SLOVIMA radi isticanja — uvek idu u ćirilicu.
   PAŽNJA: dvoslovne kombinacije koje su geometrijske duži/vektori (OD, PA, DA, DO, PO, SA, KO...)
   NAMERNO nisu ovde kako bi |OD|, |PA|, DA, PO itd. uvek ostali na latinici! */
const SERBIAN_ALL_CAPS=/^(?:NE|NI|NA|SVI|SVIH|SVIM|ZNAK|ALI|IMA|LEVO|CEO|CELU|CELA|CELO|KOJI|PLUS|SAT|MORA|NIJE|NISU|NISI|SAMO|SAMA|NEMA|UVEK|OBIM|TEME|SMER|KRAJ|KRAK|KOJU|KOJA|ISTI|ISTE|ISTU|ISTA|BILO|ROMB|SAME|SATU|ZBIR|NOVU|SUVA|KOG|KROZ|PRVI|PRVU|PRVA|DVE|OBE|OBA|SVA|PRE|POD|BEZ|TEK|DOK|JESU|ILI|OKO|SVE|OVO|ONA|ONI|ONU|STO|DVA|TRI|PET|OSAM|BROJ|SKUP|UGAO|UGLA|KRUG|KUPA|NULA|PAZI|UVOD|RAD|DOM|SEČE|SEKU|MOŽE|VIŠE|ISTO|PRVO|ČAK|IPAK|KADA|AKO|ONDA|ZATO|VEĆ|PUTA|PRAV|SME|STOP|VAN|DELI|DEO|DOLE|GORE|MALI|PDV|POLA|UU|SUS|SSS|USU|SSU)$/;

/* Jedinice mere, nazivi i česte matematičke oznake koje ostaju na latinici */
const KEEP_TOKEN=/^(?:mm|cm|dm|km|ha|m|kg|g|l|dl|ml|min|sec|din|rsd|const|max|Quotient|Sx|Sy|Ox|Oy|Oz|cm²|m²|dm²|mm²|PowerPoint|MatematikOS|MatematikON|pptx|PDF|vx|vy|vz|ax|ay|bx|by|ab|ac|ad|bc|bd|ma|mb|mc|xy|xz|yz|abc|xyz|kx|mx|nx|px|qx|rx|sx|tx|ky|my|ny|ah|bh|ch|rh|aH|bH|cH|rH|sH|Me|Mo|x|y|z|n|k|a|b|c|d|e|f|g|h|p|q|r|s|t|v|w|A|B|C|D|E|F|G|H|K|L|M|N|O|P|Q|R|S|T|V|X|Y|Z|N₀|OTp|ABCDE|ABCDEF)$/;

function convertWord(word,isGeomContext){
  if(word==='NZD')return 'НЗД';
  if(word==='NZS')return 'НЗС';
  if(word==='nzd')return 'нзд';
  if(word==='nzs')return 'нзс';
  /* U geometrijskom/matematičkom kontekstu (npr. |OD|, |PA|, ∠AOB, [NA)) 2-4 velika slova uvek ostaju na latinici */
  if(isGeomContext&&/^(?:[A-Z][′'₁₂₃]?){2,4}$/.test(word))return word;
  /* Jednoslovne srpske reči u prozi uvek idu u ćirilicu ako nisu prepoznate kao matematički simbol */
  if(/^[uiasok]$/.test(word))return CHAR_MAP[word];
  if(word==='I'||word==='U'||word==='O'||word==='A'||word==='S')return CHAR_MAP[word];
  if(KEEP_TOKEN.test(word))return word;
  /* Geometrijske oznake sa primom ili indeksom (npr. A′, k′, k₁, s₁, Mo₁, x₁f₁, AA′, ABA′C, O₁AO₂B, O₁O₂) */
  if(/^(?:[A-Za-z]|Mo|Me)[′'₁₂₃]$/.test(word))return word;
  if(/^(?:[a-z][₁₂₃₀ₖₙ]){2,}$/.test(word))return word;
  if(/^(?:[A-Z][′'₁₂₃]?){2,4}$/.test(word)&&!SERBIAN_ALL_CAPS.test(word))return word;
  /* Reči sa promenljivom tipa 3x, 2a, 4n, 2r, 2ah, 3aH, 2rH */
  if(/^\d+[a-zA-Z]{1,2}$/.test(word))return word;
  let out=word;
  for(const [lat,cyr] of DIGRAPHS)out=out.split(lat).join(cyr);
  let res='';
  for(const ch of out)res+=CHAR_MAP[ch]||ch;
  return res;
}

function toCyrl(text){
  if(typeof text!=='string')return '';
  const parts=text.split(HTML_TAG_RE);
  return parts.map(part=>{
    if(HTML_TAG_RE.test(part)){HTML_TAG_RE.lastIndex=0;return part;}
    HTML_TAG_RE.lastIndex=0;
    const tokens=part.split(/([A-Za-zČĆŽŠĐčćžšđ′'₁₂₃]+)/g);
    const orig=tokens.slice();
    for(let i=0;i<tokens.length;i++){
      const tok=orig[i];
      if(!tok||!/^[A-Za-zČĆŽŠĐčćžšđ′'₁₂₃]+$/.test(tok))continue;
      const prev=orig[i-1]||'';
      /* Nepoznata cifra/promenljiva direktno uz cifru ili π (npr. 5a2b, 3a5b, 2a, 4x, 2ah, 3aH, 2rH, rπs) uvek ostaje latinica */
      if(/[\dπ]$/.test(prev)&&/^[a-zA-Z]{1,2}$/.test(tok)){tokens[i]=tok;continue;}
      const prev2=orig[i-2]||'';
      const prev4=(orig[i-4]||'')+(orig[i-3]||'')+prev2+prev;
      const prevWord=prev2+prev;
      const next=orig[i+1]||'';
      const nextWord=next+(orig[i+2]||'');
      const nextFull=nextWord+(orig[i+3]||'');
      const isGeomContext=/[|∠\[∥⊥]\s*$/.test(prev)||/^\s*[|\]∥⊥]/.test(next);
      /* Srpsko „DA“ (potvrdan odgovor, npr. (DA), ✓ DA, ⇒ DA, a) DA;, b) DA, postoji) — ali ne vektor/duž DA! */
      if(tok==='DA'&&!isGeomContext&&!/[+−\-=]\s*$/.test(prev)&&!/^\s*[+−\-=]/.test(next)&&(!/(?:vektor[au]?|duž[ie]?|stranic[aeu]|ili|b\))\s*$/i.test(prev4)||/^\s*,/.test(next))){
        tokens[i]='ДА';
        continue;
      }
      /* SI jedinica za sekundu posle broja ili stepena (npr. 20 s, 5 · 10² s) i promenljiva k ispred "puta" */
      if(/(?:\d|[⁰¹²³⁴⁵⁶⁷⁸⁹])\s+$/.test(prev)&&tok==='s'){tokens[i]='s';continue;}
      if(tok==='k'&&/^\s+puta\b/i.test(nextWord)){tokens[i]='k';continue;}
      const isSerbianPrep=/^[iuoasUIASOk]$/.test(tok);
      const isSingleMath=/^[A-Za-z][′'₁₂₃]?$/.test(tok)&&!/^[iu]$/.test(tok);
      if(isSingleMath){
        const hasMathNext=/^\s*[=<>≤≥≠+\-−±·:\/∈∉⊂∪∩∖∥⊥°,\)\]}]/.test(next)||/^[|√⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵐᵏ₀₁₂₃₄₅₆₇₈₉ₐₙ]/.test(next)||/^\s+\|\s/.test(next)||/^\(/.test(next);
        const hasMathPrev=/[=<>≤≥≠+\-−±·:\/∈∉⊂∪∩∖∥⊥∠√]\s*$/.test(prev)||/\|$/.test(prev)||/\s\|\s+$/.test(prev);
        const hasBracketPrev=/[\(\[\{]\s*$/.test(prev)&&(!isSerbianPrep||/^\s*[,=<>≤≥≠+\-−±·:\/\)\]}]/.test(next)||/^[|√]/.test(next));
        /* Srpski veznici/predlozi 'i', 'u', 'o' nikada nisu jednoslovne oznake posle imenica (npr. "količnik i ostatak", "izraz u zagradi") */
        const canFollowLabel=!/^[iuo]$/.test(tok);
        const hasMathLabel=canFollowLabel&&(/\b(?:tačk[aeiu]|prav[aeiu]|poluprav[aeiu]|duž[ie]?|ugl[aoau]|ugao|skup[au]?|centar|centr[au]|tačaka|kružnic[aeu]|slik[aeu]|vektor[au]?|stranic[aeu]|teme(?:na|nu)?|broj[aeu]?|cifr[aeu]|delilac|ostatak|količnik|poluprečnik|prečnik|os[aeiu]|simetral[aeiu]|izraz[au]?|promenljiv[aeu]|rec[ie]|dat[aoeiu]?)\s*$/i.test(prevWord)||/\b(?:os[aeiu]\s+simetrij[aeu])\s*$/i.test(prev4));
        const isSentenceStart=prev===''||/[.!?]\s+$/.test(prev)||/(?:^|\s)[a-d0-9]\)\s+$/.test(prevWord);
        const isPointPred=/^\s+(?:je|su|leži|pripada|ima|i)\b/i.test(nextWord);
        const isEmphaticI=tok==='I'&&/^\s+(?:u|na|od|iz|za|sa|po|do|kod|[a-zčćžšđ]{2,})\b/i.test(nextWord)&&!isPointPred&&!hasMathLabel&&!hasMathPrev&&!hasMathNext;
        const isUpperPoint=/^[A-Z][′'₁₂₃]?$/.test(tok)&&!isEmphaticI&&!(isSentenceStart&&/^(?:U|I|O|A|S)$/.test(tok)&&/^\s+(?:[a-zčćžšđ]{2,}|[a-z]\)|△)/i.test(nextFull)&&!isPointPred);
        if(hasMathNext||hasMathPrev||hasBracketPrev||hasMathLabel||isUpperPoint){
          /* Reč na početku rečenice (npr. "U odeljenju", "a) U svesci", "U △ACN") -> ćirilica */
          if((/^(?:U|I|O|A|S)$/.test(tok)&&isSentenceStart&&/^\s+(?:[a-zčćžšđ]{2,}|[a-z]\)|△)/i.test(nextFull)&&!isPointPred&&!hasMathLabel&&!hasMathPrev)||isEmphaticI){
            tokens[i]=CHAR_MAP[tok];
          }else{
            tokens[i]=tok;
          }
          continue;
        }
      }
      tokens[i]=convertWord(tok,isGeomContext);
    }
    return tokens.join('');
  }).join('');
}

function pair(latn,cyrl){if(Array.isArray(latn))return latn;return [latn,cyrl!==undefined?cyrl:toCyrl(latn)]}
function pairs(arr){return arr.map(x=>Array.isArray(x)?x:pair(x))}

function register(entries){
  const store=window.MatematikONWorkbooks||(window.MatematikONWorkbooks={});
  for(const [id,raw] of Object.entries(entries)){
    const rawGoals=raw.goals||(Array.isArray(raw.cases)?raw.cases.slice(0,3).map(c=>`${c.label}: ${c.rule}`):[]);
    const rawFacts=raw.keyFacts||raw.keyPoints||[];
    const rawStrategy=raw.strategy||raw.tricks||[];
    const rawWrongRight=raw.wrongRight||raw.pitfalls;
    const rawQuick=raw.quickChecks||(raw.quickCheck?[raw.quickCheck]:null);
    const firstWr=Array.isArray(rawWrongRight)&&rawWrongRight[0]?rawWrongRight[0]:null;
    const rawPitfall=raw.pitfall||(firstWr?(firstWr.wrong&&firstWr.right?`Ne: ${firstWr.wrong} → Da: ${firstWr.right} (${firstWr.why||''})`:firstWr.why||''):'');
    const entry={
      summary:pair(raw.summary),
      goals:pairs(rawGoals),
      keyIdea:pair(raw.keyIdea||raw.summary),
      formula:pair(raw.formula),
      keyFacts:pairs(rawFacts),
      strategy:pairs(rawStrategy),
      pitfall:pair(rawPitfall),
      remember:pair(raw.remember),
      examples:(raw.examples||[]).map(ex=>({
        title:pair(ex.title),
        statement:pair(ex.statement),
        steps:pairs(ex.steps),
        answer:pair(ex.answer)
      })),
      tasks:(raw.tasks||[]).map(t=>({
        level:t.level,
        prompt:pair(t.prompt),
        hint:pair(t.hint),
        steps:pairs(t.steps),
        answer:pair(t.answer)
      }))
    };
    if(raw.richMode)entry.richMode=true;
    if(raw.realLife||raw.analogy)entry.realLife=pair(raw.realLife||raw.analogy);
    if(raw.visualTitle||raw.title)entry.visualTitle=pair(raw.visualTitle||raw.title);
    if(raw.visualLead||raw.summary)entry.visualLead=pair(raw.visualLead||raw.summary);
    if(raw.checkTip||raw.remember)entry.checkTip=pair(raw.checkTip||raw.remember);
    if(raw.svg||window.MatematikONLessonVisuals?.[id])entry.svg=raw.svg||window.MatematikONLessonVisuals[id];
    if(Array.isArray(raw.cases))entry.cases=raw.cases.map(c=>({label:pair(c.label),rule:pair(c.rule),example:pair(c.example)}));
    if(Array.isArray(rawWrongRight))entry.wrongRight=rawWrongRight.map(w=>({wrong:pair(w.wrong),right:pair(w.right),why:pair(w.why)}));
    if(Array.isArray(rawQuick))entry.quickChecks=rawQuick.map(q=>({q:pair(q.q),a:pair(q.a)}));
    store[id]=entry;
  }
}

window.MatematikONWorkbookHelpers={toCyrl,pair,pairs,register};
})();
