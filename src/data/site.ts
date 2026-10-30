import type { IconName } from '../lib/icons';

export interface SocialLink {
	label: string;
	icon: IconName;
	/** Omit until the profile exists; the item renders as disabled instead of a dead `#` link. */
	href?: string;
}

export const site = {
	name: 'Goldenmuv Leadership Academy',
	shortName: 'GLA',
	description:
		'Goldenmuv Leadership Academy prepares executives, senior managers and future consultants to shape the institutions they serve.',
	phones: ['+2349060141044', '+2347030607589'],
	address: 'Suite 301B DBM Plaza, Aminu Kano Crescent, Wuse II, Abuja',
	socials: [
		{ label: 'LinkedIn', icon: 'linkedin' },
		{ label: 'Instagram', icon: 'instagram' },
		{ label: 'Facebook', icon: 'facebook' },
	] as SocialLink[],
} as const;

export interface NavLink {
	label: string;
	/** Omit for pages that do not exist yet; the item renders as disabled. */
	href?: string;
	/** Sub-links shown in a dropdown under the item. */
	children?: { label: string; href: string }[];
}

export const navLinks: NavLink[] = [
	{ label: 'Home', href: '/' },
	{
		label: 'About',
		href: '/about',
		children: [
			{ label: 'About GLA', href: '/about' },
			{ label: 'Methodology', href: '/methodology' },
			{ label: 'Frameworks', href: '/frameworks' },
		],
	},
	{ label: 'Programmes', href: '/programmes' },
	{ label: 'Courses', href: '/courses' },
	{ label: 'Insights', href: '/insights' },
	{ label: 'Gallery', href: '/gallery' },
];

export interface FooterLink {
	label: string;
	/** Omit for pages that do not exist yet; the item renders as disabled. */
	href?: string;
}

export const footerColumns: { title: string; links: FooterLink[] }[] = [
	{
		title: 'Learn More',
		links: [
			{ label: 'About GLA', href: '/about' },
			{ label: 'Our Methodology', href: '/methodology' },
			{ label: 'GLA Frameworks', href: '/frameworks' },
		],
	},
	{
		title: 'Explore',
		links: [
			{ label: 'Programmes', href: '/programmes' },
			{ label: 'Courses', href: '/courses' },
			{ label: 'Corporate Learning', href: '/programmes#corporate-learning' },
			{ label: 'Insights', href: '/insights' },
		],
	},
	{
		title: 'Engage',
		links: [
			{ label: 'Newsletter', href: '/#newsletter' },
			{ label: 'FAQs', href: '/#faqs' },
			{ label: 'Contact', href: '/#contact' },
		],
	},
];
