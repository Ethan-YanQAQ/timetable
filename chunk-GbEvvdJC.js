import{ug as E}from"./main-OFTKI5SS.js";var a=class extends E{async request(r){let{url:n,method:o,headers:d,data:u}=r,e=await fetch(n,{method:o,headers:d,body:u||void 0}),s={};return e.headers.forEach((c,h)=>{s[h]=c}),{data:await e.text(),status:e.status,headers:s,url:e.url}}};export{a as WebDavHttpWeb};
//# debugId=08c59fe1-69b2-5973-b246-2369cde9de92
//# sourceMappingURL=chunk-GbEvvdJC.js.map