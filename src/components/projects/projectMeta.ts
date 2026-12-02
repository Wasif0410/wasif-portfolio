import { projectCategories, type ProjectCategoryId } from "@/data/portfolio";

export const categoryLabel = Object.fromEntries(projectCategories.map(({ id, label }) => [id, label])) as Record<
  ProjectCategoryId,
  string
>;

/** Below this width the grid becomes a horizontal swipe carousel (keep in sync with projects.css). */
export const CAROUSEL_QUERY = "(max-width: 767.98px)";

// From 768px up, the first card's shape adapts to how many cards are showing,
// so the 3-column desktop grid (and the 2-column tablet grid) always ends on a full row:
//   n % 3 === 0 -> lead fills a 2x2 block   (n + 3 cells)
//   n % 3 === 2 -> lead spans 2 columns     (n + 1 cells)
//   n % 3 === 1 -> lead spans all 3 columns (n + 2 cells)
export function leadClasses(count: number) {
  const desktop = ["lg-square", "lg-banner", "lg-wide"][count % 3];
  const tablet = count % 2 === 1 ? " project-cell--md-wide" : "";
  return `project-cell--lead project-cell--${desktop}${tablet}`;
}
