import { Reveal } from "@/components/motion/Reveal";
import { SketchStar } from "@/components/ui/Doodles";
import type { educationEntries, Tone } from "@/data/portfolio";

type EducationEntry = (typeof educationEntries)[number];

const tones: Tone[] = ["sky", "bubble", "mint"];

export function EducationSection({ entries }: { entries: readonly EducationEntry[] }) {
  return (
    <div className="education">
      {entries.map((entry, index) => (
        <Reveal key={entry.school} variant="pop" delay={index * 0.12} className="edu-cell">
          <article className="edu-card">
            <div className={`edu-card-head tone-${tones[index % tones.length]}`}>
              <span className="sticker edu-years">{entry.yearRange}</span>
              <span className="edu-country">{entry.country}</span>
            </div>

            <div className="edu-body">
              <h3 className="edu-school">{entry.school}</h3>
              <p className="toon-copy edu-degree">{entry.degree}</p>

              {entry.highlights.length > 0 ? (
                <ul className="edu-highlights">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight} className="edu-highlight">
                      <SketchStar className="edu-highlight-star" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              ) : null}

              {entry.coursework.length > 0 ? (
                <div className="edu-courses">
                  <p className="edu-label">Relevant coursework</p>
                  <ul className="edu-course-list">
                    {entry.coursework.map((course) => (
                      <li key={course} className="toon-tag edu-course">
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
