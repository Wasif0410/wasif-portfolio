"use client";

import { m } from "motion/react";

// A fixed, index-based tilt keeps the server and client render identical.
function startTilt(index: number) {
  return (((index * 37) % 11) - 5) * 3;
}

function hopTilt(index: number) {
  return index % 2 === 0 ? -6 : 6;
}

type HeroTitleProps = {
  lines: string[];
};

// The 3D sketch lettering from the original site, split into single letters
// so each one can drop in on load and hop when pointed at.
export function HeroTitle({ lines }: HeroTitleProps) {
  let letterIndex = 0;

  return (
    <h1 className="sketch-title sketch-title-hero hero-title">
      <span className="sr-only">{lines.join(" ")}</span>

      {lines.map((line) => (
        <span key={line} className="sketch-title-row hero-title-row" aria-hidden="true">
          {Array.from(line).map((letter) => {
            const index = letterIndex++;

            return (
              <m.span
                key={`${line}-${index}`}
                className="hero-letter"
                initial={{ opacity: 0, y: "-0.85em", rotate: startTilt(index) }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 17, delay: 0.12 + index * 0.055 }}
                whileHover={{ y: "-0.14em", rotate: hopTilt(index) }}
                whileTap={{ y: "-0.14em", rotate: hopTilt(index) }}
              >
                <span className="sketch-title-face" data-text={letter}>
                  {letter}
                </span>
              </m.span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
