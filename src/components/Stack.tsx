import { stack } from "@/content/stack";
import StackTooltip from "./StackTooltip";
import SplitHeading from "./SplitHeading";
import Reveal from "./Reveal";
import InfiniteSpiral from "./InfiniteSpiral";
import TechIcon from "./TechIcon";
import { Chapter } from "./ui";

export function StackHeader() {
  return (
    <section id="stack" className="relative border-t border-line pt-36" aria-labelledby="stack-title">
      <Reveal className="relative z-10 mx-auto max-w-[1360px] px-6 text-center sm:px-10">
        <Chapter no="03" label="The stack" />
        <SplitHeading
          id="stack-title"
          text="The stack"
          className="mt-5 font-display text-[clamp(52px,6vw,88px)] leading-[0.95] font-normal uppercase"
        />
        <p className="mx-auto mt-5 max-w-[560px] text-lg text-muted">Tools I reach for, from the database to the device.</p>
      </Reveal>

      {/* Screen readers get a plain list; the spiral below is decorative. */}
      <ul className="sr-only">
        {stack.map((t) => (
          <li key={t.name}>{t.name}</li>
        ))}
      </ul>

    </section>
  );
}

export function Spiral() {
  const items = stack.map((t) => ({
    id: t.name,
    label: t.name,
    node: (
      <div data-tech={t.name} data-note={t.note} className="flex size-full flex-col items-center justify-center gap-2.5">
        <TechIcon icon={t.icon} color={t.color} />
        <span className="text-xs tracking-[0.02em] whitespace-nowrap text-fg/80">{t.name}</span>
      </div>
    ),
  }));

  const common = {
    items,
    animationMode: "all" as const,
    speed: 0.45,
    cardsPerTurn: 8,
    centerScale: 1.15,
    edgeFade: 0.34,
    edgeBlur: 5,
    pauseOnHover: true,
  };

  return (
    <StackTooltip className="stack-spiral relative mt-24 h-[560px] sm:h-[760px]">
      {/* The component takes pixel sizes, so phones get a smaller, tighter helix. */}
      <div className="absolute inset-0 sm:hidden">
        <InfiniteSpiral {...common} radius={105} cardWidth={84} cardHeight={84} verticalSpacing={62} perspective={900} cardRadius={18} />
      </div>
      <div className="absolute inset-0 hidden sm:block">
        <InfiniteSpiral {...common} radius={270} cardWidth={112} cardHeight={112} verticalSpacing={74} perspective={1300} cardRadius={22} />
      </div>
    </StackTooltip>
  );
}
