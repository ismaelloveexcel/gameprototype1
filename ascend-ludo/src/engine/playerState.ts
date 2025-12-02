import { create } from "zustand";
import { applyTileEffects, computeValidMoves, getSpawnTile } from "./boardEngine";
import type { TileSchema } from "./boardEngine";
import { rollStandardDice } from "./diceEngine";
import type { DiceAnimationState } from "./diceEngine";
import type { PlayerEffectKey } from "./tileEvents";

export interface PlayerEffects {
  shield: boolean;
  jump: boolean;
  boost: boolean;
  trap: boolean;
}

const defaultEffects = (): PlayerEffects => ({
  shield: false,
  jump: false,
  boost: false,
  trap: false,
});

interface MoveOptions {
  cascadeEvents?: boolean;
}

export interface PlayerStore {
  currentTileId: number;
  tokenPosition: TileSchema["position"];
  remainingDice: number[];
  effects: PlayerEffects;
  diceValue: number | null;
  diceAnimation: DiceAnimationState;
  eventFeed: string[];
  extraRolls: number;
  movePlayer: (steps: number, options?: MoveOptions) => TileSchema;
  applyEvent: (tile: TileSchema) => void;
  resetGame: () => void;
  rollAndApply: () => void;
  setEffect: (effect: PlayerEffectKey, value: boolean) => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => {
  const spawnTile = getSpawnTile();

  const queueMessage = (message: string) => {
    set((state) => ({
      eventFeed: [message, ...state.eventFeed].slice(0, 4),
    }));
  };

  return {
    currentTileId: spawnTile.id,
    tokenPosition: spawnTile.position,
    remainingDice: [],
    effects: defaultEffects(),
    diceValue: null,
    diceAnimation: "idle",
    eventFeed: ["Welcome to Ascend Ludo"],
    extraRolls: 0,
    setEffect: (effect, value) => {
      set((state) => ({ effects: { ...state.effects, [effect]: value } }));
    },
    movePlayer: (steps, options = { cascadeEvents: true }) => {
      const { destination } = computeValidMoves(get().currentTileId, steps);

      set((state) => ({
        currentTileId: destination.id,
        tokenPosition: destination.position,
        remainingDice: state.remainingDice.slice(1),
      }));

      if (options.cascadeEvents) {
        get().applyEvent(destination);
      }

      return destination;
    },
    applyEvent: (tile) => {
      applyTileEffects(tile, {
        tile,
        movePlayerBy: (delta) => get().movePlayer(delta),
        queueMessage,
        grantExtraRoll: () => {
          set((state) => ({ extraRolls: state.extraRolls + 1 }));
        },
        applyEffect: (effect, value = true) => {
          get().setEffect(effect, value);
        },
      });
    },
    rollAndApply: () => {
      if (get().diceAnimation === "rolling") {
        return;
      }

      const result = rollStandardDice();
      set((state) => ({
        diceValue: result.value,
        diceAnimation: result.animation.state,
        remainingDice: [...state.remainingDice, result.value],
        extraRolls: state.extraRolls > 0 ? state.extraRolls - 1 : state.extraRolls,
      }));

      setTimeout(() => {
        get().movePlayer(result.value);
        set({ diceAnimation: "settled" });
      }, result.animation.duration);
    },
    resetGame: () => {
      const freshSpawn = getSpawnTile();
      set({
        currentTileId: freshSpawn.id,
        tokenPosition: freshSpawn.position,
        remainingDice: [],
        effects: defaultEffects(),
        diceValue: null,
        diceAnimation: "idle",
        eventFeed: ["Systems reset. Ready?"],
        extraRolls: 0,
      });
    },
  };
});
