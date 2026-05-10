"use client";
import Plant        from "../Plant";
import ProgressRing from "../ProgressRing";
import Ambient      from "../Ambient";
import { fmtTime }  from "../../utils/math";
import styles from "../../styles/components.module.css";

export default function FocusScreen({
  theme, tod,
  gardenName, selected,
  remaining, progress,
  paused, onPause, onResume, onAbandon,
}) {
  const [mm, ss] = fmtTime(remaining);

  return (
    <div className={styles.screenRoot} style={{ background:theme.bg }}>
      <Ambient tod={tod} sessionProgress={progress} theme={theme} active={!paused} />

      <p className={styles.focusTopLabel} style={{ color:theme.muted }}>
        {gardenName || "Rooted"} · {selected.label}
      </p>

      <div className={styles.focusColumn}>

        <div className={styles.ringPlantWrap}>
          <ProgressRing progress={progress} theme={theme} size={280} />
          <div className={styles.plantInRing}>
            <div className={styles.plantInRingInner}>
              <Plant p={progress} active={true} paused={paused} />
            </div>
          </div>
        </div>

        <div style={{ textAlign:"center" }}>
          <div className={styles.timerDisplay} style={{
            color:     paused ? theme.muted : theme.text,
            animation: paused ? "shimmer 2s ease-in-out infinite" : "none",
          }}>
            {mm}<span className={styles.timerColon}>:</span>{ss}
          </div>
          {paused && (
            <p className={styles.timerPausedLabel} style={{ color:theme.muted }}>
              paused — breathe
            </p>
          )}
        </div>

        <div className={styles.progressBar} style={{ background:theme.border }}>
          <div className={styles.progressBarFill}
            style={{ width:`${progress*100}%`, background:theme.ring }} />
        </div>

        <div className={styles.focusControls}>
          <button className={styles.btnControl}
            style={{
              background: paused ? theme.text : "rgba(255,255,255,.18)",
              color:      paused ? theme.btnBg : theme.text,
              border:     `0.5px solid ${theme.border}`,
            }}
            onClick={paused ? onResume : onPause}>
            {paused ? "Resume" : "Pause"}
          </button>
          <button className={styles.btnAbandon}
            style={{ color:theme.muted, border:`0.5px solid ${theme.border}` }}
            onClick={onAbandon}>
            Abandon
          </button>
        </div>
      </div>
    </div>
  );
}
