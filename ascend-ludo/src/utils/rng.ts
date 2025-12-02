export type DiceVariant = "standard" | "power" | "cosmic" | "strategy";

/**
 * Returns a random integer between the provided range (inclusive).
 */
export const getRandomInt = (min: number, max: number) => {
  const ceilMin = Math.ceil(min);
  const floorMax = Math.floor(max);
  return Math.floor(Math.random() * (floorMax - ceilMin + 1)) + ceilMin;
};

/**
 * Tiny linear congruential generator mainly for deterministic tests.
 */
export const createSeededRng = (seed = Date.now()) => {
  let state = seed % 2147483647;
  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
};

export const getVariantRange = (variant: DiceVariant) => {
  switch (variant) {
    case "power":
      return { min: 1, max: 8 };
    case "cosmic":
      return { min: 0, max: 9 };
    case "strategy":
      return { min: 2, max: 6 };
    default:
      return { min: 1, max: 6 };
  }
};
