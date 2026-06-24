import { useEffect, useRef, useState } from "react";

/**
 * Countdown timer hook for OTP resend button.
 * @param initialSeconds - seconds to count down from (default 60)
 * @returns { seconds, isRunning, restart }
 */
export const useCountdown = (initialSeconds = 60) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = (from?: number) => {
    if (from !== undefined) setSeconds(from);
    setIsRunning(true);
  };

  const restart = (from = initialSeconds) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setSeconds(from);
    setIsRunning(true);
  };

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const formatted = String(Math.floor(seconds / 60)).padStart(2, "0") +
    ":" +
    String(seconds % 60).padStart(2, "0");

  return { seconds, formatted, isRunning, start, restart };
};
