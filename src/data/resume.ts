export type Job = {
	role: string;
	company: string;
	start: string;
	end: string;
	summary: string;
	tech: string[];
};

export const EXPERIENCE: Job[] = [
	{
		role: 'Senior Software Engineer',
		company: 'Meridian Labs',
		start: '2023',
		end: 'Present',
		summary:
			'Work on the platform team: build tooling that gets engineers from a fresh clone to a running service in minutes, and keep the deploy pipeline boring.',
		tech: ['TypeScript', 'Go', 'Kubernetes', 'Postgres'],
	},
	{
		role: 'Software Engineer',
		company: 'Northwind Systems',
		start: '2021',
		end: '2023',
		summary:
			'Built internal dashboards and APIs for a logistics product used by a few hundred operators. Cut the median page load by more than half.',
		tech: ['React', 'Node.js', 'GraphQL', 'Redis'],
	},
	{
		role: 'Frontend Engineer',
		company: 'Studio Kite',
		start: '2019',
		end: '2021',
		summary:
			'Shipped marketing sites and design systems for early-stage teams. Learned that good defaults and copy matter as much as the code.',
		tech: ['JavaScript', 'CSS', 'Eleventy', 'Figma'],
	},
];

export type Project = {
	name: string;
	description: string;
	href: string;
};

export const PROJECTS: Project[] = [
	{
		name: 'ValidVote',
		description:
			'A full-stack Web3 voting platform for secure, verifiable, and automated on-chain governance.',
		href: 'https://validvote.de',
	},
	{
		name: 'create-w3-app',
		description: 'An interactive CLI that scaffolds an Ethereum Next.js application in minutes.',
		href: 'https://www.npmjs.com/package/create-w3-app',
	},
	{
		name: 'DeployFast',
		description: 'Deploy basic smart contracts with a few clicks — tokens, NFTs, and more.',
		href: 'https://deployfast.xyz',
	},
	{
		name: 'TakeOff',
		description:
			'An EVM alternative to pump.fun for creating and trading ERC-20 tokens on a bonding curve.',
		href: 'https://takeoff.gopinho.com/',
	},
	{
		name: 'Sympler',
		description:
			'A multichain Web3 portfolio app for balances, token values, charts, and trading.',
		href: 'https://sympler.xyz',
	},
	{
		name: 'Web3 Frontends',
		description: 'Short tutorials and examples for getting started with dApp development.',
		href: 'https://frontends.gopinho.com/',
	},
];

export type OpenSourceProject = {
	name: string;
	description: string;
	href: string;
	links?: Array<{ label: string; href: string }>;
};

export const OPEN_SOURCE: OpenSourceProject[] = [
	{
		name: 'Swiss-Knife',
		description:
			'Contributed an EIP-712 hash visualizer, a message and typed-data signature viewer, and an in-app Solidity compiler to this collection of Ethereum tools.',
		href: 'https://github.com/swiss-knife-xyz/swiss-knife',
		links: [
			{ label: 'pr #100', href: 'https://github.com/swiss-knife-xyz/swiss-knife/pull/100' },
			{ label: 'pr #106', href: 'https://github.com/swiss-knife-xyz/swiss-knife/pull/106' },
			{ label: 'pr #130', href: 'https://github.com/swiss-knife-xyz/swiss-knife/pull/130' },
		],
	},
	{
		name: 'Atomix',
		description: 'A minimal and secure smart contract library of popular Ethereum standards.',
		href: 'https://github.com/gopiinho/atomix',
	},
	{
		name: 'decentralized-exchange',
		description: 'A DEX based on the Uniswap AMM model.',
		href: 'https://github.com/gopiinho/decentralized-exchange',
	},
];

export type Education = {
	school: string;
	degree: string;
	years: string;
};

export const EDUCATION: Education[] = [
	{
		school: 'National Institute of Technology',
		degree: 'B.Tech, Computer Science',
		years: '2015 – 2019',
	},
];
