import{pg as E}from"./main-67HLPG5T.js";var a=class extends E{async request(r){let{url:n,method:o,headers:d,data:u}=r,e=await fetch(n,{method:o,headers:d,body:u||void 0}),s={};return e.headers.forEach((c,h)=>{s[h]=c}),{data:await e.text(),status:e.status,headers:s,url:e.url}}};export{a as WebDavHttpWeb};
//# debugId=4cb9ccf1-16ea-5689-a1cc-e698bf3b6432
//# sourceMappingURL=chunk-CpC9rAX1.js.map