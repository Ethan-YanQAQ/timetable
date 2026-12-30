import{fg as E}from"./main-FOV77MBB.js";var a=class extends E{async request(r){let{url:n,method:o,headers:d,data:u}=r,e=await fetch(n,{method:o,headers:d,body:u||void 0}),s={};return e.headers.forEach((c,h)=>{s[h]=c}),{data:await e.text(),status:e.status,headers:s,url:e.url}}};export{a as WebDavHttpWeb};
//# debugId=c2d1e0cb-d893-5b7f-af81-b6912c222543
//# sourceMappingURL=chunk-t24tGjKi.js.map