"use client";

import { m, type Variants } from "motion/react";
import { AboutInterestGlyph } from "@/components/about/AboutDecor";
import type { AboutInterest, Tone } from "@/data/portfolio";

const tones: Tone[] = ["sun", "sky", "mint", "bubble", "tomato"];

const list: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06 } },
};

const item: Variants = {
  hidden: { opacity: 0, scale: 0.6, rotate: -8 },
  shown: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 420, damping: 18 } },
};

export function AboutInterests({ interests }: { interests: AboutInterest[] }) {
  return (
    <m.ul
      className="about-interests-list"
      variants={list}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
    >
      {interests.map(({ label, icon }, index) => (
        <m.li key={label} variants={item} whileHover={{ rotate: index % 2 === 0 ? -4 : 4, y: -3 }}>
          <span className={`sticker about-interest tone-${tones[index % tones.length]}`}>
            <AboutInterestGlyph icon={icon} className="about-interest-icon" />
            {label}
          </span>
        </m.li>
      ))}
    </m.ul>
  );
}
