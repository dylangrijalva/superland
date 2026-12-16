// Run with "node studio/duel-test.js". Requires gm-cli and a graphical session.
// Only the temporary project gets simulated controls and shortened round breaks.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const {spawnSync} = require('node:child_process')

// Each step runs its input once, then waits for the actual post-simulation state.
// Stage the opponent in reach for a last hit. The actual attack animation must
// reach its contact frame before the first round can end.
const checks = [
  ['select', 'ord("2")', 'selection == 1'],
  ['pilot', 'ord("1")', 'selection == 0'],
  ['opponent', 'vk_enter', 'picking_bot'],
  ['moss', 'ord("4")', 'bot_slot == 3'],
  ['difficulty', 'ord("W")', 'difficulty != 1'],
  ['boarding', 'vk_enter', 'phase == "ready" && rival.boarding && rival.cpu && !human.cpu'],
  ['seated', null, '!rival.boarding && human.mech.title == "BOLT" && rival.mech.title == "MOSS"'],
  ['fight', null, 'phase == "fight" && time_left > 3500 && human.hp == 100 && rival.hp == 100'],
  ['pause', 'ord("P")', 'paused'],
  ['freeze', null, 'paused && time_left == global.sl_time', 'global.sl_time = time_left;', 6],
  ['resume', 'ord("P")', '!paused && time_left < global.sl_time'],
  ['guard', 'ord("K")', 'human.defending'],
  ['strike', 'ord("J")', 'human.attacking && rival.hp == human.mech.damage',
    'rival.x = human.x + 70; rival.hp = human.mech.damage; rival.ai_move = 0; rival.ai_guard = false; rival.ai_think = 90;'],
  ['ko', null, 'phase == "round_end" && winner == 1 && human.rounds == 1 && rival.hp == 0 && time_left > 0'],
  ['round_two', null, 'phase == "fight" && human.rounds == 1 && rival.hp == 100'],
  ['timeout', null, 'phase == "complete" && winner == 1 && human.rounds == 2 && time_left == 0',
    'human.hp = 100; rival.hp = 5; time_left = 1;'],
  ['rematch', 'vk_enter', 'phase == "ready" && human.rounds == 0 && rival.rounds == 0 && rival.hp == 100', '', 8],
  ['hangar', 'vk_escape', 'global.in_menu && !picking_bot && !instance_exists(rival)'],
  ['music_off', 'ord("N")', '!global.music_on && music_level == 0'],
  ['music_on', 'ord("N")', 'global.music_on && music_level > 0'],
  ['practice', 'ord("T")', 'phase == "practice" && !global.in_menu && !human.drill'],
  ['drone', 'ord("T")', 'human.drill && instance_number(obj_bolt) == 1']
]

const before = `
if (!variable_global_exists("sl_tick")) {
    global.sl_tick = 0;
    global.sl_check = 0;
    global.sl_age = 0;
    audio_master_gain(0);
}
global.sl_tick++;
global.sl_age++;
global.sl_key = -1;
if (global.sl_check == ${checks.length} || global.sl_tick > 700) {
    show_debug_message(global.sl_check == ${checks.length} ? "SL_DONE" : "SL_TIMEOUT");
    game_end();
    exit;
}
if (phase == "round_end" || (phase == "ready" && !human.boarding && !rival.boarding)) {
    phase_ticks = min(phase_ticks, 5);
}
switch (global.sl_check) {
${checks.map(([,key,,setup = '',delay = 1], i) => `    case ${i}:
        if (global.sl_age == 1) { ${setup} }
        if (global.sl_age == ${delay}) global.sl_key = ${key || '-1'};
        break;`).join('\n')}
}
`

const after = `
switch (global.sl_check) {
${checks.map(([name,,condition,,delay = 1], i) => `    case ${i}:
        if (global.sl_age >= ${delay} && (${condition})) {
            show_debug_message("SL_PASS ${name}");
            global.sl_check++;
            global.sl_age = 0;
        }
        break;`).join('\n')}
}
`

function instrument(src) {
  for (const event of ['obj_controller/Step_1.gml', 'obj_bolt/Step_0.gml']) {
    const file = path.join(src, 'objects', event)
    const code = fs.readFileSync(file, 'utf8').replace(/\bkeyboard_check(?:_pressed)?\s*\(/g, 'sl_test_key(')
    fs.writeFileSync(file, (event.startsWith('obj_controller/') ? before : '') + code)
  }
  fs.appendFileSync(path.join(src, 'scripts/hangar/hangar.gml'),
    '\nfunction sl_test_key(_key) { return global.sl_key == _key; }\n')
  fs.appendFileSync(path.join(src, 'objects/obj_controller/Draw_64.gml'), after)
}

const parent = process.platform === 'darwin' ? path.join(os.homedir(), 'Library/Caches') : os.homedir()
const dir = fs.mkdtempSync(path.join(parent, 'superland-duel-'))
try {
  const src = path.join(dir, 'src')
  fs.cpSync(path.resolve(__dirname, '../src'), src, {
    recursive: true, dereference: true,
    filter: file => !path.basename(file).startsWith('.gmcache')
  })
  instrument(src)
  const run = spawnSync('gm-cli', ['run'], {
    cwd: src, encoding: 'utf8', shell: process.platform === 'win32',
    timeout: 120000, maxBuffer: 8 * 1024 * 1024
  })
  if (run.error) throw run.error
  const log = run.stdout + run.stderr
  if (run.status !== 0 || !log.includes('SL_DONE')) console.error(log.slice(-3500))
  assert.equal(run.status, 0, 'GameMaker failed to run')
  for (const [name] of checks) assert.ok(log.includes('SL_PASS ' + name), 'Failed at ' + name)
  assert.ok(log.includes('SL_DONE'), 'Runner exited before the smoke test finished')
  console.log('Duel verified through boarding, pause, attacks, KO, timeout, rematch and practice.')
} finally {
  fs.rmSync(dir, {recursive: true, force: true})
}
