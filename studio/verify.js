const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process')
const {PNG}=require('pngjs'),source=require('./source')
const root=path.resolve(__dirname,'../mech-atlas')
const png=file=>PNG.sync.read(fs.readFileSync(file))
const input=png(__dirname+'/source.png')
const baseSizes={idle:16,walk:16,attack:20,hurt:10,defend:16}
for(const id of ['bolt','dash','petal','moss','ember','frost']){
  const sizes={...baseSizes,...(id==='moss'?{board:24}:{}),defend_idle:16}
  const dir=path.join(root,id),meta=JSON.parse(fs.readFileSync(dir+'/animations.json'))
  const atlas=png(dir+'/spritesheet.png'),orig=png(dir+'/original.png'),native=png(dir+'/original-native.png')
  const {l,t,w,h}=source(id)
  assert.equal(orig.width,4*w);assert.equal(orig.height,4*h)
  for(let y=0;y<orig.height;y++)for(let x=0;x<orig.width;x++){
    const a=orig.data.readUInt32BE(4*(y*orig.width+x)),b=input.data.readUInt32BE(4*((t*4+y)*input.width+l*4+x))
    assert.equal(a||0x181c20ff,b)
    assert.equal(a,native.data.readUInt32BE(4*((y>>2)*w+(x>>2))))
  }
  const sequence=[]
  for(const [action,n] of Object.entries(sizes)){
    const clip=meta.animations[action]
    assert.equal(clip.frames.length,n)
    assert.equal(fs.readdirSync(dir+'/'+action).filter(k=>k.endsWith('.png')).length,n)
    assert.equal(clip.duration,clip.frames.reduce((a,b)=>a+b.duration,0))
    if(action==='defend'){
      assert.equal(clip.frames[7].event,'block')
      assert.equal(clip.frames.slice(0,7).reduce((v,f)=>v+f.duration,0),480)
      assert.equal(clip.duration,1400)
      assert.equal(clip.next,'idle')
      assert.ok(clip.name)
    }
    if(action==='defend_idle'){
      const hold=meta.animations.defend.hold
      assert.equal(hold.releaseFrame,hold.afterFrame+1)
      assert.equal(hold.clip,action)
      assert.equal(clip.loop,true)
      assert.equal(clip.next,action)
      assert.ok(clip.frames.every(f=>f.duration>0&&!f.event))
    }
    const seen=new Set()
    for(const f of clip.frames){
      assert.equal(sequence.length,f.index)
      assert.deepEqual(f.pivot,{x:80,y:109})
      const cel=png(dir+'/'+f.file)
      assert.equal(cel.width,160);assert.equal(cel.height,128)
      const sub=new PNG({width:160,height:128})
      PNG.bitblt(atlas,sub,f.x,f.y,160,128,0,0)
      assert.ok(cel.data.equals(sub.data),'sheet mismatch')
      const hash=cel.data.toString('base64')
      assert.ok(!seen.has(hash),'duplicate frame');seen.add(hash)
      for(let j=0;j<cel.width*cel.height;j++)if(cel.data[4*j+3]){
        assert.equal(cel.data[4*j+3],255)
        if(action==='defend'||action==='defend_idle')assert.ok(j<109*160,'guard below floor')
        assert.ok(j%160>=2&&j%160<158&&j>=320&&j<160*126,'edge collision')
      }
      sequence.push(cel)
    }
    if(!clip.loop)assert.ok(sequence.at(-1).data.equals(sequence[0].data))
  }
  const reg=new PNG({width:160,height:128})
  PNG.bitblt(native,reg,0,0,w,h,meta.trimmedOriginal.x,meta.trimmedOriginal.y)
  assert.equal(atlas.height,Math.ceil(sequence.length/10)*128)
  assert.equal(atlas.height,meta.rows*128)
  const holdFrames=sequence.splice(-sizes.defend_idle)
  const split=meta.animations.defend.hold.releaseFrame
  const insert=meta.animations.defend.frames[split].index
  sequence.splice(insert,0,...holdFrames)
  if(id==='moss'){
    const board=meta.animations.board
    assert.equal(board.next,'idle')
    assert.equal(board.frames[18].event,'seated')
    assert.ok(!reg.data.equals(sequence[0].data))
    sequence.unshift(...sequence.splice(-sizes.board))
  }
  assert.ok(reg.data.equals(sequence[0].data))
  // Decode every GIF frame at the native grid to verify palette indices and sequence order.
  const buf=execFileSync('ffmpeg',['-v','error','-i',dir+'/preview.gif','-vf','scale=160:128:flags=neighbor','-fps_mode','passthrough','-pix_fmt','rgba','-f','rawvideo','-'],{maxBuffer:11e6})
  assert.equal(buf.length,sequence.length*160*128*4)
  for(const [i,frame]of sequence.entries())for(let j=0;j<160*128;j++)assert.equal(buf.readUInt32BE(4*(i*160*128+j)),frame.data.readUInt32BE(4*j)||0x181c20ff)
  const defense=execFileSync('ffmpeg',['-v','error','-i',dir+'/defend.gif','-vf','scale=160:128:flags=neighbor','-fps_mode','passthrough','-pix_fmt','rgba','-f','rawvideo','-'],{maxBuffer:3e6})
  assert.equal(defense.length,sizes.defend*160*128*4)
  const held=execFileSync('ffmpeg',['-v','error','-i',dir+'/defend_idle.gif','-vf','scale=160:128:flags=neighbor','-fps_mode','passthrough','-pix_fmt','rgba','-f','rawvideo','-'],{maxBuffer:3e6})
  const cut=split*160*128*4
  assert.equal(held.length,sizes.defend_idle*160*128*4)
  assert.ok(Buffer.concat([defense.subarray(0,cut),held,defense.subarray(cut)]).equals(buf.subarray(-defense.length-held.length)))
  if(id==='bolt'){
    const sprite=path.resolve(__dirname,'../src/sprites/spr_bolt_defend_idle')
    for(const [i,frame] of holdFrames.entries()){
      for(const file of [`frame${i}.png`,`layers/frame${i}/layer1.png`]){
        assert.ok(png(path.join(sprite,file)).data.equals(frame.data),'Bolt game frame differs from atlas '+file)
      }
    }
  }
  if(id==='moss'){
    const board=execFileSync('ffmpeg',['-v','error','-i',dir+'/board.gif','-vf','scale=160:128:flags=neighbor','-fps_mode','passthrough','-pix_fmt','rgba','-f','rawvideo','-'],{maxBuffer:3e6})
    assert.ok(board.equals(buf.subarray(0,sizes.board*160*128*4)))
  }
  console.log(id,'— verified originals,',sequence.length,'PNGs, atlas, metadata, GIF')
}
