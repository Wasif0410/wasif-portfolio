"use client";

import { ChevronDown } from "lucide-react";
import { m, useScroll, useSpring } from "motion/react";
import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { experiences, Tone } from "@/data/portfolio";

type Experience = (typeof experiences)[number];

const tones: Tone[] = ["sun", "sky", "mint", "bubble", "tomato"];

function ExperienceItem({ experience, index }: { experience: Experience; index: number }) {
  const { year, company, logo, role, description, bullets } = experience;
  const tone = tones[index % tones.length];
  const isCurrent = year.includes("Present");
  // Phones only: the description and tags fold away behind "Details" so the
  // roles scan as a short list. From 768px up the toggle is hidden and the
  // details always show (see experience.css).
  const [open, setOpen] = useState(false);
  const detailsId = useId();

  return (
    <li className="timeline-item">
      <m.span
        className={`timeline-node tone-${tone}`}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 16 }}
        aria-hidden="true"
      />

      <m.article
        className="exp-card"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ type: "spring", stiffness: 240, damping: 24 }}
      >
        <header className="exp-card-head">
          <div className="exp-logo">
            <Image src={logo} alt={`${company} logo`} width={72} height={72} sizes="72px" />
          </div>

          <div className="exp-title">
            <h3 className="exp-company">{company}</h3>
            <p className="exp-role">{role}</p>
          </div>

          <div className="exp-meta">
            <span className={`sticker exp-year tone-${tone}`}>{year}</span>
            {isCurrent ? <span className="exp-now">Now</span> : null}
            <button
              type="button"
              className="exp-toggle"
              aria-expanded={open}
              aria-controls={detailsId}
              onClick={() => setOpen((value) => !value)}
            >
              Details
              <span className="sr-only"> about {company}</span>
              <ChevronDown aria-hidden="true" className="exp-toggle-icon" strokeWidth={2.8} />
            </button>
          </div>
        </header>

        <div id={detailsId} className="exp-details" data-open={open}>
          <div className="exp-details-inner">
            <p className="toon-copy exp-description">{description}</p>

            <ul className="exp-tags">
              {bullets.map((bullet) => (
                <li key={bullet} className="toon-tag exp-tag">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </m.article>
    </li>
  );
}

export function ExperienceTimeline({ items }: { items: readonly Experience[] }) {
  const timelineRef = useRef<HTMLDivElement>(null);

  // The ink line fills down the rail as the list scrolls past. Under reduced
  // motion, CSS shows it full; branching here would make the server and
  // browser render different styles (a hydration mismatch).
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  return (
    <div ref={timelineRef} className="timeline">
      <div className="timeline-rail" aria-hidden="true">
        <m.div className="timeline-rail-fill" style={{ scaleY: fill }} />
      </div>

      <ol className="timeline-list">
        {items.map((experience, index) => (
          <ExperienceItem key={`${experience.year}-${experience.company}`} experience={experience} index={index} />
        ))}
      </ol>
    </div>
  );
}
