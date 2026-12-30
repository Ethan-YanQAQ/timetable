import{fg as E}from"./main-LAWEURZ3.js";var a=class extends E{async request(r){let{url:n,method:o,headers:d,data:u}=r,e=await fetch(n,{method:o,headers:d,body:u||void 0}),s={};return e.headers.forEach((c,h)=>{s[h]=c}),{data:await e.text(),status:e.status,headers:s,url:e.url}}};export{a as WebDavHttpWeb};
//# debugId=e0f5ea5d-9cd9-52f6-bfe0-c8d817752eb1
//# sourceMappingURL=chunk-CBMSTzc8.js.map