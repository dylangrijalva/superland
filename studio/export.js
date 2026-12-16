const fs=require("fs"),path=require('path'),{PNG}=require("pngjs"),{GIFEncoder}=require('gifenc'),{clipSizes,canvas,render}=require('./engine')
const out=path.resolve(__dirname,'../mech-atlas')
const roster={
bolt:['Bolt','Piston punch','#6cd8fa',9,6],
dash:['Dash','Jet rush','#afe85c',9,6],
petal:['Petal','Heart burst','#ff90b4',9,6],
moss:['Moss','Wild bloom','#9fda84',10,6],
ember:['Ember','Steam stomp','#ffa46b',12,6],
frost:['Frost','Glacier claw','#b9d5ff',11,6]}
const times={
board:[350,130,100,90,90,130,80,70,70,70,70,70,80,90,110,90,70,70,60,100,90,100,120,170],
idle:[170,110,100,110,120,120,140,150,100,90,110,120,120,110,120,150],
walk:Array(16).fill(70),
attack:[80,70,70,80,90,110,60,50,40,60,60,60,60,70,70,80,80,80,90,130],
hurt:[50,60,70,80,90,100,90,80,80,120],
defend:[80,70,60,60,60,90,80,140,160,120,80,80,90,120]}
function save(dir,file,buf){fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,file),buf)}
function png(p){return PNG.sync.write(p,{deflateLevel:9})}
function original(g,s){let p=new PNG({width:g.w*s,height:g.h*s});PNG.bitblt(g.png(s),p,g.ox*s,g.oy*s,p.width,p.height,0,0);return png(p)}
function build(id){
let folder=path.join(out,id),[name,move,color,peak,block]=roster[id]
let g=canvas(id);g.part(0,0,g.w-1,g.h-1)
save(folder,'original.png',original(g,4));save(folder,'original-native.png',original(g,1))
const sizes=clipSizes(id),rows=Math.ceil(Object.values(sizes).reduce((a,n)=>a+n,0)/10)
const sheet=new PNG({width:1600,height:128*rows}),meta={id,name,move,texture:'spritesheet.png',width:sheet.width,height:sheet.height,frameWidth:160,frameHeight:128,columns:10,rows,pivot:{x:80,y:109},pivotNormalized:{x:0.5,y:109/128},origin:'top-left',timeUnit:'ms',facing:'right',trimmedOriginal:{x:g.ox,y:g.oy,w:g.w,h:g.h,scale:4},animations:{}}
const rest=render(id,"idle",0).data.join(";")
let index=0,frames=[],pal=new Map([['#181c20',0]])
for(let [a,n]of Object.entries(sizes)){
let loop=a==='idle'||a==='walk',seq={loop,next:loop?a:'idle',duration:0,frames:[]}
meta.animations[a]=seq
let seen=new Set
for(let i=0;i<n;i++){
let cel=render(id,a,i),p=cel.png(),x=index%10*160,y=Math.floor(index/10)*128
if(cel.overflow.length)throw Error("Out of bounds")
let hash=cel.data.join(';')
if(!i&&a===(id==='moss'?'board':'idle')&&hash!==g.data.join(';'))throw Error(id+' source mismatch')
if(!loop&&i===n-1&&hash!==rest)throw Error(id+' '+a+' idle mismatch')
if(seen.has(hash))throw Error(id+' '+a+' repeated frame '+i);seen.add(hash)
let duration=times[a][i]
if(a==='attack'&&i===peak)duration=100
if(a==='walk')duration=[70,50,60,90,80,60][Object.keys(roster).indexOf(id)]
if(a==='idle'&&id==='moss')duration+=20
if(a==='idle'&&id==='petal')duration-=20
if(a==='defend'&&id==='moss'&&i>=5&&i<=9)duration+=30
if(a==='attack'&&id==='ember'&&i>=8&&i<=10)duration=80
let file=a+'/'+String(i).padStart(2,'0')+'.png'
let item={index,file,x,y,w:160,h:128,duration,pivot:meta.pivot}
if(a==='attack'&&i===peak)item.event='impact'
if(a==='walk'&&(i===0||i===8))item.event='step'
if(a==='hurt'&&i===0)item.event='hit'
if(a==='board'&&i===18)item.event='seated'
seq.frames.push(item);seq.duration+=duration;index++
save(path.join(folder,a),path.basename(file),png(p))
PNG.bitblt(p,sheet,0,0,160,128,x,y)
cel.data.forEach(c=>{if(c&&!pal.has(c))pal.set(c,pal.size)})
frames.push({cel,duration})
}}
let sheetFile=png(sheet)
save(folder,'spritesheet.png',sheetFile)
save(folder,'animations.json',JSON.stringify(meta,null,2)+'\n')
if(pal.size>256)throw Error('palette overflow')
function makeGif(file,sequence){
let gif=GIFEncoder(),palette=[...pal.keys()].map(c=>[1,3,5].map(k=>parseInt(c.slice(k,k+2),16)))
for(let [i,{cel,duration}] of sequence.entries()){
let px=new Uint8Array(480*384)
for(let j=0;j<cel.data.length;j++){let c=cel.data[j];if(!c)continue
let d=((j/160|0)*480+j%160)*3
for(let r=0;r<3;r++)px.fill(pal.get(c),d+r*480,d+r*480+3)}
gif.writeFrame(px,480,384,{palette:i?undefined:palette,delay:duration,repeat:0})}
save(folder,file,gif.bytes())
}
if(sizes.board){
 const board=frames.slice(-sizes.board)
 makeGif('board.gif',[...board.slice(0,-1),{...board.at(-1),duration:980}])
 makeGif('preview.gif',board.concat(frames.slice(0,-sizes.board)))
}else makeGif('preview.gif',frames)
console.log(id,frames.length,pal.size,sheetFile.length)
return {name,id,move,color,sheet:sheetFile.toString('base64'),meta}
}
function gallery(){
let data=Object.entries(roster).map(([id,[name,move,color]])=>({id,name,move,color,sheet:fs.readFileSync(path.join(out,id,'spritesheet.png')).toString('base64'),meta:JSON.parse(fs.readFileSync(path.join(out,id,'animations.json')))}))
let html=fs.readFileSync(__dirname+'/gallery.html','utf8').replace('__ROSTER__',JSON.stringify(data))
for(let [name,weight]of [['silkscreen',700],['space-grotesk',600],['ibm-plex-mono',500]]){
let root=__dirname+'/node_modules/@fontsource/'+name
html=html.replace('__'+name+'__',fs.readFileSync(root+'/files/'+name+'-latin-'+weight+'-normal.woff2').toString('base64'))
save(out+'/licenses',name+'.txt',fs.readFileSync(root+'/LICENSE'))
}
save(out,'index.html',html)
}
if(process.argv[2]!=='gallery')Object.keys(roster).forEach(build)
if(fs.existsSync(__dirname+'/gallery.html'))gallery()
