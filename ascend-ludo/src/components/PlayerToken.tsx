import { motion } from "framer-motion";
import tokenArt from "../assets/placeholders/token-blue.svg";
import { usePlayerStore } from "../engine/playerState";

export const PlayerToken = () => {
  const position = usePlayerStore((state) => state.tokenPosition);

  return (
    <motion.div
      className="player-token"
      style={{
        gridColumnStart: position.x + 1,
        gridRowStart: position.y + 1,
      }}
      animate={{ scale: 1, opacity: 1 }}
      initial={{ scale: 0.8, opacity: 0.6 }}
      transition={{ type: "spring", stiffness: 140, damping: 16 }}
    >
      <img src={tokenArt} alt="Player token" draggable={false} />
    </motion.div>
  );
};
