import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useStopwatch, formatStopwatch } from "./useStopwatch";

describe("formatStopwatch", () => {
  it("formats zero correctly", () => {
    expect(formatStopwatch(0)).toBe("00:00.00");
  });

  it("formats minutes, seconds, and centiseconds", () => {
    expect(formatStopwatch(65_340)).toBe("01:05.34");
  });
});

describe("useStopwatch", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts at zero and not running", () => {
    const { result } = renderHook(() => useStopwatch());
    expect(result.current.elapsedMs).toBe(0);
    expect(result.current.isRunning).toBe(false);
  });

  it("counts up while running", () => {
    const { result } = renderHook(() => useStopwatch());
    act(() => result.current.start());
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.elapsedMs).toBeGreaterThanOrEqual(900);
  });

  it("records laps with the current elapsed time", () => {
    const { result } = renderHook(() => useStopwatch());
    act(() => result.current.start());
    act(() => vi.advanceTimersByTime(1000));
    act(() => result.current.lap());
    expect(result.current.laps).toHaveLength(1);
    expect(result.current.laps[0]).toBeGreaterThanOrEqual(900);
  });

  it("resets elapsed time and laps", () => {
    const { result } = renderHook(() => useStopwatch());
    act(() => result.current.start());
    act(() => vi.advanceTimersByTime(1000));
    act(() => result.current.lap());
    act(() => result.current.reset());
    expect(result.current.elapsedMs).toBe(0);
    expect(result.current.laps).toHaveLength(0);
    expect(result.current.isRunning).toBe(false);
  });
});
