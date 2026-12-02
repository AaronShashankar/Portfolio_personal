import { stack } from "@/content/stack";

const EXTRA = ["End-to-end encryption", "Web + mobile", "Tests & docs", "Kathmandu"];

/** Slow ticker under the hero: ties the hero to the sections below and repeats what I build with. */
export default function Marquee() {
  const words = [...stack.map((t) => t.name), ...EXTRA];
  const row = (
    <ul className="flex shrink-0 items-center">
      {words.map((w) => (
        <li key={w} className="flex items-center font-display text-[clamp(28px,3.4vw,44px)] leading-none tracking-wide whitespace-nowrap text-[#34353b] uppercase">
          {w}
          <span aria-hidden="true" className="mx-7 size-2 rotate-45 bg-crimson" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee relative overflow-hidden border-y border-line bg-panel py-7" aria-label="Technologies and strengths">
      <div className="marquee-track flex w-max" aria-hidden="true">
        {row}
        {row}
      </div>
      <span className="sr-only">{words.join(", ")}</span>
    </div>
  );
}
