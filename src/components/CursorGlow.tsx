"use client";

import { useEffect, useRef } from "react";

/**
 * A soft, dim light that follows the mouse with a slight lag (eased each frame).
 * Red-tinted glow in dark mode, a gentler warm tint in light mode.
 * Off on touch devices and under prefers-reduced-motion. Never blocks clicks.
 */
export function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const g = glow.current!;
    const d = dot.current!;
    let tx = window.innerWidth / 2,
      ty = window.innerHeight / 3; // target (cursor)
    let gx = tx,
      gy = ty; // glow position (slow follow)
    let dx = tx,
      dy = ty; // small ring (faster follow)
    let raf = 0;
    let active = false;

    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!active) {
        active = true;
        g.style.opacity = "1";
        d.style.opacity = "1";
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      active = false;
      g.style.opacity = "0";
      d.style.opacity = "0";
    };

    function tick() {
      // easing factors: lower = more delay
      gx += (tx - gx) * 0.08;
      gy += (ty - gy) * 0.08;
      dx += (tx - dx) * 0.2;
      dy += (ty - dy) * 0.2;
      g.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;
      d.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
      const still = Math.abs(tx - gx) < 0.3 && Math.abs(ty - gy) < 0.3 && Math.abs(tx - dx) < 0.3 && Math.abs(ty - dy) < 0.3;
      // stop the loop once the light has caught up; the next mouse move restarts it
      raf = still ? 0 : requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, []);

  return (
    <>
      <div ref={glow} aria-hidden className="cursor-glow" />
      <div ref={dot} aria-hidden className="cursor-ring" />
    </>
  );
}
