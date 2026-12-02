import type { ProjectCover as Cover } from "@/lib/projects";

/** Illustrated placeholder covers until real screenshots are added. */
export default function ProjectCover({ cover }: { cover: Cover }) {
  if (cover === "guide") {
    return (
      <>
        <svg aria-hidden="true" viewBox="0 0 440 200" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <circle cx="330" cy="62" r="30" fill="#E8384F" />
          <path d="M0 200 L70 120 L120 150 L190 70 L240 120 L300 52 L360 116 L440 84 L440 200 Z" fill="#24262B" />
          <path d="M0 200 L90 156 L170 178 L260 134 L340 170 L440 140 L440 200 Z" fill="#1A1B1F" />
          <path d="M286 66 L300 52 L314 66 L306 63 L300 69 L294 63 Z" fill="#EDEBE6" />
        </svg>
        <span className="absolute top-4 left-4.5 inline-flex overflow-hidden rounded-full border border-[#3a3a40] font-mono text-[10px]">
          <span className="bg-fg px-2.5 py-1 text-ink">EN</span>
          <span className="px-2.5 py-1 text-muted">नेपाली</span>
        </span>
      </>
    );
  }
  if (cover === "shop") {
    return (
      <div aria-hidden="true" className="absolute inset-5.5 grid grid-cols-3 gap-2.5">
        {["#1E2025", "#24262B", "#1E2025", "#24262B", "#E8384F", "#24262B"].map((c, i) => (
          <div key={i} className="rounded-[10px]" style={{ background: c }} />
        ))}
      </div>
    );
  }
  if (cover === "dashboard") {
    return (
      <div aria-hidden="true" className="absolute inset-5.5 flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2.5">
          {["#1E2025", "#24262B", "#1E2025"].map((c, i) => (
            <div key={i} className="h-9 rounded-lg" style={{ background: c }} />
          ))}
        </div>
        <svg viewBox="0 0 400 110" preserveAspectRatio="none" className="min-h-0 flex-1 rounded-lg bg-[#1A1B1F]">
          <path d="M0 90 L50 70 L100 80 L150 40 L200 55 L250 25 L300 45 L350 15 L400 30" fill="none" stroke="#E8384F" strokeWidth="3" strokeLinejoin="round" />
          <path d="M0 100 L60 92 L120 96 L180 78 L240 84 L300 66 L400 72" fill="none" stroke="#3A3C44" strokeWidth="2" />
        </svg>
      </div>
    );
  }
  if (cover === "board") {
    return (
      <div aria-hidden="true" className="absolute inset-5.5 grid grid-cols-3 gap-3">
        {[[3, 1], [2, 2], [1, 0]].map(([n, hot], col) => (
          <div key={col} className="flex flex-col gap-2 rounded-xl bg-[#1A1B1F] p-2">
            {Array.from({ length: n }, (_, i) => (
              <span key={i} className="h-8 rounded-md" style={{ background: hot && i === 0 ? "#E8384F" : "#2A2C32" }} />
            ))}
          </div>
        ))}
      </div>
    );
  }
  if (cover === "chat") {
    return (
      <div aria-hidden="true" className="absolute inset-5.5 flex flex-col justify-center gap-2.5">
        <span className="h-9 w-[55%] rounded-2xl rounded-bl-sm bg-[#24262B]" />
        <span className="ml-auto h-9 w-[48%] rounded-2xl rounded-br-sm bg-[#E8384F]" />
        <span className="h-9 w-[38%] rounded-2xl rounded-bl-sm bg-[#24262B]" />
        <span className="ml-auto h-9 w-[60%] rounded-2xl rounded-br-sm bg-[#2E3037]" />
      </div>
    );
  }
  if (cover === "cms") {
    return (
      <div aria-hidden="true" className="absolute inset-5.5 flex gap-3">
        <div className="w-[28%] space-y-2 rounded-xl bg-[#1A1B1F] p-3">
          {[80, 60, 70, 50].map((w, i) => (
            <span key={i} className="block h-2 rounded-full" style={{ width: `${w}%`, background: i === 0 ? "#E8384F" : "#2E3037" }} />
          ))}
        </div>
        <div className="flex-1 space-y-2.5 rounded-xl bg-[#1E2025] p-4">
          <span className="block h-4 w-2/3 rounded bg-[#3A3C44]" />
          {[100, 94, 98, 70].map((w, i) => (
            <span key={i} className="block h-2 rounded-full bg-[#2A2C32]" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    );
  }
  if (cover === "mobile") {
    return (
      <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-[88%] w-[84px] flex-col items-center gap-3 rounded-[18px] border-2 border-[#3A3C44] bg-[#1A1B1F] p-3 pt-6">
          <span className="grid size-14 place-items-center rounded-full border-[5px] border-[#2E3037] border-t-[#E8384F]" />
          <span className="h-2 w-full rounded-full bg-[#2E3037]" />
          <span className="h-2 w-3/4 rounded-full bg-[#2E3037]" />
        </div>
      </div>
    );
  }
  return (
    <div aria-hidden="true" className="absolute inset-x-6.5 top-7.5 bottom-6 flex items-end gap-3">
      {[70, 45, 18, 88, 60, 76].map((h, i) => (
        <span key={i} className="flex-1 rounded-t-md" style={{ height: `${h}%`, background: h < 20 ? "#E8384F" : "#2A2C32" }} />
      ))}
    </div>
  );
}
