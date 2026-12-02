import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/motion/Reveal";
import { SketchArrow, SketchBolt, SketchStar } from "@/components/ui/Doodles";
import { SketchTitle } from "@/components/ui/SketchTitle";
import { FeaturedPost } from "@/components/writing/FeaturedPost";
import { WritingList } from "@/components/writing/WritingList";
import { getFeaturedPost, getListedPosts } from "@/lib/posts";

const description =
  "Studies, notes and experiments by Wasif Saeed on AI agents, language models and building software.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: { canonical: "/writing" },
  openGraph: { url: "/writing", title: "Writing | Wasif Saeed", description },
};

export default function WritingPage() {
  const posts = getListedPosts();
  const featured = getFeaturedPost();
  const readable = posts.filter((post) => post.hasPage).length;
  const upcoming = posts.length - readable;
  const rest = posts.filter((post) => post.slug !== featured?.slug);

  return (
    <PageShell>
      <section id="top" className="writing-page-hero">
        <SketchStar className="writing-page-doodle writing-page-doodle--star" />
        <SketchBolt className="writing-page-doodle writing-page-doodle--bolt" />

        <div className="page-container">
          <Reveal className="writing-page-intro">
            <p className="sticker tone-bubble writing-page-kicker">The notebook</p>
            <SketchTitle lines={["Writing"]} className="writing-page-title" />
            <p className="toon-copy writing-page-lead">
              Studies, notes and experiments on AI agents, language models and building software. Every post
              opens right here, on its own page.
            </p>
            <ul className="writing-page-stats" aria-label="At a glance">
              <li className="writing-page-stat tone-sun">
                <span className="writing-page-stat-value">{readable}</span> to read
              </li>
              {upcoming > 0 ? (
                <li className="writing-page-stat tone-sky">
                  <span className="writing-page-stat-value">{upcoming}</span> coming soon
                </li>
              ) : null}
            </ul>
            <SketchArrow className="writing-page-arrow" />
          </Reveal>
        </div>
      </section>

      <section className="page-section writing-page-list" aria-label="All writing">
        <div className="page-container">
          {featured ? (
            <Reveal className="writing-feature-wrap">
              <FeaturedPost post={featured} />
            </Reveal>
          ) : null}

          {rest.length > 0 ? (
            <section className="writing-archive" aria-labelledby="writing-archive-heading">
              <h2 id="writing-archive-heading" className="writing-archive-heading">
                {featured ? "More writing" : "All writing"}
              </h2>
              <WritingList posts={rest} startAt={featured ? 2 : 1} />
            </section>
          ) : null}

          {posts.length === 0 ? <p className="toon-copy writing-empty">The first post is on its way.</p> : null}
        </div>
      </section>
    </PageShell>
  );
}
