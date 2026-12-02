"use client";

import { useEffect, useRef } from "react";
import { useCanvasLoop } from "./useCanvasLoop";

const GAP = 26;
const RADIUS = 160;

/** Interactive dot field: dots near the cursor push away and glow crimson. */
export default function DotGrid() {
  const pointer = useRef({ x: -9999, y: -9999 });

  const canvasRef = useCanvasLoop((ctx, w, h, t) => {
    const m = pointer.current;
    for (let y = GAP / 2; y < h; y += GAP) {
      for (let x = GAP / 2; x < w; x += GAP) {
        const dx = x - m.x;
        const dy = y - m.y;
        const d = Math.hypot(dx, dy) || 1;
        const shimmer = Math.sin((x * 0.6 + y) * 0.008 - t * 0.0012);
        let px = x;
        let py = y;
        let r = 1.3;
        let color = shimmer > 0.94 ? "#3b3c44" : "#24252a";
        if (d < RADIUS) {
          const f = 1 - d / RADIUS;
          px += (dx / d) * f * 16;
          py += (dy / d) * f * 16;
          r += f * 1.7;
          color = `rgba(232,56,79,${(0.3 + f * 0.7).toFixed(2)})`;
        }
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const leave = () => (pointer.current = { x: -9999, y: -9999 });
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [canvasRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block h-full w-full" />;
}
