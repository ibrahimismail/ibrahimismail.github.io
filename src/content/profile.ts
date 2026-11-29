/**
 * Who he is, in the few lines every page needs: the <head>, the hero, the contact block and the
 * structured data all read this one object.
 *
 * Positioning: a senior full-stack engineer who leans backend. That is implied, never stated:
 * the server work simply leads everywhere — in the summary, in the order of the work, in
 * `knowsAbout`. Don't write "backend-leaning" into any copy.
 */
export const PROFILE = {
	name: 'Ibrahim Ismail',
	title: 'Senior Full-Stack Engineer',
	eyebrow: 'Senior full-stack engineer · Beirut',
	eyebrowShort: 'Senior full-stack engineer',
	headline: { lead: 'I build secure systems,', accent: 'end to end.' },
	summary:
		'Authorization engines, service contracts and encrypted channels, plus the clients that depend on them. Six years in security software.',
	description:
		'Senior full-stack engineer. Six years building secure systems end to end: authorization, service contracts and encrypted channels.',
	location: 'Beirut, Lebanon',
	phone: '+961 3 689 039',
	email: 'ibrahimismailh@gmail.com',
	website: 'https://ibrahimismail.dev',
	linkedin: 'https://linkedin.com/in/ibrahimismailh',
	cv: '/Ibrahim_Ismail_CV.pdf',
	sameAs: ['https://linkedin.com/in/ibrahimismailh'],
	/* Server-side first: crawlers read this order as a ranking. */
	knowsAbout: [
		'Authorization systems',
		'Applied cryptography',
		'gRPC and Protocol Buffers',
		'GraphQL APIs',
		'Microservices',
		'PostgreSQL',
		'Go',
		'Node.js',
		'Browser extension architecture',
		'Manifest V3',
		'TypeScript',
		'Vue',
		'React',
	],
} as const;
