import type { IconName } from '../lib/icons';

export const stats = [
	{ value: '1k+', label: ['Leaders and professionals', 'trained in one year'], tone: 'light' },
	{ value: '₦300M', label: ['Worth of CSR training delivered'], tone: 'light', currency: true },
	{ value: '500+', label: ['NGOs, MDAs, and Businesses supported'], tone: 'dark' },
] as const;

export const beginItems: {
	icon: IconName;
	title: string;
	description: string;
	cta: { label: string; href: string; variant: 'solid' | 'outline' };
}[] = [
	{
		icon: 'chart-bar',
		title: 'Leadership Capability Assessment',
		description:
			'Understand where you are and where you could go. Take our free assessment designed for professionals at different stages.',
		cta: { label: 'Start Assessment', href: '#assessment', variant: 'outline' },
	},
	{
		icon: 'download',
		title: 'The Four Dimensions of Professional Growth',
		description:
			"Understand GLA's distinctive approach to professional development. See how the Four Dimensions model applies to your career stage.",
		cta: { label: 'Download PDF', href: '/frameworks', variant: 'outline' },
	},
	{
		icon: 'video-play',
		title: 'GLA Perspective: Leadership in Complexity',
		description:
			"10-minute faculty perspective on strategic leadership in today's institutional environment.",
		cta: { label: 'Watch Video', href: '#perspective', variant: 'outline' },
	},
	{
		icon: 'quote',
		title: 'Executive Briefing (30 minutes)',
		description:
			"Discuss your development goals with a GLA team member. Understand which pathway fits and what's next.",
		cta: { label: 'Schedule Briefing', href: '#contact', variant: 'solid' },
	},
];

export const whyItems: { icon: IconName; title: string }[] = [
	{ icon: 'check', title: 'Proprietary frameworks that create credibility' },
	{ icon: 'globe', title: 'Multi-year ecosystem, not one-off programmes' },
	{ icon: 'award', title: 'Grounded in institutional reality' },
	{ icon: 'people', title: 'Community of institutional leaders' },
];

export const advantageParagraphs = [
	'GLA professionals create lasting institutional value.',
	'They are trusted to lead complex organizations. They advise with authority.',
	'They progress confidently to the next level.',
	'This is what three years of structured learning, proprietary frameworks and peer community creates.',
];

export const ctaCards = [
	{
		title: 'Find your pathway',
		description: 'Understand which GLA pathway matches your aspirations and current stage',
		cta: { label: 'Start Here', href: '#assessment' },
	},
	{
		title: 'Explore programmes',
		description: 'View ILP, NLP, SLM, CCP and courses',
		cta: { label: 'Explore Programmes', href: '/programmes' },
	},
	{
		title: 'Schedule a consultation',
		description: 'Talk with our team about your development goals',
		cta: { label: 'Connect With Us', href: '#contact' },
	},
];

export interface Faq {
	question: string;
	answer: string;
}

export const faqs: Faq[] = [
	{
		question: 'What is the difference between SLM, NLP and ILP?',
		answer:
			'SLM is designed for managers preparing for director-level responsibility. NLP serves directors and senior executives deepening their strategic leadership in Nigerian institutional contexts. ILP adds global perspective and international institutional exposure for leaders with cross-border or global responsibilities.',
	},
	{
		question: 'Do I need prior consulting experience for the Consulting Capability Programme?',
		answer:
			'No. GLA states that CCP requires no prior consulting experience and supports complete career transitions. It develops six disciplines: problem structuring, evidence design, analytical reasoning, advisory communication, client engagement and quality assurance.',
	},
	{
		question: 'How do the Four Dimensions work across different programmes?',
		answer:
			'The Four Dimensions are Lead Self, Lead People, Lead Performance and Lead Institutions. Courses, programmes and coaching develop one or more dimensions, depending on the audience and development stage.',
	},
	{
		question: 'Can I take courses without committing to a full programme?',
		answer:
			'Yes. GLA offers short professional courses, each focused on a specific capability within its broader methodology and pathways. You can explore the courses individually and check their current schedules on the Courses page.',
	},
	{
		question: 'How does executive coaching relate to the programmes?',
		answer:
			'Executive Coaching is personalized, one-on-one development grounded in GLA’s frameworks. It can complement a programme or be pursued as a standalone engagement, helping leaders apply learning to real challenges.',
	},
	{
		question: 'What does the GLA Certificate in Consulting Capability actually signify?',
		answer:
			'CCP develops six consulting disciplines, but GLA’s current programme information does not yet specify the certificate’s external recognition or guarantees. Contact the team for the official certificate details.',
	},
	{
		question: 'Is GLA only for Nigerian professionals?',
		answer:
			'No. GLA is based in Nigeria, and its International Leadership Programme brings together institutional leaders from across Africa and beyond. Contact the team to confirm availability and delivery options for your location.',
	},
	{
		question: 'How do I know which pathway is right for me?',
		answer:
			'Start with the free Leadership Capability Assessment, then compare programmes and courses by your role and development goals. A consultation with the GLA team can help you choose a pathway that fits your current stage.',
	},
	{
		question:
			'What is the relationship between Goldenmuv Leadership Academy and Goldenmuv Premium Consulting?',
		answer:
			'Goldenmuv Premium Consulting advises corporations, governments and nonprofits on strategy, organizational transformation and institutional performance. Goldenmuv Leadership Academy develops the professionals who lead and advise those institutions, using the same methodology and professional standards.',
	},
	{
		question: 'How do I start?',
		answer:
			'Take the free Leadership Capability Assessment, explore the programmes and courses, or schedule a 30-minute consultation to discuss your development goals with the GLA team.',
	},
];
