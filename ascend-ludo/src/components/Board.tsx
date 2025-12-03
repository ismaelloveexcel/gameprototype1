import { loadBoardSchema } from "../engine/boardEngine";
import { usePlayerStore } from "../engine/playerState";
import { getBoardBounds } from "../utils/math";
import { PlayerToken } from "./PlayerToken";
import { Tile } from "./Tile";

const tiles = loadBoardSchema();
const bounds = getBoardBounds(tiles);

export const Board = () => {
  const { currentTileId } = usePlayerStore((state) => ({
    currentTileId: state.currentTileId,
  }));

  return (
    <section className="board-shell">
      <div
        className="board-grid"
        style={{
          gridTemplateColumns: `repeat(${bounds.columns}, minmax(60px, 1fr))`,
          gridTemplateRows: `repeat(${bounds.rows}, minmax(60px, 1fr))`,
        }}
      >
        {tiles.map((tile) => (
          <Tile
            key={tile.id}
            tile={tile}
            isActive={tile.id === currentTileId}
            onClick={(selected) => {
              console.log("Debug tile", selected);
            }}
          />
        ))}
        <PlayerToken />
      </div>
    </section>
  );
};
