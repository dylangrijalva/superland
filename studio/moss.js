// The orchard keeper and its two curious passengers. Coordinates in the 84 x 66 cel.
// Keys are posed independently: chassis, near elbow, claw, far knuckle, finger lift,
// pilot lean, cap lift. Distances are offsets from the rest drawing.
const tracks={
idle:[
 [0,0,0,0,0,0,0,0,0,0,0],
 [0,0,0,0,0,1,0,0,0,0,0],
 [0,0,0,1,0,1,0,0,-1,0,0],
 [0,-1,0,0,0,1,0,-1,-1,0,0],
 [0,-1,0,0,1,0,0,-2,-1,0,-1],
 [0,-1,0,-1,1,0,0,-2,-2,0,-1],
 [0,-2,0,-1,1,-1,1,-3,-2,0,-1],
 [0,-2,1,-2,2,-2,1,-4,-2,-1,-1],
 [0,-2,1,-2,2,-2,1,-4,-2,-1,0],
 [0,-2,1,-2,2,-3,1,-3,-1,-1,0],
 [0,-1,1,-2,2,-3,1,-2,0,0,0],
 [0,-1,0,-1,2,-2,1,-1,0,0,0],
 [0,0,0,-1,1,-1,0,0,1,0,0],
 [0,0,0,0,1,0,0,1,1,0,0],
 [0,0,0,0,0,0,0,1,0,0,0],
 [0,0,0,0,0,0,0,0,0,0,0]],
walk:[
 [1,1,-2,1,-5,0,4,0,0,1,0],
 [2,3,-2,2,-6,1,4,1,-1,1,1],
 [2,2,-1,3,-4,3,4,1,-1,1,1],
 [1,0,0,2,-2,3,3,0,-1,0,0],
 [0,-2,0,0,0,1,1,-1,0,0,0],
 [-1,-3,1,-2,3,-1,-2,-1,0,-1,-1],
 [-1,-2,2,-3,6,-3,-4,0,1,-1,-1],
 [0,0,4,-2,8,-4,-5,1,1,0,0],
 [1,1,5,0,9,-3,-4,3,1,1,0],
 [2,3,6,2,10,-1,-3,5,1,1,1],
 [2,2,6,3,9,1,-2,6,1,1,1],
 [1,0,4,2,7,2,-1,5,1,0,0],
 [0,-2,2,0,5,1,0,2,0,0,0],
 [-1,-3,0,-2,2,-1,1,-1,0,-1,-1],
 [-1,-2,-1,-3,-1,-2,2,-2,0,-1,-1],
 [0,0,-2,-1,-4,-2,3,-1,0,0,0]],
attack:[
 [0,1,0,0,0,0,-1,1,1,0,0],
 [-1,2,-1,1,1,2,-3,2,2,0,1],
 [-2,4,-2,3,1,4,-5,4,2,-1,1],
 [-4,5,-4,4,0,6,-8,3,1,-1,1],
 [-5,4,-5,5,-1,7,-9,0,-1,-1,0],
 [-5,2,-6,4,-3,6,-9,-4,-3,-1,-1],
 [-4,-1,-6,1,-5,4,-6,-7,-3,0,-1],
 [1,-3,-3,-3,-6,-1,5,-8,-1,1,-1],
 [6,-2,0,-4,-5,-5,14,-5,1,1,-2],
 [8,0,2,-2,-4,-5,18,-2,2,2,-1],
 [8,1,3,-1,-3,-4,17,-1,2,2,0],
 [7,1,3,0,-1,-2,15,0,1,1,1],
 [5,1,3,1,1,0,12,1,1,1,1],
 [4,2,4,2,3,2,8,3,2,1,0],
 [2,3,4,3,5,4,5,5,2,0,0],
 [0,3,3,4,6,5,2,5,2,0,1],
 [-1,2,2,3,5,4,-1,3,1,0,1],
 [-1,0,1,1,3,2,-1,1,1,0,0],
 [0,0,0,0,1,1,0,0,0,0,0],
 [0,0,0,0,0,0,0,0,0,0,0]],
hurt:[
 [-3,-2,-4,-1,-5,0,-1,-4,-1,-1,-2],
 [-7,-4,-8,-4,-11,-2,-5,-8,-2,-3,-5],
 [-10,-3,-11,-6,-15,-6,-10,-9,-3,-4,-7],
 [-9,0,-12,-4,-17,-7,-12,-7,-3,-3,-6],
 [-7,4,-10,1,-15,-4,-10,-2,-1,-2,-4],
 [-4,6,-6,5,-10,2,-7,4,2,-1,-1],
 [-2,5,-3,6,-6,6,-4,7,3,0,2],
 [0,2,-1,4,-2,5,-1,5,2,0,1],
 [0,0,0,1,0,2,0,2,1,0,0],
 [0,0,0,0,0,0,0,0,0,0,0]],
defend:[
 [0,-1,0,-1,0,-1,0,-1,-1,0,-1],
 [1,-2,2,-2,3,-4,3,-3,-2,0,-1],
 [2,0,5,-2,9,-6,7,-1,-1,-1,-1],
 [3,3,9,1,16,-4,12,2,1,-2,0],
 [3,5,11,3,20,-1,15,5,2,-3,1],
 [2,6,12,5,23,2,16,6,3,-3,2],
 [1,6,11,5,23,3,14,7,3,-3,2],
 [1,6,11,5,22,3,14,7,3,-3,2],
 [1,5,10,4,21,2,13,6,3,-2,1],
 [1,4,8,3,18,1,10,5,2,-1,1],
 [0,2,5,1,12,-1,6,3,1,-1,0],
 [0,0,2,-1,6,-2,2,1,0,0,-1],
 [0,-1,0,-1,2,-1,0,0,-1,0,0],
 [0,0,0,0,0,0,0,0,0,0,0]]
}
const K='#181c20',P='#513554',B='#406870',G='#7aba70',M='#73883c',L='#e2f35c',W='#fff8ec',A='#f7977a'
const colors={p:P,b:B,g:G,m:M,l:L,w:W,a:A}
// Keep all source pixels assigned to one physical part, including hanging strings.
function split(x,y){
 if(y<7) return 'flutter'
 if(y<13&&x>=60) return 'wisp'
 if(y<=34){
  if(x>=55&&y<25&&x>=[61,59,58,57,56,55,55,55,55,55,55,55][y-13])return y<=15?'index':'far'
  if(y>=28&&x>=56) return 'frond'
  if(y>=23&&x<=9 || y>=33&&x<10) return y<33?'elbow':'wrist'
  if(y>=28&&x>=14&&x<=17)return 'moss'
  if(y<=15&&x>=38) return 'drum'
  return 'body'
 }
 if(x<=12&&y<=48) return y>=41?'claw':'palm'
 if(x===15&&y<=39) return 'moss'
 if(y>=45&&x>=70||y>=49&&x>=65||y>=54&&x>=62&&y<=60||y>=62&&x>64)return 'bike'
 if(y>=58&&x>=33&&x<=44)return 'case'
 if(x>=47||x===46&&y>=52){
  if(y<44&&x>=49)return 'cap'
  if(y<53)return 'face'
  if(y<59)return 'vest'
  return x>53?'toe':'heel'
 }
 if(y<37&&x>=23&&x<43) return 'body'
 if(y===40&&x>=29&&x<=37) return 'hip'
 if(x<=32) return y<43?'thigh':y<58?'knee':'foot'
 return y<43?'shaft':y<58?'shin':'boot'
}
function componentMap(g){
 let parts={}
 for(let y=0;y<g.h;y++)for(let x=0;x<g.w;x++){
  const c=g.src(x,y)
  if(c)(parts[split(x,y)]??=[]).push([x,y,c])
 }
 return parts
}
// Left and right steps are offset half a stride. Toe rolls just before lift-off.
const step=[[8,0,8,0],[6,0,7,0],[4,0,6,0],[2,0,3,0],[0,0,0,0],[-2,0,-2,0],[-4,0,-4,0],[-6,0,-5,0],[-8,0,-5,0],[-9,-1,-5,-1],[-9,-3,-4,-3],[-7,-6,0,-6],[-3,-8,4,-8],[3,-8,8,-8],[8,-6,10,-6],[10,-3,10,-3]]
const wing=[
 ['wwapwaa','www aaa',' wwwww',' wwwwww','awwbwbw','  wwaa'],
 ['  wa a',' wwwaa',' wwwwa','  wwww','  abwb','   aw'],
 ['   aw','   ww','  aww','  www','   bw','   a'],
 ['       ','  a  a','  wwww',' wwwww',' awbwbw','  wwaa'],
 ['       ','       ',' a    a','wwwwwww',' awbwbw','  wwaa']
]
const swirls=[[0,0,0],[1,-1,1],[2,-2,2],[3,-2,3],[4,-1,4],[5,-1,1],[6,-2,2],[6,-3,3],[5,-4,0],[3,-4,1],[1,-3,2],[-1,-2,3],[-3,-1,4],[-3,0,1],[-2,-1,2],[-1,-1,1]]
module.exports=function(g,a,i){
 const [tx,ty,ex,ey,hx,hy,fx,fy,finger,lean,hat]=tracks[a][i]
 const idle=a==='idle',walk=a==='walk',attack=a==='attack',hurt=a==='hurt',guard=a==='defend'
 if(idle&&!i||attack&&i===19||hurt&&i===9||guard&&i===13){g.part(0,0,g.w-1,g.h-1);return}
 const p=(x,y,c)=>g.p(Math.round(x),Math.round(y),c)
 const l=(x,y,u,v,c,w=1)=>g.line(Math.round(x),Math.round(y),Math.round(u),Math.round(v),c,w)
 const f=(pts,c)=>g.poly(pts.map(([x,y])=>[Math.round(x),Math.round(y)]),c)
 function stamp(x,y,pattern,mirror=false){
  pattern.forEach((row,j)=>{for(let k=0;k<row.length;k++)if(colors[row[k]])p(x+(mirror?-k:k),y+j,colors[row[k]])})
 }
 const tiles=componentMap(g)
 const draw=(name,x=0,y=0,fn)=>{for(const [u,v,c]of tiles[name]||[])p(u+x,v+y,fn?.(u,v,c)||c)}
 const dot=(x,y,n=1,c=L)=>{l(x-n,y,x+n,y,c);l(x,y-n,x,y+n,c);p(x,y,W)}
 const leaf=(x,y,n,dir=1)=>{
  if(n<1)return
  if(n===1){stamp(x,y,[' gl','gb'],dir<0);return}
  if(n===2){stamp(x,y,['  ll',' ggg','ggb','b'],dir<0);return}
  stamp(x,y,['  glll',' gggl','gggbb','ggbb','b'],dir<0)
 }
 function piston(x,y,u,v,w){
  l(x,y,u,v,P,w);l(x,y-1,u,v-1,B,Math.max(1,w-2))
  if(w>4)l(x,y-2,u,v-2,G,1)
 }
 // The roots of the automaton cling to its hydraulic legs.
 let [lx,ly,kx,ky]=walk?step[i]:[0,0,Math.round(tx*.45),Math.round(ty*.46)]
 let [rx,ry,qx,qy]=walk?step[(i+8)%16]:[0,0,Math.round(tx*.52),Math.round(ty*.51)]
 if(walk){
  // The hidden leg tracks just inside the courier, with a shorter reach.
  rx=Math.round(rx*.72)-3
  qx=Math.round(qx*.7)-2
 }
 if(guard){kx+=Math.round(hx*.13);qx-=Math.round(hx*.1)}
 if(hurt){lx=[0,-1,-3,-4,-4,-4,-3,-1,0,0][i];ly=[0,-1,-2,0,0,0,0,0,0,0][i]}
 if(attack){rx=[0,0,0,-1,-1,-1,-1,3,6,8,8,8,8,7,5,3,2,1,0,0][i];ry=[0,0,0,0,0,0,-1,-4,-3,0,0,0,0,-2,-3,-2,-1,0,0,0][i]}
 const hx1=Math.round((kx+tx)/2),hy1=Math.round((ky+ty)/2),hx2=Math.round((qx+tx)/2),hy2=Math.round((qy+ty)/2)
 // Preserve the dark ribbing seen through the shell as the hips swing.
 if(ty||tx||walk||ky||qy){
  f([[24+tx,34+ty],[44+tx,33+ty],[40+hx2,40+hy2],[37+tx,40+ty],[29+tx,40+ty],[23+hx1,41+hy1]],K)
  l(26+hx1,39+hy1,39+hx2,39+hy2,K,3)
  l(26+tx,38+ty,39+tx,38+ty,K,3)
  l(27+hx1,40+hy1,38+hx2,40+hy2,P)
 }
 if(ky!==ly||kx!==lx){
  f([[13+kx,55+ky],[28+kx,55+ky],[27+lx,60+ly],[14+lx,61+ly]],B)
  f([[19+kx,56+ky],[28+kx,56+ky],[27+lx,59+ly],[21+lx,60+ly]],M)
 }
 if(ky!==hy1||kx!==hx1)piston(23+hx1,41+hy1,22+kx,48+ky,5)
 if(qy!==hy2||qx!==hx2)piston(41+hx2,41+hy2,42+qx,48+qy,4)
 if(qy!==ry||qx!==rx){
  f([[35+qx,54+qy],[43+qx,54+qy],[42+rx,60+ry],[35+rx,60+ry]],K)
 }
 if(walk||Math.abs(tx)>1||ty>1){
  piston(41+tx,35+ty,42+qx,49+qy,4)
  piston(42+qx,49+qy,38+rx,60+ry,5)
  piston(26+tx,35+ty,21+kx,50+ky,4)
  piston(22+kx,50+ky,23+lx,61+ly,6)
  l(25+tx,35+ty,20+kx,49+ky,M,2)
  if(walk){
   // Rear sole and cuff, hidden behind the picnic case in the source drawing.
   const x=rx+32,y=ry+57
   f([[x+2,y],[x+12,y],[x+15,y+5],[x+17,y+6],[x+17,y+8],[x+1,y+8],[x,y+6]],P)
   f([[x+3,y],[x+11,y+1],[x+13,y+5],[x+2,y+5]],B)
   stamp(x+3,y+3,['  mmlmm',' mmlgmmg','mmggmbbbb','mmbbb'])
  }
 }
 draw('boot',rx,ry);draw('shin',qx,qy);draw('shaft',hx2,hy2)
 if(walk){
  const legX=rx+35,legY=ry+56
  stamp(legX,legY,[' bbpppbbbp',' bgbbbbbbbb','ppmmmgggggb','bmmllmmggggb','bmmmmmmmbbbggbp','bpbbbbbbbbbbbbb',' ppppppppppppppp'])
 }
 if(!walk)draw('hip',tx,ty);draw('thigh',hx1,hy1)
 if(walk&&ly<0){
  // A strip of hanging ivy is fixed to the rear of the tread, not the airborne toe.
  const x=16+lx,y=57+ly
  l(x,y,x-3,y+6,B,2);leaf(x-3,y+4,1,-1)
 }
 if(walk){
  for(const [x,y,c] of tiles.foot){
   if(x<10&&ly<0){if(ly>-5)p(x+lx-1,65+Math.round(ly*.4),c);continue}
   p(x+lx,y+ly,c)
  }
 }else draw('foot',lx,ly)
 draw('knee',kx,ky)
 // Trace the motion with small clods, shed leaves and pollen only on contacts.
 function dust(x,t){
  if(t<0||t>4)return
  const k=[1,3,5,7,8][t]
  if(t<3)stamp(x-k,63-t,[' bbg','bbppp'])
  p(x-k-2,62-t,B);p(x-2*k,64-t,M)
  if(t>0&&t<4)leaf(x-2*k-2,60-t,1,-1)
 }
 if(walk)dust(i<8?20:41,i%8)
 if(attack)dust(32,i-9)
 if(hurt)dust(10,i-3)
 // Far canopy, pointing gauntlet and its trailing moss.
 if(fx!==tx||fy!==ty){
  piston(49+tx,23+ty,60+fx,21+fy,7)
  l(50+tx,21+ty,58+fx,19+fy,L)
 }
 if(attack&&i>=3&&i<=7)l(38+tx,15+ty,52+tx,15+ty,P)
 draw('drum',tx,ty+(attack&&i>=3&&i<=7?-1:0))
 if(fx!==tx||fy!==ty)l(48+tx,21+ty,54+tx,22+ty,G,3)
 draw('body',tx,ty,(x,y,c)=>{
  if(attack&&i>=2&&i<=11&&x>16&&x<=46&&y<33&&c===M&&x<i*6)return L
  if(hurt&&i===1&&c===G&&x>35&&y>18)return L
 })
 const swing=Math.sign(hx-ex)
 draw('moss',tx+swing,ty)
 draw('frond',tx+Math.sign(fx-tx),ty)
 if(finger){
  f([[59+fx,19+fy],[60+fx,14+fy+finger],[64+fx,14+fy+finger],[63+fx,18+fy]],B)
  l(58+fx,18+fy,61+fx,14+fy+finger,G,2)
 }
 draw('far',fx,fy)
 draw('index',fx,fy+finger)
 // Near articulated arm: rolling elbow, sliding forearm, grasping fingertips.
 const flex=guard&&i>=2&&i<=10||attack&&i>=3&&i<=10||idle&&i>=6&&i<=10
 if(ex!==tx||ey!==ty)piston(6+tx,19+ty,5+ex,27+ey,6)
 if(hx!==ex||hy!==ey){
  piston(5+ex,29+ey,6+hx,38+hy,6)
  l(3+ex,30+ey,4+hx,38+hy,M,1)
 }
 draw('elbow',ex,ey);draw('wrist',Math.round((ex+hx)/2),Math.round((ey+hy)/2))
 draw('palm',hx,hy)
 if(flex){
  stamp(hx,hy+40,['bggggbbbpppgb','bggbbbbbpbggg','bgbgggbpbbggg','pbgggbbpbggmb','pbbgbbpppgbbp',' pbbbbbbbppp','   pppppp'])
 }else draw('claw',hx,hy)
 // The courier and his bike sit on a different motion track from the giant.
 const bh=walk?[0,1,1,0,-1,-2,-1,0][i%8]:guard?Math.round(ty*.38):hurt?Math.round(ty*.25):attack?Math.round(ty*.25):idle&&i>4&&i<10?-1:0
 const caseX=walk?[1,0,-1,-2,-2,-1,0,1,2,2,1,0,-1,-1,0,1][i]:hurt?Math.round(tx*.36):0
 const caseY=walk?bh-4:hurt?[0,-2,-4,-5,-4,-2,0,0,0,0][i]:0
 const pedal=walk?[[-1,0],[-2,0],[-2,0],[-1,-1],[0,-2],[2,-3],[3,-2],[2,-1],[1,0],[0,0],[-1,0],[-1,0],[-1,0],[-1,0],[-1,0],[-1,0]]:null
 draw('bike')
 if(walk){
  const [u,v]=[[0,-3],[2,-2],[3,0],[2,2],[0,3],[-2,2],[-3,0],[-2,-2]][i%8]
  for(const [x,y]of [[78,60],[67,60]]){
   p(x+u,y+v,B);p(x-u,y-v,B)
   p(x+v,y-u,G)
  }
  l(70,60,70+u,60+v,B);l(69+u,60+v,71+u,60+v,L)
  // Towing strap and two little boot steps.
  piston(59+lean,55+bh,67,51,3)
  stamp(64,50,['aaa','wwa','bb'])
  const [b1,c1]=pedal[i],[b2,c2]=pedal[(i+8)%16]
  l(55,56+bh,60+b1,62+c1,B,4)
  l(54,56+bh,53+b2,62+c2,G,4)
  draw('toe',b1,c1);draw('heel',b2,c2)
  l(45+caseX,58+caseY,50,54+bh,B,3)
  stamp(44+caseX,56+caseY,['pbbbp','b   b','b   b'])
 }else { draw('toe');draw('heel') }
 draw('case',caseX,caseY)
 if(walk||bh||lean){
  f([[48+lean,48+bh],[58+lean,49+bh],[58,58+bh],[57,62],[50,61],[49,56+bh]],P)
  l(51+lean,51+bh,51,57+bh,G,3)
 }
 draw('vest',Math.round(lean/2),bh)
 if(bh<0||Math.abs(lean)>1){
  l(51,57+bh,51,60,P,3);l(57,57+bh,57,59,B,2)
 }
 draw('face',lean,bh)
 if(hat>0)l(53+lean,44+bh,61+lean,44+bh,K)
 if(hat<0){
  l(52+lean,44+bh,60+lean,44+bh,P,2)
  l(53+lean,43+bh,59+lean,43+bh,B)
 }
 draw('cap',lean+Math.min(0,Math.round(hat*.5)),bh+hat)
 if(idle&&i>=6&&i<=10){
  // Push the glasses back up with a gloved hand.
  const v=[-1,-3,-4,-3,-1][i-6]
  l(51,55+bh,53,54+bh+v,P,3);l(52,55+bh,53,54+bh+v,G,2)
  stamp(52,53+bh+v,[' ww','www','aaa'])
 }
 if(idle&&i>=2&&i<=4)dot(54+2*(i-2),49+bh,1,W)
 if(hurt&&i>=1&&i<=6||idle&&i===11||walk&&i===7){
  l(52+lean,49+bh,55+lean,49+bh,P);l(58+lean,49+bh,60+lean,49+bh,P)
 }
 if(guard&&i>=3&&i<=10){
  l(50,55+bh,54+lean,48+bh,P,5);l(50,55+bh,54+lean,48+bh,G,3)
  stamp(52+lean,47+bh,[' www','wwwwa','aaww',' bb'])
 }
 // Two butterflies. The small one has been perching on the robot's fingertip.
 let [bx,by,flap]=swirls[i%16]
 let handX=fx,handY=fy+finger
 let fly=walk?1+Math.min(i%8,8-i%8):idle?0:attack?Math.min(i,19-i):hurt?Math.min(i+2,9-i):Math.min(i,13-i)
 if(hurt)fly*=2
 if(!idle&&!walk){
  bx+=fly;by-=Math.round(fly*1.2)
  if(i>14||hurt&&i>=6||guard&&i>=10){bx=Math.round(fly*.6);by=-fly}
 }
 if(idle){
  bx-=[0,0,1,2,3,4,5,5,5,4,3,2,1,0,0,0][i]
  by-=[0,0,1,2,2,3,3,4,4,3,2,1,0,0,0,0][i]
 }
 if(!flap)draw('flutter',bx,by)
 else stamp(57+bx,by,wing[flap])
 if(fly>0){
  handX=Math.round(fly*2.05)+(walk?Math.round(fx*.5):0)
  handY=-Math.round(fly*1.7)+(walk?Math.round(fy*.5):0)
 }
 if([1,2,5,6,9,10,13,14,17,18].includes(i)){
  stamp(66+handX,7+handY,i%2?['  aw','  wbw','  wwa','  waa','   a']:['  ww',' abwbw','  aaww','  wwwa','   wa'])
 }else draw('wisp',handX,handY)
 // Snap-vine. A chilled bud swells, then opens into a pinwheel flower on impact.
 if(attack){
  const x=69+fx,y=13+fy+finger
  if(i>=1&&i<=7){
   for(let j=0;j<3;j++){
    const d=8-i
    const [u,v]=[[x+2*d,y-d],[x-d,y-2*d],[x+d,y+2*d]][j]
    if(d<5)dot(u,v,1);else p(u,v,L)
   }
   if(i>=3)leaf(x,y-2,Math.min(3,i-2))
   if(i>=5)stamp(x-1,y-4,['  ll',' lwll','llglg',' ggmb','  bb'])
  }
  const reach=[0,0,0,0,0,0,0,9,16,20,21,23,22,20,14,9,5,2,0,0][i]
  if(reach){
   const tipX=x+reach,tipY=[0,0,0,0,0,0,0,3,7,10,14,17,18,22,24,23,20,17][i]
   const bend=i<9?-4:i<12?-6:i<14?-4:i<=16?4:1
   const nodes=[[x-2,y+1],[x+reach*.26,y+bend],[x+reach*.52,y+bend-1],[x+reach*.8,tipY-2],[tipX,tipY]]
   for(const [w,c,offset]of [[5,P,1],[4,B,0],[3,G,0],[1,L,-1]]){
    for(let j=1;j<nodes.length;j++){
     const [u,v]=nodes[j-1],[r,s]=nodes[j];l(u,v+offset,r,s+offset,c,w)
    }
   }
   if(reach>=7)leaf(Math.round(nodes[1][0]),Math.round(nodes[1][1])-4,reach>=14?3:2,-1)
   if(reach>=14){
    const [u,v]=nodes[2].map(Math.round)
    stamp(u-2,v+1,['ggg','gggmm',' ggmmm','  ggggl','      l'])
    stamp(u+4,v-3,['  l',' lm','lmgg'])
   }
   if(i<=8||i>=14){
    stamp(tipX-2,tipY-3,[' ggll','glwwlla','gllwwwla','mggllwa','bmggaa',' bbb'])
   }else{
    const petals=i===9||i===13 ?
     ['    aaa','   awwwa',' a awwwa a','awwalllawwa','awllwllmmwa',' awllllmaa','  aammmaa',' awwaaawwa',' awwa awwa','  aa   aa']:
     ['      aaaa','     awwwwa','     awwwwa',' aaa awwwwa aaa','awwwaawwaawwwwwa','awwwwwaaaawwwwwa','awwwwallllawwwwa',' awwalwwllmawwa','  aaalwlllmmaa',' awwallllmmawwa','awwwwaammawwwwwa','awwwwaawwaawwwwa',' awwwawwwwawwwa','  aa awwwwa aa','     awwwwa','      aaaa']
    const r=petals.length===10?5:8
    stamp(tipX-r,tipY-r,petals)
   }
   if(i>=9&&i<=14){
    const n=i-9
    if(n===0||n===1){
     l(tipX-1,tipY-7,tipX-1,tipY-12-n*4,W)
     l(tipX+6,tipY-6,tipX+9,tipY-10-n*3,W,2)
     l(tipX+7,tipY+5,tipX+9,tipY+8+n*2,L,2)
    }
    if(n>0){
     dot(114-2*n,3-2*n,2-n%2)
     dot(102-4*n,21+n,1,A)
     p(112+n,18+2*n,L);p(104-n,-2-n,W)
    }
   }
  }
  if(i>11&&i<19){
   const n=i-12
   for(const [u,v,s] of [[101,18,1],[94,10,-1],[86,22,-1],[108,11,1]]){
    if(n>4&&s<0)continue
    stamp(u+n*s,v+n*n/2|0,n<4?[' aw','wwa','wa']:[' a','w'])
   }
  }
 }
 if(hurt){
  const u=46+tx,v=24+ty
  if(i<=2){
   const n=i*3
   f([[u-11+n,v-11],[u-2,v-3],[u+5+n,v-15],[u+3,v-3],[u+15+n,v-5],[u+5,v+1],[u+10+n,v+12],[u,v+4],[u-8,v+10],[u-4,v],[u-15,v-1],[u-4,v-3]],i===0?W:A)
   dot(u,v,7-i*2)
   if(i<2)dot(u+10,v-8,2)
  }
  if(i>=1&&i<=7)for(const [x,y,dx,dy]of [[40,20,4,-5],[42,24,5,-3],[35,13,0,-4],[47,30,3,-1],[23,18,-2,-3]]){
   const ax=x+dx*i,ay=Math.round(y+dy*i+.55*i*i)
   if(i<4)l(ax-dx,ay-dy,ax,ay,i===1?W:A,2)
   if(i>=3)leaf(ax,ay,i<6?2:1,dx<0?-1:1)
  }
 }
 // Guard. A folded banana leaf cups the courier. The ribs unfold from its stem.
 if(guard&&i>=1&&i<=11){
  const len=[0,3,8,16,27,36,39,39,38,32,21,9][i]
  const x=67+fx,y=15+fy+finger
  const width=[0,1,2,4,7,9,10,10,9,7,4,2][i]
  const spine=[[x-2,y],[x+Math.round(width*.7),y+Math.round(len*.18)],[x+width,y+Math.round(len*.48)],[x+Math.round(width*.84),y+Math.round(len*.8)],[x+Math.round(width*.3),y+len]]
  const contour=[...spine.map(([u,v],k)=>[u+width*[0,.56,.84,.6,0][k],v]),...spine.map(([u,v],k)=>[u-width*[0,.85,1,.8,0][k],v]).reverse()]
  f(contour,P)
  f(contour.map(([u,v],k)=>[u+(k<5?-1:1),v]),B)
  f([...spine,...contour.slice(5).map(([u,v])=>[u+2,v])],G)
  f([...spine,...contour.slice(0,5).map(([u,v])=>[u-2,v]).reverse()],M)
  for(let k=1;k<5;k++){
   const [u,v]=spine[k-1],[r,s]=spine[k]
   l(u,v,r,s,L,width>5?2:1)
   const [z,q]=contour[k-1],[z2,q2]=contour[k]
   l(z,q,z2,q2,G)
   if(k===4||len<9)continue
   l(r,s,r-width*.65,s-width*.48,B)
   l(r,s+1,r-width*.65,s-width*.48+1,L)
   l(r,s,r+width*.52,s-width*.4,G)
  }
  if(i>=4&&i<=9){
   const [u,v]=spine[2];dot(u+width-1,v+(i-6)*6,i===6?3:1,W)
   if(i===6||i===7){
    const n=i-6
    l(u+width+3,v-4,u+width+8+n*3,v-10-n*2,L,2)
    l(u+width+3,v+1,u+width+10+n*3,v+3,W)
    l(u+width+2,v+4,u+width+5+n*4,v+10,L)
   }
  }
 }
}
