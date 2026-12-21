"use client";

import { useEffect, useRef } from "react";

type Puff = { x: number; y: number; r: number; vx: number; vy: number; life: number; max: number };

/** Soft steam rising off the soleplate. Pauses off screen and under reduced motion. */
export function Steam({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const puffs: Puff[] = [];
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    const size = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(c);

    function frame() {
      raf = 0;
      if (!visible || !ctx) return;
      ctx.clearRect(0, 0, w, h);
      if (puffs.length < 70 && Math.random() < 0.55) {
        puffs.push({
          x: w * (0.3 + Math.random() * 0.62),
          y: h * (0.62 + Math.random() * 0.05),
          r: 6 + Math.random() * 10,
          vx: (Math.random() - 0.35) * 0.35,
          vy: -(0.45 + Math.random() * 0.7),
          life: 0,
          max: 140 + Math.random() * 120,
        });
      }
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.life++;
        p.x += p.vx + Math.sin((p.life + i * 7) / 22) * 0.25;
        p.y += p.vy;
        p.r += 0.22;
        const t = p.life / p.max;
        if (t >= 1) {
          puffs.splice(i, 1);
          continue;
        }
        const a = Math.sin(Math.PI * t) * 0.16;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(255,255,255,${a})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
