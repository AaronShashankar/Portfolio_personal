import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { IconType } from "react-icons";
import { TbBrandGithub, TbBriefcase, TbBulb, TbLayoutGrid, TbStack2, TbUser } from "react-icons/tb";

const CHAPTER_ICONS: Record<string, IconType> = {
  "01": TbUser,
  "02": TbBriefcase,
  "03": TbStack2,
  "04": TbLayoutGrid,
  "05": TbBulb,
  "06": TbBrandGithub,
};

/** Section eyebrow: a small icon tile, a crimson rule, and "01 / ABOUT ME". */
export function Chapter({ no, label, className = "" }: { no: string; label: string; className?: string }) {
  const Icon = CHAPTER_ICONS[no] ?? TbUser;
  return (
    <p className={`flex items-center gap-3.5 font-mono text-xs tracking-[0.14em] text-dim uppercase ${className}`}>
      <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg border border-line-strong bg-panel text-crimson">
        <Icon size={17} />
      </span>
      <span aria-hidden="true" className="h-px w-10 bg-crimson" />
      <span className="text-fg">{no}</span>
      <span aria-hidden="true">/</span>
      {label}
    </p>
  );
}

type ButtonProps = { href: string; children: ReactNode; variant?: "solid" | "ghost"; className?: string } & Omit<
  ComponentProps<"a">,
  "href"
>;

/** Pill button. Internal links use next/link; external ones open as normal anchors. */
export function PillLink({ href, children, variant = "solid", className = "", ...rest }: ButtonProps) {
  const base =
    "inline-flex h-12 items-center gap-3 rounded-full px-6 text-[15px] transition-colors duration-200";
  const look =
    variant === "solid"
      ? "bg-fg font-semibold text-ink hover:bg-crimson"
      : "border border-[#3a3a40] bg-ink/70 font-medium text-fg backdrop-blur hover:border-fg";
  const cls = `${base} ${look} ${className}`;
  const external = /^(https?:|mailto:)/.test(href) || href.endsWith(".pdf");
  if (external) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
