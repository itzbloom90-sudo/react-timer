import { describe, it, expect } from "vitest";
import { appReducer, initialAppState } from "./appReducer";
import type { Session } from "../types";

describe("appReducer", () => {
  it("sets the profile name", () => {
    const next = appReducer(initialAppState, { type: "SET_PROFILE_NAME", payload: "Ethan" });
    expect(next.profileName).toBe("Ethan");
  });

  it("adds a task to the front of the list", () => {
    const next = appReducer(initialAppState, { type: "ADD_TASK", payload: "Write tests" });
    expect(next.tasks).toHaveLength(1);
    expect(next.tasks[0].label).toBe("Write tests");
    expect(next.tasks[0].status).toBe("todo");
  });

  it("ignores blank task labels", () => {
    const next = appReducer(initialAppState, { type: "ADD_TASK", payload: "   " });
    expect(next.tasks).toHaveLength(0);
  });

  it("updates a task's status", () => {
    const withTask = appReducer(initialAppState, { type: "ADD_TASK", payload: "Ship it" });
    const id = withTask.tasks[0].id;
    const next = appReducer(withTask, { type: "SET_TASK_STATUS", payload: { id, status: "done" } });
    expect(next.tasks[0].status).toBe("done");
  });

  it("deletes a task", () => {
    const withTask = appReducer(initialAppState, { type: "ADD_TASK", payload: "Remove me" });
    const id = withTask.tasks[0].id;
    const next = appReducer(withTask, { type: "DELETE_TASK", payload: id });
    expect(next.tasks).toHaveLength(0);
  });

  it("logs a session at the front of history", () => {
    const session: Session = {
      id: "s1",
      label: "Deep Focus",
      kind: "focus",
      durationSeconds: 1500,
      completedAt: new Date().toISOString(),
    };
    const next = appReducer(initialAppState, { type: "LOG_SESSION", payload: session });
    expect(next.sessions[0]).toEqual(session);
  });

  it("caps session history at 50 entries", () => {
    let state = initialAppState;
    for (let i = 0; i < 55; i++) {
      state = appReducer(state, {
        type: "LOG_SESSION",
        payload: {
          id: `s${i}`,
          label: "Session",
          kind: "focus",
          durationSeconds: 60,
          completedAt: new Date().toISOString(),
        },
      });
    }
    expect(state.sessions).toHaveLength(50);
  });

  it("adds and deletes a preset", () => {
    const added = appReducer(initialAppState, {
      type: "ADD_PRESET",
      payload: { id: "custom", label: "Custom", seconds: 600, accent: "violet" },
    });
    expect(added.presets.some((p) => p.id === "custom")).toBe(true);

    const removed = appReducer(added, { type: "DELETE_PRESET", payload: "custom" });
    expect(removed.presets.some((p) => p.id === "custom")).toBe(false);
  });
});
