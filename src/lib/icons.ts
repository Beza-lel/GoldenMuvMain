import arrowDown from '../assets/icons/arrow-down.svg';
import award from '../assets/icons/award.svg';
import calendar from '../assets/icons/calendar.svg';
import calendarGold from '../assets/icons/calendar-gold.svg';
import chartBar from '../assets/icons/chart-bar.svg';
import check from '../assets/icons/check.svg';
import chevronCircleDown from '../assets/icons/chevron-circle-down.svg';
import clock from '../assets/icons/clock.svg';
import download from '../assets/icons/download.svg';
import facebook from '../assets/icons/facebook.svg';
import globe from '../assets/icons/globe.svg';
import instagram from '../assets/icons/instagram.svg';
import linkedin from '../assets/icons/linkedin.svg';
import location from '../assets/icons/location.svg';
import medalStar from '../assets/icons/medal-star.svg';
import people from '../assets/icons/people.svg';
import phone from '../assets/icons/phone.svg';
import playCircle from '../assets/icons/play-circle.svg';
import quote from '../assets/icons/quote.svg';
import star from '../assets/icons/star.svg';
import square3 from '../assets/icons/3square.svg';
import taskSquare from '../assets/icons/task-square.svg';
import videoPlay from '../assets/icons/video-play.svg';

export const icons = {
	'arrow-down': arrowDown,
	award,
	calendar,
	'calendar-gold': calendarGold,
	'chart-bar': chartBar,
	check,
	'chevron-circle-down': chevronCircleDown,
	clock,
	download,
	facebook,
	globe,
	instagram,
	linkedin,
	location,
	'medal-star': medalStar,
	people,
	phone,
	'play-circle': playCircle,
	quote,
	star,
	'3-square': square3,
	'task-square': taskSquare,
	'video-play': videoPlay,
} as const;

export type IconName = keyof typeof icons;
