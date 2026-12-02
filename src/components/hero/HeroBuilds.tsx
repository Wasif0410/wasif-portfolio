"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const STEP_MS = 1900;

type HeroBuildsProps = {
  words: readonly string[];
};

// "I build ___": the word slides through the list once, then settles back on
// the first one, so nothing on the first screen keeps moving forever.
export function HeroBuilds({ words }: HeroBuildsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const finished = step >= words.length;

  useEffect(() => {
    if (prefersReducedMotion || finished) return;

    const timer = window.setTimeout(() => setStep((current) => current + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [finished, prefersReducedMotion, step]);

  const word = words[step % words.length];
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <p className="hero-builds">
      <span className="sr-only">I build {words.join(", ")}.</span>

      <span aria-hidden="true">
        I build{" "}
        <span className="hero-builds-slot">
          <span className="hero-builds-sizer">{longest}</span>
          <AnimatePresence initial={false}>
            <m.span
              key={word}
              className="hero-builds-word"
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-110%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
            >
              <span className="marker">
                {word}
                {/* The marker is drawn per word, so it always matches the word's width. */}
                <m.span
                  className="marker-swipe"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1], delay: step === 0 ? 0.9 : 0.15 }}
                />
              </span>
            </m.span>
          </AnimatePresence>
        </span>
      </span>
    </p>
  );
}
