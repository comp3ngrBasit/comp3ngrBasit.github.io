"use client";

import { asset } from "@/lib/base";
import { useEffect, useRef } from "react";

/**
 * Rotating dotted globe with glowing arcs from Islamabad to the places behind the work
 * (Huawei/Saudi Zain, the French and German energy data, NYC and Chicago mobility data,
 * the Brazilian Olist data used in SCIP). Land dots come from Natural Earth via world-atlas,
 * pre-computed into /globe-dots.json. Theme-aware, 30 fps, paused off-screen, one still
 * frame on phones and under prefers-reduced-motion.
 */

type City = { name: string; lon: number; lat: number; tag: string };
const HOME: City = { name: "Islamabad", lon: 73.05, lat: 33.68, tag: "BASE" };
const CITIES: City[] = [
  { name: "Riyadh", lon: 46.68, lat: 24.71, tag: "SAUDI ZAIN · KPI" },
  { name: "Paris", lon: 2.35, lat: 48.86, tag: "FR HOUSEHOLD LOAD" },
  { name: "Berlin", lon: 13.4, lat: 52.52, tag: "DE GRID · ENTSO-E" },
  { name: "New York", lon: -74.0, lat: 40.71, tag: "NYC TLC · DOT" },
  { name: "Chicago", lon: -87.63, lat: 41.88, tag: "CHICAGO TRAFFIC" },
  { name: "São Paulo", lon: -46.63, lat: -23.55, tag: "OLIST · SCIP" },
];

type V3 = [number, number, number];
const rad = Math.PI / 180;
function toVec(lon: number, lat: number): V3 {
  const l = lon * rad,
    p = lat * rad;
  return [Math.cos(p) * Math.sin(l), Math.sin(p), Math.cos(p) * Math.cos(l)];
}
function slerp(a: V3, b: V3, t: number): V3 {
  const d = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const w = Math.acos(d);
  if (w < 1e-6) return a;
  const s1 = Math.sin((1 - t) * w) / Math.sin(w),
    s2 = Math.sin(t * w) / Math.sin(w);
  return [a[0] * s1 + b[0] * s2, a[1] * s1 + b[1] * s2, a[2] * s1 + b[2] * s2];
}

export function HeroGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 768;
    let W = 0,
      H = 0,
      raf = 0,
      visible = true,
      last = 0;
    let dots: V3[] = [];
    const home = toVec(HOME.lon, HOME.lat);
    const ends = CITIES.map((c) => toVec(c.lon, c.lat));

    let C = colors();
    function colors() {
      const s = getComputedStyle(document.documentElement);
      const v = (n: string) => s.getPropertyValue(n).trim();
      return { acc: v("--accent-rgb"), hi: v("--hi-rgb"), tech: v("--tech-rgb"), text: v("--text"), light: document.documentElement.dataset.theme === "light" };
    }
    const onTheme = () => {
      C = colors();
      draw(performance.now());
    };
    window.addEventListener("themechange", onTheme);

    function resize() {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    }

    function draw(t: number) {
      ctx.clearRect(0, 0, W, H);
      if (!W) return;
      const mobile = W < 1024; // phones and tablets: globe sits low and to the right, behind the text, without city labels
      const R = Math.min(W * (mobile ? 0.5 : 0.235), H * 0.33);
      const cx = mobile ? W * 0.72 : W * 0.7;
      const cy = mobile ? H * 0.8 : H * 0.55;
      const spin = (still ? 0 : t * 0.000045) - 1.15; // radians, faces Asia/Europe first
      const tilt = -0.32;
      const cs = Math.cos(spin),
        ss = Math.sin(spin),
        ct = Math.cos(tilt),
        st = Math.sin(tilt);
      const proj = (v: V3, lift = 1): [number, number, number] => {
        const x = v[0] * cs + v[2] * ss;
        const z0 = -v[0] * ss + v[2] * cs;
        const y = v[1] * ct - z0 * st;
        const z = v[1] * st + z0 * ct;
        return [cx + x * R * lift, cy - y * R * lift, z];
      };
      const A = (a: number) => `rgba(${C.acc.split(" ").join(",")},${a})`;
      const T = (a: number) => `rgba(${C.tech.split(" ").join(",")},${a})`;
      const HI = (a: number) => `rgba(${C.hi.split(" ").join(",")},${a})`;

      // atmosphere
      const g = ctx.createRadialGradient(cx, cy, R * 0.82, cx, cy, R * 1.35);
      g.addColorStop(0, A(0));
      g.addColorStop(0.25, A(C.light ? 0.08 : 0.22));
      g.addColorStop(1, A(0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2);
      ctx.fill();
      // sphere body
      const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      body.addColorStop(0, C.light ? "rgba(255,255,255,0.9)" : HI(0.16));
      body.addColorStop(1, C.light ? T(0.10) : "rgba(7,6,26,0.85)");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = A(C.light ? 0.25 : 0.35);
      ctx.lineWidth = 1;
      ctx.stroke();

      // graticule (latitude rings)
      ctx.lineWidth = 0.6;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 4) {
          const p = proj(toVec(lon, lat));
          if (p[2] > 0) {
            if (!started) ctx.moveTo(p[0], p[1]);
            else ctx.lineTo(p[0], p[1]);
            started = true;
          } else started = false;
        }
        ctx.strokeStyle = T(C.light ? 0.18 : 0.22);
        ctx.stroke();
      }

      // land dots
      const ds = Math.max(1.6, R / 150);
      for (const d of dots) {
        const p = proj(d);
        if (p[2] <= 0.02) continue;
        const a = (C.light ? 0.3 : 0.45) + p[2] * (C.light ? 0.55 : 0.5);
        ctx.fillStyle = C.light ? T(a) : HI(a);
        ctx.fillRect(p[0] - ds / 2, p[1] - ds / 2, ds, ds);
      }

      // arcs
      const period = 5200;
      CITIES.forEach((c, i) => {
        const b = ends[i];
        const phase = still ? 0.75 : (((t + i * 900) % period) / period);
        const head = Math.min(1, phase * 1.6);
        const tail = Math.max(0, phase * 1.6 - 0.55);
        const N = 48;
        const pts: [number, number, number][] = [];
        for (let k = 0; k <= N; k++) {
          const u = k / N;
          const v = slerp(home, b, u);
          pts.push(proj(v, 1 + Math.sin(u * Math.PI) * 0.16));
        }
        // faint full path
        ctx.beginPath();
        pts.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.strokeStyle = A(C.light ? 0.18 : 0.2);
        ctx.lineWidth = 1;
        ctx.stroke();
        // travelling bright segment
        const s0 = Math.floor(tail * N),
          s1 = Math.ceil(head * N);
        if (s1 > s0) {
          ctx.beginPath();
          for (let k = s0; k <= s1; k++) (k === s0 ? ctx.moveTo(pts[k][0], pts[k][1]) : ctx.lineTo(pts[k][0], pts[k][1]));
          ctx.strokeStyle = A(0.95);
          ctx.lineWidth = 1.8;
          ctx.shadowColor = A(0.9);
          ctx.shadowBlur = C.light ? 4 : 12;
          ctx.stroke();
          ctx.shadowBlur = 0;
          const hp = pts[s1];
          ctx.fillStyle = A(1);
          ctx.beginPath();
          ctx.arc(hp[0], hp[1], 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        // endpoint
        const e = proj(b);
        if (e[2] > 0) {
          const pulse = still ? 0.5 : (Math.sin(t * 0.004 + i) + 1) / 2;
          ctx.strokeStyle = A(0.5 * (1 - pulse) + 0.2);
          ctx.beginPath();
          ctx.arc(e[0], e[1], 3 + pulse * 6, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = A(1);
          ctx.beginPath();
          ctx.arc(e[0], e[1], 2.2, 0, Math.PI * 2);
          ctx.fill();
          if (W >= 1280 && e[2] > 0.25) {
            ctx.font = "500 9.5px 'IBM Plex Mono', monospace";
            ctx.fillStyle = C.light ? "rgba(23,25,29,0.7)" : "rgba(243,241,251,0.75)";
            ctx.fillText(c.tag, e[0] + 8, e[1] - 6);
          }
        }
      });
      // home
      const h = proj(home);
      if (h[2] > 0) {
        ctx.fillStyle = A(1);
        ctx.shadowColor = A(1);
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(h[0], h[1], 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        if (W >= 1280) {
          ctx.font = "600 10px 'IBM Plex Mono', monospace";
          ctx.fillStyle = C.light ? "rgba(23,25,29,0.85)" : "rgba(243,241,251,0.92)";
          ctx.fillText("ISLAMABAD · BASE", h[0] + 9, h[1] + 4);
        }
      }
    }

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

    let cancelled = false;
    fetch(asset("/globe-dots.json"))
      .then((r) => r.json())
      .then((arr: number[]) => {
        if (cancelled) return;
        const out: V3[] = [];
        for (let i = 0; i < arr.length; i += 2) out.push(toVec(arr[i] / 10, arr[i + 1] / 10));
        dots = out;
        draw(performance.now());
        if (!still) raf = requestAnimationFrame(loop);
      })
      .catch(() => {
        if (!still) raf = requestAnimationFrame(loop);
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("themechange", onTheme);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}
