"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Project } from "@/lib/projects";
import ProjectCover from "./ProjectCover";

type Card = Omit<Project, "body">;

/** 3D cover-flow of project cards: arrows, keyboard arrows, or swipe to move. */
export default function ProjectCarousel({ projects }: { projects: Card[] }) {
  const [idx, setIdx] = useState(0);
  const len = projects.length;
  const go = (d: number) => setIdx((i) => (i + d + len) % len);
  const dragX = useRef<number | null>(null);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };
  const onDown = (e: PointerEvent) => (dragX.current = e.clientX);
  const onUp = (e: PointerEvent) => {
    if (dragX.current === null) return;
    const dx = e.clientX - dragX.current;
    dragX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      tabIndex={0}
      onKeyDown={onKey}
      className="rounded-2xl outline-offset-8"
    >
      <div className="relative mt-12 h-[500px] touch-pan-y select-none [perspective:1400px]" onPointerDown={onDown} onPointerUp={onUp}>
        {projects.map((p, i) => {
          let off = (i - idx + len) % len;
          if (off > len / 2) off -= len;
          const active = off === 0;
          return (
            <article
              key={p.slug}
              aria-hidden={!active}
              className="absolute top-0 left-1/2 w-[min(440px,82%)] overflow-hidden rounded-3xl border bg-[#0f1013] transition-[transform,opacity,border-color] duration-700 ease-[cubic-bezier(.2,.7,.2,1)]"
              style={{
                transform: active
                  ? "translateX(-50%) scale(1)"
                  : `translateX(calc(-50% + ${off * 108}%)) rotateY(${off * -28}deg) scale(.84)`,
                opacity: active ? 1 : 0.42,
                zIndex: active ? 3 : 1,
                borderColor: active ? "#E8384F" : "#26272B",
              }}
            >
              <div className="relative h-[200px] overflow-hidden border-b border-line bg-[#131418]">
                <ProjectCover cover={p.cover} />
              </div>
              <div className="px-7 pt-6.5 pb-7">
                <p className="font-mono text-[11px] tracking-[0.14em] text-crimson uppercase">{p.kind}</p>
                <h3 className="mt-2.5 text-[28px] font-medium tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{p.summary}</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-dim">{p.stack.join(" · ")}</span>
                  <Link
                    href={`/work/${p.slug}`}
                    tabIndex={active ? 0 : -1}
                    className="border-b border-current pb-0.5 font-mono text-xs tracking-[0.1em] transition-colors hover:text-crimson"
                  >
                    CASE STUDY →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-7 flex items-center justify-center gap-4.5 font-mono text-xs tracking-[0.12em] text-muted">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous project"
          className="size-11 rounded-full border border-[#3a3a40] bg-panel text-base text-fg transition-colors hover:border-crimson"
        >
          ‹
        </button>
        <span aria-live="polite">
          {String(idx + 1).padStart(2, "0")} / {String(len).padStart(2, "0")} · {projects[idx].title.toUpperCase()}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next project"
          className="size-11 rounded-full border border-[#3a3a40] bg-panel text-base text-fg transition-colors hover:border-crimson"
        >
          ›
        </button>
      </div>
    </div>
  );
}
