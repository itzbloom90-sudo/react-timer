import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useCountdown, formatClock } from "./useCountdown";

describe("formatClock", () => {
  it("formats whole minutes correctly", () => {
    expect(formatClock(1500)).toBe("25:00");
  });

  it("pads single-digit seconds", () => {
    expect(formatClock(65)).toBe("01:05");
  });

  it("never goes negative", () => {
    expect(formatClock(-10)).toBe("00:00");
  });
});

describe("useCountdown", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("initializes with the given duration and is not running", () => {
    const { result } = renderHook(() => useCountdown(25));
    expect(result.current.secondsLeft).toBe(25);
    expect(result.current.isRunning).toBe(false);
  });

  it("counts down by one second per tick once started", () => {
    const { result } = renderHook(() => useCountdown(5));

    act(() => result.current.start());
    expect(result.current.isRunning).toBe(true);

    act(() => vi.advanceTimersByTime(1000));
    expect(result.current.secondsLeft).toBe(4);

    act(() => vi.advanceTimersByTime(2000));
    expect(result.current.secondsLeft).toBe(2);
  });

  it("pauses without losing the remaining time", () => {
    const { result } = renderHook(() => useCountdown(5));

    act(() => result.current.start());
    act(() => vi.advanceTimersByTime(2000));
    act(() => result.current.pause());
    expect(result.current.isRunning).toBe(false);
    expect(result.current.secondsLeft).toBe(3);

    act(() => vi.advanceTimersByTime(3000));
    expect(result.current.secondsLeft).toBe(3);
  });

  it("resets back to the original duration", () => {
    const { result } = renderHook(() => useCountdown(10));
    act(() => result.current.start());
    act(() => vi.advanceTimersByTime(4000));
    act(() => result.current.reset());
    expect(result.current.secondsLeft).toBe(10);
    expect(result.current.isRunning).toBe(false);
  });

  it("resets to a new duration when one is provided", () => {
    const { result } = renderHook(() => useCountdown(10));
    act(() => result.current.reset(50));
    expect(result.current.secondsLeft).toBe(50);
  });

  it("calls onComplete exactly once when it reaches zero", () => {
    const onComplete = vi.fn();
    const { result } = renderHook(() => useCountdown(2, { onComplete }));

    act(() => result.current.start());
    act(() => vi.advanceTimersByTime(3000));

    expect(result.current.secondsLeft).toBe(0);
    expect(result.current.isRunning).toBe(false);
    expect(result.current.isComplete).toBe(true);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("does not start when there is no time left", () => {
    const { result } = renderHook(() => useCountdown(0));
    act(() => result.current.start());
    expect(result.current.isRunning).toBe(false);
  });
});
