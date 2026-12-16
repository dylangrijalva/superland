// Dash — sprung carbon runners and a contra-rotating flywheel.
// Keys are in the original pixel grid. Foot contacts stay fixed along y=69.
const ink='#181c20', shadow='#0f3c33', jade='#24814c', lime='#94c640', gold='#fec035', paper='#fbf7f4', 
      clay='#935b50', umber='#5c3927', tan='#b8917c', rose='#b34e79', citrine='#def778', aqua='#61d396';
const round=Math.round;
const poses={
  //  cab x, y, turbine travel, suspension, pilot nod, front fin, flywheel tick, throttle
  idle:[
    [0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0],[0,-1,0,1,0,0,2,0],[0,-1,0,0,1,0,3,0],
    [0,-2,1,1,1,0,4,1],[0,-2,1,0,0,1,5,1],[0,-2,0,0,0,1,6,1],[0,-1,0,-1,0,1,7,0],
    [0,-1,0,0,0,0,8,0],[0,0,-1,0,0,0,9,0],[0,0,-1,0,0,0,10,0],[0,1,0,0,0,-1,11,0],
    [0,1,0,-1,-1,-1,12,0],[0,1,0,0,-1,0,13,0],[0,0,0,1,0,0,14,0],[0,0,0,0,0,0,15,0]
  ],
  walk:[
    [1,1,-1,0,0,-1,0,1],[2,3,-1,0,-1,-2,2,1],[2,3,0,-1,0,-2,4,2],[1,1,1,0,1,-1,6,2],
    [0,-1,1,1,1,0,8,2],[-1,-3,1,1,1,1,10,2],[-1,-3,0,0,0,2,12,1],[0,-2,0,0,0,1,14,1],
    [1,1,-1,-1,-1,1,0,1],[2,3,-1,-2,-1,2,2,1],[1,3,0,-1,0,2,4,2],[0,1,1,1,1,1,6,2],
    [-1,-1,1,1,1,0,8,2],[-2,-3,1,1,1,-1,10,2],[-2,-3,0,0,0,-2,12,1],[-1,-2,0,0,0,-1,14,1]
  ],
  attack:[
    [-1,0,0,0,0,0,1,1],[-3,1,-1,0,0,0,3,2],[-6,3,-1,-1,-1,1,5,3],[-8,5,-1,-2,-1,1,8,4],
    [-9,6,-2,-2,0,2,11,6],[-9,6,-3,-2,0,2,14,8],[-6,4,-2,-1,1,1,2,12],[5,-1,1,1,1,-1,6,19],
    [18,-6,2,2,1,-3,11,28],[22,-8,2,1,0,-3,2,32],[23,-8,1,0,0,-2,9,31],[22,-7,1,0,-1,-1,15,24],
    [20,-4,0,1,-1,0,3,15],[16,1,-1,0,-1,1,6,8],[10,4,-2,-2,-1,2,9,5],[5,3,-1,-2,0,1,11,3],
    [1,1,0,-1,1,1,13,2],[-1,-1,1,1,1,0,14,1],[-1,0,0,1,0,0,15,0],[0,0,0,0,0,0,0,0]
  ],
  hurt:[
    [-4,-1,1,0,0,1,13,1],[-10,-4,3,2,1,2,9,0],[-13,-5,3,3,1,2,6,0],[-12,-1,2,2,0,1,4,0],
    [-9,4,-2,-2,-1,-1,3,0],[-7,5,-2,-2,-1,-2,2,0],[-4,2,0,-1,0,0,1,2],[-1,-1,1,1,1,1,0,1],
    [1,0,0,1,0,1,15,0],[0,0,0,0,0,0,0,0]
  ],
  // Shoulder and counterweight move against the spring while both shoes stay set.
  // Match the spread of the deployed assembly after the ricochet, at defend 11.
  defend_idle:[
    [-2,2,1,0,0,3,6,8],[-2,2,1,0,0,3,7,7],[-2,2,0,0,0,3,8,6],[-2,1,0,1,0,3,9,6],
    [-2,1,0,1,0,3,10,5],[-2,1,0,1,1,3,11,5],[-2,0,1,1,1,3,12,6],[-2,0,1,1,1,3,13,7],
    [-2,0,1,0,1,3,14,8],[-2,1,1,0,0,3,15,8],[-2,1,1,0,0,3,0,7],[-2,1,1,0,0,3,1,6],
    [-2,2,0,-1,0,3,2,5],[-2,2,0,-1,0,3,3,5],[-2,2,0,0,0,3,4,6],[-2,2,1,0,0,3,5,7]
  ],
  // Heel plant, charge, fan lock, parry, recoil, counter-thrust and vent.
  defend:[
    [-1,0,0,0,0,0,1,0], [-3,2,-1,-1,0,1,3,0], [-6,5,-2,-2,1,2,5,1],
    [-5,6,-2,-2,1,4,9,2], [-2,4,-1,0,1,5,14,4], [1,2,0,1,0,6,4,6],
    [3,1,1,1,0,7,11,8], [1,2,1,0,0,6,3,10], [-6,6,-1,-1,1,4,12,15],
    [-9,8,-3,-2,2,3,5,17], [-7,6,-2,-1,1,3,14,13], [-2,2,1,0,0,3,6,8],
    [0,0,2,1,0,2,11,4], [1,-1,1,1,-1,1,14,2], [0,-1,0,0,0,0,15,1],
    [0,0,0,0,0,0,0,0]
  ]
};
module.exports=function(g,a,i) {
 const [x,y,jet,bob,nod,fin,tick,thrust]=poses[a][i];
 // Share the locked links from defend 11. Secondary motion has a separate clock.
 const holding=a==='defend_idle', cycle=i;
 if(holding)i=11;
 const idle=a==='idle',run=a==='walk',hit=a==='hurt',dash=a==='attack',guard=a==='defend'||holding;
 const blink=holding?cycle===12:(idle&&[9,10].includes(i))||(hit&&i<5)||(dash&&i>=7&&i<=10)||(guard&&i>=7&&i<=9);
 const stop=!holding&&((idle&&!i)||(!run&&!idle&&i===poses[a].length-1));
 const dot=(X,Y,c)=>g.p(X,Y,c);
 const stroke=(p,c,w=1)=>{for(let j=1;j<p.length;j++)g.line(...p[j-1],...p[j],c,w)};
 const spark=(u,v,r,C=paper,D=citrine)=>{
    g.line(u-r,v,u+r,v,D);g.line(u,v-r-1,u,v+r+1,D); if(r>=3)g.rect(u-1,v-1,u+1,v+1,C);dot(u,v,C);
 };
 if(stop){g.part(0,0,75,69); return}

 // The outer spring has a long foot. The inner spring folds much tighter.
 // Hock, heel, runner-tip key positions. Opposite contacts are eight cels apart.
 const near=[
   [23,51,29,64,43,69],[22,53,25,64,40,69],[20,54,22,64,37,69],[18,53,19,63,34,69],
   [16,51,16,63,31,69],[14,49,13,63,28,69],[12,48,11,62,25,69],[11,48,9,61,22,69],
   [10,50,7,60,19,69],[9,51,4,58,16,66],[10,49,6,55,15,62],[12,46,10,53,19,58],
   [15,44,16,52,26,57],[19,43,23,53,34,58],[22,44,28,56,41,61],[23,47,31,60,45,65]
 ];
 const far=[
   [48,54,56,64,75,69],[47,55,52,64,72,69],[46,56,48,64,69,69],[44,55,45,64,66,69],
   [42,53,42,63,63,69],[39,52,39,62,60,69],[36,51,36,62,57,69],[34,51,33,62,54,69],
   [32,52,30,61,51,69],[29,54,26,60,46,66],[28,52,24,58,40,63],[30,50,28,55,40,59],
   [33,48,34,54,47,58],[37,47,40,54,56,58],[42,48,47,56,65,61],[46,51,54,60,73,65]
 ];
 function blade(farSide,keys) {
   const [k,v,h,b,t,e]=keys;
   const m=farSide?42+x:24+x+fin, n=farSide?49+y:43+y+bob;
   const z=farSide?6:5;
   // Articulated trailing hock and pneumatic return rod.
   g.poly([[m-2,n-1],[m+4,n+1],[k+z,v+4],[k+1,v+4],[k-1,v],[k+1,v-3]],ink);
   stroke([[m+5,n+2],[k+z,v+3],[k+2,v+3],[k,v],[k+1,v-3],[m,n-2]],shadow);
   stroke([[k+3,v],[m+6,n+6]],shadow,2);
   if(!farSide)stroke([[m-1,n],[k+3,v-1]],jade);
   // Four separately keyed bends preserve the rake at contact and at toe-off.
   const elbowX=round((k+h)/2)-1,elbowY=round((v+b)/2);
   const B=[[k,v],[elbowX,elbowY],[h,b],[h+2,b+3],[t-6,e],[t-5,e]];
   const T=[[k+3,v],[elbowX+3,elbowY],[h+3,b-1],[h+6,b+1],[t-3,e-2],[t,e-2]];
   g.poly([...B,[t,e],...T.slice().reverse()],ink);
   stroke(B,shadow);stroke(T,umber,2);stroke(T.slice(2),clay,2);
   g.line(t-2,e-2,t,e-2,clay);g.line(t,e-1,t,e,shadow);dot(t-3,e,shadow);
   if(run||dash){g.line(t-4,e-2,t-2,e-2,tan)}
 }
 function idleSprings(){
   // Insert/remove one pixel on the straight section to keep feet registered.
   g.part(17,43,24,47,0,y);
   g.part(17,48,20,51,0,y);
   if(y<0)for(let j=52+y;j<52;j++)g.part(17,52,20,52,0,j-52);
   g.part(17,52,29,69,0,0,(X,Y)=>X<=22||Y>=63);
   // Rear strut
   g.part(39,51,44,56,0,y,(X,Y)=>X<=42);
   if(y<0)for(let j=57+y;j<57;j++)g.part(39,56,42,56,0,j-56);
   g.part(40,57,66,69,0,0,(X,Y)=>Y>=60||X<=45);
 }
 if(idle)idleSprings();
 else if(guard){
    // The two carbon runners decouple. The rear shoe steps back, then the
    // forward one locks. Both tips stay pinned during the impact.
    const [k,h,t,u,v,w]=[
      [17,19,29,39,45,66],[14,15,25,37,44,66],[9,8,19,35,44,66],
      [6,5,16,35,46,67],[5,4,16,39,50,70],[6,4,16,42,53,73],
      [7,4,16,44,55,74],[6,4,16,42,54,74],[0,1,16,35,48,74],
      [-3,0,16,32,45,74],[-1,1,16,34,47,74],[4,3,16,39,51,73],
      [9,7,19,42,51,71],[14,13,24,42,48,68],[16,17,28,40,46,66]
    ][i];
    const nearLift=[0,2,2,0,0,0,0,0,0,0,0,0,2,3,1][i];
    const farLift=holding?0:[0,0,0,1,2,1,0,0,0,0,0,1,1,0,0][i];
    blade(true,[u,54+y,v,63-farLift,w,69-farLift]);
    blade(false,[k,48+y,h,62-nearLift,t,69-nearLift]);
    if(i>1&&i<14){
      // Lock tread, heel strut and hard-stop joint.
      g.line(k+2,48+y,x+24,42+y,shadow,5);
      g.line(k+2,47+y,x+24,41+y,ink,3);
      g.line(k+2,46+y,x+24,40+y,jade);
      g.oval(k+2,48+y,4,4,shadow);g.oval(k+2,48+y,3,3,jade);
      g.oval(k+2,48+y,2,2,ink);dot(k+2,48+y,i===7?paper:gold);
      for(const [fx,lift] of [[t,nearLift],[w,farLift]]){
        g.line(fx-7,69-lift,fx+1,69-lift,shadow);
        g.line(fx-5,67-lift,fx-1,67-lift,i<6||i>10?tan:gold);
      }
    }
    if(!holding)for(const [frame,shoe] of [[3,8],[6,65],[8,8],[9,59]]){
      const d=i-frame;
      if(d>=0&&d<4){
        const X=shoe-5*d,Y=68-d;
        g.line(X-4,Y,X+2,Y,shadow,2);g.line(X-3,Y-1,X,Y-1,jade);
        g.line(X-8,Y-d,X-6,Y-d,d===1?lime:jade);
        dot(X-10,Y-2*d,d===2?gold:lime);
      }
    }
 }
 else if(run){blade(true,far[(i+8)%16]); blade(false,near[i]);}
 else {
    const rear= dash?[0,0,0,0,0,0,1,6,16,25,29,27,20,9,2,0,0,0,0,0][i]:0;
    const lift=dash?[0,0,0,0,0,0,0,3,8,11,12,10,6,1,0,0,0,0,0,0][i]:hit?[0,3,6,3,0,0,0,0,0,0][i]:0;
    const bodyFollow=dash?x:hit?round(x*.55):0;
    blade(true,[39+x-round(rear*.52),55+y,45+bodyFollow-rear,63-lift,66+bodyFollow-rear,69-lift]);
    blade(false,[17+x-round(rear*.38),48+y,19+bodyFollow-rear,62-lift,29+bodyFollow-rear,69-lift]);
 }
 // Dust and split sparks at braking, new contact, or forced skid.
 if(run||(dash&&i>=12)||(hit&&i>=4)) {
    const t=run?i%8:dash?i-12:i-4;
    const base=run?(i<8?25:55):dash?28:15;
    if(t<5)for(const [u,v,d,delay] of [[-1,1,3,0],[-3,2,5,1],[3,1,4,1],[1,3,2,2]]) {
       const q=t-delay;if(q<0||q>=3)continue;
       g.line(base+u-d*q-2+q,69-v*q,base+u-d*q,69-v*q,q==2?shadow:jade);
    }
 }
 const fly=jet+y;
 // Twin-core exhaust. A wind-up ring collapses into a long white flame.
 if(thrust) {
    const X=x+2,Y=fly+10, size=thrust, Z=X-size;
    if(thrust>3){
      const wide=thrust>=10?5:3;
      g.poly([[X,Y-wide],[Z+round(size*.45),Y-wide+1],[Z-3,Y-3],[Z+2,Y],[Z-6,Y+1],[Z+round(size*.43),Y+2],[Z,Y+wide],[X,Y+wide]],jade);
      g.poly([[X,Y-wide+1],[Z+3,Y-2],[Z+6,Y-1],[Z-2,Y],[Z+5,Y+1],[Z+1,Y+2],[X,Y+wide-1]],lime);
      g.poly([[X,Y-2],[Z+round(size*.28),Y],[X,Y+2]],citrine);
      g.line(X,Y,Z+round(size*.6),Y,paper);
      if(size>10){
        for(const [a1,a2,shift] of [[-6,9,1],[7,12,0],[11,6,-3],[-8,4,-6]])g.line(Z+shift,Y+a1,Z+shift+a2,Y+a1,(i+a1)%2?lime:aqua);
      }
    }else if(run||dash){
       g.line(X-size-3,Y,X-1,Y,lime);g.line(X-size-2,Y+1,X,Y+1,jade)
    }
 }

 // Nose bearing. The front cap slides on a solid piston when bracing.
 const snout=guard?[0,-1,-2,-3,-2,0,2,1,-2,-3,-2,0,1,1,0][i]:dash?[-1,-1,-2,-3,-3,-3,-2,1,3,4,4,3,2,1,1,0,-1,0,0,0][i]:0;
 const arm=guard?round(fin*.75):run?fin:dash?-round(Math.abs(fin)*.5):0;
 const armY=y+bob;
 const l=[25,24,23,23,23,23,23,24,24,25,26,27,27,28,29,32,32,31,32,33],
       r=[31,33,34,35,36,37,38,39,40,40,41,41,41,41,41,40,39,38,38,37];
 const pod=(X,Y)=>Y>=36&&Y<=55&&X>=l[Y-36]&&X<=r[Y-36];
 const back=(X,Y)=>Y<=22&&X<=31&&(Y<=20||X<=29);
 const head=(X,Y)=>Y>=12&&Y<=23&&X>=33&&X<=(Y>=19?49:47)&&!(Y<=14&&X>45);
 const front=(X,Y)=>X>=62&&Y>=10&&Y<=15;
 const rear=(X,Y)=>Y>=45&&X>=Math.max(41,42+(Y-51)*2)&&Y<=59&&X<=(Y<=51?44+(Y-45)*4:63);
 const frame=(X,Y)=>Y<=51&&!(Y>=43&&X<=23)&&!(Y>=47&&X<29);
 // Repaint surfaces that are occluded in the supplied stance.
 g.rect(x+30,y+10,x+49,y+25,ink);
 g.rect(x+46,y+14,x+50,y+21,ink);
 g.rect(x+19,y+15,x+33,y+23,ink);
 g.rect(x+48,y+19,x+54,y+22,ink);
 g.poly([[14+x,20+y],[31+x,19+y],[36+x,22+y],[39+x,28+y],[28+x,32+y],[18+x,30+y]],ink);
 g.poly([[x+24,y+37],[x+31,y+36],[x+49,y+49],[x+48,y+52],[x+38,y+51],[x+31,y+51],[x+25,y+46]],ink);
 g.poly([[24+x,36+y],[30+x,34+y],[45+x,42+y],[56+x,50+y],[46+x,51+y],[33+x,45+y],[24+x,43+y]],shadow);
 g.poly([[x+41,y+43],[x+63,y+49],[x+63,y+51],[x+47,y+51],[x+40,y+49]],ink);
 g.part(41,45,63,59,x-arm,y-bob,(X,Y)=>rear(X,Y)&&!pod(X,Y)&&!(Y>=54&&X<45));
 if(idle)g.rect(32,47+y,41,51+y,ink);
 if(idle) g.part(17,43,38,55,0,y,(X,Y)=>!pod(X,Y)&&X>=20&&(Y<49||X>21)&&X<39);
 g.part(18,47,32,53,x+arm,armY,(X,Y)=>X>=20&&X<l[Y-36]&&X>=20+(Y-48)*2&&X<=30);
 g.part(0,0,75,51,x,y,(X,Y)=>frame(X,Y)&&!back(X,Y)&&!head(X,Y)&&!front(X,Y)&&!pod(X,Y)&&!rear(X,Y));
 // The canopy strip above her hair is a fixed rail.
 g.part(33,12,47,15,x,y,(X,Y,C)=>C===shadow||C===rose);
 g.part(0,0,31,22,x,fly,back);
 const slip=holding?[-1,-1,-1,-1,0,0,0,0,0,0,0,-1,-1,-1,-1,-1][cycle]:guard?[0,-1,-2,-2,-1,0,1,1,2,0,-1,-1,-1,0,0][i]:0;
 g.part(33,12,49,23,x+slip+(hit&&i<4?1:0),y+nod,(X,Y,C)=>head(X,Y)&&C!==rose&&C!==shadow);
 g.part(22,36,42,55,x+arm,armY,pod);
 if(snout!==0)g.rect(62+x,10+y,66+x,15+y,clay);
 g.part(62,10,75,15,x+snout,y);
 if(blink){
    const S=x+slip+(hit&&i<4?1:0);
    for(const u of [40,44]){g.rect(S+u,y+nod+19,S+u+1,y+nod+20,tan);g.line(S+u-1,y+nod+20,S+u+1,y+nod+20,umber)}
 }
 if((idle&&i>=4&&i<=7)||(dash&&i>=2&&i<=12)) {
    const Z=idle?([1,2,2,1][i-4]):2;
    g.line(60+x,29+y,62+x,29+y-Z,tan,2);g.line(62+x,29+y-Z,63+x,30+y-Z,paper);
 }
 // Gloss moves around the turbine. Four intake shutters glow through the grill.
 const glint=[[26,8],[28,9],[29,11],[29,13],[29,15],[28,17],[27,18],[25,19],[23,19],[21,18],[20,17],[19,15],[19,13],[19,11],[20,9],[22,8]][tick];
 if(tick){dot(x+glint[0],fly+glint[1],gold);dot(x+glint[0],fly+glint[1]+1,tan)}
 if(thrust>0) {
    g.line(x+3,fly+10,x+9,fly+10,thrust===1?jade:lime);
    if(thrust>=3)g.line(x+2,fly+11,x+10,fly+11,citrine);
    if(thrust>=6)g.line(x+3,fly+9,x+9,fly+9,paper);
 }
 if(dash){
    const L=[0,0,0,0,1,2,3,6,10,11,10,8,5,3,2,0,0,0,0,0][i];
    const cx=x+75+snout,cy=y+12;
    if(L){
       if(L>=5){
         g.poly([[cx-14,cy-6],[cx+2,cy-3],[cx+L,cy],[cx+2,cy+4],[cx-14,cy+7],[cx-5,cy+3],[cx+2,cy],[cx-5,cy-3]],lime);
         g.poly([[cx-1,cy-2],[cx+L+2,cy],[cx-1,cy+2]],citrine);
         g.line(cx,cy,cx+L,cy,paper);
         const Q=round(L*.8);
         stroke([[cx-3,cy-Q-5],[cx+4,cy-Q],[cx+7,cy-Q+5],[cx+7,cy+Q],[cx+1,cy+Q+6],[cx-8,cy+Q+9]],aqua,2);
         stroke([[cx+3,cy+Q+5],[cx-4,cy+Q+8],[cx-15,cy+Q+10]],paper);
         stroke([[cx-5,cy-Q-5],[cx-15,cy-Q-8],[cx-34,cy-Q-10]],lime);
         const t=i-7;
         for(const [u,v,d,r] of [[-28,6,8,4],[-19,16,7,3],[-19,38,11,2],[-33,53,8,3],[-14,26,9,4],[-17,1,14,4]]){
            const X=x+u-t*r;g.line(X,y+v,X+d,y+v,(v%3)?jade:lime);
         }
       }
       spark(cx+2,cy,Math.min(L,4),paper,L>=7?gold:citrine);
    }
 }
 if(hit&&i<7){
    const dist=[1,6,11,15,18,21,24][i],cx=66,cy=32;
    for(let [dx,dy] of [[-1,-3],[2,-2],[4,1],[2,4],[0,3],[-3,2],[4,-4]]) {
      const u=cx+round(dx*dist/3),v=cy+round(dy*dist/3)+round(i*i*.3);
      if(i<4)g.line(u,v,u+dx,v+dy,i<2?gold:clay,2);
      if(i<5||dy<0)dot(u,v,i>=4?gold:paper);
    }
    if(i<=1)spark(cx,cy,6-i*3,paper,gold)
 }
 if(guard){
    // Slipstream. A three-vane starter folds out from the lower pod to catch
    // the drive coupling on the brow. Offsets are relative to the sprung cab.
    // Keep the spindle level on the flexing arm. Two blade passes in 16 ticks
    // put the next vane back at the starting point when the loop repeats.
    const [hubX,hubY,span,radius,twist,phase,lever]=holding?
      [82,25-y,35,15,3,(21+cycle)%24,cycle>=6&&cycle<=10?6:7]:[
      [41,51,0,0,0,0,0],[43,49,0,0,0,0,1],[48,46,0,0,0,0,3],
      [55,41,6,3,0,0,4],[67,34,16,7,2,1,6],[76,29,27,11,3,3,7],
      [80,26,32,14,5,6,7],[80,23,35,15,6,9,7],[79,21,35,16,7,12,5],
      [79,22,33,15,6,15,4],[81,22,34,15,5,18,5],[82,23,35,15,3,21,7],
      [78,27,27,11,2,0,6],[66,35,14,6,1,2,3],[49,45,3,2,0,3,1]
    ][i];
    const cx=x+hubX,cy=y+hubY;
    const shine=i===7||i===8, active=i>=5&&i<=11;
    // The pilot pulls down the long reverse lever. The aft flywheel charges
    // through a set of shutters that progressively choke on the rebound.
    if(lever){
      const A=60+x-round(lever*.7),B=30+y-lever;
      g.line(x+61,y+34,A,B,ink,3);g.line(x+61,y+33,A,B,clay);
      g.line(x+48+slip,y+28,A-1,B,umber,5);g.line(x+48+slip,y+27,A-1,B-1,rose,3);
      g.line(x+48+slip,y+26,A-2,B-2,clay);
      g.rect(A-2,B-2,A+1,B+1,tan);g.rect(A-2,B-2,A,B,paper);
      g.line(A+1,B-1,A+1,B+1,clay);g.line(A-1,B-3,A+1,B-3,gold);
      if(lever>4){
        g.line(39+x+slip,y+17+nod,41+x+slip,y+18+nod,clay);
        g.line(43+x+slip,y+18+nod,46+x+slip,y+17+nod,clay);
        g.line(x+40+slip,y+24+nod,x+44+slip,y+24+nod,umber);
      }
    }
    if(i>=2&&i<=13){
      const t=x+24,b=fly+13;
      g.oval(t,b,5,6,clay);g.oval(t,b,4,5,umber);g.oval(t,b,3,4,shadow);
      const vents=[[0,-5],[2,-4],[3,-2],[3,0],[3,2],[2,4],[0,5],[-2,4],[-3,2],[-3,0],[-3,-2],[-2,-4]];
      for(let a=0;a<12;a+=4){
        const [u,v]=vents[(phase+a)%12],[m,n]=vents[(phase+a+1)%12];
        g.line(t+round(m*.4),b+round(n*.4),t+u,b+v,active?lime:jade,2);
        dot(t+u,b+v,active?citrine:lime);
      }
      g.rect(t-1,b-1,t+1,b+1,shine?paper:gold);
    }
    if(i>=2&&i<=13){
      // The second link stays below the cockpit and foreshortens when the
      // runner hunkers down. Polished ram, lock collar and enamel outer shell.
      const u=x+arm+37,v=armY+47;
      const ex=x+round((hubX+42)*.5),ey=y+46+round((hubY-29)*.12);
      g.line(u,v,ex,ey,ink,10);g.line(u,v-2,ex,ey-2,shadow,7);
      g.line(u,v-3,ex,ey-3,jade,4);g.line(u,v-4,ex,ey-4,lime);
      g.line(ex,ey,cx,cy,ink,9);g.line(ex,ey-1,cx,cy-1,shadow,7);
      g.line(ex,ey-2,cx,cy-2,clay,4);g.line(ex,ey-3,cx,cy-3,tan,2);
      g.line(ex+1,ey-3,cx,cy-3,active?citrine:gold);
      if(ex-u>10){
        g.poly([[u-1,v-6],[u+6,v-6],[ex-4,ey-4],[ex-4,ey+1],[u+1,v+2]],jade);
        stroke([[u-1,v-5],[u+6,v-5],[ex-4,ey-3]],lime,2);
        g.line(u+1,v-4,u+5,v-4,shine?paper:citrine);
        for(let j=1;j<=3;j++){
          g.line(u+j*3-2,v-2,u+j*3-1,v,shadow);
          dot(u+j*3-1,v-2,shine?citrine:lime);
        }
      }
      g.oval(ex,ey,6,5,shadow);g.oval(ex,ey-1,5,4,jade);
      g.oval(ex,ey-1,3,3,ink);g.oval(ex,ey-1,2,2,active?aqua:lime);
      g.line(ex-3,ey-4,ex+1,ey-5,lime);dot(ex,ey-2,paper);
    }
    if(i===1||i===2||i===14){
      spark(x+74+snout,y+12,i===2?3:1);
      spark(cx,cy,2,paper,lime);
    }
    if(!span)return;
    // A 24-stop elliptical track drawn in perspective. Each curved vane has
    // separate leading bevel, shadow, and slipstream cutout, with a gap
    // between blade tips to show the blades tracking through the bearing.
    const track=[[0,-32],[4,-31],[8,-28],[11,-23],[13,-16],[15,-8],
       [15,0],[15,8],[13,16],[11,23],[8,28],[4,31],
       [0,32],[-4,31],[-8,28],[-11,23],[-13,16],[-15,8],
       [-15,0],[-15,-8],[-13,-16],[-11,-23],[-8,-28],[-4,-31]];
    function at(j,z=1,d=0){
       const [u,v]=track[(j+48)%24];
       return [cx+d+round(z*(u*radius/15-v*twist/32)),cy+round(v*z*span/32)]
    }
    function arc(start,steps,z,c,w=1,d=0){
       stroke(Array.from({length:steps+1},(_,n)=>at(start+n,z,d)),c,w)
    }
    function facet(pts,c,offset=0){
       g.poly(pts.map(([j,z])=>at(j,z,offset)),c)
    }
    if(span>7){
      const [u,v]=at(0,.7);
      const ax=x+73+snout,ay=y+12;
      if(i<12){
        stroke([[ax,ay],[u+1,ay],[u,v]],jade,3);stroke([[ax-1,ay-1],[u,ay-1],[u,v]],citrine);
        g.line(ax-4,ay-2,ax+1,ay-2,active?paper:lime);
      }
      arc(0,24,.87,shadow,4,-2);
      arc(0,24,.87,jade,2,-2);
      arc(0,24,.87,shine?paper:lime,1,-2);
      for(const j of [phase,phase+8,phase+16]){
        const blade=[[j-1,.19],[j+1,.62],[j+2,.9],[j+4,1],[j+7,.97],[j+5,.84],[j+4,.7],[j+3,.23]];
        facet(blade,shadow,-2);
        facet(blade,active?jade:shadow);
        facet([[j+1,.64],[j+2,.91],[j+4,1],[j+6,.98],[j+4,.81],[j+3,.54],[j+1,.24]],shine?citrine:lime);
        facet([[j+3,.54],[j+4,.8],[j+6,.97],[j+4,.71],[j+3,.25]],active?aqua:jade);
        arc(j+2,3,.97,active?paper:citrine);
        arc(j+1,2,.65,active?citrine:aqua);
        stroke([at(j+1,.34),at(j+2,.58),at(j+4,.85)],shine?paper:jade);
        dot(...at(j+4,.9),paper);
        if(active){
          arc(j+1,5,1.04,shine?paper:aqua,2);
          arc(j+1,3,1.08,citrine);
          arc(j+4,2,1.16,lime);
          dot(...at(j+7,1.16),citrine);
        }
      }
    }
    // Concentric lock rings and a white ceramic spindle.
    const r=span<12?2:span<22?4:6;
    g.oval(cx,cy,r,r+2,ink);g.oval(cx+1,cy,r-1,r+1,clay);
    g.oval(cx+2,cy-1,r-1,r,gold);g.oval(cx+3,cy,r-2,r-1,umber);
    g.oval(cx+3,cy,Math.max(1,r-3),r-2,shine?paper:active?citrine:jade);
    g.line(cx,cy-r,cx+3,cy-r,paper);
    if(active){
      g.oval(cx+3,cy,2,3,shine?citrine:jade);
      g.line(cx+3,cy-2,cx+4,cy-1,paper);
      g.line(cx+1,cy+5,cx+3,cy+5,tan);
    }
    if(active){
      // Thin ribbons of exhaust spiral over the cowl and clear the cockpit.
      const sweep=holding?[3,4,5,5,4,3,2,2,2,3,4,4,3,2,2,2][cycle]:[0,1,3,6,8,6,3][i-5];
      const [a1,b1]=at(1,1.08),[a2,b2]=at(12,1.05);
      stroke([[a1,b1],[a1-8,b1-1],[a1-18-sweep,b1+1],[a1-24-sweep,b1+4]],aqua);
      stroke([[a1-7,b1-3],[a1-15-sweep,b1-2]],citrine);
      stroke([[a2,b2],[a2-11,b2+1],[a2-19-sweep,b2-2]],jade);
      if(holding){
        // Condensation catches the light as each blade clears the top of the rim.
        for(const j of [phase+3,phase+11,phase+19]){
          if(j%24<=4||j%24>=21){
            arc(j-1,2,1.04,1<=j%24&&j%24<=3?paper:citrine);
            dot(...at(j,1.09),paper);
          }
        }
        const wake=cycle%8;
        if(wake<6)g.line(a1-20-wake*3,b1+5,a1-17-wake*3,b1+4,wake<3?aqua:jade);
      }else{
        spark(...at(phase+3,1.06),i===7?3:1,paper,citrine);
        spark(...at(phase+14,1.04),1,paper,aqua);
      }
    }
    if(i===6){
      g.poly([[102,cy],[108,cy-2],[114,cy-1],[111,cy],[114,cy+2],[108,cy+2]],gold);g.line(105,cy,113,cy,paper);
    }
    if(i===7||i===8){
      const U=cx+radius,V=cy-(i===8?6:1);
      const burst=[[U-7,V-5],[U-3,V-2],[U-5,V-15],[U+1,V-6],[U+12,V-18],[U+5,V-4],
        [U+16,V-6],[U+6,V],[U+15,V+4],[U+4,V+3],[U+7,V+12],[U,V+4],[U-6,V+9],[U-3,V+2],[U-10,V+1],[U-4,V-1]];
      g.poly(burst,i===7?gold:citrine);
      g.poly([[U-3,V-11],[U+1,V-3],[U+7,V-10],[U+3,V-2],[U+11,V-3],[U+4,V],[U+8,V+3],[U+1,V+2],[U+3,V+8],[U-2,V+2],[U-7,V],[U-2,V-1]],paper);
    }
    if(!holding&&i>=8&&i<=12){
      const q=i-8;
      // Reflected charge tears up and outward. A second spray ricochets
      // from the lower rim a beat later, then breaks into single pixels.
      const U=[102,106,110,112,113][q],V=[18,4,-8,-17,-24][q];
      if(q<3){
        g.poly([[U-8,V+14],[U-2,V],[U+3,V-5],[U+1,V+3]],gold);
        g.line(U-4,V+7,U+2,V-4,paper,2);
      }else spark(U,V,1,paper,gold);
      for(const [a,b,c,d] of [[99,23,3,-5],[92,21,2,-8],[98,34,4,2],[93,42,2,5],[89,48,1,5],[97,30,4,-2]]){
        const u=a+q*c,v=b+q*d+round(q*q*.25)-3;
        if(q<3)g.line(u-c,v-d,u,v,q===0?paper:gold,q===0?2:1);
        if(q===2||q===3)spark(u,v,1,paper,citrine);
        if(q===4)dot(u,v,lime);
      }
    }
 }
};
