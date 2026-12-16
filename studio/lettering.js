// Rebuild the two pixel art UI textures with "node lettering.js [output directory]".
const fs = require('node:fs')
const path = require('node:path')
const {PNG} = require('pngjs')
const out = process.argv[2] || '/tmp/superland-art'
fs.mkdirSync(out, {recursive: true})
function save(name, image) {
  fs.writeFileSync(path.join(out, name + '.png'), PNG.sync.write(image))
}

// Seven rows of five bits. Each 6×8 cell includes the spacing on its right and bottom.
const alphabet = {
  ' ': [0,0,0,0,0,0,0],        '!': [4,4,4,4,4,0,4],
  '"': [10,10,10,0,0,0,0],    '#': [10,10,31,10,31,10,10],
  '$': [4,15,20,14,5,30,4],   '%': [25,25,2,4,8,19,19],
  '&': [12,18,18,12,21,18,13], "'": [4,4,8,0,0,0,0],
  '(': [2,4,8,8,8,4,2],       ')': [8,4,2,2,2,4,8],
  '*': [0,4,21,14,21,4,0],    '+': [0,4,4,31,4,4,0],
  ',': [0,0,0,0,0,4,8],       '-': [0,0,0,31,0,0,0],
  '.': [0,0,0,0,0,12,12],     '/': [1,1,2,4,8,16,16],
  '0': [14,17,19,21,25,17,14], '1': [4,12,4,4,4,4,14],
  '2': [14,17,1,6,8,16,31],    '3': [30,1,1,14,1,1,30],
  '4': [2,6,10,18,31,2,2],     '5': [31,16,16,30,1,1,30],
  '6': [14,16,16,30,17,17,14], '7': [31,1,2,4,8,8,8],
  '8': [14,17,17,14,17,17,14], '9': [14,17,17,15,1,1,14],
  ':': [0,12,12,0,12,12,0],   ';': [0,12,12,0,0,4,8],
  '<': [1,2,4,8,4,2,1],       '=': [0,0,31,0,31,0,0],
  '>': [16,8,4,2,4,8,16],     '?': [14,17,1,2,4,0,4],
  '@': [14,17,23,21,23,16,14],
  A: [14,17,17,31,17,17,17], B: [30,17,17,30,17,17,30],
  C: [15,16,16,16,16,16,15], D: [30,17,17,17,17,17,30],
  E: [31,16,16,30,16,16,31], F: [31,16,16,30,16,16,16],
  G: [15,16,16,23,17,17,15], H: [17,17,17,31,17,17,17],
  I: [14,4,4,4,4,4,14],     J: [7,2,2,2,2,18,12],
  K: [17,18,20,24,20,18,17], L: [16,16,16,16,16,16,31],
  M: [17,27,21,21,17,17,17], N: [17,25,25,21,19,19,17],
  O: [14,17,17,17,17,17,14], P: [30,17,17,30,16,16,16],
  Q: [14,17,17,17,21,18,13], R: [30,17,17,30,20,18,17],
  S: [15,16,16,14,1,1,30],    T: [31,4,4,4,4,4,4],
  U: [17,17,17,17,17,17,14], V: [17,17,17,17,17,10,4],
  W: [17,17,17,21,21,27,17], X: [17,17,10,4,10,17,17],
  Y: [17,17,10,4,4,4,4],     Z: [31,1,2,4,8,16,31],
  '[': [14,8,8,8,8,8,14],     '\\': [16,16,8,4,2,1,1],
  ']': [14,2,2,2,2,2,14],     '^': [4,10,17,0,0,0,0],
  '_': [0,0,0,0,0,0,31],      '`': [8,4,0,0,0,0,0],
  '{': [3,4,4,8,4,4,3],       '|': [4,4,4,4,4,4,4],
  '}': [24,4,4,2,4,4,24],     '~': [0,0,9,22,0,0,0]
}
function drawAlphabet() {
  const strip = new PNG({width: 95 * 6, height: 8})
  for (let code = 32; code <= 126; code++) {
    const rows = alphabet[String.fromCharCode(code).toUpperCase()]
    for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) {
      if (rows[y] & (16 >> x)) strip.data.writeUInt32BE(0xffffffff, 4 * (y * strip.width + (code - 32) * 6 + x))
    }
  }
  save('alphabet', strip)
}
drawAlphabet()

// The first polygon of each custom block letter is its outline, the rest are counters.
// The offset between consecutive glyphs includes their individual side bearings.
const letters = [
  [19, [[6,0,28,0,28,8,11,8,10,9,10,12,11,13,23,13,28,18,28,30,22,36,0,36,0,28,17,28,18,27,18,23,17,22,5,22,0,17,0,6]]],
  [51, [[0,0,10,0,10,26,12,28,16,28,18,26,18,0,28,0,28,30,22,36,6,36,0,30]]],
  [83, [[0,0,22,0,28,6,28,19,22,25,10,25,10,36,0,36],
        [10,8,16,8,18,10,18,15,16,17,10,17]]],
  [115,[[0,0,26,0,26,8,10,8,10,14,23,14,23,22,10,22,10,28,26,28,26,36,0,36]]],
  [145,[[0,0,22,0,28,6,28,17,23,22,29,36,18,36,13,24,10,24,10,36,0,36],
        [10,8,16,8,18,10,18,14,16,16,10,16]]],
  [178,[[0,0,10,0,10,27,24,27,24,36,0,36]]],
  [205,[[0,8,8,0,23,0,29,6,29,36,19,36,19,25,10,25,10,36,0,36],
        [10,11,13,8,17,8,19,10,19,17,10,17]]],
  [238,[[0,0,10,0,21,18,21,0,30,0,30,36,20,36,9,18,9,36,0,36]]],
  [272,[[0,0,21,0,29,8,29,28,21,36,0,36],
        [10,8,16,8,19,11,19,25,16,28,10,28]]]
]
function inside(p, x, y) {
  let hit = false
  for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
    if ((p[i+1] > y) !== (p[j+1] > y) && x < (p[j] - p[i]) * (y - p[i+1]) / (p[j+1] - p[i+1]) + p[i]) hit = !hit
  }
  return hit
}
function drawLogo() {
  const image = new PNG({width: 320, height: 64})
  const ink = 0x171532
  function pixel(x,y,color) {
    if (x<0 || x>=image.width || y<0 || y>=image.height) throw Error('Cropped logo')
    image.data.writeUInt32BE(color * 256 + 255, (y * image.width + x) * 4)
  }
  const face = new Set()
  const cells = []
  for (const [origin, paths] of letters) {
    for (let v = 0; v < 36; v++) for (let u = 0; u < 30; u++) {
      if (!inside(paths[0],u+.5,v+.5) || (paths[1] && inside(paths[1],u+.5,v+.5))) continue
      const x = origin + u + Math.floor((35-v)/4), y = 9 + v
      cells.push([x,y,v])
      face.add(y * 320 + x)
    }
  }

  // Speed trails, edged in ink to keep their silhouettes across bright clouds.
  function streak(x,y,width,color) {
    for (let v=-2; v<5; v++) for (let u=-2; u<width+2; u++) {
      const on = v>=0 && v<3 && u>=0 && u<width
      pixel(x+u+(v<1?1:0),y+v,on?(v===0?0xffed99:color):ink)
    }
  }
  streak(13,16,23,0xffb62b)
  streak(5,25,24,0xff8047)
  streak(10,34,19,0xff5b62)

  // The uniform dark edge connects the letters into a single sticker-like shape.
  function edge(radius,dx,dy,color) {
    for (const [x,y] of cells) {
      for(let j=-radius;j<=radius;j++) for(let i=-radius;i<=radius;i++) {
        if (Math.abs(i)+Math.abs(j)<=radius+Math.ceil(radius/2)) pixel(x+dx+i,y+dy+j,color)
      }
    }
  }
  edge(4,-3,9,ink)
  edge(4,-1,5,ink)
  edge(4,0,0,ink)
  for (let depth = 8; depth > 0; depth--) {
    for (const [x,y] of cells) {
      const side = !face.has(y*320+x-1)
      pixel(x-Math.floor(depth/3),y+depth,side?0x7b285c:depth>=6?0xb52f59:0xe5424e)
    }
  }
  edge(2,0,0,0x481841)
  for (const [x,y] of cells) pixel(x,y+2,0xe7502a)
  for (const [x,y,v] of cells) {
    const at = (dx,dy)=>face.has((y+dy)*320+x+dx)
    const streak = (x+v)%63
    const shine = (streak>=8&&streak<13)||streak===16
    let color = v<10?0xfff8cd:v<15?0xffeb9d:v<17?0xffd461:v===17?0xffbd31:
                v===18?0xffef83:v<23?0xffda42:v<28?0xffc52b:v<32?0xffae27:0xff8c22
    if (shine) color = v<15?0xffffff:v<18?0xffeda1:v<24?0xffeb7e:v<30?0xffd647:0xffb836
    if (!at(1,0)) color = v<18?0xffbd55:0xf87928
    if (!at(0,1)) color = v<18?0xffac41:0xf97424
    if (!at(-1,0)) color = v<18?0xffffec:0xffec76
    if (!at(0,-1) || !at(0,-2)) color = v<18?0xffffff:0xfffda7
    pixel(x,y,color)
  }
  function glint(x,y,r) {
    for (let j=-r; j<=r; j++) for(let i=-r; i<=r; i++) {
      const a=Math.abs(i), b=Math.abs(j)
      if (Math.min(a,b)===0||a+b<4) pixel(x+i,y+j,0xffffff)
      else if (a+b<5) pixel(x+i,y+j,0xffee9c)
    }
  }
  glint(64,9,7)
  glint(174,10,5)
  glint(286,45,6)
  save('logo', image)
}
drawLogo()
