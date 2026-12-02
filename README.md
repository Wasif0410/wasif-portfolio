# Wasif Portfolio

Personal portfolio site for Wasif Saeed, built with Next.js and deployed on Vercel.

## Commands

```bash
npm run dev
npm run build
npm run lint
```

## Structure

```text
src/
  app/                  Next.js app shell, global CSS, metadata
  components/
    about/              About section components and icons
    education/          Education section
    experience/         Experience timeline/cards
    hero/               Hero and sketch layer
    layout/             Navigation, footer, status dock
    projects/           Project notebook
    skills/             Skills section
    ui/                 Shared icons and visual primitives
    writing/            Writing index, cards and the post page pieces
  data/
    portfolio.ts        Portfolio content and links
  lib/
    posts.ts            Reads the posts in content/writing

content/
  writing/              Blog posts, one Markdown file each

public/
  company-logos/        Experience logos
  projects/             Project preview artwork
  WasifSaeed_Resume.pdf
```

## Writing a post

Every post is one file in `content/writing/`. The file name is the URL, so
`content/writing/my-new-post.md` becomes `/writing/my-new-post` (lowercase
letters, numbers and dashes only). No code changes are needed: add the file and
it shows up on `/writing`, on the home page, in the sitemap and on its own page.

1. Copy `content/writing/_template.md` to a new file and rename it. The
   template explains every field. Files starting with `_` are ignored.
2. Fill in the frontmatter at the top and write the post below it in Markdown.
3. Run `npm run dev` and open `http://localhost:3000/writing/my-new-post`.
   (If a brand-new file shows a 404, refresh once.)

Frontmatter fields:

| Field | Required | What it does |
| --- | --- | --- |
| `title` | yes | Post title |
| `date` | yes | Publish date, `YYYY-MM-DD`. Posts are sorted newest first |
| `excerpt` | yes | One or two sentences for cards, Google and link previews |
| `tags` | no | List of topics, shown as chips on the post's card |
| `status` | no | `published` (default), `draft` or `coming-soon` |
| `updated` | no | Date of the last real edit, `YYYY-MM-DD` |
| `tone` | no | Card colour: `sun`, `sky`, `bubble`, `mint` or `tomato` |
| `featured` | no | `true` pins the post to the big slot on `/writing` |
| `cover` / `coverAlt` | no | Image in `public/` (path starting with `/`) and its alt text |
| `medium` / `github` | no | Links shown as "Also on Medium" / "Code on GitHub" buttons |
| `links` | no | Other links, as a list of `label` + `url` |

- **Drafts** (`status: draft`) show up while running `npm run dev`, marked
  "Draft", and are left out of production builds.
- **Coming soon** (`status: coming-soon`) pieces are listed with a "Coming soon"
  stamp and have no page. The body can stay empty.
- Use `.md` for plain Markdown. Use `.mdx` only if you want the `<Note>` callout
  box; in `.mdx`, a bare `<` or `{` in text is read as code.
- Markdown supports headings, lists, links, quotes, code blocks, tables, task
  lists and images (put images in `public/writing/`).
- A missing or invalid field stops the build with a message naming the file and
  the field, so mistakes don't reach the live site.
