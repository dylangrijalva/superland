const {PNG}=require('pngjs'),source=require('./source')
const sizes={idle:16,walk:16,attack:20,hurt:10,defend:16}
const clipSizes=id=>({...sizes,...(id==='moss'?{board:24}:{}),defend_idle:16})
function canvas(id){
const {src,w,h}=source(id),ox=Math.floor((160-w)/2),oy=109-h,data=Array(160*128).fill(null),overflow=[]
const p=(x,y,c)=>{x=Math.round(x)+ox;y=Math.round(y)+oy;if(x>=0&&x<160&&y>=0&&y<128)data[x+y*160]=c||null;else if(c)overflow.push([x,y])}
const get=(x,y)=>data[Math.round(x)+ox+(Math.round(y)+oy)*160]||null
function part(l,t,r,b,dx=0,dy=0,f){for(let y=t;y<=b;y++)for(let x=l;x<=r;x++){let c=src(x,y);if(c&&(!f||f(x,y,c)))p(x+dx,y+dy,c)}}
function rect(l,t,r,b,c){for(let y=Math.round(t);y<=Math.round(b);y++)for(let x=Math.round(l);x<=Math.round(r);x++)p(x,y,c)}
function oval(cx,cy,rx,ry,c){for(let y=-Math.round(ry);y<=Math.round(ry);y++){let dx=Math.round(rx*Math.sqrt(Math.max(0,1-(y/(ry||1))**2)));rect(cx-dx,cy+y,cx+dx,cy+y,c)}}
function line(x,y,X,Y,c,width=1){let n=Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y)))||1;for(let i=0;i<=n;i++){let a=Math.round(x+(X-x)*i/n),b=Math.round(y+(Y-y)*i/n);if(width===1)p(a,b,c);else rect(a-Math.floor(width/2),b-Math.floor(width/2),a+Math.ceil(width/2)-1,b+Math.ceil(width/2)-1,c)}}
function fill(v,set){
let ys=v.map(z=>z[1])
for(let y=Math.min(...ys);y<=Math.max(...ys);y++){
let hits=[]
v.forEach(([x1,y1],j)=>{let [x2,y2]=v[(j+1)%v.length];if(y>=Math.min(y1,y2)&&y<Math.max(y1,y2))hits.push(x1+(y-y1)*(x2-x1)/(y2-y1))})
hits.sort((a,b)=>a-b);for(let i=0;i<hits.length;i+=2)for(let x=Math.round(hits[i]);x<=Math.round(hits[i+1]);x++)set(x,y)
}
v.forEach(([x,y],j)=>{let [X,Y]=v[(j+1)%v.length],n=Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y)))||1;for(let i=0;i<=n;i++)set(Math.round(x+(X-x)*i/n),Math.round(y+(Y-y)*i/n))})
}
function cut(v,dx=0,dy=0){fill(v,(x,y)=>{if(src(x,y))p(x+dx,y+dy,src(x,y))})}
function png(s=1,bg=null){let out=new PNG({width:160*s,height:128*s});for(let j=0;j<data.length;j++){let c=data[j]||bg;if(!c)continue;let v=parseInt(c.slice(1)+'ff',16);for(let y=0;y<s;y++)for(let x=0;x<s;x++)out.data.writeUInt32BE(v,4*((Math.floor(j/160)*s+y)*160*s+(j%160)*s+x))}return out}
return {src,w,h,ox,oy,data,overflow,p,get,part,rect,oval,line,poly:(v,c)=>fill(v,(x,y)=>p(x,y,c)),cut,png}
}
function render(id,a,i){let g=canvas(id);require('./'+id)(g,a,i);if(g.overflow.length)console.warn('overflow',id,a,i,g.overflow.length,g.overflow[0]);if(a==='hurt'&&i===0)g.data.forEach((c,j)=>{if(c)g.data[j]='#'+[1,3,5].map(k=>Math.round(parseInt(c.slice(k,k+2),16)*.46+137).toString(16).padStart(2,'0')).join('')});return g}
module.exports={sizes,clipSizes,canvas,render}
