// The roster is shared by the selector and the player. Clip indices are zero-based.
// Stride and lift use pixels per 60 Hz step, and frame times use atlas milliseconds.
function build_roster() {
    return [
        {
            title: "BOLT", tint: #65DFFF, stride: 3, lift: 10, fall: 0.45, pitch: 1,
            move_name: "PISTON PUNCH", guard_name: "THUNDERLOCK", cue: snd_bolt_punch,
            damage: 15, reach: 91,
            rest: spr_bolt_idle, walk: spr_bolt_walk, strike: spr_bolt_attack,
            block: spr_bolt_defend, brace: spr_bolt_defend_idle, hurt: spr_bolt_hurt,
            settle: 11, impact: 9, step_ms: 70, brace_ms: 100,
            idle_ms: [170, 110, 100, 110, 120, 120, 140, 150, 100, 90, 110, 120, 120, 110, 120, 150],
            attack_ms: [80, 70, 70, 80, 90, 110, 60, 50, 40, 100, 60, 60, 60, 70, 70, 80, 80, 80, 90, 130],
            guard_ms: [70, 70, 80, 60, 50, 60, 90, 80, 90, 120, 120, 90, 70, 60, 90, 200]
        },
        {
            title: "DASH", tint: #C6F668, stride: 4.4, lift: 9.6, fall: 0.4, pitch: 1.25,
            move_name: "JET RUSH", guard_name: "SLIPSTREAM", cue: snd_dash,
            damage: 12, reach: 100,
            rest: spr_dash_idle, walk: spr_dash_walk, strike: spr_dash_attack,
            block: spr_dash_defend, brace: spr_dash_defend_idle, hurt: spr_dash_hurt,
            settle: 11, impact: 9, step_ms: 50, brace_ms: 80,
            idle_ms: [170, 110, 100, 110, 120, 120, 140, 150, 100, 90, 110, 120, 120, 110, 120, 150],
            attack_ms: [80, 70, 70, 80, 90, 110, 60, 50, 40, 100, 60, 60, 60, 70, 70, 80, 80, 80, 90, 130],
            guard_ms: [90, 60, 60, 50, 50, 60, 110, 80, 50, 70, 110, 110, 70, 70, 90, 270]
        },
        {
            title: "PETAL", tint: #FF90BD, stride: 3.25, lift: 10, fall: 0.33, pitch: 1.18,
            move_name: "HEART BURST", guard_name: "PARASOL WALTZ", cue: snd_petal,
            damage: 12, reach: 113,
            rest: spr_petal_idle, walk: spr_petal_walk, strike: spr_petal_attack,
            block: spr_petal_defend, brace: spr_petal_defend_idle, hurt: spr_petal_hurt,
            settle: 10, impact: 9, step_ms: 60, brace_ms: 90,
            idle_ms: [150, 90, 80, 90, 100, 100, 120, 130, 80, 70, 90, 100, 100, 90, 100, 130],
            attack_ms: [80, 70, 70, 80, 90, 110, 60, 50, 40, 100, 60, 60, 60, 70, 70, 80, 80, 80, 90, 130],
            guard_ms: [70, 60, 70, 60, 50, 70, 100, 80, 70, 90, 100, 90, 80, 80, 90, 240]
        },
        {
            title: "MOSS", tint: #ADEA86, stride: 2.3, lift: 10.6, fall: 0.51, pitch: 0.85,
            move_name: "WILD BLOOM", guard_name: "BRIAR RAMPART", cue: snd_moss,
            damage: 17, reach: 97,
            rest: spr_moss_idle, walk: spr_moss_walk, strike: spr_moss_attack,
            block: spr_moss_defend, brace: spr_moss_defend_idle, hurt: spr_moss_hurt,
            settle: 10, impact: 10, step_ms: 90, brace_ms: 120,
            idle_ms: [190, 130, 120, 130, 140, 140, 160, 170, 120, 110, 130, 140, 140, 130, 140, 170],
            attack_ms: [80, 70, 70, 80, 90, 110, 60, 50, 40, 60, 100, 60, 60, 70, 70, 80, 80, 80, 90, 130],
            guard_ms: [60, 70, 80, 70, 60, 60, 80, 80, 80, 110, 110, 90, 80, 80, 90, 200]
        },
        {
            title: "EMBER", tint: #FFAC58, stride: 2.5, lift: 10.8, fall: 0.56, pitch: 0.77,
            move_name: "STEAM STOMP", guard_name: "BOILER LOCK", cue: snd_ember,
            damage: 20, reach: 88,
            rest: spr_ember_idle, walk: spr_ember_walk, strike: spr_ember_attack,
            block: spr_ember_defend, brace: spr_ember_defend_idle, hurt: spr_ember_hurt,
            settle: 11, impact: 12, step_ms: 80, brace_ms: 110,
            idle_ms: [170, 110, 100, 110, 120, 120, 140, 150, 100, 90, 110, 120, 120, 110, 120, 150],
            attack_ms: [80, 70, 70, 80, 90, 110, 60, 50, 80, 80, 80, 60, 100, 70, 70, 80, 80, 80, 90, 130],
            guard_ms: [60, 70, 90, 60, 50, 60, 90, 80, 90, 100, 110, 90, 70, 80, 90, 210]
        },
        {
            title: "FROST", tint: #B3D9FF, stride: 3.6, lift: 11, fall: 0.46, pitch: 1.09,
            move_name: "GLACIER CLAW", guard_name: "RIMEBREAK", cue: snd_frost,
            damage: 15, reach: 97,
            rest: spr_frost_idle, walk: spr_frost_walk, strike: spr_frost_attack,
            block: spr_frost_defend, brace: spr_frost_defend_idle, hurt: spr_frost_hurt,
            settle: 10, impact: 11, step_ms: 60, brace_ms: 100,
            idle_ms: [170, 110, 100, 110, 120, 120, 140, 150, 100, 90, 110, 120, 120, 110, 120, 150],
            attack_ms: [80, 70, 70, 80, 90, 110, 60, 50, 40, 60, 60, 100, 60, 70, 70, 80, 80, 80, 90, 130],
            guard_ms: [60, 70, 80, 70, 80, 50, 70, 80, 90, 100, 110, 60, 70, 90, 90, 230]
        }
    ];
}
