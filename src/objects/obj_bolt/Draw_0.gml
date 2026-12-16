var _radius = max(14, 30 - (ground_y - y) * 0.12);
draw_set_color(#091426);
draw_ellipse(x - _radius, ground_y - 3, x + _radius, ground_y + 4, false);
draw_set_color(c_white);
draw_sprite_ext(sprite_index, image_index, round(x), round(y), facing, 1, 0, c_white, 1);
