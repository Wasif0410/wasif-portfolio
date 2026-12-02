import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

function NavCard({ post, direction }: { post: PostMeta; direction: "newer" | "older" }) {
  const isNewer = direction === "newer";
  const Arrow = isNewer ? ArrowLeft : ArrowRight;

  return (
    <Link href={`/writing/${post.slug}`} className={`post-nav-card post-nav-card--${direction} tone-${post.tone}`}>
      <span className="post-nav-dir">
        {isNewer ? <Arrow aria-hidden="true" className="h-4 w-4" strokeWidth={2.6} /> : null}
        {isNewer ? "Newer post" : "Older post"}
        {isNewer ? null : <Arrow aria-hidden="true" className="h-4 w-4" strokeWidth={2.6} />}
      </span>
      <span className="post-nav-title">{post.title}</span>
    </Link>
  );
}

// Previous / next links at the foot of a post.
export function PostNav({ newer, older }: { newer?: PostMeta; older?: PostMeta }) {
  if (!newer && !older) return null;

  return (
    <nav className="post-nav" aria-label="More posts">
      {newer ? <NavCard post={newer} direction="newer" /> : <span className="post-nav-spacer" aria-hidden="true" />}
      {older ? <NavCard post={older} direction="older" /> : null}
    </nav>
  );
}
