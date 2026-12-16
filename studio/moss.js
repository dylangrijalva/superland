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
// Boarding starts in the source pose. A leaf unfurls under the courier's
// boots and launches him over the rim while the chest slides open.
// chassis y, arm reach, receiver lift, hatch aperture, rider x/y, cap drag
const embark=[
 [0,0,0,0,0,0,0],[0,0,0,0,-1,0,0],[1,-1,0,1,-1,1,0],
 [2,-2,1,3,-2,2,1],[3,-3,1,5,-2,3,1],[3,-4,2,7,-2,4,0],
 [1,-4,4,10,-2,0,-1],[-1,-4,5,13,-2,-6,-1],[-2,-3,7,16,-3,-14,0],
 [-2,-2,8,18,-4,-23,1],[-2,-1,8,20,-6,-32,1],[-2,0,7,20,-9,-39,2],
 [-2,1,6,20,-12,-44,1],[-1,1,5,20,-15,-47,0],[0,1,4,20,-18,-48,-1],
 [0,0,3,20,-20,-46,-2],[0,-1,3,20,-21,-42,-2],[1,-1,3,20,-21,-36,-2],
 [3,-2,2,20,-20,-29,-1],[4,-2,1,19,-20,-25,1],[2,-1,1,18,-20,-27,1],
 [0,0,0,18,-20,-30,0],[-1,0,0,18,-20,-31,0],[0,0,0,18,-20,-30,0]
]
tracks.board=embark.map(([y,r,h])=>[0,y,r,y,r,y+Math.sign(r),h,-h,-Math.round(h*.3),0,0])
module.exports=function(g,a,i){
 if(a==='board'&&!i){g.part(0,0,g.w-1,g.h-1);return}
 if(a==='board'&&i===23||a==='attack'&&i===19||a==='hurt'&&i===9||a==='defend'&&i===13){a='idle';i=0}
 const board=a==='board'
 const [tx,ty,ex,ey,hx,hy,fx,fy,finger,lean,hat]=tracks[a][i]
 const idle=a==='idle',walk=a==='walk',attack=a==='attack',hurt=a==='hurt',guard=a==='defend'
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
 // The rear rack winds in the folded bicycle behind the shoulders.
 if(board&&i<14){
  const [dx,dy]=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[-1,0],[-2,-2],[-4,-6],[-9,-13],[-16,-19],[-24,-25],[-32,-30],[-40,-33]][i]
  if(i>=2){
   const u=50+Math.min(1,(i-1)/4)*(18+dx),v=26+Math.min(1,(i-1)/4)*(25+dy)
   l(41,24,u-2,v-9,B,2);l(u-2,v-9,u,v,G,2)
   leaf(u-2,v-7,2)
  }
  if(i>1){g.oval(66+dx,60+dy,5,5,P);g.oval(66+dx,60+dy,3,3,null)}
  draw('bike',dx,dy)
  if(i>=5)stamp(66+dx,48+dy,[' ggll','mgmm','gbgg','bb'])
 }
 // The roots of the automaton cling to its hydraulic legs.
 let [lx,ly,kx,ky]=walk?step[i]:[0,0,Math.round(tx*.45),Math.round(ty*.46)]
 let [rx,ry,qx,qy]=walk?step[(i+8)%16]:[0,0,Math.round(tx*.52),Math.round(ty*.51)]
 if(walk){
  // The rear leg takes a shorter stride.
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
 }
 // Reconstruct the rear foot hidden by the seated courier and his luggage.
 const bootX=rx+32,bootY=ry+57
 stamp(bootX,bootY,[
  '   bppbbbgggbp','  bbgmbbggggbp',' bbgmmlmmggggbp',
  ' pbgmlllgmmgggbb',' pbbmmlgggmmbbbgp',' pbppbmmgggmmmbbbp',
  ' ppbbbbbmmmbbbbbbp','  pppppbbbbppppppp','  pppppppppppppppp'])
 draw('boot',rx,ry);draw('shin',qx,qy);draw('shaft',hx2,hy2)
 stamp(rx+35,ry+55,[' bbpppbbbp',' bgbbbbbbbb','ppmmmgggggb','bmmllmmggggb','bmmmmmmmbbbggbp','bpbbbbbbbbbbbbb',' ppppppppppppppp'])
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
 // Canopy and bucket seat. Side rails telescope as the upper cowl rises.
 const open=board?embark[i][3]:18
 const X=tx+36,Y=ty+28
 const lid=Y-open-2
 if(open){
  f([[X-12,Y+2],[X-13,lid+6],[X-9,lid+1],[X+8,lid+1],[X+13,lid+6],[X+13,Y+1]],P)
  f([[X-10,Y+1],[X-11,lid+6],[X-8,lid+2],[X+8,lid+2],[X+11,lid+6],[X+11,Y+1]],K)
  if(open>7){
   l(X-11,lid+7,X-11,Y-1,B,2);l(X+12,lid+7,X+12,Y-1,B,2)
   l(X+12,lid+6,X+12,lid+9,L)
   l(X-9,lid+9,X-9,Y-1,P,3)
   l(X-9,lid+9,X-9,Y-2,B)
  }
  f([[X-13,lid+5],[X-11,lid+1],[X-6,lid-2],[X+6,lid-2],[X+11,lid],[X+14,lid+5],[X+10,lid+3],[X+7,lid+1],[X-7,lid+1]],B)
  l(X-7,lid-2,X+6,lid-2,G,2)
  l(X-12,lid+2,X-8,lid-1,G,2)
  l(X+7,lid-2,X+12,lid+1,G,2)
  stamp(X-11,lid-2,['  llg',' mll',' mg','lb'])
  leaf(X-7,lid-6,2,-1)
 }
 // A spring leaf curls underneath, straightens on release, then falls away.
 if(board&&i>=2&&i<=16){
  const [u,top,bend,width]=[[52,65,0,3],[53,65,0,5],[54,65,0,8],[54,65,0,10],
   [54,64,2,10],[54,59,4,10],[53,51,6,10],[52,43,8,10],[51,37,8,9],
   [51,36,7,8],[50,40,6,7],[49,46,5,6],[49,51,4,5],[48,54,3,4],[46,56,1,2]][i-2]
  const v=Math.min(62,top)
  l(42,62,46+bend,57,B,3);l(46+bend,57,u,v,B,3);l(46+bend,57,u,v,M)
  if(i>6&&i<15)leaf(46+bend,51,2)
  f([[u-width,v],[u-3,v-1],[u+width,v-2],[u+width-3,v+1],[u,v+3],[u-width+2,v+2]],B)
  l(u-width,v,u+width,v-2,G,2);l(u-2,v-1,u+width,v-2,L)
  if(i>7&&i<15){
   const n=i-8
   leaf(61+n,46-n*3,2);leaf(47-n,49-n*2,1,-1)
   dot(54+n*2,52-n*3,1)
  }
 }
 // Pull the case into the rear leg's pannier as its locking leaves fold up.
 if(board&&i<11){
  const [cx,cy]=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,-1],[0,-3],[1,-6],[1,-8],[1,-9],[1,-10]][i]
  draw('case',cx,cy)
  if(i>=6){
   const h=64+cy
   f([[33,h],[34,h+5-i],[41,h+7-i],[45,h+3-i],[45,h+1],[38,h+2]],B)
   l(34,h+5-i,41,h+7-i,G,2);l(41,h+7-i,45,h+3-i,L)
  }
 }
 const airborne=board&&i<18
 const [ux,uy,cap]=board?embark[i].slice(4):[
  tx-20+Math.max(-1,Math.min(1,lean)),ty-30+(hurt&&i<=3?-1:guard&&i>=4&&i<=9?1:0),Math.max(-2,Math.min(1,hat))]
 const faceX=ux+56,faceY=uy+49
 if(airborne){
  // Fold the knees during takeoff and point the heels down for landing.
  const [k1,k2,k3,k4]=i<6?[-4,-uy,5,-uy]:i<9?[-4,0,5,0]:i<12?[-6,-1,6,-4]:i<16?[-6,-4,6,-5]:[-4,-1,4,-1]
  const sole=Math.min(65,uy+65)
  if(i<3){draw('toe',ux,0);draw('heel',ux,0)}
  else for(const [u,v] of [[k1,k2],[k3,k4]]){
   const toe=faceX+u,h=Math.min(sole,uy+65+v)
   l(faceX-1,uy+56,toe-1,h-3,P,5);l(faceX,uy+57,toe-1,h-3,G,3)
   stamp(toe-3,h-3,[' gggb',' bbbb','pbbbbbg','ppppppp'])
  }
  if(i>7&&i<18){
   let reach=[0,1,3,5,6,7,5,3,1,-1][i-8]
   l(faceX+1,faceY+6,faceX+9,faceY+3-reach,B,3)
   stamp(faceX+8,faceY+1-reach,[' wa','wwwa','aaw'])
  }
 }
 draw('vest',ux,uy)
 draw('face',ux,uy)
 if(cap<0){l(faceX-5,faceY-5,faceX+5,faceY-5,P,3);l(faceX-3,faceY-6,faceX+4,faceY-6,B)}
 draw('cap',ux+(cap<-1?-1:0),uy+cap)
 if(hurt&&i<=6||idle&&i===11||walk&&i===7||board&&(i===5||i===19)){
  l(faceX-4,faceY,faceX-1,faceY,P);l(faceX+2,faceY,faceX+4,faceY,P)
 }
 if(idle&&i>=2&&i<=4)dot(faceX-2+2*(i-2),faceY,1,W)
 if(airborne&&i>=4){
  const swing=[0,2,3,4,5,7,8,9,8,7,6,5,4,2][i-4]
  l(faceX-5,faceY+5,faceX-8,faceY+7-swing,B,4)
  l(faceX-5,faceY+5,faceX-8,faceY+7-swing,G,2)
  stamp(faceX-10,faceY+5-swing,[' ww','awww',' aa'])
 }
 if(!airborne){
  // The right glove follows the lever. The left adjusts the spectacles.
  const swing=attack&&i>=4&&i<=12?Math.round((fx-3)/6):guard?-1:0
  l(X+7,Y,X+8+swing,Y-5,P,2)
  l(X+8+swing,Y-5,X+8+swing,Y-3,B)
  stamp(X+6+swing,Y-6,['  mll',' awwa','baaa'])
  const reach=idle&&i>=6&&i<=10?[-1,-3,-4,-3,-1][i-6]:guard&&i>=3&&i<=10?-3:0
  l(faceX-6,faceY+5,faceX-2,faceY+6+reach,B,4)
  l(faceX-6,faceY+4,faceX-2,faceY+5+reach,G,2)
  stamp(faceX-4,faceY+4+reach,[' ww','www','aaa'])
 }
 if(open){
  // Reuse the source's green chest as a deep lip in front of the seat.
  const lip=airborne?Math.min(3,Math.round(open/6)):0
  const h=Y+lip
  f([[X-12,h-3],[X-8,h],[X+6,h],[X+12,h-3],[X+11,h+3],[X+6,h+6],[X-9,h+6],[X-12,h+3]],B)
  f([[X-12,h-4],[X-8,h-1],[X+6,h-1],[X+12,h-4],[X+10,h+2],[X+6,h+4],[X-8,h+4],[X-12,h+1]],G)
  l(X-7,h-1,X+6,h-1,L);l(X+7,h-2,X+10,h-3,L)
  stamp(X-11,h-3,['glmg','mllgg',' mmlg','  ml','  m'])
  if(!airborne)stamp(X+2,h+1,['bbbbb','bllgb'])
  if(board&&i>=19&&i<=22)dot(X+2+i-19,h+1,1)
 }
 // Two butterflies. The small one has been perching on the robot's fingertip.
 let [bx,by,flap]=swirls[i%16]
 let handX=fx,handY=fy+finger
 let fly=board?Math.min(i,23-i):walk?1+Math.min(i%8,8-i%8):idle?0:attack?Math.min(i,19-i):hurt?Math.min(i+2,9-i):Math.min(i,13-i)
 if(hurt)fly*=2
 if(board){
  bx+=Math.round(fly*.6);by-=fly
  if(i>19){bx=fly;by=-fly;flap=fly%4}
 }else if(!idle&&!walk){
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
