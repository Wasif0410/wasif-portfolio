import { ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/portfolio";
import { categoryLabel } from "./projectMeta";

export function ProjectCard({ project, isLead = false }: { project: Project; isLead?: boolean }) {
  const isSvg = project.image.endsWith(".svg");

  return (
    <article className="project-card">
      <div className={`project-preview tone-${project.tone}`}>
        <div className="project-window">
          <div className="project-window-bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={800}
            height={480}
            sizes={
              isLead
                ? "(min-width: 1024px) 50vw, (min-width: 768px) 90vw, 85vw"
                : "(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 85vw"
            }
            className={`project-window-img${project.imageFit === "contain" ? " is-contain" : ""}`}
            style={{ objectPosition: project.imagePosition ?? "center" }}
            unoptimized={isSvg}
          />
        </div>
        <span className="sticker project-category">{categoryLabel[project.category]}</span>
        {project.status === "in-progress" ? <span className="sticker project-status">In progress</span> : null}
      </div>

      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="toon-copy project-description">{project.description}</p>

        <ul className="project-tools">
          {project.tools.map((tool) => (
            <li key={tool} className="toon-tag project-tool">
              {tool}
            </li>
          ))}
        </ul>

        {project.github || project.live ? (
          <div className="project-links">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="toon-btn toon-btn--ink project-link"
                aria-label={`View ${project.title} on GitHub`}
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
                <ArrowUpRight aria-hidden="true" className="project-link-arrow h-4 w-4" strokeWidth={2.6} />
              </a>
            ) : null}
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="toon-btn toon-btn--sun project-link"
                aria-label={`Open the ${project.title} live demo`}
              >
                <ExternalLink aria-hidden="true" className="h-4 w-4" strokeWidth={2.6} />
                Live demo
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
