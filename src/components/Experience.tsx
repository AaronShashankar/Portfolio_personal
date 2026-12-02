import { experience } from "@/content/experience";
import Reveal from "./Reveal";
import { Chapter } from "./ui";

export default function Experience() {
  return (
    <section id="experience" className="border-b border-line bg-panel">
     <div className="mx-auto max-w-[1360px] px-6 pt-28 pb-40 sm:px-10">
      <Reveal>
        <Chapter no="02" label="Experience" />
      </Reveal>

      {experience.map((job) => (
        <div key={`${job.company}-${job.start}`} className="mt-14 flex flex-wrap gap-x-18 gap-y-10">
          <Reveal className="max-w-[360px] flex-[1_1_280px]">
            <p className="font-display text-[clamp(64px,7vw,112px)] leading-[0.9]">
              {job.start}
              <br />
              <span className="text-[#3a3a40]">— {job.end ?? "Now"}</span>
            </p>
            {job.end === null && (
              <p className="mt-6 inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.1em] text-dim">
                <span className="pulse-red size-2 rounded-full bg-crimson" />
                CURRENT ROLE
              </p>
            )}
          </Reveal>

          <Reveal delay={0.1} className="min-w-0 flex-[999_1_560px] rounded-3xl border border-line bg-ink p-7 sm:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 className="text-[32px] font-medium tracking-[-0.02em]">{job.role}</h3>
              {job.companyUrl ? (
                <a
                  href={job.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[13px] text-dim underline decoration-line-strong underline-offset-4 transition-colors hover:text-crimson hover:decoration-crimson"
                >
                  {job.company} ↗
                </a>
              ) : (
                <span className="font-mono text-[13px] text-dim">{job.company}</span>
              )}
            </div>
            <p className="mt-2.5 text-muted">{job.product}</p>

            <ol className="mt-10 border-t border-line">
              {job.highlights.map((h, i) => (
                <li
                  key={h.tag}
                  className="group grid grid-cols-[40px_1fr] gap-x-4 gap-y-1 border-b border-line py-6 sm:grid-cols-[48px_150px_1fr]"
                >
                  <span className="font-display text-2xl leading-none text-[#3a3a40] transition-colors group-hover:text-crimson">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-dim uppercase sm:pt-1.5">{h.tag}</span>
                  <p className="col-start-2 text-[16px] leading-relaxed text-[#c9c7c1] sm:col-start-3">{h.text}</p>
                </li>
              ))}
            </ol>

            {job.also && (
              <div className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-dashed border-[#26272b] pt-5.5">
                <span className="font-mono text-[11px] tracking-[0.14em] text-faint">ALSO</span>
                <span className="text-[15px] text-muted">{job.also}</span>
              </div>
            )}
          </Reveal>
        </div>
      ))}
     </div>
    </section>
  );
}
