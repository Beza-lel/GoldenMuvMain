import type { ImageMetadata } from 'astro';

export interface GalleryTab {
	id: string;
	label: string;
	subject: string;
	photos: ImageMetadata[];
}

const loadPhotoSet = (images: Record<string, { default: ImageMetadata }>): ImageMetadata[] =>
	Object.entries(images)
		.sort(([left], [right]) => left.localeCompare(right))
		.slice(0, 70)
		.map(([, image]) => image.default);

const slmPhotos = loadPhotoSet(
	import.meta.glob<{ default: ImageMetadata }>('../assets/images/gallery/slm/*.jpg', { eager: true }),
);
const nlpPhotos = loadPhotoSet(
	import.meta.glob<{ default: ImageMetadata }>('../assets/images/gallery/nlp/*.jpg', { eager: true }),
);
const nlaPhotos = loadPhotoSet(
	import.meta.glob<{ default: ImageMetadata }>('../assets/images/gallery/nla/*.jpg', { eager: true }),
);

export const galleryIntro = {
	title: 'Gallery',
	body: 'Explore photographs from GLA’s SLM, NLP, and NLA programmes.',
};

export const galleryHeroMoments = [
	{
		photo: slmPhotos[0],
		alt: 'Photograph from the SLM programme.',
	},
	{
		photo: nlpPhotos[0],
		alt: 'Photograph from the NLP programme.',
	},
];

export const galleryTabs: GalleryTab[] = [
	{
		id: 'slm-photos',
		label: 'SLM Pictures',
		subject: 'SLM programme photo',
		photos: slmPhotos,
	},
	{
		id: 'nlp-photos',
		label: 'NLP Pictures',
		subject: 'NLP programme photo',
		photos: nlpPhotos,
	},
	{
		id: 'nla-photos',
		label: 'NLA Pictures',
		subject: 'NLA programme photo',
		photos: nlaPhotos,
	},
];
