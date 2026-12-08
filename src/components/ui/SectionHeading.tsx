"use client";

import { m, useInView, type Variants } from "motion/react";
import { useRef } from "react";
import { useSectionRevealed } from "@/components/motion/useSectionRevealed";
import type { Tone } from "@/data/portfolio";

type SectionHeadingProps = {
  number: string;
  title: string;
  tone?: Tone;
  inverted?: boolean;
};

const viewport = { once: true, amount: 0.6 } as const;

const numberVariants: Variants = {
  hidden: { scale: 0, rotate: -40 },
  shown: { scale: 1, rotate: -6 },
};
const titleVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  shown: { opacity: 1, y: 0 },
};
const ruleVariants: Variants = {
  hidden: { scaleX: 0 },
  shown: { scaleX: 1 },
};

// `sound` picks the comic sound effect (see playComicSfx in lib/comic-sfx);
// the burst itself shows the section's name, e.g. "ABOUT!".
type BurstConfig = { sound: string; tone: Tone; shape: number; tilt: number };

// One comic sound effect per home-page section, keyed by section number. The
// burst colour is picked to contrast with that section's own tone, which
// floods the panel behind it.
const sectionBursts: Record<string, BurstConfig> = {
  "01": { sound: "POW!", tone: "bubble", shape: 0, tilt: -7 }, // About: a friendly hello
  "02": { sound: "WHAM!", tone: "sun", shape: 1, tilt: 6 }, // Experience: hard work landing
  "03": { sound: "BOOM!", tone: "tomato", shape: 2, tilt: -5 }, // Projects: things shipped
  "04": { sound: "ZAP!", tone: "sky", shape: 3, tilt: 7 }, // Writing: ideas sparking
  "05": { sound: "KAPOW!", tone: "tomato", shape: 4, tilt: -6 }, // Skills: the power-ups
  "06": { sound: "DING!", tone: "mint", shape: 5, tilt: 5 }, // Education: the school bell
};

const fallbackSounds = ["BAM!", "POW!", "ZAP!", "WHAM!", "BOOM!"] as const;

// The word in the burst: the section's own title, shouted comic-style.
const burstWord = (title: string) => `${title.trim().toUpperCase()}!`;
const contrastTone: Record<Tone, Tone> = {
  sun: "tomato",
  tomato: "sun",
  sky: "sun",
  mint: "bubble",
  bubble: "sky",
};

// Any other heading still gets a stable sound and look, derived from its title.
function burstFor(number: string, title: string, tone: Tone): BurstConfig {
  const known = sectionBursts[number];
  if (known) return known;
  const hash = [...title].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return {
    sound: fallbackSounds[hash % fallbackSounds.length],
    tone: contrastTone[tone],
    shape: hash,
    tilt: hash % 2 === 0 ? -6 : 6,
  };
}

export function SectionHeading({ number, title, tone = "sun", inverted = false }: SectionHeadingProps) {
  const burst = burstFor(number, title, tone);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, viewport);
  // Wait for the section's comic takeover to reveal it, so the entrance plays
  // in the open rather than under the panel.
  const revealed = useSectionRevealed(ref);
  const state = inView && revealed ? "shown" : "hidden";

  return (
    <div
      ref={ref}
      className={`section-heading${inverted ? " section-heading--inverted" : ""}`}
      // Read by SectionTakeover, which plays this section's comic transition.
      data-takeover-word={burstWord(title)}
      data-takeover-sfx={burst.sound}
      data-takeover-burst={burst.tone}
      data-takeover-panel={tone}
      data-takeover-shape={burst.shape}
      data-takeover-tilt={burst.tilt}
      data-takeover-inverted={inverted}
    >
      <div className="section-heading-row">
        <m.span
          className={`section-heading-number tone-${tone}`}
          variants={numberVariants}
          initial="hidden"
          animate={state}
          transition={{ type: "spring", stiffness: 340, damping: 16 }}
          aria-hidden="true"
        >
          {number}
        </m.span>

        <m.h2
          className="section-heading-title"
          variants={titleVariants}
          initial="hidden"
          animate={state}
          transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.08 }}
        >
          {title}
        </m.h2>
      </div>

      <m.div
        className="section-heading-rule"
        variants={ruleVariants}
        initial="hidden"
        animate={state}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay: 0.15 }}
        aria-hidden="true"
      />
    </div>
  );
}
