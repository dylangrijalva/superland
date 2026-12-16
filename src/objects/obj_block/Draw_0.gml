// Keep the deck trim pixel-sized even when the block is stretched in the room.
draw_self();
draw_set_color(#14283E);
for (var _x = bbox_left; _x <= bbox_right; _x += 64) {
    draw_line(_x, bbox_top, _x, bbox_bottom);
}
draw_rectangle(bbox_left, bbox_top + 8, bbox_right, min(bbox_top + 12, bbox_bottom), false);
draw_set_color(#70DAEC);
draw_rectangle(bbox_left, bbox_top, bbox_right, bbox_top + 2, false);
draw_set_color(c_white);
