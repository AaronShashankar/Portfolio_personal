import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** "01 CHAPTER · ABOUT ME" eyebrow used at the top of each section. */
export function Chapter({ no, label, className = "" }: { no: string; label: string; className?: string }) {
  return (
    <p className={`font-mono text-xs tracking-[0.14em] text-dim uppercase ${className}`}>
      <span className="mr-3.5 align-[-6px] font-display text-[44px] tracking-normal text-crimson">{no}</span>
      Chapter · {label}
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
