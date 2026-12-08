import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/motion/Reveal";
import { SketchArrow, SketchBolt, SketchStar } from "@/components/ui/Doodles";
import { SketchTitle } from "@/components/ui/SketchTitle";
import { FeaturedPost } from "@/components/writing/FeaturedPost";
import { getReadablePosts } from "@/lib/posts";

const description =
  "Studies, notes and experiments by Wasif Saeed on AI agents, language models and building software.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: { canonical: "/writing" },
  openGraph: { url: "/writing", title: "Writing | Wasif Saeed", description },
};

export default function WritingPage() {
  // Only posts with a page are shown here, each as a big card, newest first.
  const posts = getReadablePosts();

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
                <span className="writing-page-stat-value">{posts.length}</span> to read
              </li>
            </ul>
            <SketchArrow className="writing-page-arrow" />
          </Reveal>
        </div>
      </section>

      <section className="page-section writing-page-list" aria-label="All writing">
        <div className="page-container">
          {posts.map((post, index) => (
            <Reveal key={post.slug} className="writing-feature-wrap">
              <FeaturedPost post={post} badge={index === 0 ? "Latest post" : null} />
            </Reveal>
          ))}

          {posts.length === 0 ? <p className="toon-copy writing-empty">The first post is on its way.</p> : null}
        </div>
      </section>
    </PageShell>
  );
}
