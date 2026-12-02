// Hand-drawn SVG doodles shared across the page. All of them are decorative,
// so they are hidden from assistive technology.

type DoodleProps = {
  className?: string;
};

export function SketchSparkle({ className }: DoodleProps) {
  return (
    <svg className={className} width="14" height="11" viewBox="0 0 28 22" fill="none" aria-hidden="true">
      <path d="M14 1.5 L14.8 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22 5.5 L17.2 9.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M24.5 13 L18.5 13.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SketchUnderline({ className }: DoodleProps) {
  return (
    <svg
      className={className}
      width="100%"
      height="4"
      viewBox="0 0 100 6"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 4 C18 1.5, 36 5, 54 3.2 C72 1.5, 86 4.5, 99 2.8"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function SketchIndexUnderline({ className }: DoodleProps) {
  return (
    <svg className={className} width="40" height="7" viewBox="0 0 72 14" fill="none" aria-hidden="true">
      <path d="M2 4.5 C18 7.5, 34 2.5, 70 5.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M3 9.5 C20 12, 36 7.5, 68 10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function SketchStar({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
      <path
        d="M24 3.5 29.6 17.4 44.5 18.3 33 27.9 36.8 42.5 24 34.4 11.2 42.5 15 27.9 3.5 18.3 18.4 17.4Z"
        stroke="#000"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SketchSmiley({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
      <circle cx="24" cy="24" r="20.5" stroke="#000" strokeWidth="3" />
      <circle cx="17" cy="20" r="2.6" fill="#000" />
      <circle cx="31" cy="20" r="2.6" fill="#000" />
      <path d="M15 28.5c2.4 4.2 5.4 6.2 9 6.2s6.6-2 9-6.2" stroke="#000" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function SketchBolt({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
      <path d="M27.5 3 9.5 27.5h12L18.5 45l20-26.5H26.4Z" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function SketchSquiggle({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 120 24" fill="none" aria-hidden="true">
      <path
        d="M3 14c8-10 14-10 20 0s12 10 20 0 14-10 20 0 12 10 20 0 14-10 20 0 8 7 14 2"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SketchArrow({ className }: DoodleProps) {
  return (
    <svg className={className} viewBox="0 0 64 48" fill="none" aria-hidden="true">
      <path d="M4 8c14 2 30 10 38 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M33 33.5 42.5 39 46 28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
