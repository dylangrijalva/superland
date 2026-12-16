const {pose,star,impact,vents}=require('./motion')
const night='#181c20',dark='#273139',steel='#3c688a',snow='#e2e2e8',light='#97bddb',wine='#5e3c54',rasp='#ad506c',coral='#e68270',aqua='#44e1ee',ice='#aafaff',white='#ffffff'
// chest, left & right wrists, coat tail, wing spread, pilot
const zero=[0,0,0,0,0,0,0,0,0,0]
const anim={
idle:{0:zero,2:[0,0,-1,0,0,-1,-1,0,0,0],4:[0,-1,-1,-1,1,-1,-2,-1,1,0],6:[0,-2,-2,-2,1,-3,-2,-2,1,1],8:[0,-2,-2,-3,2,-3,-1,-1,2,1],10:[0,-1,-1,-3,2,-2,1,0,1,1],12:[0,0,0,-1,1,0,2,1,0,0],14:[0,1,1,1,0,1,1,1,-1,0],16:zero},
attack:{0:zero,2:[-3,3,-5,1,-1,-7,2,-2,1,-1],4:[-6,5,-13,-6,-4,-14,4,1,2,-1],5:[-6,5,-16,-10,-3,-15,3,1,3,0],6:[-4,2,-17,-20,-2,-16,-1,-2,4,1],7:[0,-4,-11,-30,-3,-10,-7,-6,5,1],8:[5,-9,9,-39,-4,-4,-12,-10,6,1],9:[10,-11,42,-42,-9,-2,-15,-14,7,2],10:[13,-9,65,-29,-13,1,-16,-12,7,2],11:[14,-4,72,-8,-15,3,-18,-10,7,2],12:[12,4,61,10,-14,5,-19,-8,5,2],13:[10,7,48,15,-12,1,-16,-7,4,1],14:[8,6,35,14,-8,-5,-12,-3,3,1],15:[5,4,22,10,-4,-6,-8,-1,2,1],16:[2,2,10,5,-2,-4,-4,1,1,0],17:[0,0,3,1,-1,-2,1,2,0,0],18:[-1,-1,0,0,0,0,1,1,0,0],19:zero},
hurt:{0:[-3,1,-1,0,-1,-3,1,1,0,0],1:[-7,-2,-7,-6,1,-9,5,0,3,1],2:[-10,-3,-15,-13,0,-13,8,-2,5,0],3:[-9,0,-18,-10,-2,-10,6,-4,3,-1],4:[-7,4,-14,-4,-4,-4,1,-5,1,-1],5:[-5,6,-9,1,-4,1,-2,-3,0,0],6:[-3,5,-5,4,-3,4,-4,-1,-1,0],7:[-1,2,-2,3,-1,2,-3,1,-1,1],8:[0,0,0,1,0,0,-1,1,0,0],9:zero},
defend:{
 0:zero,1:[-1,1,-4,-1,-1,-3,0,-1,1,0],
 2:[-4,3,-8,-8,-2,-8,1,-3,3,-1],
 3:[-5,1,-5,-19,1,-13,-2,-6,5,-1],
 4:[-3,-3,7,-26,4,-16,-8,-9,7,0],
 5:[2,1,26,-13,8,-23,-12,-12,7,1],
 6:[4,5,43,3,9,-18,-17,-10,6,2],
 7:[1,7,41,6,5,-14,-20,-9,5,1],
 8:[-6,10,35,9,-1,-9,-22,-12,3,-1],
 9:[-7,9,34,8,-2,-11,-25,-14,3,-1],
 10:[-4,6,37,3,1,-15,-22,-10,5,0],
 11:[1,1,45,-4,7,-20,-16,-6,7,1],
 12:[3,-2,39,-12,9,-15,-11,-3,5,1],
 13:[1,0,22,-6,5,-7,-6,1,3,0],
 14:[0,1,6,0,1,-2,-2,2,1,0],15:zero}
}
// Skating heel-toe stride, plates carried on the knees.
const step=[[16,0,8,0],[13,0,8,2],[9,0,7,3],[5,0,5,2],[1,0,3,0],[-3,0,1,-1],[-7,0,-1,-2],[-11,0,-3,-2],[-15,0,-6,-1],[-17,-2,-6,-1],[-16,-5,-4,-2],[-13,-8,0,-5],[-7,-10,5,-8],[1,-9,10,-9],[9,-6,12,-8],[15,-3,11,-4]]
module.exports=function(g,a,i){
const hold=a==='defend_idle'?i:-1
if(hold>=0){a='defend';i=10}
const {p,line,poly,part,cut,oval,rect}=g,idle=a==='idle',walk=a==='walk',atk=a==='attack',guard=a==='defend',hurt=a==='hurt'
if(idle&&i===15||!walk&&!hurt&&!i||i===({attack:19,defend:15,hurt:9})[a]){part(0,0,72,63);
if(atk&&!i){line(13,42,15,44,rasp);p(15,44,ice)}
if(guard&&!i){p(6,2,white);p(64,1,white);line(38,0,42,0,snow)}
if(idle&&i===15){p(12,43,wine);p(13,44,dark);p(14,45,null);p(38,0,snow);p(39,0,snow)}
return}
let [x,y,lx,ly,rx,ry,tx,ty,spread,lean]=walk?pose(i,{0:[-1,0,-12,-6,5,-9,-6,-2,2,1],2:[0,3,-11,-3,6,-7,-8,-4,1,1],4:[1,0,-1,-1,2,-3,-10,-5,2,1],6:[2,-2,11,-5,-5,-3,-8,-4,3,0],8:[1,-1,20,-10,-10,-5,-6,-2,2,0],10:[0,3,18,-8,-11,-4,-5,-3,1,0],12:[-1,0,8,-3,-6,-1,-8,-6,2,0],14:[-2,-2,-5,-4,1,-5,-9,-5,3,1],16:[-1,0,-12,-6,5,-9,-6,-2,2,1]}):pose(i,anim[a])
// The shoulder vanes flex against a planted stance and rigid wall.
if(hold>=0){
 y+=[0,0,-1,-1,-2,-2,-2,-2,-1,-1,0,0,1,1,1,0][hold]
 ty+=[0,-1,-1,-2,-3,-3,-3,-2,-1,0,1,1,2,2,1,0][hold]
 spread+=[0,0,0,1,1,2,2,2,1,1,1,0,0,0,-1,0][hold]
 ly+=[0,0,0,0,-1,-1,-1,-1,-1,-1,0,0,0,1,1,0][hold]
 if(hold>4&&hold<10)lean=1
}
const slash=atk&&i>=5&&i<=15,fold=guard&&i>=2&&i<=13
let py=walk?y:Math.round(y*.66),px=Math.round(x*.72)
function leg(front){
let k=front?46:40,foot=front?47:34
let [fx,fy,kx,ky]=walk?step[(i+(front?0:8))%16]:atk?pose(i,front?{0:[0,0,0,0],5:[0,0,0,4],7:[3,-3,5,-4],9:[10,-14,13,-14],11:[16,-6,15,-6],12:[17,0,14,3],14:[15,0,12,4],16:[6,-2,6,1],18:[0,0,0,0]}:{0:[0,0,0,0],5:[-5,0,-4,4],7:[-9,0,-4,-2],9:[-9,-5,1,-7],11:[-7,-8,4,-5],13:[-6,0,3,4],16:[-2,0,1,1],18:[0,0,0,0]}):[front?0:guard?-spread:hurt?x:0,0,px,py]
if(guard){
 if(front){
  fx=[0,0,0,1,4,8,11,11,10,10,10,10,7,4,1,0][i]
  fy=[0,0,0,-1,-4,-3,0,0,0,0,0,0,-1,-2,0,0][i]
  kx=fx+Math.round(x*.55)+Math.round(y*.48)
  ky=py+Math.round(fy*.7)
 }else{
  fx=-[0,0,5,11,16,18,18,20,24,24,22,19,15,9,3,0][i]
  fy=[0,0,-2,-2,0,0,0,0,0,0,0,0,-2,-3,-1,0][i]
  kx=Math.round(fx*.54)+px
  ky=py
 }
}
let K=k+kx,Y=47+ky,X=foot+fx,F=63+fy
if(!walk&&Math.abs(fx-kx)<3&&Math.abs(fy-ky)<=2&&Math.abs(x)<=3){
part(front?42:27,48,front?56:41,63,fx,fy,(u,v)=>front?u>=(v>=58?42:41):u<(v>=58?41:41)&&u>=Math.max(27,36-(v-48)))
line(K,44+py,K,48+fy,dark,6);if(!front)part(37,45,41,51,0,0)
if(front)part(44,43,52,48,kx,ky)
return
}
// Thigh, knee cup, under-boot and ankle cuff
line(40+px,37+py,K,Y,dark,11);line(40+px,37+py,K,Y,steel,9)
if(front)line(42+px,36+py,K+1,Y-2,light,5)
poly([[K-5,Y-3],[K+4,Y-1],[X+5,F-6],[X+4,F-2],[X+7,F-1],[X+7,F],[X-5,F],[X-6,F-5]],dark)
poly([[K-4,Y],[K+4,Y-1],[X+4,F-6],[X+2,F-2],[X+7,F],[X-4,F-1],[X-5,F-6]],steel)
if(front){
poly([[K,Y+1],[K+4,Y+1],[X+5,F-7],[X+3,F-4],[X,F-6]],snow)
line(K-1,Y+1,X-1,F-7,light)
poly([[X,F-4],[X+4,F-4],[X+7,F-1],[X+3,F-1]],snow);p(X+1,F-2,light)
oval(K,Y-1,5,4,dark);oval(K,Y-1,4,3,light);rect(K-2,Y-3,K+3,Y-1,snow)
}else{rect(X-3,F-4,X+3,F-1,steel);line(X-4,F-2,X+1,F-5,dark,2);line(X+3,F-2,X+6,F-1,steel,2);line(K-3,Y,K+2,Y-2,dark,2)}
}
function coat(){
let T=Math.min(19+tx,17+px),L=47+ty,B=34+px,H=30+py
if(Math.abs(tx)<3&&Math.abs(ty)<3){line(B+1,H+3,29+tx,40+ty,dark,5);cut([[31,30],[33,30],[31,36],[32,41],[40,45],[36,47],[30,48],[19,48],[19,44]],tx,ty);return}
poly([[B,H],[B+7,H+13],[T+13,L+2],[T+5,L+1],[T+7,L-2],[T,L]],dark)
poly([[B,H],[T,L-3],[T,L],[B-3,H+7],[B+2,H+3]],steel)
poly([[B-2,H+7],[T+3,L],[T+6,L-1],[B+2,H+7]],wine)
poly([[B+1,H+9],[T+8,L+1],[T+13,L],[B+6,H+12]],wine)
line(T+1,L-3,B-4,H+3,light)
}
function arm(right){
let dx=right?rx:lx,dy=right?ry:ly,wx=(right?64:14)+dx,wy=34+dy,ax=(right?55:22)+x,ay=17+y
let raised=!right&&(slash||fold)||right&&(fold||atk&&i>2&&i<9||hurt&&i<4)
let ex=Math.round((ax+wx)/2)+(right?1:-1),ey=Math.round((ay+wy)/2)-2
if(raised){ey=Math.round((ay+wy)/2)+5;if(!right&&atk&&i>9&&i<13)ey-=7;ex+=right?5:-4}
if(fold&&!right){
 ex=[0,0,13,14,17,24,34,32,25,24,27,32,28,19][i]
 ey=[0,0,18,19,17,23,32,36,38,38,34,29,24,22][i]
}
if(!raised){ex=Math.round(ax*.65+wx*.35)+(right?1:-1);ey=ay+3;if(Math.abs(ex-wx)<6&&wy-ey<10){ey=wy-10;ex+=right?4:-4}}
line(ax,ay,ex,ey,dark,7);line(ax,ay,ex,ey,night,5);line(ax+1,ay-1,ex+1,ey-1,wine,3);oval(wx,wy,3,3,dark)
oval(ex,ey,4,4,dark);oval(ex,ey,3,3,wine);oval(ex+1,ey-1,2,2,rasp)
if(!raised&&Math.abs(dx-x)<5&&Math.abs(dy-y)<6){
if(right)cut([[58,24],[61,22],[65,22],[69,31],[69,34],[62,34],[56,28],[56,25]],dx,dy)
else cut([[10,34],[12,27],[16,22],[19,22],[24,25],[23,31],[17,34]],dx,dy)
}else{
let vx=wx-ex,vy=wy-ey,n=Math.hypot(vx,vy)||1,nx=-vy/n,ny=vx/n
function shape(arr,c){poly(arr.map(([u,v])=>[Math.round(ex+u*vx+v*nx),Math.round(ey+u*vy+v*ny)]),c)}
shape([[0,-3],[.25,-5],[.9,-4],[1.1,-2],[1.1,3],[.75,5],[.2,5],[0,3]],dark)
shape([[.08,-3],[.25,-5],[.9,-4],[1,-2],[.8,3],[.28,4],[.08,2]],steel)
shape([[.06,-2],[.24,-4],[.82,-4],[.93,-1],[.8,2],[.22,2]],light)
shape([[.14,-1],[.28,-3],[.72,-3],[.83,-1],[.75,1],[.2,1]],snow)
}
if(!raised){part(right?60:9,35,right?69:17,45,dx,dy);return}
oval(wx,wy,4,4,dark);oval(wx+1,wy-1,3,3,wine)
let up=fold?right||i<=4:right||i<=8,down=atk&&!right&&i>=12||fold&&!right&&i>=6&&i<=9
for(let j=-1;j<=1;j++){
let u=wx+(up||down?j*3:3),v=wy+(up?-3:down?3:j*3)
let X=u+(up?3:down?4:8),Y=v+(up?-7:down?6:3)
line(u,v,X,Y,dark,3);line(u+1,v,X,Y,wine,2)
if(slash&&!right||fold){line(u+1,v,X,Y,aqua,2);line(u+1,v-1,X,Y,ice);p(X,Y,white)}
}
}
function wings(){
let sh=Math.round(spread/2)
for(let d of [-1,1]){
let X=x+d*sh,Y=y-spread
if(d<0){
poly([[17+x,13+y],[20+X,5+Y],[30+x,6+y],[28+x,15+y],[22+x,17+y]],steel)
cut([[0,1],[15,1],[26,5],[27,9],[20,12],[16,16],[8,13],[6,9],[0,7]],X,Y)
}else{
poly([[47+x,7+y],[57+X,6+Y],[59+x,16+y],[51+x,16+y]],steel)
cut([[47,4],[56,2],[72,0],[72,7],[63,9],[59,14],[53,12],[47,8]],X,Y)
}
if(spread>=4){let k=d<0?8:63;line(X+k,Y+6,X+k+d*5,Y+3,ice,2);line(X+k,Y+5,X+k+d*6,Y+2,white)}
}}
if(guard)rime(g,i,x,y,lx,ly,true,hold)
arm(true);coat();leg(false)
line(42+x,23+y,42+px,36+py,dark,14)
part(31,28,54,43,px,py,(u,v)=>v<33?u>=34:u>=32)
leg(true)
wings()
cut([[27,5],[31,0],[46,0],[49,4],[47,9],[57,15],[53,22],[52,27],[45,29],[35,28],[26,23],[23,16],[18,16],[18,13],[26,10]],x,y)
if(lean){rect(37+x,6+y,44+x,15+y,night);part(37,5,44,15,x+lean,y)}
if(hold===3||hold===4||guard&&i>=7&&i<=9||(idle&&[10,11].includes(i))||hurt&&i<5){for(let q of [39,43]){p(q+x+lean,10+y,rasp);p(q+x+lean,11+y,wine)}}
if(idle&&i>=3&&i<=9){let j=[0,1,2,3,3,2,1][i-3];line(46+x,21+y,48+x,20+y-j,rasp,2);p(x+48,y+19-j,coral)}
arm(false)
if(idle){
// Preserve interlocking hip seams and suspended shoulder bearings at rest.
part(18,16,26,23,x,y,(u,v)=>v<22||u>20);part(53,16,60,22,x,y);part(32,35,51,48,0,py,(u,v)=>u>=32&&v<46||u>=39);
}
if(idle&&i>=5&&i<=10){let j=3+(i-5)*3;line(j,4+y-spread,j+1,6+y-spread,white);if(i===7)star(g,j,5+y-spread,2,ice,white)}
if(walk)vents(g,i<8?30:42,62,i%8,-1,[steel,light,snow])
if(hurt){impact(g,53,16,i,[rasp,coral,white]);vents(g,30,62,i-4,-1,[steel,light,snow])}
if(atk){
vents(g,27,62,i-6,-1,[steel,light,snow]);vents(g,61,62,i-12,1,[steel,light,snow])
if(i>=4&&i<=8)star(g,lx+17,ly+24,[1,2,4,3,2][i-4],aqua,white)
if(i>=8&&i<=15){
// Sweep the bevelled arc over a changing set of hand-placed contours
let pts=[[4,0],[11,-9],[24,-16],[39,-19],[55,-18],[69,-14],[81,-7],[91,2],[98,13],[101,24],[100,34],[95,45],[87,53],[76,59],[63,63],[45,65],[30,64]]
let [lo,hi,width]=[[0,3,2],[1,6,4],[2,9,6],[4,12,7],[6,15,6],[8,16,4],[10,16,2],[13,16,1]][i-8]
for(let band=0;band<3;band++)for(let q=lo;q<hi;q++){
if(i>=14&&q%3===0)continue
let path=n=>{let [u,v]=pts[n];return [Math.round(u+(u-46)*band*.093),Math.round(v+(v-23)*band*.092)]}
let w=Math.max(1,Math.round(width*(q+1-lo)/(hi-lo))-band)
line(...path(q),...path(q+1),band?steel:aqua,w+1)
line(...path(q),...path(q+1),band?aqua:white,w)
}
let [u,v]=pts[hi];if(i<=13)star(g,u,v,4,ice,white)
if(i>10&&i<15){star(g,90+i,25+(i-11)*6,2,ice,white);star(g,76+i,41+(i-11)*5,1,aqua,white)}
}}
if(guard)rime(g,i,x,y,lx,ly,false,hold)
}
// Rimebreak. Thin, angled blue facets behind the hands. The front spires
// take the hit, craze at the stress point and break away on the push.
function rime(g,i,x,y,lx,ly,back,hold){
 const {line,p,poly}=g
 const indigo='#364677',cold='#4c77c8',sea='#2baacb',frost='#70e4fa',gleam='#dbffff'
 const round=Math.round
 function stroke(path,c,w=1){
  for(let j=1;j<path.length;j++)line(...path[j-1],...path[j],c,w)
 }
 function flake(x,y,r,bright){
  if(r<=1){p(x,y,ice);return}
  let c=bright?white:aqua
  poly([[x,y-r-1],[x+1,y-1],[x+r,y],[x+1,y+1],[x,y+r+1],[x-1,y+1],[x-r,y],[x-1,y-1]],c)
  p(x,y,white)
 }
 // Each spear has two light-catching planes, a split tip and a deep base.
 function prism(bx,by,tipX,tipY,w,shade){
  const h=by-tipY
  if(h<3)return
  const at=(u,t)=>[round(bx+(tipX-bx)*t+u*w),round(by-t*h)]
  const T=[tipX,tipY],A=at(-1,.75),B=at(-.78,.09),C=at(-.35,0),D=at(.84,.06),E=at(1,.66),F=at(.17,.54),H=at(-.08,.08)
  const hot=i===7
  poly([T,A,B,C,D,E],indigo)
  poly([T,A,B,H,F],shade?steel:cold)
  poly([T,E,D,H,F],shade?sea:hot?white:frost)
  poly([T,A,F],shade?light:hot?white:ice)
  poly([T,F,E],shade?frost:hot?ice:gleam)
  poly([B,at(-.32,.53),H],shade?indigo:steel)
  poly([at(.36,.25),D,E],shade?cold:sea)
  stroke([A,T,E,D],shade?ice:white)
  if(w>=5&&h>16){
   stroke([T,F,H],shade?aqua:gleam)
   stroke([A,at(-.81,.29)],sea)
   stroke([at(.25,.47),at(.68,.57)],ice,2)
   stroke([at(-.54,.39),at(-.25,.48)],shade?sea:frost)
   if(!shade){
    stroke([at(-.91,.64),at(-.9,.49)],gleam)
    stroke([at(.68,.16),at(.76,.25)],ice)
   }
  }
 }
 if(back){
  if(hold<0&&i>=3&&i<=13){
   // A powder trail drawn out from the back skate.
   const age=i-3
   const heel=33-[0,0,5,11,16,18,18,20,24,24,22,19,15,9,3,0][i]
   const len=[4,8,11,14,19,25,29,25,20,14,7][age]
   poly([[heel+3,63],[heel-len,63],[heel-2,61],[heel-7,58]],steel)
   line(heel-len,63,heel-4,63,light)
   if(i>=6&&i<=11){
    line(heel-len+6,60,heel-8,60,ice)
    for(let j=0;j<4;j++){
     let t=(i+j)%5
     let u=heel-5-t*4-j,v=59-t*j
     if(j===2)flake(u,v,2,true)
     else line(u,v,u+2,v+1,light)
    }
   }
  }
  if(i>=3&&i<=12){
   // A fan of three layered vanes extends from the shoulder.
   let mountX=x+19,mountY=y+8
   const spread=[3,9,16,20,23,25,26,23,19,10][i-3]+(hold<0?0:[0,0,1,1,2,2,3,2,2,1,1,0,-1,-1,-1,0][hold])
   for(let k=2;k>=0;k--){
    const u=mountX-spread-3*k,v=mountY+round(spread*(k*.53-1.16))
    poly([[mountX+5,mountY-2],[u,v],[u+4,v+9],[mountX-2,mountY+7]],steel)
    poly([[mountX,mountY],[u,v],[u+6,v+7],[mountX,mountY+4]],light)
    poly([[mountX-1,mountY],[u,v],[u+9,v+7]],snow)
    line(u,v,u+6,v+4,white)
    if(i>=6&&i<=10)line(u+5,v+8,mountX-6,mountY+3,aqua)
   }
  }
  if(i>=4&&i<=12){
   // Far side of the wall. It rises in sections from the ground.
   const j=i-4
   const height=[4,15,54,62,60,59,60,48,20][j]
   const base=[68,70,73,72,68,67,69,75,79][j]
   prism(base+7,63,base+round(height*.34),63-height+1,7,true)
   prism(base-4,63,base-round(height*.25),63-round(height*.85),6,true)
   prism(base+10,63,base+round(height*.53),63-round(height*.63),8,true)
   line(base-18,63,base+17,63,steel)
  }
  return
 }
 if(i===1||i===2||i===3||i===4||i===5){
  const u=14+lx,v=34+ly
  const j=i-1
  const sparkPaths=[[-7,-4],[7,-6],[4,8],[-5,6]]
  for(let [dx,dy]of sparkPaths){
   let a=u+round(dx*(5-j)/3),b=v+round(dy*(5-j)/3)
   line(a,b,a-Math.sign(dx),b-Math.sign(dy)*2,aqua)
   p(a,b,white)
  }
  if(i===4)flake(u,v-4,6,true)
  if(i===5){
   stroke([[18,1],[24,3],[32,9],[39,18]],aqua,3)
   stroke([[18,0],[24,2],[32,8],[39,17]],gleam)
   stroke([[26,-1],[35,5],[42,13]],ice)
  }
 }
 if(i>=4&&i<=13){
  const j=i-4
  const h=[3,20,65,83,78,76,78,74,39,12][j]
  const bx=[68,68,69,68,65,64,65,70,74,75][j]
  const sway=[0,4,16,15,9,8,13,25,24,12][j]
  // Four principal shards interlock like a folded wing.
  prism(bx+7,63,bx+sway,63-h,10,false)
  prism(bx+4,63,bx-6,63-round(h*.73),7,true)
  prism(bx+10,63,bx+round(sway*.5)+19,63-round(h*.66),7,false)
  prism(bx-2,63,bx-11,63-round(h*.41),6,false)
  prism(bx+7,63,bx+9,63-round(h*.4),5,true)
  if(h>=20) {
   poly([[bx-17,63],[bx-12,59],[bx-7,60],[bx-4,56],[bx+6,61],[bx+14,58],[bx+17,60],[bx+25,62],[bx+25,63]],sea)
   stroke([[bx-17,63],[bx-12,59],[bx-7,60],[bx-4,56],[bx+6,61],[bx+14,58],[bx+17,60],[bx+25,62]],ice)
   line(bx-18,63,bx+24,63,light)
  }
  if(hold>=0){
   // Narrow refracted highlights move along the ice planes. Snow drifts
   // across the outer edges without repeating the fracture or impact flash.
   for(const [px,py,offset] of [[78,-14,0],[90,11,6],[59,6,11],[54,31,4]]){
    const k=(hold+offset)%16
    if(k<7){
     const u=px+2-Math.floor(k/3),v=py+k*2
     line(u-2,v+2,u+1,v-1,gleam,2)
     line(u-1,v+3,u+2,v,white)
    }
    if(k>=6&&k<=10)flake(px,py,[1,2,3,2,1][k-6],true)
   }
   for(const [u,v,phase] of [[92,-9,1],[99,9,8],[66,-20,10],[53,-8,5],[95,35,13]]){
    const n=(hold+phase)%16
    const drift=[0,-1,-1,-2,-2,-2,-1,0,1,2,2,2,1,1,0,0][n]
    const q=u+drift,r=v+2*n
    if(n>0&&n<15)p(q,r,n<3||n>12?steel:ice)
    if(n>5&&n<9)flake(q,r,2,n===7)
   }
   return
  }
  if(i>=7&&i<=11){
   const u=bx+round(sway*.55)+10,v=25+(i===8?2:0)
   // A branching crack crawls away from the contact point.
   const cracks=[[[0,0],[-9,-5],[-9,-11],[-15,-14],[-13,-20],[-15,-30]],
    [[-9,-5],[-15,-3],[-19,-6],[-23,-5]],[[0,0],[-8,6],[-7,10],[-17,16],[-16,20],[-23,28]],
    [[-8,6],[-3,13],[-7,18],[-2,23]], [[0,0],[1,5],[5,9]]]
   for(const path of cracks){
    const pts=path.slice(0,Math.min(path.length,i-5+(i>=10?2:0))).map(([dx,dy])=>[u+dx,v+dy])
    stroke(pts,indigo,2);stroke(pts.map(([x,y])=>[x+1,y]),gleam)
   }
   if(i===7){
    poly([[u-15,v-16],[u-2,v-5],[u+6,v-24],[u+5,v-7],[u+22,v-14],[u+9,v-1],[u+25,v+3],[u+6,v+4],[u+11,v+14],[u,v+7],[u-8,v+17],[u-4,v+4],[u-22,v+4],[u-5,v]],aqua)
    // Counter-colour in the strike keeps the flash legible over the white ice.
    poly([[u-10,v-8],[u,v-4],[u+11,v-17],[u+6,v-6],[u+22,v-8],[u+9,v+1],[u+17,v+8],[u+5,v+4],[u-1,v+14],[u-4,v+3],[u-11,v+1]],rasp)
    poly([[u-5,v-6],[u+1,v-3],[u+8,v-12],[u+4,v-3],[u+15,v-5],[u+4,v+2],[u+9,v+5],[u+2,v+3],[u,v+9],[u-1,v+3],[u-6,v+1]],coral)
    flake(u+2,v,16,true)
    line(u-10,v-11,u+9,v+10,white,2)
    line(u-8,v+11,u+13,v-10,white,2)
   }else if(i===8)flake(u+3,v,8,true)
   if(i===9||i===10)flake(u-11,v-11,i===9?3:2,true)
  }
  if(i>=8&&i<=10){
   const age=i-8
   for(const [dx,dy]of [[7,-10],[8,1],[5,7]]){
    const u=86+dx*(age+1),v=26+dy*(age+1)
    line(u,v,u-round(dx*(3-age)/4),v-round(dy*(3-age)/4),age?coral:rasp,2)
    line(u,v,u-round(dx*(3-age)/4),v-round(dy*(3-age)/4),white)
   }
  }
  if(i===6||i===7)flake(bx+sway,63-h,i===6?3:5,true)
 }
 // The parry sheds chips at contact, then the larger spears break apart.
 for(const [birth,sx,sy,vx,vy,w]of [
  [6,62,58,-4,-6,2],[6,82,58,4,-5,2],[7,89,20,4,-10,3],[7,89,23,6,-4,2],
  [7,91,27,5,2,2],[7,84,28,4,6,3],[8,87,22,3,-6,2],[8,75,11,-5,-6,2],
  [10,81,2,1,-8,3],[11,85,16,6,-6,4],[11,69,25,-3,-9,2],[11,84,43,6,-4,3],
  [11,97,35,3,2,2],[12,65,19,-2,-7,4],[12,83,0,3,-6,5],[12,71,37,1,-9,3],
  [12,93,27,7,-7,4],[12,87,51,8,-5,2],[13,74,53,-4,-7,2],[13,83,48,8,-6,3]
 ]){
  const t=i-birth
  if(t<0||t>3||i>=15)continue
  const r=Math.min(w,15-i,w+1-t)
  const u=sx+vx*t,v=sy+vy*t+t*t
  if(v>=63||r<1)continue
  if(r===1){p(u,v,gleam);continue}
  const s=(birth+t)%2?1:-1
  if((birth+t+sx)%3===0){
   poly([[u-r*2,v-r],[u+r,v-r+1],[u+r*2,v+r],[u-r,v+1]],sea)
   poly([[u-r*2,v-r],[u+r,v-r+1],[u+r*2,v+r]],gleam)
   continue
  }
  poly([[u+s*r,v-r*2],[u+r+1,v+1],[u-s*r,v+r*2],[u-r-1,v]],cold)
  poly([[u+s*r,v-r*2],[u,v],[u-s*r,v+r*2],[u-r,v]],ice)
  line(u+s*r,v-r*2,u-r,v,white)
 }
}
