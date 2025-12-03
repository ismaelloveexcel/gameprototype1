# Ascend Ludo

A lightweight cosmic board prototype built with Vite, React, and TypeScript. The experience is driven entirely by JSON data so the board, tile types, and events can evolve without touching the UI layer.

## Getting Started

```bash
npm install
npm run dev
```

The dev server will boot on the port that Vite selects (defaults to 5173). Open your browser to see the cosmic board, roll the dice, and watch the token respond to tile events logged in the console.

## Project Structure

```
src/
├─ assets/placeholders      # Temporary colored squares used for tokens/tiles
├─ components               # Board, tiles, dice, HUD, player token
├─ data                     # JSON schemas for tiles and visual palette
├─ engine                   # Board logic, dice system, tile events, Zustand store
├─ styles                   # Cosmic globals + layout styling
├─ utils                    # Math helpers and RNG utilities
├─ App.tsx                  # Main layout shell
├─ main.tsx                 # Entry + global styles
```

Key data files:
- `src/data/boardSchema.json` – tile positions/types/events consumed by the board engine.
- `src/data/tileTypes.json` – color+label palette for debugging cosmic tiles.

## Engine Overview

| File | Purpose |
| --- | --- |
| `engine/boardEngine.ts` | Loads JSON schema, validates movement, routes tile events. |
| `engine/diceEngine.ts` | Dice variant helper returning value + animation contract. |
| `engine/tileEvents.ts` | Placeholder event handlers (reflex, puzzle, ladder, snake, bonus, penalty). |
| `engine/playerState.ts` | Zustand store tracking tile, token position, dice state, effects, and methods (`movePlayer`, `applyEvent`, `resetGame`, `rollAndApply`). |

## UI Layers

- `Board` renders a responsive grid based on JSON coordinates.
- `Tile` exposes color-coded debug tiles and logs data when clicked.
- `PlayerToken` follows the active tile with Framer Motion.
- `Dice` handles rolling interactions + indicator for queued bonus rolls.
- `HUD` summarizes current tile, active effects, and the latest event feed.

## Styling & Theme

`src/styles/globals.css` defines the minimal cosmic theme plus CSS variables:
`--cosmic-blue`, `--cosmic-cyan`, `--cosmic-purple`, `--tile-safe`, `--tile-danger`.
The layout remains responsive down to tablet sizes, and tiles glow using the palette metadata.

## Notes & Next Steps

- Tile events currently log to the console per the prototype brief; drop real gameplay in `tileEvents.ts` later.
- `diceEngine.ts` already enumerates future dice variants (power, cosmic, strategy) so UI changes aren’t required when they ship.
- The JSON schema is intentionally small (4×4 grid) but can scale without touching the components.
