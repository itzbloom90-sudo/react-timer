import { describe, it, expect } from "vitest";
import { minutesByKind, totalFocusSecondsThisWeek, formatHoursMinutes, isToday } from "./sessions";
import type { Session } from "../types";

function makeSession(overrides: Partial<Session>): Session {
  return {
    id: crypto.randomUUID(),
    label: "Session",
    kind: "focus",
    durationSeconds: 1500,
    completedAt: new Date().toISOString(),
    ...overrides,
  };
}

describe("isToday", () => {
  it("returns true for a timestamp from right now", () => {
    expect(isToday(new Date().toISOString())).toBe(true);
  });

  it("returns false for a timestamp from last year", () => {
    const old = new Date();
    old.setFullYear(old.getFullYear() - 1);
    expect(isToday(old.toISOString())).toBe(false);
  });
});

describe("minutesByKind", () => {
  it("sums minutes per kind for sessions completed today", () => {
    const sessions = [
      makeSession({ kind: "focus", durationSeconds: 1500 }),
      makeSession({ kind: "focus", durationSeconds: 900 }),
      makeSession({ kind: "short-break", durationSeconds: 300 }),
    ];
    const totals = minutesByKind(sessions);
    expect(totals.focus).toBe(40);
    expect(totals["short-break"]).toBe(5);
  });

  it("excludes sessions not completed today", () => {
    const old = new Date();
    old.setDate(old.getDate() - 3);
    const sessions = [makeSession({ completedAt: old.toISOString() })];
    expect(minutesByKind(sessions)).toEqual({});
  });
});

describe("totalFocusSecondsThisWeek", () => {
  it("only includes sessions from the last 7 days", () => {
    const old = new Date();
    old.setDate(old.getDate() - 10);
    const sessions = [
      makeSession({ durationSeconds: 1000 }),
      makeSession({ durationSeconds: 500, completedAt: old.toISOString() }),
    ];
    expect(totalFocusSecondsThisWeek(sessions)).toBe(1000);
  });
});

describe("formatHoursMinutes", () => {
  it("formats seconds into hours and minutes", () => {
    expect(formatHoursMinutes(45900)).toBe("12h 45m");
  });

  it("handles zero", () => {
    expect(formatHoursMinutes(0)).toBe("0h 0m");
  });
});
