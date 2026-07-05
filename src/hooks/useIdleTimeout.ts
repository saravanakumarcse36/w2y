import { useEffect, useRef } from 'react';

const ACTIVITY_EVENTS = ['mousedown', 'keydown', 'touchstart', 'scroll'] as const;

/**
 * Signs the user out automatically after `timeoutMs` of no mouse/keyboard/
 * touch/scroll activity — the "session timeout / automatic logout after
 * inactivity" security requirement. Mount once near the app root.
 *
 * @param timeoutMs - inactivity duration before sign-out (default 15 minutes)
 */
export function useIdleTimeout(onTimeout: () => void, timeoutMs = 15 * 60 * 1000): void {
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    function resetTimer() {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(onTimeout, timeoutMs);
    }

    ACTIVITY_EVENTS.forEach((event) => window.addEventListener(event, resetTimer));
    resetTimer();

    return () => {
      ACTIVITY_EVENTS.forEach((event) => window.removeEventListener(event, resetTimer));
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [onTimeout, timeoutMs]);
}
