import{ug as E}from"./main-BSNW2NQQ.js";var a=class extends E{async request(r){let{url:n,method:o,headers:d,data:u}=r,e=await fetch(n,{method:o,headers:d,body:u||void 0}),s={};return e.headers.forEach((c,h)=>{s[h]=c}),{data:await e.text(),status:e.status,headers:s,url:e.url}}};export{a as WebDavHttpWeb};
//# debugId=4c61706e-d734-5ab8-9dbd-cf8a2cee28bb
//# sourceMappingURL=chunk-B928wYfe.js.map