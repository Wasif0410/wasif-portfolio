import { Reveal } from "@/components/motion/Reveal";
import { WritingCard } from "@/components/writing/WritingCard";
import type { PostMeta } from "@/lib/posts";

// A plain list of writing cards, used by the home page preview and /writing.
// `startAt` sets the first card's number (e.g. 2 when a featured post comes first).
export function WritingList({ posts, startAt = 1 }: { posts: PostMeta[]; startAt?: number }) {
  return (
    <ol className="writing-list">
      {posts.map((post, index) => (
        <Reveal key={post.slug} as="li" delay={index * 0.08}>
          <WritingCard post={post} number={index + startAt} />
        </Reveal>
      ))}
    </ol>
  );
}
