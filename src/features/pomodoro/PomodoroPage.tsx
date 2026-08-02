import { useState } from "react";
import { useCountdown, formatClock } from "../../hooks/useCountdown";
import { useAppDispatch } from "../../context/AppContext";

type Phase = "focus" | "short-break" | "long-break";

const PHASE_DURATIONS: Record<Phase, number> = {
  focus: 25 * 60,
  "short-break": 5 * 60,
  "long-break": 15 * 60,
};

const PHASE_LABELS: Record<Phase, string> = {
  focus: "Focus round",
  "short-break": "Short break",
  "long-break": "Long break",
};

const ROUNDS_BEFORE_LONG_BREAK = 4;

function PomodoroPage() {
  const dispatch = useAppDispatch();
  const [phase, setPhase] = useState<Phase>("focus");
  const [round, setRound] = useState(1);

  const nextPhase = (current: Phase, currentRound: number): { phase: Phase; round: number } => {
    if (current === "focus") {
      if (currentRound % ROUNDS_BEFORE_LONG_BREAK === 0) {
        return { phase: "long-break", round: currentRound };
      }
      return { phase: "short-break", round: currentRound };
    }
    return { phase: "focus", round: currentRound + 1 };
  };

  const handleComplete = () => {
    dispatch({
      type: "LOG_SESSION",
      payload: {
        id: crypto.randomUUID(),
        label: PHASE_LABELS[phase],
        kind: phase,
        durationSeconds: PHASE_DURATIONS[phase],
        completedAt: new Date().toISOString(),
      },
    });
    const { phase: newPhase, round: newRound } = nextPhase(phase, round);
    setPhase(newPhase);
    setRound(newRound);
    setDuration(PHASE_DURATIONS[newPhase]);
  };

  const { secondsLeft, isRunning, start, pause, reset, setDuration } = useCountdown(
    PHASE_DURATIONS.focus,
    { onComplete: handleComplete }
  );

  const total = PHASE_DURATIONS[phase];
  const progress = 1 - secondsLeft / total;
  const radius = 150;
  const circumference = 2 * Math.PI * radius;

  const handleReset = () => {
    setPhase("focus");
    setRound(1);
    reset(PHASE_DURATIONS.focus);
  };

  return (
    <div className="page pomodoro-page">
      <div className="timer-card timer-card--solo">
        <div className="pomodoro-round">
          Round {round} · {PHASE_LABELS[phase]}
        </div>

        <div className="timer-dial">
          <svg viewBox="0 0 340 340" className="timer-dial__svg">
            <defs>
              <linearGradient id="dialGradientPomodoro" x1="0%" y1="0%" x2="100%" y2="100%">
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
              stroke="url(#dialGradientPomodoro)"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - progress)}
              transform="rotate(-90 170 170)"
            />
          </svg>
          <div className="timer-dial__center">
            <div className="timer-dial__icon">◕</div>
            <div className="timer-dial__clock">{formatClock(secondsLeft)}</div>
            <div className="timer-dial__mode">{PHASE_LABELS[phase]}</div>
          </div>
        </div>

        <div className="timer-controls">
          <button className="timer-controls__ghost" onClick={handleReset} aria-label="Reset">
            ↺
          </button>
          <button
            className="timer-controls__play"
            onClick={isRunning ? pause : start}
            aria-label={isRunning ? "Pause" : "Start"}
          >
            {isRunning ? "❚❚" : "▶"}
          </button>
          <div style={{ width: 48 }} />
        </div>
      </div>
    </div>
  );
}

export default PomodoroPage;
