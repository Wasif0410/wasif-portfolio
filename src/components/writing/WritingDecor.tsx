import { ArrowUpRight } from "lucide-react";
import { GitHubIcon, MediumIcon } from "@/components/ui/BrandIcons";
import { SketchSparkle } from "@/components/ui/Doodles";
import type { PostLink } from "@/lib/posts";

const linkLabels: Record<PostLink["kind"], (link: PostLink) => string> = {
  medium: () => "Also on Medium",
  github: () => "Code on GitHub",
  other: (link) => link.label,
};

function LinkIcon({ kind }: { kind: PostLink["kind"] }) {
  if (kind === "medium") return <MediumIcon className="h-4 w-4" />;
  if (kind === "github") return <GitHubIcon className="h-4 w-4" />;
  return <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.6} />;
}

// "Also on Medium" / "Code on GitHub" buttons for a post's external links.
export function PostLinks({
  links,
  className = "",
  tone = "ink",
}: {
  links: PostLink[];
  className?: string;
  tone?: "ink" | "paper";
}) {
  if (links.length === 0) return null;

  return (
    <div className={`writing-link-group ${className}`.trim()}>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className={`toon-btn writing-link${tone === "ink" ? " toon-btn--ink" : ""}`}
        >
          <LinkIcon kind={link.kind} />
          {linkLabels[link.kind](link)}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </div>
  );
}

export function ComingSoonStamp() {
  return (
    <div className="writing-soon-stamp">
      <SketchSparkle className="writing-soon-sparkle" />
      <span className="writing-soon-tape" aria-hidden="true" />
      <span className="writing-soon-label">
        <span className="writing-soon-label-line">Coming</span>
        <span className="writing-soon-label-line">Soon</span>
      </span>
    </div>
  );
}
