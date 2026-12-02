import { getProjects } from "@/lib/projects";
import ProjectMarquee from "./ProjectMarquee";
import { LaserSurface } from "./LaserStage";
import SplitHeading from "./SplitHeading";
import { Chapter } from "./ui";

export default function Work() {
  // Send only card fields to the browser, not the full case-study text.
  const cards = getProjects().map((p) => ({
    slug: p.slug,
    title: p.title,
    kind: p.kind,
    summary: p.summary,
    stack: p.stack,
    github: p.github,
    backend: p.backend,
    live: p.live,
    metrics: p.metrics,
    order: p.order,
  }));

  return (
    <section id="work" className="relative z-[2] mx-auto mt-16 max-w-[1360px] px-4 sm:px-10">
      <LaserSurface className="relative overflow-hidden rounded-[32px] border border-[#26272b] bg-panel px-5 pt-18 pb-14 sm:px-12">
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div>
            <Chapter no="04" label="Selected work" />
            <SplitHeading
              text="The work"
              className="mt-5 font-display text-[clamp(52px,6vw,88px)] leading-[0.95] font-normal uppercase"
            />
          </div>
          <p className="max-w-[400px] leading-relaxed text-muted">
            Projects I’ve designed and built end to end. They drift on their own. Hover to pause, then use the arrows or drag to browse.
          </p>
        </div>

        <ProjectMarquee projects={cards} />
      </LaserSurface>
    </section>
  );
}
