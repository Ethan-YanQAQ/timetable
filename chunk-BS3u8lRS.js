import{ug as E}from"./main-TMPYIFFY.js";var a=class extends E{async request(r){let{url:n,method:o,headers:d,data:u}=r,e=await fetch(n,{method:o,headers:d,body:u||void 0}),s={};return e.headers.forEach((c,h)=>{s[h]=c}),{data:await e.text(),status:e.status,headers:s,url:e.url}}};export{a as WebDavHttpWeb};
//# debugId=7a200889-9887-597d-a6fa-1e9a270ab309
//# sourceMappingURL=chunk-BS3u8lRS.js.map