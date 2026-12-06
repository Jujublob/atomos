globalThis.document={getElementById:()=>null};
globalThis.matchMedia=()=>({matches:false});
globalThis.window=globalThis;
try{Object.defineProperty(globalThis,'navigator',{value:{userAgent:'node'},configurable:true})}catch(e){}
const _ls={};globalThis.localStorage={getItem:k=>k in _ls?_ls[k]:null,setItem:(k,v)=>{_ls[k]=String(v)},removeItem:k=>{delete _ls[k]},clear:()=>{for(const k in _ls)delete _ls[k]}};
