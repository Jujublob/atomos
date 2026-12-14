let GFAIL=0,GOKN=0;
const gchk=(name,cond)=>{if(cond){GOKN++;console.log('  OK  '+name)}else{GFAIL++;console.log('  GFAIL '+name)}};
const deg=r=>r*180/Math.PI;

console.log('— Hückel : ordres de liaison π —');
{
const r=solve(mkBatch([[6,2],[1,4]]));
huckel(r.bonds);
const m=r.mols[0],cc=m.members.filter(a=>a.Z===6);
const bcc=cc[0].bonds.find(b=>(b.a===cc[0]?b.b:b.a)===cc[1]);
gchk('éthène C=C fo=2.0 (obtenu '+(bcc.fo||0).toFixed(3)+')',Math.abs((bcc.fo||0)-2)<.05);
}
{
const r=solve(mkBatch([[6,4],[1,6]]));
huckel(r.bonds);
const m=r.mols[0];
const cs=m.members.filter(a=>a.Z===6);
let start=cs.find(a=>a.bonds.filter(b=>(b.a===a?b.b:b.a).Z===6).length===1)||cs[0];
const chain=[],seenC=new Set([start]);chain.push(start);
while(chain.length<4){const cur=chain[chain.length-1];const nx=cur.bonds.map(b=>b.a===cur?b.b:b.a).find(o=>o.Z===6&&!seenC.has(o));if(!nx)break;seenC.add(nx);chain.push(nx)}
const fo=[];for(let i=0;i<3;i++){const b=chain[i].bonds.find(b2=>(b2.a===chain[i]?b2.b:b2.a)===chain[i+1]);fo.push(b?(b.fo||1):0)}
gchk('butadiène 1,894/1,447/1,894 (obtenu '+fo.map(x=>x.toFixed(3)).join('/')+')',
Math.abs(fo[0]-1.894)<.1&&Math.abs(fo[1]-1.447)<.1&&Math.abs(fo[2]-1.894)<.1);
}
{
const r=solve(mkBatch([[6,6],[1,6]]));
huckel(r.bonds);
const m=r.mols[0],cs=m.members.filter(a=>a.Z===6);
const fos=cs.map(a=>{const b=a.bonds.find(b2=>{const o=b2.a===a?b2.b:b2.a;return o.Z===6});return b?b.fo||1:1});
gchk('benzène 1,667 uniforme ('+fos.map(x=>x.toFixed(2)).join(',')+')',fos.every(f=>Math.abs(f-1.667)<.06));
}

console.log('— VSEPR : angles réels —');
{
const r=solve(mkBatch([[8,1],[1,2]]));
const m=r.mols[0];layout(m);
const o=m.members.find(a=>a.Z===8);
const B=o.bonds[0].a===o?o.bonds[0].b:o.bonds[0].a,C=o.bonds[1].a===o?o.bonds[1].b:o.bonds[1].a;
const th=deg(Math.acos(Math.max(-1,Math.min(1,o.dirOf.get(B).dot(o.dirOf.get(C))))));
gchk('H₂O ≈104,5° (obtenu '+th.toFixed(1)+'°)',th>100&&th<109);
}
{
const r=solve(mkBatch([[7,1],[1,3]]));
const m=r.mols[0];layout(m);
const n=m.members.find(a=>a.Z===7);
const B=n.bonds[0].a===n?n.bonds[0].b:n.bonds[0].a,C=n.bonds[1].a===n?n.bonds[1].b:n.bonds[1].a;
const th=deg(Math.acos(Math.max(-1,Math.min(1,n.dirOf.get(B).dot(n.dirOf.get(C))))));
gchk('NH₃ ≈107° (obtenu '+th.toFixed(1)+'°)',th>103&&th<111);
}
{
const r=solve(mkBatch([[54,1],[9,2]]));
const m=r.mols[0];gchk('XeF₂ formée',!!m);
if(m){layout(m);const xe=m.members.find(a=>a.Z===54);
const B=xe.bonds[0].a===xe?xe.bonds[0].b:xe.bonds[0].a,C=xe.bonds[1].a===xe?xe.bonds[1].b:xe.bonds[1].a;
const th=deg(Math.acos(Math.max(-1,Math.min(1,xe.dirOf.get(B).dot(xe.dirOf.get(C))))));
gchk('XeF₂ linéaire 180° (obtenu '+th.toFixed(1)+'°)',th>174)}}
{
const r=solve(mkBatch([[17,1],[9,3]]));
const m=r.mols[0];gchk('ClF₃ formée',!!m);
if(m){layout(m);const cl=m.members.find(a=>a.Z===17);
const ds=cl.bonds.map(b=>cl.dirOf.get(b.a===cl?b.b:b.a)).filter(Boolean);
let mn=999,mx=0;
for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++){const th=deg(Math.acos(Math.max(-1,Math.min(1,ds[i].dot(ds[j])))));mn=Math.min(mn,th);mx=Math.max(mx,th)}
gchk('ClF₃ en T : grand angle '+mx.toFixed(1)+'°, petit '+mn.toFixed(1)+'°',mx>165&&mn<95)}}
{
const r=solve(mkBatch([[16,1],[9,6]]));
const m=r.mols[0];gchk('SF₆ formée',!!m);
if(m){layout(m);const s=m.members.find(a=>a.Z===16);
const ds=s.bonds.map(b=>s.dirOf.get(b.a===s?b.b:b.a)).filter(Boolean);
let mn=999,mx=0;
for(let i=0;i<ds.length;i++)for(let j=i+1;j<ds.length;j++){const th=deg(Math.acos(Math.max(-1,Math.min(1,ds[i].dot(ds[j])))));mn=Math.min(mn,th);mx=Math.max(mx,th)}
gchk('SF₆ octaèdre (angles '+mn.toFixed(1)+'–'+mx.toFixed(1)+'°)',mn>85&&mn<95&&(mx<95||Math.abs(mx-180)<5))}}

console.log('— Cubane : cube réel (angles 90°) —');
{
/* assemblage forcé (mb) : l'auto-solve C₈H₈ donne un autre isomère
   (degrés C-C 3,2,2,3,3,2,2,3) — le cubane est un produit cinétique ; le
   cube est ce que l'utilisateur construit au glisser-déposer */
const at=mkBatch([[6,8],[1,8]]);
const cs8=at.filter(a=>a.Z===6),hs8=at.filter(a=>a.Z===1);
const CE=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
cs8.forEach((a,i)=>{a.mb=[];CE.forEach(([u,v])=>{if(u===i)a.mb.push(cs8[v]);if(v===i)a.mb.push(cs8[u])})});
hs8.forEach((h,i)=>{h.mb=[cs8[i]]});
const r=solve(at);
const m=formOf(r,'C₈H₈');
gchk('cubane formé (assemblage forcé)',!!m);
if(m){layout(m);const cs=m.members.filter(a=>a.Z===6);
// distances C-C : les 12 arêtes du cube = liaisons
const edges=[];
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){const b=cs[i].bonds.find(b2=>(b2.a===cs[i]?b2.b:b2.a)===cs[j]);if(b)edges.push(cs[i].local.distanceTo(cs[j].local))}
const emin=Math.min(...edges),emax=Math.max(...edges);
// diagonales de face et du cube : les autres paires
const diags=[];
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){if(cs[i].bonds.some(b2=>(b2.a===cs[i]?b2.b:b2.a)===cs[j]))continue;
const d=cs[i].local.distanceTo(cs[j].local);diags.push(d)}
const dmin=Math.min(...diags);
gchk('cubane : 12 arêtes égales ('+(emin/2).toFixed(2)+'–'+(emax/2).toFixed(2)+' Å)',edges.length===12&&emax-emin<.15*emin);
gchk('cubane : diagonales > arêtes (ratio '+(dmin/emin).toFixed(2)+' ≥ √2=1.41)',dmin/emin>1.36);
// angle C-C-C ≈ 90°
let mnA=999,mxA=0;
cs.forEach(a=>{const nb=a.bonds.map(b=>b.a===a?b.b:b.a).filter(o=>o.Z===6);
if(nb.length===3){for(let p=0;p<3;p++)for(let q=p+1;q<3;q++){const u=nb[p].local.clone().sub(a.local),v=nb[q].local.clone().sub(a.local);
const th=deg(Math.acos(Math.max(-1,Math.min(1,u.dot(v)/(u.length()*v.length())))));mnA=Math.min(mnA,th);mxA=Math.max(mxA,th)}}});
gchk('cubane : angles C-C-C '+mnA.toFixed(0)+'–'+mxA.toFixed(0)+'° (cube : 90°)',mnA>82&&mxA<98);
// H vers l'extérieur
const okH=cs.every(a=>{const h=a.bonds.map(b=>b.a===a?b.b:b.a).find(o=>o.Z===1);
const dir=h.local.clone().sub(a.local).normalize(),cen=a.local.clone().normalize();
return dir.dot(cen)>0});
gchk('cubane : H orientés vers l\'extérieur',okH);
}
}

console.log('— Longueurs de liaison réelles (Cordero, 1 Å = 2 unités) —');
gchk('O-H ≈0,96 Å → '+(blen({Z:8},{Z:1},'polar',1)/2).toFixed(3)+' Å',Math.abs(blen({Z:8},{Z:1},'polar',1)/2-.965)<.02);
gchk('C-C simple ≈1,52 Å → '+(blen({Z:6},{Z:6},'covalent',1)/2).toFixed(3)+' Å',Math.abs(blen({Z:6},{Z:6},'covalent',1)/2-1.52)<.005);
gchk('C=C ≈1,34 Å → '+(blen({Z:6},{Z:6},'covalent',2)/2).toFixed(3)+' Å',Math.abs(blen({Z:6},{Z:6},'covalent',2)/2-1.34)<.02);
gchk('C≡C ≈1,20 Å → '+(blen({Z:6},{Z:6},'covalent',3)/2).toFixed(3)+' Å',Math.abs(blen({Z:6},{Z:6},'covalent',3)/2-1.20)<.02);
gchk('NaCl ionique ≈2,8 Å → '+(blen({Z:11},{Z:17},'ionic',1)/2).toFixed(2)+' Å',Math.abs(blen({Z:11},{Z:17},'ionic',1)/2-2.8)<.08);
gchk('C-H ≈1,07/1,09 Å → '+(blen({Z:6},{Z:1},'covalent',1)/2).toFixed(3)+' Å',(x=>x>1.05&&x<1.10)(blen({Z:6},{Z:1},'covalent',1)/2));

console.log('— Benzène : liaisons égales + planéité (fin) —');
{
const r=solve(mkBatch([[6,6],[1,6]]));
huckel(r.bonds);
const m=r.mols[0];layout(m);
const cs=m.members.filter(a=>a.Z===6);
const lens=cs.map(a=>{const b=a.bonds.find(b2=>{const o=b2.a===a?b2.b:b2.a;return o.Z===6});return b?a.local.distanceTo((b.a===a?b.b:b.a).local):1e9}).filter(l=>l<1e8);
const lmin=Math.min(...lens),lmax=Math.max(...lens);
gchk('6 liaisons C-C égales ('+((lmin/2).toFixed(3))+'–'+(lmax/2).toFixed(3)+' Å)',lmax-lmin<.12*lmin);
const c0=cs.map(a=>a.local).reduce((s,v)=>s.add(v.clone()),new V3()).multiplyScalar(1/6);
let v1=new V3(1,.37,.21).normalize();for(let k=0;k<60;k++){const w=new V3();cs.forEach(x=>{const p=x.local.clone().sub(c0);w.addScaledVector(p,p.dot(v1))});if(w.lengthSq()<1e-14)break;v1=w.normalize()}
let v2=new V3(.21,1,.37).normalize();for(let k=0;k<60;k++){const w=new V3();cs.forEach(x=>{const p=x.local.clone().sub(c0);w.addScaledVector(p,p.dot(v2))});w.addScaledVector(v1,-w.dot(v1));if(w.lengthSq()<1e-14)break;v2=w.normalize()}
const nrm=new V3().crossVectors(v1,v2).normalize();
const dev=cs.map(a=>Math.abs(a.local.clone().sub(c0).dot(nrm))).reduce((s,v)=>s+v,0);
gchk('cycle planaire (déviation='+dev.toFixed(3)+')',dev<.4);
}
console.log('— Échelle réelle : longueurs physiques en Å, propres à CHAQUE molécule —');
{
/* l'ancien code realScale rendait 1,2 Å pour TOUTES les liaisons (table
   {H-O, défaut}) : C–C, N≡N, NaCl confondaient toutes les molécules.
   Correctif : mêmes données que l'échelle spectacle (Cordero +
   Schomaker-Stevenson + ordre), exprimées en Å (1 Å = 2 unités moteur). */
const A6={Z:6,q:0},A1={Z:1,q:0},A8={Z:8,q:0},A7={Z:7,q:0},Ana={Z:11,q:1},Acl={Z:17,q:-1};
st.realScale=true;
const cc=blen(A6,A6,'covalent',1),ch=blen(A6,A1,'covalent',1),hh=blen(A1,A1,'covalent',1);
gchk('C–C simple 1,52 Å (obtenu '+cc.toFixed(3)+')',Math.abs(cc-1.52)<.02);
gchk('C=C double 1,322 Å (obtenu '+blen(A6,A6,'covalent',2).toFixed(3)+')',Math.abs(blen(A6,A6,'covalent',2)-1.3224)<.02);
gchk('N≡N triple 1,108 Å (obtenu '+blen(A7,A7,'covalent',3).toFixed(3)+')',Math.abs(blen(A7,A7,'covalent',3)-1.1076)<.02);
gchk('C–H 1,07 Å (obtenu '+ch.toFixed(3)+')',Math.abs(ch-1.07)<.02);
gchk('O–H 0,97 Å (obtenu '+blen(A8,A1,'covalent',1).toFixed(3)+')',Math.abs(blen(A8,A1,'covalent',1)-.97)<.02);
gchk('H–H 0,62 Å (obtenu '+hh.toFixed(3)+')',Math.abs(hh-.62)<.02);
gchk('Na–Cl ionique 2,81 Å (obtenu '+blen(Ana,Acl,'lattice',1).toFixed(3)+')',Math.abs(blen(Ana,Acl,'lattice',1)-2.814)<.02);
gchk('la longueur dépend de la molécule : C–C ≠ C–H ≠ H–H',cc!==ch&&ch!==hh&&cc!==hh);
st.realScale=false;
gchk('cohérence inter-échelles : spectacle = realScale × 2',Math.abs(blen(A6,A6,'covalent',1)-cc*2)<1e-9);
}
console.log('GÉOMÉTRIE : '+GOKN+' OK, '+GFAIL+' GFAIL');
if(GFAIL)process.exitCode=1;
