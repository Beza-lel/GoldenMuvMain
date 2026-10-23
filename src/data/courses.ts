import type { ImageMetadata } from 'astro';
import course1 from '../assets/images/courses/strategic-thinking.jpg';
import course2 from '../assets/images/courses/problem-structuring.jpg';
import course3 from '../assets/images/courses/research-evidence.jpg';
import course4 from '../assets/images/courses/executive-communication.jpg';
import course5 from '../assets/images/courses/organizational-diagnostics.jpg';

export interface CourseDetail {
	tagline: string;
	why: string[];
	audience: string[];
	develop: string[];
	outcomesIntro: string;
	outcomes: string[];
	approach: string[];
	ctaSupportingCopy: string;
	theme: 'perspective' | 'structure' | 'evidence' | 'communication' | 'diagnostic';
}

export interface Course {
	slug: string;
	title: string;
	/** One line shown on the course card. */
	tagline: string;
	/** Duration, delivery and scheduling, shown as the three meta items. */
	duration: string;
	delivery: string;
	scheduling: string;
	image: ImageMetadata;
	/** CSS `object-position` for the image on the course page, when the subject is not centred. */
	detailImagePosition?: string;
	/** Existing overview card description; individual detail copy lives in `detail`. */
	description?: string;
	/** Shown on the featured course overview card. */
	cohort?: string;
	status?: string;
	detail: CourseDetail;
}

export const courses: Course[] = [
	{
		slug: 'strategic-thinking-for-managers',
		title: 'Strategic Thinking for Managers',
		tagline: 'Move from tactical problem-solving to strategic clarity.',
		duration: '2-day intensive',
		delivery: 'Blended delivery',
		scheduling: 'Flexible scheduling',
		image: course1,
		detailImagePosition: '50% 36%',
		description:
			'This course is for managers and functional heads who need to think beyond day-to-day execution. Many high-performing managers reach senior levels still operating primarily in tactical mode. This course builds the strategic perspective required for greater responsibility.',
		cohort: 'Cohort 3',
		status: 'Coming soon',
		detail: {
			tagline: 'Move from tactical problem-solving to strategic clarity.',
			why: [
				'This course is for managers and functional heads who need to think beyond day-to-day execution.',
				'Many high-performing managers reach senior levels still operating primarily in tactical mode. This course builds the strategic perspective required for greater responsibility.',
			],
			audience: [
				'Managers with 5+ years experience seeking stronger strategic thinking',
				'Functional heads who need to see beyond their function',
				'High-potential leaders preparing for director-level responsibility',
				'Professionals who want to understand their organisation more strategically',
			],
			develop: [
				'Strategic perspective… the ability to see the organisation within its broader context',
				'Practical strategic frameworks for analysis and prioritisation',
				'Clarity in articulating strategic direction and priorities',
			],
			outcomesIntro: 'Upon completion, you will be able to:',
			outcomes: [
				'Distinguish strategic thinking from tactical thinking',
				'Apply proven frameworks for strategic analysis',
				'View your organisation strategically — its position, priorities and dynamics',
				'Think beyond your function and contribute to organisational strategy',
				'Identify and communicate clear strategic priorities',
			],
			approach: [
				'Expert input on strategic frameworks',
				'Applied exercises using real organisational scenarios',
				'Peer dialogue with fellow managers',
				'Practical tools you can use immediately in your role',
			],
			ctaSupportingCopy: 'Discuss whether this course fits your development goals',
			theme: 'perspective',
		},
	},
	{
		slug: 'problem-structuring-and-analysis',
		title: 'Problem Structuring & Analysis',
		tagline: 'Turn complex challenges into clear, solvable components',
		duration: '2-day intensive',
		delivery: 'Blended delivery',
		scheduling: 'Flexible scheduling',
		image: course2,
		detail: {
			tagline: 'Turn complex challenges into clear, solvable components.',
			why: [
				'Complex problems overwhelm people who lack structured approaches. This course teaches the disciplined method consultants use to break challenges into manageable parts before analysis begins.',
			],
			audience: [
				'Career transitioners entering consulting or advisory roles',
				'Early-career professionals building analytical capability',
				'Managers who want stronger problem-solving discipline',
				'Anyone who regularly faces complex, ambiguous challenges',
			],
			develop: [
				'Problem structuring capability — moving from confusion to clarity',
				'Hypothesis-driven thinking',
				'A solid foundation for rigorous analysis',
			],
			outcomesIntro: 'Upon completion, you will be able to:',
			outcomes: [
				'Structure complex problems into analysable components',
				'Develop and test clear hypotheses',
				'Create issue trees and logic frameworks',
				'Avoid wasted analytical effort by defining the problem first',
				'Approach problems with consulting-level discipline',
			],
			approach: [
				'Expert input from experienced consultants',
				'Real problem cases',
				'Frameworks and templates you take away',
				'Peer learning and discussion',
			],
			ctaSupportingCopy: 'Explore how this course builds your analytical foundation',
			theme: 'structure',
		},
	},
	{
		slug: 'research-and-evidence-design',
		title: 'Research & Evidence Design',
		tagline: 'Design research that produces credible, decision-ready evidence.',
		duration: '2-day intensive',
		delivery: 'Blended delivery',
		scheduling: 'Flexible scheduling',
		image: course3,
		detail: {
			tagline: 'Design research that produces credible, decision-ready evidence.',
			why: [
				'Strong analysis depends on strong evidence. Many professionals jump into data collection without a clear research design, producing weak or irrelevant findings. This course teaches how to design research that answers the right questions with credible evidence.',
			],
			audience: [
				'Career transitioners building consulting capability',
				'Analysts and researchers who need stronger research design skills',
				'Professionals who regularly gather and interpret evidence for decisions',
				'Anyone who wants to move from data collection to purposeful evidence design',
			],
			develop: [
				'Ability to design research approaches that generate useful evidence',
				'Understanding of primary vs secondary sources, sampling and quality',
				'Discipline in knowing what evidence is required before work begins',
			],
			outcomesIntro: 'Upon completion, you will be able to:',
			outcomes: [
				'Design research that addresses strategic questions',
				'Distinguish high-quality from weak evidence',
				'Select appropriate data sources and methods',
				'Avoid research that fails to support decision-making',
				'Approach evidence with consulting-level rigor',
			],
			approach: [
				'Expert input on research methodology',
				'Practical design exercises',
				'Real-world case application',
				'Tools and templates for ongoing use',
			],
			ctaSupportingCopy: 'Discuss how research design strengthens your professional capability',
			theme: 'evidence',
		},
	},
	{
		slug: 'executive-communication-and-presentation',
		title: 'Executive Communication & Presentation',
		tagline: 'Communicate analysis with clarity, brevity and impact.',
		duration: '2-day intensive',
		delivery: 'In-person interactive',
		scheduling: 'Flexible scheduling',
		image: course4,
		detail: {
			tagline: 'Communicate analysis with clarity, brevity and impact.',
			why: [
				'The best analysis is useless if it cannot be communicated clearly to decision-makers. This course builds the ability to write and present for executive audiences with precision and confidence.',
			],
			audience: [
				'Professionals who present analysis or recommendations to senior audiences',
				'Analysts and consultants strengthening executive communication',
				'Managers seeking greater communication impact',
				'Leaders who want to present with greater clarity and authority',
			],
			develop: [
				'Executive writing… clear, concise, structured communication',
				'Compelling presentation skills',
				'Ability to turn data and analysis into persuasive stories',
			],
			outcomesIntro: 'Upon completion, you will be able to:',
			outcomes: [
				'Write for busy executives with clarity and brevity',
				'Structure presentations for maximum impact',
				'Translate analysis into compelling narratives',
				'Present findings with confidence',
				'Handle questions and challenges from senior audiences',
			],
			approach: [
				'Expert input on executive communication principles',
				'Writing and presentation practice with feedback',
				'Real examples of strong and weak communication',
				'Focus on your actual communication challenges',
			],
			ctaSupportingCopy: 'Explore how stronger communication elevates your influence',
			theme: 'communication',
		},
	},
	{
		slug: 'organizational-diagnostics',
		title: 'Organizational Diagnostics',
		tagline: 'Diagnose institutional performance with clarity and rigor.',
		duration: '1–2 day intensive',
		delivery: 'In-person',
		scheduling: 'Flexible scheduling',
		image: course5,
		detail: {
			tagline: 'Diagnose institutional performance with clarity and rigor.',
			why: [
				'Leaders often see symptoms of organisational underperformance without understanding root causes. This course teaches a structured diagnostic approach grounded in GLA’s Institutional Performance Framework.',
			],
			audience: [
				'Managers and leaders responsible for organisational performance',
				'Professionals involved in transformation or improvement initiatives',
				'Internal consultants and strategy team members',
				'Anyone who needs a systematic way to assess institutional health',
			],
			develop: [
				'Ability to assess organisations across six critical pillars',
				'Skill in identifying root causes rather than symptoms',
				'Confidence in communicating diagnostic findings and implications',
			],
			outcomesIntro: 'Upon completion, you will be able to:',
			outcomes: [
				'Apply the Institutional Performance Framework systematically',
				'Assess strategy clarity, execution, stakeholder alignment, capability, governance and sustainability',
				'Identify root causes of underperformance',
				'Communicate diagnostic findings clearly',
				'Design practical improvement priorities',
			],
			approach: [
				'Expert input on diagnostic methodology',
				'Real organisational cases',
				'Frameworks, templates and interview guides',
				'Applied diagnostic practice and discussion',
			],
			ctaSupportingCopy: 'Discuss how diagnostic capability strengthens your leadership impact',
			theme: 'diagnostic',
		},
	},
];

export const featuredCourse = courses[0];

export const coursesIntro =
	'GLA professional courses are short, rigorous learning experiences designed for busy professionals. Each course develops a specific capability that sits within GLA’s broader methodology and pathways.';
