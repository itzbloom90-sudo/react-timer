import { useAppState } from "../../context/AppContext";
import { formatHoursMinutes, totalFocusSecondsThisWeek } from "../../utils/sessions";
import RecentSessionsList from "../../components/RecentSessionsList";

function lastSevenDays(): { label: string; iso: string }[] {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push({ label: d.toLocaleDateString(undefined, { weekday: "short" }), iso: d.toDateString() });
  }
  return days;
}

function AnalyticsPage() {
  const { sessions } = useAppState();
  const days = lastSevenDays();

  const secondsPerDay = days.map((day) =>
    sessions
      .filter((s) => new Date(s.completedAt).toDateString() === day.iso)
      .reduce((sum, s) => sum + s.durationSeconds, 0)
  );
  const maxSeconds = Math.max(1, ...secondsPerDay);

  const totalFocus = totalFocusSecondsThisWeek(sessions);
  const focusSessions = sessions.filter((s) => s.kind === "focus").length;
  const breakSessions = sessions.filter((s) => s.kind === "short-break" || s.kind === "long-break").length;

  return (
    <div className="page analytics-page">
      <div className="stats-row">
        <div className="stat-pill">
          <span className="stat-pill__value">{formatHoursMinutes(totalFocus)}</span>
          <span className="stat-pill__label">This week</span>
        </div>
        <div className="stat-pill">
          <span className="stat-pill__value">{focusSessions}</span>
          <span className="stat-pill__label">Focus sessions</span>
        </div>
        <div className="stat-pill">
          <span className="stat-pill__value">{breakSessions}</span>
          <span className="stat-pill__label">Breaks taken</span>
        </div>
        <div className="stat-pill">
          <span className="stat-pill__value">{sessions.length}</span>
          <span className="stat-pill__label">Total sessions</span>
        </div>
      </div>

      <div className="panel-card">
        <div className="panel-card__header">
          <h3>Last 7 days</h3>
        </div>
        <div className="analytics-bars">
          {days.map((day, i) => (
            <div className="analytics-bars__col" key={i}>
              <div
                className="analytics-bars__bar"
                style={{ height: `${Math.max(4, (secondsPerDay[i] / maxSeconds) * 100)}%` }}
                title={formatHoursMinutes(secondsPerDay[i])}
              />
              <span className="analytics-bars__label">{day.label}</span>
            </div>
          ))}
        </div>
      </div>

      <RecentSessionsList sessions={sessions} limit={10} />
    </div>
  );
}

export default AnalyticsPage;
