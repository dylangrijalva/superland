<div align="center">

# Superland

**Six pixel-art mechs, one sunset arena**

GameMaker LTS 2026 &nbsp; · &nbsp; GML &nbsp; · &nbsp; 16:9 &nbsp; · &nbsp; 640 × 360 at 2× scale

<img src="assets/screens/opponent.png" width="49%" alt="Choose a CPU opponent and difficulty">
<img src="assets/screens/duel.png" width="49%" alt="Bolt and Frost trade hits in round two at Sunport">

<a href="mech-atlas/bolt/"><img src="mech-atlas/bolt/preview.gif" width="15%" alt="Bolt"></a>
<a href="mech-atlas/dash/"><img src="mech-atlas/dash/preview.gif" width="15%" alt="Dash"></a>
<a href="mech-atlas/petal/"><img src="mech-atlas/petal/preview.gif" width="15%" alt="Petal"></a>
<a href="mech-atlas/moss/"><img src="mech-atlas/moss/preview.gif" width="15%" alt="Moss"></a>
<a href="mech-atlas/ember/"><img src="mech-atlas/ember/preview.gif" width="15%" alt="Ember"></a>
<a href="mech-atlas/frost/"><img src="mech-atlas/frost/preview.gif" width="15%" alt="Frost"></a>

[Bolt](mech-atlas/bolt/) · [Dash](mech-atlas/dash/) · [Petal](mech-atlas/petal/) · [Moss](mech-atlas/moss/) · [Ember](mech-atlas/ember/) · [Frost](mech-atlas/frost/)

</div>

## Run the game

Open [src/source.yyp](src/source.yyp) in GameMaker LTS 2026 and press **F5**.

1. In the [hangar](assets/screens/hangar.png), click a portrait or use **A / D**, **← / →**, or **1–6** to choose a mech. Press **Enter** for the opponent screen or **T** for solo practice.
2. Pick any of the six CPU opponents, including the same mech. Use **W / S** or click the difficulty selector to cycle between Easy, Normal, and Hard.
3. Press **Enter** or click **Fight**. If Moss is competing, **Space** skips the courier’s climb into the cockpit.

Win **two rounds** to take the match. Both mechs start each round with **100 HP**. A knockout wins the round. At **60 seconds**, the mech with more HP wins. A tie awards neither player a point. Press **Enter** after a match for a rematch or **Esc** to choose another pairing.

| Key | Action |
| --- | --- |
| **A / D** or **← / →** | Move left or right |
| **W**, **↑**, or **Space** | Jump |
| **J** | Use the selected mech’s attack, including in midair |
| **K** | Hold to block for 2 HP of damage. Raise the guard just before impact to parry without losing HP |
| **P** / **Esc** | Pause or resume a duel / return to the hangar |
| **T** | Enter practice from the hangar or toggle the drone during practice |
| **N** / **M** | Toggle the music / mute all game audio |
| **F** | Toggle visual effects |
| **F11** / **F3** | Toggle fullscreen or the FPS counter |

### Practice with the drone

Face the drone and attack within reach to score a point and restart its timer. When the amber ring contracts, hold **K** inside the circle to score a block, or jump out of range to dodge. Taking a hit briefly staggers your mech. There is no health limit in practice.

### Game code

[The roster](src/scripts/mech_roster/mech_roster.gml) defines movement, reach, damage, audio, and timing. Both fighters use the [same character code](src/objects/obj_bolt/Step_0.gml). The [arena rules](src/scripts/arena_rules/arena_rules.gml) handle CPU decisions, spacing, and contact. The game checks both attacks in End Step so fighters can land simultaneous hits. The raised ledge stays in practice mode.

[Sunport](src/scripts/sunport/sunport.gml) draws parallax layers over the animated sky and water. The original synthwave track [Afterburn Boulevard](src/sounds/mus_sunport/mus_sunport.ogg) loops across menus and fights, getting quieter during pauses and results.

### From the terminal

With Node.js and npm installed, run these commands from the repository root.

```sh
npm install --global @gamemaker/gm-cli
cd src
gm-cli run
```

Use `gm-cli compile` to check the build without launching the game.

From the repository root, `node studio/duel-test.js` runs scripted gameplay checks in a temporary project copy. It needs a graphical session and the GameMaker CLI.

## Explore the artwork

Select a mech above to see its sprite sheet, individual frames, and animation timing. Each set includes idle, walk, attack, hurt, defend, and guard idle. Open [the offline gallery](mech-atlas/index.html#defend_idle) and press **7** to compare [all six guard loops](mech-atlas/guard-idle.gif).

| Directory | Contents |
| --- | --- |
| [src/](src/) | GameMaker project, rooms, and GML events |
| [assets/](assets/) | Original sprite collection |
| [studio/](studio/) | JavaScript tools for rendering and exporting animations |
| [mech-atlas/](mech-atlas/) | Exported frames, sprite sheets, GIFs, and animation metadata |

## Project edits

Use [YoYo Games’ ResourceTool](https://github.com/YoYoGames/gm-cli) through `gm-cli resourcetool` for rooms, objects, and events. Edit existing GML files directly. See [AGENTS.md](AGENTS.md) for the full workflow.
