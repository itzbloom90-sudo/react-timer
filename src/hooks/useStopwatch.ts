import { useCallback, useEffect, useRef, useState } from "react";

export interface UseStopwatchResult {
  elapsedMs: number;
  isRunning: boolean;
  laps: number[];
  start: () => void;
  pause: () => void;
  reset: () => void;
  lap: () => void;
}

/**
 * A stopwatch hook. Counts up in milliseconds while running, supports laps.
 */
export function useStopwatch(): UseStopwatchResult {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const startedAtRef = useRef<number | null>(null);
  const baseElapsedRef = useRef(0);

  useEffect(() => {
    if (!isRunning) return;
    startedAtRef.current = Date.now();

    const id = setInterval(() => {
      const now = Date.now();
      const delta = startedAtRef.current ? now - startedAtRef.current : 0;
      setElapsedMs(baseElapsedRef.current + delta);
    }, 100);

    return () => clearInterval(id);
  }, [isRunning]);

  const start = useCallback(() => setIsRunning(true), []);

  const pause = useCallback(() => {
    setIsRunning(false);
    baseElapsedRef.current = elapsedMs;
  }, [elapsedMs]);

  const reset = useCallback(() => {
    setIsRunning(false);
    baseElapsedRef.current = 0;
    setElapsedMs(0);
    setLaps([]);
  }, []);

  const lap = useCallback(() => {
    setLaps((prev) => [elapsedMs, ...prev]);
  }, [elapsedMs]);

  return { elapsedMs, isRunning, laps, start, pause, reset, lap };
}

export function formatStopwatch(ms: number): string {
  const totalCentis = Math.floor(ms / 10);
  const minutes = Math.floor(totalCentis / 6000);
  const seconds = Math.floor((totalCentis % 6000) / 100);
  const centis = totalCentis % 100;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(
    centis
  ).padStart(2, "0")}`;
}
