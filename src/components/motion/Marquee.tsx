import type { CSSProperties } from "react";
import { SketchSparkle } from "@/components/ui/Doodles";

type MarqueeProps = {
  items: readonly string[];
  tone?: string;
  reverse?: boolean;
  duration?: number;
  className?: string;
};

// Each half of the track repeats the items enough times to cover wide screens,
// so the loop never shows a gap before the second half slides in.
const REPEATS = 3;

function MarqueeGroup({ items }: { items: readonly string[] }) {
  return (
    <div className="marquee-group">
      {Array.from({ length: REPEATS }, (_, round) =>
        items.map((item) => (
          <span key={`${round}-${item}`} className="marquee-item">
            {item}
            <SketchSparkle className="marquee-sparkle" />
          </span>
        )),
      )}
    </div>
  );
}

// Infinite ticker band. It pauses on hover/focus and stands still under
// reduced motion (see marquee.css); screen readers get the items once.
export function Marquee({ items, tone = "tone-sun", reverse = false, duration = 32, className = "" }: MarqueeProps) {
  return (
    <div className={`marquee ${tone} ${className}`.trim()}>
      <p className="sr-only">{items.join(", ")}</p>

      <div className="marquee-viewport" aria-hidden="true">
        <div
          className={`marquee-track${reverse ? " is-reverse" : ""}`}
          style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
        >
          <MarqueeGroup items={items} />
          <MarqueeGroup items={items} />
        </div>
      </div>
    </div>
  );
}
