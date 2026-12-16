---
title: 'Markdown is the interface'
description: 'A note on choosing files over forms, and how a small amount of structure keeps a blog consistent without a CMS.'
date: 2026-06-18
tags: ['writing', 'tooling']
draft: true
---

Every blog eventually runs into the same problem: formatting drifts. One post has a hero image, another has three different heading sizes, a third uses a blockquote because the author could not remember the callout syntax. Consistency is not a design problem. It is an input problem.

The fix is almost embarrassingly simple: make the input smaller than the output.

## Files all the way down

A post here is one Markdown file with a small block of frontmatter:

```md
---
title: 'Markdown is the interface'
description: 'A note on choosing files over forms.'
date: 2026-06-18
tags: ['writing', 'tooling']
draft: false
---

Every blog eventually runs into the same problem...
```

Everything else is the layout's job. The title, date, description, tags, and reading time are rendered the same way for every post because there is exactly one template that renders them. A typo in a field name fails the build rather than producing a page with a missing title.

| What I wanted | What I got |
| --- | --- |
| No admin dashboard | A folder of files |
| Predictable layout | One schema, one template |
| Easy backups | Git, plus a copy on my laptop |
| Writing on any device | Any text editor, including the GitHub web UI |

## The layout is the contract

The important part is not Markdown itself. It is the contract between the content and the page:

- **Frontmatter is validated.** Dates are dates, tags are a list, drafts are hidden in production.
- **Typography is global.** Headings, lists, links, code blocks, and images all live in one stylesheet.
- **Navigation is automatic.** New personal pages appear in the header when they opt in, not when someone updates a menu by hand.

That is enough structure to keep a hundred posts looking related, and little enough to avoid the feeling that writing requires a workflow.

## What I gave up

A rich text editor. Autosave. A media library with drag and drop. Image resizing happens at build time instead, and images are referenced by path. Publishing is a git push, which means the undo button is `git revert`.

For a personal site, this is not a sacrifice. It is the feature. The interface is the file, and the file will still open in twenty years.[^1]

[^1]: The footnotes work too, which is a small thing that makes longer technical posts much easier to write.
