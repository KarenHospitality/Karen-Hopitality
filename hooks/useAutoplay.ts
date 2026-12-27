"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
} from "react";

type UseAutoplayOptions = {
  enabled: boolean;
  intervalMs: number;
  onTick: () => void;
  pauseOnHover?: boolean;
  pauseOnFocus?: boolean;
};

export function useAutoplay({
  enabled,
  intervalMs,
  onTick,
  pauseOnHover = true,
  pauseOnFocus = true,
}: UseAutoplayOptions) {
  const [hovered, setHovered] = useState(false);
  const [focusedWithin, setFocusedWithin] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [resetCount, setResetCount] = useState(0);

  const onTickRef = useRef(onTick);
  useEffect(() => {
    onTickRef.current = onTick;
  }, [onTick]);

  useEffect(() => {
    const handleVisibility = () => {
      setTabHidden(document.visibilityState === "hidden");
    };

    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  const paused =
    !enabled ||
    (pauseOnHover && hovered) ||
    (pauseOnFocus && focusedWithin) ||
    tabHidden;

  useEffect(() => {
    if (paused) return;

    const id = window.setInterval(() => {
      onTickRef.current();
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [paused, intervalMs, resetCount]);

  const resetTimer = useCallback(() => {
    setResetCount((c) => c + 1);
  }, []);

  const onMouseEnter = useCallback(() => {
    if (pauseOnHover) setHovered(true);
  }, [pauseOnHover]);
  const onMouseLeave = useCallback(() => {
    if (pauseOnHover) setHovered(false);
  }, [pauseOnHover]);
  const onFocusCapture = useCallback(() => {
    if (pauseOnFocus) setFocusedWithin(true);
  }, [pauseOnFocus]);
  const onBlurCapture = useCallback(
    (event: FocusEvent<HTMLElement>) => {
      if (
        pauseOnFocus &&
        !event.currentTarget.contains(event.relatedTarget as Node | null)
      ) {
        setFocusedWithin(false);
      }
    },
    [pauseOnFocus],
  );

  return {
    paused,
    resetTimer,
    handlers: {
      ...(pauseOnHover ? { onMouseEnter, onMouseLeave } : {}),
      ...(pauseOnFocus ? { onFocusCapture, onBlurCapture } : {}),
    },
  };
}
