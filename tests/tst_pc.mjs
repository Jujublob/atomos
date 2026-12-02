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
console.log('');console.log('PUBCHEM : '+pOK+' OK, '+pFAIL+' FAIL');
if(pFAIL)process.exit(1);
