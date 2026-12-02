import Image from "next/image";
import { profile } from "@/content/profile";
import { experience } from "@/content/experience";
import SplitHeading from "./SplitHeading";
import Reveal from "./Reveal";
import { Chapter, PillLink } from "./ui";

export default function About() {
  const current = experience.find((e) => e.end === null);
  const facts = [
    { label: "Role", value: profile.role },
    { label: "Currently", value: current ? `${current.company} · since ${current.start}` : "Open to opportunities" },
    { label: "Based in", value: `${profile.location} · ${profile.timezone}` },
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  ];

  return (
    <section id="about" className="mx-auto max-w-[1360px] px-6 pt-40 pb-36 sm:px-10">
      <Reveal>
        <Chapter no="01" label="About me" />
      </Reveal>
      <div className="mt-14 flex flex-wrap items-stretch gap-x-18 gap-y-14">
        <Reveal className="relative min-h-[520px] max-w-[520px] flex-[1_1_360px] overflow-hidden rounded-3xl border border-line">
          <Image
            src={profile.photos.about.src}
            alt={profile.photos.about.alt}
            fill
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover object-[55%_62%] contrast-105 grayscale-[.85] transition-[filter,transform] duration-700 hover:scale-[1.02] hover:grayscale-0"
          />
          <p className="absolute bottom-4 left-4 inline-flex items-center gap-2.5 rounded-full bg-ink/80 px-4 py-2.5 font-mono text-[11px] tracking-[0.1em] text-fg uppercase backdrop-blur">
            <span className="size-1.5 rounded-full bg-crimson" />
            {profile.photos.about.caption}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="flex min-w-0 flex-[1.3_1_440px] flex-col justify-between gap-10">
          <div>
            <SplitHeading
              text={`Hi, I’m ${profile.shortName}`}
              accent="."
              className="font-display text-[clamp(52px,6vw,88px)] leading-[0.95] font-normal uppercase"
            />
            <p className="mt-5 text-xl text-fg">
              {profile.name} — a {profile.role.toLowerCase()} from {profile.location}.
            </p>
            {profile.bio.map((p) => (
              <p key={p} className="mt-6 text-lg leading-[1.65] text-muted">
                {p}
              </p>
            ))}
          </div>

          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label} className="bg-panel px-6 py-5">
                <dt className="font-mono text-[11px] tracking-[0.14em] text-faint uppercase">{f.label}</dt>
                <dd className="mt-2.5 text-[17px] break-words">
                  {f.href ? (
                    <a href={f.href} className="transition-colors hover:text-crimson">
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-3">
            {profile.links.resume && (
              <PillLink href={profile.links.resume} download>
                Download résumé <span aria-hidden="true">↓</span>
              </PillLink>
            )}
            <PillLink href={profile.links.github} variant={profile.links.resume ? "ghost" : "solid"}>
              GitHub <span aria-hidden="true">↗</span>
            </PillLink>
            {profile.links.linkedin && (
              <PillLink href={profile.links.linkedin} variant="ghost">
                LinkedIn <span aria-hidden="true">↗</span>
              </PillLink>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
