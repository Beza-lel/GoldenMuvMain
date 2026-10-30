import type { IconName } from '../lib/icons';

export const beliefs: { icon: IconName; title: string; description: string }[] = [
	{
		icon: 'medal-star',
		title: 'Capability is deliberate',
		description: 'Capability must be built through structured learning, not learned by trial and error.',
	},
	{
		icon: '3-square',
		title: 'Frameworks matter',
		description:
			'Professional development should be grounded in proprietary methodology that’s distinctive and intellectually rigorous',
	},
	{
		icon: 'people',
		title: 'Community endures',
		description:
			'Learning relationships should extend beyond programmes, creating multi-year connections among professionals committed to excellence.',
	},
];

export const gapStory = {
	introduction:
		'Across sectors, professionals advance into leadership roles without structured preparation for the responsibility they carry.',
	challenges: [
		{
			title:
				'Executives assume institutional leadership without formal preparation in strategic thinking and governance.',
			description:
				'Boards expect strategic vision, decision-making rigor and institutional perspective. Yet many executives reach senior roles without structured development. They learn by doing, making costly mistakes along the way.',
		},
		{
			title: 'Managers transition to strategic roles without preparation for the shift.',
			description:
				'Operational competence is not the same as strategic leadership. High-performing managers excel at execution but lack the frameworks, tools and peer perspective to lead strategically.',
		},
		{
			title:
				'Aspiring consultants pursue advisory roles without disciplined grounding in consulting methodology.',
			description:
				'Intelligence and experience are necessary but insufficient. Consulting excellence requires structured training in problem structuring, analytical rigor, and client engagement discipline.',
		},
	],
	resolution:
		'GLA exists to close these gaps.',
	response:
		'We provide structured pathways, proprietary frameworks and professional community for professionals committed to building capability deliberately and creating lasting institutional value.',
} as const;

export const relationshipParagraphs = [
	'Goldenmuv Premium Consulting advises institutions (corporations, governments, nonprofits) on strategy, organizational transformation and institutional performance.',
	'Goldenmuv Leadership Academy develops the professionals who lead and advise those institutions.',
	'The same methodology, the same professional excellence standards, not abstract theory.',
];

export const differentiators: {
	id?: string;
	icon: IconName;
	title: string;
	paragraphs: string[];
	cta?: { label: string; href: string };
}[] = [
	{
		id: 'frameworks',
		icon: '3-square',
		title: 'Proprietary Frameworks',
		paragraphs: [
			'GLA is grounded in the Four Dimensions Model; Lead Self, Lead People, Lead Performance, Lead Institutions. This distinctive framework appears across every programme, course and coaching engagement, creating intellectual coherence.',
		],
		cta: { label: 'Learn About Our Frameworks', href: '/frameworks' },
	},
	{
		icon: 'calendar-gold',
		title: 'Multi-Year Ecosystem',
		paragraphs: [
			'GLA develops professionals over years, not weeks. Progress through courses to programmes to coaching to peer communities. Remain connected through alumni networks and thought leadership.',
			'You’re building capability progressively, not checking boxes.',
		],
	},
	{
		icon: 'award',
		title: 'Institutional Credibility',
		paragraphs: [
			'Faculty are experienced practitioners, consultants, executives, institutional leaders. Learning is case-based and contextually relevant. Your development immediately translates to institutional impact.',
		],
	},
	{
		icon: 'people',
		title: 'Community of Excellence',
		paragraphs: [
			'Join a curated community of professionals committed to institutional impact, credible leadership and professional excellence. This community extends beyond single programmes.',
		],
	},
];

export const commitments = {
	toYou: [
		'Structured pathways that show where you are and where you can go',
		'Proprietary methodology grounded in professional excellence, not generic frameworks',
		'Applied learning that translates immediately to institutional impact',
		'Professional community that endures beyond programme completion',
		'Career progression with clarity and confidence',
	],
	toExcellence: [
		'Faculty expertise — Experienced practitioners, not academics',
		'Curriculum rigor — Grounded in professional practice and institutional reality',
		'Assessment integrity — Real standards, meaningful credentials',
		'Continuous improvement — Learning informed by professional evolution',
	],
};

export const deserve = [
	'Structured preparation for the responsibility they carry',
	'Proprietary methodology grounded in excellence, not generic best practices',
	'Peer community that extends beyond single programmes',
	'Learning grounded in institutional reality',
	'Clear progression pathways',
];
