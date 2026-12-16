// Afterburn Boulevard • 32 bars in F# minor. Run with Node and FFmpeg on PATH.
// One beat is 20672 samples (approx. 128 BPM). The entire loop spans a whole
// number of Vorbis blocks, including all delay returns and release tails.
const fs = require('node:fs')
const path = require('node:path')
const {execFileSync} = require('node:child_process')
const out = process.argv[2] || '/tmp/duel-audio'
fs.mkdirSync(out, {recursive:true})

const rate = 44100, beat = 20672, tick = beat / 4, size = 32 * 16 * tick
const {PI, sin, exp, tanh, min, max} = Math, tau = 2 * PI
const hz = midi => 440 * 2 ** ((midi - 69) / 12)
const bus = n => [new Float32Array(n), new Float32Array(n)]
const drums = bus(size), band = bus(size), melody = bus(size)
let seed = 33871
function noise() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
  return seed / 2147483648 - 1
}

// Start, length in sixteenths. All voices wrap into the first bar.
function play([l,r], start, length, gain, pan, sound) {
  let k = (Math.round(start * tick) + l.length) % l.length
  const gl = gain * Math.sqrt(1-pan), gr = gain * Math.sqrt(1+pan)
  const n = Math.round(length * tick)
  for (let i = 0; i < n; i++) {
    const v = sound(i / rate, (n-i) / rate, i) * min(1, (n-i)/90)
    l[k] += v * gl
    r[k] += v * gr
    if (++k === l.length) k = 0
  }
}
const env = (t,left,up,down) => min(1, t/up, left/down)
function filter(f) {
  let x = 0
  const a = 1 - exp(-tau * f / rate)
  return input => x += (input - x) * a
}
function wind(lo,hi) {
  const a = filter(lo), b = filter(hi)
  return () => { const x = noise(); return b(x) - a(x) }
}
const sweep = (t, base, drop, speed) => tau * (base*t + drop/speed * (1-exp(-speed*t)))

// Voices use rounded odd harmonics for sustained notes, brighter at the onset.
function bass(pos,note,len,vel) {
  const f = hz(note)
  play(band,pos,len,0.215*vel,0,(t,left) => {
    const p = sweep(t,f,11,103), snap = exp(-17*t)
    const buzz = sin(2*p)*0.45 + sin(3*p)*0.32 + sin(4*p)*0.16 + sin(6*p)*0.09
    return env(t,left,.0025,.028) * (0.81 + 0.19*exp(-8*t)) *
      (tanh(1.4*sin(p) + (0.36 + 0.86*snap)*buzz) + snap*0.14*sin(7*p))
  })
}
function pad(pos,chord,len,amount) {
  for (const [i,note] of chord.entries()) {
    for (const side of [-1,1]) {
      const w = tau * hz(note) * (1+side*.0022), phase = i*1.4 + side*.6
      play(band,pos,len+2,.022*amount,.72*side,(t,left) => {
        const p = phase + w*t + .3*sin(tau*.74*t+phase)
        const sheen = .5+.5*sin(tau*.37*t+phase)
        return env(t,left,.12,.34) * (sin(p)+.28*sin(2*p)+.18*sin(3*p)+
          sheen*(.115*sin(4*p)+.08*sin(5*p)+.06*sin(7*p)))
      })
    }
  }
}
function pluck(pos,note,vel,pan) {
  const w = tau*hz(note)
  play(band,pos,3.5,.047*vel,pan,(t,left) => {
    const p = w*t, bite = exp(-16*t)
    return env(t,left,.002,.11)*exp(-8*t)*
      (sin(p+.69*bite*sin(2*p))+.23*sin(2.005*p)+bite*.12*sin(3*p))
  })
}
function lead(pos,note,len,vel=1,bend=0) {
  const w = tau * hz(note)
  for (const side of [-1,1]) {
    play(melody,pos,len+.32,.061*vel,.34*side,(t,left) => {
      // Exponentially approaching the target from the preceding scale tone.
      const slide = (2**(bend/12)-1)*(1-exp(-t*36))/36
      const vibrato = sin(tau*5.45*t)*min(1,max(0,(t-.11)*5))
      const p = w*(t+slide)*(1+side*.0028)+.49*vibrato+.39*side
      const edge = exp(-11*t)
      return env(t,left,.012,.064) * (0.84+.16*edge) *
        (sin(p)+.27*sin(2*p)+.18*sin(3*p)+.055*sin(5*p)+
          edge*(.17*sin(4*p)+.105*sin(6*p)+.075*sin(7*p)))
    })
  }
}
function kick(pos,vel=1) {
  const click = wind(1000,9200)
  play(drums,pos,3.75,.5*vel,0,(t,left) => {
    const p = sweep(t,49,143,45)
    return env(t,left,.0008,.06) * (tanh(1.7*sin(p)) * exp(-8.9*t)
      + .21*click()*exp(-190*t) + .14*sin(2*p)*exp(-35*t))
  })
}
function snare(pos,vel=1) {
  const bright = wind(980,11300), grain = wind(260,4400)
  play(drums,pos,2.6,.4*vel,0,(t,left) => {
    const body = sweep(t,184,106,58)
    const clap = t<.034 ? .45+.55*exp(-130*(t%.011)) : .6
    return env(t,left,.0007,.07)*(.52*sin(body)*exp(-23*t)
      + .19*sin(body*1.55)*exp(-30*t) + (bright()*.9*clap+grain()*.56)*exp(-10*t))
  })
  for (const side of [-1,1]) {
    const room = wind(530,7000)
    play(drums,pos+.12+side*.045,2.4,.108*vel,.8*side,(t,left)=>
      room()*env(t,left,.02,.076)*exp(-6*t))
  }
}
function hat(pos,open,vel,pan) {
  const metal = wind(5400,17300)
  play(drums,pos,open ? 2.1 : .73,.14*vel,pan,(t,left) => {
    const p = tau*6190*t
    return env(t,left,.001,.025)*(metal()+.08*sin(p)*sin(p*.43)) * exp(-(open ? 14 : 65)*t)
  })
}
function fill(pos,notes) {
  for (const [i,f] of notes.entries()) {
    const hiss = wind(1250,6500)
    play(drums,pos+i,2,.24,(i-1.5)*.35,(t,left) =>
      env(t,left,.001,.052)*(sin(sweep(t,f,58,31))*exp(-13*t)+.58*hiss()*exp(-54*t)))
  }
}
function crash(pos,gain) {
  for (const side of [-1,1]) {
    const hiss = wind(3600,15000)
    play(drums,pos,13,.127*gain,side*.91,(t,left) =>
      env(t,left,.008,.15)*hiss()*exp(-3.3*t))
  }
}
function rise(pos) {
  for (const side of [-1,1]) {
    const air = wind(950,9000)
    play(drums,pos,15.8,.104,.83*side,(t,left) => {
      const f = t/1.86
      return env(t,left,.1,.055)*f*f*(air()+.1*sin(tau*(135*t+137*t*t)))
    })
  }
}

// Each voicing keeps the upper voices close across changes. The slash chords
// use an independent bass root. Middle eight drops to a half-time drum pulse.
const chords = {
  D: [38,54,57,61,64], E: [40,56,59,61,66], F: [42,54,57,61,68],
  A: [33,52,56,59,61], C: [37,52,56,57,61], B: [35,54,57,61,62],
  G: [37,53,56,59,62], M: [37,52,56,59,64], S: [40,54,57,59,64]
}
const chart = 'DEFC DBEG DEFA BEFG BMDS BMDE DEFC BSEG'.replaceAll(' ','')
// [sixteenth, note number, gate, velocity, initial bend in semitones]
const hook = [
  [[0,69,2.4,1,-2],[3,73,1.6],[6,78,4,1,-2],[11,76,1.6],[13,73,1.5]],
  [[0,71,3.8],[5,68,1.7],[8,71,2.1],[11,73,3,.95,-2],[15,71,.7,.72]],
  [[0,69,1.4],[2,68,1.1,.78],[4,66,5,1,-1],[10,69,1.7],[13,73,2.6]],
  [[1,76,3.3,1,-3],[6,73,2.3],[10,69,3.3,.85]],
  [[0,69,2.4],[3,73,1.6],[6,78,4,1,-2],[11,76,1.6],[13,73,1.5]],
  [[0,74,3,1,-1],[4,73,2],[7,71,4],[12,69,1.3],[14,66,1.4,.75]],
  [[0,68,3.2],[4,71,2.4],[7,76,3.4,1,-3],[12,78,2.1]],
  [[0,77,4.5,1,1],[6,73,2.3],[10,68,2.4,.82],[14,65,1.6,.81]]
]
const skyline = [
  [[0,78,5,1,-2],[6,76,1.7],[8,74,1.3],[11,73,2.5],[14,69,1.2,.82]],
  [[0,71,3.4],[4,73,2.3],[7,76,5.2,1,-2],[13,80,2]],
  [[0,81,4,1,-1],[5,80,1.2,.82],[7,78,3.9],[12,73,1.3],[14,76,1.6]],
  [[0,73,6.8],[9,71,2,.87],[12,69,2.6]],
  [[0,66,1.2],[2,69,1.4],[5,71,4,1,-2],[10,73,2.3],[13,74,1.7]],
  [[0,76,2.5],[3,71,2.3],[6,68,4.2],[11,71,1.6],[14,73,1.4]],
  [[0,69,4.1],[5,73,2.5],[8,76,2.2],[11,78,3.8,1,-2]],
  [[0,77,5.2,1,1],[7,73,2.7],[11,68,1.8],[14,65,1.4]]
]
const bridge = [
  [[0,62,3],[5,66,2.2],[9,69,4.7]], [[0,68,4],[5,64,1.9],[9,61,4.8]],
  [[0,62,3.2],[4,66,2.4],[8,69,1.9],[12,73,2.7]], [[0,71,7,1,-2],[9,69,1.4],[12,68,2.6]],
  [[0,66,3],[5,69,1.9],[8,71,5.8]], [[0,73,3.1],[5,71,1.8],[8,68,3.7],[13,64,2.6]],
  [[0,66,2],[3,69,2.1],[6,73,3.7],[11,76,2.1]], [[0,71,3.8],[5,73,2.1],[8,76,4.7,1,-2]]
]
const turns = [
  [0,2,3,1,0,3,2,1],[0,1,2,3,1,2,3,2],[3,2,1,0,2,1,0,2],[1,2,3,2,0,3,1,2]
]
for (let i=0; i<32; i++) {
  const p = i*16, bar = i%8, section = i>>3
  const half = section===2, big = section===1 || section===3, end = bar===7
  const [root,...notes] = chords[chart[i]]
  const stop = end ? 12 : 16
  pad(p,notes,stop,half ? 1.27 : 1)
  const part = half ? bridge : section===1 ? skyline : hook
  for (const [pos,n,len,v=1,b=0] of part[bar]) {
    lead(p+pos,n,len,(half ? .83 : .89)*v,b)
    if (big && len>=3) lead(p+pos,n-12,len*.96,.39*v,b)
  }
  for (let j=0; j<stop/2; j++) {
    const arp = turns[i%4][j]
    pluck(p+2*j,notes[arp]+12,(j%2 ? .87 : .53)*(half ? 1.24 : 1),j%2 ? .52 : -.53)
    if (big && [2,5,6].includes(j)) pluck(p+2*j+1,notes[(arp+1)%4]+12,.43,-.18)
  }
  const riff = half ? [[0,0,5],[6,12,1.5],[9,0,4],[14,7,1.6]]
    : i%2 ? [[0,0,2.7],[3,0,1],[6,12,1.6],[8,0,2.8],[11,7,1.3],[14,12,1.6]]
    : [[0,0,2.5],[3,12,1.2],[5,0,1.2],[7,0,2.5],[10,7,1.2],[12,0,1.3],[14,12,1.7]]
  for (const [t,k,len] of riff) if (t<stop) bass(p+t,root+k,len,k===0 ? 1 : .68)
  const kicks = half ? [0,6,11] : big ? [0,4,8,12] : i%2 ? [0,6,8,11] : [0,3,8,10]
  for (const k of kicks) if (k<stop) kick(p+k,k%4 ? .81 : 1)
  if (half) snare(p+8)
  else {
    snare(p+4)
    if (!end) snare(p+12)
    if (i%2===0) snare(p+15,.24)
  }
  for (let j=0; j<stop; j+=2) {
    const open = !half && j%4===2 && (big || j===6)
    hat(p+j,open,j%4===2 ? .84 : .53,j%4===2 ? .38 : -.2)
    if ((big || bar===3) && j%4===2) hat(p+j+1.08,false,.4,-.53)
  }
  if (bar===0) crash(p,.83)
  if (end) {
    rise(p)
    snare(p+12,.9)
    fill(p+12,[191,149,110,89])
    if (i===31) kick(p+14,.78)
  } else if (bar===3) {
    fill(p+13,[185,143,103])
  }
}

// Dotted-eighth cross-delay, short early reflections and beat-synced ducking.
function echo(src,channel,i,delay) { return src[channel][(i+size-delay)%size] }
const mix = bus(size)
for (let c=0; c<2; c++) {
  const dc = filter(18), lp = filter(12700)
  for (let i=0; i<size; i++) {
    const leadDry = melody[c][i]
    let sum = leadDry + echo(melody,1-c,i,3*tick)*.26 + echo(melody,c,i,6*tick)*.106
    sum += echo(melody,c,i,700+c*938)*.1 + echo(melody,1-c,i,2910-c*750)*.116
    const duck = 1 - .22*exp(-22*(i%beat)/rate)
    sum += band[c][i]*duck + drums[c][i] + echo(drums,1-c,i,2720+c*862)*.047
    mix[c][i] = .87*tanh(1.65*lp(sum - dc(sum)))
  }
}
function wav(filename,tracks) {
  const n = tracks[0].length, channels = tracks.length
  const buffer = Buffer.alloc(44+n*channels*2)
  buffer.write('RIFF'); buffer.writeUInt32LE(buffer.length-8,4); buffer.write('WAVEfmt ',8)
  buffer.writeUInt32LE(16,16); buffer.writeUInt16LE(1,20); buffer.writeUInt16LE(channels,22)
  buffer.writeUInt32LE(rate,24); buffer.writeUInt32LE(rate*channels*2,28)
  buffer.writeUInt16LE(channels*2,32); buffer.writeUInt16LE(16,34)
  buffer.write('data',36); buffer.writeUInt32LE(buffer.length-44,40)
  for (let i=0; i<n; i++) for (let c=0; c<channels; c++) {
    const sample = Math.round(tracks[c][i]*32767)
    if (!Number.isFinite(sample) || Math.abs(sample)>32767) throw Error('Invalid or clipped sample')
    buffer.writeInt16LE(sample,44+2*(channels*i+c))
  }
  fs.writeFileSync(path.join(out,filename),buffer)
}
wav('sunport.wav',mix)
const encoder = execFileSync('ffmpeg',['-hide_banner','-encoders'],{encoding:'utf8'})
const codec = encoder.includes('libvorbis') ? ['-c:a','libvorbis','-q:a','6'] :
  ['-c:a','vorbis','-strict','experimental','-b:a','224k']
execFileSync('ffmpeg',['-hide_banner','-v','error','-y','-i',path.join(out,'sunport.wav'),
  ...codec,'-metadata','title=Afterburn Boulevard',path.join(out,'sunport.ogg')])

// Match cues are mono. A quick low punch and metallic top layer cut through
// the music, while the round fanfare resolves to an open F# octave.
const hit = bus(Math.round(rate*.295)), air = wind(1200,12800)
play(hit,0,2.1,.44,0,(t,left)=>env(t,left,.0007,.05)*
  (tanh(1.6*sin(sweep(t,64,242,39)))*exp(-19*t)+air()*1.64*exp(-41*t)))
play(hit,.035,1.2,.11,0,(t,left)=>env(t,left,.0007,.02)*sin(sweep(t,690,2260,71))*exp(-39*t))
wav('contact.wav',[hit[0]])
const bell = bus(Math.round(rate*1.35))
for (const [i,note] of [66,73,76,78].entries()) {
  play(bell,i*.8,i===3 ? 8 : 2.7,.165,0,(t,left)=>{
    const p = tau*hz(note)*t
    return env(t,left,.004,.16)*exp(-(i===3 ? 3 : 8)*t)*(sin(p)+.34*sin(2*p)+.15*sin(3.01*p))
  })
}
wav('round_end.wav',[bell[0]])
