// Timed poses. Hold entries create anticipation and allow the eye to read the extremes.
const pose=(i,frames)=>{
const keys=Object.keys(frames).map(Number),b=keys.find(k=>k>=i)??keys.at(-1),a=keys.filter(k=>k<=i).at(-1)??b
return frames[a].map((v,j)=>a===b?v:Math.round(v+(frames[b][j]-v)*(i-a)/(b-a)))
}
function star(g,x,y,r,c,d){g.line(x-r,y,x+r,y,c);g.line(x,y-r-1,x,y+r+1,c);if(r>2)g.rect(x-1,y-1,x+1,y+1,c);g.p(x,y,d)}
function vents(g,x,y,t,dir,colors){
if(t<0||t>5)return
const [dark,mid,light]=colors
for(const [dx,dy,r,lag] of [[1,0,3,0],[6,1,2,1],[0,-1,2,2],[8,0,1,0]]){
let k=t-lag;if(k<0||k>4)continue
let X=x+dir*(dx+2*k),Y=y+dy-Math.round(k*k/3),R=r-Math.floor(k/2)
if(R>0){g.oval(X,Y,R,R-1,dark);if(k<3)g.line(X-R+1,Y-R+1,X,Y-R+1,mid);if(k<1)g.p(X,Y-R+1,light)}
}}
function impact(g,x,y,i,colors){
if(i>6)return
let [mid,hi,hot]=colors
if(i<2){let r=i?8:6;g.poly([[x-r-6,y-5],[x-1,y-2],[x+2,y-r-6],[x+3,y-3],[x+r+6,y-7],[x+5,y+1],[x+r,y+7],[x+2,y+4],[x,y+r],[x-3,y+2],[x-r-4,y+4],[x-5,y]],mid);star(g,x,y,r-2,hot,hi)}
for(let [dx,dy] of [[-3,-3],[4,-3],[2,-5],[5,1],[-2,3],[3,3],[-5,-1]]){
let t=i+1,X=x+dx*t,Y=y+dy*t+Math.round(i*i/3)
g.line(X,Y,X-Math.round(dx*(6-i)/5),Y-Math.round(dy*(6-i)/5),i<4?hi:mid);if(i<4)g.p(X,Y,hot)
}}
module.exports={pose,star,vents,impact}
