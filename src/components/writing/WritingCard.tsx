import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ComingSoonStamp } from "@/components/writing/WritingDecor";
import { formatPostDate, formatReadingTime } from "@/lib/post-format";
import type { PostMeta } from "@/lib/posts";

type WritingCardProps = {
  post: PostMeta;
  number: number;
  headingLevel?: "h2" | "h3";
};

// One row in a writing list. Posts with a page are opened by the title link,
// which is stretched over the whole card (so the card has a single link and
// nothing interactive is nested). Coming-soon pieces have no link at all.
export function WritingCard({ post, number, headingLevel: Heading = "h3" }: WritingCardProps) {
  const variant = post.hasPage ? "writing-card--link" : "writing-card--soon";

  return (
    <article className={`writing-card writing-card--${post.tone} ${variant}`}>
      <span className="writing-number" aria-hidden="true">
        {String(number).padStart(2, "0")}
      </span>

      <div className="writing-main">
        <p className="writing-meta">
          {post.hasPage ? (
            <>
              <time dateTime={post.date}>{formatPostDate(post.date, "short")}</time>
              <span aria-hidden="true">/</span>
              <span>{formatReadingTime(post.readingMinutes)}</span>
            </>
          ) : (
            <span>In progress</span>
          )}
          {post.status === "draft" ? <span className="writing-draft-flag">Draft</span> : null}
        </p>

        <Heading className="writing-title">
          {post.hasPage ? (
            <Link href={`/writing/${post.slug}`} className="writing-card-link">
              {post.title}
            </Link>
          ) : (
            post.title
          )}
        </Heading>

        <p className="toon-copy writing-excerpt">{post.excerpt}</p>

        {post.tags.length > 0 ? (
          <ul className="writing-tags" aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag} className="toon-tag writing-tag">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="writing-side">
        {post.hasPage ? (
          <span className="writing-read" aria-hidden="true">
            Read
            <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
          </span>
        ) : (
          <ComingSoonStamp />
        )}
      </div>
    </article>
  );
}
