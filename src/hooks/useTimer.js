import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Countdown timer hook for challenge time limits
 * @param {number} durationMinutes - Total duration in minutes
 * @param {boolean} isActive - Whether the timer is running
 * @param {function} onExpire - Callback when time runs out
 */
export function useTimer(durationMinutes, isActive = false, onExpire) {
  const [timeRemaining, setTimeRemaining] = useState(durationMinutes * 60); // in seconds
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);
  const onExpireRef = useRef(onExpire);

  // Keep the callback ref up to date
  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  // Start/stop timer based on isActive
  useEffect(() => {
    if (isActive && !isRunning) {
      setIsRunning(true);
    }
  }, [isActive, isRunning]);

  // Timer tick
  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setIsRunning(false);
          onExpireRef.current?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  // Derived values
  const totalSeconds = durationMinutes * 60;
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const progress = timeRemaining / totalSeconds;
  const timeUsedMinutes = Math.round((totalSeconds - timeRemaining) / 60);

  // Urgency levels
  const isUrgent = progress < 0.1; // < 10% time remaining
  const isWarning = progress < 0.3; // < 30% time remaining
  const isLastFiveMinutes = timeRemaining <= 300; // 5 minutes

  // Color based on time remaining
  let color;
  if (isUrgent) color = '#EF4444'; // red
  else if (isWarning) color = '#F59E0B'; // yellow
  else color = '#00D084'; // green

  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const stop = useCallback(() => {
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  }, []);

  const reset = useCallback(() => {
    setTimeRemaining(durationMinutes * 60);
    setIsRunning(false);
  }, [durationMinutes]);

  return {
    timeRemaining,
    minutes,
    seconds,
    progress,
    isRunning,
    isUrgent,
    isWarning,
    isLastFiveMinutes,
    color,
    formattedTime,
    timeUsedMinutes,
    stop,
    reset,
  };
}
