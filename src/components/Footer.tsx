import Link from "next/link";
import { profile } from "@/content/profile";
import { stack } from "@/content/stack";
import WaveLettering from "./WaveLettering";
import { PillLink } from "./ui";

export default function Footer() {
  const waveText = `${profile.name} · ${profile.role} · ${profile.location} · ${stack.map((t) => t.name).join(" · ")} · `.toUpperCase();
  const socials = [
    { label: "GitHub", href: profile.links.github },
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "Instagram", href: profile.links.instagram },
    { label: "Résumé", href: profile.links.resume },
  ].filter((s) => s.href);

  return (
    <footer id="contact" className="relative min-h-[760px] overflow-hidden border-t border-line">
      <WaveLettering text={waveText} />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_45%,rgba(7,7,8,.92),rgba(7,7,8,.55)_60%,rgba(7,7,8,0))]"
      />
      <div className="relative mx-auto box-border flex min-h-[760px] max-w-[1360px] flex-col items-center px-6 pt-36 pb-9 text-center sm:px-10">
        <p className="font-mono text-xs tracking-[0.14em] text-dim">HAVE AN IDEA? · नमस्ते</p>
        <h2 className="mt-5.5 font-display text-[clamp(56px,9vw,150px)] leading-[0.9] font-normal uppercase">
          Let’s build
          <br />
          it <span className="text-crimson">together.</span>
        </h2>
        <PillLink href={`mailto:${profile.email}`} className="mt-11 h-15 max-w-full px-7.5 text-base break-all sm:text-lg">
          {profile.email} <span aria-hidden="true">→</span>
        </PillLink>

        <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line pt-6 font-mono text-xs tracking-[0.1em] uppercase">
          <nav aria-label="Social" className="flex flex-wrap gap-6">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-crimson">
                {s.label} ↗
              </a>
            ))}
          </nav>
          <span className="text-faint">
            © 2026 {profile.name} · Made in {profile.location}
          </span>
          <Link href="#top" className="text-muted transition-colors hover:text-crimson">
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
