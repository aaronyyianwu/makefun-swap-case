import{readdirSync as r,readFileSync as f,writeFileSync as w}from"fs"
const n=r("/input").find(x=>/\.in$/.test(x))!,d=f("/input/"+n)
for(let i=d.length,b;i--;)if((b=d[i]|32)>96&&b<123)d[i]^=32
w("/output/"+n.slice(0,-2)+"out",d)