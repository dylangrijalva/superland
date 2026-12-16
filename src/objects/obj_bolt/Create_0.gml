ground_y = obj_controller.floor_y;
y = ground_y;
facing = 1;
move_speed = 3;
jump_speed = 10;
fall_accel = 0.45;
velocity_y = 0;

// Frame durations in milliseconds from mech-atlas/bolt/animations.json.
idle_ms = [170,110,100,110,120,120,140,150,100,90,110,120,120,110,120,150];
punch_ms = [80,70,70,80,90,110,60,50,40,100,60,60,60,70,70,80,80,80,90,130];
attacking = false;
guard_ms = [80,70,60,60,60,90,80,140,160,120,80,80,90,120];
guard_pose = 8;
defending = false;
sprite_index = spr_bolt_idle;
image_speed = 0;
frame_ms = 0;
