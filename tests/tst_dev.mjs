/* tests mod développeur : détection de la séquence « jujublob » (devKey) —
   les raccourcis existants (L = verrou, B…) ne doivent PAS être avalés hors
   séquence —, capture tronquée (devPush), rapport (devReport) */
let dvOK=0,dvFAIL=0;const dvchk=(n,ok)=>{console.log((ok?'  OK  ':'  FAIL')+' '+n);ok?dvOK++:dvFAIL++};
const feed=w=>[...w].map(c=>devKey(c));
{ /* séquence complète : 7 touches avalées, la 8e ouvre */
const r=feed('jujublob');
dvchk('séquence « jujublob » : 7×eat puis open',r.slice(0,7).every(x=>x==='eat')&&r[7]==='open');
dvchk('buffer réinitialisé après ouverture (l isolé → pass)',devKey('l')==='pass');
}
{ /* raccourcis existants intacts hors séquence */
dvchk('« l » isolé → pass (verrou caméra intact)',devKey('l')==='pass');
dvchk('« b » isolé → pass',devKey('b')==='pass');
dvchk('majuscule « L » → pass (devKey ne reçoit que a-z)',devKey('L')==='pass');
dvchk('touche non-lettre → pass',devKey('arrowup')==='pass');
}
{ /* fausse route : j puis x → x passe, la séquence peut repartir */
const r1=devKey('j'),r2=devKey('x'),r3=devKey('j');
dvchk('j→eat, x→pass, j redémarre→eat',r1==='eat'&&r2==='pass'&&r3==='eat');
}
{ /* mot dans un mot : « xjujublob » — le x est ignoré, le mot est détecté */
devKey('x');
const r=feed('jujublob');
dvchk('détection après pollution par une autre lettre',r[7]==='open');
}
{ /* délai > 3 s : la séquence est oubliée */
const realNow=Date.now;let fake=realNow();Date.now=()=>fake;
devKey('j');fake+=4000;
const r=devKey('u');
Date.now=realNow;
dvchk('délai > 3 s → séquence oubliée (u→pass)',r==='pass');
}
{ /* délai < 3 s : la séquence survit */
const realNow=Date.now;let fake=realNow();Date.now=()=>fake;
devKey('j');fake+=2000;
const r=devKey('u');
Date.now=realNow;devKey('x');
dvchk('délai < 3 s → séquence poursuivie (u→eat)',r==='eat');
}
{ /* devPush : troncature à 500 caractères + stack d'erreur conservée */
DEV.errs.length=0;
devPush('test','x'.repeat(1000));
dvchk('message tronqué à 500',DEV.errs[0].m.length===500);
devPush('test',new Error('boom de test'));
dvchk('stack d\u2019erreur conservée',DEV.errs[1].m.indexOf('boom de test')>=0);
}
{ /* devReport */
const base={ua:'TestBrowser 1.0',screen:'800×600 px',coarse:false,gl2:true,nAtoms:8,nBonds:12,nMols:1,T:298,P:101325};
let rep=devReport(Object.assign({},base,{errs:[]}));
dvchk('rapport : en-tête + WebGL ok',rep.indexOf('rapport développeur')>=0&&rep.indexOf('INDISPONIBLE')<0);
dvchk('rapport : scène et conditions',rep.indexOf('8 atomes, 12 liaison(s), 1 molécule(s)')>=0&&rep.indexOf('25 °C')>=0&&rep.indexOf('1.01 bar')>=0);
dvchk('rapport : aucune erreur',rep.indexOf('aucune erreur capturée')>=0);
DEV.errs.push({t:1,k:'réseau',m:'https://exemple.org → échec'});
rep=devReport(Object.assign({},base,{errs:DEV.errs}));
dvchk('rapport : erreurs listées avec leur type',rep.indexOf('[réseau] https://exemple.org → échec')>=0);
dvchk('rapport : WebGL indisponible signalé',devReport({ua:'u',gl2:false}).indexOf('INDISPONIBLE')>=0);
}
console.log('');console.log('DEV-MOD : '+dvOK+' OK, '+dvFAIL+' FAIL');
if(dvFAIL)process.exit(1);
