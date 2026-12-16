#!/usr/bin/env node
import { access, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const args = process.argv.slice(2);
const words = [];
const flags = {};

for (let i = 0; i < args.length; i += 1) {
	const arg = args[i];
	if (arg.startsWith('--')) {
		const key = arg.slice(2);
		const next = args[i + 1];
		if (next && !next.startsWith('--')) {
			flags[key] = next;
			i += 1;
		} else {
			flags[key] = true;
		}
	} else {
		words.push(arg);
	}
}

const title = words.join(' ').trim();

if (!title) {
	console.error('Usage: bun run new "Post title" [--description "..."] [--tags writing,tooling] [--publish]');
	process.exit(1);
}

const slug = title
	.normalize('NFKD')
	.replace(/[\u0300-\u036f]/g, '')
	.toLowerCase()
	.replace(/[^a-z0-9]+/g, '-')
	.replace(/^-+|-+$/g, '')
	.slice(0, 80);

if (!slug) {
	console.error('Could not turn that title into a filename. Try a title with letters or numbers.');
	process.exit(1);
}

const description =
	typeof flags.description === 'string' ? flags.description : 'A short summary of this post.';
const tags =
	typeof flags.tags === 'string'
		? flags.tags
				.split(',')
				.map((tag) => tag.trim())
				.filter(Boolean)
		: [];
const draft = flags.publish ? false : true;
const date = new Date().toISOString().slice(0, 10);
const folder = path.join(process.cwd(), 'src', 'content', 'blog');
const file = path.join(folder, `${slug}.md`);

try {
	await access(file);
	console.error(`A post already exists at ${path.relative(process.cwd(), file)}`);
	process.exit(1);
} catch {
	// File does not exist, which is what we want.
}

const escape = (value) => value.replace(/'/g, "''");
const tagList = tags.length > 0 ? `\n  - ${tags.map(escape).join('\n  - ')}` : ' []';

const contents = `---
title: '${escape(title)}'
description: '${escape(description)}'
date: ${date}
tags:${tagList}
draft: ${draft}
---

Opening paragraph. Replace this with the real thing.

## A heading

Markdown works as you would expect: **bold**, _italic_, [links](https://example.com), lists, tables, and fenced code blocks.
`;

await mkdir(folder, { recursive: true });
await writeFile(file, contents, 'utf8');

console.log(`\nCreated ${path.relative(process.cwd(), file)}\n`);
console.log('Next steps:');
console.log('  1. Edit the title and description in the frontmatter.');
console.log('  2. Run `bun dev` and open http://localhost:4321/blog/ to preview.');
console.log('  3. Set `draft: false` when you are ready to publish, then commit and push.');
if (draft) console.log('\nThis post is a draft: it will not appear in production builds.');
