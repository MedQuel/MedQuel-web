"use client";

import { useEffect, useRef } from "react";

type SnowfallProps = {
  count?: number; // barf ke kanon ki sankhya
  color?: string; // RGB, jaise "255,255,255"
  speed?: number; // girne ki speed
  wind?: number;  // side mein behna
};

type Flake = {
  x: number;
  y: number;
  r: number;
  phase: number;
  opacity: number;
};

export default function Snowfall({
  count = 120,
  color = "255,255,255",
  speed = 1,
  wind = 0.3,
}: SnowfallProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const flakes: Flake[] = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.5 + 1,
      phase: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.5 + 0.5,
    }));

    let last = performance.now();
    let frame = 0;

    const draw = (now: number) => {
      const step = Math.min((now - last) / 16.7, 3);
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (const f of flakes) {
        f.phase += 0.01 * step;
        f.y += f.r * 0.4 * speed * step;
        f.x += (Math.sin(f.phase) * 0.5 + wind) * step;

        if (f.y > h + 5) {
          f.y = -5;
          f.x = Math.random() * w;
        }
        if (f.x > w + 5) f.x = -5;
        if (f.x < -5) f.x = w + 5;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color},${f.opacity})`;
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [count, color, speed, wind]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
}