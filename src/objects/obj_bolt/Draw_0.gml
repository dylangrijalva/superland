if (global.in_menu) exit;
var _surface = global.duel ? global.deck_y : room_height + 1;
if (!global.duel) with (obj_block) {
    if (other.x >= bbox_left && other.x <= bbox_right && bbox_top >= other.y) {
        _surface = min(_surface, bbox_top);
    }
}
if (_surface <= room_height) {
    var _radius = max(14, 30 - (_surface - y) * 0.12);
    draw_set_color(#17132D);
    draw_ellipse(x - _radius, _surface - 2, x + _radius, _surface + 3, false);
    draw_set_color(c_white);
}
if (drill) draw_drone(drone_x, drone_y, pulse_clock, drone_flash, mech.tint);
if (global.fx && burst_age < 15 && !boarding) {
    draw_set_color(mech.tint);
    draw_set_alpha(1 - burst_age / 15);
    for (var _i = -3; _i <= 3; _i++) {
        if (_i == 0) continue;
        var _px = burst_x + sign(_i) * (13 + burst_age * abs(_i));
        var _py = burst_y - round(sin(burst_age * pi / 15) * (15 - abs(_i) * 3));
        draw_rectangle(_px, _py, _px + 3, _py + 1, false);
    }
    draw_set_alpha(1);
    draw_set_color(c_white);
}
var _power = defending ? 0.8 + 0.2 * sin(global.clock_s * 5) : (attacking ? 0.5 : 0);
lit_mech(sprite_index, image_index, round(x), round(y), facing, 1, mech.tint, _power, flashing / 6);
