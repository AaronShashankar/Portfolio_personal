"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

const word: Variants = {
  hidden: { y: "110%" },
  show: (i: number) => ({ y: 0, transition: { duration: 0.85, ease: [0.2, 0.7, 0.2, 1], delay: i * 0.09 } }),
};

/**
 * Section heading whose words rise into place one after another when scrolled into view.
 * `text` may contain "\n" for line breaks; `accent` is a trailing character shown in crimson.
 * The scroll trigger sits on the heading (not the words): a word translated out of its
 * clipping box has no visible area, so an observer on it would never fire.
 */
export default function SplitHeading({
  text,
  accent,
  className,
  id,
}: {
  text: string;
  accent?: string;
  className?: string;
  id?: string;
}) {
  const reduce = useReducedMotion();
  const lines = text.split("\n").map((l) => l.split(" "));
  let n = 0;

  return (
    <motion.h2
      id={id}
      className={className}
      aria-label={text.replace(/\n/g, " ") + (accent ?? "")}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      {lines.map((words, li) => (
        <span key={li} aria-hidden="true" className="block">
          {words.map((w, wi) => {
            const last = li === lines.length - 1 && wi === words.length - 1;
            return (
              <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span className="inline-block" variants={word} custom={n++}>
                  {w}
                  {last && accent && <span className="text-crimson">{accent}</span>}
                </motion.span>
                {wi < words.length - 1 && " "}
              </span>
            );
          })}
        </span>
      ))}
    </motion.h2>
  );
}
