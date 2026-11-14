/* Hand-rolled blocky landscape used as the hero backdrop (no game assets). */

const W = 192;
const H = 72;
const STEP = 2;

type Layer = {
  top: string;
  fill: string;
  height: (x: number) => number;
};

const layers: Layer[] = [
  {
    top: "#7f9fc4",
    fill: "#6c8db5",
    height: (x) => 30 + 9 * Math.sin(x * 0.045) + 5 * Math.sin(x * 0.13 + 1),
  },
  {
    top: "#4f9140",
    fill: "#3f7a35",
    height: (x) => 19 + 6 * Math.sin(x * 0.07 + 2) + 3 * Math.sin(x * 0.21),
  },
  {
    top: "#6cb84a",
    fill: "#6b4c33",
    height: (x) => 10 + 4 * Math.sin(x * 0.09 + 4) + 2 * Math.sin(x * 0.3 + 1),
  },
];

const trees = [14, 38, 46, 88, 122, 150, 158, 180];
const clouds = [
  { x: 18, y: 10, w: 26 },
  { x: 84, y: 5, w: 18 },
  { x: 132, y: 14, w: 30 },
];

const columns = Array.from({ length: W / STEP }, (_, i) => i * STEP);
const nearHeight = (x: number) => Math.round(layers[2].height(x));

export function Panorama({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b8fe0" />
          <stop offset="1" stopColor="#b9d6f5" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sky)" />
      <rect x={150} y={8} width={10} height={10} fill="#fff6c7" />

      {clouds.map((c) => (
        <g key={c.x} fill="#ffffff" opacity={0.9}>
          <rect x={c.x} y={c.y} width={c.w} height={3} />
          <rect x={c.x + 4} y={c.y - 2} width={c.w - 12} height={2} />
        </g>
      ))}

      {layers.map((layer, li) => (
        <g key={li}>
          {columns.map((x) => {
            const h = Math.round(layer.height(x));
            return (
              <g key={x}>
                <rect x={x} y={H - h} width={STEP} height={h} fill={layer.fill} />
                <rect x={x} y={H - h} width={STEP} height={li === 2 ? 2 : 1} fill={layer.top} />
              </g>
            );
          })}
        </g>
      ))}

      {trees.map((x) => {
        const ground = H - nearHeight(x);
        return (
          <g key={x}>
            <rect x={x} y={ground - 6} width={2} height={6} fill="#4a3220" />
            <rect x={x - 3} y={ground - 11} width={8} height={5} fill="#2f6b2a" />
            <rect x={x - 1} y={ground - 14} width={4} height={3} fill="#3a7d33" />
          </g>
        );
      })}
    </svg>
  );
}
