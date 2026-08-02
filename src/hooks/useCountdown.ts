import { useCallback, useEffect, useRef, useState } from "react";

export interface UseCountdownOptions {
  onComplete?: () => void;
}

export interface UseCountdownResult {
  secondsLeft: number;
  isRunning: boolean;
  isComplete: boolean;
  start: () => void;
  pause: () => void;
  reset: (nextDuration?: number) => void;
  setDuration: (seconds: number) => void;
}

/**
 * A countdown timer hook. Ticks down once per second while running.
 * Pure, testable logic — no rendering concerns.
 */
export function useCountdown(
  initialSeconds: number,
  options: UseCountdownOptions = {}
): UseCountdownResult {
  const [duration, setDurationState] = useState(Math.max(0, initialSeconds));
  const [secondsLeft, setSecondsLeft] = useState(Math.max(0, initialSeconds));
  const [isRunning, setIsRunning] = useState(false);
  const onCompleteRef = useRef(options.onComplete);
  onCompleteRef.current = options.onComplete;

  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft <= 0) {
      setIsRunning(false);
      return;
    }

    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          onCompleteRef.current?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning, secondsLeft]);

  const start = useCallback(() => {
    if (secondsLeft > 0) setIsRunning(true);
  }, [secondsLeft]);

  const pause = useCallback(() => setIsRunning(false), []);

  const reset = useCallback(
    (nextDuration?: number) => {
      const value = nextDuration ?? duration;
      setIsRunning(false);
      setDurationState(value);
      setSecondsLeft(value);
    },
    [duration]
  );

  const setDuration = useCallback((seconds: number) => {
    const safe = Math.max(0, seconds);
    setIsRunning(false);
    setDurationState(safe);
    setSecondsLeft(safe);
  }, []);

  return {
    secondsLeft,
    isRunning,
    isComplete: secondsLeft === 0,
    start,
    pause,
    reset,
    setDuration,
  };
}

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
