"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Project } from "@/lib/projects";

type Card = Omit<Project, "body" | "cover">;

const SPEED = 38; // px per second of automatic drift
const GAP = 24;

/**
 * Endless row of project cards. It drifts by itself, stops while the pointer or keyboard focus
 * is on it, and can be moved with the arrow buttons, the arrow keys, or by dragging. The card
 * nearest the centre is lit and the ones at the edges recede.
 */
export default function ProjectMarquee({ projects }: { projects: Card[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const s = useRef({ pos: 0, target: 0, hover: false, focus: false, drag: false, visible: true, moved: 0 });
  const [paused, setPaused] = useState(false);

  const syncPaused = () => setPaused(s.current.hover || s.current.focus);

  // Width of one full set of cards, and of one card plus its gap.
  const measure = useCallback(() => {
    const first = cards.current[0];
    const second = cards.current[projects.length];
    const next = cards.current[1];
    if (!first || !second) return { set: 0, step: 0 };
    return { set: second.offsetLeft - first.offsetLeft, step: next ? next.offsetLeft - first.offsetLeft : 0 };
  }, [projects.length]);

  useEffect(() => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(([e]) => (s.current.visible = e.isIntersecting), { threshold: 0.01 });
    io.observe(vp);

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const st = s.current;
      const { set } = measure();

      if (!reduce.matches && st.visible && !st.hover && !st.focus && !st.drag) st.target += SPEED * dt;
      st.pos += (st.target - st.pos) * (1 - Math.exp(-dt * (st.drag ? 25 : 7)));
      if (set > 0) {
        while (st.pos >= set) {
          st.pos -= set;
          st.target -= set;
        }
        while (st.pos < 0) {
          st.pos += set;
          st.target += set;
        }
      }
      tr.style.transform = `translate3d(${-st.pos}px,0,0)`;

      // Light the card nearest the middle, dim the ones near the edges.
      const half = vp.clientWidth / 2;
      for (const c of cards.current) {
        if (!c) continue;
        const centre = c.offsetLeft - st.pos + c.offsetWidth / 2;
        const d = Math.min(Math.abs(centre - half) / (half + c.offsetWidth / 2), 1);
        const f = 1 - d * d * (3 - 2 * d);
        c.style.setProperty("--f", f.toFixed(3));
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [measure]);

  const go = (dir: number) => {
    const { step } = measure();
    s.current.target += dir * step;
  };

  // Dragging with a mouse or finger. Window listeners (not pointer capture) so link clicks still work.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest("button")) return;
    const st = s.current;
    st.drag = true;
    st.moved = 0;
    st.target = st.pos;
    let x = e.clientX;
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - x;
      x = ev.clientX;
      st.moved += Math.abs(dx);
      st.target -= dx;
    };
    const up = () => {
      st.drag = false;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  const renderSet = (offset: number, hidden: boolean) =>
    projects.map((p, i) => {
      const external = p.live ?? p.github;
      return (
        <article
          key={`${hidden ? "b" : "a"}-${p.slug}`}
          ref={(el) => {
            cards.current[offset + i] = el;
          }}
          aria-hidden={hidden || undefined}
          className="group/card relative flex w-[min(400px,82vw)] shrink-0 flex-col rounded-3xl border bg-[#0d0e10] p-7 will-change-transform [border-color:color-mix(in_srgb,#e8384f_calc(var(--f,0)*100%),#26272b)] [box-shadow:0_0_calc(var(--f,0)*48px)_rgba(232,56,79,calc(var(--f,0)*.16))] [opacity:calc(.42+.58*var(--f,1))] [transform:scale(calc(.9+.1*var(--f,1)))]"
        >
          <div className="flex items-start justify-between gap-4">
            <p className="font-mono text-[11px] leading-relaxed tracking-[0.14em] text-crimson uppercase">{p.kind}</p>
            <Link
              href={`/work/${p.slug}`}
              tabIndex={hidden ? -1 : 0}
              aria-label={`Case study: ${p.title}`}
              className="text-xl text-crimson transition-transform duration-300 after:absolute after:inset-0 after:rounded-3xl group-hover/card:translate-x-1"
            >
              →
            </Link>
          </div>

          <h3 className="mt-3 text-[clamp(28px,2.6vw,36px)] leading-tight font-medium tracking-[-0.02em]">{p.title}</h3>
          <p className="mt-4 line-clamp-4 text-[16px] leading-relaxed text-muted">{p.summary}</p>

          {p.metrics.length > 0 && (
            <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-line pt-6">
              {p.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2.5 font-mono text-[10.5px] leading-snug tracking-[0.12em] text-dim uppercase">{m.label}</dt>
                  <dd className="text-[26px] leading-none font-medium tracking-[-0.02em]">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <ul className="mt-auto flex flex-wrap gap-2 pt-7">
            {p.stack.map((t) => (
              <li key={t} className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                {t}
              </li>
            ))}
          </ul>

          <div className="relative z-10 mt-6 flex items-center gap-6 font-mono text-xs tracking-[0.12em] uppercase">
            <Link
              href={`/work/${p.slug}`}
              tabIndex={hidden ? -1 : 0}
              className="border-b border-crimson pb-0.5 text-crimson transition-colors hover:text-fg"
            >
              Case study →
            </Link>
            {external && (
              <a
                href={external}
                target="_blank"
                rel="noreferrer"
                tabIndex={hidden ? -1 : 0}
                className="text-muted transition-colors hover:text-fg"
              >
                {p.live ? "Live site" : "Source"} ↗
              </a>
            )}
          </div>
        </article>
      );
    });

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Selected projects" onKeyDown={onKey}>
      <div
        ref={viewport}
        className="mt-12 -mx-5 touch-pan-y overflow-hidden py-6 select-none sm:-mx-12 [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]"
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          s.current.hover = true;
          syncPaused();
        }}
        onPointerLeave={() => {
          s.current.hover = false;
          syncPaused();
        }}
        onPointerDown={onPointerDown}
        onFocusCapture={() => {
          s.current.focus = true;
          syncPaused();
        }}
        onBlurCapture={() => {
          s.current.focus = false;
          syncPaused();
        }}
        onClickCapture={(e) => {
          // A drag that ends on a card must not open it.
          if (s.current.moved > 6) {
            e.preventDefault();
            e.stopPropagation();
            s.current.moved = 0;
          }
        }}
      >
        <div ref={track} className="relative flex w-max items-stretch" style={{ gap: GAP }}>
          {renderSet(0, false)}
          {renderSet(projects.length, true)}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-5 font-mono text-xs tracking-[0.12em] text-muted">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous project"
          className="size-11 rounded-full border border-[#3a3a40] bg-panel text-base text-fg transition-colors hover:border-crimson"
        >
          ‹
        </button>
        <span aria-live="off" className="w-44 text-center uppercase">
          {paused ? (
            "Paused"
          ) : (
            <>
              <span className="[@media(hover:none)]:hidden">Hover to pause</span>
              <span className="hidden [@media(hover:none)]:inline">Swipe to browse</span>
            </>
          )}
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
