"use client";
import Plant    from "../Plant";
import Confetti from "../Confetti";
import Ambient  from "../Ambient";
import styles from "../../styles/components.module.css";

export default function DoneScreen({
  theme, tod,
  selected,
  plantName, setPlantName,
  onSave, onAgain,
}) {
  return (
    <div className={`${styles.screenRoot} screen-enter-slow`} style={{ background:theme.bg }}>
      <Confetti />
      <Ambient tod={tod} sessionProgress={1} theme={theme} active={true} />

      <div className={styles.screenInner}
        style={{ maxWidth:360, padding:"0 30px", textAlign:"center" }}>

        <div className={styles.donePlantWrap}>
          <div className={styles.donePlantInner}>
            <Plant p={1} active={false} paused={false} />
          </div>
        </div>

        <h2 className={styles.doneTitle}    style={{ color:theme.text }}>beautifully done</h2>
        <p  className={styles.doneSubtitle} style={{ color:theme.muted }}>
          {selected.label} of deep focus
        </p>

        <div className={styles.fieldGroup}>
          <label className={styles.label} style={{ color:theme.muted }}>name this plant</label>
          <input
            className={`${styles.input} ${styles.inputCentered}`}
            style={{ background:"rgba(255,255,255,.14)", border:`0.5px solid ${theme.border}`, color:theme.text }}
            value={plantName}
            onChange={e => setPlantName(e.target.value)}
            placeholder="Morning Light, Quiet Hours…"
          />
        </div>

        <button className={styles.btnPrimary}
          style={{ background:theme.text, color:theme.btnBg }} onClick={onSave}>
          Plant in Garden
        </button>
        <button className={styles.btnGhost} style={{ color:theme.muted }} onClick={onAgain}>
          another session
        </button>
      </div>
    </div>
  );
}
