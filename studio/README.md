# Mech animation sources

Use Node.js 22 or newer. Install with `npm ci`, then run `npm run build` to regenerate the six asset folders and the embedded gallery in `../mech-atlas`. For gallery-only changes run `npm run gallery`. The exported files are standalone.

Each character module draws a pose using a local, native-pixel coordinate system. The corresponding mask module preserves dark details adjoining the backdrop. The renderer in `engine.js` places these drawings into fixed 160 × 128 cells. Clip timing and sheet layout live in `export.js`. Edit `gallery.html` here and rebuild instead of editing the embedded output.

Run `node test.js bolt attack 2` to generate an enlarged contact sheet in the system temporary directory at `/tmp/bolt-attack.png`. Replace the character, clip or scale as needed. Run `node source.js` to produce labeled native-pixel reference grids in `/tmp`.

For validation install FFmpeg on the shell path and run `npx playwright install chromium`, then `npm test`. The tests compare the original pixels, frame PNGs, sheets, decoded GIFs and browser canvases. They also check the GameMaker frame order, pixels, pivots and player timing against the atlas and exercise keyboard controls, file downloads and responsive sizing. Set the SNAPSHOTS environment variable to an existing directory to save browser screenshots.

## Game artwork and sound

Run these generators from this directory to rebuild the source art and sound. Each accepts an optional output directory. The defaults put the PNGs in `/tmp/superland-art`, arcade effects in `/tmp/superland-audio`, and duel audio in `/tmp/duel-audio`.

```sh
node skyline.js
node lettering.js
node arcade-audio.js
node sunport-music.js
```

The skyline generator draws three transparent 704 × 360 layers. GameMaker draws the sky and water behind them, with 32 pixels of horizontal overscan on each side. The alphabet uses 6 × 8 cells for ASCII 32–126.

The sound effects use 44.1 kHz mono PCM. The music generator renders a 32-bar stereo loop and uses FFmpeg to encode it as Vorbis. It also writes the contact and round-end cues. Assets are already imported under `Sprites/Sunport`, `Sprites/Interface`, `Sounds/Arcade`, and `Sounds/Music`. Use ResourceTool from `src/` to reimport changed files.

Run `node duel-test.js` with the GameMaker CLI and a graphical session to check fighter selection, boarding, pause, combat, timeout, rematch, audio toggling, and practice. The test uses a temporary copy with simulated controls and accelerated countdowns.
