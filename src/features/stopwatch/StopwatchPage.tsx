import { useStopwatch, formatStopwatch } from "../../hooks/useStopwatch";
import { useAppDispatch } from "../../context/AppContext";

function StopwatchPage() {
  const { elapsedMs, isRunning, laps, start, pause, reset, lap } = useStopwatch();
  const dispatch = useAppDispatch();

  const handleReset = () => {
    if (elapsedMs > 0) {
      dispatch({
        type: "LOG_SESSION",
        payload: {
          id: crypto.randomUUID(),
          label: "Stopwatch session",
          kind: "stopwatch",
          durationSeconds: Math.round(elapsedMs / 1000),
          completedAt: new Date().toISOString(),
        },
      });
    }
    reset();
  };

  return (
    <div className="page stopwatch-page">
      <div className="timer-card timer-card--solo">
        <div className="timer-dial timer-dial--stopwatch">
          <svg viewBox="0 0 340 340" className="timer-dial__svg">
            <circle cx="170" cy="170" r={150} className="timer-dial__track" />
          </svg>
          <div className="timer-dial__center">
            <div className="timer-dial__icon">◔</div>
            <div className="timer-dial__clock timer-dial__clock--mono">{formatStopwatch(elapsedMs)}</div>
            <div className="timer-dial__mode">Stopwatch</div>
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
          <button
            className="timer-controls__ghost"
            onClick={lap}
            disabled={!isRunning}
            aria-label="Record lap"
          >
            ⚑
          </button>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-card__header">
          <h3>Laps</h3>
        </div>
        {laps.length === 0 ? (
          <p className="panel-card__empty">No laps recorded yet.</p>
        ) : (
          <ul className="laps-list">
            {laps.map((lapMs, i) => (
              <li key={i} className="laps-list__item">
                <span>Lap {laps.length - i}</span>
                <span className="laps-list__time">{formatStopwatch(lapMs)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default StopwatchPage;
