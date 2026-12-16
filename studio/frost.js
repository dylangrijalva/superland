const {pose,star,impact,vents}=require('./motion')
const night='#181c20',dark='#273139',steel='#3c688a',snow='#e2e2e8',light='#97bddb',wine='#5e3c54',rasp='#ad506c',coral='#e68270',aqua='#44e1ee',ice='#aafaff',white='#ffffff'
// chest, left & right wrists, coat tail, wing spread, pilot
const zero=[0,0,0,0,0,0,0,0,0,0]
const anim={
idle:{0:zero,2:[0,0,-1,0,0,-1,-1,0,0,0],4:[0,-1,-1,-1,1,-1,-2,-1,1,0],6:[0,-2,-2,-2,1,-3,-2,-2,1,1],8:[0,-2,-2,-3,2,-3,-1,-1,2,1],10:[0,-1,-1,-3,2,-2,1,0,1,1],12:[0,0,0,-1,1,0,2,1,0,0],14:[0,1,1,1,0,1,1,1,-1,0],16:zero},
attack:{0:zero,2:[-3,3,-5,1,-1,-7,2,-2,1,-1],4:[-6,5,-13,-6,-4,-14,4,1,2,-1],5:[-6,5,-16,-10,-3,-15,3,1,3,0],6:[-4,2,-17,-20,-2,-16,-1,-2,4,1],7:[0,-4,-11,-30,-3,-10,-7,-6,5,1],8:[5,-9,9,-39,-4,-4,-12,-10,6,1],9:[10,-11,42,-42,-9,-2,-15,-14,7,2],10:[13,-9,65,-29,-13,1,-16,-12,7,2],11:[14,-4,72,-8,-15,3,-18,-10,7,2],12:[12,4,61,10,-14,5,-19,-8,5,2],13:[10,7,48,15,-12,1,-16,-7,4,1],14:[8,6,35,14,-8,-5,-12,-3,3,1],15:[5,4,22,10,-4,-6,-8,-1,2,1],16:[2,2,10,5,-2,-4,-4,1,1,0],17:[0,0,3,1,-1,-2,1,2,0,0],18:[-1,-1,0,0,0,0,1,1,0,0],19:zero},
hurt:{0:[-3,1,-1,0,-1,-3,1,1,0,0],1:[-7,-2,-7,-6,1,-9,5,0,3,1],2:[-10,-3,-15,-13,0,-13,8,-2,5,0],3:[-9,0,-18,-10,-2,-10,6,-4,3,-1],4:[-7,4,-14,-4,-4,-4,1,-5,1,-1],5:[-5,6,-9,1,-4,1,-2,-3,0,0],6:[-3,5,-5,4,-3,4,-4,-1,-1,0],7:[-1,2,-2,3,-1,2,-3,1,-1,1],8:[0,0,0,1,0,0,-1,1,0,0],9:zero},
defend:{0:zero,1:[-1,1,-1,-1,-1,-2,1,-1,1,0],2:[-2,2,1,-5,-2,-8,2,-2,2,-1],3:[-2,3,10,-10,-3,-14,1,-2,3,-1],4:[0,3,23,-16,-4,-17,-2,-3,4,0],5:[2,2,39,-20,-4,-20,-6,-5,5,0],6:[1,4,43,-19,-6,-18,-9,-6,6,-1],7:[-1,5,41,-18,-8,-17,-10,-5,5,-1],8:[0,4,42,-19,-7,-18,-8,-5,5,-1],9:[1,3,40,-20,-6,-19,-6,-3,4,0],10:[1,2,30,-17,-4,-15,-4,-1,3,0],11:[0,2,16,-10,-2,-10,-1,0,2,0],12:[0,1,5,-3,-1,-3,1,1,1,0],13:zero}
}
// Skating heel-toe stride, plates carried on the knees.
const step=[[16,0,8,0],[13,0,8,2],[9,0,7,3],[5,0,5,2],[1,0,3,0],[-3,0,1,-1],[-7,0,-1,-2],[-11,0,-3,-2],[-15,0,-6,-1],[-17,-2,-6,-1],[-16,-5,-4,-2],[-13,-8,0,-5],[-7,-10,5,-8],[1,-9,10,-9],[9,-6,12,-8],[15,-3,11,-4]]
module.exports=function(g,a,i){
const {p,line,poly,part,cut,oval,rect}=g,idle=a==='idle',walk=a==='walk',atk=a==='attack',guard=a==='defend',hurt=a==='hurt'
if(idle&&i===15||!walk&&!hurt&&!i||i===({attack:19,defend:13,hurt:9})[a]){part(0,0,72,63);
if(atk&&!i){line(13,42,15,44,rasp);p(15,44,ice)}
if(guard&&!i){p(6,2,white);p(64,1,white);line(38,0,42,0,snow)}
if(idle&&i===15){p(12,43,wine);p(13,44,dark);p(14,45,null);p(38,0,snow);p(39,0,snow)}
return}
let [x,y,lx,ly,rx,ry,tx,ty,spread,lean]=walk?pose(i,{0:[-1,0,-12,-6,5,-9,-6,-2,2,1],2:[0,3,-11,-3,6,-7,-8,-4,1,1],4:[1,0,-1,-1,2,-3,-10,-5,2,1],6:[2,-2,11,-5,-5,-3,-8,-4,3,0],8:[1,-1,20,-10,-10,-5,-6,-2,2,0],10:[0,3,18,-8,-11,-4,-5,-3,1,0],12:[-1,0,8,-3,-6,-1,-8,-6,2,0],14:[-2,-2,-5,-4,1,-5,-9,-5,3,1],16:[-1,0,-12,-6,5,-9,-6,-2,2,1]}):pose(i,anim[a])
const slash=atk&&i>=5&&i<=15,fold=guard&&i>=3&&i<=11
let py=walk?y:Math.round(y*.66),px=Math.round(x*.72)
function leg(front){
let k=front?46:40,foot=front?47:34
let [fx,fy,kx,ky]=walk?step[(i+(front?0:8))%16]:atk?pose(i,front?{0:[0,0,0,0],5:[0,0,0,4],7:[3,-3,5,-4],9:[10,-14,13,-14],11:[16,-6,15,-6],12:[17,0,14,3],14:[15,0,12,4],16:[6,-2,6,1],18:[0,0,0,0]}:{0:[0,0,0,0],5:[-5,0,-4,4],7:[-9,0,-4,-2],9:[-9,-5,1,-7],11:[-7,-8,4,-5],13:[-6,0,3,4],16:[-2,0,1,1],18:[0,0,0,0]}):[front?0:guard?-spread:hurt?x:0,0,px,py]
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
let up=fold||right||i<=8,down=atk&&!right&&i>=12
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
arm(true);coat();leg(false)
line(42+x,23+y,42+px,36+py,dark,14)
part(31,28,54,43,px,py,(u,v)=>v<33?u>=34:u>=32)
leg(true)
wings()
cut([[27,5],[31,0],[46,0],[49,4],[47,9],[57,15],[53,22],[52,27],[45,29],[35,28],[26,23],[23,16],[18,16],[18,13],[26,10]],x,y)
if(lean){rect(37+x,6+y,44+x,15+y,night);part(37,5,44,15,x+lean,y)}
if((idle&&[10,11].includes(i))||hurt&&i<5){for(let q of [39,43]){p(q+x+lean,10+y,rasp);p(q+x+lean,11+y,wine)}}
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
if(guard&&i>=4&&i<=10){
let r=[8,19,27,29,26,23,13][i-4],cx=64+x
for(let d of [1,-1]){
let A=[cx+13,25],B=[cx+8,25+d*Math.round(r*.7)],C=[cx-7,25+d*r]
line(...A,...B,steel,4);line(...B,...C,steel,3);line(...A,...B,ice,2);line(...B,...C,aqua,2)
line(cx+6,25,cx,25+d*Math.round(r*.62),light)
line(cx-1,25,cx+8,25+d*6,ice)
}
star(g,cx+9,25,i===6?6:3,aqua,white)
}
}
