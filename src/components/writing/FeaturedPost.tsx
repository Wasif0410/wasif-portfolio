import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SketchSquiggle, SketchStar } from "@/components/ui/Doodles";
import { PostLinks } from "@/components/writing/WritingDecor";
import { formatPostDate, formatReadingTime } from "@/lib/post-format";
import type { PostMeta } from "@/lib/posts";

// The big card at the top of /writing. Like the list cards, the title link is
// stretched over the card; the external link buttons sit above that layer.
export function FeaturedPost({ post }: { post: PostMeta }) {
  return (
    <article className={`writing-feature writing-card--${post.tone}`}>
      <div className={`writing-feature-art tone-${post.tone}`}>
        {post.cover ? (
          // Author-supplied images from /public, any size.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.cover.src} alt={post.cover.alt} className="writing-feature-cover" />
        ) : (
          <div className="writing-feature-sheet" aria-hidden="true">
            <span className="writing-feature-sheet-kicker">{post.tags[0] ?? "Notebook"}</span>
            <span className="writing-feature-sheet-minutes">{post.readingMinutes}</span>
            <span className="writing-feature-sheet-unit">min read</span>
            <SketchSquiggle className="writing-feature-squiggle" />
          </div>
        )}
        <SketchStar className="writing-feature-star" />
        <span className="sticker writing-feature-badge">{post.featured ? "Featured" : "Latest post"}</span>
      </div>

      <div className="writing-feature-body">
        <p className="writing-meta">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden="true">/</span>
          <span>{formatReadingTime(post.readingMinutes)}</span>
          {post.status === "draft" ? <span className="writing-draft-flag">Draft</span> : null}
        </p>

        <h2 className="writing-feature-title">
          <Link href={`/writing/${post.slug}`} className="writing-card-link">
            {post.title}
          </Link>
        </h2>

        <p className="toon-copy writing-feature-excerpt">{post.excerpt}</p>

        {post.tags.length > 0 ? (
          <ul className="writing-tags" aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag} className="toon-tag writing-tag">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="writing-feature-actions">
          <span className="toon-btn toon-btn--sun writing-feature-read" aria-hidden="true">
            Read the post
            <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
          </span>
          <PostLinks links={post.links} tone="paper" className="writing-feature-links" />
        </div>
      </div>
    </article>
  );
}
