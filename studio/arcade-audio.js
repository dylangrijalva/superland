// Run with Node to render the menu, boarding and combat cues as mono PCM WAVs.
const fs = require('node:fs')
const path = require('node:path')
const out = process.argv[2] || '/tmp/superland-audio'
fs.mkdirSync(out, {recursive: true})

const rate = 44100, tau = 2 * Math.PI
const samples = seconds => Math.round(seconds * rate)
const {sin} = Math
const soft = p => sin(p) + .16 * sin(2 * p) + .09 * sin(3 * p)
const chip = p => Math.tanh(2.8 * sin(p)) + .18 * sin(2 * p)
const glass = p => sin(p) + .27 * sin(2.01 * p) + .1 * sin(3.97 * p)
const steel = p => sin(p) + .48 * sin(1.536 * p) + .27 * sin(2.71 * p)

let track, seed
function voice(at, length, gain, rise, sample) {
  const start = samples(at), n = samples(length), peak = samples(rise)
  for (let i = 0; i < n; i++) {
    const envelope = i < peak ? i / peak : ((n - i) / (n - peak)) ** 2
    track[start + i] += gain * envelope * sample(i / n)
  }
}

// Exponential glide keeps the pitch change uniform in semitones.
function tone(at, length, gain, wave, from, to = from, rise = .003) {
  let phase = 0
  voice(at, length, gain, rise, t => {
    phase += tau / rate * from * (to / from) ** t
    return wave(phase)
  })
}

// Subtract two low-pass filters from the same seeded noise stream.
function air(at, length, gain, low, high, rise = .002) {
  const a = 1 - Math.exp(-tau * low / rate), b = 1 - Math.exp(-tau * high / rate)
  let slow = 0, fast = 0
  voice(at, length, gain, rise, () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    const noise = seed / 2147483648 - 1
    slow += a * (noise - slow)
    fast += b * (noise - fast)
    return fast - slow
  })
}

function impact(at, pitch, gain) {
  tone(at, .075, gain * .7, soft, pitch * 3.8, pitch * .78)
  tone(at + .008, .245, gain, sin, pitch, pitch * .38, .009)
  air(at, .058, gain * .9, 650, 6700)
}

function cue(name, length, level, arrange) {
  track = new Float64Array(samples(length))
  seed = 419
  arrange()

  // Short reflections, DC rejection and soft limiting leave room for stacked cues.
  const taps = [.031, .053, .083].map(samples)
  let dc = 0, peak = 0
  for (let i = 0; i < track.length; i++) {
    let v = track[i]
    for (const d of taps) if (i >= d) v += .085 * track[i - d]
    dc += .005 * (v - dc)
    track[i] = Math.tanh(v - dc) * Math.min(1, (track.length - i - 1) / 720)
    peak = Math.max(peak, Math.abs(track[i]))
  }

  const wav = Buffer.alloc(44 + track.length * 2)
  wav.write('RIFF')
  wav.writeUInt32LE(wav.length - 8, 4)
  wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16)
  wav.writeUInt16LE(1, 20)
  wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(rate, 24)
  wav.writeUInt32LE(rate * 2, 28)
  wav.writeUInt16LE(2, 32)
  wav.writeUInt16LE(16, 34)
  wav.write('data', 36)
  wav.writeUInt32LE(wav.length - 44, 40)
  track.forEach((v, i) => wav.writeInt16LE(Math.round(v / peak * level * 32767), 44 + 2 * i))
  fs.writeFileSync(path.join(out, name + '.wav'), wav)
}

cue('select', .116, .25, () => {
  tone(0, .042, .5, soft, 554, 659)
  tone(.024, .084, .41, glass, 988)
})

cue('launch', .425, .43, () => {
  impact(0, 147, .34)
  for (const [i, hz] of [330, 494, 659, 988].entries()) {
    tone(i * .046, .19 + i * .022, .36 - i * .04, chip, hz)
    tone(i * .046, .22, .19, glass, hz * 1.995)
  }
})

cue('guard', .46, .48, () => {
  air(0, .19, .54, 350, 4800, .081)
  tone(0, .18, .26, chip, 82, 385, .077)
  impact(.087, 132, .58)
  tone(.089, .22, .22, steel, 852)
  tone(.108, .325, .28, glass, 330, 334, .039)
  tone(.126, .26, .17, glass, 496, 490, .045)
})

cue('board', .62, .39, () => {
  air(0, .37, .52, 350, 3100, .171)
  tone(.018, .29, .14, chip, 73, 162, .073)
  impact(.241, 129, .42)
  for (const [i, hz] of [494, 622, 740, 988].entries())
    tone(.27 + i * .056, .17, .32, soft, hz)
})

cue('dash', .67, .32, () => {
  // Turbine spool followed by the passing jet and its cooling exhaust.
  tone(0, .345, .33, chip, 94, 867, .236)
  tone(.025, .29, .15, sin, 220, 1560, .207)
  air(.018, .548, 1.3, 500, 6200, .251)
  impact(.263, 125, .77)
  tone(.265, .34, .39, chip, 436, 54)
  air(.273, .382, 1.94, 68, 1180, .036)
})

cue('petal', .705, .48, () => {
  // Two little heartbeats lead into a sparkling major seventh.
  impact(.01, 161, .32)
  impact(.129, 179, .3)
  tone(.02, .318, .2, soft, 349, 1397, .231)
  impact(.278, 131, .72)
  for (const [i, hz] of [523, 659, 784, 988, 1047, 1319, 1568].entries()) {
    tone(.273 + i * .032, .392 - i * .029, .31 - i * .029, glass, hz)
    tone(.278 + i * .032, .125, .12, soft, hz * 2.014)
  }
})

cue('moss', .691, .42, () => {
  // Hollow stems crack in sequence, then open into a rustling canopy.
  air(.012, .316, .81, 300, 3300, .19)
  for (const [i, hz] of [208, 269, 298, 398, 569].entries()) {
    tone(.013 + i * .053, .102, .4, soft, hz, hz * .55)
    air(.012 + i * .053, .042, .45, 950, 4950)
  }
  impact(.277, 97, .95)
  air(.283, .39, 1.01, 780, 4600, .024)
  for (const [i, hz] of [293, 440, 587, 880, 1175].entries())
    tone(.28 + i * .047, .187, .24, soft, hz * .84, hz * 1.27, .015)
})

cue('ember', .72, .46, () => {
  // Piston pull, heavy low-end landing, then a pair of steam valves.
  air(0, .244, .66, 750, 5400, .079)
  tone(.023, .259, .32, steel, 77, 139, .145)
  tone(.183, .123, .35, chip, 319, 52, .059)
  impact(.286, 91, 1.21)
  tone(.294, .389, .59, soft, 73, 39, .015)
  tone(.293, .26, .31, steel, 255, 241)
  air(.308, .326, 2.34, 55, 940)
  air(.332, .365, .81, 960, 7200, .027)
  air(.422, .231, .56, 1510, 7480, .022)
})

cue('frost', .706, .44, () => {
  air(0, .307, .51, 1510, 5200, .179)
  tone(.035, .236, .19, glass, 770, 1750, .123)
  // Three staggered slashes and a cascade of brittle, inharmonic shards.
  impact(.26, 144, .71)
  for (let i = 0; i < 3; i++) {
    air(.254 + i * .034, .136, .95, 820, 9050)
    tone(.259 + i * .034, .104, .32, steel, 1322 - i * 220, 260)
  }
  for (const [i, hz] of [1772, 1149, 2036, 1369, 941, 1533, 1112].entries())
    tone(.281 + i * .036, .34 - i * .028, .172, glass, hz, hz * .986)
})
