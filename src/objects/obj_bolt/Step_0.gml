if (global.in_menu) exit;
var _dt = 1000 / game_get_speed(gamespeed_fps);
burst_age++;
flashing = max(0, flashing - 1);
drone_flash = max(0, drone_flash - 1);

if (boarding) {
    // Let the courier take the seat, or skip straight to the controls.
    frame_ms += _dt * 1.35;
    if (frame_ms >= board_ms[image_index]) {
        frame_ms -= board_ms[image_index];
        image_index++;
        if (image_index == 15) audio_play_sound(snd_board, 2, false);
    }
    if (image_index >= image_number || (image_index > 0 && keyboard_check_pressed(vk_space))) {
        boarding = false;
        set_pose(mech.rest);
    }
    exit;
}

var _move = (keyboard_check(ord("D")) || keyboard_check(vk_right))
          - (keyboard_check(ord("A")) || keyboard_check(vk_left));
if (flinching) _move = 0;
if (!attacking && _move != 0) facing = _move;
var _ground = place_meeting(x, y + 1, obj_block);
if (_ground) grace = 5;
else grace = max(0, grace - 1);
jump_buffer = max(0, jump_buffer - 1);
if (!flinching && (keyboard_check_pressed(ord("W")) || keyboard_check_pressed(vk_up)
    || keyboard_check_pressed(vk_space))) jump_buffer = 6;
if (jump_buffer > 0 && grace > 0) {
    velocity_y = -mech.lift;
    jump_buffer = 0;
    grace = 0;
    remainder_y = 0;
    burst_age = 0;
    burst_x = x;
    burst_y = y;
    audio_play_sound(snd_bolt_jump, 1, false, 0.8, 0, mech.pitch);
}

var _guard = !flinching && !attacking && keyboard_check(ord("K"));
if (_guard && !defending) audio_play_sound(snd_guard, 1, false, 0.77, 0, mech.pitch);
defending = _guard;
if (!flinching && !attacking && !defending && keyboard_check_pressed(ord("J"))) {
    attacking = true;
    audio_play_sound(mech.cue, 1, false);
}

// Keep a single collision shape and resolve each pixel even on fast falls.
remainder_x += _move * mech.stride * ((attacking || defending) ? 0.5 : 1);
var _dx = sign(remainder_x);
repeat (floor(abs(remainder_x))) {
    var _next_x = x + _dx;
    if (_next_x < 43 || _next_x > room_width - 43 || place_meeting(_next_x, y, obj_block)) {
        remainder_x = 0;
        break;
    }
    x = _next_x;
    remainder_x -= _dx;
}
velocity_y = min(velocity_y + mech.fall, max_fall_speed);
remainder_y += velocity_y;
var _dy = sign(remainder_y);
repeat (floor(abs(remainder_y))) {
    if (place_meeting(x, y + _dy, obj_block)) {
        if (_dy > 0 && velocity_y > 4) {
            burst_age = 0;
            burst_x = x;
            burst_y = y;
        }
        velocity_y = 0;
        remainder_y = 0;
        break;
    }
    y += _dy;
    remainder_y -= _dy;
}
var _airborne = !place_meeting(x, y + 1, obj_block);
if (!_airborne && velocity_y >= 0) {
    velocity_y = 0;
    remainder_y = 0;
}

if (keyboard_check_pressed(ord("T"))) {
    drill = !drill;
    hits = 0;
    pulse_clock = 0;
    audio_play_sound(snd_select, 1, false);
}
if (drill) {
    pulse_clock = (pulse_clock + 1) mod 180;
    drone_y = 240 + round(6 * sin(global.clock_s * 3));
    // The amber ring collapses over one second. Step clear, jump or brace.
    if (pulse_clock == 179 && point_distance(x, y - 34, drone_x, drone_y) < 82) {
        if (defending) {
            hits++;
            drone_flash = 12;
            audio_play_sound(snd_guard, 1, false, 0.75, 0, 1.4);
        } else {
            attacking = false;
            flinching = true;
            flashing = 5;
            audio_play_sound(snd_bolt_step, 1, false, 0.9, 0, 0.65);
        }
    }
}

// Raise once, loop the settled stance, then resume the same guard's recovery.
var _in_guard = sprite_index == mech.block;
var _braced = sprite_index == mech.brace;
var _sprite = (_airborne || _move != 0) ? mech.walk : mech.rest;
var _start = 0;
if (flinching) {
    _sprite = mech.hurt;
} else if (attacking) {
    _sprite = mech.strike;
} else if (defending) {
    _sprite = (_braced || (_in_guard && image_index > mech.settle)) ? mech.brace : mech.block;
} else if (!_airborne && (_braced || (_in_guard && image_index >= 5))) {
    _sprite = mech.block;
    _start = mech.settle + 1;
}
var _new_frame = sprite_index != _sprite;
if (_new_frame || image_index < _start) set_pose(_sprite, _start);
if (_airborne && _sprite == mech.walk) {
    image_index = velocity_y < 0 ? 4 : 12;
    frame_ms = 0;
    exit;
}

var _duration = mech.step_ms;
if (_sprite == mech.rest) _duration = mech.idle_ms[image_index];
else if (_sprite == mech.strike) _duration = mech.attack_ms[image_index] * 0.5;
else if (_sprite == mech.block) _duration = mech.guard_ms[image_index] * 0.5;
else if (_sprite == mech.brace) _duration = mech.brace_ms;
else if (_sprite == mech.hurt) _duration = hurt_ms[image_index] * 0.65;
frame_ms += _dt;
if (frame_ms >= _duration) {
    frame_ms -= _duration;
    _new_frame = true;
    if (defending && _sprite == mech.block && image_index == mech.settle) {
        set_pose(mech.brace);
    } else {
        image_index = (image_index + 1) mod image_number;
        if (image_index == 0) {
            attacking = false;
            flinching = false;
            if (_sprite == mech.block) set_pose(mech.rest);
        } else if (attacking && image_index == mech.impact && drill
            && abs(drone_y - (y - 34)) < 48 && (drone_x - x) * facing >= -10 && abs(drone_x - x) < 90) {
            hits++;
            drone_flash = 12;
            pulse_clock = 0;
        }
    }
}
if (_new_frame && sprite_index == mech.walk && !_airborne && x != xprevious
    && (image_index == 0 || image_index == 8) && !audio_is_playing(snd_bolt_step)) {
    var _pitch = mech.pitch * (image_index == 0 ? 1 : 0.92);
    audio_play_sound(snd_bolt_step, 0, false, 0.8, 0, _pitch);
}
