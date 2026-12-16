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

function center_label(_x, _y, _text, _color, _scale = 1) {
    lettering(_x - string_length(_text) * 3 * _scale, _y, _text, _color, _scale);
}

// Clipped corners cut on the same diagonal as the title.
function plate(_x, _y, _w, _h, _color, _cut = 5) {
    draw_set_color(_color);
    draw_rectangle(_x, _y + _cut, _x + _w - 1, _y + _h - _cut - 1, false);
    // One logical row per step. A GPU line stays one device pixel wide on Retina.
    for (var _j = 0; _j < _cut; _j++) {
        var _inset = _cut - _j;
        var _bottom = _y + _h - 1 - _j;
        draw_rectangle(_x + _inset, _y + _j, _x + _w - 1, _y + _j, false);
        draw_rectangle(_x, _bottom, _x + _w - 1 - _inset, _bottom, false);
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
    if (picking_bot) {
        // Both tags remain visible when the two pilots use the same chassis.
        var _player = global.roster[selection];
        plate(356, 10, 255, 25, _ink);
        badge(365, 16, "P1", #67E9FF);
        lettering(393, 19, _player.title, _paper);
        center_label(480, 16, "VS", #FFCD62, 2);
        badge(512, 16, "CPU", #FF8F99);
        lettering(545, 19, _m.title, _paper);
    }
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
    lit_mech(_m.rest, _frame, _cx, _cy, picking_bot ? -2 : 2, 2, _accent, 0.5, 0);

    plate(30, 93, 249, 119, _ink, 10);
    plate(32, 95, 245, 115, #23203D, 9);
    plate(32, 95, 245, 25, _accent, 8);
    lettering(44, 104, picking_bot ? "SELECT CPU OPPONENT" : "SELECT YOUR MECH", _ink);
    lettering(226, 104, "0" + string(_slot + 1) + "/06", _ink);
    for (var _i = 0; _i < 4; _i++) {
        var _x = 247 + _i * 5;
        draw_line_width_color(_x, 130, _x - 9, 152, 3, #484263, #484263);
    }
    lettering(44, picking_bot ? 125 : 129, _m.title, _paper, 3);
    var _row = picking_bot ? 150 : 160;
    var _gap = picking_bot ? 16 : 20;
    badge(44, _row, "J", _accent);
    lettering(65, _row + 3, _m.move_name, _paper);
    badge(44, _row + _gap, "K", _accent);
    lettering(65, _row + _gap + 3, _m.guard_name, _paper);
    lettering(209, _row + 3, "RUN", _muted);
    lettering(209, _row + _gap + 3, "JUMP", _muted);
    for (var _j = 0; _j < 2; _j++) {
        var _count = _j == 0 ? round(_m.stride * 1.12) : round(sqr(_m.lift) / (_m.fall * 56));
        for (var _k = 0; _k < 5; _k++) {
            draw_set_color(_k < _count ? _accent : #484565);
            var _xx = 237 + _k * 6;
            var _yy = _row + 3 + _j * _gap;
            draw_rectangle(_xx, _yy, _xx + 3, _yy + 6, false);
        }
    }
    if (picking_bot) {
        var _levels = ["EASY", "NORMAL", "HARD"];
        var _level_colors = [ #A6E574, #FFCD62, #FF858B ];
        var _level_color = hover_level ? _paper : _level_colors[difficulty];
        plate(32, 183, 245, 27, hover_level ? #473F68 : #322E51, 7);
        badge(44, 190, "W/S", _level_color);
        lettering(77, 193, "DIFFICULTY", _paper);
        center_label(213, 190, _levels[difficulty], _level_color, 2);
        draw_set_color(_level_color);
        draw_triangle(258, 194, 266, 194, 262, 190, false);
        draw_triangle(258, 199, 266, 199, 262, 203, false);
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
        if (picking_bot && selection == _i) badge(_x + 5, _y + 5, "P1", #67E9FF);
        if (picking_bot && _selected) badge(_x + 61, _y + 5, "CPU", #FF8F99);
        if (_selected) {
            draw_set_color(_color);
            draw_rectangle(_x + 2, _y + 60, _x + 89, _y + 73, false);
            draw_triangle(_x + 39, _y - 9, _x + 53, _y - 9, _x + 46, _y - 3, false);
        }
        lettering(_x + 8, _y + 65, string(_i + 1), _selected ? _ink : _color);
        lettering(_x + 46 - string_length(_who.title) * 3, _y + 65, _who.title, _selected ? _ink : _paper);
    }
    badge(30, 329, "A/D", _paper);
    lettering(63, 332, "SELECT", _paper);
    badge(112, 329, "F", _muted);
    lettering(131, 332, global.fx ? "FX ON" : "FX OFF", _muted);
    badge(178, 329, "M", _muted);
    lettering(197, 332, global.muted ? "MUTED" : "SOUND", _muted);
    badge(240, 329, "N", _muted);
    lettering(259, 332, global.music_on ? "MUSIC ON" : "MUSIC OFF", _muted);
    plate(340, 321, 116, 28, hover_train ? #544D78 : #302B4D, 6);
    badge(351, 328, picking_bot ? "ESC" : "T", _paper);
    lettering(picking_bot ? 394 : 380, 331, picking_bot ? "BACK" : "PRACTICE", _paper);
    plate(467, 321, 144, 28, _play ? _paper : #FFCD62, 6);
    badge(476, 328, "ENTER", _ink);
    lettering(480, 331, "ENTER", _paper);
    lettering(521, 328, picking_bot ? "FIGHT" : "NEXT", _ink, 2);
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

// Use the same edge insets on both sides. Damage always drains from the clock outward.
function fighter_meter(_fighter, _right) {
    var _mech = _fighter.mech;
    var _ink = #15132B;
    var _side = _right ? #FF8F99 : #67E9FF;
    var _hp = clamp(ceil(_fighter.hp), 0, 100);
    var _start = _right ? 362 : 64;
    var _width = 214;
    var _face = _right ? 583 : 15;
    plate(_right ? 352 : 12, 11, 276, 46, _ink, 7);
    plate(_face, 14, 42, 40, merge_color(_ink, _mech.tint, 0.25), 5);
    var _crop_y = 43;
    if (_mech.rest == spr_ember_idle) _crop_y = 36;
    if (_mech.rest == spr_frost_idle) _crop_y = 47;
    draw_sprite_part_ext(_mech.rest, 0, 59, _crop_y, 42, 38,
        _right ? _face + 42 : _face, 15, _right ? -1 : 1, 1, c_white, 1);
    badge(_right ? 550 : 64, 17, _right ? "CPU" : "P1", _side);
    lettering(_right ? 542 - string_length(_mech.title) * 12 : 92, 17, _mech.title, #FFF6E0, 2);
    var _number = string(_hp) + " HP";
    lettering(_right ? _start : _start + _width - 6 * string_length(_number), 21, _number, _side);
    // Two victories win the match.
    for (var _i = 0; _i < 2; _i++) {
        var _px = _right ? 439 - _i * 13 : 193 + _i * 13;
        var _won = _fighter.rounds > _i;
        plate(_px, 19, 9, 9, _won ? #FFCD62 : #494367, 3);
        if (!_won) plate(_px + 2, 21, 5, 5, _ink, 1);
    }

    var _pixels = ceil(_width * _hp / 100);
    var _trail = ceil(_width * clamp(_fighter.hp_trail, _hp, 100) / 100);
    var _end = _start + _width - 1;
    draw_set_color(#39334D);
    draw_rectangle(_start, 36, _end, 49, false);
    if (_trail > _pixels) {
        draw_set_color(#FF675C);
        draw_rectangle(_right ? _end - _trail + 1 : _start, 36, _right ? _end : _start + _trail - 1, 49, false);
    }
    if (_pixels > 0) {
        var _left = _right ? _end - _pixels + 1 : _start;
        var _edge = _left + _pixels - 1;
        var _hp_color = _hp <= 25 ? #FF566D : (_hp <= 50 ? #FFBD50 : #51E9B3);
        draw_set_color(merge_color(_hp_color, _ink, 0.35));
        draw_rectangle(_left, 36, _edge, 49, false);
        draw_set_color(_hp_color);
        draw_rectangle(_left, 36, _edge, 46, false);
        draw_set_color(merge_color(_hp_color, c_white, 0.6));
        draw_rectangle(_left, 36, _edge, 37, false);
    }
    draw_set_color(_ink);
    for (var _i = 1; _i < 10; _i++) {
        var _x = _start + round(_width * _i / 10);
        draw_rectangle(_x, 36, _x, 49, false);
    }
    draw_set_color(c_white);
}

function round_banner(_title, _caption, _color) {
    var _w = max(156, string_length(_title) * 18 + 52, string_length(_caption) * 6 + 32);
    var _x = 320 - _w div 2;
    plate(_x, 94, _w, 60, #16132E, 10);
    plate(_x + 4, 97, _w - 8, 4, _color, 1);
    center_label(320, 107, _title, _color, 3);
    center_label(320, 137, _caption, #FFF6E0);
}

function duel_hud(_p, _cpu) {
    var _paper = #FFF6E0;
    var _gold = #FFCD62;
    var _ink = #14122A;
    var _muted = #B7AED9;
    var _seconds = max(0, ceil(time_left / 60));
    var _clock_color = _seconds <= 10 ? #FF6F81 : _gold;
    fighter_meter(_p, false);
    fighter_meter(_cpu, true);
    plate(291, 9, 58, 51, _clock_color, 7);
    plate(293, 11, 54, 47, _ink, 6);
    center_label(320, 16, "RD " + string(round_no), _paper);
    center_label(320, 29, (_seconds < 10 ? "0" : "") + string(_seconds), _clock_color, 3);

    var _boarding = _p.boarding || _cpu.boarding;
    if (_boarding) {
        center_label(320, 330, "BOARDING MOSS     SPACE TO SKIP", _paper);
    } else {
        badge(24, 326, "A/D", _paper);
        lettering(56, 329, "MOVE", _paper);
        badge(118, 326, "W", _paper);
        lettering(139, 329, "JUMP", _paper);
        badge(203, 326, "J", #67E9FF);
        lettering(224, 329, "ATTACK", _paper);
        badge(298, 326, "K", #67E9FF);
        lettering(319, 329, "HOLD GUARD", _paper);
        badge(428, 326, "P", _muted);
        lettering(449, 329, paused ? "RESUME" : "PAUSE", _muted);
        badge(537, 326, "ESC", _muted);
        lettering(569, 329, "HANGAR", _muted);
    }

    if (paused || phase == "complete") {
        draw_set_color(#100C22);
        draw_set_alpha(0.44);
        draw_rectangle(0, 65, 639, 309, false);
        draw_set_alpha(1);
        draw_set_color(c_white);
    }
    if (paused) {
        round_banner("PAUSED", "P RESUME   ESC HANGAR", _paper);
        return;
    }
    var _score = string(_p.rounds) + " - " + string(_cpu.rounds);
    var _result = winner > 0 ? #67E9FF : (winner < 0 ? #FF8F99 : _gold);
    var _cause = time_left <= 0 ? "TIME UP" : "KO";
    switch (phase) {
        case "ready":
            if (_boarding) break;
            round_banner(phase_ticks > 55 ? "ROUND " + string(round_no) : "READY",
                "FIRST TO TWO", _paper);
            break;
        case "fight":
            if (time_left > 3576) round_banner("FIGHT!", "ROUND " + string(round_no), _gold);
            break;
        case "round_end":
            var _who = winner > 0 ? "P1 WINS" : (winner < 0 ? "CPU WINS" : "DRAW");
            round_banner(_who, _cause + "     " + _score, _result);
            break;
        case "complete":
            var _title = winner > 0 ? "VICTORY" : (winner < 0 ? "DEFEAT" : "DRAW");
            plate(161, 98, 318, 151, _ink, 13);
            plate(167, 102, 306, 5, _result, 2);
            center_label(320, 119, "MATCH RESULT    /    " + _cause, _paper);
            center_label(320, 137, _title, _result, 4);
            center_label(320, 177, "P1   " + _score + "   CPU", _paper, 2);
            var _mx = device_mouse_x_to_gui(0);
            var _my = device_mouse_y_to_gui(0);
            plate(178, 205, 136, 25, point_in_rectangle(_mx,_my,178,205,314,230) ? _paper : _gold);
            badge(189, 211, "ENTER", _ink);
            lettering(193, 214, "ENTER", _paper);
            lettering(242, 214, "REMATCH", _ink);
            plate(326, 205, 136, 25, point_in_rectangle(_mx,_my,326,205,462,230) ? #534879 : #312B4C);
            badge(343, 211, "ESC", _paper);
            lettering(390, 214, "HANGAR", _paper);
            break;
    }
    draw_set_color(c_white);
}
