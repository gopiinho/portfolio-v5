import type { ImageMetadata } from 'astro';
import { PHOTO_CAPTIONS } from '../data/photos';

const files = import.meta.glob<ImageMetadata>(
	'/src/assets/photos/*.{jpg,jpeg,png,webp,avif}',
	{ eager: true, import: 'default' },
);

export type Photo = {
	/** Filename without extension. */
	id: string;
	filename: string;
	src: ImageMetadata;
	caption: string;
	alt: string;
};

function humanize(value: string): string {
	const cleaned = value
		.replace(/^\d+[-_]/, '')
		.replace(/[-_]+/g, ' ')
		.trim();
	return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/** Every image in `src/assets/photos`, ordered by filename. */
export function getPhotos(): Photo[] {
	return Object.entries(files)
		.map(([path, src]) => {
			const filename = path.split('/').pop() ?? path;
			const id = filename.replace(/\.[^.]+$/, '');
			const caption = PHOTO_CAPTIONS[filename] ?? PHOTO_CAPTIONS[id] ?? humanize(id);
			return { id, filename, src, caption, alt: caption };
		})
		.sort((a, b) => a.filename.localeCompare(b.filename));
}
