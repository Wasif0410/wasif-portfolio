---
# ──────────────────────────────────────────────────────────────────────────
# POST TEMPLATE. Files whose name starts with "_" are ignored, so this one
# never shows up on the site.
#
# To write a post:
#   1. Copy this file into content/writing/ and rename it. The file name is
#      the URL: content/writing/my-new-post.md -> /writing/my-new-post
#      Use lowercase letters, numbers and dashes only.
#   2. Fill in the fields below and write the post under the second "---".
#   3. Run `npm run dev` and open http://localhost:3000/writing/my-new-post
#
# Use .md for plain Markdown (recommended). Use .mdx only if you want the
# extra components shown at the bottom of this file.
# ──────────────────────────────────────────────────────────────────────────

# REQUIRED. The post title.
title: "My New Post"

# REQUIRED. Publish date, written as YYYY-MM-DD. Posts are sorted newest first.
date: 2026-12-02

# OPTIONAL. Date of the last real edit, YYYY-MM-DD. Shown as "Updated ...".
# updated: 2026-12-10

# REQUIRED. One or two sentences. Used on the cards, in Google results and in
# link previews. ("description" also works as the field name.)
excerpt: "A one or two sentence summary of what this post is about."

# OPTIONAL. Used for the tag filter on /writing. Keep them short.
tags:
  - AI Agents
  - Notes

# OPTIONAL. One of:
#   published    live on the site (this is the default if you leave it out)
#   draft        only visible in `npm run dev`, never in production
#   coming-soon  listed with a "Coming soon" stamp, no page of its own
status: draft

# OPTIONAL. Card and header colour: sun, sky, bubble, mint or tomato.
# Leave it out and the post gets a colour picked from its file name.
tone: mint

# OPTIONAL. true pins this post to the big "featured" slot on /writing.
# Without it, the newest published post is featured.
# featured: true

# OPTIONAL. Cover image, shown on the post page and in link previews.
# Put the file in public/writing/ and start the path with "/".
# coverAlt is required whenever cover is set.
# cover: /writing/my-new-post-cover.png
# coverAlt: "What the image shows, for screen readers"

# OPTIONAL. A picture for this post's card on /writing only (shown on the
# paper sheet instead of the reading time). Not used on the post page.
# cardAlt is required whenever card is set.
# card: /writing/my-new-post-card.png
# cardAlt: "What the image shows, for screen readers"

# OPTIONAL. Where else this piece lives. Each one becomes a button on the post.
# medium: https://medium.com/@wasifsaeed0410/your-post
# github: https://github.com/Wasif0410/your-repo
# links:
#   - label: Slides
#     url: https://example.com/slides
---

Write the post here in Markdown. The title, date, reading time, tags and
link buttons are added for you, so start straight with the first paragraph.

## Use ## for section headings

Every heading gets its own anchor link, so you can share
`/writing/my-new-post#use--for-section-headings`. Use ### for sub-sections.
(A single # is turned into ## because the title is already the page heading.)

Plain text, **bold**, _italic_, `inline code` and [links](https://example.com)
all work. Links to other pages on the site can start with "/", like
[the writing page](/writing).

- Bullet lists
- work like this

1. Numbered lists
2. work like this

> Blockquotes are good for a quote or a key point.

```python
# Code blocks, with the language after the three backticks
print("hello")
```

| Tables | work too |
| --- | --- |
| They scroll sideways | on small screens |

![Describe the image here, it becomes the alt text](/writing/example.png)

---

A line of three dashes, like the one above, draws a divider.

<!--
MDX ONLY (files ending in .mdx):
You can drop in a callout box anywhere in the post:

<Note title="Heads up" tone="sun">
  Text inside the box. **Markdown** works in here.
</Note>

In .mdx files, a bare "<" or "{" in normal text is read as code. Write
&lt; and &#123; instead, or stick with a .md file.
-->
