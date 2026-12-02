import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { AboutSection } from "@/components/about/AboutSection";
import { EducationSection } from "@/components/education/EducationSection";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { Hero } from "@/components/hero/Hero";
import { PageShell } from "@/components/layout/PageShell";
import { Marquee } from "@/components/motion/Marquee";
import { ProjectsPreview } from "@/components/projects/ProjectsPreview";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WritingList } from "@/components/writing/WritingList";
import {
  educationEntries,
  experiences,
  links,
  marqueeItems,
  navSections,
  profile,
  skillGroups,
  type Tone,
} from "@/data/portfolio";
import { getListedPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

// How many pieces the home page previews before "All writing".
const HOME_WRITING_COUNT = 3;

// The newest posts, keeping one slot for a coming-soon piece when there is one.
function homeWritingPosts() {
  const listed = getListedPosts();
  const readable = listed.filter((post) => post.hasPage);
  const upcoming = listed.filter((post) => !post.hasPage);
  const readableSlots = HOME_WRITING_COUNT - Math.min(1, upcoming.length);
  return [...readable.slice(0, readableSlots), ...upcoming].slice(0, HOME_WRITING_COUNT);
}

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
  sameAs: [links.github, links.linkedin, links.x, links.instagram],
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <PageShell>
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
            <ProjectsPreview />
          </div>
        </section>

        <section id="writing" className="page-section">
          <div className="page-container">
            <Heading id="writing" tone="bubble" />
            <WritingList posts={homeWritingPosts()} />
            <div className="writing-more">
              <Link href="/writing" className="toon-btn toon-btn--sun">
                All writing
                <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.6} />
              </Link>
            </div>
          </div>
        </section>

        <section id="skills" className="page-section page-section--screen section-band-ink">
          <div className="page-container">
            <Heading id="skills" tone="sun" inverted />
            <SkillsSection groups={skillGroups} />
          </div>
        </section>

        <section id="education" className="page-section page-section--screen">
          <div className="page-container">
            <Heading id="education" tone="tomato" />
            <EducationSection entries={educationEntries} />
          </div>
        </section>
      </PageShell>
    </>
  );
}
