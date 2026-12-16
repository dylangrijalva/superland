var _move = keyboard_check(ord("D")) - keyboard_check(ord("A"));
if (!attacking && _move != 0) facing = _move;

if (y == ground_y && keyboard_check_pressed(ord("W"))) {
    velocity_y = -jump_speed;
}
if (!attacking && keyboard_check_pressed(ord("S"))) {
    attacking = true;
}

// Keep the punch facing its original direction while allowing a slower strafe.
x = clamp(x + _move * move_speed * (attacking ? 0.5 : 1), 43, room_width - 43);
velocity_y += fall_accel;
y = min(y + velocity_y, ground_y);
if (y == ground_y) velocity_y = 0;

var _airborne = y < ground_y;
var _sprite = attacking ? spr_bolt_attack
    : ((_airborne || _move != 0) ? spr_bolt_walk : spr_bolt_idle);
if (sprite_index != _sprite) {
    sprite_index = _sprite;
    image_index = 0;
    frame_ms = 0;
}

if (_airborne && !attacking) {
    image_index = velocity_y < 0 ? 4 : 12;
    frame_ms = 0;
    exit;
}

// Play the punch at double speed and loop only the locomotion animations.
frame_ms += 1000 / game_get_speed(gamespeed_fps) * (attacking ? 2 : 1);
var _duration = attacking ? punch_ms[image_index]
    : (sprite_index == spr_bolt_idle ? idle_ms[image_index] : 70);
if (frame_ms >= _duration) {
    frame_ms -= _duration;
    image_index = (image_index + 1) mod image_number;
    if (image_index == 0) attacking = false;
}
