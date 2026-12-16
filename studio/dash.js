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
  defend:[
    [-1,1,0,0,0,0,1,0],[-3,3,-1,-1,0,1,2,1],[-4,5,-2,-2,0,2,4,2],[-3,6,-2,-2,1,3,6,2],
    [-1,6,-1,-2,1,4,8,1],[0,5,0,-1,1,5,10,1],[0,5,0,-1,1,5,12,1],[-2,6,-1,-2,1,4,14,1],
    [-1,6,-1,-2,1,4,0,1],[0,5,0,-1,1,4,2,1],[0,4,0,-1,1,3,5,1],[-1,2,1,0,0,2,8,0],
    [-1,0,1,1,0,1,12,0],[0,0,0,0,0,0,0,0]
  ]
};
module.exports=function(g,a,i) {
 const [x,y,jet,bob,nod,fin,tick,thrust]=poses[a][i];
 const idle=a==='idle',run=a==='walk',hit=a==='hurt',dash=a==='attack',guard=a==='defend';
 const blink=(idle&&[9,10].includes(i))||(hit&&i<5)||(dash&&i>=7&&i<=10);
 const stop=(idle&&!i)||(!run&&!idle&&i===poses[a].length-1);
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
 else if(run){blade(true,far[(i+8)%16]); blade(false,near[i]);}
 else {
    const rear= dash?[0,0,0,0,0,0,1,6,16,25,29,27,20,9,2,0,0,0,0,0][i]:0;
    const lift=dash?[0,0,0,0,0,0,0,3,8,11,12,10,6,1,0,0,0,0,0,0][i]:hit?[0,3,6,3,0,0,0,0,0,0][i]:0;
    const brace=guard?[1,2,4,5,6,7,7,7,7,6,5,3,1,0][i]:0;
    const bodyFollow=dash?x:hit?round(x*.55):0;
    blade(true,[39+x-round(rear*.52),55+y,45+bodyFollow-rear,63-lift,66+bodyFollow-rear+brace,69-lift]);
    blade(false,[17+x-round(rear*.38)-round(brace*.5),48+y,19+bodyFollow-rear,62-lift,29+bodyFollow-rear-brace,69-lift]);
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
 const snout=guard?[0,1,1,2,3,3,3,2,2,2,2,1,0,0][i]:dash?[-1,-1,-2,-3,-3,-3,-2,1,3,4,4,3,2,1,1,0,-1,0,0,0][i]:0;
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
 g.part(33,12,49,23,x+(hit&&i<4?1:0),y+nod,(X,Y,C)=>head(X,Y)&&C!==rose&&C!==shadow);
 g.part(22,36,42,55,x+arm,armY,pod);
 if(snout!==0)g.rect(62+x,10+y,66+x,15+y,clay);
 g.part(62,10,75,15,x+snout,y);
 if(blink){
    const S=x+(hit&&i<4?1:0);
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
 if(guard&&i>=1&&i<=12){
   // A hard-light deflector unfurls down from the nose and up from the wrist.
   const stage=[0,1,2,4,6,8,9,9,9,8,6,4,2,0][i], U=76+x+snout,Y=y+12;
   const arc=[[0,0],[6,4],[9,10],[10,20],[9,29],[6,38],[0,44],[-10,47],[-25,47],[-33,44]].map(([u,v])=>[u+U,v+Y]);
   spark(U,Y,i>4&&i<10?2:1);
   if(i>=3) {
     stroke([[x+arm+40,armY+53],[x+arm+43,armY+56],[U-33,Y+44]],jade,2);
     spark(U-33,Y+44,1);
   }
   const draw=(p)=>{if(p.length<2)return;stroke(p,jade,3);stroke(p,aqua,2);stroke(p,citrine)};
   draw(arc.slice(0,stage+1));draw(arc.slice(Math.max(0,10-stage)));
   const j=stage<6?stage:Math.max(1,(i-4)*2-1)%9;
   spark(...arc[j],2,paper,aqua);
   if(stage>=6) {
     stroke([[U+2,Y+9],[U+5,Y+16],[U+5,Y+23]],jade,2);
     stroke([[U+4,Y+29],[U+2,Y+35],[U-3,Y+40]],jade,2);
     if(i===7||i===8) {
        spark(U+9,Y+25,i===7?5:3,paper,gold);
        stroke([[U+15,Y+20],[U+20,Y+17]],gold,2);stroke([[U+15,Y+30],[U+20,Y+33]],gold,2)
     }
   }
 }
};
