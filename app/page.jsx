"use client";
import { useState, useCallback } from "react";
import { useTOD }   from "../hooks/useTOD";
import { useTimer } from "../hooks/useTimer";
import { loadGarden, saveGarden } from "../utils/math";
import { TIME_ITEMS } from "../lib/constants";

import SetupScreen  from "../components/screens/SetupScreen";
import FocusScreen  from "../components/screens/FocusScreen";
import DoneScreen   from "../components/screens/DoneScreen";
import GardenScreen from "../components/screens/GardenScreen";

const SCREENS = { SETUP:"setup", FOCUS:"focus", DONE:"done", GARDEN:"garden" };

export default function RootedApp() {
  const { tod, theme } = useTOD();

  const [screen,      setScreen]      = useState(SCREENS.SETUP);
  const [gardenName,  setGardenName]  = useState("");
  const [selected,    setSelected]    = useState(TIME_ITEMS[2]); // 30 min default
  const [plantName,   setPlantName]   = useState("");
  const [paused,      setPaused]      = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [garden,      setGarden]      = useState(loadGarden);

  const totalSecs = selected.value * 60;

  const onComplete = useCallback(() => {
    setTimerActive(false);
    setScreen(SCREENS.DONE);
  }, []);

  const { remaining, progress, reset, notifyPause, notifyResume } = useTimer({
    totalSecs, active:timerActive, paused, onComplete,
  });

  const handleStart = useCallback(() => {
    reset();
    setPaused(false);
    setPlantName("");
    setTimerActive(true);
    setScreen(SCREENS.FOCUS);
  }, [reset]);

  const handlePause = useCallback(() => {
    notifyPause();
    setPaused(true);
  }, [notifyPause]);

  const handleResume = useCallback(() => {
    notifyResume();
    setPaused(false);
  }, [notifyResume]);

  const handleAbandon = useCallback(() => {
    setTimerActive(false);
    setPaused(false);
    reset();
    setScreen(SCREENS.SETUP);
  }, [reset]);

  const handleSave = useCallback(() => {
    const plant = {
      id:   Date.now(),
      name: plantName.trim() || `${selected.label} session`,
      mins: selected.value,
      date: new Date().toLocaleDateString("en-US", { month:"short", day:"numeric" }),
      tod,
    };
    const updated = [plant, ...garden];
    setGarden(updated);
    saveGarden(updated);
    setTimerActive(false);
    setScreen(SCREENS.GARDEN);
    setPlantName("");
  }, [plantName, selected, tod, garden]);

  const handleClearGarden = useCallback(() => {
    setGarden([]);
    saveGarden([]);
  }, []);

  const shared = { theme, tod };

  if (screen === SCREENS.SETUP) return (
    <SetupScreen
      {...shared}
      gardenName={gardenName}  setGardenName={setGardenName}
      selected={selected}      setSelected={setSelected}
      onStart={handleStart}
      gardenCount={garden.length}
      onViewGarden={() => setScreen(SCREENS.GARDEN)}
    />
  );

  if (screen === SCREENS.FOCUS) return (
    <FocusScreen
      {...shared}
      gardenName={gardenName} selected={selected}
      remaining={remaining}   progress={progress}
      paused={paused}
      onPause={handlePause} onResume={handleResume} onAbandon={handleAbandon}
    />
  );

  if (screen === SCREENS.DONE) return (
    <DoneScreen
      {...shared}
      selected={selected}
      plantName={plantName}  setPlantName={setPlantName}
      onSave={handleSave}    onAgain={() => setScreen(SCREENS.SETUP)}
    />
  );

  if (screen === SCREENS.GARDEN) return (
    <GardenScreen
      {...shared}
      gardenName={gardenName} garden={garden}
      onGrow={() => setScreen(SCREENS.SETUP)}
      onClearGarden={handleClearGarden}
    />
  );

  return null;
}
