"use client";

import { ArrowDown } from "lucide-react";
import { m } from "motion/react";
import { HeroBuilds } from "@/components/hero/HeroBuilds";
import { HeroDrawingLayer } from "@/components/hero/HeroDrawingLayer";
import { HeroStickers } from "@/components/hero/HeroStickers";
import { HeroTitle } from "@/components/hero/HeroTitle";
import { markTakeoverJump } from "@/components/motion/useSectionRevealed";
import { heroBuilds, profile } from "@/data/portfolio";

const [firstName, lastName] = profile.name.split(" ");

function enterAfter(delay: number) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { type: "spring" as const, stiffness: 260, damping: 24, delay },
  };
}

export function Hero() {
  return (
    <HeroDrawingLayer>
      <section id="top" className="hero-section">
        <HeroStickers />

        <div className="hero-content">
          <m.div className="hero-badge-row" {...enterAfter(0)}>
            <div className="toon-badge">
              <span className="hero-status-dot" aria-hidden="true" />
              Online <span aria-hidden="true">&bull;</span> {profile.location}
            </div>
          </m.div>

          <HeroTitle lines={[firstName, lastName]} />

          <m.div className="hero-info" {...enterAfter(0.75)}>
            <p className="toon-label hero-role">
              {"// "}
              {profile.role}
            </p>
            <span className="toon-divider hero-divider" aria-hidden="true" />
            <div className="hero-copy">
              <HeroBuilds words={heroBuilds} />
              <p className="toon-copy hero-intro">{profile.intro}</p>
            </div>
          </m.div>

          <m.div className="hero-actions" {...enterAfter(0.9)}>
            <a href="#works" className="toon-btn toon-btn--ink" onClick={() => markTakeoverJump("works")}>
              See my projects
              <ArrowDown aria-hidden="true" className="h-4 w-4" strokeWidth={2.6} />
            </a>
            <a href={`mailto:${profile.email}`} className="toon-btn">
              Say hello
            </a>
          </m.div>
        </div>
      </section>
    </HeroDrawingLayer>
  );
}
