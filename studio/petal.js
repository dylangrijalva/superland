// Petal • spring-loaded three-point gait, heart projector and folding parasol.
const ink='#181c20',deep='#3c3252',berry='#af415d',ruby='#d85e72',petal='#d592c0',peach='#fbbdb4',brass='#ae6842',sun='#e9b05e',cream='#fff6db',flare='#ff849e',hot='#ff536c';
const R=Math.round;
// cab x/y, top housing float, emitter stroke, pilot x/y, hand lever, hip suspension, light phase
const cues={
 idle:[
 [0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1],[0,-1,1,0,0,1,0,0,2],[0,-1,0,0,0,0,-1,0,3],
 [0,-1,0,0,0,0,-2,0,4],[0,-2,1,0,0,0,-2,-1,5],[0,-2,0,1,0,0,-1,-1,6],[0,-2,0,1,1,0,0,-1,7],
 [0,-1,-1,1,1,0,1,0,8],[0,-1,0,0,1,0,1,0,9],[0,0,-1,0,0,0,1,0,10],[0,1,-1,0,0,0,0,1,11],
 [0,1,0,0,0,0,0,1,12],[0,1,0,0,0,0,0,1,13],[0,0,1,0,0,1,0,0,14],[0,0,0,0,0,0,0,0,15]],
 walk:[
 [0,1,-1,0,0,0,1,1,0],[1,2,0,0,-1,0,0,1,1],[1,1,1,0,-1,1,0,1,2],[1,-1,1,1,0,1,-1,0,3],
 [0,-2,0,1,0,0,-1,-1,4],[-1,0,-1,0,1,0,0,0,5],[-1,1,-1,0,1,0,1,1,6],[0,0,0,0,0,1,1,0,7],
 [0,-2,1,1,0,1,0,-1,8],[1,-3,0,1,-1,0,-1,-2,9],[1,-2,-1,0,-1,0,-1,-1,10],[1,1,-1,0,-1,0,0,1,11],
 [0,2,0,0,0,0,1,1,12],[-1,0,1,0,1,1,1,0,13],[-1,-2,1,1,1,1,0,-1,14],[0,-1,0,1,0,0,0,-1,15]],
 attack:[
 [1,0,0,1,1,0,1,0,0],[2,1,-1,2,1,0,2,1,1],[2,2,-1,3,1,0,3,1,2],[2,4,-1,3,1,0,3,2,3],
 [2,5,-1,4,1,0,3,3,4],[2,5,0,4,1,0,3,3,5],[2,3,1,5,1,0,3,2,6],[0,-6,1,5,1,1,3,-4,7],
 [-5,-12,1,-3,1,1,1,-10,8],[-9,-15,0,-5,0,1,-1,-14,9],[-10,-14,-1,-5,-1,0,-1,-14,10],[-9,-11,-1,-3,-1,0,-1,-12,11],
 [-7,-6,-1,-2,-1,0,0,-7,12],[-5,1,-1,-1,-1,0,0,0,13],[-3,5,-1,0,-1,0,0,3,14],[-2,4,0,0,0,0,1,2,15],
 [-1,1,1,1,0,1,1,1,1],[0,-1,1,1,0,0,0,0,3],[0,-1,0,0,0,0,0,0,4],[0,0,0,0,0,0,0,0,0]],
 hurt:[
 [-3,0,1,2,1,0,1,0,0],[-7,-3,1,3,1,1,2,-2,1],[-10,-4,0,3,1,1,2,-3,2],[-10,-1,-1,2,0,0,1,-1,3],
 [-8,4,-1,0,-1,0,0,2,4],[-6,5,-1,-1,-1,0,-1,3,5],[-3,2,0,-1,0,1,-1,1,6],[0,-1,1,0,0,1,0,0,7],
 [1,0,0,0,0,0,0,0,8],[0,0,0,0,0,0,0,0,0]],
 defend:[
 [-1,0,0,0,0,0,-1,0,0],[-2,1,0,-1,-1,0,-1,1,1],[-3,2,-1,-2,-1,0,1,1,2],[-3,3,-1,-3,0,0,2,2,3],
 [-2,4,0,-4,0,0,2,2,4],[-1,4,0,-4,1,0,2,2,5],[-1,3,0,-4,1,0,2,2,6],[-4,5,-1,-5,0,0,1,3,7],
 [-3,4,0,-4,0,0,1,3,8],[-2,3,0,-3,0,0,1,2,9],[-1,2,1,-2,0,0,0,1,10],[0,1,1,-1,0,0,0,1,11],
 [0,0,1,0,0,0,0,0,12],[0,0,0,0,0,0,0,0,0]]
};
// Three different footfall offsets interleave, always leaving one toe at ground level.
// x offset, toe lift, knee extension, and knee lift.
const stride=[
 [7,0,3,1],[5,0,3,0],[3,0,2,0],[1,0,1,0],[-1,0,0,0],[-3,0,-1,0],[-5,0,-2,0],[-7,0,-3,0],
 [-9,0,-4,0],[-10,2,-5,1],[-9,5,-5,3],[-6,8,-4,5],[-1,10,-1,6],[4,9,2,6],[8,6,4,5],[9,3,5,3]
];
module.exports=function(g,a,i){
 const [x,y,cap,stroke,hx,hy,lever,sus,lamp]=cues[a][i];
 const idle=a==='idle',walk=a==='walk',attack=a==='attack',hurt=a==='hurt',block=a==='defend';
 if((idle&&i===0)||(!idle&&!walk&&i===cues[a].length-1)){g.part(0,0,66,71);return}
 const path=(p,c,w=1)=>{for(let j=1;j<p.length;j++)g.line(...p[j-1],...p[j],c,w)};
 const spark=(X,Y,r,c=peach,d=cream)=>{
    g.line(X-r,Y,X+r,Y,c);g.line(X,Y-r-1,X,Y+r+1,c);
    if(r>=3)g.oval(X,Y,1,1,d);g.p(X,Y,d)
 };
 // Hand-pixelled silhouettes at four sizes. Bright rims point up-left.
 function heart(X,Y,size,C=hot,D=cream,shine=true){
   const shapes=[
    ['#.#','###','.#.'],
    ['.##.##.','#######','#######','.#####.','..###..','...#...'],
    ['..###.###..','.#########.','###########','###########','.#########.','..#######..','...#####...','....###....','.....#.....'],
    ['...#####...#####...','..#######.#######..','.#################.','###################','###################','###################','###################','.#################.','.#################.','..###############..','...#############...','....###########....','.....#########.....','......#######......','.......#####.......','........###........','.........#.........']
   ];
   const shape=shapes[size],a=X-Math.floor(shape[0].length/2),b=Y-Math.floor(shape.length/2);
   shape.forEach((line,v)=>[...line].forEach((z,u)=>{
    if(z==='.')return;
    const border=shape[v-1]?.[u]!=='#'||shape[v+1]?.[u]!=='#'||shape[v][u-1]!=='#'||shape[v][u+1]!=='#';
    g.p(a+u,b+v,border?C:D);
   }));
   if(shine&&size>=2){g.line(a+2,b+3,a+3,b+2,cream,2);g.p(a+4,b+2,cream)}
   if(shine&&size===3){g.line(a+3,b+2,a+6,b+2,cream,2);g.line(a+2,b+3,a+2,b+5,cream,2);g.line(a+13,b+2,a+15,b+2,cream);g.line(a+5,b+10,a+9,b+14,hot,2);g.line(a+10,b+13,a+14,b+9,hot,2)}
 }
 const spread=block?[0,1,2,3,5,6,6,6,6,5,4,2,1,0][i]:0;
 const jump=attack?[0,0,0,0,0,0,0,3,10,16,18,15,9,0,0,0,0,0,0,0][i]:hurt?[0,1,4,1,0,0,0,0,0,0][i]:0;
 function gait(j){
    if(walk)return stride[(i+[0,10,5][j])%16];
    const t=jump?[R(x-jump*.45),x+R(jump*.25),x+R(jump*.55)][j]:hurt?R(x*.52):attack?R(x*.85):[-spread,0,spread][j];
    return [t,jump===0?0:[jump-1,jump+1,jump+2][j],R((t-x)*.55),R((jump+sus)*.7)];
 }
 const near=gait(0),middle=gait(1),far=gait(2);
 const bend=(key,cx,cy,tx,ty)=>[cx+x+key[2],cy+sus-key[3],tx+key[0],ty-key[1]];
 const [K,V,F,T]=bend(near,17,60,15,71),[M,N,G,H]=bend(middle,31,63,31,71),[U,W,P,Q]=bend(far,41,62,44,68);
 function puff(X,Y,n){
    if(n<0||n>4)return;
    for(let [dx,r,h,l] of [[-1,4,1,0],[1,3,2,1],[-1,2,2,1],[1,5,1,2]]){
      const q=n-l;if(q<0||q>2)continue;
      const u=X+dx*(3+r*q),v=Y-h*q;
      if(!q)g.line(u-2,v,u+2,v,peach);else if(q===1)g.oval(u,v,1,1,petal);else g.p(u,v,berry)
    }
 }
 if(walk){puff(22,71,i);puff(38,71,i-6);puff(51,68,i-11)}
 else if(attack){puff(13,71,i-7);puff(33,71,i-7);puff(11,71,i-13);puff(27,71,i-13)}
 else if(hurt)puff(10,71,i-4);

 // Feet and knees are layered on opposite sides of the dark belly casting.
 if(!idle) {
   g.line(x+39,sus+57,U,W,ink,5);g.line(x+39,sus+57,U,W,deep,3);
   g.line(U,W,P+1,Q-3,deep,5);g.line(U,W,P+1,Q-3,berry,3);
   g.part(37,61,45,64,U-41,W-62,(u,v)=>v<64||u<43);
   g.part(42,65,46,68,P-44,Q-68);
   g.line(x+31,sus+57,M,N,deep,6);g.line(M,N,G,H-2,deep,5);g.line(M,N,G+1,H-2,berry,4);
   g.line(M-1,N,G-1,H-3,ruby,2);
   g.part(27,61,34,65,M-31,N-63);
   g.part(30,66,33,71,G-31,H-71);
 }
 // Compress the second suspension stage independently of the upper cab.
 g.rect(14+x,47+y,38+x,54+sus,ink);
 g.part(10,50,44,60,x,sus,(u,v)=>v<=56||u>=20+(v-57));
 if(idle) {
   g.part(8,57,46,71,0,0,(u,v)=>v>=61||u<23+(v-57));
   if(sus<0){g.part(13,56,21,56);g.part(24,60,40,60)}
 }else{
   g.line(x+15,sus+54,K,V,ink,8);g.line(x+15,sus+54,K,V,deep,4);
   g.line(K,V+1,F,T-4,deep,6);g.line(K,V+1,F,T-4,berry,4);g.line(K-2,V+1,F-2,T-5,ruby,2);
   g.part(8,64,20,71,F-15,T-71);
   g.part(10,57,22,63,K-17,V-60,(u,v)=>u<=19+v-57&&u<23);
   if(walk&&near[1]>=5)g.line(K-3,V-2,K,V-2,petal);
 }
 // Hop jets follow each toe on the way up. They fragment into cherry-red embers.
 if(attack&&i>=7&&i<=12){
   const len=[5,10,14,12,7,3][i-7];
   for(const [u,v,d] of [[F,T,-1],[G,H,0],[P,Q,1]]){
     let b=u+R(len*d/3);
     g.poly([[u-1,v+1],[u+1,v+1],[u+2,v+4],[b,v+len+1],[u-2,v+5]],ruby);
     g.poly([[u-1,v+1],[u+1,v+1],[b,v+Math.ceil(len*.7)]],peach);
     g.line(u,v+1,u,v+3,cream);g.p(b-1,v+len+2,flare);
   }
 }
 // Cockpit recess. Rebuild the area behind the moving pilot and control stick.
 const head=(u,v)=>u>=22&&u<=36&&v>=22&&v<=35;
 const rod=(u,v)=>v>=26&&v<=38&&u>=38&&u<=43;
 g.rect(x+22,y+22,x+43,y+38,ink);
 g.part(0,18,51,49,x,y,(u,v)=>!head(u,v)&&!rod(u,v));
 const px=x+hx,py=y+hy;
 g.part(22,22,36,35,px,py,head);
 // Hair settles a beat after the carriage.
 const trail=idle?[0,0,0,1,1,0,-1,-1,-1,0,1,1,0,-1,-1,0][i]:walk?(hx?-hx:0):hurt&&i<5?2:attack&&jump?1:0;
 if(trail!==0){
   g.line(px+24,py+33,px+23+trail,py+36,brass,2);
   g.line(px+23,py+33,px+22+trail,py+35,sun)
 }
 const eyes=idle&&(i===5||i===6)||hurt&&i<6||attack&&i>=8&&i<=11||block&&i===7;
 if(eyes){
   for(let u of [29,33]){g.rect(px+u,py+30,px+u,py+31,peach);g.line(px+u-1,py+31,px+u,py+31,deep)}
   if(attack||idle){g.line(px+31,py+33,px+32,py+33,ruby);g.p(px+30,py+32,berry);g.p(px+33,py+32,berry)}
 }
 if(hurt&&i<5){g.line(px+31,py+33,px+32,py+33,berry,2)}
 const rise=idle&&i>2&&i<9?1:0;
 g.line(x+39,y+39,x+40+lever,y+30-rise,deep,2);
 g.part(38,26,43,37,x+lever,y-rise,(u,v,c)=>c!==ink);
 g.line(x+35,y+38,x+38+lever,y+37-rise,deep,2);
 g.p(x+38+lever,y+35-rise,peach);
 if((idle&&i>=3&&i<=8)||(attack&&i>=2&&i<=11)){
   // Pilot taps the illuminated control pad.
   const d=idle?[1,2,2,3,2,1][i-3]:[1,2,2,1,0,0,1,1,1,1][i-2];
   g.line(28+x,40+y,30+x+d,41+y-d,deep,2);
   g.line(30+x+d,41+y-d,32+x+d,41+y-d,peach,2);
 }
 // Moving carriage, recoiling telescopic cap and roof vent gleam.
 g.rect(x+8,y+14+cap,x+43,y+17,ink);
 g.part(6,16,45,17,x,y);
 g.part(7,0,47,15,x,y+cap);
 if(stroke>0) {
   g.rect(x+44,y+8+cap,x+48+stroke,y+12+cap,deep);
   g.line(x+44,y+9+cap,x+48+stroke,y+9+cap,petal);
   g.line(x+44,y+10+cap,x+48+stroke,y+10+cap,berry);
 }
 g.part(48,5,66,14,x+stroke,y+cap);
 if(lamp>0) {
   const u=lamp+10;
   g.line(x+u,y+12+cap,x+u+1,y+12+cap,peach);
   if(lamp<=10&&lamp>=2){g.p(4+x+R(lamp*.95),y+40,petal)}
 }
 const X=x+66+stroke,Y=y+10+cap;
 if(attack){
    if(i<12){
      g.rect(X-4,Y-1,X-3,Y+2,i<2?ruby:i<5?peach:cream);
      if(i>0&&i<9){
        const z=[0,1,1,2,3,4,5,6,8][i];
        spark(X+2,Y,z,flare,cream);
        for(const [dx,dy,t] of [[2,-3,0],[4,-1,2],[3,3,0],[1,3,1],[-2,-2,3]]){
          const q=i-t;if(q<1||q>=6)continue;
          const u=X+2+R(dx*(6-q)*.86),v=Y+R(dy*(6-q)*.86);
          if(q===2)spark(u,v,1,peach,cream);else g.line(u,v,u+Math.sign(dx),v+Math.sign(dy),q<3?petal:peach)
        }
      }
    }
    if(i>=7&&i<=14) {
      const j=i-7,tip=[75,83,90,97,102,104,105,106][j],cy=[5,-1,-4,-5,-6,-7,-7,-8][j];
      if(i<=11){
        g.poly([[X-2,Y-1],[X+7,Y-3],[tip,cy-4],[tip,cy+5],[X+8,Y+3],[X-2,Y+1]],ruby);
        g.poly([[X,Y],[tip,cy-2],[tip,cy+2]],cream);
        if(i>=8) {
          g.line(X+6,Y-5,tip-3,cy-7,flare);g.line(X+8,Y+5,tip-3,cy+7,petal);
          spark(X+4,Y,3,peach,cream)
        }
      }
      if(i<=11){
         heart(tip,cy,[1,2,3,3,2][j],hot,peach);
         if(i===9||i===10)heart(tip,cy-1,1,cream,cream,false);
      }
      if(i>=10){
        const q=i-10;
        for(const [d,e,k] of [[-4,1,0],[-1,-4,0],[1,-2,1],[2,3,0],[-2,3,1],[-3,-2,1]]){
          const u=96+d*(q+3),v=cy+e*(q+3)+q*q;
          if(q===0&&k===0)continue;
          if(q===1||q===2)heart(u,v,k,flare,k?cream:peach,false);else if(q<=3)spark(u,v,1,petal,peach);else g.p(u,v,ruby)
        }
      }
    }
 }
 if(hurt&&i<=6){
   const q=i;
   if(i<=1)spark(47,29,6-i*2,hot,cream);
   for(const [u,v,r] of [[-1,-4,0],[2,-4,1],[3,-1,1],[1,2,0],[4,2,1],[3,4,0],[-2,3,1]]) {
      let sx=49+u*(q+1),sy=29+v*(q+1)+R(q*q*.45);
      if(i<=2)g.line(sx,sy,sx+u,sy+v,r?peach:sun,2);
      if(q===3&&r)spark(sx,sy,1,sun,cream);
      if(q<5||r)g.p(sx,sy,q<3?cream:ruby)
   }
 }
 if(block&&i>0&&i<13) {
   // A side-mounted parasol opens from a brass pivot. Each scalloped panel has a return rib.
   const [reach,radius]=[[0,0],[3,1],[10,4],[19,13],[26,25],[29,32],[29,31],[25,28],[27,31],[29,30],[25,24],[16,12],[6,3]][i];
   const U=x+50+reach,V=33+y;
   const A=(u,v)=>[U+R(u*radius/31),V+R(v*radius/31)];
   const panel=(points,C)=>g.poly(points.map(p=>A(...p)),C);
   const seam=(points,C,w=1)=>path(points.map(p=>A(...p)),C,w);
   g.line(x+50,V,U,V,deep,5);g.line(x+50,V-1,U,V-1,sun,2);g.line(x+50,V,U,V,brass);
   if(radius>=10) {
     seam([[-18,-26],[-16,0],[-18,26]],deep,2);
     seam([[-20,-22],[-10,0],[-20,22]],brass,2);
     seam([[-20,-18],[-10,0],[-20,18]],sun);
   }
   panel([[-22,-31],[-11,-26],[-5,-18],[0,-6],[1,0],[0,6],[-5,18],[-11,26],[-22,31],[-18,22],[-22,16],[-18,9],[-22,0],[-18,-9],[-22,-16],[-18,-23]],berry);
   panel([[-22,-31],[-13,-27],[-6,-18],[-2,-10],[-9,-14],[-16,-15],[-21,-16],[-18,-23]],petal);
   panel([[-20,-15],[-11,-14],[-4,-10],[-1,-5],[0,-1],[-20,-1],[-17,-8]],ruby);
   panel([[-20,1],[0,1],[-5,15],[-20,16],[-17,8]],petal);
   panel([[-20,17],[-6,15],[-12,25],[-21,30],[-17,23]],ruby);
   seam([[-22,-31],[-13,-26],[-6,-18],[-1,-7],[0,0],[-2,10],[-7,20],[-13,26],[-22,31]],peach,2);
   seam([[-22,-16],[-13,-15],[-6,-12],[-2,-7]],peach);
   seam([[-22,0],[-2,0]],peach);seam([[-22,16],[-10,14],[-5,12],[-1,7]],berry);
   for(const v of [-31,-16,0,16,31]){const [u,w]=A(-22,v);g.oval(u,w,1,1,sun);g.p(u,w-1,cream)}
   g.oval(U,V,2,3,brass);g.oval(U+1,V-1,1,2,sun);g.p(U+1,V-2,cream);
   if(radius>=20)heart(U-10,V,1,berry,peach,false);
   if(i===7||i===8||i===9){
     const d=i-7;spark(U+4+3*d,V-6-2*d,4-d,peach,cream);
     g.line(U+7+d*2,V-10-d*3,U+11+d*2,V-15-d*3,sun);
     g.line(U+10+d*3,V-4,U+16+d*3,V-3,peach);
     g.line(U+7+d*2,V+2+d*2,U+10+d*2,V+6+d*2,flare);
   }
 }
}
