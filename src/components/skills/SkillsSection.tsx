"use client";

import { ChevronDown } from "lucide-react";
import { m, type Variants } from "motion/react";
import { useId, useState } from "react";
import type { Tone } from "@/data/portfolio";

type SkillGroup = {
  title: string;
  skills: string[];
};

const tones: Tone[] = ["sun", "mint", "bubble"];

const chipList: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.025, delayChildren: 0.15 } },
};

const chip: Variants = {
  hidden: { opacity: 0, scale: 0.5, y: 10 },
  shown: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 500, damping: 22 } },
};

function SkillSheet({
  group,
  tone,
  index,
  open,
  onToggle,
}: {
  group: SkillGroup;
  tone: Tone;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = useId();

  return (
    <m.article
      className={`skill-sheet skill-sheet--${tone}`}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 220, damping: 24, delay: index * 0.1 }}
    >
      {/* Phones get a button that folds the sheet; wider screens show a plain
          heading and every sheet open (the hidden one is display:none, so only
          one is ever in the accessibility tree). */}
      <h3 className={`skill-sheet-head tone-${tone}`}>
        <span className="skill-sheet-title">
          {group.title}
          <span className="skill-sheet-count">{group.skills.length}</span>
        </span>
        <button
          type="button"
          className="skill-sheet-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span>{group.title}</span>
          <span className="skill-sheet-toggle-end">
            <span className="skill-sheet-count">
              {group.skills.length}
              <span className="sr-only"> skills</span>
            </span>
            <ChevronDown aria-hidden="true" className="skill-sheet-chevron" strokeWidth={2.8} />
          </span>
        </button>
      </h3>

      <div id={panelId} className="skill-panel" data-open={open}>
        <div className="skill-panel-inner">
          <m.ul
            className="skill-chips"
            variants={chipList}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, amount: 0.2 }}
          >
            {group.skills.map((skill, skillIndex) => (
              <m.li
                key={skill}
                className="skill-chip"
                variants={chip}
                whileHover={{ y: -3, rotate: skillIndex % 2 === 0 ? -3 : 3 }}
              >
                {skill}
              </m.li>
            ))}
          </m.ul>
        </div>
      </div>
    </m.article>
  );
}

export function SkillsSection({ groups }: { groups: SkillGroup[] }) {
  // Phones: an accordion with the first sheet open. Ignored from 768px up.
  const [openSheets, setOpenSheets] = useState<ReadonlySet<number>>(() => new Set([0]));

  const toggle = (index: number) =>
    setOpenSheets((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <div className="skills">
      {groups.map((group, groupIndex) => (
        <SkillSheet
          key={group.title}
          group={group}
          tone={tones[groupIndex % tones.length]}
          index={groupIndex}
          open={openSheets.has(groupIndex)}
          onToggle={() => toggle(groupIndex)}
        />
      ))}
    </div>
  );
}
