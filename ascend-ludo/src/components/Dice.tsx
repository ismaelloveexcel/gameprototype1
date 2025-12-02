import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { usePlayerStore } from "../engine/playerState";

export const Dice = () => {
  const { diceValue, diceAnimation, rollAndApply, extraRolls } = usePlayerStore((state) => ({
    diceValue: state.diceValue,
    diceAnimation: state.diceAnimation,
    rollAndApply: state.rollAndApply,
    extraRolls: state.extraRolls,
  }));

  const isRolling = diceAnimation === "rolling";

  return (
    <div className="dice-panel">
      <motion.button
        type="button"
        whileTap={{ scale: isRolling ? 1 : 0.96 }}
        whileHover={{ scale: isRolling ? 1 : 1.02 }}
        className="dice-panel__button"
        onClick={rollAndApply}
        disabled={isRolling}
      >
        <Sparkles size={18} />
        {isRolling ? "Rolling..." : "Roll Dice"}
      </motion.button>
      <p className="dice-panel__value">Result: {diceValue ?? "—"}</p>
      <p className="dice-panel__extra">Extra rolls queued: {extraRolls}</p>
    </div>
  );
};
