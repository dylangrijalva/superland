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
 [-1,0,0,-1,0,0,-1,0,0],[-2,1,0,-2,0,0,-2,1,1],[-4,3,-1,-4,-1,1,-2,2,2],
 [-3,5,-1,-6,-1,1,0,3,3],[1,1,0,-7,0,1,2,1,4],[4,-3,1,-8,1,1,3,-1,5],
 [5,-2,1,-8,1,0,3,-1,6],[-2,3,-1,-8,0,1,1,2,7],[-7,6,-2,-7,-1,2,-1,4,8],
 [-5,5,-1,-7,-1,1,0,3,9],[-1,2,0,-7,0,1,2,1,10],[2,-1,1,-6,1,0,1,-1,11],
 [2,-2,1,-5,1,0,0,-1,12],[1,0,0,-3,0,1,-1,0,13],[0,1,0,-1,0,0,0,1,14],
 [0,0,0,0,0,0,0,0,0]]
};
// Three different footfall offsets interleave, always leaving one toe at ground level.
// x offset, toe lift, knee extension, and knee lift.
const stride=[
 [7,0,3,1],[5,0,3,0],[3,0,2,0],[1,0,1,0],[-1,0,0,0],[-3,0,-1,0],[-5,0,-2,0],[-7,0,-3,0],
 [-9,0,-4,0],[-10,2,-5,1],[-9,5,-5,3],[-6,8,-4,5],[-1,10,-1,6],[4,9,2,6],[8,6,4,5],[9,3,5,3]
];
// Sustain the locked canopy. The cabin settles on its springs while the
// spindle resists that motion. The top carriage and lever follow a beat later.
const poised=[
 // cabin, hood, head x/y, grip, suspension, shaft, arc, pitch
 [ 0, 0,0,1,2, 0, 0, 0, 0],[ 0,-1,0,1,2, 0, 0, 0, 0],
 [-1, 0,0,1,2, 0, 1, 0, 0],[-1, 0,1,1,2,-1, 1, 0, 0],
 [-2, 1,1,1,3,-1, 1, 1, 1],[-2, 1,1,1,3,-1, 1, 1, 1],
 [-2, 0,1,0,3,-1, 1, 1, 1],[-1, 0,1,0,3,-1, 0, 1, 0],
 [-1, 0,0,0,2,-1, 0, 1, 0],[ 0,-1,0,0,2, 0, 0, 0, 0],
 [ 0,-1,0,1,2, 0,-1, 0, 0],[ 1,-1,0,1,1, 0,-1,-1,-1],
 [ 1,-1,0,1,1, 1,-1,-1,-1],[ 1, 0,0,1,1, 1,-1,-1,-1],
 [ 0, 0,0,1,2, 0, 0, 0, 0],[ 0, 0,0,1,2, 0, 0, 0, 0]
];
module.exports=function(g,a,i){
 const hold=a==='defend_idle',beat=i;
 if(hold){a='defend';i=10}
 let [x,y,cap,stroke,hx,hy,lever,sus,lamp]=cues[a][i];
 if(hold){
   const [cab,hood,look,nod,grip,spring]=poised[beat]
   y+=cab;cap=hood;hx=look;hy=nod;lever=grip;sus+=spring
   lamp=[10,11,12,13,14,15,0,0,1,2,3,4,5,6,7,8][beat]
 }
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
 const spread=block?[0,1,4,8,9,9,9,9,10,10,9,8,6,4,1,0][i]:0;
 const jump=attack?[0,0,0,0,0,0,0,3,10,16,18,15,9,0,0,0,0,0,0,0][i]:hurt?[0,1,4,1,0,0,0,0,0,0][i]:0;
 function gait(j){
    if(block){
      const foot=[-spread,0,spread][j]
      const lift=[[0,2,3,0,0,0,0,0,0,0,0,0,2,3,1,0],[0,0,0,0,1,2,0,0,0,0,0,0,0,0,0,0],[0,0,1,3,2,0,0,0,0,0,0,0,1,2,0,0]][j][i]
      const shock=[0,0,1,2,0,-1,-1,2,3,2,1,0,-1,0,0,0][i]
      return [foot,lift,R((foot-x)*.67)+[-shock,0,shock][j],R(lift*.5+shock*.6)]
    }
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
 else if(block&&!hold){puff(5,71,i-3);puff(52,68,i-5);puff(1,71,i-8)}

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
 const trail=hold?[0,0,-1,-1,-1,-1,0,0,1,1,1,1,0,-1,0,0][beat]:idle?[0,0,0,1,1,0,-1,-1,-1,0,1,1,0,-1,-1,0][i]:walk?(hx?-hx:0):hurt&&i<5?2:attack&&jump?1:block?[0,1,2,2,0,-2,-3,2,3,2,0,-2,-1,0,1,0][i]:0;
 if(trail!==0){
   g.line(px+24,py+33,px+23+trail,py+36,brass,2);
   g.line(px+23,py+33,px+22+trail,py+35,sun)
 }
 const eyes=hold&&beat===11||idle&&(i===5||i===6)||hurt&&i<6||attack&&i>=8&&i<=11||block&&(i===7||i===8);
 if(eyes){
   for(let u of [29,33]){g.rect(px+u,py+30,px+u,py+31,peach);g.line(px+u-1,py+31,px+u,py+31,deep)}
   if(attack||idle){g.line(px+31,py+33,px+32,py+33,ruby);g.p(px+30,py+32,berry);g.p(px+33,py+32,berry)}
 }
 if(hurt&&i<5){g.line(px+31,py+33,px+32,py+33,berry,2)}
 const rise=idle&&i>2&&i<9?1:block?[0,1,2,2,1,0,0,1,2,1,0,0,1,1,0,0][i]:0;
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
 if(block){
   // The pilot sweeps her free hand over the keyboard. The screen light
   // travels from the back row to the pivot before the canopy opens.
   const [u,v]=[[0,0],[-1,-1],[-1,-3],[0,-4],[2,-3],[4,-2],[5,-1],[4,-2],[3,-3],[3,-2],[4,-1],[3,-1],[2,-1],[1,-1],[0,0]][i];
   g.line(x+28,y+39,x+31+u,y+41+v,deep,4)
   g.line(x+28,y+39,x+31+u,y+41+v,berry,2)
   g.line(x+31+u,y+40+v,x+33+u,y+40+v,peach,2)
   if(i>=2&&i<=10){
    const d=i<6?i-2:10-i
    g.line(x+37,y+42,x+39+d,y+42,i===7?cream:sun)
    g.line(x+5,y+34,x+5+d*2,y+34,peach)
    g.p(x+16,y+33,i===7?cream:sun)
   }
   if(i===7||i===8){
    g.line(x+25,y+28,x+35,y+28,cream)
    g.line(x+41,y+44,x+46,y+44,cream)
   }
   // Parasol Waltz. The spindle vaults out of the skirt, first as a
   // folded bud and then as six independently hinged silk panels.
   let [distance,spin,tilt,depth,collar]=[
    [1,0,2,0,0],[4,0,3,1,0],[12,1,4,3,1],[22,4,5,7,2],
    [33,14,4,15,4],[38,29,1,22,6],[40,38,-1,28,7],[36,42,-3,26,6],
    [32,35,-4,23,5],[35,38,-3,26,6],[38,40,0,29,7],
    [37,35,2,26,7],[32,23,3,20,5],[22,9,3,11,3],[9,2,1,4,1]
   ][i]
   if(hold){distance+=poised[beat][6];spin+=poised[beat][7];tilt+=poised[beat][8]}
   const ax=x+47,ay=y+36,tip=ax+distance,cy=ay+tilt;
   const gold=i===7?cream:sun,light=i===7?cream:peach;
   const rel=(a,b)=>[R(tip+a),R(cy+b)];
   const ribbon=(pts,w,c)=>path(pts,c,w)
   // Counter-wound silk streamers. Their loose ends continue travelling
   // after the heavy brass hub has changed direction.
   if(i>=3&&i<=13){
    const [lag,drop,swipe]=[[5,1,0],[14,5,1],[23,9,1],[31,8,1],[38,1,-1],[39,-6,-1],[37,-8,-1],[33,-5,0],[30,-2,1],[25,3,1],[19,6,1],[10,4,0]][i-3]
    for(const dir of [-1,1]){
     const a=rel(-depth+2+tilt*dir*1.8,dir*(spin-3)+(i>=3&&i<=5?-1:i>=11&&i<=13?1:0)*Math.min(6,spin*.5)),b=[a[0]-R(lag*.28),a[1]+dir*(5+Math.max(0,swipe*2))];
     const c=[a[0]-R(lag*.58),a[1]+dir*7-drop],d=[a[0]-R(lag*.8),a[1]+dir*4-drop],e=[a[0]-lag,a[1]+dir*7-drop];
     if(dir>0&&spin>=25){
      const k=[0,0,0,0,0,1,2,-1,-3,-2,-1,2][i]
      const h=R(Math.min(68,cy+spin))
      a[1]=h
      b[1]=h-1+k
      c[1]=h-5+k
      d[1]=h-4
      e[1]=h-2
      for(const pt of [b,c,d,e])pt[0]=R(a[0]+(pt[0]-a[0])*.54)
     }
     if(hold){
      // The silk ripples from the rib to the free end. The lower streamer
      // is shorter, with a much shallower sweep beside the three feet.
      const wave=[0,-1,-2,-3,-4,-4,-3,-2,0,1,2,3,4,4,3,2]
      for(const [j,pt] of [b,c,d,e].entries()){
       const phase=(beat+16-2*j+(dir===1?6:0))%16
       pt[1]+=R(wave[phase]*(j+1)/(dir===1?9:4))
       pt[0]+=R(wave[(phase+4)%16]*(j+1)/7)+(dir===1?j+1:0)
      }
     }
     for(const pt of [a,b,c,d,e])if(pt[1]>68)pt[1]=68
     const ribbonPts=[a,b,c,d,e]
     if(spin>=25){
      ribbon(ribbonPts,4,berry);ribbon(ribbonPts.map(([z,q])=>[z,q-1]),2,dir<0?petal:ruby)
      g.line(...d,...e,peach)
      g.poly([e,[e[0]-4,e[1]+dir*3],[e[0]-3,e[1]],[e[0]-6,e[1]-dir*3],d],ruby)
      g.p(e[0],e[1],sun)
     }else{
      ribbon([a,b,c],3,berry);ribbon([a,b,c],1,petal)
     }
    }
   }
   g.line(ax,ay,tip,cy,deep,6);g.line(ax,ay-1,tip,cy-1,brass,4);
   g.line(ax,ay-2,tip,cy-2,gold);g.line(ax,ay,tip,cy,sun);
   g.oval(ax+2,ay,3,4,deep);g.oval(ax+2,ay-1,2,3,berry);
   g.line(ax+2,ay-3,ax+2,ay+1,gold)
   if(spin>=4){
    const ratio=[0,0,0,1,3,5,7,8,8,7,7,7,7,4,2][i]
    const hub=rel(-depth-3,0)
    // Upper leaves lead the deployment. The lower train closes a beat later.
    const rim=(j)=>{
      const s=j<0?-1:1,lead=(i>=3&&i<=5?-1:i>=11&&i<=13?1:0)
      const length=s<0?spin+lead*s*Math.min(6,spin*.5):Math.min(68-cy,spin+lead*s*Math.min(6,spin*.5))
      const t=Math.abs(j)
      return rel(-depth+[6,6,4,0][t]*ratio/7+tilt*j*.6,s*length*[0,.38,.74,1][t])
    }
    const ribs=[-3,-2,-1,0,1,2,3].map(rim)
    if(spin>9){
     for(const j of [0,1,5,6]){
      const [rx,ry]=ribs[j]
      g.line(...hub,rx+4,ry,brass,2)
      g.line(hub[0]+1,hub[1]-1,rx+5,ry-1,sun)
     }
     g.line(hub[0]-1,hub[1]-3,hub[0]-1,hub[1]+3,deep,3)
     g.line(hub[0]-1,hub[1]-3,hub[0]-1,hub[1]+3,sun)
    }
    const crown=rel(0,0)
    const outer=[rim(-3),rel(-depth*.47,-spin*.84),rel(-depth*.15,-spin*.47),crown,rel(-depth*.15,Math.min(68-cy,spin)*.47),rel(-depth*.47,Math.min(68-cy,spin)*.84),rim(3)]
    const mix=(a,b,w)=>a.map((n,k)=>R(n*(1-w)+b[k]*w))
    const P=(pts,c)=>g.poly(pts,c)
    // Six facets carry dark reverse folds and scalloped, gold-edged hems.
    for(let j=0;j<6;j++){
     const a=ribs[j],b=ribs[j+1],c=outer[j+1],d=outer[j]
     const middle=mix(a,b,.5),hem=[middle[0]+R(ratio*.45),middle[1]]
     const glint=mix(c,d,.5),r=mix(hem,glint,.65)
     const base=[petal,ruby,berry,ruby,berry,ruby][j]
     P([a,d,c,b,hem],base)
     P([a,d,mix(d,c,.3),r,mix(hem,a,.36)],j<3?peach:petal)
     P([hem,r,mix(b,c,.73),b],j%2?berry:ruby)
     if(spin>=18){
      const seams=[a,hem,b]
      path(seams,deep,3);path(seams,gold)
      if(j===2||j===3){
       const [u,v]=mix(hem,glint,.43)
       g.oval(u,v,1,1,peach);g.p(u,v,cream)
      }
     }
     g.line(...a,...d,j<3?light:sun)
    }
    path(outer,berry,3);path(outer,light,2)
    if(spin>=16)for(const [j,[u,v]]of ribs.entries()){
      g.oval(u,v,2,2,brass);g.oval(u,v-1,1,1,gold);g.p(u,v-2,cream)
      if((j===1||j===5)&&spin>=26){
       const direction=j===1?-1:1
       const swing=hold?[0,0,1,1,2,2,1,1,0,-1,-1,-2,-2,-1,-1,0][(beat+(j===1?0:3))%16]:0
       const q=u-4+R(tilt*.9)+swing,s=v+direction*5
       path([[u,v],[q,v],[q,s]],sun)
       g.oval(q,s,1,2,peach);g.p(q,s,cream)
      }
    }
    if(spin>=25){
     const [u,v]=rel(-depth*.43,0)
     // Jewel, inset bezel, paired flecks of specular light.
     g.oval(u,v,8,7,berry);g.oval(u,v,7,6,brass);g.oval(u,v-1,7,6,gold)
     g.oval(u,v,6,5,deep);heart(u,v,2,light,i===7?cream:hot)
     g.p(u+3,v-2,cream);g.p(u,v+6,sun)
     if(hold&&beat>=3&&beat<=8){
      const glint=beat-3
      g.line(u-5+glint,v+1,u-2+glint,v-3,flare)
      if(glint>0&&glint<5)spark(u-5+2*glint,v-3,glint===2?2:1,cream,cream)
     }
    }
   }else if(i>0){
    g.poly([[ax+4,ay-2],[tip-2,cy-3],[tip,cy],[tip-2,cy+3],[ax+4,ay+2]],berry)
    g.line(ax+4,ay-1,tip,cy-2,petal,2)
   }
   if(i>0){
    g.oval(tip,cy,Math.min(3,collar+1),Math.min(5,collar+1),brass)
    g.oval(tip+1,cy-1,1,Math.min(3,collar+1),gold)
    g.p(tip+1,cy-2,cream)
   }
   if(i>=4&&i<7){
    const q=i-4
    spark(tip-6,cy-8-q*8,1+q,peach,cream)
    spark(tip-8,cy+10+q*6,2,sun,cream)
   }
   if(i===7||i===8){
    const u=tip+4,v=cy
    if(i===7){
     g.poly([[u-9,v-9],[u,v-5],[u+8,v-21],[u+6,v-4],[u+20,v-10],[u+8,v+1],[u+24,v+9],[u+4,v+7],[u+5,v+22],[u-1,v+6],[u-8,v+11],[u-4,v]],hot)
     g.poly([[u-7,v-8],[u+1,v-3],[u+7,v-15],[u+4,v-1],[u+16,v-8],[u+5,v+1],[u+17,v+7],[u+2,v+4],[u+3,v+15],[u-2,v+3],[u-7,v+8],[u-4,v]],cream)
     spark(u+3,v,5,peach,cream)
    }else{
     path([[u-3,v-17],[u+4,v-9],[u+6,v-2],[u+5,v+9],[u-3,v+17]],flare,3)
     path([[u-4,v-15],[u+3,v-9],[u+5,v-2],[u+4,v+9],[u-3,v+17]],cream)
     heart(u+12,v-1,2,cream,peach)
    }
   }
   if(!hold&&i>=8&&i<=13){
    const t=i-8
    for(const [u,v,dx,dy,s]of [[89,31,4,-5,2],[91,41,3,2,1],[81,15,3,-6,1],[73,56,5,2,0],[73,23,5,-3,0]]){
     const a=u+dx*t,b=R(v+dy*t+t*t*.32)
     if(t===0&&s===2)continue
     if(t<2)g.line(a-dx,b-dy,a,b,peach,2)
     if(t<4)heart(a,b,Math.max(0,s-(t>2?1:0)),t===0?cream:flare,peach,false)
     else if(s)spark(a,b,t===4?2:1,sun,cream)
    }
   }
   if(i===14)spark(tip+4,cy-3,2)
 }
}
