var _move = keyboard_check(ord("D")) - keyboard_check(ord("A"));
if (!attacking && _move != 0) facing = _move;

if (keyboard_check_pressed(ord("W")) && place_meeting(x, y + 1, obj_block)) {
    velocity_y = -jump_speed;
    remainder_y = 0;
    audio_play_sound(snd_bolt_jump, 1, false);
}
defending = !attacking && keyboard_check(ord("K"));
if (!attacking && !defending && keyboard_check_pressed(ord("J"))) {
    attacking = true;
    // The wind-up leads into the piston strike on frame 8.
    audio_play_sound(snd_bolt_punch, 1, false);
}

// Keep the punch facing its original direction while allowing a slower strafe.
remainder_x += _move * move_speed * ((attacking || defending) ? 0.5 : 1);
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

// Resolve each pixel separately so even thin platforms stop fast falls.
velocity_y = min(velocity_y + fall_accel, max_fall_speed);
remainder_y += velocity_y;
var _dy = sign(remainder_y);
repeat (floor(abs(remainder_y))) {
    if (place_meeting(x, y + _dy, obj_block)) {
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
// Thunderlock plays once. Holding K keeps the shield live without replaying the hit.
var _holding = sprite_index == spr_bolt_defend_idle;
var _deploying = sprite_index == spr_bolt_defend;
var _sprite = (_airborne || _move != 0) ? spr_bolt_walk : spr_bolt_idle;
var _start_frame = 0;
if (attacking) {
    _sprite = spr_bolt_attack;
} else if (defending) {
    _sprite = (_holding || (_deploying && image_index >= guard_pose))
        ? spr_bolt_defend_idle : spr_bolt_defend;
} else if (!_airborne && (_holding || (_deploying && image_index >= 5))) {
    // Start recovery once, whether K was released during deployment or the loop.
    _sprite = spr_bolt_defend;
    _start_frame = guard_pose + 1;
}
var _new_frame = sprite_index != _sprite;
if (_new_frame || image_index < _start_frame) {
    sprite_index = _sprite;
    image_index = _start_frame;
    frame_ms = 0;
}

if (_airborne && !attacking && !defending) {
    image_index = velocity_y < 0 ? 4 : 12;
    frame_ms = 0;
    exit;
}

// Only deployment and recovery use the faster action clock.
var _guard_anim = sprite_index == spr_bolt_defend;
frame_ms += 1000 / game_get_speed(gamespeed_fps) * ((attacking || _guard_anim) ? 2 : 1);
var _duration = attacking ? punch_ms[image_index]
    : (_guard_anim ? guard_ms[image_index]
    : (sprite_index == spr_bolt_defend_idle ? guard_idle_ms
    : (sprite_index == spr_bolt_idle ? idle_ms[image_index] : 70)));
if (frame_ms >= _duration) {
    frame_ms -= _duration;
    image_index = (image_index + 1) mod image_number;
    _new_frame = true;
    if (image_index == 0) attacking = false;
}

// Alternate the pitch on the two foot plants in the walk cycle.
if (_new_frame && sprite_index == spr_bolt_walk && !_airborne && x != xprevious
    && (image_index == 0 || image_index == 8) && !audio_is_playing(snd_bolt_step)) {
    audio_play_sound(snd_bolt_step, 0, false, 1, 0, image_index == 0 ? 1 : 0.92);
}
