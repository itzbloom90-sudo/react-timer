import type { Session } from "../types";

interface RecentSessionsListProps {
  sessions: Session[];
  limit?: number;
}

const KIND_ICON: Record<Session["kind"], string> = {
  focus: "◎",
  "short-break": "◔",
  "long-break": "◕",
  stopwatch: "◷",
  custom: "⧗",
};

function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return secs ? `${minutes}m ${secs}s` : `${minutes}:00`;
}

function formatWhen(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();

  const time = date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  if (isToday) return time;
  if (isYesterday) return "Yesterday";
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function RecentSessionsList({ sessions, limit = 5 }: RecentSessionsListProps) {
  const visible = sessions.slice(0, limit);

  return (
    <div className="panel-card">
      <div className="panel-card__header">
        <h3>Recent sessions</h3>
      </div>
      {visible.length === 0 ? (
        <p className="panel-card__empty">No sessions logged yet — start a timer to begin.</p>
      ) : (
        <ul className="sessions-list">
          {visible.map((session) => (
            <li key={session.id} className="sessions-list__item">
              <span className="sessions-list__icon">{KIND_ICON[session.kind]}</span>
              <div className="sessions-list__main">
                <div className="sessions-list__label">{session.label}</div>
                <div className="sessions-list__duration">{formatDuration(session.durationSeconds)}</div>
              </div>
              <span className="sessions-list__when">{formatWhen(session.completedAt)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RecentSessionsList;
