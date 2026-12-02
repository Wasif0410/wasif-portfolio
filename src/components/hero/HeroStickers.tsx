"use client";

import { AnimatePresence, m } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { SketchArrow, SketchBolt, SketchSmiley, SketchStar } from "@/components/ui/Doodles";
import { experiences } from "@/data/portfolio";
import { useCoarsePointer } from "@/lib/useCoarsePointer";

const currentRole = experiences.find((experience) => experience.year.includes("Present"));

type StickerSpec = {
  id: string;
  // Placement lives in hero.css (.hero-sticker--<id>) so each breakpoint can
  // move stickers clear of the title.
  tilt: number;
  content: ReactNode;
  className?: string;
};

const stickers: StickerSpec[] = [
  { id: "ai", tilt: -8, className: "sticker tone-sun", content: "AI + ML" },
  {
    id: "now",
    tilt: 6,
    className: "sticker tone-mint",
    content: currentRole ? `Now @ ${currentRole.company}` : "Building",
  },
  { id: "rag", tilt: 5, className: "sticker tone-bubble", content: "RAG / LLMs" },
  { id: "city", tilt: -5, className: "sticker tone-sky", content: "Toronto, CA" },
  { id: "star", tilt: 12, className: "hero-doodle hero-doodle--sun", content: <SketchStar /> },
  { id: "smile", tilt: -10, className: "hero-doodle hero-doodle--tomato", content: <SketchSmiley /> },
  { id: "bolt", tilt: 8, className: "hero-doodle hero-doodle--sky", content: <SketchBolt /> },
];

// Decorative, draggable stickers scattered around the name.
export function HeroStickers() {
  const boundsRef = useRef<HTMLDivElement>(null);
  const [dragged, setDragged] = useState(false);
  // On touch screens the stickers are still decoration, but not draggable:
  // drag needs touch-action: none, which would trap a thumb scrolling the page.
  const coarse = useCoarsePointer();

  return (
    <div ref={boundsRef} className="hero-stickers" aria-hidden="true">
      {stickers.map((sticker, index) => (
        <m.div
          key={sticker.id}
          data-no-draw
          className={`hero-sticker hero-sticker--${sticker.id}`}
          initial={{ opacity: 0, scale: 0.4, rotate: sticker.tilt - 20 }}
          animate={{ opacity: 1, scale: 1, rotate: sticker.tilt }}
          transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.95 + index * 0.08 }}
          drag={!coarse}
          dragConstraints={boundsRef}
          dragElastic={0.18}
          dragTransition={{ bounceStiffness: 320, bounceDamping: 18 }}
          whileHover={coarse ? undefined : { scale: 1.07, rotate: 0 }}
          whileDrag={{ scale: 1.12, rotate: 0, zIndex: 5 }}
          onDragStart={() => setDragged(true)}
        >
          <span className={sticker.className}>{sticker.content}</span>
        </m.div>
      ))}

      <AnimatePresence>
        {dragged || coarse ? null : (
          <m.p
            key="hint"
            className="hero-drag-hint"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.2 } }}
            transition={{ delay: 1.8, duration: 0.35 }}
          >
            <SketchArrow className="hero-drag-arrow" />
            drag these around
          </m.p>
        )}
      </AnimatePresence>
    </div>
  );
}
