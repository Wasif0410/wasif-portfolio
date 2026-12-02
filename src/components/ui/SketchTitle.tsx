type SketchTitleProps = {
  lines: string[];
  as?: "h1" | "h2";
  size?: "hero" | "sm";
  className?: string;
};

export function SketchTitle({
  lines,
  as: Tag = "h1",
  size = "hero",
  className = "",
}: SketchTitleProps) {
  const sizeClass = size === "sm" ? "sketch-title-sm" : "sketch-title-hero";

  return (
    <Tag className={`sketch-title ${sizeClass} ${className}`.trim()}>
      {lines.map((line) => (
        <span key={line} className="sketch-title-row">
          {/* The depth and ghost layers are CSS pseudo-elements reading data-text. */}
          <span className="sketch-title-face" data-text={line}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
