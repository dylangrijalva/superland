// End Step sees both fighters' current poses, so simultaneous hits trade fairly.
if (!global.duel || paused || phase != "fight") exit;
if (hit_stop > 0) {
    hit_stop--;
    exit;
}
separate_fighters(human, rival);
var _one = can_connect(human, rival);
var _two = can_connect(rival, human);
if (_one) resolve_contact(human, rival);
if (_two) resolve_contact(rival, human);
time_left = max(0, time_left - 1);
if (human.hp <= 0 || rival.hp <= 0 || time_left == 0) {
    winner = sign(human.hp - rival.hp);
    if (winner > 0) human.rounds++;
    if (winner < 0) rival.rounds++;
    phase = (human.rounds >= 2 || rival.rounds >= 2) ? "complete" : "round_end";
    phase_ticks = 120;
    hit_stop = 0;
    audio_play_sound(snd_round_end, 4, false, 0.85, 0, winner < 0 ? 0.8 : 1);
}
