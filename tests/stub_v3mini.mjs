class V3{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z}
set(x,y,z){this.x=x;this.y=y;this.z=z;return this}
copy(v){this.x=v.x;this.y=v.y;this.z=v.z;return this}
clone(){return new V3(this.x,this.y,this.z)}
add(v){this.x+=v.x;this.y+=v.y;this.z+=v.z;return this}
addScaledVector(v,s){this.x+=v.x*s;this.y+=v.y*s;this.z+=v.z*s;return this}
sub(v){this.x-=v.x;this.y-=v.y;this.z-=v.z;return this}
multiplyScalar(s){this.x*=s;this.y*=s;this.z*=s;return this}
divideScalar(s){this.x/=s;this.y/=s;this.z/=s;return this}
negate(){this.x=-this.x;this.y=-this.y;this.z=-this.z;return this}
lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}
length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}
normalize(){const l=this.length()||1;return this.divideScalar(l)}
distanceTo(v){const dx=this.x-v.x,dy=this.y-v.y,dz=this.z-v.z;return Math.sqrt(dx*dx+dy*dy+dz*dz)}
distanceToSquared(v){const dx=this.x-v.x,dy=this.y-v.y,dz=this.z-v.z;return dx*dx+dy*dy+dz*dz}
dot(v){return this.x*v.x+this.y*v.y+this.z*v.z}
crossVectors(a,b){const x=a.y*b.z-a.z*b.y,y=a.z*b.x-a.x*b.z,z=a.x*b.y-a.y*b.x;this.x=x;this.y=y;this.z=z;return this}
cross(v){const x=this.y*v.z-this.z*v.y,y=this.z*v.x-this.x*v.z,z=this.x*v.y-this.y*v.x;this.x=x;this.y=y;this.z=z;return this}
applyQuaternion(q){const{ x,y,z }=this,{x:qx,y:qy,z:qz,w:qw}=q;
const ix=qw*x+qy*z-qz*y,iy=qw*y+qz*x-qx*z,iz=qw*z+qx*y-qy*x,iw=-qx*x-qy*y-qz*z;
this.x=ix*qw+iw*qx+iy*qz-iz*qy;this.y=iy*qw+iw*qy+iz*qx-ix*qz;this.z=iz*qw+iw*qz+ix*qy-iy*qx;return this}}
globalThis.V3=V3;
