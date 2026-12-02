import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/content/profile";
import DotGrid from "./DotGrid";
import { PillLink } from "./ui";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

const NAV = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#work", label: "Work" },
];

function Loader() {
  return (
    <div
      aria-hidden="true"
      className="loader pointer-events-none absolute inset-0 z-30 flex flex-col justify-between p-6 font-mono text-[11px] tracking-[0.14em] text-faint sm:p-8"
    >
      <div className="flex justify-between">
        <span>OPENING PORTFOLIO</span>
        <span>EN · नेपाली</span>
      </div>
      <div className="flex flex-col items-center gap-12">
        <p className="font-display text-[clamp(90px,15vw,230px)] leading-[0.9] text-fg">
          {profile.shortName.toUpperCase()}
          <span className="text-crimson">.</span>
        </p>
        <div className="w-[min(640px,80%)]">
          <div className="flex justify-between text-dim">
            <span>LOADING EXPERIENCE</span>
            <span className="loader-count" />
          </div>
          <div className="mt-3 h-[3px] bg-line">
            <div className="loader-bar h-[3px] bg-fg" />
          </div>
        </div>
      </div>
      <div className="flex justify-between">
        <span>BASED IN {profile.location.toUpperCase()}</span>
        <span>{profile.name.split(" ").slice(0, 2).join(" ").toUpperCase()}</span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[max(100svh,820px)] overflow-hidden border-b border-line">
      <DotGrid />
      <Loader />

      <header className="hero-fade relative z-20 flex justify-center px-4 pt-5" style={delay("0s")}>
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 rounded-full border border-[#26272b] bg-[#0e0f11]/85 py-2 pr-2 pl-5 text-xs tracking-[0.1em] backdrop-blur"
        >
          <Link href="#top" className="font-display text-lg tracking-[0.04em]">
            {profile.shortName.toUpperCase()}
            <span className="text-crimson">.</span>
          </Link>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hidden text-muted uppercase transition-colors hover:text-crimson sm:inline">
              {n.label}
            </Link>
          ))}
          <a
            href={profile.links.resume || `mailto:${profile.email}`}
            className="rounded-full bg-fg px-4 py-2.5 font-semibold text-ink transition-colors hover:bg-crimson"
          >
            {profile.links.resume ? "RÉSUMÉ" : "CONTACT"}
          </a>
        </nav>
      </header>

      <div className="hero-fade relative z-20 mx-auto mt-10 max-w-[1360px] px-6 sm:px-10" style={delay(".1s")}>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line pb-4 font-mono text-[11px] tracking-[0.14em] text-dim uppercase">
          <span className="inline-flex items-center gap-3.5">
            <span className="h-px w-9 bg-[#4a4a50]" />
            {profile.name}
          </span>
          <span className="inline-flex gap-6">
            <span>Based in {profile.location}</span>
            {profile.availableForWork && (
              <span className="inline-flex items-center gap-2 text-go">
                <span className="pulse-go size-[7px] rounded-full bg-go" />
                Available for work
              </span>
            )}
          </span>
        </div>
      </div>

      <div className="hero-photo absolute top-36 right-1/2 z-10 aspect-square w-[min(80vw,420px)] translate-x-1/2 [mask-image:linear-gradient(to_bottom,black_62%,transparent)] md:top-auto md:right-[2vw] md:bottom-0 md:w-[min(46vw,640px)] md:translate-x-0 md:[mask-image:none]">
        <div aria-hidden="true" className="absolute top-[14%] left-1/2 aspect-square w-[64%] -translate-x-1/2 rounded-full bg-crimson" />
        <Image
          src={profile.photos.hero.src}
          alt={profile.photos.hero.alt}
          fill
          priority
          sizes="(min-width: 768px) 46vw, 88vw"
          className="object-contain object-bottom contrast-[1.12] grayscale"
        />
      </div>

      <div className="absolute inset-x-0 bottom-14 z-20 mx-auto max-w-[1360px] px-6 sm:px-10">
        <h1 className="font-display text-[clamp(60px,10.4vw,168px)] leading-[0.9] font-normal uppercase">
          <span className="hero-rise block" style={delay(".1s")}>
            {profile.headline[0]}
          </span>
          <span className="hero-rise block text-[#5e5e66]" style={delay(".25s")}>
            {profile.headline[1].replace(/\.$/, "")}
            <span className="text-crimson">.</span>
          </span>
        </h1>
        <div
          className="hero-rise mt-8 flex flex-wrap items-end gap-x-12 gap-y-7"
          style={delay(".4s")}
        >
          <p className="max-w-[460px] text-lg leading-relaxed text-muted">{profile.heroIntro}</p>
          <div className="flex flex-wrap gap-3">
            <PillLink href="#work">
              View selected work <span aria-hidden="true">↘</span>
            </PillLink>
            <PillLink href="#about" variant="ghost">
              My profile <span aria-hidden="true">↗</span>
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}
