# Personal site

A small, static personal site: resume on the home page, a Markdown blog, a photo gallery, and a couple of personal pages. Built with [Astro](https://astro.build) and deployed to Cloudflare Workers.

No database, no CMS, no client-side framework. Posts are Markdown files in a folder.

## Quick start

```bash
bun install
bun dev        # http://localhost:4321
bun build      # static output in dist/
bun preview    # preview the production build
bun check      # type-check .astro files
```

## Writing a post

```bash
bun run new "What makes a side project worth finishing"
```

Add `--tags writing,tooling` to prefill tags, `--description "..."` for the summary, or `--publish` to create it with `draft: false`.

That creates `src/content/blog/what-makes-a-side-project-worth-finishing.md` with frontmatter filled in. Then:

1. Open the file in any editor (VS Code, Obsidian, iA Writer, or GitHub in a browser).
2. Write Markdown.
3. Preview with `bun dev`.
4. Set `draft: false`, commit, and push.

Drafts stay visible in development and are excluded from production builds, the blog index, and the RSS feed.

The blog currently has no published posts, so `/blog/` shows an empty state. There is a hidden template at `src/content/blog/_template.md` — files whose names start with `_` are never listed, routed, or included in RSS. Copy it to a new filename without the leading underscore, edit it, and set `draft: false`.

You can also create the file by hand. The frontmatter is:

```md
---
title: 'Post title'
description: 'One or two sentences used in listings, RSS, and meta tags.'
date: 2026-12-14
tags: ['writing', 'tooling']
draft: true
---

Body goes here.
```

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Shown on the post and in listings |
| `description` | yes | Used for the listing, RSS, and social previews |
| `date` | yes | `YYYY-MM-DD`; controls ordering and grouping |
| `tags` | no | Array of strings, shown at the bottom of the post |
| `draft` | no | Defaults to `false`; `true` hides it from production |
| `updated` | no | `YYYY-MM-DD`; adds an "Updated" label |
| `cover` | no | Path to a local image, e.g. `../../assets/photos/photo.jpg` |
| `coverAlt` | no | Alt text and caption for the cover image |

### Formatting

Everything in Markdown works: headings, lists, tables, blockquotes, footnotes, inline code, fenced code blocks with syntax highlighting, and images.

For images inside a post, use a path relative to the Markdown file. Astro optimizes them at build time:

```md
![Alt text](../../assets/photos/01-north-coast.jpg)
```

If the image is only decoration and not content, put it in `public/` instead and reference it as `/image.jpg`.

### Consistency

Layout consistency is enforced by structure, not discipline:

- `src/content.config.ts` validates every post's frontmatter. A typo fails the build.
- `src/layouts/PostLayout.astro` is the only post template: title, date, reading time, tags, and previous/next links.
- `.prose` in `src/styles/global.css` styles every element a post can contain.

There is no per-post styling to drift.

## Photos

Drop image files into `src/assets/photos/`. They are picked up automatically, optimized, and displayed on `/photos` (labelled **my art & photos** in the nav) in a masonry grid with a keyboard-accessible lightbox.

- Filenames control order. Prefix with numbers: `01-wondering.webp`.
- The filename becomes the caption if no override exists.
- To write custom captions, edit `src/data/photos.ts`:

```ts
export const PHOTO_CAPTIONS: Record<string, string> = {
  '01-wondering': 'wondering',
};
```

The three-image strip on the home page uses the first three images in that order.

## Editing the home page

Content lives in two files:

- `src/data/site.ts` — name, role, bio, email, social links, and the preferred-stack list used for structured data.
- `src/data/resume.ts` — `PROJECTS` (the "what i build" section) and `OPEN_SOURCE` (the open-source section). The experience and education arrays are still there but are not rendered right now.

Change the arrays and the home page updates. To bring experience or education back, re-add the relevant section to `src/pages/index.astro`.

The open-source entries reflect the pinned repos on `github.com/gopiinho` that aren't already under `PROJECTS`, plus the Swiss-Knife contributions. Edit `OPEN_SOURCE` when those change.

## Adding a personal page

Create a Markdown file in `src/content/pages/`:

```md
---
title: 'Now'
description: 'What I am doing at the moment.'
nav: 3
---

Content here.
```

It is published at `/now/` and, because `nav` is set, appears in the header in that position (1, 2, 3...). Omit `nav` to keep the page out of the navigation.

The included pages are `/about` and `/uses`.

## Deploying to Cloudflare Workers

The repo includes `wrangler.jsonc` for a static-assets Worker: Wrangler uploads `dist/` directly, with no Astro adapter and no server code. `wrangler.jsonc` also sets `not_found_handling: "404-page"` so the custom 404 page is used.

1. Push the repository to GitHub.
2. In the Cloudflare dashboard, connect the repository to a Worker via **Workers Builds** (or create the Worker first, then connect Git). The Worker name in the dashboard must match `name` in `wrangler.jsonc` (currently `portfolio`).
3. Use these build settings:
   - **Root directory:** `/`
   - **Production branch:** `main`
   - **Build command:** `bun run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Preview command:** `npx wrangler preview` (default)
4. Enable **Preview Builds** under **Settings → Build → Branch control** to get preview deployments on pushes to non-production branches and PRs.
5. Push to `main` to deploy production.

The Workers build image includes Bun (`packageManager` is pinned to `bun@1.4.4`) and Node 22, so no extra build configuration is needed.

The production URL is set to `https://gopinho.com` in three places:

- `site` in `astro.config.mjs`
- `SITE.url` in `src/data/site.ts`
- the sitemap URL in `public/robots.txt`

If you deploy under a different domain, update those along with the custom domain on the Worker. Attach the domain to the Worker under **Settings → Domains & Routes** in the Cloudflare dashboard.

To test the Worker build locally:

```bash
bun run build
bunx wrangler dev
```

The included `public/_headers` is picked up by Workers static assets for security headers and long-lived caching for hashed assets. `public/robots.txt` and `@astrojs/sitemap` are already wired up.

## Customizing the look

The site is deliberately plain: system monospace, cream paper, black rules, and classic blue links. There are no webfonts to download.

- **Colours, spacing, type scale:** CSS custom properties at the top of `src/styles/global.css`.
- **Fonts:** the `--font-mono` token uses the system monospace stack. To use a webfont, add Astro's `fonts` config and point `--font-mono` at its CSS variable.
- **Favicon and social image:** `public/favicon.svg` and `public/og.png`.

## Project structure

```
src/
  assets/photos/        images for the gallery
  components/           head, header, footer, post list, photo grid
  content/
    blog/               Markdown posts + hidden _template.md
    pages/              about, uses, and any new pages
  data/                 site info, resume, photo captions
  layouts/              base layout and post layout
  pages/                routes
  styles/global.css     design tokens and all typography
  content.config.ts     schemas for blog and pages
public/                 static files, _headers, robots.txt, OG image
scripts/new-post.mjs    post scaffolding
```

## Placeholder content

Most personal content now comes from the older gopinho.com site. These are still placeholders:

- `src/content/blog/_template.md` — a hidden template, not published; the blog has no live posts yet
- the experience and education entries in `src/data/resume.ts` (not rendered)
- `public/og.png` and `public/favicon.svg` if you want different artwork
