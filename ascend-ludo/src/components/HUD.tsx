import { Zap, Shield, ArrowBigUpDash, AlertTriangle } from "lucide-react";
import { usePlayerStore } from "../engine/playerState";

const effectMeta = {
  shield: { label: "Shield", icon: Shield },
  jump: { label: "Jump", icon: ArrowBigUpDash },
  boost: { label: "Boost", icon: Zap },
  trap: { label: "Trap", icon: AlertTriangle },
};

export const HUD = () => {
  const { currentTileId, effects, eventFeed } = usePlayerStore((state) => ({
    currentTileId: state.currentTileId,
    effects: state.effects,
    eventFeed: state.eventFeed,
  }));

  const activeEffects = Object.entries(effects)
    .filter(([, isActive]) => isActive)
    .map(([key]) => key as keyof typeof effectMeta);

  return (
    <aside className="hud">
      <div className="hud__section">
        <p className="hud__label">Current Tile</p>
        <p className="hud__value">#{currentTileId}</p>
      </div>

      <div className="hud__section">
        <p className="hud__label">Active Effects</p>
        <div className="hud__effects">
          {activeEffects.length === 0 && <span className="hud__pill">None</span>}
          {activeEffects.map((effectKey) => {
            const meta = effectMeta[effectKey];
            const Icon = meta.icon;
            return (
              <span key={effectKey} className="hud__pill">
                <Icon size={14} /> {meta.label}
              </span>
            );
          })}
        </div>
      </div>

      <div className="hud__section">
        <p className="hud__label">Event Feed</p>
        <ul className="hud__events">
          {eventFeed.map((entry, index) => (
            <li key={`${entry}-${index}`}>{entry}</li>
          ))}
        </ul>
      </div>
    </aside>
  );
};
