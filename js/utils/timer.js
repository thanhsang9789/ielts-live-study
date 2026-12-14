// Reusable Exam Countdown Timer

export function formatSeconds(sec) {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function createCountdown(totalSeconds, { onTick, onExpire }) {
  let remaining = totalSeconds;
  let intervalId = null;
  let running = false;

  const tick = () => {
    remaining = Math.max(0, remaining - 1);
    onTick?.(remaining, formatSeconds(remaining));
    if (remaining <= 0) {
      stop();
      onExpire?.();
    }
  };

  function start() {
    if (running) return;
    running = true;
    onTick?.(remaining, formatSeconds(remaining));
    intervalId = setInterval(tick, 1000);
  }

  function pause() {
    if (!running) return;
    running = false;
    clearInterval(intervalId);
    intervalId = null;
  }

  function stop() {
    pause();
  }

  function reset(newTotal = totalSeconds) {
    pause();
    remaining = newTotal;
    onTick?.(remaining, formatSeconds(remaining));
  }

  return {
    start,
    pause,
    stop,
    reset,
    getRemaining: () => remaining,
    isRunning: () => running,
  };
}
