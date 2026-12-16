<div align="center">

# Superland

**A GameMaker playground for pixel-art mechs**

GameMaker LTS 2026 &nbsp; · &nbsp; GML &nbsp; · &nbsp; 16:9 &nbsp; · &nbsp; 640 × 360 at 2× scale

<img src="assets/screens/hangar.png" width="49%" alt="Choose one of six mechs in the hangar">
<img src="assets/screens/sunport.png" width="49%" alt="Frost raises an ice shield on the Sunport waterfront">

<a href="mech-atlas/bolt/"><img src="mech-atlas/bolt/preview.gif" width="15%" alt="Bolt"></a>
<a href="mech-atlas/dash/"><img src="mech-atlas/dash/preview.gif" width="15%" alt="Dash"></a>
<a href="mech-atlas/petal/"><img src="mech-atlas/petal/preview.gif" width="15%" alt="Petal"></a>
<a href="mech-atlas/moss/"><img src="mech-atlas/moss/preview.gif" width="15%" alt="Moss"></a>
<a href="mech-atlas/ember/"><img src="mech-atlas/ember/preview.gif" width="15%" alt="Ember"></a>
<a href="mech-atlas/frost/"><img src="mech-atlas/frost/preview.gif" width="15%" alt="Frost"></a>

[Bolt](mech-atlas/bolt/) · [Dash](mech-atlas/dash/) · [Petal](mech-atlas/petal/) · [Moss](mech-atlas/moss/) · [Ember](mech-atlas/ember/) · [Frost](mech-atlas/frost/)

</div>

## Run the game

Open [src/source.yyp](src/source.yyp) in GameMaker LTS 2026 and press **F5**. In the hangar, click a portrait or use **A / D**, **← / →**, or **1–6** to choose Bolt, Dash, Petal, Moss, Ember, or Frost. Press **Enter** or click **Play** to deploy at Sunport.

Each mech has its own pace, jump arc, attack, and guard. Moss’s courier boards on deployment. Press **Space** during the climb to skip it. Use **Esc** to return to the hangar and start another run.

| Key | Action |
| --- | --- |
| **A / D** or **← / →** | Move left or right |
| **W**, **↑**, or **Space** | Jump |
| **J** | Use the selected mech’s attack, including in midair |
| **K** | Raise the guard, hold to stay braced, release to recover |
| **T** | Summon or dismiss the training drone |
| **F** / **M** | Toggle visual effects or mute game audio |
| **F11** / **F3** | Toggle fullscreen or the FPS counter |

### Practice with the drone

Face the drone and attack within reach to score a point and restart its timer. When the amber ring contracts, hold **K** inside the circle to score a block, or jump out of range to dodge. Taking a hit briefly staggers your mech. There is no health limit in practice.

### Game code

[The roster](src/scripts/mech_roster/mech_roster.gml) defines movement, sprite references, audio, and animation timing. All six pilots use [one player instance](src/objects/obj_bolt/Step_0.gml) in `rm_playground` and share a fixed collision mask. [Sunport](src/scripts/sunport/sunport.gml) draws parallax layers over the animated sky and water. The lighting shader adds a rim light and a moving highlight to the mech. With effects off, the game uses a static sky and unlit sprites.

### From the terminal

With Node.js and npm installed, run these commands from the repository root.

```sh
npm install --global @gamemaker/gm-cli
cd src
gm-cli run
```

Use `gm-cli compile` to check the build without launching the game.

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
