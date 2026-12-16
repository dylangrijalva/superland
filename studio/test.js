const {PNG}=require("pngjs"),fs=require('fs'),{render,clipSizes}=require('./engine')
let [, ,id,action,scale]=process.argv
const sizes=clipSizes(id)
for(let a of action?[action]:Object.keys(sizes)){
let n=sizes[a],s=+scale||2,cols=n===10||n===20?5:4, out=new PNG({width:cols*160*s,height:Math.ceil(n/cols)*128*s});
for(let i=0;i<n;i++){let g=render(id,a,i),p=g.png(s,i%2?'#30363f':'#292e36');PNG.bitblt(p,out,0,0,p.width,p.height,i%cols*p.width,Math.floor(i/cols)*p.height)}
fs.writeFileSync('/tmp/'+id+'-'+a+'.png',PNG.sync.write(out))}
