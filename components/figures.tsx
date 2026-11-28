import type { ReactNode } from "react";

/* ---------------------------------------------------------------------------
 * A tiny 2:1 isometric engine. Figures are built from model-space coordinates
 * instead of hand-written path data, so each one is a few boxes and planes
 * rather than 200 magic numbers.
 * ponytail: no camera, no z-sorting — each figure lists its parts back-to-front.
 * ------------------------------------------------------------------------- */

type P3 = [x: number, y: number, z: number];

const SCALE = 3;
const AX = 2 * SCALE; // +x : right and down
const AY = 1 * SCALE;
const AZ = 2.2 * SCALE; // +z : up

const project = ([x, y, z]: P3): [number, number] => [
  (x - y) * AX,
  (x + y) * AY - z * AZ,
];

const path = (pts: P3[], close = true) =>
  pts
    .map((p, i) => {
      const [sx, sy] = project(p);
      return (i ? "L" : "M") + sx.toFixed(2) + " " + sy.toFixed(2);
    })
    .join("") + (close ? "Z" : "");

const line = (pts: P3[]) => path(pts, false);

const rect = (x: number, y: number, z: number, w: number, d: number): P3[] => [
  [x, y, z],
  [x + w, y, z],
  [x + w, y + d, z],
  [x, y + d, z],
];

/** A slab: top face plus the two faces that point at the viewer. */
function Box({
  x = 0,
  y = 0,
  z = 0,
  w,
  d,
  h,
  face = "sil",
}: {
  x?: number;
  y?: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  face?: string;
}) {
  const left: P3[] = [
    [x, y + d, z + h],
    [x + w, y + d, z + h],
    [x + w, y + d, z],
    [x, y + d, z],
  ];
  const right: P3[] = [
    [x + w, y, z + h],
    [x + w, y + d, z + h],
    [x + w, y + d, z],
    [x + w, y, z],
  ];
  return (
    <g>
      {h > 0 ? <path className={face} d={path(left)} /> : null}
      {h > 0 ? <path className={face} d={path(right)} /> : null}
      <path className={face} d={path(rect(x, y, z + h, w, d))} />
    </g>
  );
}

/** Dashed riser showing how far a layer floats above the one below. */
function Riser({
  x,
  y,
  from,
  to,
}: {
  x: number;
  y: number;
  from: number;
  to: number;
}) {
  return (
    <path
      className="dash"
      d={line([
        [x, y, from],
        [x, y, to],
      ])}
    />
  );
}

function Dot({ at, r = 2.2 }: { at: P3; r?: number }) {
  const [cx, cy] = project(at);
  return <ellipse className="dot" cx={cx} cy={cy} rx={r} ry={r * 0.5} />;
}

function Frame({
  children,
  box,
  className = "",
}: {
  children: ReactNode;
  box: string;
  className?: string;
}) {
  return (
    <svg
      viewBox={box}
      aria-hidden="true"
      className={"hl hl-draw w-full h-auto " + className}
    >
      {children}
    </svg>
  );
}

/* --- figures ------------------------------------------------------------ */

/** Exploded interface layers. The hero. */
export function FigureLayers({ className }: { className?: string }) {
  const W = 24;
  const D = 17;
  const levels = [0, 9, 18, 27];
  return (
    <Frame className={className} box="-114 -200 270 335">
      {levels.map((z, i) => (
        <g key={z}>
          {i < levels.length - 1 ? (
            <>
              <Riser x={2} y={2} from={z + 1.4} to={levels[i + 1]} />
              <Riser x={W - 2} y={D - 2} from={z + 1.4} to={levels[i + 1]} />
            </>
          ) : null}
          <Box x={0} y={0} z={z} w={W} d={D} h={1.4} />
          {i === 0 ? (
            <path
              className="nf lo"
              d={
                line([
                  [2, 2, z + 1.4],
                  [W - 2, 2, z + 1.4],
                ]) +
                line([
                  [2, 6, z + 1.4],
                  [W - 2, 6, z + 1.4],
                ]) +
                line([
                  [2, 10, z + 1.4],
                  [W - 2, 10, z + 1.4],
                ]) +
                line([
                  [2, 14, z + 1.4],
                  [W - 2, 14, z + 1.4],
                ])
              }
            />
          ) : null}
          {i === 1 ? (
            <path
              className="nf lo"
              d={
                path(rect(3, 3, z + 1.4, 9, 11)) +
                path(rect(14, 3, z + 1.4, 7, 5))
              }
            />
          ) : null}
          {i === 2 ? (
            <path
              className="nf lo"
              d={
                path(rect(3, 3, z + 1.4, W - 6, 3)) +
                line([
                  [3, 9, z + 1.4],
                  [W - 3, 9, z + 1.4],
                ]) +
                line([
                  [3, 12, z + 1.4],
                  [W - 8, 12, z + 1.4],
                ])
              }
            />
          ) : null}
          {i === 3 ? (
            <>
              <path className="nf hi" d={path(rect(3, 3, z + 1.4, 8, 4))} />
              <Dot at={[18, 6, z + 1.4]} />
              <Dot at={[18, 11, z + 1.4]} />
            </>
          ) : null}
        </g>
      ))}
    </Frame>
  );
}

/** A workstation: desk slab, screen, keyboard. */
export function FigureDesk({ className }: { className?: string }) {
  const z = 4;
  return (
    <Frame className={className} box="-120 -106 288 250">
      <path
        className="nf lo"
        d={
          line([
            [1, 1, 0],
            [1, 1, z],
          ]) +
          line([
            [27, 1, 0],
            [27, 1, z],
          ]) +
          line([
            [27, 17, 0],
            [27, 17, z],
          ]) +
          line([
            [1, 17, 0],
            [1, 17, z],
          ])
        }
      />
      <Box x={0} y={0} z={z} w={28} d={18} h={1} />
      <path
        className="sil"
        d={path([
          [4, 2, z + 1],
          [22, 2, z + 1],
          [22, 2, z + 13],
          [4, 2, z + 13],
        ])}
      />
      <path
        className="nf lo"
        d={
          line([
            [6, 2, z + 11],
            [20, 2, z + 11],
          ]) +
          line([
            [6, 2, z + 9],
            [16, 2, z + 9],
          ]) +
          line([
            [6, 2, z + 7],
            [18, 2, z + 7],
          ]) +
          line([
            [6, 2, z + 5],
            [13, 2, z + 5],
          ])
        }
      />
      <Box x={6} y={9} z={z + 1} w={14} d={5} h={0.7} />
      <path
        className="nf lo"
        d={
          line([
            [6, 10.2, z + 1.7],
            [20, 10.2, z + 1.7],
          ]) +
          line([
            [6, 11.4, z + 1.7],
            [20, 11.4, z + 1.7],
          ]) +
          line([
            [6, 12.6, z + 1.7],
            [20, 12.6, z + 1.7],
          ])
        }
      />
      <Box x={22} y={9} z={z + 1} w={4} d={5} h={0.6} />
      <Dot at={[24, 11.5, z + 1.6]} />
    </Frame>
  );
}

/** A field of tiles at varying heights — a project index, basically. */
export function FigureField({ className }: { className?: string }) {
  const cols = 5;
  const rows = 4;
  const heights = [1, 3, 1, 5, 2, 4, 1, 2, 6, 1, 2, 1, 3, 1, 4, 2, 1, 5, 1, 3];
  const tiles = [];
  for (let gy = rows - 1; gy >= 0; gy--) {
    for (let gx = 0; gx < cols; gx++) {
      tiles.push(
        <Box
          key={gx + "-" + gy}
          x={gx * 5}
          y={gy * 5}
          w={4}
          d={4}
          h={heights[gy * cols + gx]}
        />,
      );
    }
  }
  return (
    <Frame className={className} box="-138 -24 294 165">
      <path
        className="dash"
        d={path(rect(-2, -2, 0, cols * 5 + 1, rows * 5 + 1))}
      />
      {tiles}
    </Frame>
  );
}

/** Overlapping artboards with alignment guides. */
export function FigureBoards({ className }: { className?: string }) {
  return (
    <Frame className={className} box="-156 -84 360 246">
      <path className="dash" d={path(rect(-3, -3, 0, 32, 24))} />
      <Box x={0} y={10} z={0} w={18} d={12} h={0.8} />
      <Riser x={10} y={12} from={0.8} to={5} />
      <Box x={8} y={4} z={5} w={16} d={12} h={0.8} />
      <Riser x={10} y={6} from={5.8} to={11} />
      <Box x={2} y={0} z={11} w={20} d={10} h={0.8} />
      <path
        className="nf lo"
        d={
          path(rect(4, 1.5, 11.8, 7, 7)) +
          line([
            [12.5, 1.5, 11.8],
            [20, 1.5, 11.8],
          ]) +
          line([
            [12.5, 4, 11.8],
            [20, 4, 11.8],
          ]) +
          line([
            [12.5, 6.5, 11.8],
            [17, 6.5, 11.8],
          ])
        }
      />
      <Dot at={[2, 0, 11.8]} />
      <Dot at={[22, 0, 11.8]} />
      <Dot at={[2, 10, 11.8]} />
      <Dot at={[22, 10, 11.8]} />
    </Frame>
  );
}

/** A node sending signal outward — the contact section. */
export function FigureSignal({ className }: { className?: string }) {
  const [cx, cy] = project([12, 12, 0]);
  return (
    <Frame className={className} box="-144 -41 288 191">
      {[7, 12, 17, 22].map((r) => (
        <ellipse
          key={r}
          className="dash"
          cx={cx}
          cy={cy}
          rx={r * AX}
          ry={r * AY}
        />
      ))}
      <path
        className="nf lo"
        d={line([
          [12, 12, 0],
          [12, 12, 9],
        ])}
      />
      <Box x={6} y={6} z={9} w={12} d={8} h={0.8} />
      <path
        className="nf hi"
        d={
          line([
            [6, 6, 9.8],
            [12, 10, 9.8],
          ]) +
          line([
            [12, 10, 9.8],
            [18, 6, 9.8],
          ])
        }
      />
      <Dot at={[12, 12, 0]} />
    </Frame>
  );
}
