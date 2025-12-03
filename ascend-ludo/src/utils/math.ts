export type Vec2 = { x: number; y: number };

/**
 * Clamps a numeric value to the provided range. Useful for constraining
 * movement along the board boundary when previewing projected paths.
 */
export const clamp = (value: number, min: number, max: number) => {
  return Math.min(max, Math.max(min, value));
};

/**
 * Returns the board width/height (in tiles) based on JSON layout data.
 */
export const getBoardBounds = (tiles: { position: Vec2 }[]) => {
  const maxX = Math.max(...tiles.map((tile) => tile.position.x));
  const maxY = Math.max(...tiles.map((tile) => tile.position.y));

  return {
    columns: maxX + 1,
    rows: maxY + 1,
  };
};

/**
 * Calculates the Manhattan distance between two 2D points. Handy for future
 * pathfinding experiments inside the engine.
 */
export const manhattan = (a: Vec2, b: Vec2) => {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
};
