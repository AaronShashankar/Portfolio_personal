import { getProjects } from "@/lib/projects";
import ProjectCarousel from "./ProjectCarousel";
import { LASER_GAP } from "./Stack";
import { Chapter } from "./ui";

export default function Work() {
  // Send only card fields to the browser, not the full case-study text.
  const cards = getProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    kind: p.kind,
    summary: p.summary,
    stack: p.stack,
    cover: p.cover,
    order: p.order,
  }));

  return (
    <section id="work" className="relative z-[2] mx-auto max-w-[1360px] px-4 sm:px-10" style={{ marginTop: LASER_GAP }}>
      <div className="relative overflow-hidden rounded-[32px] border border-[#26272b] bg-panel px-5 pt-18 pb-14 sm:px-12">
        {/* Where the laser lands */}
        <div
          aria-hidden="true"
          className="laser-splash pointer-events-none absolute -top-px left-1/2 h-[260px] w-[760px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,120,140,.55),rgba(232,56,79,.22)_32%,transparent_68%)]"
        />
        <div aria-hidden="true" className="absolute inset-x-[15%] -top-px h-px bg-[linear-gradient(90deg,transparent,#ff9aaa,transparent)]" />

        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <Chapter no="04" label="Selected work" />
            <h2 className="mt-5 font-display text-[clamp(52px,6vw,88px)] leading-[0.95] font-normal uppercase">The work</h2>
          </div>
          <p className="max-w-[400px] leading-relaxed text-muted">
            Projects I’ve designed and built end to end. Use the arrows, your keyboard, or swipe to move through them.
          </p>
        </div>

        <ProjectCarousel projects={cards} />
      </div>
    </section>
  );
}
