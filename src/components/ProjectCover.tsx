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
  return (
    <div aria-hidden="true" className="absolute inset-x-6.5 top-7.5 bottom-6 flex items-end gap-3">
      {[70, 45, 18, 88, 60, 76].map((h, i) => (
        <span key={i} className="flex-1 rounded-t-md" style={{ height: `${h}%`, background: h < 20 ? "#E8384F" : "#2A2C32" }} />
      ))}
    </div>
  );
}
