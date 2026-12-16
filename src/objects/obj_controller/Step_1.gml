// Capture the original player once, before an opponent can be created.
if (human == noone) {
    human = instance_find(obj_bolt, 0);
    with (obj_block) if (bbox_left <= 0) global.deck_y = min(global.deck_y, bbox_top);
}
var _dt = 1000 / game_get_speed(gamespeed_fps);
if (!paused) global.clock_s += _dt / 1000;
if (keyboard_check_pressed(vk_f11)) window_set_fullscreen(!window_get_fullscreen());
if (keyboard_check_pressed(vk_f3)) show_fps = !show_fps;
if (keyboard_check_pressed(ord("F"))) global.fx = !global.fx;
if (keyboard_check_pressed(ord("N"))) global.music_on = !global.music_on;
if (keyboard_check_pressed(ord("M"))) {
    global.muted = !global.muted;
    audio_master_gain(global.muted ? 0 : 1);
}
var _level = global.music_on ? (paused || phase == "complete" || phase == "round_end" ? 0.10 : (phase == "fight" ? 0.24 : 0.18)) : 0;
if (_level != music_level) {
    music_level = _level;
    audio_sound_gain(music_voice, _level, 260);
}
var _mx = device_mouse_x_to_gui(0);
var _my = device_mouse_y_to_gui(0);
var _click = mouse_check_button_pressed(mb_left);
var _enter = keyboard_check_pressed(vk_enter) || keyboard_check_pressed(vk_space);
var _back = keyboard_check_pressed(vk_escape);
if (!global.in_menu) {
    if (_back || (phase == "complete" && _click && point_in_rectangle(_mx, _my, 326, 205, 462, 230))) {
        return_to_hangar();
        exit;
    }
    if (phase == "complete") {
        if (_enter || (_click && point_in_rectangle(_mx, _my, 178, 205, 314, 230))) start_duel();
        exit;
    }
    if ((phase == "fight" || phase == "ready") && keyboard_check_pressed(ord("P"))) {
        paused = !paused;
        audio_play_sound(snd_select, 1, false);
    }
    if (paused) exit;
    var _focus = global.duel ? (human.x + rival.x) * 0.5 : human.x;
    parallax = lerp(parallax, (_focus - 320) * 0.081, 0.055);
    if (!global.duel) exit;
    if (phase == "round_end") {
        if (--phase_ticks <= 0) start_round();
    } else if (phase == "ready" && !human.boarding && !rival.boarding) {
        if (--phase_ticks <= 0) {
            phase = "fight";
            audio_play_sound(snd_launch, 2, false, 0.9, 0, 1.18);
        } else if (phase_ticks == 60) {
            audio_play_sound(snd_select, 1, false);
        }
    }
    exit;
}

menu_tick++;
hover_train = point_in_rectangle(_mx, _my, 340, 321, 456, 349);
hover_level = picking_bot && point_in_rectangle(_mx, _my, 30, 183, 278, 212);
hover_play = point_in_rectangle(_mx, _my, 467, 321, 611, 349);
if (picking_bot && (_back || (_click && hover_train))) {
    picking_bot = false;
    preview_ms = 0;
    preview_frame = 0;
    audio_play_sound(snd_select, 2, false);
    exit;
}
if (picking_bot) {
    var _up = keyboard_check_pressed(vk_up) || keyboard_check_pressed(ord("W")) || (hover_level && _click);
    var _down = keyboard_check_pressed(vk_down) || keyboard_check_pressed(ord("S"));
    if (_up != _down) {
        difficulty = (difficulty + _up - _down + 3) mod 3;
        audio_play_sound(snd_select, 1, false, 0.8, 0, 0.85 + 0.18 * difficulty);
    }
}
var _active = picking_bot ? bot_slot : selection;
var _n = array_length(global.roster);
var _right = keyboard_check_pressed(vk_right) || keyboard_check_pressed(ord("D"));
var _left = keyboard_check_pressed(vk_left) || keyboard_check_pressed(ord("A"));
var _next = (_active + _right - _left + _n) mod _n;
hover_slot = -1;
for (var _i = 0; _i < _n; _i++) {
    var _x = 29 + _i * 98;
    if (point_in_rectangle(_mx, _my, _x, 231, _x + 91, 312)) {
        hover_slot = _i;
        if (_click) _next = _i;
    }
    if (keyboard_check_pressed(ord("1") + _i)) _next = _i;
}
if (_next != _active) {
    if (picking_bot) bot_slot = _next;
    else selection = _next;
    preview_frame = 0;
    preview_ms = 0;
    audio_play_sound(snd_select, 2, false, 0.85, 0, 0.95 + _next * 0.04);
}
parallax = lerp(parallax, (_next - 2.5) * 4, 0.08);
preview_ms += _dt;
var _timing = global.roster[_next].idle_ms;
if (preview_ms >= _timing[preview_frame]) {
    preview_ms -= _timing[preview_frame];
    preview_frame = (preview_frame + 1) mod array_length(_timing);
}
if (!picking_bot && (keyboard_check_pressed(ord("T")) || (hover_train && _click))) {
    global.in_menu = false;
    phase = "practice";
    human.deploy(selection);
    audio_play_sound(snd_launch, 2, false);
} else if (_enter || (hover_play && _click)) {
    if (picking_bot) start_duel();
    else {
        picking_bot = true;
        preview_frame = 0;
        preview_ms = 0;
        audio_play_sound(snd_select, 2, false, 1, 0, 1.25);
    }
}
