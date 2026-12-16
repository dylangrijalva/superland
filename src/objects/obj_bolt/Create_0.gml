// This room instance is the shared player. Keep its fixed collision mask across skins.
image_speed = 0;
max_fall_speed = 14;
board_ms = [350, 130, 100, 90, 90, 130, 80, 70, 70, 70, 70, 70, 80, 90, 110, 90, 70, 70, 60, 100, 90, 100, 120, 170];
hurt_ms = [50, 60, 70, 80, 90, 100, 90, 80, 80, 120];

set_pose = function(_sprite, _start = 0) {
    sprite_index = _sprite;
    image_index = _start;
    frame_ms = 0;
};

deploy = function(_slot) {
    mech = global.roster[_slot];
    facing = 1;
    x = xstart;
    // Land directly on the floor before Moss's courier climbs aboard.
    y = ystart;
    while (y < room_height && !place_meeting(x, y + 1, obj_block)) y++;
    velocity_y = 0;
    remainder_y = 0;
    remainder_x = 0;
    jump_buffer = 0;
    grace = 0;
    attacking = false;
    defending = false;
    flinching = false;
    flashing = 0;
    boarding = mech.rest == spr_moss_idle;
    set_pose(boarding ? spr_moss_board : mech.rest);
    burst_age = 0;
    burst_x = x;
    burst_y = y;
    // Optional practice drone. It never interrupts free movement unless enabled.
    drill = false;
    hits = 0;
    pulse_clock = 0;
    drone_flash = 0;
    drone_x = 365;
    drone_y = y - 38;
};
deploy(0);
