import type { CSSProperties, ReactNode } from "react";

// Battenberg-style lace doily drawn in SVG. Every thread is a stroke with
// pathLength=1, so CSS can "draw" it in (see .lace rules in globals.css).

const W = 800;
const H = 520;
const CX = W / 2;
const CY = H / 2;
const E = 46; // scallop baseline inset
const CELL = 30; // cut-work square size
const PANEL = E + 18; // where the corner cut-work starts
const THREAD = "#f8f5ef";
const HOLE = "#191613";

type Delay = { delay: number; dur?: number };

const timing = ({ delay, dur }: Delay) =>
  ({ "--delay": `${delay}s`, ...(dur ? { "--dur": `${dur}s` } : {}) }) as CSSProperties;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** One drawn thread: stroked, animates from nothing to complete. */
function Thread({ children, delay, dur }: Delay & { children: ReactNode }) {
  return (
    <g className="d" style={timing({ delay, dur })} fill="none" stroke={THREAD} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </g>
  );
}

/** A filled part that fades in once its outline is drawn. */
function Fill({ children, delay }: Delay & { children: ReactNode }) {
  return (
    <g className="f" style={timing({ delay })}>
      {children}
    </g>
  );
}

// ---------- scalloped edge ----------
const SCALLOP_STEP = 30;
const along = (from: number, to: number) => {
  const n = Math.round((to - from) / SCALLOP_STEP);
  return range(n + 1).map((i) => from + ((to - from) * i) / n);
};
const scallops = [
  ...along(E, W - E).map((x) => ({ x, y: E, rot: 0 })),
  ...along(E, W - E).map((x) => ({ x, y: H - E, rot: 180 })),
  ...along(E + SCALLOP_STEP, H - E - SCALLOP_STEP).map((y) => ({ x: E, y, rot: -90 })),
  ...along(E + SCALLOP_STEP, H - E - SCALLOP_STEP).map((y) => ({ x: W - E, y, rot: 90 })),
];

// ---------- corner cut-work (an L of squares in each corner) ----------
const cutworkCells = range(4).flatMap((i) => range(4).filter((j) => i + j <= 3).map((j) => ({ i, j })));
const corners = [
  { x: PANEL, y: PANEL, sx: 1, sy: 1 },
  { x: W - PANEL, y: PANEL, sx: -1, sy: 1 },
  { x: PANEL, y: H - PANEL, sx: 1, sy: -1 },
  { x: W - PANEL, y: H - PANEL, sx: -1, sy: -1 },
];

// ---------- scroll motifs along the edges ----------
const SCROLL = "M0 0 C8 -15 29 -15 33 -2 C36 9 25 14 20 7 C16 2 21 -3 25 1";
const SCROLL_W = 40;
const topScrollXs = (() => {
  const start = PANEL + CELL * 4 + 10;
  const n = Math.floor((W - start * 2) / SCROLL_W);
  const offset = (W - n * SCROLL_W) / 2;
  return range(n).map((i) => offset + i * SCROLL_W);
})();
const sideScrollYs = [H / 2 - 44, H / 2, H / 2 + 44];

// ---------- rings around the oval ----------
const OVAL = { rx: 248, ry: 150 };
function ellipsePoints(rx: number, ry: number, count: number, offset = 0) {
  return range(count).map((i) => {
    const t = ((i + offset) / count) * Math.PI * 2;
    const angle = (Math.atan2(Math.sin(t) / ry, Math.cos(t) / rx) * 180) / Math.PI;
    return { x: CX + rx * Math.cos(t), y: CY + ry * Math.sin(t), angle };
  });
}

export default function Doily() {
  return (
    <svg className="lace" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Lace doily">
      <defs>
        {/* fine net between the motifs */}
        <pattern id="net" width="9" height="9" patternUnits="userSpaceOnUse">
          <path d="M0 4.5 L4.5 0 L9 4.5 L4.5 9Z" fill="none" stroke={THREAD} strokeWidth="0.75" />
        </pattern>
        {/* point d'esprit dots around the oval */}
        <pattern id="esprit" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.25" fill={THREAD} />
          <path d="M0 0 L7 7 M7 0 L0 7" stroke={THREAD} strokeWidth="0.35" />
        </pattern>
        <clipPath id="body">
          <rect x={E} y={E} width={W - E * 2} height={H - E * 2} />
        </clipPath>
      </defs>

      {/* 1. net ground */}
      <Fill delay={0.3}>
        <rect width={W} height={H} fill="url(#net)" clipPath="url(#body)" opacity="0.85" />
      </Fill>

      {/* 2. scalloped edge with picots */}
      <Thread delay={0} dur={2.2}>
        {scallops.map((s, i) => (
          <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.rot})`}>
            <path pathLength={1} strokeWidth="2.6" d="M-15 0 A16 16 0 0 1 15 0" />
            <path pathLength={1} strokeWidth="1.1" d="M-9 0 A10 10 0 0 1 9 0" />
            <path pathLength={1} strokeWidth="1" d="M0 -3 L0 -15 M-6 -2 L-10 -12 M6 -2 L10 -12" />
            <circle pathLength={1} cx="0" cy="-19.5" r="3" strokeWidth="1.2" />
          </g>
        ))}
      </Thread>

      {/* 3. double "tape" border */}
      <Thread delay={0.2} dur={2.4}>
        <rect pathLength={1} x={E + 8} y={E + 8} width={W - (E + 8) * 2} height={H - (E + 8) * 2} strokeWidth="3.2" />
        <rect pathLength={1} x={E + 13} y={E + 13} width={W - (E + 13) * 2} height={H - (E + 13) * 2} strokeWidth="1.1" />
      </Thread>

      {/* 4. corner cut-work squares */}
      {corners.map((c, ci) => (
        <g key={ci} transform={`translate(${c.x} ${c.y}) scale(${c.sx} ${c.sy})`}>
          {cutworkCells.map(({ i, j }) => {
            const x = i * CELL;
            const y = j * CELL;
            const m = CELL / 2;
            const delay = 0.5 + (i + j) * 0.18 + ci * 0.05;
            return (
              <g key={`${i}-${j}`}>
                <Fill delay={delay}>
                  <rect x={x} y={y} width={CELL} height={CELL} fill={HOLE} />
                </Fill>
                <Thread delay={delay} dur={1.4}>
                  <rect pathLength={1} x={x + 1} y={y + 1} width={CELL - 2} height={CELL - 2} strokeWidth="2.6" />
                  <path pathLength={1} strokeWidth="1.1" d={`M${x + 2} ${y + 2} L${x + CELL - 2} ${y + CELL - 2} M${x + CELL - 2} ${y + 2} L${x + 2} ${y + CELL - 2}`} />
                  <path pathLength={1} strokeWidth="1.1" d={`M${x + m} ${y + 4} L${x + CELL - 4} ${y + m} L${x + m} ${y + CELL - 4} L${x + 4} ${y + m}Z`} />
                  <circle pathLength={1} cx={x + m} cy={y + m} r="3.6" strokeWidth="1.6" />
                </Thread>
              </g>
            );
          })}
          {/* rosette tucked into the very corner */}
          <Thread delay={0.4} dur={1.8}>
            <circle pathLength={1} cx={-6} cy={-6} r="13" strokeWidth="2" />
            {range(8).map((p) => (
              <ellipse key={p} pathLength={1} cx={-6} cy={-16} rx="3" ry="6" strokeWidth="1" transform={`rotate(${p * 45} -6 -6)`} />
            ))}
          </Thread>
        </g>
      ))}

      {/* 5. running scrolls along the edges */}
      <Thread delay={0.9} dur={2}>
        {topScrollXs.map((x, i) => (
          <g key={`t${i}`}>
            <path pathLength={1} strokeWidth="2" d={SCROLL} transform={`translate(${x} ${E + 30}) scale(1 ${i % 2 ? -1 : 1})`} />
            <path pathLength={1} strokeWidth="2" d={SCROLL} transform={`translate(${x} ${H - E - 30}) scale(1 ${i % 2 ? 1 : -1})`} />
          </g>
        ))}
        {sideScrollYs.map((y, i) => (
          <g key={`s${i}`}>
            <path pathLength={1} strokeWidth="2" d={SCROLL} transform={`translate(${E + 30} ${y - 18}) rotate(90) scale(1 ${i % 2 ? -1 : 1})`} />
            <path pathLength={1} strokeWidth="2" d={SCROLL} transform={`translate(${W - E - 30} ${y - 18}) rotate(90) scale(1 ${i % 2 ? 1 : -1})`} />
          </g>
        ))}
      </Thread>

      {/* 6. point d'esprit ring + petals around the oval */}
      <Fill delay={1}>
        <ellipse cx={CX} cy={CY} rx={OVAL.rx + 44} ry={OVAL.ry + 30} fill={HOLE} />
        <ellipse cx={CX} cy={CY} rx={OVAL.rx + 44} ry={OVAL.ry + 30} fill="url(#esprit)" />
      </Fill>
      <Thread delay={1.1} dur={1.8}>
        <ellipse pathLength={1} cx={CX} cy={CY} rx={OVAL.rx + 44} ry={OVAL.ry + 30} strokeWidth="2.2" />
        {ellipsePoints(OVAL.rx + 44, OVAL.ry + 30, 64).map((p, i) => (
          <path key={i} pathLength={1} strokeWidth="1.1" d="M0 0 A4 4 0 0 1 8 0" transform={`translate(${p.x} ${p.y}) rotate(${p.angle + 90}) translate(-4 0)`} />
        ))}
      </Thread>
      <Thread delay={1.4} dur={1.6}>
        {ellipsePoints(OVAL.rx + 24, OVAL.ry + 16, 52, 0.5).map((p, i) => (
          <ellipse key={i} pathLength={1} rx="6.5" ry="2.8" strokeWidth="1.3" transform={`translate(${p.x} ${p.y}) rotate(${p.angle})`} />
        ))}
      </Thread>

      {/* 7. oval tape band and centre */}
      <Fill delay={1.7}>
        <ellipse cx={CX} cy={CY} rx={OVAL.rx + 10} ry={OVAL.ry + 10} fill={THREAD} />
        <ellipse cx={CX} cy={CY} rx={OVAL.rx} ry={OVAL.ry} fill="#f2ede4" />
      </Fill>
      <ellipse className="eyelets" cx={CX} cy={CY} rx={OVAL.rx + 5} ry={OVAL.ry + 5} fill="none" stroke={HOLE} strokeWidth="2.6" strokeLinecap="round" strokeDasharray="0 8" />
      <Thread delay={1.9} dur={1.6}>
        <ellipse pathLength={1} cx={CX} cy={CY} rx={OVAL.rx - 10} ry={OVAL.ry - 10} stroke="#bdb2a0" strokeWidth="0.8" />
      </Thread>
    </svg>
  );
}
