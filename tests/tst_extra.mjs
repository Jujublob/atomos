console.log('— Robustesse supplémentaire —');
{ /* re-résolution : chemin "déjà cubique + Kekulé" (mb mémorisé) */
const at=Array.from({length:60},()=>mkA(6));
let r=solve(at);const m1=formOf(r,'C₆₀');chk('C60 1re résolution',!!m1);
r=solve(at);const m2=formOf(r,'C₆₀');
chk('C60 re-résolution stable (mb)',!!m2&&m2.members.every(a=>a.bonds.length===3)&&m2.members.every(a=>a.mb.length===3));
layout(m2);
let rm=0;m2.members.forEach(a=>rm+=a.local.length());rm/=60;
chk('C60 re-résolution sphère (r='+rm.toFixed(2)+')',rm>5&&rm<8.5);
}
{ /* caféine */
const r=solve(mkBatch([[6,8],[1,10],[7,4],[8,2]]));
chk('caféine C₈H₁₀N₄O₂ formée',!!formOf(r,'C₈H₁₀N₄O₂'));
}
{ /* C40, C80 */
for(const n of[40,80]){
const r=solve(mkBatch([[6,n]]));
const m=formOf(r,'C'+String(String(sbd(String(n)))));
chk('C'+n+' formée',!!m);
if(m){const g=graph(m);chk('C'+n+' cubique ('+g.edges+' arêtes)',g.edges===3*n/2);
layout(m);
const idx=new Map(m.members.map((a,i)=>[a,i]));
const rot=m.members.map((a,i)=>(a.mb||[]).map(o=>idx.get(o)).filter(j=>j!==undefined));
const cc=rcCensus(n,rot,m.members.map(a=>a.local));
chk('C'+n+' census {5:12,6:'+(n/2-10)+'}',cc.broke===0&&cc.hist[5]===12&&cc.hist[6]===n/2-10)}}
}
{ /* C120, C180 : temps */
for(const n of[120,180]){
const t0=Date.now();
const r=solve(mkBatch([[6,n]]));
const m=formOf(r,'C'+String(String(sbd(String(n)))));
const ms=Date.now()-t0;
chk('C'+n+' formée en '+ms+' ms',!!m);
if(m){const g=graph(m);chk('C'+n+' cubique',g.edges===3*n/2)}}
}
console.log('');console.log('BILAN : '+OK+' OK, '+FAIL+' FAIL');
process.exit(FAIL?1:0);
