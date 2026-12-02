/* cages tendues génériques : tétraédrane C₄H₄ et prismane C₆H₆
   (assemblage forcé mb — même méthode que le cubane ; cunéane non testé :
   connectivité non dérivable de façon fiable sans référence) */
const nbC=a=>a.bonds.filter(b=>b.fl!=='lattice').map(b=>b.a===a?b.b:b.a).filter(o=>o.Z===6);
const cgDeg=(v)=>v*180/Math.PI;
function cageTest(nom,NC,EDGES,angMin,angMax,tri){
const at=mkBatch([[6,NC],[1,NC]]);
const cs=at.filter(a=>a.Z===6),hs=at.filter(a=>a.Z===1);
cs.forEach((a,i)=>{a.mb=[];EDGES.forEach(([u,v])=>{if(u===i)a.mb.push(cs[v]);if(v===i)a.mb.push(cs[u])})});
hs.forEach((h,i)=>{h.mb=[cs[i]]});
const r=solve(at),m=formOf(r,'C'+String(sbd(String(NC)))+'H'+String(sbd(String(NC))));
gchk(nom+' formé (assemblage forcé)',!!m);
if(!m)return;
layout(m);
const edges=[];for(let i=0;i<NC;i++)for(let j=i+1;j<NC;j++){const b=cs[i].bonds.find(b2=>(b2.a===cs[i]?b2.b:b2.a)===cs[j]);if(b)edges.push(cs[i].local.distanceTo(cs[j].local))}
const emin=Math.min(...edges),emax=Math.max(...edges);
gchk(nom+' : '+EDGES.length+' arêtes égales ('+(emin/2).toFixed(2)+'–'+(emax/2).toFixed(2)+' Å)',edges.length===EDGES.length&&emax-emin<.2*emin);
let mnA=999,mxA=0;
cs.forEach(a=>{const nbb=nbC(a);if(nbb.length<2)return;
for(let p=0;p<nbb.length;p++)for(let q=p+1;q<nbb.length;q++){const u=nbb[p].local.clone().sub(a.local),v=nbb[q].local.clone().sub(a.local);
const th=cgDeg(Math.acos(Math.max(-1,Math.min(1,u.dot(v)/(u.length()*v.length())))));mnA=Math.min(mnA,th);mxA=Math.max(mxA,th)}});
gchk(nom+' : angles C-C-C '+mnA.toFixed(0)+'–'+mxA.toFixed(0)+'° (attendu '+angMin+'–'+angMax+'°)',mnA>angMin-8&&mxA<angMax+8);
const okH=cs.every(a=>{const h=a.bonds.map(b=>b.a===a?b.b:b.a).find(o=>o.Z===1);
const dir=h.local.clone().sub(a.local).normalize(),cen=a.local.clone().normalize();
return dir.dot(cen)>0});
gchk(nom+' : H orientés vers l\'extérieur',okH);
}
{ /* tétraédrane C₄H₄ : tétraèdre complet K4, 6 arêtes, tous les angles 60° */
cageTest('tétraédrane',4,[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],60,60,true);
}
{ /* prismane C₆H₆ : prisme triangulaire, 9 arêtes, triangles 60° + rectangles 90° */
cageTest('prismane',6,[[0,1],[0,2],[1,2],[3,4],[3,5],[4,5],[0,3],[1,4],[2,5]],60,90,true);
}
console.log('');console.log('CAGES : '+GOKN+' OK, '+GFAIL+' GFAIL');
if(GFAIL)process.exit(1);
