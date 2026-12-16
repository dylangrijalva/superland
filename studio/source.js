const {PNG}=require('pngjs'),fs=require('fs');
const img=PNG.sync.read(fs.readFileSync(__dirname+'/source.png'));
const boxes={bolt:[30,10,115,89],dash:[117,10,205,89],petal:[210,10,300,89],moss:[30,95,121,181],ember:[123,95,205,181],frost:[207,95,300,181]};
const at=(x,y)=>"#"+img.data.toString('hex',(y*1280+x)*16,(y*1280+x)*16+3);
module.exports=function load(id){
let [x1,y1,x2,y2]=boxes[id],l=x2,t=y2,r=x1,b=y1;
for(let y=y1;y<y2;y++)for(let x=x1;x<x2;x++)if(at(x,y)!=='#181c20'){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
let w=r-l+1,h=b-t+1,src=(x,y)=>x<0||x>=w||y<0||y>=h||at(l+x,t+y)==='#181c20'?null:at(l+x,t+y);
let outside=new Set,stack=id==='moss'?[[32,47],[8,43],[65,63],[78,62]]:[];
for(let x=0;x<w;x++)stack.push([x,0],[x,h-1]);for(let y=0;y<h;y++)stack.push([0,y],[w-1,y]);
while(stack.length){let [x,y]=stack.pop(),k=y*w+x;if(x<0||x>=w||y<0||y>=h||outside.has(k)||src(x,y))continue;outside.add(k);stack.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}
const mask=fs.existsSync(__dirname+"/"+id+"-mask.js")?require("./"+id+"-mask"):()=>false;
let area=Array.from({length:h*w},(_,j)=>outside.has(j)&&!mask(j%w,Math.floor(j/w))?null:at(l+j%w,t+Math.floor(j/w)));
return {l,t,w,h,src:(x,y)=>x>=0&&x<w&&y>=0&&y<h?area[y*w+x]:null}
}
if(require.main===module)for(let id in boxes){
let {l,t,w,h,src}=module.exports(id),N=12,p=new PNG({width:w*N+32,height:h*N+32}),colors=new Set;
function px(x,y,c){p.data.writeUInt32BE(parseInt(c.slice(1)+'ff',16),4*(x+y*p.width))}
const digits=['75557','26227','71747','71717','55711','74717','74757','71111','75757','75717'];
function number(x,y,n){for(let d of String(n)){for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(+digits[d][j]&(4>>i))for(let a=0;a<2;a++)for(let b=0;b<2;b++)px(x+i*2+a,y+j*2+b,'#ffffff');x+=8}}
for(let y=0;y<h;y++)for(let x=0;x<w;x++){let c=src(x,y);colors.add(c);for(let j=0;j<N;j++)for(let i=0;i<N;i++)px(26+x*N+i,22+y*N+j,(!i&&!(x%5)||!j&&!(y%5))?'#777777':c||'#181c20');if(!y&&!(x%5))number(26+x*N,6,x);if(!x&&!(y%5))number(4,22+y*N,y)}
console.log(id,l,t,w,h,...colors)
fs.writeFileSync('/tmp/'+id+'.png',PNG.sync.write(p))}
