"use client";
import { sub, lerp } from "../utils/math";
import {
  PLANT_COLORS, LEAF_Y_POSITIONS, LEAF_PAIRS,
  CANOPY_CLUSTERS, SPORE_OFFSETS,
} from "../lib/constants";

const C            = PLANT_COLORS;
const STEM_BASE_Y  = 298;
const PETAL_ANGLES = [0, 72, 144, 216, 288];

function stemCol(pct) {
  return `hsl(${lerp(108,28,pct)},${lerp(44,32,pct)}%,${lerp(42,36,pct)}%)`;
}

function stages(p) {
  return {
    seedVis:  Math.max(0, 1 - p / 0.07),
    sproutP:  sub(p, 0.05, 0.18) * (1 - sub(p, 0.18, 0.28)),
    cotyP:    sub(p, 0.14, 0.32) * (1 - sub(p, 0.32, 0.46)),
    stemP:    sub(p, 0.20, 0.82),
    leaf1P:   sub(p, 0.26, 0.46),
    leaf2P:   sub(p, 0.35, 0.55),
    leaf3P:   sub(p, 0.44, 0.64),
    budP:     sub(p, 0.48, 0.62),
    petalP:   sub(p, 0.56, 0.76),
    flowerO:  1 - sub(p, 0.66, 0.82),
    trunkPct: sub(p, 0.62, 0.82),
    branch1P: sub(p, 0.68, 0.85),
    branch2P: sub(p, 0.73, 0.88),
    canopyP:  sub(p, 0.77, 0.95),
    ancientP: sub(p, 0.88, 1.00),
  };
}

export default function Plant({ p = 0, active = false, paused = false }) {
  const st       = stages(p);
  const stemTopY = lerp(STEM_BASE_Y, 68, st.stemP);
  const sc       = stemCol(st.trunkPct);
  const sw       = lerp(4, 10, st.trunkPct);

  const swayAnim = active
    ? paused ? "swayPaused 6s ease-in-out infinite" : "sway 4.4s ease-in-out infinite"
    : "none";

  return (
    <svg viewBox="0 0 240 340"
      style={{ width:"100%", height:"auto", overflow:"visible", display:"block" }}>

      {/* Soil */}
      <ellipse cx="120" cy="308" rx="56" ry="13" fill="#7a5a30" opacity="0.22" />
      <ellipse cx="120" cy="303" rx="46" ry="8"  fill="#8a6838" opacity="0.16" />

      {/* Seed */}
      {st.seedVis > 0.01 && (
        <g opacity={st.seedVis}>
          <ellipse cx="120" cy="294" rx="7.5" ry="4.5" fill="#c09868" />
          <path d="M118,292 C119,288 121,288 122,292"
            stroke="#7a9248" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6" />
        </g>
      )}

      {/* Sway group */}
      <g style={{ transformOrigin:"120px 300px", animation:swayAnim }}>

        {/* Sprout */}
        {st.sproutP > 0.01 && (
          <path
            d={`M120,298 C119,289 ${118+st.sproutP*3},${282-st.sproutP*8} ${120+st.sproutP*4},${274-st.sproutP*18}`}
            stroke="#5a9248" strokeWidth="3" fill="none" strokeLinecap="round"
            opacity={Math.min(1, st.sproutP * 4)}
          />
        )}

        {/* Cotyledons */}
        {st.cotyP > 0.01 && (() => {
          const y = 282 - st.cotyP * 10;
          return (
            <g opacity={st.cotyP}>
              <ellipse cx={109} cy={y} rx={st.cotyP*11} ry={st.cotyP*6.5}
                fill={C.midGreen} transform={`rotate(-36,109,${y})`} />
              <ellipse cx={131} cy={y} rx={st.cotyP*11} ry={st.cotyP*6.5}
                fill={C.midGreen} transform={`rotate(36,131,${y})`} />
            </g>
          );
        })()}

        {/* Main stem */}
        {st.stemP > 0.01 && (
          <path
            d={`M120,300 C119,${lerp(300,stemTopY+90,st.stemP*0.5)} 121,${lerp(300,stemTopY+32,st.stemP*0.8)} 120,${stemTopY}`}
            stroke={sc} strokeWidth={sw} fill="none" strokeLinecap="round"
            style={{ transition:"stroke .7s ease, stroke-width .7s ease" }}
          />
        )}

        {/* Leaf pairs */}
        {[st.leaf1P, st.leaf2P, st.leaf3P].map((lp, i) => {
          if (lp < 0.01) return null;
          const Y    = LEAF_Y_POSITIONS[i];
          const pair = LEAF_PAIRS[i];
          return (
            <g key={i} opacity={lp}>
              <path
                d={`M120,${Y} C${96-lp*4},${Y-lp*20} ${78-lp*4},${Y+lp*4} 86,${Y+lp*16} C102,${Y+lp*8} 118,${Y} 120,${Y}Z`}
                fill={pair.fillL}
                style={{ transform:`scaleX(${lp})`, transformOrigin:`120px ${Y}px`, transition:"transform .45s ease" }}
              />
              <path
                d={`M120,${Y} C${144+lp*4},${Y-lp*20} ${162+lp*4},${Y+lp*4} 154,${Y+lp*16} C138,${Y+lp*8} 122,${Y} 120,${Y}Z`}
                fill={pair.fillR}
                style={{ transform:`scaleX(${lp})`, transformOrigin:`120px ${Y}px`, transition:"transform .45s ease" }}
              />
              <path d={`M120,${Y} L${86+lp*10},${Y+lp*10}`} stroke={pair.fillL} strokeWidth="0.8" fill="none" opacity="0.4" />
              <path d={`M120,${Y} L${154-lp*10},${Y+lp*10}`} stroke={pair.fillR} strokeWidth="0.8" fill="none" opacity="0.4" />
            </g>
          );
        })}

        {/* Flower bud */}
        {st.budP > 0.01 && st.flowerO > 0.01 && (
          <g opacity={st.budP * st.flowerO}>
            <path
              d={`M114,${stemTopY+4} C111,${stemTopY-10} 112,${stemTopY-22} 120,${stemTopY-26} C128,${stemTopY-22} 129,${stemTopY-10} 126,${stemTopY+4}Z`}
              fill="#4a7c3f"
            />
            <ellipse cx="120" cy={stemTopY-16}
              rx={5.5*st.budP*(1-st.petalP*0.6)}
              ry={13*st.budP*(1-st.petalP*0.45)}
              fill={C.petalLight}
            />
          </g>
        )}

        {/* Petals */}
        {st.petalP > 0.01 && st.flowerO > 0.01 && (
          <g opacity={Math.min(1, st.petalP*1.2) * st.flowerO}>
            {PETAL_ANGLES.map((angle, i) => {
              const rad  = angle * Math.PI / 180;
              const R    = st.petalP * 22;
              const flY  = stemTopY - 20;
              const px   = 120 + Math.sin(rad) * R;
              const py   = flY  - Math.cos(rad) * R * 0.62;
              const fill = i%3===0 ? C.petalWide : i%3===1 ? C.petalMain : C.petalLight;
              return (
                <ellipse key={i} cx={px} cy={py}
                  rx={st.petalP*10} ry={st.petalP*15}
                  fill={fill}
                  transform={`rotate(${angle},${px},${py})`}
                  style={st.petalP > 0.9 && active && !paused
                    ? { animation:`breathe ${3.2+i*0.4}s ${i*0.18}s ease-in-out infinite` }
                    : {}}
                />
              );
            })}
            <circle cx="120" cy={stemTopY-20} r={5.5*st.petalP} fill={C.stamen} />
            {[[-7,-8],[7,-8],[0,-13]].map(([dx,dy],i) => (
              <circle key={i} cx={120+dx} cy={stemTopY-20+dy} r={3*st.petalP} fill={C.stamenDot} opacity="0.72" />
            ))}
            <ellipse cx="111" cy={stemTopY-30} rx={st.petalP*5} ry={st.petalP*9} fill="rgba(255,255,255,.28)" />
          </g>
        )}

        {/* Branch left */}
        {st.branch1P > 0.01 && (
          <g opacity={st.branch1P}>
            <path d="M119,194 C103,182 86,182 74,174"
              stroke={sc} strokeWidth={lerp(3,6,st.branch1P)} fill="none" strokeLinecap="round"
              style={{ transition:"stroke .5s ease" }} />
            {[0,1,2,3].map(i => (
              <ellipse key={i} cx={74-i*2} cy={168-i*9}
                rx={st.branch1P*(6.5+i*3)} ry={st.branch1P*(10.5+i*3.5)}
                fill={i%2===0 ? C.midGreen : C.darkGreen}
                opacity={st.branch1P*0.78}
                transform={`rotate(${-48+i*16},${74-i*2},${168-i*9})`} />
            ))}
          </g>
        )}

        {/* Branch right */}
        {st.branch2P > 0.01 && (
          <g opacity={st.branch2P}>
            <path d="M121,170 C137,158 154,157 166,149"
              stroke={sc} strokeWidth={lerp(2.5,5,st.branch2P)} fill="none" strokeLinecap="round"
              style={{ transition:"stroke .5s ease" }} />
            {[0,1,2,3].map(i => (
              <ellipse key={i} cx={166+i*2} cy={143-i*8}
                rx={st.branch2P*(6+i*2.5)} ry={st.branch2P*(9.5+i*3)}
                fill={i%2===0 ? C.darkGreen : C.midGreen}
                opacity={st.branch2P*0.72}
                transform={`rotate(${44-i*14},${166+i*2},${143-i*8})`} />
            ))}
          </g>
        )}

        {/* Canopy */}
        {st.canopyP > 0.01 && CANOPY_CLUSTERS.map(([dX,dY,r,fill],i) => (
          <circle key={i} cx={120+dX} cy={stemTopY+dY} r={r*st.canopyP}
            fill={fill} opacity={st.canopyP*(i<4?0.76:0.62)} />
        ))}
        {st.canopyP > 0.4 && (
          <circle cx="106" cy={stemTopY+16} r={st.canopyP*13} fill="rgba(200,255,160,.18)" />
        )}

        {/* Ancient glow */}
        {st.ancientP > 0.01 && (
          <g>
            {SPORE_OFFSETS.map(([dX,dY],i) => (
              <circle key={i} cx={120+dX} cy={stemTopY+dY}
                r={4.5+st.ancientP*3.5}
                fill={`hsl(${42+i*7},85%,${66+(i%3)*5}%)`}
                style={{
                  opacity: st.ancientP*(0.35+0.14*(i%3)),
                  animation:`sporeGlow ${1.2+i*0.28}s ${i*0.15}s ease-in-out infinite`,
                }}
              />
            ))}
            <ellipse cx="120" cy="308" rx={st.ancientP*60} ry={st.ancientP*14}
              fill="#f0d060" opacity={st.ancientP*0.14} />
            <path d="M106,306 C90,312 76,310 70,316"
              stroke="#f0d060" strokeWidth={st.ancientP*2} fill="none"
              opacity={st.ancientP*0.28} strokeLinecap="round" />
            <path d="M134,306 C150,312 164,310 170,316"
              stroke="#f0d060" strokeWidth={st.ancientP*2} fill="none"
              opacity={st.ancientP*0.28} strokeLinecap="round" />
          </g>
        )}

      </g>
    </svg>
  );
}
