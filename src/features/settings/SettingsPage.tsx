import { useState } from "react";
import type { FormEvent } from "react";
import { useAppDispatch, useAppState } from "../../context/AppContext";
import type { Preset } from "../../types";

const ACCENTS: Preset["accent"][] = ["violet", "emerald", "amber", "blue", "rose"];

function SettingsPage() {
  const { profileName, presets } = useAppState();
  const dispatch = useAppDispatch();

  const [name, setName] = useState(profileName);
  const [presetLabel, setPresetLabel] = useState("");
  const [presetMinutes, setPresetMinutes] = useState(25);
  const [accent, setAccent] = useState<Preset["accent"]>("violet");

  const saveName = (e: FormEvent) => {
    e.preventDefault();
    dispatch({ type: "SET_PROFILE_NAME", payload: name.trim() });
  };

  const addPreset = (e: FormEvent) => {
    e.preventDefault();
    if (!presetLabel.trim() || presetMinutes <= 0) return;
    dispatch({
      type: "ADD_PRESET",
      payload: {
        id: crypto.randomUUID(),
        label: presetLabel.trim(),
        seconds: presetMinutes * 60,
        accent,
      },
    });
    setPresetLabel("");
    setPresetMinutes(25);
  };

  const clearAllData = () => {
    window.localStorage.removeItem("react-timer-state");
    window.location.reload();
  };

  return (
    <div className="page settings-page">
      <div className="panel-card">
        <div className="panel-card__header">
          <h3>Profile</h3>
        </div>
        <form className="settings-form" onSubmit={saveName}>
          <label>
            Your name
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={24} placeholder="Your name" />
          </label>
          <button type="submit" className="settings-form__save">Save</button>
        </form>
      </div>

      <div className="panel-card">
        <div className="panel-card__header">
          <h3>Presets</h3>
        </div>
        <ul className="settings-presets-list">
          {presets.map((preset) => (
            <li key={preset.id} className="settings-presets-list__item">
              <span>{preset.label} — {Math.round(preset.seconds / 60)} min</span>
              <button
                onClick={() => dispatch({ type: "DELETE_PRESET", payload: preset.id })}
                aria-label={`Delete ${preset.label}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        <form className="settings-form settings-form--preset" onSubmit={addPreset}>
          <input
            placeholder="Preset name"
            value={presetLabel}
            onChange={(e) => setPresetLabel(e.target.value)}
            maxLength={24}
          />
          <input
            type="number"
            min={1}
            max={180}
            value={presetMinutes}
            onChange={(e) => setPresetMinutes(Number(e.target.value))}
          />
          <select value={accent} onChange={(e) => setAccent(e.target.value as Preset["accent"])}>
            {ACCENTS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          <button type="submit">+ Add preset</button>
        </form>
      </div>

      <div className="panel-card">
        <div className="panel-card__header">
          <h3>Data</h3>
        </div>
        <p className="panel-card__empty">
          Everything is stored locally on this device — nothing is sent anywhere.
        </p>
        <button className="settings-danger" onClick={clearAllData}>
          Clear all data
        </button>
      </div>
    </div>
  );
}

export default SettingsPage;
