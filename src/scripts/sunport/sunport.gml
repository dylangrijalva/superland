// Small hard-edged light sources retain the pixel grid at any window size.
function glint(_x, _y, _c, _size) {
    draw_set_color(_c);
    draw_line(_x - _size, _y, _x + _size, _y);
    draw_line(_x, _y - _size, _x, _y + _size);
    draw_set_color(c_white);
    draw_point(_x, _y);
}

function draw_sunport(_offset) {
    var _time = global.fx ? global.clock_s : 0;
    var _pan = global.fx ? round(_offset) : 0;
    draw_set_color(c_white);
    draw_set_alpha(1);
    if (global.fx && global.sky_ok) {
        shader_set(sh_sundown);
        shader_set_uniform_f(sky_time, _time);
        shader_set_uniform_f(sky_offset, round(_pan * 0.18));
        draw_rectangle(0, 0, 640, 360, false);
        shader_reset();
    } else {
        draw_rectangle_colour(0, 0, 640, 110, #17153F, #17153F, #96519C, #96519C, false);
        draw_rectangle_colour(0, 110, 640, 213, #96519C, #96519C, #FF9E64, #FF9E64, false);
        draw_rectangle_colour(0, 213, 640, 360, #BC648A, #BC648A, #121630, #121630, false);
        draw_set_color(#FFE29C);
        draw_circle(397, 126, 49, false);
        draw_set_color(c_white);
    }

    var _city = -32 - round(_pan * 0.5);
    var _harbor = -32 - _pan;
    draw_sprite(spr_clouds, 0, -32 - round(_pan * 0.22 + sin(_time * 0.09) * 21), 0);
    draw_sprite(spr_city, 0, _city, 0);
    draw_sprite(spr_harbor, 0, _harbor, 0);
    if (!global.fx) return;

    if (sin(_time * 3.3) > 0.5) {
        glint(_city + 211, 83, #FF656E, 2);
        glint(_city + 590, 101, #FF8592, 1);
        glint(_harbor + 647, 170, #FF696F, 2);
    } else if (sin(_time * 3.3) < -0.55) {
        glint(_harbor + 88, 172, #FF8982, 2);
        glint(_city + 550, 122, #FF706D, 1);
    }
    // Distant commuter shuttles and short ion trails.
    for (var _i = 0; _i < 3; _i++) {
        var _x = floor((_time * (18 + 4 * _i) + 183 + 272 * _i) mod 780) - 70;
        var _y = 36 + 29 * _i + round(3 * sin(_time * 0.8 + _i));
        draw_set_alpha(0.38);
        draw_line_colour(_x - 37, _y + 1, _x, _y + 1, #C589CF, #FFF2B7);
        draw_set_alpha(1);
        draw_set_color(#342155);
        draw_rectangle(_x, _y, _x + 9, _y + 1, false);
        draw_line(_x + 3, _y - 1, _x + 6, _y - 1);
        draw_set_color(#FFE9B4);
        draw_line(_x - 3, _y, _x, _y);
        draw_point(_x + 7, _y);
    }
    draw_set_color(c_white);
}

// Light only the sprite's opaque edge. Nearest-neighbor sampling keeps linework sharp.
function lit_mech(_spr, _frame, _x, _y, _sx, _sy, _tint, _power, _flash) {
    var _active = global.fx && global.light_ok;
    if (_active) {
        var _tex = sprite_get_texture(_spr, _frame);
        var _band = floor(_y + _x * 0.33 + (global.clock_s * 95 mod 360) - 230);
        shader_set(sh_radiance);
        shader_set_uniform_f(global.grid_uniform, texture_get_texel_width(_tex),
            texture_get_texel_height(_tex), _band, _flash);
        shader_set_uniform_f(global.light_uniform, color_get_red(_tint) / 255,
            color_get_green(_tint) / 255, color_get_blue(_tint) / 255, _power);
    }
    draw_sprite_ext(_spr, _frame, _x, _y, _sx, _sy, 0, c_white, 1);
    if (_active) shader_reset();
}

function draw_drone(_x, _y, _clock, _flash, _tint) {
    var _hot = _clock >= 120;
    var _light = _hot ? #FF945B : #61F4ED;
    if (_hot || (_clock < 8 && _flash <= 0)) {
        draw_set_alpha(_hot ? 0.5 : 0.18);
        draw_set_color(#FF9D5E);
        draw_circle(_x, _y, 82, true);
        if (_hot) draw_circle(_x, _y, 82 * (180 - _clock) / 60, true);
        draw_set_alpha(1);
    }
    draw_set_color(#15142D);
    draw_rectangle(_x - 16, _y - 5, _x + 16, _y + 4, false);
    draw_circle(_x, _y, 11, false);
    draw_set_color(_flash > 0 ? c_white : #978FCA);
    draw_circle(_x, _y, 9, false);
    draw_set_color(#201838);
    draw_rectangle(_x - 7, _y - 4, _x + 7, _y + 3, false);
    draw_set_color(_light);
    draw_rectangle(_x - 3, _y - 2, _x + 3, _y + 1, false);
    for (var _d = -1; _d <= 1; _d += 2) {
        draw_line(_x + _d * 12, _y + 5, _x + _d * 15, _y + 5);
    }
    if (_flash > 0) {
        draw_set_color(_tint);
        draw_circle(_x, _y, 12 + (12 - _flash) * 2, true);
        for (var _a = 0; _a < 360; _a += 45) {
            glint(_x + round(lengthdir_x(40 - _flash * 2, _a)),
                _y + round(lengthdir_y(40 - _flash * 2, _a)), _tint, 2);
        }
    }
    draw_set_color(c_white);
}
