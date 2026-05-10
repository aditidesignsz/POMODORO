export const TIME_ITEMS = Array.from({ length: 48 }, (_, i) => {
  const m = (i + 1) * 10;
  const h = Math.floor(m / 60);
  const r = m % 60;
  const label = h === 0 ? `${m} min` : r === 0 ? `${h} hr` : `${h}h ${r}m`;
  return { value: m, label };
});

export const WHEEL_ITEM_HEIGHT = 60;

export const STARS = Array.from({ length: 32 }, (_, i) => ({
  x:     8 + ((i * 137 + 19) % 620),
  y:     8 + ((i * 93  + 37) % 200),
  r:     0.6 + ((i * 29) % 10) * 0.09,
  delay: i * 0.36,
  dur:   1.5 + (i % 4) * 0.5,
}));

export const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  id:    i,
  x:     6 + i * 22,
  baseY: 155 + (i % 4) * 38,
  tx:    (i % 2 === 0 ? 1 : -1) * (8 + i * 6),
  dur:   2.5 + i * 0.45,
  delay: i * 0.65,
  size:  2 + (i % 3) * 1.5,
}));

export const CONFETTI_BITS = Array.from({ length: 18 }, (_, i) => ({
  id:    i,
  x:     20 + i * 26,
  cx:    (i % 2 === 0 ? 1 : -1) * (22 + i * 9),
  cr:    `${(i % 3 === 0 ? 1 : -1) * (280 + i * 40)}deg`,
  delay: i * 0.09,
  dur:   1.3 + i * 0.07,
  col:   ["#8ab4dc","#f0d88a","#a8d898","#e8b890","#c8a0d8"][i % 5],
  size:  5 + (i % 3) * 2,
}));

export const PLANT_COLORS = {
  darkGreen:  "#4a8838",
  midGreen:   "#5ea848",
  lightGreen: "#7ac058",
  petalMain:  "#8ab4dc",
  petalLight: "#aac8ec",
  petalWide:  "#c8dff4",
  stamen:     "#f0d870",
  stamenDot:  "#f8e898",
};

export const LEAF_Y_POSITIONS = [275, 252, 228];

export const LEAF_PAIRS = [
  { fillL: "#4a8838", fillR: "#5ea848" },
  { fillL: "#5ea848", fillR: "#4a8838" },
  { fillL: "#4a8838", fillR: "#7ac058" },
];

export const CANOPY_CLUSTERS = [
  [  0,   8, 46, "#5ea848"],
  [-24,  26, 32, "#4a8838"],
  [ 24,  24, 30, "#5ea848"],
  [  0, -12, 24, "#7ac058"],
  [-42,  34, 24, "#4a8838"],
  [ 42,  30, 22, "#5ea848"],
  [-12,   6, 14, "#7ac058"],
  [ 12,   8, 12, "#7ac058"],
];

export const SPORE_OFFSETS = [
  [  0, -14], [-26,  26], [ 26,  22],
  [-44, 118], [ 44, 112], [-10,  67],
  [ 10,  73], [-20,  94], [ 20,  89],
];
