import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import { ProjectGrid } from "./ProjectGrid";

// How many projects the home page shows before "See all".
const HOME_PROJECT_COUNT = 4;

// The home page's #works block: the strongest few projects, then a link to /projects.
export function ProjectsPreview() {
  return (
    <>
      <ProjectGrid label="Featured projects" limit={HOME_PROJECT_COUNT} />
      <div className="projects-more">
        <Link href="/projects" className="toon-btn toon-btn--sun projects-more-link">
          See all {projects.length} projects
          <ArrowRight aria-hidden="true" className="projects-more-arrow h-4 w-4" strokeWidth={2.6} />
        </Link>
      </div>
    </>
  );
}
