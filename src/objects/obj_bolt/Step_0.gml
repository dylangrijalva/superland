var _move = keyboard_check(ord("D")) - keyboard_check(ord("A"));
if (!attacking && _move != 0) facing = _move;

if (y == ground_y && keyboard_check_pressed(ord("W"))) {
    velocity_y = -jump_speed;
}
defending = !attacking && keyboard_check(ord("K"));
if (!attacking && !defending && keyboard_check_pressed(ord("J"))) {
    attacking = true;
}

// Keep the punch facing its original direction while allowing a slower strafe.
x = clamp(x + _move * move_speed * ((attacking || defending) ? 0.5 : 1), 43, room_width - 43);
velocity_y += fall_accel;
y = min(y + velocity_y, ground_y);
if (y == ground_y) velocity_y = 0;

var _airborne = y < ground_y;
// Lower the shield on release. A punch or jump can interrupt the recovery.
var _lowering = !defending && !attacking && !_airborne
    && sprite_index == spr_bolt_defend && image_index >= guard_pose;
var _sprite = attacking ? spr_bolt_attack
    : ((defending || _lowering) ? spr_bolt_defend
    : ((_airborne || _move != 0) ? spr_bolt_walk : spr_bolt_idle));
if (sprite_index != _sprite) {
    sprite_index = _sprite;
    image_index = 0;
    frame_ms = 0;
}

if (_airborne && !attacking && !defending) {
    image_index = velocity_y < 0 ? 4 : 12;
    frame_ms = 0;
    exit;
}

// Hold the fully raised shield until K is released.
if (defending && image_index >= guard_pose) {
    image_index = guard_pose;
    frame_ms = 0;
    exit;
}

var _guard_anim = sprite_index == spr_bolt_defend;
frame_ms += 1000 / game_get_speed(gamespeed_fps) * ((attacking || _guard_anim) ? 2 : 1);
var _duration = attacking ? punch_ms[image_index]
    : (_guard_anim ? guard_ms[image_index] : (sprite_index == spr_bolt_idle ? idle_ms[image_index] : 70));
if (frame_ms >= _duration) {
    frame_ms -= _duration;
    image_index = (image_index + 1) mod image_number;
    if (image_index == 0) attacking = false;
}
