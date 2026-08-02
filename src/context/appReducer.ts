import type { Preset, Session, Task, TaskStatus } from "../types";

export interface AppState {
  profileName: string;
  tasks: Task[];
  sessions: Session[];
  presets: Preset[];
  streakDays: number;
}

export type AppAction =
  | { type: "SET_PROFILE_NAME"; payload: string }
  | { type: "ADD_TASK"; payload: string }
  | { type: "SET_TASK_STATUS"; payload: { id: string; status: TaskStatus } }
  | { type: "DELETE_TASK"; payload: string }
  | { type: "LOG_SESSION"; payload: Session }
  | { type: "ADD_PRESET"; payload: Preset }
  | { type: "DELETE_PRESET"; payload: string };

export const DEFAULT_PRESETS: Preset[] = [
  { id: "deep-focus", label: "Deep Focus", seconds: 25 * 60, accent: "rose" },
  { id: "short-break", label: "Short Break", seconds: 5 * 60, accent: "emerald" },
  { id: "long-break", label: "Long Break", seconds: 15 * 60, accent: "amber" },
  { id: "study-session", label: "Study Session", seconds: 50 * 60, accent: "blue" },
  { id: "workout", label: "Workout", seconds: 30 * 60, accent: "rose" },
];

export const initialAppState: AppState = {
  profileName: "",
  tasks: [],
  sessions: [],
  presets: DEFAULT_PRESETS,
  streakDays: 0,
};

export function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_PROFILE_NAME":
      return { ...state, profileName: action.payload };

    case "ADD_TASK": {
      const label = action.payload.trim();
      if (!label) return state;
      const task: Task = {
        id: crypto.randomUUID(),
        label,
        status: "todo",
      };
      return { ...state, tasks: [task, ...state.tasks] };
    }

    case "SET_TASK_STATUS":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, status: action.payload.status } : t
        ),
      };

    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };

    case "LOG_SESSION":
      return { ...state, sessions: [action.payload, ...state.sessions].slice(0, 50) };

    case "ADD_PRESET":
      return { ...state, presets: [...state.presets, action.payload] };

    case "DELETE_PRESET":
      return { ...state, presets: state.presets.filter((p) => p.id !== action.payload) };

    default:
      return state;
  }
}
