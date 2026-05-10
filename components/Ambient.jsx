"use client";
import { STARS, PARTICLES } from "../lib/constants";
import styles from "../styles/components.module.css";

export default function Ambient({ tod, sessionProgress, theme, active }) {
  if (!active) return null;
  const isNight = tod === "night";
  const isDusk  = tod === "dusk";
  const count   = Math.floor(sessionProgress * 12 + 2);

  return (
    <div className={styles.ambientLayer}>

      {isNight && STARS.map((s, i) => (
        <div key={`s${i}`} className={styles.star} style={{
          left: s.x, top: s.y,
          width: s.r*2, height: s.r*2,
          animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`,
          opacity: 0.25 + sessionProgress*0.5,
        }} />
      ))}

      {(isNight || isDusk) && sessionProgress > 0.4 &&
        PARTICLES.slice(0, 6).map(p => (
          <div key={`ff${p.id}`} className={styles.particle} style={{
            left: p.x*2.2, bottom: p.baseY, width: 4, height: 4,
            background: isDusk ? "#f8e060" : "#a0f8c0",
            "--tx": `${p.tx*0.6}px`,
            "--particle-opacity": 0.7,
            animation: `floatUp ${p.dur*1.4}s ${p.delay*1.1}s ease-in-out infinite`,
          }} />
        ))
      }

      {PARTICLES.filter((_, i) => i < count).map(p => (
        <div key={`p${p.id}`} className={styles.particle} style={{
          left: p.x, bottom: p.baseY, width: p.size, height: p.size,
          background: theme.particle,
          "--tx": `${p.tx}px`,
          "--particle-opacity": 0.55,
          animation: `floatUp ${p.dur}s ${p.delay}s ease-in-out infinite`,
        }} />
      ))}
    </div>
  );
}
