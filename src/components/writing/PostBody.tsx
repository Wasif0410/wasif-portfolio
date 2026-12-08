import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import { Children, cloneElement, isValidElement, type ComponentProps, type ReactElement, type ReactNode } from "react";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { GitHubIcon } from "@/components/ui/BrandIcons";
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

// ── Comparison pieces, for posts that pit two tools against each other ──
// Everything takes plain string props, because .mdx posts run with blockJS.

// "FreeHand" columns get sky, everything else tomato, matching the post's colour key.
const sideTone = (name: string) => (/^FreeHand/i.test(name) ? "sky" : "tomato");
const winnerTone = (name = "") => (name === "FreeHand" ? "sky" : name === "Claude Code" ? "tomato" : "paper");
const splitList = (value = "") => value.split("|").map((part) => part.trim());

// A row of video clips: <Clips><Clip who="..." src="..." poster="..." detail="..." /></Clips>
function Clips({ children }: { children?: ReactNode }) {
  return <div className="post-clips">{children}</div>;
}

type ClipProps = { who?: string; title?: string; detail?: string; src: string; poster?: string };

function Clip({ who = "", title, detail, src, poster }: ClipProps) {
  return (
    <figure className="post-clip">
      <video controls playsInline preload="metadata" poster={poster} src={src} />
      <figcaption>
        <span className={`post-pill tone-${sideTone(who)}`}>{who}</span>
        {title ? <span className="post-clip-title">{title}</span> : null}
        {detail ? <span className="post-clip-detail">{detail}</span> : null}
      </figcaption>
    </figure>
  );
}

type RowProps = { label: string; values: string; best?: string; win?: string; note?: string; cols?: string[] };

// One line of a <Numbers> table. `values` is "|"-separated; `best` lists the
// 1-based columns that won the row ("2" or "1,2"). Numeric rows get a length bar
// with a fixed scale, so bars compare fairly across columns of different widths.
const BAR_MAX_PX = 110;

function Row({ label, values, best = "", win, note, cols = [] }: RowProps) {
  const cells = splitList(values);
  const winners = new Set(best.split(",").map((n) => Number(n.trim())).filter(Boolean));
  const numbers = cells.map((cell) => Number.parseFloat(cell.replace(/[^\d.]/g, "")));
  const hasBars = numbers.every((n) => Number.isFinite(n) && n > 0);
  const max = Math.max(...numbers);
  return (
    <tr>
      <th scope="row">{label}</th>
      {cells.map((cell, index) => (
        <td key={index} className="post-numbers-cell">
          <span className={`post-numbers-value${winners.has(index + 1) ? ` is-best tone-${sideTone(cols[index] ?? "")}` : ""}`}>
            {cell}
          </span>
          {hasBars ? (
            <span
              className={`post-numbers-bar tone-${sideTone(cols[index] ?? "")}`}
              style={{ width: `${Math.max(6, Math.round((numbers[index] / max) * BAR_MAX_PX))}px` }}
              aria-hidden="true"
            />
          ) : null}
        </td>
      ))}
      <td className="post-numbers-edge">
        {win ? <span className={`post-pill tone-${winnerTone(win)}`}>{win}</span> : null}
        {note}
      </td>
    </tr>
  );
}

// Head-to-head numbers: <Numbers cols="FreeHand|Claude Code"><Row ... /></Numbers>
function Numbers({ cols = "", children }: { cols?: string; children?: ReactNode }) {
  const names = splitList(cols);
  const rows = Children.toArray(children)
    .filter(isValidElement)
    .map((row) => cloneElement(row as ReactElement<RowProps>, { cols: names }));
  return (
    <div className="post-table-wrap post-numbers" role="region" aria-label="Numbers" tabIndex={0}>
      <table>
        <thead>
          <tr>
            <th>
              <span className="sr-only">Measure</span>
            </th>
            {names.map((name) => (
              <th key={name}>
                <span className={`post-numbers-dot tone-${sideTone(name)}`} aria-hidden="true" />
                {name}
              </th>
            ))}
            <th>Who wins</th>
          </tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  );
}

// The "which was better?" call: <Verdict winner="Claude Code">why</Verdict>
function Verdict({ winner = "", children }: { winner?: string; children?: ReactNode }) {
  const tone = winnerTone(winner);
  return (
    <aside className={`post-verdict post-verdict--${tone}`}>
      <p className="post-verdict-head">
        {winner === "Tie" ? "Result" : "Winner"} <span className={`post-pill tone-${tone}`}>{winner}</span>
      </p>
      {children}
    </aside>
  );
}

// GitHub repo cards: <Repos><Repo name="owner/repo" desc="..." /></Repos>
// The link is built from `name`, so it always points at github.com/<name>.
function Repos({ children }: { children?: ReactNode }) {
  return <div className="post-repos">{children}</div>;
}

function Repo({ name = "", desc }: { name?: string; desc?: string }) {
  const [owner, repo] = name.split("/");
  return (
    <a className="post-repo" href={`https://github.com/${name}`} target="_blank" rel="noreferrer">
      <span className="post-repo-icon" aria-hidden="true">
        <GitHubIcon className="h-5 w-5" />
      </span>
      <span className="post-repo-text">
        <span className="post-repo-name">
          {owner}/<strong>{repo}</strong>
        </span>
        {desc ? <span className="post-repo-desc">{desc}</span> : null}
      </span>
      <ArrowUpRight className="post-repo-arrow h-4 w-4" strokeWidth={2.6} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// Inline pieces for ordinary Markdown tables:
//   <Pill who="Claude Code" />            a winner pill ("Tie" and anything else is plain)
//   <Best who="FreeHand">$1.39</Best>     highlights the winning value with a tick
function Pill({ who = "" }: { who?: string }) {
  return <span className={`post-pill tone-${winnerTone(who)}`}>{who}</span>;
}

function Best({ who = "", children }: { who?: string; children?: ReactNode }) {
  return <span className={`post-best tone-${sideTone(who)}`}>{children}</span>;
}

// A collapsed box for long source text, like the exact prompt an agent got.
function Prompt({ title = "Full prompt", children }: { title?: string; children?: ReactNode }) {
  return (
    <details className="post-prompt">
      <summary>{title}</summary>
      {children}
    </details>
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
  Clips,
  Clip,
  Numbers,
  Row,
  Verdict,
  Prompt,
  Pill,
  Best,
  Repos,
  Repo,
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
