// Reads the writing posts in content/writing/. Every file there is one post:
// YAML frontmatter on top, Markdown (.md) or MDX (.mdx) below. Adding a post
// means adding a file; nothing here needs to change. See
// content/writing/_template.md for every supported field.
//
// Server-only: this uses `fs`, so import it from server components, route
// handlers, generateStaticParams/generateMetadata and sitemap.ts only.

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { cache } from "react";

export const postStatuses = ["published", "draft", "coming-soon"] as const;
export const postTones = ["sun", "sky", "bubble", "mint", "tomato"] as const;

export type PostStatus = (typeof postStatuses)[number];
export type PostTone = (typeof postTones)[number];
export type PostFormat = "md" | "mdx";

export type PostLink = {
  kind: "medium" | "github" | "other";
  label: string;
  href: string;
};

export type PostCover = { src: string; alt: string };

export type PostMeta = {
  slug: string;
  title: string;
  /** ISO calendar date, YYYY-MM-DD. */
  date: string;
  updated?: string;
  excerpt: string;
  tags: string[];
  status: PostStatus;
  tone: PostTone;
  featured: boolean;
  cover?: PostCover;
  /** Picture for the card on /writing only (not the post page or link previews). */
  card?: PostCover;
  links: PostLink[];
  readingMinutes: number;
  /** True when the post has its own page at /writing/<slug>. */
  hasPage: boolean;
};

export type Post = PostMeta & {
  body: string;
  format: PostFormat;
};

const POSTS_DIR = path.join(process.cwd(), "content", "writing");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const WORDS_PER_MINUTE = 225;

// Drafts are visible while you run `npm run dev` and never in a production build.
export const showDrafts = process.env.NODE_ENV !== "production";

class PostError extends Error {
  constructor(file: string, message: string) {
    super(`content/writing/${file}: ${message}`);
    this.name = "PostError";
  }
}

function asString(value: unknown): string | undefined {
  if (typeof value === "string") return value.trim() || undefined;
  if (typeof value === "number") return String(value);
  return undefined;
}

// YAML turns an unquoted 2026-07-28 into a Date; a quoted one stays a string.
function asIsoDate(value: unknown, file: string, field: string): string | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  const text = asString(value);
  if (text && /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text))) return text;
  throw new PostError(file, `"${field}" must be a date written as YYYY-MM-DD (got ${JSON.stringify(value)}).`);
}

function asUrl(value: unknown, file: string, field: string): string | undefined {
  const text = asString(value);
  if (!text) return undefined;
  if (!/^https?:\/\//.test(text)) throw new PostError(file, `"${field}" must start with http:// or https://.`);
  return text;
}

// A stable colour per post when the frontmatter does not pick one.
function toneFor(slug: string): PostTone {
  let hash = 0;
  for (const char of slug) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return postTones[hash % postTones.length];
}

function countReadingMinutes(body: string): number {
  const words = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`[\]()!|-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

function parsePost(file: string): Post {
  const extension = path.extname(file);
  const slug = path.basename(file, extension);

  if (!SLUG_PATTERN.test(slug)) {
    throw new PostError(
      file,
      "the file name becomes the URL, so use lowercase letters, numbers and dashes only (for example my-first-post.md).",
    );
  }

  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);

  const title = asString(data.title);
  if (!title) throw new PostError(file, '"title" is required.');

  const date = asIsoDate(data.date, file, "date");
  if (!date) throw new PostError(file, '"date" is required (YYYY-MM-DD).');

  const excerpt = asString(data.excerpt) ?? asString(data.description);
  if (!excerpt) throw new PostError(file, '"excerpt" is required (one or two sentences for cards and search results).');

  const status = (asString(data.status) ?? "published") as PostStatus;
  if (!postStatuses.includes(status)) {
    throw new PostError(file, `"status" must be one of ${postStatuses.join(", ")}.`);
  }

  const toneValue = asString(data.tone);
  if (toneValue && !postTones.includes(toneValue as PostTone)) {
    throw new PostError(file, `"tone" must be one of ${postTones.join(", ")}.`);
  }

  const tags = Array.isArray(data.tags)
    ? data.tags.map(asString).filter((tag): tag is string => Boolean(tag))
    : asString(data.tags)
      ? [asString(data.tags) as string]
      : [];

  const links: PostLink[] = [];
  const medium = asUrl(data.medium, file, "medium");
  const github = asUrl(data.github, file, "github");
  if (medium) links.push({ kind: "medium", label: "Medium", href: medium });
  if (github) links.push({ kind: "github", label: "GitHub", href: github });
  if (Array.isArray(data.links)) {
    data.links.forEach((link: unknown, index: number) => {
      const entry = (link ?? {}) as Record<string, unknown>;
      const label = asString(entry.label);
      const href = asUrl(entry.url ?? entry.href, file, `links[${index}].url`);
      if (!label || !href) throw new PostError(file, `links[${index}] needs both a "label" and a "url".`);
      links.push({ kind: "other", label, href });
    });
  }

  const coverSrc = asString(data.cover);
  const coverAlt = asString(data.coverAlt);
  if (coverSrc && !coverAlt) {
    throw new PostError(file, '"coverAlt" is required when "cover" is set (describe the image for screen readers).');
  }

  const cardSrc = asString(data.card);
  const cardAlt = asString(data.cardAlt);
  if (cardSrc && !cardAlt) {
    throw new PostError(file, '"cardAlt" is required when "card" is set (describe the image for screen readers).');
  }

  const isReadable = status === "published" || (status === "draft" && showDrafts);

  return {
    slug,
    title,
    date,
    updated: asIsoDate(data.updated, file, "updated"),
    excerpt,
    tags,
    status,
    tone: (toneValue as PostTone | undefined) ?? toneFor(slug),
    featured: data.featured === true,
    cover: coverSrc && coverAlt ? { src: coverSrc, alt: coverAlt } : undefined,
    card: cardSrc && cardAlt ? { src: cardSrc, alt: cardAlt } : undefined,
    links,
    readingMinutes: countReadingMinutes(content),
    hasPage: isReadable && content.trim().length > 0,
    body: content,
    format: extension === ".mdx" ? "mdx" : "md",
  };
}

const byNewest = (a: PostMeta, b: PostMeta) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title);

const loadPosts = cache((): Post[] => {
  if (!fs.existsSync(POSTS_DIR)) return [];

  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => /\.mdx?$/.test(file) && !file.startsWith("_") && !file.startsWith("."))
    .map(parsePost)
    .filter((post) => post.status !== "draft" || showDrafts)
    .sort(byNewest);
});

function toMeta(post: Post): PostMeta {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { body, format, ...meta } = post;
  return meta;
}

/** Every listed piece, newest first: posts with a page, then coming-soon pieces. */
export function getListedPosts(): PostMeta[] {
  const posts = loadPosts().map(toMeta);
  return [...posts.filter((post) => post.hasPage), ...posts.filter((post) => !post.hasPage)];
}

/** Posts that have their own page, newest first (drafts only in development). */
export function getReadablePosts(): PostMeta[] {
  return loadPosts()
    .filter((post) => post.hasPage)
    .map(toMeta);
}

/** Published posts only, never drafts. For the sitemap. */
export function getPublishedPosts(): PostMeta[] {
  return getReadablePosts().filter((post) => post.status === "published");
}

export function getPost(slug: string): Post | undefined {
  return loadPosts().find((post) => post.slug === slug && post.hasPage);
}

/** The pinned (`featured: true`) post, or else the newest one with a page. */
export function getFeaturedPost(): PostMeta | undefined {
  const readable = getReadablePosts();
  return readable.find((post) => post.featured) ?? readable[0];
}

/** The posts either side of `slug`: `newer` is more recent, `older` came before. */
export function getAdjacentPosts(slug: string): { newer?: PostMeta; older?: PostMeta } {
  const readable = getReadablePosts();
  const index = readable.findIndex((post) => post.slug === slug);
  if (index === -1) return {};
  return { newer: readable[index - 1], older: readable[index + 1] };
}
