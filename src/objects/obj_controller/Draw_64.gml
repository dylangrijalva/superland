if (global.in_menu) {
    hangar_menu(picking_bot ? bot_slot : selection, preview_frame, hover_slot, hover_play);
} else if (global.duel) {
    duel_cues(human);
    duel_cues(rival);
    duel_hud(human, rival);
} else {
    pilot_hud(human);
}
if (show_fps) lettering(294, 2, string(fps) + " FPS", c_yellow);
