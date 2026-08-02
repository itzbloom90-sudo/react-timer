export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: string;
  label: string;
  status: TaskStatus;
}

export interface Session {
  id: string;
  label: string;
  kind: "focus" | "short-break" | "long-break" | "stopwatch" | "custom";
  durationSeconds: number;
  completedAt: string; // ISO date string
}

export interface Preset {
  id: string;
  label: string;
  seconds: number;
  accent: "violet" | "emerald" | "amber" | "blue" | "rose";
}

export type NavKey =
  | "timer"
  | "stopwatch"
  | "pomodoro"
  | "countdown"
  | "worldclock"
  | "tasks"
  | "analytics"
  | "settings";
