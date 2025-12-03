import boardSchema from "../data/boardSchema.json";
import { clamp } from "../utils/math";
import type { Vec2 } from "../utils/math";
import { triggerTileEvent } from "./tileEvents";
import type { TileEventContext } from "./tileEvents";

export type TileType =
  | "start"
  | "normal"
  | "safe"
  | "challenge"
  | "ladder"
  | "snake"
  | "penalty"
  | "bonus";

export interface TileSchema {
  id: number;
  type: TileType;
  position: Vec2;
  event: string | null;
}

const SORTED_SCHEMA = ([...(boardSchema as TileSchema[])]).sort((a, b) => a.id - b.id);
const TILE_BY_ID = new Map(SORTED_SCHEMA.map((tile) => [tile.id, tile]));

/**
 * Returns a fresh copy of the JSON-driven layout so downstream consumers do not
 * mutate the single shared object.
 */
export const loadBoardSchema = (): TileSchema[] =>
  SORTED_SCHEMA.map((tile) => ({ ...tile, position: { ...tile.position } }));

export const getTileById = (id: number) => TILE_BY_ID.get(id);

export const getSpawnTile = () => SORTED_SCHEMA[0];

export interface MoveComputation {
  destination: TileSchema;
  path: TileSchema[];
  isAtGoal: boolean;
}

/**
 * Computes where a player would land after moving the requested number of steps
 * from the current tile. The function also returns the tiles along the path so
 * the UI can preview trails later.
 */
export const computeValidMoves = (currentTileId: number, steps: number): MoveComputation => {
  const lastTile = SORTED_SCHEMA[SORTED_SCHEMA.length - 1];
  const minId = SORTED_SCHEMA[0].id;
  const direction = steps >= 0 ? 1 : -1;

  const targetId = clamp(currentTileId + steps, minId, lastTile.id);
  const path: TileSchema[] = [];

  for (let nextId = currentTileId + direction; direction > 0 ? nextId <= targetId : nextId >= targetId; nextId += direction) {
    const tile = getTileById(nextId);
    if (tile) {
      path.push(tile);
    }
  }

  const destination = getTileById(targetId) ?? getSpawnTile();

  return {
    destination,
    path,
    isAtGoal: destination.id === lastTile.id,
  };
};

/**
 * Central helper that triggers tile events with a strongly typed contract.
 */
export const applyTileEffects = (tile: TileSchema, context: TileEventContext) => {
  return triggerTileEvent(tile.event, context);
};
