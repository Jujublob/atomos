/* tests Horde : parseur hordeParse — format strict (formule, nom, texte brut),
   validation de la formule contre la nôtre, nettoyage markdown */
let hOK=0,hFAIL=0;const hchk=(n,ok)=>{console.log((ok?'  OK  ':'  FAIL')+' '+n);ok?hOK++:hFAIL++};
{ /* réponse conforme */
const r=hordeParse("C6H6\nbenzène\nHydrocarbure aromatique cyclique. Ses liaisons sont délocalisées.","C6H6");
hchk('réponse conforme : nom',!!r&&r.name==='benzène');
hchk('réponse conforme : desc brute',!!r&&r.desc==='Hydrocarbure aromatique cyclique. Ses liaisons sont délocalisées.');
hchk('réponse conforme : src=horde',!!r&&r.src==='horde');
}
{ /* markdown indésirable nettoyé */
const r=hordeParse("**H2O**\n## Eau\n- Molécule polaire\n# angle 105°","H2O");
hchk('markdown nettoyé : formule extraite',!!r&&r.name==='Eau');
hchk('markdown nettoyé : desc sans # ni *',!!r&&r.desc.indexOf('#')<0&&r.desc.indexOf('*')<0&&r.desc.indexOf('Molécule polaire')>=0);
}
{ /* formule en indices Unicode (C₆H₆) acceptée */
const r=hordeParse('C₆H₆\nbenzène\nHydrocarbure aromatique.','C6H6');
hchk('indices Unicode acceptés',!!r&&r.name==='benzène');
}
{ /* formule FAUSSE (H2O2 au lieu de H2O) → rejet total, pas de description mensongère */
const r=hordeParse("H2O2\nperoxyde\ndescription quelconque","H2O");
hchk('formule erronée → rejet',r===null);
}
{ /* pas de formule en 1re ligne → rejet */
const r=hordeParse("L'eau est une molécule très courante.\nEau\ndesc","H2O");
hchk('pas de formule en 1re ligne → rejet',r===null);
}
{ /* réponse vide/garbage → rejet */
hchk('vide → rejet',hordeParse('','H2O')===null);
hchk('markdown seul → rejet',hordeParse('```python\nprint(1)\n```','H2O')===null);
}
{ /* notation Hill inversée mais mêmes effectifs : acceptée (les effectifs sont ce qui compte) */
const r=hordeParse("H12C6\ncyclohexane\nCycle saturé à six carbones.","C6H12");
hchk('même effectif, ordre différent → accepté',!!r&&r.name==='cyclohexane');
}
{ /* nom manquant (2 lignes seulement) */
const r=hordeParse("NaCl\nChlorure de sodium : sel ionique composé d'ions sodium et chlorure.","NaCl");
hchk('sans nom → inconnu, desc conservée',!!r&&r.name==='inconnu'&&r.desc.indexOf('sel ionique')>=0);
}
{ /* bavardage AVANT la formule : toléré tant que la formule est exacte */
const r=hordeParse("Bien sûr ! Voici la réponse :\nC6H6\nbenzène\nHydrocarbure aromatique cyclique.","C6H6");
hchk('bavardage avant la formule → accepté',!!r&&r.name==='benzène'&&r.desc.indexOf('aromatique')>=0);
}
{ /* formule fausse nulle part dans la réponse → rejet total */
const r=hordeParse("Voici ma réponse complète :\nH2O2 est la réponse\nperoxyde\ndesc","H2O");
hchk('formule fausse partout → rejet',r===null);
}
{ /* CAS RÉEL O₂U : formule exacte mais le modèle recopie l'entrée du SIGLE */
const r=hordeParse("O2U\n**Liste de sigles de trois caractères**\nCet article contient une liste de sigles et d'acronymes de trois caractères.","O2U");
hchk('glose de sigle/encyclopédie → rejet même formule exacte',r===null);
}
{ /* fetchR : une seule relance après micro-coupure réseau (« Failed to
   fetch » en rafale sur TOUS les endpoints du rapport dev = connexion tombée
   un instant). fetchR ne relance QUE sur TypeError (échec réseau), jamais
   sur une erreur HTTP nette ni sur un dépassement de délai. */
let n=0;const _f=globalThis.fetch;
globalThis.fetch=async()=>{n++;if(n===1)throw new TypeError('Failed to fetch');return {ok:true,status:200}};
const r1=await fetchR('https://exemple.org/sonde',{signal:AbortSignal.timeout(7000)});
hchk('fetchR : relance 1× après échec réseau → succès',r1.ok===true&&n===2);
n=0;globalThis.fetch=async()=>{n++;throw new TypeError('Failed to fetch')};
let threw=false;try{await fetchR('https://exemple.org/sonde',{})}catch(e){threw=e instanceof TypeError}
hchk('fetchR : 2 échecs réseau consécutifs → erreur propagée',threw&&n===2);
n=0;globalThis.fetch=async()=>{n++;return {ok:false,status:404}};
const r2=await fetchR('https://exemple.org/sonde',{});
hchk('fetchR : erreur HTTP → PAS de relance (réponse nette)',r2.status===404&&n===1);
globalThis.fetch=_f;
}
console.log('');console.log('HORDE : '+hOK+' OK, '+hFAIL+' FAIL');
if(hFAIL)process.exit(1);
