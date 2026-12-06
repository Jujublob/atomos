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
{ /* devReport avec problèmes détectés automatiquement */
const base={ua:'TestBrowser 1.0',screen:'800×600 px',coarse:false,gl2:true,nAtoms:8,nBonds:12,nMols:1,T:298,P:101325};
let rep=devReport(Object.assign({},base,{errs:[]}),['liaison non réciproque','fonction moteur absente : resolve']);
dvchk('rapport : section problèmes auto + liste',rep.indexOf('PROBLÈMES DÉTECTÉS AUTOMATIQUEMENT (2)')>=0&&rep.indexOf('✗ liaison non réciproque')>=0);
rep=devReport(Object.assign({},base,{errs:[]}),[]);
dvchk('rapport : rien à signaler quand tout va bien',rep.indexOf('aucun problème structurel détecté')>=0);
}
{ /* devScan : auto-diagnostic */
const fa=z=>({Z:z,pos:new V3(0,0,0),bonds:[],mol:null});
const clean={gl2:true,atoms:[],bonds:[],mols:[],fns:{resolve(){},layout(){}},st:{T:298,P:101325},errs:[]};
dvchk('scan : scène saine → aucun problème',devScan(clean).length===0);
dvchk('scan : WebGL absent signalé',devScan(Object.assign({},clean,{gl2:false})).some(p=>p.indexOf('WebGL')>=0));
const an=fa(6),bn=fa(6);an.pos=new V3(3,0,0);
const bnd={a:an,b:bn};an.bonds=[bnd];bn.bonds=[bnd];
const nb={a:fa(8),b:fa(1)}; /* orpheline : b hors scène */
dvchk('scan : liaison orpheline détectée',devScan(Object.assign({},clean,{bonds:[nb],atoms:[an,bn]})).some(p=>p.indexOf('orpheline')>=0));
/* le rendu enrobe chaque liaison dans un objet {b,...} — ne pas le confondre
   avec une liaison orpheline (bug réel constaté sur UO₂) */
const wp={b:bnd,g:{},cy:[],pts:{}};
dvchk('scan : liaison ENROBÉE saine → aucune fausse alerte',devScan(Object.assign({},clean,{atoms:[an,bn],bonds:[wp]})).length===0);
const wp2={b:{a:an,b:fa(1)},g:{},cy:[],pts:{}};
dvchk('scan : liaison ENROBÉE orpheline détectée',devScan(Object.assign({},clean,{atoms:[an,bn],bonds:[wp2]})).some(p=>p.indexOf('orpheline')>=0));
const an2=fa(6),bn2=fa(6);an2.pos=new V3(3,0,0);const b2={a:an2,b:bn2};an2.bonds=[b2];
dvchk('scan : liaison non réciproque détectée',devScan(Object.assign({},clean,{atoms:[an2,bn2],bonds:[b2]})).some(p=>p.indexOf('non réciproque')>=0));
const ax=fa(6),bx=fa(6);ax.pos=new V3(0,0,0);bx.pos=new V3(40,0,0);const bx2={a:ax,b:bx};ax.bonds=[bx2];bx.bonds=[bx2];
dvchk('scan : longueur aberrante détectée',devScan(Object.assign({},clean,{atoms:[ax,bx],bonds:[bx2]})).some(p=>p.indexOf('aberrante')>=0));
const aN=fa(6);aN.pos=new V3(0,0,0);aN.pos.x=NaN;
dvchk('scan : position NaN détectée',devScan(Object.assign({},clean,{atoms:[aN]})).some(p=>p.indexOf('NaN')>=0));
dvchk('scan : fonction moteur cassée détectée',devScan(Object.assign({},clean,{fns:{resolve:'pas une fonction',layout(){}}})).some(p=>p.indexOf('fonction moteur absente ou cassée : resolve')>=0));
dvchk('scan : molécule sans formule détectée',devScan(Object.assign({},clean,{mols:[{members:[],formula:''}]})).some(p=>p.indexOf('sans formule')>=0));
dvchk('scan : température invalide détectée',devScan(Object.assign({},clean,{st:{T:-5,P:1e5}})).some(p=>p.indexOf('température invalide')>=0));
/* QGP (T > 1,2·10^12 K) : les liaisons y sont brisées et les atomes
   s'agitent — une longueur aberrante n'y est pas une anomalie.
   Cas réel du rapport dev : 4 liaisons à 7,15 unités à 5,5·10^12 °C. */
dvchk('scan : QGP — longueur aberrante NON signalée à 5,5·10^12 K',devScan(Object.assign({},clean,{atoms:[ax,bx],bonds:[bx2],st:{T:5.5e12,P:1e29}})).every(p=>p.indexOf('aberrante')<0));
dvchk('scan : QGP — température 5,5·10^12 K valide',devScan(Object.assign({},clean,{st:{T:5.5e12,P:1e29}})).every(p=>p.indexOf('température invalide')<0));
dvchk('scan : hors QGP — longueur aberrante toujours signalée',devScan(Object.assign({},clean,{atoms:[ax,bx],bonds:[bx2],st:{T:298,P:1e5}})).some(p=>p.indexOf('aberrante')>=0));
dvchk('scan : erreurs capturées résumées',devScan(Object.assign({},clean,{errs:[{k:'erreur',m:'x'}]})).some(p=>p.indexOf('erreur(s) capturée(s)')>=0));
}
console.log('');console.log('DEV-MOD : '+dvOK+' OK, '+dvFAIL+' FAIL');
if(dvFAIL)process.exit(1);
