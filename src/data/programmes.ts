import type { ImageMetadata } from 'astro';
import ccp from '../assets/images/programmes/ccp.jpg';
import coaching from '../assets/images/programmes/coaching.jpg';
import corporate from '../assets/images/programmes/corporate.jpg';
import ilp from '../assets/images/programmes/ilp.jpg';
import nlp from '../assets/images/programmes/nlp.jpg';
import slm from '../assets/images/programmes/slm.jpg';

export interface Programme {
	id: string;
	title: string;
	/** Optional visual line grouping for the programme page heading. */
	headingLines?: string[];
	paragraphs: string[];
	meta?: string;
	cta: { label: string; href: string };
	image: ImageMetadata;
	imageAlt: string;
	narrowTitle?: boolean;
}

// NLP and SLM copy uses the confirmed distinction already published on the Frameworks page.
// Corporate Learning currently has no confirmed descriptive copy in the source material.

export const programmes: Programme[] = [
	{
		id: 'ilp',
		title: 'Global institutional perspective. Strategic leadership at scale.',
		headingLines: ['Global institutional', 'perspective.', 'Strategic leadership', 'at scale.'],
		paragraphs: [
			'The International Leadership Programme is GLA’s flagship executive development experience for senior leaders seeking to deepen their strategic leadership and institutional perspective in global contexts.',
			'ILP creates a rare peer learning environment where institutional leaders from across Africa and beyond engage with global perspectives, institutional excellence standards, and fellow executives committed to creating lasting impact.',
		],
		meta: '3-day intensive cohort programme | Annual | International location | Selective admission',
		cta: { label: 'Talk with Our Team', href: '/#contact' },
		image: ilp,
		imageAlt: 'A GLA facilitator presenting beside a screen of presentation guidelines',
	},
	{
		id: 'nlp',
		title: 'National Leadership Programme (NLP)',
		paragraphs: ['NLP is for directors/senior executives seeking to deepen strategic leadership.'],
		cta: { label: 'Schedule a Consultation', href: '/#contact' },
		image: nlp,
		imageAlt: 'Participants seated around a long table in a GLA training room',
		narrowTitle: true,
	},
	{
		id: 'slm',
		title: 'Strategic Leadership Masterclass (SLM)',
		paragraphs: ['SLM is for managers preparing for director level.'],
		cta: { label: 'Schedule a Consultation', href: '/#contact' },
		image: slm,
		imageAlt: 'A facilitator in a dark suit presenting key notes on a screen',
		narrowTitle: true,
	},
	{
		id: 'ccp',
		title: 'Build professional advisory excellence. Become a consultant who advises with authority.',
		headingLines: ['Build professional', 'advisory excellence.', 'Become a consultant', 'who advises with', 'authority.'],
		paragraphs: [
			'The Consulting Capability Programme is GLA’s structured pathway for professionals building or transitioning into management consulting.',
			'Over 3 months of part-time, blended learning, CCP develops the six interconnected disciplines of consulting excellence: problem structuring, evidence design, analytical reasoning, advisory communication, client engagement and quality assurance.',
			'No prior consulting experience required. CCP is for complete career transitions.',
		],
		meta: '3-month part-time programme | Blended delivery',
		// TODO: the Figma file has a placeholder note here ("What the Certificate Signifies and What the
		// Certificate Does NOT Guarantee"). Add the real certificate wording once it is supplied.
		cta: { label: 'Schedule a Consultation', href: '/#contact' },
		image: ccp,
		imageAlt: 'A consultant in a light blue shirt and red tie seated on a bench',
	},
	{
		id: 'coaching',
		title: 'Executive Coaching',
		headingLines: ['Executive Coaching'],
		paragraphs: [
			'Executive Coaching is personalized, one-on-one development support for institutional leaders seeking to strengthen their leadership capability, navigate professional challenges and accelerate their institutional impact.',
			'GLA coaching is grounded in our proprietary frameworks and delivered by experienced coaches with institutional leadership backgrounds. It complements our programmes, deepens learning, and supports sustained professional development.',
		],
		meta: '1-on-1 coaching | Flexible engagement | Experienced coaches | Programme-linked or standalone',
		cta: { label: 'Explore coaching options', href: '/#contact' },
		image: coaching,
		imageAlt: 'A smiling GLA coach in a pinstripe jacket with her arms folded',
	},
	{
		id: 'corporate-learning',
		title: 'Corporate Learning',
		paragraphs: [],
		cta: { label: 'Discuss organisational needs', href: '/#contact' },
		image: corporate,
		imageAlt: 'A smiling professional in a blue checked suit and red tie',
	},
];
