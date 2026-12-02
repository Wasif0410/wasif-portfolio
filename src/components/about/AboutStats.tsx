"use client";

import { animate, m, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import type { Tone } from "@/data/portfolio";

type Stat = {
  value: number;
  suffix: string;
  label: string;
};

const tones: Tone[] = ["sun", "sky", "mint", "bubble"];

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const prefersReducedMotion = useReducedMotion();

  // The server renders the real number; the browser rewinds it to zero
  // (while it is still off screen) and counts back up once it is seen.
  const count = useMotionValue(value);
  const text = useTransform(count, (latest) => `${Math.round(latest).toLocaleString("en-US")}${suffix}`);

  useEffect(() => {
    if (prefersReducedMotion) return;
    count.set(0);
  }, [count, prefersReducedMotion]);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;
    const controls = animate(count, value, { duration: 1.3, ease: [0.2, 0.7, 0.2, 1] });
    return () => controls.stop();
  }, [count, inView, prefersReducedMotion, value]);

  return (
    <m.span ref={ref} className="about-stat-value">
      {text}
    </m.span>
  );
}

export function AboutStats({ stats }: { stats: Stat[] }) {
  return (
    <ul className="about-stats">
      {stats.map((stat, index) => (
        <m.li
          key={stat.label}
          className={`about-stat tone-${tones[index % tones.length]}`}
          initial={{ opacity: 0, y: 24, rotate: index % 2 === 0 ? -3 : 3 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: "spring", stiffness: 280, damping: 20, delay: index * 0.08 }}
        >
          <CountUp value={stat.value} suffix={stat.suffix} />
          <span className="about-stat-label">{stat.label}</span>
        </m.li>
      ))}
    </ul>
  );
}
