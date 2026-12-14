/* tests PubChem 3D : parseSdf, vf2Iso, discrimination d'isomères */
let pOK=0,pFAIL=0;const pchk=(n,ok)=>{console.log((ok?'  OK  ':'  FAIL')+' '+n);ok?pOK++:pFAIL++};
const mkSdf=(els,xyz,bonds)=>{
const L=[];
L.push('test','ATOMOS','comment',String(els.length).padStart(3)+String(bonds.length).padStart(3)+'  0  0  0  0  0  0  0  0999 V2000');
els.forEach((e,i)=>L.push(xyz[i].map(v=>v.toFixed(4).padStart(10)).join('')+' '+e.padEnd(3)+' 0  0  0  0  0  0  0  0  0  0  0  0  0  0  0  0'));
bonds.forEach(([a,b])=>L.push(String(a+1).padStart(3)+String(b+1).padStart(3)+'  1  0  0  0  0'));
return L.join('\n')};
{ /* benzène : graphe cycle 6 + 6 H */
const at=mkBatch([[6,6],[1,6]]);
const r=solve(at);const m=formOf(r,'C₆H₆');
pchk('benzène formée',!!m);
if(m){const g=molGraph(m);
/* SDF benzène réel (CID 241) simplifié : positions arbitraires valides */
const C=[[1.2,0.7,0],[0,1.4,0],[-1.2,0.7,0],[-1.2,-0.7,0],[0,-1.4,0],[1.2,-0.7,0]];
const els=['C','C','C','C','C','C','H','H','H','H','H','H'];
const xyz=[...C,...C.map(p=>[p[0]*1.8,p[1]*1.8,0])];
const bonds=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6],[1,7],[2,8],[3,9],[4,10],[5,11]];
const map=vf2Iso(g,parseSdf(mkSdf(els,xyz,bonds)));
pchk('benzène ↔ SDF benzène : isomorphisme '+(map?'trouvé':'ABSENT'),!!map&&map.length===12);
/* discrimination : le graphe du benzène ne doit PAS matcher le cyclohexane (pas de liaisons multiples… ordres ignorés ! même graphe 6-cycle+6H) */
}
}
{ /* cubane vs cunéane : graphes NON isomorphes, la base ne doit jamais
     renvoyer la géométrie du mauvais isomère */
const mkCage=(CE)=>{const at=mkBatch([[6,8],[1,8]]);
const cs=at.filter(a=>a.Z===6),hs=at.filter(a=>a.Z===1);
cs.forEach((a,i)=>{a.mb=[];CE.forEach(([u,v])=>{if(u===i)a.mb.push(cs[v]);if(v===i)a.mb.push(cs[u])})});
hs.forEach((h,i)=>{h.mb=[cs[i]]});
const r=solve(at);return formOf(r,'C₈H₈')};
const CEcub=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
const CEcun=[[0,1],[1,2],[2,3],[3,1],[3,4],[4,5],[5,0],[6,0],[6,5],[7,6],[7,2],[7,4]];
const mcub=mkCage(CEcub),mcun=mkCage(CEcun);
pchk('cubane + cunéane formés',!!mcub&&!!mcun);
if(mcub&&mcun){
const gCub=molGraph(mcub),gCun=molGraph(mcun);
/* SDF = graphe du CUBANE (atomes+12 liaisons) */
const xyz=Array.from({length:16},(_,i)=>[i*.5,i*.3,i*.2]);
const els=['C','C','C','C','C','C','C','C','H','H','H','H','H','H','H','H'];
const bonds=[...CEcub, [0,8],[1,9],[2,10],[3,11],[4,12],[5,13],[6,14],[7,15]];
const sdfCub=parseSdf(mkSdf(els,xyz,bonds));
pchk('cubane ↔ SDF cubane : isomorphisme',!!vf2Iso(gCub,sdfCub));
pchk('cunéane ↔ SDF cubane : REFUS (isomères différents)',!vf2Iso(gCun,sdfCub));
pchk('cubane ↔ SDF cunéane : REFUS',!vf2Iso(gCub,(()=>{const b2=[...CEcun,[0,8],[1,9],[2,10],[3,11],[4,12],[5,13],[6,14],[7,15]];
return parseSdf(mkSdf(els,xyz,b2))})()));
}
}
{ /* H₂O : la molécule la plus simple */
const at=mkBatch([[8,1],[1,2]]);
const r=solve(at);const m=formOf(r,'H₂O');
pchk('H₂O formée',!!m);
if(m){const g=molGraph(m);
const map=vf2Iso(g,parseSdf(mkSdf(['O','H','H'],[[0,0,0],[1,0,0],[0,1,0]],[[0,1],[0,2]])));
pchk('H₂O ↔ SDF eau : isomorphisme (O au centre)',!!map&&g.els[map[0]]==='O');
}
}
{ /* robustesse réseau : un incident TRANSITOIRE (micro-coupure, timeout,
     5xx) ne doit pas empoisonner PC_CACHE — sinon PubChem n'est plus jamais
     interrogé pour la molécule, même réseau revenu. Un 404 (formule absente
     de la base) reste une réponse définitive, mémorisée. */
const at=mkBatch([[8,1],[1,2]]);
const r=solve(at);const m=formOf(r,'H₂O');
pchk('H₂O (robustesse réseau) formée',!!m);
if(m){
const realFetch=globalThis.fetch;
if(!globalThis.calcShow)globalThis.calcShow=()=>{};
const aline=(x,y,z,e)=>[x,y,z].map(v=>v.padStart(10)).join('')+' '+e.padEnd(3)+'  0  0  0  0  0  0  0  0  0  0  0  0  0  0  0  0';
const sdf=['test','ATOMOS','comment','  3  2  0  0  0  0  0  0  0  0999 V2000',
aline('0.0000','0.0000','0.0000','O'),
aline('0.9600','0.0000','0.0000','H'),
aline('-0.2400','0.9270','0.0000','H'),
'  1  2  1  0  0  0  0','  1  3  1  0  0  0  0','M  END','$$$$',''].join('\n');
const O=m.members.find(a=>a.Z===8),Hs=m.members.filter(a=>a.Z===1);
const netUp=async u=>String(u).includes('/cids/')
 ?{ok:true,status:200,json:async()=>({IdentifierList:{CID:[42]}})}
 :{ok:true,status:200,text:async()=>sdf};
globalThis.fetch=async()=>{throw new TypeError('Failed to fetch')};
await pubchemGeom([m]);
pchk('réseau KO : pas de géométrie, échec NON mémorisé (retry possible)',!m._pc&&PC_CACHE.size===0);
globalThis.fetch=netUp;
await pubchemGeom([m]);
pchk('réseau revenu : géométrie PubChem appliquée (O–H = 1,92)',m._pc===true
 &&Hs.every(h=>Math.abs(O.local.distanceTo(h.local)-1.92)<.1));
PC_CACHE.clear();m._pc=false;
globalThis.fetch=async()=>({ok:false,status:500,json:async()=>({}),text:async()=>''});
await pubchemGeom([m]);
pchk('HTTP 500 : incident non mémorisé',PC_CACHE.size===0&&!m._pc);
globalThis.fetch=netUp;
await pubchemGeom([m]);
pchk('récupération après 5xx : géométrie appliquée',m._pc===true);
PC_CACHE.clear();
globalThis.fetch=async()=>({ok:false,status:404,json:async()=>({}),text:async()=>''});
await pubchemGeom([m]);
pchk('HTTP 404 (formule absente de la base) : réponse définitive mémorisée',PC_CACHE.size===1);
globalThis.fetch=realFetch;
}
}
console.log('');console.log('PUBCHEM : '+pOK+' OK, '+pFAIL+' FAIL');
if(pFAIL)process.exit(1);
