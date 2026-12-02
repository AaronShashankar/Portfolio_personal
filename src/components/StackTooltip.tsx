"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";

type Tip = { name: string; note: string; x: number; y: number };

/**
 * Wraps the spiral and shows a tooltip over whichever card the pointer is on. Cards mark
 * themselves with data-tech / data-note; the tooltip lives out here because the spiral's own
 * boxes clip anything that sticks out of them.
 */
export default function StackTooltip({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);

  const place = (e: PointerEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-tech]");
    if (!el || !box.current) return setTip(null);
    const r = el.getBoundingClientRect();
    const b = box.current.getBoundingClientRect();
    setTip({
      name: el.dataset.tech ?? "",
      note: el.dataset.note ?? "",
      x: Math.min(Math.max(r.left + r.width / 2 - b.left, 120), b.width - 120),
      y: r.top - b.top - 12,
    });
  };

  return (
    <div ref={box} className={className} onPointerOver={place} onPointerMove={place} onPointerLeave={() => setTip(null)}>
      {children}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute z-50 w-max max-w-[240px] -translate-x-1/2 -translate-y-full rounded-xl border border-line-strong bg-[#15161a] px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,.6)] transition-opacity duration-150 ${tip ? "opacity-100" : "opacity-0"}`}
        style={{ left: tip?.x ?? 0, top: tip?.y ?? 0 }}
      >
        <p className="font-mono text-[11px] tracking-[0.12em] text-crimson uppercase">{tip?.name}</p>
        <p className="mt-1.5 text-sm leading-snug text-fg/90">{tip?.note}</p>
      </div>
    </div>
  );
}
