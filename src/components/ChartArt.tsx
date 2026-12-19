import type { CategoryId, Metric } from "@/data/types";

/**
 * Chart-style illustration for projects without screenshots, in the dashboard style of the
 * reference (grey series, one accent series, rings, radar, bubbles). Shapes are illustrative
 * and carry no numbers, except a gauge, which only shows a real verified metric.
 */
type Kind = "bars" | "area" | "hbars" | "radar" | "bubbles" | "ring";
const byCategory: Record<CategoryId, Kind> = {
  "ai-machine-learning": "area",
  "data-engineering": "hbars",
  "data-science": "bars",
  "ai-automation": "radar",
  "computer-vision": "ring",
  "supply-chain": "bars",
  logistics: "hbars",
  "geospatial-intelligence": "bubbles",
  "web-applications": "area",
  "qa-security": "radar",
  "learning-research": "ring",
};

function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export function ChartArt({ seed, category, metric, label, showValue = true, className = "" }: { seed: string; category: CategoryId; metric?: Metric; label?: string; showValue?: boolean; className?: string }) {
  const kind: Kind = metric?.gauge !== undefined ? "ring" : byCategory[category];
  const r = seeded(seed);
  const grey = "var(--chart-grey)";
  const acc = "var(--accent)";
  const gid = `g-${seed.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <svg viewBox="0 0 320 200" className={className} aria-hidden preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.45" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* header tag like a dashboard tile */}
      <rect x="16" y="14" width="64" height="10" rx="2" fill="var(--accent)" opacity="0.55" />
      <rect x="86" y="17" width="40" height="4" rx="2" fill={grey} opacity="0.5" />
      {label && (
        <text x="304" y="22" textAnchor="end" fontFamily="var(--font-mono)" fontSize="8" letterSpacing="1.5" fill="var(--faint)">
          {label}
        </text>
      )}
      {/* axes / grid */}
      {[60, 95, 130, 165].map((y) => (
        <line key={y} x1="28" x2="304" y1={y} y2={y} stroke="var(--glass-line)" strokeWidth="1" />
      ))}

      {kind === "bars" &&
        (() => {
          const n = 9;
          const hi = Math.floor(r() * n);
          const hs = Array.from({ length: n }, () => 30 + r() * 105);
          const pts = hs.map((h, i) => `${40 + i * 30 + 8},${170 - h - 8 - r() * 10}`).join(" ");
          return (
            <g>
              {hs.map((h, i) => (
                <rect key={i} x={40 + i * 30} y={170 - h} width="16" height={h} rx="1.5" fill={i === hi ? acc : grey} opacity={i === hi ? 0.95 : 0.55} />
              ))}
              <polyline points={pts} fill="none" stroke="var(--text)" strokeOpacity="0.55" strokeWidth="1" />
              {pts.split(" ").map((p, i) => {
                const [x, y] = p.split(",");
                return <rect key={i} x={+x - 2} y={+y - 2} width="4" height="4" fill="var(--text)" opacity="0.7" />;
              })}
            </g>
          );
        })()}

      {kind === "area" &&
        (() => {
          const n = 12;
          const ys = Array.from({ length: n }, (_, i) => 150 - 30 - r() * 70 - (i / n) * 25);
          const ys2 = ys.map((y) => Math.min(165, y + 20 + r() * 25));
          const x = (i: number) => 30 + (i * 272) / (n - 1);
          const line = ys.map((y, i) => `${x(i)},${y}`).join(" ");
          const line2 = ys2.map((y, i) => `${x(i)},${y}`).join(" ");
          return (
            <g>
              <polygon points={`${x(0)},170 ${line} ${x(n - 1)},170`} fill={`url(#${gid})`} />
              <polyline points={line2} fill="none" stroke={grey} strokeWidth="1.2" opacity="0.7" />
              <polyline points={line} fill="none" stroke={acc} strokeWidth="1.8" />
              {ys.map((y, i) => (i % 3 === 1 ? <circle key={i} cx={x(i)} cy={y} r="3" fill="var(--bg)" stroke={acc} strokeWidth="1.5" /> : null))}
            </g>
          );
        })()}

      {kind === "hbars" &&
        (() => {
          const n = 6;
          const hi = Math.floor(r() * n);
          return (
            <g>
              {Array.from({ length: n }, (_, i) => {
                const w = 60 + r() * 200;
                const y = 48 + i * 21;
                return (
                  <g key={i}>
                    <rect x="34" y={y} width="16" height="7" rx="1" fill={grey} opacity="0.5" />
                    <rect x="58" y={y} width="246" height="7" rx="3.5" fill="var(--glass-line)" />
                    <rect x="58" y={y} width={w} height="7" rx="3.5" fill={i === hi ? acc : grey} opacity={i === hi ? 0.95 : 0.6} />
                  </g>
                );
              })}
            </g>
          );
        })()}

      {kind === "radar" &&
        (() => {
          const cx = 160,
            cy = 112,
            R = 70,
            n = 6;
          const ang = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
          const ring = (k: number) => Array.from({ length: n }, (_, i) => `${cx + Math.cos(ang(i)) * R * k},${cy + Math.sin(ang(i)) * R * k}`).join(" ");
          const vals = Array.from({ length: n }, () => 0.35 + r() * 0.6);
          const vals2 = Array.from({ length: n }, () => 0.25 + r() * 0.5);
          const shape = (vs: number[]) => vs.map((v, i) => `${cx + Math.cos(ang(i)) * R * v},${cy + Math.sin(ang(i)) * R * v}`).join(" ");
          return (
            <g>
              {[0.33, 0.66, 1].map((k) => (
                <polygon key={k} points={ring(k)} fill="none" stroke="var(--glass-line)" strokeWidth="1" />
              ))}
              {Array.from({ length: n }, (_, i) => (
                <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(ang(i)) * R} y2={cy + Math.sin(ang(i)) * R} stroke="var(--glass-line)" />
              ))}
              <polygon points={shape(vals2)} fill={grey} fillOpacity="0.25" stroke={grey} strokeOpacity="0.7" />
              <polygon points={shape(vals)} fill={acc} fillOpacity="0.35" stroke={acc} strokeWidth="1.5" />
            </g>
          );
        })()}

      {kind === "bubbles" &&
        (() => (
          <g>
            {Array.from({ length: 22 }, (_, i) => {
              const x = 40 + r() * 255;
              const y = 55 + r() * 110;
              const s = 2 + r() * 7;
              const hot = i % 5 === 0;
              return <rect key={i} x={x} y={y} width={s} height={s} rx={hot ? s / 2 : 1} fill={hot ? acc : grey} opacity={hot ? 0.9 : 0.55} />;
            })}
          </g>
        ))()}

      {kind === "ring" &&
        (() => {
          const v = metric?.gauge ?? 0.3 + r() * 0.6;
          const C = 2 * Math.PI * 46;
          return (
            <g>
              <circle cx="160" cy="112" r="60" fill="none" stroke="var(--glass-line)" strokeWidth="1" strokeDasharray="2 4" />
              <circle cx="160" cy="112" r="46" fill="none" stroke="var(--glass-line)" strokeWidth="10" />
              <circle cx="160" cy="112" r="46" fill="none" stroke={acc} strokeWidth="10" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - v)} transform="rotate(-90 160 112)" />
              <circle cx="160" cy="112" r="34" fill="none" stroke={grey} strokeOpacity="0.35" strokeWidth="1" />
              {showValue && metric?.gauge !== undefined && (
                <text x="160" y="118" textAnchor="middle" fontFamily="var(--font-display)" fontSize="18" fontWeight="600" fill="var(--text)">
                  {metric.value}
                </text>
              )}
              <rect x="236" y="80" width="6" height="6" rx="1" fill={acc} />
              <rect x="246" y="81" width="40" height="4" rx="2" fill={grey} opacity="0.55" />
              <rect x="236" y="96" width="6" height="6" rx="1" fill={grey} />
              <rect x="246" y="97" width="30" height="4" rx="2" fill={grey} opacity="0.55" />
            </g>
          );
        })()}
    </svg>
  );
}
