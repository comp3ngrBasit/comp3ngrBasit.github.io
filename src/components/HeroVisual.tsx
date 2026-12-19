"use client";

import { useEffect, useRef } from "react";

/**
 * Hero scene drawn on a single 2D canvas (no 3D library):
 *  - red 3D histogram (isometric, slowly rotating) — "the data"
 *  - teal holographic scanner platform beneath it — "the live system"
 *  - steel-blue topographic wireframe — "the terrain / depth"
 *  - red interconnected network with travelling signals
 * Theme-aware, paused when off-screen or in a hidden tab, static under prefers-reduced-motion.
 */
export function HeroVisual() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let W = 0,
      H = 0,
      dpr = 1;
    let raf = 0;
    let visible = true;
    // Phones get one still frame (the scene sits behind the text there); motion only on wider screens.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 768;

    let C = readColors();
    function readColors() {
      const s = getComputedStyle(document.documentElement);
      const v = (n: string) => s.getPropertyValue(n).trim();
      return { accent: v("--accent"), accent2: v("--accent-2"), tech: v("--tech"), hi: v("--highlight"), glow: v("--glow"), bg: v("--bg"), light: document.documentElement.dataset.theme === "light" };
    }
    const onTheme = () => {
      C = readColors();
      if (reduce) draw(0);
    };
    window.addEventListener("themechange", onTheme);

    function resize() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNetwork();
      if (reduce) draw(0);
    }

    // ── network ──
    type N = { x: number; y: number; vx: number; vy: number };
    let nodes: N[] = [];
    let pulses: { a: number; b: number; t: number }[] = [];
    function seedNetwork() {
      const count = Math.round(Math.min(34, Math.max(16, (W * H) / 26000)));
      let s = 7;
      const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
      nodes = Array.from({ length: count }, () => ({ x: rnd() * W, y: rnd() * H * 0.9, vx: (rnd() - 0.5) * 0.18, vy: (rnd() - 0.5) * 0.18 }));
      pulses = [];
    }

    function rgba(hex: string, a: number) {
      const h = hex.replace("#", "");
      const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
    }

    function draw(t: number) {
      ctx.clearRect(0, 0, W, H);
      const mobile = W < 700;
      const cx = mobile ? W * 0.62 : W * 0.71;
      const cy = mobile ? H * 0.8 : H * 0.56;
      const S = Math.min(W, H) * (mobile ? 0.05 : 0.043);
      const ang = -0.75 + (reduce ? 0 : t * 0.00006);
      const ca = Math.cos(ang),
        sa = Math.sin(ang);
      const P = (x: number, y: number, z: number): [number, number, number] => {
        const xr = x * ca - y * sa;
        const yr = x * sa + y * ca;
        return [cx + xr * S, cy + yr * S * 0.5 - z * S, yr];
      };

      // topographic wireframe (behind)
      ctx.lineWidth = 1;
      const R = 13;
      for (let j = -R; j <= R; j += 1) {
        ctx.beginPath();
        for (let i = -R; i <= R; i += 0.5) {
          const d = Math.hypot(i, j);
          const z = -2.2 + 0.55 * Math.sin(i * 0.45 + t * 0.0004) * Math.cos(j * 0.38) + 0.6 * Math.exp(-((i - 6) ** 2 + (j + 5) ** 2) / 18);
          const [sx, sy] = P(i, j, z);
          if (i === -R) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
          void d;
        }
        const edge = Math.abs(j) / R;
        ctx.strokeStyle = rgba(C.tech, (C.light ? 0.28 : 0.32) * (1 - edge * 0.85));
        ctx.stroke();
      }

      // holographic scanner platform
      const glowA = C.light ? 0.55 : 0.85;
      for (let k = 0; k < 4; k++) {
        const r = 5.2 + k * 1.15;
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.05) {
          const [sx, sy] = P(Math.cos(a) * r, Math.sin(a) * r, 0);
          if (a === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = rgba(C.glow, glowA * (0.7 - k * 0.15));
        ctx.lineWidth = k === 0 ? 1.6 : 1;
        if (k === 2) ctx.setLineDash([4, 6]);
        ctx.lineDashOffset = -t * 0.01;
        ctx.stroke();
        ctx.setLineDash([]);
      }
      // radial sweep
      const sweep = reduce ? 0.6 : (t * 0.0008) % (Math.PI * 2);
      ctx.beginPath();
      const [ox, oy] = P(0, 0, 0);
      ctx.moveTo(ox, oy);
      for (let a = sweep; a <= sweep + 0.7; a += 0.05) {
        const [sx, sy] = P(Math.cos(a) * 8.6, Math.sin(a) * 8.6, 0);
        ctx.lineTo(sx, sy);
      }
      ctx.closePath();
      ctx.fillStyle = rgba(C.glow, C.light ? 0.08 : 0.1);
      ctx.fill();
      // soft glow disc
      const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, S * 9);
      g.addColorStop(0, rgba(C.glow, C.light ? 0.12 : 0.22));
      g.addColorStop(1, rgba(C.glow, 0));
      ctx.save();
      ctx.translate(ox, oy);
      ctx.scale(1, 0.5);
      ctx.translate(-ox, -oy);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(ox, oy, S * 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 3D histogram
      const N = 7;
      type Bar = { x: number; y: number; h: number; d: number };
      const bars: Bar[] = [];
      for (let i = 0; i < N; i++)
        for (let j = 0; j < N; j++) {
          const x = (i - (N - 1) / 2) * 1.05;
          const y = (j - (N - 1) / 2) * 1.05;
          const base = Math.exp(-(x * x + y * y) / 9);
          const wave = 0.5 + 0.5 * Math.sin(i * 0.9 + j * 0.6 + (reduce ? 1 : t * 0.0011));
          const h = 0.25 + base * 4.2 * (0.55 + 0.45 * wave);
          bars.push({ x, y, h, d: x * sa + y * ca });
        }
      bars.sort((a, b) => a.d - b.d);
      const w = 0.42;
      for (const b of bars) {
        const corners = [
          [b.x - w, b.y - w],
          [b.x + w, b.y - w],
          [b.x + w, b.y + w],
          [b.x - w, b.y + w],
        ];
        // side faces sorted by depth
        const faces = [0, 1, 2, 3].map((k) => {
          const c1 = corners[k],
            c2 = corners[(k + 1) % 4];
          const mx = (c1[0] + c2[0]) / 2,
            my = (c1[1] + c2[1]) / 2;
          return { c1, c2, d: mx * sa + my * ca };
        });
        faces.sort((a, b2) => a.d - b2.d);
        const intensity = Math.min(1, b.h / 4);
        for (const f of faces) {
          const p1 = P(f.c1[0], f.c1[1], 0),
            p2 = P(f.c2[0], f.c2[1], 0),
            p3 = P(f.c2[0], f.c2[1], b.h),
            p4 = P(f.c1[0], f.c1[1], b.h);
          ctx.beginPath();
          ctx.moveTo(p1[0], p1[1]);
          ctx.lineTo(p2[0], p2[1]);
          ctx.lineTo(p3[0], p3[1]);
          ctx.lineTo(p4[0], p4[1]);
          ctx.closePath();
          ctx.fillStyle = rgba(C.accent2, (C.light ? 0.16 : 0.22) + intensity * 0.35);
          ctx.fill();
          ctx.strokeStyle = rgba(C.accent, 0.55);
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
        const top = corners.map((c) => P(c[0], c[1], b.h));
        ctx.beginPath();
        top.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.closePath();
        ctx.fillStyle = rgba(C.accent, 0.35 + intensity * 0.6);
        ctx.fill();
        ctx.strokeStyle = rgba(C.accent, 0.95);
        ctx.stroke();
      }

      // vertical scan beam
      if (!reduce) {
        const beamY = cy - S * (4.8 * (0.5 + 0.5 * Math.sin(t * 0.0009)));
        const lg = ctx.createLinearGradient(cx - S * 8, 0, cx + S * 8, 0);
        lg.addColorStop(0, rgba(C.glow, 0));
        lg.addColorStop(0.5, rgba(C.glow, C.light ? 0.35 : 0.55));
        lg.addColorStop(1, rgba(C.glow, 0));
        ctx.fillStyle = lg;
        ctx.fillRect(cx - S * 8, beamY, S * 16, 1);
      }

      // network
      const maxD = Math.min(220, Math.max(140, W * 0.14));
      for (const n of nodes) {
        if (!reduce) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > W) n.vx *= -1;
          if (n.y < 0 || n.y > H) n.vy *= -1;
        }
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++)
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i],
            b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxD) {
            ctx.strokeStyle = rgba(C.accent, (1 - d / maxD) * (C.light ? 0.22 : 0.3));
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            if (!reduce && pulses.length < 10 && Math.random() < 0.0009) pulses.push({ a: i, b: j, t: 0 });
          }
        }
      for (const n of nodes) {
        ctx.fillStyle = rgba(C.accent, C.light ? 0.55 : 0.75);
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      pulses = pulses.filter((p) => p.t <= 1);
      for (const p of pulses) {
        p.t += 0.012;
        const a = nodes[p.a],
          b = nodes[p.b];
        const x = a.x + (b.x - a.x) * p.t,
          y = a.y + (b.y - a.y) * p.t;
        ctx.fillStyle = rgba(C.accent, 0.95);
        ctx.beginPath();
        ctx.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // ~30 fps is plenty for slow ambient motion and halves main-thread cost
    let last = 0;
    function loop(t: number) {
      if (visible && !document.hidden && t - last >= 33) {
        last = t;
        draw(t);
      }
      raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    // start after the page is interactive so the animation never competes with first load
    let idle = 0;
    const start = () => {
      if (reduce) draw(0);
      else raf = requestAnimationFrame(loop);
    };
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) idle = ric(start, { timeout: 1200 });
    else idle = window.setTimeout(start, 400);

    return () => {
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (cic) cic(idle);
      clearTimeout(idle);
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("themechange", onTheme);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}
