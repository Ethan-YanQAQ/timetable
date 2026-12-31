import{pg as E}from"./main-FNZR5Z75.js";var a=class extends E{async request(r){let{url:n,method:o,headers:d,data:u}=r,e=await fetch(n,{method:o,headers:d,body:u||void 0}),s={};return e.headers.forEach((c,h)=>{s[h]=c}),{data:await e.text(),status:e.status,headers:s,url:e.url}}};export{a as WebDavHttpWeb};
//# debugId=57558bbf-e0cc-5df0-b68a-e0623b86c4ad
//# sourceMappingURL=chunk-B5L5fjG0.js.map