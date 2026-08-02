import type { Session } from "../types";

export function isToday(iso: string): boolean {
  const d = new Date(iso);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

export function minutesByKind(sessions: Session[]): Record<string, number> {
  const todaySessions = sessions.filter((s) => isToday(s.completedAt));
  const totals: Record<string, number> = {};
  for (const s of todaySessions) {
    totals[s.kind] = (totals[s.kind] ?? 0) + s.durationSeconds / 60;
  }
  return totals;
}

export function totalFocusSecondsThisWeek(sessions: Session[]): number {
  const oneWeekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return sessions
    .filter((s) => new Date(s.completedAt).getTime() >= oneWeekAgo)
    .reduce((sum, s) => sum + s.durationSeconds, 0);
}

export function formatHoursMinutes(totalSeconds: number): string {
  const totalMinutes = Math.round(totalSeconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
}
