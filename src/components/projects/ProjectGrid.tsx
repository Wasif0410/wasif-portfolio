"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useState } from "react";
import { projects } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilters, type ProjectFilter } from "./ProjectFilters";
import { CAROUSEL_QUERY, leadClasses } from "./projectMeta";
import { useCarousel, useMediaQuery } from "./useCarousel";

type ProjectGridProps = {
  /** Accessible name for the list (and the carousel on phones). */
  label: string;
  /** Show only the first N projects, in data order. */
  limit?: number;
  /** Show the filter chips. */
  filterable?: boolean;
};

const cardTransition = { type: "spring", stiffness: 260, damping: 26 } as const;

// A bento grid from 768px up (first card shaped so every row is full) and a
// horizontal scroll-snap carousel below it. Same markup for both; CSS switches.
export function ProjectGrid({ label, limit, filterable = false }: ProjectGridProps) {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const pool = limit ? projects.slice(0, limit) : projects;
  const visible = filter === "all" ? pool : pool.filter((project) => project.category === filter);
  const count = visible.length;

  const isCarousel = useMediaQuery(CAROUSEL_QUERY);
  const { trackRef, index: position, goTo, reset, onScroll, onKeyDown } = useCarousel(count);

  function chooseFilter(next: ProjectFilter) {
    setFilter(next);
    reset();
  }

  // Grid: each card rises in as it scrolls into view and reflows when filtered.
  // Carousel: cards are simply shown; off-screen ones sit beside the track, not below it.
  const cardMotion = isCarousel
    ? { animate: { opacity: 1, y: 0 } }
    : { layout: true, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 } };

  return (
    <div className="projects">
      {filterable ? (
        <>
          <ProjectFilters pool={pool} active={filter} onChange={chooseFilter} />
          <p className="sr-only" aria-live="polite">
            Showing {count} {count === 1 ? "project" : "projects"}
          </p>
        </>
      ) : null}

      <m.div
        ref={trackRef}
        layoutScroll
        className="project-track"
        onScroll={onScroll}
        {...(isCarousel
          ? {
              role: "region",
              "aria-roledescription": "carousel",
              "aria-label": label,
              tabIndex: 0,
              onKeyDown,
            }
          : {})}
      >
        <m.ul layout={!isCarousel} className="project-grid" aria-label={isCarousel ? undefined : label}>
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => {
              const isLead = index === 0;

              return (
                <m.li
                  key={project.title}
                  data-carousel-cell=""
                  className={`project-cell${isLead ? ` ${leadClasses(count)}` : ""}`}
                  initial={{ opacity: 0, y: 32 }}
                  exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.18 } }}
                  transition={cardTransition}
                  {...cardMotion}
                >
                  <ProjectCard project={project} isLead={isLead} />
                </m.li>
              );
            })}
          </AnimatePresence>
        </m.ul>
      </m.div>

      {count > 1 ? (
        <div className="project-carousel-controls">
          <button
            type="button"
            className="project-carousel-btn"
            aria-label="Previous project"
            aria-disabled={position === 0}
            onClick={() => goTo(position - 1)}
          >
            <ArrowLeft aria-hidden="true" className="h-5 w-5" strokeWidth={2.8} />
          </button>

          <div className="project-carousel-status">
            <p className="project-carousel-count" aria-live="polite" aria-atomic="true">
              <span className="sr-only">Project </span>
              {position + 1}
              <span aria-hidden="true"> / </span>
              <span className="sr-only"> of </span>
              {count}
            </p>
            <span className="project-carousel-bar" aria-hidden="true">
              <span style={{ width: `${((position + 1) / count) * 100}%` }} />
            </span>
          </div>

          <button
            type="button"
            className="project-carousel-btn"
            aria-label="Next project"
            aria-disabled={position === count - 1}
            onClick={() => goTo(position + 1)}
          >
            <ArrowRight aria-hidden="true" className="h-5 w-5" strokeWidth={2.8} />
          </button>
        </div>
      ) : null}
    </div>
  );
}
