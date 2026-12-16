# Mech animation sources

Use Node.js 22 or newer. Install with `npm ci`, then run `npm run build` to regenerate the six asset folders and the embedded gallery in `../mech-atlas`. For gallery-only changes run `npm run gallery`. The exported files are standalone.

Each character module draws a pose using a local, native-pixel coordinate system. The corresponding mask module preserves dark details adjoining the backdrop. The renderer in `engine.js` places these drawings into fixed 160 × 128 cells. Clip timing and sheet layout live in `export.js`. Edit `gallery.html` here and rebuild instead of editing the embedded output.

Run `node test.js bolt attack 2` to generate an enlarged contact sheet in the system temporary directory at `/tmp/bolt-attack.png`. Replace the character, clip or scale as needed. Run `node source.js` to produce labeled native-pixel reference grids in `/tmp`.

For validation install FFmpeg on the shell path and run `npx playwright install chromium`, then `npm test`. The tests compare the original pixels, frame PNGs, sheets, decoded GIFs and browser canvases. They also verify Bolt’s GameMaker guard idle frames against the atlas and exercise keyboard controls, file downloads and responsive sizing. Set the SNAPSHOTS environment variable to an existing directory to save browser screenshots.
