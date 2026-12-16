// Run menu input before the player's Step so the hangar always pauses physics.
var _dt = 1000 / game_get_speed(gamespeed_fps);
global.clock_s += _dt / 1000;
if (keyboard_check_pressed(vk_f11)) window_set_fullscreen(!window_get_fullscreen());
if (keyboard_check_pressed(vk_f3)) show_fps = !show_fps;
if (keyboard_check_pressed(ord("F"))) global.fx = !global.fx;
if (keyboard_check_pressed(ord("M"))) {
    global.muted = !global.muted;
    audio_master_gain(global.muted ? 0 : 1);
}
if (!global.in_menu) {
    parallax = lerp(parallax, (obj_bolt.x - 320) * 0.081, 0.055);
    if (keyboard_check_pressed(vk_escape)) {
        global.in_menu = true;
        menu_tick = 0;
        preview_ms = 0;
        preview_frame = 0;
        audio_play_sound(snd_select, 2, false);
    }
    exit;
}

menu_tick++;
var _mx = device_mouse_x_to_gui(0);
var _my = device_mouse_y_to_gui(0);
var _click = mouse_check_button_pressed(mb_left);
var _next = selection;
var _n = array_length(global.roster);
var _right = keyboard_check_pressed(vk_right) || keyboard_check_pressed(ord("D"));
var _left = keyboard_check_pressed(vk_left) || keyboard_check_pressed(ord("A"));
_next = (selection + _right - _left + _n) mod _n;
hover_slot = -1;
hover_play = point_in_rectangle(_mx, _my, 467, 321, 611, 349);
for (var _i = 0; _i < _n; _i++) {
    var _x = 29 + _i * 98;
    if (point_in_rectangle(_mx, _my, _x, 231, _x + 91, 312)) {
        hover_slot = _i;
        if (_click) _next = _i;
    }
    if (keyboard_check_pressed(ord("1") + _i)) _next = _i;
}
if (_next != selection) {
    selection = _next;
    preview_frame = 0;
    preview_ms = 0;
    audio_play_sound(snd_select, 2, false, 0.85, 0, 0.95 + selection * 0.04);
}
parallax = lerp(parallax, (selection - 2.5) * 4, 0.08);
preview_ms += _dt;
var _timing = global.roster[selection].idle_ms;
if (preview_ms >= _timing[preview_frame]) {
    preview_ms -= _timing[preview_frame];
    preview_frame = (preview_frame + 1) mod array_length(_timing);
}
if (keyboard_check_pressed(vk_enter) || keyboard_check_pressed(vk_space) || (hover_play && _click)) {
    global.in_menu = false;
    obj_bolt.deploy(selection);
    audio_play_sound(snd_launch, 2, false);
}
