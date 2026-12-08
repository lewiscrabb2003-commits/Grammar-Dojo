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
 ['day','week','night','morning','evening','class','bath','home','park','garden','house','road','street','shop','beach','sea','sky','moon','sun','room','kitchen','bed','door','window','car','bus','train','book','friend','mum','dad','gran','teacher','lunch','breakfast','dinner','party','game','football','tea','water','rain','snow','field','river','bridge','hill','tree','wall','gate','shed','town','city'].forEach(w=>{(LX.noun=LX.noun||new Set()).add(w)});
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
  if(q[0]==='t'){const W=q[2].split(' '),A=q[3].map(i=>W[i]||''),P=q[1];const bad1=m=>bad.push(`${id} ${m}: ${J}`);
   if(q[3].some(i=>i<0||i>=W.length))bad1('answer position outside the sentence');
   const rules=[[/verb phrase/,()=>A.some(w=>/^(had|have|has|was|were|is|am|are|will)$/i.test(w))&&A.length>=2,'verb phrase answer has no helping verb'],
    [/first word inside the brackets/,()=>A.every(w=>w.startsWith('(')),'answer is not the first word inside the brackets'],
    [/last word inside the dashes/,()=>q[3].every(i=>W[i+1]==='–'),'answer is not the last word inside the dashes'],
    [/first word that is spoken/,()=>A.every(w=>w.startsWith('"')),'answer is not the first spoken word'],
    [/last word that is spoken/,()=>A.every(w=>/["”]$/.test(w)),'answer is not the last spoken word'],
    [/needs? a capital letter/,()=>A.every(w=>/^[a-z]/.test(w)),'answer does not need a capital letter'],
    [/last word of the fronted adverbial/,()=>A.every(w=>/,$/.test(w)),'answer is not followed by a comma'],
    [/needs an apostrophe/,()=>A.every(w=>/s[.?!]?$/.test(w)),'answer is not a word ending in s'],
    [/^Tap the conjunction/,()=>A.every(w=>/^(because|so|but|and|or|when|before|after|until|while|although|as|if|since)$/i.test(w.replace(/[^a-z]/gi,''))),'answer is not a conjunction'],
    [/relative pronoun/,()=>A.every(w=>/^(who|which|where|when|whose|that)$/i.test(w.replace(/[^a-z]/gi,''))),'answer is not a relative pronoun'],
    [/modal verb/,()=>A.every(w=>/^(might|could|should|will|must|may|can|would|shall)$/i.test(w.replace(/[^a-z]/gi,''))),'answer is not a modal verb'],
    [/^Tap the preposition/,()=>A.every(w=>/^(under|behind|on|above|beside|inside|below|near|over|after|before|during|beneath|between|until|through|across|onto|into|towards|up|down)$/i.test(w.replace(/[^a-z]/gi,''))),'answer is not a preposition']];
   rules.forEach(([r,f,m])=>{if(r.test(P)&&!f())bad1(m)})}
  if(q[0]==='s'){const ks0=q[2].map(x=>/^Not /.test(x)?null:clsOf(x)),ks=ks0.filter(Boolean).length===2&&ks0[0]===ks0[1]?[null,null]:ks0;q[3].forEach(([w,c])=>{
   ks.forEach((k,j)=>{if(j!==c&&k&&DS[k]&&DS[k].has(cl(w)))bad.push(`${id} sorting word "${w}" could also go in "${q[2][j]}": ${J}`)});
   if(/^Not /.test(q[2][c]||'')){const k=clsOf(q[2][0]);if(k&&DS[k]&&DS[k].has(cl(w)))bad.push(`${id} "${w}" is put in "${q[2][c]}" but can be a ${k}: ${J}`)}})}};
 Y.forEach(y=>y.t.forEach(t=>{for(let l=0;l<3;l++){(t.q[l]||[]).forEach(q=>look(t.id+' L'+l+' (fixed)',q));
  if(GEN[t.id])for(let i=0;i<300;i++){let q;try{q=GEN[t.id][l]()}catch(e){continue}look(t.id+' L'+l,q)}}}));
 try{const B=window.__BG||{};Object.keys(B.BG||{}).forEach(k=>{if(!(B.BGFX||{})[k])bad.push(`scene ${k} has no movement (every scene must move)`)})}catch(e){bad.push('scene movement check failed: '+e)}
 return [...new Set(bad)]}
