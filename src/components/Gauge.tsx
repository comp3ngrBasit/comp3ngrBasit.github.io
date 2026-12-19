/** Circular gauge for bounded "higher is better" metrics (0–1). Pure SVG, server-rendered. */
export function Gauge({ value, label, display, size = 96 }: { value: number; label: string; display: string; size?: number }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <figure className="gauge relative grid place-items-center" style={{ width: size, height: size }} role="img" aria-label={`${label}: ${display}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--glass-line)" strokeWidth="6" />
        <circle cx="50" cy="50" r="47" fill="none" stroke="var(--glass-line)" strokeWidth="0.6" strokeDasharray="1 3" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          className="gauge-arc"
          style={{ ["--gauge-len" as string]: `${c}` }}
        />
      </svg>
      <span className="relative font-display text-[0.95rem] font-semibold tracking-tight">{display}</span>
    </figure>
  );
}
