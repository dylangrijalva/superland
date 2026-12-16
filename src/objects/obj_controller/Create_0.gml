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
