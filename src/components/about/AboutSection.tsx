import { AboutHighlightGlyph } from "@/components/about/AboutDecor";
import { AboutInterests } from "@/components/about/AboutInterests";
import { AboutStats } from "@/components/about/AboutStats";
import { Reveal } from "@/components/motion/Reveal";
import { SketchSparkle, SketchUnderline } from "@/components/ui/Doodles";
import { aboutContent, countriesTraveled, experiences } from "@/data/portfolio";
import { getContributionCount } from "@/lib/github";

export async function AboutSection() {
  const [lead, ...rest] = aboutContent.paragraphs;
  const contributions = await getContributionCount();

  const stats = [
    { value: experiences.length, suffix: "", label: "roles since 2024" },
    { value: contributions, suffix: "", label: "GitHub contributions in the last year" },
    { value: countriesTraveled.length, suffix: "", label: "countries traveled to" },
  ];

  return (
    <div className="about">
      <div className="about-top">
        <Reveal className="about-main">
          <p className="about-lead">{lead}</p>
          {rest.map((paragraph) => (
            <p key={paragraph} className="toon-copy about-copy">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal variant="pop" delay={0.12} className="about-card-wrap">
          <article className="about-card">
            <div className="about-card-head tone-sun">
              <span className="about-card-hole" aria-hidden="true" />
              <h3 className="about-card-title">Quick read</h3>
              <SketchSparkle className="about-card-sparkle" />
            </div>

            <ul className="about-facts">
              {aboutContent.highlights.map(({ label, value, icon }) => (
                <li key={label} className="about-fact">
                  <span className="about-fact-icon">
                    <AboutHighlightGlyph icon={icon} />
                  </span>
                  <span className="about-fact-copy">
                    <span className="about-fact-label">{label}</span>
                    <span className="about-fact-value">{value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>

      <AboutStats stats={stats} />

      <div className="about-interests">
        <div className="about-interests-head">
          <h3 className="about-interests-title">
            Off the clock
            <SketchUnderline className="about-interests-line" />
          </h3>
          <p className="about-interests-note">{aboutContent.interestsNote}</p>
        </div>
        <AboutInterests interests={aboutContent.interests} />
      </div>
    </div>
  );
}
