# The Lost Treasure of Andaman

A modular browser-based 3D adventure prototype built with Three.js and Vite.

## Requirements
- Node.js 18 or newer
- npm
- Modern browser with WebGL support

## Run locally
1. Extract the project ZIP.
2. Open the extracted folder in VS Code.
3. Open the integrated terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Controls
- W, A, S, D or arrow keys: move
- Mouse: look around (click the game canvas to capture the mouse)
- E: interact with the current discovery
- Space: jump
- Shift: descend while in the lagoon dive zone

## Current scope
This is a modular playable foundation, not a finished AAA game. It includes a procedural island blockout, basic first-person movement, a lagoon zone, five sequential discoveries, a basic UI, a discovery chime, and local save data.

## Planned asset folders
Create these folders and add original or properly licensed assets as development continues:
- `assets/models/` — GLB/GLTF models
- `assets/textures/` — PBR textures
- `assets/animations/` — character animation files
- `assets/sounds/` — licensed ambience and effects

The current prototype uses procedural geometry and does not yet include an animated character, realistic terrain sculpting, full swimming physics, NPCs, detailed puzzles, or production-quality art.
