import { getGitHubActivity } from "@/lib/github";
import { profile } from "@/content/profile";
import Reveal from "./Reveal";
import SplitHeading from "./SplitHeading";
import { Chapter, PillLink } from "./ui";

const LEVEL = ["bg-[#15161a]", "bg-[#4a1b24]", "bg-[#8c2a3a]", "bg-[#c93349]", "bg-[#ff5a70]"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default async function GitHubActivity() {
  const a = await getGitHubActivity();
  if (!a) return null;

  // Calendar columns are weeks starting Sunday; pad the first week so days land on the right row.
  const pad = new Date(a.days[0].date + "T00:00:00Z").getUTCDay();
  const cells: (typeof a.days[number] | null)[] = [...Array<null>(pad).fill(null), ...a.days];
  const weeks = Math.ceil(cells.length / 7);
  const monthAt: Record<number, string> = {};
  let lastMonth = -1;
  let lastLabelAt = -10;
  for (let w = 0; w < weeks; w++) {
    const first = cells.slice(w * 7, w * 7 + 7).find(Boolean);
    if (!first) continue;
    const m = new Date(first.date + "T00:00:00Z").getUTCMonth();
    if (m !== lastMonth) {
      // A month that starts within 3 weeks of the previous label would overlap it, so skip the label.
      if (w - lastLabelAt >= 3) {
        monthAt[w] = MONTHS[m];
        lastLabelAt = w;
      }
      lastMonth = m;
    }
  }

  const stats = [
    { label: "Contributions", value: a.total, note: "last 12 months" },
    { label: "Current streak", value: a.currentStreak, note: "days" },
    { label: "Longest streak", value: a.longestStreak, note: "days" },
    ...(a.repos !== null ? [{ label: "Public repos", value: a.repos, note: "on GitHub" }] : []),
  ];

  return (
    <section id="github" className="mx-auto max-w-[1360px] px-6 pb-36 sm:px-10">
      <Reveal>
        <Chapter no="06" label="Open source" />
      </Reveal>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <SplitHeading
          text="On GitHub"
          className="font-display text-[clamp(52px,6vw,88px)] leading-[0.95] font-normal uppercase"
        />
        <PillLink href={profile.links.github} variant="ghost">
          @{a.user} <span aria-hidden="true">↗</span>
        </PillLink>
      </div>

      <Reveal delay={0.1} className="mt-12 rounded-3xl border border-line bg-panel p-6 sm:p-9">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="font-mono text-[11px] tracking-[0.14em] text-dim uppercase">{s.label}</dt>
              <dd className="mt-2 font-display text-[clamp(40px,4.4vw,60px)] leading-none">{s.value}</dd>
              <p className="mt-1.5 text-[13px] text-faint">{s.note}</p>
            </div>
          ))}
        </dl>

        {/* rtl wrapper starts the scroll at the newest week on narrow screens; the inner box is ltr again. */}
        <div className="mt-9 overflow-x-auto pb-2 [direction:rtl]">
          <div role="img" aria-label={`${a.total} GitHub contributions in the last year`} className="w-max [direction:ltr]">
            <div className="mb-2 grid auto-cols-[12px] grid-flow-col gap-1 font-mono text-[10px] text-faint" aria-hidden="true">
              {Array.from({ length: weeks }, (_, w) => (
                <span key={w} className="overflow-visible whitespace-nowrap">
                  {monthAt[w] ?? ""}
                </span>
              ))}
            </div>
            <div className="grid grid-flow-col grid-rows-7 gap-1" aria-hidden="true">
              {cells.map((d, i) =>
                d ? (
                  <span
                    key={d.date}
                    title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                    className={`size-3 rounded-[3px] ${LEVEL[d.level]}`}
                  />
                ) : (
                  <span key={`pad-${i}`} className="size-3" />
                ),
              )}
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2 font-mono text-[10px] text-faint" aria-hidden="true">
          Less
          {LEVEL.map((c) => (
            <span key={c} className={`size-3 rounded-[3px] ${c}`} />
          ))}
          More
        </div>
      </Reveal>
    </section>
  );
}
