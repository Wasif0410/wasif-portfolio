import { AboutSection } from "@/components/about/AboutSection";
import { EducationSection } from "@/components/education/EducationSection";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { Marquee } from "@/components/motion/Marquee";
import { ProjectNotebook } from "@/components/projects/ProjectNotebook";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteNav } from "@/components/layout/SiteNav";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { StatusDock } from "@/components/layout/StatusDock";
import { WritingSection } from "@/components/writing/WritingSection";
import {
  educationEntries,
  experiences,
  links,
  marqueeItems,
  navSections,
  profile,
  projectNotebooks,
  skillGroups,
  type Tone,
} from "@/data/portfolio";
import { siteConfig } from "@/lib/site";

const currentRole = experiences.find((experience) => experience.year.includes("Present"));

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteConfig.url.toString(),
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Toronto",
    addressRegion: "Ontario",
    addressCountry: "CA",
  },
  sameAs: [links.github, links.linkedin],
  alumniOf: educationEntries.map((entry) => ({
    "@type": "CollegeOrUniversity",
    name: entry.school,
  })),
  ...(currentRole ? { worksFor: { "@type": "Organization", name: currentRole.company } } : {}),
  knowsAbout: [
    "Artificial intelligence",
    "Software development",
    "Machine learning",
    "Large language models",
    "Retrieval augmented generation",
    "Automation",
    "Full-stack development",
  ],
};

// Section numbers and titles come from the same list the nav uses.
function Heading({ id, tone, inverted }: { id: string; tone: Tone; inverted?: boolean }) {
  const section = navSections.find((item) => item.id === id);
  if (!section) return null;
  return <SectionHeading number={section.number} title={section.label} tone={tone} inverted={inverted} />;
}

export default function Home() {
  return (
    <main className="toon-sketch-page site-shell min-h-screen w-full pb-20 text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />
      <Hero />
      <Marquee items={marqueeItems} tone="tone-sun" />

      <section id="about" className="page-section">
        <div className="page-container">
          <Heading id="about" tone="sun" />
          <AboutSection />
        </div>
      </section>

      <section id="experience" className="page-section">
        <div className="page-container">
          <Heading id="experience" tone="sky" />
          <ExperienceTimeline items={experiences} />
        </div>
      </section>

      <section id="works" className="page-section">
        <div className="page-container">
          <Heading id="works" tone="mint" />
          <ProjectNotebook notebooks={projectNotebooks} />
        </div>
      </section>

      <section id="writing" className="page-section">
        <div className="page-container">
          <Heading id="writing" tone="bubble" />
          <WritingSection />
        </div>
      </section>

      <section id="skills" className="page-section section-band-ink">
        <div className="page-container">
          <Heading id="skills" tone="sun" inverted />
          <SkillsSection groups={skillGroups} />
        </div>
      </section>

      <section id="education" className="page-section">
        <div className="page-container">
          <Heading id="education" tone="tomato" />
          {educationEntries.map((entry) => (
            <EducationSection key={entry.school} {...entry} />
          ))}
        </div>
      </section>

      <Footer />
      <StatusDock />
    </main>
  );
}
