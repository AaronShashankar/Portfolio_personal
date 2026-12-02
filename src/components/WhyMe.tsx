import { reasons, reasonsIntro } from "@/content/reasons";
import SplitHeading from "./SplitHeading";
import Reveal from "./Reveal";
import { Chapter } from "./ui";

export default function WhyMe() {
  return (
    <section id="why" className="mx-auto max-w-[1360px] px-6 pt-44 pb-40 sm:px-10">
      <div className="flex flex-wrap gap-x-18 gap-y-12">
        <Reveal className="max-w-[440px] flex-[1_1_320px]">
          <Chapter no="05" label="Why me" />
          <SplitHeading
            text={"Why\nme"}
            accent="?"
            className="mt-6 font-display text-[clamp(72px,9vw,148px)] leading-[0.88] font-normal uppercase"
          />
          <p className="mt-7 text-lg leading-relaxed text-muted">{reasonsIntro}</p>
        </Reveal>

        <ol className="min-w-0 flex-[999_1_560px] border-t border-line">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <li className="group grid grid-cols-[56px_1fr] gap-x-5 border-b border-line py-9 sm:grid-cols-[88px_1fr]">
                <span className="font-display text-[44px] leading-none text-[#3a3a40] transition-colors duration-300 group-hover:text-crimson sm:text-[64px]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-dim uppercase">{r.tag}</span>
                  <h3 className="mt-2.5 text-[clamp(24px,2.4vw,32px)] leading-tight font-medium tracking-[-0.02em]">{r.title}</h3>
                  <p className="mt-3 max-w-[520px] text-[16px] leading-relaxed text-muted">{r.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
