"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { clamp } from "../utils/math";
import { WHEEL_ITEM_HEIGHT } from "../lib/constants";
import styles from "../styles/components.module.css";

const VISIBLE_H = 5 * WHEEL_ITEM_HEIGHT;

export default function SpinWheel({ items, selected, onChange, theme }) {
  const initIdx = Math.max(0, items.findIndex(i => i.value === selected.value));
  const [offset, setOffset] = useState(initIdx * WHEEL_ITEM_HEIGHT);

  const isDragging   = useRef(false);
  const dragStart    = useRef({ y: 0, offset: 0 });
  const containerRef = useRef(null);
  const maxOffset    = (items.length - 1) * WHEEL_ITEM_HEIGHT;

  const snapTo = useCallback((raw) => {
    const idx     = clamp(Math.round(raw / WHEEL_ITEM_HEIGHT), 0, items.length - 1);
    const snapped = idx * WHEEL_ITEM_HEIGHT;
    setOffset(snapped);
    onChange(items[idx]);
    return snapped;
  }, [items, onChange]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = (e) => {
      e.preventDefault();
      setOffset(prev => snapTo(clamp(prev + Math.sign(e.deltaY) * WHEEL_ITEM_HEIGHT, 0, maxOffset)));
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, [snapTo, maxOffset]);

  const onMouseDown = useCallback((e) => {
    isDragging.current = true;
    dragStart.current  = { y: e.clientY, offset };
  }, [offset]);

  useEffect(() => {
    const onMove = (e) => {
      if (!isDragging.current) return;
      setOffset(clamp(dragStart.current.offset + (dragStart.current.y - e.clientY), 0, maxOffset));
    };
    const onUp = () => {
      if (!isDragging.current) return;
      isDragging.current = false;
      setOffset(prev => snapTo(prev));
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup",   onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup",   onUp);
    };
  }, [snapTo, maxOffset]);

  const onTouchStart = useCallback((e) => {
    dragStart.current = { y: e.touches[0].clientY, offset };
  }, [offset]);

  const onTouchMove = useCallback((e) => {
    setOffset(clamp(dragStart.current.offset + (dragStart.current.y - e.touches[0].clientY), 0, maxOffset));
  }, [maxOffset]);

  const onTouchEnd = useCallback(() => {
    setOffset(prev => snapTo(prev));
  }, [snapTo]);

  const centeredIdx = Math.round(offset / WHEEL_ITEM_HEIGHT);

  return (
    <div
      ref={containerRef}
      className={styles.wheelTrack}
      style={{ height: VISIBLE_H }}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div className={styles.wheelSelectionBorder}
        style={{ border:`0.5px solid ${theme.border}` }} />

      <div style={{
        transform: `translateY(${VISIBLE_H/2 - WHEEL_ITEM_HEIGHT/2 - offset}px)`,
        transition: isDragging.current ? "none" : "transform .3s cubic-bezier(.25,.46,.45,.94)",
        willChange: "transform",
      }}>
        {items.map((item, i) => {
          const dist = Math.abs(i - centeredIdx);
          return (
            <div key={item.value} className={styles.wheelItem} style={{
              fontSize:      dist===0 ? 40 : dist===1 ? 26 : 17,
              color:         theme.text,
              opacity:       dist===0 ? 1 : dist===1 ? 0.4 : dist===2 ? 0.15 : 0.04,
              transform:     `scale(${dist===0 ? 1 : dist===1 ? 0.88 : 0.74})`,
              letterSpacing: dist===0 ? "3px" : "1px",
            }}>
              {item.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
