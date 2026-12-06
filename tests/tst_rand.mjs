/* Démarrages ALÉATOIRES (demande Claude Opus) : aucune disposition dessinée.
   On brouille les positions AVANT layout — le candidat physique devient
   inutilisable (paires proches / étalé), donc la forme finale ne peut venir
   que de dgEmbed + bfsEmbed + sélection par énergie.
   Chaque cage a 2 essais de départ avec les MÊMES critères : le test vérifie
   que le moteur TROUVE la forme depuis un démarrage aléatoire ; un mauvais
   bassin sur UN départ n'est un échec que s'il se reproduit au 2e essai. */
let rOK=0,rFAIL=0;
const rchk=(n,ok)=>{console.log((ok?'  OK  ':'  FAIL ')+' '+n);ok?rOK++:rFAIL++};
const rndDeg=v=>v*180/Math.PI;
const rndNbC=a=>a.bonds.filter(b=>b.fl!=='lattice').map(b=>b.a===a?b.b:b.a).filter(o=>o.Z===6);
function scramble(m){const mem=m.members;
for(let i=0;i<mem.length;i++){let p;do{p=new V3((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12)}
while(mem.some((a,j)=>j<i&&a.local.distanceTo(p)<2.5));mem[i].local=p}}
function cageRand(nom,NC,EDGES,angMin,angMax){
for(let att=0;att<2;att++){
const res=[];
/* -- un essai : construit, brouille, layout, mesure (sans compter) -- */
const at=mkBatch([[6,NC],[1,NC]]);
const cs=at.filter(a=>a.Z===6),hs=at.filter(a=>a.Z===1);
cs.forEach((a,i)=>{a.mb=[];EDGES.forEach(([u,v])=>{if(u===i)a.mb.push(cs[v]);if(v===i)a.mb.push(cs[u])})});
hs.forEach((h,i)=>{h.mb=[cs[i]]});
const r=solve(at),m=formOf(r,'C'+String(sbd(String(NC)))+'H'+String(sbd(String(NC))));
res.push([nom+' (aléatoire) formée',!!m]);
if(m){
scramble(m);layout(m);
const edges=[];for(let i=0;i<NC;i++)for(let j=i+1;j<NC;j++){const b=cs[i].bonds.find(b2=>(b2.a===cs[i]?b2.b:b2.a)===cs[j]);if(b)edges.push(cs[i].local.distanceTo(cs[j].local))}
const emin=Math.min(...edges),emax=Math.max(...edges);
res.push([nom+' (aléatoire) : '+EDGES.length+' arêtes ('+(emin/2).toFixed(2)+'–'+(emax/2).toFixed(2)+' Å)',edges.length===EDGES.length&&emax-emin<.25*emin]);
let mnA=999,mxA=0;
cs.forEach(a=>{const nbb=rndNbC(a);
for(let p=0;p<nbb.length;p++)for(let q=p+1;q<nbb.length;q++){const u=nbb[p].local.clone().sub(a.local),v=nbb[q].local.clone().sub(a.local);
const th=rndDeg(Math.acos(Math.max(-1,Math.min(1,u.dot(v)/(u.length()*v.length())))));mnA=Math.min(mnA,th);mxA=Math.max(mxA,th)}});
res.push([nom+' (aléatoire) : angles '+mnA.toFixed(0)+'–'+mxA.toFixed(0)+'° (attendu '+angMin+'–'+angMax+'°)',mnA>angMin-10&&mxA<angMax+10]);
/* H hors de la cage : critère générique (vrai pour toute cage, même non
   sphérique comme le cunéane) — le H doit être plus loin du centre de gravité
   du squelette C que son carbone hôte, sinon il serait enfoui dedans */
const cC=new V3();cs.forEach(a=>cC.add(a.local));cC.divideScalar(NC);
const okH=cs.every(a=>{const h=a.bonds.map(b=>b.a===a?b.b:b.a).find(o=>o.Z===1);
return h.local.distanceTo(cC)>a.local.distanceTo(cC)});
res.push([nom+' (aléatoire) : H vers l\'extérieur',okH]);
}
const bad=res.filter(x=>!x[1]);
if(!bad.length){res.forEach(x=>rchk(x[0],true));return}
if(att===0)console.log('  ⟳   '+nom+' : mauvais bassin au 1er essai, démarrage différent (mêmes critères)');
else bad.forEach(x=>rchk(x[0],false));
}
}
{ /* cubane : l'attracteur « cube aplati » (ratio 1,28) ne doit pas gagner */
cageRand('cubane',8,[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],90,90);
}
{ /* tétraédrane : graphe complet K4 — distances de graphe toutes = 1,
     cibles d=L partout → simplexe régulier exact (Claude Opus a raison :
     d(k)=L·√k y est exacte, pas fausse comme je l'avais dit) */
cageRand('tétraédrane',4,[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],60,60);
}
{ /* prismane : distances max de graphe = 2 → d(k)=L·√k quasi exact */
cageRand('prismane',6,[[0,1],[0,2],[1,2],[3,4],[3,5],[4,5],[0,3],[1,4],[2,5]],60,90);
}
{ /* cunéane C₈H₈ (SMILES PubChem C12C3C4C3C5C1C2C45) : LE test discriminant —
     diamètre de graphe 3, la formule d(k)=L·√k n'y est PAS exacte ; mélange
     de cycles à 3 et à 4 (arête dans les deux → priorité au cycle à 3) */
cageRand('cunéane',8,[[0,1],[1,2],[2,3],[3,1],[3,4],[4,5],[5,0],[6,0],[6,5],[7,6],[7,2],[7,4]],60,130);
}
{ /* cyclobutane C₄H₈ : validation du facteur de tension ×1,023 sur une
     molécule INDÉPENDANTE du cubane (réel : C-C 1,548 Å, angles ~88°) */
const at=mkBatch([[6,4],[1,8]]);
const cs=at.filter(a=>a.Z===6),hs=at.filter(a=>a.Z===1);
cs.forEach((a,i)=>{a.mb=[cs[(i+1)%4],cs[(i+3)%4]]});
hs.forEach((h,i)=>{h.mb=[cs[Math.floor(i/2)]]});
const r=solve(at),m=formOf(r,'C₄H₈');
rchk('cyclobutane formé',!!m);
if(m){scramble(m);layout(m);
const edges=[];for(let i=0;i<4;i++){const b=cs[i].bonds.find(b2=>(b2.a===cs[i]?b2.b:b2.a)===cs[(i+1)%4]);if(b)edges.push(cs[i].local.distanceTo((b.a===cs[i]?b.b:b.a).local))}
const emin=Math.min(...edges),emax=Math.max(...edges);
rchk('cyclobutane : 4 arêtes ('+(emin/2).toFixed(2)+'–'+(emax/2).toFixed(2)+' Å, réel 1,548)',edges.length===4&&emin/2>1.5&&emax/2<1.62);
let mnA=999,mxA=0;cs.forEach(a=>{const nbb=rndNbC(a);
const u=nbb[0].local.clone().sub(a.local),v=nbb[1].local.clone().sub(a.local);
const th=rndDeg(Math.acos(Math.max(-1,Math.min(1,u.dot(v)/(u.length()*v.length())))));mnA=Math.min(mnA,th);mxA=Math.max(mxA,th)});
rchk('cyclobutane : angles '+mnA.toFixed(0)+'–'+mxA.toFixed(0)+'° (réel ~88°, cyclobutane plié)',mnA>72&&mxA<106)}
}
console.log('');console.log('ALEATOIRE : '+rOK+' OK, '+rFAIL+' rFAIL');
if(rFAIL)process.exit(1);
