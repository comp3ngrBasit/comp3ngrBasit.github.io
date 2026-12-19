"use client";

import { useEffect } from "react";

/**
 * One delegated listener gives every [data-tilt] element a subtle 3D tilt toward the
 * pointer and moves its specular highlight (--mx / --my). data-tilt="2" sets the max
 * angle in degrees (default 5). Off on touch devices and under reduced motion.
 */
export function TiltObserver() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let current: HTMLElement | null = null;
    let raf = 0;
    let px = 0,
      py = 0;

    function apply() {
      raf = 0;
      if (!current) return;
      const r = current.getBoundingClientRect();
      const x = (px - r.left) / r.width;
      const y = (py - r.top) / r.height;
      const max = Number(current.dataset.tilt) || 5;
      const ry = (x - 0.5) * 2 * max;
      const rx = -(y - 0.5) * 2 * max;
      current.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      current.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      current.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    }

    function reset(el: HTMLElement) {
      el.classList.remove("tilting");
      el.style.transform = "";
      el.style.removeProperty("--mx");
      el.style.removeProperty("--my");
    }

    function onMove(e: PointerEvent) {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (el !== current) {
        if (current) reset(current);
        current = el;
        current?.classList.add("tilting");
      }
      if (!current) return;
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    }
    function onLeave() {
      if (current) reset(current);
      current = null;
    }

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onLeave, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onLeave);
    };
  }, []);
  return null;
}
