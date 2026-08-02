import { useEffect, useRef, useState } from "react";
import { useCountdown, formatClock } from "../../hooks/useCountdown";
import { useAppDispatch, useAppState } from "../../context/AppContext";
import StatCard from "../../components/StatCard";
import PresetsPanel from "../../components/PresetsPanel";
import RecentSessionsList from "../../components/RecentSessionsList";
import TasksList from "../../components/TasksList";
import TodayOverviewRing from "../../components/TodayOverviewRing";
import type { NavKey, Preset, Session } from "../../types";
import { formatHoursMinutes, minutesByKind, totalFocusSecondsThisWeek } from "../../utils/sessions";

type Mode = "focus" | "short-break" | "long-break";

const MODE_DURATIONS: Record<Mode, number> = {
  focus: 25 * 60,
  "short-break": 5 * 60,
  "long-break": 15 * 60,
};

const MODE_LABELS: Record<Mode, string> = {
  focus: "Focus time",
  "short-break": "Short break",
  "long-break": "Long break",
};

function playChime(volume: number) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 880;
    gain.gain.value = volume;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    osc.stop(ctx.currentTime + 1.2);
  } catch {
    // Audio not supported in this environment — fail silently.
  }
}

interface TimerPageProps {
  onNavigate: (key: NavKey) => void;
}

function TimerPage({ onNavigate }: TimerPageProps) {
  const { tasks, sessions, presets } = useAppState();
  const dispatch = useAppDispatch();

  const [mode, setMode] = useState<Mode>("focus");
  const [goal, setGoal] = useState("Deep Work");
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [presetLabel, setPresetLabel] = useState("Focus Time");
  const fullscreenRef = useRef<HTMLDivElement | null>(null);
  const startedRef = useRef(false);

  const handleComplete = () => {
    playChime(volume);
    dispatch({
      type: "LOG_SESSION",
      payload: {
        id: crypto.randomUUID(),
        label: goal || MODE_LABELS[mode],
        kind: mode,
        durationSeconds: MODE_DURATIONS[mode],
        completedAt: new Date().toISOString(),
      } satisfies Session,
    });
    startedRef.current = false;
  };

  const { secondsLeft, isRunning, start, pause, reset, setDuration } = useCountdown(
    MODE_DURATIONS.focus,
    { onComplete: handleComplete }
  );

  useEffect(() => {
    setDuration(MODE_DURATIONS[mode]);
    setPresetLabel(MODE_LABELS[mode]);
    startedRef.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const totalForMode = MODE_DURATIONS[mode];
  const progress = totalForMode > 0 ? 1 - secondsLeft / totalForMode : 0;
  const radius = 150;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const handleStart = () => {
    startedRef.current = true;
    start();
  };

  const handleReset = () => {
    reset(totalForMode);
    startedRef.current = false;
  };

  const handlePresetSelect = (preset: Preset) => {
    setMode("focus");
    setDuration(preset.seconds);
    setPresetLabel(preset.label);
    setGoal(preset.label);
    startedRef.current = false;
  };

  const toggleFullscreen = () => {
    const el = fullscreenRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const weekFocusSeconds = totalFocusSecondsThisWeek(sessions);
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const focusScore = Math.min(100, Math.round((weekFocusSeconds / (10 * 3600)) * 100));

  const todayTotals = minutesByKind(sessions);
  const ringSegments = [
    { label: "Deep Focus", minutes: todayTotals.focus ?? 0, color: "#F5527A" },
    { label: "Short Break", minutes: todayTotals["short-break"] ?? 0, color: "#4C6EF5" },
    { label: "Long Break", minutes: todayTotals["long-break"] ?? 0, color: "#B24CF5" },
    { label: "Other", minutes: todayTotals.custom ?? 0, color: "#2DD4BF" },
  ].filter((s) => s.minutes > 0);

  return (
    <div className="page timer-page">
      <div className="stats-row">
        <StatCard
          icon="📈"
          accent="emerald"
          label="Focus time"
          value={formatHoursMinutes(weekFocusSeconds)}
          caption="This week"
          trend="▲ live"
        />
        <StatCard
          icon="✅"
          accent="blue"
          label="Tasks completed"
          value={String(completedTasks)}
          caption="All time"
        />
        <StatCard
          icon="🎯"
          accent="violet"
          label="Focus score"
          value={`${focusScore}%`}
          caption={focusScore >= 70 ? "Excellent" : focusScore >= 40 ? "Good" : "Getting started"}
        />
        <StatCard
          icon="🔥"
          accent="amber"
          label="Streak"
          value={`${tasks.length ? 1 : 0} day${tasks.length === 1 ? "" : "s"}`}
          caption="Keep it up!"
        />
      </div>

      <div className="timer-layout">
        <div className="timer-card" ref={fullscreenRef}>
          <div className="timer-tabs" role="tablist">
            {(["focus", "short-break", "long-break"] as Mode[]).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                className={`timer-tab ${mode === m ? "is-active" : ""}`}
                onClick={() => setMode(m)}
              >
                {MODE_LABELS[m]}
              </button>
            ))}
          </div>

          <div className="timer-dial">
            <svg viewBox="0 0 340 340" className="timer-dial__svg">
              <defs>
                <linearGradient id="dialGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4C6EF5" />
                  <stop offset="100%" stopColor="#B24CF5" />
                </linearGradient>
              </defs>
              <circle cx="170" cy="170" r={radius} className="timer-dial__track" />
              <circle
                cx="170"
                cy="170"
                r={radius}
                className="timer-dial__progress"
                stroke="url(#dialGradient)"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 170 170)"
              />
            </svg>
            <div className="timer-dial__center">
              <div className="timer-dial__icon">◷</div>
              <div className="timer-dial__clock">{formatClock(secondsLeft)}</div>
              <div className="timer-dial__mode">{presetLabel}</div>
              {isEditingGoal ? (
                <input
                  autoFocus
                  className="timer-dial__goal-input"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  onBlur={() => setIsEditingGoal(false)}
                  onKeyDown={(e) => e.key === "Enter" && setIsEditingGoal(false)}
                  maxLength={30}
                />
              ) : (
                <button className="timer-dial__goal" onClick={() => setIsEditingGoal(true)}>
                  Goal: {goal} ✎
                </button>
              )}
            </div>
          </div>

          <div className="timer-controls">
            <button className="timer-controls__ghost" onClick={handleReset} aria-label="Reset">
              ↺
            </button>
            <button
              className="timer-controls__play"
              onClick={isRunning ? pause : handleStart}
              aria-label={isRunning ? "Pause" : "Start"}
            >
              {isRunning ? "❚❚" : "▶"}
            </button>
            <button className="timer-controls__ghost" aria-label="More options">
              ⋯
            </button>
          </div>

          <div className="timer-footer">
            <label className="timer-footer__slider">
              <span aria-hidden="true">🔈</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label="Alert volume"
              />
            </label>
            <button className="timer-footer__fullscreen" onClick={toggleFullscreen}>
              ⛶ Fullscreen
            </button>
          </div>
        </div>

        <div className="timer-side">
          <PresetsPanel
            presets={presets}
            onSelect={handlePresetSelect}
            onViewAll={() => onNavigate("settings")}
          />

          <div className="panel-card">
            <div className="panel-card__header">
              <h3>Today overview</h3>
            </div>
            <TodayOverviewRing segments={ringSegments} />
          </div>
        </div>
      </div>

      <div className="timer-bottom">
        <RecentSessionsList sessions={sessions} limit={4} />
        <TasksList
          tasks={tasks}
          limit={4}
          compact
          onAdd={(label) => dispatch({ type: "ADD_TASK", payload: label })}
          onSetStatus={(id, status) => dispatch({ type: "SET_TASK_STATUS", payload: { id, status } })}
        />
      </div>
    </div>
  );
}

export default TimerPage;
