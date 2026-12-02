import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { SketchArrow, SketchSmiley, SketchStar } from "@/components/ui/Doodles";
import { SketchTitle } from "@/components/ui/SketchTitle";
import { projectCategories, projects } from "@/data/portfolio";

const description =
  "Every project Wasif Saeed has built: AI and machine learning systems, Claude Code skills, apps, data studies and full-stack builds.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects", title: "Projects | Wasif Saeed", description },
};

export default function ProjectsPage() {
  const categories = projectCategories.filter(({ id }) => projects.some((project) => project.category === id));

  return (
    <PageShell>
      <section id="top" className="projects-page-hero">
        <SketchStar className="projects-page-doodle projects-page-doodle--star" />
        <SketchSmiley className="projects-page-doodle projects-page-doodle--smiley" />

        <div className="page-container">
          <Reveal className="projects-page-intro">
            <p className="sticker tone-mint projects-page-kicker">The workshop</p>
            <SketchTitle lines={["Projects"]} className="projects-page-title" />
            <p className="toon-copy projects-page-lead">
              Everything I have built, from RAG engines and transformers to Claude skills and full-stack apps.
            </p>
            <ul className="projects-page-stats" aria-label="At a glance">
              <li className="projects-page-stat tone-sun">
                <span className="projects-page-stat-value">{projects.length}</span> projects
              </li>
              <li className="projects-page-stat tone-sky">
                <span className="projects-page-stat-value">{categories.length}</span> categories
              </li>
            </ul>
            <SketchArrow className="projects-page-arrow" />
          </Reveal>
        </div>
      </section>

      <section className="page-section projects-page-list" aria-labelledby="projects-all-heading">
        <div className="page-container">
          <h2 id="projects-all-heading" className="sr-only">
            All projects
          </h2>
          <ProjectGrid label="All projects" filterable />
        </div>
      </section>
    </PageShell>
  );
}
