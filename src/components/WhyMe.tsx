import { reasons, reasonsIntro } from "@/content/reasons";
import Reveal from "./Reveal";
import { Chapter } from "./ui";

export default function WhyMe() {
  return (
    <section id="why" className="mx-auto max-w-[1360px] px-6 pt-44 pb-40 sm:px-10">
      <div className="flex flex-wrap gap-x-18 gap-y-12">
        <Reveal className="max-w-[440px] flex-[1_1_320px]">
          <Chapter no="05" label="Why me" />
          <h2 className="mt-6 font-display text-[clamp(72px,9vw,148px)] leading-[0.88] font-normal uppercase">
            Why
            <br />
            me<span className="text-crimson">?</span>
          </h2>
          <p className="mt-7 text-lg leading-relaxed text-muted">{reasonsIntro}</p>
        </Reveal>

        <div className="grid min-w-0 flex-[999_1_560px] grid-cols-1 gap-3.5 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08}>
              <div className="flex h-full min-h-[230px] flex-col gap-4.5 rounded-[22px] border border-line bg-panel p-7.5 transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-crimson">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[44px] leading-none text-[#2e2f35]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-crimson uppercase">{r.tag}</span>
                </div>
                <h3 className="mt-auto text-2xl font-medium tracking-[-0.02em]">{r.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
