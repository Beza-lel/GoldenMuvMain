import type { ImageMetadata } from 'astro';
import slmPhotos1 from '../assets/images/gallery/slm-photos-1.jpg';
import slmPhotos2 from '../assets/images/gallery/slm-photos-2.jpg';
import slmPhotos3 from '../assets/images/gallery/slm-photos-3.jpg';
import slmPhotos4 from '../assets/images/gallery/slm-photos-4.jpg';
import slmPhotos5 from '../assets/images/gallery/slm-photos-5.jpg';
import slmPhotos6 from '../assets/images/gallery/slm-photos-6.jpg';
import slmPhotos7 from '../assets/images/gallery/slm-photos-7.jpg';
import slmGrad1 from '../assets/images/gallery/slm-grad-1.jpg';
import slmGrad2 from '../assets/images/gallery/slm-grad-2.jpg';
import slmGrad3 from '../assets/images/gallery/slm-grad-3.jpg';
import slmGrad4 from '../assets/images/gallery/slm-grad-4.jpg';
import slmGrad5 from '../assets/images/gallery/slm-grad-5.jpg';
import slmGrad6 from '../assets/images/gallery/slm-grad-6.jpg';
import slmGrad7 from '../assets/images/gallery/slm-grad-7.jpg';
import nlaPhotos1 from '../assets/images/gallery/nla-photos-1.jpg';
import nlaPhotos2 from '../assets/images/gallery/nla-photos-2.jpg';
import nlaPhotos3 from '../assets/images/gallery/nla-photos-3.jpg';
import nlaPhotos4 from '../assets/images/gallery/nla-photos-4.jpg';
import nlaPhotos5 from '../assets/images/gallery/nla-photos-5.jpg';
import nlaPhotos6 from '../assets/images/gallery/nla-photos-6.jpg';
import nlaPhotos7 from '../assets/images/gallery/nla-photos-7.jpg';
import nlaGrad1 from '../assets/images/gallery/nla-grad-1.jpg';
import nlaGrad2 from '../assets/images/gallery/nla-grad-2.jpg';
import nlaGrad3 from '../assets/images/gallery/nla-grad-3.jpg';
import nlaGrad4 from '../assets/images/gallery/nla-grad-4.jpg';
import nlaGrad5 from '../assets/images/gallery/nla-grad-5.jpg';
import nlaGrad6 from '../assets/images/gallery/nla-grad-6.jpg';
import nlaGrad7 from '../assets/images/gallery/nla-grad-7.jpg';

export interface GalleryTab {
	id: string;
	label: string;
	subject: string;
	photos: ImageMetadata[];
}

export const galleryIntro = {
	title: 'Gallery',
	body: "Explore photos from GLA's SLM and NLA sessions and graduations.",
};

export const galleryHeroMoments = [
	{
		photo: nlaPhotos1,
		alt: 'A participant shares ideas during an NLA session.',
	},
	{
		photo: slmGrad1,
		alt: 'An SLM participant receives a graduation certificate.',
	},
];

export const galleryTabs: GalleryTab[] = [
	{
		id: 'slm-photos',
		label: 'SLM Sessions',
		subject: 'SLM session',
		photos: [slmPhotos1, slmPhotos2, slmPhotos3, slmPhotos4, slmPhotos5, slmPhotos6, slmPhotos7],
	},
	{
		id: 'slm-grad',
		label: 'SLM Graduations',
		subject: 'SLM graduation',
		photos: [slmGrad1, slmGrad2, slmGrad3, slmGrad4, slmGrad5, slmGrad6, slmGrad7],
	},
	{
		id: 'nla-photos',
		label: 'NLA Sessions',
		subject: 'NLA session',
		photos: [nlaPhotos1, nlaPhotos2, nlaPhotos3, nlaPhotos4, nlaPhotos5, nlaPhotos6, nlaPhotos7],
	},
	{
		id: 'nla-grad',
		label: 'NLA Graduations',
		subject: 'NLA graduation',
		photos: [nlaGrad1, nlaGrad2, nlaGrad3, nlaGrad4, nlaGrad5, nlaGrad6, nlaGrad7],
	},
];
