"use client";

import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode, type RefObject } from "react";
import LaserFlow from "./LaserFlow";

const SurfaceContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

/**
 * Wraps the spiral and the projects box. A WebGL laser drops from the top centre of this
 * area and lands on whichever child is rendered as <LaserSurface>. The canvas is only
 * mounted once the area scrolls into view, so the drop-in animation is actually seen.
 */
export default function LaserStage({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "webgl" | "fallback">("idle");

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const gl = document.createElement("canvas").getContext("webgl2");
        setState(gl ? "webgl" : "fallback");
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <SurfaceContext.Provider value={surfaceRef}>
      <div ref={stageRef} className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          {state === "webgl" && (
            <LaserFlow
              surfaceRef={surfaceRef}
              beamPosition={0.5}
              color="#e8384f"
              intensity={1.5}
              beamWidth={1.2}
              flare={1.3}
              spread={1.4}
              spill={0.8}
              fog={0.18}
              dust={1.2}
              speed={1}
            />
          )}
          {state === "fallback" && (
            <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[linear-gradient(180deg,transparent,#ff6b7d_20%,#e8384f)] shadow-[0_0_18px_4px_rgba(232,56,79,.6)]" />
          )}
        </div>
        <div className="relative z-[1]">{children}</div>
      </div>
    </SurfaceContext.Provider>
  );
}

/** The element the laser lands on. Must be rendered inside <LaserStage>. */
export function LaserSurface(props: ComponentProps<"div">) {
  const ref = useContext(SurfaceContext);
  return <div ref={ref} {...props} />;
}
