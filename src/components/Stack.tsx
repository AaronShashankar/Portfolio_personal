import type { CSSProperties } from "react";
import { stack } from "@/content/stack";
import Reveal from "./Reveal";
import TechIcon from "./TechIcon";
import { Chapter } from "./ui";

export function StackHeader() {
  return (
    <section id="stack" className="relative border-t border-line pt-36" aria-labelledby="stack-title">
      <Reveal className="relative z-10 mx-auto max-w-[1360px] px-6 text-center sm:px-10">
        <Chapter no="03" label="The stack" />
        <h2 id="stack-title" className="mt-5 font-display text-[clamp(52px,6vw,88px)] leading-[0.95] font-normal uppercase">
          The stack
        </h2>
        <p className="mx-auto mt-5 max-w-[560px] text-lg text-muted">Tools I reach for, from the database to the device.</p>
      </Reveal>

      {/* Screen readers get a plain list; the spiral below is decorative. */}
      <ul className="sr-only">
        {stack.map((t) => (
          <li key={t.name}>{t.name}</li>
        ))}
      </ul>

    </section>
  );
}

export function Spiral() {
  const n = stack.length;
  return (
    <>
      <div className="relative mt-24 h-[560px] sm:h-[760px]">
        <div
          aria-hidden="true"
          className="helix-stage absolute inset-0 z-[1] flex items-center justify-center [perspective:1300px] [--r:180px] sm:[--r:270px]"
        >
          <div className="scale-[.58] [transform-style:preserve-3d] sm:scale-100">
          <div className="[transform:rotateZ(-22deg)_rotateX(8deg)] [transform-style:preserve-3d]">
            <div className="helix relative size-0 [transform-style:preserve-3d]">
              {stack.map((t, i) => (
                <div
                  key={t.name}
                  className="absolute -top-14 -left-14 flex size-28 flex-col items-center justify-center gap-2.5 rounded-[22px] border border-line-strong bg-[#101114]"
                  style={
                    {
                      transform: `rotateY(${i * 40}deg) translateZ(var(--r)) translateY(${(i - n / 2) * 30}px)`,
                    } as CSSProperties
                  }
                >
                  <TechIcon icon={t.icon} color={t.color} />
                  <span className="text-xs tracking-[0.02em] whitespace-nowrap text-fg/80">{t.name}</span>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      </div>
    </>
  );
}
