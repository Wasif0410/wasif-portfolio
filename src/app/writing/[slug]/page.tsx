import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { PostBody } from "@/components/writing/PostBody";
import { PostNav } from "@/components/writing/PostNav";
import { PostLinks } from "@/components/writing/WritingDecor";
import { formatPostDate, formatReadingTime } from "@/lib/post-format";
import { getAdjacentPosts, getPost, getReadablePosts, type PostLink } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

type Params = { slug: string };

function elsewhereCopy(links: PostLink[]) {
  const hasMedium = links.some((link) => link.kind === "medium");
  const hasGitHub = links.some((link) => link.kind === "github");
  if (hasMedium && hasGitHub) return "The full write-up is on Medium, and the code is on GitHub.";
  if (hasMedium) return "The full write-up is on Medium.";
  if (hasGitHub) return "The code behind this post is on GitHub.";
  return "Go straight to the source.";
}

// Only the posts that exist at build time get a page; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getReadablePosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = `/writing/${post.slug}`;
  const images = post.cover
    ? [{ url: post.cover.src, alt: post.cover.alt }]
    : [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Wasif Saeed portfolio preview" }];

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.excerpt,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [siteConfig.url.toString()],
      tags: post.tags,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: images.map((image) => image.url),
    },
    ...(post.status === "draft" ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { newer, older } = getAdjacentPosts(post.slug);
  const url = new URL(`/writing/${post.slug}`, siteConfig.url).toString();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    keywords: post.tags.join(", "),
    url,
    mainEntityOfPage: url,
    author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url.toString() },
    ...(post.cover ? { image: new URL(post.cover.src, siteConfig.url).toString() } : {}),
    ...(post.links.length ? { sameAs: post.links.map((link) => link.href) } : {}),
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />

      <article className={`post writing-card--${post.tone}`}>
        <header className="post-hero">
          <div className="page-container post-container">
            <Link href="/writing" className="toon-btn post-back">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={2.6} />
              All writing
            </Link>

            {post.status === "draft" ? (
              <p className="sticker tone-tomato post-draft-note">Draft: hidden in production</p>
            ) : null}

            <p className={`sticker tone-${post.tone} post-kicker`}>{post.tags[0] ?? "Writing"}</p>

            <h1 className="post-title">{post.title}</h1>

            <p className="post-dek">{post.excerpt}</p>

            <p className="post-meta">
              <span>
                <span className="sr-only">Published </span>
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </span>
              {post.updated ? (
                <span>
                  Updated <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
                </span>
              ) : null}
              <span>{formatReadingTime(post.readingMinutes)}</span>
            </p>

            {post.tags.length > 0 ? (
              <ul className="writing-tags post-tags" aria-label="Tags">
                {post.tags.map((tag) => (
                  <li key={tag} className="toon-tag writing-tag">
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}

            <PostLinks links={post.links} tone="paper" className="post-links-top" />
          </div>
        </header>

        <div className="page-container post-container">
          {post.cover ? (
            <figure className="post-cover">
              {/* Author-supplied image from /public, any size. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.cover.src} alt={post.cover.alt} />
            </figure>
          ) : null}

          <div className="post-paper">
            <PostBody post={post} />
          </div>

          {post.links.length > 0 ? (
            <aside className={`post-elsewhere tone-${post.tone}`} aria-labelledby="post-elsewhere-heading">
              <h2 id="post-elsewhere-heading" className="post-elsewhere-title">
                Keep going
              </h2>
              <p className="post-elsewhere-copy">{elsewhereCopy(post.links)}</p>
              <PostLinks links={post.links} />
            </aside>
          ) : null}

          <footer className="post-footer">
            <PostNav newer={newer} older={older} />
            <Link href="/writing" className="toon-btn toon-btn--sun post-footer-back">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={2.6} />
              Back to all writing
            </Link>
          </footer>
        </div>
      </article>
    </PageShell>
  );
}
