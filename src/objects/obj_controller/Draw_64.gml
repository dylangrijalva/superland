if (global.in_menu) {
    hangar_menu(selection, preview_frame, hover_slot, hover_play);
} else {
    pilot_hud(obj_bolt);
}
if (show_fps) lettering(290, 3, string(fps) + " FPS", c_yellow);
