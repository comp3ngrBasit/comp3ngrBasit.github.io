/** Original architecture / pipeline diagram drawn from the project's documented stages. */
export function Pipeline({ steps, title = "System pipeline" }: { steps: string[]; title?: string }) {
  return (
    <figure className="panel ticks grid-bg relative overflow-hidden p-5 sm:p-7">
      <figcaption className="mb-5 flex items-center justify-between">
        <span className="label">{title}</span>
        <span className="font-mono text-[0.62rem] text-faint">{steps.length} STAGES</span>
      </figcaption>
      <div className="stream top-[3.6rem]" aria-hidden />
      <ol className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={i} className="glass-1 relative flex items-start gap-3 rounded-lg p-3.5">
            <span className="step-pulse grid h-7 w-7 shrink-0 place-items-center rounded-md border border-accent/50 font-mono text-[0.68rem] text-accent" style={{ animationDelay: `${(i * 3.2) / steps.length}s` }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-[0.9rem] leading-snug">{s}</span>
            {i < steps.length - 1 && (
              <span aria-hidden className="absolute -bottom-3 left-7 h-3 w-px bg-accent/50 sm:hidden" />
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
