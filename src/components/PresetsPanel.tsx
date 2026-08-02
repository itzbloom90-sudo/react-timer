import type { Preset } from "../types";

interface PresetsPanelProps {
  presets: Preset[];
  onSelect: (preset: Preset) => void;
  onViewAll?: () => void;
}

function formatPresetTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function PresetsPanel({ presets, onSelect, onViewAll }: PresetsPanelProps) {
  return (
    <div className="panel-card">
      <div className="panel-card__header">
        <h3>Presets</h3>
      </div>
      <ul className="presets-list">
        {presets.map((preset) => (
          <li key={preset.id} className="presets-list__item">
            <div>
              <div className="presets-list__label">{preset.label}</div>
              <div className="presets-list__time">{formatPresetTime(preset.seconds)}</div>
            </div>
            <button
              className={`presets-list__play presets-list__play--${preset.accent}`}
              onClick={() => onSelect(preset)}
              aria-label={`Start ${preset.label}`}
            >
              ▶
            </button>
          </li>
        ))}
      </ul>
      {onViewAll && (
        <button className="panel-card__footer-link" onClick={onViewAll}>
          View all presets →
        </button>
      )}
    </div>
  );
}

export default PresetsPanel;
