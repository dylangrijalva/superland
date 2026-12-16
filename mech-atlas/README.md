# Superland · Mech Atlas

Open **index.html** in a browser. It contains all six sprite sheets and works offline. Select a mech to load its timeline. Choose **Inspect** to enlarge it, switch characters with the portraits, and drag to pan. Choose **Fit** to reset the view. The preview floor, shadows and background are gallery overlays.

- Choose **Board Moss** or press **6** to play the boarding sequence once and enter idle.
- Press **1–5** to switch the shared clips and **Space** to play or pause.
- Click a thumbnail or use **←** and **→** to pause and step through frames.
- Press **+** or **−** for whole-number pixel zoom and **Esc** to return to all six.
- **PNG** saves the selected transparent frame. **Sheet** saves the full atlas for that mech.
- Each mech plays at its own authored pace. Stepping aligns all six to the same frame number.

## Game import

Each folder contains a tightly cropped source-size `original.png`, a 1× `original-native.png`, one directory of numbered RGBA PNGs per clip, a `spritesheet.png`, an `animations.json`, and a looping `preview.gif` showing all its clips in sequence. The palette and the 4× source grid are preserved on the original cutouts. Pixels matching the background inside the machines were assigned by masks. Moss’s original cutouts show the courier outside the mech. The 24 frames in `moss/board/` start from that pose and end with the courier seated at the controls. Use `moss/idle/00.png` for the piloted rest pose. The standalone `moss/board.gif` previews the entry, and `moss/preview.gif` plays it before the five shared clips.

Moss uses a **1600 × 1280 px** sheet with **10 columns × 10 rows**. The other sheets measure **1600 × 1024 px** with **10 columns × 8 rows**. Slice left to right and top to bottom. Cells measure **160 × 128 px** with no padding or spacing. The last four cells on the eight-row sheets are empty. Use nearest-neighbor sampling, disable mipmaps, and align sprites to whole pixels. Set the origin to **(80, 109)** from each cell’s upper-left corner. Positive Y points down. The final planted pixel usually lies at y = 108.

| Clip | Sheet indices | Frames | Game playback |
| --- | --- | ---: | --- |
| idle | 0–15 | 16 | Loop |
| walk | 16–31 | 16 | Loop in place |
| attack | 32–51 | 20 | Return to idle |
| hurt | 52–61 | 10 | Return to idle |
| defend | 62–75 | 14 | Return to idle |
| board (Moss only) | 76–99 | 24 | Play once, then enter idle |

Read `animations[clip].frames` in order. Each entry specifies the relative PNG path, zero-based sheet index, source rectangle, duration in milliseconds, and pixel pivot. The gallery labels frames starting at 1. Files start at 00. Optional event markers indicate an impact, hit, step, or the moment the pilot takes the seat (`seated` on board frame 18). The gallery repeats the five shared clips for review. The final frame of each action matches idle frame 00 exactly.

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
