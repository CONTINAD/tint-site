import{i as e}from"./worker-AbbPve88.js";import{b58 as t,goodSig as n,hash as r,hex as i,signMsg as a,unb58 as o,unhex as s,utf8 as c}from"./bytes-D1F6kfVg.js";var l=/* @__PURE__ */ e({draw:()=>v});const u=(e,t,n)=>i(r(`tint order
${e}
${t}
`,n)),d=(e,t)=>t.reduce((e,t)=>i(r(`${e}
${t.n}
${t.hash}
${t.at}`)),i(r(`tint book
${e}`))),f=(e,t,n,r)=>`tint:book:${e}:${t}:${n}:${r}`,p=(e,t,n,r)=>`TINT receipt. Order ${t} of round ${e}, ${n}, received ${r}.`,m=(e,n,r)=>t(a(c(p(n,r.n,r.hash,r.at)),e)),h=(e,t,r,i)=>n(o(i),c(p(t,r.n,r.hash,r.at)),o(e)),g=(e,t)=>i(r(s(e),s(t))),_=(e,t)=>i(r(s(e),s(t)));function v({lot:e,taken:t=0n,seed:n,orders:r}){let i=r.map(e=>({...e,rank:_(n,e.hash)})).sort((e,t)=>e.rank<t.rank?-1:1),a=/* @__PURE__ */ new Set,o=e-t,s=0n,c=o*60n/100n;for(let e of i)e.holder&&s+e.size<=c&&(a.add(e.n),s+=e.size);for(let e of i)!a.has(e.n)&&s+e.size<=o&&(a.add(e.n),s+=e.size);return{inside:a,line:i.map(e=>e.n),filled:s+t}}export{m as a,d as c,h as i,g as l,f as n,u as o,v as r,_ as s,l as t};