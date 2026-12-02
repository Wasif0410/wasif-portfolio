"use client";

import { m } from "motion/react";
import { useRef } from "react";
import { projectCategories, type Project, type ProjectCategoryId } from "@/data/portfolio";

export type ProjectFilter = "all" | ProjectCategoryId;

type ProjectFiltersProps = {
  pool: readonly Project[];
  active: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
};

type FilterOption = { id: ProjectFilter; label: string; count: number };

// On phones the chips sit in one row that scrolls sideways; a tapped chip is
// brought fully into view.
export function ProjectFilters({ pool, active, onChange }: ProjectFiltersProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const options: FilterOption[] = [
    { id: "all", label: "All", count: pool.length },
    ...projectCategories.map(({ id, label }) => ({
      id,
      label,
      count: pool.filter((project) => project.category === id).length,
    })),
  ];
  // Categories with nothing in them get no chip.
  const filters = options.filter((option) => option.count > 0);

  function reveal(chip: HTMLElement) {
    const row = rowRef.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const edge = 16;
    const left = chip.offsetLeft - edge;
    const right = chip.offsetLeft + chip.offsetWidth + edge - row.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduce ? "auto" : "smooth";
    if (left < row.scrollLeft) row.scrollTo({ left, behavior });
    else if (right > row.scrollLeft) row.scrollTo({ left: right, behavior });
  }

  return (
    <m.div ref={rowRef} layoutScroll className="project-filters" role="group" aria-label="Filter projects by type">
      {filters.map(({ id, label, count }) => {
        const isActive = active === id;

        return (
          <button
            key={id}
            type="button"
            aria-pressed={isActive}
            className={`project-filter${isActive ? " is-active" : ""}`}
            onClick={(event) => {
              onChange(id);
              reveal(event.currentTarget);
            }}
          >
            {isActive ? (
              <m.span
                layoutId="project-filter-pill"
                className="project-filter-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            ) : null}
            <span className="project-filter-label">{label}</span>
            <span className="project-filter-count">{count}</span>
          </button>
        );
      })}
    </m.div>
  );
}
