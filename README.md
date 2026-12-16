<div align="center">

# Superland

**A GameMaker playground for pixel-art mechs**

GameMaker LTS 2026 &nbsp; · &nbsp; GML &nbsp; · &nbsp; 16:9 &nbsp; · &nbsp; 640 × 360 at 2× scale

<a href="mech-atlas/bolt/"><img src="mech-atlas/bolt/preview.gif" width="15%" alt="Bolt"></a>
<a href="mech-atlas/dash/"><img src="mech-atlas/dash/preview.gif" width="15%" alt="Dash"></a>
<a href="mech-atlas/petal/"><img src="mech-atlas/petal/preview.gif" width="15%" alt="Petal"></a>
<a href="mech-atlas/moss/"><img src="mech-atlas/moss/preview.gif" width="15%" alt="Moss"></a>
<a href="mech-atlas/ember/"><img src="mech-atlas/ember/preview.gif" width="15%" alt="Ember"></a>
<a href="mech-atlas/frost/"><img src="mech-atlas/frost/preview.gif" width="15%" alt="Frost"></a>

[Bolt](mech-atlas/bolt/) · [Dash](mech-atlas/dash/) · [Petal](mech-atlas/petal/) · [Moss](mech-atlas/moss/) · [Ember](mech-atlas/ember/) · [Frost](mech-atlas/frost/)

</div>

## Run the game

Open [src/source.yyp](src/source.yyp) in GameMaker LTS 2026 and press **F5**. The **Superland** window opens in `rm_playground` with a yellow FPS counter in the upper-left corner.

Bolt is playable in the starting room. Try a running jump or throw a punch in midair. The other five mechs are available in the [animation atlas](mech-atlas/).

| Key | Action |
| --- | --- |
| **A** / **D** | Move left / right |
| **W** | Jump from the ground |
| **J** | Throw a piston punch |
| **K** | Raise [Thunderlock](mech-atlas/bolt/defend.gif), hold for [guard idle](mech-atlas/bolt/defend_idle.gif), then release to lower the shield |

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
