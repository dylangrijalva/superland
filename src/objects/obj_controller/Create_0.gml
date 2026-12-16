window_set_caption("Superland  |  Sunport");
display_set_gui_size(640, 360);
gpu_set_texfilter(false);
// The room’s solid-color layer would cover the procedural sky after Draw Begin.
layer_set_visible("Background", false);

global.roster = build_roster();
global.in_menu = true;
global.clock_s = 0;
global.fx = true;
global.muted = false;
global.sky_ok = shaders_are_supported() && shader_is_compiled(sh_sundown);
global.light_ok = shaders_are_supported() && shader_is_compiled(sh_radiance);
if (global.sky_ok) {
    sky_time = shader_get_uniform(sh_sundown, "u_time");
    sky_offset = shader_get_uniform(sh_sundown, "u_offset");
}
if (global.light_ok) {
    global.grid_uniform = shader_get_uniform(sh_radiance, "u_grid");
    global.light_uniform = shader_get_uniform(sh_radiance, "u_light");
}

selection = 0;
preview_frame = 0;
preview_ms = 0;
parallax = 0;
menu_tick = 0;
hover_slot = -1;
hover_play = false;
show_fps = false;

// Both players use the same character object. Only practice keeps the raised ledge.
randomize();
global.duel = false;
global.deck_y = room_height;
human = noone;
rival = noone;
bot_slot = 1;
picking_bot = false;
hover_level = false;
hover_train = false;
difficulty = 1;
phase = "menu";
phase_ticks = 0;
time_left = 3600;
round_no = 0;
winner = 0;
paused = false;
hit_stop = 0;
global.music_on = true;
music_voice = audio_play_sound(mus_sunport, 5, true, 0);
music_level = -1;
