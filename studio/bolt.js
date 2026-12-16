const {pose,star,vents,impact}=require('./motion')
const ink='#181c20',deep='#3e4272',blue='#2e6e94',sky='#5ec4e1',cream='#e8d2be',lilac='#c595ff',red='#e45259',ice='#ddfcff',white='#ffffff'
// cab travel, near fist, far fist, driver lean, suspension.
const neutral=[0,0,0,0,0,0,0,0]
const moves={
idle:{0:neutral,2:[0,-1,0,0,0,-1,0,0],4:[0,-2,-1,-2,0,-1,0,-1],6:[0,-2,-1,-3,1,-2,1,-1],8:[0,-1,0,-3,1,-2,1,0],10:[0,0,0,-1,0,-1,0,0],12:[0,1,1,1,0,0,0,1],14:[0,1,0,2,0,1,0,1],16:neutral},
attack:{0:neutral,2:[-2,2,-4,-1,2,-4,-1,1],4:[-5,4,-10,-6,3,-11,-1,3],5:[-6,4,-11,-8,4,-13,-1,3],6:[-4,3,-4,-10,2,-14,0,2],7:[2,0,23,-14,-4,-11,1,0],8:[8,-3,65,-19,-6,-8,1,-2],9:[10,-3,73,-19,-5,-6,2,-2],10:[9,-2,72,-18,-5,-5,2,-1],11:[8,0,69,-17,-3,-4,1,0],13:[5,2,57,-13,1,-3,1,1],14:[2,3,38,-10,2,-3,0,2],15:[0,2,18,-6,1,-2,0,1],16:[-1,1,5,-2,0,-2,-1,1],17:[-1,0,0,1,0,-1,0,0],18:[0,-1,0,1,0,0,0,-1],19:neutral},
hurt:{0:[-3,0,-1,-1,-2,-4,0,0],1:[-8,-3,-5,-6,-3,-13,1,-1],2:[-10,-2,-10,-10,-2,-16,-1,0],3:[-8,1,-12,-8,-1,-12,-2,1],4:[-6,4,-10,-3,-1,-6,-1,3],5:[-4,5,-6,3,0,0,0,4],6:[-2,3,-4,5,0,3,1,2],7:[0,1,-2,3,0,2,1,1],8:[0,-1,0,1,0,1,0,0],9:neutral},
defend:{
 0:neutral,
 1:[-1,2,-2,-2,2,-3,0,1],2:[-4,5,0,-6,3,-9,-1,3],
 3:[-3,4,13,-12,3,-17,-1,3],4:[0,2,33,-17,4,-24,0,2],
 5:[3,1,44,-19,5,-27,1,1],6:[4,2,47,-20,6,-28,1,2],
 7:[0,5,42,-18,1,-25,2,4],8:[-6,8,34,-15,-6,-22,0,5],
 9:[-5,7,35,-16,-5,-23,-1,4],10:[-1,5,41,-19,0,-26,-1,3],
 11:[2,3,44,-20,3,-27,0,2],12:[1,2,36,-16,2,-21,1,1],
 13:[-1,3,19,-9,1,-11,0,2],14:[-1,1,4,-2,0,-2,0,1],15:neutral}
}
// toe advance / elevation / joint lead / compression
const stride=[[12,0,7,-1],[10,0,7,2],[7,0,6,3],[4,0,4,2],[1,0,2,0],[-2,0,0,-1],[-5,0,-2,-2],[-8,0,-4,-2],[-11,0,-6,-1],[-12,-1,-6,1],[-11,-4,-3,0],[-8,-6,0,-3],[-3,-7,5,-6],[3,-6,9,-7],[8,-4,10,-6],[12,-2,9,-4]]
module.exports=function(g,a,i){
const hold=a==='defend_idle'?i:-1
if(hold>=0){a='defend';i=11}
const {p,part,line,rect,poly,oval}=g,walk=a==='walk',atk=a==='attack',hurt=a==='hurt',guard=a==='defend',idle=a==='idle'
if(idle&&i===15||(i===0&&(idle||guard||atk))||i===({attack:19,hurt:9,defend:15})[a]){part(0,0,69,68);
if(atk&&!i){rect(16,29,18,30,ice);line(49,2,50,2,cream)}
if(guard&&!i){rect(56,29,58,29,ice);line(12,23,15,23,cream)}
if(idle&&i===15){line(49,0,49,3,red);line(48,0,48,3,null);p(58,12,ice);p(59,13,ice)}
return}
const swing=[-7,-8,-7,-5,-2,1,4,7,10,11,10,8,5,2,-2,-5]
let [x,y,lx,ly,rx,ry,lean,sus]=walk?[[-1,0,1,1,1,0,0,-1][i%8],[-1,2,3,2,0,-1,-2,-2][i%8],swing[i],[-4,-3,-1,1,1,0,-2,-4,-6,-6,-5,-4,-2,-1,-2,-3][i],-Math.round(swing[i]*.7),[-5,-5,-4,-2,0,0,0,-1,-3,-4,-3,-1,0,0,-1,-3][i],i>=6&&i<=10?1:0,stride[i%8][3]]:pose(i,moves[a])
// Feet stay planted. The load cell takes up the pilot's movement before
// the forearm rises, then lets the guard settle a beat after the chassis.
if(hold>=0){
 y+=[0,0,0,-1,-1,-2,-2,-2,-2,-1,-1,0,0,1,1,0][hold]
 ly+=[0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0][hold]
 ry+=ly+20
 lean=hold>=5&&hold<=9?1:0
}
if(guard)lx+=[0,0,0,0,2,4,5,5,5,5,5,4,2,1,0,0][i]
const reach=atk&&i>=7&&i<=15, brace=guard&&i>=3&&i<=13,twist=reach?Math.round((lx-10)*.155):brace?Math.round(lx*.115):0
function leg(far){
let phase=(i+(far?8:0))%16, [fx,fy,kx,ky]=walk?stride[phase]:[0,0,Math.round(x*.55),sus]
if(!walk){
if(atk&&far){fx=pose(i,{0:[0],5:[-2],7:[2],9:[7],13:[7],16:[0],19:[0]})[0];fy=[0,0,0,0,0,0,-2,-4,-2,0,0,0,0,0,-2,-2,0,0,0,0][i]}
if(hurt&&!far){fx=[-1,-5,-8,-8,-7,-6,-4,-2,-1,0][i];fy=[0,-2,-3,0,0,0,-1,-2,0,0][i]}
if(guard){
 // Rear boot sets first. The other foot absorbs the slide without lifting.
 const widen=[0,2,7,11,13,13,13,13,16,16,16,14,10,6,2,0][i]
 fx=far?Math.round(widen*.6): -widen
 fy=far?[0,0,0,-2,-3,0,0,0,0,0,0,0,-2,-1,0,0][i]:[0,-2,-3,0,0,0,0,0,0,0,0,-1,-3,-3,-1,0][i]
 if(hold>=0)fy=0
 kx+=Math.round(widen*(far?.46:-.48))
}
kx+=sus>1?far?2:-2:0
}
let c=far?46:28,f=far?43:25
line(c+x,43+y,c+kx,50+ky,ink,10);line(c+x-3,43+y,c+kx-3,50+ky,deep,3)
line(c+kx,53+ky,f+fx,63+fy,deep,11);line(c+kx,54+ky,f+fx,63+fy,ink,9)
if(Math.abs(fx-kx)>1||Math.abs(ky-fy)>1){
line(c+kx+3,55+ky,f+fx+2,62+fy,deep,3);line(c+kx+4,55+ky,f+fx+3,62+fy,blue,1)
}else part(far?37:18,56,far?51:35,60,fx,fy)
part(far?36:18,61,far?53:32,68,fx,fy)
if(walk&&phase>=9&&phase<=11){line(f+fx-6,64+fy,f+fx+4,67+fy,deep,2);line(f+fx+4,68+fy,f+fx+7,68+fy,blue)}
if(far)part(43,47,53,55,kx,ky,(u,v)=>u>=Math.max(42,94-v-2))
else part(19,47,36,55,kx,ky,(u,v)=>u<=Math.min(36,33+v-47))
}
function fist(far,dx,dy){
let j=far?55:0,X=j+dx,Y=44+dy
if(!far&&(reach||brace||atk&&i>=4&&i<=6)){
// knuckle shell, rotated wrist collar, bevelled finger segments
let w=reach&&i>=8&&i<=13?20:16,hh=brace?18:14
poly([[X,Y+2],[X+4,Y-1],[X+w-3,Y-1],[X+w,Y+2],[X+w,Y+hh-3],[X+w-3,Y+hh],[X+2,Y+hh],[X,Y+hh-2]],deep)
rect(X+1,Y+2,X+w-2,Y+hh-3,blue)
poly([[X+2,Y+1],[X+5,Y-1],[X+w-3,Y-1],[X+w-1,Y+1],[X+w-1,Y+hh-5],[X+w-4,Y+hh-3],[X+6,Y+hh-3],[X+6,Y+2]],sky)
line(X+6,Y,X+w-4,Y,cream)
for(let q=0;q<3;q++){let yy=Y+2+q*(brace?5:4);rect(X+w-6,yy,X+w-2,yy+2,blue);rect(X+w-5,yy,X+w-1,yy+1,sky);p(X+w-2,yy,cream)}
rect(X+2,Y+hh-5,X+9,Y+hh-2,deep);rect(X+3,Y+hh-6,X+9,Y+hh-4,blue);line(X+4,Y+hh-6,X+8,Y+hh-6,sky)
if(reach&&i<=11)line(X+w,Y+3,X+w,Y+10,ice,2)
}else part(j,44,j+(far?14:16),56,dx,dy)
}
function arm(far){
let dx=far?rx:lx,dy=far?ry:ly,ax=(far?60:15)+x+(far?0:twist),ay=32+y,bx=(far?63:8)+dx,by=45+dy
if(!far&&(reach||brace)){
let ex=Math.round((ax+bx)/2)-3,ey=Math.max(ay,by)+Math.max(1,11-Math.round((bx-ax)/3))
if(brace){
 ex=[0,0,0,14,23,30,33,30,24,25,29,31,25,16][i]
 ey=43+y
 line(ax,ay,ex,ey,ink,13)
 line(ex,ey,bx,by+5,ink,12)
}
line(ax,ay,ex,ey,deep,11);line(ax,ay,ex,ey,blue,8)
oval(ex,ey,6,6,deep);oval(ex,ey,4,4,sky);oval(ex,ey,3,3,blue)
line(ex,ey,bx,by+4,deep,9);line(ex,ey-1,bx,by+3,blue,7);line(ex,ey-3,bx,by+1,sky,2)
line(ex+3,ey+2,bx,by+5,ink,2)
if(brace&&i>=4&&i<=12){
 const mx=Math.round((ex+bx)/2),my=Math.round((ey+by+4)/2)
 line(mx-1,my-4,mx+4,my+1,deep,3)
 line(mx-1,my-5,mx+3,my-1,blue,2)
 line(mx-1,my-5,mx+1,my-3,sky)
 line(mx+3,my-7,mx+5,my-5,i===7?white:lilac)
 oval(ex,ey,4,4,deep);oval(ex,ey,3,3,blue);rect(ex-1,ey-2,ex+1,ey-1,sky)
}
}else{
line(ax,ay,bx,by,deep,8);line(ax,ay,bx,by,ink,6)
let ex=Math.round((ax+bx*3)/4),ey=by-5
if(by<=ay+4){ex=far?ax+6:ax-7;ey=ay+6;line(ex,ey,bx,by,deep,7);line(ex,ey,bx,by,blue,4)}
part(far?58:4,39,far?65:11,43,ex-(far?62:8),ey-39)
}
if(!far&&!reach&&!brace&&Math.abs(dx-x)<5){part(5,36,24,38,x,y);part(17,39,25,42,x,y)}
if(far)part(54,28,64,38,x,y)
else{
let sx=x+twist,sy=y+(reach?1:0)
rect(10+sx,26+sy,22+sx,28+sy,ink);rect(12+sx,18+sy,20+sx,24+sy,ink)
part(6,28,24,35,sx,sy)
part(8,23,23,26,sx,sy)
part(12,18,20,22,sx,sy)
if(reach||brace){line(10+sx,27+sy,22+sx,27+sy,deep);line(15+sx,24+sy,22+sx,24+sy,ice)}
}
fist(far,dx,dy)
}
arm(true)
leg(true)
poly([[20+x,40+y],[51+x,39+y],[47+x,52+sus],[29+x,54+sus]],ink)
part(20,41,49,46,x,y)
part(34,47,47,55,x,sus,(u,v)=>v>=52?u>=37&&u<44:u>36&&u<=44)
leg(false)
// open canopy, moving pilot and swaying pennant
poly([[15+x,18+y],[26+x,17+y],[28+x,39+y],[20+x,36+y],[15+x,24+y]],ink);rect(51+x,5+y,52+x,11+y,deep)
part(12,5,64,42,x,y,(u,v)=>!(u>=51&&u<=52&&v<=11)&&!(v>=14&&v<=26&&u>=29&&u<=43)&&!(v>=18&&v<=27&&u<=23)&&!(v>=28&&(u<=24||u>=54)))
rect(29+x,14+y,43+x,26+y,ink)
rect(29+x,21+y,43+x,25+y,ink)
const duck=hold>=0?(hold>10&&hold<14?1:0):guard?[0,0,1,1,0,0,0,1,2,2,1,0,0,0,0,0][i]:0
part(29,14,43,26,x+lean,y+duck+(hurt&&i<3?-1:idle&&i>=9&&i<=12?1:0))
let hy=y+duck+(idle&&i>=9&&i<=12?1:0)
if(hold===10||hold===11||guard&&i>=7&&i<=9||idle&&[8,9].includes(i)||hurt&&i<5||atk&&i>=5&&i<=8){
for(let u of [35,40]){rect(u+x+lean,22+hy,u+x+lean+1,24+hy,cream);line(u+x+lean-1,23+hy,u+x+lean+1,23+hy,deep)}
}
if(idle&&i>=4&&i<=10){let h=[1,2,3,3,2,1,1][i-4];rect(x+42,y+31-h,x+44,y+31,ink);rect(x+41,y+30-h,x+43,y+31-h,cream);p(x+43,y+29-h,cream)}
if(brace){
 const grip=45+x+lean,gripY=28+y+duck
 line(grip,31+y,grip+1,gripY,deep,2)
 rect(grip-2,gripY,grip,gripY+1,cream)
 if(i===7||i===8)line(46+x,16+y,50+x,23+y,i===7?white:sky,2)
}
let bend=hold>=0?[-2,-2,-1,0,0,1,1,0,0,-1,-1,-1,0,0,-1,-2][hold]:guard?[0,1,2,1,-2,-3,-1,3,6,4,-1,-3,-2,0,1,0][i]:walk?[0,-1,-1,0,1,1,1,0][i%8]:atk?pose(i,{0:[0],5:[1],8:[-4],10:[-3],13:[1],17:[-1],19:[0]})[0]:hurt?[1,3,4,2,-1,-2,-1,0,1,0][i]:idle?i<4?0:i<8?-1:i<12?0:1:0
line(51+x,11+y,51+x+bend,y,red);line(52+x,11+y,52+x+bend,y,lilac)
rect(48+x+bend,y,51+x+bend,y+3,red)
arm(false)
if(idle){let t=i%8;p(16+x,29+y,t<4?ice:sky);if(i===1||i===14||i===15)line(58+x,12+y+(i+2)%16,61+x,12+y+(i+2)%16,ice)}
if(walk){vents(g,i<8?30:48,67,i%8,-1,[deep,blue,sky])}
if(atk){
if(i>=3&&i<8){let cx=lx+9,cy=ly+51;for(let s of [-1,1]){let r=22-(i-3)*3;star(g,cx+r*s,cy+s*(r-9),i===5?3:1,sky,ice)}}
if(i>=7&&i<=12){
let X=lx+20,Y=ly+51
let t=i-7
for(let z of [-1,1]){
poly([[X-10,Y+z*5],[X-25,Y+z*9],[X-41+t*4,Y+z*10],[X-17,Y+z*11],[X-4,Y+z*7]],blue)
line(X-22,Y+z*10,X-8,Y+z*8,ice)
}
if(t>=1){
let cx=[0,88,95,99,101,105][t],r=10+t*3
for(let z of [-1,1]){let path=[[cx,Y],[cx-2,Y+z*Math.round(r*.55)],[cx-8,Y+z*(r-3)],[cx-16,Y+z*r],[cx-24,Y+z*(r+1)]]
for(let k=0;k<4;k++){if(t>3&&k===1)continue;line(...path[k],...path[k+1],sky,Math.max(1,6-t));line(...path[k],...path[k+1],t<4?white:ice)}
}
if(t<=3)star(g,cx+1,Y,7-t,ice,white)
}}
vents(g,21,67,i-7,-1,[deep,blue,sky])
}
if(guard)thunderlock(g,i,lx,ly,hold)
if(hurt){impact(g,57,26,i,[red,cream,ice]);vents(g,19,67,i-3,-1,[deep,blue,sky])}
}
// Thunderlock. Two halves of a telescoping gauntlet meet on the forearm.
// Far hand carries the upper rail, near hand supports the locking boss.
function thunderlock(g,i,lx,ly,hold){
 const {p,poly,line,rect,oval}=g
 const cyan='#8de8fc',violet='#755ab6',navy='#242b50',spark='#ffb085'
 const X=lx+18,Y=ly+52
 const flash=i===7, live=hold>=0?hold>=4&&hold<=10:i>=5&&i<=10
 const rim=flash?white:live?cyan:sky
 const peak=flash?ice:sky
 const draw=(points,c)=>poly(points.map(([u,v])=>[X+u,Y+v]),c)
 const stroke=(u,v,q,r,c,w=1)=>line(X+u,Y+v,X+q,Y+r,c,w)
 // Outriggers unseat, extend past one another, compress on impact and rebound.
 const extension=[0,0,0,3,10,19,26,24,21,23,26,22,14,5,0,0][i]
 if(!extension)return
 const shell=[0,0,0,2,4,6,7,6,4,6,7,6,4,2,0,0][i]
 for(const d of [-1,1]){
  const h=extension+(d<0?2:-1),tip=h+7
  const panel=(pts,c)=>draw(pts.map(([u,v])=>[u,v*d]),c)
  const edge=(u,v,q,r,c,w)=>stroke(u,v*d,q,r*d,c,w)
  // Rear silhouette, rail, hydraulic strut and dark separation between plates.
  panel([[-6,1],[-9,h],[-6,tip-1],[3,tip],[10,h],[12,3]],ink)
  edge(-4,2,-4,h,deep,5)
  edge(-3,2,-3,h,lilac)
  edge(-6,2,-6,h,blue)
  for(let j=6;j<h;j+=5)edge(-7,j,-2,j+1,navy,2)
  // The two nested leaves have overlapping seams when the shutter closes.
  for(let k=1;k>=0;k--){
   const v=Math.round((h-3)*k/2)+2,H=k?h:Math.round(h/2)+2
   const a=k?shell-2:shell
   panel([[-4,v],[-4,H+1],[a-2,H+5],[a+4,H+3],[a+7,v+1],[a+3,v-2]],navy)
   panel([[-3,v],[-3,H],[a-2,H+3],[a+3,H+2],[a+6,v+1],[a+2,v-1]],blue)
   panel([[0,v+1],[a,H+2],[a+3,H+1],[a+6,v+1],[a+2,v-1]],peak)
   edge(a+5,v+1,a+3,H,rim,2)
   edge(a+4,v+1,a+2,H,flash?white:ice)
   edge(-2,H-1,a-1,H+1,deep)
   if(H-v>5){
    edge(-2,v+1,a+2,v+3,sky)
    edge(-1,v+4,2,v+5,navy)
    edge(-1,v+6,2,v+7,navy)
    edge(0,v+5,2,v+6,blue)
   }
  }
  panel([[-9,h-2],[-4,h+1],[5,h+2],[3,tip],[-5,tip],[-9,tip-3]],deep)
  panel([[-9,h-3],[-4,h],[5,h+1],[2,tip-2],[-5,tip-2],[-9,tip-4]],blue)
  edge(-8,h-2,-4,h+1,sky,2);edge(-4,h+1,4,h+2,rim,2)
  edge(-5,h+3,0,h+4,live?ice:lilac,2)
  if(extension>12){
   // Corner lamp and a hooked lip.
   edge(-8,h-3,-8,h+2,deep,2)
   edge(-7,h-3,-7,h+1,red,2)
   edge(-7,h-3,-7,h-1,spark)
   edge(4,h+2,2,h+5,cream)
  }
 }
 // Heavy octagonal hinge with a backlit lightning insignia.
 draw([[-10,-6],[-6,-11],[5,-11],[11,-6],[13,0],[11,7],[6,11],[-5,11],[-10,7]],ink)
 draw([[-9,-5],[-5,-10],[5,-10],[10,-5],[12,1],[10,6],[5,10],[-5,10],[-9,6]],deep)
 draw([[-9,-5],[-5,-10],[5,-10],[10,-5],[11,1],[6,6],[-5,6],[-9,3]],blue)
 stroke(-7,-8,-4,-10,rim,2);stroke(-4,-10,5,-10,rim,2)
 stroke(5,-10,10,-5,ice,2);stroke(10,-4,10,5,sky,2)
 stroke(8,7,4,9,blue,2)
 oval(X,Y,8,8,navy);oval(X,Y,7,7,live?lilac:sky);oval(X,Y,6,6,flash?white:navy)
 draw([[0,-6],[4,-6],[1,-2],[5,-2],[-3,7],[-1,1],[-5,1]],flash?deep:live?ice:cream)
 stroke(0,-4,-2,0,flash?blue:live?white:spark)
 if(extension>=10){
  stroke(12,-4,12,5,live?white:sky,2)
  if(i===5||i===6)star(g,X+7,Y-extension+6,i===6?3:2,ice,white)
 }
 if(hold>=0){
  // A violet current pulses out from the hub, charging the two end stops.
  for(const d of [-1,1]){
   const k=(hold+(d>0?3:0))%16
   if(k<11){
    const a=8+2*k
    const u=k<7?10:7
    stroke(u,d*a,u-1,d*(a+2),lilac,2)
    stroke(u-1,d*a,u-2,d*(a+2),ice)
    if(k>7)stroke(-4,d*(extension+(d<0?5:2)),0,d*(extension+(d<0?6:3)),white)
   }
   if(k>=10&&k<=12)star(g,X+1,Y+d*(extension+(d<0?6:3)),k===11?2:1,ice,white)
  }
  const q=[-5,-4,-3,-2,-1,0,1,2,3,4,5,5,4,3,0,-3][hold]
  stroke(11,q,12,q,ice)
  if(hold>=6&&hold<=9)stroke(-2,1,1,-2,white)
  return
 }
 // A discharge travels to the end stops, then curls off both tips.
 if(i>=6&&i<=11){
  const t=i-6
  for(const d of [-1,1]){
   let a=Y+d*(extension+6),b=X+4
   const pts=[
    [[0,0],[5,2],[3,4],[6,9]],
    [[0,0],[8,3],[6,7],[14,11],[12,17],[19,24],[15,28]],
    [[0,0],[11,3],[7,7],[14,13],[11,15],[16,22]],
    [[2,1],[8,3],[6,6],[13,13],[11,15]],
    [[2,1],[6,1],[5,4],[11,7]],
    [[4,2],[8,4],[7,6]]
   ][t]
   for(let j=1;j<pts.length;j++){
    const [u,v]=pts[j-1],[q,r]=pts[j]
    line(b+u,a-d*v,b+q,a-d*r,t<3?violet:lilac,t<3?3:1)
    if(t<4)line(b+u,a-d*v,b+q,a-d*r,t===1?white:ice)
   }
  }
 }
 // Contact, fracture rays and reflected hot particles.
 const t=i-7
 if(t>=0&&t<=5){
  const u=X+14,v=Y-2
  if(t===0){
   draw([[9,-2],[19,-7],[32,-21],[25,-6],[41,-5],[26,0],[38,9],[22,5],[19,18],[15,4],[7,4]],red)
   draw([[9,-3],[19,-5],[28,-14],[23,-4],[37,-4],[21,-1],[29,5],[20,2],[19,10],[16,2],[10,2]],cream)
   star(g,u+4,v,10,white,white)
  }
  if(t===1){
   draw([[10,-3],[16,-6],[29,-11],[20,-4],[33,-3],[20,0],[24,6],[16,2],[11,2]],ice)
   star(g,u+1,v,6,white,white)
  }
  for(const [dx,dy,lag] of [[7,-9,0],[5,-7,1],[9,-2,0],[6,4,1],[5,7,0],[3,9,1],[-3,-9,1],[-2,8,0]]){
   const k=t-lag;if(k<0||k>4)continue
   const a=79+Math.round(dx*(1+k*.64)),b=30+dy*(k+1)+k*k
   const c=k<2?spark:k===2?red:lilac
   if(b>68)continue
   line(a,b,a-Math.round(dx*(4-k)/6),b-Math.round((dy+k)*(4-k)/5),c,k<2?2:1)
   if(k<3)p(a,b,white)
  }
 }
 if(i>=7&&i<=12){
  const k=i-7
  // Skid spray and coiling pressure puffs behind the planted heel.
  for(const [u,h,delay]of [[7,0,0],[4,3,1],[1,0,2],[-3,6,2]]){
   const j=k-delay;if(j<0||j>3)continue
   const cx=u-4*j,cy=65-h-j*2,r=4-j
   oval(cx,cy,r,r-1,deep);oval(cx-1,cy-1,r-1,Math.max(0,r-2),blue)
   if(j<3)line(cx-r+1,cy-r+1,cx,cy-r+1,j?sky:ice)
  }
  if(k<3){line(13-k*4,68,-3-k*5,68,blue);line(9-k*4,66,-6-k*5,66,sky)}
 }
}
