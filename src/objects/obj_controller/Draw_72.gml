// Training deck. The bright lip marks the landing height.
draw_clear(#102033);
draw_set_color(#21394F);
draw_rectangle(0, floor_y, room_width, room_height, false);
draw_set_color(#14283E);
for (var _x = 0; _x < room_width; _x += 64) {
    draw_line(_x, floor_y, _x, room_height);
}
draw_rectangle(0, floor_y + 8, room_width, floor_y + 12, false);
draw_set_color(#70DAEC);
draw_rectangle(0, floor_y, room_width, floor_y + 2, false);
draw_set_color(c_white);
