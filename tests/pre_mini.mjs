globalThis.document={getElementById:()=>null};
globalThis.matchMedia=()=>({matches:false});
globalThis.window=globalThis;
try{Object.defineProperty(globalThis,'navigator',{value:{userAgent:'node'},configurable:true})}catch(e){}
globalThis.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
