import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getProject, getProjects } from "@/lib/projects";
import ProjectCover from "@/components/ProjectCover";
import { PillLink } from "@/components/ui";

// Static export: only the projects in src/content/projects exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <main className="mx-auto max-w-[960px] px-6 pt-10 pb-32 sm:px-10">
      <Link href="/#work" className="font-mono text-xs tracking-[0.14em] text-dim transition-colors hover:text-crimson">
        ← BACK TO ALL WORK
      </Link>
      {/* The slug is URL data, so the project itself streams in behind Suspense. */}
      <Suspense fallback={<CaseSkeleton />}>
        <ProjectContent params={params} />
      </Suspense>
    </main>
  );
}

function CaseSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="mt-16 h-3 w-32 rounded bg-line" />
      <div className="mt-5 h-20 w-3/4 rounded-lg bg-line" />
      <div className="mt-6 h-5 w-2/3 rounded bg-line" />
      <div className="mt-14 h-[clamp(220px,40vw,420px)] rounded-3xl bg-panel" />
    </div>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getProjects();
  const next = all[(all.indexOf(project) + 1) % all.length];

  return (
    <>
      <p className="mt-16 font-mono text-xs tracking-[0.14em] text-crimson uppercase">{project.kind}</p>
      <h1 className="mt-4 font-display text-[clamp(56px,8vw,112px)] leading-[0.92] font-normal uppercase">{project.title}</h1>
      <p className="mt-6 max-w-[640px] text-xl leading-relaxed text-muted">{project.summary}</p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {project.live && <PillLink href={project.live}>Live site ↗</PillLink>}
        {project.github && (
          <PillLink href={project.github} variant={project.live ? "ghost" : "solid"}>
            {project.backend ? "Frontend code" : "Source code"} ↗
          </PillLink>
        )}
        {project.backend && (
          <PillLink href={project.backend} variant="ghost">
            Backend code ↗
          </PillLink>
        )}
        <span className="ml-1 font-mono text-xs text-dim">{project.stack.join(" · ")}</span>
      </div>

      <div className="relative mt-14 h-[clamp(220px,40vw,420px)] overflow-hidden rounded-3xl border border-line bg-[#131418]">
        <ProjectCover cover={project.cover} />
      </div>

      <article className="case-body mt-6">
        <MDXRemote source={project.body} />
      </article>

      <Link
        href={`/work/${next.slug}`}
        className="group mt-24 flex items-end justify-between gap-6 border-t border-line pt-8 transition-colors hover:border-crimson"
      >
        <span>
          <span className="block font-mono text-xs tracking-[0.14em] text-dim">NEXT PROJECT</span>
          <span className="mt-3 block font-display text-[clamp(40px,5vw,72px)] leading-none uppercase transition-colors group-hover:text-crimson">
            {next.title}
          </span>
        </span>
        <span aria-hidden="true" className="text-3xl transition-transform group-hover:translate-x-2">
          →
        </span>
      </Link>
    </>
  );
}
