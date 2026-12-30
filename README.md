# Recoil Arena

A 3D mobile shooter where **your shotgun recoil is your engine**. Fight through a 10-level campaign of combat and puzzles, beat the boss, or survive endless waves.

Made by **BADxFLASH**.

## How to play
- **Left thumb** drag: walk
- **Right thumb** drag: look around
- **FIRE** button: shoot (the kick pushes you backward)
- Bottom-left buttons: change color look, mute sound, restart level

## Features
- **Campaign:** 10 levels with kill goals, crate-pushing puzzles, color-code puzzles, a timed core hunt and a boss fight. Stars are saved.
- **Endless mode:** survive waves and pick upgrades between them. Your run is saved and you can continue later.
- **Enemies:** crawlers, brutes, shooters, bombers, splitters and the Warden boss.
- **Power-ups:** rapid fire, shield, nuke, health.
- **4 maps:** Neon Grid, Desert Ruins, Frozen Lab, Lava Pit, each with its own particles.
- **Graphics:** planar floor reflections, light shafts, soft motion blur, translucent enemy glow, color looks.
- **Sound:** synthesized effects and music (no audio files).
- Saves progress in the browser (localStorage). Installable to the home screen and playable offline after the first load.

## Play locally
Open `index.html` in a browser (needs internet once to load three.js from a CDN). For the offline/install features, serve it over http, for example `python3 -m http.server`.

## Publish with GitHub Pages
1. Create a new public repository, for example `recoil-arena`.
2. Upload all files in this folder to the repository root (`index.html`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `icon-192.png`, `icon-512.png`, `README.md`).
3. Go to **Settings, Pages**. Under **Build and deployment** choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. After a minute the game is live at `https://YOUR-USERNAME.github.io/recoil-arena/`.

When you update the game, bump the version in `sw.js` (`recoil-arena-v1` to `v2`) so phones fetch the new files.

## Credits
Built with [three.js](https://threejs.org/) (MIT license) r128, loaded from cdnjs.
