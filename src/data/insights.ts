import type { ImageMetadata } from 'astro';
import hero from '../assets/images/insights/hero.jpg';

export const insightsHero: { image: ImageMetadata; title: string; subtitle: string } = {
	image: hero,
	title: 'Perspectives on leadership, institutional performance and professional development.',
	subtitle:
		'GLA Insights shares thinking from our methodology, faculty perspectives and the institutional leadership challenges our community navigates.',
};

export const programmeVideos = [
	{
		group: 'National Leadership Programme (NLP)',
		videos: [
			{ title: 'NLP Cohort II Thriller', href: 'https://youtu.be/aKj8TrKjAhs', videoId: 'aKj8TrKjAhs' },
			{ title: 'NLP III', href: 'https://youtu.be/jaemgKpbWDY', videoId: 'jaemgKpbWDY' },
			{ title: 'NLP IV', href: 'https://youtu.be/8d5ofY0J-1U', videoId: '8d5ofY0J-1U' },
		],
	},
	{
		group: 'Strategic Leadership Masterclass (SLM)',
		videos: [
			{ title: 'SLM Cohort I Thriller', href: 'https://youtu.be/L_lvCsKOxwk', videoId: 'L_lvCsKOxwk' },
			{ title: 'SLM Cohort II Thriller', href: 'https://youtu.be/fhNrCWucQBg', videoId: 'fhNrCWucQBg' },
		],
	},
] as const;
