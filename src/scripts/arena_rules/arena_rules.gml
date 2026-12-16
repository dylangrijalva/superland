// Match transitions run in controller scope. A rematch reuses both instances.
function start_duel() {
    global.in_menu = false;
    global.duel = true;
    if (!instance_exists(rival)) rival = instance_create_layer(474, global.deck_y, human.layer, obj_bolt);
    human.rounds = 0;
    rival.rounds = 0;
    round_no = 0;
    start_round();
}

function start_round() {
    round_no++;
    phase = "ready";
    phase_ticks = 120;
    time_left = 3600;
    winner = 0;
    paused = false;
    hit_stop = 0;
    human.deploy(selection, false, round_no == 1);
    rival.deploy(bot_slot, true, round_no == 1);
    human.foe = rival;
    rival.foe = human;
    audio_play_sound(snd_launch, 2, false, 0.8);
}

function return_to_hangar() {
    if (instance_exists(rival)) instance_destroy(rival);
    rival = noone;
    human.foe = noone;
    global.in_menu = true;
    global.duel = false;
    phase = "menu";
    picking_bot = false;
    paused = false;
    hit_stop = 0;
    preview_ms = 0;
    preview_frame = 0;
    menu_tick = 0;
    audio_play_sound(snd_select, 2, false);
}

// A CPU commits to a plan for several frames. It reacts to poses and spacing,
// and has the same windup, recovery, jump and guard constraints as the human.
function think_ahead(_level) {
    ai_strike = false;
    ai_jump = false;
    ai_wait = max(0, ai_wait - 1);
    if (flinching) {
        ai_move = 0;
        ai_guard = false;
        ai_think = 3;
        return;
    }
    if (--ai_think > 0) return;
    ai_think = irandom_range(14, 21) - _level * 5;
    var _dx = foe.x - x;
    var _dist = abs(_dx);
    var _dir = sign(_dx);
    var _height = abs(foe.y - y);
    var _near = _dist < mech.reach - 5;
    ai_guard = false;
    ai_move = 0;
    if (attacking) {
        // Follow a retreating opponent through the windup, without turning mid-strike.
        if (image_index < mech.impact && _dist > mech.reach - 18) ai_move = _dir;
        return;
    }
    if (foe.attacking && foe.image_index <= foe.mech.impact
        && _dist < foe.mech.reach + 20 && _height < 62 && irandom(99) < 12 + 22 * _level) {
        ai_guard = true;
        ai_think = max(ai_think, 5 + (foe.mech.impact - foe.image_index) * 2);
        return;
    }
    if (_near && _height < 46 && ai_wait <= 0 && attack_lock == 0) {
        ai_strike = true;
        ai_wait = irandom_range(85, 113) - 18 * _level;
        return;
    }
    if (!_near) {
        ai_move = _dir;
        if (_dist > 140 && _dist < 260 && y == global.deck_y && irandom(99) < 9 + 3 * _level) ai_jump = true;
    } else if (ai_wait > 5) {
        if (irandom(99) < 37) ai_move = -_dir;
        else ai_guard = irandom(99) < 22 + 11 * _level;
    }
}

function separate_fighters(_a, _b) {
    // Let a jump clear the other chassis. Below that, share displacement at the walls.
    if (abs(_a.y - _b.y) >= 60 || abs(_a.x - _b.x) >= 54) return;
    var _left = _a.x <= _b.x ? _a : _b;
    var _right = _left == _a ? _b : _a;
    var _mid = clamp(round((_left.x + _right.x) / 2), 70, room_width - 70);
    _left.x = _mid - 27;
    _right.x = _mid + 27;
}

function can_connect(_from, _to) {
    var _ahead = (_to.x - _from.x) * _from.facing;
    return _from.live_ticks > 0 && _ahead >= 0 && _ahead <= _from.mech.reach
        && abs(_from.y - _to.y) < 50;
}

function resolve_contact(_from, _to) {
    _from.live_ticks = 0;
    var _block = _to.defending && _to.facing != _from.facing;
    var _perfect = _block && _to.guard_age <= 7;
    var _loss = _perfect ? 0 : (_block ? 2 : _from.mech.damage);
    _to.hp = max(0, _to.hp - _loss);
    _to.trail_wait = 10;
    _to.hit_age = 0;
    _to.hit_text = _perfect ? "PARRY" : (_block ? "BLOCK -2" : "-" + string(_loss));
    _to.hit_color = _block ? #78F6FF : #FFCD69;
    _to.hit_x = _to.x - _from.facing * 24;
    _to.hit_y = _to.y - 36;
    if (_block) {
        _from.impulse = -_from.facing * (_perfect ? 9 : 2.4);
        _to.impulse = _from.facing * (_perfect ? 0 : 2.2);
        if (_perfect) _from.attack_lock = 50;
        audio_play_sound(snd_guard, 3, false, 0.77, 0, _perfect ? 1.6 : 1.2);
    } else {
        _to.attacking = false;
        _to.live_ticks = 0;
        _to.flinching = true;
        _to.flashing = 5;
        _to.impulse = _from.facing * (_loss * 0.45);
        _to.set_pose(_to.mech.hurt);
        audio_play_sound(snd_contact, 3, false, 0.95, 0, _to.mech.pitch);
    }
    hit_stop = max(hit_stop, _block ? 3 : 5);
}

// Above-head IDs stay distinct even when the same mech fights itself.
function duel_cues(_pilot) {
    var _tag = _pilot.cpu ? "CPU" : "P1";
    var _color = _pilot.cpu ? #FF8F99 : #67E9FF;
    var _x = _pilot.x;
    var _y = max(65, _pilot.y - (_pilot.mech.rest == spr_ember_idle ? 106 : 98));
    if (_pilot.hit_age < 32) {
        _tag = _pilot.hit_text;
        _color = _pilot.hit_color;
        _y = max(65, _y - floor(_pilot.hit_age * 0.5));
    }
    var _w = string_length(_tag) * 6 + 10;
    plate(_x - _w div 2, _y, _w, 13, #14122A, 3);
    center_label(_x, _y + 3, _tag, _color);
    draw_set_color(_color);
    draw_triangle(_x - 3, _y + 14, _x + 3, _y + 14, _x, _y + 17, false);
    draw_set_color(c_white);
    if (global.fx && _pilot.hit_age < 10) {
        var _age = _pilot.hit_age;
        var _r = 5 + _age * 3;
        draw_set_alpha(1 - _age / 10);
        for (var _i = 0; _i < 9; _i++) {
            var _a = _i * 40 + 15;
            var _tip = _r + 5 + (_i mod 3) * 4;
            draw_line_width_color(_pilot.hit_x + lengthdir_x(_r, _a), _pilot.hit_y + lengthdir_y(_r, _a),
                _pilot.hit_x + lengthdir_x(_tip, _a), _pilot.hit_y + lengthdir_y(_tip, _a),
                2, c_white, _pilot.hit_color);
        }
        draw_set_alpha(1);
    }
}
