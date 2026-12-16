// Project the shadow onto the nearest block under Bolt.
var _surface = room_height + 1;
with (obj_block) {
    if (other.x >= bbox_left && other.x <= bbox_right && bbox_top >= other.y) {
        _surface = min(_surface, bbox_top);
    }
}
if (_surface <= room_height) {
    var _radius = max(14, 30 - (_surface - y) * 0.12);
    draw_set_color(#091426);
    draw_ellipse(x - _radius, _surface - 3, x + _radius, _surface + 4, false);
    draw_set_color(c_white);
}
draw_sprite_ext(sprite_index, image_index, round(x), round(y), facing, 1, 0, c_white, 1);
