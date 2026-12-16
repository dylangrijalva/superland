# Superland · Mech Atlas

Open **index.html** in a browser. It contains all six sprite sheets and works offline. Select a mech to load its timeline. Choose **Inspect** to enlarge it, switch characters with the portraits, and drag to pan. Choose **Fit** to reset the view. The preview floor, shadows and background are gallery overlays.

- Press **1–5** to switch clips and **Space** to play or pause.
- Click a thumbnail or use **←** and **→** to pause and step through frames.
- Press **+** or **−** for whole-number pixel zoom and **Esc** to return to all six.
- **PNG** saves the selected transparent frame. **Sheet** saves the full atlas for that mech.
- Each mech plays at its own authored pace. Stepping aligns all six to the same frame number.

## Game import

Each folder contains a tightly cropped source-size `original.png`, a 1× `original-native.png`, five directories of numbered RGBA PNGs, a `spritesheet.png`, an `animations.json`, and a looping `preview.gif` showing all five clips in sequence. The palette and the 4× source grid are preserved on the original cutouts. Pixels matching the background inside the machines were assigned by masks. Moss keeps the rider, bicycle, lunchbox and butterflies.

All sheets measure **1600 × 1024 px**. Slice **10 columns × 8 rows**, left to right and top to bottom. Cells measure **160 × 128 px** with no padding or spacing. The last four cells are empty. Use nearest-neighbor sampling, disable mipmaps, and align sprites to whole pixels. Set the origin to **(80, 109)** from each cell’s upper-left corner. Positive Y points down. The final planted pixel usually lies at y = 108.

| Clip | Sheet indices | Frames | Game playback |
| --- | --- | ---: | --- |
| idle | 0–15 | 16 | Loop |
| walk | 16–31 | 16 | Loop in place |
| attack | 32–51 | 20 | Return to idle |
| hurt | 52–61 | 10 | Return to idle |
| defend | 62–75 | 14 | Return to idle |

Read `animations[clip].frames` in order. Each entry specifies the relative PNG path, zero-based sheet index, source rectangle, duration in milliseconds, and pixel pivot. The gallery labels frames starting at 1. Files start at 00. Optional event markers indicate an impact, hit, or step. The gallery repeats actions for review. The final frame of each action matches idle frame 00 exactly.

The artwork was animated with character-specific pixel masks, manually timed poses, articulated parts, and code-drawn joints and effects. GIFs use a dark background and a 3× preview scale. Use the transparent PNGs for compositing.

| Mech | Signature move |
| --- | --- |
| Bolt | Piston punch |
| Dash | Jet rush |
| Petal | Heart burst |
| Moss | Wild bloom |
| Ember | Steam stomp |
| Frost | Glacier claw |

The gallery embeds Silkscreen, Space Grotesk and IBM Plex Mono. Their licenses are in `licenses/`.
