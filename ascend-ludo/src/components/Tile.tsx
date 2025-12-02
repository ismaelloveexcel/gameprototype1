import clsx from "classnames";
import type { TileSchema } from "../engine/boardEngine";
import palette from "../data/tileTypes.json";

interface TileProps {
  tile: TileSchema;
  isActive?: boolean;
  onClick?: (tile: TileSchema) => void;
}

type TileVisualMeta = {
  label: string;
  color: string;
  accent: string;
  text: string;
};

const tilePalette = palette as Record<string, TileVisualMeta>;

export const Tile = ({ tile, isActive, onClick }: TileProps) => {
  const visual = tilePalette[tile.type] ?? {
    label: "Unknown",
    color: "rgba(15, 15, 15, 0.8)",
    accent: "rgba(255, 255, 255, 0.12)",
    text: "#e2e8f0",
  };

  return (
    <button
      type="button"
      className={clsx("tile", `tile--${tile.type}`, { "tile--active": isActive })}
      style={{
        background: visual.color,
        color: visual.text,
        boxShadow: `0 0 18px ${visual.accent}`,
      }}
      onClick={() => onClick?.(tile)}
      aria-label={`Tile ${tile.id} (${tile.type})`}
    >
      <span className="tile__id">#{tile.id}</span>
      <span className="tile__label">{visual.label}</span>
      <span className="tile__type">{tile.type}</span>
    </button>
  );
};
