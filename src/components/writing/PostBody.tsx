import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import type { ComponentProps, ReactNode } from "react";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import type { Post, PostTone } from "@/lib/posts";

type MdxComponents = NonNullable<Parameters<typeof compileMDX>[0]["components"]>;

// A callout box, available inside .mdx posts as <Note title="..." tone="sun">.
function Note({ title, tone = "sun", children }: { title?: string; tone?: PostTone; children?: ReactNode }) {
  return (
    <aside className={`post-note tone-${tone}`}>
      {title ? <p className="post-note-title">{title}</p> : null}
      {children}
    </aside>
  );
}

function PostLink({ href = "", children, ...rest }: ComponentProps<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }

  const isExternal = /^https?:\/\//.test(href);
  return (
    <a href={href} {...rest} {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
      {isExternal ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

const components: MdxComponents = {
  // The post title is the page's only h1, so a "# Heading" in the body steps down.
  h1: (props: ComponentProps<"h2">) => <h2 {...props} />,
  a: PostLink,
  // Wide tables scroll sideways instead of stretching the page.
  table: (props: ComponentProps<"table">) => (
    <div className="post-table-wrap" role="region" aria-label="Table" tabIndex={0}>
      <table {...props} />
    </div>
  ),
  img: ({ alt = "", ...props }: ComponentProps<"img">) => (
    // Author-supplied images from /public, any size, so no next/image here.
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} loading="lazy" decoding="async" {...props} />
  ),
  Note,
};

// Renders a post's Markdown/MDX body. Runs at build time on the server.
export async function PostBody({ post }: { post: Post }) {
  const { content } = await compileMDX({
    source: post.body,
    components,
    options: {
      blockJS: true,
      mdxOptions: {
        format: post.format,
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeSlug],
      },
    },
  });

  return <div className="post-prose">{content}</div>;
}
