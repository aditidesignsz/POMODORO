"use client";
import { useState, useEffect, useRef, useCallback } from "react";

export function useTimer({ totalSecs, active, paused, onComplete }) {
  const [remaining, setRemaining] = useState(totalSecs);
  const [progress,  setProgress]  = useState(0);

  const startRef   = useRef(null);
  const pauseRef   = useRef(null);
  const pausedMs   = useRef(0);
  const ivRef      = useRef(null);
  const onComplRef = useRef(onComplete);

  useEffect(() => { onComplRef.current = onComplete; }, [onComplete]);

  useEffect(() => {
    setRemaining(totalSecs);
    setProgress(0);
    startRef.current = null;
    pauseRef.current = null;
    pausedMs.current = 0;
  }, [totalSecs]);

  useEffect(() => {
    if (!active || paused) {
      clearInterval(ivRef.current);
      return;
    }
    if (!startRef.current) startRef.current = Date.now();

    ivRef.current = setInterval(() => {
      const elapsed = (Date.now() - startRef.current - pausedMs.current) / 1000;
      const rem     = Math.max(0, totalSecs - elapsed);
      const prog    = Math.min(1, elapsed / totalSecs);
      setRemaining(Math.ceil(rem));
      setProgress(prog);
      if (rem <= 0) {
        clearInterval(ivRef.current);
        onComplRef.current?.();
      }
    }, 100);

    return () => clearInterval(ivRef.current);
  }, [active, paused, totalSecs]);

  const notifyPause = useCallback(() => {
    pauseRef.current = Date.now();
  }, []);

  const notifyResume = useCallback(() => {
    if (pauseRef.current) {
      pausedMs.current += Date.now() - pauseRef.current;
      pauseRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    clearInterval(ivRef.current);
    startRef.current = null;
    pauseRef.current = null;
    pausedMs.current = 0;
    setRemaining(totalSecs);
    setProgress(0);
  }, [totalSecs]);

  return { remaining, progress, reset, notifyPause, notifyResume };
}
