// Ember — steam walker. Origin on top left of the source sprite, floor at y=82.
// Poses: carriage x,y / trailing shoe x,y / leading shoe x,y /
// glove relative x,y / vane rake / pilot x,y / pressure gauge jump.
const idle=[
 [0,0, 0,0, 0,0, 0,0,0, 0,0,0],
 [0,0, 0,0, 0,0, 0,0,0, 0,0,-1],
 [0,-1, 0,0, 0,0, 0,1,0, 0,1,0],
 [0,-1, 0,0, 0,0, 0,0,1, 0,0,0],
 [0,-2, 0,0, 0,0, 0,0,1, 0,1,1],
 [0,-2, 0,0, 0,0, 0,-1,1, 1,0,0],
 [0,-2, 0,0, 0,0, 1,-1,0, 1,0,0],
 [0,-2, 0,0, 0,0, 1,-2,0, 1,0,-1],
 [0,-1, 0,0, 0,0, 1,-2,-1, 1,-1,-1],
 [0,-1, 0,0, 0,0, 1,-1,-1, 1,0,0],
 [0,0, 0,0, 0,0, 0,-1,-1, 1,0,-1],
 [0,1, 0,0, 0,0, 0,-1,0, 0,-1,0],
 [0,1, 0,0, 0,0, 0,0,0, 0,0,0],
 [0,1, 0,0, 0,0, 0,1,1, 0,0,0],
 [0,0, 0,0, 0,0, 0,1,1, 0,1,0],
 [0,0, 0,0, 0,0, 0,1,0, 0,0,0]
]
const walk=[
 [1,1, -10,0, 11,0, -3,-1,-2, 1,-1,-1],
 [2,3, -12,-1, 8,0, -3,0,-2, 1,0,-1],
 [2,2, -11,-5, 5,0, -2,2,-2, 0,1,1],
 [1,0, -8,-8, 2,0, 0,2,-1, 0,1,2],
 [0,-2, -3,-9, -1,0, 2,1,0, 0,1,1],
 [-1,-3, 3,-8, -4,0, 4,0,1, 0,0,0],
 [-1,-3, 8,-6, -7,0, 5,-1,2, 1,0,0],
 [-1,-2, 11,-3, -10,0, 5,-2,2, 1,0,-1],
 [-1,0, 11,0, -12,0, 4,-3,2, 1,-1,-1],
 [0,2, 8,0, -13,-1, 4,-2,2, 1,0,-1],
 [0,2, 5,0, -12,-4, 3,0,1, 1,1,1],
 [-1,0, 2,0, -9,-7, 2,1,1, 1,1,2],
 [-2,-2, -1,0, -4,-9, 1,1,0, 0,1,1],
 [-2,-4, -4,0, 2,-9, 0,1,-1, 0,1,0],
 [-1,-4, -7,0, 7,-7, -1,0,-1, 0,0,0],
 [0,-2, -9,0, 11,-4, -2,-1,-2, 0,-1,-1]
]
const attack=[
 [0,1, 0,0, 0,0, 0,0,0, 0,0,-1],
 [-1,3, 0,0, 0,0, -2,-1,-1, 1,0,-1],
 [-3,5, 0,0, -2,-2, -3,-3,-2, 1,1,0],
 [-5,6, 0,0, -6,-5, -4,-4,-3, 1,2,1],
 [-5,6, 0,0, -8,-6, -4,-5,-3, 1,2,1],
 [-5,2, 0,0, -7,-10, -3,-6,-3, 1,2,2],
 [-4,-4, 0,0, -4,-15, -3,-6,-2, 1,1,2],
 [-2,-9, 1,-4, 0,-20, -2,-6,-1, 1,0,2],
 [1,-11, 2,-8, 5,-22, -1,-6,0, 1,0,1],
 [3,-11, 2,-9, 8,-22, 0,-5,1, 1,0,0],
 [5,-8, 1,-7, 10,-16, 2,-3,2, 1,-1,-2],
 [7,-2, 0,-3, 12,-6, 4,-1,3, 1,-1,-2],
 [8,5, 0,0, 12,0, 6,3,4, 1,-1,-2],
 [8,7, 0,0, 12,0, 7,4,5, 1,2,1],
 [7,6, 0,0, 12,0, 6,4,4, 1,2,2],
 [6,4, 0,0, 11,-1, 5,3,3, 1,1,1],
 [4,1, 0,0, 8,-3, 3,2,2, 1,1,1],
 [2,-1, 0,0, 4,-3, 1,1,1, 0,0,0],
 [1,0, 0,0, 1,-1, 0,-1,0, 0,-1,0],
 idle[0]
]
const hurt=[
 [-2,-1, 0,0, 0,0, 2,0,2, 0,0,0],
 [-8,-3, -1,0, -3,-6, 5,1,3, -1,1,2],
 [-11,-3, -4,0, -7,-9, 4,-1,2, -2,1,2],
 [-10,1, -6,0, -10,-6, 1,-3,0, -2,0,-1],
 [-8,5, -6,0, -11,0, -3,-3,-2, -1,1,-2],
 [-6,6, -6,0, -9,0, -4,-2,-3, 1,2,0],
 [-5,3, -5,0, -4,-3, -3,1,-2, 1,2,2],
 [-3,0, -3,-2, 0,0, -1,2,-1, 1,1,1],
 [-1,-1, -1,-1, 0,0, 0,1,0, 1,0,0],
 idle[0]
]
// Inhale, draw the lever, drive the retaining shoes apart, set the lock.
// The cab slides *behind* the planted toes when the ram bottoms out.
const defend=[
 [0,-1, 0,0, 0,0, -1,0,-1, 0,0,-1],
 [-2,-2, -3,-3, 0,0, -3,2,-2, 1,-1,-1],
 [-5,2, -8,-2, 0,0, -4,4,-2, 1,1,1],
 [-6,6, -11,0, 3,-4, 0,3,-1, 0,2,2],
 [-2,4, -11,0, 7,-2, 6,0,1, -1,2,1],
 [3,3, -11,0, 9,0, 10,1,2, -1,1,-1],
 [4,4, -11,0, 9,0, 10,1,2, 0,1,1],
 [2,6, -11,0, 9,0, 9,0,2, 0,1,-2],
 [-6,10, -11,0, 9,0, 6,-1,1, -2,2,-2],
 [-8,9, -11,0, 9,0, 9,-1,1, -1,3,1],
 [-4,6, -11,0, 9,0, 12,0,2, 0,2,2],
 [0,4, -11,0, 9,0, 12,0,2, 1,1,1],
 [1,2, -10,0, 6,-3, 8,0,1, 1,0,-1],
 [-1,0, -7,-3, 1,0, 4,0,0, 0,-1,-1],
 [0,-1, -2,-2, 0,0, 1,0,-1, 0,0,0],
 idle[0]
]
// The boiler rises and falls against the locked wrist. Counter-travel in
// hx/hy keeps the flywheel and both tips of the guard registered at all times.
const defend_idle=[
  [0,4,-11,0,9,0,12,0,2,1,1,1], [0,4,-11,0,9,0,12,0,2,1,1,0],
  [0,4,-11,0,9,0,12,0,2,1,1,0], [0,3,-11,0,9,0,12,1,2,1,2,0],
  [0,3,-11,0,9,0,12,1,2,0,1,1], [0,3,-11,0,9,0,12,1,2,0,1,1],
  [0,2,-11,0,9,0,12,2,2,0,2,1], [0,2,-11,0,9,0,12,2,2,0,2,1],
  [0,2,-11,0,9,0,12,2,2,0,1,0], [0,3,-11,0,9,0,12,1,2,0,0,0],
  [0,3,-11,0,9,0,12,1,2,1,0,0], [0,4,-11,0,9,0,12,0,2,1,0,0],
  [0,4,-11,0,9,0,12,0,2,1,1,1], [0,5,-11,0,9,0,12,-1,2,1,0,1],
  [0,5,-11,0,9,0,12,-1,2,1,0,1], [0,4,-11,0,9,0,12,0,2,1,1,1]
]
const poses={idle,walk,attack,hurt,defend,defend_idle}
const K='#181c20', B='#5b392e', C='#ecc5b1', O='#cb6448', T='#846a5b', R='#964044', Y='#e6b24c', W='#ffedce'
const round=Math.round

// Anatomy cuts in source space. Each native pixel belongs to just one part.
function zone(x,y){
 if(y<23&&x>=52)return x>=61&&y<7?'fume':'vane'
 if(x>=53&&y<=28 || x>=56&&y<=43 || x>=64&&y<=47)return 'hand'
 if(y>=44&&y<=58&&x>=(y>54?55:56)&&x<=Math.min(65, Math.floor(64-(y-47)*.7)+2)
   &&x>=Math.floor(60-(y-47)*.6) && x<=67 && (y<50||x<65))return 'arm'
 if(y>=19&&y<=39&&x>=[38,34,33,32,32,33,33,34,34,34,34,34,35,36,36,36,36,36,36,36,36][y-19]&&x<=[41,45,46,47,48,48,48,48,47,47,47,47,47,46,47,47,46,46,47,48,48][y-19])return 'pilot'
 if(y>=61&&x>=38&&x<51)return 'shoes'
 if(x<=20&&y>=30&&y<=(x<=12?45:43))return 'masks'
 if(x<13&&y>=45&&y<=75||x<=15&&y>=62&&y<=65)return 'hose'
 if(y>=69&&x<=33)return 'rear'
 if(y>=69&&x>=51)return 'front'
 if(y>=50&&x>=61&&(y>=55||x>=64))return y>=65?'shinF':y>=54?'kneeF':'capF'
 if(y>=65&&x>=51)return 'shinF'
 if(y>=47&&x>=13&&x<=[24,25,26,27,28,29,30,31,32,32,32,32,32,32,32,32,32,32,32,32,32,32][y-47])
   return y>=67?'shinR':y>=56?'kneeR':'capR'
 return 'cab'
}
const art=Object.create(null)
function prepare(g){
 if(art.cab)return
 for(let y=0;y<g.h;y++)for(let x=0;x<g.w;x++){
   const c=g.src(x,y); if(c)(art[zone(x,y)]??=[]).push([x,y,c])
 }
}
module.exports=function(g,a,i){
 prepare(g)
 const [dx,dy,rx,ry,fx,fy,hx,hy,rake,px,py,m]=poses[a][i]
 const holding=a==='defend_idle',cycle=i
 // Frame 11 is the point where the shutter stops have fully settled.
 if(holding)i=11
 const walk=a==='walk',idle=a==='idle',hit=a==='hurt',brace=a==='defend'||holding,slam=a==='attack'
 const part=(id,x=dx,y=dy)=>{for(const [u,v,c] of art[id])g.p(u+x,v+y,c)}
 const line=(x,y,u,v,c,w=1)=>g.line(x,y,u,v,c,w)
 const box=(x,y,u,v,c)=>g.rect(x,y,u,v,c)
 const path=(ps,c)=>{for(let j=1;j<ps.length;j++)line(...ps[j-1],...ps[j],c)}
 const poly=(ps,c)=>g.poly(ps,c)
 const joint=(x,y,r)=>{g.oval(x,y,r,r,B);g.oval(x,y,r-1,r-1,K);line(x,y-1,x+1,y-1,T);g.p(x,y,R)}
 const steam=(x,y,j,s=1,dir=-1)=>{
  // Curled, expanding puffs peel away from the exhausts.
  if(j<0||j>7)return
  x+=[0,0,1,2,4,6,9,12][j]*dir*s
  y-=[0,2,4,7,10,13,15,17][j]*s
  const r=[1,2,3,4,4,3,2,1][j]*s
  if(j<=3)line(x,y+1,x-dir*s,y+2*s,T)
  if(j<6){
    g.oval(x,y,r,r-1,T)
    g.oval(x+dir*Math.floor(r*.65),y-1,Math.ceil(r*.65),Math.ceil(r*.7),C)
    g.oval(x-dir,y-Math.floor(r*.55),Math.ceil(r*.6),Math.ceil(r*.55),C)
    if(j<4)line(x-1,y-r+1,x+1,y-r+1,W)
    if(j>=2){g.oval(x+dir*round(.95*r),y+round(.4*r),round(.43*r),round(.44*r),T);g.oval(x+dir*round(.94*r),y+round(.31*r),round(.39*r),round(.30*r),C)}
    if(j>=3){g.oval(x-dir*round(.7*r),y-round(.4*r),round(.51*r),round(.51*r),C);line(x-dir*round(.65*r),y-r+1,x-dir*round(.34*r),y-r+1,W)}
    if(j>2){line(x+dir*r,y,x,y,T);g.p(x+dir*2,y+1,T);g.p(x,y-1,T);g.p(x+dir,y-1,C)}
  }else{
    line(x-r,y,x,y-r,T);line(x,y-r,x+r-1,y-r,T)
    line(x-dir*(r+1),y+2,x-dir*(r+2),y+1,T)
  }
  if(j>3&&j<7)g.p(x+dir*(r+2),y-r,T)
 }
 // The long return hose trails behind the hip.
 if(!walk&&!slam&&!hit&&!brace||poses[a][cycle]===poses.idle[0])part('hose')
 else{
   const x=dx+10,y=dy+45,tail=x-2+(walk?-2:0)-m
   const lower=round(Math.max(-3,dy*.5))
   line(x-1,y+1,x-1,y+16,K,2)
   line(x-3,y+4,x-3,y+9,K,2)
   line(x+1,y+18,tail,y+23,K,2)
   path([[x+2,y-3],[x+2,y],[x-1,y+2],[x-1,y+15],[x,y+19],[x+2,y+20],[x+5,y+19]],B)
   path([[x,y+6],[x,y+14],[x+1,y+18],[x+2,y+19],[x+4,y+19]],R)
   path([[x-2,y+1],[x-4,y+4],[x-4,y+9],[x-3,y+11]],B)
   line(x-4,y+7,x-4,y+10,R)
   path([[x+2,y+20],[x,y+22],[tail,y+23],[tail,75+lower]],B)
   line(tail,y+24,tail,74+lower,R)
   line(x-1,y+17,x-1,y+21,B)
 }
 // Pneumatic gait. Each knee leads its toe on lift and settles outward under load.
 function leg(front,tx,ty){
   const suffix=front?'F':'R',name=front?'front':'rear'
   if(tx===dx&&ty===dy){part('cap'+suffix);part('knee'+suffix);part('shin'+suffix);part(name);return}
   if(idle){
     const settle=dy===-2?-1:0
     // At rest let the springs carry the load without disturbing the planted feet.
     if(front){
       box(62,53+dy,69,56,K)
       line(63,54+dy,69,55,B)
     }else{
       box(18,46+dy,24,51,K)
       box(23,53+dy,30,59,K)
       line(16,51+dy,23,57,B)
     }
     if(settle){
       const u=front?64:21,v=front?64:66
       box(u,v,u+8,v,K)
       line(u,v,u+2,v,B)
       line(u+3,v,u+6,v,R)
     }
     part('cap'+suffix,0,settle)
     part('knee'+suffix,0,settle)
     part('shin'+suffix,0,0)
     part(name,0,0)
     return
   }
   const lift=Math.max(0,dy-ty),kneeX=round(.52*dx+.48*tx+lift*.5),kneeY=round(.4*dy+.6*ty)-round(lift*.23)
   const X=(front?73:28)+kneeX,Y=(front?59:61)+kneeY
   const U=(front?60:18)+dx,V=(front?54:51)+dy,A=(front?58:17)+tx,F=72+ty
   // Re-draw concertina struts and the moving piston between ankle and hub.
   line(X,Y+1,A,F,B,6);line(X,Y+1,A,F,K,4)
   line(X,Y+3,A+1,F+1,R,2);line(X-1,Y+3,A,F,B)
   line(X,Y+3,round((A+X)/2),round((Y+F)/2)+2,T)
   joint(A,F-1,3)
   line(U,V,X-1,Y,B,9);line(U,V,X-1,Y,K,7)
   line(U,V-4,X-1,Y-4,B);line(U,V-3,X-1,Y-3,R,2)
   const caX=front?kneeX:round((dx+kneeX)/2),caY=front?kneeY:round((dy+kneeY)/2)
   if(front){
     line(X-3,Y-4,X-7+caX-kneeX,Y-6+caY-kneeY,B,5)
     line(X-3,Y-4,X-6+caX-kneeX,Y-6+caY-kneeY,R,3)
     line(X-2,Y-5,U,V-2,K,5)
     line(X-3,Y-5,U,V-3,B)
   }else{
     line(U-1,V-3,U+7,V-3,B,4)
     line(U+2,V-3,X-1,Y-3,K,9)
     line(U+2,V+1,X-2,Y,K,7)
   }
   part('cap'+suffix,caX,caY)
   if(Math.abs(caX-kneeX)>1||Math.abs(caY-kneeY)>1){
     line(X-4,Y-3,X-4+caX-kneeX,Y-6+caY-kneeY,O,4)
     line(X-3,Y-3,X-3+caX-kneeX,Y-6+caY-kneeY,YELLOW)
   }
   part('knee'+suffix,kneeX,kneeY)
   // Tilt only the heel or toe at release and landing by redrawing sole rows.
   if(walk&&ty<0){
     const n=(i+(front?8:0))%16
     for(const [u,v,c] of art[name]){
       const d=u-(front?53:12)
       let h=0
       if(n<=4)h=d<5?-2:d<12?-1:0
       else if(n===6||n===7) h=d<8?0:d<14?-1:-2
       g.p(u+tx,v+ty+h,c)
     }
   }else part(name,tx,ty)
 }
 const YELLOW=Y
 leg(true,fx,fy)
 part('cab')
 leg(false,rx,ry)
 // Offset the bronze masks and the hanging pilot boots independently from the cab.
 if(m){box(dx+4,dy+30,dx+19,dy+42,B);box(dx+6,dy+31,dx+20,dy+43,K);box(dx+8,dy+40,dx+12,dy+45,B);box(dx+1,dy+29,dx+12,dy+31,B)}
 part('masks',dx,dy+m)
 if(idle&&i>=3&&i<=6||slam&&i>=3&&i<=12||walk&&i%8===3){
   const x=dx,y=dy+m
   box(x+5,y+37,x+7,y+39,K);line(x+4,y+37,x+5,y+36,T);line(x+7,y+37,x+8,y+37,C)
   box(x+14,y+38,x+17,y+38,R);line(x+15,y+39,x+17,y+39,O)
 }
 const sway=holding?[-2,-2,-1,0,0,1,1,1,0,0,0,-1,-1,-1,-2,-2][cycle]:walk?[1,1,0,-1,-2,-1,0,1,-1,-1,0,1,2,1,0,-1][i]:slam?[-0,0,0,0,0,0,-1,-2,-3,-3,-2,0,1,2,2,1,1,0,0,0][i]:hit?m:brace?[0,1,2,2,-1,-2,-1,1,4,3,1,-2,-2,0,1,0][i]:0
 for(const [u,v,c] of art.shoes){
   const d=round(sway*(v-60)/6)
   g.p(u+dx+d,v+dy-(v>63&&Math.abs(d)>1?1:0)+(u>43&&idle&&i>=5&&i<=8?-1:0),c)
 }
 if(px||py){
    for(const [x,y] of art.pilot)g.p(x+dx,y+dy,y<27?C:y<34?(x<37?K:C):K)
    box(36+dx,36+dy,47+dx,39+dy,B)
 }
 part('pilot',dx+px,dy+py)
 const faceX=dx+px,faceY=dy+py
 if(holding&&cycle===5||idle&&i===9||hit&&i<=5||brace&&i>=7&&i<=9||slam&&i===13){
   for(const u of [40,45]){
    box(faceX+u,faceY+28,faceX+u+1,faceY+29,C)
    line(faceX+u-1,faceY+29,faceX+u+1,faceY+29,B)
   }
 }
 if(hit&&i<=6||slam&&i>=5&&i<=13){
   box(faceX+40,faceY+34,faceX+44,faceY+36,B)
   line(faceX+41,faceY+34,faceX+43,faceY+34,C)
   line(faceX+41,faceY+36,faceX+43,faceY+36,O)
 }
 // Hinged wrist, telescopic connecting rods and a polished vane at its tip.
 const ux=dx+hx,uy=dy+hy
 if(!hx&&!hy)part('arm')
 else {
   line(dx+55,dy+55,ux+64,uy+44,B,7)
   line(dx+55,dy+55,ux+64,uy+44,K,5)
   line(dx+54,dy+54,ux+62,uy+43,R,2)
   line(dx+56,dy+57,ux+65,uy+45,R,2)
   line(dx+55,dy+54,ux+63,uy+43,B)
   joint(ux+64,uy+45,3)
 }
 const points=[[-17,-16],[-14,-19],[-10,-21],[-5,-23],[-1,-23],[5,-22],[10,-20],[15,-17],[19,-13]]
 const [vx,vy]=points[rake+3],rootX=ux+60,rootY=uy+23,tipX=rootX+vx,tipY=rootY+vy
 if(!rake){
   part('vane',ux,uy)
   if(slam&&i===8)line(ux+57,uy+1,ux+62,uy+22,Y)
 }
 else {
   // Different leading and trailing profiles keep the chipped edge legible.
   const w=round(-vy*.116),h=round(vx*.116)
   const guard=[[rootX-2,rootY+1],[tipX-w,tipY-h+2],[tipX-w+1,tipY-h],[tipX+w-1,tipY+h],[tipX+w,tipY+h+1],[rootX+3,rootY]]
   poly(guard,T)
   line(rootX-2,rootY,tipX-w,tipY-h+2,B)
   path([[rootX+3,rootY-1],[tipX+w,tipY+h+1],[tipX+w-1,tipY+h],[tipX,tipY]],C)
   if(slam&&i>=4&&i<=14||brace&&i>=3&&i<=10){
     line(rootX+2,rootY-1,tipX+w-1,tipY+h+1,Y)
     line(tipX+w,tipY+h+1,round((tipX+rootX)/2)+2,round((tipY+rootY)/2),W)
   }
 }
 if(!rake&&(!idle||i<=1))part('fume',ux,uy)
 else if(!brace&&(!idle||i<11||i>=14)){
   const flick=idle?[0,0,0,0,-1,-2,-3,-4,-5,-6,-7,0,0,0,2,1][i]:0
   path([[tipX+5,tipY+1+flick],[tipX+7,tipY+2+flick],[tipX+7,tipY+3+flick]],T)
   if(!idle||i<8)line(tipX+5,tipY+5+flick,tipX+6,tipY+6+flick,T)
 }
 part('hand',ux,uy)
 if(slam&&i>=3&&i<=15){
   const pipes=[1,2,3,3,4,4,4,4,4,4,3,2,1][i-3]
   for(let r=0;r<pipes;r++)line(ux+64,uy+36-r*2,ux+66,uy+36-r*2,(i>=8&&i<=12)?Y:O)
 }
 // Boiler Lock. A central cylinder drives two nested shutters against
 // their stops. The far edge and the near bevel have different depths.
 if(brace&&i<15){
   const [push,up,down,phase]=holding?[13,34,43,5+cycle]:[
     [0,0,0,0],[0,0,0,0],[3,3,3,0],[7,10,10,1],
     [11,22,25,2],[13,32,40,3],[13,34,42,4],[10,33,41,4],
     [6,30,38,3],[7,32,39,3],[11,34,41,4],[13,34,43,5],
     [10,25,28,6],[6,13,14,7],[2,3,3,0]
   ][i]
   const x=ux+68+push,y=uy+34
   const full=i>=5&&i<=11,hot=i===7||i===8
   // The pilot grabs and pushes the hand lever. Jaw sets, head ducks.
   const j=holding&&cycle>=6&&cycle<=10?1:[0,-2,-4,-5,-2,2,3,2,-2,-3,0,2,0,-1,0][i]
   if(i>0&&i<14){
     const sx=dx+36,sy=dy+38,gripX=dx+45+j,gripY=dy+39-Math.abs(j>0?0:j)
     line(dx+46,dy+45,gripX,gripY,B,3)
     line(dx+47,dy+44,gripX+1,gripY,Y)
     line(sx,sy-1,sx+2,sy+4,K,4)
     line(sx+2,sy+3,gripX,gripY,B,4)
     line(sx+2,sy+3,gripX,gripY,T,2)
     box(gripX-1,gripY-2,gripX+2,gripY+1,B)
     box(gripX-1,gripY-1,gripX+1,gripY,C)
     g.p(gripX+2,gripY+1,T)
     if(i>=4&&i<=11){
       line(faceX+39,faceY+27,faceX+42,faceY+28,K)
       line(faceX+45,faceY+28,faceX+47,faceY+27,K)
       line(faceX+41,faceY+34,faceX+44,faceY+34,B)
       if(hot)line(faceX+41,faceY+34,faceX+44,faceY+34,W)
     }
   }
   // Flyback pressure escapes from the side valves in two offset pulses.
   if(i>0&&i<=12){
     const v=dx+14,h=dy+22
     for(let k=0;k<3;k++){
       const heat=holding?[O,O,Y,Y,W,Y,Y,O][(cycle+k)%8]:phase<=1?O:hot?W:phase<4?Y:O
       line(v+k*3-3,h+1,v+k*3-3,h+1-Math.min(4,phase),heat)
     }
     line(dx+5,dy+36+m,dx+7,dy+36+m,i===7?W:Y)
     line(dx+15,dy+36+m,dx+17,dy+36+m,i===7?W:Y)
   }
   if(i>=2){
     // Brace the wrist on the thigh, then drive the two parallel pistons.
     for(const [ax,ay,bx,by] of [
       [dx+51,dy+52,ux+61,uy+43],
       [dx+54,dy+57,ux+66,uy+46],
       [ux+65,uy+29,x-5,y-6],
       [ux+65,uy+39,x-5,y+6]
     ]){
       line(ax,ay,bx,by,K,5)
       line(ax,ay,bx,by,T,3)
       line(ax,ay-1,bx,by-1,C)
       line(ax,ay+1,bx,by+1,B)
     }
     joint(dx+54,dy+54,4)
     line(ux+63,uy+30,ux+66,uy+30,Y)
     line(ux+63,uy+39,ux+66,uy+39,O)
     // Faceted bulkhead leaves: a telescoping inner piston, a pair of
     // sliding armor plates with cut corners and a chamfered ground shoe.
     for(const side of [-1,1]){
       const reach=side<0?up:Math.min(down,79-y)
       const q=(u,v)=>[x+u,y+side*v]
       const edge=(a,b,c,d,col,w=1)=>line(...q(a,b),...q(c,d),col,w)
       const panel=(v,c)=>poly(v.map(([a,b])=>q(a,b)),c)
       if(reach<4)continue
       const slope=round(reach*.23)
       edge(-7,0,-slope-7,reach-5,K,6)
       edge(-7,0,-slope-7,reach-5,T,4)
       edge(-5,0,-slope-5,reach-5,C)
       edge(-9,0,-slope-9,reach-5,R)
       for(let k=0;k<2;k++){
         const end=reach-k*Math.min(round(.43*reach),17)
         const start=Math.max(0,end-19)
         const rise=end-start
         if(rise<5)continue
         const a=round(-start*.23),b=round(-end*.23)
         panel([[a-10,start],[a+10,start],[b+9,end-1],[b+6,end+2],[b-8,end+2],[b-11,end-1]],K)
         panel([[a-9,start],[a+9,start],[b+8,end-2],[b+5,end],[b-7,end],[b-10,end-2]],B)
         panel([[a-7,start],[a+7,start],[b+6,end-3],[b+4,end-1],[b-5,end-1],[b-8,end-3]],R)
         panel([[a-5,start],[a+2,start],[b+1,end-4],[b-3,end-3],[b-6,end-5]],O)
         edge(a+5,start,b+4,end-3,Y,3)
         edge(a+7,start,b+6,end-3,hot?W:O,2)
         edge(a+8,start,b+7,end-3,hot?W:Y)
         edge(b-7,end-1,b+5,end-1,side<0?Y:O)
         edge(b-7,end,b+5,end,side<0?C:R)
         edge(a-7,start,b-7,end-3,side<0?O:B)
         if(rise>10){
           // Recessed black louvers and copper rivets.
           for(let j=0;j<3;j++){
             const v=end-4-j*3,u=round(-v*.23)
             edge(u-4,v,u+1,v,B,2)
             edge(u-4,v-1,u+1,v-1,side<0?Y:R)
           }
           for(const u of [-7,3]){g.p(...q(b+u,end-2),C);g.p(...q(b+u,end-3),B)}
         }
       }
       if(reach>=17){
         const a=-slope
         panel([[a-11,reach-1],[a-9,reach-5],[a+8,reach-5],[a+10,reach-1],[a+9,reach+2],[a-11,reach+2]],B)
         panel([[a-10,reach-1],[a-8,reach-4],[a+8,reach-4],[a+9,reach],[a-10,reach]],Y)
         for(const u of [-8,-3,2])panel([[a+u,reach],[a+u+2,reach],[a+u+4,reach-4],[a+u+2,reach-4]],B)
         edge(a-8,reach-4,a+7,reach-4,O)
         edge(a-9,reach+1,a+8,reach+1,side<0?C:R)
         if(side===1&&reach>33){
           // Flatten against the floor without letting the foot slide through.
           const floor=Math.min(81,y+reach+3)
           box(x+a-12,floor-3,x+a+11,floor,K)
           box(x+a-10,floor-3,x+a+9,floor-2,O)
           line(x+a-8,floor-3,x+a+8,floor-3,Y)
           for(const z of [-8,-1,6])box(x+a+z,floor-1,x+a+z+2,floor,B)
         }
       }
     }
     // Flywheel is visible at every stage of deployment. The three ring
     // bands step down toward a dark well containing the furnace light.
     const r=[0,0,4,7,10,11,11,11,11,11,11,11,10,7,4][i]
     if(r>=7){
       poly([[x-r-2,y-6],[x-r+1,y-r],[x+4,y-r-1],[x+r,y-7],[x+r+1,y+6],[x+5,y+r],[x-r+2,y+r],[x-r-2,y+7]],K)
       box(x-r-1,y-7,x+r,y+7,B)
       line(x+r,y-6,x+r,y+6,O,3)
       line(x+r+1,y-5,x+r+1,y+5,hot?W:Y)
     }
     for(const [d,col]of [[0,K],[1,O],[2,Y],[3,B],[4,R],[5,K]])if(r>d)g.oval(x,y,r-d,r-d,col)
     if(r>=7){
       const circle=[[0,-8],[3,-7],[6,-6],[7,-3],[8,0],[7,3],[6,6],[3,7],[0,8],[-3,7],[-6,6],[-7,3],[-8,0],[-7,-3],[-6,-6],[-3,-7]]
       for(let j=0;j<16;j+=2){
         const [u,v]=circle[(j+phase)%16]
         const u1=x+round(u*(r-2)/8),v1=y+round(v*(r-2)/8)
         const u2=x+round(u*(r-5)/8),v2=y+round(v*(r-5)/8)
         line(u1,v1,u2,v2,j%4?O:Y,1);g.p(u1,v1,v1>y?B:W)
       }
       if(r>=10){
         g.oval(x,y,5,5,K)
         // Three asymmetrical tongues of fire keep the core readable at 1×.
         poly([[x-4,y],[x-3,y-3],[x-2,y-1],[x+1,y-5],[x+1,y-2],[x+3,y-3],[x+4,y+1],[x+2,y+4],[x-2,y+4]],O)
         poly([[x-3,y+1],[x-1,y-1],[x-1,y+1],[x+2,y-2],[x+2,y+2],[x,y+4],[x-2,y+3]],Y)
         if(full){
           line(x,y+2,x+1,y,W,2)
           g.p(x+(i%2?0:1),y-4,i===8?W:Y)
         }
       }else g.oval(x,y,2,2,Y)
     }
     if(holding){
       // A banked flame curls to alternating sides of the glass, a separate
       // glow travelling through the copper louvers as each valve opens.
       const t=cycle%8,drift=[-1,0,1,2,1,1,0,-1][t],rise=[3,3,4,4,3,2,2,3][t]
       g.oval(x,y,5,5,K)
       poly([[x-4,y+1],[x-3,y-2],[x-2,y-1],[x+drift,y-rise-1],[x+1,y-2],[x+3,y-3],[x+4,y+1],[x+2,y+4],[x-2,y+4]],O)
       poly([[x-3,y+1],[x-1,y-1],[x-1,y+1],[x+drift+1,y-rise+1],[x+2,y+2],[x,y+4],[x-2,y+3]],Y)
       line(x-1,y+2,x+Math.sign(drift),y+(t<5?0:1),W,2)
       for(const side of [-1,1]){
         for(let k=0;k<3;k++){
           const h=(side<0?30:37)-3*k,u=x-round(h*.23)
           const phase=(cycle+2*k+(side<0?0:8))%16
           if(phase<6)line(u-4,y+side*h,u+1,y+side*h,[R,O,Y,W,Y,O][phase])
         }
       }
     }
     if(full){
       const t=i-5
       line(x-3,y-10,x+3,y-10,t<=3?W:Y)
       if(t>=1&&t<=4)line(x+4,y-17,x+7,y-6,t===2?W:Y)
     }
   }
   // Locking heel and dirt kicked backward by the load on the return spring.
   if(i>=3&&i<=12){
     const k=[2,5,8,8,8,11,11,9,7,3][i-3]
     const a=rx+15,b=79+ry
     poly([[a+2,b-7],[a+4,b-4],[a-k+2,b+2],[a-k-3,b+2],[a-k,b-1]],B)
     line(a,b-5,a-k,b,O,2);line(a,b-6,a-k,b-1,Y)
     joint(a,b-5,3)
   }
   if(i>=1&&i<=8)steam(13,11,i-1,1)
   if(i>=4&&i<=10)steam(2,27,i-4,1,-1)
   if(holding){
     // Offset the exhaust clocks so a new puff forms before the first clears.
     steam(13,14,cycle%8)
     steam(19,14,(cycle+3)%16,1,1)
     steam(3,35,(cycle+11)%16)
   }
   if(!holding&&i>=7&&i<=14){
     const h=i-7
     steam(7,15,h,2,-1)
     steam(22,17,h-1,1,1)
     // Relief nozzle below the gauge throws a short jet straight back,
     // then breaks into three drifting curls as the valve clicks shut.
     if(h<4){
       const ex=dx+1,ey=dy+39+m,reach=[4,14,17,10][h]
       box(ex-2,ey-1,ex+1,ey+3,B)
       line(ex-2,ey,ex-2,ey+2,O)
       poly([[ex-3,ey],[ex-3-reach,ey-3],[ex-1-reach,ey],[ex-4-reach,ey+3],[ex-6,ey+2]],T)
       line(ex-3,ey,ex-1-reach,ey-1,C,2)
       if(h<3)line(ex-3,ey+1,ex-2-round(reach*.66),ey,W)
     }
     if(h>=1&&h<=6){
       const ex=[0,-20,-25,-28,-30,-32,-33][h],ey=[0,47,45,42,38,34,30][h]
       const r=[0,3,5,5,4,3,1][h]
       g.oval(ex,ey,r,r,T)
       g.oval(ex+3,ey+1,r,r-1,T)
       g.oval(ex,ey-1,r,r-1,C)
       g.oval(ex+round(r*.7),ey+1,r-1,Math.max(0,r-2),C)
       if(h<4){
         line(ex-r+1,ey-2,ex-1,ey-r+1,W,2)
         line(ex-1,ey+2,ex+1,ey+1,T)
       }else{
         line(ex+2,ey+3,ex+4,ey+2,T)
         g.p(ex-4,ey+3,C)
       }
     }
     steam(-12,46,h-2,1,-1)
     if(h<5){
       const u=rx+8-h*5
       line(u,81,u+4+h*2,81,h<2?Y:T)
       line(u-2,79-h,u+4,80-h,h<2?O:B)
       g.p(u-5,79-h*2,h<3?C:T)
     }
   }
   if(i===5||i===6){
     const z=i-5
     line(88+z*4,81,98+z*4,80,Y);line(91+z*4,79,96+z*4,75-z*3,O)
   }
   // A sharp contact, reflected shards and an expanding crown of sparks.
   if(!holding&&i>=7&&i<=13){
     const t=i-7,u=99,v=39
     if(t===0){
       poly([[u-2,v-4],[u-10,v-18],[u+1,v-8],[u+7,v-20],[u+6,v-7],[u+15,v-10],[u+9,v-1],[u+17,v+2],[u+7,v+4],[u+14,v+15],[u+2,v+7],[u-4,v+17],[u-5,v+6],[u-14,v+8],[u-7,v]],O)
       poly([[u-1,v-3],[u-5,v-13],[u+2,v-5],[u+9,v-12],[u+6,v-4],[u+16,v-3],[u+5,v+2],[u+10,v+10],[u+2,v+4],[u-3,v+13],[u-3,v+4],[u-12,v],[u-4,v-1]],Y)
       poly([[u-8,v-2],[u-1,v-2],[u+4,v-11],[u+3,v-2],[u+13,v-1],[u+4,v+2],[u+6,v+7],[u,v+3],[u-6,v+7],[u-3,v+1]],W)
     }
     if(t===1||t===2){
       for(let s of [-1,1]){
         const X=86+t*2
         path([[X,v+s*5],[X+3,v+s*13],[X-2,v+s*20],[X-8,v+s*26]],t===1?W:Y)
         line(X+5,v+s*5,X+8,v+s*12,Y,2)
       }
     }
     for(const [vx,vy,len]of [[-4,-7,4],[-1,-8,6],[3,-6,5],[6,-4,5],[7,1,3],[4,5,3],[2,6,4],[-2,7,5],[-4,5,2]]){
       const ax=u+vx*(t+1),ay=v+vy*(t+1)+round(t*t*.5)
       if(ax>115||ay>79||ay<0)continue
       const d=t>=4?1:len,w=t<=1&&len>3?2:1
       const ex=ax+round(vx*d/7),ey=ay+round(vy*d/7)
       if(ex>116||ey>81)continue
       line(ax,ay,ex,ey,t<2?Y:t<4?O:R,w)
       if(t<=4)g.p(ex,ey,t<2?W:Y)
     }
   }
 }
 // Exhaust and debris are broken into intentionally offset beats.
 if(idle){
   steam(13,11,i-2)
   steam(11,11,i-6)
 }
 if(walk){
   steam(dx+13,dy+11,(i+6)%8,1)
   const n=i%8
   if(n<5){
     const x=(i<8?64:24)-n*4
     line(x-3,81,x-1+n,81,T)
     if(n>=1){line(x-3,80-n,x-1,80-n,T);g.p(x-6,79-n,B)}
   }
 }
 if(slam&&i<19){
   // Copper boot catches the furnace light as the valve opens.
   if(i>=6&&i<14){
     const X=fx+53,Y0=fy+78,hot=i>=10&&i<=12
     line(X+2,Y0+1,X+19,Y0+1,hot?Y:O)
     line(X+7,Y0+2,X+15,Y0+2,hot?W:Y)
     if(i>=8&&i<=11){
       for(const u of [4,11,17]){
         const reach=(i===8?4:i===9?7:i===10?5:2)-(u===11?0:1)
         poly([[X+u-2,Y0+3],[X+u+1,Y0+3],[X+u,Y0+3+reach]],O)
         line(X+u,Y0+3,X+u,Y0+1+reach,Y)
       }
     }
   }
   steam(7,15,i-3,2)
   steam(0,34,i-4,1)
   steam(21,14,i-12,2,1)
   steam(12,17,i-13,1)
   if(i>=6&&i<=10){
     const z=i-6
     for(let r=0;r<3;r++)line(11+9*r-2*z,82-z,8+9*r-3*z,81-z-2*r,T)
   }
   if(i===10||i===11){
     const z=i-10
     for(let k=0;k<3;k++)line(76+z*3+k*4,39-z*4+k*6,80+z*3+k*4,51+k*7,k===0?O:Y)
   }
   if(i>=12&&i<19){
     const j=i-12,x=77,y=81
     const radius=[15,25,30,33,35,37,38][j]
     for(let dir of [-1,1]){
       const tip=x+radius*dir,L=[16,19,13,8,5,3,1][j]
       if(j<=2)poly([[x+dir*3,y],[tip-6*dir,y-L],[tip-5*dir,y-4],[tip+dir,y-5],[tip-4*dir,y]],O)
       if(j<=3)poly([[tip-dir*18,y],[tip-7*dir,y-L+3],[tip-7*dir,y-2],[tip,y-3],[tip-5*dir,y]],Y)
       if(j<=1)poly([[x+dir*3,y],[tip-8*dir,y-L+5],[tip-11*dir,y-1],[tip-4*dir,y]],W)
       if(j<3){
         const z=tip+(j===0?6:4)*dir
         line(z,y-L-2,z+2*dir,y-L-5,Y,2)
         g.p(z-dir,y-L-1,W)
       }
       if(j>=2){
         line(tip-8*dir,y,tip,y-1,j<4?Y:T)
         line(tip-8*dir,y-2,tip-4*dir,y-L,j<4?O:B)
       }
     }
     for(const [u,v,l] of [[4,7,3],[2,8,3],[6,4,2],[-5,5,3],[-3,7,1],[-9,3,3],[-6,5,2]]){
       const X=x+u*(j+1),H=y-v*(j+1)+Math.floor(.8*j*j)
       if(H<y&&X<118&&H>48){
         if(j<3)line(X,H,X-Math.sign(u)*l,H+l,j===0?W:Y,2)
         else {g.p(X,H,j===3?Y:O);g.p(X+1,H+1,B)}
       }
     }
     if(j<4){
       line(x-12-j*9,y+1,x+14+j*8,y+1,j<2?W:Y)
       line(x-16-j*9,y+2,x+9+j*9,y+2,j<2?O:R)
     }
     steam(90,81,j-1,1,1)
     steam(65,81,j-2,1)
   }
 }
 if(hit){
   const n=i,x=55,y=33
   if(n>=0&&n<5){
     for(const [u,v] of [[6,0],[4,4],[2,-6],[-4,-4],[5,-3],[-2,5],[-5,1]]){
       const X=x+u*(n+1),V=y+v*(n+1)+n*n
       if(n<2)line(x+u*n,y+v*n,X,V,n?Y:W,n?2:3)
       else if(n<4)line(X,V,X-Math.sign(u),V-1,n===2?C:O)
       else if(u>0)g.p(X,V,Y)
     }
     if(n===0)poly([[x-4,y-9],[x,y-2],[x+11,y-7],[x+4,y],[x+7,y+6],[x,y+3],[x-7,y+9],[x-3,y+2],[x-8,y-2],[x-3,y-2]],W)
   }
   if(i<9){
     steam(1,11,i-1)
     steam(-5,33,i-2)
     if(i>=4&&i<=7)line(8-(i-4)*3,81,15-(i-4)*3,81,T)
   }
 }
}
