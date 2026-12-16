// Three 1× parallax plates. The sun, stars and sea are drawn live by the sky shader.
// Run with "node skyline.js [output directory]" to prepare the GameMaker imports.
const {PNG} = require('pngjs')
const fs = require('node:fs'), path = require('node:path')
const output = process.argv[2] || '/tmp/superland-art'
const W = 704, H = 360, sun = 429, horizon = 213
fs.mkdirSync(output,{recursive:true})
let image, seed
function layer(s) { image = new PNG({width:W,height:H}); seed=s }
function save(name) { fs.writeFileSync(path.join(output,name+'.png'), PNG.sync.write(image)) }
function rnd(n) {
  seed = (Math.imul(1664525,seed)+1013904223) >>> 0
  return Math.floor(seed*n/4294967296)
}
function mix(a,b,t) {
  t=Math.min(1,Math.max(t,0))
  const ch=i=>Math.round(((a>>i)&255)*(1-t)+((b>>i)&255)*t)<<i
  return ch(16)|ch(8)|ch(0)
}
function dot(x,y,c) {
  if(x>=0&&x<W&&y>=0&&y<H) image.data.writeUInt32BE((c*256+255)>>>0,4*(y*W+x))
}
function box(x,y,w,h,c) {
  for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)dot(i,j,c)
}
function line(x,y,u,v,c) {
  const n=Math.max(Math.abs(x-u),Math.abs(y-v))||1
  for(let i=0;i<=n;i++) dot(x+Math.round((u-x)*i/n),y+Math.round((v-y)*i/n),c)
}
// A hand-placed silhouette, with small, progressively finer broken steps.
function edge(points,fuzz=1) {
  const a=[]
  function split(x,y,u,v) {
    a[x]=Math.round(y); a[u]=Math.round(v)
    if(u-x<2)return
    const mid=(x+u)>>1, noise=(rnd(201)-100)*.01*Math.min(3,Math.sqrt(u-x)*.38)*fuzz
    const z=(y+v)*.5+noise
    split(x,y,mid,z); split(mid,z,u,v)
  }
  for(let i=2;i<points.length;i+=2)split(...points.slice(i-2,i+2))
  return a
}
// Wind shears the cloud decks into long horizontal bands. Their broken lower
// edges catch the sunset; a second, darker bank sits over the backlit faces.
layer(72)
function bank(top,bottom,palette) {
  const upper=edge(top,1.6), lower=edge(bottom,.9)
  const [shade,body,light,rim]=palette
  const start=top[0],end=top.at(-2), face=edge(top,2.1)
  for(let x=start;x<=end;x++) {
    const y=upper[x], z=lower[x]
    if(z<y)continue
    const cut=Math.min(z,Math.round(face[x]*.38+z*.62))
    const f=x+(x<sun?4:-4)
    const lit=upper[f]>y+1
    box(x,y,1,z-y+1,shade)
    box(x,cut,1,z-cut+1,body)
    if(z-y>=2)box(x,Math.min(z,cut+2),1,Math.max(1,z-cut-1),light)
    if(z-y<2||lit||lower[x-3]<z||rnd(6)===0)dot(x,z,rim)
    if(lit&&z-y>4)box(x,y,1,Math.min(z-y,upper[f]-y),body)
  }
  for(let i=0;i<(end-start)/6;i++) {
    const x=start+rnd(end-start), y=lower[x]+rnd(6)-2
    const c=rnd(3)?light:rim
    box(x-rnd(13),y,3+rnd(19),1,c)
    if(!rnd(3))box(x+17,y,1+rnd(5),1,c)
  }
}
const cool=[0x47336f,0x724486,0x965292,0xd26aa1]
const mauve=[0x684588,0x95508c,0xd46698,0xf591a2]
const rose=[0xab518a,0xd66691,0xfc8999,0xffafa0]
const apricot=[0xe86a87,0xf98c8b,0xffad8c,0xffd497]
bank([0,36,26,40,38,49,50,47,92,54,124,55,159,61],
     [0,53,49,53,64,60,159,61],cool)
bank([486,60,538,56,558,54,573,47,590,49,609,32,624,29,643,33,652,27,664,26,675,18,703,13],
     [486,60,553,59,589,62,618,54,677,52,703,49],cool)
bank([0,85,34,69,57,68,74,72,87,83,103,78,124,80,144,92,167,91,186,98,263,104],
     [0,115,32,113,69,111,123,108,169,110,204,105,263,104],mauve)
bank([183,79,226,75,241,71,254,73,264,68,278,67,292,72,319,75,358,78],
     [183,79,244,80,266,78,278,81,304,78,358,78],mauve)
bank([493,105,548,98,571,95,590,98,615,83,635,82,652,88,679,75,703,73],
     [493,105,558,103,630,110,674,103,703,103],mauve)
bank([0,116,39,113,65,121,96,123,127,133,178,139],
     [0,147,43,143,78,149,126,141,178,139],rose)
bank([230,142,276,139,311,130,329,133,340,137,355,135,373,139,398,140],
     [230,142,275,145,311,147,334,142,380,143,398,140],rose)
bank([468,161,517,155,538,153,567,142,585,144,601,134,630,132,659,124,680,129,703,119],
     [468,161,501,164,549,161,562,165,627,159,673,164,703,159],apricot)
for(const [x,y,n,c] of [[157,43,35,0x815395],[405,59,54,0x9b5999],[272,88,34,0xe478a8],[347,107,47,0xf989a5],[445,126,59,0xffafb0],[165,127,88,0xffa39c],[559,68,66,0xd474a6],[315,160,74,0xffbd8d],[79,155,54,0xffb097]]) {
  for(let k=0;k<8;k++)box(x+rnd(n),y+rnd(6),2+rnd(25),1,c)
}
save('clouds')

layer(179)
// Sunward ridges turn from blue-violet to warm apricot in the marine haze.
function haze(x) {return Math.round(Math.max(0,1-Math.abs(x-sun)/200)*32)/32}
function mountain(points,shade,lit,fog) {
  const ridge=edge(points,1.8)
  for(let x=0;x<W;x++) {
    const t=haze(x)*.82
    const c=mix(shade,fog,t), l=mix(lit,fog,t)
    box(x,ridge[x],1,horizon-ridge[x],c)
    const sign=x<sun?1:-1
    const d=(ridge[x+sign*11]||0)-ridge[x]
    if(d>0) {
      const h=Math.min(15,Math.round(d*.75)+rnd(2))
      line(x,ridge[x],x-sign*Math.round(h*.74),ridge[x]+h,l)
    }
  }
}
mountain([0,133,22,143,34,139,57,153,110,143,131,149,191,134,250,162,266,158,296,175,319,162,341,171,380,181,412,180,435,186,456,181,480,184,499,171,510,175,526,168,565,159,597,145,614,149,646,137,652,142,678,136,703,118],0xae5886,0xe2768a,0xffb07f)
mountain([0,159,56,139,108,158,122,155,164,175,213,166,238,175,278,170,292,178,356,186,372,181,423,194,452,189,471,191,522,169,544,175,584,158,610,171,657,142,688,150,703,148],0x85518a,0xc16185,0xff9674)
const windowLight=[0xffb693,0xff9b85,0xff829a,0xe68ca6,0x74e6ec]
function building(x,y,w,c,facade,detail) {
  const h=horizon-y,lit=x<sun
  const side=Math.ceil(w*.3),sx=lit?x+w-side:x
  box(x,y,w,h,c)
  box(sx,y,side,h,facade)
  if(w>=7) {
    box(x+1+rnd(w-4),y-1-rnd(2),3,3,c)
    if(!rnd(3))box(x+rnd(w),y-4,1,5,c)
  }
  if(!detail)return
  const trim=mix(facade,0xff957f,.5)
  const glow=mix(c,windowLight[rnd(5)],.71)
  if(!rnd(2))box(lit?x+w-1:x,y,1,4+rnd(h/2),trim)
  const step=3+rnd(3), full=!rnd(3)
  for(let j=y+3;j<horizon-1;j+=step) {
    if(rnd(3))box(x,j,w,1,mix(c,facade,.52))
    if(full&&!rnd(4))box(x+1,j,w-2,1,glow)
    else for(let k=1;k<w-2;k+=3)if(!rnd(7))box(x+k,j,1+rnd(2),1,glow)
  }
}
function skyline(min,max,shade,lit,detail) {
  for(let x=-2;x<W;) {
    const t=haze(x), w=min+rnd(max-min)
    const y=Math.min(206,Math.round(166+19*t+rnd(24)+(detail?9:0)))
    const fog=t*(detail ? .72 : .88)
    building(x,y,w,mix(shade,0xff997a,fog),mix(lit,0xffb881,fog),detail)
    x+=w-1+rnd(4)
  }
}
skyline(3,10,0x6a437a,0xaf527f,false)
skyline(5,15,0x47356c,0x804880,true)
function beacon(x,y) {
  box(x-1,y,3,1,0xff517d)
  box(x,y-1,1,3,0xff517d)
  dot(x,y,0xffffb1)
}
// Narrow stacked arcology, sun-facing glazed stairwell and two aerial arrays.
function needle(x,y) {
  const dark=0x453263,wall=0x684283,lit=0xc26291
  box(x-1,y-26,2,36,dark)
  box(x,y-25,1,22,lit)
  for(let i=0;i<3;i++)box(x-2,y-16+i*4,5,1,dark)
  beacon(x,y-26)
  box(x-3,y-7,7,9,dark)
  box(x-2,y-5,4,1,0xf58caf)
  box(x+2,y-7,2,7,lit)
  box(x-5,y,11,15,dark)
  box(x+2,y,4,15,lit)
  box(x-4,y+3,3,10,wall)
  box(x-3,y+6,1,5,0xfba99c)
  for(let i=0;i<2;i++) {
    const yy=y+12+i*5
    box(x-12,yy,26,3,dark)
    box(x-9,yy-1,20,5,dark)
    box(x+4,yy-1,8,3,lit)
    box(x-9,yy,19,1,0xff8e9c)
    box(x-9,yy,6,1,0xffc69d)
    box(x+6,yy,7,1,0xffefac)
  }
  for(let k=0;k<2;k++) {
    const sx=x-9+18*k
    line(sx,y+11,sx,y+4-k*6,dark)
    dot(sx,y+4-k*6,0xff998d)
    line(sx,y+20,sx+(k?-4:4),y+30,dark)
  }
  box(x-6,y+21,13,64,dark)
  box(x+1,y+21,6,65,wall)
  box(x+5,y+21,2,43,lit)
  for(let i=0;i<8;i++){
    box(x-4,y+24+i*5,4,2,wall)
    box(x+2,y+24+i*5,2,1,i%3?0xff7ca3:0xffca94)
  }
  building(x-13,y+42,18,dark,wall,true)
  building(x+2,y+36,10,wall,lit,true)
  box(x+9,y+37,1,18,0xffb591)
  building(x-19,y+58,14,0x3a326b,wall,true)
}
needle(211,109)
// Raked roofs, vertical light strips, and a suspended skybridge.
function tower(x,y,w,cut,c,s) {
  for(let k=0;k<w;k++){
    const yy=y+Math.max(0,cut-k)
    box(x+k,yy,1,horizon-yy,k<6?s:c)
    dot(x+k,yy,0xef798f)
  }
  box(x+1,y+cut,2,23,0xf5928b)
  for(let j=y+cut+2;j<205;j+=4) {
    box(x+7,j,w-8,2,mix(c,s,.32))
    if(rnd(3))box(x+7+rnd(w-11),j,3,1,0xf591a5)
    if(rnd(2))box(x+4,j,2,2,0xffad91)
  }
  box(x+w-4,y+3,1,24,s)
  box(x+w-3,y+5,1,15,0x82d2dd)
  line(x+w-6,y,x+w-6,y-9,c)
  beacon(x+w-6,y-10)
}
tower(536,132,20,9,0x55356d,0xa7537d)
tower(572,111,24,14,0x48356e,0x9d507b)
box(552,152,25,4,0x3a3062)
box(552,153,24,1,0xed7c96)
for(let k=553;k<575;k+=4)dot(k,153,0x683e76)
for(let j=0;j<3;j++)line(556,156+j,572,165+j,0x3a3062)
building(589,145,14,0x352a60,0x814678,true)
building(100,148,17,0x433370,0x895282,true)
building(90,139,16,0x4d3c7e,0xaf5c87,true)
building(270,156,17,0x624079,0xb65c87,true)
building(291,165,12,0x674479,0xd56e8b,true)
skyline(7,19,0x312958,0x59346d,true)
for(let y=206;y<horizon;y++)for(let x=0;x<W;x++){
  const t=haze(x)
  if(y>=210||rnd(9)<y-205)dot(x,y,mix(0x4e336a,0xffad79,t))
}
for(let i=0;i<127;i++)box(rnd(W),208+rnd(4),1+rnd(5),1,windowLight[rnd(5)])
save('city')

layer(334)
const iron=0x211b42, strut=0x392855, rust=0x844068, light=0xffaa75
function cable(x,y,u,v,sag,c) {
  for(let k=x;k<=u;k++) {
    const t=(k-x)/(u-x)
    dot(k,Math.round(y*(1-t)+v*t+sag*4*t*(1-t)),c)
  }
}
function reflections(x,y,width,c) {
  for(let j=0;j<18;j++) {
    const w=Math.max(1,Math.floor((1-j/18)*width))
    box(x+rnd(7)-3-Math.floor(w/2),y+rnd(14),w,1,c)
  }
}
function pier(x,y,width,c) {
  box(x,y,width,4,c)
  box(x,y,width,1,rust)
  for(let k=x+4;k<x+width-10;k+=19) {
    box(k,y+4,3,9,c)
    line(k+3,y+4,k+9,y+10,c)
    box(k,y-2,4,2,c)
    dot(k+3,y-2,light)
    reflections(k+2,y+12,8,c)
    box(k+2,y+14,1+rnd(4),1,0xe57182)
  }
}
pier(0,226,219,strut)
pier(549,224,155,strut)
// Dockside container crane, open lattice boom, bracing and winch.
function crane(x,y,dx,c,edge) {
  const X=i=>x+dx*i, L=(a,b,d,e,col=c)=>line(X(a),y+b,X(d),y+e,col)
  const B=(a,b,w,h,col=c)=>box(X(a)-(dx<0?w-1:0),y+b,w,h,col)
  for(let i=-4;i<=4;i++) {
    L(i,-28,i-17,0); L(i+10,-28,i+25,0)
  }
  L(5,-24,-9,0,edge); L(14,-26,27,0,edge)
  B(-17,-12,43,3)
  B(-19,-3,12,3); B(18,-3,12,3)
  B(-14,-31,39,6)
  B(-11,-35,17,5)
  B(12,-34,9,8)
  B(16,-33,4,2,light)
  B(-15,-29,34,1,edge)
  B(-10,-29,7,1,light)
  B(-1,-29,2,1,light)
  B(-11,-48,2,15); B(1,-53,3,20)
  L(3,-53,13,-35); L(4,-53,14,-35)
  L(-9,-48,1,-53)
  L(2,-53,58,-40); L(1,-51,32,-38)
  L(-9,-48,-29,-36)
  B(-30,-38,12,8)
  B(-26,-34,9,2,edge)
  B(-29,-37,8,1,rust)
  for(let n=0;n<2;n++)L(-30,-35+n,72,-42+n)
  L(-29,-30,72,-37)
  for(let k=-28;k<67;k+=8) {
    const v=Math.round(-35-(k+30)*7/102)
    L(k,v,k+4,v+5); L(k+4,v+5,k+8,v)
  }
  L(50,-39,72,-41,edge)
  B(50,-40,6,5)
  B(51,-35,1,17); B(54,-35,1,17)
  B(50,-19,6,3); B(52,-16,2,3)
  B(69,-41,5,4)
  beacon(X(3),y-54)
  B(71,-43,2,1,light)
}
crane(85,226,1,iron,rust)
crane(650,224,-1,strut,rust)
for(let i=0;i<7;i++) {
  const x=143+rnd(39),h=2+rnd(5)
  box(x,226-h,9,h,strut)
  box(x,226-h,9,1,0x955579)
}
for(let x=0;x<W;x+=12+rnd(10)) {
  if(x>150&&x<595)continue
  const y=230+rnd(21)
  box(x,y,24,280-y,iron)
  box(x,y,24,1,rust)
  box(x,y+2,24,2,strut)
  if(!rnd(2))box(x+2,y+2,6,1,light)
  for(let k=0;k<3;k++)box(x+rnd(15),y+7+rnd(8),1+rnd(4),1,strut)
  box(x+1,y+15,15,1,strut)
  box(x+3,y+17,1,9,strut)
  box(x+7,y+18,6,1,rust)
  dot(x+8,y+18,light)
}
for(const [x,y] of [[17,147],[53,181],[140,220],[607,204],[670,160],[699,156]]) {
  box(x,y,3,258-y,iron); box(x+2,y,1,47,rust)
  for(let j=0;j<2;j++) {
    box(x-7,y+5+7*j,16,2,iron)
    for(let i=-6;i<10;i+=7)box(x+i,y+2+7*j,2,3,iron)
  }
  box(x,y-4,1,4,iron)
  dot(x,y-5,0xff567a)
}
for(let i=0;i<3;i++) {
  cable(17,151+i*6,53,184+i*6,8+i*2,iron)
  cable(53,184+i*6,140,223+i*6,17+i*3,iron)
  cable(607,207+i*7,670,163+i*7,11+i*3,iron)
  cable(670,163+i*7,703,160+i*6,5+i,iron)
}
// A low workboat silhouette out in the bay, with a few warm cabin lights.
function tug(x,y) {
  const c=0x4e3156
  box(x-7,y,22,2,c); box(x-5,y+2,17,1,c)
  box(x,y-5,9,5,c); box(x-1,y-5,11,1,c)
  box(x+2,y-4,4,1,light); dot(x+7,y-4,0xffdd87)
  box(x+2,y-10,1,5,c)
  box(x,y-8,6,1,c)
  box(x-4,y-3,2,3,c); dot(x+2,y-10,0xff8297)
  box(x-12,y+3,19,1,0xfa8b8c)
  for(let i=0;i<10;i++)box(x-5+rnd(12),y+4+rnd(6),rnd(7),1,c)
}
tug(498,226)
save('harbor')
