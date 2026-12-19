import type { Category } from "@/data/types";

/** Small original SVG motif per category so each category page has its own visual identity. */
export function Motif({ kind, className = "" }: { kind: Category["motif"]; className?: string }) {
  const s = { fill: "none", stroke: "var(--tech)", strokeWidth: 1 } as const;
  const a = { fill: "none", stroke: "var(--accent)", strokeWidth: 1.4 } as const;
  return (
    <svg viewBox="0 0 320 220" className={className} aria-hidden>
      {kind === "network" && (
        <g>
          {[
            [40, 60, 120, 40], [120, 40, 200, 90], [200, 90, 280, 50], [120, 40, 150, 150], [150, 150, 250, 170], [200, 90, 250, 170], [40, 60, 70, 170], [70, 170, 150, 150],
          ].map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} {...(i % 3 === 0 ? a : s)} />)}
          {[[40, 60], [120, 40], [200, 90], [280, 50], [150, 150], [250, 170], [70, 170]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 2 ? 6 : 3.5} fill={i === 2 ? "var(--accent)" : "var(--bg)"} stroke="var(--accent)" />
          ))}
        </g>
      )}
      {kind === "layers" && (
        <g>
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M60 ${150 - k * 30} L160 ${120 - k * 30} L260 ${150 - k * 30} L160 ${180 - k * 30} Z`} {...(k === 3 ? a : s)} />
          ))}
          <line x1="160" y1="30" x2="160" y2="200" stroke="var(--accent)" strokeDasharray="3 5" />
        </g>
      )}
      {kind === "bars" && (
        <g>
          {[40, 80, 60, 120, 95, 150, 110, 170].map((h, i) => (
            <rect key={i} x={30 + i * 34} y={190 - h} width="20" height={h} {...(i === 7 ? a : s)} />
          ))}
          <path d="M40 160 C100 120 150 140 200 80 S280 40 300 30" {...a} strokeDasharray="4 4" />
        </g>
      )}
      {kind === "flow" && (
        <g>
          {[[30, 90], [125, 40], [125, 140], [220, 90]].map(([x, y], i) => (
            <rect key={i} x={x} y={y} width="70" height="40" rx="8" {...(i === 3 ? a : s)} />
          ))}
          <path d="M100 110 H112 V60 H125 M100 110 H112 V160 H125 M195 60 H208 V110 H220 M195 160 H208 V110" {...s} />
          <circle cx="255" cy="110" r="4" fill="var(--accent)" />
        </g>
      )}
      {kind === "pose" && (
        <g>
          <circle cx="160" cy="40" r="14" {...a} />
          <path d="M160 54 L160 120 M160 70 L120 100 L95 80 M160 70 L205 90 L240 60 M160 120 L130 170 L120 205 M160 120 L195 165 L220 200" {...a} />
          {[[160, 54], [120, 100], [95, 80], [205, 90], [240, 60], [160, 120], [130, 170], [195, 165]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.5" fill="var(--bg)" stroke="var(--accent)" />
          ))}
          <rect x="70" y="18" width="190" height="196" {...s} strokeDasharray="4 4" />
        </g>
      )}
      {kind === "contour" && (
        <g>
          {[90, 70, 52, 36, 22].map((r, i) => (
            <path key={i} d={`M ${160 - r * 1.5} 110 C ${160 - r * 1.4} ${110 - r}, ${160 + r * 1.2} ${110 - r * 1.1}, ${160 + r * 1.5} 105 S ${160 - r * 0.5} ${110 + r * 1.2}, ${160 - r * 1.5} 110`} {...(i === 4 ? a : s)} />
          ))}
          <path d="M0 40 H320 M0 180 H320 M80 0 V220 M240 0 V220" stroke="var(--grid)" />
        </g>
      )}
      {kind === "route" && (
        <g>
          <path d="M40 170 C70 120 90 160 120 110 S170 40 210 80 S270 150 290 60" {...a} />
          <path d="M40 170 C90 190 160 200 200 160 S260 130 290 60" {...s} strokeDasharray="4 5" />
          {[[40, 170], [120, 110], [210, 80], [290, 60], [200, 160]].map(([x, y], i) => (
            <rect key={i} x={x - 4} y={y - 4} width="8" height="8" fill={i === 0 ? "var(--accent)" : "var(--bg)"} stroke="var(--accent)" />
          ))}
        </g>
      )}
      {kind === "grid" && (
        <g>
          <rect x="40" y="30" width="240" height="160" rx="10" {...s} />
          <line x1="40" y1="55" x2="280" y2="55" {...s} />
          <rect x="55" y="70" width="70" height="105" {...a} />
          <rect x="135" y="70" width="130" height="48" {...s} />
          <rect x="135" y="127" width="62" height="48" {...s} />
          <rect x="203" y="127" width="62" height="48" {...s} />
          <circle cx="54" cy="42" r="3" fill="var(--accent)" />
        </g>
      )}
      {kind === "shield" && (
        <g>
          <path d="M160 20 L240 50 V110 C240 160 200 190 160 205 C120 190 80 160 80 110 V50 Z" {...s} />
          <path d="M160 45 L215 66 V110 C215 145 190 167 160 180 C130 167 105 145 105 110 V66 Z" {...a} />
          <path d="M135 112 L153 130 L188 92" {...a} strokeWidth="2.2" />
        </g>
      )}
      {kind === "book" && (
        <g>
          <path d="M60 50 C100 40 140 45 160 60 C180 45 220 40 260 50 V180 C220 170 180 175 160 190 C140 175 100 170 60 180 Z" {...s} />
          <line x1="160" y1="60" x2="160" y2="190" {...a} />
          {[80, 100, 120, 140].map((y) => (
            <line key={y} x1="80" y1={y} x2="140" y2={y - 6} {...s} />
          ))}
        </g>
      )}
      {kind === "terminal" && <rect x="40" y="40" width="240" height="140" {...a} />}
    </svg>
  );
}
