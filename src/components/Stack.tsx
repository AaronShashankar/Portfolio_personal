import type { CSSProperties } from "react";
import { stack } from "@/content/stack";
import Reveal from "./Reveal";
import TechIcon from "./TechIcon";
import { Chapter } from "./ui";

/** Height of the gap between the spiral and the projects box; the laser spans it. */
export const LASER_GAP = 140;

function Laser() {
  return (
    <div aria-hidden="true" className="absolute top-0 left-1/2 z-0 w-0" style={{ height: `calc(100% + ${LASER_GAP}px)` }}>
      <div className="absolute inset-y-0 -left-[90px] w-[180px] bg-[linear-gradient(90deg,transparent,rgba(232,56,79,.1),transparent)]" />
      <div className="absolute inset-y-0 -left-px w-[3px] bg-[linear-gradient(180deg,rgba(255,160,175,0),#ff9aaa_18%,#ff6b7d_60%,#e8384f)] shadow-[0_0_10px_2px_rgba(232,56,79,.9),0_0_36px_10px_rgba(232,56,79,.35)]" />
      <div className="laser-drop absolute -left-0.5 h-[90px] w-[5px] rounded bg-[linear-gradient(180deg,transparent,#fff)]" />
      <div className="laser-drop absolute -left-0.5 h-[60px] w-[5px] rounded bg-[linear-gradient(180deg,transparent,#ffd3da)] [animation-delay:.55s]" />
      <div className="laser-drop absolute -left-0.5 h-10 w-[5px] rounded bg-[linear-gradient(180deg,transparent,#fff)] [animation-delay:1.1s]" />
    </div>
  );
}

export default function Stack() {
  const n = stack.length;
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

      <div className="relative mt-24 h-[560px] sm:h-[760px]">
        <Laser />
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
    </section>
  );
}
