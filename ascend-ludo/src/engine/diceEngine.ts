import type { DiceVariant } from "../utils/rng";
import { getRandomInt, getVariantRange } from "../utils/rng";

export type DiceAnimationState = "idle" | "rolling" | "settled";

export interface DiceResult {
  value: number;
  variant: DiceVariant;
  animation: {
    state: DiceAnimationState;
    duration: number;
  };
  futureSupport: DiceVariant[];
}

/**
 * Rolls a dice variant and returns both the rolled value and a lightweight
 * animation contract the UI can rely on. Future dice types simply extend the
 * variant range without forcing UI changes.
 */
export const rollDice = (variant: DiceVariant = "standard"): DiceResult => {
  const { min, max } = getVariantRange(variant);
  const value = getRandomInt(min, max);

  return {
    value,
    variant,
    animation: {
      state: "rolling",
      duration: 520,
    },
    futureSupport: ["power", "cosmic", "strategy"],
  };
};

export const rollStandardDice = () => rollDice("standard");
