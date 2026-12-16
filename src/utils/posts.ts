import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Newest first. */
export function sortPosts(posts: Post[]): Post[] {
	return [...posts].sort(
		(a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title),
	);
}

/** Posts that should be visible. Underscore-prefixed files are templates; drafts are dev-only. */
export function visiblePosts(posts: Post[]): Post[] {
	const listed = posts.filter((post) => !post.id.startsWith('_'));
	return import.meta.env.DEV ? sortPosts(listed) : sortPosts(listed.filter((post) => !post.data.draft));
}

export function readingTime(body = ''): number {
	const words = body.trim().split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 225));
}

export function isoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}

export function groupByYear(posts: Post[]): Array<{ year: number; posts: Post[] }> {
	const groups = new Map<number, Post[]>();
	for (const post of posts) {
		const year = post.data.date.getUTCFullYear();
		const group = groups.get(year) ?? [];
		group.push(post);
		groups.set(year, group);
	}
	return [...groups.entries()].map(([year, grouped]) => ({ year, posts: grouped }));
}
