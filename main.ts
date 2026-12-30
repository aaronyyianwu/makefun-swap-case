import{readdirSync as r,readFileSync as f,writeFileSync as w}from"node:fs";
const n=r("/input").find(x=>x.endsWith(".in"))as string,d=f("/input/"+n);
for(let i=0;i<d.length;i++){const b=d[i]|32;if(b>96&&b<123)d[i]^=32}
w("/output/"+n.slice(0,-3)+".out",d);
