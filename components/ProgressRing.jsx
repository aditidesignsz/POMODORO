"use client";
import styles from "../styles/components.module.css";

export default function ProgressRing({ progress = 0, theme, size = 280 }) {
  const r = (size - 10) / 2;
  const C = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} className={styles.ringContainer}>
      <circle cx={size/2} cy={size/2} r={r}
        fill="none" stroke="rgba(0,0,0,.04)" strokeWidth="1.6" />
      <circle cx={size/2} cy={size/2} r={r}
        fill="none" stroke={theme.ring} strokeWidth="2" strokeLinecap="round"
        strokeDasharray={C} strokeDashoffset={C*(1-progress)}
        style={{
          transition: "stroke-dashoffset .55s ease",
          animation:  "ringPulse 3.2s ease-in-out infinite",
        }}
      />
    </svg>
  );
}
