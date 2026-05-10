"use client";
import Plant     from "../Plant";
import SpinWheel from "../SpinWheel";
import Ambient   from "../Ambient";
import { TIME_ITEMS } from "../../lib/constants";
import styles from "../../styles/components.module.css";

export default function SetupScreen({
  theme, tod,
  gardenName, setGardenName,
  selected, setSelected,
  onStart, gardenCount, onViewGarden,
}) {
  return (
    <div className={`${styles.screenRoot} screen-enter`} style={{ background:theme.bg }}>
      <Ambient tod={tod} sessionProgress={0.2} theme={theme} active={true} />

      <div className={styles.screenInner} style={{ maxWidth:380, padding:"0 30px" }}>

        <div style={{ textAlign:"center", marginBottom:40 }}>
          <h1 className={styles.brandTitle} style={{ color:theme.text }}>Rooted</h1>
          <p  className={styles.brandSub}   style={{ color:theme.muted }}>
            a quiet place where focus grows
          </p>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label} style={{ color:theme.muted }}>Garden name</label>
          <input
            className={styles.input}
            style={{ background:"rgba(255,255,255,.14)", border:`0.5px solid ${theme.border}`, color:theme.text }}
            value={gardenName}
            onChange={e => setGardenName(e.target.value)}
            placeholder="My Sanctuary"
          />
        </div>

        <div className={styles.fieldGroup} style={{ marginBottom:28 }}>
          <label className={styles.label} style={{ color:theme.muted }}>
            Session length — scroll or drag
          </label>
          <SpinWheel items={TIME_ITEMS} selected={selected} onChange={setSelected} theme={theme} />
        </div>

        <div className={styles.plantPreview}>
          <div className={styles.plantPreviewInner}>
            <Plant p={0.34} active={false} paused={false} />
          </div>
        </div>

        <button className={styles.btnPrimary}
          style={{ background:theme.text, color:theme.btnBg }} onClick={onStart}>
          Begin Growing
        </button>

        {gardenCount > 0 && (
          <button className={styles.btnGhost} style={{ color:theme.muted }} onClick={onViewGarden}>
            {gardenName || "Garden"} · {gardenCount} plant{gardenCount !== 1 ? "s" : ""} →
          </button>
        )}
      </div>
    </div>
  );
}
