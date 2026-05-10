"use client";
import { useState, useEffect } from "react";
import { getTOD } from "../utils/math";
import { THEMES } from "../lib/theme";

export function useTOD() {
  const [tod, setTod] = useState("day");

  useEffect(() => {
    setTod(getTOD());
    const id = setInterval(() => setTod(getTOD()), 60_000);
    return () => clearInterval(id);
  }, []);

  return { tod, theme: THEMES[tod] };
}
