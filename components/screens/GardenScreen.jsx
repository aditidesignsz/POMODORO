"use client";
import Plant   from "../Plant";
import Ambient from "../Ambient";
import styles from "../../styles/components.module.css";

export default function GardenScreen({
  theme, tod,
  gardenName, garden,
  onGrow, onClearGarden,
}) {
  const totalHours = (garden.reduce((a,g) => a+g.mins, 0) / 60).toFixed(1);
  const uniqueDays = new Set(garden.map(g => g.date)).size;
  const stats = [
    { label:"Sessions", value:garden.length },
    { label:"Hours",    value:totalHours    },
    { label:"Days",     value:uniqueDays    },
  ];

  return (
    <div className={`${styles.screenRootTop} screen-enter`} style={{ background:theme.bg }}>
      <Ambient tod={tod} sessionProgress={0.6} theme={theme} active={true} />

      <div className={styles.screenInner}
        style={{ maxWidth:520, padding:"0 22px 60px", margin:"0 auto" }}>

        <div className={styles.gardenHeader}>
          <div>
            <p className={styles.gardenSubLabel} style={{ color:theme.muted }}>your garden</p>
            <h1 className={styles.gardenTitle}   style={{ color:theme.text }}>
              {gardenName || "My Sanctuary"}
            </h1>
          </div>
          <button className={styles.btnIcon}
            style={{ background:theme.text, color:theme.btnBg }} onClick={onGrow}>
            + Grow
          </button>
        </div>

        {garden.length > 0 && (
          <div className={styles.statsRow}>
            {stats.map(({label,value},i) => (
              <div key={i} className={styles.statCard}
                style={{ background:"rgba(255,255,255,.12)", border:`0.5px solid ${theme.border}` }}>
                <p className={styles.statValue} style={{ color:theme.text }}>{value}</p>
                <p className={styles.statLabel} style={{ color:theme.muted }}>{label}</p>
              </div>
            ))}
          </div>
        )}

        {garden.length === 0 ? (
          <div className={styles.gardenEmpty}>
            <p className={styles.gardenEmptyTitle} style={{ color:theme.muted }}>your garden awaits</p>
            <p className={styles.gardenEmptyBody}  style={{ color:theme.muted }}>
              complete a session to plant something beautiful
            </p>
          </div>
        ) : (
          <div className={styles.plantGrid}>
            {garden.map(pl => (
              <div key={pl.id} className={styles.plantCard}
                style={{ background:"rgba(255,255,255,.12)", border:`0.5px solid ${theme.border}` }}>
                <div className={styles.plantCardThumb}>
                  <div className={styles.plantCardThumbInner}>
                    <Plant p={1} active={false} paused={false} />
                  </div>
                </div>
                <p className={styles.plantCardName} style={{ color:theme.text }}>{pl.name}</p>
                <p className={styles.plantCardMeta} style={{ color:theme.muted }}>
                  {pl.date} · {pl.mins}m
                </p>
              </div>
            ))}
          </div>
        )}

        {garden.length > 0 && (
          <button className={`${styles.btnGhost} ${styles.btnGhostSmall}`}
            style={{ color:theme.muted }} onClick={onClearGarden}>
            clear garden
          </button>
        )}
      </div>
    </div>
  );
}
