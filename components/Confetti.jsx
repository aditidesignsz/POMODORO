"use client";
import { CONFETTI_BITS } from "../lib/constants";
import styles from "../styles/components.module.css";

export default function Confetti() {
  return (
    <div className={styles.confettiLayer}>
      {CONFETTI_BITS.map(b => (
        <div key={b.id} className={styles.confettiBit} style={{
          left: b.x, width: b.size, height: b.size, background: b.col,
          "--cx": `${b.cx}px`, "--cr": b.cr,
          animation: `confettiBurst ${b.dur}s ${b.delay}s ease-out forwards`,
        }} />
      ))}
    </div>
  );
}
