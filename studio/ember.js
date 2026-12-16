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
const defend=[
 [0,1, 0,0, 0,0, 1,-1,-1, 0,0,0],
 [-1,2, -2,-2, 0,0, 2,-2,-1, 0,1,-1],
 [-2,4, -5,0, 2,-1, 4,-2,0, -1,1,-1],
 [-2,5, -5,0, 4,0, 6,0,1, -1,2,0],
 [-2,5, -5,0, 4,0, 7,1,2, -1,2,1],
 [-2,5, -5,0, 4,0, 7,2,2, -1,2,1],
 [-4,6, -5,0, 4,0, 5,3,2, -1,2,0],
 [-5,7, -5,0, 4,0, 5,3,1, -1,2,-1],
 [-4,6, -5,0, 4,0, 6,2,1, -1,2,1],
 [-3,5, -5,0, 4,0, 7,1,2, -1,2,1],
 [-2,4, -5,0, 3,-1, 5,0,1, 0,1,1],
 [-1,2, -3,-2, 1,0, 3,-1,0, 0,1,1],
 [0,0, -1,-1, 0,0, 1,-1,0, 0,1,0],
 idle[0]
]
const poses={idle,walk,attack,hurt,defend}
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
 const walk=a==='walk',idle=a==='idle',hit=a==='hurt',brace=a==='defend',slam=a==='attack'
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
 if(!walk&&!slam&&!hit&&!brace||poses[a][i]===poses.idle[0])part('hose')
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
 const sway=walk?[1,1,0,-1,-2,-1,0,1,-1,-1,0,1,2,1,0,-1][i]:slam?[-0,0,0,0,0,0,-1,-2,-3,-3,-2,0,1,2,2,1,1,0,0,0][i]:hit?m:0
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
 if(idle&&i===9||hit&&i<=5||brace&&i>=5&&i<=8||slam&&i===13){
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
 // Retractable guard unfolds in four brass panels. Narrow polished edges
 // catch the light in succession, then absorb and return a small impact.
 if(brace&&i>=2&&i<=11){
   const reach=[0,0,2,7,14,20,22,22,21,18,11,4,0,0][i]
   const x=ux+69,y=uy+32
   for(let sign of [-1,1]){
     const d=sign*reach,t=y+d
     poly([[x-2,y],[x+7,y],[x+5,y+round(.55*d)],[x-1,t],[x-5,t-sign],[x-2,y+round(.35*d)]],B)
     poly([[x,y],[x+5,y],[x+4,y+round(.55*d)],[x-1,t-sign],[x-3,t-2*sign],[x,y+round(.35*d)]],R)
     line(x+6,y,x+5,y+round(.55*d),O,2)
     line(x+5,y+round(.55*d),x-1,t,Y,2)
     line(x+4,y+round(.55*d),x-2,t,O)
     if(reach>7){
       line(x,y+round(.47*d),x+5,y+round(.52*d),B)
       line(x,y+round(.47*d)+sign,x+4,y+round(.52*d)+sign,Y)
       g.p(x+1,y+round(.3*d),C)
     }
     if(i===6||i===7)line(x+7,y,x+6,y+round(.55*d),W)
   }
   g.oval(x+2,y,5,5,B);g.oval(x+2,y,4,4,Y);g.oval(x+2,y,3,3,O)
   path([[x,y],[x+2,y-2],[x+4,y],[x+2,y+2],[x,y]],i===6?W:C)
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
 if(hit||brace){
   const n=hit?i:i-6,x=hit?55:77,y=hit?33:39
   if(n>=0&&n<5){
     for(const [u,v] of [[6,0],[4,4],[2,-6],[-4,-4],[5,-3],[-2,5],[-5,1]]){
       const X=x+u*(n+1),V=y+v*(n+1)+n*n
       if(n<2)line(x+u*n,y+v*n,X,V,n?Y:W,n?2:3)
       else if(n<4)line(X,V,X-Math.sign(u),V-1,n===2?C:O)
       else if(u>0)g.p(X,V,Y)
     }
     if(n===0)poly([[x-4,y-9],[x,y-2],[x+11,y-7],[x+4,y],[x+7,y+6],[x,y+3],[x-7,y+9],[x-3,y+2],[x-8,y-2],[x-3,y-2]],W)
   }
   if(hit&&i<9){
     steam(1,11,i-1)
     steam(-5,33,i-2)
     if(i>=4&&i<=7)line(8-(i-4)*3,81,15-(i-4)*3,81,T)
   }
 }
}
