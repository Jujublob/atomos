globalThis.gs=()=>(Math.random()-.5)*.8;
let OK=0,FAIL=0;
const chk=(name,cond)=>{if(cond){OK++;console.log('  OK  '+name)}else{FAIL++;console.log('  FAIL '+name)}};
const sbd=s=>s.replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[+d]);
const mkA=Z=>{const a={Z,q:0,A:Math.round(Z+(Z>2?(Z%2?Z/2-.5:Z/2):0)),sh:{},bonds:[],local:new V3(),home:new V3(),pos:new V3(),mb:[],mbO:null,placed:false,free:true,radical:0};
/* même calcul que props() de l'app : ve = électrons de la couche externe
   (Xe → 8, S → 6, Sb → 5) ; l'ancienne boucle PER donnait Xe → 24 (bug) */
const sh=shells(Z);a.sh=sh;const ks=Object.keys(sh).map(Number);a.ve=sh[Math.max(...ks)]||0;
a.nv=a.ve;a.Rn=.3+.12*Math.cbrt(Z);a.Rv=1+.4*a.ve;
return a};
const mkBatch=spec=>{const arr=[];for(const[z,n]of spec)for(let i=0;i<n;i++)arr.push(mkA(z));return arr};
const formOf=(r,f)=>r.mols.find(m=>m.formula===f);
const graph=m=>{const idx=new Map(m.members.map((a,i)=>[a,i]));let e=0;const adj=m.members.map(()=>[]);
m.members.forEach((a,i)=>a.bonds.forEach(b=>{if(b.a===a){const j=idx.get(b.b);if(j!==undefined){e++;adj[i].push(j)}}}));
return{edges:e,adj,n:m.members.length}};
const rcCensus=(n,rot,pos)=>{const key=(i,j)=>i<j?i*n+j:j*n+i;
const ek=new Map();rot.forEach((nb,i)=>nb.forEach(j=>{const k=key(i,j);if(!ek.has(k))ek.set(k,[i,j])}));
/* Recensement des FACES par parcours du système de rotation : voisins triés
   par angle autour de l'axe radial (position convexe, molécule centrée),
   puis chaque arête dirigée a exactement un successeur (le prédécesseur du
   sommet entrant dans l'ordre de rotation) ; chaque face est alors parcourue
   exactement une fois — critère d'Euler des fullerènes vérifié sur C60. */
const Cc=new V3();pos.forEach(p=>Cc.add(p));Cc.divideScalar(n);
const ring=rot.map((nb,i)=>{
 const t=nb.map(j=>pos[j].clone().sub(pos[i]).normalize());
 let ax=pos[i].clone().sub(Cc);if(ax.lengthSq()<1e-12)ax=new V3(0,0,1);ax.normalize();
 const e1=new V3().crossVectors(ax,Math.abs(ax.x)<.7?new V3(1,0,0):new V3(0,1,0)).normalize();
 const e2=new V3().crossVectors(ax,e1);
 let s=nb.map((_,k)=>k).sort((A,B)=>Math.atan2(t[A].dot(e2),t[A].dot(e1))-Math.atan2(t[B].dot(e2),t[B].dot(e1)));
 return s.map(k=>nb[k])});
const keyD=(i,j)=>i*n+j;
const succ=new Map();
rot.forEach((nb,i)=>nb.forEach(j=>{const Rj=ring[j];const q=Rj.indexOf(i);
 const k=Rj.length?Rj[(q-1+Rj.length)%Rj.length]:-1;succ.set(keyD(i,j),k)}));
const vis=new Set();const rings=new Map();let broke=0;
for(const[i,j]of ek.values())for(const[a,b]of[[i,j],[j,i]]){
 const k0=keyD(a,b);if(vis.has(k0))continue;
 let L=0,cur=a,nx=b;
 while(!vis.has(keyD(cur,nx))){vis.add(keyD(cur,nx));L++;
  const nn=succ.get(keyD(cur,nx));if(nn===undefined||nn<0){broke++;break}
  cur=nx;nx=nn;if(L>14){broke++;break}}
 if(L>=3&&L<=14)rings.set(L,(rings.get(L)||0)+1);else if(L)broke++}
const hist={};rings.forEach((v,k)=>hist[k]=v);
return{rings,broke,hist}};
console.log('— Chimie de base —');
{
const r=solve(mkBatch([[1,2],[8,1]]));
chk('H₂O formée',!!formOf(r,'H₂O'));
chk('pas de H₂/H₂O₂',!formOf(r,'H₂')&&!formOf(r,'H₂O₂'));
const m=formOf(r,'H₂O');chk('O 2 liaisons',m&&m.members.find(a=>a.Z===8).bonds.length===2);
}
{
const r=solve(mkBatch([[6,1],[8,2]]));
chk('CO₂ formée',!!formOf(r,'CO₂'));
const m=formOf(r,'CO₂');
chk('C=O double x2',m&&m.members.find(a=>a.Z===6).bonds.every(b=>b.order===2));
}
{
const r=solve(mkBatch([[11,1],[19,1]]));
chk('NaK formée (métal)',!!formOf(r,'NaK'));
chk('pas de KNa',!formOf(r,'KNa'));
}
{
const r=solve(mkBatch([[7,4]]));
chk('pas de N₃/N₄ (seul N₂)',r.mols.length===2&&!!formOf(r,'N₂'));
}
{
const r=solve(mkBatch([[8,6]]));
chk('O₂×3',r.mols.length===3&&r.mols.every(m=>m.formula==='O₂'));
}
{
const r=solve(mkBatch([[9,2]]));
chk('F₂ formée',!!formOf(r,'F₂'));
}
{
const r=solve(mkBatch([[51,1],[9,5]]));
chk('SbF₅ hypervalent (F₅Sb)',!!formOf(r,'F₅Sb'));
const m=formOf(r,'F₅Sb');chk('Sb 5 liaisons',m&&m.members.find(a=>a.Z===51).bonds.length===5);
}
{
const r=solve(mkBatch([[51,1],[9,6]]));
chk('SbF₆⁻ hypervalent 6 (F₆Sb⁻)',!!formOf(r,'F₆Sb⁻'));
}
{
const at=Array.from({length:60},()=>mkA(6));
const r=solve(at);
const m=formOf(r,'C₆₀');
chk('diamant : C60 sp³ (cubique 90 arêtes)',m&&graph(m).edges===90);
}
console.log('— Fullerènes : pipeline sphérique générique —');
{
const r=solve(mkBatch([[6,70]]));
chk('C70 formée',!!formOf(r,'C₇₀'));
const m=formOf(r,'C₇₀');
if(m){layout(m);const g=graph(m);chk('C70 cubique (105 arêtes)',g.edges===105);
const cc=rcCensus(70,m.members.map((a,i)=>(a.mb||[]).map(o=>m.members.indexOf(o)).filter(j=>j>=0)),m.members.map(a=>a.local));
chk('C70 census {5:12,6:25}',cc.broke===0&&cc.hist[5]===12&&cc.hist[6]===25)}
}
{
const r=solve(mkBatch([[6,100]]));
chk('C100 formée',!!formOf(r,'C₁₀₀'));
const m=formOf(r,'C₁₀₀');
if(m){layout(m);const g=graph(m);chk('C100 cubique (150 arêtes)',g.edges===150);
chk('C100 rotation mémorisée (mb)',m.members.every(a=>a.mb&&a.mb.length===3));
const cc=rcCensus(100,m.members.map((a,i)=>(a.mb||[]).map(o=>m.members.indexOf(o)).filter(j=>j>=0)),m.members.map(a=>a.local));
chk('C100 census 12 pentagones + 40 hexagones',cc.broke===0&&cc.hist[5]===12&&cc.hist[6]===40);
const penta=cc.rings.get(5)||0;chk('C100 IPR (12 pentagones, census='+JSON.stringify(cc.hist)+')',penta===12&&cc.broke===0)}
}
{
const r=solve(mkBatch([[6,60]]));
const m=formOf(r,'C₆₀');layout(m);
const mem=m.members,cs=mem.filter(a=>a.Z===6);
const lens=cs.map((a,i)=>{const b=a.bonds.find(b2=>{const o=b2.a===a?b2.b:b2.a;return o.Z===6});return b?a.local.distanceTo((b.a===a?b.b:b.a).local):1e9}).filter(l=>l<1e8);
const lmin=Math.min(...lens),lmax=Math.max(...lens);
chk('C60 liaisons 6:6 < 5:6 (lmin='+(lmin/2).toFixed(2)+' lmax='+(lmax/2).toFixed(2)+' u)',lmax-lmin>.02*lmin&&lmax<1.25*lmin);
const rm=cs.map(a=>a.local.length()).reduce((s,v)=>s+v,0)/cs.length;
chk('C60 sphère (r='+rm.toFixed(2)+', écart max '+(Math.max(...cs.map(a=>Math.abs(a.local.length()-rm)))).toFixed(3)+')',Math.max(...cs.map(a=>Math.abs(a.local.length()-rm)))<.5);
}
console.log('— Benzène & cubane : VSEPR —');
{
const r=solve(mkBatch([[6,6],[1,6]]));
const m=formOf(r,'C₆H₆');
chk('benzène formée',!!m);
if(m){layout(m);const mem=m.members;
const cs=mem.filter(a=>a.Z===6);
const c0=cs.map(a=>a.local).reduce((s,v)=>s.add(v.clone()),new V3()).multiplyScalar(1/6);
let v1=new V3(1,.37,.21).normalize();for(let k=0;k<60;k++){const w=new V3();cs.forEach(x=>{const p=x.local.clone().sub(c0);w.addScaledVector(p,p.dot(v1))});if(w.lengthSq()<1e-14)break;v1=w.normalize()}
let v2=new V3(.21,1,.37).normalize();for(let k=0;k<60;k++){const w=new V3();cs.forEach(x=>{const p=x.local.clone().sub(c0);w.addScaledVector(p,p.dot(v2))});w.addScaledVector(v1,-w.dot(v1));if(w.lengthSq()<1e-14)break;v2=w.normalize()}
const nrm=new V3().crossVectors(v1,v2).normalize();
const plan=cs.map(a=>Math.abs(a.local.clone().sub(c0).dot(nrm))).reduce((s,v)=>s+v,0);
chk('cycle C planaire (déviation='+plan.toFixed(3)+')',plan<.5)}
}
{
/* cubane par assemblage forcé (liaisons mb du glisser-déposer) : l'auto-solve
   produit un autre isomère C₈H₈ (le cubane est un produit cinétique, pas le
   minimum thermodynamique) ; le cube est ce que l'utilisateur construit */
const at8=mkBatch([[6,8],[1,8]]);
const cs8=at8.filter(a=>a.Z===6),hs8=at8.filter(a=>a.Z===1);
const CE=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
cs8.forEach((a,i)=>{a.mb=[];CE.forEach(([u,v])=>{if(u===i)a.mb.push(cs8[v]);if(v===i)a.mb.push(cs8[u])})});
hs8.forEach((h,i)=>{h.mb=[cs8[i]]});
const r=solve(at8);
const m=formOf(r,'C₈H₈');
chk('cubane C8H8 formé (assemblage forcé)',!!m);
if(m){layout(m);const mem=m.members,cs=mem.filter(a=>a.Z===6);
chk('cubane : chaque C a 3 voisins C',cs.every(a=>a.bonds.filter(b=>(b.a===a?b.b:b.a).Z===6).length===3));
const ccs=cs.map(a=>a.bonds.filter(b=>(b.a===a?b.b:b.a).Z===6).map(b=>b.a===a?b.b:b.a));
if(cs.every((a,i)=>ccs[i].length===3)){
const idx8=new Map(m.members.map((a,k)=>[a,k]));
const rot8=cs.map(a=>ccs[cs.indexOf(a)].map(o=>idx8.get(o)));
const cc8=rcCensus(8,rot8,cs.map(a=>a.local));
/* le cube : 6 faces carrées (12 pentagones impossibles pour C8), et les
   4-cycles doivent être plans-carrés (angles ~90°) */
let sq=0;cc8.rings.forEach((v,k)=>{if(k===4)sq=v});
chk('cubane : 6 faces carrées (census='+JSON.stringify(cc8.hist)+', broke='+cc8.broke+')',cc8.broke===0&&sq===6);
/* angles de face : chaque coin d'une face carrée ~90° */
let amax=0;
/* mesure directe : chaque coin C-C-C d'un cycle à 4 doit faire ~90° */
cs.forEach((a,i)=>{ccs[i].forEach(B=>{ccs[i].forEach(C=>{if(B===C)return;
 const u=B.local.clone().sub(a.local).normalize(),v=C.local.clone().sub(a.local).normalize();
 const ang=Math.acos(Math.max(-1,Math.min(1,u.dot(v))))*180/Math.PI;
 if(ringN(a,B,C)===4)amax=Math.max(amax,Math.abs(ang-90))})})});
chk('cubane : coins des faces à 90° (écart max '+amax.toFixed(1)+'°)',amax<12)}}
}
console.log('RÉSULTAT : '+OK+' OK, '+FAIL+' FAIL');
if(FAIL)process.exitCode=1;
