import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export const GET: APIRoute = async (context) => {
	const posts = (await getCollection('blog'))
		.filter((post) => !post.data.draft && !post.id.startsWith('_'))
		.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

	return rss({
		title: `${SITE.name} — Blog`,
		description: SITE.description,
		site: context.site ?? SITE.url,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.date,
			link: `/blog/${post.id}/`,
			categories: post.data.tags,
		})),
		customData: '<language>en-us</language>',
	});
};
