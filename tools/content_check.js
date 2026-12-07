()=>{const {GEN,Y}=window.__T;const bad=[];
 // Words that can belong to more than one word class. They must never be a WRONG option,
 // an unmarked word in a "tap" sentence, or a sorting item for a class they also belong to.
 const D={noun:'run jump swim hop kick skip clap nap dig climb shout laugh sleep read walk cook paint play help look pull push fish talk lift wave dance hope care use fear end box map bag cup garden table school shoe water park rain snow storm plan plant smile cry drink ride race film show dream kiss hug wish watch match brush sail train ring bark bat can fly duck saw cold red pink green blue white black orange gold silver sweet light dark round square',
  verb:'run jump swim hop kick skip clap nap dig climb shout laugh sleep read walk cook paint play help look pull push fish talk lift wave dance hope care use fear end box map bag cup garden table school shoe water park rain snow storm plan plant smile cry drink ride race film show dream kiss hug wish watch match brush sail train ring bark bat can fly duck saw clean dry empty open free tidy',
  adjective:'cold red pink green blue white black orange gold silver sweet light dark round square fast hard late early high low straight well daily loud clean dry empty open free tidy',
  adverb:'fast hard late early high low straight well daily loud today yesterday tomorrow tonight inside outside below above over near behind before after',
  preposition:'inside outside below above over near behind before after since',
  pronoun:'that this these those each several some any all both either neither',
  determiner:'that this these those each several some any all both either neither his her its their my your our'};
 const LX={};const L=window.__L||{};for(const k in L)LX[k]=new Set(L[k].map(x=>String(x).toLowerCase()));
 const DS={};for(const k in D)DS[k]=new Set(D[k].split(' '));
 const CLS=[['noun',/\bnouns?\b|naming word/i],['verb',/\bverbs?\b|doing word/i],['adjective',/adjectives?|describing word/i],['adverb',/\badverbs?\b/i],['preposition',/preposition/i],['pronoun',/\bpronoun/i],['determiner',/determiner/i]];
 const clsOf=t=>{const m=CLS.find(([k,r])=>r.test(t));return m&&m[0]};
 const cl=w=>String(w).toLowerCase().replace(/[^a-z']/g,'');
 const VOW=/\ba ([aeiou]\w*)/i,AN=/\ban ([b-df-gj-np-tv-z]\w*)/i,OKA=/^(uni|use|usu|one|once|eu|or$|an$)/i;
 const txt=q=>[q[1],typeof q[2]==='string'?q[2]:'',...(q[0]==='m'?q[2]:[]),...(q[0]==='s'?q[3].map(x=>x[0]):[])].join(' | ');
 const look=(id,q)=>{const J=JSON.stringify(q),T=txt(q);
  const a=T.match(VOW);if(a&&!OKA.test(a[1])&&!/^A [A-Z]/.test(a[0]))bad.push(`${id} "a" before a vowel (${a[0]}): ${J}`);
  const b=T.match(AN);if(b&&!/^(hour|honest|heir)/i.test(b[1]))bad.push(`${id} "an" before a consonant (${b[0]}): ${J}`);
  const e=T.match(/\b\w+eed\b/gi)||[];e.forEach(w=>{if(!/^(seed|need|feed|speed|agreed|freed|bleed|breed|greed|weed|reed|deed|steed|indeed|proceed|succeed|exceed|guaranteed|disagreed)$/i.test(w))bad.push(`${id} odd -ed spelling "${w}": ${J}`)});
  if(q[0]==='m'){const head=q[1].split('\n')[0];const k=clsOf(head);if(k&&/^(Which word is an? |Choose the |Which is an? )/.test(head)&&!/correct|best|right|form|tense/.test(head)){q[2].forEach((o,i)=>{if(i!==q[3]&&DS[k]&&DS[k].has(cl(o)))bad.push(`${id} wrong option "${o}" can also be a ${k}: ${J}`)})}}
  if(q[0]==='t'){const k=clsOf(q[1]);if(k&&/^Tap (the|all the) (noun|verb|adjective|adverb|preposition|pronoun|determiner)/.test(q[1])&&!/phrase|possessive|possibility|how much|main noun|abstract/.test(q[1])){q[2].split(' ').forEach((w,i)=>{if(!q[3].includes(i)&&LX[k]&&LX[k].has(cl(w)))bad.push(`${id} "${w}" is not an answer but can also be a ${k}: ${J}`)})}}
  if(q[0]==='s'){const ks0=q[2].map(x=>/^Not /.test(x)?null:clsOf(x)),ks=ks0.filter(Boolean).length===2&&ks0[0]===ks0[1]?[null,null]:ks0;q[3].forEach(([w,c])=>{
   ks.forEach((k,j)=>{if(j!==c&&k&&DS[k]&&DS[k].has(cl(w)))bad.push(`${id} sorting word "${w}" could also go in "${q[2][j]}": ${J}`)});
   if(/^Not /.test(q[2][c]||'')){const k=clsOf(q[2][0]);if(k&&DS[k]&&DS[k].has(cl(w)))bad.push(`${id} "${w}" is put in "${q[2][c]}" but can be a ${k}: ${J}`)}})}};
 Y.forEach(y=>y.t.forEach(t=>{for(let l=0;l<3;l++){(t.q[l]||[]).forEach(q=>look(t.id+' L'+l+' (fixed)',q));
  if(GEN[t.id])for(let i=0;i<300;i++){let q;try{q=GEN[t.id][l]()}catch(e){continue}look(t.id+' L'+l,q)}}}));
 return [...new Set(bad)]}
