"use client";

import { useEffect, useState } from "react";

const LINES = ["> init portfolio.sys", "> load projects ........ ok", "> verify metrics ....... ok", "> render interface"];

/** Short terminal-style boot, shown once per browser session on the first page view. */
export function BootLoader() {
  const [show, setShow] = useState(false);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("booted") === "1";
      sessionStorage.setItem("booted", "1");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShow(true);
    const timers = LINES.map((_, i) => window.setTimeout(() => setN(i + 1), 160 + i * 170));
    timers.push(window.setTimeout(() => setDone(true), 160 + LINES.length * 170 + 250));
    timers.push(window.setTimeout(() => setShow(false), 160 + LINES.length * 170 + 800));
    return () => timers.forEach(clearTimeout);
  }, []);

  if (!show) return null;
  return (
    <div className={`boot ${done ? "done" : ""}`} aria-hidden>
      <div className="w-[min(88vw,380px)] font-mono text-[0.8rem] text-muted">
        {LINES.slice(0, n).map((l, i) => (
          <p key={l} className={i === n - 1 ? "caret text-ink" : ""}>
            {l}
          </p>
        ))}
      </div>
    </div>
  );
}
