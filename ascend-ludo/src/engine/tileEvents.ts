import type { TileSchema } from "./boardEngine";

export type TileEventKey =
  | "reflex"
  | "puzzle"
  | "ladder"
  | "snake"
  | "bonus"
  | "penalty";

export type PlayerEffectKey = "shield" | "jump" | "boost" | "trap";

export interface TileEventContext {
  tile: TileSchema;
  movePlayerBy: (delta: number) => void;
  queueMessage: (message: string) => void;
  grantExtraRoll: () => void;
  applyEffect: (effect: PlayerEffectKey, value?: boolean) => void;
}

const eventHandlers: Record<
  TileEventKey,
  (context: TileEventContext, payload?: number) => string | void
> = {
  reflex: (context) => {
    // Placeholder hook for future reaction-based mini game.
    console.log("reflex challenge triggered");
    context.applyEffect("jump", true);
    return "Reflex challenge triggered — jump charge primed.";
  },
  puzzle: () => {
    const message = "Puzzle prompt pending — stay tuned.";
    console.log(message);
    return message;
  },
  ladder: (context, payload = 2) => {
    context.movePlayerBy(payload);
    return `Ladder boosts you ${payload} tile(s)!`;
  },
  snake: (context, payload = 2) => {
    context.movePlayerBy(-payload);
    context.applyEffect("trap", true);
    return `Gravity well pulls you back ${payload} tile(s).`;
  },
  bonus: (context) => {
    context.grantExtraRoll();
    context.applyEffect("boost", true);
    return "Bonus energy — roll again!";
  },
  penalty: (context) => {
    context.applyEffect("trap", true);
    return "Penalty tile. Lose momentum next turn.";
  },
};

const isEventKey = (value: string): value is TileEventKey => {
  return ["reflex", "puzzle", "ladder", "snake", "bonus", "penalty"].includes(
    value as TileEventKey,
  );
};

export const triggerTileEvent = (
  descriptor: string | null,
  context: TileEventContext,
) => {
  if (!descriptor) {
    return null;
  }

  const [rawKey, rawPayload] = descriptor.split(":");
  if (!isEventKey(rawKey)) {
    return null;
  }

  const payload = rawPayload ? Number(rawPayload) : undefined;
  const result = eventHandlers[rawKey](context, payload);

  if (result) {
    context.queueMessage(result);
  }

  return result;
};
