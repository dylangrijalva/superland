if (global.in_menu || (global.duel && bbox_top != global.deck_y)) exit;
// Ribbed steel platform with warning marks, rivets and a backlit lip.
var _l = bbox_left, _r = bbox_right, _t = bbox_top, _b = bbox_bottom;
var _floor = _l == 0;
draw_set_color(#111126);
draw_rectangle(_l, _t, _r, _b, false);
var _bottom = _floor ? _t + 28 : _b - 5;
for (var _x = _l; _x < _r; _x += 64) {
    var _end = min(_r - 2, _x + 62);
    draw_set_color(#343058);
    draw_rectangle(_x + 1, _t + 7, _end, _bottom, false);
    draw_set_color(#211E3B);
    draw_rectangle(_x + 4, _t + 10, _end - 3, _bottom - 2, false);
    for (var _i = 0; _i < 5; _i++) {
        var _u = _x + 12 + _i * 8;
        draw_line_width_color(_u, _bottom - 5, _u + 5, _bottom - 14, 4, #100F25, #16132E);
    }
    if (!_floor) {
        draw_line_color(_x + 5, _t + 12, _x + 58, _bottom - 18, #6F5784, #433965);
        draw_line_color(_x + 58, _t + 12, _x + 5, _bottom - 18, #6F5784, #433965);
    }
    draw_set_color(#A78DA9);
    draw_point(_x + 4, _t + 9);
    draw_point(_end - 3, _t + 9);
}
draw_set_color(#7E5280);
draw_rectangle(_l, _t, _r, _t + 4, false);
draw_set_color(#FFAD78);
draw_rectangle(_l, _t, _r, _t + 1, false);
for (var _x = _l; _x <= _r - 32; _x += 64) {
    draw_set_color(#EE697E);
    draw_rectangle(_x + 19, _t + 5, _x + 43, _t + 6, false);
    draw_set_color(#FFE9A1);
    draw_line(_x + 22, _t + 5, _x + 40, _t + 5);
}
draw_set_color(c_white);
