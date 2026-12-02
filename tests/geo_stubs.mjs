class Quat{constructor(x=0,y=0,z=0,w=1){this.x=x;this.y=y;this.z=z;this.w=w}
setFromUnitVectors(vFrom,vTo){let r=vFrom.dot(vTo)+1;
if(r<1e-9){r=0;if(Math.abs(vFrom.x)>Math.abs(vFrom.z)){this.x=0;this.y=-vFrom.z;this.z=vFrom.y;this.w=0}else{this.x=vFrom.y;this.y=-vFrom.x;this.z=0;this.w=0}}
else{this.x=vFrom.y*vTo.z-vFrom.z*vTo.y;this.y=vFrom.z*vTo.x-vFrom.x*vTo.z;this.z=vFrom.x*vTo.y-vFrom.y*vTo.x;this.w=r}
const n=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)||1;this.x/=n;this.y/=n;this.z/=n;this.w/=n;return this}}
class Euler{constructor(){}}
const V3c=V3;
globalThis.THREE={Quaternion:Quat,Euler:class{constructor(){}},Vector3:V3c,MathUtils:{smoothstep:()=>0}};
