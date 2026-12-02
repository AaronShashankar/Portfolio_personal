"use client";

import { useCanvasLoop } from "./useCanvasLoop";

const ROWS = 15;
const CHAR_W = 9.2;

/** Rows of small text rolling in soft waves, drifting in and out of focus. */
let fontFamily = "";

export default function WaveLettering({ text }: { text: string }) {
  const canvasRef = useCanvasLoop((ctx, w, h, t) => {
    // next/font renames the family, so read the real name from its CSS variable once.
    if (!fontFamily) {
      fontFamily =
        getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains-mono").trim() || "monospace";
    }
    ctx.font = `12px ${fontFamily}, ui-monospace, monospace`;
    const cols = Math.ceil(w / CHAR_W) + 2;
    for (let i = 0; i < ROWS; i++) {
      const base = 50 + i * ((h - 100) / (ROWS - 1));
      const amp = 16 + 12 * Math.sin(i * 0.7);
      const dir = i % 2 ? 1 : -1;
      const shift = t * 0.004 * (0.6 + (i % 3) * 0.25) * dir;
      const offset = Math.floor(shift);
      const frac = shift - offset;
      const accent = i === 7;
      for (let k = 0; k < cols; k++) {
        const x = (k - frac) * CHAR_W;
        const idx = (((k + offset) % text.length) + text.length) % text.length;
        const y = base + amp * Math.sin(x * 0.0055 + t * 0.0007 + i * 0.6);
        const focus = 0.5 + 0.5 * Math.sin(x * 0.004 - t * 0.0005 + i * 1.3);
        const a = (0.06 + focus * 0.42).toFixed(2);
        ctx.fillStyle = accent ? `rgba(232,56,79,${a})` : `rgba(237,235,230,${a})`;
        ctx.fillText(text[idx], x, y);
      }
    }
  });

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block h-full w-full" />;
}
