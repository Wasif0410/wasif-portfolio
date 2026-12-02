"use client";

import { m, useInView, type Variants } from "motion/react";
import { useRef, type ReactNode } from "react";
import { useSectionRevealed } from "@/components/motion/useSectionRevealed";

type RevealVariant = "up" | "pop" | "left" | "right";

const offsets: Record<RevealVariant, Variants> = {
  up: { hidden: { opacity: 0, y: 28 }, shown: { opacity: 1, y: 0 } },
  pop: { hidden: { opacity: 0, scale: 0.88, rotate: -2 }, shown: { opacity: 1, scale: 1, rotate: 0 } },
  left: { hidden: { opacity: 0, x: -36 }, shown: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 36 }, shown: { opacity: 1, x: 0 } },
};

type RevealProps = {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
};

const viewport = { once: true, amount: 0.2 } as const;

// Plays a short entrance once, the first time the block scrolls into view.
// Inside a home section still hidden behind its comic takeover, it also waits
// for the section to be revealed; elsewhere (e.g. /writing) it doesn't wait.
export function Reveal({ children, variant = "up", delay = 0, className, as = "div" }: RevealProps) {
  const Component = m[as];
  // One ref type that fits every `as` option (div, li, article).
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const inView = useInView(ref, viewport);
  const revealed = useSectionRevealed(ref);

  return (
    <Component
      ref={ref}
      className={className}
      variants={offsets[variant]}
      initial="hidden"
      animate={inView && revealed ? "shown" : "hidden"}
      transition={{ type: "spring", stiffness: 260, damping: 24, delay }}
    >
      {children}
    </Component>
  );
}
