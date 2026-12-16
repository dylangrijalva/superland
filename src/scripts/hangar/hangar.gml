// One bitmap strip, one logical pixel grid for both the hangar and HUD.
function lettering(_x, _y, _text, _color, _scale = 1) {
    for (var _i = 1; _i <= string_length(_text); _i++) {
        var _cell = ord(string_char_at(_text, _i)) - 32;
        if (_cell > 0 && _cell < 95) {
            draw_sprite_part_ext(spr_alphabet, 0, _cell * 6, 0, 6, 8, _x, _y,
                _scale, _scale, _color, 1);
        }
        _x += 6 * _scale;
    }
}

function badge(_x, _y, _key, _color) {
    var _w = string_length(_key) * 6 + 7;
    draw_set_color(_color);
    draw_rectangle(_x, _y, _x + _w, _y + 12, false);
    lettering(_x + 4, _y + 3, _key, #19132B);
    draw_set_color(c_white);
}

// Clipped corners cut on the same diagonal as the title.
function plate(_x, _y, _w, _h, _color, _cut = 5) {
    draw_set_color(_color);
    draw_rectangle(_x, _y + _cut, _x + _w - 1, _y + _h - _cut - 1, false);
    draw_rectangle(_x + _cut, _y, _x + _w - 1, _y + _cut - 1, false);
    draw_rectangle(_x, _y + _h - _cut, _x + _w - 1, _y + _h - 1, false);
    for (var _j = 0; _j < _cut; _j++) {
        draw_line(_x + _j, _y + _cut - _j, _x + _j, _y + _cut);
        draw_line(_x + _w - 1 - _j, _y + _h - _cut - 1, _x + _w - 1 - _j, _y + _h - _cut + _j - 1);
    }
    draw_set_color(c_white);
}

function hangar_menu(_slot, _frame, _hover, _play) {
    var _m = global.roster[_slot];
    var _accent = _m.tint;
    var _ink = #16152D;
    var _paper = #FFF7DF;
    var _muted = #B4ACD3;
    var _time = global.fx ? global.clock_s : 0;
    draw_sprite(spr_logo, 0, 23, 15);
    // A docking ring behind the live, two-times preview.
    var _cx = 466;
    var _cy = 205;
    draw_set_color(#15152C);
    draw_ellipse(_cx - 107, _cy - 11, _cx + 107, _cy + 22, false);
    draw_set_color(_accent);
    draw_ellipse(_cx - 106, _cy - 12, _cx + 106, _cy + 16, false);
    draw_set_color(#343359);
    draw_ellipse(_cx - 106, _cy - 16, _cx + 106, _cy + 13, false);
    draw_set_color(#171531);
    draw_ellipse(_cx - 84, _cy - 12, _cx + 84, _cy + 9, false);
    for (var _i = 0; _i < 24; _i++) {
        var _a = _i * 15 + floor(_time * 22);
        draw_set_color((_i mod 6 == 0) ? _paper : _accent);
        draw_line(_cx + round(lengthdir_x(87, _a)), _cy - 1 + round(lengthdir_y(11, _a)),
                  _cx + round(lengthdir_x(99, _a)), _cy - 1 + round(lengthdir_y(13, _a)));
    }
    if (global.fx) {
        draw_set_alpha(0.65);
        for (var _i = 0; _i < 16; _i++) {
            var _px = _cx - 94 + ((_i * 73) mod 188);
            var _py = _cy - floor((_i * 43 + _time * (14 + _i)) mod 135);
            glint(_px, _py, _accent, _i mod 3);
        }
        draw_set_alpha(1);
    }
    lit_mech(_m.rest, _frame, _cx, _cy, 2, 2, _accent, 0.5, 0);

    plate(30, 93, 249, 119, _ink, 10);
    plate(32, 95, 245, 115, #23203D, 9);
    plate(32, 95, 245, 25, _accent, 8);
    lettering(44, 104, "SELECT YOUR MECH", _ink);
    lettering(226, 104, "0" + string(_slot + 1) + "/06", _ink);
    for (var _i = 0; _i < 4; _i++) {
        var _x = 247 + _i * 5;
        draw_line_width_color(_x, 130, _x - 9, 152, 3, #484263, #484263);
    }
    lettering(44, 129, _m.title, _paper, 3);
    badge(44, 160, "J", _accent);
    lettering(65, 163, _m.move_name, _paper);
    badge(44, 180, "K", _accent);
    lettering(65, 183, _m.guard_name, _paper);
    lettering(209, 163, "RUN", _muted);
    lettering(209, 183, "JUMP", _muted);
    for (var _j = 0; _j < 2; _j++) {
        var _count = _j == 0 ? round(_m.stride * 1.12) : round(sqr(_m.lift) / (_m.fall * 56));
        for (var _k = 0; _k < 5; _k++) {
            draw_set_color(_k < _count ? _accent : #484565);
            var _xx = 237 + _k * 6;
            var _yy = 163 + _j * 20;
            draw_rectangle(_xx, _yy, _xx + 3, _yy + 6, false);
        }
    }

    draw_set_color(#110F25);
    draw_rectangle(0, 245, 640, 360, false);
    draw_set_color(#292341);
    draw_rectangle(0, 246, 640, 305, false);
    for (var _i = 0; _i < array_length(global.roster); _i++) {
        var _who = global.roster[_i];
        var _selected = _slot == _i;
        var _x = 29 + 98 * _i;
        var _y = _selected ? 226 : 231;
        var _color = _who.tint;
        var _border = _selected ? _color : (_hover == _i ? _paper : #60577E);
        plate(_x, _y, 92, 81, _border, 7);
        plate(_x + 2, _y + 2, 88, 77, _ink, 6);
        var _back = merge_color(_ink, _color, _selected ? 0.32 : 0.14);
        plate(_x + 3, _y + 3, 86, 57, _back, 5);
        for (var _j = 0; _j < 5; _j++) {
            draw_line_color(_x + 6 + _j * 9, _y + 59, _x + 36 + _j * 9, _y + 5,
                merge_color(_back, _color, 0.17), _back);
        }
        var _crop = _i == 4 ? 22 : (_i == 5 ? 39 : 33);
        draw_sprite_part(_who.rest, 0, 38, _crop, 84, 56, _x + 4, _y + 4);
        if (_selected) {
            draw_set_color(_color);
            draw_rectangle(_x + 2, _y + 60, _x + 89, _y + 74, false);
            draw_triangle(_x + 39, _y - 9, _x + 53, _y - 9, _x + 46, _y - 3, false);
        }
        lettering(_x + 8, _y + 65, string(_i + 1), _selected ? _ink : _color);
        lettering(_x + 46 - string_length(_who.title) * 3, _y + 65, _who.title, _selected ? _ink : _paper);
    }
    badge(30, 329, "A/D", _paper);
    lettering(63, 332, "SELECT", _paper);
    badge(121, 329, "F", _muted);
    lettering(142, 332, global.fx ? "FX ON" : "FX OFF", _muted);
    badge(197, 329, "M", _muted);
    lettering(218, 332, global.muted ? "MUTED" : "SOUND ON", _muted);
    plate(467, 321, 144, 28, _play ? _paper : #FFCD62, 6);
    badge(476, 328, "ENTER", _ink);
    lettering(480, 331, "ENTER", _paper);
    lettering(524, 328, "PLAY", _ink, 2);
    draw_set_color(_ink);
    var _ax = 590 + round(2 * sin(_time * 5));
    draw_triangle(_ax, 328, _ax, 341, _ax + 8, 335, false);
    draw_set_color(c_white);
}

function pilot_hud(_p) {
    var _m = _p.mech;
    var _ink = #14132B;
    var _paper = #FFF3D7;
    plate(14, 13, 116, 27, _ink);
    plate(17, 16, 6, 21, _m.tint, 2);
    lettering(31, 20, _m.title, _m.tint, 2);
    plate(537, 13, 89, 23, _ink);
    badge(543, 18, "ESC", #D0C7E9);
    lettering(575, 21, "HANGAR", _paper);
    if (_p.drill) {
        plate(258, 13, 124, 23, _ink);
        lettering(268, 21, "DRONE   SCORE " + string(_p.hits), _paper);
    }
    if (_p.boarding) {
        lettering(220, 330, "BOARDING MOSS    SPACE TO SKIP", _paper);
        return;
    }
    badge(22, 326, "A/D", _m.tint);
    lettering(54, 329, "MOVE", _paper);
    badge(100, 326, "W", _m.tint);
    lettering(121, 329, "JUMP", _paper);
    badge(169, 326, "J", _m.tint);
    lettering(190, 329, _m.move_name, _paper);
    badge(313, 326, "K", _m.tint);
    lettering(334, 329, "HOLD " + _m.guard_name, _paper);
    badge(490, 326, "T", _m.tint);
    lettering(511, 329, _p.drill ? "DISMISS DRONE" : "TRAINING DRONE", _paper);
}
